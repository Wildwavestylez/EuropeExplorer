import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'
const SITE='https://europe-explorer.org',SLUG='/places/italy/modena',ID='it-modena',CENTER={lat:'44.6458',lon:'10.9257',zoom:'16'},LOCALES=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Piazza%20Grande%20a%20Modena.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Piazza_Grande_a_Modena.jpg","author":"Albypino","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":1080,"height":565}
const COUNTRY={cs:'Itálie',de:'Italien',en:'Italy',es:'Italia',fr:'Italie',it:'Italia',nl:'Italië'}
function escapeHtml(v=''){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c])}
const T={
  "cs": {
    "locale": "cs_IT",
    "title": "Modena – románský dóm UNESCO, věž Ghirlandina a balzamiková tradice | Europe Explorer",
    "description": "Objevte Modenu: románský dóm a věž Ghirlandina na Piazza Grande UNESCO, historické uličky, tradiční balzamikový ocet i svět Ferrari.",
    "kicker": "MODENA · EMILIA-ROMAGNA",
    "lead": "Modena spojuje mimořádné románské památky, emilijskou gastronomii a příběh automobilové inovace v elegantním historickém městě.",
    "support": "Na mapě najděte Piazza Grande, katedrálu, věž Ghirlandina, městské paláce i tržnici Albinelli.",
    "cta": "Prozkoumat Modenu na mapě",
    "storyTitle": "Piazza Grande mezi románským uměním a chutěmi Emilia",
    "story": "Srdcem Modeny je Piazza Grande, kde stojí románská katedrála, městská věž Ghirlandina a historická radnice. Společně tvoří památku UNESCO, jejíž kamenné detaily a sochařská výzdoba vyprávějí příběh středověkého města. Nedaleko se otevírají arkádové ulice, rušná tržnice Albinelli a paláce, které připomínají někdejší význam Modeny jako hlavního města vévodství Este. Město je zároveň proslulé tradičním balzamikovým octem, jehož dlouhé zrání v dřevěných sudech patří k místní kultuře, a automobilovým dědictvím spojeným se značkami Ferrari a Maserati. Modena tak propojuje architekturu, řemeslo, jídlo a technickou kreativitu v kompaktním centru, které lze objevovat pěšky.",
    "factLabel": "Věděli jste?",
    "fact": "Katedrála, Piazza Grande a věž Ghirlandina jsou společně zapsány na seznamu světového dědictví UNESCO od roku 1997.",
    "imageAlt": "Piazza Grande v Modeně s historickou katedrálou a věží Ghirlandina",
    "back": "Zpět do Europe Explorer"
  },
  "de": {
    "locale": "de_IT",
    "title": "Modena – UNESCO-Romanik, Ghirlandina-Turm und Balsamico-Tradition | Europe Explorer",
    "description": "Entdecken Sie Modena mit Dom und Ghirlandina am UNESCO-Platz Piazza Grande, historischen Gassen, traditionellem Balsamico und Ferrari-Geschichte.",
    "kicker": "MODENA · EMILIA-ROMAGNA",
    "lead": "Modena verbindet außergewöhnliche romanische Baukunst, emilianische Küche und die Geschichte automobiler Innovation in einer eleganten Altstadt.",
    "support": "Entdecken Sie Piazza Grande, Dom, Ghirlandina, historische Paläste und den Markt Albinelli auf der Karte.",
    "cta": "Modena auf der Karte entdecken",
    "storyTitle": "Piazza Grande zwischen romanischer Kunst und emilianischem Geschmack",
    "story": "Im Herzen Modenas liegt die Piazza Grande mit dem romanischen Dom, dem Stadtturm Ghirlandina und dem historischen Rathaus. Gemeinsam bilden sie ein UNESCO-Welterbe, dessen Steinmetzarbeiten und Skulpturen vom mittelalterlichen Stadtleben erzählen. In der Nähe führen Arkadenstraßen zum lebhaften Markt Albinelli und zu Palästen, die Modenas frühere Rolle als Hauptstadt des Hauses Este zeigen. Die Stadt ist auch für traditionellen Balsamico bekannt: Seine lange Reifung in Holzfässern ist Teil einer lokalen Handwerkskultur. Zugleich prägen Ferrari und Maserati Modenas Ruf als Ort technischer Kreativität und automobiler Leidenschaft. So treffen Architektur, Genuss, Handel und Innovation in einem überschaubaren historischen Zentrum zusammen, das sich gut zu Fuß erkunden lässt und hinter jeder Ecke neue Details bereithält.",
    "factLabel": "Schon gewusst?",
    "fact": "Dom, Piazza Grande und Ghirlandina-Turm gehören seit 1997 gemeinsam zum UNESCO-Welterbe.",
    "imageAlt": "Piazza Grande in Modena mit Dom und historischem Ghirlandina-Turm",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_IT",
    "title": "Modena – UNESCO Romanesque cathedral, Ghirlandina tower and balsamic heritage | Europe Explorer",
    "description": "Explore Modena: its UNESCO cathedral and Ghirlandina on Piazza Grande, historic lanes, traditional balsamic vinegar and Ferrari heritage.",
    "kicker": "MODENA · EMILIA-ROMAGNA",
    "lead": "Modena brings together remarkable Romanesque landmarks, Emilian food culture and automotive innovation in an elegant historic city.",
    "support": "Find Piazza Grande, the cathedral, Ghirlandina tower, civic palaces and Albinelli Market on the map.",
    "cta": "Explore Modena on the map",
    "storyTitle": "Piazza Grande at the crossroads of Romanesque art and Emilian flavours",
    "story": "Modena’s historic heart is Piazza Grande, framed by the Romanesque cathedral, the civic tower known as Ghirlandina and the old town hall. Together they form a UNESCO World Heritage site, where carved stone details and sculptural decoration tell stories of medieval civic and religious life. Nearby arcaded streets lead to Albinelli Market and palaces recalling the city’s former role as the Este duchy’s capital. Modena is equally celebrated for traditional balsamic vinegar, slowly matured in wooden casks through a distinctive local craft, and for its automotive legacy linked to Ferrari and Maserati. The city’s identity therefore moves easily between architecture, food, commerce and engineering. Its compact centre rewards a walk, with lively everyday places and historic details close together rather than scattered across a sprawling urban area.",
    "factLabel": "Did you know?",
    "fact": "Modena’s cathedral, Piazza Grande and Ghirlandina tower have been jointly listed as a UNESCO World Heritage site since 1997.",
    "imageAlt": "Modena’s Piazza Grande with its historic cathedral and Ghirlandina tower",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_IT",
    "title": "Módena – catedral románica UNESCO, torre Ghirlandina y tradición balsámica | Europe Explorer",
    "description": "Descubre Módena: la catedral y Ghirlandina en Piazza Grande, patrimonio UNESCO, calles históricas, vinagre balsámico y legado Ferrari.",
    "kicker": "MODENA · EMILIA-ROMAGNA",
    "lead": "Módena reúne arquitectura románica excepcional, gastronomía emiliana e innovación automovilística en una elegante ciudad histórica.",
    "support": "Localiza en el mapa Piazza Grande, la catedral, la torre Ghirlandina, palacios y el mercado Albinelli.",
    "cta": "Explorar Módena en el mapa",
    "storyTitle": "Piazza Grande, entre el arte románico y los sabores de Emilia",
    "story": "El corazón histórico de Módena es Piazza Grande, presidida por la catedral románica, la torre cívica Ghirlandina y el antiguo ayuntamiento. El conjunto forma parte del Patrimonio Mundial de la UNESCO y conserva esculturas y detalles de piedra que narran la vida medieval. Muy cerca, las calles porticadas conducen al animado mercado Albinelli y a palacios que recuerdan el pasado de la ciudad como capital del ducado de los Este. Módena también es conocida por el vinagre balsámico tradicional, elaborado mediante una lenta maduración en barricas de madera, y por su legado automovilístico ligado a Ferrari y Maserati. Arquitectura, artesanía, gastronomía e ingeniería conviven así en un centro compacto y fácil de recorrer a pie, donde la vida cotidiana se mezcla con monumentos de gran valor histórico.",
    "factLabel": "¿Sabías que…?",
    "fact": "La catedral, Piazza Grande y la torre Ghirlandina están inscritas juntas en el Patrimonio Mundial de la UNESCO desde 1997.",
    "imageAlt": "Piazza Grande de Módena con la catedral histórica y la torre Ghirlandina",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_IT",
    "title": "Modène – cathédrale romane UNESCO, tour Ghirlandina et tradition balsamique | Europe Explorer",
    "description": "Découvrez Modène : cathédrale et tour Ghirlandina sur la Piazza Grande UNESCO, ruelles historiques, vinaigre balsamique et héritage Ferrari.",
    "kicker": "MODENA · EMILIA-ROMAGNA",
    "lead": "Modène associe un patrimoine roman remarquable, la gastronomie émilienne et l’innovation automobile dans une ville historique élégante.",
    "support": "Repérez sur la carte la Piazza Grande, la cathédrale, la tour Ghirlandina, les palais et le marché Albinelli.",
    "cta": "Explorer Modène sur la carte",
    "storyTitle": "La Piazza Grande entre art roman et saveurs de l’Émilie",
    "story": "Le cœur historique de Modène est la Piazza Grande, entourée de la cathédrale romane, de la tour civique Ghirlandina et de l’ancien hôtel de ville. Cet ensemble inscrit au patrimoine mondial de l’UNESCO conserve des sculptures et des détails de pierre qui racontent la cité médiévale. Tout près, les rues à arcades mènent au marché animé Albinelli et aux palais qui rappellent l’époque où Modène était la capitale du duché des Este. La ville est aussi célèbre pour son vinaigre balsamique traditionnel, longuement vieilli dans des fûts de bois selon un savoir-faire local, ainsi que pour son histoire automobile liée à Ferrari et Maserati. Architecture, artisanat, gastronomie et ingénierie se rencontrent dans un centre compact, agréable à parcourir à pied, où les monuments côtoient les lieux de la vie quotidienne.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La cathédrale, la Piazza Grande et la tour Ghirlandina sont inscrites ensemble au patrimoine mondial de l’UNESCO depuis 1997.",
    "imageAlt": "Piazza Grande à Modène avec sa cathédrale historique et la tour Ghirlandina",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Modena – Duomo romanico UNESCO, Ghirlandina e tradizione del balsamico | Europe Explorer",
    "description": "Scopri Modena: Duomo e Ghirlandina in Piazza Grande, patrimonio UNESCO, vie storiche, aceto balsamico tradizionale e storia Ferrari.",
    "kicker": "MODENA · EMILIA-ROMAGNA",
    "lead": "Modena unisce monumenti romanici straordinari, cultura gastronomica emiliana e innovazione automobilistica in un’elegante città storica.",
    "support": "Sulla mappa trova Piazza Grande, il Duomo, la Ghirlandina, i palazzi storici e il Mercato Albinelli.",
    "cta": "Esplora Modena sulla mappa",
    "storyTitle": "Piazza Grande tra arte romanica e sapori emiliani",
    "story": "Il cuore storico di Modena è Piazza Grande, dominata dal Duomo romanico, dalla torre civica Ghirlandina e dal Palazzo Comunale. Insieme costituiscono un sito UNESCO, ricco di sculture e dettagli in pietra che raccontano la vita della città medievale. Poco lontano, le strade porticate conducono al vivace Mercato Albinelli e ai palazzi che ricordano il periodo in cui Modena fu capitale del ducato degli Este. La città è celebre anche per l’aceto balsamico tradizionale, affinato a lungo in botti di legno secondo un sapere artigianale locale, e per la sua storia automobilistica legata a Ferrari e Maserati. Architettura, gusto, commercio e ingegno convivono in un centro raccolto, da esplorare a piedi tra monumenti, botteghe e luoghi della vita quotidiana.",
    "factLabel": "Lo sapevi?",
    "fact": "Duomo, Piazza Grande e torre Ghirlandina sono iscritti insieme nel Patrimonio Mondiale UNESCO dal 1997.",
    "imageAlt": "Piazza Grande a Modena con il Duomo storico e la torre Ghirlandina",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_IT",
    "title": "Modena – UNESCO-romaanse kathedraal, Ghirlandina-toren en balsamicotraditie | Europe Explorer",
    "description": "Ontdek Modena: de kathedraal en Ghirlandina op UNESCO-plein Piazza Grande, historische straatjes, traditionele balsamico en Ferrari-erfgoed.",
    "kicker": "MODENA · EMILIA-ROMAGNA",
    "lead": "Modena verenigt bijzondere romaanse monumenten, de keuken van Emilia en auto-innovatie in een elegante historische stad.",
    "support": "Vind Piazza Grande, de kathedraal, Ghirlandina, stadspaleizen en de Albinelli-markt op de kaart.",
    "cta": "Modena op de kaart ontdekken",
    "storyTitle": "Piazza Grande tussen romaanse kunst en smaken uit Emilia",
    "story": "Het historische hart van Modena is Piazza Grande, met de romaanse kathedraal, de stadstoren Ghirlandina en het oude stadhuis. Samen vormen zij UNESCO-werelderfgoed, met beeldhouwwerk en stenen details die het middeleeuwse stadsleven vertellen. In de buurt leiden arcadestraten naar de levendige Albinelli-markt en paleizen die herinneren aan Modena’s vroegere rol als hoofdstad van het Este-hertogdom. De stad is ook beroemd om traditionele balsamicoazijn, die volgens lokaal vakmanschap jarenlang in houten vaten rijpt, en om haar autogeschiedenis met Ferrari en Maserati. Architectuur, ambacht, eten en techniek komen samen in een compact centrum dat prettig te voet te ontdekken is. Monumenten liggen er dicht bij markten, winkels en plekken waar het dagelijkse leven doorgaat.",
    "factLabel": "Wist je dat?",
    "fact": "De kathedraal, Piazza Grande en de Ghirlandina-toren staan sinds 1997 samen op de UNESCO-Werelderfgoedlijst.",
    "imageAlt": "Piazza Grande in Modena met de historische kathedraal en Ghirlandina-toren",
    "back": "Terug naar Europe Explorer"
  }
}
const SUPPORTED=Object.keys(T)
function mapUrl(lang){const p=new URLSearchParams({view:'map',country:'IT',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return '/?'+p.toString()}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():null;if(!lang)return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}});const t=T[lang],cityName=({cs:'Modena',de:'Modena',en:'Modena',es:'Módena',fr:'Modène',it:'Modena',nl:'Modena'})[lang],canonical=SITE+'/'+lang+SLUG,alternates=SUPPORTED.map(c=>'<link rel="alternate" hreflang="'+c+'" href="'+SITE+'/'+c+SLUG+'">').join('\n'),languageLinks=SUPPORTED.map(c=>'<a href="/'+c+SLUG+'" hreflang="'+c+'" lang="'+c+'"'+(c===lang?' aria-current="page" class="active"':'')+'>'+c.toUpperCase()+'</a>').join('');const jsonLd=[{'@context':'https://schema.org','@type':'City',name:cityName,containedInPlace:{'@type':'AdministrativeArea',name:'Province of Modena, Emilia-Romagna'},description:t.description,url:canonical},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/italy'},{'@type':'ListItem',position:2,name:cityName,item:canonical}]}];const relatedHtml=await destinationDiscoveryHtml(lang,ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.cta span{font-size:19px}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero"><div class="crumb"><div class="eyebrow"><a href="/${lang}/places/italy">${escapeHtml(COUNTRY[lang])}</a><span>·</span><span aria-current="page">${escapeHtml(cityName)}</span></div></div><div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(cityName)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="852" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>${relatedHtml}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
