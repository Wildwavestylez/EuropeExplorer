import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/bad-st-leonhard-im-lavanttal'
const DESTINATION_ID = 'at-bad-st-leonhard-im-lavanttal'
const CENTER = { lat: '46.9630', lon: '14.7950', zoom: '15' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/kaernten'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Bad_St_Leonhard_i_Lavanttal.JPG/1280px-Bad_St_Leonhard_i_Lavanttal.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Bad_St_Leonhard_i_Lavanttal.JPG",
  "author": "Niki.L",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 1280,
  "height": 960
}
const COUNTRY = {
  cs: 'Rakousko', de: 'Österreich', en: 'Austria',
  es: 'Austria', fr: 'Autriche', it: 'Austria', nl: 'Oostenrijk'
}
const REGION = {
  cs: 'Korutany', de: 'Kärnten', en: 'Carinthia',
  es: 'Carintia', fr: 'Carinthie', it: 'Carinzia', nl: 'Karinthië'
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "title": "Bad St. Leonhard im Lavanttal – gotický kostel a středověké město | Europe Explorer",
    "description": "Poznejte Bad St. Leonhard v Korutanech: gotický kostel sv. Leonarda, zříceninu Gomarn, středověké městské právo a historii těžby zlata a stříbra.",
    "kicker": "Středověké město v údolí Lavanttal pod ochranou hradu Gomarn",
    "lead": "Bad St. Leonhard vyrostl kolem poutního kostela sv. Leonarda a hradu Gomarn. Gotická dominanta s cennými vitrážemi, železným řetězem a příběhem sahajícím do počátku 12. století připomíná dobu, kdy město bohatlo díky hornictví a získalo městská práva.",
    "support": "Mapové zajímavosti z této oblasti pro vás připravujeme.",
    "cta": "Prozkoumat Bad St. Leonhard na mapě",
    "storyTitle": "Město, které vyrostlo z poutního místa a hornického bohatství",
    "factLabel": "Věděli jste?",
    "fact": "Podle místní legendy nechal kovář po vyslyšené prosbě zhotovit železný řetěz, který obepíná kostel sv. Leonarda.",
    "imageAlt": "Pohled na historické centrum Bad St. Leonhard a gotický kostel sv. Leonarda v údolí Lavanttal.",
    "back": "Zpět na Korutany",
    "region": "Korutany",
    "country": "Rakousko",
    "story": "Údolím Lavanttal procházela už v římské době důležitá cesta směrem přes Obdacherské sedlo do Štýrska. St. Leonhard vyrostl u kostela zasvěceného svatému Leonardovi, který zde nechal na počátku 12. století založit biskup Otto z Bamberku. Pod ochranou hradu Gomarn se osada proměnila v město: městská práva udělil biskup Jindřich z Bamberku 22. července 1325. Pozdní středověk přinesl rozkvět díky těžbě zlata a stříbra v okolních horách; zdejší bohatství přilákalo i augsburské Fuggerovy. Nejvýraznější památkou je gotický kostel sv. Leonarda, budovaný ve 14. a 15. století. Jeho vzácná vitrážová okna, pozdně gotický oltář svaté Anny z roku 1513 a železný řetěz kolem stavby vyprávějí o poutní tradici i řemeslném umění kraje. Nad městem připomíná středověké sídlo zřícenina Gomarn."
  },
  "de": {
    "locale": "de_AT",
    "title": "Bad St. Leonhard im Lavanttal – gotische Kirche und mittelalterliche Stadt | Europe Explorer",
    "description": "Entdecken Sie Bad St. Leonhard in Kärnten: die gotische Leonhardikirche, die Ruine Gomarn, das Stadtrecht von 1325 und die Geschichte des Bergbaus.",
    "kicker": "Eine mittelalterliche Stadt im Lavanttal im Schutz der Burg Gomarn",
    "lead": "Bad St. Leonhard entstand rund um die Wallfahrtskirche St. Leonhard und die Burg Gomarn. Das gotische Wahrzeichen mit wertvollen Glasfenstern, eiserner Kette und einer Geschichte seit dem frühen 12. Jahrhundert erinnert an eine Zeit, in der Bergbau Wohlstand brachte und die Stadt ihre Rechte erhielt.",
    "support": "Karteninhalte und Sehenswürdigkeiten aus dieser Gegend bereiten wir derzeit vor.",
    "cta": "Bad St. Leonhard auf der Karte entdecken",
    "storyTitle": "Eine Stadt aus Wallfahrt und bergmännischem Wohlstand",
    "factLabel": "Schon gewusst?",
    "fact": "Der örtlichen Legende nach ließ ein Schmied aus Dankbarkeit eine eiserne Kette anfertigen, die die Leonhardikirche umschließt.",
    "imageAlt": "Blick auf die Altstadt von Bad St. Leonhard und die gotische Leonhardikirche im Lavanttal.",
    "back": "Zurück nach Kärnten",
    "region": "Kärnten",
    "country": "Österreich",
    "story": "Durch das Lavanttal führte schon in römischer Zeit eine Straße über den Obdacher Sattel in die Steiermark. St. Leonhard entstand bei einer dem heiligen Leonhard geweihten Kirche, die Bischof Otto von Bamberg im frühen 12. Jahrhundert gründen ließ. Im Schutz der Burg Gomarn wuchs die Siedlung zur Stadt: Bischof Heinrich von Bamberg verlieh ihr am 22. Juli 1325 das Stadtrecht. Gold- und Silberbergbau in den umliegenden Bergen brachte im Spätmittelalter Wohlstand und zog die Augsburger Fugger an. Das prägende Bauwerk ist die gotische Leonhardikirche aus dem 14. und 15. Jahrhundert. Ihre Glasfenster, der spätgotische Anna-Altar von 1513 und die eiserne Kette um das Gotteshaus erzählen von Wallfahrt und Handwerkskunst. Die Ruine Gomarn erinnert an die Burg, in deren Schutz die Stadt entstand."
  },
  "en": {
    "locale": "en_AT",
    "title": "Bad St. Leonhard im Lavanttal – Gothic church and medieval town | Europe Explorer",
    "description": "Explore Bad St. Leonhard in Carinthia: its Gothic Church of St. Leonard, Gomarn Castle ruins, medieval town rights and mining heritage.",
    "kicker": "A medieval town in the Lavant Valley beneath Gomarn Castle",
    "lead": "Bad St. Leonhard grew around the pilgrimage church of Saint Leonard and Gomarn Castle. Its Gothic landmark, with remarkable stained glass and an iron chain, recalls a town shaped by medieval mining wealth and a history reaching back to the early 12th century.",
    "support": "We are preparing mapped points of interest for this area.",
    "cta": "Explore Bad St. Leonhard on the map",
    "storyTitle": "A town shaped by pilgrimage and mining wealth",
    "factLabel": "Did you know?",
    "fact": "Local legend says a blacksmith vowed to make an iron chain around the Church of St. Leonard after his prayer was answered.",
    "imageAlt": "View across the historic centre of Bad St. Leonhard towards the Gothic Church of St. Leonard in the Lavant Valley.",
    "back": "Back to Carinthia",
    "region": "Carinthia",
    "country": "Austria",
    "story": "A Roman road crossed the Lavant Valley here, linking the Obdacher Sattel with Styria. St. Leonhard grew around a church dedicated to Saint Leonard, founded in the early 12th century by Bishop Otto of Bamberg. Protected by Gomarn Castle, the settlement became a town when Bishop Henry of Bamberg granted it town rights on 22 July 1325. Gold and silver mining in the surrounding hills brought prosperity and attracted the Fugger merchants from Augsburg. The town’s defining landmark is the Gothic Church of St. Leonard, built in the 14th and 15th centuries. Its stained glass, the late-Gothic Saint Anne altar of 1513 and an iron chain around the church reflect a long tradition of pilgrimage and craftsmanship. The ruins of Gomarn recall the fortress that once guarded the town."
  },
  "es": {
    "locale": "es_AT",
    "title": "Bad St. Leonhard im Lavanttal – iglesia gótica e historia medieval | Europe Explorer",
    "description": "Descubre Bad St. Leonhard, en Carintia: la iglesia gótica de San Leonardo, las ruinas de Gomarn y su pasado minero medieval.",
    "kicker": "Una ciudad medieval del valle del Lavant bajo el castillo de Gomarn",
    "lead": "Bad St. Leonhard nació alrededor de la iglesia de peregrinación de San Leonardo y del castillo de Gomarn. Su gran templo gótico, con vidrieras históricas y una cadena de hierro, recuerda una ciudad marcada por la minería medieval y una historia que se remonta al siglo XII.",
    "support": "Estamos preparando los puntos de interés del mapa para esta zona.",
    "cta": "Explorar Bad St. Leonhard en el mapa",
    "storyTitle": "Una ciudad nacida de la peregrinación y la minería",
    "factLabel": "¿Sabías que…?",
    "fact": "Según la leyenda local, un herrero prometió fabricar una cadena de hierro alrededor de la iglesia tras recibir ayuda en un momento difícil.",
    "imageAlt": "Vista del centro histórico de Bad St. Leonhard y de la iglesia gótica de San Leonardo en el valle del Lavant.",
    "back": "Volver a Carintia",
    "region": "Carintia",
    "country": "Austria",
    "story": "Por el Lavanttal pasaba una vía romana hacia Estiria por el puerto de Obdach. St. Leonhard nació alrededor de una iglesia dedicada a san Leonardo, fundada a comienzos del siglo XII por el obispo Otón de Bamberg. Bajo la protección del castillo de Gomarn, el asentamiento se convirtió en ciudad: el obispo Enrique de Bamberg le concedió derechos urbanos el 22 de julio de 1325. La minería de oro y plata en las montañas cercanas impulsó su prosperidad y atrajo a los Fugger de Augsburgo. La iglesia gótica de San Leonardo, construida en los siglos XIV y XV, es su monumento más representativo. Sus vidrieras, el altar tardogótico de Santa Ana de 1513 y la cadena de hierro que rodea el templo evocan la tradición de peregrinación. Las ruinas de Gomarn recuerdan el castillo que protegía la ciudad."
  },
  "fr": {
    "locale": "fr_AT",
    "title": "Bad St. Leonhard im Lavanttal – église gothique et ville médiévale | Europe Explorer",
    "description": "Découvrez Bad St. Leonhard en Carinthie : l’église gothique Saint-Léonard, les ruines de Gomarn et l’histoire minière médiévale.",
    "kicker": "Une ville médiévale de la vallée de la Lavant dominée par Gomarn",
    "lead": "Bad St. Leonhard s’est développé autour de l’église de pèlerinage Saint-Léonard et du château de Gomarn. Son église gothique, remarquable par ses vitraux et sa chaîne de fer, évoque une cité enrichie par les mines au Moyen Âge et dont l’histoire remonte au début du XIIe siècle.",
    "support": "Nous préparons actuellement les points d’intérêt cartographiques de cette région.",
    "cta": "Explorer Bad St. Leonhard sur la carte",
    "storyTitle": "Une ville façonnée par le pèlerinage et les mines",
    "factLabel": "Le saviez-vous ?",
    "fact": "Selon la légende locale, un forgeron aurait promis une chaîne de fer autour de l’église après avoir été délivré d’une grande difficulté.",
    "imageAlt": "Vue sur le centre historique de Bad St. Leonhard et l’église gothique Saint-Léonard dans la vallée de la Lavant.",
    "back": "Retour en Carinthie",
    "region": "Carinthie",
    "country": "Autriche",
    "story": "Une voie romaine traversait la vallée de la Lavant vers la Styrie par le col d’Obdach. St. Leonhard s’est développé autour d’une église dédiée à saint Léonard, fondée au début du XIIe siècle par l’évêque Othon de Bamberg. Protégé par le château de Gomarn, le bourg devint une ville : l’évêque Henri de Bamberg lui accorda ses droits urbains le 22 juillet 1325. L’extraction de l’or et de l’argent dans les montagnes voisines apporta la prospérité et attira les Fugger d’Augsbourg. Le monument emblématique est l’église gothique Saint-Léonard, édifiée aux XIVe et XVe siècles. Ses vitraux, son autel tardogothique de sainte Anne daté de 1513 et la chaîne de fer qui entoure l’édifice témoignent d’une longue tradition de pèlerinage. Les ruines de Gomarn rappellent le château qui protégeait la ville."
  },
  "it": {
    "locale": "it_AT",
    "title": "Bad St. Leonhard im Lavanttal – chiesa gotica e città medievale | Europe Explorer",
    "description": "Scopri Bad St. Leonhard in Carinzia: la chiesa gotica di San Leonardo, le rovine di Gomarn e la storia mineraria medievale.",
    "kicker": "Una città medievale nella valle della Lavant, ai piedi di Gomarn",
    "lead": "Bad St. Leonhard nacque attorno alla chiesa di pellegrinaggio di San Leonardo e al castello di Gomarn. Il suo simbolo gotico, con preziose vetrate e una catena di ferro, racconta una città segnata dalla ricchezza mineraria medievale e da una storia che risale all’inizio del XII secolo.",
    "support": "Stiamo preparando i punti di interesse cartografici per questa zona.",
    "cta": "Esplora Bad St. Leonhard sulla mappa",
    "storyTitle": "Una città plasmata dal pellegrinaggio e dalle miniere",
    "factLabel": "Lo sapevi?",
    "fact": "Secondo la leggenda locale, un fabbro promise una catena di ferro attorno alla chiesa dopo essere stato liberato da una grave difficoltà.",
    "imageAlt": "Veduta del centro storico di Bad St. Leonhard e della chiesa gotica di San Leonardo nella valle della Lavant.",
    "back": "Torna in Carinzia",
    "region": "Carinzia",
    "country": "Austria",
    "story": "La valle della Lavant era attraversata in epoca romana da una strada verso la Stiria attraverso il passo di Obdach. St. Leonhard nacque attorno a una chiesa dedicata a san Leonardo, fondata all’inizio del XII secolo dal vescovo Ottone di Bamberga. Protetto dal castello di Gomarn, l’insediamento divenne città: il vescovo Enrico di Bamberga concesse i diritti cittadini il 22 luglio 1325. L’estrazione di oro e argento nelle montagne vicine portò prosperità e attirò i mercanti Fugger di Augusta. Il monumento simbolo è la chiesa gotica di San Leonardo, costruita tra il XIV e il XV secolo. Le vetrate, l’altare tardogotico di sant’Anna del 1513 e la catena di ferro attorno all’edificio raccontano la tradizione dei pellegrinaggi. Le rovine di Gomarn ricordano il castello che proteggeva la città."
  },
  "nl": {
    "locale": "nl_AT",
    "title": "Bad St. Leonhard im Lavanttal – gotische kerk en middeleeuwse stad | Europe Explorer",
    "description": "Ontdek Bad St. Leonhard in Karinthië: de gotische Leonhardikirche, de ruïne van Gomarn en het middeleeuwse mijnverleden.",
    "kicker": "Een middeleeuwse stad in het Lavantdal onder burcht Gomarn",
    "lead": "Bad St. Leonhard groeide rond de bedevaartskerk van Sint-Leonardus en burcht Gomarn. Het gotische herkenningspunt met bijzondere glasramen en een ijzeren ketting herinnert aan een stad die rijk werd door middeleeuwse mijnbouw en een geschiedenis heeft die teruggaat tot het begin van de twaalfde eeuw.",
    "support": "We bereiden de kaartpunten voor deze omgeving momenteel voor.",
    "cta": "Ontdek Bad St. Leonhard op de kaart",
    "storyTitle": "Een stad gevormd door bedevaart en mijnbouw",
    "factLabel": "Wist je dat?",
    "fact": "Volgens een lokale legende beloofde een smid een ijzeren ketting rond de kerk te maken nadat hij uit een moeilijke situatie was gered.",
    "imageAlt": "Uitzicht op het historische centrum van Bad St. Leonhard en de gotische Leonhardikirche in het Lavantdal.",
    "back": "Terug naar Karinthië",
    "region": "Karinthië",
    "country": "Oostenrijk",
    "story": "Door het Lavantdal liep al in de Romeinse tijd een weg via de Obdacher Sattel naar Stiermarken. St. Leonhard ontstond rond een aan Sint-Leonardus gewijde kerk, gesticht door bisschop Otto van Bamberg in het begin van de twaalfde eeuw. Onder bescherming van burcht Gomarn groeide de nederzetting uit tot stad: bisschop Hendrik van Bamberg verleende op 22 juli 1325 stadsrechten. De winning van goud en zilver in de omliggende bergen bracht welvaart en trok de Augsburgse familie Fugger aan. Het herkenningspunt is de gotische Leonhardikirche uit de veertiende en vijftiende eeuw. De glasramen, het laatgotische Anna-altaar uit 1513 en de ijzeren ketting rond de kerk vertellen over pelgrimstraditie en vakmanschap. De ruïne van Gomarn herinnert aan de burcht die de stad ooit beschermde."
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(REGION[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">Bad St. Leonhard im Lavanttal</span></nav>'
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Bad St. Leonhard im Lavanttal',
      alternateName: ['Bad Sankt Leonhard im Lavanttal', 'Bad St. Leonhard i. Lav.', 'St. Leonhard im Lavanttal'],
      containedInPlace: { '@type': 'AdministrativeArea', name: REGION[lang] },
      geo: { '@type': 'GeoCoordinates', latitude: 46.963203, longitude: 14.789860 },
      description: t.description,
      url: canonical,
      image: PHOTO.src,
      sameAs: [
        'https://bad-st-leonhard-i-lav.at/unser-bad-st-leonhard/chronik',
        'https://bad-st-leonhard-i-lav.at/buergerservice/tourismus',
        'https://lavanttal.at/region/kaernten/lavanttal/bad-st-leonhard/',
        PHOTO.filePage
      ]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Bad St. Leonhard im Lavanttal', item: canonical }
      ]
    }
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
.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.breadcrumb{margin-bottom:28px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}
.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumbHtml(lang)}<div class="hero-grid"><div class="copy"><p class="kicker">${escapeHtml(t.kicker)}</p><h1>Bad St. Leonhard im Lavanttal</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
