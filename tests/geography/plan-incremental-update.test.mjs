import test from "node:test";
import assert from "node:assert/strict";
import {buildSourceIndex} from "../../scripts/geography/build-source-index.mjs";
import {buildSpatialShards} from "../../scripts/geography/build-spatial-shards.mjs";
import {buildRelations} from "./helpers/build-relations-oracle.mjs";
import {planIncrementalGeographyUpdate} from "../../scripts/geography/plan-incremental-update.mjs";
import {getSpatialCellId} from "../../scripts/geography/spatial-shards.mjs";

const RULES = {
  selection: {max_links_per_page: 8},
  search: {initial_radii_km: [30, 50, 70, 100, 150], expansion_factor: 1.5, maximum_radius_km: 20020}
};

const makeDestination = (id, lat, lon, locales = ["cs", "de", "en"]) => ({
  id,
  name: id,
  route: "/places/" + id,
  country_code: "CZ",
  type: "city",
  coordinates: {lat, lon},
  supported_languages: locales,
  localized_names: Object.fromEntries(locales.map(locale => [locale, id + "-" + locale])),
  record_status: "active",
  publication_status: "source_implemented"
});

test("incremental plan matches full nearest-eight oracle and emits only targeted files", async () => {
  const locales = ["cs", "de", "en"];
  const oldDestinations = [
    makeDestination("source-central", 50.0, 16.0, locales),
    ...Array.from({length: 17}, (_, index) => {
      const angle = index * Math.PI * 2 / 17;
      const radius = 0.06 + (index % 6) * 0.09;
      return makeDestination(
        "old-" + String(index).padStart(2, "0"),
        50.0 + Math.sin(angle) * radius,
        16.0 + Math.cos(angle) * radius,
        index % 4 === 0 ? ["cs", "en"] : locales
      );
    }),
    ...Array.from({length: 10}, (_, index) =>
      makeDestination(
        "distant-" + String(index).padStart(2, "0"),
        54.0 + index * 0.04,
        21.0 + index * 0.04,
        locales
      ))
  ];
  const oldRegistry = {registry_version: 40, destinations: oldDestinations};
  const added = makeDestination("new-cross-border", 50.08, 16.07, locales);
  added.country_code = "PL";
  const nextRegistry = {
    registry_version: 41,
    destinations: [...oldDestinations, added]
  };

  const previousIndex = buildSourceIndex(oldRegistry);
  const oldIndexShards = new Map(Object.entries(previousIndex.shards));
  const previousSpatial = buildSpatialShards(oldRegistry);
  const oldSpatialShards = new Map(Object.entries(previousSpatial.shards));
  const spatialReads = [];
  const sourceReads = [];
  const plan = await planIncrementalGeographyUpdate({
    registry: nextRegistry,
    rules: RULES,
    destinationId: added.id,
    spatialManifest: previousSpatial.manifest,
    loadSpatialCell: async cell => {
      spatialReads.push(cell.id);
      return oldSpatialShards.get(cell.file);
    },
    sourceIndexManifest: previousIndex.manifest,
    loadSourceIndexCell: async cell => {
      sourceReads.push(cell.id);
      return oldIndexShards.get(cell.file);
    },
    existingRelationIds: oldDestinations.map(destination => destination.id)
  });
  assert.equal(new Set(spatialReads).size, spatialReads.length, "each spatial cell should be read at most once");
  assert.equal(new Set(sourceReads).size, sourceReads.length, "each source-index cell should be read at most once");

  const oracle = buildRelations(nextRegistry, RULES);
  const expectedChangedIds = [added.id, ...plan.affected_source_ids].sort();
  const actualRelationIds = Object.values(plan.files)
    .filter(file => file && typeof file === "object" && "destination_id" in file)
    .map(file => file.destination_id)
    .sort();
  assert.deepEqual(actualRelationIds, expectedChangedIds);

  for (const id of expectedChangedIds) {
    const file = plan.files["data/geography/relations/" + id + ".json"];
    assert.deepEqual(file.locales, oracle.relations[id], id);
  }

  const expectedSpatial = buildSpatialShards(nextRegistry);
  const addedCell = expectedSpatial.manifest.cells.find(cell =>
    cell.id === expectedSpatial.shards[cell.file].cell_id
    && expectedSpatial.shards[cell.file].destinations.some(destination => destination.id === added.id)
  );
  assert.ok(addedCell);
  assert.deepEqual(plan.files["data/geography/spatial/manifest.json"], expectedSpatial.manifest);
  assert.deepEqual(plan.files[addedCell.file], expectedSpatial.shards[addedCell.file]);

  const expectedIndex = buildSourceIndex(nextRegistry);
  assert.deepEqual(
    plan.files["data/geography/spatial/source-index/manifest.json"],
    expectedIndex.manifest
  );
  for (const cellId of plan.changed_source_cell_ids) {
    const file = "data/geography/spatial/source-index/" + cellId + ".json";
    assert.deepEqual(plan.files[file], expectedIndex.shards[file]);
  }

  assert.equal("data/geography/relations.json" in plan.files, false);
  assert.equal("data/geography/relations-data.js" in plan.files, false);
  assert.equal(plan.diagnostics.relation_shard_count, expectedChangedIds.length);
});


