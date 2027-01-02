import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG="/places/france/annonay"
const DESTINATION_ID="fr-annonay"
const CENTER={"lat":"45.24045","lon":"4.67274","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
// Wikimedia Commons attribution verified: Sequajectrof - Jacques Forêt, CC BY-SA 3.0.
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Annonay_Montgolfier_2011-08-01-032.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Annonay_Montgolfier_2011-08-01-032.jpg","author":"Sequajectrof - Jacques Forêt","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/","width":2736,"height":3648}
const REGION_PATH="/places/france/auvergne-rhone-alpes"
const COUNTRY_PATH="/places/france"
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Annonay","Annonay, France","Annonay, Ardèche","Annonay, Auvergne-Rhône-Alpes"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Francie",
    "title": "Annonay – město Montgolfierů a papírenské tradice | Europe Explorer",
    "description": "Objevte Annonay, historické město v Ardèche, rodiště bratrů Montgolfierů a centrum papírenských inovací.",
    "kicker": "Město, odkud vzlétly první horkovzdušné balóny",
    "lead": "Annonay spojuje středověké uličky nad soutokem řek Cance a Deûme s průmyslovým dědictvím papíren a příběhem bratrů Montgolfierů.",
    "support": "Mapa vás provede Place des Cordeliers, kolem památníku Montgolfierů, mostu Valgelas, historických uliček a míst spojených s papírenskou tradicí.",
    "cta": "Prozkoumat Annonay na mapě",
    "storyTitle": "Od papíren k počátkům balonového létání",
    "factLabel": "Věděli jste?",
    "fact": "Veřejná ukázka horkovzdušného balónu bratrů Montgolfierů se konala na Place des Cordeliers v Annonay v roce 1783.",
    "imageAlt": "Památník bratrů Montgolfierů v Annonay",
    "back": "Zpět do Auvergne-Rhône-Alpes",
    "story": "Annonay leží na soutoku řek Cance a Deûme. Ve středověku patřilo k významným centrům Haut-Vivarais; jeho strmé ulice spojovaly mosty a opevněné brány. Pont Valgelas ze 13. století, jeden z nejstarších zachovaných mostů, kdysi propojoval klášter Cordeliers s opevněným městem. Od 17. století se rozvíjela výroba papíru a rodiny Montgolfierů a Cansonů přinášely do místních papíren technické inovace. Annonay je rodištěm bratrů Josepha a Étienna de Montgolfier. Na Place des Cordeliers veřejně předvedli svůj horkovzdušný balón a otevřeli novou kapitolu letectví. Památník a historická trasa připomínají jejich odkaz, staré uličky, bývalou čtvrť koželuhů i pozůstatky hradeb. Annonay tak spojuje středověké řemeslo, průmyslovou vynalézavost a příběh prvních balónů."
  },
  "de": {
    "locale": "de_DE",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankreich",
    "title": "Annonay – die Stadt der Montgolfier-Brüder und der Papiermacher | Europe Explorer",
    "description": "Entdecken Sie Annonay in der Ardèche, Heimat der Montgolfier-Brüder und ein Zentrum der Papiermachertradition.",
    "kicker": "Die Stadt, in der die ersten Heißluftballons aufstiegen",
    "lead": "Annonay verbindet mittelalterliche Gassen oberhalb des Zusammenflusses von Cance und Deûme mit dem industriellen Erbe der Papiermühlen und der Geschichte der Montgolfier-Brüder.",
    "support": "Die Karte führt zum Place des Cordeliers, zum Denkmal der Montgolfier-Brüder, zur Pont Valgelas, durch historische Gassen und zu Orten der Papiermachertradition.",
    "cta": "Annonay auf der Karte entdecken",
    "storyTitle": "Von Papiermühlen zu den Anfängen der Ballonfahrt",
    "factLabel": "Schon gewusst?",
    "fact": "Die öffentliche Vorführung des Heißluftballons der Montgolfier-Brüder fand 1783 auf dem Place des Cordeliers in Annonay statt.",
    "imageAlt": "Denkmal der Montgolfier-Brüder in Annonay",
    "back": "Zurück nach Auvergne-Rhône-Alpes",
    "story": "Annonay liegt am Zusammenfluss von Cance und Deûme. Im Mittelalter war es ein Zentrum des Haut-Vivarais; Brücken und Tore verbanden die steilen Gassen. Die Pont Valgelas aus dem 13. Jahrhundert verband einst das Cordeliers-Kloster mit der befestigten Stadt. Seit dem 17. Jahrhundert prägten Papiermühlen den Ort; die Familien Montgolfier und Canson führten dort technische Neuerungen ein. Annonay ist die Heimat der Brüder Joseph und Étienne de Montgolfier. Auf dem Place des Cordeliers präsentierten sie ihren Heißluftballon öffentlich und eröffneten ein neues Kapitel der Luftfahrt. Ein Denkmal und ein Rundweg erinnern an ihr Erbe, alte Gassen, das Gerberviertel und Reste der Stadtmauer. Annonay verbindet mittelalterliches Handwerk, Erfindungsgeist und Ballonfahrt."
  },
  "en": {
    "locale": "en_GB",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Annonay – the Montgolfier brothers’ town and paper-making heritage | Europe Explorer",
    "description": "Explore Annonay in Ardèche, birthplace of the Montgolfier brothers and a historic centre of paper-making innovation.",
    "kicker": "The town where the first hot-air balloons took flight",
    "lead": "Annonay brings together medieval lanes above the meeting of the Cance and Deûme rivers, industrial paper-making heritage and the story of the Montgolfier brothers.",
    "support": "The map guides you to Place des Cordeliers, the Montgolfier monument, Pont Valgelas, historic streets and places linked to the paper-making tradition.",
    "cta": "Explore Annonay on the map",
    "storyTitle": "From paper mills to the beginnings of balloon flight",
    "factLabel": "Did you know?",
    "fact": "The Montgolfier brothers’ public hot-air balloon demonstration took place at Place des Cordeliers in Annonay in 1783.",
    "imageAlt": "Monument to the Montgolfier brothers in Annonay",
    "back": "Back to Auvergne-Rhône-Alpes",
    "story": "Annonay stands where the Cance and Deûme rivers meet. In the Middle Ages it was a centre of the Haut-Vivarais, with bridges and gates linking its steep streets. The thirteenth-century Pont Valgelas once connected the Cordeliers convent with the walled town. From the seventeenth century, paper mills shaped the town, with the Montgolfier and Canson families introducing technical innovations. Annonay is the birthplace of brothers Joseph and Étienne de Montgolfier. At Place des Cordeliers they publicly presented their hot-air balloon, opening a new chapter in aviation. A monument and heritage trail recall their legacy, old lanes, the former tanners’ quarter and remains of the town walls. Annonay brings together medieval craft, industrial ingenuity and balloon flight."
  },
  "es": {
    "locale": "es_ES",
    "region": "Auvernia-Ródano-Alpes",
    "country": "Francia",
    "title": "Annonay – la ciudad de los hermanos Montgolfier y del papel | Europe Explorer",
    "description": "Descubre Annonay, en Ardèche, ciudad natal de los hermanos Montgolfier y centro histórico de innovación papelera.",
    "kicker": "La ciudad donde despegaron los primeros globos aerostáticos",
    "lead": "Annonay reúne callejuelas medievales sobre la confluencia de los ríos Cance y Deûme, patrimonio industrial papelero y la historia de los hermanos Montgolfier.",
    "support": "El mapa te guía por Place des Cordeliers, el monumento a los Montgolfier, el puente Valgelas, las calles históricas y los lugares ligados a la fabricación de papel.",
    "cta": "Explorar Annonay en el mapa",
    "storyTitle": "De las papeleras a los comienzos del vuelo en globo",
    "factLabel": "¿Sabías que…?",
    "fact": "La demostración pública del globo de aire caliente de los hermanos Montgolfier tuvo lugar en Place des Cordeliers, en Annonay, en 1783.",
    "imageAlt": "Monumento a los hermanos Montgolfier en Annonay",
    "back": "Volver a Auvernia-Ródano-Alpes",
    "story": "Annonay se encuentra donde confluyen los ríos Cance y Deûme. En la Edad Media fue un centro del Haut-Vivarais; puentes y puertas unían sus calles empinadas. El puente Valgelas, del siglo XIII, comunicaba el convento de los Cordeliers con la ciudad amurallada. Desde el siglo XVII, las papeleras marcaron la ciudad y las familias Montgolfier y Canson introdujeron innovaciones técnicas. Annonay es la ciudad natal de Joseph y Étienne de Montgolfier. En la Place des Cordeliers presentaron públicamente su globo de aire caliente y abrieron un nuevo capítulo de la aviación. Un monumento y un recorrido patrimonial recuerdan su legado, las callejuelas, el antiguo barrio de curtidores y restos de las murallas. Annonay reúne artesanía medieval, ingenio industrial e historia de los globos."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Annonay – la ville des frères Montgolfier et du papier | Europe Explorer",
    "description": "Découvrez Annonay, en Ardèche, ville natale des frères Montgolfier et haut lieu de l’innovation papetière.",
    "kicker": "La ville où s’envolèrent les premiers ballons à air chaud",
    "lead": "Annonay associe ruelles médiévales au confluent de la Cance et de la Deûme, patrimoine industriel des papeteries et histoire des frères Montgolfier.",
    "support": "La carte vous conduit place des Cordeliers, au monument des Montgolfier, au pont Valgelas, dans les ruelles anciennes et vers les lieux de la tradition papetière.",
    "cta": "Explorer Annonay sur la carte",
    "storyTitle": "Des papeteries aux débuts de l’aérostation",
    "factLabel": "Le saviez-vous ?",
    "fact": "La démonstration publique du ballon à air chaud des frères Montgolfier eut lieu place des Cordeliers à Annonay en 1783.",
    "imageAlt": "Monument des frères Montgolfier à Annonay",
    "back": "Retour en Auvergne-Rhône-Alpes",
    "story": "Annonay se trouve au confluent de la Cance et de la Deûme. Au Moyen Âge, elle fut un centre du Haut-Vivarais ; ponts et portes reliaient ses ruelles en pente. Le pont Valgelas, construit au XIIIe siècle, reliait le couvent des Cordeliers à la ville fortifiée. À partir du XVIIe siècle, les papeteries marquèrent la ville ; les familles Montgolfier et Canson y introduisirent des innovations. Annonay est la ville natale de Joseph et Étienne de Montgolfier. Sur la place des Cordeliers, ils présentèrent leur ballon à air chaud, ouvrant un nouveau chapitre de l’aérostation. Un monument et un parcours rappellent leur héritage, les ruelles anciennes, l’ancien quartier des tanneurs et les vestiges des remparts. Annonay associe artisanat médiéval, invention industrielle et histoire des ballons."
  },
  "it": {
    "locale": "it_IT",
    "region": "Alvernia-Rodano-Alpi",
    "country": "Francia",
    "title": "Annonay – la città dei fratelli Montgolfier e della carta | Europe Explorer",
    "description": "Scopri Annonay, nell’Ardèche, città natale dei fratelli Montgolfier e storico centro di innovazione cartaria.",
    "kicker": "La città da cui si alzarono i primi palloni ad aria calda",
    "lead": "Annonay unisce vicoli medievali sopra la confluenza dei fiumi Cance e Deûme, patrimonio industriale cartario e la storia dei fratelli Montgolfier.",
    "support": "La mappa conduce a Place des Cordeliers, al monumento dei Montgolfier, al ponte Valgelas, alle strade storiche e ai luoghi della tradizione cartaria.",
    "cta": "Esplora Annonay sulla mappa",
    "storyTitle": "Dalle cartiere agli inizi del volo in mongolfiera",
    "factLabel": "Lo sapevi?",
    "fact": "La dimostrazione pubblica del pallone ad aria calda dei fratelli Montgolfier si svolse a Place des Cordeliers ad Annonay nel 1783.",
    "imageAlt": "Monumento ai fratelli Montgolfier ad Annonay",
    "back": "Torna in Alvernia-Rodano-Alpi",
    "story": "Annonay sorge alla confluenza dei fiumi Cance e Deûme. Nel Medioevo fu un centro dell’Haut-Vivarais; ponti e porte collegavano le sue strade ripide. Il ponte Valgelas, del XIII secolo, univa il convento dei Cordeliers alla città fortificata. Dal XVII secolo le cartiere segnarono la città; le famiglie Montgolfier e Canson vi introdussero innovazioni tecniche. Annonay è la città natale dei fratelli Joseph ed Étienne de Montgolfier. In Place des Cordeliers presentarono al pubblico il loro pallone ad aria calda, aprendo un nuovo capitolo dell’aviazione. Un monumento e un percorso storico ricordano la loro eredità, i vicoli antichi, l’ex quartiere dei conciatori e i resti delle fortificazioni. Annonay unisce artigianato medievale, ingegno industriale e storia dei primi aerostati."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankrijk",
    "title": "Annonay – de stad van de gebroeders Montgolfier en de papierindustrie | Europe Explorer",
    "description": "Ontdek Annonay in Ardèche, geboorteplaats van de gebroeders Montgolfier en een historisch centrum van papierinnovatie.",
    "kicker": "De stad waar de eerste heteluchtballonnen opstegen",
    "lead": "Annonay verenigt middeleeuwse straatjes boven de samenvloeiing van Cance en Deûme, industrieel papiererfgoed en het verhaal van de gebroeders Montgolfier.",
    "support": "De kaart leidt naar Place des Cordeliers, het monument voor de Montgolfiers, Pont Valgelas, historische straten en plekken uit de papiertraditie.",
    "cta": "Ontdek Annonay op de kaart",
    "storyTitle": "Van papiermolens naar het begin van de ballonvaart",
    "factLabel": "Wist je dat?",
    "fact": "De openbare demonstratie van de heteluchtballon van de gebroeders Montgolfier vond in 1783 plaats op Place des Cordeliers in Annonay.",
    "imageAlt": "Monument voor de gebroeders Montgolfier in Annonay",
    "back": "Terug naar Auvergne-Rhône-Alpes",
    "story": "Annonay ligt bij de samenvloeiing van Cance en Deûme. In de middeleeuwen was het een centrum van de Haut-Vivarais; bruggen en poorten verbonden de steile straten. De dertiende-eeuwse Pont Valgelas verbond ooit het Cordeliers-klooster met de ommuurde stad. Vanaf de zeventiende eeuw bepaalden papiermolens het stadsleven; de families Montgolfier en Canson voerden er technische vernieuwingen in. Annonay is de geboorteplaats van Joseph en Étienne de Montgolfier. Op Place des Cordeliers presenteerden zij hun heteluchtballon aan het publiek en openden een nieuw hoofdstuk in de luchtvaart. Een monument en erfgoedroute herinneren aan hun nalatenschap, straatjes, de voormalige leerlooierswijk en resten van de stadsmuren. Annonay verbindt middeleeuws vakmanschap, industriële vindingrijkheid en ballonvaart."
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
