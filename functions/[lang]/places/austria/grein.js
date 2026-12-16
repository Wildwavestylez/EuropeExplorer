import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

// The map viewport is centred on Grein's historic square and Greinburg Castle.

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/grein'
const DESTINATION_ID = 'at-grein'
const CENTER = { lat: '48.2270', lon: '14.8539', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Grein_-_Ortsansicht.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Grein_-_Ortsansicht.JPG',
  author: 'C.Stadler/Bwag',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 4961,
  height: 2532
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "Grein – historické město na Dunaji, Greinburg a Stadttheater | Europe Explorer",
    "description": "Objevte Grein v Horním Rakousku: historické náměstí, hrad Greinburg a Stadttheater z roku 1791 na břehu Dunaje.",
    "kicker": "Historické město na prahu Strudengau",
    "lead": "Grein spojuje staré dunajské obchodní město, výrazný hrad nad řekou a jedno z nejpozoruhodnějších historických divadel Rakouska.",
    "support": "Prozkoumejte náměstí, Greinburg i Stadttheater přímo v interaktivní mapě Europe Exploreru.",
    "cta": "Prozkoumat Grein na mapě",
    "storyTitle": "Město, které vyrostlo z dunajské plavby",
    "factLabel": "Věděli jste?",
    "fact": "Greinburg vznikal v letech 1488–1493 a Stadttheater byl do bývalé sýpky radnice vestavěn roku 1791.",
    "imageAlt": "Jižní pohled na historické město Grein s hradem Greinburg nad Dunajem.",
    "story": "Grein leží v chráněném záhybu Dunaje u vstupu do Strudengau, kde se po staletí rozhodovalo o bezpečné plavbě proti proudu. Osada je písemně doložena roku 1147 a její význam vyrostl z přístaviště a obchodu na řece. Císař Fridrich III. povýšil Grein na město roku 1491; někdejší bohatství se dodnes čte v uzavřeném prostoru náměstí a historických měšťanských domech. Nad střechami stojí Greinburg, hrad vybudovaný v letech 1488–1493 a později přetvořený renesančními arkádami i kamenným divadlem Sala terrena. Na náměstí sídlí také Stadttheater: někdejší sýpka staré radnice byla roku 1791 proměněna v divadlo, které si uchovalo historické detaily a dodnes hostí představení. Grein tak spojuje říční obchod, hradní architekturu a živou divadelní tradici.",
    "back": "Zpět na Horní Rakousko",
    "castleLink": "Oficiální historie hradu Greinburg",
    "theatreLink": "Oficiální stránky historického Stadttheater Grein"
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "Grein – historische Donaustadt, Schloss Greinburg und Stadttheater | Europe Explorer",
    "description": "Entdecken Sie Grein in Oberösterreich: den historischen Stadtplatz, Schloss Greinburg und das Stadttheater von 1791 an der Donau.",
    "kicker": "Historische Stadt am Tor zum Strudengau",
    "lead": "Grein vereint eine alte Donaustadt, ein markantes Schloss über dem Fluss und eines der bemerkenswertesten historischen Theater Österreichs.",
    "support": "Entdecken Sie Stadtplatz, Greinburg und Stadttheater direkt auf der interaktiven Karte von Europe Explorer.",
    "cta": "Grein auf der Karte entdecken",
    "storyTitle": "Eine Stadt, geprägt von der Donauschifffahrt",
    "factLabel": "Schon gewusst?",
    "fact": "Schloss Greinburg entstand zwischen 1488 und 1493; das Stadttheater wurde 1791 in den ehemaligen Getreidespeicher des Rathauses eingebaut.",
    "imageAlt": "Südansicht der historischen Stadt Grein mit Schloss Greinburg über der Donau.",
    "story": "Grein liegt in einer geschützten Donaubucht am Eingang zum Strudengau, einst ein schwieriger Abschnitt der Flussschifffahrt. Der Ort ist 1147 erstmals urkundlich belegt; seine Bedeutung wuchs mit Hafen und Handel. Kaiser Friedrich III. erhob Grein 1491 zur Stadt. Der einstige Wohlstand zeigt sich noch heute am Stadtplatz und in den historischen Bürgerhäusern. Über den Dächern erhebt sich Schloss Greinburg, errichtet zwischen 1488 und 1493 und später durch Renaissance-Arkaden sowie das steinerne Theater Sala terrena erweitert. Am Stadtplatz liegt auch das Stadttheater: Der ehemalige Getreidespeicher des Alten Rathauses wurde 1791 zum Theater umgebaut und wird bis heute bespielt. Grein verbindet die Geschichte der Donauschifffahrt, Schlossarchitektur und eine lebendige Theatertradition.",
    "back": "Zurück nach Oberösterreich",
    "castleLink": "Offizielle Geschichte von Schloss Greinburg",
    "theatreLink": "Offizielle Website des Historischen Stadttheaters Grein"
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "Grein – historic Danube town, Greinburg Castle and town theatre | Europe Explorer",
    "description": "Explore Grein in Upper Austria: its historic square, Greinburg Castle and the 1791 Stadttheater beside the Danube.",
    "kicker": "A historic town at the gateway to the Strudengau",
    "lead": "Grein brings together a historic Danube trading town, a landmark castle above the river and one of Austria’s most distinctive old theatres.",
    "support": "Explore the main square, Greinburg Castle and Stadttheater on the interactive Europe Explorer map.",
    "cta": "Explore Grein on the map",
    "storyTitle": "A town shaped by the Danube",
    "factLabel": "Did you know?",
    "fact": "Greinburg Castle was built between 1488 and 1493, while the Stadttheater opened in a former town-hall granary in 1791.",
    "imageAlt": "Southern view of historic Grein, with Greinburg Castle rising above the Danube.",
    "story": "Grein sits in a sheltered bend of the Danube at the entrance to the Strudengau, once a challenging stretch for river traffic. The settlement is documented in 1147 and grew through navigation and trade. Emperor Frederick III granted Grein town status in 1491; its former prosperity is still reflected in the compact main square and historic town houses. Above the rooftops stands Greinburg Castle, built between 1488 and 1493 and later enriched with Renaissance arcades and the stone theatre known as the Sala terrena. On the square, the Stadttheater occupies the former granary of the Old Town Hall. Converted into a theatre in 1791, it retains unusual historic details and still welcomes performances. Grein brings together Danube history, castle architecture and a living theatrical tradition.",
    "back": "Back to Upper Austria",
    "castleLink": "Official history of Greinburg Castle",
    "theatreLink": "Official website of the Historic Stadttheater Grein"
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Grein – ciudad histórica del Danubio, castillo Greinburg y teatro | Europe Explorer",
    "description": "Descubre Grein, en Alta Austria: su plaza histórica, el castillo de Greinburg y el Stadttheater de 1791 junto al Danubio.",
    "kicker": "Una ciudad histórica a las puertas del Strudengau",
    "lead": "Grein reúne una antigua ciudad comercial del Danubio, un castillo emblemático sobre el río y uno de los teatros históricos más singulares de Austria.",
    "support": "Explora la plaza, el castillo de Greinburg y el Stadttheater en el mapa interactivo de Europe Explorer.",
    "cta": "Explorar Grein en el mapa",
    "storyTitle": "Una ciudad marcada por el Danubio",
    "factLabel": "¿Sabías que…?",
    "fact": "El castillo de Greinburg se construyó entre 1488 y 1493; el Stadttheater abrió en un antiguo granero municipal en 1791.",
    "imageAlt": "Vista meridional de la ciudad histórica de Grein con el castillo de Greinburg sobre el Danubio.",
    "story": "Grein se encuentra en un recodo protegido del Danubio, a la entrada del Strudengau, un tramo difícil para la navegación fluvial. La localidad aparece documentada en 1147 y prosperó gracias al tráfico fluvial y al comercio. El emperador Federico III le concedió el rango de ciudad en 1491; la antigua prosperidad aún se percibe en la plaza y en las casas históricas. Sobre los tejados se alza el castillo de Greinburg, construido entre 1488 y 1493 y enriquecido después con arcadas renacentistas y la sala de piedra Sala terrena. En la plaza, el Stadttheater ocupa el antiguo granero del ayuntamiento. Convertido en teatro en 1791, conserva detalles singulares y todavía acoge representaciones. Grein reúne la historia del Danubio, la arquitectura del castillo y una tradición teatral viva.",
    "back": "Volver a Alta Austria",
    "castleLink": "Historia oficial del castillo de Greinburg",
    "theatreLink": "Sitio web oficial del histórico Stadttheater Grein"
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "Grein – ville historique du Danube, château de Greinburg et théâtre | Europe Explorer",
    "description": "Découvrez Grein en Haute-Autriche : sa place historique, le château de Greinburg et le Stadttheater de 1791 au bord du Danube.",
    "kicker": "Une ville historique aux portes du Strudengau",
    "lead": "Grein réunit une ancienne ville marchande du Danube, un château emblématique au-dessus du fleuve et l’un des théâtres historiques les plus singuliers d’Autriche.",
    "support": "Explorez la place, le château de Greinburg et le Stadttheater sur la carte interactive Europe Explorer.",
    "cta": "Explorer Grein sur la carte",
    "storyTitle": "Une ville façonnée par le Danube",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le château de Greinburg fut construit entre 1488 et 1493 ; le Stadttheater fut aménagé dans un ancien grenier municipal en 1791.",
    "imageAlt": "Vue méridionale de la ville historique de Grein et du château de Greinburg au-dessus du Danube.",
    "story": "Grein se trouve dans un méandre abrité du Danube, à l’entrée du Strudengau, secteur autrefois difficile pour la navigation. La localité est attestée dès 1147 et s’est développée grâce au commerce fluvial. L’empereur Frédéric III lui accorda le statut de ville en 1491 ; cette prospérité se lit encore sur la place centrale et dans les maisons anciennes. Au-dessus des toits se dresse le château de Greinburg, construit entre 1488 et 1493, puis enrichi d’arcades Renaissance et du théâtre de pierre Sala terrena. Sur la place, le Stadttheater occupe l’ancien grenier de l’hôtel de ville. Transformé en théâtre en 1791, il a conservé des détails historiques et accueille toujours des représentations. Grein associe navigation danubienne, architecture castrale et tradition théâtrale vivante.",
    "back": "Retour en Haute-Autriche",
    "castleLink": "Histoire officielle du château de Greinburg",
    "theatreLink": "Site officiel du Stadttheater historique de Grein"
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Grein – città storica sul Danubio, castello Greinburg e teatro | Europe Explorer",
    "description": "Scopri Grein nell’Alta Austria: la piazza storica, il castello di Greinburg e lo Stadttheater del 1791 sul Danubio.",
    "kicker": "Una città storica alle porte dello Strudengau",
    "lead": "Grein unisce un’antica città commerciale sul Danubio, un castello che domina il fiume e uno dei teatri storici più singolari dell’Austria.",
    "support": "Esplora la piazza, il castello di Greinburg e lo Stadttheater sulla mappa interattiva di Europe Explorer.",
    "cta": "Esplora Grein sulla mappa",
    "storyTitle": "Una città plasmata dal Danubio",
    "factLabel": "Lo sapevi?",
    "fact": "Il castello di Greinburg fu costruito tra il 1488 e il 1493; lo Stadttheater fu ricavato da un granaio municipale nel 1791.",
    "imageAlt": "Veduta meridionale della città storica di Grein con il castello di Greinburg sopra il Danubio.",
    "story": "Grein sorge in un’ansa riparata del Danubio, all’ingresso dello Strudengau, un tratto fluviale un tempo difficile per la navigazione. La località è documentata dal 1147 e crebbe grazie ai commerci sul fiume. Nel 1491 l’imperatore Federico III le concesse i diritti di città; l’antica prosperità si legge ancora nella piazza e nelle case storiche. Sopra i tetti domina il castello di Greinburg, costruito tra il 1488 e il 1493 e poi arricchito da arcate rinascimentali e dal teatro in pietra Sala terrena. Sulla piazza si trova anche lo Stadttheater, ricavato dall’antico granaio del municipio. Trasformato in teatro nel 1791, conserva dettagli d’epoca e ospita ancora spettacoli. Grein unisce storia del Danubio, architettura castellana e una tradizione teatrale viva.",
    "back": "Torna in Alta Austria",
    "castleLink": "Storia ufficiale del castello di Greinburg",
    "theatreLink": "Sito ufficiale dello storico Stadttheater Grein"
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "Grein – historische Donaustad, kasteel Greinburg en Stadttheater | Europe Explorer",
    "description": "Ontdek Grein in Opper-Oostenrijk: het historische plein, kasteel Greinburg en het Stadttheater uit 1791 aan de Donau.",
    "kicker": "Historische stad aan de poort van de Strudengau",
    "lead": "Grein verbindt een oude handelsstad aan de Donau, een markant kasteel boven de rivier en een van de bijzonderste historische theaters van Oostenrijk.",
    "support": "Verken het marktplein, kasteel Greinburg en het Stadttheater op de interactieve kaart van Europe Explorer.",
    "cta": "Ontdek Grein op de kaart",
    "storyTitle": "Een stad gevormd door de Donau",
    "factLabel": "Wist je dat?",
    "fact": "Kasteel Greinburg werd gebouwd tussen 1488 en 1493; het Stadttheater werd in 1791 ingericht in een voormalige graanschuur van het stadhuis.",
    "imageAlt": "Zuidelijk uitzicht op de historische stad Grein met kasteel Greinburg boven de Donau.",
    "story": "Grein ligt in een beschutte bocht van de Donau, aan de ingang van de Strudengau, ooit lastig voor de scheepvaart. De plaats wordt al in 1147 vermeld en groeide dankzij handel over de rivier. Keizer Frederik III verleende Grein in 1491 stadsrechten; de vroegere welvaart is nog te herkennen aan het marktplein en burgerhuizen. Boven de daken verheft zich kasteel Greinburg, gebouwd tussen 1488 en 1493 en later verrijkt met renaissancearcaden en het stenen theater Sala terrena. Aan het plein bevindt zich ook het Stadttheater, gevestigd in de voormalige graanschuur van het oude stadhuis. Die werd in 1791 tot theater verbouwd; historische details bleven bewaard en er vinden nog steeds voorstellingen plaats. Grein verbindt Donaugeschiedenis, kasteelarchitectuur en een levende theatertraditie.",
    "back": "Terug naar Opper-Oostenrijk",
    "castleLink": "Officiële geschiedenis van kasteel Greinburg",
    "theatreLink": "Officiële website van het historische Stadttheater Grein"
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
    '<span aria-hidden="true">›</span><span aria-current="page">Grein</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Grein',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 48.227385, longitude: 14.854815 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Grein', item: canonical }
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
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.story-link{margin:0 0 20px;font-size:14px;line-height:1.7}.story-link a{color:#f2a65a;text-decoration:none;border-bottom:1px solid #f2a65a66}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Grein</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4961" height="2532" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><p class="story-link"><a href="https://www.schloss-greinburg.at/en/history/" target="_blank" rel="noopener noreferrer">${escapeHtml(t.castleLink)} ↗</a> · <a href="https://www.stadttheater-grein.at/eng/town-theatre/" target="_blank" rel="noopener noreferrer">${escapeHtml(t.theatreLink)} ↗</a></p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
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
