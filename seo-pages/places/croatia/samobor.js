import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/croatia/samobor'
const DESTINATION_ID='hr-samobor'
const CENTER={lat:'45.8018',lon:'15.7096',zoom:'16'}
const COUNTRY_PATH='/places/croatia/zagrebacka-zupanija'
const REGION_PATH='/places/croatia/zagrebacka-zupanija'
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Samobor_main_square.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Samobor_main_square.jpg',author:'Robert Majetic',license:'CC BY-SA 2.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/2.0/'}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=HR&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_HR",
    "country": "Chorvatsko",
    "region": "Zagrebačka županija",
    "title": "Samobor – historické náměstí, kremšnita a zelené kopce | Europe Explorer",
    "description": "Objevte Samobor západně od Záhřebu: barokní náměstí, středověké ruiny hradu, muzeum, slavná kremšnita a výletní kopce.",
    "kicker": "Historické městečko pod kopci Samoborska",
    "lead": "Samobor spojuje půvabné historické centrum, řemeslnou a gastronomickou tradici s lesnatými kopci na dosah. Na náměstí krále Tomislava se potkávají barokní fasády, kavárny a místní slavná kremšnita; nad městem leží ruiny středověkého hradu.",
    "support": "Na mapě Europe Exploreru prozkoumejte Samobor, jeho historické centrum a další zajímavá místa v okolí podle dostupných mapových dat.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Královské tržní město, které si zachovalo svůj osobitý rytmus",
    "story": "Samobor získal roku 1242 listinou krále Bély IV. postavení svobodného královského tržního města. Jeho centrum se vyvíjelo organicky v údolí potoka Gradna, pod zalesněnými svahy Samoborského gorja, a dodnes si uchovává nepravidelné uličky a malebné náměstí krále Tomislava. Nad městem se tyčí zřícenina Starého gradu, středověkého hradu založeného ve 13. století, jehož zbytky jsou oblíbeným cílem krátkého výletu. V někdejším sídle skladatele Ferda Livadiće sídlí Samoborské muzeum, které uchovává archeologické, historické i kulturní dědictví regionu. Samobor proslavila také kremšnita, jemný krémový zákusek podávaný v místních kavárnách, a bermet, tradiční aromatizované víno. Město tak nabízí nenucenou kombinaci historie, gastronomie a přírody: stačí projít náměstím, zamířit podél Gradny a pokračovat lesní cestou vzhůru k ruinám nebo do okolních kopců.",
    "factLabel": "Věděli jste?",
    "fact": "Samobor získal statut svobodného královského tržního města už v roce 1242.",
    "imageAlt": "Historické náměstí krále Tomislava v Samoboru",
    "back": "Zpět na průvodce Chorvatskem"
  },
  "de": {
    "locale": "de_HR",
    "country": "Kroatien",
    "region": "Gespanschaft Zagreb",
    "title": "Samobor – historischer Platz, Kremšnita und grüne Hügel | Europe Explorer",
    "description": "Entdecken Sie Samobor westlich von Zagreb: barocker Platz, mittelalterliche Burgruine, Museum, berühmte Kremšnita und Wanderhügel.",
    "kicker": "Historische Kleinstadt am Fuß der Samoborer Hügel",
    "lead": "Samobor verbindet eine charmante Altstadt und kulinarische Tradition mit bewaldeten Hügeln in unmittelbarer Nähe. Am König-Tomislav-Platz treffen barocke Fassaden, Cafés und die berühmte lokale Kremšnita aufeinander; über der Stadt liegen die Ruinen der mittelalterlichen Burg.",
    "support": "Entdecken Sie Samobor, die Altstadt und weitere Orte der Umgebung auf der Europe-Explorer-Karte, soweit Kartendaten verfügbar sind.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Eine königliche Marktstadt mit eigenem Rhythmus",
    "story": "Samobor erhielt 1242 durch eine Urkunde König Bélas IV. den Status einer freien königlichen Marktstadt. Das Zentrum entwickelte sich organisch im Tal des Baches Gradna unter den bewaldeten Hängen des Samoborsko gorje und bewahrt bis heute unregelmäßige Gassen und den malerischen König-Tomislav-Platz. Über der Stadt liegen die Ruinen der Altstadtburg, einer mittelalterlichen Festung aus dem 13. Jahrhundert, die ein beliebtes Ziel für einen kurzen Spaziergang ist. Im ehemaligen Wohnhaus des Komponisten Ferdo Livadić befindet sich das Samoborer Museum mit archäologischen, historischen und kulturellen Sammlungen. Bekannt ist Samobor außerdem für die Kremšnita, ein feines Cremedessert in den örtlichen Cafés, und Bermet, einen traditionellen aromatisierten Wein. So verbindet die Stadt Geschichte, Genuss und Natur ganz unkompliziert: Man schlendert über den Platz, folgt der Gradna und steigt über Waldwege zu den Burgruinen oder in die umliegenden Hügel auf.",
    "factLabel": "Schon gewusst?",
    "fact": "Samobor erhielt bereits 1242 den Status einer freien königlichen Marktstadt.",
    "imageAlt": "Historischer König-Tomislav-Platz in Samobor",
    "back": "Zurück zum Kroatienführer"
  },
  "en": {
    "locale": "en_HR",
    "country": "Croatia",
    "region": "Zagreb County",
    "title": "Samobor – historic square, kremšnita and green hills | Europe Explorer",
    "description": "Discover Samobor west of Zagreb: a baroque square, medieval castle ruins, a museum, famous kremšnita and nearby hiking hills.",
    "kicker": "A historic town beneath the Samobor Hills",
    "lead": "Samobor blends a charming historic centre and culinary traditions with wooded hills close at hand. King Tomislav Square brings together baroque façades, cafés and the town’s famous kremšnita, while the remains of a medieval castle rise above the rooftops.",
    "support": "Explore Samobor’s historic centre and nearby highlights on the Europe Explorer map, according to available map data.",
    "cta": "Explore on the map",
    "storyTitle": "A royal market town with a character all its own",
    "story": "In 1242, a charter issued by King Béla IV granted Samobor the status of a free royal market town. Its centre grew organically in the valley of the Gradna stream, beneath the wooded slopes of the Samobor Hills, and still retains irregular lanes and the picturesque King Tomislav Square. Above the town stand the ruins of the Old Town castle, a medieval fortress dating to the 13th century and a favourite short walk. The Samobor Museum occupies the former home of composer Ferdo Livadić and preserves archaeological, historical and cultural collections from the region. Samobor is also known for kremšnita, a delicate cream pastry served in local cafés, and bermet, a traditional aromatised wine. The town offers an easy mix of heritage, food and nature: stroll across the square, follow the Gradna stream, then take a woodland path uphill to the castle ruins or into the surrounding hills. Its close proximity to Zagreb makes it a popular escape, yet the old streets and green setting give Samobor a distinct, unhurried identity.",
    "factLabel": "Did you know?",
    "fact": "Samobor was granted the status of a free royal market town in 1242.",
    "imageAlt": "Historic King Tomislav Square in Samobor",
    "back": "Back to the Croatia guide"
  },
  "es": {
    "locale": "es_HR",
    "country": "Croacia",
    "region": "Condado de Zagreb",
    "title": "Samobor – plaza histórica, kremšnita y colinas verdes | Europe Explorer",
    "description": "Descubre Samobor, al oeste de Zagreb: plaza barroca, ruinas medievales, museo, famosa kremšnita y colinas para caminar.",
    "kicker": "Una localidad histórica a los pies de las colinas de Samobor",
    "lead": "Samobor combina un encantador centro histórico y tradiciones gastronómicas con colinas boscosas muy próximas. En la plaza del rey Tomislav se reúnen fachadas barrocas, cafés y la célebre kremšnita local; sobre los tejados se alzan las ruinas de un castillo medieval.",
    "support": "Explora el centro histórico de Samobor y otros lugares cercanos en el mapa Europe Explorer, según los datos disponibles.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Una villa de mercado real con personalidad propia",
    "story": "En 1242, una carta del rey Bela IV concedió a Samobor el estatus de mercado real libre. El centro creció de forma orgánica en el valle del arroyo Gradna, bajo las laderas boscosas de las colinas de Samobor, y aún conserva calles irregulares y la pintoresca plaza del rey Tomislav. Sobre la localidad se encuentran las ruinas del casco antiguo fortificado, una fortaleza medieval del siglo XIII que invita a una breve excursión. El Museo de Samobor ocupa la antigua residencia del compositor Ferdo Livadić y reúne colecciones arqueológicas, históricas y culturales de la región. Samobor también es conocida por la kremšnita, un delicado pastel de crema servido en sus cafés, y por el bermet, un vino aromatizado tradicional. La ciudad combina historia, gastronomía y naturaleza de manera sencilla: pasea por la plaza, sigue el arroyo Gradna y sube por senderos forestales hasta las ruinas o las colinas cercanas. Su proximidad a Zagreb la convierte en una escapada popular, pero sus calles antiguas y su entorno verde mantienen un ritmo propio y tranquilo.",
    "factLabel": "¿Sabías que…?",
    "fact": "Samobor obtuvo el estatus de mercado real libre en 1242.",
    "imageAlt": "La histórica plaza del rey Tomislav en Samobor",
    "back": "Volver a la guía de Croacia"
  },
  "fr": {
    "locale": "fr_HR",
    "country": "Croatie",
    "region": "Comitat de Zagreb",
    "title": "Samobor – place historique, kremšnita et collines verdoyantes | Europe Explorer",
    "description": "Découvrez Samobor à l’ouest de Zagreb : place baroque, ruines médiévales, musée, célèbre kremšnita et collines de randonnée.",
    "kicker": "Une petite ville historique au pied des collines de Samobor",
    "lead": "Samobor associe un centre historique plein de charme et des traditions gourmandes à des collines boisées toutes proches. La place du roi Tomislav rassemble façades baroques, cafés et célèbre kremšnita locale ; les vestiges d’un château médiéval dominent la ville.",
    "support": "Explorez le centre historique de Samobor et les lieux proches sur la carte Europe Explorer, selon les données disponibles.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Une ancienne ville de marché royale au caractère singulier",
    "story": "En 1242, une charte du roi Béla IV accorda à Samobor le statut de ville de marché royale libre. Le centre s’est développé naturellement dans la vallée du ruisseau Gradna, sous les pentes boisées des collines de Samobor, et conserve aujourd’hui ses ruelles irrégulières et la pittoresque place du roi Tomislav. Au-dessus de la ville se dressent les ruines du vieux château, une forteresse médiévale du XIIIe siècle qui constitue une agréable petite excursion. Le musée de Samobor occupe l’ancienne demeure du compositeur Ferdo Livadić et rassemble des collections archéologiques, historiques et culturelles de la région. Samobor est également réputée pour la kremšnita, un délicat gâteau à la crème servi dans les cafés locaux, et pour le bermet, un vin aromatisé traditionnel. La ville mêle facilement patrimoine, gastronomie et nature : traverser la place, longer la Gradna, puis emprunter un sentier forestier vers les ruines ou les collines environnantes. Sa proximité avec Zagreb en fait une escapade appréciée, mais ses rues anciennes et son écrin vert lui donnent un rythme paisible bien à elle.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Samobor obtint le statut de ville de marché royale libre dès 1242.",
    "imageAlt": "La place historique du roi Tomislav à Samobor",
    "back": "Retour au guide de Croatie"
  },
  "it": {
    "locale": "it_HR",
    "country": "Croazia",
    "region": "Contea di Zagabria",
    "title": "Samobor – piazza storica, kremšnita e colline verdi | Europe Explorer",
    "description": "Scoprite Samobor a ovest di Zagabria: piazza barocca, rovine medievali, museo, famosa kremšnita e colline per escursioni.",
    "kicker": "Una cittadina storica ai piedi delle colline di Samobor",
    "lead": "Samobor unisce un centro storico affascinante e tradizioni gastronomiche a colline boscose vicine. In piazza Re Tomislav si incontrano facciate barocche, caffè e la celebre kremšnita locale; sopra i tetti emergono i resti di un castello medievale.",
    "support": "Esplorate il centro storico di Samobor e i luoghi vicini sulla mappa Europe Explorer, secondo i dati disponibili.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Una città mercato reale dal carattere tutto suo",
    "story": "Nel 1242 una carta del re Béla IV conferì a Samobor lo status di libera città mercato reale. Il centro si sviluppò organicamente nella valle del torrente Gradna, sotto i pendii boscosi delle colline di Samobor, e conserva ancora vicoli irregolari e la pittoresca piazza Re Tomislav. Sopra la città sorgono le rovine del Vecchio Castello, una fortezza medievale del XIII secolo meta di una piacevole breve passeggiata. Il Museo di Samobor ha sede nell’antica casa del compositore Ferdo Livadić e custodisce collezioni archeologiche, storiche e culturali della regione. Samobor è famosa anche per la kremšnita, un delicato dolce alla crema servito nei caffè locali, e per il bermet, un vino aromatizzato tradizionale. La città offre un connubio semplice di storia, gusto e natura: passeggiare in piazza, seguire il torrente Gradna e poi salire lungo sentieri boschivi verso le rovine o le colline circostanti. La vicinanza a Zagabria la rende una meta molto amata per una gita, ma le strade antiche e il paesaggio verde le conferiscono un ritmo tranquillo e un’identità distinta.",
    "factLabel": "Lo sapevate?",
    "fact": "Samobor ottenne lo status di libera città mercato reale nel 1242.",
    "imageAlt": "La storica piazza Re Tomislav a Samobor",
    "back": "Torna alla guida della Croazia"
  },
  "nl": {
    "locale": "nl_HR",
    "country": "Kroatië",
    "region": "Zagreb County",
    "title": "Samobor – historisch plein, kremšnita en groene heuvels | Europe Explorer",
    "description": "Ontdek Samobor ten westen van Zagreb: barok plein, middeleeuwse kasteelruïne, museum, beroemde kremšnita en wandelheuvels.",
    "kicker": "Historisch stadje aan de voet van de Samobor-heuvels",
    "lead": "Samobor combineert een charmant historisch centrum en culinaire tradities met beboste heuvels vlakbij. Op het Koning Tomislavplein staan barokke gevels, cafés en de beroemde lokale kremšnita centraal; boven de stad liggen de resten van een middeleeuws kasteel.",
    "support": "Ontdek het historische centrum van Samobor en nabijgelegen plekken op de Europe Explorer-kaart, volgens de beschikbare kaartgegevens.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Een koninklijke marktstad met een eigen karakter",
    "story": "In 1242 verleende een oorkonde van koning Béla IV Samobor de status van vrije koninklijke marktstad. Het centrum groeide organisch in het dal van de Gradna-beek, onder de beboste hellingen van de Samobor-heuvels, en heeft nog steeds onregelmatige straatjes en het schilderachtige Koning Tomislavplein. Boven de stad liggen de ruïnes van het oude kasteel, een middeleeuwse vesting uit de 13e eeuw en een geliefd doel voor een korte wandeling. Het Samobor Museum is gevestigd in het voormalige huis van componist Ferdo Livadić en bewaart archeologische, historische en culturele collecties uit de streek. Samobor staat ook bekend om kremšnita, een fijne roomgebakje in de plaatselijke cafés, en bermet, een traditionele gearomatiseerde wijn. De stad biedt een ontspannen mix van erfgoed, eten en natuur: wandel over het plein, volg de Gradna en neem daarna een bospad omhoog naar de kasteelruïnes of de omliggende heuvels. Door de nabijheid van Zagreb is Samobor een geliefde uitstap, maar de oude straten en groene omgeving geven het een eigen, rustig ritme.",
    "factLabel": "Wist u dat?",
    "fact": "Samobor kreeg in 1242 de status van vrije koninklijke marktstad.",
    "imageAlt": "Het historische Koning Tomislavplein in Samobor",
    "back": "Terug naar de Kroatië-gids"
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():null;if(!lang)return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}});const t=T[lang],canonical=SITE+'/'+lang+SLUG,alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\\n'),languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('');const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Samobor',containedInPlace:{'@type':'AdministrativeArea',name:'Zagreb County'},description:t.description,url:canonical,image:PHOTO.src},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Samobor',item:canonical}]}];const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const breadcrumb='<nav class="crumb" aria-label="Breadcrumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Samobor</span></div></nav>';const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:1fr 1fr;gap:38px;align-items:center}.copy{max-width:900px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.hero-photo{width:100%;height:auto;display:block;border:1px solid #304658;border-radius:4px}.photo-credit{color:#81919d;font:10px 'DM Mono',monospace;margin-top:8px}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero{padding-top:42px}.hero-grid{grid-template-columns:1fr}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Samobor</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><div><img class="hero-photo" src="${PHOTO.src}" alt="${esc(t.imageAlt)}" loading="eager"><p class="photo-credit">Photo: Robert Majetic · CC BY-SA 2.0 · <a href="${PHOTO.filePage}" rel="license">Wikimedia Commons</a></p></div></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
