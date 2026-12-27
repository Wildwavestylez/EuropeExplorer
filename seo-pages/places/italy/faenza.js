import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'
const SITE='https://europe-explorer.org',SLUG='/places/italy/faenza',ID='it-faenza',CENTER={lat:'44.2857',lon:'11.8833',zoom:'16'},LOCALES=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Piazza_del_Popolo_Faenza.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/Category:Piazza_del_Popolo_(Faenza)","author":"Commons contributors","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":1280,"height":853}
const COUNTRY={cs:'Itálie',de:'Italien',en:'Italy',es:'Italia',fr:'Italie',it:'Italia',nl:'Italië'}
function escapeHtml(v=''){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c])}
const T={
  "cs": {
    "locale": "cs_IT",
    "title": "Faenza – keramické umění a historické centrum | Europe Explorer",
    "description": "Objevte Faenzu, město proslulé majolikovou keramikou, Museo Internazionale delle Ceramiche, náměstím Piazza del Popolo a historickými paláci.",
    "kicker": "FAENZA · EMILIA-ROMAGNA",
    "lead": "Faenza spojuje živou keramickou tradici s elegantním historickým centrem, renesančními paláci a kulturním dědictvím Emilia-Romagna.",
    "support": "Na mapě najděte Piazza del Popolo, katedrálu, Palazzo del Podestà a Mezinárodní muzeum keramiky.",
    "cta": "Prozkoumat Faenzu na mapě",
    "storyTitle": "Město, které dalo jméno faience",
    "story": "Faenza je po staletí spojena s výrobou zdobené keramiky, jejíž tradice proslavila italské majoliky po celé Evropě. Francouzský výraz „faïence“ odkazuje právě na nádobí a keramiku inspirovanou výrobky tohoto města. Museo Internazionale delle Ceramiche uchovává rozsáhlou sbírku keramiky od starověku po současnost a představuje Faenzu jako jedno z významných center keramického umění. V historickém jádru se setkávají Piazza del Popolo a Piazza della Libertà, obklopené podloubími, městskými paláci a katedrálou San Pietro Apostolo. Palazzo del Podestà a Palazzo Manfredi připomínají středověké a renesanční vrstvy místní historie. Faenza není jen muzeem řemesla: její tradiční dílny, kulturní instituce a kompaktní centrum stále propojují každodenní život s uměleckou identitou města.",
    "factLabel": "Věděli jste?",
    "fact": "Slovo „faïence“ pro dekorovanou keramiku vychází z názvu Faenza, jejíž majoliková tradice se rozšířila po Evropě.",
    "imageAlt": "Historické náměstí Piazza del Popolo ve Faenze",
    "back": "Zpět do Europe Explorer"
  },
  "de": {
    "locale": "de_IT",
    "title": "Faenza – Keramikkunst und historisches Zentrum | Europe Explorer",
    "description": "Entdecken Sie Faenza, berühmt für Majolika, das Internationale Keramikmuseum, die Piazza del Popolo und historische Paläste.",
    "kicker": "FAENZA · EMILIA-ROMAGNA",
    "lead": "Faenza verbindet eine lebendige Keramiktradition mit einer eleganten Altstadt, Renaissancepalästen und dem Kulturerbe der Emilia-Romagna.",
    "support": "Finden Sie auf der Karte die Piazza del Popolo, die Kathedrale, den Palazzo del Podestà und das Internationale Keramikmuseum.",
    "cta": "Faenza auf der Karte entdecken",
    "storyTitle": "Eine Stadt, die der Faience ihren Namen gab",
    "story": "Faenza ist seit Jahrhunderten mit der Herstellung dekorierter Keramik verbunden, deren Tradition die italienische Majolika in ganz Europa bekannt machte. Der französische Begriff „faïence“ für Keramik verweist auf die Waren und Kunstfertigkeit dieser Stadt. Das Museo Internazionale delle Ceramiche bewahrt eine umfangreiche Sammlung von der Antike bis zur Gegenwart und zeigt Faenza als bedeutendes Zentrum der Keramikkunst. Im historischen Kern treffen die Piazza del Popolo und die Piazza della Libertà aufeinander, umgeben von Arkaden, Stadtpalästen und der Kathedrale San Pietro Apostolo. Der Palazzo del Podestà und der Palazzo Manfredi erinnern an mittelalterliche und Renaissance-Epochen. Faenza ist nicht nur ein Museum des Handwerks: Werkstätten, Kulturinstitutionen und die kompakte Altstadt verbinden bis heute den Alltag mit der künstlerischen Identität der Stadt.",
    "factLabel": "Schon gewusst?",
    "fact": "Der Begriff „faïence“ für dekorierte Keramik leitet sich vom Namen Faenza ab, dessen Majolikatradition sich in Europa verbreitete.",
    "imageAlt": "Historische Piazza del Popolo in Faenza",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_IT",
    "title": "Faenza – ceramic art and historic centre | Europe Explorer",
    "description": "Discover Faenza, renowned for maiolica ceramics, the International Museum of Ceramics, Piazza del Popolo and historic palaces.",
    "kicker": "FAENZA · EMILIA-ROMAGNA",
    "lead": "Faenza brings a living ceramic tradition together with an elegant historic centre, Renaissance palaces and Emilia-Romagna’s cultural heritage.",
    "support": "Find Piazza del Popolo, the cathedral, Palazzo del Podestà and the International Museum of Ceramics on the map.",
    "cta": "Explore Faenza on the map",
    "storyTitle": "The city that gave faience its name",
    "story": "Faenza has been associated for centuries with decorated ceramics, a tradition that helped Italian maiolica become known across Europe. The French word “faïence” for earthenware refers to the wares and craft associated with this city. The Museo Internazionale delle Ceramiche holds an extensive collection from antiquity to the present and presents Faenza as an important centre of ceramic art. In the historic core, Piazza del Popolo and Piazza della Libertà are framed by arcades, civic palaces and the Cathedral of San Pietro Apostolo. Palazzo del Podestà and Palazzo Manfredi recall the city’s medieval and Renaissance layers. Faenza is more than a museum of craft: its workshops, cultural institutions and compact centre continue to connect everyday life with the city’s artistic identity.",
    "factLabel": "Did you know?",
    "fact": "The word “faïence” for decorated pottery derives from Faenza, whose maiolica tradition spread across Europe.",
    "imageAlt": "Historic Piazza del Popolo in Faenza",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_IT",
    "title": "Faenza – arte cerámica y centro histórico | Europe Explorer",
    "description": "Descubre Faenza, famosa por la mayólica, el Museo Internacional de Cerámica, la Piazza del Popolo y sus palacios históricos.",
    "kicker": "FAENZA · EMILIA-ROMAGNA",
    "lead": "Faenza combina una tradición cerámica viva con un elegante centro histórico, palacios renacentistas y el patrimonio cultural de Emilia-Romaña.",
    "support": "Localiza en el mapa la Piazza del Popolo, la catedral, el Palazzo del Podestà y el Museo Internacional de Cerámica.",
    "cta": "Explorar Faenza en el mapa",
    "storyTitle": "La ciudad que dio nombre a la faenza",
    "story": "Faenza está vinculada desde hace siglos a la producción de cerámica decorada, una tradición que hizo famosa la mayólica italiana en toda Europa. El término francés «faïence» para la cerámica esmaltada alude a los productos y al oficio de esta ciudad. El Museo Internacional de Cerámica conserva una extensa colección desde la Antigüedad hasta nuestros días y presenta Faenza como un centro destacado del arte cerámico. En el núcleo histórico se encuentran la Piazza del Popolo y la Piazza della Libertà, rodeadas de soportales, palacios cívicos y la catedral de San Pietro Apostolo. El Palazzo del Podestà y el Palazzo Manfredi evocan las etapas medieval y renacentista. Faenza no es solo un museo de artesanía: sus talleres, instituciones culturales y centro compacto siguen uniendo la vida cotidiana con la identidad artística de la ciudad.",
    "factLabel": "¿Sabías que…?",
    "fact": "La palabra «faïence» para la cerámica decorada deriva del nombre de Faenza, cuya tradición de mayólica se difundió por Europa.",
    "imageAlt": "Piazza del Popolo histórica en Faenza",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_IT",
    "title": "Faenza – art céramique et centre historique | Europe Explorer",
    "description": "Découvrez Faenza, réputée pour sa majolique, le Musée international de la céramique, la Piazza del Popolo et ses palais historiques.",
    "kicker": "FAENZA · ÉMILIE-ROMAGNE",
    "lead": "Faenza associe une tradition céramique vivante à un élégant centre historique, des palais Renaissance et au patrimoine culturel de l’Émilie-Romagne.",
    "support": "Repérez sur la carte la Piazza del Popolo, la cathédrale, le Palazzo del Podestà et le Musée international de la céramique.",
    "cta": "Explorer Faenza sur la carte",
    "storyTitle": "La ville qui a donné son nom à la faïence",
    "story": "Depuis des siècles, Faenza est liée à la production de céramiques décorées, une tradition qui a fait connaître la majolique italienne dans toute l’Europe. Le mot français « faïence » désigne une céramique dont le nom évoque les produits et le savoir-faire de cette ville. Le Museo Internazionale delle Ceramiche conserve une vaste collection de l’Antiquité à nos jours et présente Faenza comme un centre majeur de l’art céramique. Dans le cœur historique, la Piazza del Popolo et la Piazza della Libertà sont bordées d’arcades, de palais municipaux et de la cathédrale San Pietro Apostolo. Le Palazzo del Podestà et le Palazzo Manfredi rappellent les périodes médiévale et Renaissance. Faenza n’est pas seulement un musée de l’artisanat : ses ateliers, institutions culturelles et son centre compact relient encore la vie quotidienne à son identité artistique.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le mot « faïence » désignant la céramique décorée vient du nom de Faenza, dont la tradition de majolique s’est diffusée en Europe.",
    "imageAlt": "Piazza del Popolo historique à Faenza",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Faenza – arte ceramica e centro storico | Europe Explorer",
    "description": "Scopri Faenza, famosa per la maiolica, il Museo Internazionale delle Ceramiche, Piazza del Popolo e i palazzi storici.",
    "kicker": "FAENZA · EMILIA-ROMAGNA",
    "lead": "Faenza unisce una tradizione ceramica viva a un elegante centro storico, palazzi rinascimentali e al patrimonio culturale dell’Emilia-Romagna.",
    "support": "Sulla mappa trova Piazza del Popolo, la cattedrale, Palazzo del Podestà e il Museo Internazionale delle Ceramiche.",
    "cta": "Esplora Faenza sulla mappa",
    "storyTitle": "La città che ha dato il nome alla faience",
    "story": "Faenza è legata da secoli alla produzione di ceramiche decorate, una tradizione che ha reso famosa la maiolica italiana in tutta Europa. Il termine francese «faïence» per la ceramica smaltata richiama i prodotti e la maestria di questa città. Il Museo Internazionale delle Ceramiche custodisce un’ampia collezione dall’antichità ai giorni nostri e presenta Faenza come importante centro dell’arte ceramica. Nel nucleo storico si incontrano Piazza del Popolo e Piazza della Libertà, circondate da portici, palazzi civici e dalla cattedrale di San Pietro Apostolo. Palazzo del Podestà e Palazzo Manfredi ricordano le epoche medievale e rinascimentale. Faenza non è soltanto un museo dell’artigianato: botteghe, istituzioni culturali e centro compatto continuano a collegare la vita quotidiana all’identità artistica della città.",
    "factLabel": "Lo sapevi?",
    "fact": "La parola «faïence» per la ceramica decorata deriva dal nome di Faenza, la cui tradizione di maiolica si diffuse in Europa.",
    "imageAlt": "Piazza del Popolo storica a Faenza",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_IT",
    "title": "Faenza – keramische kunst en historisch centrum | Europe Explorer",
    "description": "Ontdek Faenza, bekend om majolica, het Internationaal Keramiekmuseum, Piazza del Popolo en historische paleizen.",
    "kicker": "FAENZA · EMILIA-ROMAGNA",
    "lead": "Faenza combineert een levende keramiektraditie met een elegante historische binnenstad, renaissancepaleizen en cultureel erfgoed van Emilia-Romagna.",
    "support": "Vind op de kaart Piazza del Popolo, de kathedraal, Palazzo del Podestà en het Internationaal Keramiekmuseum.",
    "cta": "Ontdek Faenza op de kaart",
    "storyTitle": "De stad die faience haar naam gaf",
    "story": "Faenza is al eeuwen verbonden met de productie van versierde keramiek, een traditie die Italiaanse majolica in heel Europa bekend maakte. Het Franse woord „faïence” voor aardewerk verwijst naar de producten en het vakmanschap van deze stad. Het Museo Internazionale delle Ceramiche bewaart een uitgebreide collectie van de oudheid tot nu en toont Faenza als een belangrijk centrum van keramische kunst. In de historische kern liggen Piazza del Popolo en Piazza della Libertà, omringd door arcades, stadspaleizen en de kathedraal San Pietro Apostolo. Palazzo del Podestà en Palazzo Manfredi herinneren aan de middeleeuwse en renaissancegeschiedenis. Faenza is meer dan een ambachtsmuseum: werkplaatsen, culturele instellingen en het compacte centrum verbinden het dagelijks leven nog steeds met de artistieke identiteit van de stad.",
    "factLabel": "Wist je dat?",
    "fact": "Het woord „faïence” voor versierd aardewerk is afgeleid van Faenza, waarvan de majolicatraditie zich door Europa verspreidde.",
    "imageAlt": "Historisch Piazza del Popolo in Faenza",
    "back": "Terug naar Europe Explorer"
  }
}
const SUPPORTED=Object.keys(T)
function mapUrl(lang){const p=new URLSearchParams({view:'map',country:'IT',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return '/?'+p.toString()}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():null;if(!lang)return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}});const t=T[lang],cityName=({cs:'Faenza',de:'Faenza',en:'Faenza',es:'Faenza',fr:'Faenza',it:'Faenza',nl:'Faenza'})[lang],canonical=SITE+'/'+lang+SLUG,alternates=SUPPORTED.map(c=>'<link rel="alternate" hreflang="'+c+'" href="'+SITE+'/'+c+SLUG+'">').join('\n'),languageLinks=SUPPORTED.map(c=>'<a href="/'+c+SLUG+'" hreflang="'+c+'" lang="'+c+'"'+(c===lang?' aria-current="page" class="active"':'')+'>'+c.toUpperCase()+'</a>').join('');const jsonLd=[{'@context':'https://schema.org','@type':'City',name:cityName,containedInPlace:{'@type':'AdministrativeArea',name:'Province of Ravenna, Emilia-Romagna'},description:t.description,url:canonical},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/italy'},{'@type':'ListItem',position:2,name:cityName,item:canonical}]}];const relatedHtml=await destinationDiscoveryHtml(lang,ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.cta span{font-size:19px}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero"><div class="crumb"><div class="eyebrow"><a href="/${lang}/places/italy">${escapeHtml(COUNTRY[lang])}</a><span>·</span><span aria-current="page">${escapeHtml(cityName)}</span></div></div><div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(cityName)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="852" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>${relatedHtml}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
