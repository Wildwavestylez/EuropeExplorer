import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }
import destinationPhotoIndex from '../../../../data/geography/destination-photos.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/ebenfurth'
const DESTINATION_ID = 'at-ebenfurth'
const CENTER = { lat: '47.87588', lon: '16.36877', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/9/98/Ebenfurth_Schloss_pic_02.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Ebenfurth_Schloss_pic_02.jpg',
  author: 'Wolfgang Glock',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const REGION_PATH = '/places/austria/lower-austria'
const COUNTRY_PATH = '/places/austria'

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  cs: {
    locale: 'cs_AT', region: 'Dolní Rakousko', country: 'Rakousko',
    title: 'Ebenfurth – historické pohraniční město a vodní zámek | Europe Explorer',
    description: 'Objevte Ebenfurth na řece Leitha: středověké kořeny, vodní zámek s barokními freskami a příběh někdejší rakousko-uherské hranice.',
    kicker: 'Město na staré hranici, kterému dominuje vodní zámek',
    lead: 'Na břehu Leithy, někdejší hranice mezi Rakouskem a Uherskem, vyrostlo město s příběhem pevnosti, šlechtického sídla i železničního uzlu. Jeho nejvýraznější dominantou zůstává Schloss Ebenfurth.',
    support: 'Prozkoumejte zámek, historické centrum a říční okolí Ebenfurthu na mapě Europe Exploreru.',
    cta: 'Prozkoumat Ebenfurth na mapě',
    storyTitle: 'Na řece, která kdysi oddělovala dvě země',
    factLabel: 'Věděli jste?', fact: 'Ebenfurth je písemně doložen už roku 1160; v 19. století se stal také významným železničním bodem.',
    imageAlt: 'Renesančně a barokně přestavěný vodní zámek Schloss Ebenfurth v Dolním Rakousku.',
    story: 'Ebenfurth leží na Leithě, která po staletí tvořila hranici mezi rakouskými zeměmi a Uherskem. Osada je poprvé doložena roku 1160 a prameny z počátku 16. století ji označují jako město. Pottendorfové ve 13. století přestavěli zdejší hrad na opevněnou vodní pevnost. Dnešní zámek získal renesanční a barokní podobu; uvnitř se dochovaly fresky spojované s malířem Franzem Antonem Maulbertschem. Dějiny města však netvořila jen šlechta: působili zde maltézští rytíři a každodenní život dlouho určovalo zemědělství, mlynářství a řemesla. V 19. století se rozvíjel průmysl i železnice. Trať Raab-Ödenburg-Ebenfurter, otevřená roku 1879, posílila spojení směrem k Maďarsku. Dnes Ebenfurth spojuje paměť někdejší hranice s klidnou krajinou říčních niv.'
  },
  de: {
    locale: 'de_AT', region: 'Niederösterreich', country: 'Österreich',
    title: 'Ebenfurth – historische Grenzstadt und Wasserschloss | Europe Explorer',
    description: 'Entdecken Sie Ebenfurth an der Leitha: mittelalterliche Wurzeln, das historische Wasserschloss und die Geschichte der früheren Grenze zu Ungarn.',
    kicker: 'Eine Stadt an der alten Grenze mit einem Schloss im Zentrum',
    lead: 'An der Leitha, einst Grenze zwischen Österreich und Ungarn, entwickelte sich eine Stadt mit einer Geschichte aus Wehrbau, Adelssitz und Eisenbahn. Ihr markantestes Wahrzeichen ist bis heute Schloss Ebenfurth.',
    support: 'Entdecken Sie Schloss, historische Ortsmitte und die Flusslandschaft von Ebenfurth auf der Europe-Explorer-Karte.',
    cta: 'Ebenfurth auf der Karte entdecken',
    storyTitle: 'An einem Fluss, der einst zwei Länder trennte',
    factLabel: 'Schon gewusst?', fact: 'Ebenfurth ist bereits 1160 urkundlich belegt und wurde im 19. Jahrhundert zu einem wichtigen Eisenbahnknoten.',
    imageAlt: 'Das historisch umgestaltete Wasserschloss Ebenfurth in Niederösterreich.',
    story: 'Ebenfurth liegt an der Leitha, die jahrhundertelang die Grenze zu Ungarn bildete. Der Ort ist 1160 erstmals urkundlich erwähnt; Quellen des frühen 16. Jahrhunderts bezeichnen ihn als Stadt. Im 13. Jahrhundert bauten die Herren von Pottendorf die Burg zu einer befestigten Wasserburg aus. Das Schloss erhielt in Renaissance und Barock sein heutiges Gepräge; erhaltene Fresken werden Franz Anton Maulbertsch zugeschrieben. Neben dem Adel prägte der Malteserorden den Ort, während Landwirtschaft, Mühlen und Handwerk lange den Alltag bestimmten. Im 19. Jahrhundert wuchs die Industrie. Die 1879 eröffnete Raab-Ödenburg-Ebenfurter Eisenbahn stärkte die regionalen Verbindungen in Richtung Ungarn. Heute erinnern Schloss und Leithaauen an die frühere Grenzlage und verbinden Geschichte mit einer ruhigen Flusslandschaft.'
  },
  en: {
    locale: 'en_AT', region: 'Lower Austria', country: 'Austria',
    title: 'Ebenfurth – a historic border town and moated castle | Europe Explorer',
    description: 'Explore Ebenfurth on the Leitha: medieval origins, a restored moated castle and the story of a former Austrian-Hungarian border town.',
    kicker: 'A former frontier town shaped by its castle and river',
    lead: 'Beside the Leitha, once a boundary between Austria and Hungary, Ebenfurth grew around a fortified stronghold and later became a railway junction. Schloss Ebenfurth remains its defining landmark.',
    support: 'Explore the castle, historic centre and riverside setting of Ebenfurth on the Europe Explorer map.',
    cta: 'Explore Ebenfurth on the map',
    storyTitle: 'On a river that once divided two lands',
    factLabel: 'Did you know?', fact: 'Ebenfurth is documented as early as 1160 and became an important railway point in the nineteenth century.',
    imageAlt: 'The historic moated Schloss Ebenfurth, rebuilt during the Renaissance and Baroque periods.',
    story: 'Ebenfurth stands beside the Leitha, long a boundary between the Austrian lands and Hungary. First recorded in 1160, it appears as a town in sources from the early sixteenth century. In the thirteenth century, the Lords of Pottendorf developed its fortress into a moated stronghold. Schloss Ebenfurth gained its present character during the Renaissance and Baroque periods; its interiors preserve frescoes associated with Franz Anton Maulbertsch. The town’s story reaches beyond noble owners: the Order of Malta held influence here, while farming, mills and crafts shaped everyday life. Industry grew in the nineteenth century. The Raab-Ödenburg-Ebenfurter Railway, opened in 1879, strengthened connections towards Hungary. Today, the castle and the Leitha floodplain recall Ebenfurth’s former borderland role and give the town a distinctive riverside setting.'
  },
  es: {
    locale: 'es_AT', region: 'Baja Austria', country: 'Austria',
    title: 'Ebenfurth – ciudad fronteriza histórica y castillo de agua | Europe Explorer',
    description: 'Descubre Ebenfurth junto al Leitha: orígenes medievales, un castillo histórico y la memoria de la antigua frontera austrohúngara.',
    kicker: 'Una antigua ciudad fronteriza junto al río Leitha',
    lead: 'A orillas del Leitha, antigua frontera entre Austria y Hungría, Ebenfurth creció alrededor de una fortaleza y más tarde se convirtió en un nudo ferroviario. Schloss Ebenfurth sigue siendo su gran emblema.',
    support: 'Explora el castillo, el centro histórico y el paisaje fluvial de Ebenfurth en el mapa de Europe Explorer.',
    cta: 'Explorar Ebenfurth en el mapa',
    storyTitle: 'Junto a un río que separó dos territorios',
    factLabel: '¿Sabías que…?', fact: 'Ebenfurth aparece documentada en 1160 y adquirió importancia ferroviaria durante el siglo XIX.',
    imageAlt: 'El histórico castillo de agua Schloss Ebenfurth, reformado en época renacentista y barroca.',
    story: 'Ebenfurth se encuentra junto al río Leitha, que durante siglos marcó la frontera con Hungría. La localidad aparece por primera vez en un documento de 1160 y fuentes de comienzos del siglo XVI ya la describen como ciudad. En el siglo XIII, los señores de Pottendorf transformaron la fortaleza en un castillo de agua fortificado. El actual Schloss Ebenfurth adquirió su carácter durante el Renacimiento y el Barroco; en su interior se conservan frescos relacionados con Franz Anton Maulbertsch. La historia local va más allá de la nobleza: la Orden de Malta tuvo presencia aquí, mientras la agricultura, los molinos y los oficios marcaron la vida cotidiana. En el siglo XIX creció la industria y el ferrocarril Raab-Ödenburg-Ebenfurter, inaugurado en 1879, reforzó las conexiones hacia Hungría. Hoy, el castillo y las riberas del Leitha evocan el pasado fronterizo de Ebenfurth y su paisaje fluvial.'
  },
  fr: {
    locale: 'fr_AT', region: 'Basse-Autriche', country: 'Autriche',
    title: 'Ebenfurth – ancienne ville frontière et château d’eau | Europe Explorer',
    description: 'Découvrez Ebenfurth au bord de la Leitha : origines médiévales, château historique et mémoire de l’ancienne frontière austro-hongroise.',
    kicker: 'Une ancienne ville frontière dominée par son château',
    lead: 'Au bord de la Leitha, autrefois frontière entre l’Autriche et la Hongrie, Ebenfurth s’est développé autour d’une forteresse avant de devenir un carrefour ferroviaire. Le Schloss Ebenfurth en reste le symbole.',
    support: 'Explorez le château, le centre historique et les rives de la Leitha sur la carte Europe Explorer.',
    cta: 'Explorer Ebenfurth sur la carte',
    storyTitle: 'Sur une rivière qui séparait autrefois deux territoires',
    factLabel: 'Le saviez-vous ?', fact: 'Ebenfurth est attesté dès 1160 et devient un point ferroviaire important au XIXe siècle.',
    imageAlt: 'Le château d’eau historique de Schloss Ebenfurth, remanié à la Renaissance et à l’époque baroque.',
    story: 'Ebenfurth se trouve au bord de la Leitha, rivière qui marqua pendant des siècles la frontière avec la Hongrie. Le lieu est mentionné pour la première fois en 1160 et des sources du début du XVIe siècle le qualifient déjà de ville. Au XIIIe siècle, les seigneurs de Pottendorf transformèrent la forteresse en château fortifié entouré d’eau. Le Schloss Ebenfurth actuel a pris son caractère à la Renaissance et à l’époque baroque ; ses intérieurs conservent des fresques associées à Franz Anton Maulbertsch. L’histoire locale dépasse celle de la noblesse : l’ordre de Malte y exerça son influence, tandis que l’agriculture, les moulins et l’artisanat rythmaient la vie quotidienne. L’industrie se développa au XIXe siècle et le chemin de fer Raab-Ödenburg-Ebenfurter, ouvert en 1879, renforça les échanges vers la Hongrie. Aujourd’hui, le château et les rives de la Leitha rappellent le passé frontalier de la ville.'
  },
  it: {
    locale: 'it_AT', region: 'Bassa Austria', country: 'Austria',
    title: 'Ebenfurth – città storica di confine e castello d’acqua | Europe Explorer',
    description: 'Scopri Ebenfurth lungo la Leitha: origini medievali, il castello storico e la memoria dell’antico confine tra Austria e Ungheria.',
    kicker: 'Una città di confine segnata dal castello e dal fiume',
    lead: 'Sulle rive della Leitha, un tempo confine tra Austria e Ungheria, Ebenfurth crebbe attorno a una fortezza e divenne poi un nodo ferroviario. Schloss Ebenfurth resta il suo monumento più riconoscibile.',
    support: 'Esplora il castello, il centro storico e il paesaggio fluviale di Ebenfurth sulla mappa Europe Explorer.',
    cta: 'Esplora Ebenfurth sulla mappa',
    storyTitle: 'Lungo un fiume che un tempo divideva due terre',
    factLabel: 'Lo sapevi?', fact: 'Ebenfurth è documentata dal 1160 e nel XIX secolo divenne un importante punto ferroviario.',
    imageAlt: 'Lo storico castello d’acqua Schloss Ebenfurth, rinnovato tra Rinascimento e Barocco.',
    story: 'Ebenfurth sorge lungo la Leitha, un fiume che per secoli segnò il confine con l’Ungheria. La località è attestata per la prima volta nel 1160 e fonti dei primi anni del Cinquecento la definiscono già città. Nel XIII secolo i signori di Pottendorf trasformarono la fortezza in un castello d’acqua fortificato. L’attuale Schloss Ebenfurth acquisì il suo carattere tra Rinascimento e Barocco; all’interno conserva affreschi legati a Franz Anton Maulbertsch. La storia locale non riguarda soltanto la nobiltà: qui ebbe influenza l’Ordine di Malta, mentre agricoltura, mulini e artigianato segnarono a lungo la vita quotidiana. Nel XIX secolo crebbe l’industria e la ferrovia Raab-Ödenburg-Ebenfurter, aperta nel 1879, rafforzò i collegamenti verso l’Ungheria. Oggi il castello e le rive della Leitha ricordano il passato di città di confine.'
  },
  nl: {
    locale: 'nl_AT', region: 'Neder-Oostenrijk', country: 'Oostenrijk',
    title: 'Ebenfurth – historische grensstad en waterburcht | Europe Explorer',
    description: 'Ontdek Ebenfurth aan de Leitha: middeleeuwse wortels, een historisch waterkasteel en de geschiedenis van de vroegere grens met Hongarije.',
    kicker: 'Een voormalige grensstad aan de rivier de Leitha',
    lead: 'Aan de Leitha, ooit de grens tussen Oostenrijk en Hongarije, groeide Ebenfurth rond een vesting en later uit tot een spoorwegknooppunt. Schloss Ebenfurth is nog altijd het herkenningspunt van de stad.',
    support: 'Ontdek het kasteel, het historische centrum en het rivierlandschap van Ebenfurth op de kaart van Europe Explorer.',
    cta: 'Ontdek Ebenfurth op de kaart',
    storyTitle: 'Aan een rivier die ooit twee landen scheidde',
    factLabel: 'Wist je dat?', fact: 'Ebenfurth wordt al in 1160 vermeld en kreeg in de negentiende eeuw een belangrijke spoorwegfunctie.',
    imageAlt: 'Het historische waterkasteel Schloss Ebenfurth, verbouwd in renaissance- en barokstijl.',
    story: 'Ebenfurth ligt aan de Leitha, een rivier die eeuwenlang de grens met Hongarije markeerde. De plaats wordt voor het eerst vermeld in 1160 en bronnen uit het begin van de zestiende eeuw noemen haar al een stad. In de dertiende eeuw bouwden de heren van Pottendorf de vesting uit tot een versterkt waterkasteel. Schloss Ebenfurth kreeg zijn huidige karakter tijdens renaissance en barok; binnen zijn fresco’s bewaard gebleven die in verband worden gebracht met Franz Anton Maulbertsch. De geschiedenis draait niet alleen om de adel: de Orde van Malta had hier invloed, terwijl landbouw, molens en ambachten lang het dagelijks leven bepaalden. In de negentiende eeuw groeide de industrie en de Raab-Ödenburg-Ebenfurter spoorlijn, geopend in 1879, versterkte de verbindingen richting Hongarije. Vandaag herinneren het kasteel en de oevers van de Leitha aan het vroegere grenskarakter van Ebenfurth.'
  }
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Ebenfurth</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Ebenfurth', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Ebenfurth', item: canonical }
    ] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.related-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px;margin:22px 0}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:620px){.related-grid{grid-template-columns:1fr}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Ebenfurth</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="3008" height="2000" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
