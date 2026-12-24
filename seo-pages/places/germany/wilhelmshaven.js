import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/wilhelmshaven'
const DESTINATION_ID='de-wilhelmshaven'
const CENTER={lat:'53.5167',lon:'8.1367',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Wilhelmshaven_Schlossplatz_Lambertikirche_704.jpg?width=1800',filePage:'https://commons.wikimedia.org/wiki/File:Wilhelmshaven_Schlossplatz_Lambertikirche_704.jpg',author:'JoachimKohler-HB',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by/4.0/'}
const REGION_PATH='/places/germany/niedersachsen'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Dolní Sasko",
    "country": "Německo",
    "title": "Wilhelmshaven – námořní přístav, Kaiser-Wilhelm-Brücke a Severní moře | Europe Explorer",
    "description": "Objevte Wilhelmshaven: ikonický otočný most, námořní muzea, promenádu Südstrand a krajinu Waddenského moře u Jadebusenu.",
    "kicker": "Dolní Sasko · námořní město na Jadebusenu",
    "lead": "Wilhelmshaven vyrostl jako pruský námořní přístav a dodnes žije v rytmu vody, lodí a otevřeného pobřeží. Jeho symbolem je monumentální Kaiser-Wilhelm-Brücke, která propojuje přístav s plážovou promenádou Südstrand.",
    "support": "Prozkoumejte přístav, Kaiser-Wilhelm-Brücke, Südstrand i námořní muzea na interaktivní mapě Europe Exploreru.",
    "cta": "Objevit Wilhelmshaven na mapě",
    "storyTitle": "Město naplánované pro námořnictvo",
    "story": "Wilhelmshaven je mladé město s neobvyklým původem: roku 1853 získalo Prusko od Oldenburska území u Jadebusenu pro vybudování námořního přístavu. V roce 1869 bylo město pojmenováno po králi Vilémovi I. a jeho pravoúhlá uliční síť dodnes připomíná promyšlený plán vojenského přístavního sídla. Nad vodou se klene Kaiser-Wilhelm-Brücke, ikonický dvoukřídlý otočný most uvedený do provozu roku 1907. Spojuje přístavní čtvrť s promenádou Südstrand, kde se městská atmosféra mění v pobřežní odpočinek. Podél Maritimer Meile čekají Deutsches Marinemuseum, Küstenmuseum a centrum Wadden Sea UNESCO, které přibližují námořní historii, pobřežní život i jedinečný přírodní svět přílivu a odlivu. Wilhelmshaven tak nabízí víc než lodě a doky: je to místo, kde se průmyslový přístav, široký horizont a chráněná příroda Severního moře setkávají v jedinečné krajině.",
    "factLabel": "Věděli jste?",
    "fact": "Kaiser-Wilhelm-Brücke byla při otevření v roce 1907 největším otočným mostem svého druhu v Evropě.",
    "imageAlt": "Kaiser-Wilhelm-Brücke, ikonický otočný most ve Wilhelmshavenu",
    "back": "Zpět do Německa"
  },
  "de": {
    "locale": "de_DE",
    "region": "Niedersachsen",
    "country": "Deutschland",
    "title": "Wilhelmshaven – Marinehafen, Kaiser-Wilhelm-Brücke und Nordsee | Europe Explorer",
    "description": "Entdecke Wilhelmshaven: die berühmte Drehbrücke, maritime Museen, die Südstrandpromenade und das Wattenmeer am Jadebusen.",
    "kicker": "Niedersachsen · Hafenstadt am Jadebusen",
    "lead": "Wilhelmshaven entstand als preußischer Marinehafen und lebt bis heute im Rhythmus von Wasser, Schiffen und weitem Küstenhorizont. Wahrzeichen ist die monumentale Kaiser-Wilhelm-Brücke, die den Hafen mit der Promenade am Südstrand verbindet.",
    "support": "Erkunde Hafen, Kaiser-Wilhelm-Brücke, Südstrand und maritime Museen auf der interaktiven Europe-Explorer-Karte.",
    "cta": "Wilhelmshaven auf der Karte entdecken",
    "storyTitle": "Eine Stadt, für die Marine geplant",
    "story": "Wilhelmshaven ist eine junge Stadt mit ungewöhnlichem Ursprung: 1853 erwarb Preußen vom Großherzogtum Wilhelmshaven ein Gebiet am Jadebusen, um dort einen Marinehafen anzulegen. 1869 erhielt die Stadt ihren Namen nach König Wilhelm I.; das rechtwinklige Straßennetz erinnert bis heute an die planmäßige Anlage eines militärischen Hafenstandorts. Über dem Wasser steht die Kaiser-Wilhelm-Brücke, die markante zweiflügelige Drehbrücke, die 1907 in Betrieb genommen wurde. Sie verbindet das Hafengebiet mit der Promenade am Südstrand, wo Hafenatmosphäre in entspanntes Küstenflair übergeht. Entlang der Maritimen Meile laden das Deutsche Marinemuseum, das Küstenmuseum und das UNESCO-Weltnaturerbe Wattenmeer Besucherzentrum dazu ein, Marinegeschichte, Küstenleben und die besondere Welt von Ebbe und Flut kennenzulernen. Wilhelmshaven bietet damit mehr als Schiffe und Docks: Hier treffen Industriehafen, weiter Horizont und geschützte Nordseenatur aufeinander.",
    "factLabel": "Schon gewusst?",
    "fact": "Bei ihrer Eröffnung 1907 galt die Kaiser-Wilhelm-Brücke als größte Drehbrücke ihrer Art in Europa.",
    "imageAlt": "Kaiser-Wilhelm-Brücke, die berühmte Drehbrücke in Wilhelmshaven",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_GB",
    "region": "Lower Saxony",
    "country": "Germany",
    "title": "Wilhelmshaven – naval harbour, Kaiser Wilhelm Bridge and the North Sea | Europe Explorer",
    "description": "Explore Wilhelmshaven: its landmark swing bridge, maritime museums, Südstrand promenade and the Wadden Sea landscapes of Jade Bay.",
    "kicker": "Lower Saxony · maritime city on Jade Bay",
    "lead": "Wilhelmshaven began as a Prussian naval harbour and still moves to the rhythm of water, ships and open coastline. Its landmark is the monumental Kaiser Wilhelm Bridge, linking the harbour with the seaside promenade at Südstrand.",
    "support": "Explore the harbour, Kaiser Wilhelm Bridge, Südstrand and maritime museums on the Europe Explorer interactive map.",
    "cta": "Discover Wilhelmshaven on the map",
    "storyTitle": "A city planned for the navy",
    "story": "Wilhelmshaven is a young city with an unusual origin: in 1853 Prussia acquired land on Jade Bay from the Grand Duchy of Wilhelmshaven to build a naval harbour. The city was named after King Wilhelm I in 1869, and its orderly grid of streets still reflects the deliberate planning of a military port. Rising above the water is the Kaiser Wilhelm Bridge, the distinctive double-leaf swing bridge opened in 1907. It connects the harbour district with the Südstrand promenade, where the atmosphere shifts from working port to relaxed seaside escape. Along the Maritime Mile, the German Naval Museum, Coastal Museum and Wadden Sea UNESCO Visitor Centre introduce visitors to naval history, coastal life and the remarkable tidal world of the North Sea. Wilhelmshaven offers more than ships and docks: it is a place where an industrial harbour, wide horizons and protected coastal nature meet in a distinctive landscape.",
    "factLabel": "Did you know?",
    "fact": "When it opened in 1907, the Kaiser Wilhelm Bridge was the largest swing bridge of its kind in Europe.",
    "imageAlt": "Kaiser Wilhelm Bridge, Wilhelmshaven’s iconic swing bridge",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "region": "Baja Sajonia",
    "country": "Alemania",
    "title": "Wilhelmshaven – puerto naval, puente Kaiser Wilhelm y mar del Norte | Europe Explorer",
    "description": "Descubre Wilhelmshaven: su famoso puente giratorio, museos marítimos, paseo de Südstrand y paisajes del mar de Frisia en la bahía de Jade.",
    "kicker": "Baja Sajonia · ciudad marítima en la bahía de Jade",
    "lead": "Wilhelmshaven nació como puerto naval prusiano y todavía vive al ritmo del agua, los barcos y la costa abierta. Su símbolo es el monumental puente Kaiser Wilhelm, que conecta el puerto con el paseo marítimo de Südstrand.",
    "support": "Explora el puerto, el puente Kaiser Wilhelm, Südstrand y los museos marítimos en el mapa interactivo de Europe Explorer.",
    "cta": "Descubrir Wilhelmshaven en el mapa",
    "storyTitle": "Una ciudad planificada para la marina",
    "story": "Wilhelmshaven es una ciudad joven con un origen singular: en 1853 Prusia adquirió al Gran Ducado de Wilhelmshaven un terreno junto a la bahía de Jade para construir un puerto naval. En 1869 recibió su nombre en honor al rey Guillermo I, y su trazado regular de calles aún refleja la planificación de una base portuaria militar. Sobre el agua se alza el puente Kaiser Wilhelm, el característico puente giratorio de dos hojas inaugurado en 1907. Une la zona portuaria con el paseo de Südstrand, donde el ambiente de los muelles se transforma en una tranquila escapada costera. A lo largo de la Milla Marítima, el Museo Naval Alemán, el Museo Costero y el centro de visitantes del mar de Frisia UNESCO presentan la historia naval, la vida litoral y el extraordinario mundo de las mareas. Wilhelmshaven ofrece mucho más que barcos y diques: aquí se encuentran el puerto industrial, el horizonte abierto y la naturaleza protegida del mar del Norte.",
    "factLabel": "¿Sabías que…?",
    "fact": "Al inaugurarse en 1907, el puente Kaiser Wilhelm era el mayor puente giratorio de su tipo en Europa.",
    "imageAlt": "Puente Kaiser Wilhelm, el emblemático puente giratorio de Wilhelmshaven",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Basse-Saxe",
    "country": "Allemagne",
    "title": "Wilhelmshaven – port militaire, pont Kaiser-Wilhelm et mer du Nord | Europe Explorer",
    "description": "Découvrez Wilhelmshaven : son célèbre pont tournant, ses musées maritimes, la promenade du Südstrand et les paysages de la baie de Jade.",
    "kicker": "Basse-Saxe · ville maritime sur la baie de Jade",
    "lead": "Wilhelmshaven est née comme port militaire prussien et vit encore au rythme de l’eau, des navires et du littoral ouvert. Son emblème est le monumental pont Kaiser-Wilhelm, qui relie le port à la promenade du Südstrand.",
    "support": "Explorez le port, le pont Kaiser-Wilhelm, le Südstrand et les musées maritimes sur la carte interactive Europe Explorer.",
    "cta": "Découvrir Wilhelmshaven sur la carte",
    "storyTitle": "Une ville conçue pour la marine",
    "story": "Wilhelmshaven est une ville jeune à l’origine singulière : en 1853, la Prusse acquit auprès du grand-duché d’Wilhelmshaven un terrain sur la baie de Jade pour y construire un port militaire. La ville fut baptisée en l’honneur du roi Guillaume Ier en 1869 ; son quadrillage régulier rappelle encore la planification d’un port stratégique. Au-dessus de l’eau se dresse le pont Kaiser-Wilhelm, remarquable pont tournant à deux tabliers mis en service en 1907. Il relie le quartier portuaire à la promenade du Südstrand, où l’ambiance des docks laisse place à une parenthèse balnéaire. Le long de la Maritime Meile, le musée naval allemand, le musée côtier et le centre des visiteurs de la mer des Wadden, patrimoine mondial de l’UNESCO, racontent l’histoire maritime, la vie du littoral et le monde fascinant des marées. Wilhelmshaven offre bien plus que des navires et des quais : port industriel, horizon immense et nature protégée de la mer du Nord s’y rencontrent.",
    "factLabel": "Le saviez-vous ?",
    "fact": "À son ouverture en 1907, le pont Kaiser-Wilhelm était le plus grand pont tournant de son genre en Europe.",
    "imageAlt": "Pont Kaiser-Wilhelm, pont tournant emblématique de Wilhelmshaven",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "region": "Bassa Sassonia",
    "country": "Germania",
    "title": "Wilhelmshaven – porto militare, ponte Kaiser Wilhelm e Mare del Nord | Europe Explorer",
    "description": "Scopri Wilhelmshaven: il celebre ponte girevole, i musei marittimi, la passeggiata del Südstrand e i paesaggi del Mare dei Wadden nella baia di Jade.",
    "kicker": "Bassa Sassonia · città marittima sulla baia di Jade",
    "lead": "Wilhelmshaven nacque come porto militare prussiano e vive ancora al ritmo dell’acqua, delle navi e della costa aperta. Il suo simbolo è il monumentale ponte Kaiser Wilhelm, che collega il porto alla passeggiata sul mare del Südstrand.",
    "support": "Esplora il porto, il ponte Kaiser Wilhelm, il Südstrand e i musei marittimi sulla mappa interattiva di Europe Explorer.",
    "cta": "Scoprire Wilhelmshaven sulla mappa",
    "storyTitle": "Una città progettata per la marina",
    "story": "Wilhelmshaven è una città giovane dalle origini insolite: nel 1853 la Prussia acquistò dal Granducato di Wilhelmshaven un terreno sulla baia di Jade per costruirvi un porto militare. Nel 1869 la città prese il nome dal re Guglielmo I e la sua ordinata rete stradale ricorda ancora la pianificazione di una base navale. Sull’acqua si innalza il ponte Kaiser Wilhelm, il caratteristico ponte girevole a doppia anta inaugurato nel 1907. Collega il quartiere portuale alla passeggiata del Südstrand, dove l’atmosfera dei moli lascia spazio a una rilassante esperienza costiera. Lungo la Maritime Meile, il Museo navale tedesco, il Museo costiero e il centro visitatori del Mare dei Wadden UNESCO raccontano la storia navale, la vita litoranea e il sorprendente mondo delle maree. Wilhelmshaven offre molto più di navi e banchine: qui porto industriale, orizzonte aperto e natura protetta del Mare del Nord si incontrano in un paesaggio unico.",
    "factLabel": "Lo sapevi?",
    "fact": "All’inaugurazione nel 1907, il ponte Kaiser Wilhelm era il più grande ponte girevole del suo genere in Europa.",
    "imageAlt": "Ponte Kaiser Wilhelm, iconico ponte girevole di Wilhelmshaven",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Nedersaksen",
    "country": "Duitsland",
    "title": "Wilhelmshaven – marinehaven, Kaiser-Wilhelm-Brücke en Noordzee | Europe Explorer",
    "description": "Ontdek Wilhelmshaven: de beroemde draaibrug, maritieme musea, de Südstrand-promenade en het Waddenlandschap aan de Jadeboezem.",
    "kicker": "Nedersaksen · maritieme stad aan de Jadeboezem",
    "lead": "Wilhelmshaven ontstond als Pruisische marinehaven en leeft nog steeds op het ritme van water, schepen en een open kustlijn. Het herkenningspunt is de monumentale Kaiser-Wilhelm-Brücke, die de haven met de boulevard bij Südstrand verbindt.",
    "support": "Verken de haven, Kaiser-Wilhelm-Brücke, Südstrand en maritieme musea op de interactieve kaart van Europe Explorer.",
    "cta": "Wilhelmshaven op de kaart ontdekken",
    "storyTitle": "Een stad ontworpen voor de marine",
    "story": "Wilhelmshaven is een jonge stad met een bijzondere oorsprong: in 1853 verwierf Pruisen van het Groothertogdom Wilhelmshaven grond aan de Jadeboezem om er een marinehaven te bouwen. In 1869 kreeg de stad haar naam naar koning Wilhelm I; het regelmatige stratenpatroon herinnert nog altijd aan de doelbewuste aanleg van een militaire haven. Boven het water staat de Kaiser-Wilhelm-Brücke, de markante draaibrug met twee beweegbare delen die in 1907 in gebruik werd genomen. Ze verbindt het havengebied met de promenade bij Südstrand, waar de bedrijvige haven overgaat in ontspannen kustsfeer. Langs de Maritieme Mijl vertellen het Duitse Marinemuseum, het Küstenmuseum en het bezoekerscentrum van het UNESCO-Werelderfgoed Waddenzee over marinegeschiedenis, het kustleven en de bijzondere wereld van eb en vloed. Wilhelmshaven biedt meer dan schepen en dokken: industriële haven, weidse horizon en beschermde Noordzeenatuur komen hier samen.",
    "factLabel": "Wist je dat?",
    "fact": "Bij de opening in 1907 was de Kaiser-Wilhelm-Brücke de grootste draaibrug in haar soort in Europa.",
    "imageAlt": "Kaiser-Wilhelm-Brücke, de iconische draaibrug van Wilhelmshaven",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Wilhelmshaven','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'Lower Saxony, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Wilhelmshaven','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Wilhelmshaven</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Wilhelmshaven</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4000" height="3000" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
