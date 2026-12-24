import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE="https://europe-explorer.org"
const SLUG="/places/germany/herford"
const DESTINATION_ID="de-herford"
const CENTER={"lat":"52.1211","lon":"8.6676","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Herford_MARTa_88.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Herford_MARTa_88.jpg","author":"Wittekind","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"}
const REGION_PATH="/places/germany/nordrhein-westfalen"
const COUNTRY_PATH="/places/germany"
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "country": "Německo",
    "region": "Severní Porýní-Vestfálsko",
    "title": "Herford – hansovní město mezi gotikou a odvážnou architekturou | Europe Explorer",
    "description": "Objevte Herford: Münsterkirche, stopy středověkého ženského kláštera a Hanzy, moderní muzeum MARTa od Franka Gehryho i zelené břehy řek Werre a Aa.",
    "kicker": "Vestfálské hansovní město, kde se gotika potkává s Gehrym",
    "lead": "Herford spojuje dávnou klášterní a obchodní historii s výraznou současnou architekturou. U Münsterkirche a starých městských ulic ucítíte středověké kořeny, zatímco zvlněná stavba MARTa od Franka Gehryho dává městu odvážně moderní tvář.",
    "support": "Historické centrum, kulturní místa i zelené okolí Herfordu můžete objevovat na mapě Europe Exploreru.",
    "cta": "Prozkoumat Herford na mapě",
    "storyTitle": "Od ženského kláštera a Hanzy k architektuře současnosti",
    "factLabel": "Věděli jste?",
    "fact": "Herford se rozvíjel kolem významného ženského kláštera založeného v 9. století a ve středověku byl členem Hanzy.",
    "imageAlt": "Moderní architektura muzea MARTa Herford od Franka Gehryho",
    "story": "Herford leží v krajině Ostwestfalen-Lippe, kde se řeky Werre a Aa setkávají nedaleko historického centra. Právě voda a přirozené přechody přes řeku přitahovaly osídlení už dávno před vznikem města. Významným počátkem Herfordu byl ženský klášter založený v 9. století, který se stal duchovním, hospodářským i politickým centrem regionu. Ve středověku se Herford zapojil do Hanzy a jeho obchodní vazby přesahovaly hranice Vestfálska. Dnešní historické jádro připomínají Münsterkirche, staré náměstí a uličky někdejšího obchodního města. Jeho dějiny však nejsou uzavřené v kameni: v roce 2005 otevřelo muzeum MARTa, jehož dynamické křivky a neobvyklé plochy navrhl architekt Frank Gehry. Budova přinesla současné umění a design do města s dlouhou tradicí řemesel a textilu. Herford tak není jen zastávkou za středověkými památkami, ale příběhem proměny, v němž se staré město, kultura a zelené břehy řek potkávají v kompaktním, dobře prochozím centru.",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "country": "Deutschland",
    "region": "Nordrhein-Westfalen",
    "title": "Herford – Hansestadt zwischen Gotik und mutiger Architektur | Europe Explorer",
    "description": "Entdecken Sie Herford mit Münsterkirche, Spuren des mittelalterlichen Frauenstifts und der Hanse, dem MARTa-Museum von Frank Gehry und grünen Ufern von Werre und Aa.",
    "kicker": "Westfälische Hansestadt, in der Gotik auf Gehry trifft",
    "lead": "Herford verbindet eine lange Kloster- und Handelsgeschichte mit markanter zeitgenössischer Architektur. Rund um das Münster und die alten Gassen spürt man die mittelalterlichen Wurzeln, während Frank Gehrys geschwungener MARTa-Bau der Stadt ein überraschend modernes Gesicht gibt.",
    "support": "Historische Altstadt, Kulturorte und grüne Flusslandschaften Herfords lassen sich auf der Europe-Explorer-Karte entdecken.",
    "cta": "Herford auf der Karte entdecken",
    "storyTitle": "Vom Frauenstift und der Hanse zur Architektur der Gegenwart",
    "factLabel": "Schon gewusst?",
    "fact": "Herford entwickelte sich rund um ein bedeutendes Frauenstift aus dem 9. Jahrhundert und gehörte im Mittelalter der Hanse an.",
    "imageAlt": "Die moderne Architektur des MARTa Herford von Frank Gehry",
    "story": "Herford liegt in der Landschaft Ostwestfalen-Lippe, wo Werre und Aa nahe der historischen Innenstadt zusammenfließen. Das Wasser und natürliche Übergänge über die Flüsse machten den Ort schon früh attraktiv. Ein wichtiger Ausgangspunkt der Stadt war das im 9. Jahrhundert gegründete Frauenstift, das zu einem geistlichen, wirtschaftlichen und politischen Zentrum der Region wurde. Im Mittelalter schloss sich Herford der Hanse an und pflegte Handelsbeziehungen weit über Westfalen hinaus. Münsterkirche, alter Markt und Gassen erinnern bis heute an die Vergangenheit als Handelsstadt. Doch Herfords Geschichte ist nicht in alten Mauern eingeschlossen: 2005 eröffnete das Museum MARTa, dessen dynamische Kurven und ungewöhnliche Formen der Architekt Frank Gehry entwarf. Das Gebäude brachte zeitgenössische Kunst und Design in eine Stadt mit langer Handwerks- und Textiltradition. Herford ist damit nicht nur ein Ziel für mittelalterliche Sehenswürdigkeiten, sondern eine Geschichte des Wandels, in der Altstadt, Kultur und grüne Flussufer in einem kompakten, gut zu Fuß erkundbaren Zentrum zusammenkommen.",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_GB",
    "country": "Germany",
    "region": "North Rhine-Westphalia",
    "title": "Herford – a Hanseatic town between Gothic heritage and bold architecture | Europe Explorer",
    "description": "Discover Herford: Münsterkirche, traces of its medieval convent and Hanseatic past, Frank Gehry’s MARTa museum and green riverbanks along the Werre and Aa.",
    "kicker": "A Westphalian Hanseatic town where Gothic meets Gehry",
    "lead": "Herford blends a long convent and trading history with striking contemporary architecture. Around Münsterkirche and the old lanes, its medieval roots remain tangible, while Frank Gehry’s fluid MARTa building gives the town a daringly modern character.",
    "support": "Explore Herford’s historic centre, cultural places and green riverside surroundings on the Europe Explorer map.",
    "cta": "Explore Herford on the map",
    "storyTitle": "From convent and Hanseatic trade to architecture today",
    "factLabel": "Did you know?",
    "fact": "Herford grew around an important women’s convent founded in the ninth century and was a member of the Hanseatic League in the Middle Ages.",
    "imageAlt": "The contemporary architecture of MARTa Herford by Frank Gehry",
    "story": "Herford lies in the Ostwestfalen-Lippe landscape, where the rivers Werre and Aa meet close to the historic centre. Water and natural river crossings made the area attractive for settlement long before the town took shape. A key beginning was the women’s convent founded in the ninth century, which became a spiritual, economic and political centre for the region. In the Middle Ages Herford joined the Hanseatic League, building trading links far beyond Westphalia. Münsterkirche, the old market and historic lanes still evoke its past as a trading town. Yet Herford’s story is not confined to old stone: in 2005 the MARTa museum opened, with dynamic curves and unusual forms designed by architect Frank Gehry. The building brought contemporary art and design to a place with a long crafts and textile tradition. Herford is therefore more than a stop for medieval monuments; it is a story of change, where an old town, culture and green riverbanks meet in a compact centre made for exploring on foot.",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "country": "Alemania",
    "region": "Renania del Norte-Westfalia",
    "title": "Herford – ciudad hanseática entre el legado gótico y la arquitectura audaz | Europe Explorer",
    "description": "Descubre Herford: la Münsterkirche, huellas del convento medieval y de la Hansa, el museo MARTa de Frank Gehry y las riberas verdes de los ríos Werre y Aa.",
    "kicker": "Ciudad hanseática de Westfalia donde el gótico se encuentra con Gehry",
    "lead": "Herford combina una larga historia conventual y comercial con una arquitectura contemporánea sorprendente. Alrededor de la Münsterkirche y las calles antiguas se perciben sus raíces medievales, mientras que el edificio sinuoso de MARTa, obra de Frank Gehry, aporta una imagen moderna y audaz.",
    "support": "Explora el centro histórico, los espacios culturales y los paisajes fluviales verdes de Herford en el mapa de Europe Explorer.",
    "cta": "Explorar Herford en el mapa",
    "storyTitle": "Del convento y la Hansa a la arquitectura actual",
    "factLabel": "¿Sabías que…?",
    "fact": "Herford creció en torno a un importante convento femenino fundado en el siglo IX y fue miembro de la Liga Hanseática durante la Edad Media.",
    "imageAlt": "La arquitectura contemporánea del museo MARTa Herford de Frank Gehry",
    "story": "Herford se encuentra en el paisaje de Ostwestfalen-Lippe, donde los ríos Werre y Aa confluyen cerca del centro histórico. El agua y los pasos naturales sobre los ríos favorecieron el asentamiento desde tiempos antiguos. Uno de los orígenes clave fue el convento femenino fundado en el siglo IX, que llegó a ser un centro espiritual, económico y político de la región. En la Edad Media, Herford se incorporó a la Liga Hanseática y desarrolló vínculos comerciales mucho más allá de Westfalia. La Münsterkirche, el antiguo mercado y las callejuelas recuerdan su pasado como ciudad mercantil. Pero su historia no se limita a la piedra antigua: en 2005 abrió el museo MARTa, con curvas dinámicas y formas singulares diseñadas por el arquitecto Frank Gehry. El edificio acercó el arte y el diseño contemporáneos a una ciudad con larga tradición artesanal y textil. Herford es así más que un destino de monumentos medievales: cuenta una historia de transformación donde el casco antiguo, la cultura y las riberas verdes se encuentran en un centro compacto para recorrer a pie.",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "country": "Allemagne",
    "region": "Rhénanie-du-Nord-Westphalie",
    "title": "Herford – ville hanséatique entre héritage gothique et architecture audacieuse | Europe Explorer",
    "description": "Découvrez Herford : la Münsterkirche, les traces du couvent médiéval et de la Hanse, le musée MARTa de Frank Gehry et les berges verdoyantes de la Werre et de l’Aa.",
    "kicker": "Une ville hanséatique de Westphalie où le gothique rencontre Gehry",
    "lead": "Herford associe une longue histoire monastique et commerciale à une architecture contemporaine remarquable. Autour de la Münsterkirche et des vieilles ruelles, ses racines médiévales restent visibles, tandis que le bâtiment sinueux de MARTa, conçu par Frank Gehry, lui donne un visage résolument moderne.",
    "support": "Découvrez le centre historique, les lieux culturels et les paysages verdoyants des rivières d’Herford sur la carte Europe Explorer.",
    "cta": "Explorer Herford sur la carte",
    "storyTitle": "Du couvent et de la Hanse à l’architecture contemporaine",
    "factLabel": "Le saviez-vous ?",
    "fact": "Herford s’est développée autour d’un important couvent de femmes fondé au IXe siècle et fut membre de la Hanse au Moyen Âge.",
    "imageAlt": "L’architecture contemporaine du musée MARTa Herford conçu par Frank Gehry",
    "story": "Herford se situe dans le paysage d’Ostwestfalen-Lippe, là où la Werre et l’Aa se rejoignent près du centre historique. L’eau et les passages naturels sur les rivières ont attiré les habitants bien avant la naissance de la ville. Le couvent de femmes fondé au IXe siècle fut un point de départ majeur et devint un centre spirituel, économique et politique pour la région. Au Moyen Âge, Herford rejoignit la Hanse et développa des relations commerciales bien au-delà de la Westphalie. La Münsterkirche, l’ancien marché et les ruelles rappellent encore son passé de ville marchande. Mais son histoire ne se limite pas aux vieilles pierres : le musée MARTa ouvrit en 2005, avec ses courbes dynamiques et ses formes singulières dessinées par l’architecte Frank Gehry. Le bâtiment a apporté l’art et le design contemporains dans une ville à la longue tradition artisanale et textile. Herford est ainsi plus qu’une destination de monuments médiévaux : c’est une histoire de transformation où vieille ville, culture et berges verdoyantes se rencontrent dans un centre compact à découvrir à pied.",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "country": "Germania",
    "region": "Renania Settentrionale-Vestfalia",
    "title": "Herford – città anseatica tra eredità gotica e architettura audace | Europe Explorer",
    "description": "Scopri Herford: la Münsterkirche, le tracce del convento medievale e della Lega Anseatica, il museo MARTa di Frank Gehry e le rive verdi di Werre e Aa.",
    "kicker": "Città anseatica della Vestfalia dove il gotico incontra Gehry",
    "lead": "Herford unisce una lunga storia conventuale e commerciale a un’architettura contemporanea sorprendente. Intorno alla Münsterkirche e alle vecchie strade si percepiscono le radici medievali, mentre l’edificio sinuoso di MARTa, progettato da Frank Gehry, dona alla città un carattere audacemente moderno.",
    "support": "Esplora il centro storico, i luoghi culturali e i paesaggi verdi lungo i fiumi di Herford sulla mappa Europe Explorer.",
    "cta": "Esplora Herford sulla mappa",
    "storyTitle": "Dal convento e dalla Lega Anseatica all’architettura di oggi",
    "factLabel": "Lo sapevi?",
    "fact": "Herford si sviluppò intorno a un importante convento femminile fondato nel IX secolo e nel Medioevo fu membro della Lega Anseatica.",
    "imageAlt": "L’architettura contemporanea del museo MARTa Herford progettato da Frank Gehry",
    "story": "Herford si trova nel paesaggio di Ostwestfalen-Lippe, dove i fiumi Werre e Aa confluiscono vicino al centro storico. L’acqua e i passaggi naturali sui fiumi resero il luogo interessante per gli insediamenti già in epoca antica. Un punto d’origine fondamentale fu il convento femminile fondato nel IX secolo, divenuto centro spirituale, economico e politico della regione. Nel Medioevo Herford entrò nella Lega Anseatica e sviluppò rapporti commerciali ben oltre la Vestfalia. La Münsterkirche, il vecchio mercato e le stradine ricordano ancora il passato di città mercantile. Ma la sua storia non è confinata nella pietra antica: nel 2005 aprì il museo MARTa, con curve dinamiche e forme insolite progettate dall’architetto Frank Gehry. L’edificio portò arte e design contemporanei in una città dalla lunga tradizione artigianale e tessile. Herford è quindi più di una meta per monumenti medievali: racconta una trasformazione in cui centro storico, cultura e rive verdi si incontrano in un nucleo compatto da esplorare a piedi.",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "country": "Duitsland",
    "region": "Noordrijn-Westfalen",
    "title": "Herford – Hanzestad tussen gotisch erfgoed en gedurfde architectuur | Europe Explorer",
    "description": "Ontdek Herford: de Münsterkirche, sporen van het middeleeuwse vrouwenklooster en de Hanze, MARTa van Frank Gehry en groene oevers van Werre en Aa.",
    "kicker": "Westfaalse Hanzestad waar gotiek Gehry ontmoet",
    "lead": "Herford verbindt een lange klooster- en handelsgeschiedenis met opvallende hedendaagse architectuur. Rond de Münsterkirche en de oude straatjes voel je de middeleeuwse wortels, terwijl het golvende MARTa-gebouw van Frank Gehry de stad een gedurfd modern gezicht geeft.",
    "support": "Ontdek de historische binnenstad, culturele plekken en groene rivieroevers van Herford op de Europe Explorer-kaart.",
    "cta": "Ontdek Herford op de kaart",
    "storyTitle": "Van vrouwenklooster en Hanze naar architectuur van nu",
    "factLabel": "Wist je dat?",
    "fact": "Herford groeide rond een belangrijk vrouwenklooster dat in de negende eeuw werd gesticht en was in de middeleeuwen lid van de Hanze.",
    "imageAlt": "De moderne architectuur van museum MARTa Herford door Frank Gehry",
    "story": "Herford ligt in het landschap van Ostwestfalen-Lippe, waar de Werre en Aa vlak bij het historische centrum samenkomen. Water en natuurlijke oversteekplaatsen maakten de plek al vroeg aantrekkelijk voor bewoning. Een belangrijk beginpunt was het vrouwenklooster dat in de negende eeuw werd gesticht en uitgroeide tot een geestelijk, economisch en politiek centrum voor de regio. In de middeleeuwen trad Herford toe tot de Hanze en ontwikkelde het handelsrelaties ver buiten Westfalen. De Münsterkirche, de oude markt en historische straatjes herinneren nog aan het handelsverleden. Toch zit Herfords geschiedenis niet alleen in oude stenen: in 2005 opende museum MARTa, met dynamische rondingen en bijzondere vormen ontworpen door architect Frank Gehry. Het gebouw bracht hedendaagse kunst en design naar een stad met een lange ambachtelijke en textieltraditie. Herford is daarmee meer dan een bestemming voor middeleeuwse monumenten: het vertelt een verhaal van verandering, waarin oude stad, cultuur en groene rivieroevers samenkomen in een compact centrum dat zich goed te voet laat verkennen.",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Herford','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'North Rhine-Westphalia, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Herford','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Herford</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b}*{box-sizing:border-box}body{margin:0;min-width:320px}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace}.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.foot{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><p class="kicker">${esc(t.kicker)}</p><h1>Herford</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${esc(t.imageAlt)}" width="1280" height="960" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Wikimedia Commons · Wittekind · CC BY-SA 3.0 · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Original file and licence</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html;charset=UTF-8','cache-control':'public,max-age=300,s-maxage=3600'}})}
