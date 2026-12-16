import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/weissensee'
const DESTINATION_ID = 'at-weissensee'
const CENTER = { lat: '46.71795', lon: '13.29024', zoom: '14' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const COUNTRY = { cs: 'Rakousko', de: 'Österreich', en: 'Austria', es: 'Austria', fr: 'Autriche', it: 'Austria', nl: 'Oostenrijk' }
const REGION = { cs: 'Korutany', de: 'Kärnten', en: 'Carinthia', es: 'Carintia', fr: 'Carinthie', it: 'Carinzia', nl: 'Karinthië' }
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Aerial_image_of_Wei%C3%9Fensee%2C_Carinthia_%28view_from_the_southeast%29.jpg/1280px-Aerial_image_of_Wei%C3%9Fensee%2C_Carinthia_%28view_from_the_southeast%29.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Aerial_image_of_Wei%C3%9Fensee%2C_Carinthia_%28view_from_the_southeast%29.jpg",
  "author": "Carsten Steger",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 1280,
  "height": 877
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "name": "Weißensee",
    "title": "Weißensee – obec, alpské jezero a přírodní park v Korutanech | Europe Explorer",
    "description": "Poznejte Weißensee v Korutanech: obec u jezera v nadmořské výšce 930 metrů, přírodní park a krajinu s převážně nezastavěnými břehy.",
    "kicker": "Alpská obec mezi průzračným jezerem a chráněnou krajinou",
    "lead": "Weißensee spojuje horskou obec Techendorf s jezerem, jehož většina břehů zůstává volná a přírodní. Vysoko v Gailtalských Alpách tu ochrana krajiny utváří každodenní život i cestování.",
    "support": "Prozkoumejte Techendorf, jezero Weißensee a okolní alpskou krajinu na mapě Europe Exploreru.",
    "cta": "Objevit Weißensee na mapě",
    "storyTitle": "Obec a jezero, které chrání společnou krajinu",
    "factLabel": "Věděli jste?",
    "fact": "Naturpark Weißensee byl vyhlášen Korutany 9. května 2006. Jeho území zahrnuje přibližně 7 640 hektarů chráněné krajiny.",
    "imageAlt": "Letecký pohled na dlouhé jezero Weißensee zasazené mezi zalesněné alpské svahy.",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_AT",
    "name": "Weißensee",
    "title": "Weißensee – Gemeinde, Alpensee und Naturpark in Kärnten | Europe Explorer",
    "description": "Entdecken Sie Weißensee in Kärnten: die Gemeinde am 930 Meter hoch gelegenen Alpensee, den Naturpark und seine weitgehend unverbauten Ufer.",
    "kicker": "Eine alpine Gemeinde zwischen klarem See und geschützter Landschaft",
    "lead": "Weißensee verbindet den Hauptort Techendorf mit einem See, dessen Ufer größtenteils naturbelassen geblieben sind. In den Gailtaler Alpen prägt der Schutz der Landschaft den Alltag und das Reisen.",
    "support": "Entdecken Sie Techendorf, den Weißensee und die alpine Umgebung auf der Europe-Explorer-Karte.",
    "cta": "Weißensee auf der Karte entdecken",
    "storyTitle": "Gemeinde und See in einer geschützten Landschaft",
    "factLabel": "Schon gewusst?",
    "fact": "Der Naturpark Weißensee wurde am 9. Mai 2006 vom Land Kärnten eingerichtet. Sein Gebiet umfasst rund 7.640 Hektar geschützte Landschaft.",
    "imageAlt": "Luftbild des langgestreckten Weißensees zwischen bewaldeten alpinen Berghängen.",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_AT",
    "name": "Weißensee",
    "title": "Weißensee – Carinthian village, Alpine lake and nature park | Europe Explorer",
    "description": "Discover Weißensee in Carinthia: the municipality beside a lake at 930 metres, its protected nature park and largely undeveloped shores.",
    "kicker": "An Alpine community between clear water and protected landscapes",
    "lead": "Weißensee brings together the village of Techendorf and a lake whose shores have largely remained natural. High in the Gailtal Alps, landscape protection shapes both local life and the visitor experience.",
    "support": "Explore Techendorf, Lake Weißensee and the surrounding Alpine landscape on the Europe Explorer map.",
    "cta": "Explore Weißensee on the map",
    "storyTitle": "A community and a lake within a protected landscape",
    "factLabel": "Did you know?",
    "fact": "The Weißensee Nature Park was designated by the state of Carinthia on 9 May 2006. It covers around 7,640 hectares of protected landscape.",
    "imageAlt": "Aerial view of long Lake Weißensee set among wooded Alpine slopes.",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_AT",
    "name": "Weißensee",
    "title": "Weißensee – municipio, lago alpino y parque natural de Carintia | Europe Explorer",
    "description": "Descubra Weißensee, en Carintia: un municipio junto a un lago a 930 metros de altitud, su parque natural y unas orillas mayoritariamente intactas.",
    "kicker": "Una comunidad alpina entre aguas claras y naturaleza protegida",
    "lead": "Weißensee reúne la localidad de Techendorf y un lago cuyas orillas se han conservado en gran parte naturales. En los Alpes del valle del Gail, la protección del paisaje forma parte de la vida cotidiana y de la visita.",
    "support": "Explore Techendorf, el lago Weißensee y el paisaje alpino de los alrededores en el mapa de Europe Explorer.",
    "cta": "Explorar Weißensee en el mapa",
    "storyTitle": "Un municipio y un lago dentro de un paisaje protegido",
    "factLabel": "¿Sabía que…?",
    "fact": "El estado de Carintia declaró el Parque Natural de Weißensee el 9 de mayo de 2006. Abarca unas 7.640 hectáreas de paisaje protegido.",
    "imageAlt": "Vista aérea del alargado lago Weißensee entre laderas alpinas boscosas.",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_AT",
    "name": "Weißensee",
    "title": "Weißensee – commune, lac alpin et parc naturel de Carinthie | Europe Explorer",
    "description": "Découvrez Weißensee en Carinthie : une commune au bord d’un lac à 930 mètres, son parc naturel et ses rives largement préservées.",
    "kicker": "Une communauté alpine entre eau limpide et nature protégée",
    "lead": "Weißensee associe le village de Techendorf à un lac dont les rives sont restées en grande partie naturelles. Dans les Alpes de la vallée de la Gail, la protection du paysage façonne la vie locale et la découverte du territoire.",
    "support": "Explorez Techendorf, le lac Weißensee et le paysage alpin environnant sur la carte Europe Explorer.",
    "cta": "Explorer Weißensee sur la carte",
    "storyTitle": "Une commune et un lac au cœur d’un paysage protégé",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le Land de Carinthie a créé le parc naturel de Weißensee le 9 mai 2006. Il couvre environ 7 640 hectares de paysage protégé.",
    "imageAlt": "Vue aérienne du long lac Weißensee niché entre des versants alpins boisés.",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_AT",
    "name": "Weißensee",
    "title": "Weißensee – comune, lago alpino e parco naturale in Carinzia | Europe Explorer",
    "description": "Scopri Weißensee in Carinzia: il comune accanto a un lago a 930 metri, il parco naturale e le rive in gran parte incontaminate.",
    "kicker": "Una comunità alpina tra acque limpide e paesaggio protetto",
    "lead": "Weißensee unisce il centro abitato di Techendorf a un lago le cui rive sono rimaste in gran parte naturali. Nelle Alpi della valle della Gail, la tutela del paesaggio caratterizza la vita locale e l’esperienza dei visitatori.",
    "support": "Esplora Techendorf, il lago Weißensee e il paesaggio alpino circostante sulla mappa di Europe Explorer.",
    "cta": "Esplora Weißensee sulla mappa",
    "storyTitle": "Un comune e un lago in un paesaggio protetto",
    "factLabel": "Lo sapevi?",
    "fact": "Il Land Carinzia ha istituito il Parco Naturale Weißensee il 9 maggio 2006. L’area comprende circa 7.640 ettari di paesaggio protetto.",
    "imageAlt": "Veduta aerea del lungo lago Weißensee tra i versanti alpini ricoperti di boschi.",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_AT",
    "name": "Weißensee",
    "title": "Weißensee – gemeente, bergmeer en natuurpark in Karinthië | Europe Explorer",
    "description": "Ontdek Weißensee in Karinthië: de gemeente bij een bergmeer op 930 meter, het natuurpark en de grotendeels onbebouwde oevers.",
    "kicker": "Een Alpengemeenschap tussen helder water en beschermde natuur",
    "lead": "Weißensee verbindt het dorp Techendorf met een meer waarvan de oevers grotendeels natuurlijk zijn gebleven. Hoog in de Gailtaler Alpen bepaalt landschapsbescherming zowel het dagelijks leven als het bezoek.",
    "support": "Verken Techendorf, de Weißensee en het omliggende Alpenlandschap op de kaart van Europe Explorer.",
    "cta": "Ontdek Weißensee op de kaart",
    "storyTitle": "Een gemeente en een meer in een beschermd landschap",
    "factLabel": "Wist je dat?",
    "fact": "De deelstaat Karinthië riep het Naturpark Weißensee op 9 mei 2006 uit. Het omvat ongeveer 7.640 hectare beschermd landschap.",
    "imageAlt": "Luchtfoto van de langgerekte Weißensee tussen beboste Alpenglooiingen.",
    "back": "Terug naar Europe Explorer"
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character])
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const region = (regionRegistry.regions || []).find(item => item.id === 'at-kaernten' && item.record_status === 'active' && ['source_implemented', 'published'].includes(item.publication_status) && item.route && item.supported_languages?.includes(lang))
  const regionName = region?.localized_names?.[lang] || REGION[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumbHtml = '<nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span>' + (region ? '<a href="/' + lang + region.route + '">' + escapeHtml(regionName) + '</a>' : '<span>' + escapeHtml(regionName) + '</span>') + '<span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(t.name) + '</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristDestination', name: t.name, alternateName: ['Gemeinde Weißensee', 'Weißensee lake', 'Naturpark Weißensee', 'Techendorf'], description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: Number(CENTER.lat), longitude: Number(CENTER.lon) }, containedInPlace: { '@type': 'AdministrativeArea', name: regionName + ', ' + COUNTRY[lang] }, image: PHOTO.src, sameAs: ['https://www.kaernten.at/seen/weissensee/', 'https://www.weissensee.com/', 'https://www.naturparke.at/naturpark/kaernten/weissensee/', PHOTO.filePage] },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + COUNTRY_PATH }, ...(region ? [{ '@type': 'ListItem', position: 2, name: regionName, item: SITE + '/' + lang + region.route }] : []), { '@type': 'ListItem', position: region ? 3 : 2, name: t.name, item: canonical } ] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="' + PHOTO.width + '"><meta property="og:image:height" content="' + PHOTO.height + '"><meta property="og:image:type" content="image/jpeg">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}',
    '.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style></head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark" aria-hidden="true">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero">' + breadcrumbHtml + '<div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.name) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + escapeHtml(mapUrl(lang)) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="' + PHOTO.width + '" height="' + PHOTO.height + '" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
