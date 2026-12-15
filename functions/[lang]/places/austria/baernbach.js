import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/baernbach'
const DESTINATION_ID = 'at-baernbach'
const CENTER = { lat: '47.070260', lon: '15.125580', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/steiermark'
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/a/a0/WTK_B%C3%A4rnbach_20266534.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:WTK_B%C3%A4rnbach_20266534.jpg',
  author: 'Z thomas',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 7536,
  height: 5024
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Štýrsko",
    "title": "Bärnbach – Hundertwasserův kostel, sklářství a hornická historie | Europe Explorer",
    "description": "Objevte Bärnbach v západním Štýrsku: kostel sv. Barbory podle Friedensreicha Hundertwassera, sklářskou tradici a dědictví těžby uhlí.",
    "kicker": "Město skla a barevné architektury v údolí Kainachu",
    "lead": "Bärnbach spojuje průmyslovou minulost sklářů a horníků s uměním. Jeho nejvýraznější dominantou je kostel svaté Barbory, který proměnil Friedensreich Hundertwasser; nedaleko připomíná místní řemeslo Stölzle Glas-Center.",
    "support": "Prozkoumejte kostel svaté Barbory, historické centrum i sklářské dědictví Bärnbachu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Bärnbach na mapě",
    "storyTitle": "Od sklářské a hornické obce k městu umění",
    "factLabel": "Věděli jste?",
    "fact": "Bärnbach získal městská práva v roce 1977; kostel sv. Barbory byl znovu vysvěcen po Hundertwasserově úpravě v roce 1988.",
    "imageAlt": "Kostel svaté Barbory v Bärnbachu s barevnou střechou a architektonickými prvky Friedensreicha Hundertwassera.",
    "back": "Zpět do Štýrska",
    "story": "Bärnbach leží u vstupu do horního údolí Kainachu. Z venkovského sídla se během 19. století proměnil v průmyslové městečko: sklářská huť zde vznikla roku 1805 a hnědouhelné doly u Oberdorfu přivedly horníky i nové obyvatele. Sklo a uhlí se staly tématem štýrské zemské výstavy v roce 1988, která podpořila novou kulturní identitu města. Nejznámější dominantou je kostel svaté Barbory. Stavbu z let 1948–1950 proměnil v letech 1987–1988 Friedensreich Hundertwasser s architektem Manfredem Fuchsbichlerem. Barevná střecha, keramické mozaiky a dvanáct bran vytvářejí osobitý celek, který vyjadřuje toleranci. Bärnbach získal městská práva roku 1977 a propojuje průmyslovou paměť západního Štýrska s uměním a krajinou Lipizzanerheimat."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Steiermark",
    "title": "Bärnbach – Hundertwasserkirche, Glaskultur und Bergbaugeschichte | Europe Explorer",
    "description": "Entdecken Sie Bärnbach in der Weststeiermark: die von Hundertwasser gestaltete Kirche St. Barbara, Glaskunst und Bergbauerbe.",
    "kicker": "Glasstadt mit farbenfroher Architektur im Kainachtal",
    "lead": "Bärnbach verbindet die industrielle Vergangenheit der Glasmacher und Bergleute mit zeitgenössischer Kunst. Wahrzeichen ist die von Friedensreich Hundertwasser neu gestaltete Kirche St. Barbara; das Stölzle Glas-Center hält die Glastradition lebendig.",
    "support": "Entdecken Sie die Kirche St. Barbara, das Zentrum und Bärnbachs Glaserbe auf der Europe-Explorer-Karte.",
    "cta": "Bärnbach auf der Karte entdecken",
    "storyTitle": "Vom Glas- und Bergbauort zur Kunststadt",
    "factLabel": "Wussten Sie schon?",
    "fact": "Bärnbach erhielt 1977 das Stadtrecht; die von Hundertwasser gestaltete Kirche St. Barbara wurde 1988 neu geweiht.",
    "imageAlt": "Die Kirche St. Barbara in Bärnbach mit farbigem Dach und Gestaltungselementen von Friedensreich Hundertwasser.",
    "back": "Zurück zur Steiermark",
    "story": "Bärnbach liegt am Eingang des oberen Kainachtals. Aus einer bäuerlichen Siedlung entwickelte sich im 19. Jahrhundert ein Industriestandort: 1805 entstand eine Glashütte, und der Braunkohleabbau bei Oberdorf brachte Bergleute und neue Bewohner. Glas und Kohle prägten die steirische Landesausstellung von 1988. Das bekannteste Wahrzeichen ist die Pfarrkirche St. Barbara. Der Bau aus den Jahren 1948 bis 1950 wurde 1987/88 nach einem Konzept von Friedensreich Hundertwasser mit Architekt Manfred Fuchsbichler neu gestaltet. Das farbige Dach, Keramikmosaike und zwölf Tore bilden ein unverwechselbares Ensemble für Toleranz und Begegnung. Bärnbach erhielt 1977 das Stadtrecht und verbindet das industrielle Erbe der Weststeiermark mit Kunst, Glaskultur und der Landschaft der Lipizzanerheimat."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Styria",
    "title": "Bärnbach – Hundertwasser church, glassmaking and mining heritage | Europe Explorer",
    "description": "Discover Bärnbach in western Styria, home to Hundertwasser’s St Barbara’s Church, a long glassmaking tradition and mining heritage.",
    "kicker": "A town of glassmaking and colourful architecture in the Kainach valley",
    "lead": "Bärnbach brings together the industrial legacy of glassmakers and miners with contemporary art. Its landmark is St Barbara’s Church, redesigned by Friedensreich Hundertwasser; the nearby Stölzle Glass Centre celebrates the town’s craft tradition.",
    "support": "Explore St Barbara’s Church, the town centre and Bärnbach’s glassmaking heritage on the Europe Explorer map.",
    "cta": "Explore Bärnbach on the map",
    "storyTitle": "From glass and coal to a town of art",
    "factLabel": "Did you know?",
    "fact": "Bärnbach received town status in 1977; St Barbara’s Church was reconsecrated after Hundertwasser’s redesign in 1988.",
    "imageAlt": "St Barbara’s Church in Bärnbach, featuring its colourful roof and design by Friedensreich Hundertwasser.",
    "back": "Back to Styria",
    "story": "Bärnbach stands at the entrance to the upper Kainach valley. Once a farming settlement, it became an industrial town in the nineteenth century: a glassworks opened in 1805, while lignite mining near Oberdorf brought miners and new residents. Glass and coal featured in the Styrian regional exhibition of 1988. Bärnbach’s best-known landmark is St Barbara’s Church. Built between 1948 and 1950, it was redesigned in 1987–88 following a concept by Friedensreich Hundertwasser with architect Manfred Fuchsbichler. Its colourful roof, ceramic mosaics and twelve gateways create a distinctive place associated with tolerance and encounter. Bärnbach received town status in 1977 and today links western Styria’s industrial memory with glass art and the landscapes of the Lipizzanerheimat."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Estiria",
    "title": "Bärnbach – iglesia de Hundertwasser, vidrio e historia minera | Europe Explorer",
    "description": "Descubra Bärnbach, en Estiria occidental: la iglesia de Santa Bárbara de Hundertwasser, la tradición vidriera y el pasado minero.",
    "kicker": "Una ciudad del vidrio y la arquitectura colorida en el valle del Kainach",
    "lead": "Bärnbach une el pasado industrial de vidrieros y mineros con el arte contemporáneo. Su gran emblema es la iglesia de Santa Bárbara, renovada por Friedensreich Hundertwasser; el cercano Stölzle Glas-Center conserva la tradición artesanal.",
    "support": "Explore la iglesia de Santa Bárbara, el centro urbano y el patrimonio del vidrio en el mapa de Europe Explorer.",
    "cta": "Explorar Bärnbach en el mapa",
    "storyTitle": "Del vidrio y el carbón a una ciudad de arte",
    "factLabel": "¿Sabía que…?",
    "fact": "Bärnbach obtuvo el título de ciudad en 1977; la iglesia de Santa Bárbara fue consagrada de nuevo tras la reforma de Hundertwasser en 1988.",
    "imageAlt": "Iglesia de Santa Bárbara en Bärnbach, con su tejado colorido y el diseño de Friedensreich Hundertwasser.",
    "back": "Volver a Estiria",
    "story": "Bärnbach se encuentra en la entrada del valle alto del Kainach. De asentamiento agrícola pasó a ser un núcleo industrial en el siglo XIX: en 1805 abrió una fábrica de vidrio y la minería de lignito cerca de Oberdorf atrajo a nuevos habitantes. Vidrio y carbón fueron el tema de la exposición regional de Estiria de 1988. El símbolo más conocido es la iglesia de Santa Bárbara. Construida entre 1948 y 1950, fue renovada en 1987–1988 según un concepto de Friedensreich Hundertwasser junto con el arquitecto Manfred Fuchsbichler. El tejado multicolor, los mosaicos y las doce puertas forman un conjunto singular asociado a la tolerancia y al encuentro. Bärnbach obtuvo el título de ciudad en 1977 y hoy reúne memoria industrial, arte del vidrio y paisajes de Lipizzanerheimat."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Styrie",
    "title": "Bärnbach – église Hundertwasser, verre et héritage minier | Europe Explorer",
    "description": "Découvrez Bärnbach en Styrie occidentale : l’église Sainte-Barbe réaménagée par Hundertwasser, l’art du verre et l’histoire minière.",
    "kicker": "Une ville du verre et de l’architecture colorée dans la vallée de la Kainach",
    "lead": "Bärnbach associe l’héritage industriel des verriers et des mineurs à la création artistique. Son emblème est l’église Sainte-Barbe, réaménagée par Friedensreich Hundertwasser ; le Stölzle Glas-Center voisin fait vivre la tradition du verre.",
    "support": "Explorez l’église Sainte-Barbe, le centre-ville et le patrimoine verrier de Bärnbach sur la carte Europe Explorer.",
    "cta": "Explorer Bärnbach sur la carte",
    "storyTitle": "Du verre et du charbon à une ville d’art",
    "factLabel": "Le saviez-vous ?",
    "fact": "Bärnbach est devenue ville en 1977 ; l’église Sainte-Barbe a été consacrée à nouveau après sa transformation par Hundertwasser en 1988.",
    "imageAlt": "L’église Sainte-Barbe de Bärnbach, avec son toit coloré et son aménagement par Friedensreich Hundertwasser.",
    "back": "Retour en Styrie",
    "story": "Bärnbach se situe à l’entrée de la haute vallée de la Kainach. D’abord village agricole, le lieu devient un centre industriel au XIXe siècle : une verrerie ouvre en 1805 et le lignite extrait près d’Oberdorf attire de nouveaux habitants. Le verre et le charbon sont au cœur de l’exposition régionale de Styrie en 1988. Le monument le plus connu est l’église Sainte-Barbe. Construite entre 1948 et 1950, elle est réaménagée en 1987-1988 selon un concept de Friedensreich Hundertwasser, avec l’architecte Manfred Fuchsbichler. Son toit coloré, ses mosaïques et ses douze portails forment un ensemble singulier, symbole de tolérance et de rencontre. Devenue ville en 1977, Bärnbach associe mémoire industrielle, art du verre et paysages de la Lipizzanerheimat."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Stiria",
    "title": "Bärnbach – chiesa di Hundertwasser, vetro e storia mineraria | Europe Explorer",
    "description": "Scoprite Bärnbach nella Stiria occidentale: la chiesa di Santa Barbara ridisegnata da Hundertwasser, l’arte del vetro e il passato minerario.",
    "kicker": "Una città del vetro e dell’architettura colorata nella valle del Kainach",
    "lead": "Bärnbach unisce il passato industriale di vetrai e minatori all’arte contemporanea. Il suo simbolo è la chiesa di Santa Barbara, riprogettata da Friedensreich Hundertwasser; il vicino Stölzle Glas-Center custodisce la tradizione vetraria.",
    "support": "Esplorate la chiesa di Santa Barbara, il centro e il patrimonio del vetro di Bärnbach sulla mappa Europe Explorer.",
    "cta": "Esplora Bärnbach sulla mappa",
    "storyTitle": "Dal vetro e dal carbone a una città d’arte",
    "factLabel": "Lo sapevate?",
    "fact": "Bärnbach ottenne lo status di città nel 1977; la chiesa di Santa Barbara fu riconsacrata dopo la trasformazione di Hundertwasser nel 1988.",
    "imageAlt": "La chiesa di Santa Barbara a Bärnbach, con il tetto colorato e il progetto di Friedensreich Hundertwasser.",
    "back": "Torna in Stiria",
    "story": "Bärnbach sorge all’ingresso dell’alta valle del Kainach. Da insediamento agricolo si trasformò in centro industriale nell’Ottocento: nel 1805 fu fondata una vetreria e l’estrazione della lignite presso Oberdorf attirò nuovi abitanti. Vetro e carbone furono il tema dell’esposizione regionale stiriana del 1988. Il simbolo più noto è la chiesa di Santa Barbara. Costruita tra il 1948 e il 1950, fu riprogettata nel 1987–1988 secondo un concept di Friedensreich Hundertwasser con l’architetto Manfred Fuchsbichler. Il tetto variopinto, i mosaici e i dodici portali creano un insieme originale, legato alla tolleranza e all’incontro. Bärnbach ottenne lo status di città nel 1977 e oggi unisce memoria industriale, arte del vetro e paesaggi della Lipizzanerheimat."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Stiermarken",
    "title": "Bärnbach – Hundertwasserkerk, glaskunst en mijnverleden | Europe Explorer",
    "description": "Ontdek Bärnbach in West-Stiermarken: de door Hundertwasser vormgegeven Sint-Barbarakerk, glastraditie en mijnbouwerfgoed.",
    "kicker": "Een stad van glas en kleurrijke architectuur in het Kainachdal",
    "lead": "Bärnbach verbindt het industriële verleden van glasmakers en mijnwerkers met kunst. Het bekendste herkenningspunt is de door Friedensreich Hundertwasser vernieuwde Sint-Barbarakerk; het nabijgelegen Stölzle Glas-Center houdt het glasambacht levend.",
    "support": "Ontdek de Sint-Barbarakerk, het centrum en het glaserfgoed van Bärnbach op de Europe Explorer-kaart.",
    "cta": "Ontdek Bärnbach op de kaart",
    "storyTitle": "Van glas en steenkool naar een stad van kunst",
    "factLabel": "Wist u dat?",
    "fact": "Bärnbach kreeg in 1977 stadsrechten; de Sint-Barbarakerk werd na de herinrichting door Hundertwasser in 1988 opnieuw ingewijd.",
    "imageAlt": "De Sint-Barbarakerk in Bärnbach met haar kleurrijke dak en ontwerp van Friedensreich Hundertwasser.",
    "back": "Terug naar Stiermarken",
    "story": "Bärnbach ligt bij de toegang tot het bovenste Kainachdal. De plaats was aanvankelijk agrarisch, maar groeide in de negentiende eeuw uit tot een industriestad: in 1805 werd een glasfabriek opgericht en de bruinkoolwinning bij Oberdorf trok nieuwe bewoners aan. De tentoonstelling ‘Glas & Kohle’ volgde in 1988 en stimuleerde de culturele vernieuwing. Het bekendste herkenningspunt is de Sint-Barbarakerk. De kerk werd gebouwd tussen 1948 en 1950 en in 1987–1988 opnieuw ontworpen volgens een concept van Friedensreich Hundertwasser, samen met architect Manfred Fuchsbichler. Het kleurrijke dak, de mozaïeken en de twaalf poorten vormen een bijzonder geheel dat tolerantie en ontmoeting uitdrukt. Bärnbach kreeg in 1977 stadsrechten en verbindt industrieel erfgoed, glaskunst en Lipizzanerheimat."
  }
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Bärnbach</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Bärnbach', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.070260, longitude: 15.125580 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Bärnbach', item: canonical }
    ] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Bärnbach</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
