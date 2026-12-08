import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/tyn-nad-vltavou'
const NAME = 'Týn nad Vltavou'
// The map frame targets Náměstí Míru and includes St James's Church and the Vltava riverfront.
const CENTER = { lat: '49.2231932', lon: '14.4212106', zoom: '16' }
const DESTINATION = { lat: 49.2231932, lon: 14.4212106 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/T%C3%BDn_nad_Vltavou_-_kostel_p%C5%99es_%C5%99eku.jpg?width=1280',
  filePage: 'https://commons.wikimedia.org/wiki/File:T%C3%BDn_nad_Vltavou_-_kostel_p%C5%99es_%C5%99eku.jpg',
  author: 'Jitka Erbenová (Czeva)',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}
const COUNTRY = { cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const region = regionRegistry.regions.find(item => item.id === 'cz-south-bohemia')
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Týn nad Vltavou – kostel sv. Jakuba, Vltava a živá divadelní tradice | Europe Explorer",
    "description": "Objevte Týn nad Vltavou: historické město na řece, kostel sv. Jakuba, někdejší solný obchod, vorařství, podzemní chodby i otáčivé hlediště.",
    "kicker": "Jihočeské město, kde se potkává řeka, obchod a divadlo",
    "lead": "Týn nad Vltavou vyrostl na obou březích řeky, která po staletí spojovala jižní Čechy s dalšími částmi země. Nad hladinou se zvedá kostel sv. Jakuba a pod náměstím se skrývá síť historických chodeb.",
    "support": "Prozkoumejte na mapě Europe Exploreru historické náměstí, kostel, říční nábřeží i místa spojená s místní kulturou.",
    "cta": "Prozkoumat Týn nad Vltavou na mapě",
    "storyTitle": "Město, kterým proudila sůl, dřevo i příběhy",
    "story": "Týn nad Vltavou patří k nejstarším sídlům jižních Čech. Osada vznikala už v 11. století na území pražského biskupství, kde stávalo opevněné sídlo správce a později hrad. První písemná zpráva z roku 1229 připomíná také dřevěný most přes Vltavu, tehdy jediný na dlouhém úseku mezi Prahou a Českými Budějovicemi. Poloha u řeky přinesla městu významnou obchodní roli: od 16. století se zde skladovala a překládala sůl z gmundenské oblasti a po Vltavě putovalo zboží na lodích i vorech. Vorařství zůstalo součástí života regionu až do počátku 20. století. Nad řekou stojí kostel sv. Jakuba, jehož počátky sahají do druhé poloviny 13. století. Městské muzeum uchovává příběhy vltavínů i loutkářství spojeného s Matějem Kopeckým. A v Bedřichových sadech se od roku 1983 otáčí hlediště, které proměňuje letní večery v divadlo pod širým nebem.",
    "factLabel": "Věděli jste?",
    "fact": "Týnské otáčivé hlediště vzniklo v roce 1983 v Bedřichových sadech na místě někdejšího hradu. Diváci se při představení otáčejí za dějem v přírodním prostoru.",
    "imageAlt": "Kostel svatého Jakuba v Týně nad Vltavou přes hladinu řeky Vltavy",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Týn nad Vltavou – St.-Jakobus-Kirche, Moldau und lebendige Theatertradition | Europe Explorer",
    "description": "Entdecken Sie Týn nad Vltavou an der Moldau mit der St.-Jakobus-Kirche, Salzhandel, Flößerei, historischen Kellergängen und einer Freilicht-Drehbühne.",
    "kicker": "Eine südböhmische Stadt zwischen Fluss, Handel und Theater",
    "lead": "Týn nad Vltavou entstand an beiden Ufern des Flusses, der Südböhmen seit Jahrhunderten mit anderen Landesteilen verbindet. Über dem Wasser erhebt sich die St.-Jakobus-Kirche; unter dem Platz verbirgt sich ein Netz historischer Gänge.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte den historischen Platz, die Kirche, das Flussufer und Orte der lokalen Kultur.",
    "cta": "Týn nad Vltavou auf der Karte entdecken",
    "storyTitle": "Eine Stadt, durch die Salz, Holz und Geschichten flossen",
    "story": "Týn nad Vltavou zählt zu den ältesten Siedlungen Südböhmens. Der Ort entstand bereits im 11. Jahrhundert auf Besitz des Prager Bistums, zunächst mit einem befestigten Verwaltungssitz und später einer Burg. Die erste schriftliche Erwähnung von 1229 berichtet auch von einer hölzernen Moldaubrücke, damals der einzigen auf dem langen Abschnitt zwischen Prag und České Budějovice. Die Lage am Fluss brachte der Stadt eine wichtige Handelsrolle: Seit dem 16. Jahrhundert wurde hier Salz aus dem Raum Gmunden gelagert und umgeschlagen; Waren reisten auf Schiffen und Flößen weiter. Die Flößerei prägte die Region bis zum Beginn des 20. Jahrhunderts. Über dem Fluss steht die St.-Jakobus-Kirche, deren Ursprünge in die zweite Hälfte des 13. Jahrhunderts reichen. Das Stadtmuseum erzählt von Moldaviten und der Puppenspieltradition um Matěj Kopecký. In den Bedřich-Gärten dreht sich seit 1983 eine Freilichtbühne: Das Publikum folgt dem Geschehen mitten in der Parklandschaft.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Drehbühne von Týn entstand 1983 in den Bedřich-Gärten auf dem Gelände der ehemaligen Burg. Das Publikum dreht sich während der Aufführung mit dem Spielgeschehen.",
    "imageAlt": "Die St.-Jakobus-Kirche in Týn nad Vltavou über der Moldau gesehen",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Týn nad Vltavou – St James’s Church, the Vltava and a living theatre tradition | Europe Explorer",
    "description": "Explore Týn nad Vltavou on the Vltava: St James’s Church, the historic salt trade, river rafting, underground passages and its outdoor revolving theatre.",
    "kicker": "A South Bohemian town shaped by river, trade and theatre",
    "lead": "Týn nad Vltavou grew on both banks of a river that connected South Bohemia with the wider region for centuries. St James’s Church rises above the water, while a network of historic passages lies beneath the town square.",
    "support": "Explore the historic square, church, riverfront and places linked to local culture on the Europe Explorer map.",
    "cta": "Explore Týn nad Vltavou on the map",
    "storyTitle": "A town where salt, timber and stories travelled by river",
    "story": "Týn nad Vltavou is one of the oldest settlements in South Bohemia. It began in the eleventh century on land belonging to the Diocese of Prague, where a fortified administrative seat was established before a castle followed. The first written record, dated 1229, also mentions a wooden bridge over the Vltava, then the only crossing on the long stretch between Prague and České Budějovice. The river gave the town an important commercial role. From the sixteenth century, salt from the Gmunden area was stored and transferred here, while goods continued downstream by boat and raft. Timber rafting remained part of local life until the early twentieth century. Above the river stands St James’s Church, whose origins reach back to the second half of the thirteenth century. The town museum explores the region’s moldavites and its puppetry heritage, including the legacy of Matěj Kopecký. Since 1983, the Bedřich Gardens have also hosted a revolving open-air auditorium, where the audience turns to follow performances through the park landscape.",
    "factLabel": "Did you know?",
    "fact": "Týn’s revolving theatre opened in 1983 in the Bedřich Gardens, on the site of the former castle. During performances, the audience turns to follow the action through the outdoor setting.",
    "imageAlt": "St James’s Church in Týn nad Vltavou seen across the Vltava River",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Týn nad Vltavou – iglesia de Santiago, río Moldava y tradición teatral | Europe Explorer",
    "description": "Descubre Týn nad Vltavou junto al Moldava: la iglesia de Santiago, el comercio histórico de sal, la navegación en balsas, pasadizos subterráneos y teatro al aire libre.",
    "kicker": "Una ciudad de Bohemia del Sur entre río, comercio y teatro",
    "lead": "Týn nad Vltavou creció a ambas orillas del río que durante siglos conectó Bohemia del Sur con otras regiones. La iglesia de Santiago se alza sobre el agua y bajo la plaza se esconde una red de pasadizos históricos.",
    "support": "Explora en el mapa de Europe Explorer la plaza histórica, la iglesia, la ribera y los lugares ligados a la cultura local.",
    "cta": "Explorar Týn nad Vltavou en el mapa",
    "storyTitle": "Una ciudad por la que viajaban la sal, la madera y las historias",
    "story": "Týn nad Vltavou es uno de los asentamientos más antiguos de Bohemia del Sur. Sus orígenes se remontan al siglo XI, cuando el territorio pertenecía al obispado de Praga y allí se levantó una residencia fortificada para su administrador; más tarde hubo un castillo. El primer documento escrito, de 1229, menciona también un puente de madera sobre el Moldava, entonces el único en el largo tramo entre Praga y České Budějovice. El río dio a la ciudad un importante papel comercial. Desde el siglo XVI se almacenaba y transbordaba aquí sal procedente de la zona de Gmunden, mientras otras mercancías seguían su camino en barcos y balsas. El transporte de madera por el río continuó siendo esencial hasta comienzos del siglo XX. Sobre la corriente se alza la iglesia de Santiago, cuyos orígenes se sitúan en la segunda mitad del siglo XIII. El museo municipal cuenta la historia de los moldavitos y del teatro de marionetas vinculado a Matěj Kopecký. Desde 1983, los jardines Bedřich albergan además un teatro giratorio al aire libre.",
    "factLabel": "¿Sabías que…?",
    "fact": "El teatro giratorio de Týn se inauguró en 1983 en los jardines Bedřich, en el lugar del antiguo castillo. Durante la función, el público gira para seguir la acción en el parque.",
    "imageAlt": "Iglesia de Santiago en Týn nad Vltavou vista desde la otra orilla del Moldava",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Týn nad Vltavou – église Saint-Jacques, Vltava et tradition théâtrale | Europe Explorer",
    "description": "Découvrez Týn nad Vltavou sur la Vltava : église Saint-Jacques, ancien commerce du sel, flottage du bois, passages souterrains et théâtre tournant en plein air.",
    "kicker": "Une ville de Bohême du Sud entre rivière, commerce et théâtre",
    "lead": "Týn nad Vltavou s’est développée sur les deux rives d’un fleuve qui reliait depuis des siècles la Bohême du Sud au reste du pays. L’église Saint-Jacques domine l’eau et un réseau de passages historiques se cache sous la place.",
    "support": "Explorez sur la carte Europe Explorer la place historique, l’église, les quais et les lieux liés à la culture locale.",
    "cta": "Explorer Týn nad Vltavou sur la carte",
    "storyTitle": "Une ville où circulaient le sel, le bois et les histoires",
    "story": "Týn nad Vltavou compte parmi les plus anciennes localités de Bohême du Sud. Ses origines remontent au XIe siècle, lorsque le territoire appartenait à l’évêché de Prague. Une résidence fortifiée pour son administrateur y fut établie, puis un château. La première mention écrite, en 1229, évoque aussi un pont de bois sur la Vltava, alors le seul sur le long tronçon entre Prague et České Budějovice. La rivière donna à la ville un rôle commercial important. À partir du XVIe siècle, le sel venu de la région de Gmunden y était entreposé et transbordé, tandis que les marchandises poursuivaient leur route par bateau ou par radeau. Le flottage du bois marqua la région jusqu’au début du XXe siècle. Au-dessus du fleuve se dresse l’église Saint-Jacques, dont les origines remontent à la seconde moitié du XIIIe siècle. Le musée municipal présente les moldavites et l’histoire de la marionnette liée à Matěj Kopecký. Depuis 1983, les jardins Bedřich accueillent aussi un théâtre tournant en plein air.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le théâtre tournant de Týn a été créé en 1983 dans les jardins Bedřich, à l’emplacement de l’ancien château. Le public pivote pour suivre le spectacle dans le parc.",
    "imageAlt": "L’église Saint-Jacques de Týn nad Vltavou vue depuis l’autre rive de la Vltava",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Týn nad Vltavou – chiesa di San Giacomo, Moldava e tradizione teatrale | Europe Explorer",
    "description": "Scopri Týn nad Vltavou sulla Moldava: la chiesa di San Giacomo, il commercio del sale, il trasporto del legname su zattere, i passaggi sotterranei e il teatro all’aperto.",
    "kicker": "Una città della Boemia meridionale tra fiume, commercio e teatro",
    "lead": "Týn nad Vltavou si è sviluppata su entrambe le rive del fiume che per secoli ha collegato la Boemia meridionale al resto della regione. La chiesa di San Giacomo domina l’acqua e sotto la piazza si nasconde una rete di passaggi storici.",
    "support": "Esplora sulla mappa di Europe Explorer la piazza storica, la chiesa, il lungofiume e i luoghi della cultura locale.",
    "cta": "Esplora Týn nad Vltavou sulla mappa",
    "storyTitle": "Una città attraversata da sale, legname e racconti",
    "story": "Týn nad Vltavou è uno degli insediamenti più antichi della Boemia meridionale. Le sue origini risalgono all’XI secolo, quando il territorio apparteneva alla diocesi di Praga e vi fu costruita una sede fortificata per l’amministratore vescovile; in seguito sorse un castello. La prima testimonianza scritta, del 1229, menziona anche un ponte di legno sulla Moldava, allora l’unico lungo il tratto tra Praga e České Budějovice. Il fiume diede alla città un ruolo commerciale importante. Dal XVI secolo vi si depositava e trasferiva il sale proveniente dalla zona di Gmunden, mentre le merci proseguivano in barca e su zattere. Il trasporto fluviale del legname rimase centrale fino all’inizio del Novecento. Sopra il fiume si erge la chiesa di San Giacomo, le cui origini risalgono alla seconda metà del XIII secolo. Il museo cittadino racconta i moldaviti e la tradizione dei burattini legata a Matěj Kopecký. Dal 1983 i giardini Bedřich ospitano anche un teatro all’aperto con platea rotante.",
    "factLabel": "Lo sapevi?",
    "fact": "Il teatro rotante di Týn fu creato nel 1983 nei giardini Bedřich, sul sito dell’antico castello. Durante lo spettacolo il pubblico ruota per seguire l’azione nel parco.",
    "imageAlt": "La chiesa di San Giacomo a Týn nad Vltavou vista dall’altra riva della Moldava",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Týn nad Vltavou – Sint-Jacobskerk, de Moldau en een levende theatertraditie | Europe Explorer",
    "description": "Ontdek Týn nad Vltavou aan de Moldau: de Sint-Jacobskerk, historische zouthandel, houtvlotten, ondergrondse gangen en het openluchtdraaitheater.",
    "kicker": "Een Zuid-Boheemse stad van rivier, handel en theater",
    "lead": "Týn nad Vltavou groeide op beide oevers van de rivier die Zuid-Bohemen eeuwenlang met andere delen van het land verbond. De Sint-Jacobskerk torent boven het water uit; onder het plein ligt een netwerk van historische gangen.",
    "support": "Ontdek op de Europe Explorer-kaart het historische plein, de kerk, de rivieroevers en plekken uit de lokale cultuur.",
    "cta": "Ontdek Týn nad Vltavou op de kaart",
    "storyTitle": "Een stad waar zout, hout en verhalen over het water reisden",
    "story": "Týn nad Vltavou behoort tot de oudste nederzettingen van Zuid-Bohemen. De oorsprong gaat terug tot de elfde eeuw, toen het gebied bezit was van het bisdom Praag. Er werd een versterkte bestuurszetel gebouwd en later verrees op die plek een kasteel. De eerste schriftelijke vermelding uit 1229 noemt ook een houten brug over de Moldau, destijds de enige op het lange traject tussen Praag en České Budějovice. De rivier gaf de stad een belangrijke handelsfunctie. Vanaf de zestiende eeuw werd hier zout uit de omgeving van Gmunden opgeslagen en overgeladen; goederen reisden verder per schip en vlot. Het houtvlotten bleef tot het begin van de twintigste eeuw belangrijk voor de streek. Boven de rivier staat de Sint-Jacobskerk, waarvan de oorsprong in de tweede helft van de dertiende eeuw ligt. Het stadsmuseum vertelt over moldavieten en de poppentheatertraditie rond Matěj Kopecký. Sinds 1983 staat in de Bedřich-tuinen bovendien een openluchttheater met een draaiende tribune.",
    "factLabel": "Wist je dat?",
    "fact": "Het draaitheater van Týn werd in 1983 aangelegd in de Bedřich-tuinen, op de plek van het voormalige kasteel. Het publiek draait mee om de voorstelling in het park te volgen.",
    "imageAlt": "De Sint-Jacobskerk in Týn nad Vltavou gezien vanaf de overkant van de Moldau",
    "back": "Terug naar Europe Explorer"
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>\"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const regionUrl = region?.route ? SITE + '/' + lang + region.route : SITE + '/' + lang + '/places/czechia'
  const regionName = region?.localized_names?.[lang] || 'South Bohemia'
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
    { '@type': 'ListItem', position: 2, name: regionName, item: regionUrl },
    { '@type': 'ListItem', position: 3, name: NAME, item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Bechin', 'Týn nad Vltavou'], description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: DESTINATION.lat, longitude: DESTINATION.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const discoveryHtml = await destinationDiscoveryHtml(lang, 'cz-tyn-nad-vltavou')
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:secure_url" content="' + PHOTO.src + '"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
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
    '</style>',
    '</head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER / DISCOVER</span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main>',
    '<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + (region?.route || '/places/czechia/south-bohemia') + '">' + escapeHtml(regionName) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + NAME + '</span></nav>',
    '<div class="hero-grid"><div class="copy"><div class="kicker">' + escapeHtml(t.kicker) + '</div><h1>' + NAME + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discoveryHtml,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}