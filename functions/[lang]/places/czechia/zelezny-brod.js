import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/zelezny-brod'
const NAME = 'Železný Brod'
const CENTER = { lat: '50.6430', lon: '15.2558', zoom: '17' }
const DESTINATION = { lat: 50.6430, lon: 15.2558 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = { src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Eisenbrod-Jakobskirche-1.jpg', filePage: 'https://commons.wikimedia.org/wiki/File:Eisenbrod-Jakobskirche-1.jpg', author: 'SchiDD', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' }
const COUNTRY = { cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const region = regionRegistry.regions.find(item => item.id === 'cz-north-bohemia')
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Železný Brod – město skla, roubených domů a údolí Jizery | Europe Explorer",
    "description": "Objevte Železný Brod: historické Trávníky, kostel sv. Jakuba, sklářské muzeum a příběh města proslulého skleněnými figurkami.",
    "kicker": "Město skla ukryté v údolí Jizery",
    "lead": "Železný Brod spojuje staré roubené domy čtvrti Trávníky s tradicí sklářského umění, která proslavila zdejší figurky i tavené plastiky. Nad řekou Jizerou se zvedá kostelní vršek s barokním kostelem a dřevěnou zvonicí.",
    "support": "Prozkoumejte historické centrum, sklářské příběhy i okolní krajinu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Železný Brod na mapě",
    "storyTitle": "Od starého brodu k městu skla",
    "factLabel": "Věděli jste?",
    "fact": "V roce 1920 zde otevřela první česká odborná sklářsko-obchodní škola, která pomohla utvářet světovou pověst města.",
    "imageAlt": "Barokní kostel sv. Jakuba Většího a dřevěná zvonice v Železném Brodě",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Železný Brod – die Glasstadt im Tal der Iser | Europe Explorer",
    "description": "Entdecken Sie Železný Brod mit dem Holzhausviertel Trávníky, der Jakobskirche, dem Glasmuseum und seiner berühmten Glaskunst.",
    "kicker": "Eine Stadt aus Glas im Tal der Iser",
    "lead": "Železný Brod verbindet die alten Holzhäuser des Viertels Trávníky mit einer Glaskunsttradition, die seine Figuren und Glasskulpturen bekannt machte. Über der Iser erhebt sich der Kirchenhügel mit Barockkirche und hölzernem Glockenturm.",
    "support": "Entdecken Sie die Altstadt, die Glastradition und die Landschaft der Umgebung auf der Europe-Explorer-Karte.",
    "cta": "Železný Brod auf der Karte entdecken",
    "storyTitle": "Von der Furt zur Stadt des Glases",
    "factLabel": "Schon gewusst?",
    "fact": "1920 wurde hier die erste tschechische Fachschule für Glas und Handel eröffnet und prägte den Ruf der Stadt.",
    "imageAlt": "Barocke Jakobskirche und hölzerner Glockenturm in Železný Brod",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_GB",
    "title": "Železný Brod – a glassmaking town in the Jizera valley | Europe Explorer",
    "description": "Discover Železný Brod, from the timber houses of Trávníky and St James’s Church to its celebrated glassmaking school and museum.",
    "kicker": "A town of glass in the Jizera valley",
    "lead": "Železný Brod brings together the timber houses of the Trávníky quarter and a glassmaking tradition famed for figurines and cast-glass sculpture. Above the Jizera, a church hill rises with a Baroque church and a separate wooden bell tower.",
    "support": "Explore the historic centre, glassmaking heritage and surrounding landscape on the Europe Explorer map.",
    "cta": "Explore Železný Brod on the map",
    "storyTitle": "From a river crossing to a town of glass",
    "factLabel": "Did you know?",
    "fact": "The first Czech specialist glassmaking and trade school opened here in 1920, helping shape the town’s international reputation.",
    "imageAlt": "Baroque Church of St James the Greater and wooden bell tower in Železný Brod",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Železný Brod – la ciudad del vidrio en el valle del Jizera | Europe Explorer",
    "description": "Descubre Železný Brod: las casas tradicionales de Trávníky, la iglesia de Santiago, el museo del vidrio y su tradición artesanal.",
    "kicker": "Una ciudad de vidrio en el valle del Jizera",
    "lead": "Železný Brod une las casas de madera del barrio de Trávníky con una tradición vidriera célebre por sus figuritas y esculturas de vidrio fundido. Sobre el Jizera se alza la colina de la iglesia barroca, acompañada por un campanario de madera.",
    "support": "Explora el centro histórico, la tradición del vidrio y el paisaje cercano en el mapa de Europe Explorer.",
    "cta": "Explorar Železný Brod en el mapa",
    "storyTitle": "De un vado fluvial a la ciudad del vidrio",
    "factLabel": "¿Sabías que…?",
    "fact": "En 1920 abrió aquí la primera escuela checa especializada en vidrio y comercio, clave para la fama internacional de la ciudad.",
    "imageAlt": "Iglesia barroca de Santiago el Mayor y campanario de madera en Železný Brod",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Železný Brod – la ville du verre dans la vallée de la Jizera | Europe Explorer",
    "description": "Découvrez Železný Brod, ses maisons en bois de Trávníky, l’église Saint-Jacques, son musée du verre et son savoir-faire verrier.",
    "kicker": "Une ville de verre dans la vallée de la Jizera",
    "lead": "Železný Brod associe les maisons à pans de bois du quartier de Trávníky à une tradition verrière réputée pour ses figurines et ses sculptures en verre fondu. Au-dessus de la Jizera, la colline de l’église réunit un édifice baroque et un clocher en bois.",
    "support": "Explorez le centre historique, l’art du verre et les paysages environnants sur la carte Europe Explorer.",
    "cta": "Explorer Železný Brod sur la carte",
    "storyTitle": "Du gué fluvial à la ville du verre",
    "factLabel": "Le saviez-vous ?",
    "fact": "La première école tchèque spécialisée dans le verre et le commerce y ouvrit en 1920, contribuant à la renommée de la ville.",
    "imageAlt": "Église baroque Saint-Jacques-le-Majeur et clocher en bois à Železný Brod",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Železný Brod – la città del vetro nella valle della Jizera | Europe Explorer",
    "description": "Scopri Železný Brod: le case in legno di Trávníky, la chiesa di San Giacomo, il museo del vetro e la sua tradizione artigiana.",
    "kicker": "Una città del vetro nella valle della Jizera",
    "lead": "Železný Brod unisce le antiche case in legno del quartiere di Trávníky a una tradizione vetraria famosa per le figurine e le sculture in vetro fuso. Sopra la Jizera si distingue il colle della chiesa, con un edificio barocco e un campanile ligneo.",
    "support": "Esplora il centro storico, la tradizione del vetro e il paesaggio circostante sulla mappa di Europe Explorer.",
    "cta": "Esplora Železný Brod sulla mappa",
    "storyTitle": "Da un guado fluviale alla città del vetro",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 1920 vi aprì la prima scuola ceca specializzata in vetro e commercio, contribuendo alla fama internazionale della città.",
    "imageAlt": "Chiesa barocca di San Giacomo Maggiore e campanile in legno a Železný Brod",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Železný Brod – glasstad in het dal van de Jizera | Europe Explorer",
    "description": "Ontdek Železný Brod met de houten huizen van Trávníky, de Sint-Jacobskerk, het glasmuseum en de beroemde glasnijverheid.",
    "kicker": "Een glasstad in het dal van de Jizera",
    "lead": "Železný Brod verbindt de houten huizen van de wijk Trávníky met een glastraditie die de stad beroemd maakte om beeldjes en gegoten glassculpturen. Boven de Jizera ligt de kerkheuvel met een barokke kerk en een vrijstaande houten klokkentoren.",
    "support": "Ontdek het historische centrum, het glasambacht en het omliggende landschap op de kaart van Europe Explorer.",
    "cta": "Ontdek Železný Brod op de kaart",
    "storyTitle": "Van rivierdoorwaadplaats tot glasstad",
    "factLabel": "Wist je dat?",
    "fact": "In 1920 opende hier de eerste Tsjechische vakschool voor glas en handel, die bijdroeg aan de internationale faam van de stad.",
    "imageAlt": "Barokke Sint-Jacobskerk en houten klokkentoren in Železný Brod",
    "back": "Terug naar Europe Explorer"
  }
}
const STORIES = {
  "cs": "Železný Brod vyrostl v údolí Jizery na místě, kde obchodníci překonávali řeku brodem na cestě mezi Prahou, Německem a Polskem. Osada Brod či Brodek se zde podle města utvářela už v 11. nebo 12. století; městská práva získala ve 13. století od Přemysla Otakara II. Roku 1468 ji vypálila lužická vojska, ale Vladislav II. Jagellonský práva obnovil a roku 1501 udělil městu znak. Zásadní proměnu přineslo sklářství: domácí výroba drobných skleněných výrobků se rozvíjela od poloviny 19. století a roku 1920 zde vznikla odborná sklářsko-obchodní škola. Její tradice pomohla městu proslavit skleněné figurky i tavenou plastiku. Roubené domy čtvrti Trávníky tak vyprávějí jiný příběh než muzejní sklo – oba ale patří k jednomu městu.",
  "de": "Železný Brod entstand an einer Furt im Tal der Iser, wo Händler den Fluss zwischen Prag, Deutschland und Polen überquerten. Die Siedlung Brod oder Brodek gab es laut Stadt schon im 11. oder 12. Jahrhundert; Stadtrechte erhielt sie im 13. Jahrhundert von Přemysl Otakar II. 1468 brannten Lausitzer Truppen den Ort nieder. König Vladislav II. Jagiellon stellte die Stadtrechte wieder her und verlieh 1501 ein Stadtwappen. Besonders prägend wurde die Glasherstellung: Seit der Mitte des 19. Jahrhunderts entstanden kleine Glaswaren in Heimarbeit. 1920 eröffnete hier die erste tschechische Fachschule für Glas und Handel. Ihre Tradition machte die Stadt für Glasfiguren und Glasskulpturen bekannt. Die Holzhäuser im Viertel Trávníky und die Glaskunst im Museum zeigen zwei Seiten von Železný Brod.",
  "en": "Železný Brod grew in the Jizera valley at a ford where traders crossed the river on routes between Prague, Germany and Poland. The settlement called Brod or Brodek existed by the 11th or 12th century, according to the town; Přemysl Otakar II granted it town rights in the 13th century. Lusatian troops burned it in 1468, but King Vladislaus II Jagiellon restored its rights and granted a coat of arms in 1501. Glassmaking became the town’s defining craft: small glass goods were made in local homes from the mid-19th century, and in 1920 the first Czech specialist glassmaking and trade school opened here. Its legacy made Železný Brod known for glass figurines and cast glass sculpture. The timber houses of Trávníky and the museum’s glass collections reveal two sides of the town.",
  "es": "Železný Brod creció en el valle del Jizera, junto a un vado por el que los comerciantes cruzaban el río entre Praga, Alemania y Polonia. Brod o Brodek ya existía en los siglos XI o XII; Přemysl Otakar II le concedió derechos de ciudad en el siglo XIII. En 1468 las tropas de Lusacia incendiaron la población, pero el rey Vladislao II Jagellón restauró sus derechos y le otorgó un escudo en 1501. El vidrio acabaría definiendo la identidad local: desde mediados del siglo XIX se fabricaban pequeños objetos en talleres domésticos y, en 1920, abrió aquí la primera escuela checa especializada en vidrio y comercio. Su tradición dio fama a las figuritas y a la escultura de vidrio fundido. Las casas de madera de Trávníky y las colecciones del museo muestran dos caras de la ciudad.",
  "fr": "Železný Brod s’est développé dans la vallée de la Jizera, près d’un gué commercial. Selon la ville, le village de Brod ou Brodek existait dès le XIe ou le XIIe siècle ; Přemysl Otakar II lui accorda des droits urbains au XIIIe siècle. En 1468, les troupes de Lusace incendièrent la localité, mais le roi Vladislav II Jagellon rétablit ses privilèges et lui donna des armoiries en 1501. C’est le verre qui marqua le plus la ville : la fabrication de petits objets dans les foyers se répandit dès le milieu du XIXe siècle et, en 1920, la première école tchèque spécialisée dans le verre et le commerce ouvrit ici. Cette tradition fit connaître la ville pour ses figurines et ses sculptures en verre fondu. Les maisons de Trávníky et les collections du musée révèlent deux facettes de Železný Brod.",
  "it": "Železný Brod nacque nella valle della Jizera, presso un guado dove i mercanti attraversavano il fiume sulle vie tra Praga, Germania e Polonia. Secondo il comune, Brod o Brodek esisteva già nell’XI o XII secolo; Přemysl Otakar II concesse i diritti cittadini nel XIII secolo. Nel 1468 le truppe lusaziane incendiarono il luogo, ma il re Vladislao II Jagellone ripristinò i privilegi e nel 1501 assegnò uno stemma alla città. Fu il vetro a definirne l’identità: dalla metà dell’Ottocento si diffusero piccoli manufatti realizzati nelle case e nel 1920 aprì qui la prima scuola ceca specializzata in vetro e commercio. La sua tradizione rese famosa la città per le figurine e le sculture in vetro fuso. Le case in legno di Trávníky e le collezioni del museo raccontano due aspetti di Železný Brod.",
  "nl": "Železný Brod ontstond in het dal van de Jizera bij een voorde waar handelaren de rivier overstaken op routes tussen Praag, Duitsland en Polen. Volgens de gemeente bestond Brod of Brodek al in de 11e of 12e eeuw; Přemysl Otakar II verleende de nederzetting in de 13e eeuw stadsrechten. In 1468 staken Lausitzische troepen de plaats in brand, maar koning Vladislav II Jagiello herstelde de rechten en schonk de stad in 1501 een wapen. Glas werd het kenmerkende ambacht: vanaf het midden van de 19e eeuw maakten bewoners thuis kleine glazen voorwerpen en in 1920 opende hier de eerste Tsjechische vakschool voor glas en handel. Die traditie maakte de stad bekend om glazen beeldjes en gegoten glassculpturen. De houten huizen van Trávníky en de museumcollecties tonen twee kanten van Železný Brod."
}


function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]))
}
function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  if (!region || region.record_status !== 'active' || !['source_implemented', 'published'].includes(region.publication_status)) return new Response('Not found', { status: 404 })
  const t = LANGS[lang], canonical = SITE + '/' + lang + SLUG
  const regionUrl = SITE + '/' + lang + region.route
  const regionName = region.localized_names?.[lang] || region.name
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
    { '@type': 'ListItem', position: 2, name: regionName, item: regionUrl },
    { '@type': 'ListItem', position: 3, name: NAME, item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Eisenbrod', 'Brod', 'Brodek'], description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: DESTINATION.lat, longitude: DESTINATION.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const discoveryHtml = await destinationDiscoveryHtml(lang, 'cz-zelezny-brod')
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:secure_url" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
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
    '<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + region.route + '">' + escapeHtml(regionName) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + NAME + '</span></nav>',
    '<div class="hero-grid"><div class="copy"><div class="kicker">' + escapeHtml(t.kicker) + '</div><h1>' + NAME + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="2693" height="1795" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(STORIES[lang]) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discoveryHtml, '</main>', '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
