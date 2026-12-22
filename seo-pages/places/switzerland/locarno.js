import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/switzerland/locarno'
const DESTINATION_ID='ch-locarno'
const CENTER={lat:'46.1692',lon:'8.7959',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY_PATH='/places/switzerland'
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Piazza%20Grande%2C%20Locarno.jpg?width=1600',filePage:'https://commons.wikimedia.org/wiki/File:Piazza_Grande,_Locarno.jpg',author:'Pimlico27',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/',width:5472,height:3648}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
const LANGS={
  "cs": {
    "locale": "cs_CH",
    "country": "Švýcarsko",
    "title": "Locarno – jezerní město s Piazza Grande a filmovou tradicí | Europe Explorer",
    "description": "Objevte Locarno na Lago Maggiore: historické uličky, slavnou Piazza Grande, filmový festival a výhledy na jezero i Alpy.",
    "kicker": "Jezerní město s filmovým srdcem",
    "lead": "Locarno spojuje slunečné nábřeží Lago Maggiore, historické uličky a velkorysou Piazza Grande, která se každé léto proměňuje v jednu z nejslavnějších filmových scén pod širým nebem.",
    "support": "Prozkoumejte Piazza Grande, staré město, nábřeží i cestu k Madonna del Sasso na mapě Europe Exploreru.",
    "cta": "Prozkoumat Locarno na mapě",
    "storyTitle": "Náměstí, kde se město setkává s filmem",
    "factLabel": "Věděli jste?",
    "fact": "Piazza Grande hostí Locarnský filmový festival i hudební akci Moon&Stars a každý čtvrtek také tradiční trh.",
    "imageAlt": "Podloubí a otevřená plocha Piazza Grande v Locarnu",
    "back": "Zpět na Švýcarsko",
    "story": "Locarno leží na severním břehu Lago Maggiore, kde se mírné jezerní klima potkává s horskou krajinou Ticina. Jeho srdcem je Piazza Grande: dlouhé náměstí lemované lombardskými podloubími, kavárnami a obchody, které se v létě mění v otevřené hlediště Locarnského filmového festivalu a koncertů Moon&Stars. Ve čtvrtek tu probíhá tradiční trh a v běžných dnech náměstí zůstává živým místem setkávání. Z jeho okrajů stoupají úzké uličky do Città Vecchia, kde se za portály a nádvořími skrývá starší městská vrstva. Nad městem stojí poutní svatyně Madonna del Sasso s výhledem na jezero. Locarno tak spojuje kulturu, historii a odpočinek u vody s horskými výlety na dosah."
  },
  "de": {
    "locale": "de_CH",
    "country": "Schweiz",
    "title": "Locarno – Seestadt mit Piazza Grande und Filmfestival | Europe Explorer",
    "description": "Entdecken Sie Locarno am Lago Maggiore: historische Gassen, die berühmte Piazza Grande, das Filmfestival und Ausblicke auf See und Alpen.",
    "kicker": "Seestadt mit filmischem Herz",
    "lead": "Locarno verbindet die sonnige Uferpromenade am Lago Maggiore, historische Gassen und die großzügige Piazza Grande, die jeden Sommer zu einer der berühmtesten Freiluft-Filmbühnen wird.",
    "support": "Entdecken Sie Piazza Grande, Altstadt, Seeufer und den Weg zur Madonna del Sasso auf der Europe-Explorer-Karte.",
    "cta": "Locarno auf der Karte entdecken",
    "storyTitle": "Der Platz, an dem die Stadt zum Film wird",
    "factLabel": "Schon gewusst?",
    "fact": "Auf der Piazza Grande finden das Locarno Film Festival, Moon&Stars und jeden Donnerstag der traditionelle Markt statt.",
    "imageAlt": "Arkaden und offene Platzfläche der Piazza Grande in Locarno",
    "back": "Zurück zur Schweiz",
    "story": "Locarno liegt am Nordufer des Lago Maggiore, wo das milde Seeklima auf die Berglandschaft des Tessins trifft. Das Herz der Stadt ist die Piazza Grande: ein weitläufiger Platz mit lombardischen Arkaden, Cafés und Geschäften, der im Sommer zur Freiluftbühne des Locarno Film Festivals und der Konzerte von Moon&Stars wird. Jeden Donnerstag findet hier der traditionelle Markt statt; an den übrigen Tagen bleibt die Piazza ein lebendiger Treffpunkt. Von den Platzrändern steigen schmale Gassen in die Città Vecchia hinauf, wo Portale und Innenhöfe ältere Stadtgeschichte bewahren. Über Locarno thront die Wallfahrtskirche Madonna del Sasso mit Blick auf den See. So verbindet die Stadt Kultur, Geschichte und entspannte Uferatmosphäre mit Ausflügen in die nahen Berge."
  },
  "en": {
    "locale": "en_CH",
    "country": "Switzerland",
    "title": "Locarno – lakeside town of Piazza Grande and cinema | Europe Explorer",
    "description": "Discover Locarno on Lake Maggiore: historic lanes, the famous Piazza Grande, its film festival and views across the lake to the Alps.",
    "kicker": "A lakeside town with a cinematic heart",
    "lead": "Locarno brings together the sunny Lake Maggiore waterfront, historic lanes and the generous Piazza Grande, which each summer becomes one of Europe’s best-known open-air cinema stages.",
    "support": "Explore Piazza Grande, the old town, lakeside promenade and the route to Madonna del Sasso on the Europe Explorer map.",
    "cta": "Explore Locarno on the map",
    "storyTitle": "The square where the town meets cinema",
    "factLabel": "Did you know?",
    "fact": "Piazza Grande hosts the Locarno Film Festival, Moon&Stars concerts and a traditional market every Thursday.",
    "imageAlt": "Arcades and open square of Locarno’s Piazza Grande",
    "back": "Back to Switzerland",
    "story": "Locarno sits on the northern shore of Lake Maggiore, where the mild lakeside climate meets Ticino’s mountain landscape. Its heart is Piazza Grande: a broad square lined with Lombard arcades, cafés and shops that turns into an open-air stage for the Locarno Film Festival and Moon&Stars concerts each summer. A traditional market takes place every Thursday, while on ordinary days the piazza remains a lively meeting place. Narrow lanes climb from its edges into the Città Vecchia, where portals and courtyards preserve an older urban layer. Above the town stands the pilgrimage sanctuary of Madonna del Sasso, with views over the lake. Locarno therefore combines culture, history and relaxed waterfront life with mountain excursions close at hand."
  },
  "es": {
    "locale": "es_CH",
    "country": "Suiza",
    "title": "Locarno – ciudad junto al lago, Piazza Grande y cine | Europe Explorer",
    "description": "Descubre Locarno en el lago Maggiore: callejuelas históricas, Piazza Grande, su festival de cine y vistas al lago y los Alpes.",
    "kicker": "Ciudad lacustre con corazón cinematográfico",
    "lead": "Locarno reúne el soleado paseo del lago Maggiore, callejuelas históricas y la amplia Piazza Grande, que cada verano se convierte en uno de los escenarios de cine al aire libre más célebres.",
    "support": "Explora Piazza Grande, el casco antiguo, el paseo lacustre y el camino a Madonna del Sasso en el mapa de Europe Explorer.",
    "cta": "Explorar Locarno en el mapa",
    "storyTitle": "La plaza donde la ciudad se encuentra con el cine",
    "factLabel": "¿Sabías que…?",
    "fact": "Piazza Grande acoge el Festival de Cine de Locarno, los conciertos Moon&Stars y el mercado tradicional de los jueves.",
    "imageAlt": "Arcadas y espacio abierto de Piazza Grande en Locarno",
    "back": "Volver a Suiza",
    "story": "Locarno se encuentra en la orilla norte del lago Maggiore, donde el clima suave del lago se une al paisaje montañoso del Tesino. Su corazón es Piazza Grande: una amplia plaza con arcadas lombardas, cafés y tiendas que cada verano se transforma en escenario al aire libre del Festival de Cine de Locarno y de los conciertos Moon&Stars. Los jueves se celebra aquí el mercado tradicional y, el resto de la semana, sigue siendo un animado punto de encuentro. Desde sus bordes ascienden callejuelas hacia la Città Vecchia, donde portales y patios conservan la historia más antigua. Sobre la ciudad se alza el santuario de Madonna del Sasso, con vistas al lago. Locarno combina así cultura, historia y descanso junto al agua con excursiones a las montañas cercanas."
  },
  "fr": {
    "locale": "fr_CH",
    "country": "Suisse",
    "title": "Locarno – ville lacustre, Piazza Grande et cinéma | Europe Explorer",
    "description": "Découvrez Locarno au bord du lac Majeur : ruelles historiques, célèbre Piazza Grande, festival du film et vues sur le lac et les Alpes.",
    "kicker": "Une ville au bord du lac, au cœur cinématographique",
    "lead": "Locarno réunit la promenade ensoleillée du lac Majeur, des ruelles historiques et la vaste Piazza Grande, qui devient chaque été l’une des scènes de cinéma en plein air les plus célèbres.",
    "support": "Explorez Piazza Grande, la vieille ville, le front du lac et le chemin vers Madonna del Sasso sur la carte Europe Explorer.",
    "cta": "Explorer Locarno sur la carte",
    "storyTitle": "La place où la ville rencontre le cinéma",
    "factLabel": "Le saviez-vous ?",
    "fact": "Piazza Grande accueille le Festival du film de Locarno, les concerts Moon&Stars et le marché traditionnel chaque jeudi.",
    "imageAlt": "Arcades et vaste place de la Piazza Grande à Locarno",
    "back": "Retour en Suisse",
    "story": "Locarno se trouve sur la rive nord du lac Majeur, là où la douceur du climat lacustre rencontre les montagnes du Tessin. Son cœur est la Piazza Grande : une vaste place bordée d’arcades lombardes, de cafés et de boutiques, qui devient chaque été une scène à ciel ouvert pour le Festival du film de Locarno et les concerts Moon&Stars. Le marché traditionnel s’y tient le jeudi ; les autres jours, la place reste un lieu de rencontre animé. Des ruelles étroites montent vers la Città Vecchia, où portails et cours témoignent d’une histoire plus ancienne. Au-dessus de la ville se dresse le sanctuaire de Madonna del Sasso, offrant une vue sur le lac. Locarno associe ainsi culture, histoire et douceur du bord de l’eau aux escapades en montagne toutes proches."
  },
  "it": {
    "locale": "it_CH",
    "country": "Svizzera",
    "title": "Locarno – città sul lago, Piazza Grande e cinema | Europe Explorer",
    "description": "Scopri Locarno sul Lago Maggiore: vicoli storici, la celebre Piazza Grande, il festival del cinema e panorami sul lago e sulle Alpi.",
    "kicker": "Città lacustre dal cuore cinematografico",
    "lead": "Locarno unisce il soleggiato lungolago del Maggiore, vicoli storici e la grande Piazza Grande, che ogni estate diventa uno dei palcoscenici cinematografici all’aperto più famosi.",
    "support": "Esplora Piazza Grande, il centro storico, il lungolago e il percorso verso Madonna del Sasso sulla mappa Europe Explorer.",
    "cta": "Esplora Locarno sulla mappa",
    "storyTitle": "La piazza dove la città incontra il cinema",
    "factLabel": "Lo sapevi?",
    "fact": "Piazza Grande ospita il Festival del cinema di Locarno, i concerti Moon&Stars e il tradizionale mercato del giovedì.",
    "imageAlt": "Portici e ampia piazza di Piazza Grande a Locarno",
    "back": "Torna in Svizzera",
    "story": "Locarno sorge sulla sponda settentrionale del Lago Maggiore, dove il clima mite del lago incontra il paesaggio montano del Ticino. Il suo cuore è Piazza Grande: una vasta piazza con portici lombardi, caffè e negozi che ogni estate diventa un palcoscenico all’aperto per il Festival del cinema di Locarno e i concerti Moon&Stars. Il giovedì vi si svolge il mercato tradizionale, mentre negli altri giorni resta un vivace luogo d’incontro. Dai suoi margini salgono vicoli stretti verso la Città Vecchia, dove portali e cortili custodiscono la storia più antica. Sopra la città sorge il santuario di Madonna del Sasso, con vista sul lago. Locarno unisce così cultura, storia e relax sul lungolago a escursioni nelle montagne vicine."
  },
  "nl": {
    "locale": "nl_CH",
    "country": "Zwitserland",
    "title": "Locarno – stad aan het meer, Piazza Grande en film | Europe Explorer",
    "description": "Ontdek Locarno aan het Lago Maggiore: historische straatjes, het beroemde Piazza Grande, het filmfestival en uitzicht op meer en Alpen.",
    "kicker": "Een stad aan het meer met een filmisch hart",
    "lead": "Locarno combineert de zonnige promenade langs het Lago Maggiore, historische straatjes en het ruime Piazza Grande, dat elke zomer verandert in een van Europa’s bekendste openluchtbioscoopplekken.",
    "support": "Verken Piazza Grande, de oude stad, de promenade en de route naar Madonna del Sasso op de Europe Explorer-kaart.",
    "cta": "Ontdek Locarno op de kaart",
    "storyTitle": "Het plein waar de stad en film samenkomen",
    "factLabel": "Wist je dat?",
    "fact": "Piazza Grande is het toneel van het Locarno Film Festival, Moon&Stars-concerten en elke donderdag de traditionele markt.",
    "imageAlt": "Arcades en open plein van Piazza Grande in Locarno",
    "back": "Terug naar Zwitserland",
    "story": "Locarno ligt aan de noordelijke oever van het Lago Maggiore, waar het milde klimaat aan het meer samenkomt met het berglandschap van Ticino. Het hart is Piazza Grande: een ruim plein met Lombardische arcades, cafés en winkels dat elke zomer verandert in een openluchtpodium voor het Locarno Film Festival en Moon&Stars-concerten. Elke donderdag vindt er de traditionele markt plaats; op andere dagen blijft het plein een levendige ontmoetingsplek. Smalle straatjes lopen vanaf de randen omhoog naar de Città Vecchia, waar portalen en binnenplaatsen oudere stadsgeschiedenis bewaren. Boven de stad staat het bedevaartsoord Madonna del Sasso met uitzicht over het meer. Locarno verbindt zo cultuur, geschiedenis en ontspannen leven aan het water met uitstapjes naar de nabijgelegen bergen."
  }
}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'CH',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){const lang=String(params.lang||'').toLowerCase();if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}});const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG,alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n'),languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join(''),breadcrumb='<nav aria-label="Breadcrumb" class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+escapeHtml(t.country)+'</a><span aria-hidden="true">›</span><span aria-current="page">Locarno</span></nav>',jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Locarno',containedInPlace:{'@type':'AdministrativeArea',name:'Canton of Ticino'},description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:46.1692,longitude:8.7959}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:'Locarno',item:canonical}]}],discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID),html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script><style>@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap;margin-bottom:26px}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding:35px 22px}.hero h1{letter-spacing:-1.7px}.cta{width:100%}.story{padding:35px 22px}}@media(max-width:540px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero h1{font-size:42px}}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER <span style="font-weight:500;color:#9aabb7">/ DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><p class="kicker">${escapeHtml(t.kicker)}</p><h1>Locarno</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${escapeHtml(t.imageAlt)}" width="${PHOTO.width}" height="${PHOTO.height}" fetchpriority="high"><figcaption class="photo-credit">Photo: <a href="${PHOTO.filePage}" rel="noopener noreferrer">${PHOTO.author} / Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section><section class="story"><h2>${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · DISCOVER</span><a href="/${lang}${COUNTRY_PATH}">${escapeHtml(t.back)}</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
