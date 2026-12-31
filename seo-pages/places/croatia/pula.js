import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/croatia/pula'
const DESTINATION_ID='hr-pula'
const CENTER={lat:'44.8738',lon:'13.8413',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Pula%20Arena%2C%20Croatia.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Pula%20Arena%2C%20Croatia.jpg","author":"Viktar Palstsiuk","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":3000,"height":4000}
const T={
  "cs": {
    "country": "Chorvatsko",
    "name": "Pula",
    "title": "Pula – římský amfiteátr a historické přístavní město | Europe Explorer",
    "description": "Objevte Pulu na jihu Istrie, její římskou arénu, antické památky, historické centrum a pobřežní atmosféru.",
    "eyebrow": "CHORVATSKO · JIŽNÍ ISTRIE",
    "kicker": "Římské dědictví u modrého Jadranu",
    "lead": "Pula na jižním cípu Istrie spojuje živé přístavní město s mimořádně zachovalými římskými památkami. Její slavná aréna dodnes připomíná antický význam města.",
    "storyTitle": "Antické město, které stále žije u moře",
    "story": "Pula patří k nejvýraznějším historickým městům Istrie. Její římský amfiteátr, známý jako Arena, patří k nejzachovalejším antickým stavbám svého druhu a dodnes slouží koncertům i kulturním akcím. V centru se dochoval Sergiův vítězný oblouk, Herkulova brána i pozůstatky římského fóra s Augustovým chrámem. Město má dlouhou přístavní tradici a jeho vrstvy historie se promítají do ulic, náměstí i pobřeží. Pula není jen archeologickou kulisou: funguje jako každodenní istrijské centrum, odkud se snadno vyráží k plážím, zátokám a dalším městům poloostrova. Procházka od arény starými ulicemi k nábřeží ukazuje, jak přirozeně se zde antika prolíná se současným životem.",
    "factLabel": "Věděli jste?",
    "fact": "Pulská Arena je jedním z mála římských amfiteátrů, které si zachovaly téměř celý obvodový plášť.",
    "support": "Prozkoumejte na mapě Europe Explorer římskou Arenu, historické centrum i pulské nábřeží.",
    "cta": "Objevit Pulu na mapě",
    "imageAlt": "Římský amfiteátr Arena v Pule"
  },
  "de": {
    "country": "Kroatien",
    "name": "Pula",
    "title": "Pula – römisches Amphitheater und historische Hafenstadt | Europe Explorer",
    "description": "Entdecken Sie Pula im Süden Istriens mit seiner römischen Arena, antiken Sehenswürdigkeiten, Altstadt und maritimen Atmosphäre.",
    "eyebrow": "KROATIEN · SÜDISTRien",
    "kicker": "Römisches Erbe am blauen Adriatischen Meer",
    "lead": "Pula an der Südspitze Istriens verbindet eine lebendige Hafenstadt mit außergewöhnlich gut erhaltenen römischen Bauwerken. Die berühmte Arena erinnert bis heute an die Bedeutung der Stadt in der Antike.",
    "storyTitle": "Eine antike Stadt, die am Meer weiterlebt",
    "story": "Pula zählt zu den markantesten historischen Städten Istriens. Ihr römisches Amphitheater, die Arena, gehört zu den besterhaltenen antiken Bauwerken dieser Art und wird noch heute für Konzerte und Kulturveranstaltungen genutzt. Im Zentrum stehen außerdem der Sergierbogen, das Herkulestor und die Überreste des römischen Forums mit dem Augustus-Tempel. Die Stadt besitzt eine lange Hafengeschichte; ihre historischen Schichten prägen Straßen, Plätze und die Küste. Pula ist keine bloße archäologische Kulisse, sondern ein lebendiges istrisches Zentrum, von dem aus Strände, Buchten und andere Orte der Halbinsel leicht erreichbar sind. Ein Spaziergang von der Arena durch die alten Gassen bis zur Uferpromenade zeigt, wie selbstverständlich Antike und heutiges Stadtleben ineinandergreifen.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Arena von Pula zählt zu den wenigen römischen Amphitheatern, deren Außenring fast vollständig erhalten ist.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die römische Arena, die Altstadt und die Uferpromenade von Pula.",
    "cta": "Pula auf der Karte entdecken",
    "imageAlt": "Das römische Amphitheater Arena in Pula"
  },
  "en": {
    "country": "Croatia",
    "name": "Pula",
    "title": "Pula – Roman amphitheatre and historic harbour city | Europe Explorer",
    "description": "Explore Pula in southern Istria, from its Roman Arena and ancient landmarks to the historic centre and waterfront.",
    "eyebrow": "CROATIA · SOUTHERN ISTRIA",
    "kicker": "Roman heritage beside the blue Adriatic",
    "lead": "At the southern tip of Istria, Pula blends a lively harbour city with remarkably preserved Roman monuments. Its celebrated Arena still recalls the city’s importance in the ancient world.",
    "storyTitle": "An ancient city still alive by the sea",
    "story": "Pula is one of Istria’s most distinctive historic cities. Its Roman amphitheatre, known as the Arena, is among the best-preserved ancient buildings of its kind and still hosts concerts and cultural events. The centre also retains the Arch of the Sergii, the Gate of Hercules and remains of the Roman forum beside the Temple of Augustus. Pula has a long maritime tradition, and successive layers of history can be read in its streets, squares and waterfront. It is not simply an archaeological backdrop: the city remains a lively Istrian hub, with beaches, coves and other towns on the peninsula within easy reach. Walking from the Arena through the old streets towards the harbour reveals how naturally ancient heritage and contemporary life coexist here.",
    "factLabel": "Did you know?",
    "fact": "Pula’s Arena is one of the few Roman amphitheatres to retain almost its entire outer wall.",
    "support": "Explore the Roman Arena, historic centre and waterfront of Pula on the Europe Explorer map.",
    "cta": "Discover Pula on the map",
    "imageAlt": "The Roman Arena amphitheatre in Pula"
  },
  "es": {
    "country": "Croacia",
    "name": "Pula",
    "title": "Pula – anfiteatro romano y ciudad portuaria histórica | Europe Explorer",
    "description": "Descubre Pula, en el sur de Istria, con su Arena romana, monumentos antiguos, centro histórico y ambiente marítimo.",
    "eyebrow": "CROACIA · ISTRIA MERIDIONAL",
    "kicker": "Herencia romana junto al Adriático azul",
    "lead": "En el extremo sur de Istria, Pula combina una ciudad portuaria activa con monumentos romanos excepcionalmente conservados. Su célebre Arena recuerda todavía la importancia de la ciudad en la Antigüedad.",
    "storyTitle": "Una ciudad antigua que sigue viva junto al mar",
    "story": "Pula es una de las ciudades históricas más singulares de Istria. Su anfiteatro romano, conocido como Arena, figura entre los monumentos antiguos mejor conservados de su tipo y aún acoge conciertos y actos culturales. En el centro también se encuentran el arco de los Sergios, la puerta de Hércules y los restos del foro romano junto al templo de Augusto. La ciudad mantiene una larga tradición portuaria y sus distintas épocas se reflejan en calles, plazas y litoral. Pula no es solo un escenario arqueológico: sigue siendo un centro istriano dinámico, desde el que se llega fácilmente a playas, calas y otras localidades de la península. El paseo desde la Arena por las calles antiguas hasta el paseo marítimo muestra cómo conviven aquí el legado clásico y la vida actual.",
    "factLabel": "¿Sabías que…?",
    "fact": "La Arena de Pula es uno de los pocos anfiteatros romanos que conserva casi todo su muro exterior.",
    "support": "Explora en el mapa de Europe Explorer la Arena romana, el centro histórico y el paseo marítimo de Pula.",
    "cta": "Descubrir Pula en el mapa",
    "imageAlt": "El anfiteatro romano Arena de Pula"
  },
  "fr": {
    "country": "Croatie",
    "name": "Pula",
    "title": "Pula – amphithéâtre romain et ville portuaire historique | Europe Explorer",
    "description": "Découvrez Pula, au sud de l’Istrie, son Arena romaine, ses monuments antiques, son centre historique et son front de mer.",
    "eyebrow": "CROATIE · ISTRIE MÉRIDIONALE",
    "kicker": "Héritage romain au bord de l’Adriatique bleue",
    "lead": "À la pointe sud de l’Istrie, Pula associe une ville portuaire animée à des monuments romains remarquablement préservés. Sa célèbre Arena rappelle encore l’importance de la cité dans l’Antiquité.",
    "storyTitle": "Une cité antique toujours vivante au bord de la mer",
    "story": "Pula est l’une des villes historiques les plus marquantes d’Istrie. Son amphithéâtre romain, appelé Arena, compte parmi les monuments antiques les mieux conservés de son genre et accueille encore concerts et événements culturels. Le centre abrite aussi l’arc des Sergii, la porte d’Hercule et les vestiges du forum romain près du temple d’Auguste. La ville possède une longue tradition portuaire et ses différentes époques se lisent dans les rues, les places et le littoral. Pula n’est pas un simple décor archéologique : elle reste un centre istrien vivant, d’où plages, criques et autres villes de la péninsule sont facilement accessibles. En marchant de l’Arena dans les ruelles anciennes jusqu’au front de mer, on voit combien patrimoine antique et vie contemporaine s’y mêlent naturellement.",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’Arena de Pula est l’un des rares amphithéâtres romains à avoir conservé presque toute son enceinte extérieure.",
    "support": "Explorez sur la carte Europe Explorer l’Arena romaine, le centre historique et le front de mer de Pula.",
    "cta": "Découvrir Pula sur la carte",
    "imageAlt": "L’amphithéâtre romain Arena de Pula"
  },
  "it": {
    "country": "Croazia",
    "name": "Pula",
    "title": "Pula – anfiteatro romano e storica città portuale | Europe Explorer",
    "description": "Scopri Pola, nel sud dell’Istria, con la sua Arena romana, i monumenti antichi, il centro storico e il lungomare.",
    "eyebrow": "CROAZIA · ISTRIA MERIDIONALE",
    "kicker": "L’eredità romana sull’Adriatico blu",
    "lead": "All’estremità meridionale dell’Istria, Pola unisce una vivace città portuale a monumenti romani straordinariamente conservati. La celebre Arena ricorda ancora l’importanza della città nell’antichità.",
    "storyTitle": "Una città antica che vive ancora sul mare",
    "story": "Pola è una delle città storiche più rappresentative dell’Istria. Il suo anfiteatro romano, chiamato Arena, è tra gli edifici antichi meglio conservati del suo genere e ospita ancora concerti ed eventi culturali. Nel centro si trovano anche l’Arco dei Sergi, la Porta di Ercole e i resti del foro romano accanto al Tempio di Augusto. La città vanta una lunga tradizione portuale e le diverse epoche si leggono nelle strade, nelle piazze e sul lungomare. Pola non è soltanto uno scenario archeologico: è un centro istriano vivace, da cui si raggiungono facilmente spiagge, baie e altre località della penisola. Camminando dall’Arena attraverso le vie antiche fino al porto, si scopre quanto naturalmente convivano qui patrimonio classico e vita contemporanea.",
    "factLabel": "Lo sapevi?",
    "fact": "L’Arena di Pola è uno dei pochi anfiteatri romani che conserva quasi tutto il suo anello esterno.",
    "support": "Esplora sulla mappa Europe Explorer l’Arena romana, il centro storico e il lungomare di Pola.",
    "cta": "Scopri Pola sulla mappa",
    "imageAlt": "L’anfiteatro romano Arena di Pola"
  },
  "nl": {
    "country": "Kroatië",
    "name": "Pula",
    "title": "Pula – Romeins amfitheater en historische havenstad | Europe Explorer",
    "description": "Ontdek Pula in Zuid-Istrië, met de Romeinse Arena, antieke monumenten, het historische centrum en de boulevard.",
    "eyebrow": "KROATIË · ZUID-ISTRië",
    "kicker": "Romeins erfgoed aan de blauwe Adriatische Zee",
    "lead": "Op de zuidpunt van Istrië combineert Pula een levendige havenstad met opmerkelijk goed bewaarde Romeinse monumenten. De beroemde Arena herinnert nog altijd aan het belang van de stad in de oudheid.",
    "storyTitle": "Een oude stad die aan zee volop leeft",
    "story": "Pula is een van de meest karakteristieke historische steden van Istrië. Het Romeinse amfitheater, bekend als de Arena, behoort tot de best bewaarde antieke bouwwerken in zijn soort en biedt nog steeds plaats aan concerten en culturele evenementen. In het centrum staan ook de Boog van de Sergii, de Herculespoort en resten van het Romeinse forum bij de Tempel van Augustus. De stad heeft een lange maritieme traditie; verschillende historische lagen zijn zichtbaar in straten, pleinen en langs de kust. Pula is geen archeologisch decor, maar een levendig Istrisch centrum met stranden, baaien en andere plaatsen op het schiereiland binnen handbereik. Een wandeling van de Arena door oude straatjes naar de haven laat zien hoe vanzelfsprekend het antieke erfgoed en het moderne stadsleven hier samengaan.",
    "factLabel": "Wist je dat?",
    "fact": "De Arena van Pula is een van de weinige Romeinse amfitheaters waarvan bijna de hele buitenmuur bewaard bleef.",
    "support": "Verken op de Europe Explorer-kaart de Romeinse Arena, het historische centrum en de boulevard van Pula.",
    "cta": "Ontdek Pula op de kaart",
    "imageAlt": "Het Romeinse amfitheater Arena in Pula"
  }
}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function mapUrl(lang){const params=new URLSearchParams({view:'map',country:'HR',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return '/?'+params.toString()}
export async function onRequestGet({params}){
 const lang=SUPPORTED.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():null
 if(!lang)return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=T[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const jsonLd=[{'@context':'https://schema.org','@type':'City',name:t.name,alternateName:['Istria','Istrien','Istrie','Istria','Istrië'],containedInPlace:{'@type':'AdministrativeArea',name:'Istria County'},description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:CENTER.lat,longitude:CENTER.lon}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+'/places/croatia/istria'},{'@type':'ListItem',position:2,name:t.name,item:canonical}]}]
 const discovery=await destinationDiscoveryHtml({destinationId:DESTINATION_ID,lang})
 const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${lang}_HR"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow:before{content:"";width:25px;height:1px;background:#f2a65a}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero"><div class="crumb"><div class="eyebrow">${escapeHtml(t.eyebrow)} · <span aria-current="page">${escapeHtml(t.name)}</span></div></div><div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(t.name)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="3000" height="4000" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.country)} ↗</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
