import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG="/places/france/bressuire"
const DESTINATION_ID="fr-bressuire"
const CENTER={"lat":"46.841700","lon":"-0.498900","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
// Wikimedia Commons attribution verified: Hal Eksandr, CC BY-SA 3.0.
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Chateau_de_Bressuire.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Chateau_de_Bressuire.jpg","author":"Hal Eksandr","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/","width":2048,"height":1536}
const REGION_PATH="/places/france/nouvelle-aquitaine"
const COUNTRY_PATH="/places/france"
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Bressuire","Bressuire, France","Bressuire, Deux-Sèvres","Bressuire, Nouvelle-Aquitaine"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Nová Akvitánie",
    "country": "Francie",
    "title": "Bressuire – středověký hrad s desítkami věží v kraji Bocage | Europe Explorer",
    "description": "Poznejte Bressuire, historické město Poitou s hradem na skalním ostrohu, dvojitým opevněním a kostelem Notre-Dame.",
    "kicker": "Pevnost na skalním ostrohu v kraji Bocage",
    "lead": "Bressuire se rozvíjelo kolem hradu na skalním ostrohu. Jeho dlouhé hradby a věže připomínají dobu, kdy město chránilo strategickou cestu krajem Poitou.",
    "support": "Mapa Europe Exploreru vás zavede k hradnímu donjonu, zříceninám opevnění a ke kostelu Notre-Dame.",
    "cta": "Prozkoumat Bressuire na mapě",
    "storyTitle": "Hrad, který určoval podobu celého města",
    "factLabel": "Věděli jste?",
    "fact": "Středověké opevnění hradu měřilo přibližně 700 metrů a mělo až 38 věží. Město navíc chránila vlastní hradba s pěti branami.",
    "imageAlt": "Středověký donjon hradu Bressuire na skalním ostrohu v kraji Bocage",
    "back": "Zpět do Nové Akvitánie",
    "story": "Bressuire se zformovalo na vyvýšeném místě v kraji Bocage, kde strategickou polohu připomíná už první písemná zmínka o kostele Saint-Cyprien z první poloviny 11. století. Na skalním ostrohu začal ve 12. a 13. století vyrůstat hrad, který se stal hlavní pevností vikomtství Thouars. Jeho obranu tvořily dvě soustavy hradeb a více než třicet věží; vnější opevnění měřilo přibližně 700 metrů a v některých obdobích mělo až 38 věží. Město samotné chránila další hradba s pěti branami a jeho život se soustředil kolem tří farností Notre-Dame, Saint-Jean a Saint-Nicolas. Roku 1190 udělil Thibault de Beaumont měšťanům práva, která podpořila rozvoj obchodu a řemesel. Během stoleté války byla pevnost opakovaně dobývána a roku 1370 ji francouzská vojska pod vedením Bertranda du Guesclina získala zpět. V 15. století prosperovalo Bressuire díky soukenictví a jeho městskou siluetu začala výrazněji určovat věž kostela Notre-Dame, zvýšená v 16. století. Revoluční boje ve Vendée přinesly městu katastrofu: v březnu 1794 bylo vypáleno. Dnešní zříceniny, donjon a kostel tak společně připomínají proměny opevněného města, které se znovu obnovilo kolem svého historického jádra."
  },
  "de": {
    "locale": "de_DE",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankreich",
    "title": "Bressuire – eine mittelalterliche Burg mit Dutzenden Türmen im Bocage | Europe Explorer",
    "description": "Entdecken Sie Bressuire, die historische Stadt des Poitou mit einer Burg auf einem Felsvorsprung, doppelten Befestigungsringen und der Kirche Notre-Dame.",
    "kicker": "Eine Festung auf einem Felsvorsprung im Bocage",
    "lead": "Bressuire entwickelte sich rund um eine Burg auf einem Felsvorsprung. Ihre langen Mauern und Türme erinnern an die Zeit, als die Stadt einen strategischen Weg durch das Poitou schützte.",
    "support": "Die Europe-Explorer-Karte führt zum Burg-Donjon, den Ruinen der Befestigung und zur Kirche Notre-Dame.",
    "cta": "Bressuire auf der Karte entdecken",
    "storyTitle": "Eine Burg, die das Stadtbild prägte",
    "factLabel": "Schon gewusst?",
    "fact": "Die mittelalterliche Burgbefestigung war etwa 700 Meter lang und besaß bis zu 38 Türme. Die Stadt hatte zusätzlich eine eigene Mauer mit fünf Toren.",
    "imageAlt": "Der mittelalterliche Donjon der Burg Bressuire auf einem Felsvorsprung im Bocage",
    "back": "Zurück nach Nouvelle-Aquitaine",
    "story": "Bressuire entstand auf einer Anhöhe im Bocage, deren strategische Bedeutung bereits die erste schriftliche Erwähnung der Kirche Saint-Cyprien in der ersten Hälfte des 11. Jahrhunderts erkennen lässt. Auf einem felsigen Vorsprung wurde im 12. und 13. Jahrhundert eine Burg errichtet, die zur wichtigsten Festung der Vizegrafschaft Thouars wurde. Zwei Befestigungsringe und mehr als dreißig Türme schützten die Anlage; der äußere Mauerring war rund 700 Meter lang und besaß zeitweise bis zu 38 Türme. Auch die Stadt erhielt eine eigene Mauer mit fünf Toren. Ihr Leben ordnete sich um die drei Pfarrkirchen Notre-Dame, Saint-Jean und Saint-Nicolas. 1190 verlieh Thibault de Beaumont den Bürgern Rechte, die Handel und Handwerk förderten. Während des Hundertjährigen Krieges wurde die Festung mehrfach umkämpft; 1370 eroberten französische Truppen unter Bertrand du Guesclin sie zurück. Im 15. Jahrhundert florierte Bressuire durch das Tuchgewerbe. Der im 16. Jahrhundert erhöhte Turm der Kirche Notre-Dame wurde zu einem prägenden Merkmal der Stadtsilhouette. Die Aufstände in der Vendée brachten eine Katastrophe: Im März 1794 wurde die Stadt niedergebrannt. Donjon, Ruinen und Kirche erinnern heute an die wechselvolle Geschichte einer befestigten Stadt, die sich um ihren historischen Kern neu aufbaute."
  },
  "en": {
    "locale": "en_GB",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Bressuire – a medieval castle of towers in the Bocage | Europe Explorer",
    "description": "Discover Bressuire, a historic Poitou town with a castle on a rocky spur, double lines of fortifications and the church of Notre-Dame.",
    "kicker": "A stronghold on a rocky spur in the Bocage",
    "lead": "Bressuire grew around a castle set on a rocky promontory. Its long walls and towers recall the days when the town guarded a strategic route through Poitou.",
    "support": "The Europe Explorer map leads to the castle keep, the surviving ramparts and Notre-Dame Church.",
    "cta": "Explore Bressuire on the map",
    "storyTitle": "The castle that shaped the town",
    "factLabel": "Did you know?",
    "fact": "The castle’s medieval outer enclosure was about 700 metres long and had as many as 38 towers. The town also had its own wall and five gates.",
    "imageAlt": "The medieval keep of Bressuire Castle on a rocky spur in the Bocage countryside",
    "back": "Back to Nouvelle-Aquitaine",
    "story": "Bressuire took shape on a rise in the Bocage countryside, a strategic location already suggested by the first written reference to the church of Saint-Cyprien in the first half of the eleventh century. A castle was built on the rocky spur during the twelfth and thirteenth centuries, becoming the principal stronghold of the Viscounty of Thouars. Two successive defensive enclosures and more than thirty towers protected the site. The outer circuit stretched for about 700 metres and at times included as many as 38 towers. The town itself had a separate wall with five gates, while its daily life centred on the parishes of Notre-Dame, Saint-Jean and Saint-Nicolas. In 1190 Thibault de Beaumont granted rights to the townspeople, encouraging trade and crafts. During the Hundred Years’ War the fortress changed hands more than once; French forces led by Bertrand du Guesclin recovered it in 1370. Bressuire prospered in the fifteenth century through its cloth industry, and the tower of Notre-Dame Church, raised in the sixteenth century, became a landmark in the town’s skyline. The Wars in the Vendée brought a devastating reversal: in March 1794 the town was burned. Today the keep, ruined walls and church preserve the story of a fortified settlement that rebuilt itself around its historic centre."
  },
  "es": {
    "locale": "es_ES",
    "region": "Nueva Aquitania",
    "country": "Francia",
    "title": "Bressuire – un castillo medieval de torres en el paisaje del Bocage | Europe Explorer",
    "description": "Descubre Bressuire, ciudad histórica de Poitou con un castillo sobre un espolón rocoso, doble recinto defensivo y la iglesia de Notre-Dame.",
    "kicker": "Una fortaleza sobre un espolón rocoso del Bocage",
    "lead": "Bressuire creció alrededor de un castillo situado sobre un espolón rocoso. Sus largas murallas y torres recuerdan cuando la ciudad protegía una ruta estratégica por Poitou.",
    "support": "El mapa de Europe Explorer te lleva a la torre del homenaje, a las ruinas de las murallas y a la iglesia de Notre-Dame.",
    "cta": "Explorar Bressuire en el mapa",
    "storyTitle": "El castillo que dio forma a la ciudad",
    "factLabel": "¿Sabías que…?",
    "fact": "El recinto exterior medieval del castillo medía unos 700 metros y llegó a contar con 38 torres. La ciudad tenía además una muralla propia con cinco puertas.",
    "imageAlt": "La torre medieval del castillo de Bressuire sobre un espolón rocoso del Bocage",
    "back": "Volver a Nueva Aquitania",
    "story": "Bressuire se desarrolló sobre una elevación del paisaje de Bocage, cuya importancia estratégica ya se intuye en la primera mención escrita de la iglesia de Saint-Cyprien, en la primera mitad del siglo XI. En los siglos XII y XIII se levantó un castillo sobre el espolón rocoso, que se convirtió en la principal fortaleza del vizcondado de Thouars. Dos recintos defensivos y más de treinta torres protegían el conjunto; la muralla exterior medía unos 700 metros y llegó a tener hasta 38 torres. La ciudad contaba con otra muralla y cinco puertas, y se organizaba en torno a las parroquias de Notre-Dame, Saint-Jean y Saint-Nicolas. En 1190 Thibault de Beaumont concedió derechos a los burgueses, impulsando el comercio y los oficios. Durante la guerra de los Cien Años la fortaleza fue disputada en varias ocasiones, hasta que las tropas francesas dirigidas por Bertrand du Guesclin la recuperaron en 1370. En el siglo XV Bressuire prosperó gracias a la industria textil. La torre de Notre-Dame, elevada en el siglo XVI, pasó a dominar el perfil urbano. Las guerras de la Vendée trajeron una tragedia: en marzo de 1794 la ciudad fue incendiada. Hoy la torre del homenaje, las ruinas y la iglesia cuentan la historia de una ciudad fortificada que volvió a levantarse alrededor de su núcleo antiguo."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Bressuire – un château médiéval aux dizaines de tours dans le Bocage | Europe Explorer",
    "description": "Découvrez Bressuire, ville historique du Poitou avec son château sur un éperon rocheux, ses enceintes fortifiées et l’église Notre-Dame.",
    "kicker": "Une place forte sur un éperon rocheux du Bocage",
    "lead": "Bressuire s’est développée autour d’un château installé sur un éperon rocheux. Ses longues murailles et ses tours rappellent l’époque où la ville protégeait un itinéraire stratégique du Poitou.",
    "support": "La carte Europe Explorer vous conduit au donjon, aux vestiges des remparts et à l’église Notre-Dame.",
    "cta": "Explorer Bressuire sur la carte",
    "storyTitle": "Le château qui a façonné la ville",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’enceinte médiévale extérieure du château mesurait environ 700 mètres et comptait jusqu’à 38 tours. La ville possédait aussi ses propres remparts et cinq portes.",
    "imageAlt": "Le donjon médiéval du château de Bressuire sur un éperon rocheux du Bocage",
    "back": "Retour en Nouvelle-Aquitaine",
    "story": "Bressuire s’est formée sur une hauteur du Bocage, dont l’importance stratégique apparaît déjà dans la première mention écrite de l’église Saint-Cyprien, dans la première moitié du XIe siècle. Un château est édifié sur l’éperon rocheux aux XIIe et XIIIe siècles et devient la principale place forte de la vicomté de Thouars. Deux enceintes successives et plus de trente tours protègent le site ; le circuit extérieur mesure environ 700 mètres et compte jusqu’à 38 tours. La ville possède également une enceinte urbaine percée de cinq portes et s’organise autour des paroisses Notre-Dame, Saint-Jean et Saint-Nicolas. En 1190, Thibault de Beaumont accorde des droits aux bourgeois, favorisant le commerce et les métiers. Pendant la guerre de Cent Ans, la forteresse est disputée à plusieurs reprises ; les troupes françaises conduites par Bertrand du Guesclin la reprennent en 1370. Au XVe siècle, Bressuire prospère grâce à l’activité drapière. Le clocher de Notre-Dame, élevé au XVIe siècle, devient un repère dans le paysage urbain. Les guerres de Vendée provoquent une catastrophe : la ville est incendiée en mars 1794. Le donjon, les ruines des enceintes et l’église racontent aujourd’hui l’histoire d’une cité fortifiée reconstruite autour de son centre ancien."
  },
  "it": {
    "locale": "it_IT",
    "region": "Nuova Aquitania",
    "country": "Francia",
    "title": "Bressuire – un castello medievale di torri nel paesaggio del Bocage | Europe Explorer",
    "description": "Scopri Bressuire, città storica del Poitou con un castello su uno sperone roccioso, doppie cinte difensive e la chiesa di Notre-Dame.",
    "kicker": "Una roccaforte su uno sperone roccioso del Bocage",
    "lead": "Bressuire si sviluppò intorno a un castello posto su uno sperone roccioso. Le sue lunghe mura e le torri ricordano il periodo in cui la città proteggeva una via strategica del Poitou.",
    "support": "La mappa di Europe Explorer conduce al donjon, ai resti delle mura e alla chiesa di Notre-Dame.",
    "cta": "Esplora Bressuire sulla mappa",
    "storyTitle": "Il castello che ha definito la città",
    "factLabel": "Lo sapevi?",
    "fact": "Il recinto medievale esterno del castello misurava circa 700 metri e arrivò a comprendere 38 torri. La città aveva inoltre mura proprie con cinque porte.",
    "imageAlt": "Il donjon medievale del castello di Bressuire su uno sperone roccioso nel Bocage",
    "back": "Torna in Nuova Aquitania",
    "story": "Bressuire si sviluppò su un’altura del paesaggio del Bocage, la cui importanza strategica è già suggerita dalla prima menzione scritta della chiesa di Saint-Cyprien, nella prima metà dell’XI secolo. Tra il XII e il XIII secolo fu costruito un castello sullo sperone roccioso, destinato a diventare la principale fortezza della viscontea di Thouars. Due cinte difensive successive e oltre trenta torri proteggevano il complesso; il circuito esterno era lungo circa 700 metri e arrivò a contare fino a 38 torri. Anche la città disponeva di mura proprie con cinque porte e si organizzava intorno alle parrocchie di Notre-Dame, Saint-Jean e Saint-Nicolas. Nel 1190 Thibault de Beaumont concesse diritti ai borghesi, favorendo commercio e artigianato. Durante la guerra dei Cent’anni la fortezza fu contesa più volte e nel 1370 venne riconquistata dalle truppe francesi guidate da Bertrand du Guesclin. Nel XV secolo Bressuire prosperò grazie alla produzione di tessuti. Il campanile di Notre-Dame, innalzato nel XVI secolo, divenne un punto di riferimento nel profilo urbano. Le guerre di Vandea portarono una tragedia: nel marzo 1794 la città fu incendiata. Oggi il donjon, le rovine e la chiesa raccontano la storia di una città fortificata ricostruita intorno al suo centro storico."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankrijk",
    "title": "Bressuire – een middeleeuws kasteel met tientallen torens in de Bocage | Europe Explorer",
    "description": "Ontdek Bressuire, een historische stad in Poitou met een kasteel op een rotsuitloper, dubbele verdedigingsmuren en de kerk Notre-Dame.",
    "kicker": "Een vesting op een rotsuitloper in de Bocage",
    "lead": "Bressuire groeide rond een kasteel op een rotsachtige uitloper. De lange muren en torens herinneren aan de tijd waarin de stad een strategische route door Poitou bewaakte.",
    "support": "De kaart van Europe Explorer leidt naar de donjon, de overblijfselen van de stadsmuren en de kerk Notre-Dame.",
    "cta": "Ontdek Bressuire op de kaart",
    "storyTitle": "Het kasteel dat de stad vormgaf",
    "factLabel": "Wist je dat?",
    "fact": "De middeleeuwse buitenmuur van het kasteel was ongeveer 700 meter lang en telde tot 38 torens. De stad had daarnaast een eigen muur met vijf poorten.",
    "imageAlt": "De middeleeuwse donjon van kasteel Bressuire op een rotsuitloper in de Bocage",
    "back": "Terug naar Nouvelle-Aquitaine",
    "story": "Bressuire ontwikkelde zich op een hoogte in het Bocage-landschap. Het strategische belang blijkt al uit de eerste schriftelijke vermelding van de kerk Saint-Cyprien in de eerste helft van de elfde eeuw. In de twaalfde en dertiende eeuw werd op de rotsachtige uitloper een kasteel gebouwd, dat uitgroeide tot het belangrijkste bolwerk van het burggraafschap Thouars. Twee verdedigingsringen en meer dan dertig torens beschermden het complex; de buitenste omwalling was ongeveer 700 meter lang en telde op sommige momenten tot 38 torens. Ook de stad had een eigen muur met vijf poorten en was georganiseerd rond de parochies Notre-Dame, Saint-Jean en Saint-Nicolas. In 1190 verleende Thibault de Beaumont rechten aan de burgers, wat handel en ambachten stimuleerde. Tijdens de Honderdjarige Oorlog werd de vesting herhaaldelijk betwist; in 1370 heroverden Franse troepen onder Bertrand du Guesclin het kasteel. In de vijftiende eeuw bloeide Bressuire dankzij de lakenhandel. De toren van Notre-Dame, die in de zestiende eeuw werd verhoogd, werd een herkenningspunt in de skyline. De opstanden in de Vendée brachten een ramp: in maart 1794 werd de stad in brand gestoken. Vandaag vertellen de donjon, de ruïnes en de kerk het verhaal van een versterkte stad die rond haar oude centrum opnieuw werd opgebouwd."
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
