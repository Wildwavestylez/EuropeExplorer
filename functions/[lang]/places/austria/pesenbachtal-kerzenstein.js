import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/pesenbachtal-kerzenstein'
const DESTINATION_ID = 'at-pesenbachtal-kerzenstein'
// Independent natural destination combining the protected valley and its Kerzenstein landmark; no city parent.
const CENTER = { lat: '48.387778', lon: '14.055000', zoom: '14' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const CITY = {
  "cs": "Pesenbachtal a Kerzenstein",
  "de": "Pesenbachtal und Kerzenstein",
  "en": "Pesenbach Valley and Kerzenstein",
  "es": "Valle del Pesenbach y Kerzenstein",
  "fr": "Vallée du Pesenbach et Kerzenstein",
  "it": "Valle del Pesenbach e Kerzenstein",
  "nl": "Pesenbachtal en Kerzenstein"
}

const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Feldkirchen_ad_Donau_Bad_M%C3%BChllacken_Pesenbachtal_Kerzenstein-9609.jpg/960px-Feldkirchen_ad_Donau_Bad_M%C3%BChllacken_Pesenbachtal_Kerzenstein-9609.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Feldkirchen_ad_Donau_Bad_M%C3%BChllacken_Pesenbachtal_Kerzenstein-9609.jpg",
  "author": "Isiwal",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "Pesenbachtal a Kerzenstein – přírodní rezervace | Europe Explorer",
    "description": "Objevte Pesenbachtal a Kerzenstein v Horním Rakousku: skalní soutěsku, divoký potok, žulové útvary a 12,5 metru vysokou skalní věž.",
    "kicker": "Divoké údolí potoka a skalní svíce Mühlviertelu",
    "lead": "Potok Pesenbach si v žule a rulách vyhloubil úzké údolí s kaskádami, tůněmi a skalními útvary. Jeho symbolem je Kerzenstein, štíhlá věž připomínající svíci.",
    "support": "Prohlédněte si přírodní rezervaci, Kerzenstein i okolní krajinu v interaktivní mapě Europe Exploreru.",
    "cta": "Prozkoumat Pesenbachtal na mapě",
    "storyTitle": "Údolí utvářené vodou a žulou",
    "factLabel": "Věděli jste?",
    "fact": "Kerzenstein je přibližně 12,5 metru vysoká skalní formace a symbol přírodní rezervace.",
    "imageAlt": "Kerzenstein, vysoká skalní věž mezi stromy v přírodní rezervaci Pesenbachtal",
    "visitTitle": "Stezka divokým údolím",
    "visitText": "Klasický okruh Pesenbachtal–Kerzenstein vychází od lesního koupaliště v Bad Mühllacken. Trasa má horský charakter a vyžaduje jistý krok, dobrou kondici a pevnou obuv. V zimě se cesty neudržují; po silném dešti nebo povodni mohou být některé úseky obtížně průchodné. Před cestou ověřte aktuální stav u obce Feldkirchen an der Donau.",
    "officialLabel": "Oficiální informace obce Feldkirchen an der Donau"
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "Pesenbachtal und Kerzenstein – Naturjuwel | Europe Explorer",
    "description": "Entdecken Sie das Pesenbachtal und den Kerzenstein in Oberösterreich: eine wilde Bachschlucht, Granitformationen und den 12,5 Meter hohen Felsen.",
    "kicker": "Eine wilde Bachschlucht und ihr steinernes Wahrzeichen",
    "lead": "Der Pesenbach hat sich tief in das Gestein des Mühlviertels eingeschnitten. Kaskaden, Felsbecken und Granitformationen prägen das Tal; sein Wahrzeichen ist der Kerzenstein.",
    "support": "Entdecken Sie das Naturschutzgebiet, den Kerzenstein und die umliegende Landschaft auf der interaktiven Europe-Explorer-Karte.",
    "cta": "Pesenbachtal auf der Karte entdecken",
    "storyTitle": "Ein Tal aus Wasser, Fels und Wald",
    "factLabel": "Schon gewusst?",
    "fact": "Der Kerzenstein ist eine rund 12,5 Meter hohe Felsformation und das Wahrzeichen des Naturschutzgebiets.",
    "imageAlt": "Der Kerzenstein, eine hohe Felsformation zwischen Bäumen im Naturschutzgebiet Pesenbachtal",
    "visitTitle": "Wandern durch das wilde Tal",
    "visitText": "Die klassische Runde Pesenbachtal–Kerzenstein beginnt beim Waldbad in Bad Mühllacken. Der Weg hat alpinen Charakter und erfordert Trittsicherheit, Kondition und festes Schuhwerk. Im Winter gibt es keinen Räumdienst; nach Starkregen oder Hochwasser können Abschnitte schwer begehbar sein. Informieren Sie sich vorab bei der Gemeinde Feldkirchen an der Donau über den Wegzustand.",
    "officialLabel": "Offizielle Informationen der Gemeinde Feldkirchen an der Donau"
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "Pesenbach Valley and Kerzenstein – nature reserve | Europe Explorer",
    "description": "Discover the Pesenbach Valley and Kerzenstein in Upper Austria: a wild stream gorge, sculpted granite and a 12.5-metre rock pillar.",
    "kicker": "A wild stream valley and its candle-shaped rock",
    "lead": "The Pesenbach has carved a narrow gorge into the rocks of the Mühlviertel. Cascades, pools and granite formations shape the valley, whose landmark is the candle-like Kerzenstein.",
    "support": "Explore the nature reserve, Kerzenstein and the surrounding landscape on the interactive Europe Explorer map.",
    "cta": "Explore the Pesenbach Valley on the map",
    "storyTitle": "A valley shaped by water and granite",
    "factLabel": "Did you know?",
    "fact": "Kerzenstein is a roughly 12.5-metre-high rock formation and the emblem of the nature reserve.",
    "imageAlt": "Kerzenstein, a tall candle-shaped rock formation among trees in the Pesenbachtal nature reserve",
    "visitTitle": "Walking through the wild valley",
    "visitText": "The classic Pesenbachtal–Kerzenstein loop starts at the forest swimming pool in Bad Mühllacken. The trail has an alpine character and requires sure-footedness, stamina and sturdy footwear. There is no winter trail service, and heavy rain or flooding can make sections difficult to pass. Check current trail conditions with the municipality of Feldkirchen an der Donau before setting out.",
    "officialLabel": "Official information from the municipality of Feldkirchen an der Donau"
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Valle del Pesenbach y Kerzenstein – reserva natural | Europe Explorer",
    "description": "Descubre el valle del Pesenbach y Kerzenstein, en Alta Austria: un desfiladero fluvial, formaciones de granito y una roca de 12,5 metros.",
    "kicker": "Un valle salvaje y una roca con forma de vela",
    "lead": "El arroyo Pesenbach ha excavado una garganta entre las rocas del Mühlviertel. Cascadas, pozas y formas graníticas definen el paisaje, presidido por Kerzenstein.",
    "support": "Explora la reserva natural, Kerzenstein y el paisaje circundante en el mapa interactivo de Europe Explorer.",
    "cta": "Explorar el valle del Pesenbach en el mapa",
    "storyTitle": "Un valle modelado por el agua y el granito",
    "factLabel": "¿Sabías que…?",
    "fact": "Kerzenstein es una formación rocosa de unos 12,5 metros y el emblema de la reserva natural.",
    "imageAlt": "Kerzenstein, una alta formación rocosa entre los árboles de la reserva natural Pesenbachtal",
    "visitTitle": "Una ruta por el valle salvaje",
    "visitText": "La ruta clásica Pesenbachtal–Kerzenstein comienza junto a la piscina forestal de Bad Mühllacken. El sendero tiene carácter alpino y requiere buen equilibrio, resistencia y calzado firme. No hay mantenimiento invernal y las lluvias intensas o crecidas pueden dificultar el paso. Antes de salir, consulta el estado de los caminos con el municipio de Feldkirchen an der Donau.",
    "officialLabel": "Información oficial del municipio de Feldkirchen an der Donau"
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "Vallée du Pesenbach et Kerzenstein – réserve naturelle | Europe Explorer",
    "description": "Découvrez la vallée du Pesenbach et le Kerzenstein en Haute-Autriche : gorge sauvage, granite sculpté et rocher de 12,5 mètres.",
    "kicker": "Une vallée sauvage et son rocher en forme de bougie",
    "lead": "Le Pesenbach a creusé une gorge étroite dans les roches du Mühlviertel. Cascades, vasques et formations granitiques composent ce paysage, dominé par le Kerzenstein.",
    "support": "Explorez la réserve naturelle, le Kerzenstein et les paysages environnants sur la carte interactive Europe Explorer.",
    "cta": "Explorer la vallée du Pesenbach sur la carte",
    "storyTitle": "Une vallée façonnée par l’eau et le granite",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le Kerzenstein est une formation rocheuse d’environ 12,5 mètres, emblème de la réserve naturelle.",
    "imageAlt": "Le Kerzenstein, haute formation rocheuse parmi les arbres de la réserve naturelle du Pesenbachtal",
    "visitTitle": "Marcher dans la vallée sauvage",
    "visitText": "La boucle classique Pesenbachtal–Kerzenstein commence près de la piscine forestière de Bad Mühllacken. Le sentier présente un caractère alpin et exige de l’assurance, de l’endurance et de bonnes chaussures. Aucun entretien hivernal n’est assuré ; les fortes pluies et les crues peuvent compliquer le passage. Vérifiez l’état des chemins auprès de la commune de Feldkirchen an der Donau avant le départ.",
    "officialLabel": "Informations officielles de la commune de Feldkirchen an der Donau"
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Valle del Pesenbach e Kerzenstein – riserva naturale | Europe Explorer",
    "description": "Scopri la valle del Pesenbach e il Kerzenstein in Alta Austria: una gola selvaggia, rocce granitiche e una formazione alta 12,5 metri.",
    "kicker": "Una valle selvaggia e la sua roccia a forma di candela",
    "lead": "Il torrente Pesenbach ha scavato una gola tra le rocce del Mühlviertel. Pozze, cascatelle e forme granitiche caratterizzano la valle, dominata dal Kerzenstein.",
    "support": "Esplora la riserva naturale, il Kerzenstein e il paesaggio circostante sulla mappa interattiva di Europe Explorer.",
    "cta": "Esplora la valle del Pesenbach sulla mappa",
    "storyTitle": "Una valle modellata dall’acqua e dal granito",
    "factLabel": "Lo sapevi?",
    "fact": "Il Kerzenstein è una formazione rocciosa alta circa 12,5 metri ed è il simbolo della riserva naturale.",
    "imageAlt": "Il Kerzenstein, alta formazione rocciosa tra gli alberi nella riserva naturale del Pesenbachtal",
    "visitTitle": "Un’escursione nella valle selvaggia",
    "visitText": "Il classico anello Pesenbachtal–Kerzenstein parte dalla piscina nel bosco di Bad Mühllacken. Il sentiero ha carattere alpino e richiede passo sicuro, buona forma fisica e scarpe robuste. In inverno non viene effettuata la manutenzione; piogge intense e piene possono rendere difficili alcuni tratti. Prima di partire, verifica le condizioni del percorso presso il comune di Feldkirchen an der Donau.",
    "officialLabel": "Informazioni ufficiali del comune di Feldkirchen an der Donau"
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "Pesenbachtal en Kerzenstein – natuurreservaat | Europe Explorer",
    "description": "Ontdek het Pesenbachtal en de Kerzenstein in Opper-Oostenrijk: een wilde beekklam, granietformaties en een rotszuil van 12,5 meter.",
    "kicker": "Een wild beekdal en zijn kaarsvormige rots",
    "lead": "De Pesenbach heeft een smalle kloof uitgesleten in het gesteente van het Mühlviertel. Watervallen, poelen en granietvormen bepalen het dal, met de Kerzenstein als herkenningspunt.",
    "support": "Verken het natuurreservaat, de Kerzenstein en het omliggende landschap op de interactieve kaart van Europe Explorer.",
    "cta": "Ontdek het Pesenbachtal op de kaart",
    "storyTitle": "Een dal gevormd door water en graniet",
    "factLabel": "Wist je dat?",
    "fact": "De Kerzenstein is een rotsformatie van ongeveer 12,5 meter hoog en het herkenningsteken van het natuurreservaat.",
    "imageAlt": "De Kerzenstein, een hoge rotsformatie tussen de bomen in het natuurreservaat Pesenbachtal",
    "visitTitle": "Wandelen door het wilde dal",
    "visitText": "De klassieke rondwandeling Pesenbachtal–Kerzenstein begint bij het bosbad in Bad Mühllacken. Het pad heeft een alpien karakter en vraagt tredzekerheid, conditie en stevige schoenen. In de winter is er geen onderhoud; zware regen en hoogwater kunnen delen moeilijk begaanbaar maken. Controleer vóór vertrek de actuele toestand bij de gemeente Feldkirchen an der Donau.",
    "officialLabel": "Officiële informatie van de gemeente Feldkirchen an der Donau"
  }
}

