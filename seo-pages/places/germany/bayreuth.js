import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'\nimport { localClusterDiscoveryHtml } from '../../_lib/local-cluster-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/bayreuth'
const DESTINATION_ID='de-bayreuth'
const CENTER={lat:'49.9444',lon:'11.5780',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Bayreuth%2C_Markgr%C3%A4fliches%20Opernhaus%20%281%29.jpg?width=1800","filePage":"https://commons.wikimedia.org/wiki/File:Bayreuth,_Markgr%C3%A4fliches_Opernhaus_(1).jpg","author":"Palickap","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0/"}
const REGION_PATH='/places/germany/oberfranken'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_DE",
    "region": "Horní Franky",
    "country": "Německo",
    "title": "Bayreuth – markraběcí baroko, UNESCO a hudební dědictví | Europe Explorer",
    "description": "Objevte Bayreuth, město markraběnky Wilhelminy, barokní operní dům UNESCO, Nový zámek a hudební tradici spojenou s Richardem Wagnerem.",
    "kicker": "Horní Franky · markraběcí dvůr a hudební město",
    "lead": "Bayreuth nese výraznou stopu markraběnky Wilhelminy: barokní operní dům, Nový zámek a promyšlené městské centrum proměnily rezidenční město v kulturní scénu evropského významu.",
    "support": "Prozkoumejte historické centrum, markraběcí památky i další místa Horních Frank na mapě Europe Exploreru.",
    "cta": "Objevit Bayreuth na mapě",
    "storyTitle": "Město, které si Wilhelmina vysnila jako kulturní dvůr",
    "story": "Bayreuth se stal výrazným kulturním centrem Horních Frank za vlády markraběcího páru Friedricha III. a Wilhelminy, pruské princezny a sestry Fridricha Velikého. Wilhelmina nebyla jen dvorskou patronkou: psala, komponovala a aktivně utvářela zdejší architekturu i hudební život. Její nejvýraznější odkaz představuje Markraběcí operní dům, vybudovaný v letech 1744–1748 podle návrhu Giuseppe Galli Bibieny a jeho syna Carla pro slavnosti při svatbě Wilhelmininy dcery. Dřevěné lóže, malované plátno a iluzivní výzdoba vytvářejí mimořádně zachovaný prostor barokního dvorského divadla, který UNESCO zapsalo na seznam světového dědictví roku 2012. Nedaleko stojí Nový zámek s reprezentativními interiéry a zahradami. O více než století později si Bayreuth vybral Richard Wagner pro svůj festivalový dům na Zeleném pahorku. Město tak propojuje markraběcí eleganci, divadelní inovaci a hudební tradici, která stále formuje jeho identitu.",
    "factLabel": "Věděli jste?",
    "fact": "Markraběcí operní dům byl zapsán na seznam světového dědictví UNESCO v roce 2012 jako mimořádně zachovaný příklad barokního dvorského divadla.",
    "imageAlt": "Markraběcí operní dům v Bayreuthu, výrazná barokní dominanta historického centra",
    "back": "Zpět do průvodce Horními Franky"
  },
  "de": {
    "locale": "de_DE",
    "region": "Oberfranken",
    "country": "Deutschland",
    "title": "Bayreuth – Markgräfliches Barock, UNESCO und Musikgeschichte | Europe Explorer",
    "description": "Entdecke Bayreuth, die Stadt der Markgräfin Wilhelmine, das UNESCO-Welterbe Markgräfliches Opernhaus, das Neue Schloss und Richard Wagners Musiktradition.",
    "kicker": "Oberfranken · markgräflicher Hof und Musikstadt",
    "lead": "Bayreuth trägt die unverwechselbare Handschrift Markgräfin Wilhelmines: Opernhaus, Neues Schloss und eine bewusst gestaltete Residenzstadt wurden zur Bühne europäischer Kultur.",
    "support": "Erkunde die historische Innenstadt, markgräfliche Bauwerke und weitere Orte Oberfrankens auf der Europe-Explorer-Karte.",
    "cta": "Bayreuth auf der Karte entdecken",
    "storyTitle": "Eine Stadt, die Wilhelmine zum Kulturhof formte",
    "story": "Unter Markgraf Friedrich III. und seiner Frau Wilhelmine, einer preußischen Prinzessin und Schwester Friedrichs des Großen, entwickelte sich Bayreuth zu einem bedeutenden Kulturzentrum Oberfrankens. Wilhelmine war nicht nur Mäzenin: Sie schrieb, komponierte und prägte Architektur und Musikleben des Hofes aktiv mit. Ihr eindrucksvollstes Vermächtnis ist das Markgräfliche Opernhaus, das 1744 bis 1748 nach Entwürfen von Giuseppe Galli Bibiena und seinem Sohn Carlo für die Hochzeitsfeierlichkeiten ihrer Tochter entstand. Holzlogen, bemalte Leinwand und illusionistische Dekoration bewahren einen außergewöhnlichen Raum barocker Hoftheaterkunst. Seit 2012 gehört das Opernhaus zum UNESCO-Welterbe. In der Nähe liegt das Neue Schloss mit repräsentativen Räumen und Gartenanlagen. Mehr als ein Jahrhundert später wählte Richard Wagner Bayreuth für sein Festspielhaus auf dem Grünen Hügel. So verbinden sich hier markgräfliche Eleganz, Theaterinnovation und eine Musiktradition, die bis heute die Identität der Stadt prägt.",
    "factLabel": "Schon gewusst?",
    "fact": "Das Markgräfliche Opernhaus wurde 2012 als außergewöhnlich gut erhaltenes barockes Hoftheater in die UNESCO-Welterbeliste aufgenommen.",
    "imageAlt": "Markgräfliches Opernhaus in Bayreuth als barocke Landmarke der historischen Innenstadt",
    "back": "Zurück zum Oberfranken-Guide"
  },
  "en": {
    "locale": "en_DE",
    "region": "Upper Franconia",
    "country": "Germany",
    "title": "Bayreuth – Margravial Baroque, UNESCO Heritage and Music | Europe Explorer",
    "description": "Discover Bayreuth, Margravine Wilhelmine’s city, its UNESCO-listed Baroque Opera House, New Palace and musical legacy from the court to Richard Wagner.",
    "kicker": "Upper Franconia · margravial court and music city",
    "lead": "Bayreuth bears the distinctive imprint of Margravine Wilhelmine: a Baroque opera house, New Palace and carefully shaped town centre turned a princely residence into a stage for European culture.",
    "support": "Explore the historic centre, margravial landmarks and more of Upper Franconia on the Europe Explorer map.",
    "cta": "Discover Bayreuth on the map",
    "storyTitle": "A city Wilhelmine shaped into a cultural court",
    "story": "Bayreuth became a major cultural centre in Upper Franconia under Margrave Frederick III and his wife Wilhelmine, a Prussian princess and sister of Frederick the Great. Wilhelmine was more than a court patron: she wrote, composed and actively shaped the architecture and musical life of her residence. Her most remarkable legacy is the Margravial Opera House, built between 1744 and 1748 to designs by Giuseppe Galli Bibiena and his son Carlo for celebrations marking her daughter’s wedding. Wooden tiers of boxes, painted canvas and illusionistic decoration preserve an extraordinary example of Baroque court theatre. UNESCO added the opera house to its World Heritage List in 2012. Nearby, the New Palace offers ceremonial rooms and gardens. More than a century later, Richard Wagner chose Bayreuth for his festival theatre on the Green Hill. The city brings together margravial elegance, theatrical innovation and a musical tradition that continues to shape its identity.",
    "factLabel": "Did you know?",
    "fact": "The Margravial Opera House joined the UNESCO World Heritage List in 2012 as an exceptionally preserved Baroque court theatre.",
    "imageAlt": "Bayreuth’s Margravial Opera House, a distinctive Baroque landmark in the historic centre",
    "back": "Back to the Upper Franconia guide"
  },
  "es": {
    "locale": "es_DE",
    "region": "Alta Franconia",
    "country": "Alemania",
    "title": "Bayreuth – barroco de los margraves, UNESCO y legado musical | Europe Explorer",
    "description": "Descubre Bayreuth, la ciudad de la margravina Guillermina, su ópera barroca Patrimonio UNESCO, el Nuevo Palacio y la tradición musical de Wagner.",
    "kicker": "Alta Franconia · corte de los margraves y ciudad musical",
    "lead": "Bayreuth conserva la huella singular de la margravina Guillermina: la ópera barroca, el Nuevo Palacio y un centro urbano cuidadosamente diseñado transformaron una residencia principesca en escenario cultural europeo.",
    "support": "Explora el centro histórico, los monumentos de los margraves y otros lugares de Alta Franconia en el mapa de Europe Explorer.",
    "cta": "Descubrir Bayreuth en el mapa",
    "storyTitle": "Una ciudad que Guillermina convirtió en corte cultural",
    "story": "Bayreuth se convirtió en un importante centro cultural de Alta Franconia durante el gobierno del margrave Federico III y su esposa Guillermina, princesa prusiana y hermana de Federico el Grande. Guillermina no fue solo mecenas de la corte: escribió, compuso y participó activamente en la arquitectura y la vida musical de su residencia. Su legado más notable es la Ópera de los Margraves, construida entre 1744 y 1748 según los diseños de Giuseppe Galli Bibiena y su hijo Carlo para las celebraciones de la boda de su hija. Los palcos de madera, el lienzo pintado y la decoración ilusionista conservan un extraordinario ejemplo de teatro cortesano barroco. La UNESCO la incluyó en su lista de Patrimonio Mundial en 2012. Cerca se encuentra el Nuevo Palacio, con salas representativas y jardines. Más de un siglo después, Richard Wagner eligió Bayreuth para su teatro festival en la Colina Verde. La ciudad une elegancia principesca, innovación teatral y una tradición musical que sigue definiendo su identidad.",
    "factLabel": "¿Sabías que…?",
    "fact": "La Ópera de los Margraves entró en la lista del Patrimonio Mundial de la UNESCO en 2012 como un teatro cortesano barroco excepcionalmente conservado.",
    "imageAlt": "Ópera de los Margraves de Bayreuth, monumento barroco característico del centro histórico",
    "back": "Volver a la guía de Alta Franconia"
  },
  "fr": {
    "locale": "fr_DE",
    "region": "Haute-Franconie",
    "country": "Allemagne",
    "title": "Bayreuth – baroque des margraves, UNESCO et héritage musical | Europe Explorer",
    "description": "Découvrez Bayreuth, la ville de la margrave Wilhelmine, son opéra baroque classé à l’UNESCO, le Nouveau Palais et l’héritage musical de Wagner.",
    "kicker": "Haute-Franconie · cour des margraves et ville musicale",
    "lead": "Bayreuth porte l’empreinte singulière de la margrave Wilhelmine : opéra baroque, Nouveau Palais et centre urbain soigneusement aménagé ont transformé une résidence princière en scène culturelle européenne.",
    "support": "Explorez le centre historique, les monuments des margraves et d’autres lieux de Haute-Franconie sur la carte Europe Explorer.",
    "cta": "Découvrir Bayreuth sur la carte",
    "storyTitle": "Une ville que Wilhelmine façonna en cour culturelle",
    "story": "Bayreuth devint un grand centre culturel de Haute-Franconie sous le margrave Frédéric III et son épouse Wilhelmine, princesse prussienne et sœur de Frédéric le Grand. Wilhelmine fut bien plus qu’une mécène : elle écrivait, composait et participa activement à l’architecture et à la vie musicale de sa résidence. Son héritage le plus remarquable est l’Opéra des Margraves, construit entre 1744 et 1748 d’après les plans de Giuseppe Galli Bibiena et de son fils Carlo pour les festivités du mariage de sa fille. Les loges en bois, les toiles peintes et le décor illusionniste préservent un exemple exceptionnel de théâtre de cour baroque. L’UNESCO l’inscrivit au patrimoine mondial en 2012. À proximité se trouve le Nouveau Palais, avec ses salles d’apparat et ses jardins. Plus d’un siècle après, Richard Wagner choisit Bayreuth pour son théâtre de festival sur la Colline verte. La ville réunit ainsi élégance princière, innovation théâtrale et tradition musicale toujours vivante.",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’Opéra des Margraves a rejoint la liste du patrimoine mondial de l’UNESCO en 2012 comme théâtre de cour baroque exceptionnellement conservé.",
    "imageAlt": "Opéra des Margraves de Bayreuth, monument baroque emblématique du centre historique",
    "back": "Retour au guide de Haute-Franconie"
  },
  "it": {
    "locale": "it_DE",
    "region": "Alta Franconia",
    "country": "Germania",
    "title": "Bayreuth – barocco dei margravi, UNESCO e storia musicale | Europe Explorer",
    "description": "Scopri Bayreuth, la città della margravia Guglielmina, il teatro barocco UNESCO, il Nuovo Palazzo e l’eredità musicale di Richard Wagner.",
    "kicker": "Alta Franconia · corte dei margravi e città della musica",
    "lead": "Bayreuth porta l’impronta inconfondibile della margravia Guglielmina: teatro barocco, Nuovo Palazzo e un centro urbano progettato con cura trasformarono una residenza principesca in un palcoscenico culturale europeo.",
    "support": "Esplora il centro storico, i monumenti dei margravi e altri luoghi dell’Alta Franconia sulla mappa Europe Explorer.",
    "cta": "Scopri Bayreuth sulla mappa",
    "storyTitle": "Una città che Guglielmina trasformò in corte culturale",
    "story": "Bayreuth divenne un importante centro culturale dell’Alta Franconia sotto il margravio Federico III e sua moglie Guglielmina, principessa prussiana e sorella di Federico il Grande. Guglielmina non fu soltanto una mecenate: scriveva, componeva e contribuì attivamente all’architettura e alla vita musicale della corte. La sua eredità più straordinaria è il Teatro dell’Opera dei Margravi, costruito tra il 1744 e il 1748 su progetto di Giuseppe Galli Bibiena e del figlio Carlo per le celebrazioni del matrimonio della figlia. Logge lignee, tele dipinte e decorazioni illusionistiche conservano un esempio eccezionale di teatro di corte barocco. Nel 2012 l’UNESCO lo ha inserito nella lista del Patrimonio mondiale. Poco distante si trova il Nuovo Palazzo, con sale rappresentative e giardini. Più di un secolo dopo, Richard Wagner scelse Bayreuth per il suo teatro festival sulla Collina Verde. La città unisce eleganza principesca, innovazione teatrale e una tradizione musicale che continua a definirne l’identità.",
    "factLabel": "Lo sapevi?",
    "fact": "Il Teatro dell’Opera dei Margravi è entrato nella lista del Patrimonio mondiale UNESCO nel 2012 come teatro di corte barocco eccezionalmente conservato.",
    "imageAlt": "Teatro dell’Opera dei Margravi di Bayreuth, monumento barocco nel centro storico",
    "back": "Torna alla guida dell’Alta Franconia"
  },
  "nl": {
    "locale": "nl_DE",
    "region": "Opper-Franken",
    "country": "Duitsland",
    "title": "Bayreuth – markgraaflijk barok, UNESCO en muziekerfgoed | Europe Explorer",
    "description": "Ontdek Bayreuth, de stad van markgravin Wilhelmine, het UNESCO-barokoperahuis, het Nieuwe Paleis en de muzikale nalatenschap van Wagner.",
    "kicker": "Opper-Franken · markgraaflijk hof en muziekstad",
    "lead": "Bayreuth draagt de herkenbare stempel van markgravin Wilhelmine: het barokke operahuis, het Nieuwe Paleis en een zorgvuldig ontworpen stadscentrum maakten van een vorstelijke residentie een cultureel podium van Europees formaat.",
    "support": "Verken de historische binnenstad, markgraaflijke monumenten en andere plekken in Opper-Franken op de Europe Explorer-kaart.",
    "cta": "Ontdek Bayreuth op de kaart",
    "storyTitle": "Een stad die Wilhelmine tot cultureel hof vormde",
    "story": "Bayreuth groeide onder markgraaf Frederik III en zijn vrouw Wilhelmine, een Pruisische prinses en zus van Frederik de Grote, uit tot een belangrijk cultureel centrum van Opper-Franken. Wilhelmine was meer dan een beschermvrouwe van kunst: ze schreef, componeerde en gaf actief vorm aan de architectuur en het muziekleven van het hof. Haar meest bijzondere nalatenschap is het Markgraaflijke Operahuis, gebouwd tussen 1744 en 1748 naar ontwerpen van Giuseppe Galli Bibiena en zijn zoon Carlo voor de festiviteiten rond het huwelijk van haar dochter. Houten loges, beschilderd doek en illusionistische decoratie bewaren een uitzonderlijk voorbeeld van barok hoftheater. In 2012 nam UNESCO het operahuis op de Werelderfgoedlijst op. Vlakbij ligt het Nieuwe Paleis met representatieve vertrekken en tuinen. Ruim een eeuw later koos Richard Wagner Bayreuth voor zijn festivaltheater op de Groene Heuvel. Zo komen vorstelijke elegantie, theatervernieuwing en een muzikale traditie samen die de stad nog altijd kenmerken.",
    "factLabel": "Wist je dat?",
    "fact": "Het Markgraaflijke Operahuis werd in 2012 UNESCO-Werelderfgoed als uitzonderlijk goed bewaard barok hoftheater.",
    "imageAlt": "Markgraaflijk Operahuis in Bayreuth, karakteristiek barok monument in het historische centrum",
    "back": "Terug naar de gids Opper-Franken"
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@type':'City','name':'Bayreuth','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'Bavaria, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Bayreuth</span></div></div>';const landmarks=await localClusterDiscoveryHtml(lang,DESTINATION_ID);const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Bayreuth</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="2460" height="1844" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section>'+landmarks+'<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
