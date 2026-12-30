import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/slovenia/ajdovscina'
const DESTINATION_ID='si-ajdovscina'
const CENTER={lat:'45.8892',lon:'13.9054',zoom:'16'}
const COUNTRY_PATH='/places/slovenia'
const REGION_PATH='/places/slovenia/goriska'
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Ajdovscina,_Roman_fortress_01.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Ajdovscina,_Roman_fortress_01.jpg',author:'Ajznponar',license:'CC0 1.0 Universal Public Domain Dedication',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/'}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=SI&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_SI",
    "country": "Slovinsko",
    "region": "Goriška",
    "title": "Ajdovščina – římská Castra a historické město ve Vipavském údolí | Europe Explorer",
    "description": "Objevte Ajdovščinu, město ve Vipavském údolí s téměř zachovaným římským opevněním Castra, čtrnácti věžemi, muzeem a vinařskou krajinou.",
    "kicker": "Římská Castra, staré uličky a zelené Vipavské údolí",
    "lead": "Ajdovščina vyrostla kolem římské pevnosti Castra, jejíž kamenné hradby a věže dodnes prostupují moderním městským centrem. Pod horami Gora Plateau leží v úrodném Vipavském údolí, kde se historie potkává s vinařskou kulturou a středomořským podnebím.",
    "support": "Na mapě Europe Exploreru prozkoumejte Ajdovščinu, římské památky i další místa Gorišky podle dostupných mapových dat.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Město, které vyrostlo uvnitř římské pevnosti",
    "story": "Příběh Ajdovščiny začal u řeky Hubelj na cestě, která spojovala Aquileiu s Emonou, dnešní Lublaní. Římská poštovní a dopravní stanice Fluvio Frigido se ve 3. století proměnila v pevnost Castra, součást obranného systému východní hranice říše. Její téměř souvislé hradby se čtrnácti věžemi zůstávají výjimečně čitelné přímo v dnešním městě; archeologické nálezy a odkryté části velitelství jsou vystaveny na náměstích a v muzeu. Ve středověku se osídlení drželo uvnitř ochranného okruhu, a tak staré uličky dodnes navazují na antický půdorys. Ajdovščina je také domovem galerie malíře a fotografa Vena Pilona a připomíná první slovinskou poválečnou vládu, která zde vznikla roku 1945. Okolní Vipavské údolí přidává vinice, vesnice a krasové výhledy, zatímco prudký Hubelj a známá bora dávají krajině vlastní temperament.",
    "factLabel": "Věděli jste?",
    "fact": "Římská pevnost Castra měla čtrnáct věží; její téměř souvislé opevnění je dodnes součástí centra Ajdovščiny.",
    "imageAlt": "Kamenná věž a opevnění římské pevnosti Castra v Ajdovščině",
    "back": "Zpět na průvodce Slovinskem"
  },
  "de": {
    "locale": "de_SI",
    "country": "Slowenien",
    "region": "Goriška",
    "title": "Ajdovščina – römisches Castra und historische Stadt im Vipava-Tal | Europe Explorer",
    "description": "Entdecken Sie Ajdovščina im Vipava-Tal mit der nahezu erhaltenen römischen Festung Castra, ihren vierzehn Türmen, dem Museum und der Weinlandschaft.",
    "kicker": "Römisches Castra, alte Gassen und das grüne Vipava-Tal",
    "lead": "Ajdovščina entstand rund um das römische Kastell Castra, dessen steinerne Mauern und Türme bis heute in das moderne Stadtzentrum hineinreichen. Unter dem Gora-Plateau liegt die Stadt im fruchtbaren Vipava-Tal, wo Geschichte, Weinkultur und mediterranes Klima zusammenkommen.",
    "support": "Entdecken Sie Ajdovščina, römische Sehenswürdigkeiten und weitere Orte der Goriška auf der Europe-Explorer-Karte, soweit Kartendaten verfügbar sind.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Eine Stadt, die innerhalb einer römischen Festung gewachsen ist",
    "story": "Die Geschichte Ajdovščinas begann am Fluss Hubelj an einer Straße, die Aquileia mit Emona, dem heutigen Ljubljana, verband. Aus der römischen Post- und Transportstation Fluvio Frigido wurde im 3. Jahrhundert das Kastell Castra, Teil des Verteidigungssystems an der Ostgrenze des Reiches. Seine nahezu geschlossene Mauer mit vierzehn Türmen ist mitten in der heutigen Stadt außergewöhnlich gut erkennbar; archäologische Funde und freigelegte Teile des Hauptquartiers werden auf Plätzen und im Museum gezeigt. Im Mittelalter blieb die Siedlung lange innerhalb des Schutzwalls, weshalb die engen Altstadtgassen noch immer an den antiken Grundriss anknüpfen. Ajdovščina beherbergt auch die Galerie des Malers und Fotografen Veno Pilon und erinnert an die erste slowenische Nachkriegsregierung, die hier 1945 gebildet wurde. Das umliegende Vipava-Tal ergänzt die Stadt um Weinberge, Dörfer und Karstblicke, während der kräftige Hubelj und der bekannte Bora-Wind der Landschaft ihren eigenen Charakter geben.",
    "factLabel": "Schon gewusst?",
    "fact": "Die römische Festung Castra hatte vierzehn Türme; ihre fast durchgehende Befestigung ist bis heute Teil des Zentrums von Ajdovščina.",
    "imageAlt": "Steinturm und Befestigung der römischen Festung Castra in Ajdovščina",
    "back": "Zurück zum Slowenien-Reiseführer"
  },
  "en": {
    "locale": "en_SI",
    "country": "Slovenia",
    "region": "Goriška",
    "title": "Ajdovščina – Roman Castra and a historic town in the Vipava Valley | Europe Explorer",
    "description": "Explore Ajdovščina in the Vipava Valley, with the nearly preserved Roman fort of Castra, its fourteen towers, museum collections and wine-country scenery.",
    "kicker": "Roman Castra, old lanes and the green Vipava Valley",
    "lead": "Ajdovščina grew around the Roman fort of Castra, whose stone walls and towers still thread through the modern town centre. Set beneath the Gora Plateau in the fertile Vipava Valley, it brings together ancient history, wine culture and a mild Mediterranean climate.",
    "support": "Explore Ajdovščina, Roman heritage and other places in Goriška on the Europe Explorer map, subject to available map data.",
    "cta": "Explore on the map",
    "storyTitle": "A town that grew inside a Roman fortress",
    "story": "Ajdovščina began beside the Hubelj River on a route linking Aquileia with Emona, present-day Ljubljana. The Roman post and freight station Fluvio Frigido developed into the Castra fortress in the third century, part of the empire’s eastern frontier defence. Its almost continuous walls and fourteen towers remain unusually visible within the present-day town; archaeological finds and exposed sections of the command complex are displayed in squares and in the local museum. For centuries, medieval settlement stayed within the protective enclosure, so the narrow old-town lanes still follow the ancient footprint. Ajdovščina is also home to the gallery devoted to painter and photographer Veno Pilon and recalls the first Slovenian post-war government, established here in 1945. Beyond the town, the Vipava Valley offers vineyards, small settlements and karst views, while the fast-flowing Hubelj and the famous bora wind give the landscape a distinctive energy.",
    "factLabel": "Did you know?",
    "fact": "The Roman fort of Castra had fourteen towers, and its nearly continuous defensive walls remain part of Ajdovščina’s town centre.",
    "imageAlt": "Stone tower and walls of the Roman Castra fortress in Ajdovščina",
    "back": "Back to the Slovenia guide"
  },
  "es": {
    "locale": "es_SI",
    "country": "Eslovenia",
    "region": "Goriška",
    "title": "Ajdovščina – la Castra romana y una ciudad histórica en el valle de Vipava | Europe Explorer",
    "description": "Descubra Ajdovščina, en el valle de Vipava, con la casi conservada fortaleza romana de Castra, sus catorce torres, el museo y paisajes de viñedos.",
    "kicker": "Castra romana, callejuelas antiguas y el verde valle de Vipava",
    "lead": "Ajdovščina creció alrededor de la fortaleza romana de Castra, cuyos muros de piedra y torres todavía atraviesan el centro urbano actual. Bajo la meseta de Gora, se encuentra en el fértil valle de Vipava, donde se unen la historia antigua, la cultura del vino y el clima mediterráneo.",
    "support": "Explore Ajdovščina, su legado romano y otros lugares de Goriška en el mapa de Europe Explorer, según los datos disponibles.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Una ciudad que creció dentro de una fortaleza romana",
    "story": "La historia de Ajdovščina comenzó junto al río Hubelj, en una ruta que conectaba Aquilea con Emona, la actual Liubliana. La estación romana de correo y transporte Fluvio Frigido se convirtió en la fortaleza Castra en el siglo III, parte del sistema defensivo de la frontera oriental del imperio. Sus murallas casi continuas y catorce torres siguen siendo excepcionalmente visibles dentro de la ciudad actual; los hallazgos arqueológicos y restos del cuartel general se muestran en plazas y en el museo local. Durante siglos, el asentamiento medieval permaneció dentro del recinto protector, por lo que las estrechas calles antiguas aún siguen la huella romana. Ajdovščina también alberga la galería dedicada al pintor y fotógrafo Veno Pilon y recuerda al primer gobierno esloveno de posguerra, establecido aquí en 1945. Más allá, el valle de Vipava ofrece viñedos, pequeños pueblos y vistas kársticas, mientras el río Hubelj y el famoso viento bora dan carácter a la región.",
    "factLabel": "¿Sabía que…?",
    "fact": "La fortaleza romana de Castra tenía catorce torres y sus murallas casi continuas siguen formando parte del centro de Ajdovščina.",
    "imageAlt": "Torre de piedra y murallas de la fortaleza romana Castra en Ajdovščina",
    "back": "Volver a la guía de Eslovenia"
  },
  "fr": {
    "locale": "fr_SI",
    "country": "Slovénie",
    "region": "Goriška",
    "title": "Ajdovščina – Castra romaine et ville historique dans la vallée de Vipava | Europe Explorer",
    "description": "Découvrez Ajdovščina, dans la vallée de Vipava, avec la forteresse romaine de Castra presque préservée, ses quatorze tours, son musée et ses paysages viticoles.",
    "kicker": "Castra romaine, ruelles anciennes et vallée verdoyante de Vipava",
    "lead": "Ajdovščina s’est développée autour du fort romain de Castra, dont les murs de pierre et les tours traversent encore le centre-ville actuel. Au pied du plateau de Gora, elle se trouve dans la fertile vallée de Vipava, entre histoire antique, culture viticole et climat méditerranéen.",
    "support": "Explorez Ajdovščina, son héritage romain et d’autres lieux de Goriška sur la carte Europe Explorer, selon les données disponibles.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Une ville née à l’intérieur d’une forteresse romaine",
    "story": "L’histoire d’Ajdovščina commence près de la rivière Hubelj, sur une route reliant Aquilée à Emona, l’actuelle Ljubljana. Le relais romain de poste et de transport Fluvio Frigido devient au IIIe siècle le fort de Castra, intégré au système défensif de la frontière orientale de l’Empire. Ses remparts presque continus et ses quatorze tours restent remarquablement visibles au cœur de la ville moderne ; les découvertes archéologiques et les vestiges du quartier général sont présentés sur les places et au musée local. Pendant des siècles, le bourg médiéval est resté à l’intérieur de l’enceinte protectrice, et les ruelles étroites suivent encore le tracé antique. Ajdovščina abrite aussi la galerie consacrée au peintre et photographe Veno Pilon et rappelle le premier gouvernement slovène d’après-guerre, établi ici en 1945. Autour, la vallée de Vipava déroule vignobles, villages et paysages karstiques, tandis que le Hubelj et la célèbre bora donnent à la région une énergie singulière.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le fort romain de Castra comptait quatorze tours et ses remparts presque continus font toujours partie du centre d’Ajdovščina.",
    "imageAlt": "Tour de pierre et remparts de la forteresse romaine Castra à Ajdovščina",
    "back": "Retour au guide de la Slovénie"
  },
  "it": {
    "locale": "it_SI",
    "country": "Slovenia",
    "region": "Goriška",
    "title": "Ajdovščina – la Castra romana e una città storica nella valle del Vipava | Europe Explorer",
    "description": "Scoprite Ajdovščina nella valle del Vipava, con la fortezza romana di Castra quasi intatta, le sue quattordici torri, il museo e i paesaggi vitati.",
    "kicker": "Castra romana, vicoli antichi e la verde valle del Vipava",
    "lead": "Ajdovščina è cresciuta intorno alla fortezza romana di Castra, le cui mura in pietra e torri attraversano ancora il centro urbano moderno. Ai piedi dell’altopiano di Gora, si trova nella fertile valle del Vipava, dove si incontrano storia antica, cultura del vino e clima mediterraneo.",
    "support": "Esplorate Ajdovščina, il patrimonio romano e altri luoghi della Goriška sulla mappa Europe Explorer, in base ai dati disponibili.",
    "cta": "Esplorare sulla mappa",
    "storyTitle": "Una città cresciuta dentro una fortezza romana",
    "story": "La storia di Ajdovščina iniziò vicino al fiume Hubelj, lungo una strada che collegava Aquileia a Emona, l’attuale Lubiana. La stazione romana di posta e trasporto Fluvio Frigido si trasformò nel III secolo nella fortezza Castra, parte del sistema difensivo del confine orientale dell’Impero. Le sue mura quasi continue e le quattordici torri sono ancora eccezionalmente visibili nel centro moderno; reperti archeologici e resti del quartier generale sono esposti nelle piazze e nel museo locale. Per secoli l’insediamento medievale rimase all’interno del recinto protettivo, così i vicoli del centro storico seguono ancora il tracciato antico. Ajdovščina ospita anche la galleria dedicata al pittore e fotografo Veno Pilon e ricorda il primo governo sloveno del dopoguerra, istituito qui nel 1945. Intorno, la valle del Vipava offre vigneti, piccoli borghi e panorami carsici, mentre il torrente Hubelj e la famosa bora danno al paesaggio un carattere energico.",
    "factLabel": "Lo sapevate?",
    "fact": "La fortezza romana di Castra aveva quattordici torri e le sue mura quasi continue sono ancora parte del centro di Ajdovščina.",
    "imageAlt": "Torre in pietra e mura della fortezza romana Castra ad Ajdovščina",
    "back": "Torna alla guida della Slovenia"
  },
  "nl": {
    "locale": "nl_SI",
    "country": "Slovenië",
    "region": "Goriška",
    "title": "Ajdovščina – het Romeinse Castra en een historische stad in de Vipava-vallei | Europe Explorer",
    "description": "Ontdek Ajdovščina in de Vipava-vallei met het vrijwel bewaard gebleven Romeinse fort Castra, veertien torens, een museum en wijnlandschappen.",
    "kicker": "Romeins Castra, oude steegjes en de groene Vipava-vallei",
    "lead": "Ajdovščina groeide rond het Romeinse fort Castra, waarvan de stenen muren en torens nog altijd door het moderne stadscentrum lopen. Aan de voet van het Gora-plateau ligt de stad in de vruchtbare Vipava-vallei, waar oude geschiedenis, wijncultuur en een mild mediterraan klimaat samenkomen.",
    "support": "Ontdek Ajdovščina, het Romeinse erfgoed en andere plekken in Goriška op de Europe Explorer-kaart, afhankelijk van beschikbare mapgegevens.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Een stad die binnen een Romeins fort ontstond",
    "story": "De geschiedenis van Ajdovščina begon aan de rivier Hubelj, langs een route die Aquileia met Emona, het huidige Ljubljana, verbond. Het Romeinse post- en vrachtstation Fluvio Frigido groeide in de derde eeuw uit tot het fort Castra, onderdeel van de verdediging van de oostgrens van het rijk. De bijna doorlopende muren met veertien torens zijn nog opvallend zichtbaar in de huidige stad; archeologische vondsten en blootgelegde delen van het hoofdkwartier worden op pleinen en in het plaatselijke museum getoond. Eeuwenlang bleef de middeleeuwse nederzetting binnen de beschermende omwalling, waardoor de smalle oude straatjes nog steeds het antieke grondplan volgen. Ajdovščina heeft ook een galerie gewijd aan schilder en fotograaf Veno Pilon en herinnert aan de eerste Sloveense naoorlogse regering, die hier in 1945 werd gevormd. De Vipava-vallei rondom biedt wijngaarden, dorpen en karstuitzichten; de snelstromende Hubelj en de bekende bora geven het landschap een eigen temperament.",
    "factLabel": "Wist u dat?",
    "fact": "Het Romeinse fort Castra had veertien torens; de bijna doorlopende verdedigingsmuren maken nog steeds deel uit van het centrum van Ajdovščina.",
    "imageAlt": "Stenen toren en muren van de Romeinse Castra-vesting in Ajdovščina",
    "back": "Terug naar de Sloveniëgids"
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():null;if(!lang)return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}});const t=T[lang],canonical=SITE+'/'+lang+SLUG,alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n'),languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('');const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Ajdovščina',containedInPlace:{'@type':'AdministrativeArea',name:'Goriška'},description:t.description,url:canonical,image:PHOTO.src},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Ajdovščina',item:canonical}]}];const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const breadcrumb='<nav class="crumb" aria-label="Breadcrumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Ajdovščina</span></div></nav>';const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:1fr 1fr;gap:38px;align-items:center}.copy{max-width:900px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.hero-photo{width:100%;height:auto;display:block;border:1px solid #304658;border-radius:4px}.photo-credit{color:#81919d;font:10px 'DM Mono',monospace;margin-top:8px}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero{padding-top:42px}.hero-grid{grid-template-columns:1fr}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Ajdovščina</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><div><img class="hero-photo" src="${PHOTO.src}" alt="${esc(t.imageAlt)}" loading="eager"><p class="photo-credit">Photo: Wikimedia Commons · <a href="${PHOTO.filePage}" rel="license">image source and licence</a></p></div></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
