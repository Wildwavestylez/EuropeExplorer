import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const REGION_REGISTRY = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/geography/regions.json'), 'utf8'))
const REGION_IDS = new Set((REGION_REGISTRY.regions || []).map(region => region.id))

export function validateRegistry(registry) {
  if (!Array.isArray(registry.destinations)) throw Error("registry.destinations must be an array.");
  const ids = new Set(), routes = new Set();
  for (const destination of registry.destinations) {
    if (!destination.id || ids.has(destination.id)) throw Error("Missing or duplicate destination ID: " + destination.id);
    ids.add(destination.id);
    if (!destination.route || routes.has(destination.route)) throw Error("Missing or duplicate destination route: " + destination.route);
    routes.add(destination.route);
    if (!Number.isFinite(destination.coordinates?.lat) || destination.coordinates.lat < -90 || destination.coordinates.lat > 90 || !Number.isFinite(destination.coordinates?.lon) || destination.coordinates.lon < -180 || destination.coordinates.lon > 180) throw Error("Invalid representative coordinates for " + destination.id);
    if (!Array.isArray(destination.supported_languages) || !destination.supported_languages.length) throw Error("Missing supported languages for " + destination.id);
    if (destination.discovery_scope !== undefined && !["global","local_cluster","regional"].includes(destination.discovery_scope)) throw Error("Invalid discovery_scope for " + destination.id + ": " + destination.discovery_scope);\n    if (destination.discovery_scope === "regional" && destination.type !== "region") throw Error("Regional discovery_scope requires type region: " + destination.id);
    if (destination.type === "region" && destination.discovery_scope === "local_cluster") throw Error("Regional hub cannot be a local cluster member: " + destination.id);
    if (destination.local_discovery_mode !== undefined && !["all_members","nearest_eight"].includes(destination.local_discovery_mode)) throw Error("Invalid local_discovery_mode for " + destination.id + ": " + destination.local_discovery_mode);
    if (destination.local_discovery_group !== undefined && !/^[a-z0-9][a-z0-9-]*$/.test(destination.local_discovery_group)) throw Error("Invalid local_discovery_group for " + destination.id + ": " + destination.local_discovery_group);
    if (destination.local_discovery_mode !== undefined && destination.discovery_scope !== "local_cluster") throw Error("local_discovery_mode requires discovery_scope local_cluster: " + destination.id);
    if (destination.local_discovery_group !== undefined && destination.local_discovery_mode !== "nearest_eight") throw Error("local_discovery_group requires local_discovery_mode nearest_eight: " + destination.id);
    if (destination.local_discovery_mode === "nearest_eight" && !destination.local_discovery_group) throw Error("nearest_eight requires local_discovery_group: " + destination.id);
  }
  for (const destination of registry.destinations) {
    if (destination.parent_id && !ids.has(destination.parent_id) && !REGION_IDS.has(destination.parent_id)) throw Error("Unknown parent_id for " + destination.id + ": " + destination.parent_id);
    if (destination.discovery_scope === "local_cluster") {
      // A standalone landmark may temporarily have no city hub. Keep it out of the global network;
      // it must not join local nearest-eight until a real global parent is available.
      if (!destination.parent_id) {
        if (destination.local_discovery_mode || destination.local_discovery_group) {
          throw Error("An unparented local_cluster destination cannot join local nearest-eight: " + destination.id);
        }
        continue;
      }
      const parent = registry.destinations.find(item => item.id === destination.parent_id);
      if (!parent || parent.discovery_scope === "local_cluster") throw Error("A local_cluster parent must be a global destination: " + destination.id);
      if (destination.parent_id === destination.id) throw Error("A destination cannot be its own parent: " + destination.id);
    }
  }
  return true;
}
