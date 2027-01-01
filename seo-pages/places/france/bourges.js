import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/bourges'
const DESTINATION_ID='fr-bourges'
const CENTER={"lat":"47.0810","lon":"2.3988","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Cathedrale_Bourges.JPG?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Cathedrale_Bourges.JPG","author":"KoS","license":"Public Domain","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/","width":3008,"height":2000}
const REGION_PATH='/places/france/centre-val-de-loire'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Bourges","Bourges, France","Bourges, Cher","Bourges, Centre-Val de Loire"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Centre-Val de Loire",
    "country": "Francie",
    "title": "Bourges – gotická katedrála a palác obchodníka Jacquese Cœura | Europe Explorer",
    "description": "Objevte katedrálu Saint-Étienne zapsanou na seznamu UNESCO, palác Jacquese Cœura a historické srdce kraje Berry.",
    "kicker": "Město, kde se gotika potkává s obchodním bohatstvím",
    "lead": "Bourges vyrůstalo jako starověké Avaricum a ve středověku se stalo jedním z nejvýznamnějších měst královské Francie.",
    "support": "Mapa se otevře u katedrály v historickém centru; další body odpovídají aktuálnímu geografickému pokrytí Europe Exploreru.",
    "cta": "Prozkoumat Bourges na mapě",
    "storyTitle": "Katedrála, královský dvůr a obchodník",
    "story": "Bourges navazuje na galské Avaricum, které Caesar popsal jako významné oppidum kmene Biturigů. Po římském dobytí se město stalo správním centrem provincie Aquitania a jeho poloha v srdci Berry mu zajistila dlouhodobý význam. Katedrála Saint-Étienne se začala stavět kolem roku 1195 a její pětilodní prostor bez příčné lodi patří k nejodvážnějším řešením francouzské gotiky. Soubor sochařské výzdoby a vitráží se zachoval mimořádně celistvě; UNESCO katedrálu zapsalo na seznam světového dědictví v roce 1992. Ve 14. a 15. století se Bourges stalo významným politickým centrem: za stoleté války zde sídlil Karel VII. a obchodník Jacques Cœur vybudoval rozsáhlou obchodní síť. Jeho palác z let 1443–1451 patří k vrcholům pozdně gotické světské architektury. Staré ulice, hrázděné domy a zahrady v bývalých příkopech dodnes připomínají bohatství města.",
    "factLabel": "Věděli jste?",
    "fact": "Katedrála v Bourges nemá příčnou loď; právě tato neobvyklá dispozice vytváří mimořádně souvislý vnitřní prostor.",
    "imageAlt": "Katedrála Saint-Étienne v Bourges, gotická dominanta historického centra",
    "back": "Zpět do Centre-Val de Loire"
  },
  "de": {
    "locale": "de_DE",
    "region": "Centre-Val de Loire",
    "country": "Frankreich",
    "title": "Bourges – gotische Kathedrale und der Palast des Kaufmanns Jacques Cœur | Europe Explorer",
    "description": "Entdecken Sie die UNESCO-Kathedrale Saint-Étienne, den Palast von Jacques Cœur und das historische Zentrum des Berry.",
    "kicker": "Wo Gotik auf kaufmännischen Reichtum trifft",
    "lead": "Bourges ging aus dem antiken Avaricum hervor und wurde im Mittelalter zu einer der bedeutendsten Städte des Königreichs Frankreich.",
    "support": "Die Karte öffnet sich an der Kathedrale im historischen Zentrum; weitere Punkte spiegeln die aktuelle geografische Abdeckung von Europe Explorer wider.",
    "cta": "Bourges auf der Karte entdecken",
    "storyTitle": "Kathedrale, Königshof und ein großer Kaufmann",
    "story": "Bourges geht auf das gallische Avaricum zurück, das Caesar als bedeutendes Oppidum der Biturigen beschrieb. Nach der römischen Eroberung wurde die Stadt zum Verwaltungszentrum der Provinz Aquitania; ihre Lage im Herzen des Berry sicherte ihr langfristige Bedeutung. Der Bau der Kathedrale Saint-Étienne begann um 1195. Ihr fünfschiffiger Raum ohne Querschiff gehört zu den kühnsten Lösungen der französischen Gotik. Skulpturen und Glasfenster sind außergewöhnlich geschlossen erhalten; 1992 nahm die UNESCO die Kathedrale in die Welterbeliste auf. Im 14. und 15. Jahrhundert wurde Bourges zu einem politischen Zentrum: Während des Hundertjährigen Krieges residierte hier Karl VII., und der Kaufmann Jacques Cœur baute ein weitreichendes Handelsnetz auf. Sein zwischen 1443 und 1451 errichteter Palast zählt zu den Höhepunkten spätgotischer Profanarchitektur. Alte Gassen, Fachwerkhäuser und Gärten in den früheren Stadtgräben erzählen bis heute vom Wohlstand der Stadt.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Kathedrale von Bourges besitzt kein Querschiff – dadurch wirkt ihr Innenraum ungewöhnlich geschlossen und weit.",
    "imageAlt": "Die Kathedrale Saint-Étienne in Bourges, gotisches Wahrzeichen der Altstadt",
    "back": "Zurück nach Centre-Val de Loire"
  },
  "en": {
    "locale": "en_GB",
    "region": "Centre-Val de Loire",
    "country": "France",
    "title": "Bourges – a Gothic cathedral and the merchant prince Jacques Cœur | Europe Explorer",
    "description": "Discover UNESCO-listed Saint-Étienne Cathedral, the palace of Jacques Cœur and the historic heart of Berry.",
    "kicker": "Where Gothic architecture meets mercantile ambition",
    "lead": "Bourges grew from ancient Avaricum and became one of the most influential cities in the medieval French kingdom.",
    "support": "The map opens beside the cathedral in the historic centre; nearby points reflect Europe Explorer’s current geographic coverage.",
    "cta": "Explore Bourges on the map",
    "storyTitle": "A cathedral, a royal court and a merchant’s fortune",
    "story": "Bourges traces its origins to Avaricum, the major oppidum of the Bituriges described by Julius Caesar. After the Roman conquest it became an administrative centre of Aquitania, and its position in the heart of Berry gave it lasting importance. Work on Saint-Étienne Cathedral began around 1195. Its five-aisled interior, built without a transept, is one of the boldest solutions in French Gothic architecture. The sculptures and stained glass survive as an unusually coherent ensemble, recognised by UNESCO in 1992. During the fourteenth and fifteenth centuries Bourges became a centre of royal power: Charles VII held court here during the Hundred Years’ War, while the merchant Jacques Cœur developed a trading network that reached across the Mediterranean. His palace, built between 1443 and 1451, is a masterpiece of late Gothic civic architecture. The old streets, timber-framed houses and gardens laid out in former defensive ditches still reveal the city’s historic prosperity.",
    "factLabel": "Did you know?",
    "fact": "Bourges Cathedral has no transept, creating an unusually uninterrupted interior space for a building of its scale.",
    "imageAlt": "Saint-Étienne Cathedral in Bourges, the Gothic landmark above the historic centre",
    "back": "Back to Centre-Val de Loire"
  },
  "es": {
    "locale": "es_ES",
    "region": "Centre-Val de Loire",
    "country": "Francia",
    "title": "Bourges – catedral gótica y palacio del mercader Jacques Cœur | Europe Explorer",
    "description": "Descubre la catedral de Saint-Étienne, Patrimonio Mundial de la UNESCO, el palacio de Jacques Cœur y el centro histórico del Berry.",
    "kicker": "Donde el gótico se encuentra con la riqueza comercial",
    "lead": "Bourges nació de la antigua Avaricum y llegó a ser una de las ciudades más influyentes de la Francia medieval.",
    "support": "El mapa se abre junto a la catedral en el centro histórico; los demás puntos reflejan la cobertura geográfica actual de Europe Explorer.",
    "cta": "Explorar Bourges en el mapa",
    "storyTitle": "Una catedral, una corte real y un gran comerciante",
    "story": "Bourges tiene su origen en Avaricum, el importante oppidum de los bituriges que describió Julio César. Tras la conquista romana se convirtió en centro administrativo de Aquitania, y su posición en el corazón del Berry le aseguró una importancia duradera. Las obras de la catedral de Saint-Étienne comenzaron hacia 1195. Su espacio de cinco naves sin transepto constituye una de las soluciones más audaces del gótico francés. La escultura y las vidrieras forman un conjunto excepcionalmente bien conservado, reconocido por la UNESCO en 1992. En los siglos XIV y XV, Bourges fue un centro del poder real: Carlos VII estableció aquí su corte durante la guerra de los Cien Años y el comerciante Jacques Cœur creó una extensa red de intercambios por el Mediterráneo. Su palacio, construido entre 1443 y 1451, es una obra maestra de la arquitectura civil gótica tardía. Las calles antiguas, las casas con entramado de madera y los jardines en los antiguos fosos aún evocan la prosperidad de la ciudad.",
    "factLabel": "¿Sabías que…?",
    "fact": "La catedral de Bourges no tiene transepto, lo que crea un interior excepcionalmente continuo para un edificio de estas dimensiones.",
    "imageAlt": "La catedral de Saint-Étienne de Bourges, emblema gótico del centro histórico",
    "back": "Volver a Centre-Val de Loire"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Centre-Val de Loire",
    "country": "France",
    "title": "Bourges – cathédrale gothique et palais du marchand Jacques Cœur | Europe Explorer",
    "description": "Découvrez la cathédrale Saint-Étienne classée à l’UNESCO, le palais de Jacques Cœur et le cœur historique du Berry.",
    "kicker": "Quand le gothique rencontre l’ambition marchande",
    "lead": "Bourges est née de l’antique Avaricum et devient l’une des villes les plus influentes du royaume de France au Moyen Âge.",
    "support": "La carte s’ouvre près de la cathédrale, dans le centre historique ; les autres points reflètent la couverture géographique actuelle d’Europe Explorer.",
    "cta": "Explorer Bourges sur la carte",
    "storyTitle": "Une cathédrale, une cour royale et un grand marchand",
    "story": "Bourges trouve son origine dans Avaricum, l’oppidum majeur des Bituriges décrit par Jules César. Après la conquête romaine, la ville devient un centre administratif de l’Aquitaine ; sa position au cœur du Berry lui assure une importance durable. La construction de la cathédrale Saint-Étienne commence vers 1195. Son espace à cinq nefs, dépourvu de transept, constitue l’une des solutions les plus audacieuses du gothique français. Les sculptures et les vitraux forment un ensemble remarquablement cohérent, inscrit au patrimoine mondial de l’UNESCO en 1992. Aux XIVe et XVe siècles, Bourges devient un centre du pouvoir royal : Charles VII y tient sa cour pendant la guerre de Cent Ans et le marchand Jacques Cœur développe un vaste réseau commercial méditerranéen. Son palais, édifié entre 1443 et 1451, compte parmi les chefs-d’œuvre de l’architecture civile gothique tardive. Les ruelles anciennes, les maisons à pans de bois et les jardins aménagés dans les anciens fossés témoignent encore de la prospérité de la ville.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La cathédrale de Bourges ne possède pas de transept, ce qui donne à son intérieur une continuité spatiale remarquable.",
    "imageAlt": "La cathédrale Saint-Étienne de Bourges, monument gothique dominant le centre ancien",
    "back": "Retour au Centre-Val de Loire"
  },
  "it": {
    "locale": "it_IT",
    "region": "Centre-Val de Loire",
    "country": "Francia",
    "title": "Bourges – cattedrale gotica e palazzo del mercante Jacques Cœur | Europe Explorer",
    "description": "Scopri la cattedrale di Saint-Étienne, patrimonio UNESCO, il palazzo di Jacques Cœur e il centro storico del Berry.",
    "kicker": "Dove il gotico incontra la ricchezza dei mercanti",
    "lead": "Bourges nacque dall’antica Avaricum e nel Medioevo divenne una delle città più influenti del regno di Francia.",
    "support": "La mappa si apre accanto alla cattedrale nel centro storico; gli altri punti riflettono l’attuale copertura geografica di Europe Explorer.",
    "cta": "Esplora Bourges sulla mappa",
    "storyTitle": "Una cattedrale, una corte reale e un mercante",
    "story": "Bourges deriva da Avaricum, importante oppidum dei Biturigi descritto da Giulio Cesare. Dopo la conquista romana divenne un centro amministrativo dell’Aquitania e la posizione nel cuore del Berry le garantì un ruolo duraturo. La costruzione della cattedrale di Saint-Étienne iniziò intorno al 1195. Il suo spazio a cinque navate, privo di transetto, è una delle soluzioni più audaci del gotico francese. Sculture e vetrate formano un insieme eccezionalmente coerente, riconosciuto dall’UNESCO nel 1992. Nei secoli XIV e XV Bourges fu un centro del potere reale: durante la guerra dei Cent’anni Carlo VII vi stabilì la corte, mentre il mercante Jacques Cœur costruì una vasta rete commerciale nel Mediterraneo. Il suo palazzo, realizzato tra il 1443 e il 1451, è un capolavoro dell’architettura civile tardogotica. Le strade antiche, le case a graticcio e i giardini ricavati dagli ex fossati raccontano ancora la prosperità della città.",
    "factLabel": "Lo sapevi?",
    "fact": "La cattedrale di Bourges non ha transetto: questa scelta crea uno spazio interno insolitamente continuo.",
    "imageAlt": "La cattedrale di Saint-Étienne a Bourges, simbolo gotico del centro storico",
    "back": "Torna al Centre-Val de Loire"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Centre-Val de Loire",
    "country": "Frankrijk",
    "title": "Bourges – gotische kathedraal en het paleis van koopman Jacques Cœur | Europe Explorer",
    "description": "Ontdek de UNESCO-kathedraal Saint-Étienne, het paleis van Jacques Cœur en het historische hart van Berry.",
    "kicker": "Waar gotiek en handelsambitie samenkomen",
    "lead": "Bourges groeide uit het antieke Avaricum en werd in de middeleeuwen een van de invloedrijkste steden van het Franse koninkrijk.",
    "support": "De kaart opent bij de kathedraal in het historische centrum; andere punten weerspiegelen de huidige geografische dekking van Europe Explorer.",
    "cta": "Ontdek Bourges op de kaart",
    "storyTitle": "Een kathedraal, een koninklijk hof en een koopman",
    "story": "Bourges gaat terug op Avaricum, het belangrijke oppidum van de Bituriges dat Julius Caesar beschreef. Na de Romeinse verovering werd de stad een bestuurlijk centrum van Aquitania; haar ligging in het hart van Berry gaf haar blijvende betekenis. De bouw van de kathedraal Saint-Étienne begon rond 1195. Het interieur met vijf beuken en zonder dwarsbeuk behoort tot de meest gedurfde oplossingen van de Franse gotiek. Beeldhouwwerk en glas-in-loodramen vormen een uitzonderlijk samenhangend geheel, dat UNESCO in 1992 op de Werelderfgoedlijst plaatste. In de veertiende en vijftiende eeuw werd Bourges een centrum van koninklijke macht: tijdens de Honderdjarige Oorlog hield Karel VII hier hof en koopman Jacques Cœur bouwde een handelsnetwerk rond de Middellandse Zee op. Zijn paleis uit 1443–1451 is een meesterwerk van laatgotische burgerlijke architectuur. Oude straten, vakwerkhuizen en tuinen in voormalige verdedigingsgrachten herinneren nog aan de welvaart van de stad.",
    "factLabel": "Wist je dat?",
    "fact": "De kathedraal van Bourges heeft geen dwarsbeuk, waardoor het interieur uitzonderlijk doorlopend aanvoelt.",
    "imageAlt": "De kathedraal Saint-Étienne in Bourges, gotisch herkenningspunt van de oude stad",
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
