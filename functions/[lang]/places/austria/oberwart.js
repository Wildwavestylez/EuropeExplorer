import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/oberwart'
const DESTINATION_ID = 'at-oberwart'
const CENTER = { lat: '47.28762', lon: '16.21324', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION_PATH = '/places/austria/burgenland'
const COUNTRY_PATH = '/places/austria'
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Oberwart_-_Ortszentrum.JPG?width=1800',
  filePage: 'https://commons.wikimedia.org/wiki/File:Oberwart_-_Ortszentrum.JPG',
  author: 'C.Stadler/Bwag',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 4866,
  height: 2772
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Burgenlandsko",
    "title": "Oberwart – město jazykové rozmanitosti v jižním Burgenlandsku | Europe Explorer",
    "description": "Poznejte Oberwart: historické pohraniční sídlo, kde se po staletí setkávají německá, maďarská, chorvatská a romská kultura.",
    "kicker": "Město čtyř jazykových tradic v jižním Burgenlandsku",
    "lead": "Oberwart vyrostl z uherské pohraniční strážní osady v živé centrum jižního Burgenlandska. Jeho příběh utvářejí trhy, železnice, školy i soužití několika jazykových a kulturních komunit.",
    "support": "Prozkoumejte historické centrum, radnici, kostely i další místa jižního Burgenlandska na mapě Europe Exploreru.",
    "cta": "Prozkoumat Oberwart na mapě",
    "storyTitle": "Pohraniční osada, která se stala městem rozmanitosti",
    "factLabel": "Věděli jste?",
    "fact": "Oberwart byl poprvé písemně zmíněn roku 1327 pod jménem Fels-Eör; městská práva získal v roce 1939.",
    "imageAlt": "Hlavní náměstí v Oberwartu s radnicí v popředí.",
    "story": "Oberwart leží v údolí řeky Pinka a patří k nejvýznamnějším centrům jižního Burgenlandska. Jeho počátky sahají k uherskému pohraničnímu obrannému systému: osada strážců hranice je doložena roku 1327 jako Fels-Eör. Po staletí se zde potkávaly německé a maďarské tradice; později se přidala chorvatská komunita a romské obyvatelstvo. Právě tato jazyková pestrost zůstává jedním z určujících rysů města. Roku 1841 získal Oberwart tržní právo a pravidelné trhy pomohly proměnit obec v obchodní a správní centrum. Význam dále posílilo zřízení okresního sídla v roce 1864 a železniční spojení Pinkafeld–Oberwart–Szombathely, otevřené roku 1888. Po rozpadu Rakouska-Uherska se město ocitlo v centru sporů o příslušnost Burgenlandska; roku 1921 zde Pál Prónay vyhlásil krátce existující Leithabánság. Dějiny 20. století přinesly také pronásledování a deportace židovských obyvatel a Romů za nacistického režimu. Dnešní Oberwart je školským, kulturním, sportovním i obchodním centrem regionu. Radnice na Hauptplatzu, kulturní dům OHO a několik historických kostelů připomínají, že identita města stojí především na pestrém soužití komunit."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Burgenland",
    "title": "Oberwart – Stadt der sprachlichen Vielfalt im Südburgenland | Europe Explorer",
    "description": "Entdecken Sie Oberwart: eine historische Grenzsiedlung, in der deutsche, ungarische, kroatische und Roma-Kultur seit Jahrhunderten zusammenleben.",
    "kicker": "Eine Stadt mit vier Sprachtraditionen im Südburgenland",
    "lead": "Aus einer ungarischen Grenzwächtersiedlung entwickelte sich Oberwart zu einem lebendigen Zentrum des Südburgenlandes. Märkte, Bahn, Schulen und das Zusammenleben verschiedener Kulturen prägen seine Geschichte.",
    "support": "Entdecken Sie das historische Zentrum, das Rathaus, die Kirchen und weitere Orte des Südburgenlandes auf der Europe-Explorer-Karte.",
    "cta": "Oberwart auf der Karte entdecken",
    "storyTitle": "Von der Grenzsiedlung zur Stadt der Vielfalt",
    "factLabel": "Schon gewusst?",
    "fact": "Oberwart wurde 1327 erstmals als Fels-Eör urkundlich erwähnt und erhielt 1939 das Stadtrecht.",
    "imageAlt": "Der Hauptplatz in Oberwart mit dem Rathaus im Vordergrund.",
    "story": "Oberwart liegt im Tal der Pinka und zählt zu den wichtigsten Zentren des Südburgenlandes. Seine Anfänge reichen in das ungarische Grenzschutzsystem zurück: Eine Grenzwächtersiedlung ist 1327 erstmals als Fels-Eör belegt. Über Jahrhunderte begegneten einander hier deutsche und ungarische Traditionen; später kamen die kroatische Gemeinschaft und die Roma hinzu. Diese sprachliche und kulturelle Vielfalt prägt die Stadt bis heute. 1841 erhielt Oberwart das Marktrecht. Die Märkte machten den Ort zunehmend zu einem Handels- und Verwaltungszentrum. 1864 wurde Oberwart Bezirksvorort, und die Lokalbahn Pinkafeld–Oberwart–Szombathely brachte ab 1888 neue Impulse. Nach dem Zerfall Österreich-Ungarns geriet die Stadt in den Mittelpunkt der Auseinandersetzungen um die Zugehörigkeit des Burgenlandes. 1921 rief Pál Prónay vom Balkon des Bezirksgerichts den kurzlebigen Staat Leitha-Banat aus. Das 20. Jahrhundert brachte auch die Verfolgung und Deportation der jüdischen Bevölkerung und der Roma während der NS-Herrschaft. Heute ist Oberwart ein Bildungs-, Kultur-, Sport- und Handelszentrum der Region. Das Rathaus am Hauptplatz, das Kulturzentrum OHO und mehrere historische Kirchen erzählen von einer Stadt, deren Identität vor allem vom vielfältigen Zusammenleben ihrer Gemeinschaften geprägt wird."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Oberwart – A Multilingual City in Southern Burgenland | Europe Explorer",
    "description": "Discover Oberwart, a historic border settlement shaped by German, Hungarian, Croatian and Roma communities in southern Burgenland.",
    "kicker": "A city of four language traditions in southern Burgenland",
    "lead": "Oberwart grew from a Hungarian border-guard settlement into a lively regional centre. Its story is shaped by markets, railway links, education and the coexistence of several cultural communities.",
    "support": "Explore the historic centre, town hall, churches and other places in southern Burgenland on the Europe Explorer map.",
    "cta": "Explore Oberwart on the map",
    "storyTitle": "From border settlement to a city of diversity",
    "factLabel": "Did you know?",
    "fact": "Oberwart was first recorded in 1327 as Fels-Eör; it received town status in 1939.",
    "imageAlt": "Oberwart's main square with the town hall in the foreground.",
    "story": "Oberwart lies in the valley of the Pinka and is one of the key centres of southern Burgenland. Its origins reach back to the Hungarian border-defence system: a settlement of frontier guards was first documented in 1327 as Fels-Eör. German and Hungarian traditions met here for centuries, later joined by Croatian residents and the Roma community. This linguistic and cultural diversity remains central to the city's identity. Oberwart received market rights in 1841, and its regular markets helped turn the settlement into a commercial and administrative hub. Its role grew further when it became a district centre in 1864 and gained a railway connection on the Pinkafeld–Oberwart–Szombathely line in 1888. After the collapse of Austria-Hungary, the town found itself at the heart of disputes over the future of Burgenland. In 1921, Pál Prónay proclaimed the short-lived state of Leitha-Banat from the district court balcony. The twentieth century also brought the persecution and deportation of Jewish residents and Roma under Nazi rule. Today Oberwart is a regional centre for education, culture, sport and commerce. The town hall on the Hauptplatz, the OHO cultural centre and several historic churches reflect a place whose character is defined above all by the coexistence of its communities."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Oberwart – Una ciudad de diversidad lingüística en el sur de Burgenland | Europe Explorer",
    "description": "Descubra Oberwart, un antiguo asentamiento fronterizo marcado por las comunidades alemana, húngara, croata y romaní.",
    "kicker": "Una ciudad de cuatro tradiciones lingüísticas en el sur de Burgenland",
    "lead": "Oberwart pasó de ser un asentamiento de guardias fronterizos húngaros a convertirse en un centro regional dinámico. Su historia reúne mercados, ferrocarril, educación y diversas comunidades culturales.",
    "support": "Explore el centro histórico, el ayuntamiento, las iglesias y otros lugares del sur de Burgenland en el mapa de Europe Explorer.",
    "cta": "Explorar Oberwart en el mapa",
    "storyTitle": "De asentamiento fronterizo a ciudad de diversidad",
    "factLabel": "¿Sabía que…?",
    "fact": "Oberwart aparece documentada por primera vez en 1327 como Fels-Eör y obtuvo el título de ciudad en 1939.",
    "imageAlt": "La plaza principal de Oberwart con el ayuntamiento en primer plano.",
    "story": "Oberwart se encuentra en el valle del río Pinka y es uno de los centros principales del sur de Burgenland. Sus orígenes se remontan al sistema húngaro de defensa fronteriza: un asentamiento de guardias aparece documentado en 1327 con el nombre de Fels-Eör. Durante siglos convivieron aquí las tradiciones alemana y húngara; más tarde se sumaron la comunidad croata y la población romaní. Esta diversidad lingüística y cultural sigue definiendo la identidad local. En 1841 Oberwart obtuvo el derecho de mercado, y sus ferias contribuyeron a convertirlo en un centro comercial y administrativo. Su importancia aumentó en 1864, cuando pasó a ser sede del distrito, y con la apertura del ferrocarril Pinkafeld–Oberwart–Szombathely en 1888. Tras la caída de Austria-Hungría, la ciudad quedó en el centro de las disputas sobre la pertenencia de Burgenland. En 1921, Pál Prónay proclamó desde el balcón del tribunal el efímero estado de Leitha-Banat. El siglo XX también estuvo marcado por la persecución y deportación de la población judía y romaní durante el régimen nazi. Hoy Oberwart es un centro regional de educación, cultura, deporte y comercio. El ayuntamiento de la plaza principal, el centro cultural OHO y varias iglesias históricas reflejan una ciudad cuya identidad nace de la convivencia de sus comunidades."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Burgenland",
    "title": "Oberwart – Une ville de diversité linguistique dans le sud du Burgenland | Europe Explorer",
    "description": "Découvrez Oberwart, ancien établissement frontalier marqué par les communautés allemande, hongroise, croate et rom.",
    "kicker": "Une ville aux quatre traditions linguistiques du sud du Burgenland",
    "lead": "D'un ancien poste de gardes-frontières hongrois, Oberwart est devenu un centre régional animé. Son histoire associe marchés, chemin de fer, enseignement et coexistence de plusieurs communautés.",
    "support": "Explorez le centre historique, l'hôtel de ville, les églises et les environs du sud du Burgenland sur la carte Europe Explorer.",
    "cta": "Explorer Oberwart sur la carte",
    "storyTitle": "D'un établissement frontalier à une ville de diversité",
    "factLabel": "Le saviez-vous ?",
    "fact": "Oberwart est mentionnée pour la première fois en 1327 sous le nom de Fels-Eör et obtient le statut de ville en 1939.",
    "imageAlt": "La place principale d'Oberwart avec l'hôtel de ville au premier plan.",
    "story": "Oberwart se situe dans la vallée de la Pinka et compte parmi les principaux centres du sud du Burgenland. Ses origines remontent au système hongrois de défense des frontières : un village de gardes-frontières est attesté en 1327 sous le nom de Fels-Eör. Les traditions allemande et hongroise s'y sont rencontrées pendant des siècles, rejointes plus tard par la communauté croate et les Roms. Cette diversité linguistique et culturelle reste au cœur de l'identité de la ville. Oberwart obtient le droit de marché en 1841 ; ses marchés contribuent à en faire un centre commercial et administratif. Son importance augmente en 1864 lorsqu'elle devient chef-lieu de district, puis avec l'ouverture en 1888 de la ligne ferroviaire Pinkafeld–Oberwart–Szombathely. Après la disparition de l'Autriche-Hongrie, la ville se retrouve au centre des débats sur le rattachement du Burgenland. En 1921, Pál Prónay proclame depuis le balcon du tribunal le bref État de Leitha-Banat. Le XXe siècle est aussi marqué par la persécution et la déportation des habitants juifs et des Roms sous le régime nazi. Aujourd'hui, Oberwart est un pôle régional pour l'éducation, la culture, le sport et le commerce. L'hôtel de ville de la place principale, le centre culturel OHO et plusieurs églises historiques témoignent d'une ville dont l'identité repose avant tout sur la coexistence de ses communautés."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Oberwart – Una città di diversità linguistica nel Burgenland meridionale | Europe Explorer",
    "description": "Scoprite Oberwart, antico insediamento di frontiera plasmato dalle comunità tedesca, ungherese, croata e rom.",
    "kicker": "Una città dalle quattro tradizioni linguistiche nel Burgenland meridionale",
    "lead": "Da insediamento di guardie di frontiera ungheresi, Oberwart è diventata un vivace centro regionale. La sua storia intreccia mercati, ferrovia, istruzione e convivenza tra diverse comunità culturali.",
    "support": "Esplorate il centro storico, il municipio, le chiese e altri luoghi del Burgenland meridionale sulla mappa di Europe Explorer.",
    "cta": "Esplora Oberwart sulla mappa",
    "storyTitle": "Da insediamento di confine a città della diversità",
    "factLabel": "Lo sapevate?",
    "fact": "Oberwart è attestata per la prima volta nel 1327 con il nome di Fels-Eör e ottenne lo status di città nel 1939.",
    "imageAlt": "La piazza principale di Oberwart con il municipio in primo piano.",
    "story": "Oberwart sorge nella valle della Pinka ed è uno dei centri principali del Burgenland meridionale. Le sue origini risalgono al sistema ungherese di difesa dei confini: un insediamento di guardie di frontiera è documentato per la prima volta nel 1327 come Fels-Eör. Per secoli qui si sono incontrate le tradizioni tedesche e ungheresi; in seguito si sono aggiunte la comunità croata e la popolazione rom. Questa varietà linguistica e culturale resta uno dei tratti fondamentali della città. Nel 1841 Oberwart ottenne il diritto di mercato e le fiere contribuirono a trasformarla in un centro commerciale e amministrativo. La sua importanza crebbe nel 1864, quando divenne capoluogo distrettuale, e con l'apertura nel 1888 della ferrovia Pinkafeld–Oberwart–Szombathely. Dopo la dissoluzione dell'Austria-Ungheria, la città fu coinvolta nelle controversie sul futuro del Burgenland. Nel 1921 Pál Prónay proclamò dal balcone del tribunale il breve Stato di Leitha-Banat. Il Novecento portò anche la persecuzione e la deportazione degli abitanti ebrei e dei Rom durante il regime nazista. Oggi Oberwart è un centro regionale per istruzione, cultura, sport e commercio. Il municipio sulla piazza principale, il centro culturale OHO e diverse chiese storiche raccontano una città la cui identità nasce soprattutto dalla convivenza delle sue comunità."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Burgenland",
    "title": "Oberwart – Een meertalige stad in Zuid-Burgenland | Europe Explorer",
    "description": "Ontdek Oberwart, een historische grensnederzetting gevormd door Duitse, Hongaarse, Kroatische en Roma-gemeenschappen.",
    "kicker": "Een stad met vier taaltradities in Zuid-Burgenland",
    "lead": "Oberwart groeide uit van een Hongaarse grenswachtersnederzetting tot een levendig regionaal centrum. Markten, spoorwegen, onderwijs en het samenleven van verschillende gemeenschappen bepalen de geschiedenis.",
    "support": "Ontdek het historische centrum, het stadhuis, de kerken en andere plaatsen in Zuid-Burgenland op de kaart van Europe Explorer.",
    "cta": "Ontdek Oberwart op de kaart",
    "storyTitle": "Van grensnederzetting tot stad van verscheidenheid",
    "factLabel": "Wist u dat?",
    "fact": "Oberwart werd in 1327 voor het eerst vermeld als Fels-Eör en kreeg in 1939 stadsrechten.",
    "imageAlt": "Het centrale plein van Oberwart met het stadhuis op de voorgrond.",
    "story": "Oberwart ligt in het dal van de Pinka en is een van de belangrijkste centra van Zuid-Burgenland. De oorsprong gaat terug tot het Hongaarse grensverdedigingssysteem: een nederzetting van grenswachters werd in 1327 voor het eerst vermeld als Fels-Eör. Eeuwenlang kwamen hier Duitse en Hongaarse tradities samen; later sloten de Kroatische gemeenschap en de Roma-bevolking zich daarbij aan. Deze taalkundige en culturele verscheidenheid vormt nog altijd de identiteit van de stad. In 1841 kreeg Oberwart marktrecht. De markten hielpen de plaats uitgroeien tot een handels- en bestuurscentrum. Het belang nam verder toe toen Oberwart in 1864 districtscentrum werd en in 1888 de spoorlijn Pinkafeld–Oberwart–Szombathely werd geopend. Na het uiteenvallen van Oostenrijk-Hongarije kwam de stad midden in de discussies over de toekomst van Burgenland terecht. In 1921 riep Pál Prónay vanaf het balkon van de rechtbank de kortstondige staat Leitha-Banat uit. De twintigste eeuw bracht ook de vervolging en deportatie van Joodse inwoners en Roma onder het naziregime. Tegenwoordig is Oberwart een regionaal centrum voor onderwijs, cultuur, sport en handel. Het stadhuis aan de Hauptplatz, cultuurcentrum OHO en verschillende historische kerken tonen een stad waarvan de identiteit vooral wordt gevormd door het samenleven van haar gemeenschappen."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Oberwart</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Oberwart', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Oberwart', item: canonical }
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
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Oberwart</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="729" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
