import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/nove-mesto-na-morave'
const CENTER = { lat: '49.5610313', lon: '16.0739880', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/NOV%C3%89_M%C4%9ASTO_na_Morav%C4%9B_-_panorama_Vratislavovo_n%C3%A1m%C4%9Bst%C3%AD_s_kostelem_sv_Kunhuty.jpg/1280px-NOV%C3%89_M%C4%9ASTO_na_Morav%C4%9B_-_panorama_Vratislavovo_n%C3%A1m%C4%9Bst%C3%AD_s_kostelem_sv_Kunhuty.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:NOV%C3%89_M%C4%9ASTO_na_Morav%C4%9B_-_panorama_Vratislavovo_n%C3%A1m%C4%9Bst%C3%AD_s_kostelem_sv_Kunhuty.jpg',
  author: 'Votoja',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}
const REGION = { cs: 'Vysočina', de: 'Vysočina', en: 'Vysočina', es: 'Vysočina', fr: 'Vysočina', it: 'Vysočina', nl: 'Vysočina' }
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}

const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Nové Město na Moravě – historické srdce Horácka | Europe Explorer",
    "description": "Objevte Nové Město na Moravě: Vratislavovo náměstí, kostel sv. Kunhuty, Horácké muzeum, galerii a Vysočina Arenu.",
    "kicker": "Historické město v krajině Žďárských vrchů",
    "lead": "Renesanční náměstí, sgrafity zdobený kostel a slavná lyžařská tradice. Nové Město na Moravě spojuje příběh starého Horácka s moderním sportem a přírodou Vysočiny.",
    "support": "Prozkoumejte centrum Nového Města na Moravě a zajímavá místa v okolí na mapě Europe Exploreru.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Město, kde se potkává Horácko, umění a sport",
    "factLabel": "Věděli jste?",
    "fact": "První lyžařský závod se v Novém Městě na Moravě konal roku 1910; tradice Zlaté lyže začala v roce 1934.",
    "imageAlt": "Panorama Vratislavova náměstí v Novém Městě na Moravě s kostelem sv. Kunhuty.",
    "back": "Zpět na Europe Explorer",
    "story": "Nové Město na Moravě vzniklo ve 13. století na pomezí Čech a Moravy. Jeho středověké jméno Nova Civitas – Nové Město – se objevuje už v raných písemných pramenech. Největší rozkvět zažilo za Pernštejnů v 16. století, kdy se kolem dlouhého Vratislavova náměstí utvářelo historické jádro s renesančními a později barokními domy. Uprostřed náměstí stojí kostel sv. Kunhuty, jehož fasádu zdobí rozsáhlý soubor sgrafit malíře Karla Němce z konce 20. let minulého století. Bývalá radnice dnes hostí Horácké muzeum a renesanční zámek Horáckou galerii. Město je zároveň jedním z nejvýraznějších center českého lyžování: první závod se zde konal roku 1910 a tradice Zlaté lyže začala v roce 1934. Moderní Vysočina Arena přivádí do Žďárských vrchů biatlonové i běžecké závody světové úrovně. Historické náměstí, sochy rodáků Jana Štursy a Vincence Makovského i blízká příroda dělají z města pestrý cíl v každém ročním období."
  },
  "de": {
    "locale": "de_DE",
    "title": "Nové Město na Moravě – historisches Herz der Horácko-Region | Europe Explorer",
    "description": "Entdecken Sie Nové Město na Moravě mit dem Vratislavovo-Platz, der Kunigundenkirche, dem Horácké-Museum und der Vysočina Arena.",
    "kicker": "Historische Stadt in den Žďárské vrchy",
    "lead": "Ein Renaissanceplatz, eine mit Sgraffiti geschmückte Kirche und eine berühmte Skisporttradition: Nové Město verbindet die Geschichte der Horácko-Region mit Sport und Natur.",
    "support": "Entdecken Sie das Zentrum von Nové Město na Moravě und sehenswerte Orte in der Umgebung auf der Europe-Explorer-Karte.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Wo Horácko, Kunst und Sport zusammenkommen",
    "factLabel": "Schon gewusst?",
    "fact": "Das erste Skirennen in Nové Město na Moravě fand 1910 statt; die Tradition des Goldenen Skis begann 1934.",
    "imageAlt": "Panorama des Vratislavovo-Platzes in Nové Město na Moravě mit der Kirche der heiligen Kunigunde.",
    "back": "Zurück zu Europe Explorer",
    "story": "Nové Město na Moravě entstand im 13. Jahrhundert im historischen Grenzgebiet zwischen Böhmen und Mähren. Der mittelalterliche Name Nova Civitas – Neue Stadt – ist bereits in frühen Schriftquellen belegt. Seine größte Blüte erlebte der Ort im 16. Jahrhundert unter den Herren von Pernstein. Rund um das langgestreckte Vratislavovo náměstí entwickelte sich ein Stadtkern mit Renaissance- und späteren Barockhäusern. In der Mitte steht die Kirche der heiligen Kunigunde, deren Fassade der Maler Karel Němec Ende der 1920er Jahre mit einem umfangreichen Sgraffitozyklus gestaltete. Das ehemalige Rathaus beherbergt heute das Horácké-Museum, im Renaissanceschloss befindet sich die Horácká-Galerie. Die Stadt ist zugleich ein bedeutendes Zentrum des tschechischen Skisports: Das erste Skirennen fand 1910 statt, die Tradition des Goldenen Skis begann 1934. Heute bringt die Vysočina Arena Biathlon und Langlauf auf Weltklasseniveau in die Žďárské vrchy. Historische Architektur, Skisport und die nahe Natur machen Nové Město zu einem vielseitigen Ziel."
  },
  "en": {
    "locale": "en_US",
    "title": "Nové Město na Moravě – historic heart of the Horácko region | Europe Explorer",
    "description": "Discover Nové Město na Moravě: Vratislavovo Square, St Cunigunde’s Church, the Horácké Museum, gallery and Vysočina Arena.",
    "kicker": "A historic town in the Žďárské vrchy hills",
    "lead": "A Renaissance square, a church covered in sgraffito and a celebrated winter-sports tradition. Nové Město brings together Horácko heritage, culture and the outdoors.",
    "support": "Explore the centre of Nové Město na Moravě and nearby places on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "Where Horácko heritage, art and sport meet",
    "factLabel": "Did you know?",
    "fact": "The first ski race in Nové Město na Moravě took place in 1910; the Golden Ski tradition began in 1934.",
    "imageAlt": "Panorama of Vratislavovo Square in Nové Město na Moravě with the Church of St Cunigunde.",
    "back": "Back to Europe Explorer",
    "story": "Nové Město na Moravě developed in the thirteenth century on the historic border between Bohemia and Moravia. Its medieval name, Nova Civitas – New Town – appears in early written records. The town enjoyed its greatest prosperity in the sixteenth century under the Pernstein family, when its historic core took shape around the long Vratislavovo Square, lined with Renaissance and later Baroque buildings. At the centre stands the Church of St Cunigunde, whose façade received an extensive series of sgraffito scenes by local artist Karel Němec in the late 1920s. The former town hall now houses the Horácké Museum, while the Renaissance chateau is home to the Horácká Gallery. Nové Město is also a leading centre of Czech winter sports: its first ski race took place in 1910, and the Golden Ski tradition began in 1934. Today, the Vysočina Arena hosts major biathlon and cross-country events in the Žďárské vrchy. Historic streets, sculpture and nearby protected landscapes make the town rewarding throughout the year."
  },
  "es": {
    "locale": "es_ES",
    "title": "Nové Město na Moravě – corazón histórico de Horácko | Europe Explorer",
    "description": "Descubre Nové Město na Moravě: la plaza Vratislavovo, la iglesia de Santa Cunegunda, el Museo de Horácko y la Vysočina Arena.",
    "kicker": "Una ciudad histórica en los montes Žďárské vrchy",
    "lead": "Una plaza renacentista, una iglesia decorada con esgrafiados y una célebre tradición de deportes de invierno. Nové Město une historia, cultura y naturaleza.",
    "support": "Explora el centro de Nové Město na Moravě y los lugares cercanos en el mapa de Europe Explorer.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Donde se encuentran Horácko, el arte y el deporte",
    "factLabel": "¿Sabías que…?",
    "fact": "La primera carrera de esquí de Nové Město na Moravě se celebró en 1910; la tradición de la Golden Ski comenzó en 1934.",
    "imageAlt": "Panorama de la plaza Vratislavovo náměstí en Nové Město na Moravě con la iglesia de Santa Cunegunda.",
    "back": "Volver a Europe Explorer",
    "story": "Nové Město na Moravě nació en el siglo XIII en la frontera histórica entre Bohemia y Moravia. Su nombre medieval, Nova Civitas —Ciudad Nueva—, aparece ya en documentos antiguos. La localidad vivió su mayor esplendor en el siglo XVI bajo los Pernštejn. En torno a la alargada plaza Vratislavovo náměstí se formó un centro histórico con edificios renacentistas y barrocos. En el corazón de la plaza se alza la iglesia de Santa Cunegunda, cuya fachada fue decorada a finales de los años veinte del siglo XX con esgrafiados del artista local Karel Němec. El antiguo ayuntamiento alberga hoy el Museo de Horácko y el palacio renacentista acoge la Galería de Horácko. La ciudad también es un gran centro del esquí checo: la primera carrera se celebró aquí en 1910 y la tradición de la Golden Ski comenzó en 1934. Actualmente, la Vysočina Arena recibe competiciones internacionales de biatlón y esquí de fondo en los montes Žďárské vrchy. Su patrimonio y la naturaleza cercana hacen de la ciudad un destino atractivo todo el año."
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Nové Město na Moravě – cœur historique de la région de Horácko | Europe Explorer",
    "description": "Découvrez Nové Město na Moravě : la place Vratislavovo, l’église Sainte-Cunégonde, le musée de Horácko et la Vysočina Arena.",
    "kicker": "Une ville historique dans les monts Žďárské vrchy",
    "lead": "Une place Renaissance, une église ornée de sgraffites et une grande tradition de sports d’hiver. Nové Město réunit patrimoine, culture et nature.",
    "support": "Explorez le centre de Nové Město na Moravě et les lieux voisins sur la carte Europe Explorer.",
    "cta": "Explorer sur la carte",
    "storyTitle": "À la rencontre de Horácko, de l’art et du sport",
    "factLabel": "Le saviez-vous ?",
    "fact": "La première course de ski de Nové Město na Moravě a eu lieu en 1910 ; la tradition de la Golden Ski a débuté en 1934.",
    "imageAlt": "Panorama de la place Vratislavovo náměstí à Nové Město na Moravě avec l’église Sainte-Cunégonde.",
    "back": "Retour à Europe Explorer",
    "story": "Nové Město na Moravě s’est développé au XIIIe siècle sur l’ancienne frontière entre la Bohême et la Moravie. Son nom médiéval, Nova Civitas – Ville nouvelle –, apparaît dans les sources anciennes. La cité connaît son plus grand essor au XVIe siècle sous les seigneurs de Pernštejn. Le centre historique se forme autour de la longue place Vratislavovo náměstí, bordée de maisons Renaissance puis baroques. Au milieu se trouve l’église Sainte-Cunégonde, dont la façade reçoit à la fin des années 1920 un vaste décor de sgraffites réalisé par l’artiste local Karel Němec. L’ancien hôtel de ville abrite aujourd’hui le musée de Horácko, tandis que le château Renaissance accueille la galerie de Horácko. La ville est aussi un grand centre du ski tchèque : la première course y est organisée en 1910 et la tradition de la Golden Ski débute en 1934. Aujourd’hui, la Vysočina Arena accueille des compétitions de biathlon et de ski de fond dans les monts Žďárské vrchy. Son patrimoine et les paysages protégés alentour en font une destination intéressante toute l’année."
  },
  "it": {
    "locale": "it_IT",
    "title": "Nové Město na Moravě – cuore storico della regione di Horácko | Europe Explorer",
    "description": "Scopri Nové Město na Moravě: piazza Vratislavovo, chiesa di Santa Cunegonda, Museo di Horácko e Vysočina Arena.",
    "kicker": "Una città storica nei monti Žďárské vrchy",
    "lead": "Una piazza rinascimentale, una chiesa decorata con sgraffiti e una celebre tradizione degli sport invernali. Nové Město unisce storia, cultura e natura.",
    "support": "Esplora il centro di Nové Město na Moravě e i luoghi vicini sulla mappa di Europe Explorer.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Dove si incontrano Horácko, arte e sport",
    "factLabel": "Lo sapevi?",
    "fact": "La prima gara di sci a Nové Město na Moravě si svolse nel 1910; la tradizione della Golden Ski iniziò nel 1934.",
    "imageAlt": "Panorama di piazza Vratislavovo náměstí a Nové Město na Moravě con la chiesa di Santa Cunegonda.",
    "back": "Torna a Europe Explorer",
    "story": "Nové Město na Moravě nacque nel XIII secolo lungo l’antico confine tra Boemia e Moravia. Il nome medievale Nova Civitas – Città Nuova – compare già nelle prime fonti scritte. La località conobbe il massimo splendore nel XVI secolo sotto i signori di Pernštejn. Intorno alla lunga piazza Vratislavovo náměstí si sviluppò il centro storico, con edifici rinascimentali e successivamente barocchi. Al centro sorge la chiesa di Santa Cunegonda, la cui facciata fu decorata alla fine degli anni Venti del Novecento con un ampio ciclo di sgraffiti dell’artista locale Karel Němec. L’antico municipio ospita oggi il Museo di Horácko, mentre il castello rinascimentale accoglie la Galleria di Horácko. La città è anche un importante centro dello sci ceco: la prima gara si svolse nel 1910 e la tradizione della Golden Ski iniziò nel 1934. Oggi la Vysočina Arena ospita gare internazionali di biathlon e sci di fondo nei monti Žďárské vrchy. Il patrimonio e la natura protetta nei dintorni ne fanno una meta interessante in ogni stagione."
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Nové Město na Moravě – historisch hart van de regio Horácko | Europe Explorer",
    "description": "Ontdek Nové Město na Moravě: het Vratislavovo-plein, de Sint-Cunigundakerk, het Horácko Museum en de Vysočina Arena.",
    "kicker": "Een historische stad in de Žďárské vrchy",
    "lead": "Een renaissanceplein, een kerk met sgraffiti en een beroemde wintersporttraditie. Nové Město brengt Horácko-erfgoed, cultuur en natuur samen.",
    "support": "Ontdek het centrum van Nové Město na Moravě en nabijgelegen plaatsen op de Europe Explorer-kaart.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Waar Horácko, kunst en sport samenkomen",
    "factLabel": "Wist je dat?",
    "fact": "De eerste skiwedstrijd in Nové Město na Moravě vond plaats in 1910; de traditie van de Golden Ski begon in 1934.",
    "imageAlt": "Panorama van het Vratislavovo-plein in Nové Město na Moravě met de kerk van Sint-Cunigunde.",
    "back": "Terug naar Europe Explorer",
    "story": "Nové Město na Moravě ontstond in de dertiende eeuw op de historische grens tussen Bohemen en Moravië. De middeleeuwse naam Nova Civitas – Nieuwe Stad – komt al voor in vroege schriftelijke bronnen. De grootste bloeiperiode beleefde de plaats in de zestiende eeuw onder de heren van Pernštejn. Rond het langgerekte Vratislavovo náměstí groeide een historisch centrum met renaissancegebouwen en latere barokke details. Midden op het plein staat de kerk van Sint-Cunigunde, waarvan de gevel eind jaren twintig van de twintigste eeuw werd voorzien van sgraffiti van de lokale kunstenaar Karel Němec. Het voormalige stadhuis huisvest nu het Horácko Museum en in het renaissancekasteel bevindt zich de Horácko Galerie. De stad is bovendien een belangrijk centrum van de Tsjechische skisport: de eerste wedstrijd vond hier plaats in 1910 en de traditie van de Golden Ski begon in 1934. Tegenwoordig organiseert de Vysočina Arena internationale biatlon- en langlaufwedstrijden in de Žďárské vrchy. Historische gebouwen en beschermde natuur maken de stad het hele jaar door aantrekkelijk."
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })

  const region = regionRegistry.regions.find(item => item.id === 'cz-vysocina')
  if (!region || region.record_status !== 'active' || !['source_implemented', 'published'].includes(region.publication_status)) {
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  }

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const regionUrl = SITE + '/' + lang + region.route
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
    { '@type': 'ListItem', position: 2, name: REGION[lang], item: regionUrl },
    { '@type': 'ListItem', position: 3, name: 'Nové Město na Moravě', item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Nové Město na Moravě', alternateName: ['Neustadt in Mähren', 'Nova Civitas'], description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 49.5610313, longitude: 16.073988 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}${region.route}">${escapeHtml(REGION[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">Nové Město na Moravě</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Nové Město na Moravě</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="393" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
