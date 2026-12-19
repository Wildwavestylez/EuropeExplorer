import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/switzerland/solothurn'
const DESTINATION_ID='ch-solothurn'
const CENTER={lat:'47.2088',lon:'7.5370',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY_PATH='/places/switzerland'
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Solothurn_cathedral.jpg?width=1600',filePage:'https://commons.wikimedia.org/wiki/File:Solothurn_cathedral.jpg',author:'Markus Bernet',license:'CC BY-SA 2.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/2.0/',width:976,height:743}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
const LANGS={
  "cs": {
    "locale": "cs_CH",
    "country": "Švýcarsko",
    "title": "Solothurn – barokní město na řece Aare a katedrála sv. Ursena | Europe Explorer",
    "description": "Objevte Solothurn, švýcarské barokní město s katedrálou sv. Ursena, hodinovou věží z roku 1545 a fascinující tradicí čísla jedenáct.",
    "kicker": "Barokní elegance a tajemství čísla jedenáct",
    "lead": "Na břehu Aare se rozkládá Solothurn, město římských kořenů, barokních fasád a neobvyklé tradice čísla jedenáct. Jeho historickému centru vévodí katedrála sv. Ursena.",
    "support": "Prozkoumejte historické centrum, katedrálu, hodinovou věž a nábřeží Aare na mapě Europe Exploreru.",
    "cta": "Prozkoumat Solothurn na mapě",
    "storyTitle": "Město, které počítá do jedenácti",
    "factLabel": "Věděli jste?",
    "fact": "Katedrála sv. Ursena se stavěla přesně jedenáct let, v letech 1762–1773; její věž měří 66 metrů a schodiště má tři skupiny po jedenácti stupních.",
    "imageAlt": "Katedrála sv. Ursena v barokním historickém centru Solothurnu",
    "back": "Zpět na Švýcarsko",
    "story": "Solothurn vyrostl na přirozeném přechodu přes řeku Aare a jeho příběh sahá až k římskému Saloduru, založenému kolem roku 20. Z někdejšího opevněného sídla se postupně stalo významné město, jehož historické centrum dnes působí jako barokní kulisa. Elegantní ulice, náměstí, kašny a patricijské domy připomínají dobu, kdy zde pobývali vyslanci francouzského královského dvora. Nad městem se zvedá katedrála sv. Ursena, vystavěná v letech 1762 až 1773 podle návrhu Gaetana Mattea Pisoniho a jeho synovce Paola Antonia. Její schodiště, oltáře i zvony odkazují k místnímu symbolu čísla jedenáct. Na hlavní ulici stojí také stará hodinová věž s astronomickým ciferníkem z roku 1545 a pohyblivými figurami. Procházka městem vede kolem jezuitského kostela, historických hradeb i tichých zákoutí u řeky. Solot"
  },
  "de": {
    "locale": "de_CH",
    "country": "Schweiz",
    "title": "Solothurn – Barockstadt an der Aare und St.-Ursen-Kathedrale | Europe Explorer",
    "description": "Entdecken Sie Solothurn mit der St.-Ursen-Kathedrale, dem Uhrturm von 1545 und der faszinierenden Tradition der Zahl elf.",
    "kicker": "Barocke Eleganz und das Geheimnis der Elf",
    "lead": "Am Ufer der Aare liegt Solothurn, eine Stadt mit römischen Wurzeln, barocken Fassaden und einer ungewöhnlichen Tradition rund um die Zahl elf. Die Altstadt wird von der St.-Ursen-Kathedrale geprägt.",
    "support": "Entdecken Sie Altstadt, Kathedrale, Uhrturm und Aareufer auf der Europe-Explorer-Karte.",
    "cta": "Solothurn auf der Karte entdecken",
    "storyTitle": "Eine Stadt, die bis elf zählt",
    "factLabel": "Schon gewusst?",
    "fact": "Die St.-Ursen-Kathedrale wurde genau elf Jahre lang, von 1762 bis 1773, erbaut. Ihr Turm ist 66 Meter hoch und die Freitreppe besteht aus drei Gruppen mit je elf Stufen.",
    "imageAlt": "St.-Ursen-Kathedrale in der barocken Altstadt von Solothurn",
    "back": "Zurück zur Schweiz",
    "story": "Solothurn entstand an einem natürlichen Aareübergang; seine Geschichte reicht bis zum römischen Salodurum zurück, das um 20 n. Chr. gegründet wurde. Aus der befestigten Siedlung entwickelte sich eine bedeutende Stadt, deren Altstadt heute wie eine barocke Kulisse wirkt. Elegante Gassen, Plätze, Brunnen und Patrizierhäuser erinnern an die Zeit, als Gesandte des französischen Königshofes hier residierten. Über der Stadt erhebt sich die St.-Ursen-Kathedrale, die von 1762 bis 1773 nach Plänen Gaetano Matteo Pisonis und seines Neffen Paolo Antonio entstand. Treppen, Altäre und Glocken verweisen auf Solothurns besondere Zahl elf. An der Hauptgasse steht zudem der alte Zeitglockenturm mit einer astronomischen Uhr aus dem Jahr 1545 und beweglichen Figuren. Ein Rundgang führt an der Jesuitenkirche,"
  },
  "en": {
    "locale": "en_CH",
    "country": "Switzerland",
    "title": "Solothurn – Baroque town on the Aare and St. Ursus Cathedral | Europe Explorer",
    "description": "Discover Solothurn, with St. Ursus Cathedral, its 1545 Clock Tower and the fascinating local tradition of the number eleven.",
    "kicker": "Baroque charm and the mystery of eleven",
    "lead": "On the River Aare stands Solothurn, a town of Roman roots, Baroque façades and an unusual tradition centred on the number eleven. St. Ursus Cathedral defines its historic skyline.",
    "support": "Explore the old town, cathedral, Clock Tower and Aare riverfront on the Europe Explorer map.",
    "cta": "Explore Solothurn on the map",
    "storyTitle": "A town that counts to eleven",
    "factLabel": "Did you know?",
    "fact": "St. Ursus Cathedral took exactly eleven years to build, from 1762 to 1773. Its tower is 66 metres high, and its grand staircase is arranged in three groups of eleven steps.",
    "imageAlt": "St. Ursus Cathedral in Solothurn’s Baroque old town",
    "back": "Back to Switzerland",
    "story": "Solothurn grew around a natural crossing of the River Aare, and its story reaches back to Roman Salodurum, founded around AD 20. The fortified settlement gradually became an important town, while its historic centre now feels like a Baroque stage set. Elegant streets, squares, fountains and patrician houses recall the era when envoys of the French royal court lived here. Above the town stands St. Ursus Cathedral, built between 1762 and 1773 to designs by Gaetano Matteo Pisoni and his nephew Paolo Antonio. Its staircase, altars and bells all echo Solothurn’s celebrated number eleven. The old Clock Tower on the main street adds another layer of history, with an astronomical dial dating from 1545 and animated figures. A walk through town passes the Jesuit church, remnants of the old fortifica"
  },
  "es": {
    "locale": "es_CH",
    "country": "Suiza",
    "title": "Solothurn – ciudad barroca junto al Aar y catedral de San Ursino | Europe Explorer",
    "description": "Descubre Solothurn, con la catedral de San Ursino, la Torre del Reloj de 1545 y la fascinante tradición local del número once.",
    "kicker": "Elegancia barroca y el misterio del once",
    "lead": "A orillas del Aar se encuentra Solothurn, una ciudad de raíces romanas, fachadas barrocas y una singular tradición vinculada al número once. La catedral de San Ursino domina su centro histórico.",
    "support": "Explora el casco antiguo, la catedral, la Torre del Reloj y la ribera del Aar en el mapa de Europe Explorer.",
    "cta": "Explorar Solothurn en el mapa",
    "storyTitle": "Una ciudad que cuenta hasta once",
    "factLabel": "¿Sabías que…?",
    "fact": "La catedral de San Ursino se construyó exactamente durante once años, de 1762 a 1773. Su torre mide 66 metros y la gran escalinata se divide en tres grupos de once peldaños.",
    "imageAlt": "Catedral de San Ursino en el casco barroco de Solothurn",
    "back": "Volver a Suiza",
    "story": "Solothurno nació junto a un paso natural sobre el río Aar y su historia se remonta al Salodurum romano, fundado hacia el año 20. De aquel asentamiento fortificado surgió una ciudad importante cuyo casco antiguo parece hoy un escenario barroco. Calles elegantes, plazas, fuentes y casas patricias recuerdan la época en que residían aquí los enviados de la corte real francesa. Sobre la ciudad se alza la catedral de San Ursino, construida entre 1762 y 1773 según los planos de Gaetano Matteo Pisoni y su sobrino Paolo Antonio. La escalinata, los altares y las campanas evocan el célebre número once de Solothurn. En la calle principal, la antigua Torre del Reloj conserva un reloj astronómico de 1545 y figuras móviles. El paseo descubre también la iglesia de los Jesuitas, restos de las fortificacion"
  },
  "fr": {
    "locale": "fr_CH",
    "country": "Suisse",
    "title": "Soleure – ville baroque sur l’Aar et cathédrale Saint-Ours | Europe Explorer",
    "description": "Découvrez Soleure, sa cathédrale Saint-Ours, sa tour de l’Horloge de 1545 et la fascinante tradition locale du nombre onze.",
    "kicker": "Élégance baroque et mystère du onze",
    "lead": "Au bord de l’Aar se trouve Soleure, une ville aux racines romaines, aux façades baroques et à une tradition singulière autour du nombre onze. La cathédrale Saint-Ours domine sa vieille ville.",
    "support": "Explorez la vieille ville, la cathédrale, la tour de l’Horloge et les quais de l’Aar sur la carte Europe Explorer.",
    "cta": "Découvrir Soleure sur la carte",
    "storyTitle": "Une ville qui compte jusqu’à onze",
    "factLabel": "Le saviez-vous ?",
    "fact": "La cathédrale Saint-Ours fut construite exactement en onze ans, de 1762 à 1773. Sa tour mesure 66 mètres et son grand escalier se compose de trois groupes de onze marches.",
    "imageAlt": "Cathédrale Saint-Ours dans la vieille ville baroque de Soleure",
    "back": "Retour en Suisse",
    "story": "Soleure s’est développée près d’un passage naturel sur l’Aar et son histoire remonte à Salodurum, fondée par les Romains vers l’an 20. De cette agglomération fortifiée est née une ville importante dont la vieille ville ressemble aujourd’hui à un décor baroque. Rues élégantes, places, fontaines et demeures patriciennes rappellent l’époque où les ambassadeurs de la cour royale française y séjournaient. La cathédrale Saint-Ours domine la ville ; elle fut construite de 1762 à 1773 selon les plans de Gaetano Matteo Pisoni et de son neveu Paolo Antonio. Son escalier, ses autels et ses cloches font écho au nombre onze, emblème local. Dans la rue principale, l’ancienne tour de l’Horloge abrite une horloge astronomique de 1545 et des personnages animés. La promenade mène aussi à l’église des Jésuit"
  },
  "it": {
    "locale": "it_CH",
    "country": "Svizzera",
    "title": "Soletta – città barocca sull’Aar e cattedrale di Sant’Orso | Europe Explorer",
    "description": "Scopri Soletta, con la cattedrale di Sant’Orso, la Torre dell’Orologio del 1545 e la curiosa tradizione locale del numero undici.",
    "kicker": "Eleganza barocca e il mistero dell’undici",
    "lead": "Sulle rive dell’Aar sorge Soletta, città dalle radici romane, facciate barocche e una singolare tradizione legata al numero undici. La cattedrale di Sant’Orso domina il centro storico.",
    "support": "Esplora il centro storico, la cattedrale, la Torre dell’Orologio e il lungofiume dell’Aar sulla mappa Europe Explorer.",
    "cta": "Esplora Soletta sulla mappa",
    "storyTitle": "Una città che conta fino a undici",
    "factLabel": "Lo sapevi?",
    "fact": "La cattedrale di Sant’Orso fu costruita esattamente in undici anni, dal 1762 al 1773. La torre è alta 66 metri e la grande scalinata è divisa in tre gruppi di undici gradini.",
    "imageAlt": "Cattedrale di Sant’Orso nel centro barocco di Soletta",
    "back": "Torna alla Svizzera",
    "story": "Soletta nacque presso un passaggio naturale sul fiume Aar e la sua storia risale alla romana Salodurum, fondata intorno al 20 d.C. Da quell’insediamento fortificato si sviluppò una città importante, il cui centro storico oggi sembra una scenografia barocca. Vie eleganti, piazze, fontane e case patrizie ricordano il periodo in cui vi soggiornavano gli ambasciatori della corte reale francese. Sopra la città si innalza la cattedrale di Sant’Orso, costruita tra il 1762 e il 1773 su progetto di Gaetano Matteo Pisoni e del nipote Paolo Antonio. La scalinata, gli altari e le campane richiamano il celebre numero undici di Soletta. Nella strada principale, la vecchia Torre dell’Orologio conserva un quadrante astronomico del 1545 e figure animate. La passeggiata tocca anche la chiesa dei Gesuiti, re"
  },
  "nl": {
    "locale": "nl_CH",
    "country": "Zwitserland",
    "title": "Solothurn – barokstad aan de Aare en de Sint-Ursuskathedraal | Europe Explorer",
    "description": "Ontdek Solothurn met de Sint-Ursuskathedraal, de Klokkentoren uit 1545 en de bijzondere plaatselijke traditie van het getal elf.",
    "kicker": "Barokke charme en het mysterie van elf",
    "lead": "Aan de Aare ligt Solothurn, een stad met Romeinse wortels, barokke gevels en een bijzondere traditie rond het getal elf. De Sint-Ursuskathedraal bepaalt de historische skyline.",
    "support": "Verken de oude binnenstad, kathedraal, Klokkentoren en Aare-oever op de Europe Explorer-kaart.",
    "cta": "Ontdek Solothurn op de kaart",
    "storyTitle": "Een stad die tot elf telt",
    "factLabel": "Wist je dat?",
    "fact": "De Sint-Ursuskathedraal werd precies elf jaar gebouwd, van 1762 tot 1773. De toren is 66 meter hoog en de monumentale trap bestaat uit drie groepen van elf treden.",
    "imageAlt": "Sint-Ursuskathedraal in de barokke oude binnenstad van Solothurn",
    "back": "Terug naar Zwitserland",
    "story": "Solothurn ontstond bij een natuurlijke oversteek van de Aare en zijn geschiedenis gaat terug tot het Romeinse Salodurum, gesticht rond het jaar 20. Uit de versterkte nederzetting groeide een belangrijke stad, waarvan de oude binnenstad nu als een barok decor aanvoelt. Elegante straten, pleinen, fonteinen en patriciërshuizen herinneren aan de tijd waarin gezanten van het Franse koninklijke hof hier verbleven. Boven de stad staat de Sint-Ursuskathedraal, gebouwd tussen 1762 en 1773 naar ontwerpen van Gaetano Matteo Pisoni en zijn neef Paolo Antonio. De trap, altaren en klokken verwijzen naar Solothurns beroemde getal elf. Aan de hoofdstraat staat bovendien de oude Klokkentoren met een astronomische wijzerplaat uit 1545 en bewegende figuren. Een wandeling voert langs de Jezuïetenkerk, resten "
  }
}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'CH',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){const lang=String(params.lang||'').toLowerCase();if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}});const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG,alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n'),languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join(''),breadcrumb='<nav aria-label="Breadcrumb" class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+escapeHtml(t.country)+'</a><span aria-hidden="true">›</span><span aria-current="page">Solothurn</span></nav>',jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Solothurn',containedInPlace:{'@type':'AdministrativeArea',name:'Canton of Solothurn'},description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:47.0209,longitude:8.6532}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:'Solothurn',item:canonical}]}],discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID),html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script><style>@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap;margin-bottom:26px}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding:35px 22px}.hero h1{letter-spacing:-1.7px}.cta{width:100%}.story{padding:35px 22px}}@media(max-width:540px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero h1{font-size:42px}}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER <span style="font-weight:500;color:#9aabb7">/ DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><p class="kicker">${escapeHtml(t.kicker)}</p><h1>Solothurn</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${escapeHtml(t.imageAlt)}" width="${PHOTO.width}" height="${PHOTO.height}" fetchpriority="high"><figcaption class="photo-credit">Photo: <a href="${PHOTO.filePage}" rel="noopener noreferrer">${PHOTO.author} / Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section><section class="story"><h2>${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · DISCOVER</span><a href="/${lang}${COUNTRY_PATH}">${escapeHtml(t.back)}</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
