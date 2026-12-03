import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/kadan'
const CENTER = { lat: '50.375918', lon: '13.270654', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Kaaden-Ringplatz-2.jpg/1280px-Kaaden-Ringplatz-2.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Kaaden-Ringplatz-2.jpg',
  author: 'SchiDD',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const REGION = {
  cs: 'Severní Čechy', de: 'Nordböhmen', en: 'Northern Bohemia',
  es: 'Bohemia del Norte', fr: 'Bohême du Nord',
  it: 'Boemia settentrionale', nl: 'Noord-Bohemen'
}
const COUNTRY = {
  cs: 'Česko', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Kadaň – královské město, Katova ulička a františkánský klášter | Europe Explorer",
    "description": "Objevte Kadaň: středověké královské město na Ohři s hradem, dochovaným opevněním, Katovou uličkou a františkánským klášterem.",
    "kicker": "Město, kde středověké hradby stále vyprávějí svůj příběh",
    "lead": "Kadaň patří k nejpůsobivějším historickým městům severozápadních Čech. Nad řekou Ohří si uchovala středověké jádro s hradem, městským opevněním i radniční věží, jejíž kamenná přilba patří k nezaměnitelným znakům města. Mezi náměstím a hradbami se skrývá také Katova ulička – úzký průchod, který se stal jedním z nejznámějších kadaňských míst.",
    "support": "Další zajímavosti historického centra, hradu, opevnění i okolí postupně objevujte na mapě Europe Exploreru.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Od tržiště na Ohři k městu Karla IV. a františkánů",
    "story": "Počátky Kadaně sahají přinejmenším na přelom 11. a 12. století, kdy u brodu přes Ohři vzniklo důležité tržní sídlo. Roku 1186 daroval kníže Bedřich zdejší osadu johanitům, kteří se podíleli na jejím dalším rozvoji. Kadaň se později stala svobodným královským městem a získala hrad, kostely i městské opevnění. Roku 1362 ji postihl ničivý požár. Karel IV. následně podpořil obnovu města a udělil mu právo úplné samosprávy. Středověký půdorys je dodnes čitelný na Mírovém náměstí, u hradu i v linii hradeb. Pozoruhodnou kapitolou je františkánský klášter Čtrnácti svatých pomocníků: františkáni sem přišli roku 1473 a nový kostel byl dokončen na přelomu 15. a 16. století. Jeho nástěnné malby patří k cenným dokladům pozdně gotického umění. A pak je tu Katova ulička – mimořádně úzký průchod, který připomíná, jak těsně se ve středověké Kadani prolínaly domy, hradby a každodenní život.",
    "factLabel": "Věděli jste?",
    "fact": "Katova ulička spojující Mírové náměstí s prostorem městských hradeb má v nejužším místě přibližně 66 centimetrů.",
    "imageAlt": "Radniční věž, historická radnice, městské muzeum a sloup Nejsvětější Trojice na Mírovém náměstí v Kadani",
    "back": "Zpět na Česko"
  },
  "de": {
    "locale": "de_DE",
    "title": "Kaaden – Königsstadt, Henkergässchen und Franziskanerkloster | Europe Explorer",
    "description": "Entdecken Sie Kaaden mit mittelalterlicher Burg, Stadtmauer, dem schmalen Henkergässchen und dem Franziskanerkloster.",
    "kicker": "Eine Stadt, deren mittelalterliche Mauern Geschichte erzählen",
    "lead": "Kaaden gehört zu den eindrucksvollsten historischen Städten Nordwestböhmens. Über der Eger bewahrt die Altstadt ihre mittelalterliche Struktur mit Burg, Stadtbefestigung und Rathausturm, dessen steinerner Helm zu den markantesten Wahrzeichen der Stadt zählt. Zwischen Marktplatz und Stadtmauer liegt auch das berühmte Henkergässchen – ein außergewöhnlich schmaler Durchgang.",
    "support": "Weitere Entdeckungen in der Altstadt, an der Burg, entlang der Stadtmauer und in der Umgebung finden Sie nach und nach auf der Europe-Explorer-Karte.",
    "cta": "Auf der Karte erkunden",
    "storyTitle": "Vom Markt an der Eger zur Stadt Karls IV. und der Franziskaner",
    "story": "Die Anfänge von Kaaden reichen mindestens an die Wende vom 11. zum 12. Jahrhundert zurück. Damals entstand an einer Furt durch die Eger ein bedeutender Marktflecken. 1186 schenkte Fürst Bedřich den Ort dem Johanniterorden, der zur weiteren Entwicklung beitrug. Später wurde Kaaden zur freien königlichen Stadt mit Burg, Kirchen und Stadtbefestigung. Im Jahr 1362 zerstörte ein verheerender Brand die Stadt. Karl IV. unterstützte den Wiederaufbau und verlieh Kaaden das Recht auf vollständige Selbstverwaltung. Der mittelalterliche Stadtgrundriss ist am Marktplatz, an der Burg und entlang der Befestigung bis heute erkennbar. Ein besonderes Kapitel ist das Franziskanerkloster der Vierzehn Nothelfer: Die Franziskaner kamen 1473 hierher, und die neue Kirche wurde um die Wende zum 16. Jahrhundert vollendet. Ihre Wandmalereien zählen zu den bedeutenden Zeugnissen spätgotischer Kunst. Und dann ist da noch das Henkergässchen – ein extrem schmaler Durchgang, der zeigt, wie eng Häuser, Mauern und Alltag im mittelalterlichen Kaaden miteinander verbunden waren.",
    "factLabel": "Wussten Sie schon?",
    "fact": "Das Henkergässchen zwischen Marktplatz und Stadtbefestigung ist an seiner engsten Stelle nur etwa 66 Zentimeter breit.",
    "imageAlt": "Rathausturm, historisches Rathaus, Stadtmuseum und Dreifaltigkeitssäule auf dem Ringplatz in Kaaden",
    "back": "Zurück nach Tschechien"
  },
  "en": {
    "locale": "en_US",
    "title": "Kadaň – a royal town, Executioner’s Lane and Franciscan monastery | Europe Explorer",
    "description": "Discover Kadaň, a medieval royal town on the Ohře with a castle, surviving fortifications, Executioner’s Lane and a Franciscan monastery.",
    "kicker": "A town where medieval walls still tell their story",
    "lead": "Kadaň is one of the most compelling historic towns in north-western Bohemia. Above the Ohře River, its old centre preserves a medieval castle, town fortifications and a distinctive town-hall tower crowned by a stone roof. Between the main square and the walls lies Executioner’s Lane, an unusually narrow passage that has become one of the town’s best-known landmarks.",
    "support": "Discover more of the historic centre, castle, fortifications and surrounding area on the Europe Explorer map as coverage grows.",
    "cta": "Explore on the map",
    "storyTitle": "From a riverside market to the town of Charles IV and the Franciscans",
    "story": "Kadaň’s origins reach back at least to the turn of the eleventh and twelfth centuries, when an important market settlement grew beside a ford across the Ohře. In 1186, Prince Bedřich donated the settlement to the Knights Hospitaller, who helped shape its further development. Kadaň later became a free royal town, with a castle, churches and defensive walls. A devastating fire destroyed much of the town in 1362. Charles IV supported its recovery and granted it the right to full self-government. The medieval plan remains visible around the main square, the castle and the surviving line of fortifications. Another remarkable chapter belongs to the Franciscan monastery of the Fourteen Holy Helpers: the Franciscans arrived in 1473, and the new church was completed around the turn of the sixteenth century. Its wall paintings are valuable examples of late Gothic art. Then there is Executioner’s Lane, an exceptionally narrow passage that hints at how closely houses, defensive walls and everyday life once fitted together in medieval Kadaň.",
    "factLabel": "Did you know?",
    "fact": "Executioner’s Lane, linking the main square with the town fortifications, narrows to about 66 centimetres at its tightest point.",
    "imageAlt": "Town-hall tower, historic town hall, town museum and Holy Trinity Column on the main square in Kadaň",
    "back": "Back to Czechia"
  },
  "es": {
    "locale": "es_ES",
    "title": "Kadaň – ciudad real, el Callejón del Verdugo y el monasterio franciscano | Europe Explorer",
    "description": "Descubre Kadaň, una ciudad real medieval junto al Ohře con castillo, murallas, el Callejón del Verdugo y un monasterio franciscano.",
    "kicker": "Una ciudad cuyas murallas medievales siguen contando historias",
    "lead": "Kadaň es una de las ciudades históricas más interesantes del noroeste de Bohemia. Sobre el río Ohře conserva un núcleo medieval con castillo, fortificaciones y una torre del ayuntamiento coronada por un singular remate de piedra. Entre la plaza principal y las murallas se encuentra también el Callejón del Verdugo, un paso extraordinariamente estrecho que se ha convertido en uno de los símbolos de la ciudad.",
    "support": "Descubre más lugares del centro histórico, el castillo, las murallas y los alrededores en el mapa de Europe Explorer, que seguimos ampliando.",
    "cta": "Explorar en el mapa",
    "storyTitle": "De mercado junto al río a ciudad de Carlos IV y los franciscanos",
    "story": "Los orígenes de Kadaň se remontan al menos al cambio entre los siglos XI y XII, cuando surgió un importante asentamiento comercial junto a un vado del río Ohře. En 1186, el príncipe Bedřich donó el lugar a la Orden de San Juan, que contribuyó a su desarrollo. Más tarde, Kadaň se convirtió en ciudad real libre y obtuvo castillo, iglesias y murallas. En 1362 un devastador incendio destruyó gran parte de la ciudad. Carlos IV apoyó su reconstrucción y le concedió el derecho a la plena autonomía municipal. El trazado medieval todavía se reconoce en la plaza principal, junto al castillo y a lo largo de las fortificaciones conservadas. Otro capítulo destacado es el monasterio franciscano de los Catorce Santos Auxiliadores: los franciscanos llegaron en 1473 y la nueva iglesia se completó en torno al cambio al siglo XVI. Sus pinturas murales son valiosos testimonios del arte gótico tardío. Y está también el Callejón del Verdugo, un paso extremadamente estrecho que recuerda lo cerca que convivían las casas, las murallas y la vida cotidiana en la Kadaň medieval.",
    "factLabel": "¿Sabías que…?",
    "fact": "El Callejón del Verdugo, que conecta la plaza principal con las murallas, mide unos 66 centímetros en su punto más estrecho.",
    "imageAlt": "Torre del ayuntamiento, edificio histórico, museo municipal y columna de la Santísima Trinidad en la plaza principal de Kadaň",
    "back": "Volver a Chequia"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Kadaň – cité royale, ruelle du Bourreau et monastère franciscain | Europe Explorer",
    "description": "Découvrez Kadaň, une cité royale médiévale sur l’Ohře avec son château, ses remparts, la ruelle du Bourreau et son monastère franciscain.",
    "kicker": "Une ville dont les remparts médiévaux racontent encore l’histoire",
    "lead": "Kadaň compte parmi les villes historiques les plus remarquables du nord-ouest de la Bohême. Au-dessus de l’Ohře, son centre ancien a conservé son château médiéval, ses fortifications et la tour singulière de l’hôtel de ville, coiffée d’un couronnement de pierre. Entre la place principale et les remparts se cache aussi la ruelle du Bourreau, un passage extraordinairement étroit devenu l’un des lieux emblématiques de la ville.",
    "support": "Découvrez d’autres lieux du centre historique, du château, des remparts et des environs sur la carte Europe Explorer, enrichie progressivement.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Du marché sur l’Ohře à la ville de Charles IV et des franciscains",
    "story": "Les origines de Kadaň remontent au moins au tournant des XIe et XIIe siècles, lorsqu’un important marché s’établit près d’un gué sur l’Ohře. En 1186, le prince Bedřich fit don du bourg aux Hospitaliers, qui contribuèrent à son développement. Kadaň devint ensuite une ville royale libre, dotée d’un château, d’églises et de remparts. Un incendie dévastateur détruisit une grande partie de la ville en 1362. Charles IV soutint sa reconstruction et lui accorda le droit à une pleine autonomie municipale. Le plan médiéval reste lisible autour de la place principale, du château et des fortifications conservées. Le monastère franciscain des Quatorze Saints Auxiliateurs constitue un autre chapitre remarquable : les franciscains arrivèrent en 1473 et la nouvelle église fut achevée au tournant du XVIe siècle. Ses peintures murales comptent parmi les précieux témoignages de l’art gothique tardif. Enfin, la ruelle du Bourreau, passage exceptionnellement étroit, rappelle combien maisons, remparts et vie quotidienne étaient imbriqués dans la Kadaň médiévale.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La ruelle du Bourreau, entre la place principale et les remparts, ne mesure qu’environ 66 centimètres à son endroit le plus étroit.",
    "imageAlt": "Tour de l’hôtel de ville, mairie historique, musée municipal et colonne de la Sainte-Trinité sur la place principale de Kadaň",
    "back": "Retour en Tchéquie"
  },
  "it": {
    "locale": "it_IT",
    "title": "Kadaň – città reale, Vicolo del Boia e monastero francescano | Europe Explorer",
    "description": "Scopri Kadaň, città reale medievale sull’Ohře con castello, mura storiche, il Vicolo del Boia e un monastero francescano.",
    "kicker": "Una città in cui le mura medievali raccontano ancora la loro storia",
    "lead": "Kadaň è una delle città storiche più suggestive della Boemia nord-occidentale. Sopra il fiume Ohře conserva un centro medievale con castello, fortificazioni e una caratteristica torre del municipio sormontata da una copertura in pietra. Tra la piazza principale e le mura si trova anche il Vicolo del Boia, un passaggio eccezionalmente stretto diventato uno dei luoghi simbolo della città.",
    "support": "Scopri altri luoghi del centro storico, del castello, delle fortificazioni e dei dintorni sulla mappa di Europe Explorer, in continuo ampliamento.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Da mercato sul fiume a città di Carlo IV e dei francescani",
    "story": "Le origini di Kadaň risalgono almeno al passaggio tra l’XI e il XII secolo, quando presso un guado sull’Ohře nacque un importante insediamento commerciale. Nel 1186 il principe Bedřich donò il borgo ai Cavalieri Ospitalieri, che contribuirono al suo sviluppo. In seguito Kadaň divenne una città regia libera, dotata di castello, chiese e fortificazioni. Nel 1362 un incendio devastante distrusse gran parte della città. Carlo IV ne sostenne la ricostruzione e le concesse il diritto alla piena autonomia municipale. L’impianto medievale è ancora leggibile intorno alla piazza principale, al castello e lungo le mura conservate. Un altro capitolo importante è il monastero francescano dei Quattordici Santi Ausiliatori: i francescani arrivarono nel 1473 e la nuova chiesa fu completata intorno al passaggio al XVI secolo. I suoi affreschi sono preziose testimonianze dell’arte tardogotica. E poi c’è il Vicolo del Boia, un passaggio estremamente stretto che racconta quanto fossero vicini case, mura difensive e vita quotidiana nella Kadaň medievale.",
    "factLabel": "Lo sapevi?",
    "fact": "Il Vicolo del Boia, che collega la piazza principale alle fortificazioni, misura circa 66 centimetri nel punto più stretto.",
    "imageAlt": "Torre del municipio, municipio storico, museo civico e colonna della Santissima Trinità nella piazza principale di Kadaň",
    "back": "Torna in Cechia"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Kadaň – koninklijke stad, Beulsteeg en Franciscanenklooster | Europe Explorer",
    "description": "Ontdek Kadaň, een middeleeuwse koninklijke stad aan de Ohře met kasteel, stadsmuren, de Beulsteeg en een Franciscanenklooster.",
    "kicker": "Een stad waar middeleeuwse muren hun verhaal blijven vertellen",
    "lead": "Kadaň is een van de meest karaktervolle historische steden in het noordwesten van Bohemen. Boven de rivier de Ohře heeft het oude centrum zijn middeleeuwse kasteel, verdedigingswerken en opvallende stadhuistoren met stenen bekroning behouden. Tussen het marktplein en de stadsmuren ligt ook de Beulsteeg, een uitzonderlijk smalle doorgang die een van de bekendste plekken van de stad is geworden.",
    "support": "Ontdek meer van de historische binnenstad, het kasteel, de vestingwerken en de omgeving op de kaart van Europe Explorer, die geleidelijk wordt uitgebreid.",
    "cta": "Verken op de kaart",
    "storyTitle": "Van marktplaats aan de rivier tot stad van Karel IV en de franciscanen",
    "story": "De oorsprong van Kadaň gaat minstens terug tot de overgang van de elfde naar de twaalfde eeuw, toen bij een voorde door de Ohře een belangrijke handelsnederzetting ontstond. In 1186 schonk prins Bedřich de plaats aan de Johannieterorde, die bijdroeg aan de verdere ontwikkeling. Later werd Kadaň een vrije koninklijke stad met een kasteel, kerken en stadsmuren. In 1362 verwoestte een grote brand een groot deel van de stad. Karel IV steunde het herstel en verleende Kadaň volledige stedelijke zelfbestuurrechten. De middeleeuwse plattegrond is nog herkenbaar rond het marktplein, het kasteel en de bewaard gebleven verdedigingswerken. Een bijzonder hoofdstuk vormt het Franciscanenklooster van de Veertien Heilige Helpers: de franciscanen arriveerden in 1473 en de nieuwe kerk werd rond de overgang naar de zestiende eeuw voltooid. De muurschilderingen behoren tot de waardevolle getuigenissen van de laatgotische kunst. En dan is er de Beulsteeg, een uitzonderlijk smalle doorgang die laat zien hoe dicht huizen, stadsmuren en het dagelijks leven in het middeleeuwse Kadaň op elkaar waren betrokken.",
    "factLabel": "Wist je dat?",
    "fact": "De Beulsteeg, tussen het marktplein en de stadsmuren, is op het smalste punt ongeveer 66 centimeter breed.",
    "imageAlt": "Stadhuistoren, historisch stadhuis, stadsmuseum en de Heilige Drievuldigheidszuil op het marktplein van Kadaň",
    "back": "Terug naar Tsjechië"
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = SUPPORTED.includes(String(params.lang || '').toLowerCase()) ? String(params.lang).toLowerCase() : null
  if (!lang) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const region = regionRegistry.regions.find(item => item.id === 'cz-north-bohemia')
  const regionIsLinkable = region && region.record_status === 'active' &&
    ['source_implemented', 'published'].includes(region.publication_status) &&
    region.source_file && region.route && region.supported_languages.includes(lang)
  const regionUrl = regionIsLinkable ? SITE + '/' + lang + region.route : null
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
    ...(regionIsLinkable ? [{ '@type': 'ListItem', position: 2, name: REGION[lang], item: regionUrl }] : []),
    { '@type': 'ListItem', position: regionIsLinkable ? 3 : 2, name: 'Kadaň', item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Kadaň', alternateName: ['Kaaden'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Ústecký kraj, Czechia' }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:48px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:0 0 28px;color:#879aa8;font:11px 'DM Mono',monospace}.crumb a{color:#e4ad73;text-decoration:none;border-bottom:1px solid #e4ad7366;padding-bottom:2px}.crumb a:hover{text-decoration:underline}.crumb [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#f2a65a;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:24px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span>${regionIsLinkable ? '<a href="/' + lang + region.route + '">' + escapeHtml(REGION[lang]) + '</a><span aria-hidden="true">›</span>' : ''}<span aria-current="page">Kadaň</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Kadaň</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="819" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
