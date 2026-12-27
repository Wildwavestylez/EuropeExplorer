import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'
const SITE='https://europe-explorer.org',SLUG='/places/italy/scandiano',ID='it-scandiano',CENTER={lat:'44.5982',lon:'10.6914',zoom:'16'},LOCALES=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/La_Rocca_di_Scandiano.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:La_Rocca_di_Scandiano.jpg","author":"PhotoVim","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":1280,"height":856}
const COUNTRY={cs:'Itálie',de:'Italien',en:'Italy',es:'Italia',fr:'Italie',it:'Italia',nl:'Italië'}
function escapeHtml(v=''){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c])}
const T={
  "cs": {
    "locale": "cs_IT",
    "title": "Scandiano – pevnost Rocca dei Boiardo a historické město | Europe Explorer",
    "description": "Objevte Scandiano, pevnost Rocca dei Boiardo, literární dědictví Mattea Maria Boiarda a vinařskou krajinu Emilia-Romagna.",
    "kicker": "SCANDIANO · EMILIA-ROMAGNA",
    "lead": "Scandiano spojuje středověkou pevnost, renesanční literární tradici a živou krajinu Emilia-Romagna.",
    "support": "Na mapě najděte Rocca dei Boiardo, historické centrum a kostel Santa Maria.",
    "cta": "Prozkoumat Scandiano na mapě",
    "storyTitle": "Pevnost Boiardů a město renesančního básníka",
    "story": "Scandiano se rozvíjelo kolem Rocca dei Boiardo, pevnosti spojené s rodem Boiardů a básníkem Matteem Mariou Boiardem, autorem renesančního eposu Orlando innamorato. Její nádvoří, věže a historické místnosti připomínají šlechtické i kulturní dějiny oblasti. Město leží na úpatí Apenin v krajině zemědělství a vinařství; kompaktní centrum si uchovává tradiční ulice a kostely. Scandiano nabízí spojení hradu, literární historie a regionálního života nedaleko Reggio Emilia. Rocca je v současnosti uzavřena kvůli restaurátorským pracím; její interiéry a architektonické vrstvy však zůstávají významným svědectvím dějin města.",
    "factLabel": "Věděli jste?",
    "fact": "Rocca dei Boiardo je spojena s Matteem Mariou Boiardem, jehož Orlando innamorato patří k významným dílům italské renesanční literatury.",
    "imageAlt": "Rocca dei Boiardo, historická pevnost ve Scandianu",
    "back": "Zpět do Europe Explorer"
  },
  "de": {
    "locale": "de_IT",
    "title": "Scandiano – Rocca dei Boiardo und historische Stadt | Europe Explorer",
    "description": "Entdecken Sie Scandiano mit der Rocca dei Boiardo, Matteo Maria Boiardos literarischem Erbe und der Weinlandschaft.",
    "kicker": "SCANDIANO · EMILIA-ROMAGNA",
    "lead": "Scandiano verbindet eine mittelalterliche Festung, Renaissance-Literaturgeschichte und die Landschaft der Emilia-Romagna.",
    "support": "Finden Sie auf der Karte die Rocca dei Boiardo, die Altstadt und die Kirche Santa Maria.",
    "cta": "Scandiano auf der Karte entdecken",
    "storyTitle": "Die Boiardo-Festung und die Stadt des Renaissance-Dichters",
    "story": "Scandiano entwickelte sich rund um die Rocca dei Boiardo, die mit der Familie Boiardo und dem Renaissance-Dichter Matteo Maria Boiardo, Autor von Orlando innamorato, verbunden ist. Höfe, Türme und historische Räume erzählen von der adeligen und kulturellen Geschichte der Gegend. Am Apenninrand in einer landwirtschaftlich und vom Weinbau geprägten Landschaft bewahrt der kompakte Ortskern traditionelle Straßen und Kirchen. Scandiano verbindet Burg, Literaturgeschichte und regionales Leben unweit von Reggio Emilia. Die Rocca ist derzeit wegen Restaurierungsarbeiten geschlossen; ihre Räume und Architekturphasen bleiben ein wichtiges Zeugnis der Stadtgeschichte.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Rocca dei Boiardo ist mit Matteo Maria Boiardo verbunden, dessen Orlando innamorato zu den bedeutenden Werken der italienischen Renaissance gehört.",
    "imageAlt": "Rocca dei Boiardo, historische Festung in Scandiano",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_IT",
    "title": "Scandiano – Rocca dei Boiardo and historic town | Europe Explorer",
    "description": "Discover Scandiano, the Rocca dei Boiardo, Matteo Maria Boiardo’s literary legacy and Emilia’s wine country.",
    "kicker": "SCANDIANO · EMILIA-ROMAGNA",
    "lead": "Scandiano combines a medieval fortress, Renaissance literary heritage and the countryside of Emilia-Romagna.",
    "support": "Find the Rocca dei Boiardo, historic centre and Santa Maria church on the map.",
    "cta": "Explore Scandiano on the map",
    "storyTitle": "The Boiardo fortress and the Renaissance poet’s town",
    "story": "Scandiano grew around the Rocca dei Boiardo, linked to the Boiardo family and Renaissance poet Matteo Maria Boiardo, author of Orlando innamorato. Its courtyards, towers and historic rooms evoke the area’s noble and cultural past. Set at the Apennine foothills in a landscape shaped by farming and wine production, the town retains a compact centre with traditional streets and churches. Scandiano brings together a castle, literary history and regional life near Reggio Emilia. The Rocca is currently closed for restoration, but its architecture and historic layers remain a significant record of the town’s past.",
    "factLabel": "Did you know?",
    "fact": "The Rocca dei Boiardo is associated with Matteo Maria Boiardo, whose Orlando innamorato is a landmark of Italian Renaissance literature.",
    "imageAlt": "Rocca dei Boiardo, historic fortress in Scandiano",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_IT",
    "title": "Scandiano – Rocca dei Boiardo y ciudad histórica | Europe Explorer",
    "description": "Descubre Scandiano, la Rocca dei Boiardo, el legado literario de Matteo Maria Boiardo y su paisaje vitícola.",
    "kicker": "SCANDIANO · EMILIA-ROMAGNA",
    "lead": "Scandiano reúne una fortaleza medieval, patrimonio literario renacentista y el paisaje de Emilia-Romaña.",
    "support": "Localiza en el mapa la Rocca dei Boiardo, el centro histórico y la iglesia de Santa Maria.",
    "cta": "Explorar Scandiano en el mapa",
    "storyTitle": "La fortaleza de los Boiardo y la ciudad del poeta",
    "story": "Scandiano creció alrededor de la Rocca dei Boiardo, vinculada a la familia Boiardo y al poeta renacentista Matteo Maria Boiardo, autor de Orlando innamorato. Sus patios, torres y salas históricas evocan el pasado nobiliario y cultural de la zona. Al pie de los Apeninos, en un paisaje agrícola y vitícola, la ciudad conserva un centro compacto con calles tradicionales e iglesias. Scandiano reúne castillo, historia literaria y vida regional cerca de Reggio Emilia. La Rocca está actualmente cerrada por restauración, aunque sus espacios y fases arquitectónicas siguen siendo un importante testimonio de la historia local.",
    "factLabel": "¿Sabías que…?",
    "fact": "La Rocca dei Boiardo está ligada a Matteo Maria Boiardo, cuyo Orlando innamorato es una obra destacada de la literatura renacentista italiana.",
    "imageAlt": "Rocca dei Boiardo, fortaleza histórica de Scandiano",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_IT",
    "title": "Scandiano – Rocca dei Boiardo et ville historique | Europe Explorer",
    "description": "Découvrez Scandiano, la Rocca dei Boiardo, l’héritage littéraire de Matteo Maria Boiardo et son terroir viticole.",
    "kicker": "SCANDIANO · EMILIA-ROMAGNA",
    "lead": "Scandiano associe une forteresse médiévale, un héritage littéraire de la Renaissance et la campagne d’Émilie-Romagne.",
    "support": "Repérez sur la carte la Rocca dei Boiardo, le centre historique et l’église Santa Maria.",
    "cta": "Explorer Scandiano sur la carte",
    "storyTitle": "La forteresse des Boiardo et la ville du poète",
    "story": "Scandiano s’est développée autour de la Rocca dei Boiardo, liée à la famille Boiardo et au poète de la Renaissance Matteo Maria Boiardo, auteur d’Orlando innamorato. Ses cours, tours et salles historiques évoquent l’histoire seigneuriale et culturelle du territoire. Au pied des Apennins, dans un paysage agricole et viticole, la ville conserve un centre compact aux rues traditionnelles et aux églises. Scandiano réunit château, histoire littéraire et vie régionale près de Reggio Emilia. La Rocca est actuellement fermée pour restauration, mais ses espaces et ses phases architecturales restent un témoignage important de l’histoire locale.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La Rocca dei Boiardo est liée à Matteo Maria Boiardo, dont Orlando innamorato est une œuvre majeure de la littérature italienne de la Renaissance.",
    "imageAlt": "Rocca dei Boiardo, forteresse historique de Scandiano",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Scandiano – Rocca dei Boiardo e città storica | Europe Explorer",
    "description": "Scopri Scandiano, la Rocca dei Boiardo, l’eredità letteraria di Matteo Maria Boiardo e il paesaggio viticolo.",
    "kicker": "SCANDIANO · EMILIA-ROMAGNA",
    "lead": "Scandiano unisce una rocca medievale, un patrimonio letterario rinascimentale e la campagna emiliano-romagnola.",
    "support": "Sulla mappa trova la Rocca dei Boiardo, il centro storico e la chiesa di Santa Maria.",
    "cta": "Esplora Scandiano sulla mappa",
    "storyTitle": "La rocca dei Boiardo e la città del poeta",
    "story": "Scandiano si è sviluppata attorno alla Rocca dei Boiardo, legata alla famiglia Boiardo e al poeta rinascimentale Matteo Maria Boiardo, autore dell’Orlando innamorato. Cortili, torri e sale storiche raccontano il passato nobiliare e culturale del territorio. Ai piedi dell’Appennino, in un paesaggio agricolo e viticolo, il paese conserva un centro compatto con strade tradizionali e chiese. Scandiano unisce castello, storia letteraria e vita regionale vicino a Reggio Emilia. La Rocca è attualmente chiusa per restauri, ma i suoi ambienti e le stratificazioni architettoniche restano una testimonianza importante della storia locale.",
    "factLabel": "Lo sapevi?",
    "fact": "La Rocca dei Boiardo è legata a Matteo Maria Boiardo, il cui Orlando innamorato è un’opera importante della letteratura rinascimentale italiana.",
    "imageAlt": "Rocca dei Boiardo, rocca storica di Scandiano",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_IT",
    "title": "Scandiano – Rocca dei Boiardo en historische stad | Europe Explorer",
    "description": "Ontdek Scandiano, de Rocca dei Boiardo, de literaire erfenis van Matteo Maria Boiardo en het wijnlandschap.",
    "kicker": "SCANDIANO · EMILIA-ROMAGNA",
    "lead": "Scandiano verenigt een middeleeuwse burcht, renaissance-literair erfgoed en het landschap van Emilia-Romagna.",
    "support": "Vind op de kaart de Rocca dei Boiardo, het historische centrum en de kerk Santa Maria.",
    "cta": "Ontdek Scandiano op de kaart",
    "storyTitle": "De burcht van de Boiardo’s en de stad van de dichter",
    "story": "Scandiano groeide rond de Rocca dei Boiardo, verbonden met de familie Boiardo en renaissancedichter Matteo Maria Boiardo, auteur van Orlando innamorato. Binnenplaatsen, torens en historische zalen vertellen over de adellijke en culturele geschiedenis van de streek. Aan de voet van de Apennijnen, in een agrarisch en wijnbouwlandschap, behoudt het stadje een compact centrum met traditionele straten en kerken. Scandiano brengt kasteel, literatuurgeschiedenis en regionaal leven samen, vlak bij Reggio Emilia. De Rocca is momenteel gesloten voor restauratie, maar haar ruimtes en bouwfasen blijven een belangrijk getuigenis van de lokale geschiedenis.",
    "factLabel": "Wist je dat?",
    "fact": "De Rocca dei Boiardo is verbonden met Matteo Maria Boiardo, wiens Orlando innamorato een belangrijk werk van de Italiaanse renaissance is.",
    "imageAlt": "Rocca dei Boiardo, historische burcht in Scandiano",
    "back": "Terug naar Europe Explorer"
  }
}
const SUPPORTED=Object.keys(T)
function mapUrl(lang){const p=new URLSearchParams({view:'map',country:'IT',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return '/?'+p.toString()}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():null;if(!lang)return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}});const t=T[lang],cityName=({cs:'Scandiano',de:'Scandiano',en:'Scandiano',es:'Scandiano',fr:'Scandiano',it:'Scandiano',nl:'Scandiano'})[lang],canonical=SITE+'/'+lang+SLUG,alternates=SUPPORTED.map(c=>'<link rel="alternate" hreflang="'+c+'" href="'+SITE+'/'+c+SLUG+'">').join('\n'),languageLinks=SUPPORTED.map(c=>'<a href="/'+c+SLUG+'" hreflang="'+c+'" lang="'+c+'"'+(c===lang?' aria-current="page" class="active"':'')+'>'+c.toUpperCase()+'</a>').join('');const jsonLd=[{'@context':'https://schema.org','@type':'City',name:cityName,containedInPlace:{'@type':'AdministrativeArea',name:'Province of Reggio Emilia, Emilia-Romagna'},description:t.description,url:canonical},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/italy'},{'@type':'ListItem',position:2,name:cityName,item:canonical}]}];const relatedHtml=await destinationDiscoveryHtml(lang,ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.cta span{font-size:19px}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero"><div class="crumb"><div class="eyebrow"><a href="/${lang}/places/italy">${escapeHtml(COUNTRY[lang])}</a><span>·</span><span aria-current="page">${escapeHtml(cityName)}</span></div></div><div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(cityName)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="852" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>${relatedHtml}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
