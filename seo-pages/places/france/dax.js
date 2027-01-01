import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG="/places/france/dax"
const DESTINATION_ID="fr-dax"
const CENTER={"lat":"43.710800","lon":"-1.052800","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
// Wikimedia Commons attribution verified: AubdaX, CC BY-SA 4.0.
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Dax%2C_Fontaine_Chaude.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Dax%2C_Fontaine_Chaude.jpg","author":"AubdaX","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":1024,"height":680}
const REGION_PATH="/places/france/nouvelle-aquitaine"
const COUNTRY_PATH="/places/france"
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Dax","Dax, France","Dax, Landes","Dax, Nouvelle-Aquitaine","Dax, Gascogne"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Nová Akvitánie",
    "country": "Francie",
    "title": "Dax – římské lázně a horký pramen v srdci Landes | Europe Explorer",
    "description": "Poznejte Dax, lázeňské město s pramenem Fontaine Chaude, římskými hradbami a architekturou Belle Époque.",
    "kicker": "Město, kde se historie setkává s termální vodou",
    "lead": "Dax navazuje na římské Aquae Tarbellicae. Dodnes jej charakterizuje horký pramen Fontaine Chaude a tradice lázeňství u řeky Adour.",
    "support": "Mapa Europe Exploreru vás zavede k Fontaine Chaude, katedrále Notre-Dame a dochovaným úsekům římských hradeb.",
    "cta": "Prozkoumat Dax na mapě",
    "storyTitle": "Od Aquae Tarbellicae k lázeňskému městu",
    "factLabel": "Věděli jste?",
    "fact": "Voda ve Fontaine Chaude má přibližně 64 °C. Ze čtyřkilometrového římského opevnění se dochovalo asi 320 metrů.",
    "imageAlt": "Fontaine Chaude, historický horký pramen v centru Daxu",
    "back": "Zpět do Nové Akvitánie",
    "story": "Dax vyrostl na místě, kde se už ve starověku využívaly teplé prameny u řeky Adour. Římané zde založili město Aquae Tarbellicae a termální voda se stala základem jeho významu. Ve 4. století obepnuly město mohutné hradby dlouhé přibližně 1 465 metrů; dnes z nich zůstává asi 320 metrů. Středověké město připomíná katedrála Notre-Dame s pozoruhodným portálem Apoštolů ze 13. století. Nejznámějším symbolem Daxu je Fontaine Chaude, monumentální pramen upravený v 19. století na místě spojovaném s římskými lázněmi. Voda zde vyvěrá o teplotě kolem 64 °C a místní termální tradice využívá také bahno z naplavenin Adouru. Vedle antických stop tak město vypráví i příběh moderního lázeňství a architektury 20. století."
  },
  "de": {
    "locale": "de_DE",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankreich",
    "title": "Dax – römische Thermaltradition und heiße Quelle in den Landes | Europe Explorer",
    "description": "Entdecken Sie Dax mit der heißen Quelle Fontaine Chaude, den gallorömischen Stadtmauern und seiner langen Kurtradition.",
    "kicker": "Eine Stadt, geprägt von Thermalwasser und Geschichte",
    "lead": "Dax geht auf das römische Aquae Tarbellicae zurück. Bis heute prägen die heiße Quelle Fontaine Chaude und die Thermaltradition am Adour das Stadtbild.",
    "support": "Die Europe-Explorer-Karte führt zur Fontaine Chaude, zur Kathedrale Notre-Dame und zu den erhaltenen Abschnitten der römischen Stadtmauer.",
    "cta": "Dax auf der Karte entdecken",
    "storyTitle": "Von Aquae Tarbellicae zum Kurort",
    "factLabel": "Schon gewusst?",
    "fact": "Das Wasser der Fontaine Chaude ist etwa 64 °C heiß. Von der rund 1.465 Meter langen römischen Stadtmauer sind etwa 320 Meter erhalten.",
    "imageAlt": "Fontaine Chaude, die historische heiße Quelle im Zentrum von Dax",
    "back": "Zurück nach Nouvelle-Aquitaine",
    "story": "Dax entstand an einem Ort, an dem schon in der Antike warme Quellen nahe dem Fluss Adour genutzt wurden. Die Römer gründeten hier Aquae Tarbellicae; das Thermalwasser wurde zum wichtigsten Merkmal der Stadt. Im vierten Jahrhundert umgab eine etwa 1.465 Meter lange Befestigung die Siedlung. Heute sind davon noch rund 320 Meter sichtbar. Das mittelalterliche Erbe zeigt sich auch an der Kathedrale Notre-Dame mit ihrem bemerkenswerten Apostelportal aus dem 13. Jahrhundert. Wahrzeichen von Dax ist die Fontaine Chaude, eine monumentale Quelle, die im 19. Jahrhundert vermutlich am Standort römischer Thermen neu gestaltet wurde. Das Wasser tritt mit ungefähr 64 Grad aus dem Boden; für die Kurtradition wird außerdem Schlamm aus den Ablagerungen des Adour genutzt. So verbindet Dax antike Spuren mit der Entwicklung eines modernen Heilbades und mit der Architektur des frühen 20. Jahrhunderts."
  },
  "en": {
    "locale": "en_GB",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Dax – Roman thermal heritage and a hot spring in the Landes | Europe Explorer",
    "description": "Discover Dax, a spa town shaped by the Fontaine Chaude spring, Gallo-Roman ramparts and a long bathing tradition.",
    "kicker": "A town shaped by hot water and history",
    "lead": "Dax grew from the Roman settlement of Aquae Tarbellicae. Its identity still centres on the Fontaine Chaude spring and the thermal heritage of the Adour.",
    "support": "The Europe Explorer map leads to the Fontaine Chaude, Notre-Dame Cathedral and the surviving sections of the Roman walls.",
    "cta": "Explore Dax on the map",
    "storyTitle": "From Aquae Tarbellicae to a celebrated spa town",
    "factLabel": "Did you know?",
    "fact": "Water at the Fontaine Chaude reaches about 64°C. Around 320 metres remain of the original 1,465-metre Roman enclosure.",
    "imageAlt": "Fontaine Chaude, the historic hot spring in the centre of Dax",
    "back": "Back to Nouvelle-Aquitaine",
    "story": "Dax developed where warm springs beside the Adour were already valued in ancient times. The Romans established Aquae Tarbellicae here, making thermal water central to the settlement’s purpose and reputation. In the fourth century, a substantial defensive wall enclosed the town for roughly 1,465 metres; about 320 metres of it can still be seen today. The medieval city is represented by Notre-Dame Cathedral, whose north transept preserves the remarkable thirteenth-century Apostles’ Portal. Dax’s best-known landmark is the Fontaine Chaude, a monumental spring rebuilt in the nineteenth century on the presumed site of Roman baths. Its water emerges at around 64°C, while the local spa tradition also makes use of mud formed from the Adour’s silt and thermal water. Ancient remains, later religious architecture and the elegant buildings of the spa era together explain why Dax has remained closely associated with wellbeing and bathing."
  },
  "es": {
    "locale": "es_ES",
    "region": "Nueva Aquitania",
    "country": "Francia",
    "title": "Dax – herencia termal romana y una fuente caliente en las Landas | Europe Explorer",
    "description": "Descubre Dax, ciudad termal marcada por la Fontaine Chaude, las murallas galorromanas y una larga tradición balnearia.",
    "kicker": "Una ciudad moldeada por el agua caliente y la historia",
    "lead": "Dax tiene su origen en la ciudad romana de Aquae Tarbellicae. La fuente Fontaine Chaude y la tradición termal junto al Adour siguen definiendo su identidad.",
    "support": "El mapa de Europe Explorer te lleva a la Fontaine Chaude, la catedral de Notre-Dame y los restos de las murallas romanas.",
    "cta": "Explorar Dax en el mapa",
    "storyTitle": "De Aquae Tarbellicae a ciudad balnearia",
    "factLabel": "¿Sabías que…?",
    "fact": "El agua de la Fontaine Chaude alcanza unos 64 °C. Se conservan aproximadamente 320 metros de los 1.465 metros de muralla romana.",
    "imageAlt": "Fontaine Chaude, la histórica fuente termal en el centro de Dax",
    "back": "Volver a Nueva Aquitania",
    "story": "Dax nació en un lugar donde las aguas templadas junto al río Adour ya se aprovechaban en la Antigüedad. Los romanos fundaron aquí Aquae Tarbellicae y las fuentes termales se convirtieron en la base de su importancia. En el siglo IV, una muralla de unos 1.465 metros rodeó la ciudad; hoy se conservan aproximadamente 320 metros. La herencia medieval aparece en la catedral de Notre-Dame, cuyo transepto norte conserva el notable Portal de los Apóstoles, del siglo XIII. El símbolo más conocido de Dax es la Fontaine Chaude, una monumental fuente acondicionada en el siglo XIX sobre el emplazamiento supuesto de unas antiguas termas romanas. El agua brota a unos 64 °C y la tradición balnearia local también aprovecha el barro formado por los sedimentos del Adour y el agua termal. Así, los vestigios antiguos conviven con la historia del termalismo moderno y con la arquitectura de la ciudad balnearia."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Dax – héritage thermal romain et source chaude au cœur des Landes | Europe Explorer",
    "description": "Découvrez Dax, ville thermale connue pour la Fontaine Chaude, ses remparts gallo-romains et sa longue tradition de cures.",
    "kicker": "Une ville façonnée par l’eau chaude et l’histoire",
    "lead": "Dax prolonge l’histoire d’Aquae Tarbellicae, cité romaine. La Fontaine Chaude et la tradition thermale au bord de l’Adour restent au cœur de son identité.",
    "support": "La carte Europe Explorer vous conduit à la Fontaine Chaude, à la cathédrale Notre-Dame et aux vestiges des remparts romains.",
    "cta": "Explorer Dax sur la carte",
    "storyTitle": "D’Aquae Tarbellicae à la ville thermale",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’eau de la Fontaine Chaude atteint environ 64 °C. Il subsiste près de 320 mètres des 1 465 mètres de remparts gallo-romains.",
    "imageAlt": "La Fontaine Chaude, source historique au centre de Dax",
    "back": "Retour en Nouvelle-Aquitaine",
    "story": "Dax s’est développée à l’endroit où les sources chaudes, près de l’Adour, étaient déjà exploitées dans l’Antiquité. Les Romains y fondent Aquae Tarbellicae et font de l’eau thermale un élément essentiel de la cité. Au IVe siècle, une enceinte d’environ 1 465 mètres protège la ville ; il en reste aujourd’hui près de 320 mètres. Le patrimoine médiéval est notamment représenté par la cathédrale Notre-Dame, dont le transept nord conserve le remarquable portail des Apôtres du XIIIe siècle. Le symbole de Dax demeure la Fontaine Chaude, monument aménagé au XIXe siècle sur l’emplacement présumé d’anciens thermes romains. L’eau y jaillit à environ 64 °C. La tradition thermale utilise également la boue issue des limons de l’Adour et de l’eau chaude. Entre vestiges antiques, architecture religieuse et élégants édifices de la Belle Époque, Dax raconte ainsi l’histoire durable d’une ville tournée vers les bains et le bien-être."
  },
  "it": {
    "locale": "it_IT",
    "region": "Nuova Aquitania",
    "country": "Francia",
    "title": "Dax – eredità termale romana e sorgente calda nelle Landes | Europe Explorer",
    "description": "Scopri Dax, città termale legata alla Fontaine Chaude, alle mura gallo-romane e a una lunga tradizione di cure.",
    "kicker": "Una città plasmata dall’acqua calda e dalla storia",
    "lead": "Dax discende dalla città romana di Aquae Tarbellicae. La Fontaine Chaude e la tradizione termale lungo l’Adour ne definiscono ancora l’identità.",
    "support": "La mappa di Europe Explorer conduce alla Fontaine Chaude, alla cattedrale di Notre-Dame e ai resti delle mura romane.",
    "cta": "Esplora Dax sulla mappa",
    "storyTitle": "Da Aquae Tarbellicae alla città termale",
    "factLabel": "Lo sapevi?",
    "fact": "L’acqua della Fontaine Chaude raggiunge circa 64 °C. Restano circa 320 metri degli originari 1.465 metri di mura romane.",
    "imageAlt": "Fontaine Chaude, la storica sorgente calda nel centro di Dax",
    "back": "Torna in Nuova Aquitania",
    "story": "Dax nacque in un luogo dove le sorgenti calde presso il fiume Adour erano già apprezzate nell’antichità. I Romani fondarono qui Aquae Tarbellicae e fecero dell’acqua termale il fulcro della città. Nel IV secolo un’imponente cinta muraria, lunga circa 1.465 metri, circondava l’abitato; oggi ne rimangono circa 320. Il patrimonio medievale è rappresentato anche dalla cattedrale di Notre-Dame, che conserva nel transetto nord il notevole Portale degli Apostoli del XIII secolo. Il simbolo di Dax è la Fontaine Chaude, monumentale fonte sistemata nel XIX secolo sul presunto sito delle terme romane. L’acqua sgorga a circa 64 °C e la tradizione termale locale utilizza anche i fanghi formati dai sedimenti dell’Adour e dall’acqua calda. Resti antichi, architettura religiosa e palazzi della stagione termale raccontano insieme la lunga vocazione della città per le cure e il benessere."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankrijk",
    "title": "Dax – Romeins kuurerfgoed en een warme bron in de Landes | Europe Explorer",
    "description": "Ontdek Dax, een kuurstad met de Fontaine Chaude, Gallo-Romeinse stadsmuren en een eeuwenoude badtraditie.",
    "kicker": "Een stad gevormd door warm water en geschiedenis",
    "lead": "Dax gaat terug op de Romeinse stad Aquae Tarbellicae. De bron Fontaine Chaude en de kuurtraditie aan de Adour bepalen nog altijd het karakter.",
    "support": "De kaart van Europe Explorer leidt naar de Fontaine Chaude, de kathedraal Notre-Dame en de overgebleven delen van de Romeinse stadsmuur.",
    "cta": "Ontdek Dax op de kaart",
    "storyTitle": "Van Aquae Tarbellicae tot kuuroord",
    "factLabel": "Wist je dat?",
    "fact": "Het water van de Fontaine Chaude is ongeveer 64 °C. Van de oorspronkelijke Romeinse omwalling van 1.465 meter resteert circa 320 meter.",
    "imageAlt": "Fontaine Chaude, de historische warme bron in het centrum van Dax",
    "back": "Terug naar Nouvelle-Aquitaine",
    "story": "Dax ontstond op een plek waar warme bronnen bij de rivier de Adour al in de oudheid werden benut. De Romeinen stichtten hier Aquae Tarbellicae en maakten het thermale water tot de kern van de nederzetting. In de vierde eeuw kreeg de stad een verdedigingsmuur van ongeveer 1.465 meter; daarvan is vandaag nog circa 320 meter zichtbaar. Het middeleeuwse erfgoed is onder meer te vinden in de kathedraal Notre-Dame, met het bijzondere Apostelportaal uit de dertiende eeuw. Het bekendste herkenningspunt is de Fontaine Chaude, een monumentale bron die in de negentiende eeuw werd ingericht op de vermoedelijke plek van Romeinse baden. Het water komt met ongeveer 64 graden aan de oppervlakte. Ook de kuurtraditie gebruikt modder die ontstaat uit slib van de Adour en het warme bronwater. Zo verbinden antieke resten, religieuze architectuur en gebouwen uit de bloeitijd van het kuuroord zich tot het verhaal van Dax."
  }
}
const style="\n@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');\n:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}\n@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}\n@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n"

export async function onRequestGet({params}){
  const lang=SUPPORTED.includes(params.lang)?params.lang:'en'
  const t=T[lang]
  const cityName=t.title.split(' – ')[0]
  const canonical=SITE+'/'+lang+SLUG
  const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('')
  const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('')
  const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'image':PHOTO.src,'containedInPlace':{'@type':'AdministrativeArea','name':t.region+', '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':t.region,'addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}]}
  const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">'+esc(cityName)+'</span></div></div>'
  const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
  const html=`<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}">${PHOTO?.src?`<meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}">`:``}
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}">${PHOTO?.src?`<meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${esc(t.imageAlt)}">`:``}
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head>
<body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><div class="hero-action"><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
${PHOTO?`<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure>`:``}</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>
<section class="explore">${discovery}</section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`
  return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}

export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
