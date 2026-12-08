import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/susice'
const CENTER = { lat: '49.23127', lon: '13.51978', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/And%C4%9Bl%C3%AD%C4%8Dek_SU%C5%A0ICE.JPG?width=1280',
  filePage: 'https://commons.wikimedia.org/wiki/File:And%C4%9Bl%C3%AD%C4%8Dek_SU%C5%A0ICE.JPG',
  author: 'David Sedlecký',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}
const REGION = {
  cs: 'Západní Čechy', de: 'Westböhmen', en: 'West Bohemia',
  es: 'Bohemia Occidental', fr: 'Bohême occidentale',
  it: 'Boemia occidentale', nl: 'West-Bohemen'
}
const COUNTRY = {
  cs: 'Česko', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}

const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Sušice – brána Šumavy, Andělíček a město sirek | Europe Explorer',
    description: 'Poznejte Sušici na zlatonosné Otavě: poutní kapli Anděla Strážce, historické náměstí, Muzeum Šumavy i příběh slavné výroby sirek.',
    kicker: 'Brána Šumavy nad zlatonosnou Otavou',
    lead: 'Sušice spojuje středověké královské město s krajinou Šumavy. Nad údolím Otavy ji střeží poutní kaple Anděla Strážce, zatímco historické centrum připomíná obchod, zlato i slavnou sirkařskou tradici.',
    support: 'Na mapě Europe Exploreru můžete prozkoumat historické centrum, kapli Anděla Strážce i další místa podél Otavy.',
    cta: 'Prozkoumat Sušici na mapě',
    storyTitle: 'Město zlata, poutní kaple a zápalek',
    story: 'Sušice se rozvinula v údolí Otavy, řeky, jejíž zlatonosné náplavy přitahovaly rýžovníky už ve středověku. Královské město získalo listinně doložená privilegia roku 1273 za vlády Přemysla Otakara II. a jeho význam posilovala poloha na obchodních cestách směrem do Bavorska. Opevnění připomíná zpráva z roku 1322, zatímco dnešní náměstí Svobody uchovává měšťanské domy i radnici s renesančními a pozdějšími úpravami. Nad městem se zvedá raně barokní kaple svatých Andělů Strážných, postavená v letech 1682–1683 na vrchu Stráž; její ambit a poloha z ní učinily výraznou poutní dominantu. V 19. století přinesla Sušici novou průmyslovou identitu výroba zápalek, která se od roku 1839 stala symbolem města. Muzeum Šumavy dnes připomíná sirkařství, sklářství i zdejší mechanický betlém.',
    factLabel: 'Věděli jste?',
    fact: 'Kaple svatých Andělů Strážných na vrchu Stráž vznikla v letech 1682–1683. Její arkádový ambit obklopuje poutní areál nad městem.',
    imageAlt: 'Raně barokní kaple svatých Andělů Strážných na vrchu Stráž nad Sušicí',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_DE',
    title: 'Sušice – Tor zum Böhmerwald, Schutzengelkapelle und Streichholzgeschichte | Europe Explorer',
    description: 'Entdecken Sie Sušice an der goldführenden Otava: die Wallfahrtskapelle der Heiligen Schutzengel, den historischen Marktplatz und die Geschichte der Streichholzherstellung.',
    kicker: 'Das Tor zum Böhmerwald über dem goldführenden Fluss Otava',
    lead: 'Sušice verbindet eine mittelalterliche Königsstadt mit der Landschaft des Böhmerwalds. Über dem Otava-Tal wacht die Wallfahrtskapelle der Heiligen Schutzengel; im Zentrum erzählen Plätze und Bürgerhäuser von Handel, Gold und Streichholzindustrie.',
    support: 'Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, die Schutzengelkapelle und weitere Orte entlang der Otava.',
    cta: 'Sušice auf der Karte entdecken',
    storyTitle: 'Gold, Wallfahrt und Streichhölzer',
    story: 'Sušice entstand im Tal der Otava, deren Goldsande mittelalterliche Goldwäscher anzogen. Als königliche Stadt erhielt sie 1273 unter Přemysl Otakar II. Privilegien; Handelswege nach Bayern stärkten ihre Bedeutung. Eine Urkunde von 1322 erinnert an die Stadtbefestigung. Der Svobody-Platz bewahrt Bürgerhäuser und das Rathaus mit Renaissancekern. Über der Stadt erhebt sich auf dem Hügel Stráž die frühbarocke Wallfahrtskapelle der Heiligen Schutzengel, erbaut 1682–1683. Ihre Arkaden machen sie zum Wahrzeichen. Im 19. Jahrhundert gab die Streichholzherstellung Sušice eine neue industrielle Identität; seit 1839 wurde sie eng mit der Stadt verbunden. Das Böhmerwaldmuseum zeigt Streichholzindustrie, Glaskunst und die mechanische Weihnachtskrippe.',
    factLabel: 'Schon gewusst?',
    fact: 'Die frühbarocke Wallfahrtskapelle der Heiligen Schutzengel entstand 1682–1683 auf dem Hügel Stráž oberhalb der Stadt.',
    imageAlt: 'Frühbarocke Wallfahrtskapelle der Heiligen Schutzengel auf dem Hügel Stráž oberhalb von Sušice',
    back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_US',
    title: 'Sušice – gateway to the Šumava, the Guardian Angel Chapel and match-making heritage | Europe Explorer',
    description: 'Explore Sušice on the gold-bearing Otava: its hilltop Chapel of the Holy Guardian Angels, historic square, Šumava Museum and famous match-making past.',
    kicker: 'The Šumava gateway above the gold-bearing Otava',
    lead: 'Sušice brings together a medieval royal town and the foothills of the Šumava. The pilgrimage Chapel of the Holy Guardian Angels watches over the Otava valley, while the historic centre recalls trade, gold and the town’s match-making heritage.',
    support: 'Explore the historic centre, the Guardian Angel Chapel and places along the Otava on the Europe Explorer map.',
    cta: 'Explore Sušice on the map',
    storyTitle: 'A town shaped by gold, pilgrimage and matches',
    story: 'Sušice grew in the valley of the Otava, whose gold-bearing sands drew medieval prospectors. The royal town received privileges in 1273 under Přemysl Otakar II, and trade routes to Bavaria aided its growth. A record from 1322 recalls its town walls. Svobody Square preserves historic burgher houses and the town hall with a Renaissance core. Above the rooftops stands the early Baroque pilgrimage Chapel of the Holy Guardian Angels, built on Stráž Hill in 1682–1683. Its arcades make it Sušice’s landmark. In the nineteenth century, match production gave the town a new industrial identity; from 1839, the industry became Sušice’s hallmark. The Šumava Museum recalls the match factories, regional glassmaking and the town’s mechanical nativity scene.',
    factLabel: 'Did you know?',
    fact: 'The early Baroque Chapel of the Holy Guardian Angels was built on Stráž Hill above Sušice in 1682–1683.',
    imageAlt: 'Early Baroque Chapel of the Holy Guardian Angels on Stráž Hill above Sušice',
    back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_ES',
    title: 'Sušice – puerta de Šumava, capilla de los Ángeles Custodios y tradición de cerillas | Europe Explorer',
    description: 'Descubre Sušice junto al Otava aurífero: la capilla de los Ángeles Custodios, la plaza histórica, el Museo de Šumava y su tradición industrial.',
    kicker: 'La puerta de Šumava sobre el río Otava',
    lead: 'Sušice une una ciudad real medieval con el paisaje de las estribaciones de Šumava. La capilla de peregrinación de los Ángeles Custodios domina el valle del Otava y el centro histórico conserva la memoria del comercio, el oro y la fabricación de cerillas.',
    support: 'Explora el centro histórico, la capilla de los Ángeles Custodios y otros lugares junto al Otava en el mapa de Europe Explorer.',
    cta: 'Explorar Sušice en el mapa',
    storyTitle: 'Una ciudad de oro, peregrinación y cerillas',
    story: 'Sušice creció en el valle del río Otava, cuyas arenas auríferas atrajeron buscadores medievales. La ciudad real obtuvo privilegios en 1273, durante el reinado de Přemysl Otakar II, y las rutas a Baviera impulsaron su crecimiento. Un documento de 1322 recuerda sus murallas. La plaza Svobody conserva casas burguesas y el ayuntamiento, de origen renacentista. Sobre los tejados se alza la capilla barroca temprana de los Santos Ángeles Custodios, construida en la colina Stráž entre 1682 y 1683. Sus galerías y altura la convierten en símbolo local. En el siglo XIX, la fabricación de cerillas marcó su identidad industrial desde 1839. El Museo de Šumava recuerda esa tradición, el vidrio regional y el belén mecánico local.',
    factLabel: '¿Sabías que…?',
    fact: 'La capilla de peregrinación de los Santos Ángeles Custodios se construyó en la colina Stráž entre 1682 y 1683.',
    imageAlt: 'Capilla barroca temprana de los Santos Ángeles Custodios en la colina Stráž sobre Sušice',
    back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Sušice – porte de la Šumava, chapelle des Saints-Anges-Gardiens et histoire des allumettes | Europe Explorer',
    description: 'Découvrez Sušice sur l’Otava aurifère : sa chapelle de pèlerinage, sa place historique, le musée de la Šumava et son passé industriel.',
    kicker: 'La porte de la Šumava au-dessus de l’Otava aurifère',
    lead: 'Sušice associe une ancienne ville royale au paysage des contreforts de la Šumava. La chapelle de pèlerinage des Saints-Anges-Gardiens domine la vallée de l’Otava, tandis que le centre historique évoque le commerce, l’or et l’industrie des allumettes.',
    support: 'Explorez le centre historique, la chapelle des Saints-Anges-Gardiens et les lieux au bord de l’Otava sur la carte Europe Explorer.',
    cta: 'Explorer Sušice sur la carte',
    storyTitle: 'Une ville façonnée par l’or, le pèlerinage et les allumettes',
    story: 'Sušice s’est développée dans la vallée de l’Otava, dont les sables aurifères attiraient les orpailleurs médiévaux. La ville royale obtint des privilèges en 1273, sous Přemysl Otakar II, et les routes vers la Bavière stimulèrent son essor. Un acte de 1322 rappelle ses fortifications. La place Svobody conserve des maisons bourgeoises et l’hôtel de ville au noyau Renaissance. Au-dessus des toits se dresse la chapelle de pèlerinage des Saints-Anges-Gardiens, de style baroque précoce, construite sur la colline Stráž en 1682–1683. Ses galeries en font le repère de Sušice. Au XIXe siècle, la fabrication d’allumettes marqua son identité industrielle dès 1839. Le musée de la Šumava évoque cette industrie, le verre régional et la crèche mécanique.',
    factLabel: 'Le saviez-vous ?',
    fact: 'La chapelle de pèlerinage des Saints-Anges-Gardiens fut construite sur la colline Stráž en 1682–1683.',
    imageAlt: 'Chapelle de pèlerinage baroque précoce des Saints-Anges-Gardiens sur la colline Stráž au-dessus de Sušice',
    back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_IT',
    title: 'Sušice – porta della Šumava, cappella degli Angeli Custodi e storia dei fiammiferi | Europe Explorer',
    description: 'Scopri Sušice sull’Otava aurifera: la cappella degli Angeli Custodi, la piazza storica, il Museo della Šumava e la tradizione dei fiammiferi.',
    kicker: 'La porta della Šumava sopra il fiume Otava',
    lead: 'Sušice unisce una città reale medievale al paesaggio ai piedi della Šumava. La cappella di pellegrinaggio dei Santi Angeli Custodi domina la valle dell’Otava, mentre il centro storico racconta commercio, oro e produzione di fiammiferi.',
    support: 'Esplora il centro storico, la cappella degli Angeli Custodi e i luoghi lungo l’Otava sulla mappa di Europe Explorer.',
    cta: 'Esplora Sušice sulla mappa',
    storyTitle: 'Una città tra oro, pellegrinaggi e fiammiferi',
    story: 'Sušice si sviluppò nella valle dell’Otava, con sabbie aurifere note ai cercatori medievali. La città reale ottenne privilegi nel 1273, sotto Přemysl Otakar II, e le vie per la Baviera ne favorirono la crescita. Un documento del 1322 ricorda le antiche fortificazioni. Piazza Svobody conserva case borghesi storiche e il municipio di origine rinascimentale. Sopra i tetti si distingue la cappella di pellegrinaggio dei Santi Angeli Custodi, di primo Barocco, costruita sul colle Stráž nel 1682–1683. I portici ne fanno il simbolo cittadino. Nell’Ottocento la produzione di fiammiferi segnò l’identità industriale di Sušice dal 1839. Il Museo della Šumava racconta le fabbriche di fiammiferi, il vetro regionale e il presepe meccanico.',
    factLabel: 'Lo sapevi?',
    fact: 'La cappella di pellegrinaggio dei Santi Angeli Custodi fu costruita sul colle Stráž tra il 1682 e il 1683.',
    imageAlt: 'Cappella barocca dei Santi Angeli Custodi sul colle Stráž sopra Sušice',
    back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Sušice – poort naar het Šumava-gebergte, de Beschermengelkapel en lucifererfgoed | Europe Explorer',
    description: 'Ontdek Sušice aan de goudhoudende Otava: de bedevaartskapel van de Heilige Beschermengelen, het historische plein, het Šumava-museum en de lucifertraditie.',
    kicker: 'De poort naar Šumava boven de goudhoudende Otava',
    lead: 'Sušice verbindt een middeleeuwse koningsstad met het landschap aan de voet van Šumava. De bedevaartskapel van de Heilige Beschermengelen kijkt uit over het Otava-dal; het historische centrum vertelt over handel, goud en de luciferindustrie.',
    support: 'Verken het historische centrum, de Beschermengelkapel en andere plekken langs de Otava op de Europe Explorer-kaart.',
    cta: 'Ontdek Sušice op de kaart',
    storyTitle: 'Een stad van goud, bedevaart en lucifers',
    story: 'Sušice groeide in het dal van de Otava, met goudhoudend zand dat middeleeuwse goudzoekers aantrok. De koninklijke stad kreeg in 1273 onder Přemysl Otakar II privileges. Routes naar Beieren versterkten haar positie. Een oorkonde uit 1322 herinnert aan de stadsmuren. Op het Svobodyplein staan historische burgerhuizen en het stadhuis met renaissancekern. Boven de daken verheft zich op de heuvel Stráž de vroegbarokke bedevaartskapel van de Heilige Beschermengelen, gebouwd in 1682–1683. De galerijen maken haar tot herkenningsteken. In de negentiende eeuw bepaalde de luciferindustrie vanaf 1839 de industriële identiteit van Sušice. Het Šumava-museum vertelt over lucifers, regionaal glas en de bijzondere mechanische kerststal.',
    factLabel: 'Wist je dat?',
    fact: 'De vroegbarokke bedevaartskapel van de Heilige Beschermengelen werd in 1682–1683 gebouwd op de heuvel Stráž.',
    imageAlt: 'Vroegbarokke kapel van de Heilige Beschermengelen op de heuvel Stráž boven Sušice',
    back: 'Terug naar Europe Explorer'
  }
}

function esc(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languages = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const regionName = REGION[lang]
  const countryName = COUNTRY[lang]
  const regionUrl = SITE + '/' + lang + '/places/czechia/west-bohemia'
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: countryName, item: SITE + '/' + lang + '/places/czechia' },
    { '@type': 'ListItem', position: 2, name: regionName, item: regionUrl },
    { '@type': 'ListItem', position: 3, name: 'Sušice', item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Sušice', alternateName: ['Schüttenhofen'], description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: 49.23127, longitude: 13.51978 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const discoveryHtml = await destinationDiscoveryHtml(lang, 'cz-susice')
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="${esc(t.imageAlt)}"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="960">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${esc(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER / DISCOVER</span></a><nav class="languages" aria-label="Language">${languages}</nav></header>
<main>
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${esc(countryName)}</a><span aria-hidden="true">›</span><a href="/${lang}/places/czechia/west-bohemia">${esc(regionName)}</a><span aria-hidden="true">›</span><span aria-current="page">Sušice</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Sušice</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="960" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>
${discoveryHtml}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${esc(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
