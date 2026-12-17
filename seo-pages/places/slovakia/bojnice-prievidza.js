const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];

export async function onRequestGet({ params }) {
  const lang = String(params.lang || "").toLowerCase();
  if (!SUPPORTED.includes(lang)) return new Response("Not found", { status: 404 });
  return new Response(null, {
    status: 301,
    headers: {
      location: "/" + lang + "/places/slovakia/trencin-region",
      "cache-control": "public, max-age=86400"
    }
  });
}
