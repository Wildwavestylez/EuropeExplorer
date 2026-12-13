import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const ID='sk-dreveny-chram-bodruzal'
const SLUG='/places/slovakia/dreveny-chram-bodruzal'
// Standalone global landmark: Bodružal is a small village, not a parent-city hub.
const CENTER={lat:'49.35275',lon:'21.70744',zoom:'16'}
const PHOTO={src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Bodruzal_-_Saint_Nicholas_Church.jpg/1280px-Bodruzal_-_Saint_Nicholas_Church.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Bodruzal_-_Saint_Nicholas_Church.jpg',author:'Ingo Mehling',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY={cs:'Slovensko',de:'Slowakei',en:'Slovakia',es:'Eslovaquia',fr:'Slovaquie',it:'Slovacchia',nl:'Slowakije'}
const REGION={route:'/places/slovakia/presov-region',cs:'Prešovský kraj',de:'Region Prešov',en:'Prešov Region',es:'Región de Prešov',fr:'Région de Prešov',it:'Regione di Prešov',nl:'Regio Prešov'}
const LANGS={
  "cs": {
    "locale": "cs_SK",
    "name": "Dřevěný chrám v Bodružalu",
    "title": "Dřevěný chrám v Bodružalu – UNESCO a chrám svatého Mikuláše | Europe Explorer",
    "description": "Poznejte dřevěný řeckokatolický chrám svatého Mikuláše v Bodružalu z roku 1658, jeho ikonostas i zápis na seznam UNESCO.",
    "kicker": "Karpatská dřevěná architektura z roku 1658",
    "lead": "V rusínské obci Bodružal stojí jeden z nejpůsobivějších dřevěných chrámů severovýchodního Slovenska. Roubená stavba svatého Mikuláše je součástí světového dědictví UNESCO.",
    "support": "Prohlédněte si polohu chrámu v mapě Europe Exploreru a objevujte také památky severovýchodního Slovenska.",
    "cta": "Prozkoumat chrám na mapě",
    "storyTitle": "Chrám svatého Mikuláše a jeho tři věže",
    "factLabel": "Věděli jste?",
    "fact": "Nejstarší ze tří zvonů chrámu pochází z roku 1759.",
    "imageAlt": "Dřevěný řeckokatolický chrám svatého Mikuláše v Bodružalu",
    "back": "Zpět na Slovensko",
    "story": "Na vyvýšeném místě rusínské obce Bodružal stojí chrám svatého Mikuláše, výrazná památka severovýchodního Slovenska. Řeckokatolický kostel byzantského obřadu vznikl roku 1658 jako roubená stavba se třemi částmi: svatyní, lodí a západním prostorem pod věží. Členitou šindelovou střechu doplňují tři věže. Areál obepíná dřevěná ohrada se šindelovou stříškou a vstupní branou. Uvnitř se dochovaly zbytky nástěnných maleb z poloviny 18. století; ikonostas a část ikon pocházejí z jeho konce. Nejstarší ze tří zvonů nese letopočet 1759. Po obnově roku 2004 se chrám roku 2008 stal součástí sériového zápisu Dřevěné chrámy slovenské části Karpatského oblouku na seznam UNESCO. Jeho hodnota spočívá v tradičním řemesle i svědectví o řeckokatolické víře a rusínské kultuře pohraničí."
  },
  "de": {
    "locale": "de_SK",
    "name": "Holzkirche von Bodružal",
    "title": "Holzkirche von Bodružal – UNESCO-Kirche des heiligen Nikolaus | Europe Explorer",
    "description": "Entdecken Sie die griechisch-katholische Nikolauskirche von Bodružal aus dem Jahr 1658 und ihr UNESCO-Welterbe.",
    "kicker": "Karpatische Holzbaukunst von 1658",
    "lead": "Im ruthenischen Dorf Bodružal steht eine der eindrucksvollsten Holzkirchen im Nordosten der Slowakei. Die Nikolauskirche gehört zum UNESCO-Welterbe.",
    "support": "Entdecken Sie die Lage der Kirche auf der Europe-Explorer-Karte und weitere Sehenswürdigkeiten im Nordosten der Slowakei.",
    "cta": "Kirche auf der Karte entdecken",
    "storyTitle": "Die Nikolauskirche mit ihren drei Türmen",
    "factLabel": "Schon gewusst?",
    "fact": "Die älteste der drei Glocken stammt aus dem Jahr 1759.",
    "imageAlt": "Griechisch-katholische Holzkirche des heiligen Nikolaus in Bodružal",
    "back": "Zurück zur Slowakei",
    "story": "Auf einer Anhöhe im ruthenischen Dorf Bodružal steht die dem heiligen Nikolaus geweihte Holzkirche, ein bedeutendes Denkmal im Nordosten der Slowakei. Die griechisch-katholische Kirche des byzantinischen Ritus entstand 1658 als Blockbau mit drei Räumen: Altarraum, Schiff und westlichem Vorraum unter dem Turm. Das gegliederte Schindeldach wird von drei Türmen geprägt. Im Inneren sind Reste von Wandmalereien aus der Mitte des 18. Jahrhunderts erhalten; Ikonostase und mehrere Ikonen stammen aus dessen späteren Jahrzehnten. Nach einer Restaurierung 2004 wurde die Kirche 2008 Teil der UNESCO-Welterbestätte „Holzkirchen im slowakischen Teil des Karpatengebiets“. Sie bewahrt traditionelle Baukunst und erzählt von griechisch-katholischem Glauben und ruthenischer Kultur dieser Grenzregion."
  },
  "en": {
    "locale": "en_SK",
    "name": "Wooden Church of Bodružal",
    "title": "Wooden Church of Bodružal – UNESCO Church of St Nicholas | Europe Explorer",
    "description": "Discover Bodružal’s Greek Catholic wooden Church of St Nicholas, built in 1658 and inscribed on the UNESCO World Heritage List.",
    "kicker": "Carpathian wooden architecture dating to 1658",
    "lead": "In the Rusyn village of Bodružal stands one of north-eastern Slovakia’s most distinctive wooden churches. The Church of St Nicholas is part of a UNESCO World Heritage property.",
    "support": "Find the church on the Europe Explorer map and discover more heritage sites across north-eastern Slovakia.",
    "cta": "Explore the church on the map",
    "storyTitle": "The Church of St Nicholas and its three towers",
    "factLabel": "Did you know?",
    "fact": "The oldest of the church’s three bells dates from 1759.",
    "imageAlt": "Wooden Greek Catholic Church of St Nicholas in Bodružal",
    "back": "Back to Slovakia",
    "story": "On a rise in the Rusyn village of Bodružal stands the wooden Church of St Nicholas, a landmark of north-eastern Slovakia. The Greek Catholic church of the Byzantine rite was built in 1658 as a log structure with three spaces: sanctuary, nave and a western room beneath the tower. Its roof is crowned by three towers. Inside, fragments of wall paintings from the mid-eighteenth century survive; the iconostasis and several icons date from its closing decades. The oldest of the three bells bears the date 1759. Restored in 2004, the church became part of the UNESCO World Heritage property Wooden Churches of the Slovak part of the Carpathian Mountain Area in 2008. It preserves traditional craftsmanship and bears witness to Greek Catholic worship and Rusyn culture in this borderland."
  },
  "es": {
    "locale": "es_SK",
    "name": "Iglesia de madera de Bodružal",
    "title": "Iglesia de madera de Bodružal – templo de San Nicolás y UNESCO | Europe Explorer",
    "description": "Descubre la iglesia greco-católica de madera de San Nicolás en Bodružal, construida en 1658 e inscrita en el patrimonio mundial de la UNESCO.",
    "kicker": "Arquitectura carpática en madera desde 1658",
    "lead": "En el pueblo rusino de Bodružal se encuentra una de las iglesias de madera más singulares del nordeste de Eslovaquia. El templo de San Nicolás forma parte del patrimonio mundial de la UNESCO.",
    "support": "Localiza la iglesia en el mapa de Europe Explorer y descubre otros lugares históricos del nordeste eslovaco.",
    "cta": "Explorar la iglesia en el mapa",
    "storyTitle": "El templo de San Nicolás y sus tres torres",
    "factLabel": "¿Sabías que…?",
    "fact": "La campana más antigua de las tres data de 1759.",
    "imageAlt": "Iglesia greco-católica de madera de San Nicolás en Bodružal",
    "back": "Volver a Eslovaquia",
    "story": "En una elevación del pueblo rusino de Bodružal se alza la iglesia de madera de San Nicolás, un monumento destacado del nordeste de Eslovaquia. El templo greco-católico de rito bizantino fue construido en 1658 como una estructura de troncos con tres espacios: santuario, nave y estancia occidental bajo la torre. Su tejado de tejas de madera está coronado por tres torres. En el interior se conservan restos de pinturas murales de mediados del siglo XVIII; el iconostasio y varias imágenes pertenecen a sus últimas décadas. Restaurado en 2004, el templo pasó en 2008 a formar parte del bien de la UNESCO Iglesias de madera de la región carpática eslovaca. Conserva técnicas tradicionales y testimonia la fe greco-católica y la cultura rusina de esta zona fronteriza."
  },
  "fr": {
    "locale": "fr_SK",
    "name": "Église en bois de Bodružal",
    "title": "Église en bois de Bodružal – Saint-Nicolas et patrimoine UNESCO | Europe Explorer",
    "description": "Découvrez l’église gréco-catholique en bois Saint-Nicolas de Bodružal, construite en 1658 et inscrite au patrimoine mondial de l’UNESCO.",
    "kicker": "Architecture traditionnelle des Carpates depuis 1658",
    "lead": "Dans le village ruthène de Bodružal se trouve l’une des églises en bois les plus remarquables du nord-est slovaque. L’église Saint-Nicolas appartient au patrimoine mondial de l’UNESCO.",
    "support": "Repérez l’église sur la carte Europe Explorer et découvrez d’autres sites patrimoniaux du nord-est de la Slovaquie.",
    "cta": "Explorer l’église sur la carte",
    "storyTitle": "L’église Saint-Nicolas et ses trois tours",
    "factLabel": "Le saviez-vous ?",
    "fact": "La plus ancienne des trois cloches date de 1759.",
    "imageAlt": "Église gréco-catholique en bois Saint-Nicolas à Bodružal",
    "back": "Retour en Slovaquie",
    "story": "Sur une hauteur du village ruthène de Bodružal se dresse l’église en bois Saint-Nicolas, un monument majeur du nord-est de la Slovaquie. Cet édifice gréco-catholique de rite byzantin fut construit en 1658 en rondins et comprend trois espaces : le sanctuaire, la nef et une pièce occidentale sous la tour. Son toit de bardeaux est rythmé par trois tours. À l’intérieur subsistent des fragments de peintures murales du milieu du XVIIIe siècle ; l’iconostase et plusieurs icônes datent des dernières décennies de ce siècle. Restaurée en 2004, l’église a intégré en 2008 le bien UNESCO des Églises en bois de la partie slovaque des Carpates. Elle témoigne d’un savoir-faire traditionnel, du rite gréco-catholique et de la culture ruthène de cette région frontalière."
  },
  "it": {
    "locale": "it_SK",
    "name": "Chiesa lignea di Bodružal",
    "title": "Chiesa lignea di Bodružal – San Nicola e patrimonio UNESCO | Europe Explorer",
    "description": "Scopri la chiesa lignea greco-cattolica di San Nicola a Bodružal, costruita nel 1658 e inserita nel patrimonio mondiale UNESCO.",
    "kicker": "Architettura lignea dei Carpazi dal 1658",
    "lead": "Nel villaggio ruteno di Bodružal sorge una delle chiese lignee più caratteristiche della Slovacchia nord-orientale. La chiesa di San Nicola fa parte del patrimonio mondiale UNESCO.",
    "support": "Individua la chiesa sulla mappa di Europe Explorer e scopri altri luoghi storici della Slovacchia nord-orientale.",
    "cta": "Esplora la chiesa sulla mappa",
    "storyTitle": "La chiesa di San Nicola e le sue tre torri",
    "factLabel": "Lo sapevi?",
    "fact": "La più antica delle tre campane risale al 1759.",
    "imageAlt": "Chiesa lignea greco-cattolica di San Nicola a Bodružal",
    "back": "Torna alla Slovacchia",
    "story": "Su un’altura del villaggio ruteno di Bodružal sorge la chiesa lignea di San Nicola, monumento importante della Slovacchia nord-orientale. Il tempio greco-cattolico di rito bizantino fu costruito nel 1658 con una struttura a tronchi divisa in tre ambienti: santuario, navata e spazio occidentale sotto la torre. Il tetto in scandole è caratterizzato da tre torri. All’interno restano frammenti di pitture murali della metà del Settecento; l’iconostasi e diverse icone risalgono agli ultimi decenni del secolo. La più antica delle tre campane reca la data 1759. Restaurata nel 2004, nel 2008 la chiesa è entrata nel sito UNESCO delle Chiese lignee della parte slovacca dei Carpazi. Conserva tecniche tradizionali e testimonia la fede greco-cattolica e la cultura rutena di questa regione di confine."
  },
  "nl": {
    "locale": "nl_NL",
    "name": "Houten kerk van Bodružal",
    "title": "Houten kerk van Bodružal – Sint-Nicolaas en UNESCO-erfgoed | Europe Explorer",
    "description": "Ontdek de Grieks-katholieke houten Sint-Nicolaaskerk in Bodružal uit 1658, onderdeel van het UNESCO-werelderfgoed.",
    "kicker": "Karpatische houtbouw uit 1658",
    "lead": "In het Roetheense dorp Bodružal staat een van de meest bijzondere houten kerken van noordoostelijk Slowakije. De Sint-Nicolaaskerk maakt deel uit van het UNESCO-werelderfgoed.",
    "support": "Bekijk de kerk op de kaart van Europe Explorer en ontdek meer erfgoed in noordoostelijk Slowakije.",
    "cta": "Ontdek de kerk op de kaart",
    "storyTitle": "De Sint-Nicolaaskerk met haar drie torens",
    "factLabel": "Wist je dat?",
    "fact": "De oudste van de drie kerkklokken dateert uit 1759.",
    "imageAlt": "Grieks-katholieke houten Sint-Nicolaaskerk in Bodružal",
    "back": "Terug naar Slowakije",
    "story": "Op een heuvel in het Roetheense dorp Bodružal staat de houten Sint-Nicolaaskerk, een monument in noordoostelijk Slowakije. De Grieks-katholieke kerk van de Byzantijnse ritus werd in 1658 gebouwd als houten blokconstructie met drie ruimten: het heiligdom, het schip en een westelijke ruimte onder de toren. Drie torens rijzen boven het dak uit. Binnen zijn resten van muurschilderingen uit het midden van de achttiende eeuw bewaard; de iconostase en verschillende iconen dateren uit de laatste decennia van die eeuw. Na restauratie in 2004 werd de kerk in 2008 opgenomen in het UNESCO-werelderfgoed Houten kerken van het Slowaakse deel van de Karpaten. Ze bewaart traditioneel vakmanschap en getuigt van de Grieks-katholieke traditie en de Roetheense cultuur van deze grensstreek."
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'SK', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}
function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/slovakia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION.route + '">' + escapeHtml(REGION[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(LANGS[lang].name) + '</span></nav>'
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: t.name, alternateName: ['Chrám svatého Mikuláša', 'Church of St Nicholas', 'Bodružal wooden church', 'Holzkirche Bodružal'], containedInPlace: { '@type': 'Place', name: 'Bodružal, Svidník District, Prešov Region, Slovakia' }, geo: { '@type': 'GeoCoordinates', latitude: 48.891081, longitude: 21.910617 }, description: t.description, url: canonical, image: PHOTO.src },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/slovakia' }, { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + REGION.route }, { '@type': 'ListItem', position: 3, name: t.name, item: canonical }] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, ID)
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="1542"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="' + escapeHtml(t.title) + '"><meta name="twitter:description" content="' + escapeHtml(t.description) + '"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.breadcrumb{margin-bottom:28px}.eyebrow,.kicker,.footer{font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style>', '</head>', '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><div class="crumb">' + breadcrumbHtml(lang) + '</div><div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.name) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="1542" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,'</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer></div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