test("incremental plan creates a new spatial and source-index cell without touching unrelated cells", async () => {
  const oldDestinations = Array.from({length: 9}, (_, index) =>
    makeDestination(
      "edge-" + index,
      50.0001 + Math.floor(index / 3) * 0.0001,
      16.0001 + (index % 3) * 0.0001,
      ["cs"]
    )
  );
  const oldRegistry = {registry_version: 70, destinations: oldDestinations};
  const added = makeDestination("new-edge-cell", 49.99999, 15.99999, ["cs"]);
  const nextRegistry = {
    registry_version: 71,
    destinations: [...oldDestinations, added]
  };
  const previousIndex = buildSourceIndex(oldRegistry);
  const previousSpatial = buildSpatialShards(oldRegistry);
  const sourceShards = new Map(Object.entries(previousIndex.shards));
  const spatialShards = new Map(Object.entries(previousSpatial.shards));
  const spatialReads = [];
  const sourceReads = [];

  const plan = await planIncrementalGeographyUpdate({
    registry: nextRegistry,
    rules: RULES,
    destinationId: added.id,
    spatialManifest: previousSpatial.manifest,
    loadSpatialCell: async cell => {
      spatialReads.push(cell.id);
      return spatialShards.get(cell.file);
    },
    sourceIndexManifest: previousIndex.manifest,
    loadSourceIndexCell: async cell => {
      sourceReads.push(cell.id);
      return sourceShards.get(cell.file);
    },
    existingRelationIds: oldDestinations.map(destination => destination.id)
  });

  const addedCellId = getSpatialCellId(added.coordinates);
  const originalCellId = getSpatialCellId(oldDestinations[0].coordinates);
  assert.notEqual(addedCellId, originalCellId);
  assert.ok(plan.files["data/geography/spatial/cells/" + addedCellId + ".json"]);
  assert.ok(plan.files["data/geography/spatial/source-index/" + addedCellId + ".json"]);
  assert.ok(plan.changed_source_cell_ids.includes(addedCellId));
  assert.ok(plan.changed_source_cell_ids.includes(originalCellId));
  assert.equal(new Set(spatialReads).size, spatialReads.length, "each spatial cell should be read at most once");
  assert.equal(new Set(sourceReads).size, sourceReads.length, "each source-index cell should be read at most once");

  const expectedSpatial = buildSpatialShards(nextRegistry);
  assert.deepEqual(plan.files["data/geography/spatial/manifest.json"], expectedSpatial.manifest);
  assert.deepEqual(
    plan.files["data/geography/spatial/cells/" + addedCellId + ".json"],
    expectedSpatial.shards["data/geography/spatial/cells/" + addedCellId + ".json"]
  );

  const expectedIndex = buildSourceIndex(nextRegistry);
  assert.deepEqual(
    plan.files["data/geography/spatial/source-index/manifest.json"],
    expectedIndex.manifest
  );
  for (const cellId of plan.changed_source_cell_ids) {
    const file = "data/geography/spatial/source-index/" + cellId + ".json";
    assert.deepEqual(plan.files[file], expectedIndex.shards[file]);
  }
  assert.ok(plan.affected_source_ids.length > 0);
});

