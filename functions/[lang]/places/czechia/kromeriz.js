import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/kromeriz'
const CENTER = { lat: '49.2994', lon: '17.3932', zoom: '16' }
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Z%C3%A1mek_Krom%C4%9B%C5%99%C3%AD%C5%BE.JPG/1280px-Z%C3%A1mek_Krom%C4%9B%C5%99%C3%AD%C5%BE.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Z%C3%A1mek_Krom%C4%9B%C5%99%C3%AD%C5%BE.JPG',
  author: 'Bjalek Michal',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}
const SUPPORTED = ["cs","de","en","es","fr","it","nl"]
const COUNTRY = {
  "cs": "Česká republika",
  "de": "Tschechien",
  "en": "Czechia",
  "es": "Chequia",
  "fr": "Tchéquie",
  "it": "Cechia",
  "nl": "Tsjechië"
}
const REGION = {
  cs: 'Střední Morava', de: 'Mittelmähren', en: 'Central Moravia',
  es: 'Moravia Central', fr: 'Moravie centrale',
  it: 'Moravia centrale', nl: 'Centraal-Moravië'
}
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Kroměříž – zahrady a zámek UNESCO | Europe Explorer",
    "description": "Objevte kroměřížský soubor UNESCO: Arcibiskupský zámek, Květnou zahradu s rotundou a kolonádou i rozlehlou Podzámeckou zahradu.",
    "kicker": "Tři památky, jeden výjimečný barokní celek",
    "lead": "Květná zahrada s geometrickými záhony, Podzámecká zahrada jako rozlehlý park a Arcibiskupský zámek tvoří jedinečný soubor, který Kroměříži zajistil místo na seznamu UNESCO.",
    "support": "Prozkoumejte na mapě Europe Exploreru všechny tři části památky UNESCO, historické centrum i další zajímavá místa Kroměříže.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Zahrady a zámek, které uchovávají vrchol barokního umění",
    "story": "Kroměříž vyrostla u brodu přes Moravu na křižovatce obchodních cest. První zmínka o místě zvaném Cromesir pochází z roku 1141; městem se stala ve 13. století. Její podobu ovlivnili olomoučtí biskupové, zejména Karel II. z Lichtenštejna-Kastelkornu, který po třicetileté válce obnovil rezidenci a vytvořil reprezentativní zahradní celek. Květná zahrada, založená v letech 1665–1675, je mistrovským dílem raně barokní geometrie. Kolem centrální rotundy se rozvíjejí vodní prvky, bludiště a 244 metrů dlouhá kolonáda se sochařskou výzdobou. Podzámecká zahrada nabízí odlišný zážitek: rozlehlý krajinářský park s cennými stromy a vodními plochami. Spolu s Arcibiskupským zámkem tvoří obě zahrady mimořádně zachovaný soubor barokní rezidence, zapsaný na Seznam světového dědictví UNESCO 5. prosince 1998.",
    "factLabel": "Věděli jste?",
    "fact": "Květná zahrada vznikala v letech 1665–1675. Její kolonáda měří 244 metrů a uprostřed stojí rotunda.",
    "imageAlt": "Arcibiskupský zámek v Kroměříži, součást památky Zahrady a zámek v Kroměříži zapsané na seznamu UNESCO",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Kremsier – UNESCO-Welterbe mit Schloss und Gärten | Europe Explorer",
    "description": "Entdecken Sie das UNESCO-Ensemble von Kremsier: Erzbischöfliches Schloss, Blumengarten mit Rotunde und Kolonnade sowie den weitläufigen Schlossgarten.",
    "kicker": "Drei Sehenswürdigkeiten, ein einzigartiges Barockensemble",
    "lead": "Der geometrisch angelegte Blumengarten, der weitläufige Schlossgarten und das Erzbischöfliche Schloss bilden ein außergewöhnliches Ensemble des europäischen Barock.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte alle drei Teile des UNESCO-Ensembles, die Altstadt und weitere Sehenswürdigkeiten von Kremsier.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Gärten und Schloss als Meisterwerke barocker Residenzkultur",
    "story": "Kroměříž entstand an einer Furt über die March. Der Ort wird 1141 als Cromesir erwähnt und erhielt im 13. Jahrhundert Stadtrecht. Prägend war Bischof Karl II. von Liechtenstein-Kastelkorn, der nach dem Dreißigjährigen Krieg die Residenz wiederaufbaute und Gärten anlegen ließ. Der Blumengarten, zwischen 1665 und 1675 geschaffen, ist ein Meisterwerk barocker Geometrie: Um eine zentrale Rotunde liegen Wasserspiele, Labyrinthe und eine 244 Meter lange Kolonnade mit Statuen. Der Schlossgarten bildet dazu einen Kontrast – einen weitläufigen Landschaftspark mit alten Bäumen und Wasserflächen. Zusammen mit dem Erzbischöflichen Schloss bilden beide Gärten ein außergewöhnlich gut erhaltenes Ensemble einer barocken Fürstenresidenz. Am 5. Dezember 1998 wurde es in die UNESCO-Welterbeliste aufgenommen.",
    "factLabel": "Schon gewusst?",
    "fact": "Der Blumengarten entstand zwischen 1665 und 1675. Seine Kolonnade ist 244 Meter lang; im Zentrum steht eine Rotunde.",
    "imageAlt": "Das Erzbischöfliche Schloss in Kremsier als Teil des UNESCO-Welterbes Gärten und Schloss von Kroměříž",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Kroměříž – UNESCO Gardens and Archbishop’s Château | Europe Explorer",
    "description": "Explore Kroměříž’s UNESCO ensemble: the Archbishop’s Château, geometric Flower Garden and expansive Chateau Garden in Moravia.",
    "kicker": "Three landmarks, one remarkable Baroque ensemble",
    "lead": "The formal Flower Garden, the expansive Chateau Garden and the Archbishop’s Château form an exceptional Baroque ensemble that gives Kroměříž its UNESCO status.",
    "support": "Explore all three parts of the UNESCO property, the historic centre and more of Kroměříž on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "Gardens and a château preserving the art of the Baroque age",
    "story": "Kroměříž grew beside a ford across the River Morava. Recorded as Cromesir in 1141, it became a town in the thirteenth century. Its character was shaped by Bishop Karl II von Liechtenstein-Castelcorn, who rebuilt the residence after the Thirty Years’ War and created a remarkable garden ensemble. Laid out between 1665 and 1675, the Flower Garden is a masterpiece of early Baroque geometry, with a central rotunda, fountains, mazes and a 244-metre colonnade decorated with statues. The Chateau Garden offers a contrasting landscape park with mature trees and water features. Together with the Archbishop’s Château, both gardens form an exceptionally well-preserved Baroque princely residence. The ensemble joined the UNESCO World Heritage List on 5 December 1998.",
    "factLabel": "Did you know?",
    "fact": "The Flower Garden was laid out between 1665 and 1675. Its colonnade is 244 metres long, and a rotunda marks its centre.",
    "imageAlt": "The Archbishop’s Château in Kroměříž, part of the UNESCO-listed Gardens and Castle at Kroměříž",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Kroměříž – jardines y palacio UNESCO en Moravia | Europe Explorer",
    "description": "Descubre el conjunto UNESCO de Kroměříž: el Palacio Arzobispal, el Jardín de las Flores y el amplio Jardín del Palacio.",
    "kicker": "Tres monumentos, un conjunto barroco excepcional",
    "lead": "El Jardín de las Flores, de trazado geométrico, el extenso Jardín del Palacio y el Palacio Arzobispal forman un conjunto barroco único reconocido por la UNESCO.",
    "support": "Explora en el mapa de Europe Explorer los tres elementos del conjunto UNESCO, el centro histórico y otros lugares de Kroměříž.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Jardines y palacio que conservan el esplendor del Barroco",
    "story": "Kroměříž nació junto a un vado del río Morava. Documentado como Cromesir en 1141, obtuvo rango de ciudad en el siglo XIII. Su carácter quedó marcado por el obispo Carlos II de Liechtenstein-Castelcorn, quien reconstruyó la residencia tras la guerra de los Treinta Años y creó un conjunto de jardines. Diseñado entre 1665 y 1675, el Jardín de las Flores es una obra maestra barroca, con rotonda central, fuentes, laberintos y una columnata de 244 metros con esculturas. El Jardín del Palacio ofrece un contraste: un extenso parque paisajístico con árboles valiosos y estanques. Junto con el Palacio Arzobispal, ambos jardines forman un conjunto excepcionalmente bien conservado de residencia principesca barroca. Fue inscrito en la Lista del Patrimonio Mundial de la UNESCO el 5 de diciembre de 1998.",
    "factLabel": "¿Sabías que…?",
    "fact": "El Jardín de las Flores se creó entre 1665 y 1675. Su columnata mide 244 metros y tiene una rotonda central.",
    "imageAlt": "El Palacio Arzobispal de Kroměříž, parte del conjunto UNESCO de jardines y palacio",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Kroměříž – jardins et château inscrits à l’UNESCO | Europe Explorer",
    "description": "Découvrez l’ensemble UNESCO de Kroměříž : château archiépiscopal, Jardin des Fleurs géométrique et vaste Jardin du Château.",
    "kicker": "Trois monuments, un ensemble baroque exceptionnel",
    "lead": "Le Jardin des Fleurs aux tracés géométriques, le vaste Jardin du Château et le château archiépiscopal forment un ensemble baroque remarquable inscrit à l’UNESCO.",
    "support": "Explorez sur la carte Europe Explorer les trois composantes du site UNESCO, le centre historique et les autres lieux de Kroměříž.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Des jardins et un château témoins de l’art baroque",
    "story": "Kroměříž s’est développée près d’un gué sur la Morava. Mentionné en 1141 sous le nom de Cromesir, le lieu devient une ville au XIIIe siècle. L’évêque Charles II de Liechtenstein-Castelcorn marque son histoire en reconstruisant la résidence après la guerre de Trente Ans et en créant des jardins. Aménagé entre 1665 et 1675, le Jardin des Fleurs est un chef-d’œuvre baroque avec rotonde, fontaines, labyrinthes et colonnade de 244 mètres ornée de statues. Le Jardin du Château offre un contraste : un vaste parc paysager aux arbres remarquables et plans d’eau. Avec le château archiépiscopal, les deux jardins forment un ensemble exceptionnellement bien conservé de résidence princière baroque. Il est inscrit au patrimoine mondial de l’UNESCO depuis le 5 décembre 1998.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le Jardin des Fleurs a été aménagé entre 1665 et 1675. Sa colonnade mesure 244 mètres et s’organise autour d’une rotonde.",
    "imageAlt": "Le château archiépiscopal de Kroměříž, composante de l’ensemble UNESCO des jardins et du château",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Kroměříž – giardini e castello patrimonio UNESCO | Europe Explorer",
    "description": "Scopri il complesso UNESCO di Kroměříž: Castello arcivescovile, Giardino dei Fiori geometrico e vasto Giardino del Castello.",
    "kicker": "Tre monumenti, un eccezionale complesso barocco",
    "lead": "Il Giardino dei Fiori, con il suo disegno geometrico, il vasto Giardino del Castello e il Castello arcivescovile formano uno straordinario insieme barocco riconosciuto dall’UNESCO.",
    "support": "Esplora sulla mappa di Europe Explorer le tre parti del sito UNESCO, il centro storico e gli altri luoghi di Kroměříž.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Giardini e castello che custodiscono l’arte del Barocco",
    "story": "Kroměříž nacque accanto a un guado sul fiume Morava. Documentato nel 1141 come Cromesir, divenne città nel XIII secolo. Il vescovo Carlo II di Liechtenstein-Castelcorn ne segnò la storia ricostruendo la residenza dopo la guerra dei Trent’anni e creando un complesso di giardini. Realizzato tra il 1665 e il 1675, il Giardino dei Fiori è un capolavoro barocco con rotonda centrale, fontane, labirinti e un colonnato di 244 metri decorato con statue. Il Giardino del Castello offre invece un vasto parco paesaggistico con alberi secolari e specchi d’acqua. Insieme al Castello arcivescovile, i due giardini formano una residenza principesca barocca eccezionalmente ben conservata. Il sito è nella Lista del Patrimonio Mondiale UNESCO dal 5 dicembre 1998.",
    "factLabel": "Lo sapevi?",
    "fact": "Il Giardino dei Fiori fu realizzato tra il 1665 e il 1675. Il colonnato è lungo 244 metri e al centro si trova una rotonda.",
    "imageAlt": "Il Castello arcivescovile di Kroměříž, parte del complesso UNESCO di giardini e castello",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Kroměříž – UNESCO-tuinen en kasteel | Europe Explorer",
    "description": "Ontdek het UNESCO-ensemble van Kroměříž: het aartsbisschoppelijk kasteel, de geometrische Bloementuin en de uitgestrekte Kasteeltuin.",
    "kicker": "Drie monumenten, één bijzonder barok ensemble",
    "lead": "De geometrische Bloementuin, de uitgestrekte Kasteeltuin en het aartsbisschoppelijk kasteel vormen samen een uitzonderlijk barok geheel op de UNESCO-Werelderfgoedlijst.",
    "support": "Ontdek op de Europe Explorer-kaart alle drie onderdelen van het UNESCO-erfgoed, de historische binnenstad en meer van Kroměříž.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Tuinen en een kasteel als getuigen van de barok",
    "story": "Kroměříž ontstond bij een voorde in de Morava. De plaats wordt in 1141 vermeld als Cromesir en kreeg in de dertiende eeuw stadsrechten. Bisschop Karl II von Liechtenstein-Castelcorn gaf de stad haar karakter: na de Dertigjarige Oorlog herbouwde hij de residentie en liet hij tuinen aanleggen. De Bloementuin, uit 1665–1675, is een meesterwerk van vroegbarokke geometrie met een centrale rotonde, fonteinen, doolhoven en een 244 meter lange colonnade met beelden. De Kasteeltuin vormt een contrast als landschapspark met oude bomen en waterpartijen. Samen met het aartsbisschoppelijk kasteel vormen beide tuinen een uitzonderlijk gaaf bewaard ensemble van een barokke vorstelijke residentie. Het geheel staat sinds 5 december 1998 op de Werelderfgoedlijst van UNESCO.",
    "factLabel": "Wist je dat?",
    "fact": "De Bloementuin werd tussen 1665 en 1675 aangelegd. De colonnade is 244 meter lang en heeft een centrale rotonde.",
    "imageAlt": "Het aartsbisschoppelijk kasteel van Kroměříž, onderdeel van het UNESCO-erfgoed tuinen en kasteel",
    "back": "Terug naar Europe Explorer"
  }
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb">' +
    '<a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<a href="/' + lang + '/places/czechia/central-moravia">' + escapeHtml(REGION[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<span aria-current="page">Kroměříž</span></nav>'
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Kroměříž',
      alternateName: ['Kremsier', 'Wallachisch Meseritsch'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Kroměříž District, Zlín Region' },
      geo: { '@type': 'GeoCoordinates', latitude: 49.2994, longitude: 17.3932 },
      description: t.description,
      url: canonical,
      image: PHOTO.src
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + '/places/czechia/central-moravia' },
        { '@type': 'ListItem', position: 3, name: 'Kroměříž', item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-kromeriz')
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.breadcrumb{margin-bottom:28px}.eyebrow,.kicker,.footer{font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style>',
    '</head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main>',
    '<section class="hero"><div class="crumb">' + breadcrumbHtml(lang) + '</div><div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Kroměříž</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="3872" height="2592" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
