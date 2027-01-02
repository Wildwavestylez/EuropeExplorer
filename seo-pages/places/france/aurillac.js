import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG="/places/france/aurillac"
const DESTINATION_ID="fr-aurillac"
const CENTER={"lat":"44.9285294","lon":"2.4441143","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
// Wikimedia Commons attribution verified: Michel Ambiehl, CC BY-SA 4.0.
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Ch%C3%A2teau_Saint-%C3%89tienne.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Saint-%C3%89tienne.jpg","author":"Michel Ambiehl","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":4160,"height":2340}
const REGION_PATH="/places/france/auvergne-rhone-alpes"
const COUNTRY_PATH="/places/france"
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Aurillac","Aurillac, France","Aurillac, Cantal","Aurillac, Auvergne","Aurillac, Auvergne-Rhône-Alpes"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Francie",
    "title": "Aurillac – město svatého Gérauda a deštníkářského řemesla | Europe Explorer",
    "description": "Objevte Aurillac, historické hlavní město Cantal pod sopečnými vrcholy Auvergne, spojené s benediktinským opatstvím, papežem Silvestrem II. a výrobou deštníků.",
    "kicker": "Město opatství, horských krajin a deštníkářů",
    "lead": "Aurillac vyrostlo kolem benediktinského opatství v podhůří Cantal a dodnes spojuje středověké dědictví, příběh učence Gerberta i živou tradici výroby deštníků.",
    "support": "Mapa vás provede čtvrtí Saint-Géraud, historickým centrem, Place du Square a kolem hradu Saint-Étienne s výhledem na město.",
    "cta": "Prozkoumat Aurillac na mapě",
    "storyTitle": "Od opatství svatého Gérauda k městu deštníků",
    "factLabel": "Věděli jste?",
    "fact": "Gerbert d’Aurillac studoval v opatství svatého Gérauda a roku 999 se stal papežem Silvestrem II., prvním papežem francouzského původu.",
    "imageAlt": "Hrad Saint-Étienne nad historickým městem Aurillac",
    "back": "Zpět do Auvergne-Rhône-Alpes",
    "story": "Aurillac se utvářelo kolem benediktinského opatství, které založil hrabě Géraud přibližně roku 900. Klášterní škola získala věhlas díky Gerbertovi, jenž zde studoval a později se stal papežem Silvestrem II. – roku 999 prvním papežem francouzského původu. Středověké jádro dodnes připomíná čtvrť Saint-Géraud s románským kostelem a bývalým klášterním špitálem z 12. století; nedaleko stojí Maison Consulaire ze 14. století. Nad městem se zvedá hrad Saint-Étienne, jehož opevněné počátky sahají do 9. století. Středověký donjon je nejvýraznější dochovanou stopou starého sídla, zatímco dnešní zámecká budova vznikla po požáru roku 1868. Aurillac se roku 1790 stalo definitivním správním centrem departementu Cantal. V 19. století město proslavila také výroba deštníků: první dílnu otevřel Alexandre Périer roku 1844 a místní výrobci později zásobovali zákazníky po celé Francii i za jejími hranicemi."
  },
  "de": {
    "locale": "de_DE",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankreich",
    "title": "Aurillac – Stadt des heiligen Géraud und der Schirmmacher | Europe Explorer",
    "description": "Entdecken Sie Aurillac, die historische Hauptstadt des Cantal am Fuß der Vulkane der Auvergne, geprägt von einer Benediktinerabtei, Papst Silvester II. und der Schirmherstellung.",
    "kicker": "Eine Stadt der Abtei, der Vulkanlandschaften und der Schirmmacher",
    "lead": "Aurillac entstand rund um eine Benediktinerabtei am Rand des Cantal-Gebirges. Bis heute verbinden sich hier mittelalterliches Erbe, die Geschichte des Gelehrten Gerbert und eine lebendige Tradition der Schirmherstellung.",
    "support": "Die Karte führt durch das Viertel Saint-Géraud, die Altstadt und über den Place du Square bis zum Château Saint-Étienne mit seinem Blick über die Stadt.",
    "cta": "Aurillac auf der Karte entdecken",
    "storyTitle": "Von der Abtei des heiligen Géraud zur Stadt der Schirme",
    "factLabel": "Schon gewusst?",
    "fact": "Gerbert d’Aurillac studierte in der Abtei Saint-Géraud und wurde 999 als Silvester II. Papst – der erste Papst französischer Herkunft.",
    "imageAlt": "Das Château Saint-Étienne über der Altstadt von Aurillac",
    "back": "Zurück nach Auvergne-Rhône-Alpes",
    "story": "Aurillac entwickelte sich rund um die Benediktinerabtei, die Graf Géraud um 900 gründete. Die Klosterschule wurde durch Gerbert bekannt, der dort studierte und später als Silvester II. Papst wurde – 999 als erster Papst französischer Herkunft. Das mittelalterliche Erbe ist im Viertel Saint-Géraud mit der romanischen Abteikirche und dem ehemaligen Abtsspital aus dem 12. Jahrhundert noch sichtbar; unweit davon steht das Maison Consulaire aus dem 14. Jahrhundert. Über der Stadt erhebt sich das Château Saint-Étienne, dessen befestigte Anfänge bis ins 9. Jahrhundert zurückreichen. Der mittelalterliche Bergfried ist das markanteste erhaltene Zeugnis der frühen Anlage, während das heutige Schloss nach einem Brand von 1868 neu errichtet wurde. 1790 wurde Aurillac endgültig Verwaltungssitz des Départements Cantal. Im 19. Jahrhundert prägte auch die Schirmherstellung die Stadt: Alexandre Périer eröffnete 1844 seine erste Werkstatt, und die örtlichen Hersteller belieferten später Kunden in ganz Frankreich und darüber hinaus."
  },
  "en": {
    "locale": "en_GB",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Aurillac – the town of Saint Géraud and umbrella makers | Europe Explorer",
    "description": "Discover Aurillac, the historic capital of Cantal beneath the volcanic heights of Auvergne, shaped by a Benedictine abbey, Pope Sylvester II and umbrella making.",
    "kicker": "A town of abbey heritage, volcanic landscapes and umbrellas",
    "lead": "Aurillac grew around a Benedictine abbey on the edge of the Cantal mountains. Its medieval heritage, the story of scholar Gerbert and a distinctive umbrella-making tradition still shape the town.",
    "support": "The map guides you through the Saint-Géraud quarter and historic centre, around Place du Square and up to Château Saint-Étienne above the town.",
    "cta": "Explore Aurillac on the map",
    "storyTitle": "From the abbey of Saint Géraud to the town of umbrellas",
    "factLabel": "Did you know?",
    "fact": "Gerbert of Aurillac studied at the abbey of Saint-Géraud and became Pope Sylvester II in 999, the first pope of French origin.",
    "imageAlt": "Château Saint-Étienne overlooking the historic town of Aurillac",
    "back": "Back to Auvergne-Rhône-Alpes",
    "story": "Aurillac took shape around the Benedictine abbey founded by Count Géraud around 900. Its monastic school became renowned through Gerbert, who studied there before becoming Pope Sylvester II in 999, the first pope of French origin. The medieval quarter of Saint-Géraud still preserves the abbey church and the former abbey hospital, whose Romanesque façade dates from the twelfth century; nearby stands the fourteenth-century Maison Consulaire. Above the town rises Château Saint-Étienne, a fortified site dating back to the ninth century. Its medieval keep is the clearest surviving trace of the early stronghold, while the present château was rebuilt after a fire in 1868. Aurillac became the permanent administrative capital of the Cantal department in 1790. The town also developed a distinctive umbrella industry during the nineteenth century: Alexandre Périer opened a workshop here in 1844, and local makers later supplied customers across France and beyond. These layers of monastic learning, mountain-town life and craft industry give Aurillac its particular character."
  },
  "es": {
    "locale": "es_ES",
    "region": "Auvernia-Ródano-Alpes",
    "country": "Francia",
    "title": "Aurillac – la ciudad de san Géraud y de los fabricantes de paraguas | Europe Explorer",
    "description": "Descubre Aurillac, capital histórica del Cantal a los pies de los volcanes de Auvernia, marcada por una abadía benedictina, el papa Silvestre II y la fabricación de paraguas.",
    "kicker": "Una ciudad de abadía, paisajes volcánicos y paraguas",
    "lead": "Aurillac creció alrededor de una abadía benedictina, al pie de las montañas del Cantal. Su patrimonio medieval, la historia del erudito Gerberto y la tradición de fabricar paraguas siguen definiendo la ciudad.",
    "support": "El mapa te guía por el barrio de Saint-Géraud y el centro histórico, la Place du Square y el castillo de Saint-Étienne, sobre la ciudad.",
    "cta": "Explorar Aurillac en el mapa",
    "storyTitle": "De la abadía de san Géraud a la ciudad de los paraguas",
    "factLabel": "¿Sabías que…?",
    "fact": "Gerberto de Aurillac estudió en la abadía de Saint-Géraud y en 999 se convirtió en el papa Silvestre II, el primer papa de origen francés.",
    "imageAlt": "El castillo de Saint-Étienne sobre el centro histórico de Aurillac",
    "back": "Volver a Auvernia-Ródano-Alpes",
    "story": "Aurillac nació alrededor de la abadía benedictina fundada por el conde Géraud hacia el año 900. La escuela monástica alcanzó renombre gracias a Gerberto, que estudió allí antes de convertirse en el papa Silvestre II en 999, el primer pontífice de origen francés. El barrio medieval de Saint-Géraud conserva la iglesia abacial y el antiguo hospital monástico, cuya fachada románica data del siglo XII; cerca se encuentra la Maison Consulaire del siglo XIV. Sobre la ciudad se alza el castillo de Saint-Étienne, asentado en un recinto fortificado desde el siglo IX. Su torre medieval es el vestigio más claro de la antigua fortaleza, mientras que el edificio actual fue reconstruido después del incendio de 1868. En 1790 Aurillac se convirtió definitivamente en capital administrativa del departamento de Cantal. Durante el siglo XIX también tomó forma una industria singular: Alexandre Périer abrió un taller de paraguas en 1844 y los fabricantes locales llegaron a abastecer a clientes de toda Francia y del extranjero. La historia monástica, la vida de montaña y el trabajo artesanal conviven así en la identidad de Aurillac."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Aurillac – la ville de saint Géraud et des fabricants de parapluies | Europe Explorer",
    "description": "Découvrez Aurillac, capitale historique du Cantal au pied des volcans d’Auvergne, marquée par une abbaye bénédictine, le pape Sylvestre II et la fabrication de parapluies.",
    "kicker": "Une ville d’abbaye, de paysages volcaniques et de parapluies",
    "lead": "Aurillac s’est développée autour d’une abbaye bénédictine, au pied des monts du Cantal. Son patrimoine médiéval, l’histoire du savant Gerbert et la tradition parapluie façonnent encore son identité.",
    "support": "La carte vous conduit dans le quartier Saint-Géraud et le centre ancien, autour de la place du Square et jusqu’au château Saint-Étienne qui domine la ville.",
    "cta": "Explorer Aurillac sur la carte",
    "storyTitle": "De l’abbaye de saint Géraud à la ville du parapluie",
    "factLabel": "Le saviez-vous ?",
    "fact": "Gerbert d’Aurillac étudia à l’abbaye Saint-Géraud avant de devenir, en 999, le pape Sylvestre II, premier pape d’origine française.",
    "imageAlt": "Le château Saint-Étienne dominant le centre historique d’Aurillac",
    "back": "Retour en Auvergne-Rhône-Alpes",
    "story": "Aurillac s’est formée autour de l’abbaye bénédictine fondée par le comte Géraud vers 900. Son école monastique doit une part de sa renommée à Gerbert, qui y étudia avant de devenir le pape Sylvestre II en 999, premier pape d’origine française. Le quartier médiéval Saint-Géraud conserve l’église abbatiale et l’ancien hôpital abbatial, dont la façade romane remonte au XIIe siècle ; la Maison Consulaire du XIVe siècle se trouve à proximité. Au-dessus de la ville se dresse le château Saint-Étienne, établi sur un site fortifié dès le IXe siècle. Son donjon médiéval est le témoin le plus visible de l’ancienne forteresse, tandis que le château actuel fut reconstruit après l’incendie de 1868. En 1790, Aurillac devient définitivement le chef-lieu du Cantal. Le XIXe siècle apporte une autre spécialité : Alexandre Périer ouvre un atelier de parapluies en 1844, puis les fabricants locaux diffusent leur production dans toute la France et au-delà. Héritage monastique, vie montagnarde et savoir-faire artisanal se rencontrent ainsi dans la ville."
  },
  "it": {
    "locale": "it_IT",
    "region": "Alvernia-Rodano-Alpi",
    "country": "Francia",
    "title": "Aurillac – la città di san Géraud e degli artigiani degli ombrelli | Europe Explorer",
    "description": "Scopri Aurillac, capitale storica del Cantal ai piedi dei vulcani dell’Alvernia, segnata da un’abbazia benedettina, da papa Silvestro II e dalla produzione di ombrelli.",
    "kicker": "Una città di abbazie, paesaggi vulcanici e ombrelli",
    "lead": "Aurillac è cresciuta intorno a un’abbazia benedettina, ai piedi dei monti del Cantal. Il patrimonio medievale, la storia dello studioso Gerberto e la tradizione degli ombrelli ne definiscono ancora il carattere.",
    "support": "La mappa conduce nel quartiere Saint-Géraud e nel centro storico, intorno a Place du Square e fino al castello di Saint-Étienne che domina la città.",
    "cta": "Esplora Aurillac sulla mappa",
    "storyTitle": "Dall’abbazia di san Géraud alla città degli ombrelli",
    "factLabel": "Lo sapevi?",
    "fact": "Gerberto d’Aurillac studiò nell’abbazia di Saint-Géraud e nel 999 divenne papa con il nome di Silvestro II, il primo pontefice di origine francese.",
    "imageAlt": "Il castello di Saint-Étienne sopra il centro storico di Aurillac",
    "back": "Torna in Alvernia-Rodano-Alpi",
    "story": "Aurillac si sviluppò intorno all’abbazia benedettina fondata dal conte Géraud verso il 900. La scuola monastica divenne celebre grazie a Gerberto, che vi studiò prima di essere eletto papa nel 999 con il nome di Silvestro II, primo pontefice di origine francese. Il quartiere medievale di Saint-Géraud conserva la chiesa abbaziale e l’antico ospedale monastico, la cui facciata romanica risale al XII secolo; poco distante si trova la Maison Consulaire del XIV secolo. Sulla città domina il castello di Saint-Étienne, sorto su un sito fortificato già nel IX secolo. Il torrione medievale è la traccia più evidente della fortezza originaria, mentre l’edificio attuale fu ricostruito dopo l’incendio del 1868. Nel 1790 Aurillac divenne definitivamente capoluogo del dipartimento del Cantal. Nell’Ottocento si affermò anche una produzione particolare: Alexandre Périer aprì un laboratorio di ombrelli nel 1844 e i fabbricanti locali arrivarono a rifornire clienti in tutta la Francia e all’estero. Storia monastica, paesaggio montano e tradizione artigiana convivono così nell’identità della città."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankrijk",
    "title": "Aurillac – de stad van Sint-Géraud en de paraplumakers | Europe Explorer",
    "description": "Ontdek Aurillac, de historische hoofdstad van Cantal aan de voet van de vulkanen van de Auvergne, gevormd door een benedictijner abdij, paus Sylvester II en de paraplu-industrie.",
    "kicker": "Een stad van abdij-erfgoed, vulkaanlandschappen en paraplu’s",
    "lead": "Aurillac groeide rond een benedictijner abdij aan de rand van het Cantalgebergte. Het middeleeuwse erfgoed, het verhaal van geleerde Gerbert en de traditie van paraplumaken bepalen nog altijd het karakter van de stad.",
    "support": "De kaart voert door de wijk Saint-Géraud en het historische centrum, langs Place du Square en omhoog naar Château Saint-Étienne boven de stad.",
    "cta": "Ontdek Aurillac op de kaart",
    "storyTitle": "Van de abdij van Sint-Géraud naar de stad van paraplu’s",
    "factLabel": "Wist je dat?",
    "fact": "Gerbert van Aurillac studeerde in de abdij van Saint-Géraud en werd in 999 paus als Sylvester II, de eerste paus van Franse afkomst.",
    "imageAlt": "Château Saint-Étienne boven het historische centrum van Aurillac",
    "back": "Terug naar Auvergne-Rhône-Alpes",
    "story": "Aurillac ontwikkelde zich rond de benedictijner abdij die graaf Géraud omstreeks 900 stichtte. De kloosterschool kreeg bekendheid door Gerbert, die er studeerde voordat hij in 999 paus werd als Sylvester II, de eerste paus van Franse afkomst. De middeleeuwse wijk Saint-Géraud bewaart de abdijkerk en het voormalige abdijhospitaal, waarvan de romaanse gevel uit de twaalfde eeuw stamt; vlakbij staat het veertiende-eeuwse Maison Consulaire. Boven de stad ligt Château Saint-Étienne, op een plek die al sinds de negende eeuw versterkt was. De middeleeuwse donjon is het duidelijkste overblijfsel van de oude burcht; het huidige kasteel werd na een brand in 1868 herbouwd. In 1790 werd Aurillac definitief de bestuurlijke hoofdstad van het departement Cantal. In de negentiende eeuw kreeg de stad ook een bijzondere industrie: Alexandre Périer opende in 1844 een parapluwerkplaats en plaatselijke makers leverden later in heel Frankrijk en daarbuiten. Abdijgeschiedenis, berglandschap en ambachtelijk ondernemerschap komen hier samen."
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
