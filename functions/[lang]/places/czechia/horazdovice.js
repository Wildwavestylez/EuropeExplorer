import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/horazdovice'
const CENTER = { lat: '49.32124', lon: '13.70044', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Hora%C5%BE%C4%8Fovice%2C_2024_%2815%29.jpg/1280px-Hora%C5%BE%C4%8Fovice%2C_2024_%2815%29.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Hora%C5%BE%C4%8Fovice,_2024_(15).jpg',
  author: 'Draceane',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const REGION = { cs:'Západní Čechy', de:'Westböhmen', en:'West Bohemia', es:'Bohemia Occidental', fr:'Bohême occidentale', it:'Boemia occidentale', nl:'West-Bohemen' }
const COUNTRY = { cs:'Česko', de:'Tschechien', en:'Czechia', es:'Chequia', fr:'Tchéquie', it:'Cechia', nl:'Tsjechië' }

const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Horažďovice – zámek, perlorodky a příběh Otavy | Europe Explorer",
    "description": "Poznejte Horažďovice na Otavě: historické centrum, zámek s městským muzeem i příběh někdejšího chovu říčních perlorodek.",
    "kicker": "Město na Otavě, kde se chovaly říční perly",
    "lead": "Horažďovice spojují středověké městské jádro, zámek s bohatou historií a nečekaný příběh perlorodek, které kdysi žily v Otavě.",
    "support": "Otevřete mapu a prozkoumejte zámek, historické centrum i další místa v okolí.",
    "cta": "Prozkoumat Horažďovice na mapě",
    "storyTitle": "Od obchodní osady k městu perel na Otavě",
    "story": "Horažďovice leží na staré obchodní cestě pod hradem Prácheň, jehož opevněné hradiště vzniklo už v 10. století. Osada na břehu Otavy získala roku 1292 městská práva od krále Václava II. a stala se významným sídlem Prácheňska. Roku 1478 převzal město Půta Švihovský z Rýzmberka, který se podílel na rozvoji zdejšího panství. Třicetiletá válka přinesla požáry a drancování; v 17. století pak Šternberkové obnovili poničený zámek. Dnes v něm sídlí městské muzeum s expozicemi o regionálních dějinách, řemeslech, minerálech a zlatu. Neobvyklou kapitolu vypráví Otava: v 19. století zde Rummerskirchové založili umělý chov perlorodek, který připomíná někdejší pověst řeky jako místa říčních perel. Historické centrum doplňuje gotický kostel sv. Petra a Pavla, zbytky hradeb a Červená brána.",
    "factLabel": "Věděli jste?",
    "fact": "Podle městské historie se umělého chovu perlorodek na Otavě účastnil i císař František I.",
    "imageAlt": "Kostel sv. Petra a Pavla na Mírovém náměstí v Horažďovicích",
    "photoCreditLabel": "Foto:",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Horažďovice – Schloss, Flussperlen und die Geschichte der Otava | Europe Explorer",
    "description": "Entdecken Sie Horažďovice an der Otava: historisches Zentrum, Schlossmuseum und die ungewöhnliche Geschichte der Flussperlmuschelzucht.",
    "kicker": "Eine Stadt an der Otava mit einer Geschichte voller Flussperlen",
    "lead": "Horažďovice verbindet ein mittelalterliches Stadtzentrum, ein geschichtsträchtiges Schloss und die ungewöhnliche Geschichte der Perlenzucht in der Otava.",
    "support": "Entdecken Sie das Schloss, die historische Altstadt und weitere Orte der Umgebung auf der Europe-Explorer-Karte.",
    "cta": "Horažďovice auf der Karte entdecken",
    "storyTitle": "Vom Handelsort zur Stadt der Flussperlen",
    "story": "Horažďovice entstand an einer Straße unterhalb der Burg Prácheň, deren Siedlung im 10. Jahrhundert belegt ist. Der Ort an der Otava erhielt 1292 von König Wenzel II. Stadtrechte und wurde zu einem wichtigen Zentrum in Prácheňsko. 1478 wurde Půta Švihovský von Rýzmberk Besitzer der Stadt. Der Dreißigjährige Krieg brachte Zerstörung; im 17. Jahrhundert erneuerten die Sternbergs das Schloss. Heute beherbergt es das Stadtmuseum mit Ausstellungen zu Geschichte, Handwerk, Mineralien und Gold. Eine besondere Geschichte erzählt die Otava: Im 19. Jahrhundert gründete die Familie Rummerskirch hier eine Zucht von Flussperlmuscheln. Sie erinnert an den einstigen Ruf des Flusses für seine Perlen. Zum historischen Zentrum gehören die gotische Peter-und-Paul-Kirche, Reste der Stadtmauer und das Rote Tor.",
    "factLabel": "Schon gewusst?",
    "fact": "Laut Stadtgeschichte beteiligte sich sogar Kaiser Franz I. an der künstlichen Flussperlmuschelzucht an der Otava.",
    "imageAlt": "Die Kirche St. Peter und Paul am Mírové-Platz in Horažďovice",
    "photoCreditLabel": "Foto:",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_GB",
    "title": "Horažďovice – a riverside château and the story of pearls | Europe Explorer",
    "description": "Explore Horažďovice on the Otava: its historic centre, château museum and the remarkable story of freshwater pearl farming.",
    "kicker": "An Otava town with a surprising river-pearl story",
    "lead": "Horažďovice brings together a medieval town centre, a historic château and the unexpected story of pearl mussels once cultivated in the Otava.",
    "support": "Explore the château, historic streets and nearby places on the Europe Explorer map.",
    "cta": "Explore Horažďovice on the map",
    "storyTitle": "From a medieval trading settlement to a town of river pearls",
    "story": "Horažďovice grew along a trade route beneath Prácheň Castle, whose settlement dates to the tenth century. The riverside town received privileges from King Wenceslas II in 1292 and became an important town in the historic region of Prácheňsko. In 1478, Půta Švihovský of Rýzmberk became its owner. The Thirty Years’ War brought fires and looting; in the seventeenth century, the Sternbergs rebuilt the château. Today it houses the town museum, with exhibitions on history, crafts, minerals and gold. The Otava adds an unusual chapter: in the nineteenth century, the Rummerskirch family established a freshwater pearl mussel farm here, recalling the river’s former reputation for pearls. The centre also features the Gothic Church of Saints Peter and Paul, remnants of the town walls and the Red Gate.",
    "factLabel": "Did you know?",
    "fact": "According to the town’s history, Emperor Francis I even took part in the artificial pearl mussel farm on the Otava.",
    "imageAlt": "The Church of Saints Peter and Paul on Mírové Square in Horažďovice",
    "photoCreditLabel": "Photo:",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Horažďovice – castillo, perlas fluviales e historia del Otava | Europe Explorer",
    "description": "Descubre Horažďovice, junto al Otava: su centro histórico, el museo del castillo y la curiosa historia de las perlas de río.",
    "kicker": "Una ciudad del Otava con una sorprendente historia de perlas",
    "lead": "Horažďovice reúne un núcleo medieval, un castillo histórico y la singular historia de las náyades perlíferas que se criaban en el Otava.",
    "support": "Explora el castillo, las calles históricas y otros lugares cercanos en el mapa de Europe Explorer.",
    "cta": "Explorar Horažďovice en el mapa",
    "storyTitle": "De enclave comercial medieval a ciudad de perlas fluviales",
    "story": "Horažďovice creció junto a una ruta comercial, bajo el castillo de Prácheň, cuyo asentamiento fortificado se remonta al siglo X. La población junto al Otava recibió derechos de ciudad del rey Wenceslao II en 1292 y se convirtió en centro de la región de Prácheň. En 1478, Půta Švihovský de Rýzmberk pasó a ser su señor. La guerra de los Treinta Años trajo incendios y saqueos; en el siglo XVII, los Šternberk reconstruyeron el castillo. Hoy alberga el museo municipal, con exposiciones sobre historia regional, artesanía, minerales y oro. En el siglo XIX, la familia Rummerskirch creó junto al Otava un criadero de náyades perlíferas, recuerdo de la antigua fama del río por sus perlas. El centro conserva la iglesia gótica de San Pedro y San Pablo, restos de las murallas y la Puerta Roja.",
    "factLabel": "¿Sabías que…?",
    "fact": "Según la historia municipal, el emperador Francisco I también participó en la cría artificial de náyades perlíferas en el Otava.",
    "imageAlt": "La iglesia de San Pedro y San Pablo en la plaza Mírové de Horažďovice",
    "photoCreditLabel": "Foto:",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Horažďovice – château, perles de rivière et histoire de l’Otava | Europe Explorer",
    "description": "Découvrez Horažďovice sur l’Otava : son centre historique, le musée du château et l’histoire étonnante des perles d’eau douce.",
    "kicker": "Une ville de l’Otava au passé perlier inattendu",
    "lead": "Horažďovice réunit un centre médiéval, un château chargé d’histoire et le récit insolite de l’élevage de moules perlières dans l’Otava.",
    "support": "Explorez le château, les rues historiques et les environs sur la carte Europe Explorer.",
    "cta": "Explorer Horažďovice sur la carte",
    "storyTitle": "D’un bourg marchand médiéval à la ville des perles de l’Otava",
    "story": "Horažďovice s’est développée sur une route commerciale, au pied du château de Prácheň, dont l’habitat fortifié remonte au Xe siècle. Le bourg sur l’Otava reçut ses privilèges du roi Venceslas II en 1292 et devint un centre de la région de Prácheň. En 1478, Půta Švihovský de Rýzmberk en devint propriétaire. La guerre de Trente Ans apporta incendies et pillages ; au XVIIe siècle, les Šternberk restaurèrent le château. Il accueille aujourd’hui le musée municipal, consacré à l’histoire régionale, aux métiers, aux minéraux et à l’or. Au XIXe siècle, la famille Rummerskirch créa sur l’Otava un élevage de moules perlières, rappelant la réputation de la rivière pour ses perles. Le centre conserve l’église gothique Saints-Pierre-et-Paul, des vestiges des remparts et la Porte Rouge.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Selon l’histoire municipale, l’empereur François Ier participa lui aussi à l’élevage artificiel de moules perlières sur l’Otava.",
    "imageAlt": "L’église Saints-Pierre-et-Paul sur la place Mírové à Horažďovice",
    "photoCreditLabel": "Photo :",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Horažďovice – castello, perle di fiume e storia dell’Otava | Europe Explorer",
    "description": "Scopri Horažďovice sull’Otava: il centro storico, il museo nel castello e la curiosa storia delle perle d’acqua dolce.",
    "kicker": "Una città sull’Otava con una sorprendente storia di perle",
    "lead": "Horažďovice unisce un centro medievale, un castello ricco di storia e il racconto insolito dell’allevamento di mitili perliferi nell’Otava.",
    "support": "Esplora il castello, le vie storiche e i luoghi vicini sulla mappa di Europe Explorer.",
    "cta": "Esplora Horažďovice sulla mappa",
    "storyTitle": "Da borgo commerciale medievale a città delle perle di fiume",
    "story": "Horažďovice nacque lungo una via commerciale, ai piedi del castello di Prácheň, il cui insediamento fortificato risale al X secolo. Il borgo sull’Otava ottenne i privilegi cittadini dal re Venceslao II nel 1292 e divenne un centro della regione di Prácheň. Nel 1478 Půta Švihovský di Rýzmberk ne divenne proprietario. La guerra dei Trent’anni portò incendi e saccheggi; nel XVII secolo gli Šternberk ricostruirono il castello. Oggi ospita il museo civico, con mostre sulla storia locale, i mestieri, i minerali e l’oro. Nel XIX secolo la famiglia Rummerskirch fondò sull’Otava un allevamento di mitili perliferi, memoria dell’antica fama del fiume per le sue perle. Il centro conserva la chiesa gotica dei Santi Pietro e Paolo, tratti delle mura e la Porta Rossa.",
    "factLabel": "Lo sapevi?",
    "fact": "Secondo la storia cittadina, anche l’imperatore Francesco I partecipò all’allevamento artificiale di mitili perliferi sull’Otava.",
    "imageAlt": "La chiesa dei Santi Pietro e Paolo sulla piazza Mírové a Horažďovice",
    "photoCreditLabel": "Foto:",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Horažďovice – kasteel, rivierparels en het verhaal van de Otava | Europe Explorer",
    "description": "Ontdek Horažďovice aan de Otava: het historische centrum, het kasteelmuseum en het bijzondere verhaal van zoetwaterparels.",
    "kicker": "Een stad aan de Otava met een verrassend parelverhaal",
    "lead": "Horažďovice combineert een middeleeuws centrum, een kasteel vol geschiedenis en het bijzondere verhaal van parelmosselen die ooit in de Otava werden gekweekt.",
    "support": "Verken het kasteel, de historische straten en plekken in de omgeving op de kaart van Europe Explorer.",
    "cta": "Ontdek Horažďovice op de kaart",
    "storyTitle": "Van middeleeuwse handelsplaats tot stad van rivierparels",
    "story": "Horažďovice groeide aan een handelsroute onder het kasteel van Prácheň, waarvan de nederzetting teruggaat tot de tiende eeuw. De plaats aan de Otava kreeg in 1292 stadsrechten van koning Wenceslaus II en werd een streekcentrum. In 1478 werd Půta Švihovský van Rýzmberk eigenaar. De Dertigjarige Oorlog bracht branden en plunderingen; in de zeventiende eeuw liet de familie Šternberk het kasteel herbouwen. Nu is er het stadsmuseum gevestigd, met tentoonstellingen over geschiedenis, ambachten, mineralen en goud. In de negentiende eeuw begon de familie Rummerskirch aan de Otava een kweek van zoetwaterparelmosselen, als herinnering aan de vroegere faam van de rivier om haar parels. Het centrum heeft de gotische kerk van Petrus en Paulus, resten van de stadsmuur en de Rode Poort.",
    "factLabel": "Wist je dat?",
    "fact": "Volgens de stadsgeschiedenis nam zelfs keizer Frans I deel aan de kunstmatige kweek van zoetwaterparelmosselen in de Otava.",
    "imageAlt": "De kerk van Petrus en Paulus aan het Mírovéplein in Horažďovice",
    "photoCreditLabel": "Foto:",
    "back": "Terug naar Europe Explorer"
  }
}

