import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org',SLUG='/places/italy/umbria',ID='it-umbria',CENTER={lat:'42.9',lon:'12.5',zoom:'7'},LOCALES=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Umbrian_countryside,_2009_(edited).jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Umbrian_countryside,_2009_(edited).jpg","author":"Daniele Costantini","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":3072,"height":2048}
const COUNTRY={cs:'Itálie',de:'Italien',en:'Italy',es:'Italia',fr:'Italie',it:'Italia',nl:'Italië'}
function escapeHtml(v=''){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c])}
const T={
  "cs": {
    "locale": "cs_IT",
    "name": "Umbrie",
    "title": "Umbrie – zelené srdce Itálie, Assisi, Perugia a historické vesnice | Europe Explorer",
    "description": "Objevte region Umbrie: Apeniny, jezera, vodopády Marmore, Assisi, Perugii, Spoleto a středověké vesnice.",
    "kicker": "UMBRIA · ZELENÉ SRDCE ITÁLIE",
    "lead": "Umbrie spojuje zelené kopce, lesnaté Apeniny, historická města a poutní místa v klidném vnitrozemí střední Itálie.",
    "support": "Na mapě prozkoumejte Perugii, Assisi, Spoleto, Orvieto, jezero Trasimeno i vodopády Marmore.",
    "cta": "Prozkoumat Umbrie na mapě",
    "storyTitle": "Mezi Apeninami, středověkými městy a poutní krajinou",
    "story": "Umbrie leží v srdci Apeninského poloostrova a jako jediný region střední Itálie nemá mořské pobřeží. Její krajinu tvoří zalesněné hory, zelené kopce, údolí Tibery a Nery, jezera i města nad úrodnou krajinou. Perugia uchovává etruské hradby, středověké paláce a univerzitní tradici sahající do roku 1308. Assisi je spojené se svatým Františkem a bazilikami, jejichž fresky patří k zásadním dílům evropského umění. Spoleto propojuje římské památky s pevností Rocca Albornoziana, Orvieto stojí na tufové skále nad podzemním labyrintem a jezeru Trasimeno vévodí historické vesnice. Krajinu doplňují vodopády Marmore, vinice Montefalco, olivové háje a horská planina Castelluccio, která v létě rozkvétá barvami.",
    "factLabel": "Věděli jste?",
    "fact": "Umbrie je jediným regionem na Apeninském poloostrově, který nemá mořské pobřeží.",
    "imageAlt": "Zelené umbrijské kopce a krajina mezi Perugií a Assisi",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_IT",
    "name": "Umbrien",
    "title": "Umbrien – grünes Herz Italiens, Assisi, Perugia und historische Orte | Europe Explorer",
    "description": "Entdecken Sie Umbrien: Apennin, Seen, Marmore-Wasserfälle, Assisi, Perugia, Spoleto und mittelalterliche Orte.",
    "kicker": "UMBRIA · DAS GRÜNE HERZ ITALIENS",
    "lead": "Umbrien verbindet grüne Hügel, bewaldete Apenninberge, historische Städte und Pilgerorte im ruhigen Binnenland Mittelitaliens.",
    "support": "Entdecken Sie Perugia, Assisi, Spoleto, Orvieto, den Trasimenischen See und die Marmore-Wasserfälle auf der Karte.",
    "cta": "Umbrien auf der Karte entdecken",
    "storyTitle": "Zwischen Apennin, mittelalterlichen Städten und Pilgerlandschaft",
    "story": "Umbrien liegt im Herzen der Apenninenhalbinsel und ist die einzige Region Mittelitaliens ohne Meeresküste. Die Landschaft besteht aus bewaldeten Bergen, grünen Hügeln, den Tälern von Tiber und Nera, Seen und Städten über fruchtbarem Land. Perugia bewahrt etruskische Mauern, mittelalterliche Paläste und eine Universitätstradition seit 1308. Assisi ist mit dem heiligen Franziskus und seinen Basiliken verbunden, deren Fresken zu den bedeutenden Werken europäischer Kunst zählen. Spoleto verbindet römische Zeugnisse mit der Festung Rocca Albornoziana, Orvieto thront auf einem Tufffelsen über einem unterirdischen Labyrinth, und am Trasimenischen See liegen historische Orte. Dazu kommen die Marmore-Wasserfälle, Weinberge von Montefalco und Olivenhaine.",
    "factLabel": "Schon gewusst?",
    "fact": "Umbrien ist die einzige Region der italienischen Halbinsel ohne Meeresküste.",
    "imageAlt": "Grüne Hügel und Landschaft Umbriens zwischen Perugia und Assisi",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_IT",
    "name": "Umbria",
    "title": "Umbria – Italy’s green heart, Assisi, Perugia and historic towns | Europe Explorer",
    "description": "Discover Umbria: Apennine landscapes, lakes, Marmore Falls, Assisi, Perugia, Spoleto and medieval hill towns.",
    "kicker": "UMBRIA · THE GREEN HEART OF ITALY",
    "lead": "Umbria brings together green hills, wooded Apennines, historic cities and pilgrimage sites in central Italy’s peaceful inland.",
    "support": "Explore Perugia, Assisi, Spoleto, Orvieto, Lake Trasimeno and the Marmore Falls on the map.",
    "cta": "Explore Umbria on the map",
    "storyTitle": "Between the Apennines, medieval towns and pilgrimage landscapes",
    "story": "Umbria lies at the heart of the Italian peninsula and is the only region in peninsular Italy without a coastline. Its landscape ranges from wooded mountains and green hills to the valleys of the Tiber and Nera, lakes and towns above fertile countryside. Perugia preserves Etruscan walls, medieval palaces and a university tradition dating to 1308. Assisi is linked with Saint Francis and its basilicas, whose frescoes rank among defining works of European art. Spoleto brings Roman remains together with the Rocca Albornoziana fortress, while Orvieto stands on a tufa cliff above underground passages; historic villages ring Lake Trasimeno. The region also includes the Marmore Falls, Montefalco vineyards, olive groves and the high plain of Castelluccio, famous for summer flowers.",
    "factLabel": "Did you know?",
    "fact": "Umbria is the only region in peninsular Italy without a coastline.",
    "imageAlt": "Green Umbrian hills and countryside between Perugia and Assisi",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_IT",
    "name": "Umbría",
    "title": "Umbría – el corazón verde de Italia, Asís, Perugia y pueblos históricos | Europe Explorer",
    "description": "Descubre Umbría: Apeninos, lagos, cascadas de Marmore, Asís, Perugia, Spoleto y pueblos medievales.",
    "kicker": "UMBRIA · EL CORAZÓN VERDE DE ITALIA",
    "lead": "Umbría reúne colinas verdes, Apeninos boscosos, ciudades históricas y lugares de peregrinación en el tranquilo interior de Italia central.",
    "support": "Explora en el mapa Perugia, Asís, Spoleto, Orvieto, el lago Trasimeno y las cascadas de Marmore.",
    "cta": "Explorar Umbría en el mapa",
    "storyTitle": "Entre los Apeninos, ciudades medievales y paisajes de peregrinación",
    "story": "Umbría se encuentra en el corazón de la península italiana y es la única región de Italia peninsular sin costa. Su paisaje combina montañas boscosas, colinas verdes, los valles del Tíber y del Nera, lagos y ciudades sobre campos fértiles. Perugia conserva murallas etruscas, palacios medievales y una tradición universitaria que se remonta a 1308. Asís está ligada a san Francisco y a sus basílicas, cuyos frescos figuran entre las grandes obras del arte europeo. Spoleto reúne vestigios romanos y la fortaleza Rocca Albornoziana; Orvieto se alza sobre un acantilado de toba junto a un laberinto subterráneo, y pueblos históricos rodean el lago Trasimeno. La región ofrece también las cascadas de Marmore, viñedos de Montefalco, olivares y la meseta de Castelluccio, célebre por sus flores estivales.",
    "factLabel": "¿Sabías que…?",
    "fact": "Umbría es la única región de la península italiana que no tiene costa marítima.",
    "imageAlt": "Colinas y paisaje verde de Umbría entre Perugia y Asís",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_IT",
    "name": "Ombrie",
    "title": "Ombrie – cœur vert de l’Italie, Assise, Pérouse et villages historiques | Europe Explorer",
    "description": "Découvrez l’Ombrie : Apennins, lacs, cascades des Marmore, Assise, Pérouse, Spolète et villages médiévaux.",
    "kicker": "UMBRIA · LE CŒUR VERT DE L’ITALIE",
    "lead": "L’Ombrie réunit collines verdoyantes, Apennins boisés, villes historiques et lieux de pèlerinage dans l’intérieur paisible de l’Italie centrale.",
    "support": "Explorez sur la carte Pérouse, Assise, Spolète, Orvieto, le lac Trasimène et les cascades des Marmore.",
    "cta": "Explorer l’Ombrie sur la carte",
    "storyTitle": "Entre Apennins, villes médiévales et paysages de pèlerinage",
    "story": "L’Ombrie se trouve au cœur de la péninsule italienne et constitue la seule région de l’Italie péninsulaire sans littoral. Son paysage mêle montagnes boisées, collines verdoyantes, vallées du Tibre et de la Néra, lacs et villes au-dessus de campagnes fertiles. Pérouse conserve des remparts étrusques, des palais médiévaux et une tradition universitaire remontant à 1308. Assise est liée à saint François et à ses basiliques, dont les fresques comptent parmi les grandes œuvres de l’art européen. Spolète associe vestiges romains et forteresse Rocca Albornoziana, tandis qu’Orvieto domine une falaise de tuf et un labyrinthe souterrain ; des villages historiques entourent le lac Trasimène. La région offre aussi les cascades des Marmore, les vignobles de Montefalco et les oliveraies.",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’Ombrie est la seule région de la péninsule italienne sans littoral maritime.",
    "imageAlt": "Collines et campagne verdoyantes d’Ombrie entre Pérouse et Assise",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "name": "Umbria",
    "title": "Umbria – cuore verde d’Italia, Assisi, Perugia e borghi storici | Europe Explorer",
    "description": "Scopri l’Umbria: Appennini, laghi, Cascata delle Marmore, Assisi, Perugia, Spoleto e borghi medievali.",
    "kicker": "UMBRIA · IL CUORE VERDE D’ITALIA",
    "lead": "L’Umbria unisce colline verdi, Appennini boscosi, città storiche e luoghi di pellegrinaggio nel tranquillo entroterra dell’Italia centrale.",
    "support": "Esplora sulla mappa Perugia, Assisi, Spoleto, Orvieto, il lago Trasimeno e la Cascata delle Marmore.",
    "cta": "Esplora l’Umbria sulla mappa",
    "storyTitle": "Tra Appennini, città medievali e paesaggi di pellegrinaggio",
    "story": "L’Umbria si trova nel cuore della penisola italiana ed è l’unica regione dell’Italia peninsulare senza costa. Il paesaggio alterna montagne boscose, colline verdi, le valli del Tevere e del Nera, laghi e città sopra campagne fertili. Perugia conserva mura etrusche, palazzi medievali e una tradizione universitaria che risale al 1308. Assisi è legata a San Francesco e alle sue basiliche, i cui affreschi sono tra le opere fondamentali dell’arte europea. Spoleto unisce testimonianze romane alla Rocca Albornoziana, Orvieto sorge su una rupe di tufo sopra un labirinto sotterraneo e borghi storici circondano il lago Trasimeno. La regione comprende anche la Cascata delle Marmore, i vigneti di Montefalco, gli oliveti e l’altopiano di Castelluccio, famoso per le fioriture estive.",
    "factLabel": "Lo sapevi?",
    "fact": "L’Umbria è l’unica regione della penisola italiana senza costa marittima.",
    "imageAlt": "Colline e campagna verde umbra tra Perugia e Assisi",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_IT",
    "name": "Umbrië",
    "title": "Umbrië – het groene hart van Italië, Assisi, Perugia en historische dorpen | Europe Explorer",
    "description": "Ontdek Umbrië: Apennijnen, meren, Marmore-watervallen, Assisi, Perugia, Spoleto en middeleeuwse dorpen.",
    "kicker": "UMBRIA · HET GROENE HART VAN ITALIË",
    "lead": "Umbrië combineert groene heuvels, beboste Apennijnen, historische steden en pelgrimsplaatsen in het rustige binnenland van Midden-Italië.",
    "support": "Verken Perugia, Assisi, Spoleto, Orvieto, het Trasimeense Meer en de Marmore-watervallen op de kaart.",
    "cta": "Ontdek Umbrië op de kaart",
    "storyTitle": "Tussen Apennijnen, middeleeuwse steden en pelgrimslandschappen",
    "story": "Umbrië ligt in het hart van het Italiaanse schiereiland en is de enige regio van het vasteland van Italië zonder zeekust. Het landschap bestaat uit beboste bergen, groene heuvels, de valleien van de Tiber en de Nera, meren en steden boven vruchtbare velden. Perugia bewaart Etruskische muren, middeleeuwse paleizen en een universiteitstraditie die teruggaat tot 1308. Assisi is verbonden met Franciscus en zijn basilieken, waarvan de fresco’s tot de grote werken van de Europese kunst behoren. Spoleto verenigt Romeinse overblijfselen met de vesting Rocca Albornoziana; Orvieto staat op een tufstenen klif boven een ondergronds gangenstelsel en historische dorpen liggen rond het Trasimeense Meer. Verder zijn er de Marmore-watervallen, wijngaarden bij Montefalco en olijfgaarden.",
    "factLabel": "Wist je dat?",
    "fact": "Umbrië is de enige regio op het Italiaanse schiereiland zonder zeekust.",
    "imageAlt": "Groene Umbrische heuvels en landschap tussen Perugia en Assisi",
    "back": "Terug naar Europe Explorer"
  }
}
function mapUrl(lang){const p=new URLSearchParams({view:'map',country:'IT',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return '/?'+p.toString()}
export async function onRequestGet({params}){const lang=LOCALES.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():null;if(!lang)return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}});const t=T[lang],regionName=t.name,canonical=SITE+'/'+lang+SLUG,alternates=LOCALES.map(c=>'<link rel="alternate" hreflang="'+c+'" href="'+SITE+'/'+c+SLUG+'">').join('\n'),languageLinks=LOCALES.map(c=>'<a href="/'+c+SLUG+'" hreflang="'+c+'" lang="'+c+'"'+(c===lang?' aria-current="page" class="active"':'')+'>'+c.toUpperCase()+'</a>').join('');const jsonLd=[{'@context':'https://schema.org','@type':'AdministrativeArea',name:regionName,containedInPlace:{'@type':'Country',name:COUNTRY[lang]},description:t.description,url:canonical},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/italy'},{'@type':'ListItem',position:2,name:regionName,item:canonical}]}];const relatedHtml=await destinationDiscoveryHtml(lang,ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.cta span{font-size:19px}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><div class="eyebrow"><a href="/${lang}/places/italy">${escapeHtml(COUNTRY[lang])}</a><span>·</span><span aria-current="page">${escapeHtml(regionName)}</span></div></nav><div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(regionName)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>${relatedHtml}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
