import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/bad-kleinkirchheim'
const DESTINATION_ID = 'at-bad-kleinkirchheim'
const CENTER = { lat: '46.813762', lon: '13.792475', zoom: '15' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const COUNTRY = { cs: 'Rakousko', de: 'Österreich', en: 'Austria', es: 'Austria', fr: 'Autriche', it: 'Austria', nl: 'Oostenrijk' }
const REGION = { cs: 'Korutany', de: 'Kärnten', en: 'Carinthia', es: 'Carintia', fr: 'Carinthie', it: 'Carinzia', nl: 'Karinthië' }
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/b/bc/Bkk_st_kathrein.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Bkk_st_kathrein.jpg',
  author: 'Popie',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
  width: 1677,
  height: 1602
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "name": "Bad Kleinkirchheim",
    "title": "Bad Kleinkirchheim – termální prameny a Nockberge v Korutanech | Europe Explorer",
    "description": "Poznejte Bad Kleinkirchheim v Korutanech: historickou kapli nad termálním pramenem, horskou obec v Nockberge a tradici lyžování i lázeňství.",
    "kicker": "Horská obec, kde se potkává termální voda s krajinou Nockberge",
    "lead": "Bad Kleinkirchheim vyrostl v údolí Nockberge kolem starých sídel, horského hospodaření a teplých pramenů. Kaple svaté Kateřiny připomíná lázeňský příběh, který tu začal dávno před moderními termálními domy.",
    "support": "Prozkoumejte historická místa, termální prameny a horskou krajinu Bad Kleinkirchheimu na mapě Europe Exploreru.",
    "cta": "Objevit Bad Kleinkirchheim na mapě",
    "storyTitle": "Pramen, který dal horskému údolí nové jméno",
    "factLabel": "Věděli jste?",
    "fact": "Obec má rozlohu 74,05 km² a leží v nadmořské výšce přibližně 1 087 metrů. Kaple svaté Kateřiny nad termálním pramenem byla postavena roku 1492.",
    "imageAlt": "Kaple svaté Kateřiny v části Bach v Bad Kleinkirchheimu, historická stavba nad termálním pramenem.",
    "back": "Zpět na Europe Explorer",
    "story": "Bad Kleinkirchheim leží v horním údolí Gurktalských Alp, mezi zaoblenými vrcholy Nockberge. V písemných pramenech se objevuje roku 1166 jako „Chirchem“. Po staletí utvářelo zdejší život horské zemědělství a vazby na klášter v Millstattu. Význam získal také teplý pramen v části Bach. Nad ním nechal klášter roku 1492 postavit kapli svaté Kateřiny, která připomíná staré kořeny zdejší lázeňské tradice. Dnešní obec spojuje několik sídel, mimo jiné Kleinkirchheim a Sankt Oswald. V zimě ji proslavily sjezdovky a závody Světového poháru spojené se jménem korutanského lyžaře Franze Klammera. V létě vedou stezky přes horské louky a otevřenou krajinu Nockberge. Bad Kleinkirchheim tak není jen zimním střediskem, ale horskou obcí s příběhem pramenů, práce a života v údolí."
  },
  "de": {
    "locale": "de_AT",
    "name": "Bad Kleinkirchheim",
    "title": "Bad Kleinkirchheim – Thermalquellen und Nockberge in Kärnten | Europe Explorer",
    "description": "Entdecken Sie Bad Kleinkirchheim in Kärnten: die historische Kapelle über der Thermalquelle, die Berggemeinde in den Nockbergen und ihre Ski- und Badetradition.",
    "kicker": "Ein Bergort zwischen Thermalwasser und der Landschaft der Nockberge",
    "lead": "Bad Kleinkirchheim entwickelte sich im Tal der Nockberge aus alten Siedlungen, Berglandwirtschaft und warmen Quellen. Die Kathreinkapelle erzählt von einer Thermengeschichte, die lange vor den modernen Badeanlagen begann.",
    "support": "Entdecken Sie historische Orte, Thermalquellen und die Berglandschaft von Bad Kleinkirchheim auf der Europe-Explorer-Karte.",
    "cta": "Bad Kleinkirchheim auf der Karte entdecken",
    "storyTitle": "Die Quelle, die dem Hochtal eine neue Identität gab",
    "factLabel": "Schon gewusst?",
    "fact": "Die Gemeinde umfasst 74,05 km² und liegt auf etwa 1.087 Metern Seehöhe. Die Kathreinkapelle über der Thermalquelle wurde 1492 errichtet.",
    "imageAlt": "Die Kathreinkapelle im Ortsteil Bach in Bad Kleinkirchheim, ein historisches Bauwerk über einer Thermalquelle.",
    "back": "Zurück zu Europe Explorer",
    "story": "Bad Kleinkirchheim liegt in einem Hochtal der Gurktaler Alpen, umgeben von den runden Gipfeln der Nockberge. 1166 erscheint der Ort erstmals als „Chirchem“. Über Jahrhunderte prägten Berglandwirtschaft und die Verbindung zum Kloster Millstatt den Alltag. Eine warme Quelle im Ortsteil Bach gab dem Tal eine besondere Geschichte: Über ihr ließ das Kloster 1492 die der heiligen Katharina geweihte Kapelle errichten. Sie erinnert an die alten Wurzeln des Thermalwesens. Im Winter machten Skipisten und Weltcuprennen den Ort bekannt; eng verbunden ist dieser Ruf mit dem Kärntner Skirennläufer Franz Klammer. Bad Kleinkirchheim ist mehr als ein Wintersportort: eine Berggemeinde, deren Geschichte von Quellen, Landwirtschaft und dem Leben im Hochtal erzählt."
  },
  "en": {
    "locale": "en_AT",
    "name": "Bad Kleinkirchheim",
    "title": "Bad Kleinkirchheim – thermal springs and the Nockberge in Carinthia | Europe Explorer",
    "description": "Discover Bad Kleinkirchheim in Carinthia: its historic chapel above a thermal spring, mountain village setting in the Nockberge and long spa and skiing traditions.",
    "kicker": "A mountain community shaped by thermal waters and the Nockberge",
    "lead": "Bad Kleinkirchheim grew in a Nockberge valley around old settlements, mountain farming and warm springs. Saint Catherine’s Chapel recalls a spa story that began centuries before the modern thermal resorts.",
    "support": "Explore historic places, thermal springs and the mountain landscape of Bad Kleinkirchheim on the Europe Explorer map.",
    "cta": "Explore Bad Kleinkirchheim on the map",
    "storyTitle": "The spring that shaped a mountain valley",
    "factLabel": "Did you know?",
    "fact": "The municipality covers 74.05 square kilometres and lies at around 1,087 metres above sea level. Saint Catherine’s Chapel above the thermal spring dates to 1492.",
    "imageAlt": "Saint Catherine’s Chapel in the Bach area of Bad Kleinkirchheim, a historic building above a thermal spring.",
    "back": "Back to Europe Explorer",
    "story": "Bad Kleinkirchheim lies in a high valley of the Gurktal Alps, among the rounded peaks of the Nockberge. It appears in written records in 1166 as “Chirchem”. For centuries, mountain farming and ties to Millstatt Abbey shaped local life. A warm spring in Bach added a distinctive chapter: in 1492, the monastery built a chapel dedicated to Saint Catherine above the source. It recalls the old roots of the local thermal tradition. In winter, ski slopes and World Cup races brought fame, closely linked with Carinthian champion Franz Klammer. In warmer months, paths cross alpine pastures and the Nockberge. Bad Kleinkirchheim is more than a winter resort: a mountain community shaped by springs, farming and life in a high valley."
  },
  "es": {
    "locale": "es_AT",
    "name": "Bad Kleinkirchheim",
    "title": "Bad Kleinkirchheim – aguas termales y montañas Nockberge en Carintia | Europe Explorer",
    "description": "Descubra Bad Kleinkirchheim, en Carintia: su capilla histórica sobre un manantial termal, el paisaje de los Nockberge y una larga tradición de esquí y balnearios.",
    "kicker": "Un pueblo alpino entre aguas termales y las montañas Nockberge",
    "lead": "Bad Kleinkirchheim creció en un valle de los Nockberge entre antiguos núcleos rurales, agricultura de montaña y manantiales cálidos. La capilla de santa Catalina recuerda una tradición termal anterior a los balnearios modernos.",
    "support": "Explore los lugares históricos, los manantiales termales y el paisaje montañoso de Bad Kleinkirchheim en el mapa de Europe Explorer.",
    "cta": "Explorar Bad Kleinkirchheim en el mapa",
    "storyTitle": "El manantial que marcó la historia del valle",
    "factLabel": "¿Sabía que…?",
    "fact": "El municipio ocupa 74,05 km² y se encuentra a unos 1.087 metros de altitud. La capilla de santa Catalina, sobre el manantial termal, fue construida en 1492.",
    "imageAlt": "Capilla de santa Catalina en el barrio de Bach, en Bad Kleinkirchheim, edificio histórico sobre un manantial termal.",
    "back": "Volver a Europe Explorer",
    "story": "Bad Kleinkirchheim se encuentra en un valle elevado de los Alpes de Gurktal, entre las cumbres redondeadas de los Nockberge. Aparece en documentos de 1166 con el nombre de «Chirchem». Durante siglos, la agricultura de montaña y los vínculos con la abadía de Millstatt marcaron la vida local. Un manantial cálido en Bach añadió una historia singular: en 1492, el monasterio levantó sobre la fuente una capilla dedicada a santa Catalina. El edificio recuerda las antiguas raíces de la tradición termal. En invierno, las pistas y las pruebas de la Copa del Mundo dieron fama al lugar, asociado al esquiador carintio Franz Klammer. Bad Kleinkirchheim es más que una estación de esquí: una comunidad de montaña ligada a sus fuentes, al trabajo agrícola y a la vida del valle."
  },
  "fr": {
    "locale": "fr_AT",
    "name": "Bad Kleinkirchheim",
    "title": "Bad Kleinkirchheim – sources thermales et Nockberge en Carinthie | Europe Explorer",
    "description": "Découvrez Bad Kleinkirchheim en Carinthie : sa chapelle historique au-dessus d’une source thermale, les montagnes des Nockberge et ses traditions de ski et de bains.",
    "kicker": "Un village alpin façonné par les eaux thermales et les Nockberge",
    "lead": "Bad Kleinkirchheim s’est développé dans une vallée des Nockberge autour de hameaux anciens, de l’agriculture de montagne et de sources chaudes. La chapelle Sainte-Catherine témoigne d’une histoire thermale bien antérieure aux établissements modernes.",
    "support": "Explorez les lieux historiques, les sources thermales et les paysages de montagne de Bad Kleinkirchheim sur la carte Europe Explorer.",
    "cta": "Explorer Bad Kleinkirchheim sur la carte",
    "storyTitle": "La source qui a marqué l’histoire de la vallée",
    "factLabel": "Le saviez-vous ?",
    "fact": "La commune couvre 74,05 km² et se situe à environ 1 087 mètres d’altitude. La chapelle Sainte-Catherine, au-dessus de la source thermale, date de 1492.",
    "imageAlt": "Chapelle Sainte-Catherine dans le quartier de Bach à Bad Kleinkirchheim, édifice historique au-dessus d’une source thermale.",
    "back": "Retour à Europe Explorer",
    "story": "Bad Kleinkirchheim se trouve dans une haute vallée des Alpes de Gurktal, au milieu des sommets arrondis des Nockberge. Le lieu apparaît dans les sources en 1166 sous le nom de « Chirchem ». Pendant des siècles, l’agriculture de montagne et les liens avec l’abbaye de Millstatt ont rythmé la vie locale. Une source chaude dans le hameau de Bach a marqué l’histoire : en 1492, le monastère fit construire au-dessus une chapelle dédiée à sainte Catherine. Elle rappelle l’ancienneté de la tradition thermale. En hiver, les pistes et les épreuves de Coupe du monde ont fait connaître la station, associée au champion carinthien Franz Klammer. Bad Kleinkirchheim est plus qu’une station de ski : une communauté alpine liée aux sources, à l’agriculture et à la vie en altitude."
  },
  "it": {
    "locale": "it_AT",
    "name": "Bad Kleinkirchheim",
    "title": "Bad Kleinkirchheim – terme e Nockberge in Carinzia | Europe Explorer",
    "description": "Scopri Bad Kleinkirchheim in Carinzia: la cappella storica sopra una sorgente termale, il paesaggio dei Nockberge e la tradizione dello sci e delle terme.",
    "kicker": "Un paese alpino tra acque termali e paesaggi dei Nockberge",
    "lead": "Bad Kleinkirchheim è cresciuto in una valle dei Nockberge tra antichi insediamenti, agricoltura di montagna e sorgenti calde. La cappella di santa Caterina racconta una storia termale iniziata molto prima dei moderni stabilimenti.",
    "support": "Esplora i luoghi storici, le sorgenti termali e il paesaggio montano di Bad Kleinkirchheim sulla mappa Europe Explorer.",
    "cta": "Scopri Bad Kleinkirchheim sulla mappa",
    "storyTitle": "La sorgente che ha segnato la storia della valle",
    "factLabel": "Lo sapevi?",
    "fact": "Il comune si estende per 74,05 km² e si trova a circa 1.087 metri di altitudine. La cappella di santa Caterina sopra la sorgente termale risale al 1492.",
    "imageAlt": "Cappella di santa Caterina nella località di Bach a Bad Kleinkirchheim, edificio storico sopra una sorgente termale.",
    "back": "Torna a Europe Explorer",
    "story": "Bad Kleinkirchheim sorge in un’alta valle delle Alpi della Gurktal, tra le cime arrotondate dei Nockberge. Il paese compare nei documenti nel 1166 con il nome di «Chirchem». Per secoli l’agricoltura di montagna e i legami con l’abbazia di Millstatt hanno segnato la vita locale. Una sorgente calda nella frazione di Bach ha lasciato un segno: nel 1492 il monastero fece costruire sopra la fonte una cappella dedicata a santa Caterina. È una testimonianza delle antiche radici della tradizione termale. In inverno piste e gare di Coppa del Mondo hanno reso celebre la località, legata al campione carinziano Franz Klammer. Bad Kleinkirchheim è più di una stazione sciistica: una comunità di montagna legata alle sorgenti, all’agricoltura e alla vita d’alta quota."
  },
  "nl": {
    "locale": "nl_AT",
    "name": "Bad Kleinkirchheim",
    "title": "Bad Kleinkirchheim – thermale bronnen en de Nockberge in Karinthië | Europe Explorer",
    "description": "Ontdek Bad Kleinkirchheim in Karinthië: de historische kapel boven een thermale bron, het berglandschap van de Nockberge en de tradities van skiën en kuuroorden.",
    "kicker": "Een berggemeenschap tussen warmwaterbronnen en de Nockberge",
    "lead": "Bad Kleinkirchheim groeide in een dal van de Nockberge rond oude nederzettingen, berglandbouw en warme bronnen. De Sint-Catharinakapel vertelt een kuurverhaal dat eeuwen ouder is dan de moderne thermen.",
    "support": "Ontdek historische plekken, thermale bronnen en het berglandschap van Bad Kleinkirchheim op de kaart van Europe Explorer.",
    "cta": "Ontdek Bad Kleinkirchheim op de kaart",
    "storyTitle": "De bron die het bergdal zijn karakter gaf",
    "factLabel": "Wist je dat?",
    "fact": "De gemeente beslaat 74,05 km² en ligt op ongeveer 1.087 meter hoogte. De Sint-Catharinakapel boven de thermale bron werd in 1492 gebouwd.",
    "imageAlt": "De Sint-Catharinakapel in het gehucht Bach in Bad Kleinkirchheim, een historisch gebouw boven een thermale bron.",
    "back": "Terug naar Europe Explorer",
    "story": "Bad Kleinkirchheim ligt in een hooggelegen dal van de Gurktaler Alpen, tussen de afgeronde toppen van de Nockberge. De plaats wordt in 1166 voor het eerst vermeld als ‘Chirchem’. Eeuwenlang bepaalden berglandbouw en de banden met de abdij van Millstatt het leven in het dal. Een warme bron in Bach gaf de plaats een bijzonder verhaal: boven de bron liet het klooster in 1492 een aan Sint-Catharina gewijde kapel bouwen. Die herinnert aan de oude wortels van de kuurtraditie. In de winter maakten skipistes en wereldbekerwedstrijden de plaats bekend, mede dankzij de Karinthische skiër Franz Klammer. Bad Kleinkirchheim is meer dan een wintersportplaats: een berggemeenschap met een geschiedenis van bronnen, landbouw en leven in het hoogdal."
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
    { '@context': 'https://schema.org', '@type': 'City', name: t.name, alternateName: ['Gemeinde Bad Kleinkirchheim', 'Kleinkirchheim', 'Sankt Oswald', 'Bad Kleinkirchheim, Carinthia'], description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: Number(CENTER.lat), longitude: Number(CENTER.lon) }, containedInPlace: { '@type': 'AdministrativeArea', name: regionName + ', ' + COUNTRY[lang] }, image: PHOTO.src, sameAs: ['https://bad-kleinkirchheim.gv.at/unser-bad-kleinkirchheim/ueber-die-gemeinde', 'https://www.visitcarinthia.at/destinations/places/bad-kleinkirchheim/', PHOTO.filePage] },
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
