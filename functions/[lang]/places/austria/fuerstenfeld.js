import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/fuerstenfeld'
const DESTINATION_ID = 'at-fuerstenfeld'
const CENTER = { lat: '47.05098795', lon: '16.07646053', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/steiermark'
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Hauptplatz_F%C3%BCrstenfeld.JPG/1280px-Hauptplatz_F%C3%BCrstenfeld.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Hauptplatz_F%C3%BCrstenfeld.JPG',
  author: 'Zeitblick',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 1280,
  height: 853
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Štýrsko",
    "title": "Fürstenfeld – štýrské pohraniční město a jeho pevnostní dědictví | Europe Explorer",
    "description": "Poznejte Fürstenfeld ve východním Štýrsku: historické náměstí, Ungarbastei, někdejší Grazer Tor a muzeum v Pfeilburgu.",
    "kicker": "Město, které střežilo východní hranici Štýrska",
    "lead": "Fürstenfeld vyrostlo jako pohraniční město na cestách mezi Štýrskem a Uhrami. Jeho rozlehlé náměstí, dochované bastiony a někdejší pevnostní brány dodnes připomínají strategický význam tohoto místa.",
    "support": "Prozkoumejte historické centrum, Ungarbastei i Pfeilburg na mapě Europe Exploreru.",
    "cta": "Prozkoumat Fürstenfeld na mapě",
    "storyTitle": "Pohraniční pevnost na cestě do Uher",
    "factLabel": "Věděli jste?",
    "fact": "V někdejší Pfeilburgu vznikla roku 1691 první rakouská tabáková továrna.",
    "imageAlt": "Hlavní náměstí ve Fürstenfeldu s Mariánským sloupem a historickými domy.",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších míst podle skutečné vzdálenosti – i za hranicemi států.",
    "distance": "přibližně",
    "back": "Zpět do Štýrska",
    "tag": "MAPA OBJEVOVÁNÍ",
    "story": "Fürstenfeld vzniklo kolem roku 1170 jako zeměpanské pohraniční město, které mělo chránit východní hranici Štýrska a současně sloužit obchodu. Jeho poloha u řeky Feistritz a na cestách k Uhrám mu dávala strategický význam. Středověké jádro se postupně proměnilo v mohutnou pevnost: od poloviny 16. století ji podle plánů Domenica dell’Allia doplnily bastiony a nové obranné prvky. Nejvýraznější stopou je Ungarbastei a někdejší Grazer Tor. Rozlehlé Hauptplatz s Mariánským sloupem z roku 1668 připomíná dobu, kdy město čelilo opakovaným vpádům. V někdejší Pfeilburg se dnes nachází městské muzeum; právě zde byla roku 1691 založena první rakouská tabáková manufaktura. Fürstenfeld tak spojuje pohraniční dějiny, obchod i průmyslovou proměnu v živém centru východního Štýrska."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Steiermark",
    "title": "Fürstenfeld – steirische Grenzstadt mit Festungsgeschichte | Europe Explorer",
    "description": "Entdecke Fürstenfeld in der Oststeiermark: den historischen Hauptplatz, die Ungarbastei, das Grazer Tor und das Museum in der Pfeilburg.",
    "kicker": "Eine Stadt am östlichen Tor der Steiermark",
    "lead": "Fürstenfeld entstand als Grenzstadt an den Wegen zwischen der Steiermark und Ungarn. Der großzügige Hauptplatz, erhaltene Bastionen und historische Stadttore erinnern bis heute an die strategische Bedeutung des Ortes.",
    "support": "Entdecke die Altstadt, die Ungarbastei und die Pfeilburg auf der Europe-Explorer-Karte.",
    "cta": "Fürstenfeld auf der Karte entdecken",
    "storyTitle": "Eine Festungsstadt an der Grenze",
    "factLabel": "Schon gewusst?",
    "fact": "In der Pfeilburg wurde 1691 die erste Tabakfabrik Österreichs gegründet.",
    "imageAlt": "Der Hauptplatz von Fürstenfeld mit Mariensäule und historischen Bürgerhäusern.",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Orte nach tatsächlicher Entfernung – auch über Ländergrenzen hinweg.",
    "distance": "ca.",
    "back": "Zurück in die Steiermark",
    "tag": "ENTDECKUNGSKARTE",
    "story": "Fürstenfeld entstand um 1170 als landesfürstliche Grenzstadt zum Schutz der Ostgrenze der Steiermark. Die Lage an der Feistritz und an den Wegen nach Ungarn verlieh dem Ort strategische Bedeutung. Aus dem mittelalterlichen Stadtkern wurde eine Festung: Ab 1556 ließ der italienische Baumeister Domenico dell’Allio Bastionen und neue Verteidigungsanlagen errichten. Die Ungarbastei und das ehemalige Grazer Tor erinnern bis heute daran. Der großzügige Hauptplatz mit der Mariensäule von 1668 erzählt von Grenzkonflikten. In der Pfeilburg befindet sich heute das Stadtmuseum. Dort gründete Johann Christoph Liscutin 1691 die erste Tabakfabrik Österreichs. Fürstenfeld verbindet Grenzgeschichte, Handel und industriellen Wandel in der Oststeiermark."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Styria",
    "title": "Fürstenfeld – Styria’s Historic Frontier and Fortress Town | Europe Explorer",
    "description": "Discover Fürstenfeld in eastern Styria: its historic main square, Ungarbastei bastion, former Graz Gate and Pfeilburg museum.",
    "kicker": "A town guarding Styria’s eastern frontier",
    "lead": "Fürstenfeld grew as a border town on routes between Styria and Hungary. Its spacious main square, surviving bastions and former fortified gates still reveal the strategic role it once played.",
    "support": "Explore the historic centre, Ungarbastei and Pfeilburg on the Europe Explorer map.",
    "cta": "Explore Fürstenfeld on the map",
    "storyTitle": "A fortress town on the frontier",
    "factLabel": "Did you know?",
    "fact": "Austria’s first tobacco factory was established in the Pfeilburg in 1691.",
    "imageAlt": "Fürstenfeld’s main square with the Marian Column and historic town houses.",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "The eight closest other destinations by actual distance, including places across national borders.",
    "distance": "approx.",
    "back": "Back to Styria",
    "tag": "DISCOVERY MAP",
    "story": "Founded around 1170, Fürstenfeld was a princely border town intended to protect Styria’s eastern frontier and support trade. Its position beside the Feistritz and on routes towards Hungary gave it strategic importance. The medieval settlement gradually became a fortress: from 1556, the Italian military architect Domenico dell’Allio directed the construction of bastions and new defences. The surviving Ungarbastei and former Graz Gate still mark that past. The spacious Hauptplatz, with its Marian Column from 1668, recalls centuries of frontier conflict. The Pfeilburg now houses the town museum; in 1691, Johann Christoph Liscutin established Austria’s first tobacco factory there. Fürstenfeld’s story links borderland history and commerce with the industrial changes that shaped eastern Styria."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Estiria",
    "title": "Fürstenfeld – ciudad fronteriza y fortaleza histórica de Estiria | Europe Explorer",
    "description": "Descubre Fürstenfeld, en Estiria oriental: su plaza histórica, la Ungarbastei, la antigua puerta de Graz y el museo Pfeilburg.",
    "kicker": "Una ciudad que protegía la frontera oriental de Estiria",
    "lead": "Fürstenfeld creció como ciudad fronteriza en las rutas entre Estiria y Hungría. Su amplia plaza, los bastiones conservados y las antiguas puertas fortificadas revelan todavía su importancia estratégica.",
    "support": "Explora el centro histórico, la Ungarbastei y la Pfeilburg en el mapa de Europe Explorer.",
    "cta": "Explorar Fürstenfeld en el mapa",
    "storyTitle": "Una fortaleza en la frontera",
    "factLabel": "¿Sabías que…?",
    "fact": "La primera fábrica de tabaco de Austria se estableció en la Pfeilburg en 1691.",
    "imageAlt": "La plaza principal de Fürstenfeld con la columna mariana y casas históricas.",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los otros ocho destinos más cercanos según la distancia real, también al otro lado de las fronteras.",
    "distance": "aprox.",
    "back": "Volver a Estiria",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "story": "Fürstenfeld nació hacia 1170 como ciudad fronteriza principesca, destinada a proteger el este de Estiria y favorecer el comercio. Su posición junto al río Feistritz y en las rutas hacia Hungría le dio importancia estratégica. El núcleo medieval se convirtió poco a poco en fortaleza: desde 1556, el arquitecto militar italiano Domenico dell’Allio dirigió la construcción de bastiones y nuevas defensas. La Ungarbastei y la antigua puerta de Graz conservan su huella. La amplia Hauptplatz, con su columna mariana de 1668, recuerda los conflictos de esta frontera. Hoy la Pfeilburg alberga el museo municipal; en 1691, Johann Christoph Liscutin fundó allí la primera fábrica de tabaco de Austria. La historia de Fürstenfeld une defensa, comercio y transformación industrial en el este de Estiria."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Styrie",
    "title": "Fürstenfeld – ville fortifiée et frontière historique de Styrie | Europe Explorer",
    "description": "Découvrez Fürstenfeld en Styrie orientale : sa place historique, l’Ungarbastei, l’ancienne porte de Graz et le musée de la Pfeilburg.",
    "kicker": "Une ville aux portes orientales de la Styrie",
    "lead": "Fürstenfeld s’est développée comme ville-frontière sur les routes reliant la Styrie à la Hongrie. Sa vaste place, ses bastions conservés et ses anciennes portes fortifiées rappellent son rôle stratégique.",
    "support": "Explorez le centre historique, l’Ungarbastei et la Pfeilburg sur la carte Europe Explorer.",
    "cta": "Explorer Fürstenfeld sur la carte",
    "storyTitle": "Une ville fortifiée à la frontière",
    "factLabel": "Le saviez-vous ?",
    "fact": "La première manufacture de tabac d’Autriche fut fondée dans la Pfeilburg en 1691.",
    "imageAlt": "La place principale de Fürstenfeld avec la colonne mariale et ses maisons historiques.",
    "relatedHeading": "Continuez à explorer l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, y compris au-delà des frontières.",
    "distance": "env.",
    "back": "Retour en Styrie",
    "tag": "CARTE DE DÉCOUVERTE",
    "story": "Fürstenfeld fut fondée vers 1170 comme ville frontalière princière, chargée de protéger l’est de la Styrie et de favoriser le commerce. Sa position près de la Feistritz et sur les routes vers la Hongrie lui donnait une valeur stratégique. Le noyau médiéval devint une forteresse : à partir de 1556, l’ingénieur italien Domenico dell’Allio dirigea la construction de bastions et de défenses modernes. L’Ungarbastei et l’ancienne porte de Graz en témoignent encore. La vaste Hauptplatz, avec sa colonne mariale de 1668, rappelle les conflits frontaliers. La Pfeilburg abrite aujourd’hui le musée municipal ; en 1691, Johann Christoph Liscutin y fonda la première manufacture de tabac d’Autriche. L’histoire de Fürstenfeld relie défense, échanges et mutations industrielles de la Styrie orientale."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Stiria",
    "title": "Fürstenfeld – città di confine e fortezza storica della Stiria | Europe Explorer",
    "description": "Scopri Fürstenfeld nella Stiria orientale: la piazza storica, l’Ungarbastei, l’antica porta di Graz e il museo nella Pfeilburg.",
    "kicker": "La città che difendeva il confine orientale della Stiria",
    "lead": "Fürstenfeld si sviluppò come città di confine lungo le vie tra la Stiria e l’Ungheria. L’ampia piazza, i bastioni conservati e le antiche porte fortificate raccontano ancora il suo ruolo strategico.",
    "support": "Esplora il centro storico, l’Ungarbastei e la Pfeilburg sulla mappa di Europe Explorer.",
    "cta": "Esplora Fürstenfeld sulla mappa",
    "storyTitle": "Una fortezza sulla frontiera",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 1691 la Pfeilburg ospitò la prima manifattura di tabacco dell’Austria.",
    "imageAlt": "La piazza principale di Fürstenfeld con la colonna mariana e le case storiche.",
    "relatedHeading": "Continua a esplorare l’Europa",
    "relatedIntro": "Le altre otto destinazioni più vicine in base alla distanza reale, anche oltre i confini nazionali.",
    "distance": "circa",
    "back": "Torna in Stiria",
    "tag": "MAPPA DI SCOPERTA",
    "story": "Fürstenfeld nacque intorno al 1170 come città di confine del dominio principesco, con il compito di proteggere la Stiria e favorire i commerci. La posizione presso il fiume Feistritz e lungo le vie verso l’Ungheria le conferì importanza strategica. Il nucleo medievale divenne una fortezza: dal 1556 l’architetto militare italiano Domenico dell’Allio guidò la costruzione di bastioni e nuove difese. L’Ungarbastei e l’antica porta di Graz ne conservano le tracce. L’ampia Hauptplatz, con la colonna mariana del 1668, ricorda i secoli segnati dalle incursioni. Oggi la Pfeilburg ospita il museo civico; nel 1691 Johann Christoph Liscutin vi fondò la prima manifattura di tabacco d’Austria. Fürstenfeld intreccia storia di frontiera, commercio e trasformazione industriale della Stiria."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Stiermarken",
    "title": "Fürstenfeld – historische grensstad en vesting in Stiermarken | Europe Explorer",
    "description": "Ontdek Fürstenfeld in Oost-Stiermarken: het historische plein, de Ungarbastei, de voormalige Grazertor en het museum in de Pfeilburg.",
    "kicker": "Een stad aan de oostelijke grens van Stiermarken",
    "lead": "Fürstenfeld groeide als grensstad op de routes tussen Stiermarken en Hongarije. Het ruime plein, bewaard gebleven bastions en voormalige stadspoorten herinneren aan de strategische betekenis van de plaats.",
    "support": "Ontdek de historische binnenstad, de Ungarbastei en de Pfeilburg op de Europe Explorer-kaart.",
    "cta": "Ontdek Fürstenfeld op de kaart",
    "storyTitle": "Een vestingstad aan de grens",
    "factLabel": "Wist je dat?",
    "fact": "In 1691 werd in de Pfeilburg de eerste tabaksfabriek van Oostenrijk opgericht.",
    "imageAlt": "Het Hauptplatz van Fürstenfeld met de Mariensäule en historische huizen.",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen op basis van de werkelijke afstand, ook over landsgrenzen heen.",
    "distance": "ca.",
    "back": "Terug naar Stiermarken",
    "tag": "ONTDEKKINGSKAART",
    "story": "Fürstenfeld ontstond rond 1170 als landsheerlijke grensstad, bedoeld om de oostgrens van Stiermarken te beschermen en handel te bevorderen. De ligging aan de Feistritz en op routes naar Hongarije gaf strategisch belang. De middeleeuwse kern groeide uit tot een vesting: vanaf 1556 leidde de Italiaanse vestingbouwkundige Domenico dell’Allio de aanleg van bastions en verdedigingswerken. De Ungarbastei en de voormalige Grazertor herinneren aan dat verleden. Het ruime Hauptplatz met de Mariensäule uit 1668 vertelt over eeuwen van grensconflicten. In de Pfeilburg is nu het stadsmuseum gevestigd; in 1691 stichtte Johann Christoph Liscutin hier de eerste tabaksfabriek van Oostenrijk. Fürstenfeld verbindt grensgeschiedenis en handel met de industriële veranderingen in Oost-Stiermarken."
  }
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Fürstenfeld</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Fürstenfeld', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.01454, longitude: 16.10165 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Fürstenfeld', item: canonical }
    ] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Fürstenfeld</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
