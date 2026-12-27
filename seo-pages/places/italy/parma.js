import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'
const SITE='https://europe-explorer.org',SLUG='/places/italy/parma',ID='it-parma',CENTER={lat:'44.8015',lon:'10.3279',zoom:'16'},LOCALES=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Parma%20Dom%20und%20Baptisterium4.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Parma_Dom_und_Baptisterium4.jpg","author":"unknown","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":1280,"height":852}
const COUNTRY={cs:'Itálie',de:'Italien',en:'Italy',es:'Italia',fr:'Italie',it:'Italia',nl:'Italië'}
function escapeHtml(v=''){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c])}
const T={
  "cs": {
    "locale": "cs_IT",
    "title": "Parma – románský dóm, růžový baptisterium a město gastronomie | Europe Explorer",
    "description": "Objevte Parmu: románský dóm, růžový baptisterium, palác Pilotta, hudební tradici a gastronomii UNESCO.",
    "kicker": "PARMA · EMILIA-ROMAGNA",
    "lead": "Parma propojuje středověké umění, velkolepé divadlo, hudební dědictví a proslulou gastronomii v elegantním historickém centru.",
    "support": "Na mapě najděte Piazza Duomo, katedrálu, baptisterium, komplex Pilotta i náměstí Garibaldi.",
    "cta": "Prozkoumat Parmu na mapě",
    "storyTitle": "Piazza Duomo: románské umění a chuťová tradice Parmy",
    "story": "Srdcem Parmy je Piazza Duomo, kde stojí románská katedrála, osmiboké baptisterium obložené růžovým veronským mramorem a biskupský palác. Katedrála byla vysvěcena roku 1106 a její kupoli proslavil Correggiův freskový výjev Nanebevzetí Panny Marie. Nedaleko se rozkládá Palazzo della Pilotta s Farneseho divadlem, Národní galerií a knihovnou Palatina. Parma je zároveň městem hudby, spojeným s Verdim a Toscaninim, a od roku 2015 také městem gastronomie UNESCO. Prosciutto di Parma a Parmigiano Reggiano jsou součástí širší kultury Food Valley, která propojuje místní řemeslo, krajinu a kulinářské dědictví.",
    "factLabel": "Věděli jste?",
    "fact": "Parma získala titul UNESCO Creative City of Gastronomy v prosinci 2015.",
    "imageAlt": "Historické náměstí Piazza Duomo v Parmě s katedrálou a baptisteriem",
    "back": "Zpět do Europe Explorer"
  },
  "de": {
    "locale": "de_IT",
    "title": "Parma – romanischer Dom, rosa Baptisterium und UNESCO-Gastronomiestadt | Europe Explorer",
    "description": "Entdecken Sie Parma mit Dom, rosa Baptisterium, Palazzo della Pilotta, Musikgeschichte und UNESCO-Gastronomie.",
    "kicker": "PARMA · EMILIA-ROMAGNA",
    "lead": "Parma vereint mittelalterliche Kunst, prachtvolles Theater, musikalisches Erbe und berühmte Küche in einer eleganten Altstadt.",
    "support": "Entdecken Sie Piazza Duomo, Dom, Baptisterium, den Pilotta-Komplex und Piazza Garibaldi auf der Karte.",
    "cta": "Parma auf der Karte entdecken",
    "storyTitle": "Piazza Duomo: romanische Kunst und Parmas kulinarisches Erbe",
    "story": "Im Herzen Parmas liegt die Piazza Duomo mit dem romanischen Dom, dem achteckigen Baptisterium aus rosa Veroneser Marmor und dem Bischofspalast. Der Dom wurde 1106 geweiht; seine Kuppel ist durch Correggios Fresko der Himmelfahrt Mariens berühmt. In der Nähe befindet sich der Palazzo della Pilotta mit dem Farnese-Theater, der Nationalgalerie und der Biblioteca Palatina. Parma ist auch eine Musikstadt, verbunden mit Verdi und Toscanini, und seit 2015 UNESCO Creative City of Gastronomy. Prosciutto di Parma und Parmigiano Reggiano stehen für die Food Valley und ihre traditionsreiche kulinarische Kultur.",
    "factLabel": "Schon gewusst?",
    "fact": "Parma wurde im Dezember 2015 zur UNESCO Creative City of Gastronomy ernannt.",
    "imageAlt": "Piazza Duomo in Parma mit historischem Dom und Baptisterium",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_IT",
    "title": "Parma – Romanesque cathedral, pink Baptistery and UNESCO City of Gastronomy | Europe Explorer",
    "description": "Explore Parma’s cathedral, pink-marble Baptistery, Palazzo della Pilotta, musical heritage and UNESCO-recognised food culture.",
    "kicker": "PARMA · EMILIA-ROMAGNA",
    "lead": "Parma brings medieval art, grand theatre, musical heritage and celebrated cuisine together in an elegant historic centre.",
    "support": "Find Piazza Duomo, the cathedral, Baptistery, Pilotta complex and Piazza Garibaldi on the map.",
    "cta": "Explore Parma on the map",
    "storyTitle": "Piazza Duomo: Romanesque art and Parma’s food heritage",
    "story": "Parma’s historic heart is Piazza Duomo, home to the Romanesque cathedral, an octagonal Baptistery clad in pink Verona marble and the Bishop’s Palace. The cathedral was consecrated in 1106, and its dome is renowned for Correggio’s fresco of the Assumption of the Virgin. Nearby, the Palazzo della Pilotta houses the Farnese Theatre, National Gallery and Palatine Library. Parma is also a city of music, associated with Verdi and Toscanini, and became a UNESCO Creative City of Gastronomy in 2015. Prosciutto di Parma and Parmigiano Reggiano are emblematic of the wider Food Valley, where local craft, landscape and culinary heritage meet.",
    "factLabel": "Did you know?",
    "fact": "Parma was designated a UNESCO Creative City of Gastronomy in December 2015.",
    "imageAlt": "Parma’s historic Piazza Duomo with the cathedral and Baptistery",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_IT",
    "title": "Parma – catedral románica, baptisterio rosa y ciudad UNESCO de gastronomía | Europe Explorer",
    "description": "Descubre Parma: catedral, baptisterio de mármol rosa, Palazzo della Pilotta, música y gastronomía reconocida por la UNESCO.",
    "kicker": "PARMA · EMILIA-ROMAGNA",
    "lead": "Parma reúne arte medieval, teatro monumental, legado musical y una gastronomía célebre en un elegante centro histórico.",
    "support": "Localiza en el mapa Piazza Duomo, la catedral, el baptisterio, el complejo Pilotta y Piazza Garibaldi.",
    "cta": "Explorar Parma en el mapa",
    "storyTitle": "Piazza Duomo: arte románico y cultura gastronómica de Parma",
    "story": "El corazón histórico de Parma es Piazza Duomo, con la catedral románica, el baptisterio octogonal revestido de mármol rosa de Verona y el palacio episcopal. La catedral fue consagrada en 1106 y su cúpula es famosa por el fresco de Correggio sobre la Asunción de la Virgen. Cerca se encuentra el Palazzo della Pilotta, que alberga el Teatro Farnese, la Galería Nacional y la Biblioteca Palatina. Parma también es una ciudad musical vinculada a Verdi y Toscanini, y desde 2015 es Ciudad Creativa de la Gastronomía de la UNESCO. El Prosciutto di Parma y el Parmigiano Reggiano representan la tradición culinaria de la Food Valley.",
    "factLabel": "¿Sabías que…?",
    "fact": "Parma fue designada Ciudad Creativa de la Gastronomía de la UNESCO en diciembre de 2015.",
    "imageAlt": "Piazza Duomo de Parma con la catedral histórica y el baptisterio",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_IT",
    "title": "Parme – cathédrale romane, baptistère rose et ville UNESCO de gastronomie | Europe Explorer",
    "description": "Découvrez Parme : cathédrale, baptistère en marbre rose, Palazzo della Pilotta, musique et gastronomie reconnue par l’UNESCO.",
    "kicker": "PARME · ÉMILIE-ROMAGNE",
    "lead": "Parme associe art médiéval, théâtre majestueux, héritage musical et gastronomie réputée dans un centre historique élégant.",
    "support": "Repérez sur la carte la Piazza Duomo, la cathédrale, le baptistère, le complexe Pilotta et la Piazza Garibaldi.",
    "cta": "Explorer Parme sur la carte",
    "storyTitle": "Piazza Duomo : art roman et patrimoine gastronomique de Parme",
    "story": "Le cœur historique de Parme est la Piazza Duomo, avec sa cathédrale romane, son baptistère octogonal revêtu de marbre rose de Vérone et le palais épiscopal. La cathédrale fut consacrée en 1106 et sa coupole est célèbre pour la fresque de Correggio représentant l’Assomption de la Vierge. À proximité, le Palazzo della Pilotta abrite le théâtre Farnèse, la Galerie nationale et la bibliothèque Palatine. Parme est aussi une ville de musique associée à Verdi et Toscanini, et une Ville créative de gastronomie de l’UNESCO depuis 2015. Le Prosciutto di Parma et le Parmigiano Reggiano incarnent la tradition culinaire de la Food Valley.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Parme a été désignée Ville créative de gastronomie de l’UNESCO en décembre 2015.",
    "imageAlt": "Piazza Duomo à Parme avec la cathédrale historique et le baptistère",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Parma – Duomo romanico, Battistero rosa e Città UNESCO della Gastronomia | Europe Explorer",
    "description": "Scopri Parma: Duomo, Battistero in marmo rosa, Palazzo della Pilotta, tradizione musicale e gastronomia UNESCO.",
    "kicker": "PARMA · EMILIA-ROMAGNA",
    "lead": "Parma unisce arte medievale, teatro monumentale, tradizione musicale e cucina celebre in un elegante centro storico.",
    "support": "Sulla mappa trova Piazza Duomo, il Duomo, il Battistero, il complesso della Pilotta e Piazza Garibaldi.",
    "cta": "Esplora Parma sulla mappa",
    "storyTitle": "Piazza Duomo tra arte romanica e cultura gastronomica",
    "story": "Il cuore storico di Parma è Piazza Duomo, con il Duomo romanico, il Battistero ottagonale rivestito di marmo rosa di Verona e il Palazzo Vescovile. La cattedrale fu consacrata nel 1106 e la sua cupola è celebre per l’affresco del Correggio dedicato all’Assunzione della Vergine. Poco distante, il Palazzo della Pilotta ospita il Teatro Farnese, la Galleria Nazionale e la Biblioteca Palatina. Parma è anche una città di musica legata a Verdi e Toscanini e dal 2015 è Città Creativa UNESCO per la Gastronomia. Prosciutto di Parma e Parmigiano Reggiano rappresentano la tradizione della Food Valley.",
    "factLabel": "Lo sapevi?",
    "fact": "Parma è stata designata Città Creativa UNESCO per la Gastronomia nel dicembre 2015.",
    "imageAlt": "Piazza Duomo a Parma con il Duomo storico e il Battistero",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_IT",
    "title": "Parma – romaanse kathedraal, roze baptisterium en UNESCO-gastronomiestad | Europe Explorer",
    "description": "Ontdek Parma met de kathedraal, het roze baptisterium, Palazzo della Pilotta, muziekerfgoed en UNESCO-gastronomie.",
    "kicker": "PARMA · EMILIA-ROMAGNA",
    "lead": "Parma brengt middeleeuwse kunst, een indrukwekkend theater, muziekerfgoed en beroemde gastronomie samen in een elegante historische binnenstad.",
    "support": "Vind Piazza Duomo, de kathedraal, het baptisterium, het Pilotta-complex en Piazza Garibaldi op de kaart.",
    "cta": "Ontdek Parma op de kaart",
    "storyTitle": "Piazza Duomo: romaanse kunst en Parmas culinaire erfgoed",
    "story": "Het historische hart van Parma is Piazza Duomo, met de romaanse kathedraal, het achthoekige baptisterium bekleed met roze marmer uit Verona en het bisschoppelijk paleis. De kathedraal werd in 1106 ingewijd en de koepel is beroemd om Correggio’s fresco van de Tenhemelopneming van Maria. Vlakbij ligt Palazzo della Pilotta, met het Farnese-theater, de Nationale Galerie en de Palatina-bibliotheek. Parma is ook een muziekstad, verbonden met Verdi en Toscanini, en werd in 2015 UNESCO Creative City of Gastronomy. Prosciutto di Parma en Parmigiano Reggiano staan symbool voor de culinaire traditie van de Food Valley.",
    "factLabel": "Wist je dat?",
    "fact": "Parma werd in december 2015 uitgeroepen tot UNESCO Creative City of Gastronomy.",
    "imageAlt": "Piazza Duomo in Parma met de historische kathedraal en het baptisterium",
    "back": "Terug naar Europe Explorer"
  }
}
const SUPPORTED=Object.keys(T)
function mapUrl(lang){const p=new URLSearchParams({view:'map',country:'IT',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return '/?'+p.toString()}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():null;if(!lang)return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}});const t=T[lang],cityName=({cs:'Parma',de:'Parma',en:'Parma',es:'Parma',fr:'Parme',it:'Parma',nl:'Parma'})[lang],canonical=SITE+'/'+lang+SLUG,alternates=SUPPORTED.map(c=>'<link rel="alternate" hreflang="'+c+'" href="'+SITE+'/'+c+SLUG+'">').join('\n'),languageLinks=SUPPORTED.map(c=>'<a href="/'+c+SLUG+'" hreflang="'+c+'" lang="'+c+'"'+(c===lang?' aria-current="page" class="active"':'')+'>'+c.toUpperCase()+'</a>').join('');const jsonLd=[{'@context':'https://schema.org','@type':'City',name:cityName,containedInPlace:{'@type':'AdministrativeArea',name:'Province of Parma, Emilia-Romagna'},description:t.description,url:canonical},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/italy'},{'@type':'ListItem',position:2,name:cityName,item:canonical}]}];const relatedHtml=await destinationDiscoveryHtml(lang,ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.cta span{font-size:19px}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero"><div class="crumb"><div class="eyebrow"><a href="/${lang}/places/italy">${escapeHtml(COUNTRY[lang])}</a><span>·</span><span aria-current="page">${escapeHtml(cityName)}</span></div></div><div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(cityName)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="852" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>${relatedHtml}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
