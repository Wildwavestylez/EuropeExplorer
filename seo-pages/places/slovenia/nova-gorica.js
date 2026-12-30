import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/slovenia/nova-gorica'
const DESTINATION_ID='si-nova-gorica'
const CENTER={lat:'45.9560',lon:'13.6480',zoom:'15'}
const COUNTRY_PATH='/places/slovenia'
const REGION_PATH='/places/slovenia/gorenjska'
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Nova_Gorica.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Nova_Gorica.jpg',author:'Wikimedia Commons contributors',license:'See file page',licenseUrl:'https://commons.wikimedia.org/wiki/File:Nova Gorica_old_town.jpg'}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=SI&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_SI",
    "country": "Slovinsko",
    "region": "Goriška",
    "title": "Nova Gorica – moderní slovinské město na hranici s Itálií | Europe Explorer",
    "description": "Objevte Nova Goricu, plánované poválečné město na západě Slovinska, přeshraniční dvojměstí s Gorizií, kulturní centrum a bránu do vinařské Gorišky.",
    "kicker": "Mladé město na slovinsko-italské hranici",
    "lead": "Nova Gorica vznikla po druhé světové válce jako nové městské centrum Slovinska těsně u italské Gorizie. Její široké ulice, moderní urbanismus a přeshraniční každodenní život vyprávějí příběh města, které vyrostlo z politické hranice.",
    "support": "Na mapě Europe Exploreru prozkoumejte Nova Goricu, její kulturní místa i další destinace v západním Slovinsku podle dostupných mapových dat.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Město navržené pro novou hranici a společný život",
    "story": "Po druhé světové válce změnila nová státní hranice podobu oblasti kolem italské Gorizie. Slovinská část potřebovala vlastní městské centrum, a tak začala vznikat Nova Gorica – plánované město s širokými ulicemi, zelenými plochami a moderní architekturou. Dnes leží obě města těsně vedle sebe a jejich společný prostor připomíná, jak se hranice může z bariéry proměnit v každodenní spojení. Nova Gorica je kulturním a administrativním centrem západního Slovinska, známá také divadlem, kasinem a živým veřejným prostorem. Nedaleko se zvedají kopce Goriška Brda s vinicemi a kamennými vesnicemi, údolí Vipavy nabízí vinařskou tradici a řeka Soča přináší alpskou krajinu. Město tak spojuje moderní poválečnou historii s kulturním dědictvím, středomořským vlivem a přírodním zázemím Gorišky.",
    "factLabel": "Věděli jste?",
    "fact": "Nova Gorica a italská Gorizia jsou dvě sousední města, která po desetiletích rozdělení dnes společně rozvíjejí přeshraniční kulturní a veřejný prostor.",
    "imageAlt": "Nova Gorica, moderní město na slovinsko-italské hranici",
    "back": "Zpět na průvodce Slovinskem"
  },
  "de": {
    "locale": "de_SI",
    "country": "Slowenien",
    "region": "Goriška",
    "title": "Nova Gorica – moderne slowenische Stadt an der Grenze zu Italien | Europe Explorer",
    "description": "Entdecken Sie Nova Gorica, die geplante Nachkriegsstadt im Westen Sloweniens, die grenzüberschreitende Stadtgemeinschaft mit Gorizia und das Kulturzentrum der Weinregion Goriška.",
    "kicker": "Junge Stadt an der slowenisch-italienischen Grenze",
    "lead": "Nova Gorica entstand nach dem Zweiten Weltkrieg als neues slowenisches Stadtzentrum direkt neben dem italienischen Gorizia. Breite Straßen, moderne Stadtplanung und grenzüberschreitender Alltag erzählen von einer Stadt, die aus einer politischen Grenze hervorging.",
    "support": "Entdecken Sie Nova Gorica, Kulturorte und weitere Ziele im Westen Sloweniens auf der Europe-Explorer-Karte, soweit Kartendaten verfügbar sind.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Eine Stadt für eine neue Grenze und ein gemeinsames Leben",
    "story": "Nach dem Zweiten Weltkrieg veränderte die neue Staatsgrenze die Gegend um das italienische Gorizia. Der slowenische Teil brauchte ein eigenes urbanes Zentrum, und so entstand Nova Gorica – eine geplante Stadt mit breiten Straßen, Grünflächen und moderner Architektur. Heute liegen beide Städte unmittelbar nebeneinander; ihr gemeinsamer Raum zeigt, wie eine Grenze sich von einer Trennlinie zu einer Verbindung des Alltags wandeln kann. Nova Gorica ist das kulturelle und administrative Zentrum Westsloweniens und bekannt für Theater, Casino und lebendige öffentliche Räume. In der Nähe liegen die Weinberge und Steindörfer von Goriška Brda, das Vipava-Tal mit seiner Weintradition und die alpine Landschaft der Soča. Die Stadt verbindet damit moderne Nachkriegsgeschichte mit kulturellem Erbe, mediterranen Einflüssen und der Natur Goriškas.",
    "factLabel": "Schon gewusst?",
    "fact": "Nova Gorica und das italienische Gorizia sind benachbarte Städte, die heute nach Jahrzehnten der Trennung einen gemeinsamen grenzüberschreitenden Kultur- und Stadtraum entwickeln.",
    "imageAlt": "Nova Gorica, moderne Stadt an der slowenisch-italienischen Grenze",
    "back": "Zurück zum Slowenien-Reiseführer"
  },
  "en": {
    "locale": "en_SI",
    "country": "Slovenia",
    "region": "Goriška",
    "title": "Nova Gorica – modern Slovenian city on the Italian border | Europe Explorer",
    "description": "Explore Nova Gorica, a planned post-war city in western Slovenia, its cross-border urban partnership with Gorizia, cultural life and gateway to Goriška wine country.",
    "kicker": "A young city on the Slovenian–Italian border",
    "lead": "Nova Gorica was built after the Second World War as a new urban centre for Slovenia, right beside Italian Gorizia. Its broad streets, modern planning and cross-border everyday life tell the story of a city shaped by a political boundary.",
    "support": "Explore Nova Gorica, cultural sites and other destinations in western Slovenia on the Europe Explorer map, subject to available map data.",
    "cta": "Explore on the map",
    "storyTitle": "A city planned for a new border and shared life",
    "story": "After the Second World War, a new national border reshaped the area around Italian Gorizia. The Slovenian side needed its own urban centre, and Nova Gorica began to take shape as a planned city of broad streets, green spaces and modern architecture. Today the two cities stand side by side, showing how a border can evolve from a barrier into a connection in everyday life. Nova Gorica is the cultural and administrative centre of western Slovenia, with a theatre, casino and lively public spaces. Nearby, the hills of Goriška Brda are dotted with vineyards and stone villages, the Vipava Valley carries a strong wine tradition, and the Soča brings Alpine scenery within reach. The city links post-war urban history with cultural heritage, Mediterranean influences and the landscapes of Goriška.",
    "factLabel": "Did you know?",
    "fact": "Nova Gorica and Italian Gorizia are neighbouring cities that now develop a shared cross-border cultural and public space after decades of division.",
    "imageAlt": "Nova Gorica, modern city on the Slovenian–Italian border",
    "back": "Back to the Slovenia guide"
  },
  "es": {
    "locale": "es_SI",
    "country": "Eslovenia",
    "region": "Goriška",
    "title": "Nova Gorica – ciudad eslovena moderna en la frontera italiana | Europe Explorer",
    "description": "Descubra Nova Gorica, ciudad planificada de posguerra en el oeste de Eslovenia, su relación transfronteriza con Gorizia y su papel como centro cultural de la región vinícola de Goriška.",
    "kicker": "Una ciudad joven en la frontera esloveno-italiana",
    "lead": "Nova Gorica nació después de la Segunda Guerra Mundial como nuevo centro urbano de Eslovenia, junto a la italiana Gorizia. Sus avenidas amplias, urbanismo moderno y vida cotidiana transfronteriza cuentan la historia de una ciudad creada por una frontera política.",
    "support": "Explore Nova Gorica, sus espacios culturales y otros destinos del oeste de Eslovenia en el mapa de Europe Explorer, según los datos disponibles.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Una ciudad concebida para una nueva frontera y una vida compartida",
    "story": "Tras la Segunda Guerra Mundial, la nueva frontera estatal transformó el entorno de la italiana Gorizia. La parte eslovena necesitaba un centro urbano propio y así comenzó a construirse Nova Gorica, una ciudad planificada con calles amplias, zonas verdes y arquitectura moderna. Hoy ambas ciudades están una junto a otra y su espacio común muestra cómo una frontera puede pasar de ser una barrera a conectar la vida cotidiana. Nova Gorica es el centro cultural y administrativo del oeste esloveno, con teatro, casino y espacios públicos activos. Cerca se encuentran los viñedos y pueblos de piedra de Goriška Brda, el valle de Vipava con su tradición vinícola y los paisajes alpinos del Soča. La ciudad combina historia urbana de posguerra, patrimonio cultural, influencias mediterráneas y naturaleza regional.",
    "factLabel": "¿Sabía que…?",
    "fact": "Nova Gorica y la italiana Gorizia son ciudades vecinas que hoy desarrollan un espacio cultural y público transfronterizo compartido tras décadas de separación.",
    "imageAlt": "Nova Gorica, ciudad moderna en la frontera esloveno-italiana",
    "back": "Volver a la guía de Eslovenia"
  },
  "fr": {
    "locale": "fr_SI",
    "country": "Slovénie",
    "region": "Goriška",
    "title": "Nova Gorica – ville slovène moderne à la frontière italienne | Europe Explorer",
    "description": "Découvrez Nova Gorica, ville planifiée après-guerre dans l’ouest slovène, son partenariat transfrontalier avec Gorizia, sa vie culturelle et son rôle de porte d’entrée vers les vignobles de Goriška.",
    "kicker": "Une ville jeune à la frontière slovène-italienne",
    "lead": "Nova Gorica a été construite après la Seconde Guerre mondiale comme nouveau centre urbain slovène, juste à côté de Gorizia en Italie. Ses larges avenues, son urbanisme moderne et sa vie transfrontalière racontent une ville née d’une frontière politique.",
    "support": "Explorez Nova Gorica, ses lieux culturels et d’autres destinations de l’ouest slovène sur la carte Europe Explorer, selon les données disponibles.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Une ville conçue pour une nouvelle frontière et une vie commune",
    "story": "Après la Seconde Guerre mondiale, la nouvelle frontière d’État transforma la région autour de Gorizia en Italie. La partie slovène avait besoin de son propre centre urbain : Nova Gorica fut donc conçue comme une ville planifiée aux rues larges, espaces verts et architecture moderne. Aujourd’hui, les deux villes se côtoient et leur espace commun montre comment une frontière peut devenir un lien de la vie quotidienne plutôt qu’une séparation. Nova Gorica est le centre culturel et administratif de l’ouest slovène, avec un théâtre, un casino et des espaces publics animés. À proximité, les collines viticoles et villages de pierre de Goriška Brda, la vallée de Vipava et les paysages alpins de la Soča enrichissent les possibilités de découverte. La ville associe histoire urbaine d’après-guerre, patrimoine culturel, influences méditerranéennes et nature de la Goriška.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Nova Gorica et Gorizia en Italie sont deux villes voisines qui développent aujourd’hui un espace culturel et public transfrontalier commun après des décennies de séparation.",
    "imageAlt": "Nova Gorica, ville moderne à la frontière slovène-italienne",
    "back": "Retour au guide de la Slovénie"
  },
  "it": {
    "locale": "it_SI",
    "country": "Slovenia",
    "region": "Goriška",
    "title": "Nova Gorica – città slovena moderna al confine con l’Italia | Europe Explorer",
    "description": "Scoprite Nova Gorica, città pianificata nel dopoguerra nella Slovenia occidentale, il rapporto transfrontaliero con Gorizia e il suo ruolo culturale nella regione vinicola della Goriška.",
    "kicker": "Una città giovane sul confine sloveno-italiano",
    "lead": "Nova Gorica nacque dopo la Seconda guerra mondiale come nuovo centro urbano sloveno, accanto alla Gorizia italiana. Viali ampi, urbanistica moderna e vita quotidiana transfrontaliera raccontano una città plasmata da un confine politico.",
    "support": "Esplorate Nova Gorica, i suoi luoghi culturali e altre destinazioni della Slovenia occidentale sulla mappa Europe Explorer, in base ai dati disponibili.",
    "cta": "Esplorare sulla mappa",
    "storyTitle": "Una città progettata per un nuovo confine e una vita condivisa",
    "story": "Dopo la Seconda guerra mondiale, il nuovo confine statale cambiò l’area intorno alla Gorizia italiana. La parte slovena aveva bisogno di un proprio centro urbano e così iniziò a sorgere Nova Gorica, città pianificata con strade ampie, spazi verdi e architettura moderna. Oggi le due città sono una accanto all’altra e il loro spazio comune mostra come un confine possa trasformarsi da barriera in collegamento quotidiano. Nova Gorica è il centro culturale e amministrativo della Slovenia occidentale, con teatro, casinò e spazi pubblici vivaci. Nei dintorni si trovano i vigneti e i borghi in pietra di Goriška Brda, la valle del Vipava e i paesaggi alpini del Soča. La città unisce storia urbana del dopoguerra, patrimonio culturale, influenze mediterranee e natura della Goriška.",
    "factLabel": "Lo sapevate?",
    "fact": "Nova Gorica e la Gorizia italiana sono città vicine che oggi sviluppano uno spazio culturale e pubblico transfrontaliero comune dopo decenni di divisione.",
    "imageAlt": "Nova Gorica, città moderna al confine sloveno-italiano",
    "back": "Torna alla guida della Slovenia"
  },
  "nl": {
    "locale": "nl_SI",
    "country": "Slovenië",
    "region": "Goriška",
    "title": "Nova Gorica – moderne Sloveense stad aan de Italiaanse grens | Europe Explorer",
    "description": "Ontdek Nova Gorica, een geplande naoorlogse stad in westelijk Slovenië, de grensoverschrijdende band met Gorizia, het culturele leven en de toegang tot de wijnstreek Goriška.",
    "kicker": "Een jonge stad aan de Sloveens-Italiaanse grens",
    "lead": "Nova Gorica werd na de Tweede Wereldoorlog gebouwd als nieuw stedelijk centrum voor Slovenië, direct naast het Italiaanse Gorizia. Brede straten, moderne stadsplanning en grensoverschrijdend dagelijks leven vertellen het verhaal van een stad die door een politieke grens ontstond.",
    "support": "Ontdek Nova Gorica, culturele plekken en andere bestemmingen in westelijk Slovenië op de Europe Explorer-kaart, afhankelijk van beschikbare kaartgegevens.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Een stad ontworpen voor een nieuwe grens en gedeeld leven",
    "story": "Na de Tweede Wereldoorlog veranderde de nieuwe staatsgrens het gebied rond het Italiaanse Gorizia. Het Sloveense deel had een eigen stedelijk centrum nodig en zo ontstond Nova Gorica, een geplande stad met brede straten, groene zones en moderne architectuur. Vandaag liggen de twee steden direct naast elkaar en laat hun gezamenlijke ruimte zien hoe een grens van scheiding kan veranderen in een verbinding van het dagelijks leven. Nova Gorica is het culturele en bestuurlijke centrum van westelijk Slovenië, met theater, casino en levendige openbare plekken. In de buurt liggen de wijngaarden en stenen dorpen van Goriška Brda, de Vipava-vallei met haar wijntraditie en de Alpenlandschappen van de Soča. De stad verbindt naoorlogse stadsgeschiedenis met cultureel erfgoed, mediterrane invloeden en de natuur van Goriška.",
    "factLabel": "Wist u dat?",
    "fact": "Nova Gorica en het Italiaanse Gorizia zijn buursteden die na decennia van scheiding nu een gedeelde grensoverschrijdende culturele en openbare ruimte ontwikkelen.",
    "imageAlt": "Nova Gorica, moderne stad aan de Sloveens-Italiaanse grens",
    "back": "Terug naar de Sloveniëgids"
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():null;if(!lang)return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}});const t=T[lang],canonical=SITE+'/'+lang+SLUG,alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n'),languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('');const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Nova Gorica',containedInPlace:{'@type':'AdministrativeArea',name:'Gorenjska'},description:t.description,url:canonical,image:PHOTO.src},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Nova Gorica',item:canonical}]}];const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const breadcrumb='<nav class="crumb" aria-label="Breadcrumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Nova Gorica</span></div></nav>';const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:1fr 1fr;gap:38px;align-items:center}.copy{max-width:900px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.hero-photo{width:100%;height:auto;display:block;border:1px solid #304658;border-radius:4px}.photo-credit{color:#81919d;font:10px 'DM Mono',monospace;margin-top:8px}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero{padding-top:42px}.hero-grid{grid-template-columns:1fr}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Nova Gorica</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><div><img class="hero-photo" src="${PHOTO.src}" alt="${esc(t.imageAlt)}" loading="eager"><p class="photo-credit">Photo: Wikimedia Commons · <a href="${PHOTO.filePage}" rel="license">image source and licence</a></p></div></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
