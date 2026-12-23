import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/kerpen'
const DESTINATION_ID='de-kerpen'
const CENTER={lat:'50.87194',lon:'6.69611',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Kerpen%20Schloss%20Loersfeld%20Vorburg.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Kerpen_Schloss_Loersfeld_Vorburg.jpg',author:'A.Savin',license:'Free Art License',licenseUrl:'https://artlibre.org/licence/lal/en/'}
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "country": "Německo",
    "title": "Kerpen – zámek Loersfeld, Adolph Kolping a závodní tradice Porýní | Europe Explorer",
    "description": "Objevte Kerpen, největší město Rhein-Erft-Kreis po Kerpenu: zámek Loersfeld, muzeum Adolpha Kolpinga, závodní historii a zelené okolí Kolína.",
    "kicker": "Porýnské město, kde se potkává historie, příroda a motoristická vášeň",
    "lead": "Kerpen spojuje staré porýnské osídlení s vodními zámky, příběhem Adolpha Kolpinga a závodní tradicí, kterou proslavila rodina Schumacherových.",
    "support": "Prozkoumejte historický Kerpen, zámky Loersfeld a Türnich i zelené okolí na mapě Europe Exploreru.",
    "cta": "Prozkoumat Kerpen na mapě",
    "storyTitle": "Mezi vodními zámky, Kolpingovým odkazem a závodními okruhy",
    "story": "Kerpen leží v západním Porýní nedaleko Kolína a jeho dnešní městské území tvoří řada historických sídel a živých městských částí. Místní dějiny připomínají vodní zámky, kostely i staré vesnické jádro. Nejvýraznější romantickou scenérii nabízí Schloss Loersfeld: jeho majetek je doložen už roku 1262 a dnešní stavba se zachovala v podobě, která navazuje na pozdně středověké a renesanční období. K zámku patří přibližně deset hektarů anglického krajinářského parku s vodními příkopy, mostky a klikatými cestami. Kerpen je také rodištěm Adolpha Kolpinga, katolického kněze a sociálního reformátora, jehož myšlenky daly vzniknout mezinárodnímu Kolpingovu dílu; jeho muzeum uchovává osobní i společenský příběh. Další tvář města představuje motoristický sport: v okolí Manheimu a Sindorfu se rozvíjela závodní tradice spojená s Michaelem a Ralfem Schumacherovými. Zelené pásy, cyklotrasy a síť zámků ukazují, že Kerpen není jen dopravním uzlem Porýní, ale také krajinou s vlastními příběhy.",
    "factLabel": "Věděli jste?",
    "fact": "Schloss Loersfeld je písemně doložen už roku 1262 a jeho park byl v 19. století upraven v anglickém krajinářském stylu.",
    "imageAlt": "Vodní zámek Schloss Loersfeld v Kerpenu",
    "back": "Zpět do Německa"
  },
  "de": {
    "locale": "de_DE",
    "country": "Deutschland",
    "title": "Kerpen – Schloss Loersfeld, Adolph Kolping und Motorsport im Rheinland | Europe Explorer",
    "description": "Entdecken Sie Kerpen mit Schloss Loersfeld, dem Kolping-Museum, seiner Motorsporttradition und grünen Landschaften nahe Köln.",
    "kicker": "Rheinland zwischen Geschichte, Natur und Rennsportleidenschaft",
    "lead": "Kerpen verbindet alte rheinische Siedlungen mit Wasserburgen, dem Erbe Adolph Kolpings und einer Motorsporttradition, die durch die Familie Schumacher bekannt wurde.",
    "support": "Entdecken Sie das historische Kerpen, die Schlösser Loersfeld und Türnich sowie die grüne Umgebung auf der Europe-Explorer-Karte.",
    "cta": "Kerpen auf der Karte entdecken",
    "storyTitle": "Zwischen Wasserburgen, Kolpings Erbe und Rennsport",
    "story": "Kerpen liegt im westlichen Rheinland unweit von Köln. Das heutige Stadtgebiet vereint zahlreiche historisch gewachsene Orte und lebendige Stadtteile. Die Geschichte der Region ist in Wasserburgen, Kirchen und alten Ortskernen sichtbar. Besonders stimmungsvoll ist Schloss Loersfeld: Der Besitz der Herren von Loersfeld wurde bereits 1262 urkundlich erwähnt, und die Anlage bewahrt bis heute Züge ihrer spätmittelalterlichen und renaissancezeitlichen Entwicklung. Zum Schloss gehört ein rund zehn Hektar großer englischer Landschaftspark mit Wassergräben, Brücken und geschwungenen Wegen. Kerpen ist außerdem Geburtsort Adolph Kolpings, des katholischen Priesters und Sozialreformers, dessen Ideen die internationale Kolpingbewegung begründeten. Das Kolping-Museum erzählt von seinem Leben und seinem gesellschaftlichen Wirken. Eine ganz andere Bekanntheit verdankt die Stadt dem Motorsport: In der Umgebung von Manheim und Sindorf entwickelte sich eine Rennsporttradition, die eng mit Michael und Ralf Schumacher verbunden ist. Grünzüge, Radwege und die Schlösserlandschaft zeigen, dass Kerpen nicht nur ein Verkehrsknoten im Rheinland, sondern auch ein Ort mit eigenständigen Geschichten und viel Raum zum Entdecken ist.",
    "factLabel": "Schon gewusst?",
    "fact": "Schloss Loersfeld wurde erstmals 1262 erwähnt; sein Landschaftspark erhielt im 19. Jahrhundert englischen Stil.",
    "imageAlt": "Wasserschloss Schloss Loersfeld in Kerpen",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_GB",
    "country": "Germany",
    "title": "Kerpen – Loersfeld Castle, Adolph Kolping and Rhineland motorsport | Europe Explorer",
    "description": "Explore Kerpen near Cologne, with Loersfeld Castle, the Kolping Museum, motorsport heritage and green Rhineland landscapes.",
    "kicker": "A Rhineland town where history, nature and racing culture meet",
    "lead": "Kerpen brings together historic Rhineland settlements, moated castles, the legacy of Adolph Kolping and a racing tradition made famous by the Schumacher family.",
    "support": "Explore historic Kerpen, Loersfeld and Türnich castles and the green countryside on the Europe Explorer map.",
    "cta": "Explore Kerpen on the map",
    "storyTitle": "Moated castles, Kolping’s legacy and racing circuits",
    "story": "Kerpen lies in the western Rhineland, close to Cologne, and its present municipal area brings together a number of historic settlements and lively districts. The region’s past can be read in its moated castles, churches and traditional village centres. Schloss Loersfeld offers one of its most evocative scenes: the estate was recorded as early as 1262, while the castle preserves features shaped by its late-medieval and Renaissance development. Its grounds include a ten-hectare English landscape park with water channels, bridges and winding paths. Kerpen is also the birthplace of Adolph Kolping, the Catholic priest and social reformer whose ideas inspired the international Kolping movement. The local museum explores his life and the social work that grew from it. Another side of the town is motorsport. Around Manheim and Sindorf, racing culture became closely associated with Michael and Ralf Schumacher and their family’s early karting years. Green corridors, cycle routes and a network of castles reveal a place that is more than a transport hub in the Cologne region: Kerpen offers its own layered stories, quiet landscapes and distinctive local character for visitors to discover.",
    "factLabel": "Did you know?",
    "fact": "The Loersfeld estate was documented in 1262, and its landscape park was redesigned in the English style during the 19th century.",
    "imageAlt": "Moated Schloss Loersfeld castle in Kerpen",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "country": "Alemania",
    "title": "Kerpen – castillo de Loersfeld, Adolph Kolping y tradición automovilística | Europe Explorer",
    "description": "Descubre Kerpen, cerca de Colonia, con el castillo de Loersfeld, el Museo Kolping, su historia del automovilismo y paisajes verdes renanos.",
    "kicker": "Una ciudad renana donde se encuentran historia, naturaleza y pasión por las carreras",
    "lead": "Kerpen reúne antiguos asentamientos del Rin, castillos con foso, el legado de Adolph Kolping y una tradición automovilística conocida gracias a la familia Schumacher.",
    "support": "Explora el Kerpen histórico, los castillos de Loersfeld y Türnich y el entorno verde en el mapa de Europe Explorer.",
    "cta": "Explorar Kerpen en el mapa",
    "storyTitle": "Castillos con foso, el legado de Kolping y circuitos de carreras",
    "story": "Kerpen se encuentra en el oeste de Renania, cerca de Colonia, y su territorio municipal actual reúne numerosos núcleos históricos y barrios dinámicos. El pasado de la región se reconoce en sus castillos con foso, iglesias y antiguos centros de pueblo. Schloss Loersfeld ofrece una de las imágenes más evocadoras: la propiedad aparece documentada ya en 1262 y el conjunto conserva huellas de su evolución medieval tardía y renacentista. Sus terrenos incluyen un parque paisajístico inglés de unas diez hectáreas, con canales, puentes y senderos sinuosos. Kerpen es también el lugar de nacimiento de Adolph Kolping, sacerdote católico y reformador social cuyas ideas inspiraron el movimiento internacional Kolping. El museo local presenta su vida y la labor social que surgió de su pensamiento. Otra faceta de la ciudad es el automovilismo: en los alrededores de Manheim y Sindorf creció una cultura de carreras vinculada a Michael y Ralf Schumacher y a sus primeros años en el karting. Los espacios verdes, las rutas ciclistas y la red de castillos muestran que Kerpen es mucho más que un nudo de comunicaciones junto a Colonia: ofrece historias propias, paisajes tranquilos y un carácter local singular.",
    "factLabel": "¿Sabías que…?",
    "fact": "La finca de Loersfeld aparece documentada en 1262 y su parque se diseñó al estilo paisajístico inglés en el siglo XIX.",
    "imageAlt": "Castillo con foso Schloss Loersfeld en Kerpen",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "country": "Allemagne",
    "title": "Kerpen – château de Loersfeld, Adolph Kolping et tradition automobile rhénane | Europe Explorer",
    "description": "Découvrez Kerpen près de Cologne, son château de Loersfeld, le musée Kolping, son héritage automobile et ses paysages verdoyants.",
    "kicker": "Une ville rhénane entre histoire, nature et passion de la course",
    "lead": "Kerpen associe d’anciens villages rhénans, des châteaux entourés d’eau, l’héritage d’Adolph Kolping et une culture automobile rendue célèbre par la famille Schumacher.",
    "support": "Explorez Kerpen historique, les châteaux de Loersfeld et Türnich et la campagne verdoyante sur la carte Europe Explorer.",
    "cta": "Explorer Kerpen sur la carte",
    "storyTitle": "Châteaux d’eau, héritage de Kolping et circuits automobiles",
    "story": "Kerpen se situe dans l’ouest de la Rhénanie, près de Cologne, et son territoire municipal rassemble aujourd’hui plusieurs villages historiques et quartiers vivants. Le passé régional se lit dans les châteaux entourés de douves, les églises et les anciens centres villageois. Schloss Loersfeld offre l’un des paysages les plus remarquables : le domaine est mentionné dans les archives dès 1262 et le château conserve des traces de son évolution à la fin du Moyen Âge et à la Renaissance. Il est entouré d’un parc paysager anglais d’environ dix hectares, avec douves, ponts et chemins sinueux. Kerpen est également la ville natale d’Adolph Kolping, prêtre catholique et réformateur social dont les idées ont inspiré le mouvement international Kolping. Le musée local retrace sa vie et son engagement social. La ville possède aussi une identité liée au sport automobile : autour de Manheim et de Sindorf, une culture de la course s’est développée, associée à Michael et Ralf Schumacher et à leurs débuts en karting. Espaces verts, pistes cyclables et châteaux composent un paysage qui révèle Kerpen comme bien plus qu’un carrefour près de Cologne : un lieu aux histoires singulières et au caractère authentique.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le domaine de Loersfeld est attesté dès 1262 et son parc fut aménagé à l’anglaise au XIXe siècle.",
    "imageAlt": "Château entouré d’eau Schloss Loersfeld à Kerpen",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "country": "Germania",
    "title": "Kerpen – castello di Loersfeld, Adolph Kolping e tradizione motoristica | Europe Explorer",
    "description": "Scopri Kerpen vicino a Colonia, con il castello di Loersfeld, il museo Kolping, la tradizione motoristica e i paesaggi verdi renani.",
    "kicker": "Una città renana tra storia, natura e passione per le corse",
    "lead": "Kerpen unisce antichi insediamenti renani, castelli circondati dall’acqua, l’eredità di Adolph Kolping e una tradizione automobilistica resa famosa dalla famiglia Schumacher.",
    "support": "Esplora la Kerpen storica, i castelli di Loersfeld e Türnich e la campagna verde sulla mappa Europe Explorer.",
    "cta": "Esplora Kerpen sulla mappa",
    "storyTitle": "Castelli d’acqua, eredità di Kolping e circuiti automobilistici",
    "story": "Kerpen si trova nella Renania occidentale, non lontano da Colonia, e il suo territorio comunale riunisce oggi numerosi insediamenti storici e quartieri vivaci. Il passato della regione si riconosce nei castelli con fossato, nelle chiese e nei vecchi centri dei villaggi. Schloss Loersfeld offre uno degli scenari più suggestivi: la proprietà è documentata già nel 1262 e il complesso conserva tracce della sua evoluzione tra tardo Medioevo e Rinascimento. Il castello è circondato da un parco paesaggistico inglese di circa dieci ettari, con canali, ponti e sentieri sinuosi. Kerpen è anche la città natale di Adolph Kolping, sacerdote cattolico e riformatore sociale le cui idee ispirarono il movimento internazionale Kolping. Il museo locale racconta la sua vita e l’impegno sociale nato dal suo pensiero. Un’altra identità della città è legata al motorsport: intorno a Manheim e Sindorf si è sviluppata una cultura delle corse associata a Michael e Ralf Schumacher e ai loro primi anni nel karting. Aree verdi, piste ciclabili e castelli mostrano che Kerpen è molto più di un nodo di trasporti vicino a Colonia: offre storie proprie, paesaggi tranquilli e un carattere locale distintivo.",
    "factLabel": "Lo sapevi?",
    "fact": "La tenuta di Loersfeld è documentata dal 1262 e il suo parco fu trasformato in giardino paesaggistico inglese nel XIX secolo.",
    "imageAlt": "Castello con fossato Schloss Loersfeld a Kerpen",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "country": "Duitsland",
    "title": "Kerpen – kasteel Loersfeld, Adolph Kolping en Rijnlandse autosport | Europe Explorer",
    "description": "Ontdek Kerpen bij Keulen, met kasteel Loersfeld, het Kolpingmuseum, autosportgeschiedenis en groene Rijnlandse landschappen.",
    "kicker": "Een Rijnlandse stad waar geschiedenis, natuur en racecultuur samenkomen",
    "lead": "Kerpen verbindt oude Rijnlandse nederzettingen, kastelen met grachten, de erfenis van Adolph Kolping en een autosporttraditie die bekend werd door de familie Schumacher.",
    "support": "Ontdek historisch Kerpen, de kastelen Loersfeld en Türnich en het groene landschap op de Europe Explorer-kaart.",
    "cta": "Kerpen op de kaart ontdekken",
    "storyTitle": "Waterkastelen, Kolpings erfenis en racecircuits",
    "story": "Kerpen ligt in het westelijke Rijnland, dicht bij Keulen. Het huidige stadsgebied omvat verschillende historische dorpen en levendige stadsdelen. Het verleden van de streek is zichtbaar in waterkastelen, kerken en oude dorpskernen. Schloss Loersfeld is een van de meest sfeervolle plekken: het landgoed wordt al in 1262 genoemd en het kasteel weerspiegelt zijn ontwikkeling vanaf de late middeleeuwen en de renaissance. Rondom ligt een Engelse landschapspark van ongeveer tien hectare met grachten, bruggen en slingerende paden. Kerpen is bovendien de geboorteplaats van Adolph Kolping, de katholieke priester en sociale hervormer wiens ideeën de internationale Kolpingbeweging inspireerden. Het plaatselijke museum vertelt over zijn leven en maatschappelijke werk. Een andere kant van de stad is de autosport. Rond Manheim en Sindorf groeide een racecultuur die nauw verbonden raakte met Michael en Ralf Schumacher en hun vroege kartjaren. Groene zones, fietsroutes en een netwerk van kastelen laten zien dat Kerpen veel meer is dan een verkeersknooppunt bij Keulen: het is een plaats met eigen verhalen, rustige landschappen en een herkenbaar lokaal karakter.",
    "factLabel": "Wist je dat?",
    "fact": "Het landgoed Loersfeld wordt al in 1262 genoemd; het park kreeg in de 19e eeuw een Engelse landschapsstijl.",
    "imageAlt": "Waterkasteel Schloss Loersfeld in Kerpen",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Kerpen','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'North Rhine-Westphalia, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':'Kerpen','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <span aria-current="page">Kerpen</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Kerpen</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4660" height="3532" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
