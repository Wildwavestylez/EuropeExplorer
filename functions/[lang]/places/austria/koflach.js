import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/koflach'
const DESTINATION_ID = 'at-koflach'
const CENTER = { lat: '47.064635', lon: '15.083160', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/steiermark'
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/f/f3/Koeflach_Ortsansicht_von_oberhalb_Anton-Tax-Gasse.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Koeflach_Ortsansicht_von_oberhalb_Anton-Tax-Gasse.jpg',
  author: 'Man77',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 4632,
  height: 3464
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  cs: {
    locale: 'cs_AT', country: 'Rakousko', region: 'Štýrsko',
    title: 'Köflach – hornická minulost, termální lázně a lipicáni | Europe Explorer',
    description: 'Poznejte Köflach v západním Štýrsku: město s hornickou historií, termálními lázněmi NOVA, Kunsthausem a tradicí chovu lipicánů v Piberu.',
    kicker: 'Město, kde se hornická historie potkává s domovem lipicánů',
    lead: 'Köflach vyrostl v údolí Kainachu díky obchodu, uhlí a železnici. Dnes spojuje průmyslové dědictví západního Štýrska s termálními lázněmi, kulturou a světoznámou tradicí lipicánů v městské části Piber.',
    support: 'Prozkoumejte historické centrum Köflachu, jeho kulturní místa i okolní krajinu na mapě Europe Exploreru.',
    cta: 'Prozkoumat Köflach na mapě',
    storyTitle: 'Od středověkého trhu k městu Lipizzanerheimat',
    factLabel: 'Věděli jste?',
    fact: 'Köflach získal městská práva roku 1939; jeho tržní privilegia sahají až k roku 1170.',
    imageAlt: 'Panoramatický pohled na Köflach a střechy města v západním Štýrsku.',
    back: 'Zpět do Štýrska',
    story: 'Köflach leží v údolí horní Kainachy na západě Štýrska a jeho dějiny se dlouho odvíjely mezi klášterním panstvím, řemesly a později průmyslem. Tržní právo mu udělil císař Fridrich I. Barbarossa roku 1170; ve středověku se však Köflach opakovaně přel o svá práva s nedalekým Voitsbergem. Zásadní proměnu přineslo dobývání uhlí, které se v okolí začalo rozvíjet roku 1766. Otevření železnice Graz–Köflach v roce 1860 urychlilo průmyslový růst a přivedlo do oblasti nové obyvatele. Roku 1939 získalo Köflach městská práva a v roce 1952 se rozšířilo sloučením okolních katastrálních obcí. Dnešní město propojuje tuto hornickou minulost s termální tradicí NOVA a kulturním životem Kunsthausu. V městské části Piber navíc pokračuje chov lipicánů, jehož příběh je spojen se Španělskou jezdeckou školou.'
  },
  de: {
    locale: 'de_AT', country: 'Österreich', region: 'Steiermark',
    title: 'Köflach – Bergbaugeschichte, Therme und Lipizzaner | Europe Explorer',
    description: 'Entdecken Sie Köflach in der Steiermark: eine Stadt mit Bergbaugeschichte, der Therme NOVA, dem Kunsthaus und der Lipizzanerzucht in Piber.',
    kicker: 'Eine Stadt zwischen Bergbauerbe und Lipizzanertradition',
    lead: 'Köflach entwickelte sich im Tal der Kainach durch Handel, Kohle und die Eisenbahn. Heute verbindet die Stadt das industrielle Erbe der Weststeiermark mit Thermenkultur, Kunst und der weltbekannten Lipizzanertradition im Ortsteil Piber.',
    support: 'Entdecken Sie das Zentrum von Köflach, seine Kulturorte und die umliegende Landschaft auf der Europe-Explorer-Karte.',
    cta: 'Köflach auf der Karte entdecken',
    storyTitle: 'Vom mittelalterlichen Markt zur Stadt der Lipizzanerheimat',
    factLabel: 'Wussten Sie schon?',
    fact: 'Köflach erhielt 1939 das Stadtrecht; seine Marktprivilegien reichen bis ins Jahr 1170 zurück.',
    imageAlt: 'Panoramablick auf Köflach und die Dächer der weststeirischen Stadt.',
    back: 'Zurück zur Steiermark',
    story: 'Köflach liegt im Tal der oberen Kainach in Weststeiermark. Zunächst prägten klösterliche Grundherrschaft und Handwerk den Ort, später Bergbau und Industrie. Kaiser Friedrich I. Barbarossa verlieh 1170 das Marktrecht; im Mittelalter verteidigte Köflach seine Rechte lange gegen das benachbarte Voitsberg. Der Kohlebergbau begann 1766 und veränderte die Region. Mit der Eröffnung der Graz-Köflacher-Bahn 1860 beschleunigten sich Industrialisierung und Zuwanderung. 1939 wurde Köflach zur Stadt erhoben; 1952 wuchs die Gemeinde durch die Eingliederung umliegender Katastralgemeinden. Heute trifft das bergmännische Erbe auf die Thermenwelt NOVA und das Kulturprogramm des Kunsthauses. Im Stadtteil Piber wird die Lipizzanerzucht fortgeführt – eine Tradition, die eng mit der Spanischen Hofreitschule verbunden ist.'
  },
  en: {
    locale: 'en_AT', country: 'Austria', region: 'Styria',
    title: 'Köflach – mining heritage, thermal spa and Lipizzaners | Europe Explorer',
    description: 'Explore Köflach in Styria, a town shaped by coal mining and railways, with the NOVA thermal spa, Kunsthaus and Lipizzaner breeding at Piber.',
    kicker: 'A Styrian town where mining heritage meets Lipizzaner tradition',
    lead: 'Köflach grew in the Kainach valley through trade, coal and the railway. Today it brings together western Styria’s industrial past, thermal bathing, contemporary culture and the world-famous Lipizzaner tradition in the district of Piber.',
    support: 'Explore Köflach’s historic centre, cultural places and surrounding landscape on the Europe Explorer map.',
    cta: 'Explore Köflach on the map',
    storyTitle: 'From medieval market to the town of Lipizzanerheimat',
    factLabel: 'Did you know?',
    fact: 'Köflach became a town in 1939, while its market privileges date back to 1170.',
    imageAlt: 'Panoramic view over Köflach and the rooftops of the town in western Styria.',
    back: 'Back to Styria',
    story: 'Köflach lies in the upper Kainach valley in Styria. Monastic estates and crafts shaped its early history; later, coal mining transformed the town. Emperor Frederick I Barbarossa granted market rights in 1170, after long disputes with nearby Voitsberg. Coal extraction began in the district in 1766. The opening of the Graz–Köflach railway in 1860 accelerated industrial growth and attracted new residents. Köflach received town status in 1939, and the municipality expanded in 1952 when nearby communities joined. Today, its mining heritage meets the NOVA thermal spa and exhibitions at Kunsthaus Köflach. In the district of Piber, Lipizzaner horses are still bred, a tradition linked to Vienna’s Spanish Riding School.'
  },
  es: {
    locale: 'es_AT', country: 'Austria', region: 'Estiria',
    title: 'Köflach – pasado minero, termas y tradición lipizzana | Europe Explorer',
    description: 'Descubre Köflach, en Estiria: una ciudad de historia minera con las termas NOVA, el Kunsthaus y la cría de caballos lipizzanos en Piber.',
    kicker: 'Una ciudad entre la memoria minera y los caballos lipizzanos',
    lead: 'Köflach creció en el valle del Kainach gracias al comercio, el carbón y el ferrocarril. Hoy reúne el pasado industrial de Estiria occidental, las aguas termales, la cultura contemporánea y la célebre tradición lipizzana del barrio de Piber.',
    support: 'Explora el centro de Köflach, sus espacios culturales y el paisaje cercano en el mapa de Europe Explorer.',
    cta: 'Explorar Köflach en el mapa',
    storyTitle: 'De mercado medieval a ciudad de la Lipizzanerheimat',
    factLabel: '¿Sabía que…?',
    fact: 'Köflach obtuvo el título de ciudad en 1939, aunque sus derechos de mercado se remontan a 1170.',
    imageAlt: 'Vista panorámica de Köflach y los tejados de la ciudad en el oeste de Estiria.',
    back: 'Volver a Estiria',
    story: 'Köflach se encuentra en el valle alto del río Kainach, en Estiria. El dominio monástico y la artesanía precedieron a la minería y la industria. El emperador Federico I Barbarroja concedió derechos de mercado en 1170, tras largas disputas con la vecina Voitsberg. La explotación del carbón comenzó en la comarca en 1766 y transformó la economía local. La apertura del ferrocarril Graz–Köflach en 1860 aceleró la industrialización y atrajo población. Köflach obtuvo el título de ciudad en 1939 y amplió su término municipal en 1952 al incorporar localidades vecinas. Hoy combina su pasado minero con las termas NOVA y el Kunsthaus. En el barrio de Piber continúa la cría de caballos lipizzanos, vinculada a la Escuela Española de Equitación de Viena.'
  },
  fr: {
    locale: 'fr_AT', country: 'Autriche', region: 'Styrie',
    title: 'Köflach – héritage minier, thermes et tradition des lipizzans | Europe Explorer',
    description: 'Découvrez Köflach en Styrie : une ville marquée par les mines, les thermes NOVA, le Kunsthaus et l’élevage des lipizzans à Piber.',
    kicker: 'Une ville où l’histoire minière rencontre la tradition des lipizzans',
    lead: 'Köflach s’est développée dans la vallée de la Kainach grâce au commerce, au charbon et au chemin de fer. La ville associe aujourd’hui le passé industriel de la Styrie occidentale, les thermes, la culture et la célèbre tradition des lipizzans à Piber.',
    support: 'Explorez le centre de Köflach, ses lieux culturels et les paysages alentour sur la carte Europe Explorer.',
    cta: 'Explorer Köflach sur la carte',
    storyTitle: 'Du marché médiéval à la ville de la Lipizzanerheimat',
    factLabel: 'Le saviez-vous ?',
    fact: 'Köflach est devenue une ville en 1939, mais ses privilèges de marché remontent à 1170.',
    imageAlt: 'Vue panoramique sur Köflach et les toits de la ville en Styrie occidentale.',
    back: 'Retour en Styrie',
    story: 'Köflach se trouve dans la haute vallée de la Kainach, en Styrie. La seigneurie monastique et l’artisanat précédèrent le charbon et l’industrie. L’empereur Frédéric Ier Barberousse accorda des droits de marché à la localité en 1170 ; de longs conflits l’opposèrent ensuite à Voitsberg. L’exploitation du charbon commença dans la région en 1766 et transforma l’économie locale. L’ouverture du chemin de fer Graz–Köflach en 1860 accéléra l’industrialisation et attira de nouveaux venus. Köflach reçut le statut de ville en 1939 ; la commune s’agrandit en 1952 en intégrant des localités voisines. Aujourd’hui, son passé minier côtoie les thermes NOVA et les expositions du Kunsthaus. À Piber se poursuit aussi l’élevage des lipizzans, lié à l’École espagnole d’équitation de Vienne.'
  },
  it: {
    locale: 'it_AT', country: 'Austria', region: 'Stiria',
    title: 'Köflach – storia mineraria, terme e tradizione dei lipizzani | Europe Explorer',
    description: 'Scoprite Köflach in Stiria: una città segnata dalle miniere, con le terme NOVA, il Kunsthaus e l’allevamento dei lipizzani a Piber.',
    kicker: 'Una città tra eredità mineraria e tradizione dei lipizzani',
    lead: 'Köflach è cresciuta nella valle della Kainach grazie al commercio, al carbone e alla ferrovia. Oggi unisce il passato industriale della Stiria occidentale alle terme, alla cultura contemporanea e alla celebre tradizione dei lipizzani nel quartiere di Piber.',
    support: 'Esplorate il centro di Köflach, i suoi luoghi culturali e il paesaggio circostante sulla mappa di Europe Explorer.',
    cta: 'Esplora Köflach sulla mappa',
    storyTitle: 'Da mercato medievale a città della Lipizzanerheimat',
    factLabel: 'Lo sapevate?',
    fact: 'Köflach ottenne il titolo di città nel 1939, mentre i suoi privilegi di mercato risalgono al 1170.',
    imageAlt: 'Veduta panoramica di Köflach e dei tetti della città nella Stiria occidentale.',
    back: 'Torna in Stiria',
    story: 'Köflach sorge nell’alta valle della Kainach, in Stiria. Signoria monastica e artigianato precedettero il carbone e l’industria. Nel 1170 l’imperatore Federico I Barbarossa concesse al borgo i diritti di mercato; seguirono lunghe dispute con la vicina Voitsberg. Lo sfruttamento del carbone iniziò nel distretto nel 1766 e trasformò l’economia locale. L’apertura della ferrovia Graz–Köflach nel 1860 accelerò l’industrializzazione e attirò nuovi residenti. Köflach ottenne il titolo di città nel 1939 e nel 1952 il comune si ampliò annettendo località vicine. Oggi il passato minerario convive con le terme NOVA e le mostre del Kunsthaus. A Piber continua l’allevamento dei lipizzani, legato alla Scuola di equitazione spagnola di Vienna.'
  },
  nl: {
    locale: 'nl_AT', country: 'Oostenrijk', region: 'Stiermarken',
    title: 'Köflach – mijnverleden, thermen en de traditie van de Lipizzaners | Europe Explorer',
    description: 'Ontdek Köflach in Stiermarken: een stad met een mijnverleden, de thermen NOVA, Kunsthaus en Lipizzanerfokkerij in Piber.',
    kicker: 'Een stad waar mijnbouwgeschiedenis en Lipizzanertraditie samenkomen',
    lead: 'Köflach groeide in het Kainachdal dankzij handel, steenkool en de spoorweg. Tegenwoordig verbindt de stad het industriële verleden van West-Stiermarken met thermen, cultuur en de wereldberoemde Lipizzanertraditie in de wijk Piber.',
    support: 'Verken het centrum van Köflach, culturele plekken en het omliggende landschap op de Europe Explorer-kaart.',
    cta: 'Ontdek Köflach op de kaart',
    storyTitle: 'Van middeleeuwse markt tot stad van de Lipizzanerheimat',
    factLabel: 'Wist je dat?',
    fact: 'Köflach kreeg in 1939 stadsrechten; de marktrechten gaan terug tot 1170.',
    imageAlt: 'Panoramisch uitzicht over Köflach en de daken van de stad in West-Stiermarken.',
    back: 'Terug naar Stiermarken',
    story: 'Köflach ligt in het dal van de bovenloop van de Kainach in Stiermarken. Kerkelijk grondbezit en ambachten gingen vooraf aan mijnbouw en industrie. Keizer Frederik I Barbarossa verleende in 1170 marktrechten; lange tijd botste het met het naburige Voitsberg. De steenkoolwinning begon in het gebied in 1766 en veranderde de lokale economie. Met de opening van de spoorlijn Graz–Köflach in 1860 versnelde de industrialisatie en trok nieuwe inwoners aan. In 1939 kreeg Köflach stadsrechten; in 1952 werd de gemeente uitgebreid met naburige plaatsen. Tegenwoordig gaat het mijnverleden samen met de thermen NOVA en de tentoonstellingen van Kunsthaus Köflach. In Piber wordt Lipizzanerpaarden gefokt, een traditie die verbonden is met de Spaanse Rijschool in Wenen.'
  }
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({
    view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon,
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
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">'
  ).join('\n')
  const languageLinks = SUPPORTED.map(code =>
    '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
    (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>'
  ).join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow">' +
    '<a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a>' +
    '<span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a>' +
    '<span aria-hidden="true">›</span><span aria-current="page">Köflach</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Köflach',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 47.064635, longitude: 15.083160 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Köflach', item: canonical }
      ]
    }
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
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#f2a65a;margin:0 0 15px;font:11px 'DM Mono',monospace;letter-spacing:1.1px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Köflach</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4632" height="3464" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
