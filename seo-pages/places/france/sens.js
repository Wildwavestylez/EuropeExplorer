import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/sens'
const DESTINATION_ID='fr-sens'
const CENTER={"lat":"48.1978","lon":"3.2824","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Sens-FR-89-cath%C3%A9drale-a1.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Sens-FR-89-cath%C3%A9drale-a1.jpg","author":"François GOGLINS","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":5232,"height":3163}
const REGION_PATH='/places/france/bourgogne-franche-comte'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Sens","Sens, France","Sens, Yonne","Sens, Bourgogne-Franche-Comté"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francie",
    "title": "Sens – první velká gotická katedrála a sídlo arcibiskupů | Europe Explorer",
    "description": "Objevte katedrálu Saint-Étienne, Palais synodal a pokladnici, která připomíná význam Sens ve středověké Evropě.",
    "kicker": "Město, odkud se šířila gotika",
    "lead": "Sens se rozvíjelo na řece Yonne a ve středověku patřilo k nejvýznamnějším církevním centrům Francie.",
    "support": "Mapa se otevře v historickém centru; další body odpovídají aktuálnímu geografickému pokrytí Europe Exploreru.",
    "cta": "Prozkoumat Sens na mapě",
    "storyTitle": "Katedrála na prahu gotiky",
    "story": "Katedrála Saint-Étienne v Sens začala vznikat kolem roku 1130 a patří k první generaci velkých gotických staveb. Její široká loď s žebrovými klenbami ukazuje, jak se nový stavební styl teprve formoval. Sens bylo sídlem mocného arcibiskupství, pod které až do roku 1622 spadala i pařížská diecéze. Ve 12. století zde našel útočiště Thomas Becket během konfliktu s anglickým králem Jindřichem II. Vedle katedrály stojí Palais synodal, postavený ve 13. století jako soudní a shromažďovací prostor církevní provincie. Arcibiskupský palác, katedrální pokladnice a zahrada Orangerie doplňují centrum, v němž se po staletí setkávala duchovní, politická a kulturní moc.",
    "factLabel": "Věděli jste?",
    "fact": "Stavba katedrály v Sens začala kolem let 1130–1135, v samých počátcích gotické architektury.",
    "imageAlt": "Západní průčelí katedrály Saint-Étienne v Sens",
    "photoCredit": "Photo: François GOGLINS · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    }
  },
  "de": {
    "locale": "de_DE",
    "region": "Bourgogne-Franche-Comté",
    "country": "Frankreich",
    "title": "Sens – eine der ersten großen gotischen Kathedralen und Erzbischofsstadt | Europe Explorer",
    "description": "Entdecken Sie die Kathedrale Saint-Étienne, den Palais synodal und den Domschatz des mittelalterlichen Sens.",
    "kicker": "Eine Stadt, von der sich die Gotik verbreitete",
    "lead": "Sens entwickelte sich an der Yonne und gehörte im Mittelalter zu den bedeutendsten kirchlichen Zentren Frankreichs.",
    "support": "Die Karte öffnet sich in der historischen Innenstadt; weitere Punkte spiegeln die aktuelle geografische Abdeckung von Europe Explorer wider.",
    "cta": " Sens auf der Karte",
    "storyTitle": "Die Kathedrale am Beginn der Gotik",
    "story": "Der Bau der Kathedrale Saint-Étienne in Sens begann um 1130 und gehört zur ersten Generation großer gotischer Kirchen. Das breite Langhaus mit Kreuzrippengewölben zeigt, wie sich die neue Baukunst entwickelte. Sens war Sitz eines mächtigen Erzbistums, zu dessen Kirchenprovinz bis 1622 auch das Bistum Paris gehörte. Im 12. Jahrhundert fand Thomas Becket während seines Konflikts mit König Heinrich II. hier Zuflucht. Neben der Kathedrale steht der Palais synodal, der im 13. Jahrhundert als Gerichts- und Versammlungsgebäude errichtet wurde. Der erzbischöfliche Palast, der Domschatz und der Orangeriegarten ergänzen das Zentrum.",
    "factLabel": "Schon gewusst?",
    "fact": "Der Bau der Kathedrale von Sens begann um 1130 bis 1135, in der Frühzeit der Gotik.",
    "imageAlt": "Die Westfassade der Kathedrale Saint-Étienne in Sens",
    "photoCredit": "Photo: François GOGLINS · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    }
  },
  "en": {
    "locale": "en_GB",
    "region": "Bourgogne-Franche-Comté",
    "country": "France",
    "title": "Sens – an early Gothic cathedral and a medieval archbishop’s city | Europe Explorer",
    "description": "Discover Saint-Étienne Cathedral, the Synodal Palace and the treasury that reflect Sens’s importance in medieval Europe.",
    "kicker": "A city at the dawn of Gothic architecture",
    "lead": "Sens grew beside the Yonne and became one of France’s leading ecclesiastical centres during the Middle Ages.",
    "support": "The map opens in the historic centre; nearby points reflect Europe Explorer’s current geographic coverage.",
    "cta": "Explore Sens on the map",
    "storyTitle": "The cathedral at the dawn of Gothic architecture",
    "story": "Construction of Saint-Étienne Cathedral in Sens began around 1130, placing it among the first generation of great Gothic buildings. Its broad nave and ribbed vaults reveal a new architectural language still taking shape. Sens was the seat of a powerful archbishopric, whose province included the Diocese of Paris until 1622. In the twelfth century, Thomas Becket found refuge here during his dispute with King Henry II of England. Beside the cathedral stands the Synodal Palace, built in the thirteenth century as a court and assembly hall. The archbishop’s palace, cathedral treasury and Orangerie garden complete a historic centre where religious, political and cultural authority converged.",
    "factLabel": "Did you know?",
    "fact": "Work on Sens Cathedral began around 1130–1135, at the beginning of Gothic architecture.",
    "imageAlt": "The west façade of Saint-Étienne Cathedral in Sens",
    "photoCredit": "Photo: François GOGLINS · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    }
  },
  "es": {
    "locale": "es_ES",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francia",
    "title": "Sens – una de las primeras grandes catedrales góticas y sede arzobispal | Europe Explorer",
    "description": "Descubre la catedral de Saint-Étienne, el Palacio Sinodal y el tesoro medieval de Sens.",
    "kicker": "Una ciudad en los albores del gótico",
    "lead": "Sens creció junto al Yonne y fue uno de los principales centros eclesiásticos de Francia durante la Edad Media.",
    "support": "El mapa se abre en el centro histórico; los demás puntos reflejan la cobertura geográfica actual de Europe Explorer.",
    "cta": "Explorar Sens en el mapa",
    "storyTitle": "La catedral en los albores del gótico",
    "story": "La construcción de la catedral de Saint-Étienne de Sens comenzó hacia 1130 y pertenece a la primera generación de grandes edificios góticos. Su amplia nave y sus bóvedas de crucería muestran cómo se formaba un nuevo lenguaje arquitectónico. Sens fue sede de un poderoso arzobispado cuya provincia incluyó la diócesis de París hasta 1622. En el siglo XII, Thomas Becket encontró refugio aquí durante su conflicto con Enrique II de Inglaterra. Junto a la catedral se encuentra el Palacio Sinodal, construido en el siglo XIII como tribunal y sala de reuniones. El palacio arzobispal, el tesoro catedralicio y el jardín de la Orangerie completan el centro histórico.",
    "factLabel": "¿Sabías que…?",
    "fact": "Las obras de la catedral de Sens comenzaron hacia 1130–1135, en los primeros tiempos del gótico.",
    "imageAlt": "La fachada occidental de la catedral de Saint-Étienne en Sens",
    "photoCredit": "Photo: François GOGLINS · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    }
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bourgogne-Franche-Comté",
    "country": "France",
    "title": "Sens – l’une des premières grandes cathédrales gothiques et cité archiépiscopale | Europe Explorer",
    "description": "Découvrez la cathédrale Saint-Étienne, le palais synodal et le trésor qui témoignent du rôle de Sens dans l’Europe médiévale.",
    "kicker": "Une ville aux débuts de l’architecture gothique",
    "lead": "Sens s’est développée au bord de l’Yonne et devient au Moyen Âge l’un des grands centres religieux de France.",
    "support": "La carte s’ouvre dans le centre historique ; les autres points reflètent la couverture géographique actuelle d’Europe Explorer.",
    "cta": "Explorer Sens sur la carte",
    "storyTitle": "La cathédrale aux débuts du gothique",
    "story": "La construction de la cathédrale Saint-Étienne de Sens commence vers 1130, au sein de la première génération des grandes églises gothiques. Sa nef ample et ses voûtes d’ogives montrent un langage architectural alors en pleine invention. Sens est le siège d’un puissant archevêché dont la province comprend le diocèse de Paris jusqu’en 1622. Au XIIe siècle, Thomas Becket y trouve refuge pendant son conflit avec Henri II. À côté de la cathédrale se dresse le palais synodal, construit au XIIIe siècle comme tribunal et lieu d’assemblée. Le palais archiépiscopal, le trésor et le jardin de l’Orangerie complètent le centre.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La construction de la cathédrale de Sens commence vers 1130–1135, aux débuts du gothique.",
    "imageAlt": "La façade occidentale de la cathédrale Saint-Étienne à Sens",
    "photoCredit": "Photo: François GOGLINS · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    }
  },
  "it": {
    "locale": "it_IT",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francia",
    "title": "Sens – una delle prime grandi cattedrali gotiche e sede arcivescovile | Europe Explorer",
    "description": "Scopri la cattedrale di Saint-Étienne, il Palazzo Sinodale e il tesoro medievale di Sens.",
    "kicker": "Una città agli albori dell’architettura gotica",
    "lead": "Sens si sviluppò lungo la Yonne e nel Medioevo divenne uno dei principali centri ecclesiastici della Francia.",
    "support": "La mappa si apre nel centro storico; gli altri punti riflettono l’attuale copertura geografica di Europe Explorer.",
    "cta": "Esplora Sens sulla mappa",
    "storyTitle": "La cattedrale agli albori del gotico",
    "story": "La costruzione della cattedrale di Saint-Étienne a Sens iniziò intorno al 1130 e appartiene alla prima generazione delle grandi chiese gotiche. La navata ampia e le volte a costoloni mostrano un linguaggio architettonico in evoluzione. Sens fu sede di un potente arcivescovado, la cui provincia comprese la diocesi di Parigi fino al 1622. Nel XII secolo Thomas Becket trovò qui rifugio durante il conflitto con Enrico II. Accanto alla cattedrale sorge il Palazzo Sinodale, costruito nel XIII secolo come tribunale e sala di assemblea. Il palazzo arcivescovile, il tesoro e il giardino dell’Orangerie completano il centro.",
    "factLabel": "Lo sapevi?",
    "fact": "La costruzione della cattedrale di Sens iniziò intorno al 1130–1135, agli albori del gotico.",
    "imageAlt": "La facciata occidentale della cattedrale di Saint-Étienne a Sens",
    "photoCredit": "Photo: François GOGLINS · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    }
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Bourgogne-Franche-Comté",
    "country": "Frankrijk",
    "title": "Sens – een van de eerste grote gotische kathedralen en een aartsbisschopsstad | Europe Explorer",
    "description": "Ontdek de kathedraal Saint-Étienne, het Synodaal Paleis en de middeleeuwse kerkschat van Sens.",
    "kicker": "Een stad aan het begin van de gotiek",
    "lead": "Sens groeide aan de Yonne en werd in de middeleeuwen een van de belangrijkste kerkelijke centra van Frankrijk.",
    "support": "De kaart opent in het historische centrum; andere punten weerspiegelen de huidige geografische dekking van Europe Explorer.",
    "cta": "Ontdek Sens op de kaart",
    "storyTitle": "De kathedraal aan het begin van de gotiek",
    "story": "De bouw van de kathedraal Saint-Étienne in Sens begon rond 1130 en behoort tot de eerste generatie grote gotische kerken. Het brede schip en de kruisribgewelven tonen hoe een nieuwe bouwstijl zich ontwikkelde. Sens was de zetel van een machtig aartsbisdom, waarvan het kerkelijke gebied tot 1622 ook het bisdom Parijs omvatte. In de twaalfde eeuw vond Thomas Becket hier onderdak tijdens zijn conflict met Hendrik II. Naast de kathedraal staat het Synodaal Paleis, dat in de dertiende eeuw als rechtbank en vergaderzaal werd gebouwd. Het aartsbisschoppelijk paleis, de kerkschat en de Orangerietuin maken het centrum compleet.",
    "factLabel": "Wist je dat?",
    "fact": "De bouw van de kathedraal van Sens begon rond 1130–1135, aan het begin van de gotische architectuur.",
    "imageAlt": "De westgevel van de kathedraal Saint-Étienne in Sens",
    "photoCredit": "Photo: François GOGLINS · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    }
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