test("incremental plan preserves null eighth-neighbour thresholds for locales with fewer than eight neighbours", async () => {
  const oldDestinations = [
    makeDestination("fr-old-a", 48.0, 7.0, ["fr"]),
    makeDestination("fr-old-b", 48.01, 7.01, ["fr"])
  ];
  const oldRegistry = {registry_version: 80, destinations: oldDestinations};
  const added = makeDestination("fr-new", 48.005, 7.005, ["fr"]);
  const nextRegistry = {
    registry_version: 81,
    destinations: [...oldDestinations, added]
  };
  const previousIndex = buildSourceIndex(oldRegistry);
  const previousSpatial = buildSpatialShards(oldRegistry);
  const sourceShards = new Map(Object.entries(previousIndex.shards));
  const spatialShards = new Map(Object.entries(previousSpatial.shards));

  assert.ok(previousIndex.manifest.cells.every(cell =>
    cell.max_eighth_distance_km_by_locale.fr === null
  ));

  const plan = await planIncrementalGeographyUpdate({
    registry: nextRegistry,
    rules: RULES,
    destinationId: added.id,
    spatialManifest: previousSpatial.manifest,
    loadSpatialCell: async cell => spatialShards.get(cell.file),
    sourceIndexManifest: previousIndex.manifest,
    loadSourceIndexCell: async cell => sourceShards.get(cell.file),
    existingRelationIds: oldDestinations.map(destination => destination.id)
  });

  assert.deepEqual(plan.affected_source_ids, ["fr-old-a", "fr-old-b"]);
  const updatedIndex = plan.files["data/geography/spatial/source-index/manifest.json"];
  assert.ok(updatedIndex.cells.every(cell =>
    cell.max_eighth_distance_km_by_locale.fr === null
  ));
  for (const id of ["fr-old-a", "fr-old-b", "fr-new"]) {
    assert.equal(
      plan.files["data/geography/relations/" + id + ".json"].locales.fr.length,
      2
    );
  }
});

test("incremental plan rejects a stale source-index count before reading shards", async () => {
  const oldDestinations = [
    makeDestination("stale-a", 50, 16, ["cs"]),
    makeDestination("stale-b", 50.01, 16.01, ["cs"])
  ];
  const oldRegistry = {registry_version: 90, destinations: oldDestinations};
  const added = makeDestination("stale-new", 50.005, 16.005, ["cs"]);
  const nextRegistry = {
    registry_version: 91,
    destinations: [...oldDestinations, added]
  };
  const previousIndex = buildSourceIndex(oldRegistry);
  const previousSpatial = buildSpatialShards(oldRegistry);

  await assert.rejects(
    planIncrementalGeographyUpdate({
      registry: nextRegistry,
      rules: RULES,
      destinationId: added.id,
      spatialManifest: previousSpatial.manifest,
      loadSpatialCell: async () => {
        throw new Error("spatial shard should not be read");
      },
      sourceIndexManifest: {
        ...previousIndex.manifest,
        source_count: previousIndex.manifest.source_count + 1
      },
      loadSourceIndexCell: async () => {
        throw new Error("source-index shard should not be read");
      },
      existingRelationIds: oldDestinations.map(destination => destination.id)
    }),
    /Source-index count does not match/
  );
});