const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[char]))
function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view:'map', country:'CZ', lat:CENTER.lat, lon:CENTER.lon, zoom:CENTER.zoom, lang }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status:404 })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true"> / </span><a href="/' + lang + '/places/czechia/west-bohemia">' + escapeHtml(REGION[lang]) + '</a><span aria-hidden="true"> / </span><span aria-current="page">Horažďovice</span></nav>'
  const jsonLd = [
    { '@context':'https://schema.org', '@type':'City', name:'Horažďovice', alternateName:['Horazdovice','Horaschdowitz'], description:t.description, url:canonical, geo:{ '@type':'GeoCoordinates', latitude:49.320687, longitude:13.701002 }, containedInPlace:{ '@type':'AdministrativeArea', name:'Plzeň Region' } },
    { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:[
      { '@type':'ListItem', position:1, name:COUNTRY[lang], item:SITE + '/' + lang + '/places/czechia' },
      { '@type':'ListItem', position:2, name:REGION[lang], item:SITE + '/' + lang + '/places/czechia/west-bohemia' },
      { '@type':'ListItem', position:3, name:'Horažďovice', item:canonical }
    ]}
  ]
  const discovery = await destinationDiscoveryHtml(lang, 'cz-horazdovice')
  const html = `<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.languages{display:flex;gap:3px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace}.languages a.active{color:#f2a65a;background:#263647}.hero{padding:46px clamp(24px,8vw,130px) 50px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:30px;color:#f2a65a;font:11px 'DM Mono',monospace}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(320px,.95fr);gap:clamp(30px,5vw,72px);align-items:center}.copy{max-width:850px}.kicker{color:#9aabb7;font:11px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;margin-bottom:18px}.hero h1{font:650 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-2px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:24px}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}.story{max-width:1180px;margin:auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;color:#81919d;font:10px 'DM Mono',monospace}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}}@media(max-width:600px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:34px 22px 38px}.cta{width:100%}.story{padding:38px 22px}.foot{flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER</span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Horažďovice</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="857" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">${escapeHtml(t.photoCreditLabel)} ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers:{ 'content-type':'text/html; charset=utf-8', 'cache-control':'public, max-age=300, s-maxage=1800', 'x-content-type-options':'nosniff' } })
}
