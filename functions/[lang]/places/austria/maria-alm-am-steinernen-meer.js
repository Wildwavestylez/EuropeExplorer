import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/maria-alm-am-steinernen-meer'
const DESTINATION_ID = 'at-maria-alm-am-steinernen-meer'
const CENTER = { lat: '47.40487', lon: '12.90009', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/salzburg'
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Pfarrkirche_Maria_Alm_am_Steinernen_Meer_Austria.JPG/960px-Pfarrkirche_Maria_Alm_am_Steinernen_Meer_Austria.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Pfarrkirche_Maria_Alm_am_Steinernen_Meer_Austria.JPG",
  "author": "Geert Van Pamel (Geertivp)",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 960,
  "height": 1280
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  cs: {
    locale: 'cs_AT', country: 'Rakousko', region: 'Salcbursko',
    title: 'Maria Alm am Steinernen Meer – horská obec a poutní kostel | Europe Explorer',
    description: 'Poznejte Maria Alm v Pinzgau: horskou obec pod masivem Hochkönig, pozdně gotický kostel s 84metrovou věží a živou mariánskou poutní tradici.',
    kicker: 'Pinzgau pod horskými štíty a věží poutního kostela',
    lead: 'Maria Alm leží v alpském údolí pod Steinernem Meer a Hochkönigem. Siluetu obce určuje pozdně gotický farní a poutní kostel Panny Marie s mimořádně vysokou šindelovou věží.',
    support: 'Na mapě Europe Exploreru prozkoumejte historické jádro, poutní kostel i horskou krajinu kolem Maria Alm.',
    cta: 'Prozkoumat na mapě', storyTitle: 'Poutní obraz pod vysokou věží v srdci Pinzgau',
    imageAlt: 'Pozdně gotický farní a poutní kostel Maria Alm s vysokou věží a horskou kulisou',
    factLabel: 'Věděli jste?', fact: 'Věž kostela dosahuje přibližně 84 metrů a patří k nejvýraznějším dominantám Salcburska.',
    back: 'Zpět na průvodce Rakouskem',
    story: 'Maria Alm se rozkládá v údolí Urslautal, v krajině sevřené masivem Steinernes Meer, vrchem Hundstein a pohořím Hochkönig. Místní kostel je písemně doložen už roku 1374, jeho kořeny však sahají ke staršímu sakrálnímu osídlení. Pozdně gotická stavba získala dnešní výraznou podobu kolem přelomu 15. a 16. století; interiér byl v 18. století citlivě barokně upraven. Fresková výzdoba z roku 1757 a pozdně barokní hlavní oltář rámují mariánské milostné dílo, které přitahovalo poutníky z širšího regionu. Vyřezávaná Madona s dítětem pochází z roku 1636 a četné votivní dary dokládají dlouhou tradici prosby i vděčnosti. Dnes obec spojuje horský život, historické centrum a letní i zimní turistiku v podhůří Hochkönigu.'
  },
  de: {
    locale: 'de_AT', country: 'Österreich', region: 'Salzburger Land',
    title: 'Maria Alm am Steinernen Meer – Berggemeinde und Wallfahrtskirche | Europe Explorer',
    description: 'Entdecken Sie Maria Alm im Pinzgau: eine Berggemeinde am Hochkönig, die spätgotische Wallfahrtskirche mit 84 Meter hohem Turm und lebendige Marienwallfahrt.',
    kicker: 'Pinzgauer Dorf zwischen Gipfeln und Wallfahrtskirchturm',
    lead: 'Maria Alm liegt in einem alpinen Tal unterhalb des Steinernen Meeres und des Hochkönigs. Das Ortsbild prägt die spätgotische Pfarr- und Wallfahrtskirche Mariä Geburt mit ihrem außergewöhnlich hohen, schindelgedeckten Turm.',
    support: 'Entdecken Sie auf der Europe-Explorer-Karte den historischen Ortskern, die Wallfahrtskirche und die Berglandschaft rund um Maria Alm.',
    cta: 'Auf der Karte erkunden', storyTitle: 'Das Mariengnadenbild unter einem hoch aufragenden Kirchturm',
    imageAlt: 'Spätgotische Pfarr- und Wallfahrtskirche Maria Alm mit hohem Turm vor alpiner Kulisse',
    factLabel: 'Schon gewusst?', fact: 'Der Kirchturm ist rund 84 Meter hoch und zählt zu den markantesten Wahrzeichen des Salzburger Landes.',
    back: 'Zurück zum Österreich-Reiseführer',
    story: 'Maria Alm liegt im Urslautal, eingebettet zwischen dem Steinernen Meer, dem Hundstein und dem Hochkönig. Die örtliche Kirche ist 1374 erstmals urkundlich erwähnt, ihre Wurzeln reichen jedoch in eine ältere sakrale Besiedlung zurück. Der spätgotische Bau erhielt um die Wende vom 15. zum 16. Jahrhundert seine prägende Gestalt; im 18. Jahrhundert wurde der Innenraum behutsam barockisiert. Fresken von 1757 und der spätbarocke Hochaltar bilden den Rahmen für das Mariengnadenbild, das Pilger aus der weiteren Region anzog. Die geschnitzte Madonna mit Kind stammt aus dem Jahr 1636, zahlreiche Votivgaben bezeugen eine lange Tradition von Bitte und Dank. Heute verbindet die Gemeinde das Leben im Gebirge mit einem historischen Ortskern und Sommer- wie Wintertourismus am Fuß des Hochkönigs.'
  },
  en: {
    locale: 'en_AT', country: 'Austria', region: 'Salzburg',
    title: 'Maria Alm am Steinernen Meer – Alpine village and pilgrimage church | Europe Explorer',
    description: 'Discover Maria Alm in the Pinzgau: an alpine village beneath the Hochkönig, a late Gothic pilgrimage church with an 84-metre tower, and a living Marian pilgrimage tradition.',
    kicker: 'A Pinzgau village framed by peaks and a pilgrimage tower',
    lead: 'Maria Alm lies in an Alpine valley beneath the Steinernes Meer and Hochkönig mountains. Its skyline is defined by the late Gothic parish and pilgrimage church of the Virgin Mary, crowned by an unusually tall shingled tower.',
    support: 'Explore Maria Alm’s historic centre, pilgrimage church and surrounding mountain scenery on the Europe Explorer map.',
    cta: 'Explore on the map', storyTitle: 'A Marian shrine beneath a soaring church tower',
    imageAlt: 'Late Gothic parish and pilgrimage church of Maria Alm with its tall tower and Alpine backdrop',
    factLabel: 'Did you know?', fact: 'The church tower rises about 84 metres and is one of Salzburg’s most striking local landmarks.',
    back: 'Back to the Austria guide',
    story: 'Maria Alm occupies the Urslautal valley, framed by the Steinernes Meer, Hundstein and the Hochkönig range. The local church was first recorded in 1374, although worship here reaches further back. The late Gothic building took on its distinctive form around the turn of the fifteenth and sixteenth centuries, while its interior received a careful Baroque transformation in the eighteenth century. Frescoes from 1757 and a late Baroque high altar surround the Marian devotional image that drew pilgrims from across the region. The carved Madonna and Child dates from 1636, and numerous votive offerings testify to a lasting tradition of prayer and gratitude. Today the village brings together mountain life, a historic centre and year-round tourism in the foothills of the Hochkönig.'
  },
  es: {
    locale: 'es_AT', country: 'Austria', region: 'Salzburgo',
    title: 'Maria Alm am Steinernen Meer – pueblo alpino e iglesia de peregrinación | Europe Explorer',
    description: 'Descubre Maria Alm en el Pinzgau: un pueblo alpino bajo el Hochkönig, una iglesia de peregrinación gótica tardía con torre de 84 metros y una tradición mariana viva.',
    kicker: 'Pueblo del Pinzgau entre cumbres y una torre de peregrinación',
    lead: 'Maria Alm se encuentra en un valle alpino bajo el Steinernes Meer y el Hochkönig. Su silueta está marcada por la iglesia parroquial y de peregrinación de la Virgen, de estilo gótico tardío y con una torre de tejuelas excepcionalmente alta.',
    support: 'Explora en el mapa de Europe Explorer el centro histórico, la iglesia de peregrinación y las montañas que rodean Maria Alm.',
    cta: 'Explorar en el mapa', storyTitle: 'La imagen mariana bajo una torre que domina el valle',
    imageAlt: 'Iglesia parroquial y de peregrinación de Maria Alm, de estilo gótico tardío, con torre alta y paisaje alpino',
    factLabel: '¿Sabías que…?', fact: 'La torre alcanza unos 84 metros y es uno de los hitos más reconocibles de Salzburgo.',
    back: 'Volver a la guía de Austria',
    story: 'Maria Alm se extiende por el valle de Urslautal, entre el Steinernes Meer, el Hundstein y el macizo del Hochkönig. La iglesia local aparece documentada por primera vez en 1374, aunque el culto en este lugar es anterior. El edificio gótico tardío adquirió su forma característica entre los siglos XV y XVI, y su interior fue transformado con delicadeza en estilo barroco durante el siglo XVIII. Los frescos de 1757 y el altar mayor barroco enmarcan la imagen mariana venerada que atrajo peregrinos de toda la región. La Madonna tallada con el Niño data de 1636; numerosas ofrendas votivas testimonian una larga tradición de plegaria y agradecimiento. Hoy el pueblo combina vida alpina, un centro histórico y turismo de verano e invierno a los pies del Hochkönig.'
  },
  fr: {
    locale: 'fr_AT', country: 'Autriche', region: 'Pays de Salzbourg',
    title: 'Maria Alm am Steinernen Meer – village alpin et église de pèlerinage | Europe Explorer',
    description: 'Découvrez Maria Alm dans le Pinzgau : un village alpin au pied du Hochkönig, une église de pèlerinage gothique tardive à tour de 84 mètres et une tradition mariale vivante.',
    kicker: 'Village du Pinzgau entre sommets et clocher de pèlerinage',
    lead: 'Maria Alm se situe dans une vallée alpine sous le Steinernes Meer et le Hochkönig. Le paysage du village est dominé par l’église paroissiale et de pèlerinage de la Vierge, de style gothique tardif, avec une haute tour couverte de bardeaux.',
    support: 'Explorez sur la carte Europe Explorer le centre historique, l’église de pèlerinage et les montagnes autour de Maria Alm.',
    cta: 'Explorer sur la carte', storyTitle: 'Une image mariale sous une tour qui domine la vallée',
    imageAlt: 'Église paroissiale et de pèlerinage gothique tardive de Maria Alm, sa haute tour et le décor alpin',
    factLabel: 'Le saviez-vous ?', fact: 'La tour mesure environ 84 mètres et compte parmi les repères les plus remarquables du Salzbourg.',
    back: 'Retour au guide de l’Autriche',
    story: 'Maria Alm s’étend dans la vallée de l’Urslautal, entre le Steinernes Meer, le Hundstein et le massif du Hochkönig. L’église locale est mentionnée pour la première fois en 1374, mais le culte y est plus ancien. L’édifice gothique tardif prit sa forme caractéristique autour des XVe et XVIe siècles ; son intérieur fut ensuite délicatement remanié dans le style baroque au XVIIIe siècle. Les fresques de 1757 et le maître-autel baroque encadrent l’image mariale qui attirait les pèlerins de toute la région. La Vierge à l’Enfant sculptée date de 1636 et de nombreux ex-voto témoignent d’une longue tradition de prière et de gratitude. Aujourd’hui, le village associe vie alpine, centre historique et tourisme d’été comme d’hiver au pied du Hochkönig.'
  },
  it: {
    locale: 'it_AT', country: 'Austria', region: 'Salisburghese',
    title: 'Maria Alm am Steinernen Meer – villaggio alpino e chiesa di pellegrinaggio | Europe Explorer',
    description: 'Scopri Maria Alm nel Pinzgau: un villaggio alpino ai piedi del Hochkönig, una chiesa tardogotica di pellegrinaggio con torre di 84 metri e una viva tradizione mariana.',
    kicker: 'Villaggio del Pinzgau tra vette e torre del santuario',
    lead: 'Maria Alm sorge in una valle alpina sotto lo Steinernes Meer e il massiccio del Hochkönig. Il profilo del paese è dominato dalla chiesa parrocchiale e di pellegrinaggio della Vergine, tardogotica e dotata di un’altissima torre rivestita di scandole.',
    support: 'Esplora sulla mappa Europe Explorer il centro storico, la chiesa di pellegrinaggio e le montagne intorno a Maria Alm.',
    cta: 'Esplora sulla mappa', storyTitle: 'L’immagine mariana sotto un campanile che domina la valle',
    imageAlt: 'Chiesa parrocchiale e di pellegrinaggio tardogotica di Maria Alm, con alta torre e paesaggio alpino',
    factLabel: 'Lo sapevi?', fact: 'La torre raggiunge circa 84 metri ed è uno dei simboli più riconoscibili del Salisburghese.',
    back: 'Torna alla guida dell’Austria',
    story: 'Maria Alm si trova nella valle dell’Urslautal, tra lo Steinernes Meer, l’Hundstein e il massiccio del Hochkönig. La chiesa locale è documentata per la prima volta nel 1374, ma il culto in questo luogo è più antico. L’edificio tardogotico assunse la sua forma caratteristica tra il XV e il XVI secolo; nel Settecento l’interno fu trasformato con cura in stile barocco. Gli affreschi del 1757 e l’altare maggiore tardobarocco fanno da cornice all’immagine mariana che attirava pellegrini da tutta la regione. La Madonna scolpita con il Bambino risale al 1636 e numerosi ex voto testimoniano una lunga tradizione di preghiera e gratitudine. Oggi il paese unisce vita alpina, centro storico e turismo estivo e invernale ai piedi del Hochkönig.'
  },
  nl: {
    locale: 'nl_AT', country: 'Oostenrijk', region: 'Salzburgerland',
    title: 'Maria Alm am Steinernen Meer – bergdorp en bedevaartskerk | Europe Explorer',
    description: 'Ontdek Maria Alm in de Pinzgau: een bergdorp aan de voet van de Hochkönig, een laatgotische bedevaartskerk met een toren van 84 meter en een levende Mariabedevaarttraditie.',
    kicker: 'Pinzgau-dorp tussen bergtoppen en een bedevaarttoren',
    lead: 'Maria Alm ligt in een Alpenvallei onder het Steinernes Meer en de Hochkönig. De dorpssilhouet wordt bepaald door de laatgotische parochie- en bedevaartskerk van Maria, met een opvallend hoge, met houten shingles beklede toren.',
    support: 'Verken op de Europe Explorer-kaart het historische centrum, de bedevaartskerk en het berglandschap rond Maria Alm.',
    cta: 'Ontdek op de kaart', storyTitle: 'Een Mariabeeld onder een toren die boven het dal uitrijst',
    imageAlt: 'Laatgotische parochie- en bedevaartskerk van Maria Alm met hoge toren en Alpenlandschap',
    factLabel: 'Wist je dat?', fact: 'De kerktoren is ongeveer 84 meter hoog en vormt een opvallend herkenningspunt in Salzburg.',
    back: 'Terug naar de Oostenrijk-gids',
    story: 'Maria Alm ligt in het Urslautal, tussen het Steinernes Meer, de Hundstein en het Hochkönigmassief. De plaatselijke kerk wordt al in 1374 vermeld, maar de religieuze geschiedenis gaat verder terug. De laatgotische kerk kreeg rond de overgang van de vijftiende naar de zestiende eeuw haar kenmerkende vorm; in de achttiende eeuw werd het interieur zorgvuldig in barokstijl aangepast. Fresco’s uit 1757 en het laatbarokke hoogaltaar omlijsten het Mariabeeld dat pelgrims uit de hele streek aantrok. De gesneden Madonna met Kind dateert uit 1636 en talrijke votiefgaven getuigen van een lange traditie van gebed en dankbaarheid. Tegenwoordig combineert het dorp het bergleven met een historisch centrum en zomer- en wintertoerisme aan de voet van de Hochkönig.'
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Maria Alm</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristDestination', name: 'Maria Alm am Steinernen Meer', containedInPlace: { '@type': 'AdministrativeArea', name: 'Salzburg, Austria' }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.40487, longitude: 12.90009 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH }, { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH }, { '@type': 'ListItem', position: 3, name: 'Maria Alm', item: canonical } ] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = `<!doctype html><html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:26px 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Maria Alm am Steinernen Meer</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="1280" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
