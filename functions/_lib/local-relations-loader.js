// Generated local landmark relation-shard loader. Do not edit by hand.
// These imports are separate from the global nearest-eight relation loader.
const loaders = {};

export async function getLocalLandmarkRelations(id) {
  const load = loaders[id];
  if (!load) return null;
  const module = await load();
  return module.default?.locales ?? null;
}
