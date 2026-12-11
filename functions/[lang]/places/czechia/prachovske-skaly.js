import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/prachovske-skaly'
// Global natural destination: sandstone rock city in the Bohemian Paradise.
// Seven localized variants are checked against the shared editorial contract.
// Each localized editorial story is kept within the 700–800 character target.
const DESTINATION_ID = 'cz-prachovske-skaly'
const CENTER = { lat: '50.4673142', lon: '15.2932228', zoom: '15' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Prachovsk%C3%A9_sk%C3%A1ly.jpg/1280px-Prachovsk%C3%A9_sk%C3%A1ly.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Prachovsk%C3%A9_sk%C3%A1ly.jpg',
  author: 'David Roman',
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
    "title": "Prachovské skály – skalní město v Českém ráji | Europe Explorer",
    "description": "Poznejte Prachovské skály: pískovcové věže, vyhlídky, Císařskou chodbu i tisíciletou historii skalního města.",
    "kicker": "Pískovcový labyrint Českého ráje",
    "lead": "Vysoké skalní věže, hluboké rokle a úzké průchody vytvářejí jedno z nejpůsobivějších skalních měst Česka. Prachovské skály spojují divokou přírodu s příběhy sahajícími až do pravěku.",
    "support": "Na mapě Europe Exploreru najdete hlavní vstup, turistické okruhy, vyhlídky i okolní krajinu Českého ráje.",
    "cta": "Prozkoumat Prachovské skály",
    "storyTitle": "Příběh skalního města",
    "factLabel": "Věděli jste?",
    "fact": "Císař František I. navštívil Prachovské skály 9. června 1813. Rokle, kterou tehdy prošel, se dodnes nazývá Císařská chodba.",
    "imageAlt": "Pískovcové věže a úzká stezka v Prachovských skalách",
    "back": "Zpět na Východní Čechy",
    "story": "Prachovské skály jsou pískovcové skalní město v Českém ráji. Voda a zvětrávání zde vytvořily věže, rokle i úzké průchody. Historie místa však sahá hluboko před turistiku: archeologické nálezy dokládají osídlení už v mladší době kamenné. Na plošině Starý hrádek stávala osada z doby bronzové a stopy tu zanechali také Keltové. Za Slovanů obepínaly skalní oblast valy; keramika spojuje stopy požáru s 10. stoletím. Roku 1813 navštívil skály císař František I. a rokle, kterou prošel, dostala jméno Císařská chodba. V roce 1879 sem přijel Vojta Náprstek s Klubem amerických dam a básníkem Jaroslavem Vrchlickým. Roku 1922 vytesali vojáci schodiště a chodníky do skály na dnešní Masarykově cestě. Dnes značené okruhy vedou k vyhlídkám, Myší dírou i kolem Šikmé věže."
  },
  "de": {
    "locale": "de_DE",
    "title": "Prachauer Felsen – Felsenstadt im Böhmischen Paradies | Europe Explorer",
    "description": "Entdecken Sie die Prachauer Felsen mit Sandsteintürmen, Aussichtspunkten, dem Kaiserkorridor und ihrer langen Geschichte.",
    "kicker": "Ein Sandsteinlabyrinth im Böhmischen Paradies",
    "lead": "Hohe Felstürme, tiefe Schluchten und enge Durchgänge bilden eine der eindrucksvollsten Felsenlandschaften Tschechiens. Die Prachauer Felsen verbinden wilde Natur mit einer Geschichte, die bis in die Vorgeschichte reicht.",
    "support": "Auf der Europe-Explorer-Karte finden Sie den Haupteingang, Wanderwege, Aussichtspunkte und die Landschaft des Böhmischen Paradieses.",
    "cta": "Prachauer Felsen entdecken",
    "storyTitle": "Die Geschichte der Felsenstadt",
    "factLabel": "Schon gewusst?",
    "fact": "Kaiser Franz I. besuchte die Prachauer Felsen am 9. Juni 1813. Die Schlucht, durch die er damals ging, heißt bis heute Kaiserkorridor.",
    "imageAlt": "Sandsteintürme und schmaler Wanderweg in den Prachauer Felsen",
    "back": "Zurück nach Ostböhmen",
    "story": "Die Prachauer Felsen sind eine Sandstein-Felsenstadt im Böhmischen Paradies. Wasser und Verwitterung formten Türme, Schluchten und Durchgänge. Funde belegen menschliche Anwesenheit seit der Jungsteinzeit. Auf dem Plateau Starý hrádek lag eine Siedlung aus der Bronzezeit; auch keltische Spuren wurden entdeckt. In slawischer Zeit umgaben Wälle das Felsgebiet, Keramik datiert Brandspuren ins 10. Jahrhundert. 1813 besuchte Kaiser Franz I. die Felsen. Die Schlucht, durch die er wanderte, heißt seither Kaiserweg. 1879 kamen Vojta Náprstek, der Klub der Amerikanischen Damen und Dichter Jaroslav Vrchlický. 1922 meißelten Soldaten Treppen und Wege in den Fels an der heutigen Masaryk-Route. Heute führen Rundwege zu Aussichtspunkten, durch die Mäusefalle und am Schiefen Turm vorbei."
  },
  "en": {
    "locale": "en_US",
    "title": "Prachov Rocks – a sandstone wonder in Bohemian Paradise | Europe Explorer",
    "description": "Explore the Prachov Rocks: sandstone towers, scenic viewpoints, the Imperial Corridor and a history reaching back to prehistory.",
    "kicker": "A sandstone maze in the Bohemian Paradise",
    "lead": "Towering rock pillars, deep ravines and narrow passages make this one of Czechia’s most striking sandstone landscapes. The Prachov Rocks combine dramatic nature with stories reaching back to prehistoric times.",
    "support": "Explore the main entrance, walking circuits, viewpoints and the surrounding Bohemian Paradise on the Europe Explorer map.",
    "cta": "Explore the Prachov Rocks",
    "storyTitle": "The story of the rock city",
    "factLabel": "Did you know?",
    "fact": "Emperor Francis I visited the Prachov Rocks on 9 June 1813. The ravine he walked through is still known as the Imperial Corridor.",
    "imageAlt": "Sandstone towers and a narrow walking path in the Prachov Rocks",
    "back": "Back to East Bohemia",
    "story": "The Prachov Rocks are a sandstone rock city in the Bohemian Paradise, shaped by water into towers, ravines and narrow passages. Finds show human presence here since the Neolithic. A Bronze Age settlement stood on the Starý hrádek plateau, and Celtic traces have also been found. In the Slavic period, ramparts enclosed the rocks; pottery links signs of a fire to the 10th century. Emperor Francis I visited in 1813, and the ravine he crossed became the Imperial Corridor. In 1879, Vojta Náprstek arrived with the Club of American Ladies and poet Jaroslav Vrchlický. In 1922, soldiers carved steps and paths into the rock along today’s Masaryk Trail. Marked circuits now lead past viewpoints, through the narrow Mouse Hole and by the Leaning Tower."
  },
  "es": {
    "locale": "es_ES",
    "title": "Rocas de Prachov – arenisca en el Paraíso Checo | Europe Explorer",
    "description": "Descubre las Rocas de Prachov: torres de arenisca, miradores, el Corredor Imperial y una historia milenaria.",
    "kicker": "Un laberinto de arenisca en el Paraíso Checo",
    "lead": "Altas agujas rocosas, gargantas profundas y pasadizos estrechos forman uno de los paisajes de arenisca más impresionantes de Chequia. Las Rocas de Prachov unen naturaleza y relatos que llegan hasta la prehistoria.",
    "support": "Explora en el mapa de Europe Explorer la entrada principal, los senderos, los miradores y el paisaje del Paraíso Checo.",
    "cta": "Explorar las Rocas de Prachov",
    "storyTitle": "La historia de la ciudad de roca",
    "factLabel": "¿Sabías que…?",
    "fact": "El emperador Francisco I visitó las Rocas de Prachov el 9 de junio de 1813. La garganta que recorrió aún se conoce como Corredor Imperial.",
    "imageAlt": "Torres de arenisca y un estrecho sendero en las Rocas de Prachov",
    "back": "Volver a Bohemia Oriental",
    "story": "Las Rocas de Prachov forman una ciudad de arenisca en el Paraíso Checo, esculpida por el agua en torres, gargantas y pasadizos. Los hallazgos prueban la presencia humana desde el Neolítico. En la meseta de Starý hrádek hubo un asentamiento de la Edad del Bronce y también se han encontrado huellas celtas. Durante el periodo eslavo, murallas rodeaban las rocas; la cerámica fecha en el siglo X las señales de un incendio. En 1813, el emperador Francisco I visitó el lugar y la garganta que atravesó recibió el nombre de Corredor Imperial. En 1879 llegaron Vojta Náprstek, el Club de las Damas Americanas y el poeta Jaroslav Vrchlický. En 1922, soldados tallaron escalones y senderos en la actual ruta Masaryk. Hoy los circuitos pasan por miradores, el Agujero del Ratón y la Torre Inclinada."
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Rochers de Prachov – grès et panoramas en Bohême | Europe Explorer",
    "description": "Découvrez les rochers de Prachov : tours de grès, belvédères, corridor impérial et histoire remontant à la préhistoire.",
    "kicker": "Un labyrinthe de grès dans le Paradis de Bohême",
    "lead": "De hautes tours rocheuses, des ravins profonds et des passages étroits composent l’un des paysages de grès les plus saisissants de Tchéquie. Les rochers de Prachov mêlent nature spectaculaire et mémoire préhistorique.",
    "support": "La carte Europe Explorer vous guide vers l’entrée principale, les circuits, les belvédères et le paysage du Paradis de Bohême.",
    "cta": "Explorer les rochers de Prachov",
    "storyTitle": "L’histoire de la cité de pierre",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’empereur François Ier visita les rochers de Prachov le 9 juin 1813. Le ravin qu’il parcourut porte toujours le nom de corridor impérial.",
    "imageAlt": "Tours de grès et sentier étroit dans les rochers de Prachov",
    "back": "Retour en Bohême orientale",
    "story": "Les rochers de Prachov forment une cité de grès au cœur du Paradis de Bohême, sculptée par l’eau en tours, ravins et passages. Des découvertes attestent une présence humaine dès le Néolithique. Un habitat de l’âge du bronze se trouvait sur le plateau de Starý hrádek, avec des traces celtes. À l’époque slave, des remparts entouraient le massif ; des céramiques associent un incendie au Xe siècle. En 1813, l’empereur François Ier visita les rochers ; le ravin traversé porte depuis le nom de corridor impérial. En 1879, Vojta Náprstek, le Club des dames américaines et le poète Jaroslav Vrchlický vinrent à leur tour. En 1922, des soldats taillèrent marches et sentiers sur l’actuel chemin Masaryk. Aujourd’hui, les circuits passent par les belvédères, la Souricière et la Tour penchée."
  },
  "it": {
    "locale": "it_IT",
    "title": "Rocce di Prachov – arenaria nel Paradiso Boemo | Europe Explorer",
    "description": "Scopri le rocce di Prachov: torri di arenaria, punti panoramici, il Corridoio Imperiale e una storia millenaria.",
    "kicker": "Un labirinto di arenaria nel Paradiso Boemo",
    "lead": "Alte guglie rocciose, gole profonde e passaggi stretti creano uno dei paesaggi di arenaria più suggestivi della Cechia. Le rocce di Prachov uniscono natura spettacolare e storie che risalgono alla preistoria.",
    "support": "Sulla mappa Europe Explorer trovi l’ingresso principale, i percorsi, i punti panoramici e il paesaggio del Paradiso Boemo.",
    "cta": "Esplora le rocce di Prachov",
    "storyTitle": "La storia della città di roccia",
    "factLabel": "Lo sapevi?",
    "fact": "L’imperatore Francesco I visitò le rocce di Prachov il 9 giugno 1813. La gola attraversata durante la visita è ancora chiamata Corridoio Imperiale.",
    "imageAlt": "Torri di arenaria e stretto sentiero nelle rocce di Prachov",
    "back": "Torna in Boemia orientale",
    "story": "Le rocce di Prachov formano una città di arenaria nel Paradiso Boemo, scolpita dall’acqua in torri, gole e passaggi stretti. I reperti attestano la presenza umana fin dal Neolitico. Sull’altopiano di Starý hrádek sorgeva un insediamento dell’età del bronzo e sono state trovate tracce celtiche. In epoca slava, bastioni circondavano l’area; reperti ceramici collegano un incendio al X secolo. Nel 1813 l’imperatore Francesco I visitò le rocce e la gola attraversata prese il nome di Corridoio Imperiale. Nel 1879 arrivarono Vojta Náprstek, il Club delle Signore Americane e il poeta Jaroslav Vrchlický. Nel 1922 alcuni soldati scavarono gradini e sentieri lungo l’attuale percorso Masaryk. Oggi gli itinerari conducono ai punti panoramici, attraverso il Buco del Topo e accanto alla Torre Pendente."
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Rotsen van Prachov – zandsteen in het Boheems Paradijs | Europe Explorer",
    "description": "Ontdek de rotsen van Prachov: zandstenen torens, uitzichtpunten, de Keizerlijke Corridor en een rijke geschiedenis.",
    "kicker": "Een zandstenen doolhof in het Boheems Paradijs",
    "lead": "Hoge rotspilaren, diepe kloven en smalle doorgangen vormen een van de indrukwekkendste zandsteenlandschappen van Tsjechië. De rotsen van Prachov verbinden ruige natuur met verhalen die teruggaan tot de prehistorie.",
    "support": "Bekijk op de Europe Explorer-kaart de hoofdingang, wandelroutes, uitzichtpunten en het landschap van het Boheems Paradijs.",
    "cta": "Ontdek de rotsen van Prachov",
    "storyTitle": "Het verhaal van de rotsstad",
    "factLabel": "Wist je dat?",
    "fact": "Keizer Frans I bezocht de rotsen van Prachov op 9 juni 1813. De kloof waar hij doorheen liep, heet nog steeds de Keizerlijke Corridor.",
    "imageAlt": "Zandstenen torens en een smal wandelpad in de rotsen van Prachov",
    "back": "Terug naar Oost-Bohemen",
    "story": "De rotsen van Prachov vormen een zandstenen rotsstad in het Boheems Paradijs. Water sleet torens, kloven en smalle doorgangen uit. Vondsten tonen menselijke aanwezigheid sinds het neolithicum. Op het plateau Starý hrádek lag een nederzetting uit de bronstijd; ook zijn Keltische sporen gevonden. In de Slavische periode omsloten wallen het rotsgebied; aardewerk verbindt brandsporen met de 10e eeuw. In 1813 bezocht keizer Frans I de rotsen. De kloof waar hij doorheen liep, kreeg de naam Keizerlijke Corridor. In 1879 kwamen Vojta Náprstek, de Club van Amerikaanse Dames en dichter Jaroslav Vrchlický. In 1922 hakten soldaten trappen en paden uit langs het huidige Masarykpad. Nu voeren routes langs uitzichtpunten, door het Muizengat en voorbij de Scheve Toren."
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
    '<span aria-hidden="true">›</span><span aria-current="page">Prachovské skály</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Landform',
      name: 'Prachovské skály',
      alternateName: ['Prachov Rocks', 'Prachauer Felsen', 'Prachovské skalní město'],
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 50.4673142, longitude: 15.2932228 },
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Hradec Králové Region, Czechia' }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: regionName, item: regionUrl },
        { '@type': 'ListItem', position: 3, name: 'Prachovské skály', item: canonical }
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
<main><section class="hero">${breadcrumbHtml}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Prachovské skály</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="960" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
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
