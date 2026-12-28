import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org',SLUG='/places/italy/abruzzo',ID='it-abruzzo',CENTER={lat:'42.3',lon:'13.8',zoom:'7'},LOCALES=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Gran_Sasso_Abruzzo.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Gran_Sasso_Abruzzo.jpg","author":"Mariarosa Palumbo","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":3072,"height":1728}
const COUNTRY={cs:'Itálie',de:'Italien',en:'Italy',es:'Italia',fr:'Italie',it:'Italia',nl:'Italië'}
function escapeHtml(v=''){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c])}
const T={
  "cs": {
    "locale": "cs_IT",
    "name": "Abruzzo",
    "title": "Abruzzo – Gran Sasso, Apeniny, národní parky a jadranské pobřeží | Europe Explorer",
    "description": "Objevte Abruzzo: Gran Sasso, Apeniny, národní parky, historická města, horské vesnice a jadranské pláže.",
    "kicker": "ABRUZZO · HORY, PŘÍRODA A JADRANSKÉ POBŘEŽÍ",
    "lead": "Abruzzo propojuje vysoké Apeniny, národní parky, kamenné horské vesnice, historická města a dlouhé pobřeží Jadranu.",
    "support": "Na mapě objevte Gran Sasso a Campo Imperatore, L’Aquilu, Sulmonu, Pesc aru, Chieti, pobřeží i národní parky.",
    "cta": "Prozkoumat Abruzzo na mapě",
    "storyTitle": "Mezi vrcholy Apenin, starými městy a Jadranem",
    "story": "Abruzzo leží ve střední Itálii mezi Apeninami a Jaderským mořem. Jeho vnitrozemí tvoří vysoké hory, náhorní planiny, hluboká údolí a chráněná krajina několika národních parků. Gran Sasso s vrcholem Corno Grande patří k nejvýraznějším horským masivům Apenin a pod jeho stěnami se rozprostírá široká planina Campo Imperatore. Národní parky Gran Sasso e Monti della Laga, Majella a Abruzzo, Lazio e Molise chrání lesy, horské louky i vzácnou faunu. Historická L’Aquila uchovává středověké a renesanční dědictví, Sulmona je spojena s básníkem Ovidiem a tradiční výrobou konfektu, zatímco Chieti připomíná antické kořeny regionu. Na východě se horská krajina mění v pobřežní letoviska, písečné pláže a přístavní města kolem Pescary. Abruzzo nabízí kontrast divokých hor, kulturních sídel a mořského horizontu.",
    "factLabel": "Věděli jste?",
    "fact": "Abruzzo má tři národní parky a rozsáhlé chráněné oblasti, díky nimž patří k nejzelenějším regionům Itálie.",
    "imageAlt": "Horská krajina Gran Sasso a planina Campo Imperatore v Abruzzu",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_IT",
    "name": "Abruzzen",
    "title": "Abruzzen – Gran Sasso, Apennin, Nationalparks und Adriaküste | Europe Explorer",
    "description": "Entdecken Sie die Abruzzen: Gran Sasso, Apennin, Nationalparks, historische Städte, Bergdörfer und Adriastrände.",
    "kicker": "ABRUZZEN · BERGE, NATUR UND ADRIAKÜSTE",
    "lead": "Die Abruzzen verbinden hohe Apenninberge, Nationalparks, steinerne Bergdörfer, historische Städte und eine lange Adriaküste.",
    "support": "Entdecken Sie Gran Sasso und Campo Imperatore, L’Aquila, Sulmona, Pescara, Chieti, Küste und Nationalparks auf der Karte.",
    "cta": "Abruzzen auf der Karte entdecken",
    "storyTitle": "Zwischen Apennin-Gipfeln, alten Städten und Adria",
    "story": "Die Abruzzen liegen in Mittelitalien zwischen dem Apennin und der Adriaküste. Das Landesinnere prägen hohe Berge, weite Hochflächen, tiefe Täler und geschützte Landschaften mehrerer Nationalparks. Der Gran Sasso mit dem Corno Grande zählt zu den markantesten Gebirgszügen des Apennins; unter seinen Gipfeln erstreckt sich die weite Hochebene Campo Imperatore. Die Nationalparks Gran Sasso e Monti della Laga, Majella und Abruzzo, Lazio e Molise bewahren Wälder, alpine Weiden und seltene Tierarten. Das historische L’Aquila besitzt mittelalterliches und Renaissance-Erbe, Sulmona ist mit dem Dichter Ovid und traditioneller Confiserie verbunden, während Chieti an die antiken Wurzeln der Region erinnert. Im Osten geht das Bergland in Badeorte, Sandstrände und Hafenstädte rund um Pescara über. Die Abruzzen vereinen wilde Berge, Kulturgeschichte und den weiten Horizont des Meeres.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Abruzzen umfassen drei Nationalparks und ausgedehnte Schutzgebiete und gehören zu den besonders grünen Regionen Italiens.",
    "imageAlt": "Gran-Sasso-Gebirge und Hochebene Campo Imperatore in den Abruzzen",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_IT",
    "name": "Abruzzo",
    "title": "Abruzzo – Gran Sasso, Apennines, national parks and Adriatic coast | Europe Explorer",
    "description": "Explore Abruzzo: Gran Sasso, the Apennines, national parks, historic towns, mountain villages and Adriatic beaches.",
    "kicker": "ABRUZZO · MOUNTAINS, WILDLIFE AND ADRIATIC SHORE",
    "lead": "Abruzzo brings together high Apennine peaks, national parks, stone-built mountain villages, historic towns and a long Adriatic coastline.",
    "support": "Explore Gran Sasso and Campo Imperatore, L’Aquila, Sulmona, Pescara, Chieti, the coast and national parks on the map.",
    "cta": "Explore Abruzzo on the map",
    "storyTitle": "Between Apennine peaks, historic towns and the Adriatic",
    "story": "Abruzzo lies in central Italy between the Apennines and the Adriatic Sea. Its interior is shaped by high mountains, broad plateaus, deep valleys and protected landscapes within several national parks. Gran Sasso, crowned by Corno Grande, is one of the Apennines’ most striking massifs, with the vast Campo Imperatore plateau spread beneath its slopes. The national parks of Gran Sasso e Monti della Laga, Majella and Abruzzo, Lazio e Molise safeguard forests, alpine meadows and rare wildlife. Historic L’Aquila preserves medieval and Renaissance heritage, Sulmona is associated with the poet Ovid and traditional confetti sweets, while Chieti recalls the region’s ancient roots. To the east, mountain scenery gives way to seaside resorts, sandy beaches and port towns around Pescara. Abruzzo offers a striking blend of wild highlands, cultural towns and open sea horizons.",
    "factLabel": "Did you know?",
    "fact": "Abruzzo includes three national parks and extensive protected areas, making it one of Italy’s notably green regions.",
    "imageAlt": "Gran Sasso mountain landscape and Campo Imperatore plateau in Abruzzo",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_IT",
    "name": "Abruzos",
    "title": "Abruzos – Gran Sasso, Apeninos, parques nacionales y costa adriática | Europe Explorer",
    "description": "Descubre Abruzos: Gran Sasso, Apeninos, parques nacionales, ciudades históricas, pueblos de montaña y playas adriáticas.",
    "kicker": "ABRUZOS · MONTAÑAS, NATURALEZA Y COSTA ADRIÁTICA",
    "lead": "Abruzos reúne altas cumbres de los Apeninos, parques nacionales, pueblos de piedra, ciudades históricas y una larga costa adriática.",
    "support": "Explora en el mapa Gran Sasso y Campo Imperatore, L’Aquila, Sulmona, Pescara, Chieti, la costa y los parques.",
    "cta": "Explorar Abruzos en el mapa",
    "storyTitle": "Entre cumbres apenínicas, ciudades antiguas y el Adriático",
    "story": "Abruzos se encuentra en el centro de Italia, entre los Apeninos y el mar Adriático. Su interior está formado por altas montañas, amplias mesetas, valles profundos y paisajes protegidos por varios parques nacionales. Gran Sasso, con el pico Corno Grande, es uno de los macizos más destacados de los Apeninos; bajo sus laderas se extiende la gran meseta de Campo Imperatore. Los parques nacionales de Gran Sasso e Monti della Laga, Majella y Abruzzo, Lazio e Molise conservan bosques, praderas alpinas y fauna rara. La histórica L’Aquila guarda patrimonio medieval y renacentista; Sulmona está vinculada al poeta Ovidio y a sus dulces tradicionales, mientras Chieti recuerda los orígenes antiguos de la región. Al este, las montañas dan paso a centros turísticos, playas y ciudades portuarias en torno a Pescara. Abruzos combina naturaleza salvaje, historia cultural y horizonte marino.",
    "factLabel": "¿Sabías que…?",
    "fact": "Abruzos cuenta con tres parques nacionales y amplias zonas protegidas, y es una de las regiones especialmente verdes de Italia.",
    "imageAlt": "Paisaje montañoso del Gran Sasso y meseta de Campo Imperatore en Abruzos",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_IT",
    "name": "Abruzzes",
    "title": "Abruzzes – Gran Sasso, Apennins, parcs nationaux et côte adriatique | Europe Explorer",
    "description": "Découvrez les Abruzzes : Gran Sasso, Apennins, parcs nationaux, villes historiques, villages de montagne et plages adriatiques.",
    "kicker": "ABRUZZES · MONTAGNES, NATURE ET ADRIATIQUE",
    "lead": "Les Abruzzes réunissent hauts sommets des Apennins, parcs nationaux, villages de pierre, villes historiques et long littoral adriatique.",
    "support": "Explorez sur la carte le Gran Sasso et Campo Imperatore, L’Aquila, Sulmona, Pescara, Chieti, la côte et les parcs.",
    "cta": "Explorer les Abruzzes sur la carte",
    "storyTitle": "Entre sommets apennins, villes anciennes et Adriatique",
    "story": "Les Abruzzes se situent dans le centre de l’Italie, entre les Apennins et la mer Adriatique. L’intérieur associe hautes montagnes, vastes plateaux, vallées profondes et paysages protégés par plusieurs parcs nationaux. Le Gran Sasso, dominé par le Corno Grande, est l’un des massifs les plus remarquables des Apennins ; le vaste plateau de Campo Imperatore s’étend sous ses pentes. Les parcs nationaux du Gran Sasso e Monti della Laga, de la Majella et d’Abruzzo, Lazio e Molise préservent forêts, pâturages alpins et faune rare. L’Aquila historique conserve un patrimoine médiéval et Renaissance, Sulmona évoque le poète Ovide et ses confiseries traditionnelles, tandis que Chieti rappelle les racines antiques de la région. À l’est, les montagnes cèdent la place aux stations balnéaires, plages de sable et villes portuaires autour de Pescara. Les Abruzzes associent nature sauvage, patrimoine culturel et horizon maritime.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les Abruzzes comptent trois parcs nationaux et de vastes espaces protégés, ce qui en fait l’une des régions particulièrement vertes d’Italie.",
    "imageAlt": "Paysage du Gran Sasso et plateau de Campo Imperatore dans les Abruzzes",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "name": "Abruzzo",
    "title": "Abruzzo – Gran Sasso, Appennini, parchi nazionali e costa adriatica | Europe Explorer",
    "description": "Scopri l’Abruzzo: Gran Sasso, Appennini, parchi nazionali, città storiche, borghi montani e spiagge adriatiche.",
    "kicker": "ABRUZZO · MONTAGNE, NATURA E COSTA ADRIATICA",
    "lead": "L’Abruzzo unisce alte vette appenniniche, parchi nazionali, borghi di pietra, città storiche e un lungo litorale adriatico.",
    "support": "Esplora sulla mappa il Gran Sasso e Campo Imperatore, L’Aquila, Sulmona, Pescara, Chieti, la costa e i parchi.",
    "cta": "Esplora l’Abruzzo sulla mappa",
    "storyTitle": "Tra vette appenniniche, città antiche e Adriatico",
    "story": "L’Abruzzo si trova nell’Italia centrale, tra gli Appennini e il mare Adriatico. L’entroterra è caratterizzato da alte montagne, vasti altipiani, vallate profonde e paesaggi protetti da diversi parchi nazionali. Il Gran Sasso, con la cima del Corno Grande, è uno dei massicci più imponenti degli Appennini; ai suoi piedi si apre l’ampio altopiano di Campo Imperatore. I parchi nazionali del Gran Sasso e Monti della Laga, della Majella e d’Abruzzo, Lazio e Molise tutelano boschi, pascoli alpini e fauna rara. L’Aquila conserva un patrimonio medievale e rinascimentale, Sulmona è legata al poeta Ovidio e alla tradizione dei confetti, mentre Chieti ricorda le radici antiche della regione. A est, le montagne lasciano spazio a località balneari, spiagge sabbiose e città portuali intorno a Pescara. L’Abruzzo unisce natura selvaggia, storia e orizzonti marini.",
    "factLabel": "Lo sapevi?",
    "fact": "L’Abruzzo comprende tre parchi nazionali e vaste aree protette, ed è una delle regioni più verdi d’Italia.",
    "imageAlt": "Paesaggio del Gran Sasso e altopiano di Campo Imperatore in Abruzzo",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_IT",
    "name": "Abruzzo",
    "title": "Abruzzo – Gran Sasso, Apennijnen, nationale parken en Adriatische kust | Europe Explorer",
    "description": "Ontdek Abruzzo: Gran Sasso, Apennijnen, nationale parken, historische steden, bergdorpen en Adriatische stranden.",
    "kicker": "ABRUZZO · BERGEN, NATUUR EN ADRIATISCHE KUST",
    "lead": "Abruzzo verenigt hoge Apennijnse toppen, nationale parken, stenen bergdorpen, historische steden en een lange Adriatische kust.",
    "support": "Ontdek Gran Sasso en Campo Imperatore, L’Aquila, Sulmona, Pescara, Chieti, de kust en nationale parken op de kaart.",
    "cta": "Ontdek Abruzzo op de kaart",
    "storyTitle": "Tussen Apennijnse toppen, oude steden en de Adriatische Zee",
    "story": "Abruzzo ligt in Midden-Italië tussen de Apennijnen en de Adriatische Zee. Het binnenland bestaat uit hoge bergen, brede hoogvlaktes, diepe valleien en beschermde landschappen van meerdere nationale parken. Gran Sasso, met de top Corno Grande, is een van de meest markante bergmassieven van de Apennijnen; onder de hellingen ligt de uitgestrekte hoogvlakte Campo Imperatore. De nationale parken Gran Sasso e Monti della Laga, Majella en Abruzzo, Lazio e Molise beschermen bossen, alpiene weiden en zeldzame dieren. Het historische L’Aquila bewaart middeleeuws en renaissancistisch erfgoed, Sulmona is verbonden met dichter Ovidius en traditionele confetti-snoepjes, terwijl Chieti de oude wortels van de regio laat zien. In het oosten maken de bergen plaats voor badplaatsen, zandstranden en havensteden rond Pescara. Abruzzo combineert ruige natuur, cultuurgeschiedenis en de open horizon van de zee.",
    "factLabel": "Wist je dat?",
    "fact": "Abruzzo telt drie nationale parken en uitgestrekte beschermde gebieden en behoort tot de bijzonder groene regio’s van Italië.",
    "imageAlt": "Gran Sasso berglandschap en de hoogvlakte Campo Imperatore in Abruzzo",
    "back": "Terug naar Europe Explorer"
  }
}
function mapUrl(lang){const p=new URLSearchParams({view:'map',country:'IT',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return '/?'+p.toString()}
export async function onRequestGet({params}){const lang=LOCALES.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():null;if(!lang)return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}});const t=T[lang],regionName=t.name,canonical=SITE+'/'+lang+SLUG,alternates=LOCALES.map(c=>'<link rel="alternate" hreflang="'+c+'" href="'+SITE+'/'+c+SLUG+'">').join('\n'),languageLinks=LOCALES.map(c=>'<a href="/'+c+SLUG+'" hreflang="'+c+'" lang="'+c+'"'+(c===lang?' aria-current="page" class="active"':'')+'>'+c.toUpperCase()+'</a>').join('');const jsonLd=[{'@context':'https://schema.org','@type':'AdministrativeArea',name:regionName,containedInPlace:{'@type':'Country',name:COUNTRY[lang]},description:t.description,url:canonical},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/italy'},{'@type':'ListItem',position:2,name:regionName,item:canonical}]}];const relatedHtml=await destinationDiscoveryHtml(lang,ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.cta span{font-size:19px}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><div class="eyebrow"><a href="/${lang}/places/italy">${escapeHtml(COUNTRY[lang])}</a><span>·</span><span aria-current="page">${escapeHtml(regionName)}</span></div></nav><div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(regionName)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>${relatedHtml}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
