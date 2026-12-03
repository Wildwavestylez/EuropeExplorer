import fs from "node:fs"; import path from "node:path"; import {fileURLToPath} from "node:url";
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"../..");
const readJson=p=>JSON.parse(fs.readFileSync(path.join(ROOT,p),"utf8"));
const writeJson=(p,v)=>fs.writeFileSync(path.join(ROOT,p),JSON.stringify(v,null,2)+"\n");
const writeModule=(p,v)=>fs.writeFileSync(path.join(ROOT,p),"export default "+JSON.stringify(v,null,2)+";\n");
export function haversineKm(a,b){const r=n=>n*Math.PI/180,dLat=r(b.lat-a.lat),dLon=r(b.lon-a.lon),x=Math.sin(dLat/2)**2+Math.cos(r(a.lat))*Math.cos(r(b.lat))*Math.sin(dLon/2)**2;return 6371.0088*2*Math.atan2(Math.sqrt(x),Math.sqrt(1-x));}
const eligible=d=>d.record_status==="active"&&["source_implemented","published"].includes(d.publication_status);
export function validateRegistry(registry){if(!Array.isArray(registry.destinations))throw Error("registry.destinations must be an array.");const ids=new Set(),routes=new Set();for(const d of registry.destinations){if(!d.id||ids.has(d.id))throw Error("Missing or duplicate destination ID: "+d.id);ids.add(d.id);if(!d.route||routes.has(d.route))throw Error("Missing or duplicate destination route: "+d.route);routes.add(d.route);if(!Number.isFinite(d.coordinates?.lat)||d.coordinates.lat < -90||d.coordinates.lat > 90||!Number.isFinite(d.coordinates?.lon)||d.coordinates.lon < -180||d.coordinates.lon > 180)throw Error("Invalid representative coordinates for "+d.id);if(!Array.isArray(d.supported_languages)||!d.supported_languages.length)throw Error("Missing supported languages for "+d.id);}for(const d of registry.destinations)if(d.parent_id&&!ids.has(d.parent_id))throw Error("Unknown parent_id for "+d.id+": "+d.parent_id);return true;}
function buildSpatialIndex(destinations) {
  const cells = new Map();
  for (const destination of destinations) {
    const latCell = Math.max(0, Math.min(179, Math.floor(destination.coordinates.lat + 90)));
    const lonCell = Math.max(0, Math.min(359, Math.floor(destination.coordinates.lon + 180)));
    const key = latCell + ":" + lonCell;
    if (!cells.has(key)) cells.set(key, []);
    cells.get(key).push(destination);
  }
  return { cells, destinations };
}

function candidatesInRadius(index, origin, radiusKm) {
  const latDelta = radiusKm / 110.574;
  const minLat = Math.max(-90, origin.lat - latDelta);
  const maxLat = Math.min(90, origin.lat + latDelta);
  const firstLatCell = Math.max(0, Math.floor(minLat + 90));
  const lastLatCell = Math.min(179, Math.floor(Math.min(89.999999, maxLat) + 90));
  const maxAbsLat = Math.max(Math.abs(minLat), Math.abs(maxLat));
  const cosine = Math.cos(maxAbsLat * Math.PI / 180);
  const lonDelta = cosine <= 0 ? 180 : radiusKm / (111.32 * cosine);
  const lonRanges = lonDelta >= 180
    ? [[0, 359]]
    : (() => {
        const minLon = origin.lon - lonDelta;
        const maxLon = origin.lon + lonDelta;
        if (minLon < -180) return [[0, Math.floor(maxLon + 180)], [Math.floor(minLon + 540), 359]];
        if (maxLon >= 180) return [[0, Math.floor(maxLon - 180 + 180)], [Math.floor(minLon + 180), 359]];
        return [[Math.max(0, Math.floor(minLon + 180)), Math.min(359, Math.floor(maxLon + 180))]];
      })();

  const cellCount = (lastLatCell - firstLatCell + 1) * lonRanges.reduce((sum, range) => sum + range[1] - range[0] + 1, 0);
  if (cellCount > 10000) return index.destinations;

  const found = new Map();
  for (let latCell = firstLatCell; latCell <= lastLatCell; latCell++) {
    for (const [firstLonCell, lastLonCell] of lonRanges) {
      for (let lonCell = firstLonCell; lonCell <= lastLonCell; lonCell++) {
        for (const destination of index.cells.get(latCell + ":" + lonCell) || []) found.set(destination.id, destination);
      }
    }
  }
  return [...found.values()];
}

