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
    if (destination.discovery_scope !== undefined && !["global","local_cluster"].includes(destination.discovery_scope)) throw Error("Invalid discovery_scope for " + destination.id + ": " + destination.discovery_scope);
  }
  for (const destination of registry.destinations) {
    if (destination.parent_id && !ids.has(destination.parent_id)) throw Error("Unknown parent_id for " + destination.id + ": " + destination.parent_id);
    if (destination.discovery_scope === "local_cluster") {
      if (!destination.parent_id) throw Error("A local_cluster destination requires parent_id: " + destination.id);
      const parent = registry.destinations.find(item => item.id === destination.parent_id);
      if (!parent || parent.discovery_scope === "local_cluster") throw Error("A local_cluster parent must be a global destination: " + destination.id);
      if (destination.parent_id === destination.id) throw Error("A destination cannot be its own parent: " + destination.id);
    }
  }
  return true;
}
