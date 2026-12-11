import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/adrspasske-skaly'
// Global natural destination: sandstone rock city in the Broumovsko landscape.
// Seven localized variants are checked against the shared editorial contract.
// Each localized editorial story is kept within the 700–800 character target.
const DESTINATION_ID = 'cz-adrspasske-skaly'
const CENTER = { lat: '50.615375', lon: '16.122862', zoom: '14' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Starosta_a_Starostov%C3%A1.jpg/1280px-Starosta_a_Starostov%C3%A1.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Starosta_a_Starostov%C3%A1.jpg',
  author: 'BKaroli',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Adršpašské skály – pískovcové skalní město v Broumovsku | Europe Explorer",
    "description": "Objevte Adršpašské skály: pískovcové věže, soutěsky, vodopády, jezírko s pramicemi i příběh návštěvy J. W. Goetha.",
    "kicker": "Kamenné město vytesané vodou a časem",
    "lead": "Vysoké pískovcové věže, úzké soutěsky a tichá jezírka vytvářejí krajinu, která působí jako město z jiného světa. Adršpašské skály patří k nejvýraznějším přírodním scenériím Česka.",
    "support": "Na mapě Europe Exploreru prozkoumáte vstup do skalního města, hlavní okruh, vodopády i okolní krajinu Broumovska.",
    "cta": "Prozkoumat Adršpašské skály",
    "storyTitle": "Příběh skalního města",
    "factLabel": "Věděli jste?",
    "fact": "Homole cukru je nahoře široká přibližně 13 metrů, zatímco její spodní část má jen asi 3 metry.",
    "imageAlt": "Pískovcové věže Starosta a Starostová v Adršpašských skalách",
    "back": "Zpět na Východní Čechy",
    "story": "Adršpašské skály vznikly z písku usazeného na dně křídového moře před zhruba 90 miliony let. Déšť, mráz, vítr a gravitace později pískovec rozčlenily do věží, soutěsek a úzkých průchodů, které připomínají kamenné město. První návštěvníci sem přicházeli na počátku 18. století; roku 1790 je obdivoval také Johann Wolfgang Goethe. Požár v roce 1824 odkryl skalní labyrint a usnadnil přístup. Baron Ludvík Karel Nádherný od roku 1828 podporoval budování cest a vyhlídek; roku 1839 nechal postavit Gotickou branku. Okruh míjí vodopády, jezírko s pramicemi i útvary Homole cukru, Džbán, Milenci a Starosta se Starostovou. Území je národní přírodní rezervací od roku 1933 a součástí CHKO Broumovsko od roku 1991. Křehkou krajinu poznávejte pomalu, po značených cestách a s respektem k přírodě."
  },
  "de": {
    "locale": "de_DE",
    "title": "Adersbacher Felsen – die Felsenstadt in Böhmen | Europe Explorer",
    "description": "Entdecken Sie die Adersbacher Felsen mit Sandsteintürmen, Schluchten, Wasserfällen, Bootsfahrt und der Geschichte von Goethes Besuch.",
    "kicker": "Eine steinerne Stadt, von Wasser und Zeit geformt",
    "lead": "Hohe Sandsteintürme, enge Schluchten und stille Teiche bilden eine Landschaft wie aus einer anderen Welt. Die Adersbacher Felsen gehören zu den eindrucksvollsten Naturkulissen Tschechiens.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte den Eingang, den Rundweg, die Wasserfälle und die Landschaft von Broumovsko.",
    "cta": "Adersbacher Felsen entdecken",
    "storyTitle": "Die Geschichte einer Felsenstadt",
    "factLabel": "Schon gewusst?",
    "fact": "Der Zuckerhut ist oben etwa 13 Meter breit, während seine Basis nur rund 3 Meter misst.",
    "imageAlt": "Die Sandsteintürme Bürgermeister und Bürgermeisterin in den Adersbacher Felsen",
    "back": "Zurück nach Ostböhmen",
    "story": "Die Adersbacher Felsen entstanden vor rund 90 Millionen Jahren aus Sand am Grund eines Kreidemeeres. Wasser, Frost, Wind und Schwerkraft formten den Sandstein zu Türmen, Schluchten und engen Durchgängen – einer steinernen Stadt. Erste Besucher kamen im frühen 18. Jahrhundert; 1790 wanderte auch Goethe hierher. Ein Waldbrand 1824 machte das Felsenlabyrinth zugänglicher. Ab 1828 ließ Baron Ludvík Karel Nádherný Wege anlegen; 1839 entstand das Gotische Tor. Der Rundweg führt an Wasserfällen, einem See mit Kahnfahrten und Formationen wie Zuckerhut, Krug, Liebespaar sowie Bürgermeister und Bürgermeisterin vorbei. Seit 1933 ist das Gebiet Naturreservat, seit 1991 gehört es zum Landschaftsschutzgebiet Broumovsko. Erkunden Sie die Felsen auf markierten Wegen und mit Rücksicht auf die Natur."
  },
  "en": {
    "locale": "en_US",
    "title": "Adršpach Rocks – a sandstone city shaped by time | Europe Explorer",
    "description": "Discover the Adršpach Rocks: sandstone towers, narrow gorges, waterfalls, a boat lake and the story of Goethe’s visit.",
    "kicker": "A stone city carved by water and time",
    "lead": "Towering sandstone pillars, narrow ravines and quiet pools create a landscape that feels like another world. The Adršpach Rocks are among Czechia’s most striking natural sights.",
    "support": "Explore the rock-city entrance, main walking circuit, waterfalls and the wider Broumovsko landscape on the Europe Explorer map.",
    "cta": "Explore the Adršpach Rocks",
    "storyTitle": "The story of a city of stone",
    "factLabel": "Did you know?",
    "fact": "The Sugar Loaf is about 13 metres wide at the top, while its base is only around 3 metres across.",
    "imageAlt": "The Mayor and Mayoress sandstone towers in the Adršpach Rocks",
    "back": "Back to East Bohemia",
    "story": "Formed from sand on the floor of a Cretaceous sea around 90 million years ago, the Adršpach Rocks were carved by water, frost, wind and gravity into towers, gorges and narrow passages – a city of stone. Visitors began arriving in the early 18th century; Goethe came in 1790. A forest fire in 1824 opened the labyrinth. From 1828, Baron Ludvík Karel Nádherný developed paths and in 1839 commissioned the Gothic Gate. The circuit passes waterfalls, a lake with boat rides and formations such as the Sugar Loaf, Pitcher, Lovers and Mayor and Mayoress. The area has been a national nature reserve since 1933 and part of the Broumovsko Protected Landscape Area since 1991. Explore slowly, stay on marked paths and respect its fragile wildlife."
  },
  "es": {
    "locale": "es_ES",
    "title": "Rocas de Adršpach – una ciudad de arenisca en Chequia | Europe Explorer",
    "description": "Descubre las Rocas de Adršpach: torres de arenisca, desfiladeros, cascadas, un lago con barcas y la visita de Goethe.",
    "kicker": "Una ciudad de piedra esculpida por el agua y el tiempo",
    "lead": "Altas torres de arenisca, gargantas estrechas y pequeños lagos forman un paisaje que parece de otro mundo. Las Rocas de Adršpach son uno de los escenarios naturales más impresionantes de Chequia.",
    "support": "Explora en el mapa de Europe Explorer la entrada, el circuito principal, las cascadas y el paisaje de Broumovsko.",
    "cta": "Explorar las Rocas de Adršpach",
    "storyTitle": "La historia de una ciudad de piedra",
    "factLabel": "¿Sabías que…?",
    "fact": "El Pan de Azúcar mide unos 13 metros de ancho en la parte superior, pero solo 3 metros en la base.",
    "imageAlt": "Las torres de arenisca del Alcalde y la Alcaldesa en las Rocas de Adršpach",
    "back": "Volver a Bohemia Oriental",
    "story": "Las Rocas de Adršpach se formaron con arenas depositadas en un mar cretácico hace unos 90 millones de años. La erosión esculpió la arenisca en torres, desfiladeros y pasadizos: una ciudad de piedra. Los primeros visitantes llegaron en el siglo XVIII; Goethe estuvo aquí en 1790. Un incendio en 1824 despejó el bosque y facilitó el acceso. Desde 1828, el barón Ludvík Karel Nádherný impulsó los caminos y en 1839 mandó levantar la Puerta Gótica. El recorrido pasa junto a cascadas, un lago con paseos en barca y formaciones como el Pan de Azúcar, la Jarra, los Enamorados y el Alcalde y la Alcaldesa. Es reserva natural nacional desde 1933 y parte del Área Protegida de Broumovsko desde 1991. Recorre este paisaje frágil sin prisa, por senderos señalizados y respetando la naturaleza."
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Rochers d’Adršpach – une cité de grès façonnée par le temps | Europe Explorer",
    "description": "Découvrez les rochers d’Adršpach : tours de grès, gorges, cascades, lac avec promenade en barque et visite de Goethe.",
    "kicker": "Une ville de pierre sculptée par l’eau et le temps",
    "lead": "De hautes tours de grès, des gorges étroites et des petits lacs composent un paysage presque irréel. Les rochers d’Adršpach comptent parmi les sites naturels les plus saisissants de Tchéquie.",
    "support": "Explorez sur la carte Europe Explorer l’entrée, le circuit principal, les cascades et les paysages de Broumovsko.",
    "cta": "Explorer les rochers d’Adršpach",
    "storyTitle": "L’histoire d’une ville de pierre",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le Pain de sucre mesure environ 13 mètres de large au sommet, mais seulement 3 mètres à sa base.",
    "imageAlt": "Les tours de grès du Maire et de son épouse dans les rochers d’Adršpach",
    "back": "Retour en Bohême orientale",
    "story": "Les rochers d’Adršpach sont issus de sables déposés au fond d’une mer du Crétacé il y a environ 90 millions d’années. L’érosion a sculpté le grès en tours, gorges et passages étroits : une ville de pierre. Les premiers visiteurs sont arrivés au XVIIIe siècle ; Goethe y est venu en 1790. Un incendie en 1824 a dégagé la forêt et facilité l’accès. Dès 1828, le baron Ludvík Karel Nádherný a fait aménager des chemins ; la porte gothique date de 1839. Le circuit passe près de cascades, d’un lac avec promenade en barque et de formations comme le Pain de sucre, la Cruche, les Amoureux et le Maire et son épouse. Le site est réserve naturelle nationale depuis 1933 et fait partie de la zone protégée de Broumovsko depuis 1991. Découvrez ce paysage fragile à votre rythme, sur les sentiers balisés."
  },
  "it": {
    "locale": "it_IT",
    "title": "Rocce di Adršpach – una città di arenaria scolpita dal tempo | Europe Explorer",
    "description": "Scopri le rocce di Adršpach: torri di arenaria, gole, cascate, un lago con barche e la visita di Goethe.",
    "kicker": "Una città di pietra scolpita dall’acqua e dal tempo",
    "lead": "Alte torri di arenaria, gole strette e piccoli laghi creano un paesaggio quasi irreale. Le rocce di Adršpach sono tra gli scenari naturali più suggestivi della Cechia.",
    "support": "Esplora sulla mappa di Europe Explorer l’ingresso, il percorso principale, le cascate e il paesaggio di Broumovsko.",
    "cta": "Esplora le rocce di Adršpach",
    "storyTitle": "La storia di una città di pietra",
    "factLabel": "Lo sapevi?",
    "fact": "La formazione Pan di zucchero è larga circa 13 metri in cima, ma solo 3 metri alla base.",
    "imageAlt": "Le torri di arenaria del Sindaco e della Sindaca nelle rocce di Adršpach",
    "back": "Torna in Boemia orientale",
    "story": "Le rocce di Adršpach nacquero da sabbie depositate sul fondo di un mare cretacico circa 90 milioni di anni fa. Acqua, gelo, vento e gravità scolpirono l’arenaria in torri, gole e passaggi stretti: una città di pietra. I primi visitatori arrivarono nel XVIII secolo; Goethe venne qui nel 1790. Un incendio nel 1824 liberò il bosco e rese il labirinto accessibile. Dal 1828 il barone Ludvík Karel Nádherný promosse i sentieri; nel 1839 fece costruire la Porta Gotica. Il percorso passa accanto a cascate, a un lago con gite in barca e a formazioni come il Pan di zucchero, la Brocca, gli Amanti e il Sindaco con la Sindaca. È riserva naturale nazionale dal 1933 e parte dell’area protetta di Broumovsko dal 1991. Esplora con calma questo paesaggio fragile, restando sui sentieri segnalati."
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Rotsen van Adršpach – een zandstenen stad gevormd door de tijd | Europe Explorer",
    "description": "Ontdek de rotsen van Adršpach: zandstenen torens, kloven, watervallen, een meertje met bootjes en het bezoek van Goethe.",
    "kicker": "Een stenen stad, uitgesleten door water en tijd",
    "lead": "Hoge zandstenen torens, smalle kloven en stille meertjes vormen een landschap dat uit een andere wereld lijkt te komen. De rotsen van Adršpach behoren tot de indrukwekkendste natuurgebieden van Tsjechië.",
    "support": "Ontdek op de Europe Explorer-kaart de ingang, de hoofdroute, watervallen en het landschap van Broumovsko.",
    "cta": "Ontdek de rotsen van Adršpach",
    "storyTitle": "Het verhaal van een stad van steen",
    "factLabel": "Wist je dat?",
    "fact": "De Suikerhoed is bovenaan ongeveer 13 meter breed, terwijl de voet slechts zo’n 3 meter meet.",
    "imageAlt": "De zandstenen torens Burgemeester en Burgemeestersvrouw in de rotsen van Adršpach",
    "back": "Terug naar Oost-Bohemen",
    "story": "De rotsen van Adršpach ontstonden uit zand op de bodem van een Krijtzee, ongeveer 90 miljoen jaar geleden. Erosie vormde het zandsteen tot torens, kloven en smalle doorgangen: een stad van steen. De eerste bezoekers kwamen in de achttiende eeuw; Goethe bezocht het gebied in 1790. Een bosbrand in 1824 maakte het labyrint toegankelijker. Vanaf 1828 liet baron Ludvík Karel Nádherný paden aanleggen; in 1839 bouwde hij de Gotische Poort. De route voert langs watervallen, een meertje met boottochten en formaties zoals de Suikerhoed, de Kan, de Geliefden en de Burgemeester met zijn vrouw. Het gebied is sinds 1933 een nationaal natuurreservaat en maakt sinds 1991 deel uit van het beschermde landschap Broumovsko. Verken dit kwetsbare landschap rustig, blijf op gemarkeerde paden en respecteer de natuur."
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character])
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({
    view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon,
    zoom: CENTER.zoom, lang
  }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) {
    return new Response('Not found', {
      status: 404,
      headers: { 'content-type': 'text/plain; charset=utf-8' }
    })
  }

  const t = LANGS[lang]
  const region = (regionRegistry.regions || []).find(item =>
    item.id === 'cz-east-bohemia' &&
    item.record_status === 'active' &&
    ['source_implemented', 'published'].includes(item.publication_status) &&
    item.route && item.supported_languages?.includes(lang) &&
    item.destination_ids?.includes(DESTINATION_ID)
  )
  const regionName = region?.localized_names?.[lang] || 'Východní Čechy'
  const canonical = SITE + '/' + lang + SLUG
  const regionUrl = region ? SITE + '/' + lang + region.route : SITE + '/' + lang + '/places/czechia'
  const alternates = SUPPORTED.map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">'
  ).join('\n')
  const languageLinks = SUPPORTED.map(code =>
    '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
    (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>'
  ).join('')
  const breadcrumbHtml = '<nav class="crumb" aria-label="Breadcrumb">' +
    '<a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    (region
      ? '<a href="/' + lang + region.route + '">' + escapeHtml(regionName) + '</a>'
      : '<span>' + escapeHtml(regionName) + '</span>') +
    '<span aria-hidden="true">›</span><span aria-current="page">Adršpašské skály</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Landform',
      name: 'Adršpašské skály',
      alternateName: ['Adršpašsko-teplické skály', 'Adršpach Rocks', 'Adersbacher Felsen'],
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 50.615375, longitude: 16.122862 },
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Hradec Králové Region, Czechia' }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: regionName, item: regionUrl },
        { '@type': 'ListItem', position: 3, name: 'Adršpašské skály', item: canonical }
      ]
    }
  ]
  const html = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumbHtml}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Adršpašské skály</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="851" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${await destinationDiscoveryHtml(lang, DESTINATION_ID)}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${region?.route || '/places/czechia'}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
