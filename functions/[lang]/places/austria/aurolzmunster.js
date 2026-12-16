import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/aurolzmunster'
const DESTINATION_ID = 'at-aurolzmunster'
const CENTER = { lat: '48.249557', lon: '13.455938', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Aurolzm%C3%BCnster_-_Schlo%C3%9F_-_Panorama.jpg/1280px-Aurolzm%C3%BCnster_-_Schlo%C3%9F_-_Panorama.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Aurolzm%C3%BCnster_-_Schlo%C3%9F_-_Panorama.jpg',
  author: 'HaSt', license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 1280, height: 348
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "Aurolzmünster – vodní zámek Innviertler Versailles | Europe Explorer",
    "description": "Objevte Aurolzmünster v Innviertelu: historické tržní městečko, barokní vodní zámek a zahradu, která mu vynesla přezdívku Innviertler Versailles.",
    "kicker": "Vodní zámek v srdci Innviertelu",
    "lead": "V údolí Antiesenu se nad historickým městečkem zvedá barokní vodní zámek Schloss Aurolzmünster. Jeho někdejší zahrady mu vynesly přezdívku „Innviertler Versailles“ a dodnes určují osobitý charakter místa.",
    "support": "Prozkoumejte Aurolzmünster, vodní zámek i další místa Horního Rakouska na mapě Europe Exploreru.",
    "cta": "Prozkoumat Aurolzmünster na mapě",
    "storyTitle": "Tržní městečko s vlastním Versailles",
    "factLabel": "Věděli jste?",
    "fact": "Název Aurolzmünster je písemně doložen už roku 1150; tržní právo získalo městečko roku 1406.",
    "imageAlt": "Panoramatický pohled na barokní vodní zámek Schloss Aurolzmünster s čestným nádvořím",
    "back": "Zpět do Horního Rakouska",
    "story": "Aurolzmünster leží v údolí Antiesenu v hornorakouském Innviertelu. Místní tradice spojuje počátky osídlení s mnichy z bavorského kláštera Niederaltaich, kteří sem podle obecní historie přišli kolem roku 800. Název místa se vyvinul z označení „Münster“ a přívlastku „Urolf“. Roku 1406 získal Aurolzmünster tržní právo a stal se důležitým střediskem obchodu a řemesel. Jeho podobu dodnes určuje vodní zámek Schloss Aurolzmünster, zmiňovaný už roku 1472 jako panské sídlo. Po ničivém požáru byl na přelomu 17. a 18. století přestavěn v reprezentativním bavorském baroku. Rozlehlá zahrada s fontánami, vodními hříčkami a oranžerií mu vynesla přezdívku „Innviertler Versailles“. Zahrada časem zmizela, vodní příkopy však zůstaly. Dnes zámek znovu ožívá jako kulturní a společenské místo."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "Aurolzmünster – Wasserschloss und Innviertler Versailles | Europe Explorer",
    "description": "Entdecken Sie Aurolzmünster im Innviertel: einen historischen Marktort und sein barockes Wasserschloss, das als „Innviertler Versailles“ bekannt ist.",
    "kicker": "Ein barockes Wasserschloss im Herzen des Innviertels",
    "lead": "Im Antiesental prägt das barocke Wasserschloss Schloss Aurolzmünster den historischen Marktort. Seine einstigen Gärten brachten ihm den Beinamen „Innviertler Versailles“ ein und verleihen dem Ort bis heute sein besonderes Gesicht.",
    "support": "Entdecken Sie Aurolzmünster, das Wasserschloss und weitere Orte Oberösterreichs auf der Europe-Explorer-Karte.",
    "cta": "Aurolzmünster auf der Karte entdecken",
    "storyTitle": "Ein Marktort mit eigenem Versailles",
    "factLabel": "Schon gewusst?",
    "fact": "Der Ortsname Aurolzmünster ist bereits 1150 urkundlich belegt; das Marktrecht erhielt der Ort 1406.",
    "imageAlt": "Panoramablick auf das barocke Wasserschloss Schloss Aurolzmünster mit seinem Ehrenhof",
    "back": "Zurück nach Oberösterreich",
    "story": "Aurolzmünster liegt im Tal der Antiesen im oberösterreichischen Innviertel. Die örtliche Überlieferung verbindet den Ort mit Mönchen aus dem bayerischen Kloster Niederaltaich, die sich laut Gemeindegeschichte um 800 hier niederließen. Der Name entwickelte sich aus „Münster“ und „Urolf“. 1406 erhielt Aurolzmünster das Marktrecht und wurde zu einem Handelsort. Das Ortsbild prägt bis heute das Wasserschloss, das 1472 als Herrensitz erwähnt wurde. Nach einem verheerenden Brand entstand um 1700 ein repräsentativer Barockbau im bayerischen Stil. Eine Gartenanlage mit Wasserspielen, Brunnen und Orangerie brachte dem Schloss den Beinamen „Innviertler Versailles“ ein. Der Garten ist verschwunden, die Wassergräben sind geblieben. Heute dient das Schloss wieder als Ort für Kultur und Veranstaltungen."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "Aurolzmünster – a moated castle in the Innviertel | Europe Explorer",
    "description": "Discover Aurolzmünster in Upper Austria’s Innviertel: a historic market town and its Baroque moated castle, known as the Innviertel’s little Versailles.",
    "kicker": "A Baroque water castle in the heart of the Innviertel",
    "lead": "In the Antiesen valley, the Baroque Schloss Aurolzmünster defines this historic market town. Its former gardens earned it the name “Innviertler Versailles” and still shape the character of the place.",
    "support": "Explore Aurolzmünster, its moated castle and other places in Upper Austria on the Europe Explorer map.",
    "cta": "Explore Aurolzmünster on the map",
    "storyTitle": "A market town with its own Versailles",
    "factLabel": "Did you know?",
    "fact": "The name Aurolzmünster is documented by 1150, while the settlement received market rights in 1406.",
    "imageAlt": "Panoramic view of the Baroque moated Schloss Aurolzmünster and its courtyard",
    "back": "Back to Upper Austria",
    "story": "Aurolzmünster lies in the Antiesen valley in Upper Austria’s Innviertel. Local tradition traces its beginnings to monks from the Bavarian abbey of Niederaltaich, said in the municipal history to have settled here around 800. The name developed from “Münster” and “Urolf”. Aurolzmünster received market rights in 1406 and became a centre of local trade. Its streetscape is still defined by the moated Schloss Aurolzmünster, recorded as a manor house in 1472. After a devastating fire, it was rebuilt around 1700 as a grand residence in the Bavarian Baroque style. A garden with fountains, water features and an orangery earned the castle the nickname “Innviertler Versailles”. The garden has disappeared, but the moat remains. Today the castle is again a venue for cultural life and events."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Aurolzmünster – castillo de agua en el Innviertel | Europe Explorer",
    "description": "Descubre Aurolzmünster, en Alta Austria: una histórica villa de mercado y su castillo barroco, conocido como el pequeño Versalles del Innviertel.",
    "kicker": "Un castillo de agua barroco en el corazón del Innviertel",
    "lead": "En el valle del Antiesen, el castillo barroco Schloss Aurolzmünster domina esta histórica villa de mercado. Sus antiguos jardines le dieron el apodo de «Versalles del Innviertel» y siguen definiendo su carácter.",
    "support": "Explora Aurolzmünster, su castillo de agua y otros lugares de Alta Austria en el mapa de Europe Explorer.",
    "cta": "Explorar Aurolzmünster en el mapa",
    "storyTitle": "Una villa de mercado con su propio Versalles",
    "factLabel": "¿Sabías que…?",
    "fact": "El nombre Aurolzmünster aparece documentado en 1150 y la localidad obtuvo derechos de mercado en 1406.",
    "imageAlt": "Vista panorámica del castillo barroco de agua Schloss Aurolzmünster y su patio de honor",
    "back": "Volver a Alta Austria",
    "story": "Aurolzmünster se encuentra en el valle del Antiesen, en el Innviertel de Alta Austria. La tradición local relaciona sus orígenes con monjes de la abadía bávara de Niederaltaich, establecidos aquí hacia el año 800. El nombre evolucionó a partir de «Münster» y «Urolf». En 1406 obtuvo derechos de mercado y se convirtió en un centro comercial. El pueblo sigue dominado por el castillo acuático Schloss Aurolzmünster, documentado en 1472 como residencia señorial. Tras un incendio devastador, fue reconstruido hacia 1700 como una residencia del barroco bávaro. Sus jardines, con fuentes, juegos de agua y una orangerie, le dieron el apodo de «Versalles del Innviertel». El jardín desapareció, pero los fosos siguen rodeando el edificio. Hoy el castillo vuelve a ser un espacio cultural y para eventos."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "Aurolzmünster – château d’eau baroque dans l’Innviertel | Europe Explorer",
    "description": "Découvrez Aurolzmünster en Haute-Autriche : un ancien bourg marchand et son château d’eau baroque, surnommé le petit Versailles de l’Innviertel.",
    "kicker": "Un château d’eau baroque au cœur de l’Innviertel",
    "lead": "Dans la vallée de l’Antiesen, le château baroque Schloss Aurolzmünster domine ce bourg historique. Ses anciens jardins lui valurent le surnom de « Versailles de l’Innviertel » et donnent encore au lieu son caractère singulier.",
    "support": "Explorez Aurolzmünster, son château d’eau et d’autres lieux de Haute-Autriche sur la carte Europe Explorer.",
    "cta": "Explorer Aurolzmünster sur la carte",
    "storyTitle": "Un bourg marchand avec son propre Versailles",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le nom Aurolzmünster est attesté dès 1150 ; le village obtint le droit de marché en 1406.",
    "imageAlt": "Vue panoramique du château d’eau baroque Schloss Aurolzmünster et de sa cour d’honneur",
    "back": "Retour en Haute-Autriche",
    "story": "Aurolzmünster se trouve dans la vallée de l’Antiesen, dans l’Innviertel en Haute-Autriche. La tradition locale rattache ses origines à des moines de l’abbaye bavaroise de Niederaltaich, installés ici vers l’an 800. Le nom aurait évolué à partir de « Münster » et « Urolf ». En 1406, le village obtint le droit de marché et devint un centre commercial. Le paysage reste dominé par le château d’eau Schloss Aurolzmünster, mentionné dès 1472 comme résidence seigneuriale. Après un incendie, il fut reconstruit vers 1700 dans un style baroque bavarois. Ses jardins, avec fontaines, jeux d’eau et orangerie, lui valurent le surnom de « Versailles de l’Innviertel ». Le parc a disparu, mais les douves sont toujours là. Le château retrouve aujourd’hui un nouveau rôle comme lieu culturel et événementiel."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Aurolzmünster – castello d’acqua barocco nell’Innviertel | Europe Explorer",
    "description": "Scopri Aurolzmünster nell’Alta Austria: un antico borgo di mercato e il suo castello d’acqua barocco, chiamato la piccola Versailles dell’Innviertel.",
    "kicker": "Un castello d’acqua barocco nel cuore dell’Innviertel",
    "lead": "Nella valle dell’Antiesen, il castello barocco Schloss Aurolzmünster domina questo antico borgo di mercato. Gli storici giardini gli valsero il nome di «Versailles dell’Innviertel» e ne definiscono ancora il carattere.",
    "support": "Esplora Aurolzmünster, il suo castello d’acqua e altri luoghi dell’Alta Austria sulla mappa Europe Explorer.",
    "cta": "Esplora Aurolzmünster sulla mappa",
    "storyTitle": "Un borgo di mercato con la sua Versailles",
    "factLabel": "Lo sapevi?",
    "fact": "Il nome Aurolzmünster è documentato dal 1150; il borgo ottenne il diritto di mercato nel 1406.",
    "imageAlt": "Veduta panoramica del castello d’acqua barocco Schloss Aurolzmünster e del cortile d’onore",
    "back": "Torna all’Alta Austria",
    "story": "Aurolzmünster sorge nella valle dell’Antiesen, nell’Innviertel dell’Alta Austria. La tradizione locale collega le origini ai monaci dell’abbazia bavarese di Niederaltaich, stabilitisi qui intorno all’anno 800. Il nome deriverebbe da «Münster» e «Urolf». Nel 1406 il borgo ottenne il diritto di mercato e divenne un centro commerciale. Il paese è dominato dal castello d’acqua Schloss Aurolzmünster, citato nel 1472 come residenza signorile. Dopo un incendio fu ricostruito intorno al 1700 come dimora del barocco bavarese. Gli antichi giardini, con fontane, giochi d’acqua e un’orangerie, gli valsero il soprannome di «Versailles dell’Innviertel». Il parco è scomparso, ma i fossati circondano ancora l’edificio. Oggi il castello è di nuovo uno spazio culturale e sede di eventi."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "Aurolzmünster – barok waterslot in het Innviertel | Europe Explorer",
    "description": "Ontdek Aurolzmünster in Opper-Oostenrijk: een historisch marktstadje met een barok waterslot dat bekendstaat als het kleine Versailles van het Innviertel.",
    "kicker": "Een barok waterslot in het hart van het Innviertel",
    "lead": "In het dal van de Antiesen bepaalt het barokke Schloss Aurolzmünster het beeld van dit historische marktstadje. De vroegere tuinen bezorgden het de bijnaam ‘Innviertler Versailles’ en geven de plek nog altijd een eigen karakter.",
    "support": "Ontdek Aurolzmünster, het waterslot en andere plaatsen in Opper-Oostenrijk op de kaart van Europe Explorer.",
    "cta": "Ontdek Aurolzmünster op de kaart",
    "storyTitle": "Een marktstadje met een eigen Versailles",
    "factLabel": "Wist je dat?",
    "fact": "De naam Aurolzmünster werd al in 1150 vermeld; in 1406 kreeg de plaats marktrechten.",
    "imageAlt": "Panoramisch uitzicht op het barokke waterslot Schloss Aurolzmünster en de erehof",
    "back": "Terug naar Opper-Oostenrijk",
    "story": "Aurolzmünster ligt in het dal van de Antiesen, in het Innviertel van Opper-Oostenrijk. De plaatselijke geschiedenis gaat terug tot monniken uit de Beierse abdij Niederaltaich, die zich rond 800 hier vestigden. De plaatsnaam ontwikkelde zich uit ‘Münster’ en ‘Urolf’. In 1406 kreeg Aurolzmünster marktrechten en groeide het uit tot een handelscentrum. Het dorpsbeeld wordt bepaald door het omgrachte Schloss Aurolzmünster, dat in 1472 als adellijk huis werd vermeld. Na een brand werd het rond 1700 herbouwd als een paleis in Beierse barokstijl. De vroegere tuinen met fonteinen, waterspelen en een oranjerie bezorgden het slot de bijnaam ‘Innviertler Versailles’. De tuin is verdwenen, maar de slotgrachten zijn gebleven. Tegenwoordig is het kasteel opnieuw een plek voor cultuur en evenementen."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Aurolzmünster</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Aurolzmünster', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 48.249557, longitude: 13.455938 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Aurolzmünster', item: canonical }
    ]}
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
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap;margin-bottom:26px}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Aurolzmünster</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="348" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
