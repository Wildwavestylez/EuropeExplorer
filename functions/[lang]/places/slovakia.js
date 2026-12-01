import { COUNTRY_GUIDES } from '../../_data/country-guides.js'
import { renderCountryGuide } from '../../_lib/country-guide-renderer.js'

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  return renderCountryGuide(COUNTRY_GUIDES.slovakia, lang)
}
