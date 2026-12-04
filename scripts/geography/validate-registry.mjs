export function validateRegistry(registry) {
  if (!Array.isArray(registry.destinations)) throw Error("registry.destinations must be an array.");
  const ids = new Set();
  const routes = new Set();

  for (const destination of registry.destinations) {
    if (!destination.id || ids.has(destination.id)) {
      throw Error("Missing or duplicate destination ID: " + destination.id);
    }
    ids.add(destination.id);

    if (!destination.route || routes.has(destination.route)) {
      throw Error("Missing or duplicate destination route: " + destination.route);
    }
    routes.add(destination.route);

    if (
      !Number.isFinite(destination.coordinates?.lat)
      || destination.coordinates.lat < -90
      || destination.coordinates.lat > 90
      || !Number.isFinite(destination.coordinates?.lon)
      || destination.coordinates.lon < -180
      || destination.coordinates.lon > 180
    ) {
      throw Error("Invalid representative coordinates for " + destination.id);
    }

    if (!Array.isArray(destination.supported_languages) || !destination.supported_languages.length) {
      throw Error("Missing supported languages for " + destination.id);
    }
  }

  for (const destination of registry.destinations) {
    if (destination.parent_id && !ids.has(destination.parent_id)) {
      throw Error("Unknown parent_id for " + destination.id + ": " + destination.parent_id);
    }
  }
  return true;
}
