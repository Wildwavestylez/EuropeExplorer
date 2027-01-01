import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG="/places/france/poitiers"
const DESTINATION_ID="fr-poitiers"
const CENTER={"lat":"46.583333","lon":"0.343889","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
// Wikimedia Commons attribution verified: Antoine Garnier, CC BY-SA 4.0.
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Poitiers_-_Eglise_Notre-Dame-la-Grande_-_038.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Poitiers_-_Eglise_Notre-Dame-la-Grande_-_038.jpg","author":"Antoine Garnier","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":6000,"height":4000}
const REGION_PATH="/places/france/nouvelle-aquitaine"
const COUNTRY_PATH="/places/france"
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Poitiers","Poitiers, France","Poitiers, Vienne","Poitiers, Nouvelle-Aquitaine"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Nová Akvitánie",
    "country": "Francie",
    "title": "Poitiers – románské umění, starověké Lemonum a dědictví Poitou | Europe Explorer",
    "description": "Objevte Poitiers, historické město na skalním ostrohu nad údolími Clain a Boivre, s románskou katedrálou, baptisteriem a památkami UNESCO.",
    "kicker": "Dvě tisíciletí historie nad údolími řek",
    "lead": "Poitiers vyrostlo na skalním ostrohu mezi řekami Clain a Boivre. Starověké Lemonum, raně křesťanské památky i románské kostely dodnes utvářejí jeho kompaktní centrum.",
    "support": "Mapa Europe Exploreru vás zavede ke kostelu Notre-Dame-la-Grande, baptisteriu Saint-Jean a katedrále Saint-Pierre.",
    "cta": "Prozkoumat Poitiers na mapě",
    "storyTitle": "Od římského Lemonum k románskému srdci Poitou",
    "factLabel": "Věděli jste?",
    "fact": "Baptisterium Saint-Jean patří k nejstarším dochovaným křesťanským stavbám v západní Evropě; jeho počátky se kladou do 5. století.",
    "imageAlt": "Bohatě zdobená románská západní fasáda kostela Notre-Dame-la-Grande v Poitiers",
    "back": "Zpět do Nové Akvitánie",
    "story": "Poitiers zaujímá výraznou polohu na skalním ostrohu nad údolími řek Clain a Boivre. Město má více než dvoutisíciletou historii: za Římanů se nazývalo Lemonum a jeho význam dokládají pozůstatky antického amfiteátru i půdorys starého centra. V raném středověku se Poitiers stalo důležitým náboženským a správním sídlem Poitou. Jedním z nejvzácnějších svědků této doby je baptisterium Saint-Jean, jehož počátky sahají pravděpodobně do 5. století a které patří k nejstarším dochovaným křesťanským stavbám v západní Evropě. Nad Place Charles-de-Gaulle stojí Notre-Dame-la-Grande, kolegiátní kostel přestavěný v 11. století a rozšířený na počátku 12. století. Jeho západní fasáda, pokrytá biblickými reliéfy, patří k vrcholům románského umění v Poitou. Další významnou památkou je katedrála Saint-Pierre, jejíž stavbu ve 12. století podpořili Eleonora Akvitánská a Jindřich II. Plantagenet. Nedaleko se nachází kostel Saint-Hilaire-le-Grand, součást světového dědictví UNESCO na Svatojakubských cestách ve Francii. Středověké hrázděné domy, renesanční paláce a zbytky starých hradeb doplňují obraz města, v němž se římská, křesťanská a románská historie skládají do jedinečného celku."
  },
  "de": {
    "locale": "de_DE",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankreich",
    "title": "Poitiers – romanische Kunst, das antike Lemonum und das Erbe des Poitou | Europe Explorer",
    "description": "Entdecken Sie Poitiers auf einem Felsvorsprung über den Tälern von Clain und Boivre mit romanischen Kirchen, Baptisterium und UNESCO-Erbe.",
    "kicker": "Zwei Jahrtausende Geschichte über den Flusstälern",
    "lead": "Poitiers entstand auf einem Felsvorsprung zwischen Clain und Boivre. Das antike Lemonum, frühchristliche Denkmäler und romanische Kirchen prägen bis heute die kompakte Altstadt.",
    "support": "Die Europe-Explorer-Karte führt zur Kirche Notre-Dame-la-Grande, zum Baptisterium Saint-Jean und zur Kathedrale Saint-Pierre.",
    "cta": "Poitiers auf der Karte entdecken",
    "storyTitle": "Vom römischen Lemonum zum romanischen Herzen des Poitou",
    "factLabel": "Schon gewusst?",
    "fact": "Das Baptisterium Saint-Jean gehört zu den ältesten erhaltenen christlichen Bauwerken Westeuropas; seine Ursprünge reichen vermutlich ins 5. Jahrhundert zurück.",
    "imageAlt": "Die reich verzierte romanische Westfassade der Kirche Notre-Dame-la-Grande in Poitiers",
    "back": "Zurück nach Nouvelle-Aquitaine",
    "story": "Poitiers liegt markant auf einem Felsvorsprung über den Tälern der Flüsse Clain und Boivre. Die Stadt blickt auf mehr als zweitausend Jahre Geschichte zurück: Unter den Römern hieß sie Lemonum, und Überreste des antiken Amphitheaters sowie der Grundriss der Altstadt erinnern an diese Zeit. Im frühen Mittelalter wurde Poitiers zu einem bedeutenden religiösen und politischen Zentrum des Poitou. Zu den außergewöhnlichsten Zeugnissen gehört das Baptisterium Saint-Jean, dessen Ursprünge vermutlich ins 5. Jahrhundert reichen und das zu den ältesten erhaltenen christlichen Bauwerken Westeuropas zählt. Am Place Charles-de-Gaulle erhebt sich Notre-Dame-la-Grande, eine Stiftskirche, die im 11. Jahrhundert neu errichtet und zu Beginn des 12. Jahrhunderts erweitert wurde. Ihre mit biblischen Reliefs geschmückte Westfassade gilt als Höhepunkt der romanischen Kunst im Poitou. Ein weiteres Wahrzeichen ist die Kathedrale Saint-Pierre, deren Bau im 12. Jahrhundert von Eleonore von Aquitanien und Heinrich II. Plantagenet gefördert wurde. In der Nähe liegt Saint-Hilaire-le-Grand, Teil des UNESCO-Welterbes der französischen Jakobswege. Fachwerkhäuser, Renaissancepaläste und Reste der alten Stadtmauern ergänzen das Bild einer Stadt, in der römische, frühchristliche und romanische Geschichte auf engem Raum zusammenkommen."
  },
  "en": {
    "locale": "en_GB",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Poitiers – Romanesque art, ancient Lemonum and the heritage of Poitou | Europe Explorer",
    "description": "Discover Poitiers, a historic city on a rocky spur above the Clain and Boivre valleys, with Romanesque churches, an early baptistery and UNESCO heritage.",
    "kicker": "Two thousand years of history above the river valleys",
    "lead": "Poitiers grew on a rocky spur between the Clain and Boivre. Ancient Lemonum, early Christian monuments and Romanesque churches still shape its compact historic centre.",
    "support": "The Europe Explorer map leads to Notre-Dame-la-Grande, the Saint-Jean Baptistery and Saint-Pierre Cathedral.",
    "cta": "Explore Poitiers on the map",
    "storyTitle": "From Roman Lemonum to the Romanesque heart of Poitou",
    "factLabel": "Did you know?",
    "fact": "The Saint-Jean Baptistery is among the oldest surviving Christian buildings in western Europe, with origins probably dating to the fifth century.",
    "imageAlt": "The richly sculpted Romanesque west façade of Notre-Dame-la-Grande in Poitiers",
    "back": "Back to Nouvelle-Aquitaine",
    "story": "Poitiers occupies a striking rocky spur above the valleys of the Clain and Boivre rivers. Its history stretches back more than two thousand years: under Roman rule the settlement was known as Lemonum, and traces of its amphitheatre and the layout of the old centre still recall that era. In the early Middle Ages Poitiers became an important religious and administrative centre for Poitou. One of its rarest surviving monuments is the Saint-Jean Baptistery, whose origins probably date to the fifth century and which ranks among the oldest preserved Christian buildings in western Europe. On Place Charles-de-Gaulle stands Notre-Dame-la-Grande, a collegiate church rebuilt in the eleventh century and enlarged in the early twelfth. Its west façade, covered with sculpted biblical scenes, is a masterpiece of Romanesque art in Poitou. Another landmark is Saint-Pierre Cathedral, whose construction in the twelfth century was supported by Eleanor of Aquitaine and Henry II Plantagenet. Nearby, Saint-Hilaire-le-Grand forms part of the UNESCO-listed Routes of Santiago de Compostela in France. Medieval timber-framed houses, Renaissance townhouses and surviving stretches of the old ramparts complete the picture of a city where Roman, early Christian and Romanesque heritage meet in a remarkably compact centre."
  },
  "es": {
    "locale": "es_ES",
    "region": "Nueva Aquitania",
    "country": "Francia",
    "title": "Poitiers – arte románico, la antigua Lemonum y el patrimonio de Poitou | Europe Explorer",
    "description": "Descubre Poitiers, ciudad histórica sobre un espolón rocoso entre los valles del Clain y el Boivre, con iglesias románicas, baptisterio y patrimonio UNESCO.",
    "kicker": "Dos mil años de historia sobre los valles fluviales",
    "lead": "Poitiers creció sobre un espolón rocoso entre el Clain y el Boivre. La antigua Lemonum, los monumentos paleocristianos y las iglesias románicas siguen dando forma a su compacto centro histórico.",
    "support": "El mapa de Europe Explorer te lleva a Notre-Dame-la-Grande, al baptisterio de Saint-Jean y a la catedral de Saint-Pierre.",
    "cta": "Explorar Poitiers en el mapa",
    "storyTitle": "De la Lemonum romana al corazón románico de Poitou",
    "factLabel": "¿Sabías que…?",
    "fact": "El baptisterio de Saint-Jean es uno de los edificios cristianos conservados más antiguos de Europa occidental; sus orígenes probablemente se remontan al siglo V.",
    "imageAlt": "La rica fachada occidental románica de Notre-Dame-la-Grande en Poitiers",
    "back": "Volver a Nueva Aquitania",
    "story": "Poitiers ocupa un destacado espolón rocoso sobre los valles de los ríos Clain y Boivre. Su historia supera los dos mil años: bajo el dominio romano la ciudad se llamaba Lemonum, y los restos del anfiteatro antiguo y el trazado del casco histórico recuerdan aquella época. Durante la Alta Edad Media, Poitiers se convirtió en un importante centro religioso y administrativo de Poitou. Uno de sus testimonios más excepcionales es el baptisterio de Saint-Jean, cuyos orígenes probablemente se remontan al siglo V y que figura entre los edificios cristianos conservados más antiguos de Europa occidental. En la Place Charles-de-Gaulle se alza Notre-Dame-la-Grande, colegiata reconstruida en el siglo XI y ampliada a comienzos del XII. Su fachada occidental, cubierta de escenas bíblicas esculpidas, es una obra maestra del románico de Poitou. Otro monumento destacado es la catedral de Saint-Pierre, cuya construcción en el siglo XII contó con el apoyo de Leonor de Aquitania y Enrique II Plantagenet. Cerca se encuentra Saint-Hilaire-le-Grand, incluido en el bien UNESCO de los Caminos de Santiago en Francia. Las casas medievales con entramado de madera, los palacetes renacentistas y los restos de las antiguas murallas completan la imagen de una ciudad donde conviven la herencia romana, paleocristiana y románica."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Poitiers – art roman, ancienne Lemonum et patrimoine du Poitou | Europe Explorer",
    "description": "Découvrez Poitiers, ville historique sur un éperon rocheux au-dessus des vallées du Clain et de la Boivre, avec ses églises romanes, son baptistère et son patrimoine UNESCO.",
    "kicker": "Deux millénaires d’histoire au-dessus des vallées",
    "lead": "Poitiers s’est développée sur un éperon rocheux entre le Clain et la Boivre. L’antique Lemonum, les monuments paléochrétiens et les églises romanes façonnent encore son centre historique.",
    "support": "La carte Europe Explorer vous conduit à Notre-Dame-la-Grande, au baptistère Saint-Jean et à la cathédrale Saint-Pierre.",
    "cta": "Explorer Poitiers sur la carte",
    "storyTitle": "De Lemonum romaine au cœur roman du Poitou",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le baptistère Saint-Jean compte parmi les plus anciens édifices chrétiens conservés d’Europe occidentale ; ses origines remontent probablement au Ve siècle.",
    "imageAlt": "La façade occidentale romane richement sculptée de Notre-Dame-la-Grande à Poitiers",
    "back": "Retour en Nouvelle-Aquitaine",
    "story": "Poitiers occupe un éperon rocheux remarquable au-dessus des vallées du Clain et de la Boivre. Son histoire dépasse deux millénaires : sous les Romains, la ville se nomme Lemonum, et les vestiges de son amphithéâtre ainsi que le tracé du centre ancien rappellent cette époque. Au haut Moyen Âge, Poitiers devient un important centre religieux et administratif du Poitou. Le baptistère Saint-Jean est l’un de ses témoignages les plus précieux : ses origines remontent probablement au Ve siècle et il figure parmi les plus anciens édifices chrétiens conservés d’Europe occidentale. Sur la place Charles-de-Gaulle se dresse Notre-Dame-la-Grande, collégiale reconstruite au XIe siècle puis agrandie au début du XIIe. Sa façade occidentale, couverte de scènes bibliques sculptées, est un chef-d’œuvre de l’art roman poitevin. La cathédrale Saint-Pierre constitue un autre monument majeur ; sa construction au XIIe siècle est soutenue par Aliénor d’Aquitaine et Henri II Plantagenêt. À proximité, Saint-Hilaire-le-Grand fait partie du bien UNESCO des chemins de Saint-Jacques-de-Compostelle en France. Maisons à colombages médiévales, hôtels particuliers de la Renaissance et vestiges des anciens remparts complètent le portrait d’une ville où héritages romain, paléochrétien et roman se rencontrent dans un centre remarquablement dense."
  },
  "it": {
    "locale": "it_IT",
    "region": "Nuova Aquitania",
    "country": "Francia",
    "title": "Poitiers – arte romanica, l’antica Lemonum e il patrimonio del Poitou | Europe Explorer",
    "description": "Scopri Poitiers, città storica su uno sperone roccioso tra le valli del Clain e della Boivre, con chiese romaniche, battistero e patrimonio UNESCO.",
    "kicker": "Duemila anni di storia sopra le valli dei fiumi",
    "lead": "Poitiers si sviluppò su uno sperone roccioso tra il Clain e la Boivre. L’antica Lemonum, i monumenti paleocristiani e le chiese romaniche definiscono ancora il suo centro storico.",
    "support": "La mappa di Europe Explorer conduce a Notre-Dame-la-Grande, al battistero di Saint-Jean e alla cattedrale di Saint-Pierre.",
    "cta": "Esplora Poitiers sulla mappa",
    "storyTitle": "Da Lemonum romana al cuore romanico del Poitou",
    "factLabel": "Lo sapevi?",
    "fact": "Il battistero di Saint-Jean è tra i più antichi edifici cristiani conservati dell’Europa occidentale; le sue origini risalgono probabilmente al V secolo.",
    "imageAlt": "La ricca facciata occidentale romanica di Notre-Dame-la-Grande a Poitiers",
    "back": "Torna in Nuova Aquitania",
    "story": "Poitiers occupa uno sperone roccioso sopra le valli dei fiumi Clain e Boivre. La sua storia supera i duemila anni: sotto i Romani la città era chiamata Lemonum e i resti dell’anfiteatro antico, insieme all’impianto del centro storico, ne ricordano il passato. Nell’Alto Medioevo Poitiers divenne un importante centro religioso e amministrativo del Poitou. Uno dei suoi monumenti più preziosi è il battistero di Saint-Jean, le cui origini risalgono probabilmente al V secolo e che rientra tra gli edifici cristiani conservati più antichi dell’Europa occidentale. Sulla Place Charles-de-Gaulle si trova Notre-Dame-la-Grande, collegiata ricostruita nell’XI secolo e ampliata all’inizio del XII. La facciata occidentale, ricca di scene bibliche scolpite, è un capolavoro dell’arte romanica del Poitou. Un altro monumento fondamentale è la cattedrale di Saint-Pierre, la cui costruzione nel XII secolo fu sostenuta da Eleonora d’Aquitania ed Enrico II Plantageneto. Poco distante, Saint-Hilaire-le-Grand fa parte del sito UNESCO dei Cammini di Santiago in Francia. Case medievali a graticcio, palazzi rinascimentali e resti delle antiche mura completano il ritratto di una città in cui eredità romana, paleocristiana e romanica convivono in un centro compatto."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankrijk",
    "title": "Poitiers – romaanse kunst, het oude Lemonum en het erfgoed van Poitou | Europe Explorer",
    "description": "Ontdek Poitiers, een historische stad op een rotsuitloper boven de dalen van de Clain en Boivre, met romaanse kerken, een vroeg baptisterium en UNESCO-erfgoed.",
    "kicker": "Twee millennia geschiedenis boven de rivierdalen",
    "lead": "Poitiers groeide op een rotsuitloper tussen de Clain en de Boivre. Het oude Lemonum, vroegchristelijke monumenten en romaanse kerken bepalen nog altijd het compacte historische centrum.",
    "support": "De kaart van Europe Explorer leidt naar Notre-Dame-la-Grande, het baptisterium Saint-Jean en de kathedraal Saint-Pierre.",
    "cta": "Ontdek Poitiers op de kaart",
    "storyTitle": "Van Romeins Lemonum naar het romaanse hart van Poitou",
    "factLabel": "Wist je dat?",
    "fact": "Het baptisterium Saint-Jean behoort tot de oudste bewaard gebleven christelijke gebouwen van West-Europa; de oorsprong gaat waarschijnlijk terug tot de vijfde eeuw.",
    "imageAlt": "De rijk gebeeldhouwde romaanse westgevel van Notre-Dame-la-Grande in Poitiers",
    "back": "Terug naar Nouvelle-Aquitaine",
    "story": "Poitiers ligt op een opvallende rotsuitloper boven de dalen van de rivieren Clain en Boivre. De stad heeft meer dan tweeduizend jaar geschiedenis: onder Romeins bestuur heette zij Lemonum en resten van het antieke amfitheater en het stratenplan van het oude centrum herinneren aan die tijd. In de vroege middeleeuwen werd Poitiers een belangrijk religieus en bestuurlijk centrum van Poitou. Een van de bijzonderste overblijfselen is het baptisterium Saint-Jean, waarvan de oorsprong waarschijnlijk in de vijfde eeuw ligt en dat tot de oudste bewaard gebleven christelijke gebouwen van West-Europa behoort. Aan Place Charles-de-Gaulle staat Notre-Dame-la-Grande, een kapittelkerk die in de elfde eeuw werd herbouwd en aan het begin van de twaalfde eeuw werd uitgebreid. De westgevel met haar gebeeldhouwde Bijbelse taferelen geldt als een hoogtepunt van de romaanse kunst in Poitou. Ook de kathedraal Saint-Pierre is belangrijk; de bouw in de twaalfde eeuw werd gesteund door Eleonora van Aquitanië en Hendrik II Plantagenet. Vlakbij ligt Saint-Hilaire-le-Grand, onderdeel van het UNESCO-erfgoed van de Franse pelgrimsroutes naar Santiago. Middeleeuwse vakwerkhuizen, renaissancepaleizen en resten van de oude stadsmuren maken het beeld compleet van een stad waar Romeinse, vroegchristelijke en romaanse geschiedenis dicht bij elkaar liggen."
  }
}

const style="\n@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');\n:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}\n@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}\n@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n"

export async function onRequestGet({params}){
  const lang=SUPPORTED.includes(params.lang)?params.lang:'en'
  const t=T[lang]
  const cityName=t.title.split(' – ')[0]
  const canonical=SITE+'/'+lang+SLUG
  const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('')
  const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('')
  const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'image':PHOTO.src,'containedInPlace':{'@type':'AdministrativeArea','name':t.region+', '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':t.region,'addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}]}
  const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">'+esc(cityName)+'</span></div></div>'
  const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
  const html=`<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${esc(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head>
<body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><div class="hero-action"><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>
<section class="explore">${discovery}</section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`
  return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}

export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
