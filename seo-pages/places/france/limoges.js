import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG="/places/france/limoges"
const DESTINATION_ID="fr-limoges"
const CENTER={"lat":"45.82982","lon":"1.25694","zoom":"15"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
// Wikimedia Commons attribution verified: Fonquebure, CC BY-SA 3.0.
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Centre_ville_de_Limoges.JPG?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Centre_ville_de_Limoges.JPG","author":"Fonquebure","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/","width":3008,"height":2000}
const REGION_PATH="/places/france/nouvelle-aquitaine"
const COUNTRY_PATH="/places/france"
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Limoges","Limoges, France","Limoges, Haute-Vienne","Limoges, Nouvelle-Aquitaine"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Nová Akvitánie",
    "country": "Francie",
    "title": "Limoges – město porcelánu, smaltu a středověkých čtvrtí | Europe Explorer",
    "description": "Objevte Limoges, historické město na řece Vienne, proslulé porcelánem, smaltem, katedrálou Saint-Étienne a starými řemeslnými čtvrtěmi.",
    "kicker": "Město ohně, porcelánu a řemeslného umění",
    "lead": "Limoges spojuje dvě tisíciletí městských dějin s řemesly, která proslavila jeho jméno daleko za hranicemi Francie.",
    "support": "Mapa vás provede historickým centrem, kolem katedrály Saint-Étienne, čtvrti Boucherie i míst spojených s porcelánem a smaltem.",
    "cta": "Prozkoumat Limoges na mapě",
    "storyTitle": "Od římského Augustoritum k porcelánovému městu",
    "factLabel": "Věděli jste?",
    "fact": "Kaolin potřebný k výrobě porcelánu byl v Limousinu objeven roku 1768 nedaleko Saint-Yrieix-la-Perche.",
    "imageAlt": "Náměstí Place de la Motte v historickém centru Limoges",
    "back": "Zpět do Nové Akvitánie",
    "story": "Limoges vzniklo jako římské Augustoritum na důležité cestě přes údolí Vienne. Jeho dnešní historická podoba vyrůstá ze dvou starých center: čtvrti Château s někdejším hradem a obchodním životem a biskupské Cité kolem katedrály Saint-Étienne. Katedrála se začala stavět ve 13. století a její dlouhá výstavba spojila gotické fáze s pozdějšími úpravami. V ulicích kolem Place de la Motte a čtvrti Boucherie se zachovaly domy, tržiště a stopy řemeslnického města. Limoges však proslavilo především umění ohně: smaltování má dlouhou tradici a objev kaolinu v roce 1768 otevřel cestu výrobě jemného porcelánu. V 19. století se manufaktury rozrostly a porcelán se stal mezinárodním symbolem města. Od roku 2008 nese Limoges označení Ville d’art et d’histoire, které podporuje poznávání jeho architektury, krajiny i živých řemesel."
  },
  "de": {
    "locale": "de_DE",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankreich",
    "title": "Limoges – Stadt des Porzellans, der Emailkunst und der Geschichte | Europe Explorer",
    "description": "Entdecken Sie Limoges an der Vienne: eine historische Stadt mit der Kathedrale Saint-Étienne, mittelalterlichen Vierteln und weltberühmtem Porzellan.",
    "kicker": "Stadt des Feuers, des Porzellans und des Handwerks",
    "lead": "Limoges verbindet zweitausend Jahre Stadtgeschichte mit Kunsthandwerken, die den Namen der Stadt international bekannt gemacht haben.",
    "support": "Die Karte führt durch die Altstadt, zur Kathedrale Saint-Étienne, ins Viertel Boucherie und zu Orten der Porzellan- und Emailtradition.",
    "cta": "Limoges auf der Karte entdecken",
    "storyTitle": "Vom römischen Augustoritum zur Porzellanstadt",
    "factLabel": "Schon gewusst?",
    "fact": "Das für Porzellan benötigte Kaolin wurde 1768 im Limousin nahe Saint-Yrieix-la-Perche entdeckt.",
    "imageAlt": "Place de la Motte in der historischen Innenstadt von Limoges",
    "back": "Zurück nach Nouvelle-Aquitaine",
    "story": "Limoges entstand als römisches Augustoritum an einer wichtigen Route durch das Tal der Vienne. Die historische Stadt entwickelte sich aus zwei alten Zentren: dem Château-Viertel mit dem früheren Burghügel und dem geschäftigen Stadtkern sowie der bischöflichen Cité rund um die Kathedrale Saint-Étienne. Der Bau der Kathedrale begann im 13. Jahrhundert und zog sich über mehrere Bauphasen hin. Rund um Place de la Motte und das Viertel Boucherie sind Häuser, Marktplätze und Spuren der Handwerkerstadt erhalten. Berühmt wurde Limoges vor allem durch seine Kunsthandwerke: Die Emailkunst hat eine lange Tradition, und die Entdeckung von Kaolin im Jahr 1768 ermöglichte die Herstellung feinen Porzellans. Im 19. Jahrhundert wuchsen die Manufakturen, und Limoges-Porzellan wurde zu einem internationalen Markenzeichen. Seit 2008 trägt die Stadt das Label Ville d’art et d’histoire, das ihre Architektur, Landschaft und lebendigen Handwerkstraditionen hervorhebt."
  },
  "en": {
    "locale": "en_GB",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Limoges – the city of porcelain, enamel and historic quarters | Europe Explorer",
    "description": "Explore Limoges on the Vienne, a historic French city known for Saint-Étienne Cathedral, medieval streets, enamel work and fine porcelain.",
    "kicker": "A city shaped by fire, porcelain and craft",
    "lead": "Limoges brings two thousand years of urban history together with skilled crafts that carried its name far beyond France.",
    "support": "The map guides you through the historic centre, past Saint-Étienne Cathedral, the Boucherie quarter and places linked to porcelain and enamel.",
    "cta": "Explore Limoges on the map",
    "storyTitle": "From Roman Augustoritum to the porcelain city",
    "factLabel": "Did you know?",
    "fact": "The kaolin used for porcelain was discovered in the Limousin in 1768, near Saint-Yrieix-la-Perche.",
    "imageAlt": "Place de la Motte in the historic centre of Limoges",
    "back": "Back to Nouvelle-Aquitaine",
    "story": "Limoges began as the Roman settlement of Augustoritum on an important route through the Vienne valley. Its historic fabric grew around two old centres: the Château quarter, associated with the former viscounts’ castle and commercial life, and the episcopal Cité around Saint-Étienne Cathedral. Work on the cathedral began in the thirteenth century and continued through several building phases. Around Place de la Motte and the Boucherie quarter, streets, market buildings and traces of the artisan town remain visible. Limoges became internationally known for its crafts. Enamelling has deep roots here, while the discovery of kaolin in 1768 made fine porcelain production possible. During the nineteenth century, factories expanded and Limoges porcelain became a recognised name around the world. Since 2008, the city has held the Ville d’art et d’histoire label, celebrating its architecture, landscapes and living craft traditions."
  },
  "es": {
    "locale": "es_ES",
    "region": "Nueva Aquitania",
    "country": "Francia",
    "title": "Limoges – ciudad de la porcelana, el esmalte y los barrios históricos | Europe Explorer",
    "description": "Descubre Limoges, junto al río Vienne: una ciudad histórica conocida por la catedral de Saint-Étienne, sus barrios medievales y su porcelana.",
    "kicker": "Una ciudad marcada por el fuego, la porcelana y la artesanía",
    "lead": "Limoges reúne dos mil años de historia urbana y oficios artesanos que llevaron su nombre mucho más allá de Francia.",
    "support": "El mapa te guía por el centro histórico, la catedral de Saint-Étienne, el barrio de Boucherie y los lugares ligados a la porcelana y el esmalte.",
    "cta": "Explorar Limoges en el mapa",
    "storyTitle": "De la Augustoritum romana a la ciudad de la porcelana",
    "factLabel": "¿Sabías que…?",
    "fact": "El caolín utilizado para fabricar porcelana se descubrió en el Lemosín en 1768, cerca de Saint-Yrieix-la-Perche.",
    "imageAlt": "Place de la Motte en el centro histórico de Limoges",
    "back": "Volver a Nueva Aquitania",
    "story": "Limoges nació como la ciudad romana de Augustoritum, junto a una importante ruta del valle del Vienne. Su tejido histórico se desarrolló en torno a dos núcleos antiguos: el barrio del Château, ligado al antiguo castillo de los vizcondes y a la actividad comercial, y la Cité episcopal alrededor de la catedral de Saint-Étienne. Las obras de la catedral comenzaron en el siglo XIII y continuaron durante varias etapas. En torno a Place de la Motte y al barrio de Boucherie aún se reconocen calles, mercados y huellas de la ciudad artesana. Limoges alcanzó fama internacional por sus oficios: el esmalte cuenta con una larga tradición y el descubrimiento del caolín en 1768 permitió producir porcelana fina. Durante el siglo XIX crecieron las manufacturas y la porcelana de Limoges se convirtió en una referencia mundial. Desde 2008, la ciudad cuenta con la distinción Ville d’art et d’histoire, que pone en valor su arquitectura, sus paisajes y sus oficios vivos."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Limoges – ville de porcelaine, d’émail et de quartiers historiques | Europe Explorer",
    "description": "Découvrez Limoges, sur la Vienne : une ville d’histoire connue pour la cathédrale Saint-Étienne, ses quartiers médiévaux et sa porcelaine.",
    "kicker": "Une ville façonnée par le feu, la porcelaine et les savoir-faire",
    "lead": "Limoges associe deux mille ans d’histoire urbaine à des métiers d’art qui ont fait connaître son nom bien au-delà de la France.",
    "support": "La carte vous conduit dans le centre ancien, autour de la cathédrale Saint-Étienne, du quartier de la Boucherie et des lieux liés à la porcelaine et à l’émail.",
    "cta": "Explorer Limoges sur la carte",
    "storyTitle": "D’Augustoritum romaine à la ville de la porcelaine",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le kaolin nécessaire à la porcelaine a été découvert en Limousin en 1768, près de Saint-Yrieix-la-Perche.",
    "imageAlt": "Place de la Motte dans le centre historique de Limoges",
    "back": "Retour en Nouvelle-Aquitaine",
    "story": "Limoges naît sous le nom romain d’Augustoritum, sur un itinéraire important de la vallée de la Vienne. Son tissu historique s’organise autour de deux anciens centres : le quartier du Château, lié à l’ancienne motte des vicomtes et à la vie marchande, et la Cité épiscopale autour de la cathédrale Saint-Étienne. La construction de la cathédrale commence au XIIIe siècle et se poursuit en plusieurs campagnes. Autour de la place de la Motte et du quartier de la Boucherie, les rues, les marchés et les traces de la ville artisanale restent lisibles. Limoges doit sa renommée internationale à ses métiers d’art : l’émaillerie y possède une longue histoire et la découverte du kaolin en 1768 permet le développement de la porcelaine fine. Au XIXe siècle, les manufactures se multiplient et la porcelaine de Limoges devient une signature reconnue dans le monde entier. Depuis 2008, le label Ville d’art et d’histoire valorise son architecture, ses paysages et ses savoir-faire toujours vivants."
  },
  "it": {
    "locale": "it_IT",
    "region": "Nuova Aquitania",
    "country": "Francia",
    "title": "Limoges – città della porcellana, degli smalti e dei quartieri storici | Europe Explorer",
    "description": "Scopri Limoges, sulla Vienne: una città storica famosa per la cattedrale di Saint-Étienne, i quartieri medievali e la porcellana.",
    "kicker": "Una città plasmata dal fuoco, dalla porcellana e dall’artigianato",
    "lead": "Limoges unisce duemila anni di storia urbana a mestieri d’arte che hanno portato il suo nome ben oltre i confini francesi.",
    "support": "La mappa conduce nel centro storico, alla cattedrale di Saint-Étienne, nel quartiere Boucherie e nei luoghi legati alla porcellana e agli smalti.",
    "cta": "Esplora Limoges sulla mappa",
    "storyTitle": "Dalla romana Augustoritum alla città della porcellana",
    "factLabel": "Lo sapevi?",
    "fact": "Il caolino necessario per la porcellana fu scoperto nel Limousin nel 1768, vicino a Saint-Yrieix-la-Perche.",
    "imageAlt": "Place de la Motte nel centro storico di Limoges",
    "back": "Torna in Nuova Aquitania",
    "story": "Limoges nacque come insediamento romano di Augustoritum lungo un’importante via della valle della Vienne. Il suo centro storico si sviluppò attorno a due nuclei antichi: il quartiere del Château, legato all’antico castello dei visconti e alla vita commerciale, e la Cité episcopale intorno alla cattedrale di Saint-Étienne. I lavori della cattedrale iniziarono nel XIII secolo e proseguirono in diverse fasi. Attorno a Place de la Motte e al quartiere Boucherie si conservano strade, mercati e tracce della città artigiana. Limoges è diventata famosa nel mondo per le sue arti del fuoco: la lavorazione degli smalti ha radici profonde e la scoperta del caolino nel 1768 rese possibile la produzione di porcellana fine. Nel XIX secolo le manifatture si ampliarono e la porcellana di Limoges divenne un marchio riconosciuto a livello internazionale. Dal 2008 la città possiede il titolo Ville d’art et d’histoire, che valorizza architettura, paesaggi e tradizioni artigiane ancora vive."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankrijk",
    "title": "Limoges – stad van porselein, email en historische wijken | Europe Explorer",
    "description": "Ontdek Limoges aan de Vienne: een historische stad met de kathedraal Saint-Étienne, middeleeuwse wijken en wereldberoemd porselein.",
    "kicker": "Een stad gevormd door vuur, porselein en vakmanschap",
    "lead": "Limoges brengt tweeduizend jaar stadsgeschiedenis samen met ambachten die de naam van de stad ver buiten Frankrijk bekend maakten.",
    "support": "De kaart leidt door het historische centrum, langs de kathedraal Saint-Étienne, de wijk Boucherie en plekken die met porselein en email verbonden zijn.",
    "cta": "Ontdek Limoges op de kaart",
    "storyTitle": "Van Romeins Augustoritum tot porseleinstad",
    "factLabel": "Wist je dat?",
    "fact": "Kaolien voor porselein werd in 1768 in de Limousin ontdekt, vlak bij Saint-Yrieix-la-Perche.",
    "imageAlt": "Place de la Motte in het historische centrum van Limoges",
    "back": "Terug naar Nouvelle-Aquitaine",
    "story": "Limoges ontstond als de Romeinse nederzetting Augustoritum aan een belangrijke route door het dal van de Vienne. De historische stad groeide rond twee oude centra: de wijk Château, verbonden met het voormalige kasteel van de burggraven en het handelsleven, en de bisschoppelijke Cité rond de kathedraal Saint-Étienne. De bouw van de kathedraal begon in de dertiende eeuw en verliep in verschillende fasen. Rond Place de la Motte en de wijk Boucherie zijn straten, markten en sporen van de ambachtsstad bewaard gebleven. Limoges werd internationaal beroemd door zijn ambachten: emailkunst heeft er een lange geschiedenis en de ontdekking van kaolien in 1768 maakte de productie van fijn porselein mogelijk. In de negentiende eeuw groeiden de fabrieken en werd Limoges-porselein een wereldwijde naam. Sinds 2008 draagt de stad het label Ville d’art et d’histoire, dat haar architectuur, landschap en levende ambachtstradities onder de aandacht brengt."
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
