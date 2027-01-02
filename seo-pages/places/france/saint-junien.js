import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG="/places/france/saint-junien"
const DESTINATION_ID="fr-saint-junien"
const CENTER={"lat":"45.88730","lon":"0.90240","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
// Wikimedia Commons attribution verified: Rslr22, CC BY-SA 4.0.
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Saint-Junien_-_Abbaye_de_Saint-Amand.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Saint-Junien_-_Abbaye_de_Saint-Amand.jpg","author":"Rslr22","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":3664,"height":2748}
const REGION_PATH="/places/france/nouvelle-aquitaine"
const COUNTRY_PATH="/places/france"
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Saint-Junien","Saint Junien","Saint-Junien, France","Saint-Junien, Haute-Vienne","Saint-Junien, Nouvelle-Aquitaine"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Nová Akvitánie",
    "country": "Francie",
    "title": "Saint-Junien – románská kolegiáta a dědictví rukavičkářů | Europe Explorer",
    "description": "Poznejte Saint-Junien, město u soutoku Vienne a Glane, jehož dějiny vypráví románská kolegiáta, opatství Saint-Amand a tradice kožedělného řemesla.",
    "kicker": "Město poutní paměti a kožedělného řemesla",
    "lead": "Saint-Junien vyrostlo kolem starého opatství a hrobu poustevníka Juniena; později se proslavilo rukavičkářstvím a zpracováním kůže.",
    "support": "Mapa vás zavede ke kolegiátě, pozůstatkům opatství Saint-Amand, historickým ulicím i místům spojeným s řemeslnou minulostí.",
    "cta": "Prozkoumat Saint-Junien na mapě",
    "storyTitle": "Město, které vyrostlo kolem paměti poustevníka",
    "factLabel": "Věděli jste?",
    "fact": "Románská kolegiáta vznikala v několika etapách od 11. do 13. století a uchovává monumentální náhrobek svatého Juniena z 12. století.",
    "imageAlt": "Kostel bývalého opatství Saint-Amand v Saint-Junien",
    "back": "Zpět do Nové Akvitánie",
    "story": "Příběh Saint-Junien začíná u poustevny na místě zvaném Comodoliac. Podle městských pramenů zde Amand přijal Juniena, mladého šlechtice, který se rozhodl žít v samotě u řeky Vienne. Po Junienově smrti roku 540 nechal biskup Rorice II nad jeho hrobem vybudovat oratoř a základy kostela. Kolem opatství zasvěceného Junienovi se postupně rozvíjelo osídlení; kolem roku 1000 se kanovníci usadili za jeho zdmi a začalo vznikat město. Od 12. století nesly kostel i město jméno Junien. Dominantou je románská kolegiáta budovaná od 11. do 13. století, s monumentálním náhrobkem světce z 12. století. Vedle duchovního dědictví formovala město práce s kůží: rukavičkáři, koželuhové a papírníci zanechali stopu v městské architektuře i místní identitě. Na soutoku Vienne a Glane se tak potkává poutní minulost s řemeslným dědictvím."
  },
  "de": {
    "locale": "de_DE",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankreich",
    "title": "Saint-Junien – romanische Stiftskirche und Handschuhmachertradition | Europe Explorer",
    "description": "Entdecken Sie Saint-Junien am Zusammenfluss von Vienne und Glane: eine Stadt mit romanischer Stiftskirche, der Abtei Saint-Amand und einer langen Lederhandwerkstradition.",
    "kicker": "Stadt der Pilgererinnerung und des Lederhandwerks",
    "lead": "Saint-Junien wuchs rund um eine alte Abtei und das Grab des Einsiedlers Junien; später wurde die Stadt für Handschuhmacherei und Lederverarbeitung bekannt.",
    "support": "Die Karte führt zur Stiftskirche, zu den Überresten der Abtei Saint-Amand, durch historische Straßen und zu Orten des traditionellen Handwerks.",
    "cta": "Saint-Junien auf der Karte entdecken",
    "storyTitle": "Eine Stadt, die aus der Erinnerung an einen Einsiedler wuchs",
    "factLabel": "Schon gewusst?",
    "fact": "Die romanische Stiftskirche entstand in mehreren Bauphasen vom 11. bis zum 13. Jahrhundert und bewahrt das monumentale Grabmal des heiligen Junien aus dem 12. Jahrhundert.",
    "imageAlt": "Kirche der ehemaligen Abtei Saint-Amand in Saint-Junien",
    "back": "Zurück nach Nouvelle-Aquitaine",
    "story": "Die Geschichte von Saint-Junien beginnt bei einer Einsiedelei an einem Ort namens Comodoliac. Nach den Überlieferungen der Stadt nahm Amand dort Junien auf, einen jungen Adeligen, der sich für ein zurückgezogenes Leben an der Vienne entschied. Nach Juniens Tod im Jahr 540 ließ Bischof Rorice II über seinem Grab ein Oratorium und die Fundamente einer Kirche errichten. Rund um die Junien geweihte Abtei entwickelte sich allmählich eine Siedlung; um das Jahr 1000 ließen sich die Chorherren außerhalb der Klostermauern nieder und die Stadt nahm Gestalt an. Seit dem 12. Jahrhundert trugen Kirche und Ort den Namen Junien. Wahrzeichen ist die romanische Stiftskirche, die vom 11. bis zum 13. Jahrhundert in mehreren Etappen gebaut wurde und das monumentale Grabmal des Heiligen aus dem 12. Jahrhundert beherbergt. Neben dem religiösen Erbe prägte die Lederverarbeitung den Ort: Handschuhmacher, Gerber und Papiermacher hinterließen Spuren in der Architektur und in der lokalen Identität. Am Zusammenfluss von Vienne und Glane treffen so Pilgergeschichte und Handwerkstradition aufeinander."
  },
  "en": {
    "locale": "en_GB",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Saint-Junien – a Romanesque collegiate church and glove-making heritage | Europe Explorer",
    "description": "Explore Saint-Junien at the meeting of the Vienne and Glane, a town shaped by its Romanesque collegiate church, Saint-Amand Abbey and leather-working traditions.",
    "kicker": "A town of pilgrimage memory and leather craft",
    "lead": "Saint-Junien grew around an early abbey and the grave of the hermit Junien; later, glove making and leather work became central to its identity.",
    "support": "The map leads to the collegiate church, the remains of Saint-Amand Abbey, historic streets and places linked to the town’s craft heritage.",
    "cta": "Explore Saint-Junien on the map",
    "storyTitle": "A town that grew around the memory of a hermit",
    "factLabel": "Did you know?",
    "fact": "The Romanesque collegiate church was built in stages from the eleventh to the thirteenth century and preserves Saint Junien’s monumental twelfth-century tomb.",
    "imageAlt": "Church of the former Saint-Amand Abbey in Saint-Junien",
    "back": "Back to Nouvelle-Aquitaine",
    "story": "The story of Saint-Junien begins at a hermitage in a place known as Comodoliac. According to the town’s historical account, Amand welcomed Junien, a young nobleman who chose a solitary life beside the Vienne. After Junien died in 540, Bishop Rorice II had an oratory and the foundations of a church built over his grave. A settlement gradually grew around the abbey dedicated to Junien; around the year 1000, canons moved outside its walls and helped establish the town. From the twelfth century, both the church and settlement officially bore Junien’s name. The Romanesque collegiate church is the defining monument, built through several campaigns between the eleventh and thirteenth centuries. Inside, a richly sculpted monumental tomb from the twelfth century commemorates the saint. Religious heritage is only one part of the town’s story. Glove makers, tanners and paper workers shaped its economy, streets and civic identity over generations. At the meeting of the Vienne and Glane, Saint-Junien brings together the memory of pilgrimage and a distinctive tradition of skilled leather craft."
  },
  "es": {
    "locale": "es_ES",
    "region": "Nueva Aquitania",
    "country": "Francia",
    "title": "Saint-Junien – colegiata románica y tradición guantera | Europe Explorer",
    "description": "Descubre Saint-Junien, en la confluencia de los ríos Vienne y Glane, una localidad marcada por su colegiata románica, la abadía de Saint-Amand y el trabajo del cuero.",
    "kicker": "Una ciudad de memoria peregrina y artesanía del cuero",
    "lead": "Saint-Junien creció alrededor de una antigua abadía y de la tumba del ermitaño Junien; más tarde, la fabricación de guantes y el trabajo del cuero definieron su identidad.",
    "support": "El mapa te guía hasta la colegiata, los restos de la abadía de Saint-Amand, las calles históricas y los lugares ligados a los oficios tradicionales.",
    "cta": "Explorar Saint-Junien en el mapa",
    "storyTitle": "Una ciudad nacida alrededor de la memoria de un ermitaño",
    "factLabel": "¿Sabías que…?",
    "fact": "La colegiata románica se construyó en varias etapas entre los siglos XI y XIII y conserva el monumental sepulcro de san Junien, del siglo XII.",
    "imageAlt": "Iglesia de la antigua abadía de Saint-Amand en Saint-Junien",
    "back": "Volver a Nueva Aquitania",
    "story": "La historia de Saint-Junien comienza en una ermita situada en un lugar llamado Comodoliac. Según la memoria histórica municipal, Amand acogió allí a Junien, un joven noble que eligió una vida solitaria junto al río Vienne. Tras la muerte de Junien en 540, el obispo Rorice II mandó levantar un oratorio y los cimientos de una iglesia sobre su tumba. Poco a poco surgió un asentamiento alrededor de la abadía dedicada a Junien; hacia el año 1000, los canónigos se instalaron fuera de sus muros y contribuyeron a fundar la ciudad. Desde el siglo XII, la iglesia y la población llevaron oficialmente el nombre de Junien. Su gran monumento es la colegiata románica, construida en varias campañas entre los siglos XI y XIII. En su interior se conserva el monumental sepulcro del santo, esculpido en el siglo XII. Junto al patrimonio religioso, los guanteros, curtidores y trabajadores del papel marcaron durante generaciones la economía, las calles y la identidad local. En la confluencia del Vienne y el Glane, Saint-Junien reúne memoria de peregrinación y tradición artesanal."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Saint-Junien – collégiale romane et héritage de la ganterie | Europe Explorer",
    "description": "Découvrez Saint-Junien, au confluent de la Vienne et de la Glane, une ville marquée par sa collégiale romane, l’abbaye de Saint-Amand et les métiers du cuir.",
    "kicker": "Une ville de mémoire pèlerine et de savoir-faire du cuir",
    "lead": "Saint-Junien s’est développée autour d’une ancienne abbaye et du tombeau de l’ermite Junien ; la ganterie et le travail du cuir ont ensuite façonné son identité.",
    "support": "La carte vous conduit à la collégiale, aux vestiges de l’abbaye de Saint-Amand, dans les rues anciennes et vers les lieux liés aux métiers traditionnels.",
    "cta": "Explorer Saint-Junien sur la carte",
    "storyTitle": "Une ville née autour de la mémoire d’un ermite",
    "factLabel": "Le saviez-vous ?",
    "fact": "La collégiale romane a été construite en plusieurs campagnes du XIe au XIIIe siècle et conserve le tombeau monumental de saint Junien, daté du XIIe siècle.",
    "imageAlt": "Église de l’ancienne abbaye de Saint-Amand à Saint-Junien",
    "back": "Retour en Nouvelle-Aquitaine",
    "story": "L’histoire de Saint-Junien commence dans un ermitage situé en un lieu appelé Comodoliac. Selon le récit historique de la commune, Amand y accueille Junien, jeune noble qui choisit une vie solitaire au bord de la Vienne. Après la mort de Junien en 540, l’évêque Rorice II fait édifier un oratoire et les fondations d’une église sur sa tombe. Un habitat se développe peu à peu autour de l’abbaye dédiée à Junien ; vers l’an 1000, les chanoines s’installent hors de ses murs et participent à la naissance de la ville. À partir du XIIe siècle, l’église et la cité prennent officiellement le nom de Junien. La collégiale romane en est le monument majeur : construite en plusieurs campagnes du XIe au XIIIe siècle, elle abrite le tombeau monumental du saint, sculpté au XIIe siècle. Le patrimoine religieux ne résume pourtant pas l’histoire locale. Gantiers, mégissiers et papetiers ont façonné l’économie, les rues et l’identité de Saint-Junien pendant des générations. Au confluent de la Vienne et de la Glane, la ville associe ainsi mémoire pèlerine et tradition artisanale du cuir."
  },
  "it": {
    "locale": "it_IT",
    "region": "Nuova Aquitania",
    "country": "Francia",
    "title": "Saint-Junien – collegiata romanica e tradizione dei guantai | Europe Explorer",
    "description": "Scopri Saint-Junien, alla confluenza della Vienne e della Glane: una città segnata dalla collegiata romanica, dall’abbazia di Saint-Amand e dalla lavorazione della pelle.",
    "kicker": "Una città di memoria del pellegrinaggio e artigianato della pelle",
    "lead": "Saint-Junien nacque attorno a un’antica abbazia e alla tomba dell’eremita Junien; in seguito, la produzione di guanti e la lavorazione della pelle ne definirono l’identità.",
    "support": "La mappa conduce alla collegiata, ai resti dell’abbazia di Saint-Amand, alle strade storiche e ai luoghi legati agli antichi mestieri.",
    "cta": "Esplora Saint-Junien sulla mappa",
    "storyTitle": "Una città cresciuta attorno alla memoria di un eremita",
    "factLabel": "Lo sapevi?",
    "fact": "La collegiata romanica fu costruita in più fasi dall’XI al XIII secolo e conserva il monumentale sepolcro di san Junien del XII secolo.",
    "imageAlt": "Chiesa dell’antica abbazia di Saint-Amand a Saint-Junien",
    "back": "Torna in Nuova Aquitania",
    "story": "La storia di Saint-Junien comincia in un eremo in un luogo chiamato Comodoliac. Secondo la memoria storica comunale, Amand accolse Junien, un giovane nobile che scelse una vita solitaria sulle rive della Vienne. Dopo la morte di Junien nel 540, il vescovo Rorice II fece costruire un oratorio e le fondamenta di una chiesa sopra la sua tomba. Attorno all’abbazia dedicata a Junien si sviluppò gradualmente un insediamento; verso l’anno 1000 i canonici si stabilirono fuori dalle mura e contribuirono alla nascita della città. Dal XII secolo la chiesa e il centro abitato presero ufficialmente il nome di Junien. Il monumento principale è la collegiata romanica, costruita in più campagne tra l’XI e il XIII secolo. Al suo interno si conserva il monumentale sepolcro del santo, scolpito nel XII secolo. Accanto al patrimonio religioso, guantai, conciatori e cartai hanno modellato per generazioni l’economia, le strade e l’identità locale. Alla confluenza della Vienne e della Glane, Saint-Junien unisce memoria del pellegrinaggio e tradizione artigiana della pelle."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankrijk",
    "title": "Saint-Junien – romaanse kapittelkerk en handschoenmakerserfgoed | Europe Explorer",
    "description": "Ontdek Saint-Junien aan de samenvloeiing van de Vienne en de Glane, een stad gevormd door de romaanse kapittelkerk, de abdij Saint-Amand en leerbewerking.",
    "kicker": "Een stad van pelgrimsherinnering en leerambacht",
    "lead": "Saint-Junien groeide rond een oude abdij en het graf van kluizenaar Junien; later werden handschoenmakerij en leerbewerking kenmerkend voor de stad.",
    "support": "De kaart brengt je naar de kapittelkerk, de resten van de abdij Saint-Amand, historische straten en plekken die met traditionele ambachten verbonden zijn.",
    "cta": "Ontdek Saint-Junien op de kaart",
    "storyTitle": "Een stad gegroeid rond de herinnering aan een kluizenaar",
    "factLabel": "Wist je dat?",
    "fact": "De romaanse kapittelkerk werd tussen de elfde en dertiende eeuw in verschillende bouwfasen opgetrokken en bewaart het monumentale twaalfde-eeuwse graf van Sint-Junien.",
    "imageAlt": "Kerk van de voormalige abdij Saint-Amand in Saint-Junien",
    "back": "Terug naar Nouvelle-Aquitaine",
    "story": "Het verhaal van Saint-Junien begint bij een kluizenaarsverblijf op een plaats die Comodoliac werd genoemd. Volgens de historische beschrijving van de gemeente ontving Amand daar Junien, een jonge edelman die voor een teruggetrokken leven aan de Vienne koos. Na Juniens dood in 540 liet bisschop Rorice II boven zijn graf een oratorium en de fundamenten van een kerk bouwen. Rond de aan Junien gewijde abdij ontstond geleidelijk een nederzetting; rond het jaar 1000 vestigden de kanunniken zich buiten de muren en hielpen zij de stad vormgeven. Vanaf de twaalfde eeuw droegen kerk en plaats officieel de naam Junien. Het belangrijkste monument is de romaanse kapittelkerk, die tussen de elfde en dertiende eeuw in verschillende fasen werd gebouwd. Binnen bevindt zich het rijk gebeeldhouwde monumentale graf van de heilige uit de twaalfde eeuw. Naast het religieuze erfgoed bepaalden handschoenmakers, leerlooiers en papiermakers generaties lang de economie, straten en lokale identiteit. Aan de samenvloeiing van de Vienne en de Glane komen zo pelgrimsgeschiedenis en een bijzondere traditie van leerbewerking samen."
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
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${esc(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head>
<body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><div class="hero-action"><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>
<section class="explore">${discovery}</section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`
  return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}

export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