test("incremental plan rejects missing spatial and source-index cell shards", async () => {
  const oldDestinations = [
    makeDestination("missing-a", 51.0, 17.0, ["cs"]),
    makeDestination("missing-b", 51.01, 17.01, ["cs"])
  ];
  const oldRegistry = {registry_version: 100, destinations: oldDestinations};
  const added = makeDestination("missing-new", 51.005, 17.005, ["cs"]);
  const nextRegistry = {
    registry_version: 101,
    destinations: [...oldDestinations, added]
  };
  const previousIndex = buildSourceIndex(oldRegistry);
  const previousSpatial = buildSpatialShards(oldRegistry);
  const sourceShards = new Map(Object.entries(previousIndex.shards));
  const spatialShards = new Map(Object.entries(previousSpatial.shards));

  const common = {
    registry: nextRegistry,
    rules: RULES,
    destinationId: added.id,
    spatialManifest: previousSpatial.manifest,
    sourceIndexManifest: previousIndex.manifest,
    existingRelationIds: oldDestinations.map(destination => destination.id)
  };

  await assert.rejects(
    planIncrementalGeographyUpdate({
      ...common,
      loadSpatialCell: async () => null,
      loadSourceIndexCell: async cell => sourceShards.get(cell.file)
    }),
    /Invalid spatial cell shard/
  );

  await assert.rejects(
    planIncrementalGeographyUpdate({
      ...common,
      loadSpatialCell: async cell => spatialShards.get(cell.file),
      loadSourceIndexCell: async () => null
    }),
    /Invalid source-index cell shard/
  );
});


test("incremental plan rejects spatial and source-index manifests older than the immediately preceding registry version", async () => {
  const oldDestinations = [
    makeDestination("stale-version-a", 50, 16, ["cs"]),
    makeDestination("stale-version-b", 50.01, 16.01, ["cs"])
  ];
  const oldRegistry = {registry_version: 90, destinations: oldDestinations};
  const added = makeDestination("stale-version-new", 50.005, 16.005, ["cs"]);
  const nextRegistry = {
    registry_version: 91,
    destinations: [...oldDestinations, added]
  };
  const previousIndex = buildSourceIndex(oldRegistry);
  const previousSpatial = buildSpatialShards(oldRegistry);
  let shardReads = 0;

  await assert.rejects(
    planIncrementalGeographyUpdate({
      registry: nextRegistry,
      rules: RULES,
      destinationId: added.id,
      spatialManifest: {
        ...previousSpatial.manifest,
        source_registry_version: 88
      },
      loadSpatialCell: async cell => {
        shardReads += 1;
        return previousSpatial.shards[cell.file];
      },
      sourceIndexManifest: {
        ...previousIndex.manifest,
        source_registry_version: 89
      },
      loadSourceIndexCell: async cell => {
        shardReads += 1;
        return previousIndex.shards[cell.file];
      },
      existingRelationIds: oldDestinations.map(destination => destination.id)
    }),
    /immediately preceding registry version/
  );
  assert.equal(shardReads, 0, "stale manifests must be rejected before loading shards");
});

test("incremental global generation rejects local-cluster members", async () => {
  const hub = makeDestination("global-hub", 50, 16);
  const local = makeDestination("local-member", 50.1, 16.1);
  local.parent_id = hub.id;
  local.discovery_scope = "local_cluster";
  await assert.rejects(
    planIncrementalGeographyUpdate({
      registry: {registry_version: 2, destinations: [hub, local]},
      rules: RULES,
      destinationId: local.id,
      spatialManifest: {cells: []},
      loadSpatialCell: async () => null,
      sourceIndexManifest: {cells: []},
      loadSourceIndexCell: async () => null,
      existingRelationIds: []
    }),
    /Local-cluster destinations are excluded from incremental global generation/
  );
});
