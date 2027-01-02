import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/le-puy-en-velay'
const DESTINATION_ID='fr-le-puy-en-velay'
const CENTER={lat:'45.0433',lon:'3.8858',zoom:'16'}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Cath%C3%A9drale%20Notre-Dame-de-l%27Annonciation%2C%20Le%20Puy%20en%20Velay.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale%20Notre-Dame-de-l%27Annonciation%2C%20Le%20Puy%20en%20Velay.jpg","author":"Clément Bardot","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":5251,"height":3493}
const REGION_PATH='/places/france/auvergne-rhone-alpes'
const COUNTRY_PATH='/places/france'
const ALIASES=["Le Puy-en-Velay","Le Puy-en-Velay, France","Le Puy, Haute-Loire","Le Puy-en-Velay, Auvergne-Rhône-Alpes"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Francie",
    "title": "Le Puy-en-Velay – románská katedrála na sopečném kopci | Europe Explorer",
    "description": "Le Puy-en-Velay se rozkládá v sopečné kotlině Haute-Loire, kde se nad střechami zvedají skalní věže a románská katedrála. Město je významným výchozím bodem Svatojakubské cesty a jeho historické jádro propojuje poutní tradici s neobvyklou krajinou.",
    "kicker": "Poutní město mezi sopečnými skalami a cestami do Santiaga",
    "lead": "Le Puy-en-Velay se rozkládá v sopečné kotlině Haute-Loire, kde se nad střechami zvedají skalní věže a románská katedrála. Město je významným výchozím bodem Svatojakubské cesty a jeho historické jádro propojuje poutní tradici s neobvyklou krajinou.",
    "support": "Mapa vás provede od katedrály Notre-Dame a jejího kláštera přes staré uličky k sopečné skále Saint-Michel d’Aiguilhe a vyhlídkám na město.",
    "cta": "Prozkoumat na mapě Le Puy-en-Velay",
    "factLabel": "Věděli jste?",
    "fact": "Katedrála Notre-Dame je od roku 1998 součástí světového dědictví UNESCO jako součást francouzských tras do Santiaga de Compostela.",
    "storyTitle": "Na cestě do Santiaga pod sopečnými skalami",
    "imageAlt": "Notre-Dame Cathedral of Le Puy-en-Velay",
    "story": "Le Puy-en-Velay vyrostlo na svazích Mont Anis v krajině utvářené dávnou sopečnou činností. Katedrála Notre-Dame byla budována převážně v 11. a 12. století a její neobvyklé umístění řeší prudký svah soustavou teras a monumentálním schodištěm. Roku 1998 byla zapsána na seznam světového dědictví UNESCO jako součást francouzských úseků Svatojakubské cesty. Katedrální klášter patří k významným románským souborům a uchovává bohatě zdobené hlavice i středověké malby. Nedaleko se zvedá čedičová skála Saint-Michel d’Aiguilhe s kaplí založenou v 10. století na vrcholu osamoceného sopečného útvaru. Nad městem stojí také kovová socha Notre-Dame de France, odlitá z kovu 213 ukořistěných děl a slavnostně otevřená roku 1860; v letech 2026–2028 je uzavřena kvůli obnově.",
    "back": "Zpět do Auvergne-Rhône-Alpes"
  },
  "de": {
    "locale": "de_DE",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankreich",
    "title": "Le Puy-en-Velay – romanische Kathedrale auf einem Vulkanhügel | Europe Explorer",
    "description": "Le Puy-en-Velay liegt in einem vulkanisch geprägten Becken der Haute-Loire. Über den Dächern erheben sich Felsnadeln und eine romanische Kathedrale. Die Stadt ist ein bedeutender Ausgangspunkt des Jakobswegs; ihre Altstadt verbindet Pilgertradition mit einer ungewöhnlichen Landschaft.",
    "kicker": "Pilgerstadt zwischen Vulkankegeln und dem Jakobsweg",
    "lead": "Le Puy-en-Velay liegt in einem vulkanisch geprägten Becken der Haute-Loire. Über den Dächern erheben sich Felsnadeln und eine romanische Kathedrale. Die Stadt ist ein bedeutender Ausgangspunkt des Jakobswegs; ihre Altstadt verbindet Pilgertradition mit einer ungewöhnlichen Landschaft.",
    "support": "Die Karte führt von der Kathedrale Notre-Dame und ihrem Kreuzgang durch die Altstadt zum Vulkankegel Saint-Michel d’Aiguilhe und zu den Aussichtspunkten über der Stadt.",
    "cta": "Auf der Karte entdecken Le Puy-en-Velay",
    "factLabel": "Schon gewusst?",
    "fact": "Die Kathedrale Notre-Dame gehört seit 1998 zum UNESCO-Welterbe der französischen Jakobswege nach Santiago de Compostela.",
    "storyTitle": "Am Jakobsweg zwischen vulkanischen Felsen",
    "imageAlt": "Notre-Dame Cathedral of Le Puy-en-Velay",
    "story": "Le Puy-en-Velay entstand an den Hängen des Mont Anis in einer Landschaft, die von uralter vulkanischer Aktivität geprägt ist. Die Kathedrale Notre-Dame wurde vor allem im 11. und 12. Jahrhundert errichtet. Ihre ungewöhnliche Lage am steilen Hang wird durch Terrassen und eine monumentale Treppenanlage erschlossen. 1998 wurde sie als Teil der französischen Jakobswege in die UNESCO-Welterbeliste aufgenommen. Der Kreuzgang zählt zu den bedeutenden romanischen Ensembles und bewahrt reich verzierte Kapitelle und mittelalterliche Malereien. In der Nähe erhebt sich der Basaltfelsen Saint-Michel d’Aiguilhe mit einer Kapelle, die im 10. Jahrhundert auf dem isolierten Vulkanschlot gegründet wurde. Über der Stadt steht außerdem die gusseiserne Statue Notre-Dame de France, die aus dem Metall.",
    "back": "Zurück nach Auvergne-Rhône-Alpes"
  },
  "en": {
    "locale": "en_GB",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Le Puy-en-Velay – a Romanesque cathedral above a volcanic town | Europe Explorer",
    "description": "Le Puy-en-Velay lies in a volcanic basin in the Haute-Loire, where rocky pinnacles rise above the rooftops and a Romanesque cathedral. It is an important starting point on the Way of St James, and its historic centre links pilgrimage traditions with a remarkable landscape.",
    "kicker": "A pilgrimage town among volcanic pinnacles and the Camino",
    "lead": "Le Puy-en-Velay lies in a volcanic basin in the Haute-Loire, where rocky pinnacles rise above the rooftops and a Romanesque cathedral. It is an important starting point on the Way of St James, and its historic centre links pilgrimage traditions with a remarkable landscape.",
    "support": "The map guides you from Notre-Dame Cathedral and its cloister through the old streets to the volcanic rock of Saint-Michel d’Aiguilhe and viewpoints above the town.",
    "cta": "Explore on the map Le Puy-en-Velay",
    "factLabel": "Did you know?",
    "fact": "Notre-Dame Cathedral has been part of the UNESCO World Heritage listing for the Routes of Santiago de Compostela in France since 1998.",
    "storyTitle": "On the road to Santiago beneath volcanic rocks",
    "imageAlt": "Notre-Dame Cathedral of Le Puy-en-Velay",
    "story": "Le Puy-en-Velay grew on the slopes of Mont Anis in a landscape shaped by ancient volcanic activity. Notre-Dame Cathedral was built mainly during the eleventh and twelfth centuries, and its unusual position on a steep slope is reached by terraces and a monumental staircase. In 1998 it became part of the UNESCO World Heritage listing for the Routes of Santiago de Compostela in France. The cathedral cloister is a major Romanesque ensemble, with carved capitals and medieval paintings. Nearby, the basalt pinnacle of Saint-Michel d’Aiguilhe carries a chapel founded in the tenth century on an isolated volcanic plug. Above the town stands the cast-iron statue of Notre-Dame de France, made from metal from 213 captured cannons and inaugurated in 1860; it is closed for restoration from.",
    "back": "Back to Auvergne-Rhône-Alpes"
  },
  "es": {
    "locale": "es_ES",
    "region": "Auvernia-Ródano-Alpes",
    "country": "Francia",
    "title": "Le Puy-en-Velay – catedral románica sobre una ciudad volcánica | Europe Explorer",
    "description": "Le Puy-en-Velay se extiende por una cuenca volcánica de la Haute-Loire, donde agujas de roca y una catedral románica dominan los tejados. Es un importante punto de partida del Camino de Santiago y su casco histórico une la tradición peregrina con un paisaje singular.",
    "kicker": "Ciudad de peregrinación entre rocas volcánicas y el Camino",
    "lead": "Le Puy-en-Velay se extiende por una cuenca volcánica de la Haute-Loire, donde agujas de roca y una catedral románica dominan los tejados. Es un importante punto de partida del Camino de Santiago y su casco histórico une la tradición peregrina con un paisaje singular.",
    "support": "El mapa guía desde la catedral de Notre-Dame y su claustro por las calles antiguas hasta la roca volcánica de Saint-Michel d’Aiguilhe y los miradores de la ciudad.",
    "cta": "Explorar en el mapa Le Puy-en-Velay",
    "factLabel": "¿Sabías que?",
    "fact": "La catedral de Notre-Dame forma parte desde 1998 del Patrimonio Mundial de la UNESCO de los Caminos de Santiago en Francia.",
    "storyTitle": "En el camino a Santiago entre rocas volcánicas",
    "imageAlt": "Notre-Dame Cathedral of Le Puy-en-Velay",
    "story": "Le Puy-en-Velay creció en las laderas del Mont Anis, en un paisaje modelado por una antigua actividad volcánica. La catedral de Notre-Dame se construyó principalmente durante los siglos XI y XII; su emplazamiento en una pendiente pronunciada se resuelve mediante terrazas y una escalinata monumental. En 1998 fue incluida en el Patrimonio Mundial de la UNESCO como parte de los Caminos de Santiago en Francia. El claustro catedralicio es uno de los conjuntos románicos destacados, con capiteles esculpidos y pinturas medievales. Cerca se alza el pináculo basáltico de Saint-Michel d’Aiguilhe, coronado por una capilla fundada en el siglo X sobre un antiguo cuello volcánico. Sobre la ciudad domina también la estatua de hierro fundido de Notre-Dame de France, inaugurada en 1860 y realizada.",
    "back": "Volver a Auvernia-Ródano-Alpes"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Le Puy-en-Velay – cathédrale romane sur une ville volcanique | Europe Explorer",
    "description": "Le Puy-en-Velay s’étend dans un bassin volcanique de la Haute-Loire, où des pitons rocheux et une cathédrale romane dominent les toits. La ville est un point de départ majeur du chemin de Compostelle ; son centre ancien associe traditions de pèlerinage et paysage singulier.",
    "kicker": "Une cité de pèlerinage entre pitons volcaniques et chemin de Compostelle",
    "lead": "Le Puy-en-Velay s’étend dans un bassin volcanique de la Haute-Loire, où des pitons rocheux et une cathédrale romane dominent les toits. La ville est un point de départ majeur du chemin de Compostelle ; son centre ancien associe traditions de pèlerinage et paysage singulier.",
    "support": "La carte conduit de la cathédrale Notre-Dame et de son cloître aux ruelles anciennes, puis au rocher volcanique de Saint-Michel d’Aiguilhe et aux belvédères.",
    "cta": "Explorer sur la carte Le Puy-en-Velay",
    "factLabel": "Le saviez-vous ?",
    "fact": "La cathédrale Notre-Dame est inscrite depuis 1998 au patrimoine mondial de l’UNESCO au titre des chemins de Saint-Jacques en France.",
    "storyTitle": "Sur la route de Compostelle au pied des rochers volcaniques",
    "imageAlt": "Notre-Dame Cathedral of Le Puy-en-Velay",
    "story": "Le Puy-en-Velay s’est développé sur les pentes du mont Anis, dans un paysage façonné par une ancienne activité volcanique. La cathédrale Notre-Dame fut construite principalement aux XIe et XIIe siècles ; son implantation sur une forte pente est desservie par des terrasses et un escalier monumental. En 1998, elle a rejoint le patrimoine mondial de l’UNESCO au titre des chemins de Saint-Jacques-de-Compostelle en France. Le cloître cathédral compte parmi les grands ensembles romans et conserve des chapiteaux sculptés et des peintures médiévales. À proximité, le piton basaltique de Saint-Michel d’Aiguilhe porte une chapelle fondée au Xe siècle sur un ancien neck volcanique. Au-dessus de la ville se dresse aussi la statue en fonte de Notre-Dame de France, inaugurée en 1860 et réalisée.",
    "back": "Retour en Auvergne-Rhône-Alpes"
  },
  "it": {
    "locale": "it_IT",
    "region": "Alvernia-Rodano-Alpi",
    "country": "Francia",
    "title": "Le Puy-en-Velay – cattedrale romanica sopra una città vulcanica | Europe Explorer",
    "description": "Le Puy-en-Velay si estende in un bacino vulcanico dell’Alta Loira, dove guglie rocciose e una cattedrale romanica dominano i tetti. È un importante punto di partenza del Cammino di Santiago e il suo centro storico unisce tradizione del pellegrinaggio e paesaggio insolito.",
    "kicker": "Una città di pellegrinaggio tra guglie vulcaniche e il Cammino",
    "lead": "Le Puy-en-Velay si estende in un bacino vulcanico dell’Alta Loira, dove guglie rocciose e una cattedrale romanica dominano i tetti. È un importante punto di partenza del Cammino di Santiago e il suo centro storico unisce tradizione del pellegrinaggio e paesaggio insolito.",
    "support": "La mappa conduce dalla cattedrale di Notre-Dame e dal chiostro attraverso le vie antiche fino alla roccia vulcanica di Saint-Michel d’Aiguilhe e ai belvedere.",
    "cta": "Esplora sulla mappa Le Puy-en-Velay",
    "factLabel": "Lo sapevi?",
    "fact": "La cattedrale di Notre-Dame fa parte dal 1998 del Patrimonio mondiale UNESCO degli itinerari francesi di Santiago de Compostela.",
    "storyTitle": "Sulla via di Santiago tra rocce vulcaniche",
    "imageAlt": "Notre-Dame Cathedral of Le Puy-en-Velay",
    "story": "Le Puy-en-Velay si sviluppò sulle pendici del Mont Anis, in un paesaggio modellato da un’antica attività vulcanica. La cattedrale di Notre-Dame fu costruita soprattutto tra XI e XII secolo; la sua posizione su un pendio ripido è raggiunta attraverso terrazze e una scalinata monumentale. Nel 1998 è stata inserita nel Patrimonio mondiale UNESCO come parte degli itinerari francesi di Santiago de Compostela. Il chiostro è uno dei più importanti complessi romanici della regione e conserva capitelli scolpiti e pitture medievali. Poco lontano, il pinnacolo basaltico di Saint-Michel d’Aiguilhe ospita una cappella fondata nel X secolo su un antico condotto vulcanico. Sopra la città si erge anche la statua in ghisa di Notre-Dame de France, inaugurata nel 1860 e realizzata con il metallo di.",
    "back": "Torna in Alvernia-Rodano-Alpi"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankrijk",
    "title": "Le Puy-en-Velay – romaanse kathedraal boven een vulkanische stad | Europe Explorer",
    "description": "Le Puy-en-Velay ligt in een vulkanisch bekken in de Haute-Loire, waar rotspieken en een romaanse kathedraal boven de daken uitsteken. De stad is een belangrijk vertrekpunt van de route naar Santiago en verbindt pelgrimstradities met een opvallend landschap.",
    "kicker": "Een pelgrimsstad tussen vulkanische rotsen en de Camino",
    "lead": "Le Puy-en-Velay ligt in een vulkanisch bekken in de Haute-Loire, waar rotspieken en een romaanse kathedraal boven de daken uitsteken. De stad is een belangrijk vertrekpunt van de route naar Santiago en verbindt pelgrimstradities met een opvallend landschap.",
    "support": "De kaart leidt van de Notre-Dame-kathedraal en het klooster door de oude straten naar de vulkanische rots Saint-Michel d’Aiguilhe en de uitzichtpunten.",
    "cta": "Ontdek op de kaart Le Puy-en-Velay",
    "factLabel": "Wist je dat?",
    "fact": "De Notre-Dame-kathedraal maakt sinds 1998 deel uit van de UNESCO-werelderfgoedinschrijving van de Franse routes naar Santiago de Compostela.",
    "storyTitle": "Op weg naar Santiago tussen vulkanische rotsen",
    "imageAlt": "Notre-Dame Cathedral of Le Puy-en-Velay",
    "story": "Le Puy-en-Velay groeide op de hellingen van Mont Anis, in een landschap dat door oude vulkanische activiteit is gevormd. De Notre-Dame-kathedraal werd vooral in de elfde en twaalfde eeuw gebouwd. De bijzondere ligging op een steile helling wordt ontsloten door terrassen en een monumentale trap. In 1998 werd de kathedraal opgenomen in de UNESCO-werelderfgoedlijst als onderdeel van de Franse routes naar Santiago de Compostela. Het klooster is een belangrijk romaans ensemble met gebeeldhouwde kapitelen en middeleeuwse schilderingen. Vlakbij rijst de basaltrots Saint-Michel d’Aiguilhe op, met een kapel die in de tiende eeuw op een vulkanische kegel werd gesticht. Boven de stad staat ook het gietijzeren beeld Notre-Dame de France, in 1860 ingewijd en gemaakt van metaal uit 213.",
    "back": "Terug naar Auvergne-Rhône-Alpes"
  }
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const style="\n@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');\n:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}\n@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}\n@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n"

export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const cityName='Le Puy-en-Velay';const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'image':PHOTO.src,'containedInPlace':{'@type':'AdministrativeArea','name':t.region+', '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':t.region,'addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}]};const breadcrumb='<div class="crumb"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> › <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> › '+esc(cityName)+'</div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} ↗</a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="license">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story"><article><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section><section>${discovery}</section></main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${REGION_PATH}">${esc(t.back)}</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
