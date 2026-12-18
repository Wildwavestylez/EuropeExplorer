import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/switzerland/augusta-raurica'
const DESTINATION_ID = 'ch-augusta-raurica'
const CENTER = { lat: '47.5320', lon: '7.7220', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/switzerland'
const REGION_PATH = '/places/switzerland/kanton-basel-landschaft'
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Augst_Augusta_Raurica.jpg?width=960',
  filePage: 'https://commons.wikimedia.org/wiki/File:Augst_Augusta_Raurica.jpg',
  author: 'Uwelino',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 960,
  height: 540
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
const LANGS = {
  cs: {
    locale: 'cs_CH', country: 'Švýcarsko', region: 'Basel-Landschaft',
    title: 'Augusta Raurica – římské město u Basileje | Europe Explorer',
    description: 'Objevte Augusta Raurica u Augstu: římské divadlo, amfiteátr, muzeum a archeologické stopy města na břehu Rýna.',
    kicker: 'Římské město, které znovu vystoupilo z minulosti',
    lead: 'Na okraji dnešního Augstu leží Augusta Raurica, rozsáhlé archeologické místo, kde se římské divadlo, amfiteátr a zbytky dávného města setkávají s krajinou údolí Rýna.',
    support: 'Prozkoumejte na mapě Europe Exploreru římské divadlo, amfiteátr, muzeum i další historická místa v okolí.',
    cta: 'Prozkoumat na mapě', storyTitle: 'Každodenní život římského města pod dnešní krajinou',
    imageAlt: 'Římský amfiteátr Augusta Raurica v Augstu ve švýcarském kantonu Basel-Landschaft',
    factLabel: 'Věděli jste?', fact: 'Dochované římské divadlo patří k nejlépe zachovaným antickým divadlům severně od Alp.',
    back: 'Zpět na průvodce Švýcarskem',
    story: 'Augusta Raurica připomíná dobu, kdy se severní okraj římského světa proměnil v živé městské centrum. Osada vznikla poblíž dnešního Augstu a postupně získala fórum, chrámy, lázně, obytné domy i veřejné stavby, které sloužily tisícům obyvatel regionu. Nejvýraznější stopou je římské divadlo, jehož stupňovitá hlediště a monumentální scéna znovu ukazují měřítko antického města. Bylo několikrát přestavováno a v pozdějších obdobích sloužilo také jako místo setkávání a slavností. Na jihozápadním okraji leží samostatný amfiteátr, kde se konala veřejná představení. Archeologický areál není jen souborem ruin: muzeum vystavuje nálezy každodenního života a římský dům přibližuje bydlení bohatší rodiny. Mezi jednotlivými památkami se dnes prochází otevřenou krajinou, v níž se dávné městské struktury postupně odhalují. Augusta Raurica tak spojuje živou archeologii, kulturní dědictví a klidný výlet nedaleko Basileje.',
  },
  de: {
    locale: 'de_CH', country: 'Schweiz', region: 'Basel-Landschaft',
    title: 'Augusta Raurica – römische Stadt bei Basel entdecken | Europe Explorer',
    description: 'Entdecke Augusta Raurica bei Augst mit römischem Theater, Amphitheater, Museum und archäologischen Spuren einer Stadt am Rhein.',
    kicker: 'Eine Römerstadt, die aus der Vergangenheit wieder sichtbar wird',
    lead: 'Am Rand des heutigen Augst liegt Augusta Raurica: eine weitläufige archäologische Stätte, in der Theater, Amphitheater und Reste der antiken Stadt auf die Landschaft des Rheintals treffen.',
    support: 'Erkunde auf der Europe-Explorer-Karte das römische Theater, das Amphitheater, das Museum und weitere historische Orte.',
    cta: 'Auf der Karte erkunden', storyTitle: 'Das römische Stadtleben unter der heutigen Landschaft',
    imageAlt: 'Römisches Amphitheater von Augusta Raurica in Augst im Kanton Basel-Landschaft',
    factLabel: 'Schon gewusst?', fact: 'Das erhaltene römische Theater zählt zu den am besten bewahrten antiken Theatern nördlich der Alpen.',
    back: 'Zurück zum Schweiz-Reiseführer',
    story: 'Augusta Raurica erinnert an eine Zeit, in der sich am nördlichen Rand der römischen Welt ein lebendiges städtisches Zentrum entwickelte. Die Siedlung nahe dem heutigen Augst erhielt nach und nach ein Forum, Tempel, Thermen, Wohnhäuser und öffentliche Bauten, die Tausenden Menschen in der Region dienten. Besonders eindrucksvoll ist das römische Theater: Seine Sitzreihen und die monumentale Bühnenanlage lassen die Dimensionen der antiken Stadt wieder erkennen. Das Gebäude wurde mehrfach umgestaltet und diente in späteren Jahrhunderten auch als Ort für Versammlungen und Festlichkeiten. Am südwestlichen Stadtrand liegt das eigenständige Amphitheater, in dem öffentliche Veranstaltungen stattfanden. Der archäologische Park besteht nicht nur aus Ruinen: Im Museum erzählen Fundstücke vom Alltag, während das rekonstruierte römische Haus das Wohnen einer wohlhabenden Familie veranschaulicht. Zwischen den Sehenswürdigkeiten führt der Weg heute durch eine offene Landschaft, in der alte Stadtstrukturen nach und nach sichtbar werden. Augusta Raurica verbindet so lebendige Archäologie, Kulturerbe und einen ruhigen Ausflug unweit von Basel.',
  },
  en: {
    locale: 'en_CH', country: 'Switzerland', region: 'Basel-Landschaft',
    title: 'Augusta Raurica – explore the Roman city near Basel | Europe Explorer',
    description: 'Discover Augusta Raurica near Augst, with its Roman theatre, amphitheatre, museum and archaeological remains beside the Rhine.',
    kicker: 'A Roman city emerging again from the past',
    lead: 'At the edge of modern Augst lies Augusta Raurica, an expansive archaeological site where a Roman theatre, amphitheatre and traces of an ancient town meet the Rhine valley landscape.',
    support: 'Explore the Roman theatre, amphitheatre, museum and other historic sites around Augusta Raurica on the Europe Explorer map.',
    cta: 'Explore on the map', storyTitle: 'Roman urban life beneath today’s landscape',
    imageAlt: 'Roman amphitheatre at Augusta Raurica in Augst, Basel-Landschaft, Switzerland',
    factLabel: 'Did you know?', fact: 'The surviving Roman theatre is among the best-preserved ancient theatres north of the Alps.',
    back: 'Back to the Switzerland guide',
    story: 'Augusta Raurica recalls a time when the northern edge of the Roman world developed into a thriving urban centre. Founded near present-day Augst, the settlement gradually gained a forum, temples, baths, homes and public buildings serving thousands of people across the region. Its most striking surviving feature is the Roman theatre, where tiered seating and a monumental stage reveal the scale of the ancient town. The building was altered several times and later became a setting for gatherings, festivals and political meetings. A separate amphitheatre stood on the south-western edge, hosting public spectacles. The archaeological site is more than a collection of ruins: the museum presents objects from everyday life, while the Roman house offers a glimpse into the home of a prosperous family. Walking between the remains today means crossing an open landscape where the old urban layout gradually comes into view. Augusta Raurica brings archaeology, cultural heritage and a peaceful day out together just a short distance from Basel.',
  },
  es: {
    locale: 'es_CH', country: 'Suiza', region: 'Basel-Landschaft',
    title: 'Augusta Raurica – descubre la ciudad romana cerca de Basilea | Europe Explorer',
    description: 'Descubre Augusta Raurica, junto a Augst, con su teatro romano, anfiteatro, museo y vestigios arqueológicos junto al Rin.',
    kicker: 'Una ciudad romana que vuelve a emerger del pasado',
    lead: 'En las afueras de la actual Augst se encuentra Augusta Raurica, un extenso yacimiento arqueológico donde el teatro romano, el anfiteatro y los restos de la ciudad antigua se integran en el paisaje del Rin.',
    support: 'Explora en el mapa de Europe Explorer el teatro romano, el anfiteatro, el museo y otros lugares históricos de la zona.',
    cta: 'Explorar en el mapa', storyTitle: 'La vida urbana romana bajo el paisaje actual',
    imageAlt: 'Anfiteatro romano de Augusta Raurica en Augst, cantón de Basel-Landschaft, Suiza',
    factLabel: '¿Sabías que…?', fact: 'El teatro romano conservado es uno de los mejor preservados de la Antigüedad al norte de los Alpes.',
    back: 'Volver a la guía de Suiza',
    story: 'Augusta Raurica evoca una época en la que el límite septentrional del mundo romano se convirtió en un animado centro urbano. El asentamiento, cerca de la actual Augst, fue incorporando un foro, templos, termas, viviendas y edificios públicos que servían a miles de personas de la región. Su vestigio más impresionante es el teatro romano: las gradas y la monumental escena permiten imaginar la escala de la ciudad antigua. El edificio sufrió varias transformaciones y, en épocas posteriores, también acogió reuniones y celebraciones. En el extremo suroeste se encontraba un anfiteatro independiente destinado a espectáculos públicos. El parque arqueológico no es solo un conjunto de ruinas: el museo muestra objetos de la vida cotidiana y la casa romana recrea el hogar de una familia acomodada. Hoy, los caminos entre los restos atraviesan un paisaje abierto donde las estructuras urbanas antiguas aparecen poco a poco. Augusta Raurica reúne arqueología viva, patrimonio cultural y una excursión tranquila a poca distancia de Basilea.',
  },
  fr: {
    locale: 'fr_CH', country: 'Suisse', region: 'Bâle-Campagne',
    title: 'Augusta Raurica – la cité romaine près de Bâle | Europe Explorer',
    description: 'Découvrez Augusta Raurica près d’Augst, son théâtre romain, son amphithéâtre, son musée et les vestiges archéologiques au bord du Rhin.',
    kicker: 'Une cité romaine qui ressurgit du passé',
    lead: 'Aux abords de l’Augst actuelle se trouve Augusta Raurica, un vaste site archéologique où théâtre romain, amphithéâtre et vestiges de la ville antique s’inscrivent dans le paysage rhénan.',
    support: 'Explorez sur la carte Europe Explorer le théâtre romain, l’amphithéâtre, le musée et les autres sites historiques des environs.',
    cta: 'Explorer sur la carte', storyTitle: 'La vie urbaine romaine sous le paysage d’aujourd’hui',
    imageAlt: 'Amphithéâtre romain d’Augusta Raurica à Augst, dans le canton de Bâle-Campagne',
    factLabel: 'Le saviez-vous ?', fact: 'Le théâtre romain conservé est l’un des mieux préservés de l’Antiquité au nord des Alpes.',
    back: 'Retour au guide de la Suisse',
    story: 'Augusta Raurica évoque l’époque où la limite septentrionale du monde romain devint un centre urbain animé. Fondée près de l’Augst actuelle, la ville s’est progressivement dotée d’un forum, de temples, de thermes, de maisons et de bâtiments publics au service de milliers d’habitants de la région. Son vestige le plus spectaculaire est le théâtre romain : les gradins et la scène monumentale donnent une idée de l’ampleur de la cité antique. Le bâtiment fut remanié à plusieurs reprises et accueillit plus tard des réunions, des fêtes et des rassemblements politiques. Un amphithéâtre distinct se trouvait à la périphérie sud-ouest pour les spectacles publics. Le site archéologique ne se résume pas à des ruines : le musée présente des objets de la vie quotidienne et la maison romaine fait découvrir l’habitat d’une famille aisée. Aujourd’hui, les chemins entre les vestiges traversent un paysage ouvert où l’ancien plan urbain se révèle peu à peu. Augusta Raurica associe archéologie vivante, patrimoine culturel et promenade paisible à quelques kilomètres de Bâle.',
  },
  it: {
    locale: 'it_CH', country: 'Svizzera', region: 'Basilea Campagna',
    title: 'Augusta Raurica – la città romana vicino a Basilea | Europe Explorer',
    description: 'Scopri Augusta Raurica presso Augst, con il teatro romano, l’anfiteatro, il museo e le tracce archeologiche lungo il Reno.',
    kicker: 'Una città romana che riaffiora dal passato',
    lead: 'Ai margini dell’attuale Augst si trova Augusta Raurica, un vasto sito archeologico dove teatro romano, anfiteatro e resti dell’antica città incontrano il paesaggio della valle del Reno.',
    support: 'Esplora sulla mappa Europe Explorer il teatro romano, l’anfiteatro, il museo e gli altri luoghi storici della zona.',
    cta: 'Esplora sulla mappa', storyTitle: 'La vita urbana romana sotto il paesaggio di oggi',
    imageAlt: 'Anfiteatro romano di Augusta Raurica ad Augst, nel cantone svizzero di Basilea Campagna',
    factLabel: 'Lo sapevi?', fact: 'Il teatro romano conservato è tra i meglio preservati dell’antichità a nord delle Alpi.',
    back: 'Torna alla guida della Svizzera',
    story: 'Augusta Raurica ricorda il periodo in cui il confine settentrionale del mondo romano divenne un vivace centro urbano. Fondata vicino all’attuale Augst, la città si dotò gradualmente di foro, templi, terme, abitazioni ed edifici pubblici al servizio di migliaia di persone della regione. La testimonianza più impressionante è il teatro romano: le gradinate e la scena monumentale restituiscono le dimensioni della città antica. L’edificio fu modificato più volte e, in epoche successive, ospitò anche incontri, feste e riunioni politiche. Un anfiteatro separato sorgeva sul margine sud-occidentale per gli spettacoli pubblici. Il parco archeologico non è soltanto un insieme di rovine: il museo espone oggetti della vita quotidiana e la casa romana mostra l’abitazione di una famiglia benestante. Oggi i sentieri tra i resti attraversano un paesaggio aperto, dove l’antica struttura urbana emerge gradualmente. Augusta Raurica unisce archeologia viva, patrimonio culturale e una passeggiata tranquilla a poca distanza da Basilea.',
  },
  nl: {
    locale: 'nl_CH', country: 'Zwitserland', region: 'Basel-Landschaft',
    title: 'Augusta Raurica – ontdek de Romeinse stad bij Basel | Europe Explorer',
    description: 'Ontdek Augusta Raurica bij Augst met het Romeinse theater, amfitheater, museum en archeologische resten aan de Rijn.',
    kicker: 'Een Romeinse stad die opnieuw uit het verleden oprijst',
    lead: 'Aan de rand van het huidige Augst ligt Augusta Raurica, een uitgestrekt archeologisch gebied waar een Romeins theater, amfitheater en resten van de oude stad samenkomen in het Rijndal.',
    support: 'Verken op de Europe Explorer-kaart het Romeinse theater, het amfitheater, het museum en andere historische plekken in de omgeving.',
    cta: 'Verkennen op de kaart', storyTitle: 'Romeins stadsleven onder het landschap van nu',
    imageAlt: 'Romeins amfitheater van Augusta Raurica in Augst, kanton Basel-Landschaft, Zwitserland',
    factLabel: 'Wist je dat?', fact: 'Het bewaard gebleven Romeinse theater is een van de best bewaarde antieke theaters ten noorden van de Alpen.',
    back: 'Terug naar de Zwitserlandgids',
    story: 'Augusta Raurica herinnert aan de tijd waarin de noordelijke rand van de Romeinse wereld uitgroeide tot een levendig stedelijk centrum. De nederzetting bij het huidige Augst kreeg geleidelijk een forum, tempels, badhuizen, woningen en openbare gebouwen voor duizenden mensen uit de regio. Het meest indrukwekkende overblijfsel is het Romeinse theater: de zitrijen en monumentale toneelbouw laten de omvang van de oude stad zien. Het gebouw werd meerdere keren aangepast en diende later ook als plaats voor bijeenkomsten, feesten en politieke vergaderingen. Aan de zuidwestelijke rand lag een afzonderlijk amfitheater voor openbare spektakels. Het archeologische terrein bestaat uit meer dan ruïnes: het museum toont voorwerpen uit het dagelijks leven en het Romeinse huis laat zien hoe een welgestelde familie woonde. Tegenwoordig lopen paden tussen de resten door een open landschap waar de oude stadsstructuur langzaam zichtbaar wordt. Augusta Raurica combineert levende archeologie, cultureel erfgoed en een rustige uitstap vlak bij Basel.',
  }
}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'CH',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const breadcrumb='<nav aria-label="Breadcrumb" class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+escapeHtml(t.country)+'</a><span aria-hidden="true">›</span><a href="/'+lang+REGION_PATH+'">'+escapeHtml(t.region)+'</a><span aria-hidden="true">›</span><span aria-current="page">Augusta Raurica</span></nav>'
 const jsonLd=[{'@context':'https://schema.org','@type':'TouristAttraction',name:'Augusta Raurica',containedInPlace:{'@type':'AdministrativeArea',name:'Augst, Basel-Landschaft, Switzerland'},description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:47.5320,longitude:7.7220}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Augusta Raurica',item:canonical}]}]
 const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
 const html=`<!doctype html><html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:26px 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Augusta Raurica</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="540" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
