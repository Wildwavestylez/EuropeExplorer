const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/rip'
const ID = 'cz-rip'
const CENTER = { lat: '50.3865364', lon: '14.2896234', zoom: '14' }
const SUPPORTED = ["cs","de","en","es","fr","it","nl"]
const REGION = {"cs":"Severní Čechy","de":"Nordböhmen","en":"Northern Bohemia","es":"Bohemia del Norte","fr":"Bohême du Nord","it":"Boemia settentrionale","nl":"Noord-Bohemen"}
const PHOTO = {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Hora_%C5%98%C3%ADp.jpg?width=1600",
  "filePage": "https://commons.wikimedia.org/wiki/File:Hora_%C5%98%C3%ADp.jpg",
  "author": "Digiart1 (Roman Kopacek)",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
}
const T = {
  "cs": {
    "locale": "cs_CZ",
    "name": "Hora Říp",
    "title": "Hora Říp – bájná hora a románská rotunda sv. Jiří | Europe Explorer",
    "description": "Objevte horu Říp, románskou rotundu sv. Jiří a sv. Vojtěcha, geologii čedičového vrchu i legendu o praotci Čechovi.",
    "kicker": "Hora, která se stala symbolem českého příběhu",
    "lead": "Nad Polabím se zvedá Říp, osamělý sopečný vrch s románskou rotundou na vrcholu. Místo, kde se česká zakladatelská legenda potkává s raně středověkou památkou a dalekými výhledy.",
    "support": "Prozkoumejte vrchol Řípu, rotundu, lesní přístupové cesty i okolní krajinu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Říp na mapě",
    "storyTitle": "Mezi legendou, sopečnou krajinou a románskou rotundou",
    "factLabel": "Věděli jste?",
    "fact": "Čedičové podloží Řípu způsobuje místní magnetické odchylky; v rotundě jsou směry vyznačené v dlažbě.",
    "imageAlt": "Hora Říp s charakteristickou siluetou nad polabskou krajinou",
    "story": "Hora Říp vystupuje z rovin Polabí jako osamělá čedičová kupa, jejíž siluetu poznáme zdaleka. Podle pověsti sem vystoupil praotec Čech a vybral krajinu za domov svého lidu. Tento příběh patří k české národní mytologii, nikoli k doloženým událostem. Skutečné dějiny vrcholu připomíná románská rotunda sv. Jiří a sv. Vojtěcha. Její počátky se kladou do první poloviny 11. století; roku 1126 byla opravena po vítězství knížete Soběslava I. u Chlumce. Kruhová loď, apsida a věž patří k nejstarším dochovaným sakrálním stavbám v Čechách. Říp je pozůstatkem třetihorní sopečné činnosti a čedičové podloží způsobuje místní magnetické odchylky. Lesní cesta vede k rotundě a vyhlídkám s rozhledem přes Polabí k Českému středohoří. Hora tak spojuje geologii, rané křesťanství a příběh o vztahu Čechů k domovu.",
    "back": "Zpět na Severní Čechy"
  },
  "de": {
    "locale": "de_DE",
    "name": "Berg Říp",
    "title": "Berg Říp – sagenumwobener Gipfel und romanische Rotunde | Europe Explorer",
    "description": "Entdecken Sie den Berg Říp, die romanische Rotunde St. Georg, seine vulkanische Geologie und die tschechische Gründungslegende.",
    "kicker": "Ein Berg als Symbol der tschechischen Geschichte",
    "lead": "Über dem Elbtiefland erhebt sich Říp, ein einzelner Vulkanhügel mit einer romanischen Rotunde auf dem Gipfel. Hier treffen Gründungslegende, mittelalterliches Denkmal und weite Ausblicke zusammen.",
    "support": "Entdecken Sie Gipfel, Rotunde, Waldwege und die umliegende Landschaft auf der Europe-Explorer-Karte.",
    "cta": "Berg Říp auf der Karte entdecken",
    "storyTitle": "Zwischen Legende, Vulkanlandschaft und Rotunde",
    "factLabel": "Schon gewusst?",
    "fact": "Das Basaltgestein des Říp verursacht lokale magnetische Abweichungen; Richtungsmarkierungen befinden sich im Kirchenboden.",
    "imageAlt": "Der Berg Říp mit seiner markanten Silhouette über dem Elbtiefland",
    "story": "Der Berg Říp erhebt sich als markanter Basalthügel aus der Elbniederung. Der Sage nach bestieg der Urvater Čech den Gipfel und wählte das Land als Heimat für sein Volk – eine tschechische Gründungslegende, kein belegtes Ereignis. An die Geschichte des Gipfels erinnert die romanische Rotunde St. Georg und St. Adalbert. Ihre Ursprünge reichen in die erste Hälfte des 11. Jahrhunderts zurück; 1126 wurde sie nach dem Sieg des Fürsten Soběslav I. bei Chlumec erneuert. Der Rundbau mit Apsis und Turm zählt zu Böhmens ältesten Sakralbauten. Říp ist ein Überrest tertiärer Vulkanaktivität; sein Basalt verursacht magnetische Abweichungen. Ein Waldweg führt zur Rotunde und zu Aussichtspunkten über das Elbtiefland bis zum Böhmischen Mittelgebirge.",
    "back": "Zurück nach Nordböhmen"
  },
  "en": {
    "locale": "en_US",
    "name": "Mount Říp",
    "title": "Mount Říp – a legendary hill and Romanesque rotunda | Europe Explorer",
    "description": "Discover Mount Říp, its Romanesque Rotunda of St George, volcanic geology and the Czech foundation legend of Forefather Čech.",
    "kicker": "A hill that became a symbol of Czech identity",
    "lead": "Rising above the Elbe plain, Říp is a solitary volcanic hill crowned by a Romanesque rotunda. It brings together a national foundation legend, an early medieval monument and far-reaching views.",
    "support": "Explore the summit, rotunda, woodland paths and surrounding landscape on the Europe Explorer map.",
    "cta": "Explore Mount Říp on the map",
    "storyTitle": "Between legend, volcanic landscape and Romanesque architecture",
    "factLabel": "Did you know?",
    "fact": "The basalt beneath Říp creates local magnetic anomalies; directional markings are set into the rotunda floor.",
    "imageAlt": "Mount Říp rising above the Elbe lowlands with its distinctive silhouette",
    "story": "Mount Říp rises from the Elbe lowlands as a solitary basalt hill. According to legend, Forefather Čech climbed to its summit and chose the land as a home for his people—a Czech foundation myth, not documented history. The summit’s past is represented by the Romanesque Rotunda of St George and St Adalbert. Its origins date to the first half of the 11th century; it was restored in 1126 after Duke Soběslav I’s victory near Chlumec. Its circular nave, apse and tower make it one of Bohemia’s oldest religious monuments. The hill is a remnant of Tertiary volcanic activity, and its basalt produces local magnetic anomalies. A woodland path leads to the rotunda and viewpoints over the Elbe plain towards the Bohemian Central Uplands.",
    "back": "Back to Northern Bohemia"
  },
  "es": {
    "locale": "es_ES",
    "name": "Monte Říp",
    "title": "Monte Říp – leyenda fundacional y rotonda románica | Europe Explorer",
    "description": "Descubre el monte Říp, su rotonda románica de San Jorge, su origen volcánico y la leyenda checa del antepasado Čech.",
    "kicker": "La montaña que se convirtió en símbolo de identidad checa",
    "lead": "Sobre la llanura del Elba se alza Říp, una colina volcánica aislada coronada por una rotonda románica. Aquí se encuentran una leyenda fundacional, un monumento medieval y amplias vistas.",
    "support": "Explora la cima, la rotonda, los senderos del bosque y el paisaje circundante en el mapa de Europe Explorer.",
    "cta": "Explorar el monte Říp en el mapa",
    "storyTitle": "Entre leyenda, paisaje volcánico y arquitectura románica",
    "factLabel": "¿Sabías que…?",
    "fact": "El basalto de Říp provoca anomalías magnéticas locales; las indicaciones de orientación están grabadas en el suelo de la rotonda.",
    "imageAlt": "El monte Říp con su silueta característica sobre la llanura del Elba",
    "story": "El monte Říp se eleva sobre las llanuras del Elba como una colina basáltica aislada. Según la leyenda, el antepasado Čech subió a la cima y eligió estas tierras como hogar para su pueblo: un mito fundacional checo, no un hecho documentado. La historia de la cumbre está representada por la rotonda románica de San Jorge y San Adalberto. Sus orígenes se sitúan en la primera mitad del siglo XI; en 1126 fue reparada tras la victoria del príncipe Soběslav I cerca de Chlumec. Su nave circular, ábside y torre la convierten en uno de los edificios religiosos más antiguos conservados de Bohemia. La montaña es un resto volcánico terciario y su basalto provoca anomalías magnéticas. Un sendero forestal conduce a la rotonda y a miradores sobre la llanura del Elba hacia el centro de Bohemia.",
    "back": "Volver a Bohemia del Norte"
  },
  "fr": {
    "locale": "fr_FR",
    "name": "Mont Říp",
    "title": "Mont Říp – légende fondatrice et rotonde romane | Europe Explorer",
    "description": "Découvrez le mont Říp, sa rotonde romane Saint-Georges, sa géologie volcanique et la légende fondatrice tchèque.",
    "kicker": "La montagne devenue symbole de l’identité tchèque",
    "lead": "Au-dessus de la plaine de l’Elbe se dresse Říp, une colline volcanique isolée couronnée d’une rotonde romane. Légende fondatrice, monument médiéval et grands panoramas s’y rencontrent.",
    "support": "Explorez le sommet, la rotonde, les sentiers forestiers et les paysages environnants sur la carte Europe Explorer.",
    "cta": "Explorer le mont Říp sur la carte",
    "storyTitle": "Entre légende, paysage volcanique et architecture romane",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le basalte du Říp provoque des anomalies magnétiques locales ; des repères d’orientation sont gravés dans le sol de la rotonde.",
    "imageAlt": "Le mont Říp et sa silhouette caractéristique au-dessus de la plaine de l’Elbe",
    "story": "Le mont Říp domine les plaines de l’Elbe sous la forme d’une colline basaltique isolée. Selon la légende, l’ancêtre Čech serait monté au sommet et aurait choisi cette terre pour son peuple : un mythe fondateur tchèque, non un fait attesté. L’histoire du sommet est racontée par la rotonde romane Saint-Georges et Saint-Adalbert. Ses origines remontent à la première moitié du XIe siècle ; elle fut restaurée en 1126 après la victoire du prince Soběslav Ier près de Chlumec. Sa nef circulaire, son abside et sa tour comptent parmi les anciens édifices religieux de Bohême. La montagne est un vestige volcanique tertiaire et son basalte provoque des anomalies magnétiques. Un sentier forestier mène à la rotonde et aux belvédères, avec vue sur la plaine de l’Elbe vers les hauteurs centrales de Bohême.",
    "back": "Retour en Bohême du Nord"
  },
  "it": {
    "locale": "it_IT",
    "name": "Monte Říp",
    "title": "Monte Říp – leggenda fondativa e rotonda romanica | Europe Explorer",
    "description": "Scopri il monte Říp, la rotonda romanica di san Giorgio, la sua geologia vulcanica e la leggenda delle origini ceche.",
    "kicker": "La montagna diventata simbolo dell’identità ceca",
    "lead": "Sopra la pianura dell’Elba si innalza Říp, una collina vulcanica isolata coronata da una rotonda romanica. Qui si incontrano una leggenda fondativa, un monumento medievale e ampi panorami.",
    "support": "Esplora la vetta, la rotonda, i sentieri nel bosco e il paesaggio circostante sulla mappa Europe Explorer.",
    "cta": "Esplora il monte Říp sulla mappa",
    "storyTitle": "Tra leggenda, paesaggio vulcanico e architettura romanica",
    "factLabel": "Lo sapevi?",
    "fact": "Il basalto del Říp provoca anomalie magnetiche locali; nella pavimentazione della rotonda sono incisi riferimenti direzionali.",
    "imageAlt": "Il monte Říp con la sua sagoma caratteristica sopra la pianura dell’Elba",
    "story": "Il monte Říp emerge dalla pianura dell’Elba come una collina basaltica isolata. Secondo la leggenda, il progenitore Čech salì sulla vetta e scelse queste terre come patria per il suo popolo: un mito fondativo ceco, non un fatto documentato. La storia della cima è rappresentata dalla rotonda romanica dedicata a san Giorgio e san Vojtěch. Le sue origini risalgono alla prima metà dell’XI secolo; nel 1126 fu restaurata dopo la vittoria del principe Soběslav I presso Chlumec. La navata circolare, l’abside e la torre ne fanno uno dei più antichi edifici religiosi della Boemia. Il monte è un residuo vulcanico del Terziario e il basalto provoca anomalie magnetiche. Un sentiero nel bosco conduce alla rotonda e ai punti panoramici sulla pianura dell’Elba verso gli Altopiani centrali boemi.",
    "back": "Torna alla Boemia settentrionale"
  },
  "nl": {
    "locale": "nl_NL",
    "name": "Berg Říp",
    "title": "Berg Říp – Tsjechische oorsprongslegende en romaanse rotonde | Europe Explorer",
    "description": "Ontdek de berg Říp, de romaanse rotonde van Sint-Joris, de vulkanische geologie en de Tsjechische oorsprongslegende.",
    "kicker": "De berg die een symbool van Tsjechische identiteit werd",
    "lead": "Boven de Elbevlakte rijst Říp op, een afzonderlijke vulkanische heuvel met een romaanse rotonde op de top. Hier komen een oorsprongslegende, een middeleeuws monument en weidse uitzichten samen.",
    "support": "Ontdek de top, de rotonde, bospaden en het omringende landschap op de kaart van Europe Explorer.",
    "cta": "Ontdek berg Říp op de kaart",
    "storyTitle": "Tussen legende, vulkanisch landschap en romaanse architectuur",
    "factLabel": "Wist je dat?",
    "fact": "Het basalt onder Říp veroorzaakt plaatselijke magnetische afwijkingen; richtingsmarkeringen zijn in de vloer van de rotonde aangebracht.",
    "imageAlt": "De berg Říp met zijn kenmerkende silhouet boven de Elbevlakte",
    "story": "De berg Říp rijst als een basaltkegel op uit de Elbevlakte. Volgens een oude legende beklom stamvader Čech de top en koos hij deze streek als thuis voor zijn volk: een Tsjechische oorsprongsmythe, geen bewezen gebeurtenis. De geschiedenis van de top wordt verteld door de romaanse rotonde van Sint-Joris en Sint-Adalbert. De oorsprong ligt in de eerste helft van de elfde eeuw; in 1126 werd het gebouw hersteld na de overwinning van vorst Soběslav I bij Chlumec. Het ronde schip, de apsis en de toren maken de rotonde tot een van de oudste religieuze bouwwerken van Bohemen. De berg is een overblijfsel van tertiaire vulkanische activiteit; het basalt veroorzaakt magnetische afwijkingen. Een bospad voert naar de rotonde en uitzichtpunten over de Elbevlakte richting het Boheems Middelgebergte.",
    "back": "Terug naar Noord-Bohemen"
  }
}


