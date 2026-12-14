import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/erlaufsee'
const DESTINATION_ID = 'at-erlaufsee'
const CENTER = { lat: '47.79269', lon: '15.27172', zoom: '14' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Erlaufsee_mit_Gemeindealpe.JPG?width=1280',
  filePage: 'https://commons.wikimedia.org/wiki/File:Erlaufsee_mit_Gemeindealpe.JPG',
  author: 'Thomas2006',
  license: 'Public domain',
  licenseUrl: 'https://commons.wikimedia.org/wiki/Template:PD-self'
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  cs: {
    locale: 'cs_AT', country: 'Rakousko', name: 'Erlaufsee',
    title: 'Erlaufsee – horské jezero na hranici Dolního Rakouska a Štýrska | Europe Explorer',
    description: 'Objevte Erlaufsee, průzračné alpské jezero pod Gemeindealpe. Leží na hranici Dolního Rakouska a Štýrska, nedaleko Mariazellu a Mitterbachu.',
    kicker: 'Alpské jezero mezi dvěma rakouskými spolkovými zeměmi',
    lead: 'Pod svahy Gemeindealpe se rozprostírá průzračné horské jezero, jehož hladina protíná hranici Dolního Rakouska a Štýrska. Erlaufsee spojuje koupání, horskou krajinu i klidné cesty kolem vody.',
    support: 'Na mapě Europe Exploreru prozkoumáte jezero, přístupová místa, Mitterbach i okolní alpskou krajinu.',
    cta: 'Prozkoumat Erlaufsee na mapě',
    storyTitle: 'Jezero, kterým prochází hranice',
    story: 'Erlaufsee leží přibližně tři kilometry severozápadně od Mariazellu, v horské krajině pod Gemeindealpe a nedaleko masivu Ötscher. Jeho zvláštností je hranice dvou rakouských spolkových zemí: Dolní Rakousko a Štýrsko se setkávají přímo na vodní hladině. Jezero napájí horní tok řeky Große Erlauf, která jím také protéká. Voda pokrývá zhruba 58 hektarů, jezero měří asi kilometr a půl a v nejhlubším místě dosahuje přibližně 38 metrů. Průzračnost vody a horské okolí z něj udělaly oblíbené místo pro letní koupání, potápění i výlety lodí. Na břehu se střídají oblázkové pláže, louky a lesní úseky; severní část navazuje na chráněnou krajinu evropského území Ötscher-Dürrenstein. Okružní cesta nabízí pohledy na jezero z různých stran a propojuje ho s Mitterbachem i Mariazellem. Erlaufsee tak není jen letním koupalištěm, ale přirozeným středem horské krajiny na pomezí dvou regionů.',
    factLabel: 'Věděli jste?', fact: 'Erlaufsee dosahuje hloubky přibližně 38 metrů a jeho plocha činí zhruba 58 hektarů.',
    imageAlt: 'Hladina jezera Erlaufsee s horským masivem Gemeindealpe v pozadí.',
    visitTitle: 'Koupání, lodě a cesta kolem jezera',
    visitText: 'V létě láká oblázková pláž a travnaté plochy ke koupání; k dispozici bývá také půjčovna šlapadel, elektrických a veslařských lodí. Kolem jezera vede pěší cesta. Parkování a provoz sezónních služeb se mohou měnit, proto si před cestou ověřte aktuální informace u místních provozovatelů.',
    officialLabel: 'Oficiální informace přírodního parku',
    back: 'Zpět na průvodce Rakouskem'
  },
  de: {
    locale: 'de_AT', country: 'Österreich', name: 'Erlaufsee',
    title: 'Erlaufsee – Bergsee an der Grenze zwischen Niederösterreich und Steiermark | Europe Explorer',
    description: 'Entdecken Sie den klaren Erlaufsee unterhalb der Gemeindealpe. Der Bergsee liegt an der Grenze zwischen Niederösterreich und der Steiermark, nahe Mariazell und Mitterbach.',
    kicker: 'Ein Bergsee zwischen zwei österreichischen Bundesländern',
    lead: 'Unter den Hängen der Gemeindealpe liegt ein klarer Bergsee, dessen Wasserfläche die Grenze zwischen Niederösterreich und der Steiermark berührt. Der Erlaufsee verbindet Badevergnügen, alpine Landschaft und ruhige Wege am Ufer.',
    support: 'Entdecken Sie den See, seine Zugänge, Mitterbach und die umliegende Berglandschaft auf der Europe-Explorer-Karte.',
    cta: 'Erlaufsee auf der Karte entdecken',
    storyTitle: 'Ein See auf der Landesgrenze',
    story: 'Der Erlaufsee liegt etwa drei Kilometer nordwestlich von Mariazell in der Berglandschaft unterhalb der Gemeindealpe und nahe dem Ötschergebiet. Besonders ist seine Lage: Die Grenze zwischen Niederösterreich und der Steiermark verläuft mitten durch den See. Der Oberlauf der Großen Erlauf speist das Gewässer und fließt hindurch weiter. Die Wasserfläche umfasst rund 58 Hektar, der See ist etwa eineinhalb Kilometer lang und an seiner tiefsten Stelle ungefähr 38 Meter tief. Klares Wasser und die bewaldeten Berghänge machen ihn zu einem beliebten Ziel zum Baden, Tauchen und Bootfahren. Am Ufer wechseln sich Kiesstrand, Liegewiesen und bewaldete Abschnitte ab. Das nördliche Ufer steht in Verbindung mit dem europäischen Schutzgebiet Ötscher-Dürrenstein. Ein Spazierweg führt rund um den See und eröffnet immer neue Blicke auf die Wasserfläche und die umliegenden Berge. Zugleich verbindet der Erlaufsee die Orte Mitterbach und Mariazell mit einer gemeinsamen alpinen Landschaft. Er ist damit weit mehr als ein sommerliches Strandbad: ein markanter Naturraum an der Grenze zweier Bundesländer.',
    factLabel: 'Schon gewusst?', fact: 'Der Erlaufsee ist rund 38 Meter tief und bedeckt eine Fläche von etwa 58 Hektar.',
    imageAlt: 'Der Erlaufsee mit dem Bergmassiv der Gemeindealpe im Hintergrund.',
    visitTitle: 'Baden, Bootfahren und ein Weg am Ufer',
    visitText: 'Im Sommer laden Kiesstrand und Liegewiesen zum Baden ein. Je nach Saison stehen Tret-, Elektro- und Ruderboote zur Verfügung. Ein Spazierweg führt rund um den See. Parkmöglichkeiten und saisonale Angebote können sich ändern; informieren Sie sich vor der Anreise bei den örtlichen Anbietern.',
    officialLabel: 'Offizielle Informationen des Naturparks',
    back: 'Zurück zum Österreich-Reiseführer'
  },
  en: {
    locale: 'en_AT', country: 'Austria', name: 'Lake Erlauf',
    title: 'Lake Erlauf – an alpine lake on the Lower Austria–Styria border | Europe Explorer',
    description: 'Discover Lake Erlauf beneath the Gemeindealpe: a clear mountain lake on the border of Lower Austria and Styria, close to Mariazell and Mitterbach.',
    kicker: 'An alpine lake shared by two Austrian states',
    lead: 'Below the slopes of the Gemeindealpe lies a clear mountain lake whose waters meet the boundary between Lower Austria and Styria. Lake Erlauf brings together swimming, mountain scenery and quiet paths beside the shore.',
    support: 'Explore the lake, access points, Mitterbach and the surrounding Alpine landscape on the Europe Explorer map.',
    cta: 'Explore Lake Erlauf on the map',
    storyTitle: 'A lake crossed by a state border',
    story: 'Lake Erlauf lies about three kilometres northwest of Mariazell, beneath the Gemeindealpe and close to the Ötscher mountains. Its unusual feature is a boundary that runs straight across the water: Lower Austria and Styria meet in the middle of the lake. The upper course of the River Große Erlauf feeds the lake and flows through it. The water covers roughly 58 hectares; the lake is about one and a half kilometres long and reaches a depth of around 38 metres. Clear water and wooded mountain slopes have made it a popular place for summer swimming, diving and boating. Pebble beaches, grassy sunbathing areas and forested stretches alternate along the shore. The northern lakeside is connected with the Ötscher-Dürrenstein European protected area. A walking path circles the water and offers changing views of the lake and surrounding peaks, linking the landscape around Mitterbach and Mariazell. Lake Erlauf is therefore more than a summer bathing spot: it is a defining natural feature in a mountain region shared by two Austrian states.',
    factLabel: 'Did you know?', fact: 'Lake Erlauf reaches a depth of about 38 metres and covers roughly 58 hectares.',
    imageAlt: 'Lake Erlauf with the mountain ridge of the Gemeindealpe rising behind it.',
    visitTitle: 'Swimming, boating and a walk by the water',
    visitText: 'In summer, the pebble beach and grassy areas invite visitors to swim. Pedal, electric and rowing boats are generally available for hire in season, and a walking path circles the lake. Parking arrangements and seasonal services may change, so check current local information before travelling.',
    officialLabel: 'Official nature-park information',
    back: 'Back to the Austria guide'
  },
  es: {
    locale: 'es_AT', country: 'Austria', name: 'Lago Erlaufsee',
    title: 'Erlaufsee – lago alpino entre Baja Austria y Estiria | Europe Explorer',
    description: 'Descubre el lago Erlaufsee bajo la Gemeindealpe: aguas transparentes en la frontera entre Baja Austria y Estiria, cerca de Mariazell y Mitterbach.',
    kicker: 'Un lago alpino entre dos estados austríacos',
    lead: 'Bajo las laderas de la Gemeindealpe se extiende un lago de montaña de aguas claras, atravesado por la frontera entre Baja Austria y Estiria. Erlaufsee reúne baño, paisaje alpino y senderos tranquilos junto al agua.',
    support: 'Explora el lago, sus accesos, Mitterbach y el paisaje alpino circundante en el mapa de Europe Explorer.',
    cta: 'Explorar Erlaufsee en el mapa',
    storyTitle: 'Un lago atravesado por una frontera',
    story: 'Erlaufsee se encuentra unos tres kilómetros al noroeste de Mariazell, bajo la Gemeindealpe y cerca del macizo del Ötscher. Su rasgo más singular es la frontera que cruza directamente sus aguas: Baja Austria y Estiria se encuentran en medio del lago. El curso alto del río Große Erlauf alimenta el lago y continúa fluyendo a través de él. La superficie acuática ocupa alrededor de 58 hectáreas; el lago mide aproximadamente kilómetro y medio de largo y alcanza unos 38 metros de profundidad. La claridad del agua y las laderas boscosas lo han convertido en un destino popular para nadar, bucear y navegar durante el verano. A lo largo de la orilla se alternan playas de grava, praderas para descansar y tramos arbolados. La ribera norte está vinculada al espacio protegido europeo Ötscher-Dürrenstein. Un sendero permite recorrer el lago y descubrir distintas perspectivas de las montañas, conectando también el entorno de Mitterbach y Mariazell. Erlaufsee es mucho más que una zona de baño estival: es uno de los paisajes naturales que definen esta región alpina compartida por dos estados austríacos.',
    factLabel: '¿Sabías que…?', fact: 'Erlaufsee alcanza unos 38 metros de profundidad y ocupa aproximadamente 58 hectáreas.',
    imageAlt: 'El lago Erlaufsee con el macizo montañoso de Gemeindealpe al fondo.',
    visitTitle: 'Baño, barcas y un paseo junto al lago',
    visitText: 'En verano, la playa de grava y las zonas verdes invitan al baño. Según la temporada, se pueden alquilar barcas de pedales, eléctricas y de remo. Un sendero rodea el lago. El aparcamiento y los servicios estacionales pueden cambiar; consulta la información local actual antes de viajar.',
    officialLabel: 'Información oficial del parque natural',
    back: 'Volver a la guía de Austria'
  },
  fr: {
    locale: 'fr_AT', country: 'Autriche', name: 'Lac Erlaufsee',
    title: 'Erlaufsee – lac alpin à la frontière entre Basse-Autriche et Styrie | Europe Explorer',
    description: 'Découvrez l’Erlaufsee, lac de montagne limpide au pied de la Gemeindealpe, à la frontière de la Basse-Autriche et de la Styrie, près de Mariazell.',
    kicker: 'Un lac alpin entre deux Länder autrichiens',
    lead: 'Au pied des pentes de la Gemeindealpe s’étend un lac de montagne aux eaux limpides, traversé par la frontière entre la Basse-Autriche et la Styrie. L’Erlaufsee associe baignade, paysages alpins et promenades paisibles au bord de l’eau.',
    support: 'Explorez le lac, ses accès, Mitterbach et les montagnes environnantes sur la carte Europe Explorer.',
    cta: 'Explorer l’Erlaufsee sur la carte',
    storyTitle: 'Un lac traversé par une frontière régionale',
    story: 'L’Erlaufsee se trouve à environ trois kilomètres au nord-ouest de Mariazell, au pied de la Gemeindealpe et non loin du massif de l’Ötscher. Sa particularité est géographique : la frontière entre la Basse-Autriche et la Styrie passe au milieu du lac. Le cours supérieur de la Große Erlauf l’alimente et le traverse. Sa surface couvre environ 58 hectares ; il mesure près d’un kilomètre et demi de long et atteint quelque 38 mètres de profondeur. La limpidité de l’eau et les versants boisés en font un lieu apprécié pour la baignade estivale, la plongée et les sorties en bateau. Le rivage alterne plages de galets, pelouses et portions bordées de forêt. La rive nord est liée à l’espace européen protégé Ötscher-Dürrenstein. Un sentier permet de faire le tour du lac et révèle des points de vue changeants sur l’eau et les sommets. Il relie aussi les paysages de Mitterbach et de Mariazell. L’Erlaufsee est ainsi bien plus qu’un lieu de baignade en été : il constitue un repère naturel au cœur d’une région alpine partagée entre deux Länder.',
    factLabel: 'Le saviez-vous ?', fact: 'L’Erlaufsee atteint environ 38 mètres de profondeur et couvre près de 58 hectares.',
    imageAlt: 'Le lac Erlaufsee avec le massif de la Gemeindealpe en arrière-plan.',
    visitTitle: 'Baignade, navigation et promenade au bord de l’eau',
    visitText: 'En été, la plage de galets et les espaces enherbés invitent à la baignade. Des pédalos, bateaux électriques et barques peuvent être proposés à la location selon la saison. Un sentier fait le tour du lac. Le stationnement et les services saisonniers pouvant évoluer, vérifiez les informations locales avant votre départ.',
    officialLabel: 'Informations officielles du parc naturel',
    back: 'Retour au guide de l’Autriche'
  },
  it: {
    locale: 'it_AT', country: 'Austria', name: 'Lago Erlaufsee',
    title: 'Erlaufsee – lago alpino al confine tra Bassa Austria e Stiria | Europe Explorer',
    description: 'Scopri l’Erlaufsee, lago alpino dalle acque limpide ai piedi della Gemeindealpe, sul confine tra Bassa Austria e Stiria, vicino a Mariazell.',
    kicker: 'Un lago alpino condiviso da due regioni austriache',
    lead: 'Sotto i pendii della Gemeindealpe si apre un lago di montagna dalle acque limpide, attraversato dal confine tra Bassa Austria e Stiria. L’Erlaufsee unisce balneazione, paesaggi alpini e tranquille passeggiate lungo la riva.',
    support: 'Esplora il lago, i punti di accesso, Mitterbach e il paesaggio alpino circostante sulla mappa di Europe Explorer.',
    cta: 'Esplora l’Erlaufsee sulla mappa',
    storyTitle: 'Un lago attraversato dal confine regionale',
    story: 'L’Erlaufsee si trova circa tre chilometri a nord-ovest di Mariazell, ai piedi della Gemeindealpe e non lontano dal massiccio dell’Ötscher. La sua particolarità è il confine che attraversa direttamente lo specchio d’acqua: Bassa Austria e Stiria si incontrano proprio qui. Il corso superiore del fiume Große Erlauf alimenta il lago e lo attraversa. La superficie è di circa 58 ettari; il bacino misura un chilometro e mezzo in lunghezza e raggiunge una profondità massima di circa 38 metri. Le acque limpide e i pendii boscosi ne fanno una meta apprezzata per il nuoto estivo, le immersioni e le escursioni in barca. Lungo le rive si alternano spiagge di ghiaia, prati dove rilassarsi e tratti ombreggiati dal bosco. La sponda settentrionale è collegata all’area protetta europea Ötscher-Dürrenstein. Un sentiero permette di compiere il giro del lago e offre prospettive sempre diverse sulle montagne, collegando anche i dintorni di Mitterbach e Mariazell. L’Erlaufsee è quindi molto più di una spiaggia estiva: è un elemento centrale del paesaggio alpino condiviso da due regioni austriache.',
    factLabel: 'Lo sapevi?', fact: 'L’Erlaufsee raggiunge circa 38 metri di profondità e si estende per circa 58 ettari.',
    imageAlt: 'Il lago Erlaufsee con il massiccio della Gemeindealpe sullo sfondo.',
    visitTitle: 'Nuoto, barche e passeggiate lungo la riva',
    visitText: 'In estate la spiaggia di ghiaia e i prati invitano a fare il bagno. In base alla stagione sono disponibili pedalò, barche elettriche e a remi. Un sentiero costeggia l’intero lago. Parcheggi e servizi stagionali possono cambiare: verifica le informazioni locali aggiornate prima della partenza.',
    officialLabel: 'Informazioni ufficiali del parco naturale',
    back: 'Torna alla guida dell’Austria'
  },
  nl: {
    locale: 'nl_AT', country: 'Oostenrijk', name: 'Erlaufsee',
    title: 'Erlaufsee – bergmeer op de grens van Neder-Oostenrijk en Stiermarken | Europe Explorer',
    description: 'Ontdek de heldere Erlaufsee onder de Gemeindealpe: een bergmeer op de grens van Neder-Oostenrijk en Stiermarken, vlak bij Mariazell en Mitterbach.',
    kicker: 'Een bergmeer op de grens van twee Oostenrijkse deelstaten',
    lead: 'Onder de hellingen van de Gemeindealpe ligt een helder bergmeer waarvan het water de grens tussen Neder-Oostenrijk en Stiermarken kruist. De Erlaufsee combineert zwemmen, alpiene natuur en rustige wandelpaden langs de oever.',
    support: 'Ontdek het meer, de toegangen, Mitterbach en het omliggende berglandschap op de kaart van Europe Explorer.',
    cta: 'Ontdek de Erlaufsee op de kaart',
    storyTitle: 'Een meer waar een deelstaatgrens doorheen loopt',
    story: 'De Erlaufsee ligt ongeveer drie kilometer ten noordwesten van Mariazell, onder de Gemeindealpe en dicht bij het Ötscher-massief. Bijzonder is de ligging: de grens tussen Neder-Oostenrijk en Stiermarken loopt dwars door het meer. De bovenloop van de Große Erlauf voedt het water en stroomt erdoorheen. Het meer beslaat ongeveer 58 hectare, is anderhalve kilometer lang en bereikt op het diepste punt circa 38 meter. Het heldere water en de beboste berghellingen maken het een geliefde plek om in de zomer te zwemmen, duiken en varen. Langs de oever wisselen kiezelstrandjes, ligweiden en bosrijke stukken elkaar af. De noordelijke oever sluit aan op het Europese beschermde gebied Ötscher-Dürrenstein. Een wandelpad loopt rond het meer en biedt telkens een ander uitzicht op het water en de omliggende toppen. Ook verbindt het de landschappen rond Mitterbach en Mariazell. De Erlaufsee is daarmee meer dan een zomerbadplaats: het is een herkenbaar natuurgebied in een alpiene streek die door twee Oostenrijkse deelstaten wordt gedeeld.',
    factLabel: 'Wist je dat?', fact: 'De Erlaufsee is ongeveer 38 meter diep en heeft een oppervlakte van circa 58 hectare.',
    imageAlt: 'De Erlaufsee met het bergmassief van de Gemeindealpe op de achtergrond.',
    visitTitle: 'Zwemmen, varen en wandelen langs het meer',
    visitText: 'In de zomer nodigen het kiezelstrand en de ligweiden uit om te zwemmen. Afhankelijk van het seizoen zijn er waterfietsen, elektrische boten en roeiboten te huur. Een wandelpad loopt rond het meer. Parkeren en seizoensvoorzieningen kunnen veranderen; controleer voor vertrek de actuele lokale informatie.',
    officialLabel: 'Officiële informatie van het natuurpark',
    back: 'Terug naar de Oostenrijk-gids'
  }
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><span aria-current="page">Erlaufsee</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'BodyOfWater', name: 'Erlaufsee', alternateName: 'Erlafsee', description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.79269, longitude: 15.27172 }, containedInPlace: { '@type': 'Country', name: t.country } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: 'Erlaufsee', item: canonical }
    ] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)

  const html = \`<!doctype html>
<html lang="\${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>\${escapeHtml(t.title)}</title><meta name="description" content="\${escapeHtml(t.description)}">
<link rel="canonical" href="\${canonical}"><link rel="alternate" hreflang="x-default" href="\${SITE}/en\${SLUG}">\${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="\${t.locale}"><meta property="og:title" content="\${escapeHtml(t.title)}"><meta property="og:description" content="\${escapeHtml(t.description)}"><meta property="og:url" content="\${canonical}"><meta property="og:image" content="\${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="\${PHOTO.src}">
<script type="application/ld+json">\${JSON.stringify(jsonLd).replace(/</g, '\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:48px clamp(24px,8vw,130px) 42px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:24px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:54px 28px 44px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:26px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.visit{max-width:1180px;margin:0 auto;padding:0 28px 48px}.visit h2{font:650 22px Manrope,sans-serif;color:#f4f1e9;margin:0 0 12px}.visit p{max-width:850px;color:#b9c6cf;line-height:1.8;font-size:14px;margin:0}.related{padding:38px clamp(22px,5.5vw,90px);border-top:1px solid #263647}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:40px 24px}.visit{padding:0 24px 40px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 34px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:32px 22px 36px}.visit{padding:0 22px 36px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">\${languageLinks}</nav></header>
<main>
<section class="hero"><div class="crumb">\${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">\${escapeHtml(t.kicker)}</div><h1>\${escapeHtml(t.name)}</h1><p class="lead">\${escapeHtml(t.lead)}</p><p class="map-support">\${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="\${escapeHtml(mapUrl(lang))}">\${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="\${PHOTO.src}" width="3264" height="2448" alt="\${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: \${PHOTO.author} · <a href="\${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · Public domain</figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">\${escapeHtml(t.storyTitle)}</h2><p>\${escapeHtml(t.story)}</p><div class="fact"><strong>\${escapeHtml(t.factLabel)}</strong> \${escapeHtml(t.fact)}</div></article></section>
<section class="visit" aria-labelledby="visit-title"><h2 id="visit-title">\${escapeHtml(t.visitTitle)}</h2><p>\${escapeHtml(t.visitText)}</p><p><a href="https://www.naturpark-oetscher.at/en/ausflug-freizeit/lake-erlauf" target="_blank" rel="noopener noreferrer">\${escapeHtml(t.officialLabel)} ↗</a></p></section>
\${discovery}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">\${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>\`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
