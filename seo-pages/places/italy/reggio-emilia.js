import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'
const SITE='https://europe-explorer.org',SLUG='/places/italy/reggio-emilia',ID='it-reggio-emilia',CENTER={lat:'44.6978',lon:'10.6305',zoom:'16'},LOCALES=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Piazza_Prampolini-La_piazza_principale_di_Reggio_Emilia.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Piazza_Prampolini-La_piazza_principale_di_Reggio_Emilia.jpg","author":"Caba2011","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":1280,"height":962}
const COUNTRY={cs:'Itálie',de:'Italien',en:'Italy',es:'Italia',fr:'Italie',it:'Italia',nl:'Italië'}
function escapeHtml(v=''){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c])}
const T={
  "cs": {
    "locale": "cs_IT",
    "title": "Reggio Emilia – město italské trikolóry a historických náměstí | Europe Explorer",
    "description": "Poznejte Reggio Emilia, místo zrodu italské trikolóry, Piazza Prampolini, baziliku San Prospero a historické centrum.",
    "kicker": "REGGIO EMILIA · EMILIA-ROMAGNA",
    "lead": "Reggio Emilia propojuje římské kořeny, živé historické náměstí a významné místo v dějinách italské národní identity.",
    "support": "Na mapě najděte Piazza Prampolini, katedrálu, baziliku San Prospero a Museo del Tricolore.",
    "cta": "Prozkoumat Reggio Emilia na mapě",
    "storyTitle": "Město, kde se zrodila italská trikolóra",
    "story": "Reggio Emilia vznikla jako římské Regium Lepidi podél strategické Via Emilia a její historické centrum dodnes propojuje obchodní, občanský a duchovní život. Piazza Prampolini, známá také jako Piazza Grande, je srdcem města: obklopuje ji radnice, katedrála, baptisterium, Palazzo del Podestà s hodinovou věží a další historické stavby. Na náměstí stojí Fontana del Crostolo a průchod Vicolo Broletto z roku 1488 spojuje hlavní náměstí s Piazza San Prospero. Dne 7. ledna 1797 zde zástupci Reggio Emilia, Modeny, Boloni a Ferrary přijali zeleno-bílo-červenou trikolóru jako vlajku Cispadánské republiky. Sala del Tricolore a přilehlé Museo del Tricolore připomínají událost, z níž vyrostl jeden z nejvýraznějších symbolů Itálie. Nedaleko stojí bazilika San Prospero a barokní Basilica della Ghiara, které doplňují kulturní tvář města.",
    "factLabel": "Věděli jste?",
    "fact": "Italská trikolóra byla v Reggio Emilia oficiálně přijata 7. ledna 1797; město je proto známé jako Città del Tricolore.",
    "imageAlt": "Piazza Prampolini, hlavní historické náměstí v Reggio Emilia",
    "back": "Zpět do Europe Explorer"
  },
  "de": {
    "locale": "de_IT",
    "title": "Reggio Emilia – Stadt der italienischen Trikolore und historische Plätze | Europe Explorer",
    "description": "Entdecken Sie Reggio Emilia, den Geburtsort der italienischen Trikolore, die Piazza Prampolini, San Prospero und die historische Altstadt.",
    "kicker": "REGGIO EMILIA · EMILIA-ROMAGNA",
    "lead": "Reggio Emilia verbindet römische Ursprünge, einen lebendigen historischen Platz und eine besondere Rolle in der Geschichte der italienischen Nationalidentität.",
    "support": "Entdecken Sie auf der Karte die Piazza Prampolini, den Dom, die Basilika San Prospero und das Museo del Tricolore.",
    "cta": "Reggio Emilia auf der Karte entdecken",
    "storyTitle": "Die Stadt, in der die italienische Trikolore entstand",
    "story": "Reggio Emilia entstand als römisches Regium Lepidi an der strategischen Via Emilia. Das historische Zentrum verbindet bis heute Handel, städtisches Leben und religiöse Tradition. Die Piazza Prampolini, auch Piazza Grande genannt, bildet das Herz der Stadt. Sie wird von Rathaus, Dom, Baptisterium, Palazzo del Podestà mit Uhrturm und weiteren historischen Gebäuden geprägt. Der Crostolo-Brunnen steht auf dem Platz; der 1488 angelegte Durchgang Vicolo Broletto verbindet ihn mit der Piazza San Prospero. Am 7. Januar 1797 nahmen Vertreter von Reggio Emilia, Modena, Bologna und Ferrara hier die grün-weiß-rote Trikolore als Flagge der Cispadanischen Republik an. Die Sala del Tricolore und das angrenzende Museo del Tricolore erinnern an dieses Ereignis, aus dem eines der wichtigsten Symbole Italiens hervorging. In der Nähe prägen die Basilika San Prospero und die barocke Basilica della Ghiara das kulturelle Stadtbild.",
    "factLabel": "Schon gewusst?",
    "fact": "Die italienische Trikolore wurde am 7. Januar 1797 in Reggio Emilia angenommen; deshalb trägt die Stadt den Beinamen Città del Tricolore.",
    "imageAlt": "Piazza Prampolini, der historische Hauptplatz von Reggio Emilia",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_IT",
    "title": "Reggio Emilia – city of the Italian Tricolour and historic squares | Europe Explorer",
    "description": "Explore Reggio Emilia, birthplace of the Italian Tricolour, Piazza Prampolini, San Prospero Basilica and the historic centre.",
    "kicker": "REGGIO EMILIA · EMILIA-ROMAGNA",
    "lead": "Reggio Emilia brings together Roman origins, a lively historic square and a distinctive place in the story of Italian national identity.",
    "support": "Find Piazza Prampolini, the cathedral, San Prospero Basilica and the Museo del Tricolore on the map.",
    "cta": "Explore Reggio Emilia on the map",
    "storyTitle": "The city where the Italian Tricolour was born",
    "story": "Reggio Emilia began as the Roman settlement Regium Lepidi along the strategic Via Emilia, and its historic centre still connects civic, commercial and religious life. Piazza Prampolini, also known as Piazza Grande, is the heart of the city, framed by the Town Hall, cathedral, baptistery, Palazzo del Podestà with its clock tower and other historic buildings. The Crostolo Fountain stands in the square, while the vaulted Vicolo Broletto passage, opened in 1488, links it with Piazza San Prospero. On 7 January 1797, representatives of Reggio Emilia, Modena, Bologna and Ferrara adopted the green, white and red tricolour here as the flag of the Cispadane Republic. The Sala del Tricolore and adjoining Museo del Tricolore tell the story of this event, which gave rise to one of Italy’s most enduring national symbols. Nearby, the Basilica of San Prospero and the Baroque Basilica della Ghiara add to the city’s cultural character.",
    "factLabel": "Did you know?",
    "fact": "The Italian Tricolour was officially adopted in Reggio Emilia on 7 January 1797, earning the city its name Città del Tricolore.",
    "imageAlt": "Piazza Prampolini, the historic main square of Reggio Emilia",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_IT",
    "title": "Reggio Emilia – ciudad de la tricolor italiana y plazas históricas | Europe Explorer",
    "description": "Descubre Reggio Emilia, cuna de la tricolor italiana, la Piazza Prampolini, San Prospero y su centro histórico.",
    "kicker": "REGGIO EMILIA · EMILIA-ROMAÑA",
    "lead": "Reggio Emilia reúne sus raíces romanas, una animada plaza histórica y un lugar destacado en la historia de la identidad nacional italiana.",
    "support": "Encuentra en el mapa la Piazza Prampolini, la catedral, la basílica de San Prospero y el Museo del Tricolore.",
    "cta": "Explorar Reggio Emilia en el mapa",
    "storyTitle": "La ciudad donde nació la tricolor italiana",
    "story": "Reggio Emilia nació como la ciudad romana Regium Lepidi junto a la estratégica Via Emilia, y su centro histórico sigue uniendo la vida cívica, comercial y religiosa. La Piazza Prampolini, también llamada Piazza Grande, es el corazón de la ciudad y está rodeada por el Ayuntamiento, la catedral, el baptisterio, el Palazzo del Podestà con su torre del reloj y otros edificios históricos. En la plaza se encuentra la Fontana del Crostolo; el pasaje abovedado Vicolo Broletto, abierto en 1488, la conecta con la Piazza San Prospero. El 7 de enero de 1797, representantes de Reggio Emilia, Módena, Bolonia y Ferrara adoptaron aquí la bandera verde, blanca y roja de la República Cispadana. La Sala del Tricolore y el Museo del Tricolore anexo recuerdan aquel acontecimiento, origen de uno de los símbolos nacionales más duraderos de Italia. Cerca, la basílica de San Prospero y la barroca Basilica della Ghiara completan el perfil cultural de la ciudad.",
    "factLabel": "¿Sabías que…?",
    "fact": "La tricolor italiana fue adoptada oficialmente en Reggio Emilia el 7 de enero de 1797; por eso la ciudad se conoce como Città del Tricolore.",
    "imageAlt": "Piazza Prampolini, la plaza histórica principal de Reggio Emilia",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_IT",
    "title": "Reggio Emilia – ville du drapeau tricolore italien et places historiques | Europe Explorer",
    "description": "Découvrez Reggio Emilia, berceau du drapeau tricolore italien, la Piazza Prampolini, San Prospero et le centre historique.",
    "kicker": "REGGIO EMILIA · ÉMILIE-ROMAGNE",
    "lead": "Reggio Emilia associe ses origines romaines, une place historique animée et une place singulière dans l’histoire de l’identité nationale italienne.",
    "support": "Repérez sur la carte la Piazza Prampolini, la cathédrale, la basilique San Prospero et le Museo del Tricolore.",
    "cta": "Explorer Reggio Emilia sur la carte",
    "storyTitle": "La ville où est né le drapeau tricolore italien",
    "story": "Reggio Emilia naquit sous le nom romain de Regium Lepidi le long de la stratégique Via Emilia. Son centre historique relie encore aujourd’hui la vie civique, commerciale et religieuse. La Piazza Prampolini, également appelée Piazza Grande, en est le cœur : elle est bordée par l’hôtel de ville, la cathédrale, le baptistère, le Palazzo del Podestà et sa tour de l’horloge, ainsi que d’autres édifices anciens. La Fontana del Crostolo se trouve sur la place, tandis que le passage voûté Vicolo Broletto, ouvert en 1488, mène à la Piazza San Prospero. Le 7 janvier 1797, les représentants de Reggio Emilia, Modène, Bologne et Ferrare y adoptèrent le tricolore vert, blanc et rouge comme drapeau de la République cisalpine de Cispadane. La Sala del Tricolore et le Museo del Tricolore voisin racontent cet événement à l’origine de l’un des symboles nationaux les plus durables d’Italie. À proximité, la basilique San Prospero et la basilique baroque della Ghiara enrichissent le patrimoine culturel de la ville.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le drapeau tricolore italien fut officiellement adopté à Reggio Emilia le 7 janvier 1797, d’où son surnom de Città del Tricolore.",
    "imageAlt": "Piazza Prampolini, la place historique centrale de Reggio Emilia",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Reggio Emilia – città del Tricolore e delle piazze storiche | Europe Explorer",
    "description": "Scopri Reggio Emilia, culla del Tricolore italiano, Piazza Prampolini, San Prospero e il centro storico.",
    "kicker": "REGGIO EMILIA · EMILIA-ROMAGNA",
    "lead": "Reggio Emilia unisce le origini romane, una vivace piazza storica e un ruolo speciale nella storia dell’identità nazionale italiana.",
    "support": "Sulla mappa trova Piazza Prampolini, la cattedrale, la basilica di San Prospero e il Museo del Tricolore.",
    "cta": "Esplora Reggio Emilia sulla mappa",
    "storyTitle": "La città dove nacque il Tricolore italiano",
    "story": "Reggio Emilia nacque come Regium Lepidi romana lungo la strategica Via Emilia, e il suo centro storico continua a intrecciare vita civica, commerciale e religiosa. Piazza Prampolini, conosciuta anche come Piazza Grande, è il cuore della città: vi si affacciano il Municipio, la cattedrale, il battistero, Palazzo del Podestà con la torre dell’orologio e altri edifici storici. Al centro si trova la Fontana del Crostolo; il passaggio voltato di Vicolo Broletto, aperto nel 1488, collega la piazza a Piazza San Prospero. Il 7 gennaio 1797 i rappresentanti di Reggio Emilia, Modena, Bologna e Ferrara adottarono qui il tricolore verde, bianco e rosso come bandiera della Repubblica Cispadana. La Sala del Tricolore e il vicino Museo del Tricolore raccontano quell’evento, da cui nacque uno dei simboli nazionali più duraturi d’Italia. Poco distante, la basilica di San Prospero e la barocca Basilica della Ghiara arricchiscono il volto culturale della città.",
    "factLabel": "Lo sapevi?",
    "fact": "Il Tricolore italiano fu adottato ufficialmente a Reggio Emilia il 7 gennaio 1797: per questo la città è detta Città del Tricolore.",
    "imageAlt": "Piazza Prampolini, la piazza storica principale di Reggio Emilia",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_IT",
    "title": "Reggio Emilia – stad van de Italiaanse driekleur en historische pleinen | Europe Explorer",
    "description": "Ontdek Reggio Emilia, de geboorteplaats van de Italiaanse driekleur, Piazza Prampolini, San Prospero en het historische centrum.",
    "kicker": "REGGIO EMILIA · EMILIA-ROMAGNA",
    "lead": "Reggio Emilia combineert Romeinse oorsprong, een levendig historisch plein en een bijzondere plaats in de geschiedenis van de Italiaanse nationale identiteit.",
    "support": "Vind op de kaart Piazza Prampolini, de kathedraal, de basiliek San Prospero en het Museo del Tricolore.",
    "cta": "Ontdek Reggio Emilia op de kaart",
    "storyTitle": "De stad waar de Italiaanse driekleur ontstond",
    "story": "Reggio Emilia begon als de Romeinse nederzetting Regium Lepidi langs de strategische Via Emilia. Het historische centrum verbindt nog altijd het bestuurlijke, commerciële en religieuze leven. Piazza Prampolini, ook Piazza Grande genoemd, vormt het hart van de stad en wordt omringd door het stadhuis, de kathedraal, het baptisterium, Palazzo del Podestà met de klokkentoren en andere historische gebouwen. Op het plein staat de Fontana del Crostolo; de overdekte doorgang Vicolo Broletto, geopend in 1488, verbindt het met Piazza San Prospero. Op 7 januari 1797 namen vertegenwoordigers van Reggio Emilia, Modena, Bologna en Ferrara hier de groen-wit-rode driekleur aan als vlag van de Cispadaanse Republiek. De Sala del Tricolore en het aangrenzende Museo del Tricolore vertellen over deze gebeurtenis, die een van Italië’s meest blijvende nationale symbolen voortbracht. Vlakbij geven de basiliek San Prospero en de barokke Basilica della Ghiara de stad haar culturele karakter.",
    "factLabel": "Wist je dat?",
    "fact": "De Italiaanse driekleur werd op 7 januari 1797 officieel aangenomen in Reggio Emilia; daarom heet de stad ook Città del Tricolore.",
    "imageAlt": "Piazza Prampolini, het historische centrale plein van Reggio Emilia",
    "back": "Terug naar Europe Explorer"
  }
}

