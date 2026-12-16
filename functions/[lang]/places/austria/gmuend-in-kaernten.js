import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/gmuend-in-kaernten'
const DESTINATION_ID = 'at-gmuend-in-kaernten'
const CENTER = { lat: '46.906370', lon: '13.534130', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const COUNTRY = { cs: 'Rakousko', de: 'Österreich', en: 'Austria', es: 'Austria', fr: 'Autriche', it: 'Austria', nl: 'Oostenrijk' }
const REGION = { cs: 'Korutany', de: 'Kärnten', en: 'Carinthia', es: 'Carintia', fr: 'Carinthie', it: 'Carinzia', nl: 'Karinthië' }
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/4/4b/Gm%C3%BCnd_in_K%C3%A4rnten_-_Unteres_Stadttor_%282%29.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Gm%C3%BCnd_in_K%C3%A4rnten_-_Unteres_Stadttor_%282%29.JPG',
  author: 'C.Stadler/Bwag',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 4252,
  height: 2835
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "name": "Gmünd in Kärnten",
    "title": "Gmünd in Kärnten – středověké brány, umění a příběh Porsche | Europe Explorer",
    "description": "Objevte Gmünd v Korutanech: zachované středověké centrum, čtyři historické městské brány, umělecké galerie a místo zrodu Porsche 356.",
    "kicker": "Korutanské město, kde se středověké brány otevírají současnému umění",
    "lead": "Gmünd leží na soutoku řek Malta a Lieser. Jeho staré město si uchovalo středověké uličky a brány, zatímco galerie a ateliéry mu daly pověst korutanské Künstlerstadt.",
    "support": "Prozkoumejte historické centrum, městské brány i další místa Korutan na mapě Europe Exploreru.",
    "cta": "Objevit Gmünd na mapě",
    "storyTitle": "Čtyři brány mezi obchodní historií a novým uměním",
    "factLabel": "Věděli jste?",
    "fact": "V květnu 2025 mělo město 2 566 obyvatel. Radnice leží v nadmořské výšce 741 metrů.",
    "imageAlt": "Dolní městská brána v Gmündu v Korutanech, čtyřpatrová historická věž s průjezdem do starého města.",
    "back": "Zpět na Europe Explorer",
    "story": "Gmünd vyrostl na soutoku řek Malta a Lieser, kudy vedla středověká cesta mezi severní Evropou a Benátkami. První zmínka pochází z roku 1252; roku 1346 získalo město práva a opevnění se čtyřmi branami. Jejich věže dodnes vymezují vstupy do starého jádra s úzkými uličkami a náměstími. Po požáru roku 1504 byly hradby rozšířeny a město znovu vystavěno. Ve 20. století se Gmünd zapsal do dějin automobilismu: v letech 1944–1950 tu působila konstrukční kancelář Ferdinanda Porsche a vznikal model 356, první vůz značky Porsche. Od počátku 90. let se město proměňuje v kulturní centrum s galeriemi, ateliéry a mezinárodními umělci. Historické brány dnes vedou do místa, kde se středověká architektura potkává se současným uměním."
  },
  "de": {
    "locale": "de_AT",
    "name": "Gmünd in Kärnten",
    "title": "Gmünd in Kärnten – mittelalterliche Stadttore, Kunst und Porsche-Geschichte | Europe Explorer",
    "description": "Entdecken Sie Gmünd in Kärnten: eine erhaltene mittelalterliche Altstadt, vier historische Stadttore, Galerien und den Ursprung des Porsche 356.",
    "kicker": "Eine Kärntner Stadt, in der mittelalterliche Tore zur Kunst führen",
    "lead": "Gmünd liegt am Zusammenfluss von Malta und Lieser. Die Altstadt bewahrt mittelalterliche Gassen und Stadttore; Galerien und Ateliers haben ihr den Ruf einer Künstlerstadt verliehen.",
    "support": "Entdecken Sie die Altstadt, historische Stadttore und weitere Orte Kärntens auf der Europe-Explorer-Karte.",
    "cta": "Gmünd auf der Karte entdecken",
    "storyTitle": "Vier Tore zwischen Handelsgeschichte und neuer Kunst",
    "factLabel": "Schon gewusst?",
    "fact": "Im Mai 2025 zählte die Stadt 2.566 Einwohner. Das Rathaus liegt auf 741 Metern Seehöhe.",
    "imageAlt": "Das Untere Stadttor in Gmünd in Kärnten, ein viergeschossiger historischer Torturm mit Durchfahrt zur Altstadt.",
    "back": "Zurück zu Europe Explorer",
    "story": "Gmünd entstand am Zusammenfluss von Malta und Lieser, an einem mittelalterlichen Handelsweg zwischen Nordeuropa und Venedig. Erstmals erwähnt wurde der Ort 1252; 1346 erhielt er Stadtrecht und eine Befestigung mit vier Toren. Deren Türme markieren bis heute die Zugänge zur Altstadt. Nach dem Brand von 1504 wurden die Mauern erweitert und die Stadt wieder aufgebaut. Im 20. Jahrhundert arbeitete Ferdinand Porsches Konstruktionsbüro bei Gmünd; hier entstand der Porsche 356, das erste Fahrzeug der Marke. Seit den frühen 1990er-Jahren entwickelt sich Gmünd zur Künstlerstadt mit Galerien, Ateliers und internationalen Gästen. Die historischen Tore führen heute in einen Ort, an dem mittelalterliche Architektur und zeitgenössische Kunst zusammengehören."
  },
  "en": {
    "locale": "en_AT",
    "name": "Gmünd in Kärnten",
    "title": "Gmünd in Carinthia – medieval gates, art and Porsche heritage | Europe Explorer",
    "description": "Explore Gmünd in Carinthia: a preserved medieval centre, four historic town gates, art galleries and the birthplace story of the Porsche 356.",
    "kicker": "A Carinthian town where medieval gateways open onto contemporary art",
    "lead": "Gmünd stands where the Malta and Lieser rivers meet. Its old lanes and town gates preserve a medieval atmosphere, while galleries and studios have made it Carinthia’s celebrated artists’ town.",
    "support": "Explore the historic centre, town gates and other places in Carinthia on the Europe Explorer map.",
    "cta": "Explore Gmünd on the map",
    "storyTitle": "Four gates between trading history and new art",
    "factLabel": "Did you know?",
    "fact": "The town had 2,566 residents in May 2025. Its town hall stands 741 metres above sea level.",
    "imageAlt": "The Lower Town Gate in Gmünd, Carinthia, a four-storey historic gateway tower leading into the old town.",
    "back": "Back to Europe Explorer",
    "story": "Gmünd grew where the Malta and Lieser rivers meet, on a medieval trading route between northern Europe and Venice. First recorded in 1252, it received town rights in 1346 and was fortified with four gates. Their towers still mark entrances to the old centre. After a major fire in 1504, the walls were extended and the town rebuilt. A remarkable chapter began in the twentieth century: Ferdinand Porsche’s design office worked near Gmünd from 1944 to 1950, and the Porsche 356, the first car to bear the name, was developed here. Since the early 1990s, Gmünd has also grown into a town of art, with galleries, studios and international artists bringing historic buildings to life. Its old gates now open onto a place where medieval heritage and contemporary creativity meet."
  },
  "es": {
    "locale": "es_AT",
    "name": "Gmünd in Kärnten",
    "title": "Gmünd en Carintia – puertas medievales, arte e historia de Porsche | Europe Explorer",
    "description": "Descubra Gmünd, en Carintia: un centro medieval bien conservado, cuatro puertas históricas, galerías de arte y los orígenes del Porsche 356.",
    "kicker": "Una ciudad de Carintia donde las puertas medievales conducen al arte actual",
    "lead": "Gmünd se encuentra en la confluencia de los ríos Malta y Lieser. Sus calles y puertas conservan el ambiente medieval, mientras galerías y talleres le han dado fama como ciudad de artistas.",
    "support": "Explore el casco histórico, las puertas de la ciudad y otros lugares de Carintia en el mapa de Europe Explorer.",
    "cta": "Explorar Gmünd en el mapa",
    "storyTitle": "Cuatro puertas entre el comercio medieval y el arte",
    "factLabel": "¿Sabía que…?",
    "fact": "En mayo de 2025 la ciudad tenía 2.566 habitantes. El ayuntamiento se encuentra a 741 metros de altitud.",
    "imageAlt": "Puerta baja de Gmünd, en Carintia: torre histórica de cuatro plantas con paso hacia el casco antiguo.",
    "back": "Volver a Europe Explorer",
    "story": "Gmünd nació en la confluencia de los ríos Malta y Lieser, en una ruta medieval entre el norte de Europa y Venecia. La primera mención data de 1252; en 1346 obtuvo derechos urbanos y una muralla con cuatro puertas. Sus torres aún señalan el acceso al casco antiguo. Tras el incendio de 1504, la ciudad fue reconstruida. Entre 1944 y 1950, la oficina de diseño de Ferdinand Porsche trabajó cerca de Gmünd y aquí se desarrolló el Porsche 356, primer automóvil de la marca. Desde los años noventa, Gmünd es también una ciudad de arte, con galerías, talleres y artistas internacionales que animan sus edificios históricos. Sus antiguas puertas conducen hoy a un lugar donde patrimonio medieval y creación contemporánea se encuentran."
  },
  "fr": {
    "locale": "fr_AT",
    "name": "Gmünd in Kärnten",
    "title": "Gmünd en Carinthie – portes médiévales, art et histoire Porsche | Europe Explorer",
    "description": "Découvrez Gmünd en Carinthie : un centre médiéval préservé, quatre portes historiques, des galeries et l’histoire des débuts de la Porsche 356.",
    "kicker": "Une ville de Carinthie où les portes médiévales s’ouvrent sur l’art",
    "lead": "Gmünd se trouve au confluent de la Malta et de la Lieser. Ses ruelles et ses portes gardent une atmosphère médiévale, tandis que galeries et ateliers ont fait sa réputation de ville d’artistes.",
    "support": "Explorez le centre historique, les portes de la ville et d’autres lieux de Carinthie sur la carte Europe Explorer.",
    "cta": "Découvrir Gmünd sur la carte",
    "storyTitle": "Quatre portes entre commerce médiéval et création",
    "factLabel": "Le saviez-vous ?",
    "fact": "En mai 2025, la ville comptait 2 566 habitants. La mairie se trouve à 741 mètres d’altitude.",
    "imageAlt": "La porte basse de Gmünd en Carinthie, une tour historique de quatre étages donnant accès à la vieille ville.",
    "back": "Retour à Europe Explorer",
    "story": "Gmünd s’est développée au confluent de la Malta et de la Lieser, sur une route commerciale médiévale entre le nord de l’Europe et Venise. Mentionnée en 1252, la ville reçoit en 1346 ses franchises urbaines et une enceinte à quatre portes. Leurs tours marquent encore les accès au centre ancien. Après l’incendie de 1504, les fortifications furent agrandies et la ville reconstruite. Au XXe siècle, le bureau d’études de Ferdinand Porsche travaille près de Gmünd de 1944 à 1950, où naît la Porsche 356, première voiture de la marque. Depuis le début des années 1990, Gmünd s’affirme aussi comme une ville d’art, avec galeries, ateliers et artistes internationaux. Ses portes historiques ouvrent désormais sur un lieu où patrimoine médiéval et création contemporaine se rencontrent."
  },
  "it": {
    "locale": "it_AT",
    "name": "Gmünd in Kärnten",
    "title": "Gmünd in Carinzia – porte medievali, arte e storia Porsche | Europe Explorer",
    "description": "Scoprite Gmünd in Carinzia: un centro medievale conservato, quattro porte storiche, gallerie d’arte e le origini della Porsche 356.",
    "kicker": "Una città carinziana dove le porte medievali si aprono all’arte",
    "lead": "Gmünd sorge alla confluenza dei fiumi Malta e Lieser. I vicoli e le porte conservano l’atmosfera medievale, mentre gallerie e atelier le hanno dato fama di città degli artisti.",
    "support": "Esplorate il centro storico, le porte cittadine e altri luoghi della Carinzia sulla mappa di Europe Explorer.",
    "cta": "Scoprire Gmünd sulla mappa",
    "storyTitle": "Quattro porte tra storia dei commerci e nuova arte",
    "factLabel": "Lo sapevate?",
    "fact": "Nel maggio 2025 la città contava 2.566 abitanti. Il municipio si trova a 741 metri di altitudine.",
    "imageAlt": "La Porta Inferiore di Gmünd in Carinzia, una torre storica di quattro piani che conduce al centro antico.",
    "back": "Torna a Europe Explorer",
    "story": "Gmünd nacque alla confluenza dei fiumi Malta e Lieser, lungo una via commerciale medievale tra il nord Europa e Venezia. La prima menzione risale al 1252; nel 1346 la città ottenne i diritti urbani e una cinta con quattro porte. Le torri segnano ancora gli ingressi al centro storico. Dopo l’incendio del 1504, le fortificazioni furono ampliate e la città ricostruita. Nel Novecento arrivò una storia inattesa: tra il 1944 e il 1950, vicino a Gmünd operò l’ufficio di progettazione di Ferdinand Porsche e qui nacque la Porsche 356, la prima automobile del marchio. Dai primi anni Novanta Gmünd è anche una città d’arte, con gallerie, atelier e artisti internazionali. Le antiche porte conducono oggi in un luogo dove il patrimonio medievale incontra la creatività contemporanea."
  },
  "nl": {
    "locale": "nl_AT",
    "name": "Gmünd in Kärnten",
    "title": "Gmünd in Karinthië – middeleeuwse poorten, kunst en Porsche-geschiedenis | Europe Explorer",
    "description": "Ontdek Gmünd in Karinthië: een bewaard middeleeuws centrum, vier historische stadspoorten, galerieën en het verhaal achter de Porsche 356.",
    "kicker": "Een Karinthische stad waar middeleeuwse poorten naar kunst leiden",
    "lead": "Gmünd ligt waar de rivieren Malta en Lieser samenkomen. De oude straten en stadspoorten bewaren de middeleeuwse sfeer; galerieën en ateliers maakten de plaats tot een bekende kunststad.",
    "support": "Verken het historische centrum, de stadspoorten en andere plekken in Karinthië op de kaart van Europe Explorer.",
    "cta": "Ontdek Gmünd op de kaart",
    "storyTitle": "Vier poorten tussen handelsverleden en nieuwe kunst",
    "factLabel": "Wist u dat?",
    "fact": "In mei 2025 telde de stad 2.566 inwoners. Het stadhuis ligt op 741 meter boven zeeniveau.",
    "imageAlt": "De Unteres Stadttor in Gmünd in Karinthië, een historische vier verdiepingen hoge poorttoren naar de oude stad.",
    "back": "Terug naar Europe Explorer",
    "story": "Gmünd ontstond waar de rivieren Malta en Lieser samenvloeien, aan een middeleeuwse handelsroute tussen Noord-Europa en Venetië. De plaats wordt genoemd in 1252 en kreeg in 1346 stadsrechten, met een stadsmuur en vier poorten. De torens markeren nog altijd de toegang tot het oude centrum. Na de brand van 1504 werden de verdedigingswerken uitgebreid en de stad herbouwd. In de twintigste eeuw volgde een bijzonder hoofdstuk: van 1944 tot 1950 werkte het constructiebureau van Ferdinand Porsche bij Gmünd en werd hier de Porsche 356 ontwikkeld, de eerste auto van het merk. Sinds de jaren negentig groeit Gmünd ook uit tot een kunststad, met galerieën, ateliers en internationale kunstenaars. De oude poorten leiden zo naar een plek waar middeleeuws erfgoed en hedendaagse kunst samenkomen."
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
    { '@context': 'https://schema.org', '@type': 'City', name: t.name, alternateName: ['Gemeinde Bad Kleinkirchheim', 'Kleinkirchheim', 'Sankt Oswald', 'Bad Kleinkirchheim, Carinthia'], description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: Number(CENTER.lat), longitude: Number(CENTER.lon) }, containedInPlace: { '@type': 'AdministrativeArea', name: regionName + ', ' + COUNTRY[lang] }, image: PHOTO.src, sameAs: ['https://stadtgmuend.at/unser-gmuend-in-kaernten/portrait-der-stadt', 'https://stadtgmuend.at/unser-gmuend-in-kaernten/geschichte-der-stadt', 'https://www.kaernten.at/reiseziele/orte/gmuend/', PHOTO.filePage] },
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
