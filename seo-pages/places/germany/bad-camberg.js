import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/germany/bad-camberg'
const CENTER = { lat: '50.2980', lon: '8.2660', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {src:'https://commons.wikimedia.org/wiki/Special:FilePath/Bad_Camberg_%28Obertorturm%2C_02.04.94%29.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Bad_Camberg_(Obertorturm,_02.04.94).jpg',author:'Bayreuth2009',license:'CC BY 3.0',licenseUrl:'https://creativecommons.org/licenses/by/3.0/'}
const REGION = { cs:'Hesensko', de:'Hessen', en:'Hesse', es:'Hesse', fr:'Hesse', it:'Assia', nl:'Hessen' }
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Bad Camberg – hrázděné staré město, lázně Kneipp a věž Obertorturm | Europe Explorer",
    "description": "Objevte Bad Camberg v Hesensku: hrázděné historické centrum, věž Obertorturm, rozsáhlý Amthof a lázeňský park na úpatí Taunusu.",
    "kicker": "Hrázděné město a Kneippovy lázně v krajině Taunusu",
    "lead": "Bad Camberg spojuje půvabné hrázděné uličky, středověké městské věže a tradici Kneippových lázní. Nad historickým centrem se zvedá Obertorturm, zatímco okolní louky a lesy otevírají cestu do zeleného Taunusu.",
    "support": "Prozkoumejte historické centrum, lázeňský park i zajímavá místa v okolí na mapě Europe Exploreru.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Město za hradbami, které objevilo lázeňský klid",
    "story": "Camberg se v písemných pramenech objevuje roku 1000 jako královský dvůr Cagenberg. Roku 1281 získal městská práva a ve druhé polovině 14. století ho chránila přibližně kilometr dlouhá hradba s třinácti věžemi. Dvě historické brány připomínají dobu, kdy město kontrolovalo obchodní cestu a vybíralo clo. Z opevnění se výrazně zachoval Obertorturm, postavený roku 1392 a dnes známý jako městská dominanta i muzeum s výhledem na Taunus. V jeho sousedství stojí Hohenfeldská kaple a rozlehlý Amthof – působivý soubor hrázděných budov s dlouhou fasádou, obnovený pro dnešní městský život. Kolem tržiště se dochovaly domy z několika staletí a nedaleko láká park s vodními prvky a Kneippovou tradicí. Bad Camberg tak nabízí nejen historické uličky, ale také poklidnou lázeňskou atmosféru mezi lesy a poli oblasti Goldener Grund.",
    "factLabel": "Věděli jste?",
    "fact": "Obertorturm je vysoký 33 metrů a od kaple se lze vystoupat 133 schody až k bývalému bytu věžného.",
    "imageAlt": "Historická věž Obertorturm a hrázděné domy v Bad Cambergu",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Bad Camberg – Fachwerkaltstadt, Kneippkur und Obertorturm | Europe Explorer",
    "description": "Entdecke Bad Camberg in Hessen: Fachwerkaltstadt, Obertorturm, den großen Amthof und den Kurpark am Taunusrand.",
    "kicker": "Fachwerkstadt und Kneippkurort im Taunus",
    "lead": "Bad Camberg vereint verwinkelte Fachwerkgassen, mittelalterliche Stadttürme und die Tradition der Kneippkur. Über der Altstadt erhebt sich der Obertorturm, während Wiesen und Wälder den Weg in die grüne Taunuslandschaft öffnen.",
    "support": "Entdecke Altstadt, Kurpark und besondere Orte in der Umgebung auf der Europe-Explorer-Karte.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Eine Stadt hinter Mauern und mit neuer Kurtradition",
    "story": "Camberg wurde im Jahr 1000 als Königshof Cagenberg urkundlich erwähnt. 1281 erhielt der Ort Stadtrechte; in der zweiten Hälfte des 14. Jahrhunderts schützte ihn eine rund tausend Meter lange Stadtmauer mit dreizehn Türmen. Die beiden Stadttore erinnern an Zeiten, in denen Camberg Handelswege kontrollierte und Zölle erhob. Besonders markant ist der Obertorturm, 1392 errichtet und heute Wahrzeichen sowie Stadt- und Turmmuseum mit Blick über die Stadt zum Taunus. Direkt daneben liegt die Hohenfeldkapelle, verbunden mit dem eindrucksvollen Amthof: einer langen Fachwerkgruppe, die aus historischen Hofanlagen hervorging und heute städtisches Leben, Geschäfte und Kultur beherbergt. Rund um den Marktplatz stehen liebevoll restaurierte Fachwerkhäuser aus mehreren Jahrhunderten. Der Kurpark mit Kräutergarten und Kneipp-Angeboten ergänzt das historische Zentrum um eine ruhige, grüne Seite. Bad Camberg ist damit zugleich mittelalterliche Fachwerkstadt und traditionsreicher Gesundheitsort im Goldenen Grund, eingebettet in Wälder, Wiesen und die Landschaft des Taunus.",
    "factLabel": "Schon gewusst?",
    "fact": "Der 33 Meter hohe Obertorturm ist über 133 Stufen von der Hohenfeldkapelle aus bis zur früheren Türmerwohnung begehbar.",
    "imageAlt": "Der Obertorturm und historische Fachwerkhäuser in Bad Camberg",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Bad Camberg – half-timbered old town, Kneipp spa and Obertorturm | Europe Explorer",
    "description": "Explore Bad Camberg in Hesse: a half-timbered historic centre, Obertorturm tower, the grand Amthof and a spa park at the edge of the Taunus.",
    "kicker": "A half-timbered town and Kneipp spa in the Taunus",
    "lead": "Bad Camberg brings together charming timber-framed lanes, medieval town towers and a long tradition of Kneipp wellness. The Obertorturm rises above the historic centre, while meadows and woodland lead into the green Taunus hills.",
    "support": "Explore the old town, spa park and nearby places on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "A walled town with a quieter spa-town chapter",
    "story": "Camberg first appears in a document from 1000 as the royal estate of Cagenberg. It received town rights in 1281 and, during the later fourteenth century, was protected by about a kilometre of town wall and thirteen towers. Its two historic gates recall a time when the settlement controlled trade routes and collected tolls. The best-known survivor is the Obertorturm, built in 1392 and now a landmark as well as a town and tower museum, with views across the town towards the Taunus. Beside it stands the Hohenfeld Chapel and the impressive Amthof, a long ensemble of half-timbered buildings formed from older courtyards and restored for modern civic life, shops and culture. Around the market square, carefully preserved houses span several centuries. The spa park, herb garden and Kneipp facilities add a restful green dimension to the historic streets. Bad Camberg is both a medieval timber-framed town and a long-established health resort in the Goldener Grund, surrounded by forests, meadows and the landscapes of the Taunus.",
    "factLabel": "Did you know?",
    "fact": "The 33-metre Obertorturm can be climbed by 133 steps from the Hohenfeld Chapel to the former tower keeper’s apartment.",
    "imageAlt": "Obertorturm tower and historic half-timbered houses in Bad Camberg",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Bad Camberg – casco histórico entramado, balneario Kneipp y torre Obertorturm | Europe Explorer",
    "description": "Descubre Bad Camberg, en Hesse: casco antiguo de entramado, torre Obertorturm, conjunto Amthof y parque termal junto al Taunus.",
    "kicker": "Ciudad de entramado y balneario Kneipp en el Taunus",
    "lead": "Bad Camberg reúne callejuelas de entramado, torres medievales y una larga tradición de bienestar Kneipp. La torre Obertorturm domina el centro histórico y los prados y bosques conducen hacia las verdes colinas del Taunus.",
    "support": "Explora el casco antiguo, el parque termal y los lugares cercanos en el mapa de Europe Explorer.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Una ciudad amurallada que encontró la calma termal",
    "story": "Camberg aparece documentada en el año 1000 como la residencia real de Cagenberg. En 1281 obtuvo derechos de ciudad y, durante la segunda mitad del siglo XIV, quedó protegida por una muralla de aproximadamente un kilómetro con trece torres. Sus dos puertas históricas recuerdan la época en que controlaba rutas comerciales y cobraba peajes. El elemento más reconocible es la Obertorturm, construida en 1392 y hoy símbolo local y museo municipal y de la torre, con vistas hacia el Taunus. A su lado se encuentra la capilla Hohenfeld y el notable Amthof, un largo conjunto de edificios entramados surgido de antiguas casas señoriales y restaurado para la vida urbana, tiendas y cultura. En torno a la plaza del mercado se conservan casas de varias épocas. El parque termal, el jardín de hierbas y las instalaciones Kneipp aportan un espacio verde y tranquilo junto al centro histórico. Bad Camberg combina así una ciudad medieval de entramado con un balneario de larga tradición en Goldener Grund, rodeado de bosques, prados y paisajes del Taunus.",
    "factLabel": "¿Sabías que…?",
    "fact": "La torre Obertorturm mide 33 metros y se puede subir por 133 escalones desde la capilla Hohenfeld hasta la antigua vivienda del guardián.",
    "imageAlt": "Torre Obertorturm y casas históricas de entramado en Bad Camberg",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Bad Camberg – vieille ville à colombages, cure Kneipp et tour Obertorturm | Europe Explorer",
    "description": "Découvrez Bad Camberg en Hesse : centre historique à colombages, tour Obertorturm, ensemble Amthof et parc thermal au pied du Taunus.",
    "kicker": "Ville à colombages et station Kneipp dans le Taunus",
    "lead": "Bad Camberg associe ruelles à colombages, tours médiévales et tradition de cure Kneipp. La tour Obertorturm domine le centre ancien, tandis que prairies et forêts ouvrent sur les collines verdoyantes du Taunus.",
    "support": "Explorez la vieille ville, le parc thermal et les lieux proches sur la carte Europe Explorer.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Une ville fortifiée devenue havre de bien-être",
    "story": "Camberg est mentionnée en 1000 comme domaine royal de Cagenberg. La localité obtint ses droits de ville en 1281 et, dans la seconde moitié du XIVe siècle, fut protégée par environ un kilomètre de remparts et treize tours. Ses deux portes historiques rappellent l’époque où elle contrôlait les routes commerciales et percevait des péages. La tour Obertorturm, construite en 1392, est aujourd’hui le symbole de la ville et abrite un musée municipal et de la tour, avec une vue sur le Taunus. À côté se trouvent la chapelle Hohenfeld et l’impressionnant Amthof, un long ensemble de maisons à colombages issu d’anciennes cours et restauré pour accueillir la vie civique, des commerces et des activités culturelles. Autour de la place du marché, des maisons soigneusement conservées témoignent de plusieurs siècles. Le parc thermal, son jardin d’herbes et ses équipements Kneipp ajoutent une parenthèse verte au centre historique. Bad Camberg réunit ainsi patrimoine médiéval et station de santé traditionnelle dans le Goldener Grund, entre forêts, prairies et paysages du Taunus.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La tour Obertorturm mesure 33 mètres et se rejoint par 133 marches depuis la chapelle Hohenfeld jusqu’à l’ancien logement du gardien.",
    "imageAlt": "Tour Obertorturm et maisons historiques à colombages de Bad Camberg",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Bad Camberg – centro storico a graticcio, terme Kneipp e torre Obertorturm | Europe Explorer",
    "description": "Scopri Bad Camberg in Assia: centro storico a graticcio, torre Obertorturm, complesso Amthof e parco termale ai piedi del Taunus.",
    "kicker": "Città a graticcio e località Kneipp nel Taunus",
    "lead": "Bad Camberg unisce vicoli a graticcio, torri medievali e una lunga tradizione di benessere Kneipp. La torre Obertorturm domina il centro storico, mentre prati e boschi conducono verso le verdi colline del Taunus.",
    "support": "Esplora il centro storico, il parco termale e i luoghi vicini sulla mappa Europe Explorer.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Una città fortificata diventata luogo di cura",
    "story": "Camberg è citata per la prima volta nel 1000 come corte reale di Cagenberg. Nel 1281 ottenne i diritti di città e, nella seconda metà del XIV secolo, fu protetta da circa un chilometro di mura e tredici torri. Le due porte storiche ricordano il periodo in cui controllava le vie commerciali e riscuoteva pedaggi. La torre Obertorturm, costruita nel 1392, è oggi il simbolo cittadino e ospita il museo della città e della torre, con una vista sul Taunus. Accanto si trovano la cappella Hohenfeld e l’imponente Amthof, un lungo complesso di edifici a graticcio nato da antiche corti e restaurato per accogliere vita pubblica, negozi e cultura. Intorno alla piazza del mercato si conservano case di diversi secoli. Il parco termale, il giardino delle erbe e le strutture Kneipp aggiungono una dimensione verde e tranquilla al centro storico. Bad Camberg unisce così il patrimonio medievale a una tradizione termale nel Goldener Grund, tra boschi, prati e paesaggi del Taunus.",
    "factLabel": "Lo sapevi?",
    "fact": "La torre Obertorturm è alta 33 metri e si raggiunge con 133 gradini dalla cappella Hohenfeld fino all’antico alloggio del custode.",
    "imageAlt": "Torre Obertorturm e case storiche a graticcio a Bad Camberg",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Bad Camberg – vakwerkoude stad, Kneipp-kuuroord en Obertorturm | Europe Explorer",
    "description": "Ontdek Bad Camberg in Hessen: vakwerkhistorisch centrum, Obertorturm, het grote Amthof en kuurpark aan de rand van de Taunus.",
    "kicker": "Vakwerkstad en Kneipp-kuuroord in de Taunus",
    "lead": "Bad Camberg combineert sfeervolle vakwerkstraatjes, middeleeuwse stadstorens en een lange Kneipp-traditie. De Obertorturm torent boven het historische centrum uit; weiden en bossen leiden naar de groene Taunusheuvels.",
    "support": "Ontdek de oude stad, het kuurpark en bijzondere plekken in de omgeving op de Europe Explorer-kaart.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Een ommuurde stad met een kuurtraditie",
    "story": "Camberg wordt in een oorkonde uit 1000 genoemd als koninklijk domein Cagenberg. In 1281 kreeg de plaats stadsrechten en in de tweede helft van de veertiende eeuw werd ze beschermd door ongeveer een kilometer stadsmuur met dertien torens. De twee historische poorten herinneren aan de tijd waarin Camberg handelsroutes controleerde en tol hief. De Obertorturm, gebouwd in 1392, is tegenwoordig het herkenningsteken van de stad en huisvest het stads- en torenmuseum, met uitzicht richting Taunus. Ernaast liggen de Hohenfeldkapel en de indrukwekkende Amthof: een lange groep vakwerkgebouwen die uit oudere hofcomplexen ontstond en is gerestaureerd voor stedelijk leven, winkels en cultuur. Rond het marktplein staan zorgvuldig bewaarde huizen uit meerdere eeuwen. Het kuurpark, de kruidentuin en Kneipp-voorzieningen geven het historische centrum een rustige, groene aanvulling. Bad Camberg verenigt zo middeleeuws vakwerk met een traditionele kuurfunctie in de Goldener Grund, omgeven door bossen, weiden en Taunuslandschap.",
    "factLabel": "Wist je dat?",
    "fact": "De 33 meter hoge Obertorturm is via 133 treden vanuit de Hohenfeldkapel te beklimmen tot de vroegere woning van de torenwachter.",
    "imageAlt": "Obertorturm en historische vakwerkhuizen in Bad Camberg",
    "back": "Terug naar Europe Explorer"
  }
}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'DE',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){
 const lang=SUPPORTED.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():null
 if(!lang)return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Bad Camberg',containedInPlace:{'@type':'AdministrativeArea',name:'Hesse, Germany'},description:t.description,url:canonical},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:lang==='cs'?'Německo':lang==='de'?'Deutschland':lang==='en'?'Germany':lang==='es'?'Alemania':lang==='fr'?'Allemagne':lang==='it'?'Germania':'Duitsland',item:SITE+'/'+lang+'/places/germany'},{'@type':'ListItem',position:2,name:REGION[lang],item:SITE+'/'+lang+'/places/germany/hessen'},{'@type':'ListItem',position:3,name:'Bad Camberg',item:canonical}]}]
 const relatedHtml=await destinationDiscoveryHtml(lang,'de-bad-camberg')
 const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1500px;margin:auto;padding:0 24px}.topbar{display:flex;align-items:center;justify-content:space-between;padding:22px 0;border-bottom:1px solid #293849}.brand{font:800 22px Manrope,sans-serif;color:#f2b544;text-decoration:none;letter-spacing:-.04em}.nav{display:flex;gap:8px;flex-wrap:wrap}.nav a{color:#b8c5d2;text-decoration:none;padding:7px 9px;font:500 12px 'DM Mono',monospace}.nav a.active{color:#f2b544}.crumb{font:12px 'DM Mono',monospace;color:#93a5b8;margin:26px 0 18px}.crumb a{color:#f2b544;text-decoration:none}.hero{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:40px;align-items:center;padding:16px 0 36px}.eyebrow{font:12px 'DM Mono',monospace;color:#f2b544;text-transform:uppercase;letter-spacing:.1em}.kicker{font:600 16px Manrope,sans-serif;color:#b8c5d2;margin:14px 0}.hero h1{font:800 clamp(38px,6vw,72px)/1.02 Manrope,sans-serif;letter-spacing:-.055em;margin:10px 0 18px}.lead{font-size:18px;line-height:1.6;color:#d4dde6;max-width:680px}.support{font-size:14px;line-height:1.6;color:#9eafc0;margin:20px 0}.cta{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:14px 22px;border-radius:8px;background:#f2b544;color:#172434;font-weight:700;text-decoration:none}.photo{width:100%;height:auto;display:block;border-radius:12px;border:1px solid #344456}.story{max-width:850px;padding:34px 0 48px;border-top:1px solid #293849}.story h2,.related h2{font:700 28px Manrope,sans-serif;color:#f2b544}.story p{font-size:17px;line-height:1.8;color:#d4dde6}.fact{margin:24px 0;padding:20px 24px;border-left:3px solid #f2b544;background:#17283a}.fact h3{margin:0 0 8px;color:#f2b544;font:600 14px 'DM Mono',monospace}.fact p{margin:0;color:#d4dde6;line-height:1.65}.footer{border-top:1px solid #293849;padding:24px 0;color:#8294a8;font-size:12px}.footer a{color:#f2b544}@media(max-width:800px){.hero{grid-template-columns:1fr;gap:24px;padding-top:0}.hero h1{font-size:42px}.lead{font-size:16px}.photo{order:2}.topbar{align-items:flex-start;gap:12px;flex-direction:column}.shell{padding:0 18px}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">EUROPE EXPLORER</a><nav class="nav" aria-label="Language">${languageLinks}</nav></header>
<nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/germany">${escapeHtml(jsonLd[1].itemListElement[0].name)}</a> / <a href="/${lang}/places/germany/hessen">${escapeHtml(REGION[lang])}</a> / Bad Camberg</nav>
<main><section class="hero"><div><div class="eyebrow">${escapeHtml(jsonLd[1].itemListElement[0].name)} · ${escapeHtml(REGION[lang])}</div><p class="kicker">${escapeHtml(t.kicker)}</p><h1>Bad Camberg</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} ↗</a></div><img class="photo" src="${PHOTO.src}" alt="${escapeHtml(t.imageAlt)}" width="1356" height="2020" fetchpriority="high"></section>
<section class="story"><h2>${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><aside class="fact"><h3>${escapeHtml(t.factLabel)}</h3><p>${escapeHtml(t.fact)}</p></aside></section>${relatedHtml}</main>
<footer class="footer">Europe Explorer · <a href="/">${escapeHtml(t.back)}</a> · <a href="${PHOTO.filePage}">Photo: ${escapeHtml(PHOTO.author)}</a> · <a href="${PHOTO.licenseUrl}">${escapeHtml(PHOTO.license)}</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300'}})
}
