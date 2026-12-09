import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/caslav'
const NAME = 'Čáslav'
// Historical details checked against the municipal heritage documents, NPÚ and the chateau's official history.
const CENTER = { lat: '49.91096', lon: '15.39057', zoom: '16' }
const DESTINATION = { lat: 49.91096, lon: 15.39057 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/%C4%8C%C3%A1slav_od_Filipova_1.jpg?width=1280',
  filePage: 'https://commons.wikimedia.org/wiki/File:%C4%8C%C3%A1slav_od_Filipova_1.jpg',
  author: 'VitVit',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const COUNTRY = { cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const region = regionRegistry.regions.find(item => item.id === 'cz-central-bohemia')
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Čáslav – královské město Jana Žižky, gotických hradeb a Otakarovy věže | Europe Explorer",
    "description": "Objevte Čáslav: gotický chrám sv. Petra a Pavla, Otakarovu věž, středověké hradby a husitský zemský sněm z roku 1421.",
    "kicker": "Královské město s mimořádnou husitskou minulostí",
    "lead": "Čáslav si dodnes uchovává čitelný půdorys středověkého královského města. Nad historickým centrem se zvedá věž chrámu sv. Petra a Pavla a v ulicích zůstávají stopy někdejších hradeb i příběhů, které změnily české dějiny.",
    "support": "Na mapě Europe Exploreru můžete prozkoumat historické náměstí, chrám sv. Petra a Pavla, Otakarovu věž i další místa Čáslavi.",
    "cta": "Prozkoumat Čáslav na mapě",
    "storyTitle": "Město, kde se sešel husitský zemský sněm",
    "story": "Čáslav vznikla kolem poloviny 13. století za Přemysla Otakara II. na jedné z hlavních cest mezi Čechami a Moravou. Její gotický půdorys je stále dobře čitelný: rozlehlé náměstí obklopuje pravoúhlá síť ulic a připomíná promyšlené založení královského města. Historické jádro chránily hradby se čtyřmi branami; zachovala se asi třetina jejich délky a také válcová Otakarova věž u někdejší Brodské brány. Dominantou je chrám sv. Petra a Pavla, jehož raně gotická stavba z konce 13. století do sebe začlenila starší románský kostel sv. Michala. V červnu 1421 se zde sešel čáslavský zemský sněm, ustavil dvacetičlennou zemskou vládu a zvolil do ní Jana Žižku. Nález kosterních pozůstatků v chrámu roku 1910 dodnes připomíná tuto dramatickou kapitolu husitských dějin.",
    "factLabel": "Věděli jste?",
    "fact": "V červnu 1421 se v chrámu sv. Petra a Pavla sešel čáslavský zemský sněm. Ustavil dvacetičlennou zemskou vládu a zvolil do ní také Jana Žižku.",
    "imageAlt": "Panorama Čáslavi od Filipova s historickým centrem a věžemi kostelů",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Čáslav (Tschaslau) – Königsstadt, Jan Žižka und mittelalterliche Stadtmauern | Europe Explorer",
    "description": "Entdecken Sie Čáslav mit der St.-Peter-und-Paul-Kirche, dem Otakar-Turm, mittelalterlichen Mauern und dem Hussitenlandtag von 1421.",
    "kicker": "Eine Königsstadt mit einer außergewöhnlichen Hussitengeschichte",
    "lead": "Čáslav bewahrt bis heute den gut erkennbaren Grundriss einer mittelalterlichen Königsstadt. Über dem historischen Zentrum erhebt sich der Turm der St.-Peter-und-Paul-Kirche; in den Straßen erzählen Reste der Stadtmauer von einer bewegten Vergangenheit.",
    "support": "Auf der Europe-Explorer-Karte entdecken Sie den historischen Platz, die St.-Peter-und-Paul-Kirche, den Otakar-Turm und weitere Orte in Čáslav.",
    "cta": "Čáslav auf der Karte entdecken",
    "storyTitle": "Eine Stadt im Zentrum der Hussitengeschichte",
    "story": "Čáslav entstand um die Mitte des 13. Jahrhunderts unter Přemysl Ottokar II. an einer wichtigen Straße zwischen Böhmen und Mähren. Der gotische Grundriss ist bis heute gut erkennbar: Ein weitläufiger Marktplatz wird von einem rechtwinkligen Straßennetz umgeben und erinnert an die planmäßige Gründung der Königsstadt. Die Altstadt war durch Mauern mit vier Toren geschützt; etwa ein Drittel der Befestigung ist erhalten, ebenso der runde Otakar-Turm beim ehemaligen Brod-Tor. Das Stadtbild prägt die St.-Peter-und-Paul-Kirche. Ihr frühgotischer Bau aus dem späten 13. Jahrhundert bezog eine ältere romanische St.-Michael-Kirche mit ein. Im Juni 1421 tagte hier der Landtag von Čáslav. Er setzte eine zwanzigköpfige Landesregierung ein und wählte Jan Žižka in dieses Gremium.",
    "factLabel": "Schon gewusst?",
    "fact": "Im Juni 1421 tagte der Landtag von Čáslav in der St.-Peter-und-Paul-Kirche. Er setzte eine zwanzigköpfige Landesregierung ein und wählte Jan Žižka in dieses Gremium.",
    "imageAlt": "Panorama von Čáslav aus Richtung Filipov mit historischer Altstadt und Kirchtürmen",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Čáslav – a royal town of Jan Žižka, Gothic walls and Otakar Tower | Europe Explorer",
    "description": "Explore Čáslav, its Church of Saints Peter and Paul, Otakar Tower, medieval fortifications and the Hussite assembly of 1421.",
    "kicker": "A royal town at the heart of Hussite history",
    "lead": "Čáslav still preserves the readable plan of a medieval royal town. The tower of the Church of Saints Peter and Paul rises above its historic centre, while surviving sections of the old walls recall a past that helped shape Bohemian history.",
    "support": "Explore the historic square, the Church of Saints Peter and Paul, Otakar Tower and more places in Čáslav on the Europe Explorer map.",
    "cta": "Explore Čáslav on the map",
    "storyTitle": "A town at the centre of Hussite history",
    "story": "Čáslav was founded around the middle of the thirteenth century under Přemysl Otakar II, beside one of the main routes between Bohemia and Moravia. Its Gothic plan is still easy to read: a spacious central square is framed by a regular grid of streets, revealing the deliberate layout of a royal town. Medieval walls with four gates once enclosed the centre; about a third of the fortifications survives, including the round Otakar Tower near the former Brod Gate. The skyline is dominated by the Church of Saints Peter and Paul. Its early Gothic building, begun in the late thirteenth century, incorporated an older Romanesque church of St Michael. In June 1421, the Assembly of Čáslav met here, established a twenty-member governing council and elected Jan Žižka to it.",
    "factLabel": "Did you know?",
    "fact": "The Assembly of Čáslav met in the Church of Saints Peter and Paul in June 1421. It established a twenty-member governing council and elected Jan Žižka to it.",
    "imageAlt": "Panorama of Čáslav from the direction of Filipov, showing the historic centre and church towers",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Čáslav – ciudad real de Jan Žižka, murallas góticas y torre de Otakar | Europe Explorer",
    "description": "Descubre Čáslav, la iglesia de San Pedro y San Pablo, la torre de Otakar, las murallas medievales y la asamblea husita de 1421.",
    "kicker": "Una ciudad real en el corazón de la historia husita",
    "lead": "Čáslav conserva el trazado de una ciudad real medieval. La torre de la iglesia de San Pedro y San Pablo domina el centro histórico, mientras que los restos de las antiguas murallas recuerdan una época decisiva para la historia de Bohemia.",
    "support": "Explora en el mapa de Europe Explorer la plaza histórica, la iglesia de San Pedro y San Pablo, la torre de Otakar y otros rincones de Čáslav.",
    "cta": "Explorar Čáslav en el mapa",
    "storyTitle": "Una ciudad en el centro de la historia husita",
    "story": "Čáslav nació hacia mediados del siglo XIII durante el reinado de Přemysl Otakar II, junto a una de las principales rutas entre Bohemia y Moravia. Su trazado gótico sigue siendo muy visible: una amplia plaza central está rodeada por una red regular de calles que revela la planificación de una ciudad real. El casco histórico estuvo protegido por murallas con cuatro puertas; se conserva aproximadamente un tercio de las fortificaciones, incluida la torre cilíndrica de Otakar, junto a la antigua puerta de Brod. La silueta urbana está dominada por la iglesia de San Pedro y San Pablo. Su construcción gótica temprana comenzó a finales del siglo XIII e incorporó una iglesia románica anterior dedicada a San Miguel.",
    "factLabel": "¿Sabías que…?",
    "fact": "En junio de 1421, la asamblea de Čáslav se reunió en la iglesia de San Pedro y San Pablo. Creó un gobierno territorial de veinte miembros y eligió a Jan Žižka.",
    "imageAlt": "Panorámica de Čáslav desde Filipov con el centro histórico y las torres de sus iglesias",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Čáslav – ville royale, Jan Žižka et remparts gothiques | Europe Explorer",
    "description": "Découvrez Čáslav, l’église Saints-Pierre-et-Paul, la tour Otakar, les fortifications médiévales et l’assemblée hussite de 1421.",
    "kicker": "Une ville royale au cœur de l’histoire hussite",
    "lead": "Čáslav a conservé le plan lisible d’une ville royale médiévale. La tour de l’église Saints-Pierre-et-Paul domine le centre historique, tandis que les vestiges des anciens remparts rappellent un passé qui a marqué l’histoire de la Bohême.",
    "support": "La carte Europe Explorer vous permet d’explorer la place historique, l’église Saints-Pierre-et-Paul, la tour Otakar et d’autres lieux de Čáslav.",
    "cta": "Explorer Čáslav sur la carte",
    "storyTitle": "Une ville au cœur de l’histoire hussite",
    "story": "Čáslav fut fondée vers le milieu du XIIIe siècle sous Přemysl Otakar II, près de l’une des principales routes reliant la Bohême à la Moravie. Son plan gothique reste très lisible : une vaste place centrale est entourée d’un réseau régulier de rues qui révèle l’organisation réfléchie d’une ville royale. Le centre était autrefois protégé par des remparts percés de quatre portes ; environ un tiers des fortifications subsiste, ainsi que la tour cylindrique d’Otakar près de l’ancienne porte de Brod. L’église Saints-Pierre-et-Paul domine la silhouette de la ville. Sa construction gothique primitive, commencée à la fin du XIIIe siècle, a intégré une église romane plus ancienne dédiée à saint Michel.",
    "factLabel": "Le saviez-vous ?",
    "fact": "En juin 1421, l’assemblée de Čáslav se réunit dans l’église Saints-Pierre-et-Paul. Elle institua un gouvernement territorial de vingt membres et y élut Jan Žižka.",
    "imageAlt": "Panorama de Čáslav depuis Filipov, avec le centre historique et les tours des églises",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Čáslav – città reale, Jan Žižka e mura gotiche | Europe Explorer",
    "description": "Scopri Čáslav, la chiesa dei Santi Pietro e Paolo, la torre di Otakar, le fortificazioni medievali e l’assemblea hussita del 1421.",
    "kicker": "Una città reale nel cuore della storia hussita",
    "lead": "Čáslav conserva ancora la struttura leggibile di una città reale medievale. La torre della chiesa dei Santi Pietro e Paolo domina il centro storico, mentre i resti delle antiche mura raccontano un passato che ha segnato la storia boema.",
    "support": "Sulla mappa di Europe Explorer puoi esplorare la piazza storica, la chiesa dei Santi Pietro e Paolo, la torre di Otakar e altri luoghi di Čáslav.",
    "cta": "Esplora Čáslav sulla mappa",
    "storyTitle": "Una città al centro della storia hussita",
    "story": "Čáslav nacque intorno alla metà del XIII secolo sotto Přemysl Otakar II, lungo una delle principali vie tra Boemia e Moravia. Il suo impianto gotico è ancora ben leggibile: una vasta piazza centrale è circondata da una rete regolare di strade, testimonianza della pianificazione della città reale. Il centro era protetto da mura con quattro porte; ne resta circa un terzo, insieme alla torre cilindrica di Otakar presso l’antica porta di Brod. Il profilo della città è dominato dalla chiesa dei Santi Pietro e Paolo. La costruzione gotica, iniziata alla fine del XIII secolo, incorporò una più antica chiesa romanica dedicata a San Michele. Nel giugno 1421 l’assemblea di Čáslav si riunì qui, istituì un governo territoriale di venti membri ed elesse anche Jan Žižka.",
    "factLabel": "Lo sapevi?",
    "fact": "Nel giugno 1421 l’assemblea di Čáslav si riunì nella chiesa dei Santi Pietro e Paolo. Istituì un governo territoriale di venti membri ed elesse anche Jan Žižka.",
    "imageAlt": "Panorama di Čáslav da Filipov, con il centro storico e le torri delle chiese",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Čáslav – koningsstad van Jan Žižka met gotische muren en de Otakartoren | Europe Explorer",
    "description": "Ontdek Čáslav met de Sint-Petrus-en-Pauluskerk, de Otakartoren, middeleeuwse vestingwerken en de Hussietenvergadering van 1421.",
    "kicker": "Een koningsstad in het hart van de Hussietengeschiedenis",
    "lead": "Čáslav heeft de herkenbare plattegrond van een middeleeuwse koningsstad behouden. De toren van de Sint-Petrus-en-Pauluskerk steekt boven het historische centrum uit; resten van de oude stadsmuren herinneren aan een bepalende periode in de Boheemse geschiedenis.",
    "support": "Ontdek op de kaart van Europe Explorer het historische plein, de Sint-Petrus-en-Pauluskerk, de Otakartoren en andere plekken in Čáslav.",
    "cta": "Ontdek Čáslav op de kaart",
    "storyTitle": "Een stad midden in de Hussietengeschiedenis",
    "story": "Čáslav ontstond rond het midden van de dertiende eeuw onder Přemysl Otakar II, aan een van de belangrijkste routes tussen Bohemen en Moravië. De gotische plattegrond is nog altijd goed herkenbaar: een ruim centraal plein wordt omringd door een regelmatig stratenpatroon en laat zien hoe de koningsstad bewust werd aangelegd. De historische kern was ooit beschermd door muren met vier poorten; ongeveer een derde van de vestingwerken is bewaard gebleven, evenals de ronde Otakartoren bij de voormalige Brodpoort. De Sint-Petrus-en-Pauluskerk bepaalt de skyline. De vroeggotische bouw begon aan het einde van de dertiende eeuw en nam een oudere romaanse Sint-Michaëlskerk in zich op. In juni 1421 kwam hier de landdag van Čáslav bijeen.",
    "factLabel": "Wist je dat?",
    "fact": "In juni 1421 kwam de landdag van Čáslav bijeen in de Sint-Petrus-en-Pauluskerk. Deze stelde een bestuur van twintig leden in en koos Jan Žižka als een van hen.",
    "imageAlt": "Panorama van Čáslav vanaf Filipov, met de historische binnenstad en kerktorens",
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
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Tschaslau', 'Caslav'], description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: DESTINATION.lat, longitude: DESTINATION.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const discoveryHtml = await destinationDiscoveryHtml(lang, 'cz-caslav')
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:secure_url" content="' + PHOTO.src + '"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="853">',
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
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="853" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discoveryHtml, '</main>', '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
