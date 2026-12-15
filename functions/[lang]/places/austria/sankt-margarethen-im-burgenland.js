import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/sankt-margarethen-im-burgenland'
const DESTINATION_ID = 'at-sankt-margarethen-im-burgenland'
const CENTER = { lat: '47.802953', lon: '16.606156', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION_PATH = '/places/austria/burgenland'
const COUNTRY_PATH = '/places/austria'
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/St._Margarethen_Quarry%2C_20220425_0853_4933.jpg/1280px-St._Margarethen_Quarry_20220425_0853_4933.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:St._Margarethen_Quarry,_20220425_0853_4933.jpg',
  author: 'Jakub Hałun',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 1280,
  height: 854
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Burgenlandsko",
    "title": "Sankt Margarethen im Burgenland – lom, sochy a opera | Europe Explorer",
    "description": "Poznejte Sankt Margarethen im Burgenland: historický vápencový lom, mezinárodní sochařské sympozium a operní představení pod širým nebem.",
    "kicker": "Kamenolom, který se proměnil v přírodní divadelní scénu",
    "lead": "Světlé vápencové stěny Römersteinbruchu tvoří působivou kulisu pro sochaře i operu pod širým nebem. Právě zde se setkává řemeslo s uměním.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické centrum, farní kostel i areál slavného lomu.",
    "cta": "Prozkoumat Sankt Margarethen na mapě",
    "storyTitle": "Od kamene vídeňských staveb k opeře pod širým nebem",
    "factLabel": "Věděli jste?",
    "fact": "Mezinárodní sochařské sympozium se v místním lomu koná od roku 1959.",
    "imageAlt": "Vápencové stěny historického Römersteinbruchu v Sankt Margarethen.",
    "story": "Sankt Margarethen bylo poprvé písemně zaznamenáno roku 1232 pod jménem „Mayad“; označení „Sancta Margareta“ se objevuje od roku 1276. Městečko vyrostlo v krajině Ruster Hügelland, kde se po staletí těží světlý mušlový vápenec. Kámen ze zdejšího lomu se uplatnil při stavbě vídeňské Ringstraße i při obnově katedrály sv. Štěpána. Název Römersteinbruch sice odkazuje k Římanům, samotné římské těžbě však chybí spolehlivé doklady; doložená historie dobývání sahá nejpozději do 14. století. Od roku 1959 se v lomu setkávají sochaři z různých zemí, od roku 1961 se zde konají pašijové hry a od roku 1996 také operní festivaly pod širým nebem. Krajina lomu je součástí světového dědictví UNESCO Fertő/Neusiedler See. Sankt Margarethen tak spojuje řemeslo kameníků, současné umění a živou kulturní tradici."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Burgenland",
    "title": "Sankt Margarethen im Burgenland – Steinbruch und Oper | Europe Explorer",
    "description": "Entdecken Sie Sankt Margarethen im Burgenland mit dem historischen Kalksteinbruch, internationaler Bildhauerkunst und Oper unter freiem Himmel.",
    "kicker": "Ein Steinbruch wird zur natürlichen Theaterbühne",
    "lead": "Die hellen Kalksteinwände des Römersteinbruchs bilden eine eindrucksvolle Kulisse für Bildhauerei und Oper unter freiem Himmel.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte den historischen Ortskern, die Pfarrkirche und den berühmten Steinbruch.",
    "cta": "Sankt Margarethen auf der Karte entdecken",
    "storyTitle": "Vom Wiener Baustein zur Oper unter freiem Himmel",
    "factLabel": "Schon gewusst?",
    "fact": "Das internationale Bildhauersymposium findet hier seit 1959 statt.",
    "imageAlt": "Die hellen Kalksteinwände des Römersteinbruchs in Sankt Margarethen.",
    "story": "Sankt Margarethen wurde 1232 als „Mayad“ erwähnt; ab 1276 ist „Sancta Margareta“ belegt. Der Marktort liegt in den Ruster Hügeln, geprägt vom Abbau des hellen Leithakalks. Der Stein aus dem örtlichen Steinbruch wurde an der Wiener Ringstraße und bei Restaurierungen am Stephansdom verwendet. Trotz des Namens Römersteinbruch ist römischer Abbau nicht sicher belegt; die dokumentierte Gewinnung reicht zumindest bis ins 14. Jahrhundert zurück. Seit 1959 treffen sich hier Bildhauer aus vielen Ländern. Seit 1961 werden Passionsspiele aufgeführt, seit 1996 dient die Felskulisse auch als Bühne für Opern unter freiem Himmel. Die Landschaft gehört zum UNESCO-Welterbe Fertő/Neusiedler See. Sankt Margarethen verbindet Steinmetztradition, Kunst und Festspielkultur."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Sankt Margarethen im Burgenland – quarry, sculpture and opera | Europe Explorer",
    "description": "Explore Sankt Margarethen im Burgenland, home to a historic limestone quarry, international sculpture and open-air opera.",
    "kicker": "A historic quarry transformed into a natural stage",
    "lead": "The pale limestone walls of the Römersteinbruch create a striking setting for sculpture and open-air opera, where craft and performance meet.",
    "support": "Explore the historic centre, parish church and celebrated quarry on the Europe Explorer map.",
    "cta": "Explore Sankt Margarethen on the map",
    "storyTitle": "From Vienna’s building stone to opera beneath the open sky",
    "factLabel": "Did you know?",
    "fact": "An international sculptors’ symposium has been held here since 1959.",
    "imageAlt": "Pale limestone walls of the historic Römersteinbruch quarry in Sankt Margarethen.",
    "story": "Sankt Margarethen was recorded in 1232 as “Mayad”; “Sancta Margareta” appears from 1276. The market town lies in the Ruster Hills, shaped by quarrying pale Leitha limestone. Stone from the local quarry was used along Vienna’s Ringstrasse and in restoration work at St Stephen’s Cathedral. Despite its name, the Römersteinbruch is not securely documented as a Roman quarry; extraction is documented from at least the fourteenth century. Since 1959, sculptors from many countries have gathered here. Passion plays have been staged since 1961, and since 1996 the rock walls have formed a backdrop for open-air opera. The quarry landscape belongs to the Fertő/Neusiedler See UNESCO World Heritage property. Sankt Margarethen brings together stonecraft, sculpture and outdoor performance."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Sankt Margarethen im Burgenland – cantera, escultura y ópera | Europe Explorer",
    "description": "Descubre Sankt Margarethen im Burgenland y su histórica cantera de caliza, el simposio internacional de escultura y la ópera al aire libre.",
    "kicker": "Una cantera histórica convertida en escenario natural",
    "lead": "Las paredes claras de la Römersteinbruch forman un escenario extraordinario para la escultura y la ópera al aire libre.",
    "support": "Explora el centro histórico, la iglesia parroquial y la famosa cantera en el mapa de Europe Explorer.",
    "cta": "Explorar Sankt Margarethen en el mapa",
    "storyTitle": "De la piedra de Viena a la ópera al aire libre",
    "factLabel": "¿Sabías que…?",
    "fact": "Desde 1959 se celebra aquí un simposio internacional de escultores.",
    "imageAlt": "Las paredes de caliza clara de la histórica cantera Römersteinbruch en Sankt Margarethen.",
    "story": "Sankt Margarethen aparece en documentos de 1232 como «Mayad»; desde 1276 se conoce como «Sancta Margareta». Esta localidad se encuentra en las colinas de Rust, marcadas por la extracción de caliza clara de Leitha. La piedra local se utilizó en edificios de la Ringstrasse de Viena y en la restauración de la catedral de San Esteban. Aunque su nombre alude a los romanos, no hay pruebas de explotación romana; la extracción documentada se remonta al menos al siglo XIV. Desde 1959 se reúnen aquí escultores de numerosos países. La cantera acoge representaciones de la Pasión desde 1961 y, desde 1996, ópera al aire libre entre sus paredes de roca. El paisaje forma parte del Patrimonio Mundial de la UNESCO Fertő/Neusiedler See. Sankt Margarethen une el oficio de la piedra y la cultura escénica."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Burgenland",
    "title": "Sankt Margarethen im Burgenland – carrière, sculpture et opéra | Europe Explorer",
    "description": "Découvrez Sankt Margarethen im Burgenland, sa carrière historique de calcaire, ses sculpteurs internationaux et son opéra en plein air.",
    "kicker": "Une ancienne carrière devenue scène naturelle",
    "lead": "Les hautes parois claires de la Römersteinbruch offrent un décor saisissant à la sculpture et à l’opéra en plein air.",
    "support": "Explorez le centre historique, l’église paroissiale et la célèbre carrière sur la carte Europe Explorer.",
    "cta": "Explorer Sankt Margarethen sur la carte",
    "storyTitle": "De la pierre de Vienne à l’opéra en plein air",
    "factLabel": "Le saviez-vous ?",
    "fact": "Un symposium international de sculpture s’y tient depuis 1959.",
    "imageAlt": "Les parois de calcaire clair de la carrière historique Römersteinbruch à Sankt Margarethen.",
    "story": "Sankt Margarethen apparaît en 1232 sous le nom de « Mayad » ; « Sancta Margareta » est attesté dès 1276. La bourgade se situe dans les collines de Rust, marquées par l’extraction du calcaire clair de Leitha. La pierre locale a servi à des bâtiments de la Ringstrasse de Vienne et à la restauration de la cathédrale Saint-Étienne. Malgré son nom, la Römersteinbruch n’est pas attestée comme carrière romaine ; l’exploitation documentée remonte au moins au XIVe siècle. Depuis 1959, des sculpteurs de nombreux pays s’y retrouvent. La carrière accueille les jeux de la Passion depuis 1961 et, depuis 1996, des opéras en plein air au pied de ses parois. Ce paysage fait partie du patrimoine mondial de l’UNESCO Fertő/Neusiedler See. Sankt Margarethen associe pierre, sculpture et spectacles vivants."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Sankt Margarethen im Burgenland – cava, scultura e opera | Europe Explorer",
    "description": "Scopri Sankt Margarethen im Burgenland, la storica cava di calcare, la scultura internazionale e l’opera lirica all’aperto.",
    "kicker": "Una cava storica trasformata in teatro naturale",
    "lead": "Le chiare pareti calcaree del Römersteinbruch fanno da scenario suggestivo alla scultura e all’opera lirica all’aperto.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico, la chiesa parrocchiale e la celebre cava.",
    "cta": "Esplora Sankt Margarethen sulla mappa",
    "storyTitle": "Dalla pietra di Vienna all’opera sotto il cielo aperto",
    "factLabel": "Lo sapevi?",
    "fact": "Dal 1959 la cava ospita un simposio internazionale di scultori.",
    "imageAlt": "Le pareti di calcare chiaro della storica cava Römersteinbruch a Sankt Margarethen.",
    "story": "Sankt Margarethen è attestata nel 1232 come «Mayad»; dal 1276 compare «Sancta Margareta». Il borgo si trova nelle colline di Rust, segnate dall’estrazione del calcare chiaro di Leitha. La pietra locale è stata impiegata negli edifici della Ringstrasse di Vienna e nei restauri del Duomo di Santo Stefano. Nonostante il nome Römersteinbruch, non vi sono prove certe di estrazione romana; le testimonianze documentate risalgono almeno al XIV secolo. Dal 1959 la cava ospita incontri di scultori internazionali. Dal 1961 vi si rappresentano i drammi della Passione e dal 1996 le pareti rocciose fanno da scenario a opere liriche all’aperto. Il paesaggio appartiene al patrimonio mondiale UNESCO Fertő/Neusiedler See. Sankt Margarethen unisce tradizione della pietra, scultura e teatro."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Burgenland",
    "title": "Sankt Margarethen im Burgenland – steengroeve, beeldhouwkunst en opera | Europe Explorer",
    "description": "Ontdek Sankt Margarethen im Burgenland met de historische kalksteengroeve, internationale beeldhouwkunst en opera in de openlucht.",
    "kicker": "Een historische groeve als natuurlijk openluchttheater",
    "lead": "De lichte kalkstenen wanden van de Römersteinbruch vormen een indrukwekkend decor voor beeldhouwkunst en opera in de openlucht.",
    "support": "Ontdek het historische centrum, de parochiekerk en de beroemde groeve op de Europe Explorer-kaart.",
    "cta": "Ontdek Sankt Margarethen op de kaart",
    "storyTitle": "Van Weense bouwsteen tot opera in de openlucht",
    "factLabel": "Wist je dat?",
    "fact": "Sinds 1959 komen internationale beeldhouwers hier bijeen voor een symposium.",
    "imageAlt": "De lichte kalkstenen wanden van de historische Römersteinbruch in Sankt Margarethen.",
    "story": "Sankt Margarethen werd in 1232 vermeld als „Mayad”; vanaf 1276 verschijnt „Sancta Margareta”. Het stadje ligt in de heuvels van Rust, waar lichte Leithakalk wordt gewonnen. Steen uit de groeve werd gebruikt voor gebouwen aan de Weense Ringstrasse en bij restauratie van de Stephansdom. Ondanks de naam Römersteinbruch is Romeinse winning niet zeker aangetoond; de gedocumenteerde winning gaat minstens terug tot de veertiende eeuw. Sinds 1959 komen beeldhouwers uit verschillende landen hier samen. Sinds 1961 worden er passiespelen opgevoerd en sinds 1996 vormt het rotsdecor het toneel voor opera in de openlucht. Het landschap maakt deel uit van het UNESCO-werelderfgoed Fertő/Neusiedler See. Sankt Margarethen verbindt steenhouwersambacht, beeldhouwkunst en theater."
  }
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Sankt Margarethen im Burgenland</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Purbach am Neusiedler See', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Purbach am Neusiedler See', item: canonical }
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
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Sankt Margarethen im Burgenland</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="854" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
