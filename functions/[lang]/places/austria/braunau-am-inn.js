import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/braunau-am-inn'
const DESTINATION_ID = 'at-braunau-am-inn'
const CENTER = { lat: '48.25744', lon: '13.03388', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Braunau_am_Inn_Stadtplatz_St._Stephan_453.jpg/1280px-Braunau_am_Inn_Stadtplatz_St._Stephan_453.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Braunau_am_Inn_Stadtplatz_St._Stephan_453.jpg',
  author: 'GFreihalter',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 1280,
  height: 853
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "Braunau am Inn – gotické srdce na řece Inn | Europe Explorer",
    "description": "Poznejte Braunau am Inn: historické náměstí, gotický kostel sv. Štěpána s 87metrovou věží a příběh někdejšího bavorského obchodního města.",
    "kicker": "Bavorské obchodní město s věží nad řekou Inn",
    "lead": "Barevné domy na Stadtplatzu a 87 metrů vysoká věž kostela sv. Štěpána prozrazují někdejší bohatství Braunau. Město na Innu spojuje středověké obchodní dějiny s citlivým vztahem k moderní minulosti.",
    "support": "Prozkoumejte historické centrum Braunau a okolí řeky Inn přímo na mapě Europe Exploreru.",
    "cta": "Prozkoumat Braunau na mapě",
    "storyTitle": "Město mostu, obchodu a vysoké gotické věže",
    "factLabel": "Věděli jste?",
    "fact": "Základní kámen 87 metrů vysoké věže kostela sv. Štěpána byl položen roku 1492.",
    "imageAlt": "Historické náměstí Stadtplatz v Braunau am Inn s věží kostela svatého Štěpána v pozadí",
    "back": "Zpět na průvodce Horním Rakouskem",
    "story": "Braunau am Inn vyrostlo na břehu Innu jako bavorská pevnost a obchodní město. Přechod přes řeku přinášel obchodní příležitosti i strategický význam. Roku 1260 je poprvé písemně doloženo jako město; zpráva nařizuje opravu hradeb a stavbu mostu přes Inn. Po požáru v letech 1380–1381 se Braunau obnovovalo. Jeho pozdější význam připomíná kostel sv. Štěpána: základní kámen položili roku 1439 a roku 1492 začala stavba 87 metrů vysoké věže, která dodnes určuje panorama Stadtplatzu. Ruský tábor u Braunau na podzim 1805 se objevil i v Tolstého románu Vojna a mír. Moderní dějiny vyžadují střízlivou reflexi: město otevřeně zpracovává skutečnost, že se zde narodil Adolf Hitler. Pamětní kámen z roku 1989 připomíná oběti nacismu a hlásí se k míru, svobodě a demokracii."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "Braunau am Inn – gotische Altstadt und St.-Stephans-Turm | Europe Explorer",
    "description": "Entdecken Sie Braunau am Inn: den historischen Stadtplatz, die gotische Stadtpfarrkirche St. Stephan mit ihrem 87 Meter hohen Turm und die Geschichte der einstigen Handelsstadt.",
    "kicker": "Bayerische Handelsstadt am Inn mit gotischer Silhouette",
    "lead": "Bunte Fassaden am Stadtplatz und der 87 Meter hohe Turm von St. Stephan erzählen vom einstigen Wohlstand Braunaus. Die Stadt am Inn verbindet mittelalterliche Handelsgeschichte mit einem bewussten Umgang mit der jüngeren Vergangenheit.",
    "support": "Entdecken Sie die historische Altstadt von Braunau und das Ufer des Inns auf der Europe-Explorer-Karte.",
    "cta": "Braunau auf der Karte entdecken",
    "storyTitle": "Eine Stadt der Brücke, des Handels und des gotischen Turms",
    "factLabel": "Schon gewusst?",
    "fact": "Der Grundstein für den 87 Meter hohen Turm von St. Stephan wurde 1492 gelegt.",
    "imageAlt": "Historischer Stadtplatz in Braunau am Inn mit dem Turm der Stadtpfarrkirche St. Stephan im Hintergrund",
    "back": "Zurück zum Reiseführer Oberösterreich",
    "story": "Braunau am Inn entstand am Ufer des Inns als bayerische Festungs- und Handelsstadt. 1260 ist Braunau erstmals urkundlich als Stadt belegt; die Quelle erwähnt die Ausbesserung der Mauern und den Bau einer Innbrücke. Nach dem Stadtbrand von 1380/81 wurde der Ort wiederaufgebaut. Davon zeugt die Stadtpfarrkirche St. Stephan: Ihr Grundstein wurde 1439 gelegt, 1492 begann der Bau des 87 Meter hohen Turms, der bis heute das Stadtbild prägt. Das russische Heerlager bei Braunau im Herbst 1805 fand Eingang in Tolstois Roman „Krieg und Frieden“. Die jüngere Geschichte verlangt eine bewusste Auseinandersetzung: Die Stadt stellt sich ihrer Rolle als Geburtsort Adolf Hitlers. Der 1989 errichtete Mahnstein erinnert an die Opfer des Nationalsozialismus und steht für Frieden, Freiheit und Demokratie."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "Braunau am Inn – a Gothic town on the River Inn | Europe Explorer",
    "description": "Discover Braunau am Inn: its historic Stadtplatz, Gothic parish church of St Stephen and 87-metre tower, and its story as a former Bavarian trading town.",
    "kicker": "A Bavarian trading town beneath a Gothic skyline",
    "lead": "Colourful façades around Stadtplatz and the 87-metre tower of St Stephen reflect Braunau’s former prosperity. This Inn-side town brings medieval trading history into conversation with a thoughtful approach to its modern past.",
    "support": "Explore Braunau’s historic centre and the banks of the Inn on the Europe Explorer map.",
    "cta": "Explore Braunau on the map",
    "storyTitle": "A town shaped by a bridge, trade and a Gothic tower",
    "factLabel": "Did you know?",
    "fact": "Construction of the 87-metre tower of St Stephen began in 1492.",
    "imageAlt": "Historic Stadtplatz in Braunau am Inn with the tower of St Stephen’s parish church rising behind it",
    "back": "Back to the Upper Austria guide",
    "story": "Braunau am Inn grew on the river as a Bavarian fortress and trading town. It is first documented as a town in 1260, in a record calling for the repair of its walls and the construction of a bridge over the Inn. After the fire of 1380–81, Braunau was rebuilt. Its later standing is reflected in the parish church of St Stephen: the foundation stone was laid in 1439, and work on the 87-metre tower began in 1492. The tower still defines the skyline above Stadtplatz. The Russian encampment near Braunau in autumn 1805 also appears in Tolstoy’s *War and Peace*. Modern history calls for sober reflection: the town openly addresses its place as Adolf Hitler’s birthplace. A memorial stone erected in 1989 commemorates the victims of Nazism and affirms peace, freedom and democracy."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Braunau am Inn – casco gótico junto al río Inn | Europe Explorer",
    "description": "Descubre Braunau am Inn: su plaza histórica, la iglesia gótica de San Esteban y su torre de 87 metros, y el pasado comercial de la ciudad.",
    "kicker": "Una ciudad comercial bávara bajo una silueta gótica",
    "lead": "Las fachadas de colores de Stadtplatz y la torre de 87 metros de San Esteban evocan la antigua prosperidad de Braunau. La ciudad junto al Inn une la historia del comercio medieval con una mirada responsable a su pasado reciente.",
    "support": "Explora el centro histórico de Braunau y las orillas del Inn en el mapa de Europe Explorer.",
    "cta": "Explorar Braunau en el mapa",
    "storyTitle": "Una ciudad de puentes, comercio y una torre gótica",
    "factLabel": "¿Sabías que…?",
    "fact": "La construcción de la torre de 87 metros de San Esteban comenzó en 1492.",
    "imageAlt": "La plaza histórica Stadtplatz de Braunau am Inn con la torre de la iglesia de San Esteban al fondo",
    "back": "Volver a la guía de Alta Austria",
    "story": "Braunau am Inn creció junto al río como ciudad bávara fortificada y comercial. La primera mención documental como ciudad data de 1260; el documento ordenaba reparar las murallas y construir un puente sobre el Inn. Tras el incendio de 1380–1381, Braunau fue reconstruida. Su importancia se refleja en la iglesia parroquial de San Esteban: la primera piedra se colocó en 1439 y en 1492 comenzó la construcción de la torre de 87 metros que aún domina Stadtplatz. El campamento ruso instalado cerca de Braunau en otoño de 1805 aparece en *Guerra y paz*, de Tolstói. La historia contemporánea exige una reflexión serena: la ciudad afronta su condición de lugar de nacimiento de Adolf Hitler. Un monumento de 1989 recuerda a las víctimas del nazismo y reivindica la paz, la libertad y la democracia."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "Braunau am Inn – une ville gothique au bord de l’Inn | Europe Explorer",
    "description": "Découvrez Braunau am Inn : sa place historique, l’église gothique Saint-Étienne et sa tour de 87 mètres, ainsi que son passé de ville marchande bavaroise.",
    "kicker": "Une ville marchande bavaroise à la silhouette gothique",
    "lead": "Les façades colorées de la Stadtplatz et la tour de 87 mètres de Saint-Étienne témoignent de l’ancienne prospérité de Braunau. Cette ville au bord de l’Inn relie l’histoire du commerce médiéval à une approche responsable de son passé récent.",
    "support": "Explorez le centre historique de Braunau et les rives de l’Inn sur la carte Europe Explorer.",
    "cta": "Explorer Braunau sur la carte",
    "storyTitle": "Une ville de pont, de commerce et de tour gothique",
    "factLabel": "Le saviez-vous ?",
    "fact": "La construction de la tour de 87 mètres de Saint-Étienne commença en 1492.",
    "imageAlt": "La place historique Stadtplatz de Braunau am Inn avec la tour de l’église Saint-Étienne en arrière-plan",
    "back": "Retour au guide de Haute-Autriche",
    "story": "Braunau am Inn s’est développée au bord de l’Inn comme ville bavaroise fortifiée et commerçante. La ville est attestée comme telle en 1260, dans un document ordonnant la réparation des remparts et la construction d’un pont sur l’Inn. Après l’incendie de 1380-1381, Braunau fut reconstruite. Son importance se lit dans l’église paroissiale Saint-Étienne : la première pierre fut posée en 1439 et la tour de 87 mètres commença à être élevée en 1492. Elle domine encore la Stadtplatz. Le campement russe près de Braunau à l’automne 1805 apparaît dans *Guerre et Paix* de Tolstoï. L’histoire contemporaine appelle un regard lucide : la ville assume son lien avec la naissance d’Adolf Hitler. Le mémorial de 1989 rend hommage aux victimes du nazisme et rappelle la paix, la liberté et la démocratie."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Braunau am Inn – città gotica sulle rive dell’Inn | Europe Explorer",
    "description": "Scopri Braunau am Inn: la piazza storica, la chiesa gotica di Santo Stefano con la torre di 87 metri e il passato di città commerciale bavarese.",
    "kicker": "Una città commerciale bavarese dal profilo gotico",
    "lead": "Le facciate colorate dello Stadtplatz e la torre di 87 metri di Santo Stefano raccontano l’antica prosperità di Braunau. La città sull’Inn unisce la storia del commercio medievale a un approccio consapevole al passato più recente.",
    "support": "Esplora il centro storico di Braunau e le rive dell’Inn sulla mappa di Europe Explorer.",
    "cta": "Esplora Braunau sulla mappa",
    "storyTitle": "Una città di ponti, commerci e una torre gotica",
    "factLabel": "Lo sapevi?",
    "fact": "La costruzione della torre di 87 metri di Santo Stefano iniziò nel 1492.",
    "imageAlt": "La piazza storica Stadtplatz di Braunau am Inn con sullo sfondo la torre della chiesa di Santo Stefano",
    "back": "Torna alla guida dell’Alta Austria",
    "story": "Braunau am Inn crebbe sulle rive dell’Inn come città bavarese fortificata e commerciale. La prima attestazione come città risale al 1260: il documento ordinava di riparare le mura e costruire un ponte sull’Inn. Dopo l’incendio del 1380–1381, Braunau fu ricostruita. La sua importanza si riflette nella chiesa parrocchiale di Santo Stefano: la prima pietra fu posata nel 1439 e nel 1492 iniziò la costruzione della torre alta 87 metri, che ancora caratterizza lo Stadtplatz. L’accampamento russo presso Braunau nell’autunno del 1805 compare in *Guerra e pace* di Tolstoj. La storia contemporanea richiede una riflessione consapevole: la città affronta il proprio legame con la nascita di Adolf Hitler. Il monumento del 1989 ricorda le vittime del nazismo e richiama pace, libertà e democrazia."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "Braunau am Inn – een gotische stad aan de Inn | Europe Explorer",
    "description": "Ontdek Braunau am Inn: het historische Stadtplatz, de gotische parochiekerk St. Stephan met haar 87 meter hoge toren en het verleden als Beierse handelsstad.",
    "kicker": "Een Beierse handelsstad met een gotische skyline",
    "lead": "Kleurrijke gevels rond het Stadtplatz en de 87 meter hoge toren van St. Stephan herinneren aan de vroegere welvaart van Braunau. De stad aan de Inn verbindt middeleeuwse handelsgeschiedenis met een bewuste omgang met het recente verleden.",
    "support": "Verken het historische centrum van Braunau en de oevers van de Inn op de Europe Explorer-kaart.",
    "cta": "Ontdek Braunau op de kaart",
    "storyTitle": "Een stad van bruggen, handel en een gotische toren",
    "factLabel": "Wist je dat?",
    "fact": "De bouw van de 87 meter hoge toren van St. Stephan begon in 1492.",
    "imageAlt": "Het historische Stadtplatz in Braunau am Inn met de toren van de parochiekerk St. Stephan op de achtergrond",
    "back": "Terug naar de gids van Opper-Oostenrijk",
    "story": "Braunau am Inn groeide aan de rivier uit tot een Beierse vesting- en handelsstad. Braunau wordt voor het eerst als stad vermeld in een oorkonde uit 1260, die opdracht gaf de muren te herstellen en een brug over de Inn te bouwen. Na de stadsbrand van 1380–1381 werd de plaats herbouwd. De latere betekenis blijkt uit de parochiekerk St. Stephan: de eerste steen werd gelegd in 1439 en in 1492 begon de bouw van de 87 meter hoge toren, die nog altijd het Stadtplatz domineert. Het Russische legerkamp bij Braunau in het najaar van 1805 komt voor in Tolstojs *Oorlog en vrede*. De moderne geschiedenis vraagt om een bewuste blik: de stad erkent haar rol als geboorteplaats van Adolf Hitler. Het gedenkteken uit 1989 herdenkt de slachtoffers van het nazisme en staat voor vrede, vrijheid en democratie."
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
    '<span aria-hidden="true">›</span><span aria-current="page">Braunau am Inn</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Braunau am Inn',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 48.25744, longitude: 13.03388 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Braunau am Inn', item: canonical }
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
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Braunau am Inn</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="853" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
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