function esc(value) { return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]) }
function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view:'map', country:'CZ', lat:CENTER.lat, lon:CENTER.lon, zoom:CENTER.zoom, lang }).toString()
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status:404, headers:{'content-type':'text/plain; charset=utf-8'} })
  const t = T[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context':'https://schema.org', '@type':'Mountain', name:t.name, alternateName:['Mount Říp','Říp Mountain','Berg Říp','Hora Říp'], description:t.description, url:canonical, image:PHOTO.src, geo:{'@type':'GeoCoordinates',latitude:Number(CENTER.lat),longitude:Number(CENTER.lon)}, address:{'@type':'PostalAddress',addressLocality:'Mnetěš',addressRegion:'Liberecký kraj',addressCountry:'CZ'} },
    { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:[{ '@type':'ListItem',position:1,name:lang==='cs'?'Česko':lang==='de'?'Tschechien':lang==='fr'?'Tchéquie':lang==='it'?'Cechia':lang==='nl'?'Tsjechië':lang==='es'?'Chequia':'Czechia',item:SITE+'/'+lang+'/places/czechia'},{ '@type':'ListItem',position:2,name:REGION[lang],item:SITE+'/'+lang+'/places/czechia/north-bohemia'},{ '@type':'ListItem',position:3,name:t.name,item:canonical}]}
  ]
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.cta span{font-size:19px}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb"><div class="eyebrow"><a href="/${lang}/places/czechia">${esc(lang==='cs'?'ČESKO':lang==='de'?'TSCHECHIEN':lang==='fr'?'TCHÉQUIE':lang==='it'?'CECHIA':lang==='nl'?'TSJECHIË':lang==='es'?'CHEQUIA':'CZECHIA')}</a><span aria-hidden="true">/</span><a href="/${lang}/places/czechia/north-bohemia">${esc(REGION[lang])}</a><span aria-hidden="true">/</span><span>${esc(t.name)}</span></div></div><div class="hero-grid">
<div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(t.name)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure><img class="hero-photo" src="${PHOTO.src}" width="2267" height="1406" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia/north-bohemia">${esc(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
