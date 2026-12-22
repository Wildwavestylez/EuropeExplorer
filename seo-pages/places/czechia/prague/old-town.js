export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  const supported = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
  if (!supported.includes(lang)) return new Response('Not found', { status: 404 })
  return Response.redirect('https://europe-explorer.org/' + lang + '/places/czechia/prague/old-town-square', 301)
}
