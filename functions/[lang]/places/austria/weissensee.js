import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/weissensee'
const DESTINATION_ID = 'at-weissensee'
const CENTER = { lat: '46.71795', lon: '13.29024', zoom: '14' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const COUNTRY = { cs: 'Rakousko', de: 'Österreich', en: 'Austria', es: 'Austria', fr: 'Autriche', it: 'Austria', nl: 'Oostenrijk' }
const REGION = { cs: 'Korutany', de: 'Kärnten', en: 'Carinthia', es: 'Carintia', fr: 'Carinthie', it: 'Carinzia', nl: 'Karinthië' }
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Aerial_image_of_Wei%C3%9Fensee%2C_Carinthia_%28view_from_the_southeast%29.jpg/1280px-Aerial_image_of_Wei%C3%9Fensee%2C_Carinthia_%28view_from_the_southeast%29.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Aerial_image_of_Wei%C3%9Fensee%2C_Carinthia_%28view_from_the_southeast%29.jpg",
  "author": "Carsten Steger",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 1280,
  "height": 877
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "name": "Weißensee",
    "title": "Weißensee – obec, alpské jezero a přírodní park v Korutanech | Europe Explorer",
    "description": "Poznejte Weißensee v Korutanech: obec u jezera v nadmořské výšce 930 metrů, přírodní park a krajinu s převážně nezastavěnými břehy.",
    "kicker": "Alpská obec mezi průzračným jezerem a chráněnou krajinou",
    "lead": "Weißensee spojuje horskou obec Techendorf s jezerem, jehož většina břehů zůstává volná a přírodní. Vysoko v Gailtalských Alpách tu ochrana krajiny utváří každodenní život i cestování.",
    "support": "Prozkoumejte Techendorf, jezero Weißensee a okolní alpskou krajinu na mapě Europe Exploreru.",
    "cta": "Objevit Weißensee na mapě",
    "storyTitle": "Obec a jezero, které chrání společnou krajinu",
    "factLabel": "Věděli jste?",
    "fact": "Naturpark Weißensee byl vyhlášen Korutany 9. května 2006. Jeho území zahrnuje přibližně 7 640 hektarů chráněné krajiny.",
    "imageAlt": "Letecký pohled na dlouhé jezero Weißensee zasazené mezi zalesněné alpské svahy.",
    "back": "Zpět na Europe Explorer",
    "story": "Weißensee je jméno obce i jezera, které jí dalo tvář. Hlavní sídlo Techendorf leží na západním konci vodní plochy, přibližně 930 metrů nad mořem, mezi zalesněnými svahy Gailtalských Alp. Jezero měří asi 11,7 kilometru, dosahuje hloubky 99 metrů a jeho 23 kilometrů břehů zůstává zhruba ze dvou třetin nezastavěných. Ochrana krajiny je základem zdejšího Naturparku, vyhlášeného Korutany v roce 2006. Podél jezera nevede souvislá silnice; některé úseky jsou dostupné pěšky, na kole nebo lodí. Techendorf spojuje obě strany mostem a tvoří přirozené centrum obce. V létě láká průzračná voda a horské stezky, v zimě se za vhodných podmínek hladina mění v přírodní ledovou plochu. Weißensee tak spojuje živé sídlo s chráněnou alpskou krajinou."
  },
  "de": {
    "locale": "de_AT",
    "name": "Weißensee",
    "title": "Weißensee – Gemeinde, Alpensee und Naturpark in Kärnten | Europe Explorer",
    "description": "Entdecken Sie Weißensee in Kärnten: die Gemeinde am 930 Meter hoch gelegenen Alpensee, den Naturpark und seine weitgehend unverbauten Ufer.",
    "kicker": "Eine alpine Gemeinde zwischen klarem See und geschützter Landschaft",
    "lead": "Weißensee verbindet den Hauptort Techendorf mit einem See, dessen Ufer größtenteils naturbelassen geblieben sind. In den Gailtaler Alpen prägt der Schutz der Landschaft den Alltag und das Reisen.",
    "support": "Entdecken Sie Techendorf, den Weißensee und die alpine Umgebung auf der Europe-Explorer-Karte.",
    "cta": "Weißensee auf der Karte entdecken",
    "storyTitle": "Gemeinde und See in einer geschützten Landschaft",
    "factLabel": "Schon gewusst?",
    "fact": "Der Naturpark Weißensee wurde am 9. Mai 2006 vom Land Kärnten eingerichtet. Sein Gebiet umfasst rund 7.640 Hektar geschützte Landschaft.",
    "imageAlt": "Luftbild des langgestreckten Weißensees zwischen bewaldeten alpinen Berghängen.",
    "back": "Zurück zu Europe Explorer",
    "story": "Weißensee ist der Name einer Gemeinde und ihres Sees. Hauptort Techendorf liegt am Westende des Sees auf etwa 930 Metern Höhe in den Gailtaler Alpen. Der See ist rund 11,7 Kilometer lang, 99 Meter tief und hat 23 Kilometer Ufer, von denen etwa zwei Drittel unverbaut sind. Diese Landschaft prägt den Naturpark Weißensee, den Kärnten 2006 eingerichtet hat. Eine durchgehende Uferstraße gibt es nicht; manche Abschnitte erreicht man zu Fuß, mit dem Rad oder per Schiff. In Techendorf verbindet eine Brücke beide Ufer und macht den Ort zum Mittelpunkt der Gemeinde. Im Sommer locken klares Wasser und Bergwege, im Winter kann sich der See bei passender Witterung in eine Natureisfläche verwandeln. Weißensee verbindet einen lebendigen Wohnort mit geschützter Alpenlandschaft."
  },
  "en": {
    "locale": "en_AT",
    "name": "Weißensee",
    "title": "Weißensee – Carinthian village, Alpine lake and nature park | Europe Explorer",
    "description": "Discover Weißensee in Carinthia: the municipality beside a lake at 930 metres, its protected nature park and largely undeveloped shores.",
    "kicker": "An Alpine community between clear water and protected landscapes",
    "lead": "Weißensee brings together the village of Techendorf and a lake whose shores have largely remained natural. High in the Gailtal Alps, landscape protection shapes both local life and the visitor experience.",
    "support": "Explore Techendorf, Lake Weißensee and the surrounding Alpine landscape on the Europe Explorer map.",
    "cta": "Explore Weißensee on the map",
    "storyTitle": "A community and a lake within a protected landscape",
    "factLabel": "Did you know?",
    "fact": "The Weißensee Nature Park was designated by the state of Carinthia on 9 May 2006. It covers around 7,640 hectares of protected landscape.",
    "imageAlt": "Aerial view of long Lake Weißensee set among wooded Alpine slopes.",
    "back": "Back to Europe Explorer",
    "story": "Weißensee is both the name of a Carinthian municipality and the lake. Its main village, Techendorf, lies at the lake’s western end, about 930 metres above sea level in the Gailtal Alps. The water stretches for roughly 11.7 kilometres, is 99 metres deep and has 23 kilometres of shoreline, around two-thirds of which remains undeveloped. Carinthia designated the Weißensee Nature Park in 2006. No continuous road follows the shore, so some stretches are reached on foot, by bicycle or by boat. A bridge at Techendorf connects the two sides and makes it the village centre. In summer, clear water and mountain paths draw visitors; in winter, suitable conditions can turn the frozen lake into a natural skating area. Weißensee is a community in a protected Alpine landscape."
  },
  "es": {
    "locale": "es_AT",
    "name": "Weißensee",
    "title": "Weißensee – municipio, lago alpino y parque natural de Carintia | Europe Explorer",
    "description": "Descubra Weißensee, en Carintia: un municipio junto a un lago a 930 metros de altitud, su parque natural y unas orillas mayoritariamente intactas.",
    "kicker": "Una comunidad alpina entre aguas claras y naturaleza protegida",
    "lead": "Weißensee reúne la localidad de Techendorf y un lago cuyas orillas se han conservado en gran parte naturales. En los Alpes del valle del Gail, la protección del paisaje forma parte de la vida cotidiana y de la visita.",
    "support": "Explore Techendorf, el lago Weißensee y el paisaje alpino de los alrededores en el mapa de Europe Explorer.",
    "cta": "Explorar Weißensee en el mapa",
    "storyTitle": "Un municipio y un lago dentro de un paisaje protegido",
    "factLabel": "¿Sabía que…?",
    "fact": "El estado de Carintia declaró el Parque Natural de Weißensee el 9 de mayo de 2006. Abarca unas 7.640 hectáreas de paisaje protegido.",
    "imageAlt": "Vista aérea del alargado lago Weißensee entre laderas alpinas boscosas.",
    "back": "Volver a Europe Explorer",
    "story": "Weißensee es el nombre de un municipio de Carintia y de su lago. Techendorf, su localidad principal, está al oeste del lago, a unos 930 metros de altitud, en los Alpes del valle del Gail. El lago mide unos 11,7 kilómetros, alcanza 99 metros de profundidad y cuenta con 23 kilómetros de orilla, con cerca de dos tercios sin urbanizar. Carintia declaró parque natural este entorno en 2006. No existe una carretera continua junto al agua y algunos tramos se alcanzan a pie, en bicicleta o en barco. En Techendorf, un puente une ambas márgenes y centra el municipio. En verano destacan el agua transparente y los senderos; en invierno, si las condiciones lo permiten, el lago helado se convierte en pista natural. Weißensee une comunidad y paisaje protegido."
  },
  "fr": {
    "locale": "fr_AT",
    "name": "Weißensee",
    "title": "Weißensee – commune, lac alpin et parc naturel de Carinthie | Europe Explorer",
    "description": "Découvrez Weißensee en Carinthie : une commune au bord d’un lac à 930 mètres, son parc naturel et ses rives largement préservées.",
    "kicker": "Une communauté alpine entre eau limpide et nature protégée",
    "lead": "Weißensee associe le village de Techendorf à un lac dont les rives sont restées en grande partie naturelles. Dans les Alpes de la vallée de la Gail, la protection du paysage façonne la vie locale et la découverte du territoire.",
    "support": "Explorez Techendorf, le lac Weißensee et le paysage alpin environnant sur la carte Europe Explorer.",
    "cta": "Explorer Weißensee sur la carte",
    "storyTitle": "Une commune et un lac au cœur d’un paysage protégé",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le Land de Carinthie a créé le parc naturel de Weißensee le 9 mai 2006. Il couvre environ 7 640 hectares de paysage protégé.",
    "imageAlt": "Vue aérienne du long lac Weißensee niché entre des versants alpins boisés.",
    "back": "Retour à Europe Explorer",
    "story": "Weißensee désigne une commune de Carinthie et de son lac. Techendorf, village principal, se trouve à l’ouest du lac, vers 930 mètres d’altitude dans les Alpes de la vallée de la Gail. Le lac s’étire sur environ 11,7 kilomètres, atteint 99 mètres de profondeur et possède 23 kilomètres de rives, dont près des deux tiers restent non bâtis. La préservation de ce paysage est au cœur du parc naturel de Weißensee, créé par la Carinthie en 2006. Aucune route continue ne longe le lac ; certains secteurs se rejoignent à pied, à vélo ou en bateau. À Techendorf, un pont relie les deux rives et en fait le centre communal. L’été attire pour l’eau claire et les sentiers ; l’hiver, le lac gelé peut accueillir le patinage. Weißensee associe communauté vivante et paysage protégé."
  },
  "it": {
    "locale": "it_AT",
    "name": "Weißensee",
    "title": "Weißensee – comune, lago alpino e parco naturale in Carinzia | Europe Explorer",
    "description": "Scopri Weißensee in Carinzia: il comune accanto a un lago a 930 metri, il parco naturale e le rive in gran parte incontaminate.",
    "kicker": "Una comunità alpina tra acque limpide e paesaggio protetto",
    "lead": "Weißensee unisce il centro abitato di Techendorf a un lago le cui rive sono rimaste in gran parte naturali. Nelle Alpi della valle della Gail, la tutela del paesaggio caratterizza la vita locale e l’esperienza dei visitatori.",
    "support": "Esplora Techendorf, il lago Weißensee e il paesaggio alpino circostante sulla mappa di Europe Explorer.",
    "cta": "Esplora Weißensee sulla mappa",
    "storyTitle": "Un comune e un lago in un paesaggio protetto",
    "factLabel": "Lo sapevi?",
    "fact": "Il Land Carinzia ha istituito il Parco Naturale Weißensee il 9 maggio 2006. L’area comprende circa 7.640 ettari di paesaggio protetto.",
    "imageAlt": "Veduta aerea del lungo lago Weißensee tra i versanti alpini ricoperti di boschi.",
    "back": "Torna a Europe Explorer",
    "story": "Weißensee è il nome di un comune della Carinzia e del suo lago. Techendorf, centro principale, sorge a ovest del lago, a circa 930 metri nelle Alpi della valle della Gail. Il lago si estende per circa 11,7 chilometri, raggiunge 99 metri di profondità e presenta 23 chilometri di rive, per circa due terzi prive di edificazioni. La Carinzia ha istituito qui un parco naturale nel 2006. Non esiste una strada continua lungo tutto il perimetro e alcuni tratti si raggiungono a piedi, in bicicletta o in battello. A Techendorf un ponte collega le sponde e ne fa il centro comunale. L’estate offre acqua limpida e sentieri; in inverno il lago ghiacciato può diventare una pista naturale. Weißensee unisce comunità e paesaggio protetto."
  },
  "nl": {
    "locale": "nl_AT",
    "name": "Weißensee",
    "title": "Weißensee – gemeente, bergmeer en natuurpark in Karinthië | Europe Explorer",
    "description": "Ontdek Weißensee in Karinthië: de gemeente bij een bergmeer op 930 meter, het natuurpark en de grotendeels onbebouwde oevers.",
    "kicker": "Een Alpengemeenschap tussen helder water en beschermde natuur",
    "lead": "Weißensee verbindt het dorp Techendorf met een meer waarvan de oevers grotendeels natuurlijk zijn gebleven. Hoog in de Gailtaler Alpen bepaalt landschapsbescherming zowel het dagelijks leven als het bezoek.",
    "support": "Verken Techendorf, de Weißensee en het omliggende Alpenlandschap op de kaart van Europe Explorer.",
    "cta": "Ontdek Weißensee op de kaart",
    "storyTitle": "Een gemeente en een meer in een beschermd landschap",
    "factLabel": "Wist je dat?",
    "fact": "De deelstaat Karinthië riep het Naturpark Weißensee op 9 mei 2006 uit. Het omvat ongeveer 7.640 hectare beschermd landschap.",
    "imageAlt": "Luchtfoto van de langgerekte Weißensee tussen beboste Alpenglooiingen.",
    "back": "Terug naar Europe Explorer",
    "story": "Weißensee is zowel de naam van een gemeente in Karinthië en van het meer. Techendorf, de hoofdplaats, ligt aan de westkant van het meer op ongeveer 930 meter hoogte in de Gailtaler Alpen. Het meer is circa 11,7 kilometer lang, bereikt een diepte van 99 meter en heeft 23 kilometer oever, waarvan ongeveer twee derde onbebouwd is gebleven. Karinthië riep het gebied in 2006 uit tot natuurpark. Er loopt geen doorlopende weg langs de oever; sommige delen zijn te voet, per fiets of per boot bereikbaar. Bij Techendorf verbindt een brug beide oevers en maakt het dorp tot gemeentecentrum. De zomer biedt helder water en bergpaden; in de winter kan het meer een natuurlijke ijsbaan worden. Weißensee verbindt een levende gemeenschap met beschermd Alpenlandschap."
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
    { '@context': 'https://schema.org', '@type': 'TouristDestination', name: t.name, alternateName: ['Gemeinde Weißensee', 'Weißensee lake', 'Naturpark Weißensee', 'Techendorf'], description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: Number(CENTER.lat), longitude: Number(CENTER.lon) }, containedInPlace: { '@type': 'AdministrativeArea', name: regionName + ', ' + COUNTRY[lang] }, image: PHOTO.src, sameAs: ['https://www.kaernten.at/seen/weissensee/', 'https://www.weissensee.com/', 'https://www.naturparke.at/naturpark/kaernten/weissensee/', PHOTO.filePage] },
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
    '<header class="topbar"><a class="brand" href="/"><span class="mark" aria-hidden="true">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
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