function progressiveRadii(searchRules) {
  const initial = searchRules?.initial_radii_km || [30, 50, 70, 100, 150];
  const factor = searchRules?.expansion_factor ?? 1.5;
  const maximum = searchRules?.maximum_radius_km ?? 20020;
  if (!Array.isArray(initial) || !initial.length || initial.some((radius, i) => !Number.isFinite(radius) || radius <= 0 || (i > 0 && radius <= initial[i - 1]))) {
    throw Error("search.initial_radii_km must contain strictly increasing positive distances.");
  }
  if (!Number.isFinite(factor) || factor <= 1 || !Number.isFinite(maximum) || maximum < initial[initial.length - 1]) {
    throw Error("Invalid progressive search expansion settings.");
  }
  const radii = [...initial.filter(radius => radius < maximum), maximum];
  while (radii[radii.length - 1] < maximum) {
    const next = Math.min(maximum, radii[radii.length - 1] * factor);
    if (next <= radii[radii.length - 1]) break;
    radii.push(next);
  }
  return [...new Set(radii)];
}

export function buildRelations(registry, rules) {
  validateRegistry(registry);
  if (rules.selection?.max_links_per_page !== 8) throw Error("rules.selection.max_links_per_page must be exactly 8.");
  const active = registry.destinations.filter(eligible);
  const index = buildSpatialIndex(active);
  const radii = progressiveRadii(rules.search);
  const relations = {};

  for (const source of active) {
    const locales = {};
    for (const locale of source.supported_languages) {
      const distanceCache = new Map();
      let selected = [];
      for (const radius of radii) {
        const nearby = candidatesInRadius(index, source.coordinates, radius);
        const withinRadius = [];
        for (const target of nearby) {
          if (target.id === source.id || !target.supported_languages.includes(locale)) continue;
          let distance = distanceCache.get(target.id);
          if (distance === undefined) {
            distance = haversineKm(source.coordinates, target.coordinates);
            distanceCache.set(target.id, distance);
          }
          if (distance <= radius) withinRadius.push({ target, distance });
        }
        withinRadius.sort((a, b) => a.distance - b.distance || a.target.id.localeCompare(b.target.id));
        selected = withinRadius.slice(0, 8);
        if (selected.length >= 8) break;
      }
      if (selected.length) {
        locales[locale] = selected.map(({ target, distance }) => ({
          id: target.id,
          name: target.localized_names?.[locale] || target.name,
          route: target.route,
          country_code: target.country_code,
          type: target.type,
          distance_km: Math.round(distance)
        }));
      }
    }
    if (Object.keys(locales).length) relations[source.id] = locales;
  }

  return {
    schema_version: 2,
    generation_mode: "global_nearest_eight",
    source_registry_version: registry.registry_version,
    settings: {
      selection: "exactly_eight_nearest",
      max_links_per_page: 8,
      distance_method: "haversine",
      maximum_radius_km: null,
      progressive_search: true,
      initial_search_radii_km: radii.slice(0, 5),
      country_boundaries_restrict_candidates: false,
      parent_child_or_editorial_boost: false
    },
    destination_count: Object.keys(relations).length,
    relations
  };
}
function validateSourceFiles(registry){for(const d of registry.destinations.filter(eligible)){const file=path.resolve(ROOT,d.source_file||"");if(!d.source_file||!file.startsWith(ROOT+path.sep)||!fs.existsSync(file))throw Error("Missing landing-page source file for "+d.id+": "+(d.source_file||"(none)"));}}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){if(process.argv.length>2)throw Error("Only full global generation is supported; preview and pilot modes have been removed.");const registry=readJson("data/geography/registry.json"),rules=readJson("data/geography/rules.json");validateSourceFiles(registry);const output=buildRelations(registry,rules);writeJson("data/geography/relations.json",output);writeModule("data/geography/relations-data.js",output);console.log("Generated global nearest-eight network: "+output.destination_count+" destinations, no radius.");}
