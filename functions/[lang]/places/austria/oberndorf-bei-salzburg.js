import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/oberndorf-bei-salzburg'
const DESTINATION_ID = 'at-oberndorf-bei-salzburg'
const CENTER = { lat: '47.94555', lon: '12.93655', zoom: '16.5' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/salzburg'
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/Oberndorf_Stille_Nacht_Kapelle.JPG/960px-Oberndorf_Stille_Nacht_Kapelle.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Oberndorf_Stille_Nacht_Kapelle.JPG",
  "author": "Peter g at szg",
  "license": "CC BY-SA 3.0 AT",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/at/",
  "width": 960,
  "height": 1280
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "title": "Oberndorf bei Salzburg – místo vzniku koledy Tichá noc | Europe Explorer",
    "description": "Objevte Oberndorf bei Salzburg, kde 24. prosince 1818 poprvé zazněla koleda Tichá noc. Kaple, muzeum a příběh Josepha Mohra a Franze Xavera Grubera.",
    "kicker": "Místo, odkud se Tichá noc vydala do světa",
    "lead": "V Oberndorfu se na Štědrý večer roku 1818 poprvé zpívala koleda Tichá noc. Dnešní pamětní kaple stojí na místě někdejšího kostela sv. Mikuláše a nedaleké muzeum vypráví příběh Josepha Mohra a Franze Xavera Grubera.",
    "support": "Prozkoumejte kapli Tiché noci, muzeum i historické centrum Oberndorfu přímo v mapě Europe Exploreru.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Z malé salcburské farnosti do celého světa",
    "imageAlt": "Pamětní kaple Tiché noci v Oberndorfu bei Salzburg",
    "factLabel": "Věděli jste?",
    "fact": "Tichá noc zazněla poprvé 24. prosince 1818 v kostele sv. Mikuláše.",
    "back": "Zpět na průvodce Rakouskem",
    "story": "Oberndorf leží na Salzachu severně od Salcburku, v krajině, kterou po staletí utvářela říční doprava a obchod se solí. Právě zde se setkali pomocný kněz Joseph Mohr a varhaník a učitel Franz Xaver Gruber. Na Štědrý večer 24. prosince 1818 zazněla v kostele sv. Mikuláše jejich píseň „Tichá noc, svatá noc“; Mohr zpíval a doprovázel se na kytaru, Gruber vytvořil melodii. Původní kostel poškodily opakované povodně a na počátku 20. století byl zbořen. Na jeho místě vznikla jednoduchá pamětní kaple, vysvěcená roku 1937, která připomíná okamžik, kdy se později světoznámá koleda zrodila. V sousedním bývalém farním domě sídlí muzeum věnované historii písně, jejím autorům i cestě do různých jazyků a kultur. Oberndorf tak není jen vánoční zastávkou: jeho příběh spojuje místní život na řece s hudbou, která překročila hranice a stala se součástí sváteční tradice mnoha zemí."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "title": "Oberndorf bei Salzburg – Geburtsort von Stille Nacht | Europe Explorer",
    "description": "Entdecken Sie Oberndorf bei Salzburg, wo am 24. Dezember 1818 erstmals Stille Nacht erklang. Kapelle, Museum und die Geschichte von Joseph Mohr und Franz Xaver Gruber.",
    "kicker": "Der Ort, von dem Stille Nacht in die Welt ging",
    "lead": "In Oberndorf wurde am Heiligabend 1818 erstmals das Weihnachtslied Stille Nacht gesungen. Die heutige Gedächtniskapelle steht am Standort der einstigen St.-Nikola-Kirche; das nahe Museum erzählt die Geschichte von Joseph Mohr und Franz Xaver Gruber.",
    "support": "Entdecken Sie Stille-Nacht-Kapelle, Museum und historischen Ortskern von Oberndorf auf der Europe-Explorer-Karte.",
    "cta": "Auf der Karte erkunden",
    "storyTitle": "Von einer Salzburger Pfarrgemeinde in die ganze Welt",
    "imageAlt": "Stille-Nacht-Gedächtniskapelle in Oberndorf bei Salzburg",
    "factLabel": "Schon gewusst?",
    "fact": "Stille Nacht erklang erstmals am 24. Dezember 1818 in der St.-Nikola-Kirche.",
    "back": "Zurück zum Österreich-Reiseführer",
    "story": "Oberndorf liegt nördlich von Salzburg an der Salzach, in einer Landschaft, die über Jahrhunderte von Flussschifffahrt und Salzhandel geprägt wurde. Hier begegneten sich der Hilfspriester Joseph Mohr und der Lehrer und Organist Franz Xaver Gruber. Am Heiligabend, dem 24. Dezember 1818, erklang ihr Lied „Stille Nacht! Heilige Nacht!“ erstmals in der Kirche St. Nikola: Mohr sang und begleitete sich auf der Gitarre, Gruber hatte die Melodie geschaffen. Wiederkehrende Hochwasser beschädigten das alte Gotteshaus; um die Wende zum 20. Jahrhundert wurde es abgetragen. An seiner Stelle entstand eine schlichte Gedächtniskapelle, die 1937 eingeweiht wurde und an die erste Aufführung erinnert. Im benachbarten ehemaligen Pfarrhaus zeigt das Stille-Nacht-Museum die Entstehung des Liedes, seine beiden Schöpfer und seine Verbreitung in vielen Sprachen. Oberndorf ist damit mehr als ein weihnachtlicher Ausflugsort: Seine Geschichte verbindet das Leben einer kleinen Flussgemeinde mit einer Melodie, die Grenzen überschritt und weltweit Teil der Festtagstradition wurde."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "title": "Oberndorf near Salzburg – birthplace of Silent Night | Europe Explorer",
    "description": "Discover Oberndorf near Salzburg, where Silent Night was first performed on 24 December 1818. Explore the chapel, museum and story of Joseph Mohr and Franz Xaver Gruber.",
    "kicker": "The place where Silent Night began its journey around the world",
    "lead": "Silent Night was first performed in Oberndorf on Christmas Eve 1818. Today’s memorial chapel stands on the site of the former St Nicholas Church, while the nearby museum tells the story of Joseph Mohr and Franz Xaver Gruber.",
    "support": "Explore the Silent Night Chapel, museum and historic centre of Oberndorf on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "From a small Salzburg parish to a song known around the world",
    "imageAlt": "Silent Night Memorial Chapel in Oberndorf near Salzburg",
    "factLabel": "Did you know?",
    "fact": "Silent Night was first sung on 24 December 1818 in St Nicholas Church.",
    "back": "Back to the Austria guide",
    "story": "Oberndorf lies north of Salzburg on the Salzach, in a landscape shaped for centuries by river transport and the salt trade. It was here that assistant priest Joseph Mohr met Franz Xaver Gruber, a teacher and church organist. On Christmas Eve, 24 December 1818, their carol “Silent Night! Holy Night!” was performed for the first time in St Nicholas Church: Mohr sang and accompanied himself on guitar, while Gruber composed the melody. Repeated floods damaged the old church, which was eventually demolished around the turn of the twentieth century. A modest memorial chapel was built on its site and consecrated in 1937, preserving the memory of that first performance. In the former parsonage next door, the Silent Night Museum explores the song’s origins, its creators and its journey into many languages and cultures. Oberndorf is therefore more than a seasonal stop: its story connects a small riverside community with a melody that crossed borders and became part of Christmas traditions around the world."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "title": "Oberndorf junto a Salzburgo – lugar de origen de Noche de Paz | Europe Explorer",
    "description": "Descubre Oberndorf, donde Noche de Paz se interpretó por primera vez el 24 de diciembre de 1818. Conoce la capilla, el museo y a Joseph Mohr y Franz Xaver Gruber.",
    "kicker": "El lugar desde donde Noche de Paz recorrió el mundo",
    "lead": "Noche de Paz se interpretó por primera vez en Oberndorf la víspera de Navidad de 1818. La capilla conmemorativa actual ocupa el lugar de la antigua iglesia de San Nicolás, y el museo cercano cuenta la historia de Joseph Mohr y Franz Xaver Gruber.",
    "support": "Explora la capilla de Noche de Paz, el museo y el centro histórico de Oberndorf en el mapa de Europe Explorer.",
    "cta": "Explorar en el mapa",
    "storyTitle": "De una pequeña parroquia de Salzburgo a una canción universal",
    "imageAlt": "Capilla conmemorativa de Noche de Paz en Oberndorf junto a Salzburgo",
    "factLabel": "¿Sabías que…?",
    "fact": "Noche de Paz se cantó por primera vez el 24 de diciembre de 1818 en la iglesia de San Nicolás.",
    "back": "Volver a la guía de Austria",
    "story": "Oberndorf se encuentra al norte de Salzburgo, junto al río Salzach, en un paisaje marcado durante siglos por la navegación fluvial y el comercio de sal. Allí se conocieron el sacerdote auxiliar Joseph Mohr y Franz Xaver Gruber, maestro y organista. En la víspera de Navidad, el 24 de diciembre de 1818, su canción «Noche de Paz, noche santa» se interpretó por primera vez en la iglesia de San Nicolás: Mohr cantó y se acompañó con guitarra, mientras Gruber compuso la melodía. Las inundaciones repetidas dañaron el antiguo templo, que acabó demolido a comienzos del siglo XX. En su emplazamiento se levantó una sencilla capilla conmemorativa, inaugurada en 1937, que recuerda aquella primera interpretación. En la antigua casa parroquial contigua, el museo de Noche de Paz presenta el origen de la canción, a sus autores y su difusión en numerosos idiomas y culturas. Oberndorf es así mucho más que una visita navideña: su historia une la vida de una pequeña comunidad ribereña con una melodía que cruzó fronteras y se convirtió en tradición festiva en todo el mundo."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "title": "Oberndorf près de Salzbourg – berceau de Douce nuit | Europe Explorer",
    "description": "Découvrez Oberndorf, où Douce nuit fut interprétée pour la première fois le 24 décembre 1818. Chapelle, musée et histoire de Joseph Mohr et Franz Xaver Gruber.",
    "kicker": "Le lieu d’où Douce nuit est partie à la conquête du monde",
    "lead": "Douce nuit fut interprétée pour la première fois à Oberndorf le soir de Noël 1818. La chapelle commémorative actuelle se trouve sur le site de l’ancienne église Saint-Nicolas ; le musée voisin raconte l’histoire de Joseph Mohr et Franz Xaver Gruber.",
    "support": "Explorez la chapelle de Douce nuit, le musée et le centre historique d’Oberndorf sur la carte Europe Explorer.",
    "cta": "Explorer sur la carte",
    "storyTitle": "D’une petite paroisse de Salzbourg à un chant universel",
    "imageAlt": "Chapelle commémorative de Douce nuit à Oberndorf près de Salzbourg",
    "factLabel": "Le saviez-vous ?",
    "fact": "Douce nuit fut chantée pour la première fois le 24 décembre 1818 à l’église Saint-Nicolas.",
    "back": "Retour au guide de l’Autriche",
    "story": "Oberndorf se situe au nord de Salzbourg, sur la Salzach, dans un paysage façonné pendant des siècles par la navigation fluviale et le commerce du sel. C’est là que le prêtre auxiliaire Joseph Mohr rencontra Franz Xaver Gruber, enseignant et organiste. Le soir de Noël, le 24 décembre 1818, leur chant « Douce nuit, sainte nuit » fut interprété pour la première fois dans l’église Saint-Nicolas : Mohr chantait en s’accompagnant à la guitare et Gruber avait composé la mélodie. Les crues répétées endommagèrent l’ancien édifice, démoli au tournant du XXe siècle. Une chapelle commémorative modeste fut construite à son emplacement et consacrée en 1937, afin de préserver le souvenir de cette première interprétation. Dans l’ancien presbytère voisin, le musée retrace la naissance du chant, ses créateurs et sa diffusion dans de nombreuses langues et cultures. Oberndorf est ainsi bien plus qu’une étape de Noël : son histoire relie une petite communauté riveraine à une mélodie qui a franchi les frontières et marqué les traditions festives du monde entier."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "title": "Oberndorf vicino a Salisburgo – luogo d’origine di Astro del ciel | Europe Explorer",
    "description": "Scopri Oberndorf, dove Astro del ciel fu eseguita per la prima volta il 24 dicembre 1818. Visita la cappella, il museo e conosci Joseph Mohr e Franz Xaver Gruber.",
    "kicker": "Il luogo da cui Astro del ciel è partita per il mondo",
    "lead": "Astro del ciel fu eseguita per la prima volta a Oberndorf la vigilia di Natale del 1818. La cappella commemorativa odierna sorge sul sito dell’antica chiesa di San Nicola; il museo vicino racconta la storia di Joseph Mohr e Franz Xaver Gruber.",
    "support": "Esplora sulla mappa Europe Explorer la cappella, il museo e il centro storico di Oberndorf.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Da una piccola parrocchia salisburghese a un canto universale",
    "imageAlt": "Cappella commemorativa di Astro del ciel a Oberndorf vicino a Salisburgo",
    "factLabel": "Lo sapevi?",
    "fact": "Astro del ciel fu cantata per la prima volta il 24 dicembre 1818 nella chiesa di San Nicola.",
    "back": "Torna alla guida dell’Austria",
    "story": "Oberndorf si trova a nord di Salisburgo, lungo la Salzach, in un paesaggio segnato per secoli dalla navigazione fluviale e dal commercio del sale. Qui si incontrarono il sacerdote ausiliario Joseph Mohr e Franz Xaver Gruber, insegnante e organista. La vigilia di Natale, il 24 dicembre 1818, il loro canto «Astro del ciel, notte santa» fu eseguito per la prima volta nella chiesa di San Nicola: Mohr cantava accompagnandosi con la chitarra, mentre Gruber aveva composto la melodia. Le ripetute inondazioni danneggiarono l’antica chiesa, demolita nei primi anni del Novecento. Sul luogo fu costruita una semplice cappella commemorativa, consacrata nel 1937, che ricorda quella prima esecuzione. Nel vicino ex presbiterio, il museo racconta la nascita del canto, i suoi autori e la diffusione in molte lingue e culture. Oberndorf è quindi molto più di una meta natalizia: la sua storia unisce la vita di una piccola comunità fluviale a una melodia che ha superato i confini ed è diventata parte delle tradizioni festive di tutto il mondo."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "title": "Oberndorf bij Salzburg – geboorteplaats van Stille Nacht | Europe Explorer",
    "description": "Ontdek Oberndorf, waar Stille Nacht op 24 december 1818 voor het eerst werd uitgevoerd. Bezoek de kapel, het museum en leer over Joseph Mohr en Franz Xaver Gruber.",
    "kicker": "De plek waar Stille Nacht zijn reis door de wereld begon",
    "lead": "Stille Nacht werd op kerstavond 1818 voor het eerst in Oberndorf uitgevoerd. De huidige herdenkingskapel staat op de plek van de voormalige Sint-Nicolaaskerk; het museum ernaast vertelt het verhaal van Joseph Mohr en Franz Xaver Gruber.",
    "support": "Verken de Stille-Nachtkapel, het museum en het historische centrum van Oberndorf op de Europe Explorer-kaart.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Van een kleine parochie in Salzburg tot een lied voor de hele wereld",
    "imageAlt": "Stille-Nacht-herdenkingskapel in Oberndorf bij Salzburg",
    "factLabel": "Wist je dat?",
    "fact": "Stille Nacht werd op 24 december 1818 voor het eerst gezongen in de Sint-Nicolaaskerk.",
    "back": "Terug naar de Oostenrijk-gids",
    "story": "Oberndorf ligt ten noorden van Salzburg aan de Salzach, in een landschap dat eeuwenlang werd gevormd door riviertransport en zout handel. Hier ontmoetten hulppriester Joseph Mohr en leraar en organist Franz Xaver Gruber elkaar. Op kerstavond, 24 december 1818, klonk hun lied ‘Stille Nacht, heilige Nacht’ voor het eerst in de Sint-Nicolaaskerk: Mohr zong en begeleidde zichzelf op gitaar, terwijl Gruber de melodie componeerde. Herhaalde overstromingen beschadigden de oude kerk, die rond de overgang naar de twintigste eeuw werd afgebroken. Op dezelfde plek verrees een eenvoudige herdenkingskapel, ingewijd in 1937, die de eerste uitvoering in herinnering houdt. In de voormalige pastorie ernaast vertelt het Stille-Nachtmuseum over het ontstaan van het lied, de makers en de verspreiding in vele talen en culturen. Oberndorf is daarmee meer dan een kerstbestemming: de geschiedenis verbindt een kleine gemeenschap aan de rivier met een melodie die grenzen overstak en wereldwijd onderdeel werd van feesttradities."
  }
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({
    view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon,
    zoom: CENTER.zoom, lang
  }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) {
    return new Response('Not found', {
      status: 404,
      headers: { 'content-type': 'text/plain; charset=utf-8' }
    })
  }

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">'
  ).join('\n')
  const languageLinks = SUPPORTED.map(code =>
    '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
    (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>'
  ).join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><span aria-current="page">Oberndorf bei Salzburg</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Oberndorf bei Salzburg', containedInPlace: { '@type': 'AdministrativeArea', name: 'Salzburg, Austria' }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.94555, longitude: 12.93655 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH }, { '@type': 'ListItem', position: 2, name: 'Oberndorf bei Salzburg', item: canonical } ] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = `<!doctype html><html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Oberndorf bei Salzburg</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="854" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
