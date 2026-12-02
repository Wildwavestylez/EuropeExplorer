import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const readJson = (relative) => JSON.parse(fs.readFileSync(path.join(ROOT, relative), "utf8"));
const writeJson = (relative, value) => fs.writeFileSync(path.join(ROOT, relative), JSON.stringify(value, null, 2) + "\n");
const writeModule = (relative, value) => fs.writeFileSync(path.join(ROOT, relative), "export default " + JSON.stringify(value, null, 2) + ";" + String.fromCharCode(10));

export function haversineKm(a, b) {
  const rad = (n) => n * Math.PI / 180;
  const dLat = rad(b.lat - a.lat);
  const dLon = rad(b.lon - a.lon);
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 6371.0088 * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
}

const pairKey = (a, b) => `${a}::${b}`;
const eligible = (d, preview) =>
  d.record_status === "active" &&
  (d.publication_status === "published" && d.deployment_verified === true ||
   preview && d.publication_status === "source_implemented");

export function buildRelations(registry, rules, overrides, { preview = false } = {}) {
  const cfg = rules.distance;
  const maxLinks = rules.selection.max_links_per_page;
  if (!Number.isFinite(cfg.maximum_radius_km) || cfg.maximum_radius_km <= 0) {
    throw new Error("rules.distance.maximum_radius_km must be a positive number.");
  }
  if (!Number.isInteger(maxLinks) || maxLinks < 1) {
    throw new Error("rules.selection.max_links_per_page must be a positive integer.");
  }

  const all = registry.destinations;
  const byId = new Map(all.map((d) => [d.id, d]));
  const active = all.filter((d) => eligible(d, preview));
  const activeIds = new Set(active.map((d) => d.id));
  const result = {};
  const exclusions = new Set();
  const includes = new Map();

  for (const [sourceId, entry] of Object.entries(overrides.destinations ?? {})) {
    if (!byId.has(sourceId)) throw new Error(`Override source does not exist: ${sourceId}`);
    for (const targetId of entry.exclude ?? []) exclusions.add(pairKey(sourceId, targetId));
    for (const targetId of (entry.include ?? [])) {
      if (!byId.has(targetId)) throw new Error(`Override target does not exist: ${sourceId} -> ${targetId}`);
      if (!activeIds.has(targetId)) throw new Error(`Override target is not eligible in this mode: ${sourceId} -> ${targetId}`);
    }
    includes.set(sourceId, entry.include ?? []);
  }

  for (const source of active) {
    const localeLinks = {};
    for (const locale of source.supported_languages) {
      const manualIncludes = includes.get(source.id) ?? [];
      const candidates = [];

      for (const target of active) {
        if (target.id === source.id) continue;
        if (!target.supported_languages.includes(locale)) continue;
        if (exclusions.has(pairKey(source.id, target.id))) continue;

        const distanceKm = haversineKm(source.coordinates, target.coordinates);
        const parentChild = source.parent_id === target.id || target.parent_id === source.id;
        const explicitlyIncluded = manualIncludes.includes(target.id);
        if (!parentChild && !explicitlyIncluded && distanceKm > cfg.maximum_radius_km) continue;

        candidates.push({
          id: target.id,
          name: target.localized_names?.[locale] || target.name,
          route: target.route,
          country_code: target.country_code,
          type: target.type,
          significance_tier: target.significance_tier,
          distance_km: Math.round(distanceKm),
          _distance_exact: distanceKm,
          relation: parentChild ? "parent_child" : explicitlyIncluded ? "manual" : "nearby"
        });
      }

      // The public list is deliberately simple: nearest eligible destinations first.
      // Keep exact distances for ordering, but publish only rounded whole kilometres.
      candidates.sort((a, b) =>
        a._distance_exact - b._distance_exact ||
        a.id.localeCompare(b.id)
      );
      const selected = candidates.slice(0, maxLinks).map(({ _distance_exact, ...item }) => item);
      if (selected.length) localeLinks[locale] = selected;
    }
    if (Object.keys(localeLinks).length) result[source.id] = localeLinks;
  }

  // Catch stale/typoed manual targets early instead of silently ignoring editorial intent.
  for (const [sourceId, entry] of Object.entries(overrides.destinations ?? {})) {
    for (const targetId of [...(entry.include ?? []), ...(entry.exclude ?? [])]) {
      if (!byId.has(targetId)) throw new Error(`Override target does not exist: ${sourceId} -> ${targetId}`);
    }
  }

  return {
    schema_version: 1,
    generation_mode: preview ? "preview_source_implemented" : "production_verified_only",
    source_registry_version: registry.registry_version,
    settings: { maximum_radius_km: cfg.maximum_radius_km, max_links_per_page: maxLinks },
    destination_count: Object.keys(result).length,
    relations: result
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const preview = process.argv.includes("--preview");
  const pilotArg = process.argv.find((arg) => arg.startsWith("--pilot="));
  if (preview && pilotArg) throw new Error("Use either --preview or --pilot, not both.");
  const registry = readJson("data/geography/registry.json");
  const rules = readJson("data/geography/rules.json");
  const overrides = readJson("data/geography/overrides.json");
  const output = buildRelations(registry, rules, overrides, { preview: preview || Boolean(pilotArg) });
  if (pilotArg) {
    const pilotIds = [...new Set(pilotArg.slice("--pilot=".length).split(",").map((id) => id.trim()).filter(Boolean))];
    if (!pilotIds.length) throw new Error("At least one pilot destination ID is required.");
    for (const pilotId of pilotIds) {
      if (!output.relations[pilotId]) throw new Error(`Pilot source is not eligible or has no relationships: ${pilotId}`);
    }
    output.relations = Object.fromEntries(pilotIds.map((id) => [id, output.relations[id]]));
    output.destination_count = pilotIds.length;
    output.generation_mode = "pilot_source_implemented";
  }
  const target = preview ? "data/geography/relations.preview.json" : "data/geography/relations.json";
  writeJson(target, output);
  if (!preview) writeModule("data/geography/relations-data.js", output);
  console.log(`Generated ${target}: ${output.destination_count} source destinations (${output.generation_mode}).`);
}
