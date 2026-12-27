import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'
const SITE='https://europe-explorer.org', SLUG='/places/germany/aschersleben', DESTINATION_ID='de-aschersleben'
const CENTER={lat:'51.7539',lon:'11.4547',zoom:'16'}, SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Aschersleben%2C%20die%20St.-Stephani-Kirche%2C%20Gem%C3%A4lde-3.jpg?width=1600',filePage:'https://commons.wikimedia.org/wiki/File:Aschersleben,_die_St.-Stephani-Kirche,_Gem%C3%A4lde-3.jpg',author:'Dguendel',license:'CC BY 4.0',licenseUrl:'https://creativecommons.org/licenses/by/4.0/'}
const COUNTRY={cs:'Německo',de:'Deutschland',en:'Germany',es:'Alemania',fr:'Allemagne',it:'Germania',nl:'Duitsland'}
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Aschersleben – středověké hradby a historické město na okraji Harzu | Europe Explorer",
    "description": "Objevte Aschersleben, jedno z nejstarších měst Saska-Anhaltska s dochovanými středověkými hradbami, věžemi, kostelem sv. Štěpána a zeleným promenádním okruhem.",
    "kicker": "Starobylé město, kde středověké hradby rámují živé centrum",
    "lead": "Aschersleben spojuje historické uličky, výraznou věž kostela sv. Štěpána a vzácně zachovaný pás městského opevnění. Procházka zeleným promenádním okruhem odhaluje příběh města, které po staletí střežilo své brány i obchodní význam.",
    "support": "Na mapě Europe Exploreru prozkoumejte historické centrum, opevnění, kulturní místa i okolní krajinu.",
    "cta": "Prozkoumat město",
    "storyTitle": "Město, které si uchovalo svůj středověký prstenec",
    "story": "Aschersleben patří k nejstarším městům Saska-Anhaltska. Jeho jméno se objevuje už roku 753 v dokumentu kláštera Fulda. Ve 12. století se sídlo stalo centrem hrabství a správním i soudním místem; s askánským rodem je spojena také postava Albrechta Medvěda. Městská práva získalo Aschersleben roku 1266. Ve 14. a 15. století vzniklo rozsáhlé opevnění, jehož původní okruh měřil přibližně 2,1 kilometru a zahrnoval 51 věží a obranných prvků. Část hradeb i věží se zachovala a dnes ji propojuje zelený promenádní pás kolem historického jádra. Ten nabízí neobvyklý pohled na středověkou obranu města jako součást každodenního veřejného prostoru. V centru se nad střechami zvedá kostel sv. Štěpána a mezi starými domy se střídají architektonické vrstvy různých období. Aschersleben přitom není jen muzeem pod širým nebem: jeho upravené historické ulice, parky, kulturní instituce i moderní architektura vytvářejí živé město, kde minulost zůstává přirozenou součástí současnosti.",
    "factLabel": "Věděli jste?",
    "fact": "Ascherslebenské městské hradby měřily asi 2,1 km a původně je chránilo 51 věží a obranných prvků.",
    "imageAlt": "Historické centrum Ascherslebenu s kostelem sv. Štěpána",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Aschersleben – mittelalterliche Stadtmauer und historische Stadt am Harz | Europe Explorer",
    "description": "Entdecken Sie Aschersleben, eine der ältesten Städte Sachsen-Anhalts mit erhaltener mittelalterlicher Stadtbefestigung, Türmen, Stephani-Kirche und grüner Promenade.",
    "kicker": "Eine alte Stadt, deren Mauerring das lebendige Zentrum umschließt",
    "lead": "Aschersleben verbindet historische Gassen, den markanten Turm der Stephani-Kirche und einen bemerkenswert erhaltenen Abschnitt der mittelalterlichen Stadtbefestigung. Der grüne Promenadenring erzählt von einer Stadt, die über Jahrhunderte ihre Tore und Handelswege schützte.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, Befestigungsanlagen, Kulturorte und die Umgebung.",
    "cta": "Stadt erkunden",
    "storyTitle": "Eine Stadt mit erhaltenem mittelalterlichem Mauerring",
    "story": "Aschersleben zählt zu den ältesten Städten Sachsen-Anhalts. Der Ort wird bereits 753 in einer Urkunde des Klosters Fulda erwähnt. Im 12. Jahrhundert wurde er zum Mittelpunkt einer Grafschaft sowie zu einem Verwaltungs- und Gerichtsort; mit den Askaniern ist auch Albrecht der Bär verbunden. Das Stadtrecht erhielt Aschersleben 1266. Im 14. und 15. Jahrhundert entstand eine ausgedehnte Befestigungsanlage: Der Mauerring war rund 2,1 Kilometer lang und wurde einst von 51 Wach- und Wehrtürmen geprägt. Teile der Mauern und Türme sind bis heute erhalten und werden durch einen grünen Promenadenring rund um die historische Altstadt verbunden. Der Spazierweg macht mittelalterliche Stadtverteidigung zu einem ungewöhnlich anschaulichen Teil des heutigen öffentlichen Raums. Im Zentrum erhebt sich die Stephani-Kirche über den Dächern; zwischen den alten Häusern begegnen sich Architektur und Stadtgeschichte aus verschiedenen Jahrhunderten. Aschersleben ist dabei kein Freilichtmuseum: Sanierte Straßen, Parks, kulturelle Einrichtungen und moderne Architektur machen die Stadt lebendig und zeigen, wie Geschichte selbstverständlich in die Gegenwart hineinreicht.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Ascherslebener Stadtmauer war etwa 2,1 Kilometer lang und wurde ursprünglich von 51 Türmen und Wehrwerken gesichert.",
    "imageAlt": "Historische Altstadt von Aschersleben mit der Stephani-Kirche",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Aschersleben – medieval town walls and historic town near the Harz | Europe Explorer",
    "description": "Explore Aschersleben, one of Saxony-Anhalt’s oldest towns, with preserved medieval fortifications, towers, St Stephen’s Church and a leafy promenade ring.",
    "kicker": "An old town where medieval walls frame a lively centre",
    "lead": "Aschersleben brings together historic lanes, the distinctive tower of St Stephen’s Church and a remarkably preserved stretch of medieval town defences. Its green promenade ring reveals the story of a town that guarded its gates and trading importance for centuries.",
    "support": "Explore the historic centre, fortifications, cultural places and surrounding landscape on the Europe Explorer map.",
    "cta": "Explore the town",
    "storyTitle": "A town that kept its medieval ring of walls",
    "story": "Aschersleben is among the oldest towns in Saxony-Anhalt. Its name appears as early as 753 in a record associated with Fulda Abbey. By the 12th century it had become the centre of a county and an administrative and judicial seat; the Ascanian dynasty and Albrecht the Bear are part of its wider history. Aschersleben received town rights in 1266. Extensive fortifications followed in the 14th and 15th centuries: the defensive circuit was about 2.1 kilometres long and once included 51 watch and defence towers. Sections of the walls and towers survive, linked today by a leafy promenade around the historic core. This walking route makes medieval urban defence an unusually tangible part of everyday public space. In the centre, St Stephen’s Church rises above the rooftops, while old streets reveal architectural layers from different periods. Yet Aschersleben is not simply an open-air museum. Restored streets, parks, cultural venues and modern architecture create a living town where the past remains part of the present.",
    "factLabel": "Did you know?",
    "fact": "Aschersleben’s town walls stretched for about 2.1 km and were once guarded by 51 towers and defensive structures.",
    "imageAlt": "Historic Aschersleben centre and St Stephen’s Church",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Aschersleben – murallas medievales y ciudad histórica junto al Harz | Europe Explorer",
    "description": "Descubre Aschersleben, una de las ciudades más antiguas de Sajonia-Anhalt, con fortificaciones medievales, torres, la iglesia de San Esteban y un paseo verde.",
    "kicker": "Una ciudad antigua rodeada por murallas medievales",
    "lead": "Aschersleben reúne calles históricas, la torre característica de la iglesia de San Esteban y un tramo excepcionalmente conservado de sus defensas medievales. El anillo verde de paseo cuenta la historia de una ciudad que protegió sus puertas y su comercio durante siglos.",
    "support": "Explora en el mapa de Europe Explorer el casco histórico, las fortificaciones, los espacios culturales y los alrededores.",
    "cta": "Explorar la ciudad",
    "storyTitle": "Una ciudad que conserva su cinturón medieval",
    "story": "Aschersleben es una de las ciudades más antiguas de Sajonia-Anhalt. Su nombre aparece ya en 753 en un documento relacionado con el monasterio de Fulda. En el siglo XII se convirtió en centro de un condado y sede administrativa y judicial; la dinastía ascania y Alberto el Oso forman parte de su historia. La localidad obtuvo derechos urbanos en 1266. En los siglos XIV y XV se construyó un amplio sistema defensivo: el recinto amurallado medía unos 2,1 kilómetros y contaba originalmente con 51 torres y estructuras de defensa. Algunos tramos de muralla y torres siguen en pie y hoy se enlazan mediante un paseo verde alrededor del casco antiguo. El recorrido convierte la defensa medieval en una parte muy visible del espacio público actual. En el centro, la iglesia de San Esteban domina los tejados, mientras las calles históricas muestran capas arquitectónicas de distintas épocas. Aschersleben no es un museo al aire libre: sus calles restauradas, parques, instituciones culturales y arquitectura moderna mantienen una ciudad viva donde el pasado convive con el presente.",
    "factLabel": "¿Sabías que…?",
    "fact": "Las murallas de Aschersleben medían unos 2,1 km y estuvieron protegidas originalmente por 51 torres y estructuras defensivas.",
    "imageAlt": "Centro histórico de Aschersleben y la iglesia de San Esteban",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Aschersleben – remparts médiévaux et ville historique près du Harz | Europe Explorer",
    "description": "Découvrez Aschersleben, l’une des plus anciennes villes de Saxe-Anhalt, avec ses fortifications médiévales, ses tours, l’église Saint-Étienne et sa promenade arborée.",
    "kicker": "Une ville ancienne ceinte de remparts médiévaux",
    "lead": "Aschersleben associe ruelles historiques, tour emblématique de l’église Saint-Étienne et vestiges remarquablement conservés de ses défenses médiévales. L’anneau vert de promenade raconte l’histoire d’une ville qui protégea ses portes et son commerce pendant des siècles.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, les fortifications, les lieux culturels et les environs.",
    "cta": "Explorer la ville",
    "storyTitle": "Une ville qui a gardé son enceinte médiévale",
    "story": "Aschersleben compte parmi les plus anciennes villes de Saxe-Anhalt. Son nom apparaît dès 753 dans un document lié à l’abbaye de Fulda. Au XIIe siècle, la ville devient le centre d’un comté ainsi qu’un siège administratif et judiciaire; la dynastie des Ascanien et Albert l’Ours appartiennent à son histoire. Aschersleben obtient ses droits urbains en 1266. Aux XIVe et XVe siècles, un vaste système de fortifications est édifié: l’enceinte mesurait environ 2,1 kilomètres et comptait autrefois 51 tours et ouvrages défensifs. Des portions de murailles et des tours subsistent, reliées aujourd’hui par une promenade arborée autour du cœur historique. Ce parcours rend la défense médiévale étonnamment tangible dans l’espace public contemporain. Au centre, l’église Saint-Étienne domine les toits; les rues anciennes dévoilent des strates architecturales de différentes époques. Aschersleben n’est pourtant pas un musée à ciel ouvert: rues restaurées, parcs, lieux culturels et architecture moderne composent une ville vivante où le passé fait naturellement partie du présent.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les remparts d’Aschersleben s’étendaient sur environ 2,1 km et étaient autrefois défendus par 51 tours et ouvrages fortifiés.",
    "imageAlt": "Centre historique d’Aschersleben et église Saint-Étienne",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Aschersleben – mura medievali e città storica ai margini dell’Harz | Europe Explorer",
    "description": "Scopri Aschersleben, una delle città più antiche della Sassonia-Anhalt, con fortificazioni medievali, torri, la chiesa di Santo Stefano e un anello verde.",
    "kicker": "Una città antica racchiusa dalle mura medievali",
    "lead": "Aschersleben unisce vicoli storici, la torre caratteristica della chiesa di Santo Stefano e un tratto eccezionalmente conservato delle difese medievali. Il verde percorso ad anello racconta una città che per secoli ha protetto le proprie porte e il commercio.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico, le fortificazioni, i luoghi culturali e il territorio circostante.",
    "cta": "Esplora la città",
    "storyTitle": "Una città che conserva il suo anello medievale",
    "story": "Aschersleben è una delle città più antiche della Sassonia-Anhalt. Il suo nome compare già nel 753 in un documento legato al monastero di Fulda. Nel XII secolo divenne centro di una contea e sede amministrativa e giudiziaria; la dinastia degli Ascanidi e Alberto l’Orso fanno parte della sua storia. Aschersleben ottenne i diritti cittadini nel 1266. Nei secoli XIV e XV fu costruito un ampio sistema difensivo: il circuito delle mura era lungo circa 2,1 chilometri e comprendeva un tempo 51 torri e strutture di difesa. Tratti delle mura e alcune torri sono ancora visibili e oggi collegati da una passeggiata verde attorno al centro storico. Il percorso rende la difesa medievale una parte concreta dello spazio pubblico moderno. Nel cuore della città la chiesa di Santo Stefano svetta sui tetti, mentre le vie antiche mostrano architetture di epoche diverse. Aschersleben non è però un museo a cielo aperto: strade restaurate, parchi, istituzioni culturali e architettura contemporanea danno vita a una città in cui il passato resta parte del presente.",
    "factLabel": "Lo sapevi?",
    "fact": "Le mura di Aschersleben erano lunghe circa 2,1 km e un tempo comprendevano 51 torri e strutture difensive.",
    "imageAlt": "Centro storico di Aschersleben con la chiesa di Santo Stefano",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Aschersleben – middeleeuwse stadsmuren en historische stad bij de Harz | Europe Explorer",
    "description": "Ontdek Aschersleben, een van de oudste steden van Saksen-Anhalt, met bewaard gebleven middeleeuwse vestingwerken, torens, de Stephani-kerk en een groene promenade.",
    "kicker": "Een oude stad waar middeleeuwse muren het centrum omringen",
    "lead": "Aschersleben combineert historische straatjes, de markante toren van de Stephani-kerk en een opvallend goed bewaard deel van de middeleeuwse stadsverdediging. De groene promenade vertelt het verhaal van een stad die eeuwenlang haar poorten en handelsbelang beschermde.",
    "support": "Verken op de Europe Explorer-kaart de historische binnenstad, vestingwerken, culturele plekken en omgeving.",
    "cta": "Verken de stad",
    "storyTitle": "Een stad met een bewaard gebleven middeleeuwse muurkring",
    "story": "Aschersleben behoort tot de oudste steden van Saksen-Anhalt. De naam wordt al in 753 genoemd in een document dat verband houdt met de abdij van Fulda. In de 12e eeuw werd de plaats het centrum van een graafschap en een bestuurlijke en gerechtelijke zetel; ook de Ascaniërs en Albrecht de Beer horen bij de geschiedenis. Aschersleben kreeg stadsrechten in 1266. In de 14e en 15e eeuw ontstond een uitgebreid verdedigingswerk: de muurkring was ongeveer 2,1 kilometer lang en telde ooit 51 wacht- en verdedigingstorens. Delen van de muren en torens zijn bewaard gebleven en vormen nu samen met een groene promenade een rondgang om de historische kern. Zo wordt middeleeuwse stadsverdediging een tastbaar onderdeel van de openbare ruimte van vandaag. In het centrum torent de Stephani-kerk boven de daken uit; oude straten tonen bouwstijlen uit verschillende eeuwen. Aschersleben is echter geen openluchtmuseum: gerestaureerde straten, parken, culturele instellingen en moderne architectuur maken het tot een levendige stad waar het verleden deel blijft van het heden.",
    "factLabel": "Wist je dat?",
    "fact": "De stadsmuur van Aschersleben was ongeveer 2,1 km lang en werd ooit beschermd door 51 torens en verdedigingswerken.",
    "imageAlt": "Historisch centrum van Aschersleben met de Stephani-kerk",
    "back": "Terug naar Europe Explorer"
  }
}
function esc(v=''){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'DE',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){
const lang=SUPPORTED.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():null
if(!lang)return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Aschersleben',alternateName:['Bernburg','Bernburg an der Saale'],containedInPlace:{'@type':'AdministrativeArea',name:'Salzlandkreis, Saxony-Anhalt, Germany'},description:t.description,url:canonical},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/germany'},{'@type':'ListItem',position:2,name:'Bernburg (Saale)',item:canonical}]}]
const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/germany">${esc(COUNTRY[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">Bernburg (Saale)</span></nav><div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(t.title.match(/^(.+?)\s+[–—|:]\s+/)?.[1] || t.title)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1920" height="1080" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/germany">${esc(t.back)} ↗</a></footer></div></body></html>`
return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
