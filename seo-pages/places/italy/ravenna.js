import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'
const SITE='https://europe-explorer.org',SLUG='/places/italy/ravenna',ID='it-ravenna',CENTER={lat:'44.4184',lon:'12.2035',zoom:'16'},LOCALES=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Basilica_di_San_Vitale_001.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Basilica_di_San_Vitale_001.jpg","author":"Daniele Marzocchi","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":1280,"height":831}
const COUNTRY={cs:'Itálie',de:'Italien',en:'Italy',es:'Italia',fr:'Italie',it:'Italia',nl:'Italië'}
function escapeHtml(v=''){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c])}
const T={
  "cs": {
    "locale": "cs_IT",
    "title": "Piacenza – románské památky a historická Piazza Cavalli | Europe Explorer",
    "description": "Objevte Piacenzu: Piazza Cavalli, gotický palác Palazzo Gotico, románský dóm a historické centrum u řeky Pádu.",
    "kicker": "PIACENZA · EMILIA-ROMAGNA",
    "lead": "Piacenza stojí na historické křižovatce cest podél Pádu a spojuje románské umění, středověké paláce i živá náměstí.",
    "support": "Na mapě najděte Piazza Cavalli, Palazzo Gotico, románský dóm a historické ulice centra.",
    "cta": "Prozkoumat Piacenzu na mapě",
    "storyTitle": "Piazza Cavalli: městské srdce mezi gotickým palácem a dómem",
    "story": "Piacenza se rozvíjela jako strategické město na pravém břehu Pádu a její historické centrum dodnes vypráví příběh středověkého obchodu, církevní moci a městské samosprávy. Na Piazza Cavalli stojí Palazzo Gotico, výrazná stavba z červených cihel a světlého kamene z konce 13. století, která se stala symbolem města. Náměstí doplňují jezdecké sochy vévody Alessandra Farnese a jeho syna Ranuccia I. Nedaleko se zvedá románský dóm Santa Maria Assunta e Santa Giustina, jehož stavba začala roku 1122; interiér zdobí fresky a kupole s malbami Guercina. V okolních ulicích se střídají paláce, kostely a arkádová náměstí, která zachovávají klidnou, ale výraznou atmosféru emilijského města.",
    "factLabel": "Věděli jste?",
    "fact": "Stavba katedrály v Piacenze začala roku 1122; Piazza Cavalli dodnes tvoří hlavní veřejné centrum historického města.",
    "imageAlt": "Piazza Cavalli v Piacenze s gotickým Palazzo Gotico",
    "back": "Zpět do Europe Explorer"
  },
  "de": {
    "locale": "de_IT",
    "title": "Piacenza – romanische Sehenswürdigkeiten und die historische Piazza Cavalli | Europe Explorer",
    "description": "Entdecken Sie Piacenza: Piazza Cavalli, den Palazzo Gotico, den romanischen Dom und die Altstadt am Po.",
    "kicker": "PIACENZA · EMILIA-ROMAGNA",
    "lead": "Piacenza liegt an historischen Verkehrswegen am Po und verbindet romanische Kunst, mittelalterliche Paläste und lebendige Plätze.",
    "support": "Entdecken Sie auf der Karte die Piazza Cavalli, den Palazzo Gotico, den romanischen Dom und die Altstadtgassen.",
    "cta": "Piacenza auf der Karte entdecken",
    "storyTitle": "Piazza Cavalli: das Herz der Stadt zwischen gotischem Palast und Dom",
    "story": "Piacenza entwickelte sich als strategische Stadt am rechten Ufer des Po. Die Altstadt erzählt bis heute von mittelalterlichem Handel, kirchlicher Macht und städtischer Selbstverwaltung. An der Piazza Cavalli steht der Palazzo Gotico, ein markantes Gebäude aus rotem Backstein und hellem Stein aus dem späten 13. Jahrhundert und ein Wahrzeichen der Stadt. Den Platz ergänzen die Reiterstandbilder des Herzogs Alessandro Farnese und seines Sohnes Ranuccio I. In der Nähe erhebt sich der romanische Dom Santa Maria Assunta e Santa Giustina, dessen Bau 1122 begann; im Inneren befinden sich Fresken und die von Guercino ausgemalte Kuppel. In den umliegenden Straßen wechseln sich Paläste, Kirchen und Arkadenplätze ab und bewahren die ruhige, charakteristische Atmosphäre einer emilianischen Stadt.",
    "factLabel": "Schon gewusst?",
    "fact": "Der Bau des Doms von Piacenza begann 1122; die Piazza Cavalli ist bis heute das wichtigste öffentliche Zentrum der Altstadt.",
    "imageAlt": "Piazza Cavalli in Piacenza mit dem gotischen Palazzo Gotico",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_IT",
    "title": "Piacenza – Romanesque landmarks and historic Piazza Cavalli | Europe Explorer",
    "description": "Discover Piacenza: Piazza Cavalli, Palazzo Gotico, the Romanesque cathedral and the historic centre by the River Po.",
    "kicker": "PIACENZA · EMILIA-ROMAGNA",
    "lead": "Piacenza sits on historic routes along the Po and brings together Romanesque art, medieval palaces and lively squares.",
    "support": "Find Piazza Cavalli, Palazzo Gotico, the Romanesque cathedral and the old town streets on the map.",
    "cta": "Explore Piacenza on the map",
    "storyTitle": "Piazza Cavalli: the city’s heart between a Gothic palace and the cathedral",
    "story": "Piacenza grew as a strategic city on the right bank of the Po, and its historic centre still tells the story of medieval trade, ecclesiastical power and civic government. Piazza Cavalli is home to Palazzo Gotico, a striking late-13th-century building of red brick and pale stone that has become a symbol of the city. The square is also framed by equestrian statues of Duke Alessandro Farnese and his son Ranuccio I. Nearby rises the Romanesque Cathedral of Santa Maria Assunta e Santa Giustina, whose construction began in 1122; its interior features frescoes and a dome painted by Guercino. The surrounding streets weave together palaces, churches and arcaded squares, preserving the distinctive, unhurried atmosphere of an Emilian city.",
    "factLabel": "Did you know?",
    "fact": "Construction of Piacenza’s cathedral began in 1122, while Piazza Cavalli remains the historic centre’s main civic square.",
    "imageAlt": "Piazza Cavalli in Piacenza with the Gothic Palazzo Gotico",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_IT",
    "title": "Piacenza – monumentos románicos y la histórica Piazza Cavalli | Europe Explorer",
    "description": "Descubre Piacenza: Piazza Cavalli, Palazzo Gotico, la catedral románica y el centro histórico junto al Po.",
    "kicker": "PIACENZA · EMILIA-ROMAGNA",
    "lead": "Piacenza se encuentra en antiguas rutas junto al Po y reúne arte románico, palacios medievales y plazas llenas de vida.",
    "support": "Localiza en el mapa Piazza Cavalli, Palazzo Gotico, la catedral románica y las calles del casco antiguo.",
    "cta": "Explorar Piacenza en el mapa",
    "storyTitle": "Piazza Cavalli: el corazón urbano entre el palacio gótico y la catedral",
    "story": "Piacenza se desarrolló como ciudad estratégica en la orilla derecha del Po, y su centro histórico conserva la memoria del comercio medieval, el poder eclesiástico y el gobierno municipal. En Piazza Cavalli se encuentra Palazzo Gotico, un edificio destacado de ladrillo rojo y piedra clara de finales del siglo XIII que se convirtió en símbolo de la ciudad. La plaza está flanqueada también por las estatuas ecuestres del duque Alessandro Farnese y de su hijo Ranuccio I. Cerca se alza la catedral románica de Santa Maria Assunta e Santa Giustina, cuya construcción comenzó en 1122; su interior conserva frescos y una cúpula pintada por Guercino. Las calles vecinas alternan palacios, iglesias y plazas porticadas, manteniendo la atmósfera tranquila y singular de una ciudad emiliana.",
    "factLabel": "¿Sabías que…?",
    "fact": "La construcción de la catedral de Piacenza comenzó en 1122; Piazza Cavalli sigue siendo la plaza cívica principal del centro histórico.",
    "imageAlt": "Piazza Cavalli en Piacenza con el gótico Palazzo Gotico",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_IT",
    "title": "Plaisance – monuments romans et la Piazza Cavalli historique | Europe Explorer",
    "description": "Découvrez Plaisance : Piazza Cavalli, Palazzo Gotico, cathédrale romane et centre historique au bord du Pô.",
    "kicker": "PIACENZA · ÉMILIE-ROMAGNE",
    "lead": "Plaisance se trouve sur les anciennes routes du Pô et réunit art roman, palais médiévaux et places animées.",
    "support": "Repérez sur la carte la Piazza Cavalli, le Palazzo Gotico, la cathédrale romane et les ruelles du centre historique.",
    "cta": "Explorer Plaisance sur la carte",
    "storyTitle": "Piazza Cavalli : le cœur de la ville entre palais gothique et cathédrale",
    "story": "Plaisance s’est développée comme ville stratégique sur la rive droite du Pô. Son centre historique raconte encore le commerce médiéval, le pouvoir religieux et l’autonomie municipale. Sur la Piazza Cavalli se trouve le Palazzo Gotico, remarquable édifice de briques rouges et de pierre claire de la fin du XIIIe siècle, devenu un symbole de la ville. La place est également ornée des statues équestres du duc Alessandro Farnese et de son fils Ranuccio Ier. Non loin s’élève la cathédrale romane Santa Maria Assunta e Santa Giustina, dont la construction débuta en 1122 ; son intérieur conserve des fresques et une coupole peinte par Guercino. Les rues voisines alternent palais, églises et places à arcades, préservant l’atmosphère paisible et singulière d’une ville d’Émilie.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La construction de la cathédrale de Plaisance commença en 1122 ; la Piazza Cavalli demeure la place civique principale du centre historique.",
    "imageAlt": "Piazza Cavalli à Plaisance avec le Palazzo Gotico gothique",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Piacenza – monumenti romanici e la storica Piazza Cavalli | Europe Explorer",
    "description": "Scopri Piacenza: Piazza Cavalli, Palazzo Gotico, il Duomo romanico e il centro storico lungo il Po.",
    "kicker": "PIACENZA · EMILIA-ROMAGNA",
    "lead": "Piacenza sorge lungo antiche vie del Po e unisce arte romanica, palazzi medievali e piazze vivaci.",
    "support": "Sulla mappa trova Piazza Cavalli, Palazzo Gotico, il Duomo romanico e le vie del centro storico.",
    "cta": "Esplora Piacenza sulla mappa",
    "storyTitle": "Piazza Cavalli: il cuore cittadino tra palazzo gotico e Duomo",
    "story": "Piacenza si sviluppò come città strategica sulla riva destra del Po e il suo centro storico racconta ancora il commercio medievale, il potere ecclesiastico e l’autonomia civica. In Piazza Cavalli si trova Palazzo Gotico, un edificio di grande carattere in mattoni rossi e pietra chiara della fine del XIII secolo, diventato simbolo della città. La piazza è completata dalle statue equestri del duca Alessandro Farnese e di suo figlio Ranuccio I. Poco distante sorge il Duomo romanico di Santa Maria Assunta e Santa Giustina, la cui costruzione iniziò nel 1122; all’interno si trovano affreschi e una cupola dipinta dal Guercino. Le strade vicine alternano palazzi, chiese e piazze porticate, conservando l’atmosfera tranquilla e caratteristica di una città emiliana.",
    "factLabel": "Lo sapevi?",
    "fact": "La costruzione del Duomo di Piacenza iniziò nel 1122; Piazza Cavalli è ancora oggi la principale piazza civica del centro storico.",
    "imageAlt": "Piazza Cavalli a Piacenza con il gotico Palazzo Gotico",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_IT",
    "title": "Piacenza – romaanse monumenten en het historische Piazza Cavalli | Europe Explorer",
    "description": "Ontdek Piacenza: Piazza Cavalli, Palazzo Gotico, de romaanse kathedraal en de historische binnenstad aan de Po.",
    "kicker": "PIACENZA · EMILIA-ROMAGNA",
    "lead": "Piacenza ligt aan historische routes langs de Po en verenigt romaanse kunst, middeleeuwse paleizen en levendige pleinen.",
    "support": "Vind Piazza Cavalli, Palazzo Gotico, de romaanse kathedraal en de straatjes van de oude stad op de kaart.",
    "cta": "Ontdek Piacenza op de kaart",
    "storyTitle": "Piazza Cavalli: het stadshart tussen gotisch paleis en kathedraal",
    "story": "Piacenza groeide uit tot een strategische stad aan de rechteroever van de Po. De historische binnenstad vertelt nog steeds over middeleeuwse handel, kerkelijke macht en stedelijk bestuur. Aan Piazza Cavalli staat Palazzo Gotico, een opvallend gebouw van rode baksteen en lichte steen uit het einde van de 13e eeuw dat een symbool van de stad werd. Het plein wordt ook omlijst door ruiterstandbeelden van hertog Alessandro Farnese en zijn zoon Ranuccio I. Vlakbij staat de romaanse kathedraal Santa Maria Assunta e Santa Giustina, waarvan de bouw in 1122 begon; binnen zijn fresco’s en een door Guercino beschilderde koepel te bewonderen. De omliggende straten wisselen paleizen, kerken en arcadenpleinen af en bewaren de rustige, eigen sfeer van een stad in Emilia.",
    "factLabel": "Wist je dat?",
    "fact": "De bouw van de kathedraal van Piacenza begon in 1122; Piazza Cavalli is nog altijd het belangrijkste openbare plein van het historische centrum.",
    "imageAlt": "Piazza Cavalli in Piacenza met het gotische Palazzo Gotico",
    "back": "Terug naar Europe Explorer"
  }
}
const SUPPORTED=Object.keys(T)
function mapUrl(lang){const p=new URLSearchParams({view:'map',country:'IT',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return '/?'+p.toString()}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():null;if(!lang)return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}});const t=T[lang],cityName=({cs:'Piacenza',de:'Piacenza',en:'Piacenza',es:'Piacenza',fr:'Plaisance',it:'Piacenza',nl:'Piacenza'})[lang],canonical=SITE+'/'+lang+SLUG,alternates=SUPPORTED.map(c=>'<link rel="alternate" hreflang="'+c+'" href="'+SITE+'/'+c+SLUG+'">').join('\n'),languageLinks=SUPPORTED.map(c=>'<a href="/'+c+SLUG+'" hreflang="'+c+'" lang="'+c+'"'+(c===lang?' aria-current="page" class="active"':'')+'>'+c.toUpperCase()+'</a>').join('');const jsonLd=[{'@context':'https://schema.org','@type':'City',name:cityName,containedInPlace:{'@type':'AdministrativeArea',name:'Province of Parma, Emilia-Romagna'},description:t.description,url:canonical},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/italy'},{'@type':'ListItem',position:2,name:cityName,item:canonical}]}];const relatedHtml=await destinationDiscoveryHtml(lang,ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.cta span{font-size:19px}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero"><div class="crumb"><div class="eyebrow"><a href="/${lang}/places/italy">${escapeHtml(COUNTRY[lang])}</a><span>·</span><span aria-current="page">${escapeHtml(cityName)}</span></div></div><div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(cityName)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="852" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>${relatedHtml}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
