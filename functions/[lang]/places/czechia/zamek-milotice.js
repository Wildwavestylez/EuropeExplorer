import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const ID = 'cz-zamek-milotice'
const SLUG = '/places/czechia/zamek-milotice'
const CENTER = { lat: '48.9547708', lon: '17.1429634', zoom: '16' }
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Z%C3%A1mek_Milotice.JPG/1280px-Z%C3%A1mek_Milotice.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Z%C3%A1mek_Milotice.JPG",
  "author": "Jan Vykopal",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}

const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "name": "Zámek Milotice",
    "title": "Zámek Milotice – barokní perla jihovýchodní Moravy | Europe Explorer",
    "description": "Objevte Zámek Milotice: barokní sídlo rodu Serényiů s francouzskou zahradou, jízdárnou, oranžeriemi a historickými interiéry.",
    "kicker": "Barokní zámek obklopený zahradami a příběhy šlechtických rodů",
    "lead": "Uprostřed jihomoravské krajiny se otevírá slavnostní nádvoří Zámku Milotice. Čtyři křídla, nárožní věže, sochařsky zdobený most a zahrada vytvářejí jeden z nejpůsobivějších barokních areálů Moravy.",
    "support": "Prozkoumejte zámek, čestné nádvoří, zahradu i okolní krajinu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Zámek Milotice na mapě",
    "storyTitle": "Od vodní tvrze k baroknímu letnímu sídlu",
    "factLabel": "Věděli jste?",
    "fact": "Francouzská barokní zahrada byla založena už roku 1716, tedy ještě před hlavní přestavbou zámku.",
    "imageAlt": "Barokní průčelí Zámku Milotice s nárožními věžemi, sochařským mostem a vodním příkopem",
    "back": "Zpět na Europe Explorer",
    "story": "Milotické sídlo má starší kořeny, než napovídá jeho dnešní barokní podoba. Předcházela mu vodní tvrz, jejíž někdejší příkop se v areálu dochoval dodnes. Na konci 16. století ji Bernard Ludvík Tovar z Enzesfeldu proměnil v renesanční čtyřkřídlý zámek s arkádami. Stavbu poznamenaly válečné vpády a požár roku 1663; v 70. letech 17. století proto přibylo další patro a nárožní věže. Zásadní proměnu přinesl rod Serényiů. Karel Antonín Serényi nechal v letech 1719–1725 a 1738–1743 vybudovat reprezentativní barokní sídlo, které si zachovalo původní čtyřkřídlou dispozici. Vznikla salla terrena, slavnostní sál, přístupový most, jízdárna, konírna a dvě oranžerie; zahrada získala francouzské barokní uspořádání. Interiéry zdobily fresky, štukatury i umělecké řemeslo. Po posledních soukromých majitelích z rodu Seilern-Aspang byl zámek zpřístupněn veřejnosti v roce 1948. Dnes návštěvnická instalace připomíná nejen barokní reprezentaci, ale také každodenní život poslední šlechtické rodiny."
  },
  "de": {
    "locale": "de_DE",
    "name": "Schloss Milotice",
    "title": "Schloss Milotice – barockes Juwel Südmährens | Europe Explorer",
    "description": "Entdecken Sie Schloss Milotice mit seinem französischen Barockgarten, der Reithalle, den Orangerien und historischen Innenräumen.",
    "kicker": "Ein Barockschloss zwischen Gartenkunst und Adelsgeschichte",
    "lead": "In der südmährischen Landschaft öffnet sich der festliche Ehrenhof von Schloss Milotice. Vier Flügel, Ecktürme, eine skulpturengeschmückte Brücke und der Garten bilden ein außergewöhnliches Barockensemble.",
    "support": "Entdecken Sie das Schloss, den Ehrenhof, den Garten und die umliegende Landschaft auf der Europe-Explorer-Karte.",
    "cta": "Schloss Milotice auf der Karte entdecken",
    "storyTitle": "Von der Wasserburg zum barocken Sommersitz",
    "factLabel": "Schon gewusst?",
    "fact": "Der französische Barockgarten wurde bereits 1716 angelegt – noch vor dem großen Umbau des Schlosses.",
    "imageAlt": "Barocke Fassade von Schloss Milotice mit Ecktürmen, Skulpturenbrücke und ehemaligem Wassergraben",
    "back": "Zurück zu Europe Explorer",
    "story": "Die Geschichte des Adelssitzes von Milotice reicht weiter zurück, als seine heutige barocke Gestalt vermuten lässt. Am Anfang stand eine Wasserburg, an deren einstigen Graben die Anlage noch heute erinnert. Gegen Ende des 16. Jahrhunderts ließ Bernard Ludwig Tovar von Enzesfeld sie zu einem vierflügeligen Renaissance-Schloss mit Arkaden umbauen. Kriegerische Einfälle und der Brand von 1663 beschädigten das Gebäude; in den 1670er Jahren kamen deshalb ein weiteres Geschoss und die Ecktürme hinzu. Die entscheidende Veränderung brachte die Familie Serényi. Karl Anton Serényi ließ 1719–1725 und erneut 1738–1743 eine repräsentative Barockresidenz schaffen, wobei der ursprüngliche Vierflügelgrundriss erhalten blieb. Es entstanden die Sala terrena, ein Festsaal, die Zufahrtsbrücke, Reithalle, Stallungen und zwei Orangerien; der Garten erhielt seine französische barocke Gestaltung. Fresken, Stuck und kunsthandwerkliche Details prägten die Innenräume. Nach dem letzten privaten Eigentümergeschlecht Seilern-Aspang wurde das Schloss 1948 der Öffentlichkeit zugänglich gemacht. Die heutige Ausstellung erzählt sowohl von höfischer Repräsentation als auch vom Alltag der letzten Adelsfamilie."
  },
  "en": {
    "locale": "en_GB",
    "name": "Milotice Chateau",
    "title": "Milotice Chateau – a Baroque jewel of South Moravia | Europe Explorer",
    "description": "Discover Milotice Chateau, its French Baroque garden, riding hall, orangery buildings and historic interiors.",
    "kicker": "A Baroque residence framed by gardens and aristocratic history",
    "lead": "In the South Moravian countryside, the ceremonial courtyard of Milotice Chateau opens up behind a sculpted bridge. Four wings, corner towers and formal gardens create one of Moravia’s most distinctive Baroque ensembles.",
    "support": "Explore the chateau, courtyard, gardens and surrounding landscape on the Europe Explorer map.",
    "cta": "Explore Milotice Chateau on the map",
    "storyTitle": "From a moated stronghold to a Baroque summer residence",
    "factLabel": "Did you know?",
    "fact": "The French Baroque garden was laid out in 1716, before the chateau’s principal transformation.",
    "imageAlt": "Baroque facade of Milotice Chateau with corner towers, sculpted bridge and former moat",
    "back": "Back to Europe Explorer",
    "story": "The story of Milotice begins long before the chateau acquired its present Baroque appearance. Its predecessor was a moated stronghold, and traces of the old moat can still be seen around the estate. In the late sixteenth century, Bernard Ludwig Tovar of Enzesfeld transformed it into a four-wing Renaissance residence with arcades. Military incursions and a devastating fire in 1663 damaged the building; corner towers and an additional storey followed during its reconstruction in the 1670s. The decisive chapter began under the Serényi family. Karl Anton Serényi commissioned an ambitious Baroque transformation in two phases, from 1719 to 1725 and from 1738 to 1743, while retaining the four-wing plan. The works added a sala terrena, a reception hall and an ornamental entrance bridge, followed by a riding hall, stables and two orangery buildings. The grounds were shaped around a French Baroque garden, first established in 1716. Inside, frescoes, stucco decoration and finely crafted furnishings gave the residence its ceremonial character. After the Seilern-Aspang family, the last private owners, the chateau opened to the public in 1948. Its displays now connect the splendour of the Baroque residence with glimpses of the household life of its final aristocratic occupants."
  },
  "es": {
    "locale": "es_ES",
    "name": "Palacio de Milotice",
    "title": "Palacio de Milotice – joya barroca de Moravia del Sur | Europe Explorer",
    "description": "Descubre el Palacio de Milotice, su jardín barroco francés, la escuela ecuestre, las orangéries y sus interiores históricos.",
    "kicker": "Una residencia barroca entre jardines e historia aristocrática",
    "lead": "En el paisaje de Moravia del Sur se abre el patio de honor del Palacio de Milotice. Sus cuatro alas, torres angulares, puente escultórico y jardines forman uno de los conjuntos barrocos más singulares de Moravia.",
    "support": "Explora el palacio, el patio de honor, los jardines y el paisaje cercano en el mapa de Europe Explorer.",
    "cta": "Explorar el Palacio de Milotice en el mapa",
    "storyTitle": "De fortaleza con foso a residencia barroca de verano",
    "factLabel": "¿Sabías que…?",
    "fact": "El jardín barroco francés se creó en 1716, antes de la gran transformación arquitectónica del palacio.",
    "imageAlt": "Fachada barroca del Palacio de Milotice con torres angulares, puente escultórico y antiguo foso",
    "back": "Volver a Europe Explorer",
    "story": "La historia de la residencia de Milotice comenzó mucho antes de que adquiriera su aspecto barroco actual. En el origen hubo una fortaleza rodeada de agua, cuyo antiguo foso todavía deja huella en el recinto. A finales del siglo XVI, Bernard Ludwig Tovar de Enzesfeld la transformó en un palacio renacentista de cuatro alas con arcadas. Las incursiones militares y el incendio de 1663 dañaron el edificio; durante la reconstrucción de la década de 1670 se añadieron un piso y torres en las esquinas. La transformación decisiva llegó con la familia Serényi. Karl Anton Serényi impulsó dos grandes fases de obras barrocas, entre 1719 y 1725 y entre 1738 y 1743, conservando la planta de cuatro alas. Se construyeron la sala terrena, un salón representativo y el puente de acceso, además de la escuela ecuestre, las caballerizas y dos orangéries. Los jardines adoptaron el diseño del jardín barroco francés, creado ya en 1716. Los interiores recibieron frescos, estucos y una decoración refinada. Tras los últimos propietarios privados, la familia Seilern-Aspang, el palacio abrió al público en 1948. La exposición actual muestra tanto la representación aristocrática como aspectos de la vida cotidiana de sus últimos habitantes."
  },
  "fr": {
    "locale": "fr_FR",
    "name": "Château de Milotice",
    "title": "Château de Milotice – joyau baroque de Moravie du Sud | Europe Explorer",
    "description": "Découvrez le château de Milotice, son jardin baroque à la française, son manège, ses orangeries et ses intérieurs historiques.",
    "kicker": "Une résidence baroque entre art des jardins et histoire nobiliaire",
    "lead": "Au cœur de la campagne morave du Sud s’ouvre la cour d’honneur du château de Milotice. Ses quatre ailes, ses tours d’angle, son pont orné de sculptures et ses jardins composent un ensemble baroque remarquable.",
    "support": "Explorez le château, la cour d’honneur, les jardins et les paysages environnants sur la carte Europe Explorer.",
    "cta": "Explorer le château de Milotice sur la carte",
    "storyTitle": "De la forteresse à douves à la résidence d’été baroque",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le jardin baroque à la française fut aménagé dès 1716, avant la grande transformation du château.",
    "imageAlt": "Façade baroque du château de Milotice avec tours d’angle, pont sculpté et ancien fossé",
    "back": "Retour à Europe Explorer",
    "story": "L’histoire de la résidence de Milotice est bien antérieure à son apparence baroque actuelle. Elle fut d’abord une forteresse entourée d’eau, dont l’ancien fossé reste visible dans le domaine. À la fin du XVIe siècle, Bernard Ludwig Tovar d’Enzesfeld la transforma en château Renaissance à quatre ailes et arcades. Les incursions militaires puis l’incendie de 1663 endommagèrent l’édifice ; lors de la reconstruction des années 1670, on ajouta un étage et des tours d’angle. Le tournant décisif fut donné par la famille Serényi. Karl Anton Serényi fit entreprendre deux campagnes de travaux baroques, de 1719 à 1725 puis de 1738 à 1743, tout en conservant le plan quadrangulaire. La salle terrena, un salon de réception et le pont d’accès furent réalisés, puis vinrent le manège, les écuries et deux orangeries. Les jardins furent organisés autour d’un jardin baroque à la française créé dès 1716. À l’intérieur, fresques, stucs et mobilier raffiné soulignaient le prestige de la demeure. Après la famille Seilern-Aspang, ses derniers propriétaires privés, le château ouvrit au public en 1948. La visite actuelle évoque à la fois le faste baroque et la vie quotidienne de ses derniers occupants aristocratiques."
  },
  "it": {
    "locale": "it_IT",
    "name": "Castello di Milotice",
    "title": "Castello di Milotice – gioiello barocco della Moravia meridionale | Europe Explorer",
    "description": "Scopri il Castello di Milotice, il giardino barocco alla francese, il maneggio, le aranciere e gli interni storici.",
    "kicker": "Una residenza barocca tra giardini e storia aristocratica",
    "lead": "Nella campagna della Moravia meridionale si apre il cortile d’onore del Castello di Milotice. Quattro ali, torri angolari, un ponte ornato di sculture e giardini formano uno dei complessi barocchi più suggestivi della Moravia.",
    "support": "Esplora il castello, il cortile d’onore, i giardini e il paesaggio circostante sulla mappa di Europe Explorer.",
    "cta": "Esplora il Castello di Milotice sulla mappa",
    "storyTitle": "Da fortezza con fossato a residenza estiva barocca",
    "factLabel": "Lo sapevi?",
    "fact": "Il giardino barocco alla francese fu realizzato già nel 1716, prima della grande trasformazione del castello.",
    "imageAlt": "Facciata barocca del Castello di Milotice con torri angolari, ponte decorato e antico fossato",
    "back": "Torna a Europe Explorer",
    "story": "La storia della residenza di Milotice è molto più antica dell’attuale veste barocca. In origine vi era una fortezza circondata dall’acqua, di cui il vecchio fossato lascia ancora tracce nel complesso. Alla fine del XVI secolo Bernard Ludwig Tovar di Enzesfeld la trasformò in un castello rinascimentale a quattro ali con portici. Le incursioni militari e l’incendio del 1663 danneggiarono l’edificio; durante la ricostruzione degli anni Settanta del Seicento furono aggiunti un piano e le torri angolari. La svolta decisiva arrivò con la famiglia Serényi. Karl Anton Serényi promosse due fasi di trasformazione barocca, dal 1719 al 1725 e dal 1738 al 1743, mantenendo la pianta a quattro ali. Furono realizzati la sala terrena, un salone di rappresentanza e il ponte d’accesso, seguiti dal maneggio, dalle scuderie e da due aranciere. I giardini furono organizzati secondo il modello francese, già avviato nel 1716. Gli interni vennero arricchiti da affreschi, stucchi e arredi raffinati. Dopo la famiglia Seilern-Aspang, ultimi proprietari privati, il castello fu aperto al pubblico nel 1948. Oggi il percorso di visita racconta sia il fasto barocco sia la vita quotidiana degli ultimi abitanti aristocratici."
  },
  "nl": {
    "locale": "nl_NL",
    "name": "Kasteel Milotice",
    "title": "Kasteel Milotice – barok juweel van Zuid-Moravië | Europe Explorer",
    "description": "Ontdek kasteel Milotice met zijn Franse baroktuin, rijhal, oranjerieën en historische interieurs.",
    "kicker": "Een barokke residentie omgeven door tuinkunst en adellijke geschiedenis",
    "lead": "In het landschap van Zuid-Moravië opent de erehof van kasteel Milotice zich achter een rijk versierde brug. Vier vleugels, hoektorens en formele tuinen vormen een bijzonder barok ensemble.",
    "support": "Verken het kasteel, de erehof, de tuinen en het omliggende landschap op de kaart van Europe Explorer.",
    "cta": "Ontdek kasteel Milotice op de kaart",
    "storyTitle": "Van waterburcht tot barok zomerverblijf",
    "factLabel": "Wist je dat?",
    "fact": "De Franse baroktuin werd al in 1716 aangelegd, nog vóór de grote verbouwing van het kasteel.",
    "imageAlt": "Barokke gevel van kasteel Milotice met hoektorens, beeldhouwwerk op de brug en voormalige slotgracht",
    "back": "Terug naar Europe Explorer",
    "story": "De geschiedenis van de adellijke residentie in Milotice begon lang voordat het kasteel zijn huidige barokke uiterlijk kreeg. Eerst stond hier een waterburcht; sporen van de voormalige gracht zijn nog altijd op het terrein zichtbaar. Aan het einde van de zestiende eeuw liet Bernard Ludwig Tovar van Enzesfeld deze verbouwen tot een renaissancekasteel met vier vleugels en arcaden. Oorlogsschade en de brand van 1663 troffen het gebouw zwaar. Bij de wederopbouw in de jaren 1670 kwamen er een extra verdieping en hoektorens bij. De grote verandering volgde onder de familie Serényi. Karl Anton Serényi liet het kasteel in twee fasen, van 1719 tot 1725 en van 1738 tot 1743, tot een representatieve barokresidentie omvormen, met behoud van de oorspronkelijke vierkante opzet. Er kwamen een sala terrena, een ontvangstzaal en een monumentale toegangsbrug, gevolgd door een rijhal, stallen en twee oranjerieën. De tuinen kregen hun Franse barokke aanleg, die al in 1716 was begonnen. Binnen zorgden fresco’s, stucwerk en verfijnde decoratie voor een passende uitstraling. Na de familie Seilern-Aspang, de laatste particuliere eigenaars, werd het kasteel in 1948 voor publiek geopend. De huidige presentatie vertelt zowel over de barokke pracht als over het dagelijks leven van de laatste adellijke bewoners."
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
    '<span aria-current="page">' + escapeHtml(LANGS[lang].name) + '</span></nav>'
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
      '@type': 'TouristAttraction',
      name: 'Zámek Milotice',
      alternateName: ['Milotice Chateau', 'Schloss Milotice', 'Palacio de Milotice', 'Château de Milotice'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'South Moravian Region, Czechia' },
      geo: { '@type': 'GeoCoordinates', latitude: 48.9547708, longitude: 17.1429634 },
      description: t.description,
      url: canonical,
      image: PHOTO.src
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: LANGS[lang].name, item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, ID)
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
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
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.name) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="3008" height="2000" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
