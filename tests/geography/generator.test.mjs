import test from "node:test";
import assert from "node:assert/strict";
import { buildRelations, haversineKm } from "../../scripts/geography/generate-relations.mjs";

const rules = { distance: { maximum_radius_km: 250 }, selection: { max_links_per_page: 8 } };
const destination = (id, extra = {}) => ({
  id, name: id, country_code: "CZ", type: "city", significance_tier: "tier_2",
  record_status: "active", publication_status: "published", deployment_verified: true,
  route: "/places/" + id, coordinates: { lat: 50, lon: 14 }, parent_id: null,
  supported_languages: ["cs", "en"], ...extra
});
const registry = (destinations) => ({ registry_version: 1, destinations });

test("Haversine returns plausible distance and zero for same point", () => {
  assert.equal(haversineKm({lat: 50, lon: 14}, {lat: 50, lon: 14}), 0);
  assert.ok(haversineKm({lat: 50, lon: 14}, {lat: 51, lon: 14}) > 110);
});

test("production includes only verified published pages", () => {
  const items = [
    destination("live"),
    destination("live2", { coordinates: { lat: 50.1, lon: 14 } }),
    destination("source", { publication_status: "source_implemented", deployment_verified: false }),
    destination("unverified", { deployment_verified: false })
  ];
  const out = buildRelations(registry(items), rules, { destinations: {} });
  assert.deepEqual(Object.keys(out.relations).sort(), ["live", "live2"]);
});

test("preview can include source-implemented records but remains separate mode", () => {
  const items = [
    destination("live"),
    destination("source", { publication_status: "source_implemented", deployment_verified: false })
  ];
  const out = buildRelations(registry(items), rules, { destinations: {} }, { preview: true });
  assert.equal(out.generation_mode, "preview_source_implemented");
  assert.deepEqual(Object.keys(out.relations).sort(), ["live", "source"]);
});

test("self links, duplicate targets and missing locales are excluded", () => {
  const a = destination("a");
  const b = destination("b");
  const c = destination("c", { supported_languages: ["en"] });
  const out = buildRelations(registry([a, b, c]), rules, { destinations: {} });
  assert.deepEqual(out.relations.a.cs.map(x => x.id), ["b"]);
  assert.deepEqual(out.relations.a.en.map(x => x.id).sort(), ["b", "c"]);
  assert.ok(!out.relations.a.cs.some(x => x.id === "a"));
});

test("nearest destinations are ordered by exact distance; distances are rounded to whole km; exclusions win", () => {
  const parent = destination("parent");
  const child = destination("child", { parent_id: "parent", coordinates: {lat: 51, lon: 14} });
  const manual = destination("manual", { coordinates: {lat: 50.2, lon: 14} });
  const excluded = destination("excluded");
  const overrides = { destinations: { parent: { include: ["manual"], exclude: ["excluded"] } } };
  const out = buildRelations(registry([parent, child, manual, excluded]), rules, overrides);
  const ids = out.relations.parent.cs.map(x => x.id);
  assert.ok(ids.includes("child"));
  assert.ok(ids.includes("manual"));
  assert.ok(!ids.includes("excluded"));
  assert.equal(ids[0], "manual");
  assert.deepEqual(out.relations.parent.cs.map(x => x.distance_km), [22, 111]);
  assert.ok(out.relations.parent.cs.every(x => Number.isInteger(x.distance_km)));
});

test("pilot mode can select a group of source-implemented destinations", () => {
  const items = [
    destination("plzen"),
    destination("cheb", { coordinates: { lat: 50.1, lon: 13 } }),
    destination("marianske", { coordinates: { lat: 50.2, lon: 13 } }),
    destination("unrelated", { coordinates: { lat: 48, lon: 18 } })
  ];
  const out = buildRelations(registry(items), rules, { destinations: {} }, { preview: true });
  const pilotIds = ["plzen", "cheb", "marianske"];
  const selected = Object.fromEntries(pilotIds.map((id) => [id, out.relations[id]]));
  assert.deepEqual(Object.keys(selected), pilotIds);
  assert.equal(Object.keys(selected).length, 3);
  assert.ok(selected.plzen.cs.some((item) => item.id === "cheb"));
});

test("invalid limits fail closed", () => {
  assert.throws(() => buildRelations(registry([]), {distance:{maximum_radius_km:null},selection:{max_links_per_page:8}}, {destinations:{}}));
});
