import { getSql, json, errorResponse } from './_lib/db.js'
import destinationRegistry from '../../data/geography/registry.json' assert { type: 'json' }

const LANGUAGES = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

export async function onRequestGet(context) {
  try {
    const sql = getSql(context)
    const rows = await sql`
      SELECT destination_id, source_post_url, updated_at
      FROM public.highlight_of_the_day
      WHERE id = 1
      LIMIT 1
    `
    if (!rows.length) return json({ highlight: null })

    const configuredId = String(rows[0].destination_id || '')
    const destination = destinationRegistry.destinations.find(item =>
      item.id === configuredId
      && item.record_status === 'active'
      && item.publication_status === 'published'
      && item.deployment_verified === true
      && typeof item.route === 'string'
      && item.route.startsWith('/places/')
    )
    if (!destination) return json({ highlight: null })

    return new Response(JSON.stringify({
      highlight: {
        id: destination.id,
        name: destination.name,
        localized_names: destination.localized_names || {},
        route: destination.route,
        supported_languages: destination.supported_languages || LANGUAGES,
        source_post_url: rows[0].source_post_url || null,
        updated_at: rows[0].updated_at || null,
      },
    }), {
      headers: {
        'content-type': 'application/json; charset=utf-8',
        'cache-control': 'public, max-age=30, s-maxage=60, stale-while-revalidate=300',
      },
    })
  } catch (error) {
    return errorResponse(error, context.request, 'highlight_read')
  }
}
