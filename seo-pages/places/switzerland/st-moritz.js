import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/switzerland/st-moritz'
const DESTINATION_ID = 'ch-st-moritz'
const CENTER = { lat: '46.4900', lon: '9.8400', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/switzerland'
const REGION_PATH = '/places/switzerland'
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/99/Sankt_Moritz_Lake.jpg/1280px-Sankt_Moritz_Lake.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Sankt_Moritz_Lake.jpg',
  author: 'Maria Feofilova', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', width: 1280, height: 851
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
const LANGS = {
  "cs": {
    "locale": "cs_CH",
    "country": "Švýcarsko",
    "region": "Graubünden",
    "title": "St. Moritz – alpská elegance, jezero a kolébka zimní turistiky | Europe Explorer",
    "description": "Objevte St. Moritz v Horním Engadinu: horské jezero, historické léčivé prameny, alpské sporty i město, které pomohlo zrodit zimní turistiku.",
    "kicker": "Alpské město, kde se zrodila zimní turistika",
    "lead": "St. Moritz leží nad jezerem v slunném údolí Horního Engadinu. Spojuje horskou krajinu, staré léčivé prameny, sportovní průkopnictví a kosmopolitní atmosféru, která z něj udělala jednu z nejznámějších alpských destinací.",
    "support": "Prozkoumejte na mapě Europe Exploreru jezero, historické centrum, horské okolí i další místa Engadinu.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Od léčivých pramenů k zimnímu resortu",
    "imageAlt": "St. Moritz nad jezerem St. Moritzersee obklopeným alpskými horami",
    "factLabel": "Věděli jste?",
    "fact": "St. Moritz hostil zimní olympijské hry v letech 1928 a 1948 a bývá označován za kolébku alpské zimní turistiky.",
    "back": "Zpět na průvodce Švýcarskem",
    "story": "St. Moritz je dnes spojován s luxusními hotely, lyžováním a velkými sportovními událostmi, jeho příběh však začal mnohem dříve. Místní minerální prameny byly známé už v době bronzové a po staletí přiváděly do údolí návštěvníky hledající léčivou vodu. V 19. století se z malé osady postupně stával lázeňský cíl. Zlom přišel roku 1864, kdy hoteliér Johannes Badrutt pozval hosty, aby vyzkoušeli Engadin také v zimě; jejich zkušenost pomohla rozběhnout zimní turistiku v Alpách. Vysoko položené jezero, jasné světlo a široká horská scenérie se staly součástí identity místa. St. Moritz později hostil olympijské hry, závody na zamrzlém jezeře i významné lyžařské a bobové soutěže. Přesto zůstává víc než zimní resort: okolní Engadin nabízí pěší trasy, cyklistiku, vodní sporty, umění a tradiční vesnice. V městě se tak potkává stará lázeňská tradice s moderním alpským životním stylem."
  },
  "de": {
    "locale": "de_CH",
    "country": "Schweiz",
    "region": "Graubünden",
    "title": "St. Moritz – alpine Eleganz, See und Wiege des Wintertourismus | Europe Explorer",
    "description": "Entdecke St. Moritz im Oberengadin: den Bergsee, historische Heilquellen, alpine Sporttradition und den Ort, an dem der Wintertourismus Fahrt aufnahm.",
    "kicker": "Ein Alpenort, an dem der Wintertourismus begann",
    "lead": "St. Moritz liegt über dem See im sonnigen Oberengadin. Heilquellen, Berglandschaft, sportliche Pioniergeschichte und kosmopolitisches Flair machten den Ort zu einem der bekanntesten Reiseziele der Alpen.",
    "support": "Erkunde auf der Europe-Explorer-Karte den See, das historische Zentrum, die Bergwelt und weitere Orte im Engadin.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Von Heilquellen zum Winterresort",
    "imageAlt": "St. Moritz über dem St. Moritzersee, umgeben von den Alpen",
    "factLabel": "Schon gewusst?",
    "fact": "St. Moritz war Austragungsort der Olympischen Winterspiele 1928 und 1948 und gilt als Wiege des alpinen Wintertourismus.",
    "back": "Zurück zum Schweiz-Guide",
    "story": "St. Moritz steht heute für elegante Hotels, Skisport und große internationale Veranstaltungen, doch seine Geschichte begann lange zuvor. Die Mineralquellen waren schon in der Bronzezeit bekannt und zogen über Jahrhunderte Gäste an, die das heilende Wasser suchten. Im 19. Jahrhundert entwickelte sich aus der kleinen Siedlung allmählich ein Kurort. Der Wendepunkt kam 1864: Hotelier Johannes Badrutt lud Gäste ein, das Engadin auch im Winter zu erleben. Ihre Begeisterung trug dazu bei, den Wintertourismus in den Alpen zu etablieren. Der hoch gelegene See, das klare Licht und die weite Bergkulisse wurden zu prägenden Merkmalen des Ortes. Später folgten Olympische Winterspiele, Rennen auf dem gefrorenen See sowie bedeutende Ski- und Bobwettbewerbe. St. Moritz ist dennoch mehr als ein Wintersportresort: Das Engadin bietet Wanderwege, Radtouren, Wassersport, Kunst und traditionelle Dörfer. So treffen hier die alte Kurtradition und ein moderner alpiner Lebensstil aufeinander."
  },
  "en": {
    "locale": "en_CH",
    "country": "Switzerland",
    "region": "Graubünden",
    "title": "St. Moritz – Alpine elegance, lake scenery and the birthplace of winter tourism | Europe Explorer",
    "description": "Explore St. Moritz in the Upper Engadine: its mountain lake, historic mineral springs, pioneering winter sports and celebrated Alpine atmosphere.",
    "kicker": "The Alpine town where winter tourism took off",
    "lead": "St. Moritz sits above a lake in the sunlit Upper Engadine. Mineral springs, dramatic mountain scenery, sporting innovation and a cosmopolitan spirit helped turn it into one of the Alps’ best-known destinations.",
    "support": "Explore the lake, historic centre, mountain surroundings and other Engadine places on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "From healing springs to a winter resort",
    "imageAlt": "St. Moritz above Lake St. Moritz with the surrounding Alpine mountains",
    "factLabel": "Did you know?",
    "fact": "St. Moritz hosted the Winter Olympics in 1928 and 1948 and is widely associated with the beginnings of Alpine winter tourism.",
    "back": "Back to the Switzerland guide",
    "story": "St. Moritz is now known for elegant hotels, skiing and major sporting events, but its story began much earlier. Local mineral springs were known in the Bronze Age and attracted visitors for centuries in search of their reputed healing waters. During the nineteenth century, a small settlement gradually became a spa destination. A turning point came in 1864, when hotelier Johannes Badrutt invited guests to experience the Engadine in winter; their enthusiasm helped launch Alpine winter tourism. The high lake, brilliant light and sweeping mountain scenery became central to the place’s identity. St. Moritz later hosted Olympic Games, races on the frozen lake and major ski and bobsleigh competitions. Yet it is more than a winter resort: the wider Engadine offers hiking, cycling, water sports, art and traditional villages. Here, an old spa tradition meets a contemporary Alpine lifestyle, framed by a landscape that changes character with every season."
  },
  "es": {
    "locale": "es_CH",
    "country": "Suiza",
    "region": "Grisones",
    "title": "St. Moritz – elegancia alpina, lago y cuna del turismo de invierno | Europe Explorer",
    "description": "Descubre St. Moritz, en la Alta Engadina: su lago alpino, antiguas aguas minerales, deportes pioneros y una atmósfera de montaña única.",
    "kicker": "La ciudad alpina donde nació el turismo de invierno",
    "lead": "St. Moritz se alza sobre un lago en la soleada Alta Engadina. Sus manantiales minerales, paisajes de montaña, espíritu pionero del deporte y ambiente cosmopolita la convirtieron en uno de los destinos alpinos más famosos.",
    "support": "Explora en el mapa de Europe Explorer el lago, el centro histórico, las montañas y otros lugares de Engadina.",
    "cta": "Explorar en el mapa",
    "storyTitle": "De las aguas curativas al resort invernal",
    "imageAlt": "St. Moritz sobre el lago de St. Moritz rodeado de montañas alpinas",
    "factLabel": "¿Sabías que…?",
    "fact": "St. Moritz acogió los Juegos Olímpicos de Invierno de 1928 y 1948 y se considera uno de los lugares donde nació el turismo alpino de invierno.",
    "back": "Volver a la guía de Suiza",
    "story": "Hoy St. Moritz se asocia con hoteles elegantes, esquí y grandes acontecimientos deportivos, pero su historia comenzó mucho antes. Sus manantiales minerales ya eran conocidos en la Edad del Bronce y durante siglos atrajeron visitantes en busca de sus aguas curativas. En el siglo XIX, el pequeño asentamiento fue convirtiéndose poco a poco en un destino termal. El punto de inflexión llegó en 1864, cuando el hotelero Johannes Badrutt invitó a sus huéspedes a conocer la Engadina también en invierno; su entusiasmo contribuyó al nacimiento del turismo invernal en los Alpes. El lago elevado, la luz intensa y el amplio paisaje montañoso definieron la identidad del lugar. Más tarde llegaron los Juegos Olímpicos, las carreras sobre el lago helado y competiciones de esquí y bobsleigh. Sin embargo, St. Moritz es mucho más que un resort de invierno: la Engadina ofrece senderismo, ciclismo, deportes acuáticos, arte y pueblos tradicionales. Aquí conviven la antigua tradición balnearia y un estilo de vida alpino contemporáneo."
  },
  "fr": {
    "locale": "fr_CH",
    "country": "Suisse",
    "region": "Grisons",
    "title": "St. Moritz – élégance alpine, lac et berceau du tourisme hivernal | Europe Explorer",
    "description": "Découvrez St. Moritz en Haute-Engadine : son lac de montagne, ses sources minérales historiques, ses sports pionniers et son atmosphère alpine.",
    "kicker": "La ville alpine où le tourisme d’hiver a commencé",
    "lead": "St. Moritz domine un lac dans la Haute-Engadine ensoleillée. Sources minérales, paysages alpins, esprit pionnier du sport et atmosphère cosmopolite en ont fait l’une des destinations les plus célèbres des Alpes.",
    "support": "Explorez sur la carte Europe Explorer le lac, le centre historique, les montagnes et d’autres lieux de l’Engadine.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Des sources thermales à la station d’hiver",
    "imageAlt": "St. Moritz au-dessus du lac de St. Moritz, entouré de montagnes alpines",
    "factLabel": "Le saviez-vous ?",
    "fact": "St. Moritz a accueilli les Jeux olympiques d’hiver de 1928 et 1948 et est souvent considérée comme le berceau du tourisme hivernal alpin.",
    "back": "Retour au guide de la Suisse",
    "story": "St. Moritz évoque aujourd’hui les hôtels élégants, le ski et les grands événements sportifs, mais son histoire remonte bien plus loin. Ses sources minérales étaient connues dès l’âge du bronze et attirèrent pendant des siècles des visiteurs venus chercher leurs eaux réputées curatives. Au XIXe siècle, le petit village devint progressivement une destination thermale. Le tournant eut lieu en 1864, lorsque l’hôtelier Johannes Badrutt invita ses clients à découvrir l’Engadine en hiver ; leur enthousiasme contribua au lancement du tourisme hivernal dans les Alpes. Le lac en altitude, la lumière éclatante et les vastes panoramas montagneux façonnèrent l’identité du lieu. St. Moritz accueillit ensuite les Jeux olympiques, des courses sur le lac gelé et de grandes compétitions de ski et de bobsleigh. Pourtant, la destination ne se limite pas à l’hiver : l’Engadine offre randonnée, vélo, sports nautiques, art et villages traditionnels. Ici, une ancienne tradition thermale rencontre un mode de vie alpin contemporain."
  },
  "it": {
    "locale": "it_CH",
    "country": "Svizzera",
    "region": "Grigioni",
    "title": "St. Moritz – eleganza alpina, lago e culla del turismo invernale | Europe Explorer",
    "description": "Scopri St. Moritz nell’Alta Engadina: il lago alpino, le storiche sorgenti minerali, gli sport pionieristici e il fascino delle montagne.",
    "kicker": "La città alpina dove iniziò il turismo invernale",
    "lead": "St. Moritz si affaccia sul lago nella soleggiata Alta Engadina. Sorgenti minerali, paesaggi montani, innovazione sportiva e atmosfera cosmopolita l’hanno resa una delle destinazioni alpine più celebri.",
    "support": "Esplora sulla mappa Europe Explorer il lago, il centro storico, le montagne e altri luoghi dell’Engadina.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Dalle sorgenti curative alla località invernale",
    "imageAlt": "St. Moritz sopra il lago omonimo, circondata dalle montagne alpine",
    "factLabel": "Lo sapevi?",
    "fact": "St. Moritz ospitò i Giochi olimpici invernali nel 1928 e nel 1948 ed è considerata la culla del turismo invernale alpino.",
    "back": "Torna alla guida della Svizzera",
    "story": "Oggi St. Moritz è associata a hotel eleganti, sci e grandi eventi sportivi, ma la sua storia iniziò molto prima. Le sorgenti minerali locali erano conosciute già nell’età del bronzo e per secoli attirarono visitatori in cerca delle loro acque curative. Nel XIX secolo il piccolo insediamento diventò gradualmente una località termale. La svolta arrivò nel 1864, quando l’albergatore Johannes Badrutt invitò alcuni ospiti a scoprire l’Engadina anche d’inverno; il loro entusiasmo contribuì alla nascita del turismo invernale nelle Alpi. Il lago in quota, la luce limpida e gli ampi panorami montani divennero elementi distintivi del luogo. In seguito St. Moritz ospitò Olimpiadi, gare sul lago ghiacciato e importanti competizioni di sci e bob. Ma è molto più di una meta invernale: l’Engadina offre escursioni, ciclismo, sport acquatici, arte e villaggi tradizionali. Qui la storica tradizione termale incontra uno stile di vita alpino contemporaneo."
  },
  "nl": {
    "locale": "nl_CH",
    "country": "Zwitserland",
    "region": "Graubünden",
    "title": "St. Moritz – alpine elegantie, een bergmeer en de bakermat van wintertoerisme | Europe Explorer",
    "description": "Ontdek St. Moritz in het Oberengadin: het bergmeer, historische mineraalbronnen, vernieuwende wintersport en de bijzondere alpensfeer.",
    "kicker": "De Alpenplaats waar wintertoerisme opkwam",
    "lead": "St. Moritz ligt boven een meer in het zonnige Oberengadin. Mineraalbronnen, indrukwekkende bergen, sportieve vernieuwing en een kosmopolitische sfeer maakten het tot een van de bekendste bestemmingen van de Alpen.",
    "support": "Verken op de Europe Explorer-kaart het meer, het historische centrum, de bergen en andere plekken in het Engadin.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Van geneeskrachtige bronnen naar winterresort",
    "imageAlt": "St. Moritz boven het meer van St. Moritz, omringd door Alpenbergen",
    "factLabel": "Wist je dat?",
    "fact": "St. Moritz organiseerde de Olympische Winterspelen van 1928 en 1948 en geldt als bakermat van het alpiene wintertoerisme.",
    "back": "Terug naar de Zwitserland-gids",
    "story": "St. Moritz staat tegenwoordig bekend om elegante hotels, skiën en grote sportevenementen, maar de geschiedenis begon veel eerder. De mineraalbronnen waren al in de bronstijd bekend en trokken eeuwenlang bezoekers die het geneeskrachtige water zochten. In de negentiende eeuw groeide de kleine nederzetting geleidelijk uit tot een kuuroord. Een keerpunt kwam in 1864, toen hotelier Johannes Badrutt gasten uitnodigde om het Engadin ook in de winter te beleven. Hun enthousiasme hielp het wintertoerisme in de Alpen op gang. Het hooggelegen meer, het heldere licht en het weidse berglandschap werden kenmerkend voor de plaats. Later volgden Olympische Spelen, races op het bevroren meer en belangrijke ski- en bobsleewedstrijden. Toch is St. Moritz meer dan een winterresort: het Engadin biedt wandelen, fietsen, watersport, kunst en traditionele dorpen. Hier ontmoeten een eeuwenoude kuurtraditie en een moderne alpine levensstijl elkaar."
  }
}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'CH',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const breadcrumb='<nav aria-label="Breadcrumb" class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+escapeHtml(t.country)+'</a><span aria-hidden="true">›</span><a href="/'+lang+REGION_PATH+'">'+escapeHtml(t.region)+'</a><span aria-hidden="true">›</span><span aria-current="page">St. Moritz</span></nav>'
 const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'St. Moritz',containedInPlace:{'@type':'AdministrativeArea',name:'Aargau, Switzerland'},description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:46.8499,longitude:9.5329}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'St. Moritz',item:canonical}]}]
 const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
 const html=`<!doctype html><html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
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
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>St. Moritz</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="640" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
