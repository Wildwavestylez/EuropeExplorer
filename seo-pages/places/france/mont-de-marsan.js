import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG="/places/france/mont-de-marsan"
const DESTINATION_ID="fr-mont-de-marsan"
const CENTER={"lat":"43.890966","lon":"-0.502551","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
// Wikimedia Commons attribution verified: Tournasol7, CC BY-SA 4.0.
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Donjon_de_Lacataye_in_Mont-de-Marsan_(1).jpg","filePage":"https://commons.wikimedia.org/wiki/File:Donjon_de_Lacataye_in_Mont-de-Marsan_(1).jpg","author":"Tournasol7","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":5145,"height":3989}
const REGION_PATH="/places/france/nouvelle-aquitaine"
const COUNTRY_PATH="/places/france"
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Mont-de-Marsan","Mont de Marsan","Mont-de-Marsan, France","Mont-de-Marsan, Landes","Mont-de-Marsan, Nouvelle-Aquitaine"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Nová Akvitánie",
    "country": "Francie",
    "title": "Mont-de-Marsan – středověké město na soutoku řek Midou a Douze | Europe Explorer",
    "description": "Poznejte Mont-de-Marsan, historické město v Landes s věží Lacataye, někdejším říčním přístavem a živým soutokem řek.",
    "kicker": "Město, které vyrostlo kolem tří řek",
    "lead": "Mont-de-Marsan vznikl ve 12. století jako opevněné sídlo v srdci Gaskoňska. Jeho podobu dodnes určuje řeka Midouze, vznikající soutokem Midou a Douze.",
    "support": "Mapa Europe Exploreru vás zavede do historického centra, k věži Lacataye a na nábřeží někdejšího říčního přístavu.",
    "cta": "Prozkoumat Mont-de-Marsan na mapě",
    "storyTitle": "Od pevnosti k říčnímu přístavu",
    "factLabel": "Věděli jste?",
    "fact": "Mont-de-Marsan se stal prefekturou departementu Landes v roce 1790. Historický přístav na Midouze sloužil obchodu až do 19. století.",
    "imageAlt": "Středověká věž Lacataye v Mont-de-Marsan",
    "back": "Zpět do Nové Akvitánie",
    "story": "Mont-de-Marsan založil ve 12. století Pierre de Marsan na místě, které nabízelo kontrolu nad vodními cestami Gaskoňska. Osada byla chráněna rozsáhlým opevněním a hradem Castelnau; ve 14. století zde Gaston Fébus posílil obranu a rozšířil hradní areál. Z někdejší středověké pevnosti se dochovaly části hradeb a především věž Lacataye, dnes spojená s muzeem Despiau-Wlérick. Město však nežilo jen z vojenského významu. Midou a Douze se zde spojují v řeku Midouze, po níž od středověku až do 19. století putovalo víno, obilí, med, dřevo i pryskyřičné produkty. Přístav spojoval vnitrozemí Landes s širšími obchodními trasami. Když Mont-de-Marsan v roce 1790 získal postavení prefektury, staré hradby postupně ustoupily náměstím a širším ulicím. Dnešní nábřeží a bývalá přístavní místa připomínají, jak zásadní byla řeka pro zdejší městský život."
  },
  "de": {
    "locale": "de_DE",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankreich",
    "title": "Mont-de-Marsan – mittelalterliche Stadt am Zusammenfluss der Flüsse | Europe Explorer",
    "description": "Entdecken Sie Mont-de-Marsan in den Landes mit dem mittelalterlichen Donjon Lacataye und dem Erbe eines bedeutenden Flusshafens.",
    "kicker": "Eine Stadt, die an drei Flüssen entstand",
    "lead": "Mont-de-Marsan entstand im 12. Jahrhundert als befestigter Ort im Herzen der Gascogne. Bis heute prägt die Midouze, die aus Midou und Douze entsteht, das Stadtbild.",
    "support": "Die Europe-Explorer-Karte führt zur Altstadt, zum Donjon Lacataye und an die Ufer des einstigen Handelshafens.",
    "cta": "Mont-de-Marsan auf der Karte entdecken",
    "storyTitle": "Von der Festung zum Flusshafen",
    "factLabel": "Schon gewusst?",
    "fact": "1790 wurde Mont-de-Marsan Hauptstadt des Départements Landes. Der historische Hafen an der Midouze blieb bis ins 19. Jahrhundert ein wichtiger Handelsplatz.",
    "imageAlt": "Der mittelalterliche Donjon Lacataye in Mont-de-Marsan",
    "back": "Zurück nach Nouvelle-Aquitaine",
    "story": "Pierre de Marsan gründete Mont-de-Marsan im 12. Jahrhundert an einem strategischen Ort der gascognischen Wasserwege. Eine große Befestigung schützte die Siedlung und das Schloss Castelnau; im 14. Jahrhundert ließ Gaston Fébus die Anlagen erweitern und verstärken. Von der mittelalterlichen Verteidigung sind Teile der Stadtmauer und vor allem der Donjon Lacataye erhalten, der heute mit dem Museum Despiau-Wlérick verbunden ist. Die Entwicklung der Stadt beruhte jedoch nicht allein auf ihrer militärischen Lage. Hier vereinigen sich Midou und Douze zur Midouze, auf der vom Mittelalter bis ins 19. Jahrhundert Waren aus dem Landesinneren transportiert wurden: Wein, Getreide, Honig, Holz und Harzprodukte. Der Flusshafen verband die Region mit überregionalen Handelswegen. Als Mont-de-Marsan 1790 Verwaltungssitz des Départements Landes wurde, wichen die alten Befestigungen nach und nach Plätzen und breiteren Straßen. Die heutigen Uferwege und Spuren des früheren Hafens erinnern daran, wie stark der Fluss das städtische Leben geprägt hat."
  },
  "en": {
    "locale": "en_GB",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Mont-de-Marsan – a medieval town shaped by three rivers | Europe Explorer",
    "description": "Discover Mont-de-Marsan in the Landes, from its medieval Lacataye keep to the historic river port on the Midouze.",
    "kicker": "A town formed where three rivers meet",
    "lead": "Founded in the twelfth century as a fortified Gascon settlement, Mont-de-Marsan grew around the Midouze, formed by the meeting of the Midou and Douze.",
    "support": "The Europe Explorer map opens on the historic centre, the Lacataye keep and the riverfront of the former trading port.",
    "cta": "Explore Mont-de-Marsan on the map",
    "storyTitle": "From fortified stronghold to river port",
    "factLabel": "Did you know?",
    "fact": "Mont-de-Marsan became the prefecture of the Landes in 1790. Its river port on the Midouze remained active until the nineteenth century.",
    "imageAlt": "The medieval Lacataye keep in Mont-de-Marsan",
    "back": "Back to Nouvelle-Aquitaine",
    "story": "Pierre de Marsan founded Mont-de-Marsan in the twelfth century at a strategic point on the waterways of Gascony. A substantial fortress protected the settlement and the castle known as Castelnau; in the fourteenth century, Gaston Fébus enlarged the stronghold and reinforced its defences. Parts of the old walls survive, while the keep of Lacataye remains the most recognisable medieval landmark and now houses the Despiau-Wlérick museum. Yet the town’s fortunes depended as much on trade as on defence. The Midou and Douze meet here to form the Midouze, a river that carried goods from the Landes towards wider markets from the Middle Ages into the nineteenth century. Wine, grain, honey, timber and resin products passed through its busy port. In 1790 Mont-de-Marsan became the administrative centre of the new département of Landes, and the old fortifications gradually gave way to open squares and greener avenues. Today, the riverbanks and the former landing place offer a quieter view of the town’s commercial past, showing how closely its identity remains tied to the water."
  },
  "es": {
    "locale": "es_ES",
    "region": "Nueva Aquitania",
    "country": "Francia",
    "title": "Mont-de-Marsan – ciudad medieval entre tres ríos | Europe Explorer",
    "description": "Descubre Mont-de-Marsan, en las Landas, con la torre medieval de Lacataye y la memoria de su antiguo puerto fluvial.",
    "kicker": "Una ciudad nacida junto a tres ríos",
    "lead": "Mont-de-Marsan nació en el siglo XII como enclave fortificado de Gascuña. Su historia está ligada a la Midouze, formada por la unión de los ríos Midou y Douze.",
    "support": "El mapa de Europe Explorer te lleva al casco histórico, a la torre de Lacataye y a las orillas del antiguo puerto comercial.",
    "cta": "Explorar Mont-de-Marsan en el mapa",
    "storyTitle": "De fortaleza medieval a puerto fluvial",
    "factLabel": "¿Sabías que…?",
    "fact": "Mont-de-Marsan se convirtió en prefectura del departamento de las Landas en 1790. Su puerto en la Midouze mantuvo actividad hasta el siglo XIX.",
    "imageAlt": "La torre medieval de Lacataye en Mont-de-Marsan",
    "back": "Volver a Nueva Aquitania",
    "story": "Pierre de Marsan fundó Mont-de-Marsan en el siglo XII en un punto estratégico de las vías fluviales de Gascuña. Una gran fortaleza protegía el núcleo urbano y el castillo conocido como Castelnau; en el siglo XIV, Gaston Fébus amplió las defensas y reforzó el conjunto. De aquella ciudad fortificada se conservan algunos tramos de muralla y, sobre todo, la torre de Lacataye, hoy vinculada al museo Despiau-Wlérick. Sin embargo, la prosperidad local no dependía únicamente de la defensa. Aquí confluyen el Midou y el Douze para formar la Midouze, río por el que circularon mercancías de las Landas hacia otros mercados desde la Edad Media hasta el siglo XIX. Vino, cereales, miel, madera y productos resinosos pasaban por el antiguo puerto. En 1790 Mont-de-Marsan se convirtió en sede administrativa del nuevo departamento de las Landas y las fortificaciones fueron dejando paso a plazas y avenidas más amplias. Hoy, los paseos junto al agua y el antiguo embarcadero permiten reconocer la importancia que tuvo el río en la vida económica y urbana."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Mont-de-Marsan – une ville médiévale au confluent de trois rivières | Europe Explorer",
    "description": "Découvrez Mont-de-Marsan, dans les Landes, son donjon médiéval de Lacataye et l’histoire de son ancien port fluvial.",
    "kicker": "Une ville façonnée par trois rivières",
    "lead": "Fondée au XIIe siècle comme place forte gasconne, Mont-de-Marsan s’est développée autour de la Midouze, née de la rencontre du Midou et de la Douze.",
    "support": "La carte Europe Explorer vous conduit dans le centre historique, au donjon de Lacataye et sur les quais de l’ancien port marchand.",
    "cta": "Explorer Mont-de-Marsan sur la carte",
    "storyTitle": "De la place forte au port fluvial",
    "factLabel": "Le saviez-vous ?",
    "fact": "Mont-de-Marsan devient préfecture des Landes en 1790. Son port sur la Midouze reste actif jusqu’au XIXe siècle.",
    "imageAlt": "Le donjon médiéval de Lacataye à Mont-de-Marsan",
    "back": "Retour en Nouvelle-Aquitaine",
    "story": "Pierre de Marsan fonde Mont-de-Marsan au XIIe siècle, à un emplacement stratégique sur les voies d’eau de la Gascogne. Une vaste enceinte protège le bourg et le château du Castelnau ; au XIVe siècle, Gaston Fébus agrandit la forteresse et renforce ses défenses. De cet ensemble médiéval subsistent quelques portions de remparts et surtout le donjon de Lacataye, aujourd’hui associé au musée Despiau-Wlérick. Mais l’histoire de la ville ne se limite pas à son rôle militaire. Le Midou et la Douze s’y rejoignent pour former la Midouze, qui a longtemps transporté les marchandises des Landes vers d’autres marchés. Du Moyen Âge au XIXe siècle, vin, céréales, miel, bois et produits résineux transitaient par le port fluvial. En 1790, Mont-de-Marsan devient le chef-lieu du nouveau département des Landes ; les anciennes fortifications cèdent progressivement la place à des places et à de larges avenues. Aujourd’hui, les quais aménagés et l’ancien lieu de débarquement racontent encore l’importance du fleuve dans l’économie et l’identité de la cité."
  },
  "it": {
    "locale": "it_IT",
    "region": "Nuova Aquitania",
    "country": "Francia",
    "title": "Mont-de-Marsan – città medievale tra tre fiumi | Europe Explorer",
    "description": "Scopri Mont-de-Marsan nelle Landes, il torrione medievale di Lacataye e la storia dell’antico porto fluviale sulla Midouze.",
    "kicker": "Una città nata all’incontro di tre fiumi",
    "lead": "Fondata nel XII secolo come centro fortificato della Guascogna, Mont-de-Marsan si sviluppò intorno alla Midouze, nata dall’unione di Midou e Douze.",
    "support": "La mappa di Europe Explorer conduce al centro storico, al torrione di Lacataye e alle rive dell’antico porto commerciale.",
    "cta": "Esplora Mont-de-Marsan sulla mappa",
    "storyTitle": "Da fortezza medievale a porto fluviale",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 1790 Mont-de-Marsan divenne capoluogo del dipartimento delle Landes. Il porto sulla Midouze rimase attivo fino al XIX secolo.",
    "imageAlt": "Il torrione medievale di Lacataye a Mont-de-Marsan",
    "back": "Torna in Nuova Aquitania",
    "story": "Pierre de Marsan fondò Mont-de-Marsan nel XII secolo in un punto strategico delle vie d’acqua della Guascogna. Una grande fortificazione proteggeva l’abitato e il castello chiamato Castelnau; nel XIV secolo Gaston Fébus ampliò la rocca e ne rafforzò le difese. Di quell’impianto medievale restano alcuni tratti delle mura e soprattutto il torrione di Lacataye, oggi legato al museo Despiau-Wlérick. La fortuna della città, però, non dipendeva soltanto dalla sua funzione militare. Qui il Midou e la Douze si uniscono formando la Midouze, fiume che dal Medioevo al XIX secolo trasportava merci dalle Landes verso mercati più lontani. Vino, cereali, miele, legname e prodotti resinosi passavano per il porto fluviale. Nel 1790 Mont-de-Marsan divenne sede amministrativa del nuovo dipartimento delle Landes e le antiche fortificazioni lasciarono gradualmente spazio a piazze e viali più ampi. Oggi le rive e l’antico approdo raccontano quanto il fiume abbia inciso sull’economia e sull’identità urbana."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankrijk",
    "title": "Mont-de-Marsan – middeleeuwse stad aan drie rivieren | Europe Explorer",
    "description": "Ontdek Mont-de-Marsan in de Landes, met de middeleeuwse donjon van Lacataye en de geschiedenis van de oude rivierhaven.",
    "kicker": "Een stad gevormd door drie rivieren",
    "lead": "Mont-de-Marsan ontstond in de twaalfde eeuw als versterkte plaats in Gascogne. De stad groeide rond de Midouze, waar de Midou en de Douze samenvloeien.",
    "support": "De kaart van Europe Explorer opent bij de historische binnenstad, de donjon van Lacataye en de kades van de voormalige handelshaven.",
    "cta": "Ontdek Mont-de-Marsan op de kaart",
    "storyTitle": "Van vestingstad tot rivierhaven",
    "factLabel": "Wist je dat?",
    "fact": "Mont-de-Marsan werd in 1790 de prefectuur van het departement Landes. De rivierhaven aan de Midouze bleef tot in de negentiende eeuw actief.",
    "imageAlt": "De middeleeuwse donjon van Lacataye in Mont-de-Marsan",
    "back": "Terug naar Nouvelle-Aquitaine",
    "story": "Pierre de Marsan stichtte Mont-de-Marsan in de twaalfde eeuw op een strategische plek aan de waterwegen van Gascogne. Een groot verdedigingswerk beschermde de nederzetting en het kasteel Castelnau; in de veertiende eeuw breidde Gaston Fébus de vesting uit en versterkte hij de verdedigingswerken. Van het middeleeuwse geheel zijn delen van de stadsmuur en vooral de donjon van Lacataye bewaard gebleven. In de toren is tegenwoordig het museum Despiau-Wlérick gevestigd. De ontwikkeling van de stad draaide echter niet alleen om militaire macht. Hier komen de Midou en de Douze samen tot de Midouze, waarover vanaf de middeleeuwen tot in de negentiende eeuw goederen uit de Landes werden vervoerd. Wijn, graan, honing, hout en harsproducten passeerden de rivierhaven. In 1790 werd Mont-de-Marsan het bestuurlijke centrum van het nieuwe departement Landes. De oude verdedigingswerken maakten geleidelijk plaats voor pleinen en brede lanen. Langs de huidige oevers herinneren de aanlegplaatsen aan het handelsverleden en aan de blijvende band tussen stad en rivier."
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
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}">${PHOTO?.src?`<meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}">`:``}
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}">${PHOTO?.src?`<meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${esc(t.imageAlt)}">`:``}
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head>
<body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><div class="hero-action"><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
${PHOTO?`<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure>`:``}</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>
<section class="explore">${discovery}</section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`
  return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}

export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
