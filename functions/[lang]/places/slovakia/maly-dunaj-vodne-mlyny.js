import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/slovakia/maly-dunaj-vodne-mlyny'
const DESTINATION_ID = 'sk-maly-dunaj-vodne-mlyny'
const CENTER = { lat: '48.04026', lon: '17.71703', zoom: '9' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Vodn%C3%BD_kolov%C3%BD_mlyn_Tom%C3%A1%C5%A1ikovo_01.jpg/1280px-Vodn%C3%BD_kolov%C3%BD_mlyn_Tom%C3%A1%C5%A1ikovo_01.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Vodn%C3%BD_kolov%C3%BD_mlyn_Tom%C3%A1%C5%A1ikovo_01.jpg',
  author: 'ŽupaBA VUCBA',
  license: 'CC BY 2.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/2.0/'
}
const COUNTRY = {
  cs: 'Slovensko', de: 'Slowakei', en: 'Slovakia',
  es: 'Eslovaquia', fr: 'Slovaquie', it: 'Slovacchia', nl: 'Slowakije'
}
const LANGS = {
  "cs": {
    "locale": "cs_SK",
    "name": "Malý Dunaj a vodní mlýny",
    "title": "Malý Dunaj a vodní mlýny – technické památky Žitného ostrova | Europe Explorer",
    "description": "Objevte Malý Dunaj a pět historických vodních mlýnů v Jelce, Tomášikově, Jahodné, Dunajském Klátově a Kolárově.",
    "kicker": "Řeka, která po staletí poháněla mlynářské řemeslo",
    "lead": "Meandry Malého Dunaje propojují pět dochovaných vodních mlýnů – od tradičních kolových staveb až po plovoucí lodní mlýn v Kolárově. Společně tvoří jedinečnou technickou a kulturní krajinu jižního Slovenska.",
    "support": "Mapa Europe Exploreru nabízí širší pohled na řeku a místa spojená s její mlynářskou historií.",
    "cta": "Prozkoumat Malý Dunaj na mapě",
    "storyTitle": "Pět mlýnů, pět podob života na řece",
    "factLabel": "Věděli jste?",
    "fact": "Kolárovský lodní mlýn stojí na dvou člunech a s břehem jej spojuje 86 metrů dlouhý krytý dřevěný most.",
    "imageAlt": "Vodní kolový mlýn v Tomášikově na břehu Malého Dunaje",
    "back": "Zpět na průvodce Slovenskem",
    "story": "Malý Dunaj se v Bratislavě odděluje od Dunaje a po zhruba 128 kilometrech nížinou se u Kolárova spojuje s Váhem. Jeho meandry a ramena kdysi poháněla mlýny, které dnes připomíná pět zachovaných technických památek: kolové mlýny v Jelce, Tomášikově a Jahodné, mlýn na Klátovském rameni u Dunajského Klátova a plovoucí lodní mlýn v Kolárově. Tomášikovský mlýn postavil roku 1893 János Maticza a uchoval si původní zařízení se spodním náhonem. V Jelce dokládají písemné prameny mlynářskou tradici od roku 1894. Kolárovský mlýn byl rekonstruován v Komárně roku 1982; stojí na dvou člunech a spojuje jej s břehem 86 metrů dlouhý krytý dřevěný most. Pětice mlýnů vypráví příběh řeky, řemesla a Žitného ostrova, jehož meandry lze objevovat pěšky, na kole i při splouvání."
  },
  "de": {
    "locale": "de_SK",
    "name": "Kleine Donau und Wassermühlen",
    "title": "Kleine Donau und Wassermühlen – technisches Erbe der Großen Schüttinsel | Europe Explorer",
    "description": "Entdecken Sie die Kleine Donau und fünf historische Wassermühlen in Jelka, Tomášikovo, Jahodná, Dunajský Klátov und Kolárovo.",
    "kicker": "Ein Fluss, der über Jahrhunderte Mühlen antrieb",
    "lead": "Die Mäander der Kleinen Donau verbinden fünf erhaltene Wassermühlen – von traditionellen Wasserrädern bis zur schwimmenden Schiffsmühle in Kolárovo. Gemeinsam bilden sie eine besondere technische und kulturelle Flusslandschaft.",
    "support": "Die Europe-Explorer-Karte zeigt den Flussraum und die Orte seiner Mühlengeschichte im Überblick.",
    "cta": "Kleine Donau auf der Karte entdecken",
    "storyTitle": "Fünf Mühlen und das Leben am Fluss",
    "factLabel": "Schon gewusst?",
    "fact": "Die Schiffsmühle von Kolárovo ruht auf zwei Booten und ist über eine 86 Meter lange überdachte Holzbrücke mit dem Ufer verbunden.",
    "imageAlt": "Wasserradmühle in Tomášikovo am Ufer der Kleinen Donau",
    "back": "Zurück zum Slowakei-Reiseführer",
    "story": "Der Kleine Donauarm zweigt in Bratislava ab und mündet nach rund 128 Kilometern bei Kolárovo in die Waag. Fünf Mühlen erinnern an das einstige Müllerhandwerk: Wasserradmühlen in Jelka, Tomášikovo und Jahodná, die Mühle am Klátovský-Arm bei Dunajský Klátov sowie die schwimmende Schiffsmühle in Kolárovo. János Maticza errichtete die Mühle von Tomášikovo 1893; ihre ursprüngliche Technik mit unterschlächtigem Antrieb blieb erhalten. Jelka ist seit 1894 schriftlich als Mühlenstandort belegt. Die Schiffsmühle von Kolárovo wurde 1982 in Komárno rekonstruiert, ruht auf zwei Booten und ist über eine 86 Meter lange überdachte Holzbrücke erreichbar. Gemeinsam erzählen die Mühlen von Fluss, Handwerk und der Großen Schüttinsel, die sich zu Fuß, mit dem Rad oder vom Wasser aus entdecken lässt."
  },
  "en": {
    "locale": "en_SK",
    "name": "Little Danube and its Watermills",
    "title": "Little Danube and its Watermills – heritage of Žitný ostrov | Europe Explorer",
    "description": "Explore the Little Danube and five historic watermills at Jelka, Tomášikovo, Jahodná, Dunajský Klátov and Kolárovo.",
    "kicker": "A river that powered a centuries-old milling tradition",
    "lead": "The Little Danube meanders connect five surviving watermills, from traditional water-wheel buildings to the floating boat mill at Kolárovo. Together they form a distinctive landscape of technical and cultural heritage in southern Slovakia.",
    "support": "The Europe Explorer map gives you an overview of the river and places connected with its milling history.",
    "cta": "Explore the Little Danube on the map",
    "storyTitle": "Five mills, five chapters of river life",
    "factLabel": "Did you know?",
    "fact": "The Kolárovo boat mill rests on two boats and is linked to the bank by an 86-metre covered wooden bridge.",
    "imageAlt": "Water-wheel mill in Tomášikovo on the bank of the Little Danube",
    "back": "Back to the Slovakia guide",
    "story": "The Little Danube branches off from the Danube in Bratislava and joins the Váh near Kolárovo after about 128 kilometres. Five surviving mills preserve the milling heritage along the river: water-wheel mills at Jelka, Tomášikovo and Jahodná, one on the Klátovský branch near Dunajský Klátov, and the floating boat mill at Kolárovo. János Maticza built the Tomášikovo mill in 1893; its original undershot machinery remains. Written records document milling in Jelka from 1894. Reconstructed in Komárno in 1982, the Kolárovo mill rests on two boats and is reached by an 86-metre covered wooden bridge. Together, the five sites connect river scenery, traditional craft and the Žitný ostrov landscape, inviting exploration on foot, by bike or from the water."
  },
  "es": {
    "locale": "es_SK",
    "name": "Pequeño Danubio y sus molinos de agua",
    "title": "Pequeño Danubio y molinos de agua – patrimonio de Žitný ostrov | Europe Explorer",
    "description": "Descubre el Pequeño Danubio y cinco molinos históricos en Jelka, Tomášikovo, Jahodná, Dunajský Klátov y Kolárovo.",
    "kicker": "Un río que impulsó siglos de tradición molinera",
    "lead": "Los meandros del Pequeño Danubio enlazan cinco molinos conservados, desde los tradicionales molinos de rueda hasta el molino flotante de Kolárovo. Juntos forman un paisaje singular de patrimonio técnico y cultural en el sur de Eslovaquia.",
    "support": "El mapa de Europe Explorer ofrece una visión general del río y de los lugares ligados a su historia molinera.",
    "cta": "Explorar el Pequeño Danubio en el mapa",
    "storyTitle": "Cinco molinos y cinco historias junto al río",
    "factLabel": "¿Sabías que…?",
    "fact": "El molino flotante de Kolárovo descansa sobre dos embarcaciones y está unido a la orilla por un puente cubierto de madera de 86 metros.",
    "imageAlt": "Molino de rueda de agua en Tomášikovo, a orillas del Pequeño Danubio",
    "back": "Volver a la guía de Eslovaquia",
    "story": "El Pequeño Danubio se separa del Danubio en Bratislava y se une al Váh cerca de Kolárovo tras unos 128 kilómetros. Cinco molinos conservados recuerdan la antigua tradición molinera: los de rueda de Jelka, Tomášikovo y Jahodná, el del brazo de Klátovský junto a Dunajský Klátov y el molino flotante de Kolárovo. János Maticza construyó el molino de Tomášikovo en 1893, y aún conserva su mecanismo original de impulso inferior. En Jelka, los documentos prueban la actividad molinera desde 1894. Reconstruido en Komárno en 1982, el molino flotante de Kolárovo descansa sobre dos embarcaciones y se alcanza por un puente cubierto de madera de 86 metros. Juntos, estos lugares unen paisaje fluvial, oficios tradicionales e historia de Žitný ostrov. La región se descubre a pie, en bicicleta o navegando."
  },
  "fr": {
    "locale": "fr_SK",
    "name": "Petit Danube et ses moulins à eau",
    "title": "Petit Danube et moulins à eau – patrimoine de Žitný ostrov | Europe Explorer",
    "description": "Découvrez le Petit Danube et cinq moulins historiques à Jelka, Tomášikovo, Jahodná, Dunajský Klátov et Kolárovo.",
    "kicker": "Une rivière qui a fait vivre des siècles de meunerie",
    "lead": "Les méandres du Petit Danube relient cinq moulins préservés, des moulins à roue traditionnels au moulin flottant de Kolárovo. Ensemble, ils composent un paysage remarquable de patrimoine technique et culturel dans le sud de la Slovaquie.",
    "support": "La carte Europe Explorer donne une vue d’ensemble de la rivière et des lieux liés à son histoire meunière.",
    "cta": "Explorer le Petit Danube sur la carte",
    "storyTitle": "Cinq moulins, cinq récits au fil de l’eau",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le moulin flottant de Kolárovo repose sur deux bateaux et rejoint la rive par une passerelle couverte en bois de 86 mètres.",
    "imageAlt": "Moulin à roue de Tomášikovo au bord du Petit Danube",
    "back": "Retour au guide de la Slovaquie",
    "story": "Le Petit Danube se détache du Danube à Bratislava et rejoint le Váh près de Kolárovo après environ 128 kilomètres. Cinq moulins préservés rappellent l’ancienne tradition meunière : ceux à roue de Jelka, Tomášikovo et Jahodná, celui du bras de Klátovský près de Dunajský Klátov et le moulin flottant de Kolárovo. János Maticza fit construire le moulin de Tomášikovo en 1893 ; son mécanisme d’origine à roue à aubes en prise par-dessous est conservé. À Jelka, les archives attestent la meunerie dès 1894. Reconstruit à Komárno en 1982, le moulin flottant de Kolárovo repose sur deux bateaux et se rejoint par une passerelle couverte en bois de 86 mètres. Ces cinq lieux racontent le fleuve, les métiers et le paysage de Žitný ostrov. La région se découvre à pied, à vélo ou sur l’eau."
  },
  "it": {
    "locale": "it_SK",
    "name": "Piccolo Danubio e i suoi mulini ad acqua",
    "title": "Piccolo Danubio e mulini ad acqua – patrimonio di Žitný ostrov | Europe Explorer",
    "description": "Scopri il Piccolo Danubio e cinque mulini storici a Jelka, Tomášikovo, Jahodná, Dunajský Klátov e Kolárovo.",
    "kicker": "Un fiume che ha alimentato secoli di tradizione molitoria",
    "lead": "I meandri del Piccolo Danubio collegano cinque mulini conservati, dai tradizionali edifici con ruota ad acqua al mulino galleggiante di Kolárovo. Insieme formano un paesaggio di patrimonio tecnico e culturale nel sud della Slovacchia.",
    "support": "La mappa di Europe Explorer offre una panoramica del fiume e dei luoghi legati alla sua storia molitoria.",
    "cta": "Esplora il Piccolo Danubio sulla mappa",
    "storyTitle": "Cinque mulini e cinque storie lungo il fiume",
    "factLabel": "Lo sapevi?",
    "fact": "Il mulino galleggiante di Kolárovo poggia su due barche ed è collegato alla riva da un ponte coperto in legno lungo 86 metri.",
    "imageAlt": "Mulino ad acqua a ruota di Tomášikovo sulle rive del Piccolo Danubio",
    "back": "Torna alla guida della Slovacchia",
    "story": "Il Piccolo Danubio si separa dal Danubio a Bratislava e confluisce nel Váh presso Kolárovo dopo circa 128 chilometri. Cinque mulini conservati raccontano l’antica tradizione molitoria: quelli a ruota di Jelka, Tomášikovo e Jahodná, il mulino sul ramo di Klátovský vicino a Dunajský Klátov e il mulino galleggiante di Kolárovo. János Maticza costruì quello di Tomášikovo nel 1893, conservandone il meccanismo originale con ruota ad acqua dal basso. A Jelka, i documenti attestano la macinazione dal 1894. Ricostruito a Komárno nel 1982, il mulino galleggiante di Kolárovo poggia su due barche ed è raggiungibile da un ponte coperto in legno lungo 86 metri. Insieme, questi luoghi raccontano il fiume, l’artigianato e il paesaggio di Žitný ostrov, da scoprire a piedi, in bici o sull’acqua."
  },
  "nl": {
    "locale": "nl_SK",
    "name": "Kleine Donau en zijn watermolens",
    "title": "Kleine Donau en watermolens – erfgoed van Žitný ostrov | Europe Explorer",
    "description": "Ontdek de Kleine Donau en vijf historische watermolens in Jelka, Tomášikovo, Jahodná, Dunajský Klátov en Kolárovo.",
    "kicker": "Een rivier die eeuwenlang het molenaarsambacht aandreef",
    "lead": "De meanders van de Kleine Donau verbinden vijf bewaard gebleven watermolens, van traditionele waterradgebouwen tot de drijvende scheepsmolen in Kolárovo. Samen vormen ze een bijzonder landschap van technisch en cultureel erfgoed in Zuid-Slowakije.",
    "support": "De Europe Explorer-kaart geeft een overzicht van de rivier en plekken die met de molengeschiedenis verbonden zijn.",
    "cta": "Ontdek de Kleine Donau op de kaart",
    "storyTitle": "Vijf molens en verhalen langs de rivier",
    "factLabel": "Wist je dat?",
    "fact": "De scheepsmolen van Kolárovo rust op twee boten en is met de oever verbonden door een 86 meter lange overdekte houten brug.",
    "imageAlt": "Waterradmolen in Tomášikovo aan de oever van de Kleine Donau",
    "back": "Terug naar de gids voor Slowakije",
    "story": "De Kleine Donau splitst in Bratislava af en mondt na circa 128 kilometer bij Kolárovo uit in de Váh. Vijf molens herinneren aan de oude traditie: waterradmolens in Jelka, Tomášikovo en Jahodná, een molen aan de Klátovský-arm bij Dunajský Klátov en de drijvende scheepsmolen in Kolárovo. János Maticza bouwde de molen van Tomášikovo in 1893; de oorspronkelijke inrichting met onderslagrad is bewaard gebleven. In Jelka is het malen sinds 1894 schriftelijk gedocumenteerd. De scheepsmolen van Kolárovo werd in 1982 in Komárno herbouwd, rust op twee boten en is bereikbaar via een 86 meter lange overdekte houten brug. Samen vertellen de vijf plekken over de rivier, het ambacht en het landschap van Žitný ostrov. De streek ontdek je te voet, per fiets of vanaf het water."
  }
};



function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character])
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({
    view: 'map', country: 'SK', lat: CENTER.lat, lon: CENTER.lon,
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
  const breadcrumbHtml = '<nav class="crumb" aria-label="Breadcrumb">' +
    '<a href="/' + lang + '/places/slovakia">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(t.name) + '</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'TouristAttraction',
      name: t.name,
      alternateName: ['Malý Dunaj', 'Little Danube', 'Kleine Donau', 'Kis-Duna', 'Vodné mlyny Malého Dunaja', 'Watermills of the Little Danube'],
      
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 48.04026, longitude: 17.71703 },
      containedInPlace: { '@type': 'Country', name: COUNTRY[lang] }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/slovakia' },
        { '@type': 'ListItem', position: 2, name: t.name, item: canonical }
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
<main><section class="hero">${breadcrumbHtml}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(t.name)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="852" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${await destinationDiscoveryHtml(lang, DESTINATION_ID)}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${'/places/slovakia'}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