const STORIES = {
  "cs": "Pesenbachtal leží na jižním okraji Českého masivu, kde si potok Pesenbach během dlouhého vývoje vyhloubil úzké údolí v tvrdých horninách Mühlviertelu. Horní Rakousko vyhlásilo zdejší území přírodní rezervací už roku 1963; má rozlohu přibližně 250 hektarů. Voda se prodírá mezi skalami, vytváří tůně, kaskády a malé vodopády. Na svazích se střídají suťová pole, lesy a nápadné žulové útvary. Nejznámějším z nich je Kerzenstein, přibližně 12,5 metru vysoká skalní věž připomínající svíci. Stezka míjí také Modrou soutěsku a Čertovy kotle, prohlubně vymleté vířivou vodou. Krajina je krásná, ale její cesty mají místy horský charakter: vyžadují jistý krok, kondici a pevnou obuv. V zimě se zde stezky neudržují a po vydatných deštích může být průchod obtížnější.",
  "de": "Am Südrand der Böhmischen Masse hat der Pesenbach ein enges Tal in das harte Gestein des Mühlviertels geschnitten. Das Pesenbachtal wurde 1963 zum Naturschutzgebiet erklärt und umfasst rund 250 Hektar. Der Bach zwängt sich zwischen Felsen hindurch und bildet Gumpen, Kaskaden und kleine Wasserfälle. An den Hängen wechseln Blockhalden, naturnahe Wälder und markante Granitformen. Die bekannteste ist der Kerzenstein: eine etwa 12,5 Meter hohe Felsgestalt, deren Silhouette an eine Kerze erinnert. Wanderwege führen auch durch die Blaue Gasse und vorbei an den Teufelsbottichen, runden Auskolkungen im Fels. Der markierte Weg besitzt stellenweise alpinen Charakter; im Winter gibt es keinen Räumdienst.",
  "en": "At the southern edge of the Bohemian Massif, the Pesenbach stream has carved a narrow valley into the hard rocks of the Mühlviertel. The Pesenbachtal became a nature reserve in 1963 and covers around 250 hectares. Water rushes between wooded slopes, forming pools, cascades and small waterfalls. Rocky debris fields and distinctive granite formations punctuate the landscape. Its best-known landmark is the Kerzenstein, a roughly 12.5-metre-high rock pillar shaped like a candle. Walking routes also pass the Blue Alley and the Devil’s Cauldrons, rounded hollows sculpted by swirling water. Much of the marked route has an alpine character and requires sure-footedness, stamina and sturdy footwear. There is no winter trail service.",
  "es": "En el borde meridional del Macizo de Bohemia, el arroyo Pesenbach ha excavado un valle estrecho en las duras rocas del Mühlviertel. El Pesenbachtal fue declarado espacio natural protegido en 1963 y abarca unas 250 hectáreas. El agua se abre paso entre laderas boscosas y forma pozas, pequeñas cascadas y rápidos. En el paisaje aparecen canchales y singulares formaciones graníticas. La más conocida es Kerzenstein, una columna rocosa de unos 12,5 metros cuya silueta recuerda a una vela. Los senderos pasan también por la Blaue Gasse y los Teufelsbottiche, cavidades redondeadas excavadas por remolinos. Buena parte del camino señalizado tiene carácter alpino y exige equilibrio, resistencia y calzado firme. No hay mantenimiento invernal.",
  "fr": "À la lisière sud du massif de Bohême, le Pesenbach a creusé une vallée encaissée dans les roches dures du Mühlviertel. Le Pesenbachtal est une réserve naturelle depuis 1963 et couvre environ 250 hectares. Le ruisseau se faufile entre des versants boisés, formant vasques, cascades et rapides. Des éboulis et des blocs de granite sculptés ponctuent les pentes. La formation la plus célèbre est le Kerzenstein, un pilier rocheux d’environ 12,5 mètres dont la silhouette évoque une bougie. Le sentier passe aussi par la Blaue Gasse et les Teufelsbottiche, des cavités arrondies creusées par les tourbillons. Une grande partie du chemin balisé présente un caractère alpin et exige assurance, endurance et bonnes chaussures. Aucun entretien hivernal n’est assuré.",
  "it": "Al margine meridionale del Massiccio Boemo, il torrente Pesenbach ha scavato una stretta valle nelle rocce dure del Mühlviertel. Il Pesenbachtal è riserva naturale dal 1963 e si estende per circa 250 ettari. L’acqua si fa strada tra pendii boscosi, creando pozze, cascatelle e rapide. Sui versanti affiorano ghiaioni e forme granitiche modellate dall’erosione. La più celebre è il Kerzenstein, una colonna rocciosa alta circa 12,5 metri, dalla sagoma simile a una candela. I sentieri attraversano anche la Blaue Gasse e i Teufelsbottiche, cavità arrotondate scavate dai vortici. Gran parte del sentiero segnalato ha carattere alpino e richiede passo sicuro, buona forma fisica e scarpe robuste. In inverno non viene effettuata la manutenzione.",
  "nl": "Aan de zuidrand van het Bohemer Massief heeft de Pesenbach een smal dal uitgesleten in het harde gesteente van het Mühlviertel. Het Pesenbachtal is sinds 1963 een beschermd natuurgebied en beslaat ongeveer 250 hectare. De beek stroomt tussen steile, beboste hellingen en vormt poelen, stroomversnellingen en kleine watervallen. Op de hellingen liggen rotsvelden en opvallende granietvormen. De bekendste is de Kerzenstein: een rotszuil van ongeveer 12,5 meter hoog die aan een kaars doet denken. Wandelpaden voeren ook langs de Blaue Gasse en de Teufelsbottiche, ronde kommen die door kolkend water zijn uitgesleten. Grote delen van het gemarkeerde pad hebben een alpien karakter en vragen tredzekerheid, conditie en stevige schoenen. In de winter is er geen onderhoud."
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="crumb"><a href="/' + lang + '/places/austria">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + '/places/austria/upper-austria">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(CITY[lang]) + '</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'Landform', name: CITY[lang], alternateName: ['Pesenbachtal', 'Kerzenstein', 'Pesenbach Valley'], description: t.description, url: canonical, image: PHOTO.src, containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, geo: { '@type': 'GeoCoordinates', latitude: 48.387778, longitude: 14.055 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + '/places/austria' },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + '/places/austria/upper-austria' },
      { '@type': 'ListItem', position: 3, name: CITY[lang], item: canonical }
    ] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:42px clamp(24px,8vw,130px);background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.visit{padding:34px clamp(24px,12vw,190px) 48px;background:#142437;border-top:1px solid #293b4c}.visit-inner{max-width:900px;margin:auto}.visit h2{font:700 26px Manrope,sans-serif;color:#f4f1e9}.visit p{color:#b8c5cd;line-height:1.8}.visit a{color:#f1c08d}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:34px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:30px 22px 34px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><p class="kicker">${escapeHtml(t.kicker)}</p><h1>${escapeHtml(CITY[lang])}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang).replace(/&/g, '&amp;')}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="1443" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit"><a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">${PHOTO.author} / Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(STORIES[lang])}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
<section class="visit"><div class="visit-inner"><h2>${escapeHtml(t.visitTitle)}</h2><p>${escapeHtml(t.visitText)}</p><p><a href="https://www.feldkirchen-donau.at/Pesenbachtal_Naturschutzgebiet" target="_blank" rel="noopener noreferrer">${escapeHtml(t.officialLabel)} ↗</a></p></div></section>
${discovery}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">Europe Explorer ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
