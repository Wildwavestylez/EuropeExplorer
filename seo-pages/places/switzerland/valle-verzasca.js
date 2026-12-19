import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/switzerland/valle-verzasca'
const DESTINATION_ID='ch-valle-verzasca'
const CENTER={lat:'46.265',lon:'8.82',zoom:'12'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY_PATH='/places/switzerland'
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Ponte%20dei%20Salti%20DSC%200328%20%284622162182%29.jpg?width=1600',filePage:'https://commons.wikimedia.org/wiki/File:Ponte_dei_Salti_DSC_0328_(4622162182).jpg',author:'Diriye Amey',license:'CC BY 2.0',licenseUrl:'https://creativecommons.org/licenses/by/2.0/',width:4288,height:2848}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
const LANGS={
  "cs": {
    "locale": "cs_CH",
    "country": "Švýcarsko",
    "title": "Valle Verzasca – tyrkysové alpské údolí a Ponte dei Salti | Europe Explorer",
    "description": "Objevte Valle Verzasca v kantonu Ticino: smaragdovou řeku, kamenný most Ponte dei Salti, horské vesnice a slavnou přehradu z bondovky GoldenEye.",
    "kicker": "Alpské údolí, kde řeka září tyrkysově",
    "lead": "Valle Verzasca vede od přehrady Lago di Vogorno k horským vesnicím nad Locarnem. Tyrkysová řeka, kamenné domy a ikonický dvojobloukový most Ponte dei Salti vytvářejí nezaměnitelnou krajinu Ticina.",
    "support": "Prozkoumejte Lavertezzo, Ponte dei Salti, Sonogno i přehradu Verzasca na mapě Europe Exploreru.",
    "cta": "Prozkoumat Valle Verzasca na mapě",
    "storyTitle": "Údolí smaragdové řeky a starých kamenných vesnic",
    "factLabel": "Věděli jste?",
    "fact": "Přehradní hráz Verzasca u Vogorna je vysoká 220 metrů a proslavila ji úvodní scéna bondovky GoldenEye.",
    "imageAlt": "Kamenný most Ponte dei Salti nad tyrkysovou řekou Verzasca v Lavertezzu",
    "back": "Zpět na Švýcarsko",
    "story": "Valle Verzasca vede dal Lago di Vogorno verso le montagne sopra Locarno. Il fiume turchese scorre tra pareti di granito e gneiss e accompagna un’antica via che collegava villaggi e pascoli. L’immagine più celebre è Lavertezzo con il ponte in pietra a doppio arco, il Ponte dei Salti. Risalente al XVII secolo, fu restaurato nel 1960 dopo un crollo parziale nel 1868. Più a monte, Brione, Frasco e Sonogno conservano la vita rurale nelle case di pietra, nei vicoli e nel museo della valle. All’ingresso si innalza una diga di 220 metri, famosa anche per una scena di salto nel film di James Bond GoldenEye. Antiche mulattiere, cappelle, cascate e prati compongono un percorso da scoprire a tappe, dal lago fino al villaggio più alto. Verzasca unisce natura e memoria locale."
  },
  "de": {
    "locale": "de_CH",
    "country": "Schweiz",
    "title": "Valle Verzasca – smaragdgrünes Tal und Ponte dei Salti | Europe Explorer",
    "description": "Entdecken Sie das Verzascatal im Tessin mit türkisgrünem Fluss, Steinbrücke Ponte dei Salti, Bergdörfern und der berühmten GoldenEye-Staumauer.",
    "kicker": "Alpental mit smaragdgrünem Fluss",
    "lead": "Das Verzascatal führt vom Lago di Vogorno hinauf zu den Bergdörfern oberhalb Locarnos. Türkisgrünes Wasser, Steinhäuser und die berühmte Doppelbogenbrücke Ponte dei Salti prägen diese unverwechselbare Landschaft des Tessins.",
    "support": "Entdecken Sie Lavertezzo, Ponte dei Salti, Sonogno und den Verzasca-Staudamm auf der Europe-Explorer-Karte.",
    "cta": "Verzascatal auf der Karte entdecken",
    "storyTitle": "Das Tal des smaragdgrünen Flusses und alter Steindörfer",
    "factLabel": "Schon gewusst?",
    "fact": "Die 220 Meter hohe Verzasca-Staumauer bei Vogorno wurde durch die Eröffnungsszene des James-Bond-Films GoldenEye weltbekannt.",
    "imageAlt": "Steinbrücke Ponte dei Salti über dem türkisgrünen Fluss in Lavertezzo",
    "back": "Zurück zur Schweiz",
    "story": "Das Verzascatal führt vom Lago di Vogorno in die Bergwelt oberhalb von Locarno. Der türkisgrüne Fluss schneidet sich zwischen Granit- und Gneisfelsen hindurch und begleitet einen alten Weg, der einst Dörfer, Weiden und Bergsiedlungen verband. Das bekannteste Bild ist Lavertezzo mit der doppelbogigen Steinbrücke Ponte dei Salti. Sie stammt aus dem 17. Jahrhundert und wurde nach einem teilweisen Einsturz 1868 im Jahr 1960 wiederhergestellt; heute zählt sie zu den Wahrzeichen des Tessins. Am Eingang erhebt sich eine 220 Meter hohe Staumauer. Alte Saumpfade, Kapellen, Wasserfälle und Wiesen bilden einen Wanderweg, den man etappenweise vom See bis zum höchstgelegenen Dorf erkunden kann. Das Tal verbindet wilde Natur, Geschichte und lokale Kultur."
  },
  "en": {
    "locale": "en_CH",
    "country": "Switzerland",
    "title": "Valle Verzasca – turquoise river valley and Ponte dei Salti | Europe Explorer",
    "description": "Explore Ticino’s Verzasca Valley: emerald water, the stone Ponte dei Salti bridge, traditional Alpine villages and the GoldenEye dam.",
    "kicker": "An Alpine valley shaped by an emerald river",
    "lead": "Valle Verzasca runs from Lago di Vogorno into the mountain villages above Locarno. Turquoise water, stone hamlets and the iconic double-arched Ponte dei Salti make this one of Ticino’s most distinctive landscapes.",
    "support": "Explore Lavertezzo, Ponte dei Salti, Sonogno and the Verzasca Dam on the Europe Explorer map.",
    "cta": "Explore Valle Verzasca on the map",
    "storyTitle": "A valley of emerald water and old stone villages",
    "factLabel": "Did you know?",
    "fact": "The 220-metre Verzasca Dam at Vogorno became world-famous as the setting for the opening bungee stunt in the James Bond film GoldenEye.",
    "imageAlt": "The stone Ponte dei Salti bridge over turquoise Verzasca River at Lavertezzo",
    "back": "Back to Switzerland",
    "story": "The Verzasca Valley climbs from Lago di Vogorno into the Alpine landscape above Locarno. Its turquoise river cuts between granite and gneiss cliffs and follows an old route that once linked villages, pastures and high settlements. The best-known view is Lavertezzo and its double-arched stone bridge, Ponte dei Salti. Dating to the seventeenth century, it was restored in 1960 after part collapsed in 1868; today its outline is one of Ticino’s signature sights. At the entrance stands a 220-metre dam, made famous by a bungee-jump scene in the James Bond film GoldenEye. Old mule tracks, chapels, waterfalls and meadows create a route to explore in stages, from the lake to the highest village. Verzasca brings striking scenery, local memory and outdoor discovery together in one Alpine valley."
  },
  "es": {
    "locale": "es_CH",
    "country": "Suiza",
    "title": "Valle Verzasca – río turquesa y puente Ponte dei Salti | Europe Explorer",
    "description": "Descubre el valle de Verzasca en el Tesino: aguas esmeralda, el puente de piedra Ponte dei Salti, pueblos alpinos y la presa de GoldenEye.",
    "kicker": "Un valle alpino esculpido por un río esmeralda",
    "lead": "Valle Verzasca se extiende desde el lago de Vogorno hasta los pueblos de montaña sobre Locarno. El agua turquesa, las aldeas de piedra y el icónico puente de dos arcos Ponte dei Salti definen este paisaje único del Tesino.",
    "support": "Explora Lavertezzo, Ponte dei Salti, Sonogno y la presa de Verzasca en el mapa de Europe Explorer.",
    "cta": "Explorar Valle Verzasca en el mapa",
    "storyTitle": "Un valle de aguas esmeralda y antiguos pueblos de piedra",
    "factLabel": "¿Sabías que…?",
    "fact": "La presa de Verzasca, de 220 metros en Vogorno, se hizo famosa por el salto inicial de la película de James Bond GoldenEye.",
    "imageAlt": "El puente de piedra Ponte dei Salti sobre el río turquesa Verzasca en Lavertezzo",
    "back": "Volver a Suiza",
    "story": "El valle de Verzasca asciende desde el lago de Vogorno hasta las montañas sobre Locarno. Su río turquesa atraviesa paredes de granito y gneis y acompaña una antigua ruta que unía pueblos, pastos y aldeas de altura. La imagen más famosa es Lavertezzo y su puente de piedra de dos arcos, el Ponte dei Salti. Construido en el siglo XVII, fue restaurado en 1960 tras un derrumbe parcial en 1868; hoy es uno de los símbolos del Tesino. A la entrada se alza una presa de 220 metros, conocida también por una escena de salto en la película de James Bond GoldenEye. Antiguos caminos, capillas, cascadas y praderas forman un itinerario que se puede recorrer por etapas, desde el lago hasta el pueblo más alto. Verzasca combina naturaleza, memoria local y aventura al aire libre."
  },
  "fr": {
    "locale": "fr_CH",
    "country": "Suisse",
    "title": "Valle Verzasca – rivière turquoise et Ponte dei Salti | Europe Explorer",
    "description": "Découvrez la vallée de la Verzasca au Tessin : eaux émeraude, pont de pierre Ponte dei Salti, villages alpins et barrage de GoldenEye.",
    "kicker": "Une vallée alpine sculptée par une rivière émeraude",
    "lead": "La vallée de la Verzasca s’étire du lac de Vogorno jusqu’aux villages de montagne au-dessus de Locarno. Eaux turquoise, hameaux de pierre et célèbre pont à deux arches Ponte dei Salti composent un paysage emblématique du Tessin.",
    "support": "Explorez Lavertezzo, le Ponte dei Salti, Sonogno et le barrage de la Verzasca sur la carte Europe Explorer.",
    "cta": "Explorer Valle Verzasca sur la carte",
    "storyTitle": "Une vallée d’eaux émeraude et de vieux villages de pierre",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le barrage de la Verzasca, haut de 220 mètres à Vogorno, est devenu célèbre grâce au saut d’ouverture du film James Bond GoldenEye.",
    "imageAlt": "Le pont de pierre Ponte dei Salti au-dessus de la rivière turquoise à Lavertezzo",
    "back": "Retour en Suisse",
    "story": "La vallée de la Verzasca remonte du lac de Vogorno vers les montagnes au-dessus de Locarno. Sa rivière turquoise creuse son chemin entre les parois de granit et de gneiss et suit une ancienne voie reliant villages et pâturages. L’image la plus célèbre est Lavertezzo et son pont de pierre à deux arches, le Ponte dei Salti. Datant du XVIIe siècle, il fut restauré en 1960 après l’effondrement partiel de 1868 ; il est aujourd’hui un emblème du Tessin. À l’entrée se dresse un barrage de 220 mètres, connu aussi pour une scène de saut à l’élastique du film James Bond GoldenEye. Anciens chemins muletiers, chapelles, cascades et prairies composent un itinéraire à parcourir par étapes, du lac jusqu’au village le plus élevé. Verzasca mêle nature, mémoire locale et découverte en plein air."
  },
  "it": {
    "locale": "it_CH",
    "country": "Svizzera",
    "title": "Valle Verzasca – fiume turchese e Ponte dei Salti | Europe Explorer",
    "description": "Scopri la Valle Verzasca in Ticino: acque smeraldo, il ponte in pietra Ponte dei Salti, borghi alpini e la diga di GoldenEye.",
    "kicker": "Una valle alpina scolpita da un fiume smeraldo",
    "lead": "La Valle Verzasca risale dal Lago di Vogorno verso i borghi montani sopra Locarno. Acque turchesi, case in pietra e l’iconico ponte a doppio arco Ponte dei Salti rendono unico questo paesaggio ticinese.",
    "support": "Esplora Lavertezzo, Ponte dei Salti, Sonogno e la diga della Verzasca sulla mappa Europe Explorer.",
    "cta": "Esplora la Valle Verzasca sulla mappa",
    "storyTitle": "Una valle d’acque smeraldo e antichi borghi di pietra",
    "factLabel": "Lo sapevi?",
    "fact": "La diga della Verzasca, alta 220 metri a Vogorno, è diventata famosa per il salto iniziale del film di James Bond GoldenEye.",
    "imageAlt": "Il ponte in pietra Ponte dei Salti sul fiume turchese a Lavertezzo",
    "back": "Torna in Svizzera",
    "story": "Valle Verzasca si estende dal Lago di Vogorno verso le montagne sopra Locarno. Il fiume turchese scorre tra pareti di granito e gneiss, crea pozze profonde e segue un’antica via che collegava villaggi, pascoli e insediamenti in quota. L’immagine più famosa è Lavertezzo con il ponte in pietra a doppio arco, il Ponte dei Salti. Risalente al XVII secolo, fu restaurato nel 1960 dopo un crollo parziale nel 1868; oggi è uno dei simboli del Ticino. All’ingresso si innalza una diga di 220 metri, famosa anche per una scena di salto nel film di James Bond GoldenEye. Antiche mulattiere, cappelle, cascate e prati formano un itinerario da scoprire a tappe, dal lago fino al villaggio più alto. Verzasca unisce paesaggio, memoria locale e attività all’aria aperta."
  },
  "nl": {
    "locale": "nl_CH",
    "country": "Zwitserland",
    "title": "Valle Verzasca – turquoise rivier en Ponte dei Salti | Europe Explorer",
    "description": "Ontdek het Verzasca-dal in Ticino: smaragdgroen water, de stenen Ponte dei Salti, traditionele bergdorpen en de GoldenEye-dam.",
    "kicker": "Een Alpenvallei gevormd door een smaragdgroene rivier",
    "lead": "Het Verzasca-dal loopt van het Lago di Vogorno naar de bergdorpen boven Locarno. Turquoise water, stenen gehuchten en de iconische dubbele boogbrug Ponte dei Salti maken dit landschap typisch Ticino.",
    "support": "Verken Lavertezzo, Ponte dei Salti, Sonogno en de Verzasca-dam op de Europe Explorer-kaart.",
    "cta": "Ontdek Valle Verzasca op de kaart",
    "storyTitle": "Een vallei met smaragdgroen water en oude stenen dorpen",
    "factLabel": "Wist je dat?",
    "fact": "De 220 meter hoge Verzasca-dam bij Vogorno werd wereldberoemd door de openingssprong in de James Bond-film GoldenEye.",
    "imageAlt": "De stenen Ponte dei Salti-brug over de turquoise Verzasca-rivier bij Lavertezzo",
    "back": "Terug naar Zwitserland",
    "story": "Het Verzasca-dal loopt van het Lago di Vogorno naar de bergen boven Locarno. De turquoise rivier snijdt door graniet- en gneiswanden, vormt diepe poelen en volgt een oude route die ooit dorpen, weiden en hoger gelegen nederzettingen verbond. Het bekendste beeld is Lavertezzo met de dubbele stenen boogbrug Ponte dei Salti. De brug dateert uit de zeventiende eeuw en werd in 1960 hersteld nadat een deel in 1868 was ingestort; inmiddels is ze een icoon van Ticino. Bij de ingang staat een 220 meter hoge dam, ook bekend door een bungeejumpscène uit de James Bond-film GoldenEye. Oude muilezelpaden, kapellen, watervallen en weiden vormen een route die je in etappes kunt verkennen, van het meer tot het hoogstgelegen dorp. Verzasca verbindt natuur, lokale geschiedenis en avontuur."
  }
}

function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'CH',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){const lang=String(params.lang||'').toLowerCase();if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}});const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG,alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n'),languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join(''),breadcrumb='<nav aria-label="Breadcrumb" class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+escapeHtml(t.country)+'</a><span aria-hidden="true">›</span><span aria-current="page">Valle Verzasca</span></nav>',jsonLd=[{'@context':'https://schema.org','@type':'TouristDestination',name:'Valle Verzasca',containedInPlace:{'@type':'AdministrativeArea',name:'Canton of Ticino, Switzerland'},description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:46.265,longitude:8.82}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:'Valle Verzasca',item:canonical}]}],discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID),html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script><style>@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap;margin-bottom:26px}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding:35px 22px}.hero h1{letter-spacing:-1.7px}.cta{width:100%}.story{padding:35px 22px}}@media(max-width:540px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero h1{font-size:42px}}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER <span style="font-weight:500;color:#9aabb7">/ DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><p class="kicker">${escapeHtml(t.kicker)}</p><h1>Valle Verzasca</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${escapeHtml(t.imageAlt)}" width="${PHOTO.width}" height="${PHOTO.height}" fetchpriority="high"><figcaption class="photo-credit">Photo: <a href="${PHOTO.filePage}" rel="noopener noreferrer">${PHOTO.author} / Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section><section class="story"><h2>${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · DISCOVER</span><a href="/${lang}${COUNTRY_PATH}">${escapeHtml(t.back)}</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
