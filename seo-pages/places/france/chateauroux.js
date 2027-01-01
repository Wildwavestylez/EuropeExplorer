import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/chateauroux'
const DESTINATION_ID='fr-chateauroux'
const CENTER={"lat":"46.8125","lon":"1.6860","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Ch%C3%A2teauroux_%2836%29_-_Ch%C3%A2teau_Raoul.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Ch%C3%A2teauroux_(36)_-_Ch%C3%A2teau_Raoul.jpg","author":"Châteauroux Métropole","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":1920,"height":1280}
const REGION_PATH='/places/france/centre-val-de-loire'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Châteauroux","Chateauroux, France","Châteauroux, Indre","Châteauroux, Centre-Val de Loire"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Centre-Val de Loire",
    "country": "Francie",
    "title": "Châteauroux – hrad Raoul, klášter Cordeliers a břehy řeky Indre | Europe Explorer",
    "description": "Objevte středověký hrad Raoul, františkánský klášter Cordeliers a zelené promenády podél řeky Indre.",
    "kicker": "Město, které dostalo jméno po svém hradu",
    "lead": "Châteauroux vyrostlo pod pevností Château Raoul na skalním ostrohu nad řekou Indre a jeho příběh sahá do 10. století.",
    "support": "Mapa se otevře u hradu Raoul v historickém centru; další body odpovídají aktuálnímu geografickému pokrytí Europe Exploreru.",
    "cta": "Prozkoumat Châteauroux na mapě",
    "storyTitle": "Od Château Raoul k františkánským zahradám",
    "story": "Počátky Châteauroux sahají do 10. století, kdy Raoul le Large, pán z Déols, vybudoval na skalním ostrohu nad Indre první feudální hrad. Pod ním postupně vznikla osada; roku 1112 se v písemných pramenech objevuje název Castrum Radulphi, tedy Raoulův hrad. Jméno se časem zkrátilo na Châteauroux. Původní dřevěná pevnost byla po požárech znovu vystavěna z kamene na počátku 12. století. Dnešní Château Raoul byl v 19. století upraven v novogotickém stylu a po rozsáhlé obnově v letech 2009–2011 se stal jedním ze symbolů města; dnes stojí v areálu prefektury. Nedaleko se nachází klášter Cordeliers, jehož založení tradice klade do roku 1214 a který patřil k raným františkánským domům ve Francii. Jeho terasovité zahrady a vitráže připomínají proměny stavby, která sloužila také jako škola, muzeum, vězení i tělocvična. Pod hradem zve k procházce sedmnáctihektarová louka Prairie Saint-Gildas podél řeky Indre.",
    "factLabel": "Věděli jste?",
    "fact": "Název Châteauroux vznikl z výrazu Castrum Radulphi – Raoulův hrad, který je doložen už roku 1112.",
    "imageAlt": "Château Raoul, středověký hrad nad historickým centrem Châteauroux",
    "back": "Zpět do Centre-Val de Loire"
  },
  "de": {
    "locale": "de_DE",
    "region": "Centre-Val de Loire",
    "country": "Frankreich",
    "title": "Châteauroux – Château Raoul, Cordeliers-Kloster und die Ufer der Indre | Europe Explorer",
    "description": "Entdecken Sie die mittelalterliche Burg Château Raoul, das Franziskanerkloster Cordeliers und die grünen Wege entlang der Indre.",
    "kicker": "Eine Stadt, die den Namen ihrer Burg trägt",
    "lead": "Châteauroux entstand unter der Burg Château Raoul auf einem Felsvorsprung über der Indre; seine Geschichte reicht bis ins 10. Jahrhundert zurück.",
    "support": "Die Karte öffnet sich am Château Raoul im historischen Zentrum; weitere Punkte spiegeln die aktuelle geografische Abdeckung von Europe Explorer wider.",
    "cta": "Châteauroux auf der Karte entdecken",
    "storyTitle": "Vom Château Raoul zu den Gärten der Franziskaner",
    "story": "Die Ursprünge von Châteauroux reichen ins 10. Jahrhundert zurück. Damals errichtete Raoul le Large, Herr von Déols, auf einem Felsvorsprung über der Indre eine erste Feudalburg. Unterhalb entwickelte sich nach und nach eine Siedlung; 1112 erscheint in den Quellen der Name Castrum Radulphi, also Raouls Burg. Daraus entstand im Laufe der Zeit der heutige Stadtname. Die ursprüngliche Holzfestung wurde nach mehreren Bränden zu Beginn des 12. Jahrhunderts in Stein neu errichtet. Château Raoul erhielt im 19. Jahrhundert eine neugotische Gestalt und wurde zwischen 2009 und 2011 umfassend restauriert. Heute ist es ein Wahrzeichen der Stadt und liegt im Gelände der Präfektur. In der Nähe befindet sich das Cordeliers-Kloster, dessen Gründung der Überlieferung nach auf 1214 zurückgeht und das zu den frühen Franziskanerhäusern Frankreichs zählte. Seine Terrassengärten und Glasfenster erzählen von einer wechselvollen Nutzung als Schule, Museum, Gefängnis und Turnhalle. Unterhalb der Burg lädt die 17 Hektar große Prairie Saint-Gildas zu Spaziergängen am Ufer der Indre ein.",
    "factLabel": "Schon gewusst?",
    "fact": "Der Name Châteauroux entwickelte sich aus Castrum Radulphi – Raouls Burg, die bereits 1112 schriftlich erwähnt wird.",
    "imageAlt": "Château Raoul, die mittelalterliche Burg über der Altstadt von Châteauroux",
    "back": "Zurück nach Centre-Val de Loire"
  },
  "en": {
    "locale": "en_GB",
    "region": "Centre-Val de Loire",
    "country": "France",
    "title": "Châteauroux – Château Raoul, the Cordeliers Convent and the Indre riverbanks | Europe Explorer",
    "description": "Discover the medieval Château Raoul, the Franciscan Cordeliers Convent and the green riverside paths along the Indre.",
    "kicker": "A town named after its castle",
    "lead": "Châteauroux grew beneath Château Raoul, a fortress on a rocky spur above the Indre, with origins reaching back to the tenth century.",
    "support": "The map opens by Château Raoul in the historic centre; nearby points reflect Europe Explorer’s current geographic coverage.",
    "cta": "Explore Châteauroux on the map",
    "storyTitle": "From Château Raoul to the Franciscan gardens",
    "story": "Châteauroux traces its origins to the tenth century, when Raoul le Large, Lord of Déols, built the first feudal castle on a rocky spur overlooking the Indre. A settlement gradually grew below it; by 1112, documents referred to the place as Castrum Radulphi, or Raoul’s Castle. The name eventually contracted into Châteauroux. The original wooden stronghold was rebuilt in stone in the early twelfth century after successive fires. Château Raoul acquired its present neo-Gothic appearance in the nineteenth century and underwent major restoration between 2009 and 2011. Today it remains a symbol of the town, within the grounds of the departmental prefecture. Nearby, the Cordeliers Convent is traditionally dated to 1214 and is counted among the early Franciscan foundations in France. Its terraced gardens and stained glass reflect a long series of uses as a school, museum, prison and gymnasium. Below the castle, the 17-hectare Prairie Saint-Gildas offers walking paths through riverside meadows along the Indre.",
    "factLabel": "Did you know?",
    "fact": "The name Châteauroux comes from Castrum Radulphi – Raoul’s Castle – recorded in documents as early as 1112.",
    "imageAlt": "Château Raoul, the medieval castle above the historic centre of Châteauroux",
    "back": "Back to Centre-Val de Loire"
  },
  "es": {
    "locale": "es_ES",
    "region": "Centre-Val de Loire",
    "country": "Francia",
    "title": "Châteauroux – Château Raoul, convento de los Cordeliers y riberas del Indre | Europe Explorer",
    "description": "Descubre el castillo medieval Château Raoul, el convento franciscano de los Cordeliers y los paseos verdes junto al río Indre.",
    "kicker": "Una ciudad que lleva el nombre de su castillo",
    "lead": "Châteauroux creció bajo el Château Raoul, una fortaleza sobre un espolón rocoso junto al Indre, cuyos orígenes se remontan al siglo X.",
    "support": "El mapa se abre junto al Château Raoul en el centro histórico; los demás puntos reflejan la cobertura geográfica actual de Europe Explorer.",
    "cta": "Explorar Châteauroux en el mapa",
    "storyTitle": "Del Château Raoul a los jardines franciscanos",
    "story": "Los orígenes de Châteauroux se remontan al siglo X, cuando Raoul le Large, señor de Déols, levantó el primer castillo feudal sobre un espolón rocoso que domina el río Indre. Poco a poco surgió una población a sus pies; en 1112 los documentos ya mencionaban el lugar como Castrum Radulphi, es decir, el castillo de Raoul. Con el tiempo, el nombre se transformó en Châteauroux. La fortaleza original de madera fue reconstruida en piedra a comienzos del siglo XII después de varios incendios. Château Raoul adquirió su aspecto neogótico en el siglo XIX y fue restaurado ampliamente entre 2009 y 2011. Hoy es uno de los símbolos de la ciudad y se encuentra dentro del recinto de la prefectura departamental. Cerca está el convento de los Cordeliers, cuya fundación la tradición sitúa en 1214 y que figura entre las primeras casas franciscanas de Francia. Sus jardines en terrazas y sus vidrieras recuerdan sus distintos usos como escuela, museo, prisión y gimnasio. Bajo el castillo, la pradera Saint-Gildas ofrece 17 hectáreas de senderos junto al Indre.",
    "factLabel": "¿Sabías que…?",
    "fact": "El nombre Châteauroux procede de Castrum Radulphi, el castillo de Raoul, documentado ya en 1112.",
    "imageAlt": "Château Raoul, el castillo medieval sobre el centro histórico de Châteauroux",
    "back": "Volver a Centre-Val de Loire"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Centre-Val de Loire",
    "country": "France",
    "title": "Châteauroux – château Raoul, couvent des Cordeliers et rives de l’Indre | Europe Explorer",
    "description": "Découvrez le château médiéval Raoul, le couvent franciscain des Cordeliers et les promenades vertes le long de l’Indre.",
    "kicker": "Une ville qui porte le nom de son château",
    "lead": "Châteauroux s’est développée au pied du château Raoul, sur un éperon rocheux dominant l’Indre ; son histoire remonte au Xe siècle.",
    "support": "La carte s’ouvre près du château Raoul, dans le centre historique ; les autres points reflètent la couverture géographique actuelle d’Europe Explorer.",
    "cta": "Explorer Châteauroux sur la carte",
    "storyTitle": "Du château Raoul aux jardins des Franciscains",
    "story": "Les origines de Châteauroux remontent au Xe siècle, lorsque Raoul le Large, seigneur de Déols, fait bâtir un premier château féodal sur un éperon rocheux dominant l’Indre. Un bourg se développe peu à peu à ses pieds ; dès 1112, les textes mentionnent le lieu sous le nom de Castrum Radulphi, le château de Raoul. Par contraction, ce nom devient Châteauroux. La forteresse initialement construite en bois est rebâtie en pierre au début du XIIe siècle après plusieurs incendies. Le château Raoul prend son aspect néogothique au XIXe siècle et fait l’objet d’une importante restauration entre 2009 et 2011. Il demeure aujourd’hui un emblème de la ville, dans l’enceinte de la préfecture de l’Indre. Non loin se trouve le couvent des Cordeliers, dont la fondation est traditionnellement datée de 1214 et qui compte parmi les premières maisons franciscaines de France. Ses jardins en terrasses et ses vitraux témoignent de ses usages successifs comme école, musée, prison et gymnase. En contrebas, la prairie Saint-Gildas offre dix-sept hectares de promenades au bord de l’Indre.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le nom Châteauroux vient de Castrum Radulphi, le château de Raoul, attesté dans les textes dès 1112.",
    "imageAlt": "Le château Raoul, forteresse médiévale dominant le centre historique de Châteauroux",
    "back": "Retour au Centre-Val de Loire"
  },
  "it": {
    "locale": "it_IT",
    "region": "Centre-Val de Loire",
    "country": "Francia",
    "title": "Châteauroux – Château Raoul, convento dei Cordeliers e rive dell’Indre | Europe Explorer",
    "description": "Scopri il castello medievale Château Raoul, il convento francescano dei Cordeliers e i sentieri verdi lungo l’Indre.",
    "kicker": "Una città che prende il nome dal suo castello",
    "lead": "Châteauroux si sviluppò ai piedi dello Château Raoul, fortezza su uno sperone roccioso sopra l’Indre, con origini nel X secolo.",
    "support": "La mappa si apre accanto allo Château Raoul nel centro storico; gli altri punti riflettono l’attuale copertura geografica di Europe Explorer.",
    "cta": "Esplora Châteauroux sulla mappa",
    "storyTitle": "Dallo Château Raoul ai giardini francescani",
    "story": "Le origini di Châteauroux risalgono al X secolo, quando Raoul le Large, signore di Déols, costruì il primo castello feudale su uno sperone roccioso che domina l’Indre. Ai suoi piedi crebbe gradualmente un borgo; nel 1112 i documenti citano già il luogo come Castrum Radulphi, cioè il castello di Raoul. Con il tempo il nome si contrasse in Châteauroux. La fortezza originariamente in legno fu ricostruita in pietra all’inizio del XII secolo dopo vari incendi. Château Raoul assunse l’aspetto neogotico nel XIX secolo e fu restaurato ampiamente tra il 2009 e il 2011. Oggi è uno dei simboli della città e si trova nel complesso della prefettura dipartimentale. Nelle vicinanze sorge il convento dei Cordeliers, la cui fondazione è tradizionalmente datata al 1214 e che fu tra le prime case francescane in Francia. I giardini terrazzati e le vetrate raccontano i suoi diversi usi come scuola, museo, prigione e palestra. Sotto il castello, la prateria Saint-Gildas offre diciassette ettari di sentieri lungo l’Indre.",
    "factLabel": "Lo sapevi?",
    "fact": "Il nome Châteauroux deriva da Castrum Radulphi, il castello di Raoul, già attestato nei documenti nel 1112.",
    "imageAlt": "Château Raoul, castello medievale sopra il centro storico di Châteauroux",
    "back": "Torna al Centre-Val de Loire"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Centre-Val de Loire",
    "country": "Frankrijk",
    "title": "Châteauroux – Château Raoul, het Cordeliersklooster en de oevers van de Indre | Europe Explorer",
    "description": "Ontdek het middeleeuwse Château Raoul, het franciscanenklooster Cordeliers en de groene wandelpaden langs de Indre.",
    "kicker": "Een stad die haar naam aan het kasteel dankt",
    "lead": "Châteauroux groeide onder Château Raoul, een vesting op een rotsrichel boven de Indre, met wortels in de tiende eeuw.",
    "support": "De kaart opent bij Château Raoul in het historische centrum; andere punten weerspiegelen de huidige geografische dekking van Europe Explorer.",
    "cta": "Ontdek Châteauroux op de kaart",
    "storyTitle": "Van Château Raoul naar de franciscaanse tuinen",
    "story": "De oorsprong van Châteauroux gaat terug tot de tiende eeuw, toen Raoul le Large, heer van Déols, het eerste feodale kasteel bouwde op een rotsrichel boven de Indre. Aan de voet ontstond geleidelijk een nederzetting; in 1112 werd de plaats al in documenten genoemd als Castrum Radulphi, het kasteel van Raoul. Die naam verkortte later tot Châteauroux. De oorspronkelijke houten vesting werd na meerdere branden aan het begin van de twaalfde eeuw in steen herbouwd. Château Raoul kreeg in de negentiende eeuw zijn neogotische uiterlijk en werd tussen 2009 en 2011 grondig gerestaureerd. Het is nu een symbool van de stad en ligt op het terrein van de departementale prefectuur. Vlakbij staat het Cordeliersklooster, waarvan de stichting volgens de traditie uit 1214 dateert; het was een van de vroege franciscaanse huizen in Frankrijk. De terrastuinen en glas-in-loodramen weerspiegelen het gebruik als school, museum, gevangenis en gymzaal. Onder het kasteel biedt de Prairie Saint-Gildas zeventien hectare wandelpaden langs de Indre.",
    "factLabel": "Wist je dat?",
    "fact": "De naam Châteauroux komt van Castrum Radulphi, het kasteel van Raoul, dat al in 1112 schriftelijk wordt vermeld.",
    "imageAlt": "Château Raoul, het middeleeuwse kasteel boven het historische centrum van Châteauroux",
    "back": "Terug naar Centre-Val de Loire"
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
