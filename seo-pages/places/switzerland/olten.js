import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/switzerland/olten'
const DESTINATION_ID='ch-olten'
const CENTER={lat:'47.3519',lon:'7.9062',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY_PATH='/places/switzerland'
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/2020-Olten-Alstadt.jpg?width=1600',filePage:'https://commons.wikimedia.org/wiki/File:2020-Olten-Alstadt.jpg',author:'Roland Zumbuehl',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/',width:1920,height:1280}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
const LANGS={
  "cs": {
    "locale": "cs_CH",
    "country": "Švýcarsko",
    "title": "Olten – historické město na Aare s dřevěným mostem | Europe Explorer",
    "description": "Objevte Olten, historické město na řece Aare s krytým dřevěným mostem, věží Stadtturm a literární stezkou Swiss Writers’ Trail.",
    "kicker": "Staré město, řeka a příběhy na každém kroku",
    "lead": "Olten je víc než známý švýcarský železniční uzel. Na břehu Aare ukrývá půvabné historické centrum, krytý dřevěný most z roku 1803 a literární stezku, která mění obyčejnou procházku v setkání s příběhy.",
    "support": "Prozkoumejte staré město, dřevěný most, Stadtturm i nábřeží Aare na mapě Europe Exploreru.",
    "cta": "Prozkoumat Olten na mapě",
    "storyTitle": "Město, kde se přestupuje z vlaků do příběhů",
    "factLabel": "Věděli jste?",
    "fact": "Dnešní krytý dřevěný most přes Aare pochází z roku 1803 a městská věž Stadtturm byla postavena roku 1521.",
    "imageAlt": "Historické centrum Oltenu s krytým dřevěným mostem přes Aare",
    "back": "Zpět na Švýcarsko",
    "story": "Olten leží na Aare na jižním úpatí Jury a jeho poloha z něj po staletí dělala důležitý přechod přes řeku. Most je v písemných pramenech připomínán už roku 1295; současná krytá dřevěná konstrukce vznikla roku 1803 po dlouhé historii požárů, povodní a poškození ledem. Přes most vstoupíte do kompaktního starého města s úzkými ulicemi, historickými domy a nábřežím, kde se dá zpomalit i v rušném dopravním uzlu. Nad střechami stojí Stadtturm, věž z roku 1521, která patří k nejvýraznějším symbolům města. Olten však překvapuje také literaturou: Swiss Writers’ Trail vede podél Aare a nabízí přibližně sedmdesát zvukových zastavení s texty švýcarských autorů. Místo, které mnozí znají jen z přestupu na vlak, tak odhaluje vlastní historickou, kulturní i říční tvář."
  },
  "de": {
    "locale": "de_CH",
    "country": "Schweiz",
    "title": "Olten – historische Altstadt an der Aare und Holzbrücke | Europe Explorer",
    "description": "Entdecken Sie Olten mit der gedeckten Holzbrücke von 1803, dem Stadtturm und dem Schweizer Schriftstellerweg am Aareufer.",
    "kicker": "Altstadt, Fluss und Geschichten auf Schritt und Tritt",
    "lead": "Olten ist mehr als ein bekannter Schweizer Eisenbahnknoten. An der Aare wartet eine charmante Altstadt mit der gedeckten Holzbrücke von 1803 und einem literarischen Weg, der Spaziergänge in Begegnungen mit Geschichten verwandelt.",
    "support": "Entdecken Sie Altstadt, Holzbrücke, Stadtturm und Aareufer auf der Europe-Explorer-Karte.",
    "cta": "Olten auf der Karte entdecken",
    "storyTitle": "Wo man vom Zug in Geschichten umsteigt",
    "factLabel": "Schon gewusst?",
    "fact": "Die heutige gedeckte Holzbrücke über die Aare stammt aus dem Jahr 1803; der Stadtturm wurde 1521 errichtet.",
    "imageAlt": "Historische Altstadt von Olten mit gedeckter Holzbrücke über die Aare",
    "back": "Zurück zur Schweiz",
    "story": "Olten liegt an der Aare am südlichen Fuss des Jura. Seine Lage machte den Ort seit Jahrhunderten zu einem wichtigen Flussübergang. Eine Brücke ist bereits 1295 schriftlich erwähnt; die heutige gedeckte Holzkonstruktion entstand 1803 nach einer langen Geschichte von Bränden, Hochwasser und Schäden durch Eisgang. Über die Brücke gelangt man in die kompakte Altstadt mit engen Gassen, historischen Häusern und einer Uferpromenade, an der sich selbst in einem lebhaften Verkehrsknoten Ruhe finden lässt. Über den Dächern erhebt sich der Stadtturm von 1521, eines der markantesten Wahrzeichen Oltens. Die Stadt überrascht auch mit Literatur: Der Schweizer Schriftstellerweg führt entlang der Aare und bietet rund siebzig Hörstationen mit Texten Schweizer Autorinnen und Autoren. So zeigt der Ort, den viele nur vom Umsteigen kennen, eine eigene historische, kulturelle und von der Flusslandschaft geprägte Seite."
  },
  "en": {
    "locale": "en_CH",
    "country": "Switzerland",
    "title": "Olten – historic Aare town and covered wooden bridge | Europe Explorer",
    "description": "Discover Olten’s old town, its covered wooden bridge dating from 1803, the Stadtturm and the Swiss Writers’ Trail along the Aare.",
    "kicker": "Old streets, river views and stories along the way",
    "lead": "Olten is more than a familiar Swiss railway junction. Beside the Aare, it holds a charming historic centre, a covered wooden bridge from 1803 and a literary trail that turns a walk into a meeting with stories.",
    "support": "Explore the old town, wooden bridge, Stadtturm and Aare riverfront on the Europe Explorer map.",
    "cta": "Explore Olten on the map",
    "storyTitle": "Where train connections lead to stories",
    "factLabel": "Did you know?",
    "fact": "Olten’s present covered wooden bridge over the Aare dates from 1803, while the town tower, Stadtturm, was built in 1521.",
    "imageAlt": "Historic Olten old town and covered wooden bridge spanning the Aare",
    "back": "Back to Switzerland",
    "story": "Olten stands on the Aare at the southern edge of the Jura, a position that made it an important river crossing for centuries. A bridge here is documented as early as 1295; the present covered wooden structure dates from 1803, following a long history of fires, floods and damage caused by drifting ice. Crossing it brings visitors into a compact old town of narrow lanes, historic houses and a riverside promenade where the pace can slow even in a busy transport hub. Above the rooftops rises the Stadtturm, built in 1521 and among the town’s most recognisable landmarks. Olten also has a surprising literary side: the Swiss Writers’ Trail follows the Aare and offers around seventy listening stations featuring texts by Swiss authors. A place many travellers know only as a railway changeover thus reveals its own history, culture and close relationship with the river."
  },
  "es": {
    "locale": "es_CH",
    "country": "Suiza",
    "title": "Olten – casco histórico junto al Aar y puente cubierto de madera | Europe Explorer",
    "description": "Descubre el casco antiguo de Olten, su puente cubierto de madera de 1803, la torre Stadtturm y el sendero literario junto al Aar.",
    "kicker": "Calles antiguas, río y relatos a cada paso",
    "lead": "Olten es mucho más que un conocido nudo ferroviario suizo. Junto al Aar conserva un encantador centro histórico, un puente cubierto de madera de 1803 y una ruta literaria que convierte el paseo en un encuentro con historias.",
    "support": "Explora el casco antiguo, el puente de madera, Stadtturm y la ribera del Aar en el mapa de Europe Explorer.",
    "cta": "Explorar Olten en el mapa",
    "storyTitle": "Donde los transbordos conducen a historias",
    "factLabel": "¿Sabías que…?",
    "fact": "El actual puente cubierto de madera sobre el Aar data de 1803; la torre municipal Stadtturm se construyó en 1521.",
    "imageAlt": "Centro histórico de Olten con el puente cubierto de madera sobre el Aar",
    "back": "Volver a Suiza",
    "story": "Olten se encuentra junto al Aar, al pie meridional del Jura, y su posición lo convirtió durante siglos en un importante paso sobre el río. Ya en 1295 se menciona un puente en documentos; la estructura cubierta de madera actual data de 1803, tras una larga historia de incendios, crecidas y daños causados por el hielo. Al cruzarlo se llega a un casco antiguo compacto, con callejuelas, edificios históricos y un paseo junto al río donde el ritmo se calma incluso en este concurrido nudo de transporte. Sobre los tejados se alza Stadtturm, la torre municipal construida en 1521 y uno de los símbolos más reconocibles de la ciudad. Olten también sorprende por su literatura: el Swiss Writers’ Trail sigue el Aar y ofrece unas setenta estaciones de audio con textos de autores suizos. Así, la ciudad que muchos conocen solo por cambiar de tren revela una identidad histórica, cultural y fluvial propia."
  },
  "fr": {
    "locale": "fr_CH",
    "country": "Suisse",
    "title": "Olten – vieille ville au bord de l’Aar et pont couvert en bois | Europe Explorer",
    "description": "Découvrez la vieille ville d’Olten, son pont couvert en bois de 1803, la tour Stadtturm et le parcours littéraire au bord de l’Aar.",
    "kicker": "Ruelles anciennes, rivière et récits au fil de la promenade",
    "lead": "Olten est bien plus qu’un célèbre nœud ferroviaire suisse. Au bord de l’Aar, elle dévoile une charmante vieille ville, un pont couvert en bois datant de 1803 et un parcours littéraire qui transforme la promenade en rencontre avec des récits.",
    "support": "Explorez la vieille ville, le pont en bois, Stadtturm et les quais de l’Aar sur la carte Europe Explorer.",
    "cta": "Découvrir Olten sur la carte",
    "storyTitle": "Là où les correspondances deviennent des histoires",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le pont couvert en bois actuel sur l’Aar date de 1803 ; la tour municipale Stadtturm fut construite en 1521.",
    "imageAlt": "Vieille ville historique d’Olten et pont couvert en bois enjambant l’Aar",
    "back": "Retour en Suisse",
    "story": "Olten se trouve sur l’Aar, au pied sud du Jura, et sa position en a fait pendant des siècles un passage important sur la rivière. Un pont y est déjà mentionné dans les écrits en 1295 ; la structure couverte en bois actuelle date de 1803, après une longue histoire d’incendies, de crues et de dégâts causés par les glaces. En le traversant, on rejoint une vieille ville compacte aux ruelles étroites, aux maisons historiques et à une promenade au bord de l’eau où l’on peut ralentir même dans ce nœud de transport animé. Au-dessus des toits se dresse Stadtturm, la tour construite en 1521 et l’un des symboles les plus reconnaissables de la ville. Olten surprend aussi par sa dimension littéraire : le Swiss Writers’ Trail longe l’Aar et propose environ soixante-dix stations audio consacrées aux textes d’auteurs suisses. La ville connue de nombreux voyageurs pour une simple correspondance révèle ainsi sa propre histoire, sa culture et son lien avec le fleuve."
  },
  "it": {
    "locale": "it_CH",
    "country": "Svizzera",
    "title": "Olten – centro storico sull’Aar e ponte coperto in legno | Europe Explorer",
    "description": "Scopri il centro storico di Olten, il ponte coperto in legno del 1803, la torre Stadtturm e il percorso letterario lungo l’Aar.",
    "kicker": "Vie antiche, fiume e racconti lungo il cammino",
    "lead": "Olten è molto più di un noto nodo ferroviario svizzero. Sulle rive dell’Aar custodisce un centro storico affascinante, un ponte coperto in legno del 1803 e un percorso letterario che trasforma una passeggiata in un incontro con le storie.",
    "support": "Esplora il centro storico, il ponte in legno, Stadtturm e il lungofiume dell’Aar sulla mappa Europe Explorer.",
    "cta": "Esplora Olten sulla mappa",
    "storyTitle": "Dove i cambi di treno conducono alle storie",
    "factLabel": "Lo sapevi?",
    "fact": "L’attuale ponte coperto in legno sull’Aar risale al 1803; la torre cittadina Stadtturm fu costruita nel 1521.",
    "imageAlt": "Centro storico di Olten con il ponte coperto in legno sull’Aar",
    "back": "Torna alla Svizzera",
    "story": "Olten sorge sull’Aar, ai piedi meridionali del Giura, e la sua posizione ne fece per secoli un importante attraversamento del fiume. Un ponte è documentato già nel 1295; l’attuale struttura coperta in legno risale al 1803, dopo una lunga storia di incendi, piene e danni provocati dal ghiaccio. Attraversandolo si entra in un centro storico raccolto, fatto di vicoli stretti, edifici antichi e una passeggiata lungo l’acqua dove rallentare anche in un vivace nodo di trasporti. Sopra i tetti si innalza Stadtturm, la torre costruita nel 1521 e uno dei simboli più riconoscibili della città. Olten sorprende anche per la sua anima letteraria: lo Swiss Writers’ Trail segue l’Aar e offre circa settanta postazioni audio con testi di autori svizzeri. Così la città che molti conoscono solo per cambiare treno rivela una propria identità storica, culturale e legata al fiume."
  },
  "nl": {
    "locale": "nl_CH",
    "country": "Zwitserland",
    "title": "Olten – historische binnenstad aan de Aare en houten brug | Europe Explorer",
    "description": "Ontdek de oude binnenstad van Olten, de overdekte houten brug uit 1803, de Stadtturm en het literaire pad langs de Aare.",
    "kicker": "Oude straatjes, rivier en verhalen onderweg",
    "lead": "Olten is meer dan een bekend Zwitsers spoorwegknooppunt. Aan de Aare ligt een charmante historische binnenstad met een overdekte houten brug uit 1803 en een literair wandelpad dat een wandeling tot een ontmoeting met verhalen maakt.",
    "support": "Verken de oude binnenstad, houten brug, Stadtturm en Aare-oever op de Europe Explorer-kaart.",
    "cta": "Ontdek Olten op de kaart",
    "storyTitle": "Waar overstappen plaatsmaakt voor verhalen",
    "factLabel": "Wist je dat?",
    "fact": "De huidige overdekte houten brug over de Aare dateert uit 1803; de stadstoren Stadtturm werd in 1521 gebouwd.",
    "imageAlt": "Historische binnenstad van Olten met de overdekte houten brug over de Aare",
    "back": "Terug naar Zwitserland",
    "story": "Olten ligt aan de Aare, aan de zuidelijke voet van de Jura, en die ligging maakte de plaats eeuwenlang tot een belangrijke rivierovergang. Een brug wordt al in 1295 schriftelijk vermeld; de huidige overdekte houten constructie dateert uit 1803, na een lange geschiedenis van branden, overstromingen en schade door drijfijs. Over de brug kom je in een compacte oude stad met smalle straatjes, historische huizen en een promenade langs het water waar je zelfs in een druk vervoersknooppunt kunt vertragen. Boven de daken staat de Stadtturm, gebouwd in 1521 en een van de herkenbaarste symbolen van de stad. Olten verrast ook met literatuur: de Swiss Writers’ Trail loopt langs de Aare en telt ongeveer zeventig luisterstations met teksten van Zwitserse schrijvers. Zo toont de stad die veel reizigers alleen kennen van een overstap haar eigen historische, culturele en riviergebonden karakter."
  }
}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'CH',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){const lang=String(params.lang||'').toLowerCase();if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}});const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG,alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n'),languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join(''),breadcrumb='<nav aria-label="Breadcrumb" class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+escapeHtml(t.country)+'</a><span aria-hidden="true">›</span><span aria-current="page">Olten</span></nav>',jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Olten',containedInPlace:{'@type':'AdministrativeArea',name:'Canton of Olten'},description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:47.3519,longitude:7.9062}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:'Olten',item:canonical}]}],discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID),html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script><style>@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap;margin-bottom:26px}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding:35px 22px}.hero h1{letter-spacing:-1.7px}.cta{width:100%}.story{padding:35px 22px}}@media(max-width:540px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero h1{font-size:42px}}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER <span style="font-weight:500;color:#9aabb7">/ DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><p class="kicker">${escapeHtml(t.kicker)}</p><h1>Olten</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${escapeHtml(t.imageAlt)}" width="${PHOTO.width}" height="${PHOTO.height}" fetchpriority="high"><figcaption class="photo-credit">Photo: <a href="${PHOTO.filePage}" rel="noopener noreferrer">${PHOTO.author} / Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section><section class="story"><h2>${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · DISCOVER</span><a href="/${lang}${COUNTRY_PATH}">${escapeHtml(t.back)}</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
