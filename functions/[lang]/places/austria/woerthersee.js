import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/woerthersee'
const DESTINATION_ID = 'at-woerthersee'
const CENTER = { lat: '46.625', lon: '14.15278', zoom: '12' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const COUNTRY = { cs: 'Rakousko', de: 'Österreich', en: 'Austria', es: 'Austria', fr: 'Autriche', it: 'Austria', nl: 'Oostenrijk' }
const REGION = { cs: 'Korutany', de: 'Kärnten', en: 'Carinthia', es: 'Carintia', fr: 'Carinthie', it: 'Carinzia', nl: 'Karinthië' }
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/c/cb/Blick_zum_Gebirge_der_Karawanken_und_W%C3%B6rthersee%2C_K%C3%A4rnten.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Blick_zum_Gebirge_der_Karawanken_und_W%C3%B6rthersee%2C_K%C3%A4rnten.jpg',
  author: 'Naturpuur',
  license: 'CC BY 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/deed.en',
  width: 1500,
  height: 878
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "name": "Wörthersee",
    "title": "Wörthersee – korutanské jezero a jeho letoviska | Europe Explorer",
    "description": "Objevte Wörthersee v Korutanech: tyrkysové jezero, letoviska Velden a Pörtschach, promenády, historické vily a poutní Maria Wörth.",
    "kicker": "Korutanské jezero mezi letní elegancí a alpskou krajinou",
    "lead": "Mezi Klagenfurtem a Veldenem se rozprostírá Wörthersee, jedno z nejznámějších korutanských jezer. Tyrkysová voda, historická letoviska a jižní břeh s poloostrovem Maria Wörth vytvářejí krajinu, která spojuje koupání, kulturu i odpočinek.",
    "support": "Prohlédněte si celé jezero, jeho letoviska, pobřežní krajinu i okolní destinace na mapě Europe Explorer.",
    "cta": "Objevte Wörthersee na mapě",
    "storyTitle": "Jezero, které přitahovalo letní hosty i skladatele",
    "story": "Wörthersee leží v Korutanech mezi Klagenfurtem na východě a Veldenem na západě. Jeho protáhlá hladina měří asi 16,5 kilometru, zabírá 19,39 km² a v nejhlubším místě dosahuje 85,2 metru. Tyrkysový odstín vody souvisí s obsahem uhličitanu vápenatého, hloubkou a rozptylem světla. Severní břeh lemují letoviska Pörtschach a Velden s promenádami, vilami Belle Époque a tradičními koupališti; na jižním poloostrově leží poutní Maria Wörth. Rozvoj rekreace urychlilo železniční spojení Klagenfurtu s Villachem otevřené roku 1864. Na přelomu 19. a 20. století sem za letním pobytem přijížděli Johannes Brahms, Gustav Mahler i Alban Berg. Jezero tak spojuje přírodní krajinu, hudební dědictví a kulturu korutanských letovisek.",
    "factLabel": "Věděli jste, že…?",
    "fact": "Wörthersee má rozlohu přibližně 19,39 km² a jeho letní voda může dosahovat až 27 °C.",
    "imageAlt": "Pohled přes jezero Wörthersee na letovisko a horský masiv Karavanek.",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_AT",
    "name": "Wörthersee",
    "title": "Wörthersee – Kärntens See und seine Ferienorte | Europe Explorer",
    "description": "Entdecken Sie den Wörthersee in Kärnten: türkisblaues Wasser, Velden und Pörtschach, historische Villen, Promenaden und Maria Wörth.",
    "kicker": "Kärntens See zwischen Sommerfrische und Alpenlandschaft",
    "lead": "Zwischen Klagenfurt und Velden erstreckt sich der Wörthersee, einer der bekanntesten Seen Kärntens. Türkisblaues Wasser, traditionsreiche Ferienorte und die Halbinsel Maria Wörth verbinden Badeurlaub, Kultur und südliches Lebensgefühl.",
    "support": "Entdecken Sie den See, seine Ferienorte, Uferlandschaften und die Umgebung auf der Karte von Europe Explorer.",
    "cta": "Wörthersee auf der Karte entdecken",
    "storyTitle": "Ein See, der Sommergäste und Komponisten anzog",
    "story": "Der Wörthersee liegt in Kärnten zwischen Klagenfurt im Osten und Velden im Westen. Seine Wasserfläche ist rund 16,5 Kilometer lang, umfasst 19,39 Quadratkilometer und erreicht 85,2 Meter Tiefe. Die türkisblaue Farbe entsteht durch den Kalkgehalt des Wassers und die Streuung des Lichts. Am Nordufer prägen Pörtschach und Velden mit Promenaden, Villen der Belle Époque und Strandbädern das Bild; auf einer Halbinsel im Süden liegt Maria Wörth. Die touristische Entwicklung erhielt mit der 1864 eröffneten Bahnverbindung zwischen Klagenfurt und Villach neuen Schwung. Um 1900 verbrachten auch Johannes Brahms, Gustav Mahler und Alban Berg ihre Sommer in der Region. So verbindet der See eine markante Landschaft mit Musikgeschichte und der Kultur der Kärntner Sommerfrische.",
    "factLabel": "Schon gewusst?",
    "fact": "Der Wörthersee ist rund 19,39 Quadratkilometer groß; im Sommer kann das Wasser bis zu 27 °C erreichen.",
    "imageAlt": "Blick über den Wörthersee auf den Ferienort und die Karawanken.",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_AT",
    "name": "Lake Wörthersee",
    "title": "Lake Wörthersee – Carinthia’s lake resorts and shoreline | Europe Explorer",
    "description": "Explore Lake Wörthersee in Carinthia: turquoise water, Velden and Pörtschach, historic villas, lakeside promenades and Maria Wörth.",
    "kicker": "Carinthia’s lake between summer elegance and Alpine scenery",
    "lead": "Between Klagenfurt and Velden lies Lake Wörthersee, one of Carinthia’s best-known lakes. Turquoise water, historic resorts and the Maria Wörth peninsula bring together swimming, culture and the relaxed southern atmosphere.",
    "support": "Explore the lake, its resorts, shoreline landscapes and nearby destinations on the Europe Explorer map.",
    "cta": "Explore Lake Wörthersee on the map",
    "storyTitle": "A lake that drew summer visitors and composers",
    "story": "Lake Wörthersee lies in Carinthia, between Klagenfurt at its eastern end and Velden in the west. It is about 16.5 kilometres long, covers 19.39 square kilometres and reaches a maximum depth of 85.2 metres. Its turquoise colour comes from the water’s calcium carbonate content and the way light is scattered. On the northern shore, Pörtschach and Velden are known for their promenades, Belle Époque villas and traditional lidos; Maria Wörth occupies a peninsula in the south. Tourism gained momentum after the railway between Klagenfurt and Villach opened in 1864. Around 1900, composers Johannes Brahms, Gustav Mahler and Alban Berg also spent summers in the region. Wörthersee brings together a distinctive lake landscape, musical heritage and the enduring tradition of Carinthian summer retreats.",
    "factLabel": "Did you know?",
    "fact": "Lake Wörthersee covers about 19.39 square kilometres, and summer water temperatures can reach 27 °C.",
    "imageAlt": "View across Lake Wörthersee towards the lakeside resort and the Karawanks.",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_AT",
    "name": "Lago Wörthersee",
    "title": "Lago Wörthersee – balnearios y paisajes de Carintia | Europe Explorer",
    "description": "Descubra el lago Wörthersee en Carintia: aguas turquesas, Velden y Pörtschach, villas históricas, paseos y Maria Wörth.",
    "kicker": "El lago de Carintia entre elegancia estival y paisaje alpino",
    "lead": "Entre Klagenfurt y Velden se extiende el Wörthersee, uno de los lagos más conocidos de Carintia. Sus aguas turquesas, los balnearios históricos y la península de Maria Wörth reúnen baño, cultura y ambiente meridional.",
    "support": "Explore el lago, sus localidades vacacionales, las orillas y los destinos cercanos en el mapa de Europe Explorer.",
    "cta": "Explorar el Wörthersee en el mapa",
    "storyTitle": "Un lago que atrajo a visitantes estivales y compositores",
    "story": "El Wörthersee se encuentra en Carintia, entre Klagenfurt, al este, y Velden, al oeste. Este lago alargado mide unos 16,5 kilómetros, ocupa 19,39 km² y alcanza una profundidad máxima de 85,2 metros. Su tono turquesa se debe al carbonato cálcico del agua y a la dispersión de la luz. En la orilla norte, Pörtschach y Velden destacan por sus paseos junto al agua, villas de la Belle Époque y balnearios históricos; Maria Wörth ocupa una península al sur. El turismo ganó impulso tras la apertura, en 1864, del ferrocarril entre Klagenfurt y Villach. A finales del siglo XIX y comienzos del XX, compositores como Johannes Brahms, Gustav Mahler y Alban Berg también pasaron aquí sus veranos. El lago reúne paisaje, memoria musical y la tradición carintia de las vacaciones estivales.",
    "factLabel": "¿Sabía que…?",
    "fact": "El Wörthersee ocupa unos 19,39 km² y el agua puede alcanzar los 27 °C en verano.",
    "imageAlt": "Vista del lago Wörthersee hacia el balneario y los montes Karawanken.",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_AT",
    "name": "Lac Wörthersee",
    "title": "Lac Wörthersee – stations balnéaires de Carinthie | Europe Explorer",
    "description": "Découvrez le lac Wörthersee en Carinthie : eaux turquoise, Velden et Pörtschach, villas historiques, promenades et Maria Wörth.",
    "kicker": "Le lac carinthien entre villégiature et paysages alpins",
    "lead": "Entre Klagenfurt et Velden s’étend le Wörthersee, l’un des lacs les plus connus de Carinthie. Ses eaux turquoise, ses stations balnéaires historiques et la presqu’île de Maria Wörth associent baignade, culture et douceur méridionale.",
    "support": "Explorez le lac, ses stations, ses rives et les destinations voisines sur la carte Europe Explorer.",
    "cta": "Explorer le Wörthersee sur la carte",
    "storyTitle": "Un lac qui séduisit estivants et compositeurs",
    "story": "Le Wörthersee se trouve en Carinthie, entre Klagenfurt à l’est et Velden à l’ouest. Ce lac mesure environ 16,5 kilomètres, couvre 19,39 km² et atteint 85,2 mètres de profondeur. Sa couleur turquoise s’explique par la teneur de l’eau en carbonate de calcium et la diffusion de la lumière. Sur la rive nord, Pörtschach et Velden sont connues pour leurs promenades, leurs villas de la Belle Époque et leurs plages ; Maria Wörth occupe une presqu’île au sud. Le tourisme prit son essor après l’ouverture, en 1864, de la ligne ferroviaire entre Klagenfurt et Villach. Au tournant du XXe siècle, Johannes Brahms, Gustav Mahler et Alban Berg séjournaient eux aussi dans la région en été. Le lac associe paysage, héritage musical et tradition carinthienne de la villégiature.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le Wörthersee couvre environ 19,39 km² et son eau peut atteindre 27 °C en été.",
    "imageAlt": "Vue sur le lac Wörthersee, la station balnéaire et les montagnes des Karawanken.",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_AT",
    "name": "Lago Wörthersee",
    "title": "Lago Wörthersee – località di villeggiatura in Carinzia | Europe Explorer",
    "description": "Scoprite il Wörthersee in Carinzia: acque turchesi, Velden e Pörtschach, ville storiche, passeggiate sul lago e Maria Wörth.",
    "kicker": "Il lago carinziano tra villeggiatura e paesaggi alpini",
    "lead": "Tra Klagenfurt e Velden si apre il Wörthersee, uno dei laghi più noti della Carinzia. Acque turchesi, località storiche e la penisola di Maria Wörth uniscono balneazione, cultura e atmosfera mediterranea.",
    "support": "Esplora il lago, le località, le rive e le destinazioni vicine sulla mappa di Europe Explorer.",
    "cta": "Esplora il Wörthersee sulla mappa",
    "storyTitle": "Un lago che attirò villeggianti e compositori",
    "story": "Il Wörthersee si trova in Carinzia, tra Klagenfurt a est e Velden a ovest. Il lago misura circa 16,5 chilometri, copre 19,39 km² e raggiunge 85,2 metri di profondità. Il caratteristico colore turchese dipende dal carbonato di calcio nell’acqua e dalla diffusione della luce. Sulla sponda settentrionale, Pörtschach e Velden si distinguono per passeggiate lungolago, ville della Belle Époque e stabilimenti balneari; Maria Wörth sorge su una penisola meridionale. Il turismo crebbe dopo l’apertura, nel 1864, della ferrovia tra Klagenfurt e Villach. Tra la fine dell’Ottocento e l’inizio del Novecento la regione accolse Johannes Brahms, Gustav Mahler e Alban Berg per i loro soggiorni estivi. Il lago unisce natura, storia musicale e tradizione carinziana della villeggiatura.",
    "factLabel": "Lo sapevate?",
    "fact": "Il Wörthersee copre circa 19,39 km² e in estate l’acqua può raggiungere i 27 °C.",
    "imageAlt": "Veduta del lago Wörthersee verso la località turistica e le montagne delle Caravanche.",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_AT",
    "name": "Wörthersee",
    "title": "Wörthersee – merenplaatsen en zomercultuur in Karinthië | Europe Explorer",
    "description": "Ontdek de Wörthersee in Karinthië: turquoise water, Velden en Pörtschach, historische villa’s, promenades en Maria Wörth.",
    "kicker": "Het Karintische meer tussen zomerse elegantie en Alpenlandschap",
    "lead": "Tussen Klagenfurt en Velden ligt de Wörthersee, een van de bekendste meren van Karinthië. Turquoise water, historische vakantieplaatsen en het schiereiland Maria Wörth brengen zwemmen, cultuur en een zuidelijke sfeer samen.",
    "support": "Verken het meer, de vakantieplaatsen, oevers en bestemmingen in de omgeving op de kaart van Europe Explorer.",
    "cta": "Ontdek de Wörthersee op de kaart",
    "storyTitle": "Een meer dat zomergasten en componisten aantrok",
    "story": "De Wörthersee ligt in Karinthië, tussen Klagenfurt aan de oostkant en Velden in het westen. Het langgerekte meer is ongeveer 16,5 kilometer lang, beslaat 19,39 km² en is maximaal 85,2 meter diep. De turquoise kleur ontstaat door het calciumcarbonaatgehalte van het water en de verstrooiing van het licht. Aan de noordelijke oever liggen Pörtschach en Velden, met promenades, belle-époquevilla’s en traditionele strandbaden; Maria Wörth ligt op een schiereiland in het zuiden. Het toerisme kreeg een impuls toen in 1864 de spoorlijn tussen Klagenfurt en Villach werd geopend. Rond 1900 brachten ook Johannes Brahms, Gustav Mahler en Alban Berg hun zomers in de streek door. Zo verbindt het meer een bijzonder landschap met muzikaal erfgoed en de lange Karintische traditie van de zomervakantie.",
    "factLabel": "Wist je dat?",
    "fact": "De Wörthersee beslaat ongeveer 19,39 km² en het water kan in de zomer 27 °C bereiken.",
    "imageAlt": "Uitzicht over de Wörthersee naar de badplaats en de Karawanken.",
    "back": "Terug naar Europe Explorer"
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character])
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const region = (regionRegistry.regions || []).find(item => item.id === 'at-kaernten' && item.record_status === 'active' && ['source_implemented', 'published'].includes(item.publication_status) && item.route && item.supported_languages?.includes(lang))
  const regionName = region?.localized_names?.[lang] || REGION[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumbHtml = '<nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span>' + (region ? '<a href="/' + lang + region.route + '">' + escapeHtml(regionName) + '</a>' : '<span>' + escapeHtml(regionName) + '</span>') + '<span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(t.name) + '</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'BodyOfWater', name: t.name, alternateName: ['Wörthersee', 'Wörther See', 'Lake Wörthersee', 'Wörthersee lake region'], description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 46.625, longitude: 14.15278 }, containedInPlace: { '@type': 'AdministrativeArea', name: regionName + ', ' + COUNTRY[lang] }, image: PHOTO.src, sameAs: ['https://www.austria.info/en-us/locations/lake-woerthersee/', 'https://www.woerthersee.com/', PHOTO.filePage] },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + COUNTRY_PATH }, ...(region ? [{ '@type': 'ListItem', position: 2, name: regionName, item: SITE + '/' + lang + region.route }] : []), { '@type': 'ListItem', position: region ? 3 : 2, name: t.name, item: canonical } ] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="' + PHOTO.width + '"><meta property="og:image:height" content="' + PHOTO.height + '"><meta property="og:image:type" content="image/jpeg">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}',
    '.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style></head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero">' + breadcrumbHtml + '<div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.name) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + escapeHtml(mapUrl(lang)) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="' + PHOTO.width + '" height="' + PHOTO.height + '" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}