const SUPPORTED=Object.keys(T)
function mapUrl(lang){const p=new URLSearchParams({view:'map',country:'IT',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return '/?'+p.toString()}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():null;if(!lang)return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}});const t=T[lang],cityName=({cs:'Reggio Emilia',de:'Reggio Emilia',en:'Reggio Emilia',es:'Reggio Emilia',fr:'Reggio Emilia',it:'Reggio Emilia',nl:'Reggio Emilia'})[lang],canonical=SITE+'/'+lang+SLUG,alternates=SUPPORTED.map(c=>'<link rel="alternate" hreflang="'+c+'" href="'+SITE+'/'+c+SLUG+'">').join('\n'),languageLinks=SUPPORTED.map(c=>'<a href="/'+c+SLUG+'" hreflang="'+c+'" lang="'+c+'"'+(c===lang?' aria-current="page" class="active"':'')+'>'+c.toUpperCase()+'</a>').join('');const jsonLd=[{'@context':'https://schema.org','@type':'City',name:cityName,containedInPlace:{'@type':'AdministrativeArea',name:'Province of Reggio Emilia, Emilia-Romagna'},description:t.description,url:canonical},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/italy'},{'@type':'ListItem',position:2,name:cityName,item:canonical}]}];const relatedHtml=await destinationDiscoveryHtml(lang,ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.cta span{font-size:19px}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero"><div class="crumb"><div class="eyebrow"><a href="/${lang}/places/italy">${escapeHtml(COUNTRY[lang])}</a><span>·</span><span aria-current="page">${escapeHtml(cityName)}</span></div></div><div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(cityName)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="852" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>${relatedHtml}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
