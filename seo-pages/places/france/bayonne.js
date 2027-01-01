import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG="/places/france/bayonne"
const DESTINATION_ID="fr-bayonne"
const CENTER={"lat":"43.4924","lon":"-1.4755","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
// Wikimedia Commons attribution verified: FiorellaGonzalezGalecio, CC BY-SA 4.0.
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Cathedral_of_Saint_Mary_of_Bayonne.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Cathedral_of_Saint_Mary_of_Bayonne.jpg","author":"FiorellaGonzalezGalecio","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":3000,"height":4000}
const REGION_PATH="/places/france/nouvelle-aquitaine"
const COUNTRY_PATH="/places/france"
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Bayonne","Bayona","Bayonne, France","Bayonne, Pyrénées-Atlantiques","Bayonne, Nouvelle-Aquitaine"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Nová Akvitánie",
    "country": "Francie",
    "title": "Bayonne – baskické město mezi řekami, katedrálou a hradbami | Europe Explorer",
    "description": "Poznejte Bayonne, historické srdce francouzského Baskicka s gotickou katedrálou, středověkým centrem a opevněním Vaubana.",
    "kicker": "Baskické město na soutoku dvou řek",
    "lead": "Bayonne vyrostlo na soutoku Adouru a Nive, kde římské Lapurdum vystřídalo středověké obchodní město a později významná pevnost.",
    "support": "Mapa Europe Exploreru vás zavede ke katedrále Sainte-Marie, do uliček Grand Bayonne i k historickým hradbám.",
    "cta": "Prozkoumat Bayonne na mapě",
    "storyTitle": "Lapurdum, přístav a pevnost Baskicka",
    "factLabel": "Věděli jste?",
    "fact": "Bayonne stojí na místě římského castra Lapurdum ze 4. století. Jeho věže jsou dodnes patrné v historickém centru.",
    "imageAlt": "Gotická katedrála Sainte-Marie v Bayonne, dominanta historického centra",
    "back": "Zpět do Nové Akvitánie",
    "story": "Bayonne se rozvíjelo na strategickém místě, kde se řeky Adour a Nive spojují před cestou k Atlantiku. Už ve 4. století zde Římané vybudovali castrum Lapurdum a některé jeho věže zůstaly součástí městské struktury. Ve středověku se město proměnilo v rušný přístav a obchodní uzel, jehož prosperitu připomínají i dochované kamenné sklepy. Nad uličkami čtvrti Grand Bayonne se zvedá katedrála Sainte-Marie. Po požáru románského předchůdce v roce 1258 byla přestavěna v gotickém stylu; její věže získaly dnešní podobu až v 19. století. Katedrála s klášterem, jehož galerie vznikaly ve 13. a 14. století, je od roku 1998 součástí světového dědictví UNESCO na Svatojakubských cestách ve Francii. Městské hradby zase vyprávějí o vojenském významu Bayonne: jejich podobu výrazně upravil Vauban na příkaz Ludvíka XIV. v letech 1680–1685. Mezi vodou, hradbami a baskickými hrázděnými domy tak město uchovává několik vrstev evropské historie."
  },
  "de": {
    "locale": "de_DE",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankreich",
    "title": "Bayonne – baskische Stadt zwischen Flüssen, Kathedrale und Festungswällen | Europe Explorer",
    "description": "Entdecken Sie Bayonne, das historische Herz des französischen Baskenlands mit gotischer Kathedrale, Altstadt und Vaubans Befestigungen.",
    "kicker": "Eine baskische Stadt am Zusammenfluss zweier Flüsse",
    "lead": "Bayonne entstand am Zusammenfluss von Adour und Nive: Aus dem römischen Lapurdum wurde eine mittelalterliche Handelsstadt und später eine bedeutende Festung.",
    "support": "Die Europe-Explorer-Karte führt zur Kathedrale Sainte-Marie, durch die Gassen von Grand Bayonne und entlang der historischen Wälle.",
    "cta": "Bayonne auf der Karte entdecken",
    "storyTitle": "Lapurdum, Hafen und Festung des Baskenlands",
    "factLabel": "Schon gewusst?",
    "fact": "Bayonne liegt auf dem Gelände des römischen Kastells Lapurdum aus dem 4. Jahrhundert. Einige seiner Türme sind in der Altstadt noch sichtbar.",
    "imageAlt": "Die gotische Kathedrale Sainte-Marie, Wahrzeichen der Altstadt von Bayonne",
    "back": "Zurück nach Nouvelle-Aquitaine",
    "story": "Bayonne entwickelte sich an einem strategischen Ort, an dem Adour und Nive zusammenfließen, bevor sie den Atlantik erreichen. Bereits im 4. Jahrhundert errichteten die Römer hier das Kastell Lapurdum; einige seiner Türme prägen noch heute die Struktur der Altstadt. Im Mittelalter wurde Bayonne zu einem lebhaften Hafen und Handelsplatz. Erhaltene mittelalterliche Keller erinnern an diese wirtschaftliche Blüte. Über den Gassen von Grand Bayonne erhebt sich die Kathedrale Sainte-Marie. Nachdem ihr romanischer Vorgänger 1258 durch ein Feuer zerstört worden war, entstand ein gotischer Neubau; die markanten Türme erhielten ihre heutige Gestalt erst im 19. Jahrhundert. Die Kathedrale und ihr im 13. und 14. Jahrhundert errichteter Kreuzgang gehören seit 1998 zum UNESCO-Welterbe der französischen Jakobswege. Auch die Stadtmauern erzählen von Bayonnes militärischer Bedeutung: Vauban ließ sie im Auftrag Ludwigs XIV. zwischen 1680 und 1685 umfassend ausbauen. Zwischen Flussarmen, Befestigungen und baskischen Fachwerkhäusern bewahrt Bayonne so ein vielschichtiges europäisches Erbe."
  },
  "en": {
    "locale": "en_GB",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Bayonne – a Basque city of rivers, Gothic heritage and ramparts | Europe Explorer",
    "description": "Discover Bayonne, the historic heart of the French Basque Country, with its Gothic cathedral, medieval streets and Vauban fortifications.",
    "kicker": "A Basque city where two rivers meet",
    "lead": "Bayonne grew where the Adour and Nive meet. Roman Lapurdum gave way to a medieval trading port and, later, a major fortified stronghold.",
    "support": "The Europe Explorer map leads to Sainte-Marie Cathedral, the lanes of Grand Bayonne and the city’s historic ramparts.",
    "cta": "Explore Bayonne on the map",
    "storyTitle": "From Lapurdum to a fortified Basque port",
    "factLabel": "Did you know?",
    "fact": "Bayonne stands on the site of the fourth-century Roman castrum of Lapurdum. Traces of its towers remain visible in the old town.",
    "imageAlt": "The Gothic Sainte-Marie Cathedral, a landmark of Bayonne’s historic centre",
    "back": "Back to Nouvelle-Aquitaine",
    "story": "Bayonne grew at a strategic meeting point where the Adour and Nive flow together before reaching the Atlantic. In the fourth century the Romans established the castrum of Lapurdum here, and remnants of its towers can still be recognised in the old town. During the Middle Ages the settlement developed into a busy port and trading centre; surviving medieval cellars recall the prosperity that maritime commerce brought. Above the narrow lanes of Grand Bayonne rises Sainte-Marie Cathedral. Its Romanesque predecessor was destroyed by fire in 1258, and the replacement was built in the Gothic style. The cathedral’s distinctive spires, however, were added in the nineteenth century. Together with its thirteenth- and fourteenth-century cloister, the church became part of the UNESCO-listed Routes of Santiago de Compostela in France in 1998. Bayonne’s ramparts tell another chapter of its past. The city remained a strategic stronghold, and Vauban oversaw major improvements to its defences for Louis XIV between 1680 and 1685. Rivers, fortifications and Basque timber-framed houses make the historic centre a meeting place of several European histories."
  },
  "es": {
    "locale": "es_ES",
    "region": "Nueva Aquitania",
    "country": "Francia",
    "title": "Bayona – ciudad vasca de ríos, catedral gótica y murallas | Europe Explorer",
    "description": "Descubre Bayona, corazón histórico del País Vasco francés, con su catedral gótica, calles medievales y fortificaciones de Vauban.",
    "kicker": "Una ciudad vasca donde se encuentran dos ríos",
    "lead": "Bayona nació en la confluencia del Adour y el Nive. La romana Lapurdum dio paso a un puerto medieval y, más tarde, a una importante plaza fortificada.",
    "support": "El mapa de Europe Explorer te lleva a la catedral de Sainte-Marie, las calles de Grand Bayonne y las murallas históricas.",
    "cta": "Explorar Bayona en el mapa",
    "storyTitle": "De Lapurdum al puerto fortificado del País Vasco",
    "factLabel": "¿Sabías que…?",
    "fact": "Bayona ocupa el emplazamiento del castrum romano de Lapurdum, del siglo IV. Algunas de sus torres aún se reconocen en el casco antiguo.",
    "imageAlt": "La catedral gótica de Sainte-Marie, emblema del centro histórico de Bayona",
    "back": "Volver a Nueva Aquitania",
    "story": "Bayona creció en un lugar estratégico, donde el Adour y el Nive se unen antes de alcanzar el Atlántico. En el siglo IV los romanos establecieron aquí el castrum de Lapurdum, y todavía pueden reconocerse restos de sus torres en la estructura del casco antiguo. Durante la Edad Media, la ciudad se convirtió en un puerto activo y un centro comercial; las bodegas medievales que se conservan recuerdan aquella prosperidad marítima. Sobre las calles estrechas de Grand Bayonne se alza la catedral de Sainte-Marie. Su antecesora románica quedó destruida por un incendio en 1258 y fue sustituida por un edificio gótico; las agujas que caracterizan su silueta se añadieron en el siglo XIX. La catedral y su claustro, construido entre los siglos XIII y XIV, forman parte desde 1998 del bien UNESCO de los Caminos de Santiago en Francia. Las murallas cuentan otro capítulo: Bayona fue una plaza estratégica y Vauban dirigió importantes mejoras defensivas por encargo de Luis XIV entre 1680 y 1685. Entre ríos, fortificaciones y casas vascas con entramado de madera, la ciudad conserva distintas capas de historia europea."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Bayonne – ville basque entre fleuves, cathédrale gothique et remparts | Europe Explorer",
    "description": "Découvrez Bayonne, cœur historique du Pays basque français, avec sa cathédrale gothique, ses rues médiévales et les fortifications de Vauban.",
    "kicker": "Une ville basque au confluent de deux fleuves",
    "lead": "Bayonne s’est développée au confluent de l’Adour et de la Nive. La romaine Lapurdum est devenue un port médiéval puis une importante place forte.",
    "support": "La carte Europe Explorer vous conduit à la cathédrale Sainte-Marie, dans les ruelles du Grand Bayonne et le long des remparts.",
    "cta": "Explorer Bayonne sur la carte",
    "storyTitle": "De Lapurdum au port fortifié du Pays basque",
    "factLabel": "Le saviez-vous ?",
    "fact": "Bayonne occupe le site du castrum romain de Lapurdum, daté du IVe siècle. Certaines de ses tours restent visibles dans le centre ancien.",
    "imageAlt": "La cathédrale gothique Sainte-Marie, monument emblématique du centre historique de Bayonne",
    "back": "Retour en Nouvelle-Aquitaine",
    "story": "Bayonne s’est développée sur un site stratégique, là où l’Adour et la Nive se rejoignent avant de gagner l’Atlantique. Au IVe siècle, les Romains y établissent le castrum de Lapurdum ; certaines de ses tours restent lisibles dans le tissu de la vieille ville. Au Moyen Âge, la cité devient un port actif et un centre d’échanges, dont les caves médiévales conservées rappellent la prospérité. Au-dessus des ruelles du Grand Bayonne s’élève la cathédrale Sainte-Marie. Son prédécesseur roman est détruit par un incendie en 1258, puis l’édifice est reconstruit dans le style gothique. Ses flèches caractéristiques ne sont toutefois ajoutées qu’au XIXe siècle. La cathédrale et son cloître, édifié aux XIIIe et XIVe siècles, sont inscrits depuis 1998 au bien UNESCO des chemins de Saint-Jacques-de-Compostelle en France. Les remparts racontent une autre facette de l’histoire locale : Bayonne demeure une place stratégique et Vauban dirige d’importants travaux pour Louis XIV entre 1680 et 1685. Entre les deux fleuves, les fortifications et les maisons à colombages basques, la ville rassemble plusieurs strates du patrimoine européen."
  },
  "it": {
    "locale": "it_IT",
    "region": "Nuova Aquitania",
    "country": "Francia",
    "title": "Bayonne – città basca tra fiumi, cattedrale gotica e bastioni | Europe Explorer",
    "description": "Scopri Bayonne, cuore storico dei Paesi Baschi francesi, con la cattedrale gotica, le strade medievali e le fortificazioni di Vauban.",
    "kicker": "Una città basca alla confluenza di due fiumi",
    "lead": "Bayonne si è sviluppata dove si incontrano Adour e Nive. La romana Lapurdum divenne un porto medievale e, in seguito, un’importante piazzaforte.",
    "support": "La mappa di Europe Explorer conduce alla cattedrale di Sainte-Marie, ai vicoli del Grand Bayonne e alle antiche mura.",
    "cta": "Esplora Bayonne sulla mappa",
    "storyTitle": "Da Lapurdum al porto fortificato dei Paesi Baschi",
    "factLabel": "Lo sapevi?",
    "fact": "Bayonne sorge sul sito del castrum romano di Lapurdum, risalente al IV secolo. Alcune sue torri sono ancora riconoscibili nel centro storico.",
    "imageAlt": "La cattedrale gotica di Sainte-Marie, simbolo del centro storico di Bayonne",
    "back": "Torna in Nuova Aquitania",
    "story": "Bayonne si sviluppò in un punto strategico, dove l’Adour e la Nive si uniscono prima di raggiungere l’Atlantico. Nel IV secolo i Romani fondarono qui il castrum di Lapurdum, e alcune torri sono ancora leggibili nella struttura del centro antico. Nel Medioevo la città divenne un porto vivace e un centro commerciale; le cantine medievali conservate ricordano la prosperità legata ai traffici marittimi. Sopra i vicoli del Grand Bayonne si innalza la cattedrale di Sainte-Marie. Il precedente edificio romanico fu distrutto da un incendio nel 1258 e ricostruito in stile gotico; le guglie che ne definiscono il profilo furono aggiunte soltanto nel XIX secolo. La cattedrale e il chiostro, costruito tra il XIII e il XIV secolo, fanno parte dal 1998 del sito UNESCO dei Cammini di Santiago in Francia. Le mura raccontano un altro capitolo: Bayonne rimase una piazzaforte strategica e Vauban ne migliorò le difese per volontà di Luigi XIV tra il 1680 e il 1685. Tra fiumi, fortificazioni e case basche a graticcio, la città conserva diverse stratificazioni della storia europea."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankrijk",
    "title": "Bayonne – Baskische stad van rivieren, gotiek en vestingmuren | Europe Explorer",
    "description": "Ontdek Bayonne, het historische hart van Frans Baskenland, met de gotische kathedraal, middeleeuwse straten en vestingwerken van Vauban.",
    "kicker": "Een Baskische stad waar twee rivieren samenkomen",
    "lead": "Bayonne groeide waar de Adour en de Nive samenvloeien. Het Romeinse Lapurdum werd een middeleeuwse handelsplaats en later een belangrijke vesting.",
    "support": "De kaart van Europe Explorer leidt naar de kathedraal Sainte-Marie, de stegen van Grand Bayonne en de historische stadsmuren.",
    "cta": "Ontdek Bayonne op de kaart",
    "storyTitle": "Van Lapurdum tot versterkte Baskische havenstad",
    "factLabel": "Wist je dat?",
    "fact": "Bayonne ligt op de plek van het Romeinse castrum Lapurdum uit de vierde eeuw. Resten van enkele torens zijn in de oude stad nog te zien.",
    "imageAlt": "De gotische kathedraal Sainte-Marie, herkenningspunt van het historische centrum van Bayonne",
    "back": "Terug naar Nouvelle-Aquitaine",
    "story": "Bayonne ontwikkelde zich op een strategische plek waar de Adour en de Nive samenkomen voordat ze naar de Atlantische Oceaan stromen. In de vierde eeuw bouwden de Romeinen hier het castrum Lapurdum; enkele torens zijn nog herkenbaar in de structuur van de oude stad. In de middeleeuwen groeide Bayonne uit tot een levendige haven- en handelsstad. De bewaard gebleven middeleeuwse kelders herinneren aan die maritieme welvaart. Boven de smalle straten van Grand Bayonne verheft zich de kathedraal Sainte-Marie. Haar romaanse voorganger werd in 1258 door brand verwoest en maakte plaats voor een gotische kerk; de kenmerkende torenspitsen kwamen er pas in de negentiende eeuw bij. De kathedraal en het klooster, waarvan de galerijen in de dertiende en veertiende eeuw werden gebouwd, maken sinds 1998 deel uit van het UNESCO-erfgoed van de Franse pelgrimsroutes naar Santiago. Ook de stadsmuren vertellen over het strategische verleden. Vauban verbeterde de verdedigingswerken in opdracht van Lodewijk XIV tussen 1680 en 1685. Tussen rivieren, vestingwerken en Baskische vakwerkhuizen bewaart Bayonne zo verschillende lagen Europese geschiedenis."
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
