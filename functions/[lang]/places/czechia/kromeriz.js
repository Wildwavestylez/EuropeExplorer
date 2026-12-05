import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/kromeriz'
const CENTER = { lat: '49.2994', lon: '17.3932', zoom: '16' }
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/Krom%C4%9B%C5%99%C3%AD%C5%BE%2C_Arcibiskupsk%C3%BD_z%C3%A1mek_%2804%29.jpg/768px-Krom%C4%9B%C5%99%C3%AD%C5%BE%2C_Arcibiskupsk%C3%BD_z%C3%A1mek_%2804%29.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Krom%C4%9B%C5%99%C3%AD%C5%BE,_Arcibiskupsk%C3%BD_z%C3%A1mek_(04).jpg',
  author: 'Radim Holiš',
  license: 'CC BY-SA 3.0 CZ',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/cz/'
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
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Kroměříž – UNESCO zámek, Květná zahrada a barokní poklad Moravy | Europe Explorer",
    "description": "Objevte Kroměříž: Arcibiskupský zámek, Podzámeckou a Květnou zahradu zapsané na seznamu UNESCO i příběh města, kde zasedal říšský sněm.",
    "kicker": "Barokní rezidence, zahrady a příběh evropského významu",
    "lead": "Kroměříž si vysloužila přezdívku Hanácké Athény. Arcibiskupský zámek, dvě výjimečné zahrady a podloubí historického centra vytvářejí soubor, který patří ke klenotům evropského baroka.",
    "support": "Na mapě Europe Exploreru objevujte zámek, obě zahrady, historické náměstí i další místa Kroměříže a okolí.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Město, v němž se barokní umění stalo evropským dědictvím",
    "story": "Kroměříž vyrostla u brodu přes řeku Moravu na křižovatce obchodních cest. První písemná zmínka o místě zvaném Cromesir pochází z roku 1141; městská práva získalo ve 13. století za olomouckého biskupa Bruna ze Schauenburku. Zásadní proměnu přinesla až druhá polovina 17. století. Biskup Karel II. z Lichtenštejna-Kastelkornu nechal po škodách třicetileté války přestavět rezidenci a vybudovat reprezentativní zahradní areál. Květná zahrada, založená v letech 1665–1675, uchovala pravidelnou barokní kompozici s rotundou, vodními prvky a 244 metrů dlouhou kolonádou. Podzámecká zahrada se naopak postupně proměnila v rozlehlý krajinářský park. Zámek s oběma zahradami byl roku 1998 zapsán na seznam UNESCO. Roku 1848 se zde navíc na čas usadil ústavodárný říšský sněm. Kroměříž tak spojuje zahradní umění, církevní moc i evropské politické dějiny.",
    "factLabel": "Věděli jste?",
    "fact": "Květná zahrada vznikala v letech 1665–1675 a její kolonáda měří 244 metrů.",
    "imageAlt": "Věž Arcibiskupského zámku v Kroměříži s hodinami a barokní architekturou",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Kremsier – UNESCO-Schloss, Blumengarten und barockes Erbe Mährens | Europe Explorer",
    "description": "Entdecken Sie Kremsier mit dem Erzbischöflichen Schloss, dem Blumen- und Schlossgarten sowie der Geschichte des Reichstags von 1848.",
    "kicker": "Barocke Residenz, Gärten und europäische Geschichte",
    "lead": "Kremsier wird oft als Athen der Hanna bezeichnet. Das Erzbischöfliche Schloss, zwei außergewöhnliche Gärten und die Arkaden der Altstadt bilden ein einzigartiges Ensemble des europäischen Barock.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte das Schloss, beide Gärten, den historischen Marktplatz und weitere Orte in Kremsier.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Eine Stadt, in der Barockkunst zum europäischen Erbe wurde",
    "story": "Kremsier entstand an einer Furt über die March und an der Kreuzung wichtiger Handelswege. Der Ort wird 1141 erstmals unter dem lateinischen Namen Cromesir erwähnt; im 13. Jahrhundert erhob ihn Bischof Bruno von Schauenburg zur Stadt. Seine prägende Gestalt erhielt Kremsier in der zweiten Hälfte des 17. Jahrhunderts. Bischof Karl II. von Liechtenstein-Kastelkorn ließ die Residenz nach den Verwüstungen des Dreißigjährigen Krieges neu gestalten und eine repräsentative Gartenanlage anlegen. Der Blumengarten, zwischen 1665 und 1675 geschaffen, bewahrt seine strenge barocke Komposition mit Rotunde, Wasseranlagen und einer 244 Meter langen Kolonnade. Der Schlossgarten entwickelte sich dagegen allmählich zu einem weitläufigen Landschaftspark. Schloss und beide Gärten wurden 1998 in die UNESCO-Welterbeliste aufgenommen. Im Revolutionsjahr 1848 tagte außerdem zeitweise der konstituierende Reichstag in der Stadt. Kremsier verbindet damit Gartenkunst, kirchliche Macht und europäische Politikgeschichte.",
    "factLabel": "Schon gewusst?",
    "fact": "Der Blumengarten entstand zwischen 1665 und 1675; seine Kolonnade ist 244 Meter lang.",
    "imageAlt": "Uhrturm des Erzbischöflichen Schlosses in Kremsier mit barocker Architektur",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Kroměříž – UNESCO château, Flower Garden and Baroque heritage | Europe Explorer",
    "description": "Discover Kroměříž, its Archbishop’s Château, Flower Garden and Chateau Garden, and the city’s role in the political history of 1848.",
    "kicker": "A Baroque residence, remarkable gardens and a European story",
    "lead": "Known as the Athens of Haná, Kroměříž brings together an Archbishop’s Château, two remarkable historic gardens and an arcaded old town in one of Europe’s finest Baroque ensembles.",
    "support": "Explore the château, both gardens, the historic square and more places in and around Kroměříž on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "Where Baroque garden art became a European legacy",
    "story": "Kroměříž grew beside a ford across the River Morava, at the meeting point of important trade routes. The settlement appears in written records in 1141 as Cromesir and became a town in the thirteenth century under Bishop Bruno of Schauenburg. Its defining transformation came in the second half of the seventeenth century. Bishop Karl II von Liechtenstein-Castelcorn rebuilt the residence after the destruction of the Thirty Years’ War and created an ambitious garden ensemble. The Flower Garden, laid out between 1665 and 1675, preserves its formal Baroque design, with a central rotunda, water features and a 244-metre colonnade. The adjoining Chateau Garden gradually evolved into a spacious landscape park. Together with the château, both gardens were inscribed on the UNESCO World Heritage List in 1998. The city also entered European political history in 1848, when the Constituent Assembly of the Austrian Empire moved here for a time. Kroměříž is therefore more than a beautiful historic town: it is a meeting place of garden design, ecclesiastical power and political change.",
    "factLabel": "Did you know?",
    "fact": "The Flower Garden was created between 1665 and 1675, and its colonnade is 244 metres long.",
    "imageAlt": "Clock tower of the Archbishop’s Château in Kroměříž with Baroque architecture",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Kroměříž – palacio UNESCO, Jardín de las Flores y legado barroco | Europe Explorer",
    "description": "Descubre Kroměříž, el palacio arzobispal, sus jardines históricos y el papel de la ciudad en la historia política europea de 1848.",
    "kicker": "Residencia barroca, jardines excepcionales e historia europea",
    "lead": "Conocida como la Atenas de Haná, Kroměříž reúne un palacio arzobispal, dos jardines históricos extraordinarios y un casco antiguo porticado en uno de los conjuntos barrocos más notables de Europa.",
    "support": "Explora en el mapa de Europe Explorer el palacio, ambos jardines, la plaza histórica y otros rincones de Kroměříž y sus alrededores.",
    "cta": "Explorar en el mapa",
    "storyTitle": "La ciudad donde el arte barroco se convirtió en patrimonio europeo",
    "story": "Kroměříž nació junto a un vado del río Morava, en el cruce de importantes rutas comerciales. El lugar aparece documentado en 1141 con el nombre latino de Cromesir y obtuvo el rango de ciudad en el siglo XIII bajo el obispo Bruno de Schauenburg. Su transformación decisiva llegó en la segunda mitad del siglo XVII. El obispo Carlos II de Liechtenstein-Castelcorn reconstruyó la residencia tras los daños de la guerra de los Treinta Años y creó un ambicioso conjunto de jardines. El Jardín de las Flores, diseñado entre 1665 y 1675, conserva su composición barroca geométrica, con una rotonda central, juegos de agua y una columnata de 244 metros. El Jardín del Palacio evolucionó, en cambio, hasta convertirse en un amplio parque paisajístico. El palacio y ambos jardines ingresaron en la lista del Patrimonio Mundial de la UNESCO en 1998. En 1848, la ciudad también acogió temporalmente la Asamblea Constituyente del Imperio austríaco. Kroměříž une así el arte de los jardines, el poder eclesiástico y la historia política europea.",
    "factLabel": "¿Sabías que…?",
    "fact": "El Jardín de las Flores se creó entre 1665 y 1675 y su columnata mide 244 metros.",
    "imageAlt": "Torre del reloj del Palacio Arzobispal de Kroměříž con arquitectura barroca",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Kroměříž – château UNESCO, jardin des Fleurs et héritage baroque | Europe Explorer",
    "description": "Découvrez Kroměříž, son château archiépiscopal, ses jardins historiques et le rôle de la ville dans l’histoire politique de 1848.",
    "kicker": "Résidence baroque, jardins remarquables et histoire européenne",
    "lead": "Surnommée l’Athènes de la Haná, Kroměříž réunit un château archiépiscopal, deux jardins historiques exceptionnels et un centre ancien à arcades, dans un ensemble baroque remarquable.",
    "support": "Explorez sur la carte Europe Explorer le château, les deux jardins, la place historique et d’autres lieux de Kroměříž et de ses environs.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Une ville où l’art des jardins baroques est devenu patrimoine européen",
    "story": "Kroměříž s’est développée près d’un gué sur la Morava, au croisement d’importantes routes commerciales. Le lieu apparaît dans les sources en 1141 sous le nom latin de Cromesir et devient une ville au XIIIe siècle sous l’impulsion de l’évêque Bruno de Schauenburg. Sa transformation majeure survient dans la seconde moitié du XVIIe siècle. L’évêque Charles II de Liechtenstein-Castelcorn fait reconstruire la résidence après les ravages de la guerre de Trente Ans et aménager un ensemble de jardins prestigieux. Le Jardin des Fleurs, créé entre 1665 et 1675, conserve sa composition baroque géométrique, avec une rotonde centrale, des jeux d’eau et une colonnade de 244 mètres. Le Jardin du Château devient progressivement un vaste parc paysager. Le château et les deux jardins sont inscrits au patrimoine mondial de l’UNESCO en 1998. En 1848, la ville accueille également pendant quelque temps l’Assemblée constituante de l’Empire d’Autriche. Kroměříž associe ainsi art paysager, pouvoir ecclésiastique et histoire politique européenne.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le Jardin des Fleurs a été aménagé entre 1665 et 1675 ; sa colonnade mesure 244 mètres.",
    "imageAlt": "Tour-horloge du château archiépiscopal de Kroměříž et son architecture baroque",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Kroměříž – castello UNESCO, Giardino dei Fiori e patrimonio barocco | Europe Explorer",
    "description": "Scopri Kroměříž, il castello arcivescovile, i giardini storici e il ruolo della città nella storia politica europea del 1848.",
    "kicker": "Residenza barocca, giardini straordinari e storia europea",
    "lead": "Conosciuta come l’Atene della Haná, Kroměříž riunisce un castello arcivescovile, due giardini storici eccezionali e un centro antico porticato in uno dei complessi barocchi più preziosi d’Europa.",
    "support": "Esplora sulla mappa di Europe Explorer il castello, entrambi i giardini, la piazza storica e altri luoghi di Kroměříž e dintorni.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "La città in cui l’arte dei giardini barocchi divenne patrimonio europeo",
    "story": "Kroměříž nacque accanto a un guado sul fiume Morava, all’incrocio di importanti vie commerciali. Il luogo compare nei documenti nel 1141 con il nome latino di Cromesir e divenne città nel XIII secolo sotto il vescovo Bruno di Schauenburg. La trasformazione decisiva arrivò nella seconda metà del Seicento. Il vescovo Carlo II di Liechtenstein-Castelcorn ricostruì la residenza dopo le devastazioni della guerra dei Trent’anni e realizzò un ambizioso complesso di giardini. Il Giardino dei Fiori, progettato tra il 1665 e il 1675, conserva la sua rigorosa composizione barocca, con una rotonda centrale, giochi d’acqua e un colonnato lungo 244 metri. Il Giardino del Castello si trasformò invece gradualmente in un grande parco paesaggistico. Il castello e i due giardini entrarono nella lista del Patrimonio mondiale UNESCO nel 1998. Nel 1848 la città ospitò inoltre per un periodo l’Assemblea costituente dell’Impero austriaco. Kroměříž intreccia così arte dei giardini, potere ecclesiastico e storia politica europea.",
    "factLabel": "Lo sapevi?",
    "fact": "Il Giardino dei Fiori fu realizzato tra il 1665 e il 1675 e il suo colonnato è lungo 244 metri.",
    "imageAlt": "Torre dell’orologio del Castello arcivescovile di Kroměříž con architettura barocca",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Kroměříž – UNESCO-kasteel, Bloementuin en barok erfgoed | Europe Explorer",
    "description": "Ontdek Kroměříž met het aartsbisschoppelijk kasteel, de historische tuinen en de rol van de stad in de Europese geschiedenis van 1848.",
    "kicker": "Barokke residentie, bijzondere tuinen en Europese geschiedenis",
    "lead": "Kroměříž staat bekend als het Athene van Haná. Het aartsbisschoppelijk kasteel, twee bijzondere historische tuinen en de arcaden van de oude stad vormen samen een uitzonderlijk barok geheel.",
    "support": "Ontdek op de Europe Explorer-kaart het kasteel, beide tuinen, het historische plein en andere plekken in en rond Kroměříž.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Een stad waar barokke tuinkunst Europees erfgoed werd",
    "story": "Kroměříž ontstond bij een voorde in de rivier de Morava, op het kruispunt van belangrijke handelsroutes. De plaats wordt in 1141 voor het eerst vermeld onder de Latijnse naam Cromesir en kreeg in de dertiende eeuw stadsrechten onder bisschop Bruno van Schauenburg. De grote verandering volgde in de tweede helft van de zeventiende eeuw. Bisschop Karl II von Liechtenstein-Castelcorn liet de residentie na de verwoestingen van de Dertigjarige Oorlog herbouwen en een indrukwekkend tuinencomplex aanleggen. De Bloementuin, ontworpen tussen 1665 en 1675, behield haar strenge barokke aanleg met een centrale rotonde, waterpartijen en een 244 meter lange colonnade. De Kasteeltuin ontwikkelde zich juist tot een uitgestrekt landschapspark. Het kasteel en beide tuinen werden in 1998 opgenomen op de Werelderfgoedlijst van UNESCO. In 1848 vergaderde bovendien tijdelijk de grondwetgevende Rijksdag van het Oostenrijkse keizerrijk in de stad. Zo verbindt Kroměříž tuinkunst, kerkelijke macht en Europese politieke geschiedenis.",
    "factLabel": "Wist je dat?",
    "fact": "De Bloementuin werd tussen 1665 en 1675 aangelegd en de colonnade is 244 meter lang.",
    "imageAlt": "Klokkentoren van het aartsbisschoppelijk kasteel in Kroměříž met barokke architectuur",
    "back": "Terug naar Europe Explorer"
  }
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
        { '@type': 'ListItem', position: 2, name: 'Kroměříž', item: canonical }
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
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="2448" height="3264" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
