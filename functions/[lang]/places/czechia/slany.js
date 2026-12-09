import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/slany'
const NAME = 'Slaný'
const CENTER = { lat: '50.230853', lon: '14.086668', zoom: '16' }
const DESTINATION = { lat: 50.230853, lon: 14.086668 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Slan%C3%BD%2C%20radnice%20a%20Martinick%C3%BD%20dv%C5%AFr.jpg?width=1280",
  "filePage": "https://commons.wikimedia.org/wiki/File:Slan%C3%BD,_radnice_a_Martinick%C3%BD_dv%C5%AFr.jpg",
  "author": "Palickap",
  "license": "CC BY 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
}
const COUNTRY = { cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const region = regionRegistry.regions.find(item => item.id === 'cz-central-bohemia')
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Slaný – královské město soli, hvězdy a středověkých bran | Europe Explorer",
    "description": "Poznejte Slaný, královské město pod Slánskou horou. Objevte Velvarskou bránu, kostel sv. Gotharda i příběh slané vody.",
    "kicker": "Královské město pod Slánskou horou",
    "lead": "Slaný vypráví příběh, v němž se potkává legenda o slaném prameni, královská moc Přemyslovců a dramatická kapitola husitských válek. Nad historickým centrem se zvedá čedičová Slánská hora.",
    "support": "Na mapě Europe Exploreru můžete objevovat středověké centrum, městské památky i přírodní dominantu Slánské hory.",
    "cta": "Prozkoumat Slaný na mapě",
    "storyTitle": "Město soli, husitské hvězdy a poslední brány",
    "story": "Jméno Slaného připomíná pověst o slaném prameni pod horou, ale dějiny města stojí na pevnějších základech. Na Slánské hoře je doloženo pravěké osídlení a královské město zde nechal na počátku 14. století založit Václav II., nejpozději roku 1305. Ve středověku se Slaný stalo významným centrem kraje a za husitských válek patřilo mezi pět takzvaných vyvolených měst; hvězda na věži radnice tuto tradici připomíná dodnes. Roku 1425 město dobyla radikální husitská vojska a vypálila je. Tři kamenné kříže v dlažbě Masarykova náměstí připomínají tragické události. Z někdejšího opevnění se zachovala Velvarská brána, jediná ze čtyř městských bran, jejíž pozdně gotická podoba pochází z druhé poloviny 15. století. Nad městem se zvedá Slánská hora, čedičový pozůstatek třetihorní sopečné činnosti a zároveň cenné archeologické území.",
    "factLabel": "Věděli jste?",
    "fact": "Velvarská brána je jedinou dochovanou ze čtyř původních městských bran. Je vysoká 38 metrů a dnes v ní najdete expozici středověkého opevnění.",
    "imageAlt": "Slánská radnice a historický Martinický dvůr na Masarykově náměstí",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Schlan – königliche Stadt des Salzes und der mittelalterlichen Tore | Europe Explorer",
    "description": "Entdecken Sie Slaný (Schlan) unter dem Berg Slánská hora mit dem Velvary-Tor, der St.-Gotthard-Kirche und seiner Hussitengeschichte.",
    "kicker": "Eine Königsstadt am Fuß des Slánská-Berges",
    "lead": "Slaný verbindet die Legende einer salzigen Quelle mit der Geschichte einer böhmischen Königsstadt. Über dem historischen Zentrum erhebt sich der markante Basalthügel Slánská hora.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, ihre Denkmäler und den Naturraum des Slánská-Berges.",
    "cta": "Slaný auf der Karte entdecken",
    "storyTitle": "Salz, der Hussitenstern und das letzte Stadttor",
    "story": "Der Name Slaný geht auf eine Legende über eine salzige Quelle am Bergfuß zurück. Auf dem Slánská hora belegen archäologische Funde eine prähistorische Besiedlung. König Wenzel II. gründete hier zu Beginn des 14. Jahrhunderts, spätestens 1305, eine königliche Stadt. Während der Hussitenkriege gehörte Slaný zu den fünf sogenannten auserwählten Städten; der Stern auf dem Rathausturm erinnert daran. 1425 eroberten radikale Hussiten die Stadt und brannten sie nieder. Drei steinerne Kreuze auf dem Masaryk-Platz erinnern an die Opfer. Von den vier mittelalterlichen Stadttoren blieb nur das Velvary-Tor erhalten. Sein spätgotisches Aussehen stammt aus der zweiten Hälfte des 15. Jahrhunderts. Über der Stadt erhebt sich Slánská hora, ein Basalthügel vulkanischen Ursprungs und eine bedeutende archäologische Fundstätte.",
    "factLabel": "Schon gewusst?",
    "fact": "Das Velvary-Tor ist das einzige erhaltene der vier ursprünglichen Stadttore. Der 38 Meter hohe Turm beherbergt heute eine Ausstellung zur mittelalterlichen Stadtbefestigung.",
    "imageAlt": "Das Rathaus von Slaný und der historische Martinický-Hof am Masaryk-Platz",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Slaný – a royal town of salt, the Hussite star and medieval gates | Europe Explorer",
    "description": "Discover Slaný beneath Slánská hora, a historic royal town with the Velvary Gate, St Gothard Church and a remarkable Hussite past.",
    "kicker": "A royal town beneath Slánská hora",
    "lead": "Slaný brings together a legend of a salt spring, the legacy of the Přemyslid kings and a dramatic chapter of the Hussite wars. The basalt hill of Slánská hora rises above its historic centre.",
    "support": "Explore the medieval centre, historic landmarks and the natural landmark of Slánská hora on the Europe Explorer map.",
    "cta": "Explore Slaný on the map",
    "storyTitle": "Salt, the Hussite star and the town's last gate",
    "story": "Slaný takes its name from a legend about a salty spring beneath the hill. Archaeological finds on Slánská hora point to prehistoric settlement. King Wenceslas II founded a royal town here in the early fourteenth century, no later than 1305. During the Hussite wars, Slaný was one of five so-called chosen towns, a status remembered by the star on the town hall tower. In 1425 radical Hussite forces captured and burned the town. Three stone crosses in Masaryk Square commemorate the victims. Of the four medieval town gates, only the Velvary Gate survives; its late-Gothic form dates from the second half of the fifteenth century. Above the town rises Slánská hora, a basalt hill created by Tertiary volcanic activity and an important archaeological site.",
    "factLabel": "Did you know?",
    "fact": "The 38-metre Velvary Gate is the only surviving one of Slaný's original four town gates. It now houses an exhibition about the medieval fortifications.",
    "imageAlt": "The town hall of Slaný and the historic Martinický Court on Masaryk Square",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Slaný – ciudad real de la sal, la estrella husita y las puertas medievales | Europe Explorer",
    "description": "Descubre Slaný, ciudad histórica bajo Slánská hora, con la puerta de Velvary, la iglesia de San Godardo y su pasado husita.",
    "kicker": "Una ciudad real al pie de Slánská hora",
    "lead": "Slaný reúne la leyenda de un manantial salado, la historia de una ciudad real de Bohemia y un capítulo dramático de las guerras husitas. La colina basáltica de Slánská hora domina su casco histórico.",
    "support": "Explora en el mapa de Europe Explorer el centro medieval, sus monumentos y el entorno natural de Slánská hora.",
    "cta": "Explorar Slaný en el mapa",
    "storyTitle": "La sal, la estrella husita y la última puerta de la ciudad",
    "story": "El nombre de Slaný recuerda una leyenda sobre un manantial salado al pie de la colina. En Slánská hora se han encontrado pruebas de asentamientos prehistóricos. El rey Wenceslao II fundó aquí una ciudad real a comienzos del siglo XIV, como muy tarde en 1305. Durante las guerras husitas, Slaný figuró entre las cinco llamadas ciudades elegidas, condición que recuerda la estrella de la torre del ayuntamiento. En 1425, las fuerzas husitas radicales conquistaron e incendiaron la ciudad. Tres cruces de piedra en la plaza Masaryk conmemoran a las víctimas. De las cuatro antiguas puertas medievales solo se conserva la puerta de Velvary, cuyo aspecto gótico tardío data de la segunda mitad del siglo XV. Sobre la ciudad se alza Slánská hora, una colina de basalto formada por actividad volcánica terciaria y un importante yacimiento arqueológico.",
    "factLabel": "¿Sabías que…?",
    "fact": "La puerta de Velvary, de 38 metros de altura, es la única que se conserva de las cuatro puertas originales de Slaný. Hoy alberga una exposición sobre las fortificaciones medievales.",
    "imageAlt": "El ayuntamiento de Slaný y el histórico patio Martinický en la plaza Masaryk",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Slaný – ville royale du sel, de l’étoile hussite et des portes médiévales | Europe Explorer",
    "description": "Découvrez Slaný, ville royale au pied de Slánská hora, avec la porte de Velvary, l’église Saint-Gothard et son histoire hussite.",
    "kicker": "Une ville royale au pied de Slánská hora",
    "lead": "Slaný associe la légende d’une source salée, l’histoire d’une ville royale de Bohême et un épisode dramatique des guerres hussites. La colline basaltique de Slánská hora domine son centre historique.",
    "support": "Explorez sur la carte Europe Explorer le centre médiéval, les monuments et le paysage naturel de Slánská hora.",
    "cta": "Explorer Slaný sur la carte",
    "storyTitle": "Le sel, l’étoile hussite et la dernière porte de la ville",
    "story": "Le nom de Slaný évoque une légende liée à une source salée au pied de la colline. Des traces d’occupation préhistorique ont été découvertes sur Slánská hora. Le roi Venceslas II y fonda une ville royale au début du XIVe siècle, au plus tard en 1305. Pendant les guerres hussites, Slaný compta parmi les cinq villes dites élues, statut rappelé par l’étoile au sommet de la tour de l’hôtel de ville. En 1425, les forces hussites radicales s’emparèrent de la ville et l’incendièrent. Trois croix de pierre sur la place Masaryk commémorent les victimes. Des quatre anciennes portes médiévales, seule celle de Velvary a survécu. Son aspect gothique tardif date de la seconde moitié du XVe siècle. Au-dessus de la ville se dresse Slánská hora, une colline de basalte issue de l’activité volcanique tertiaire et un important site archéologique.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Haute de 38 mètres, la porte de Velvary est la seule des quatre portes médiévales de Slaný à avoir été conservée. Elle accueille aujourd’hui une exposition sur les fortifications.",
    "imageAlt": "L’hôtel de ville de Slaný et la cour historique Martinický sur la place Masaryk",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Slaný – città reale del sale, della stella hussita e delle porte medievali | Europe Explorer",
    "description": "Scopri Slaný, città reale ai piedi di Slánská hora, con la porta di Velvary, la chiesa di San Gottardo e la storia hussita.",
    "kicker": "Una città reale ai piedi di Slánská hora",
    "lead": "Slaný intreccia la leggenda di una sorgente salata, la storia di una città reale boema e un capitolo drammatico delle guerre hussite. La collina basaltica di Slánská hora domina il centro storico.",
    "support": "Esplora sulla mappa di Europe Explorer il centro medievale, i monumenti e il paesaggio naturale di Slánská hora.",
    "cta": "Esplora Slaný sulla mappa",
    "storyTitle": "Il sale, la stella hussita e l’ultima porta della città",
    "story": "Il nome Slaný richiama una leggenda su una sorgente salata ai piedi della collina. Sulla Slánská hora sono state trovate tracce di insediamenti preistorici. Il re Venceslao II fondò qui una città reale all’inizio del XIV secolo, al più tardi nel 1305. Durante le guerre hussite Slaný fu annoverata tra le cinque cosiddette città elette, un passato ricordato dalla stella sulla torre del municipio. Nel 1425 le forze hussite radicali conquistarono e incendiarono la città. Tre croci di pietra in piazza Masaryk commemorano le vittime. Delle quattro antiche porte medievali è sopravvissuta soltanto quella di Velvary, con il suo aspetto tardogotico della seconda metà del XV secolo. Sopra la città si innalza Slánská hora, una collina basaltica nata dall’attività vulcanica del Terziario e un importante sito archeologico.",
    "factLabel": "Lo sapevi?",
    "fact": "Alta 38 metri, la porta di Velvary è l’unica superstite delle quattro porte originarie di Slaný. Oggi ospita una mostra dedicata alle fortificazioni medievali.",
    "imageAlt": "Il municipio di Slaný e la storica corte Martinický in piazza Masaryk",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Slaný – koninklijke stad van zout, de Hussietenster en middeleeuwse poorten | Europe Explorer",
    "description": "Ontdek Slaný, een historische koningsstad aan de voet van Slánská hora, met de Velvary-poort, de Sint-Gotharduskerk en een bewogen Hussietenverleden.",
    "kicker": "Een koningsstad aan de voet van Slánská hora",
    "lead": "Slaný verbindt de legende van een zoute bron met de geschiedenis van een Boheemse koningsstad en een dramatische episode uit de Hussietenoorlogen. De basaltheuvel Slánská hora torent boven het historische centrum uit.",
    "support": "Ontdek op de kaart van Europe Explorer het middeleeuwse centrum, de monumenten en het natuurgebied rond Slánská hora.",
    "cta": "Ontdek Slaný op de kaart",
    "storyTitle": "Zout, de Hussietenster en de laatste stadspoort",
    "story": "De naam Slaný verwijst naar een legende over een zoute bron aan de voet van de heuvel. Op Slánská hora zijn sporen van prehistorische bewoning gevonden. Koning Wenceslaus II stichtte hier aan het begin van de veertiende eeuw een koninklijke stad, uiterlijk in 1305. Tijdens de Hussietenoorlogen behoorde Slaný tot de vijf zogenoemde uitverkoren steden; de ster op de toren van het stadhuis herinnert daaraan. In 1425 veroverden radicale Hussitische legers de stad en staken haar in brand. Drie stenen kruisen op het Masarykplein herdenken de slachtoffers. Van de vier middeleeuwse stadspoorten is alleen de Velvary-poort bewaard gebleven. Haar laatgotische vorm dateert uit de tweede helft van de vijftiende eeuw. Boven de stad ligt Slánská hora, een basaltheuvel die door vulkanische activiteit in het Tertiair is ontstaan en een belangrijke archeologische vindplaats vormt.",
    "factLabel": "Wist je dat?",
    "fact": "De 38 meter hoge Velvary-poort is de enige overgebleven van de vier oorspronkelijke stadspoorten van Slaný. In de toren is nu een tentoonstelling over de middeleeuwse vestingwerken gevestigd.",
    "imageAlt": "Het stadhuis van Slaný en het historische Martinický-hof aan het Masarykplein",
    "back": "Terug naar Europe Explorer"
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const regionUrl = region?.route ? SITE + '/' + lang + region.route : SITE + '/' + lang + '/places/czechia'
  const regionName = region?.localized_names?.[lang] || 'Central Bohemia'
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
    { '@type': 'ListItem', position: 2, name: regionName, item: regionUrl },
    { '@type': 'ListItem', position: 3, name: NAME, item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Slany', 'Schlan', 'Slaný u Kladna'], description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: DESTINATION.lat, longitude: DESTINATION.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const discoveryHtml = await destinationDiscoveryHtml(lang, 'cz-slany')
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:secure_url" content="' + PHOTO.src + '"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="960">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}',
    '.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style>', '</head>', '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER / DISCOVER</span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + (region?.route || '/places/czechia/central-bohemia') + '">' + escapeHtml(regionName) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + NAME + '</span></nav>',
    '<div class="hero-grid"><div class="copy"><div class="kicker">' + escapeHtml(t.kicker) + '</div><h1>' + NAME + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="960" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discoveryHtml, '</main>', '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
