import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/nassereith'
const DESTINATION_ID = 'at-nassereith'
const CENTER = { lat: '47.30793', lon: '10.85148', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/tirol-region'
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/A_Dormitz_StNikolausA.jpg?width=1200',
  filePage: 'https://commons.wikimedia.org/wiki/File:A_Dormitz_StNikolausA.jpg',
  author: 'Bbb',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
  width: 893,
  height: 1203
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  cs: {
    locale: 'cs_AT', country: 'Rakousko', region: 'Tyrolsko',
    title: 'Nassereith – historická obec, poutní Dormitz a Schellerlaufen | Europe Explorer',
    description: 'Poznejte Nassereith u Fernpassu: historickou obec na staré alpské trase, poutní kostel sv. Mikuláše v Dormitz a tradici Schellerlaufen zapsanou UNESCO.',
    kicker: 'Tyrolská obec na staré cestě přes Fernpass',
    lead: 'Nassereith leží v Gurgltalu pod Fernpassem, na trase, která po staletí spojovala alpské průsmyky s údolím Innu. Jeho příběh propojuje dávné osídlení Dormitz, poutní kostel a výraznou masopustní tradici.',
    support: 'Na mapě Europe Exploreru prozkoumejte historické centrum, Dormitz i krajinu kolem Fernpassu podle aktuálního mapového pokrytí.',
    cta: 'Prozkoumat Nassereith na mapě',
    storyTitle: 'Staré průsmykové cesty, poutní místo a maskovaný průvod',
    imageAlt: 'Poutní kostel svatého Mikuláše v Dormitz, historické části obce Nassereith',
    factLabel: 'Věděli jste?', fact: 'Schellerlaufen je zapsáno na seznamu rakouského nehmotného kulturního dědictví UNESCO od roku 2012.',
    back: 'Zpět na průvodce Rakouskem',
    story: 'Nassereith leží na jižním úpatí Fernpassu v Gurgltalu, v krajině, kterou po staletí utvářel pohyb lidí a zboží přes Alpy. Archeologické nálezy dokládají trvalé osídlení v dnešní Dormitz už kolem let 200–300 př. n. l.; tudy vedla také důležitá cesta navazující na římskou Via Claudia Augusta. Dormitz je písemně doloženo kolem roku 1150 a Nassereith přibližně od roku 1300. Ve výše položené části Dormitz stojí poutní kostel sv. Mikuláše, jehož pozdně gotická stavba byla v letech 1726–1746 barokně upravena. Pověst poutního místa souvisí s mariánskou milostnou sochou z 15. století. Obec je známá také Schellerlaufen, masopustním průvodem s vyřezávanými dřevěnými maskami, zvony a hedvábnými kostýmy. Koná se jednou za tři roky a jeho symbolický příběh představuje vítězství jara nad zimou.'
  },
  de: {
    locale: 'de_AT', country: 'Österreich', region: 'Tirol',
    title: 'Nassereith – historischer Ort, Wallfahrtskirche Dormitz und Schellerlaufen | Europe Explorer',
    description: 'Entdecken Sie Nassereith am Fernpass: einen historischen Ort an einer alten Alpenroute, die Wallfahrtskirche St. Nikolaus in Dormitz und das UNESCO-Kulturerbe Schellerlaufen.',
    kicker: 'Tiroler Ort an der alten Fernpassroute',
    lead: 'Nassereith liegt im Gurgltal am Fuß des Fernpasses, an einer Verbindung, die seit Jahrhunderten Alpenpässe und Inntal verknüpft. Seine Geschichte vereint die frühe Besiedlung von Dormitz, eine Wallfahrtskirche und einen außergewöhnlichen Fasnachtsbrauch.',
    support: 'Entdecken Sie auf der Europe-Explorer-Karte den historischen Ortskern, Dormitz und die Landschaft am Fernpass – je nach aktueller Kartenabdeckung.',
    cta: 'Nassereith auf der Karte entdecken',
    storyTitle: 'Alte Passwege, Wallfahrt und ein Maskenumzug',
    imageAlt: 'Wallfahrtskirche St. Nikolaus in Dormitz, einem historischen Ortsteil von Nassereith',
    factLabel: 'Schon gewusst?', fact: 'Das Schellerlaufen gehört seit 2012 zum österreichischen immateriellen UNESCO-Kulturerbe.',
    back: 'Zurück zum Österreich-Reiseführer',
    story: 'Nassereith liegt am Südfuß des Fernpasses im Gurgltal, in einer Landschaft, die seit Jahrhunderten von Menschen und Waren auf den Alpenwegen geprägt wird. Archäologische Funde belegen eine dauerhafte Siedlung im heutigen Dormitz bereits um 200 bis 300 v. Chr.; hier verlief auch eine wichtige Verbindung zur römischen Via Claudia Augusta. Dormitz ist um 1150 urkundlich belegt, der Name Nassereith etwa seit 1300. Im höher gelegenen Dormitz steht die Wallfahrtskirche St. Nikolaus. Der spätgotische Bau wurde zwischen 1726 und 1746 barockisiert; die Wallfahrt ist eng mit einer Gnadenmadonna aus dem 15. Jahrhundert verbunden. Bekannt ist die Gemeinde außerdem für das Schellerlaufen: einen Fasnachtsumzug mit geschnitzten Holzlarven, großen Schellen und farbenprächtigen Seidengewändern. Er findet alle drei Jahre statt und erzählt symbolisch vom Sieg des Frühlings über den Winter.'
  },
  en: {
    locale: 'en_AT', country: 'Austria', region: 'Tyrol',
    title: 'Nassereith – historic village, Dormitz pilgrimage church and Schellerlaufen | Europe Explorer',
    description: 'Discover Nassereith by the Fern Pass: a historic Tyrolean village on an old Alpine route, St Nicholas pilgrimage church in Dormitz and UNESCO-listed Schellerlaufen.',
    kicker: 'A Tyrolean village on the historic Fern Pass route',
    lead: 'Nassereith lies in the Gurgltal valley beneath the Fern Pass, on a route linking Alpine crossings with the Inn Valley for centuries. Its story brings together early settlement in Dormitz, a pilgrimage church and a distinctive carnival tradition.',
    support: 'Explore the historic village, Dormitz and the Fern Pass landscape on the Europe Explorer map, subject to current map coverage.',
    cta: 'Explore Nassereith on the map',
    storyTitle: 'Ancient pass routes, pilgrimage and a masked procession',
    imageAlt: 'St Nicholas pilgrimage church in Dormitz, a historic district of Nassereith',
    factLabel: 'Did you know?', fact: 'Schellerlaufen has been listed as Austrian intangible UNESCO cultural heritage since 2012.',
    back: 'Back to the Austria guide',
    story: 'Nassereith stands at the southern foot of the Fern Pass in the Gurgltal valley, a landscape shaped for centuries by people and goods crossing the Alps. Archaeological evidence points to a permanent settlement in today’s Dormitz around 200–300 BC; an important route connected the area with the Roman Via Claudia Augusta. Dormitz is documented around 1150, while the name Nassereith appears around 1300. On a rise in Dormitz stands the pilgrimage church of St Nicholas. Its late Gothic structure was remodelled in Baroque style between 1726 and 1746, and the pilgrimage tradition centres on a devotional Madonna with Child from the fifteenth century. The village is also known for Schellerlaufen, a carnival procession featuring carved wooden masks, large bells and richly coloured silk costumes. Held every three years, the ritual symbolically celebrates spring’s triumph over winter.'
  },
  es: {
    locale: 'es_AT', country: 'Austria', region: 'Tirol',
    title: 'Nassereith – pueblo histórico, iglesia de Dormitz y Schellerlaufen | Europe Explorer',
    description: 'Descubre Nassereith junto al paso Fernpass: un pueblo histórico en una antigua ruta alpina, la iglesia de peregrinación de San Nicolás en Dormitz y el Schellerlaufen de la UNESCO.',
    kicker: 'Pueblo tirolés en la antigua ruta del Fernpass',
    lead: 'Nassereith se encuentra en el valle de Gurgltal, al pie del Fernpass, en una ruta que durante siglos conectó los pasos alpinos con el valle del Inn. Su historia reúne el antiguo asentamiento de Dormitz, una iglesia de peregrinación y una singular tradición carnavalesca.',
    support: 'Explora en el mapa de Europe Explorer el centro histórico, Dormitz y el paisaje del Fernpass, según la cobertura cartográfica actual.',
    cta: 'Explorar Nassereith en el mapa',
    storyTitle: 'Antiguas rutas alpinas, peregrinación y desfile de máscaras',
    imageAlt: 'Iglesia de peregrinación de San Nicolás en Dormitz, barrio histórico de Nassereith',
    factLabel: '¿Sabías que…?', fact: 'El Schellerlaufen forma parte del patrimonio cultural inmaterial austríaco de la UNESCO desde 2012.',
    back: 'Volver a la guía de Austria',
    story: 'Nassereith se sitúa al pie sur del Fernpass, en el valle de Gurgltal, un paisaje marcado durante siglos por el tránsito de personas y mercancías a través de los Alpes. Los hallazgos arqueológicos prueban un asentamiento permanente en la actual Dormitz hacia 200–300 a. C.; por aquí pasaba una ruta vinculada a la romana Via Claudia Augusta. Dormitz aparece documentada alrededor de 1150 y el nombre Nassereith hacia 1300. En una elevación de Dormitz se encuentra la iglesia de peregrinación de San Nicolás. Su estructura gótica tardía fue remodelada en estilo barroco entre 1726 y 1746, y la devoción se relaciona con una imagen de la Virgen con el Niño del siglo XV. El pueblo también es conocido por el Schellerlaufen, un desfile carnavalesco con máscaras de madera tallada, grandes campanas y trajes de seda coloridos. Se celebra cada tres años y simboliza el triunfo de la primavera sobre el invierno.'
  },
  fr: {
    locale: 'fr_AT', country: 'Autriche', region: 'Tyrol',
    title: 'Nassereith – village historique, église de Dormitz et Schellerlaufen | Europe Explorer',
    description: 'Découvrez Nassereith près du col du Fernpass : un village historique sur une ancienne route alpine, l’église de pèlerinage Saint-Nicolas à Dormitz et le Schellerlaufen inscrit à l’UNESCO.',
    kicker: 'Village tyrolien sur l’ancienne route du Fernpass',
    lead: 'Nassereith se trouve dans la vallée du Gurgltal, au pied du Fernpass, sur un itinéraire reliant depuis des siècles les passages alpins à la vallée de l’Inn. Son histoire associe l’ancien peuplement de Dormitz, une église de pèlerinage et une tradition carnavalesque remarquable.',
    support: 'Explorez sur la carte Europe Explorer le centre historique, Dormitz et les paysages du Fernpass, selon la couverture actuelle.',
    cta: 'Explorer Nassereith sur la carte',
    storyTitle: 'Anciennes routes alpines, pèlerinage et cortège masqué',
    imageAlt: 'Église de pèlerinage Saint-Nicolas à Dormitz, quartier historique de Nassereith',
    factLabel: 'Le saviez-vous ?', fact: 'Le Schellerlaufen est inscrit au patrimoine culturel immatériel autrichien de l’UNESCO depuis 2012.',
    back: 'Retour au guide de l’Autriche',
    story: 'Nassereith se situe au pied sud du Fernpass, dans la vallée du Gurgltal, un paysage marqué depuis des siècles par le passage des voyageurs et des marchandises à travers les Alpes. Des vestiges archéologiques attestent une occupation permanente dans l’actuel Dormitz vers 200–300 av. J.-C. ; une voie importante reliait la région à la Via Claudia Augusta romaine. Dormitz est mentionné vers 1150 et le nom Nassereith vers 1300. Sur une hauteur de Dormitz se trouve l’église de pèlerinage Saint-Nicolas. Sa structure gothique tardive fut remaniée dans le style baroque entre 1726 et 1746 ; la dévotion est liée à une Vierge à l’Enfant du XVe siècle. Le village est aussi célèbre pour le Schellerlaufen, un défilé de carnaval avec masques de bois sculptés, grandes cloches et costumes de soie colorés. Organisé tous les trois ans, il symbolise la victoire du printemps sur l’hiver.'
  },
  it: {
    locale: 'it_AT', country: 'Austria', region: 'Tirolo',
    title: 'Nassereith – borgo storico, chiesa di Dormitz e Schellerlaufen | Europe Explorer',
    description: 'Scopri Nassereith vicino al passo Fernpass: borgo storico su un’antica via alpina, chiesa di pellegrinaggio di San Nicola a Dormitz e Schellerlaufen riconosciuto dall’UNESCO.',
    kicker: 'Borgo tirolese lungo l’antica via del Fernpass',
    lead: 'Nassereith si trova nella valle del Gurgltal, ai piedi del Fernpass, lungo una via che per secoli ha collegato i valichi alpini alla valle dell’Inn. La sua storia intreccia l’antico insediamento di Dormitz, una chiesa di pellegrinaggio e una tradizione carnevalesca singolare.',
    support: 'Esplora sulla mappa Europe Explorer il centro storico, Dormitz e il paesaggio del Fernpass, in base alla copertura cartografica attuale.',
    cta: 'Esplora Nassereith sulla mappa',
    storyTitle: 'Antiche vie alpine, pellegrinaggio e corteo mascherato',
    imageAlt: 'Chiesa di pellegrinaggio di San Nicola a Dormitz, quartiere storico di Nassereith',
    factLabel: 'Lo sapevi?', fact: 'Lo Schellerlaufen è patrimonio culturale immateriale austriaco dell’UNESCO dal 2012.',
    back: 'Torna alla guida dell’Austria',
    story: 'Nassereith sorge ai piedi meridionali del Fernpass, nella valle del Gurgltal, un paesaggio segnato da secoli dal passaggio di persone e merci attraverso le Alpi. I reperti archeologici attestano un insediamento stabile nell’attuale Dormitz già intorno al 200–300 a.C.; qui passava anche una via collegata alla romana Via Claudia Augusta. Dormitz è documentata intorno al 1150, mentre il nome Nassereith compare verso il 1300. Su un’altura di Dormitz si trova la chiesa di pellegrinaggio di San Nicola. La struttura tardogotica fu trasformata in stile barocco tra il 1726 e il 1746; la devozione è legata a una Madonna con Bambino del XV secolo. Il paese è noto anche per lo Schellerlaufen, una sfilata carnevalesca con maschere di legno intagliate, grandi campane e costumi di seta dai colori vivaci. Si svolge ogni tre anni e simboleggia la vittoria della primavera sull’inverno.'
  },
  nl: {
    locale: 'de_AT', country: 'Oostenrijk', region: 'Tirol',
    title: 'Nassereith – historisch dorp, bedevaartskerk Dormitz en Schellerlaufen | Europe Explorer',
    description: 'Ontdek Nassereith bij de Fernpas: een historisch dorp aan een oude Alpenroute, de Sint-Nicolaasbedevaartskerk in Dormitz en het UNESCO-erfgoed Schellerlaufen.',
    kicker: 'Tiroler dorp aan de historische route over de Fernpas',
    lead: 'Nassereith ligt in het Gurgltal aan de voet van de Fernpas, op een route die al eeuwenlang Alpenpassen met het Inndal verbindt. De geschiedenis brengt de vroege nederzetting Dormitz, een bedevaartskerk en een bijzondere carnavalsgewoonte samen.',
    support: 'Verken het historische centrum, Dormitz en het landschap rond de Fernpas op de Europe Explorer-kaart, afhankelijk van de actuele dekking.',
    cta: 'Ontdek Nassereith op de kaart',
    storyTitle: 'Oude Alpenroutes, bedevaart en een gemaskerde optocht',
    imageAlt: 'Sint-Nicolaasbedevaartskerk in Dormitz, een historisch deel van Nassereith',
    factLabel: 'Wist je dat?', fact: 'Schellerlaufen staat sinds 2012 op de Oostenrijkse UNESCO-lijst voor immaterieel cultureel erfgoed.',
    back: 'Terug naar de Oostenrijk-gids',
    story: 'Nassereith ligt aan de zuidelijke voet van de Fernpas in het Gurgltal, een landschap dat eeuwenlang gevormd werd door reizigers en goederen die de Alpen overstaken. Archeologische vondsten wijzen op een vaste nederzetting in het huidige Dormitz rond 200–300 v.Chr.; een belangrijke route verbond de streek met de Romeinse Via Claudia Augusta. Dormitz wordt rond 1150 genoemd en de naam Nassereith rond 1300. Op een heuvel in Dormitz staat de bedevaartskerk Sint-Nicolaas. De laatgotische bouw werd tussen 1726 en 1746 in barokstijl aangepast; de bedevaart hangt samen met een Mariabeeld met Kind uit de vijftiende eeuw. Het dorp is ook bekend om Schellerlaufen, een carnavalsoptocht met gesneden houten maskers, grote bellen en kleurrijke zijden kostuums. Het ritueel vindt elke drie jaar plaats en verbeeldt de overwinning van de lente op de winter.'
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Nassereith</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Nassereith', containedInPlace: { '@type': 'AdministrativeArea', name: 'Tyrol, Austria' }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.30793, longitude: 10.85148 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH }, { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH }, { '@type': 'ListItem', position: 3, name: 'Nassereith', item: canonical } ] }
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
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Nassereith</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
