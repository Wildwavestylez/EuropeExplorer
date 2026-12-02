import relationsData from '../../data/geography/relations-data.js'

const COPY = {
  cs: { eyebrow: 'DALŠÍ MÍSTA V DOSAHU', title: 'Pokračujte v objevování Evropy', intro: 'Osm nejbližších dalších destinací podle přímé vzdálenosti.', distance: 'přibližně' },
  de: { eyebrow: 'WEITERE ZIELE IN DER NÄHE', title: 'Europa weiter entdecken', intro: 'Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung.', distance: 'ca.' },
  en: { eyebrow: 'MORE PLACES WITHIN REACH', title: 'Keep exploring Europe', intro: 'The eight closest other destinations by straight-line distance.', distance: 'approx.' },
  es: { eyebrow: 'OTROS LUGARES CERCANOS', title: 'Sigue descubriendo Europa', intro: 'Los otros ocho destinos más cercanos en línea recta.', distance: 'aprox.' },
  fr: { eyebrow: 'AUTRES LIEUX À PROXIMITÉ', title: 'Continuez à explorer l’Europe', intro: 'Les huit autres destinations les plus proches à vol d’oiseau.', distance: 'env.' },
  it: { eyebrow: 'ALTRE METE NEI DINTORNI', title: 'Continua a esplorare l’Europa', intro: 'Le altre otto destinazioni più vicine in linea d’aria.', distance: 'circa' },
  nl: { eyebrow: 'ANDERE PLEKKEN IN DE BUURT', title: 'Ontdek verder in Europa', intro: 'De acht dichtstbijzijnde andere bestemmingen in vogelvlucht.', distance: 'ca.' }
}

function esc(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

export function destinationRelated(lang, destinationId) {
  const t = COPY[lang]
  if (!t) return ''
  const links = relationsData.relations?.[destinationId]?.[lang] ?? []
  if (!links.length) return ''
  const cards = links.map(item => '<a href="/' + lang + esc(item.route) + '" style="display:block;padding:18px;border:1px solid #34495b;border-radius:12px;background:#142437;color:#eef2f4;text-decoration:none"><strong style="display:block;margin-bottom:7px">' + esc(item.name) + '</strong><span style="display:block;color:#aab8c2;font-size:13px;line-height:1.55">' + esc(item.type.replace(/_/g, ' ')) + '</span><span style="display:block;margin-top:12px;color:#e5a45f;font:11px monospace">' + esc(t.distance) + ' ' + item.distance_km + ' km</span></a>').join('')
  return '<section aria-labelledby="destination-related-title" style="padding:34px clamp(22px,5.5vw,90px);border-top:1px solid #263647"><div style="max-width:1180px;margin:0 auto"><p style="color:#e5a45f;font:11px monospace;letter-spacing:1.5px;text-transform:uppercase">' + esc(t.eyebrow) + '</p><h2 id="destination-related-title" style="font:700 clamp(22px,3vw,32px) Manrope,sans-serif;color:#f4f1e9;margin:8px 0">' + esc(t.title) + '</h2><p style="color:#aab8c2;line-height:1.7;max-width:720px">' + esc(t.intro) + '</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;margin:22px 0">' + cards + '</div></div></section>'
}
