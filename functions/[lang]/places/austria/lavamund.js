import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/lavamund'
const DESTINATION_ID = 'at-lavamund'
const CENTER = { lat: '46.64200', lon: '14.94112', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/kaernten'
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/6/6a/Muendung_der_Lavant_in_die_Drau.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Muendung_der_Lavant_in_die_Drau.JPG",
  "author": "JJ55",
  "license": "Public domain",
  "licenseUrl": "https://commons.wikimedia.org/wiki/Commons:Licensing#Material_in_the_public_domain",
  "width": 4272,
  "height": 2848
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Korutany",
    "title": "Lavamünd – historické městečko na soutoku Lavantu a Drávy | Europe Explorer",
    "description": "Objevte Lavamünd v Korutanech: historické tržní městečko na soutoku Lavantu a Drávy, s barokními kostely a cyklotrasami podél řek.",
    "kicker": "Městečko, kde se potkávají dvě řeky a dvě cyklotrasy",
    "lead": "Lavamünd vyrostl na výběžku mezi Lavantem a Drávou. Jejich soutok utváří zdejší krajinu i historii a dává městečku jedinečnou polohu na jihu údolí Lavant.",
    "support": "Otevřete mapu a prozkoumejte historické centrum, říční soutok i okolní krajinu.",
    "cta": "Prozkoumat Lavamünd na mapě",
    "storyTitle": "Tržní městečko mezi dvěma řekami",
    "imageAlt": "Soutok řek Lavant a Dráva u Lavamündu.",
    "back": "Zpět do Korutan",
    "story": "Lavamünd leží tam, kde se Lavant vlévá do Drávy, a soutok dal městečku jeho nezaměnitelnou tvář. Štýrští hrabata z Pfannbergu zde mezi lety 1240 a 1250 založili trh na výběžku mezi oběma řekami; první písemná zmínka pochází z roku 1334. Poloha na vodních cestách a blízko dnešního Slovinska po staletí ovlivňovala obchod i každodenní život. Historické centrum připomíná barokní tržní kostel sv. Jana Křtitele. Na návrší nad obcí stojí kostel Nejsvětější Trojice, založený roku 1690 jako poděkování za osvobození hraběte z tureckého zajetí. Řeky nejsou jen kulisou: jejich síla pohání vodní elektrárny a jejich břehy propojují cyklotrasy Drauradweg R1 a Lavantradweg R10. Lavamünd tak spojuje krajinu, historii i cesty do Slovinska.",
    "factLabel": "Věděli jste?",
    "fact": "Trh Lavamünd založili hrabata z Pfannbergu mezi lety 1240 a 1250; listinně je doložen od roku 1334."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Kärnten",
    "title": "Lavamünd – historischer Markt am Zusammenfluss von Lavant und Drau | Europe Explorer",
    "description": "Entdecken Sie Lavamünd in Kärnten: den historischen Markt am Zusammenfluss von Lavant und Drau, seine Barockkirchen und Radwege.",
    "kicker": "Ein Markt zwischen zwei Flüssen und zwei Radwegen",
    "lead": "Lavamünd liegt auf einer Landzunge zwischen Lavant und Drau. Ihr Zusammenfluss prägt Landschaft und Geschichte und verleiht dem Ort seine besondere Lage im Süden des Lavanttals.",
    "support": "Öffnen Sie die Karte und erkunden Sie den historischen Ortskern, den Flusszusammenfluss und die Umgebung.",
    "cta": "Lavamünd auf der Karte entdecken",
    "storyTitle": "Ein Marktort zwischen zwei Flüssen",
    "imageAlt": "Zusammenfluss von Lavant und Drau bei Lavamünd.",
    "back": "Zurück nach Kärnten",
    "story": "Lavamünd liegt dort, wo die Lavant in die Drau mündet. Die steirischen Grafen von Pfannberg gründeten den Markt zwischen 1240 und 1250 auf einer Landzunge zwischen den Flüssen; erstmals urkundlich erwähnt wurde er 1334. Die Lage nahe den Wasserwegen und dem heutigen Slowenien prägte Handel und Alltag. Im historischen Ortskern erinnert die barocke Marktkirche an Johannes den Täufer. Auf einer Anhöhe steht die Dreifaltigkeitskirche, 1690 als Dank für die Befreiung eines Grafen aus türkischer Gefangenschaft gestiftet. Die Flüsse sind mehr als Kulisse: Ihre Kraft treibt Wasserkraftwerke an, ihre Ufer verbinden den Drauradweg R1 und den Lavantradweg R10. In Lavamünd treffen Natur, Geschichte und Wege nach Slowenien aufeinander.",
    "factLabel": "Wussten Sie schon?",
    "fact": "Die Grafen von Pfannberg gründeten den Markt zwischen 1240 und 1250; urkundlich belegt ist er seit 1334."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Carinthia",
    "title": "Lavamünd – Historic Market Town at the Lavant–Drava Confluence | Europe Explorer",
    "description": "Discover Lavamünd in Carinthia, a historic market town where the Lavant meets the Drava, with Baroque churches and riverside cycle routes.",
    "kicker": "A town shaped by two rivers and two cycle routes",
    "lead": "Lavamünd stands on a tongue of land between the Lavant and the Drava. Their confluence shapes the landscape and history of this distinctive southern gateway to the Lavant Valley.",
    "support": "Open the map to explore the historic centre, the river confluence and the surrounding landscape.",
    "cta": "Explore Lavamünd on the map",
    "storyTitle": "A market town between two rivers",
    "imageAlt": "The Lavant meeting the Drava at Lavamünd.",
    "back": "Back to Carinthia",
    "story": "Lavamünd stands where the Lavant flows into the Drava, a meeting of rivers that shapes the town’s identity. The Styrian Counts of Pfannberg founded the market here between 1240 and 1250; its first documented mention dates to 1334. Its position on river routes near modern Slovenia influenced local trade and daily life. In the historic centre, the Baroque Market Church of St John the Baptist recalls the town’s past. Above it, the hilltop Church of the Holy Trinity was built in 1690 in thanksgiving for a count’s release from Ottoman captivity. The rivers are more than scenery: their flow powers hydroelectric stations, while their banks connect the Drau Cycle Path R1 and the Lavant Cycle Path R10. Lavamünd brings landscape, history and routes towards Slovenia together.",
    "factLabel": "Did you know?",
    "fact": "The Counts of Pfannberg founded Lavamünd’s market between 1240 and 1250; it is documented from 1334."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Carintia",
    "title": "Lavamünd – villa histórica en la confluencia del Lavant y el Drava | Europe Explorer",
    "description": "Descubre Lavamünd, en Carintia: una villa histórica donde el Lavant se une al Drava, con iglesias barrocas y rutas ciclistas junto al río.",
    "kicker": "Una localidad marcada por dos ríos y dos rutas ciclistas",
    "lead": "Lavamünd ocupa una lengua de tierra entre el Lavant y el Drava. Su confluencia define el paisaje y la historia de esta singular puerta meridional del valle del Lavant.",
    "support": "Abre el mapa para explorar el centro histórico, la confluencia de los ríos y el paisaje cercano.",
    "cta": "Explorar Lavamünd en el mapa",
    "storyTitle": "Una villa de mercado entre dos ríos",
    "imageAlt": "La confluencia de los ríos Lavant y Drava en Lavamünd.",
    "back": "Volver a Carintia",
    "story": "Lavamünd se encuentra donde el Lavant desemboca en el Drava, una confluencia que define la localidad. Los condes de Pfannberg, de Estiria, fundaron aquí un mercado entre 1240 y 1250; la primera mención documental data de 1334. Su posición junto a las rutas fluviales y cerca de Eslovenia marcó el comercio y la vida cotidiana. En el centro histórico, la iglesia barroca del mercado, dedicada a san Juan Bautista, recuerda aquel pasado. En una colina se alza la iglesia de la Santísima Trinidad, construida en 1690 como agradecimiento por la liberación de un conde cautivo de los otomanos. Los ríos no son solo paisaje: mueven centrales hidroeléctricas y sus orillas enlazan las rutas ciclistas Drauradweg R1 y Lavantradweg R10. Lavamünd une naturaleza, historia y caminos hacia Eslovenia.",
    "factLabel": "¿Sabías que…?",
    "fact": "Los condes de Pfannberg fundaron el mercado de Lavamünd entre 1240 y 1250; está documentado desde 1334."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Carinthie",
    "title": "Lavamünd – bourg historique au confluent de la Lavant et de la Drave | Europe Explorer",
    "description": "Découvrez Lavamünd en Carinthie : un bourg historique au confluent de la Lavant et de la Drave, avec ses églises baroques et ses pistes cyclables.",
    "kicker": "Un bourg façonné par deux rivières et deux itinéraires cyclables",
    "lead": "Lavamünd occupe une langue de terre entre la Lavant et la Drave. Leur confluence façonne le paysage et l’histoire de cette porte méridionale de la vallée de la Lavant.",
    "support": "Ouvrez la carte pour explorer le centre historique, le confluent et les paysages environnants.",
    "cta": "Explorer Lavamünd sur la carte",
    "storyTitle": "Un bourg marchand entre deux rivières",
    "imageAlt": "La confluence de la Lavant et de la Drave à Lavamünd.",
    "back": "Retour en Carinthie",
    "story": "Lavamünd se trouve là où la Lavant rejoint la Drave, une confluence qui façonne le bourg. Les comtes de Pfannberg, venus de Styrie, fondèrent un marché entre 1240 et 1250 ; la première mention écrite date de 1334. Sa position sur les voies fluviales, près de la Slovénie actuelle, a marqué le commerce et la vie locale. Dans le centre historique, l’église baroque du marché, dédiée à saint Jean-Baptiste, rappelle ce passé. Sur une colline se dresse l’église de la Sainte-Trinité, édifiée en 1690 pour remercier la libération d’un comte captif des Ottomans. Les rivières ne sont pas qu’un décor : elles alimentent des centrales hydroélectriques et leurs rives relient les itinéraires cyclables Drauradweg R1 et Lavantradweg R10. Lavamünd unit paysage, histoire et chemins vers la Slovénie.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les comtes de Pfannberg fondèrent le marché entre 1240 et 1250 ; Lavamünd est attesté par écrit depuis 1334."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Carinzia",
    "title": "Lavamünd – borgo storico alla confluenza tra Lavant e Drava | Europe Explorer",
    "description": "Scopri Lavamünd in Carinzia: il borgo storico dove la Lavant confluisce nella Drava, tra chiese barocche e percorsi ciclabili lungo i fiumi.",
    "kicker": "Un borgo plasmato da due fiumi e due itinerari ciclabili",
    "lead": "Lavamünd sorge su una lingua di terra tra la Lavant e la Drava. La loro confluenza segna il paesaggio e la storia di questa porta meridionale della valle della Lavant.",
    "support": "Apri la mappa per esplorare il centro storico, la confluenza dei fiumi e il paesaggio circostante.",
    "cta": "Esplora Lavamünd sulla mappa",
    "storyTitle": "Un borgo di mercato tra due fiumi",
    "imageAlt": "La confluenza dei fiumi Lavant e Drava a Lavamünd.",
    "back": "Torna in Carinzia",
    "story": "Lavamünd sorge dove la Lavant confluisce nella Drava, un incontro tra fiumi che ne definisce il carattere. I conti stiriani di Pfannberg fondarono qui un mercato tra il 1240 e il 1250; la prima menzione documentaria risale al 1334. La posizione sulle vie fluviali, vicino alla Slovenia, influenzò il commercio e la vita locale. Nel centro storico, la barocca chiesa del mercato dedicata a San Giovanni Battista ricorda le origini del borgo. Su una collina sorge la chiesa della Santissima Trinità, costruita nel 1690 per celebrare la liberazione di un conte prigioniero degli Ottomani. I fiumi non sono solo scenario: alimentano centrali idroelettriche e le loro rive collegano le piste ciclabili Drauradweg R1 e Lavantradweg R10. Lavamünd unisce paesaggio, storia e percorsi verso la Slovenia.",
    "factLabel": "Lo sapevi?",
    "fact": "I conti di Pfannberg fondarono il mercato tra il 1240 e il 1250; Lavamünd è documentata dal 1334."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Karinthië",
    "title": "Lavamünd – historische marktplaats aan de samenvloeiing van Lavant en Drau | Europe Explorer",
    "description": "Ontdek Lavamünd in Karinthië: een historische marktplaats waar de Lavant en Drau samenkomen, met barokke kerken en fietsroutes langs de rivier.",
    "kicker": "Een plaats gevormd door twee rivieren en twee fietsroutes",
    "lead": "Lavamünd ligt op een landtong tussen de Lavant en de Drau. Hun samenvloeiing bepaalt het landschap en de geschiedenis van deze bijzondere zuidelijke toegang tot het Lavantdal.",
    "support": "Open de kaart en verken het historische centrum, de riviersamenvloeiing en het omliggende landschap.",
    "cta": "Ontdek Lavamünd op de kaart",
    "storyTitle": "Een marktplaats tussen twee rivieren",
    "imageAlt": "De samenvloeiing van de Lavant en de Drau bij Lavamünd.",
    "back": "Terug naar Karinthië",
    "story": "Lavamünd ligt waar de Lavant in de Drau uitmondt; deze samenvloeiing bepaalt het karakter van het dorp. De Stiermarkse graven van Pfannberg stichtten hier tussen 1240 en 1250 een markt; de eerste schriftelijke vermelding dateert uit 1334. De ligging aan de waterwegen en vlak bij Slovenië beïnvloedde handel en dagelijks leven. In het historische centrum herinnert de barokke Marktkerk, gewijd aan Johannes de Doper, aan die geschiedenis. Op een heuvel staat de Drievuldigheidskerk, gebouwd in 1690 uit dankbaarheid voor de bevrijding van een graaf uit Ottomaanse gevangenschap. De rivieren zijn meer dan decor: ze leveren waterkracht en langs hun oevers lopen de fietsroutes Drauradweg R1 en Lavantradweg R10. Zo komen landschap, geschiedenis en routes naar Slovenië samen.",
    "factLabel": "Wist je dat?",
    "fact": "De graven van Pfannberg stichtten de markt tussen 1240 en 1250; Lavamünd wordt sinds 1334 schriftelijk vermeld."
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
    '<span aria-hidden="true">›</span><span aria-current="page">Lavamünd</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Lavamünd',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      image: PHOTO.src,
      alternateName: ['Lavamünd', 'Marktgemeinde Lavamünd', 'Lavamund'],
      sameAs: ['https://lavamuend.at/geschichte/', 'https://lavamuend.at/sehenswuerdigkeiten/', 'https://lavamuend.at/tourismus/', PHOTO.filePage],
      geo: { '@type': 'GeoCoordinates', latitude: 46.642, longitude: 14.94112 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Lavamünd', item: canonical }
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
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Lavamünd</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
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
