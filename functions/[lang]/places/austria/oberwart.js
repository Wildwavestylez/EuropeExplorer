import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/oberwart'
const DESTINATION_ID = 'at-oberwart'
// Map focus is the central Hauptplatz; the hero image separately shows the castle ruins.
const CENTER = { lat: '47.287570', lon: '16.213340', zoom: '15' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// City guide: the castle ruin is a defining local landmark, not a parent destination page.
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Evangelische_Pfarrkirche_HB_Reformierte_Kirche_Oberwart.JPG/1280px-Evangelische_Pfarrkirche_HB_Reformierte_Kirche_Oberwart.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Evangelische_Pfarrkirche_HB_Reformierte_Kirche_Oberwart.JPG',
  author: 'Nxr-at',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const REGION_PATH = '/places/austria/lower-austria'
const COUNTRY_PATH = '/places/austria'

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Burgenlandsko",
    "title": "Oberwart – reformovaný kostel a pohraniční příběhy jižního Burgenlandska | Europe Explorer",
    "description": "Objevte Oberwart: někdejší uherskou strážní osadu, reformovaný kostel z 18. století a město německých, maďarských, chorvatských i romských tradic.",
    "kicker": "Město pohraničních strážců a náboženské rozmanitosti",
    "lead": "Oberwart spojuje příběh uherské strážní osady s jedinečnou reformovanou tradicí. Německé, maďarské, chorvatské i romské kořeny dodnes utvářejí charakter největšího města jižního Burgenlandska.",
    "support": "Na mapě Europe Exploreru si můžete zobrazit centrum Oberwartu a zorientovat se v jeho okolí.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Od uherské pohraniční osady k městu mnoha tradic",
    "factLabel": "Věděli jste?",
    "fact": "Reformovaný kostel byl vysvěcen 10. ledna 1773, osm let před vydáním tolerančního patentu roku 1781.",
    "imageAlt": "Reformovaný farní kostel v Oberwartu s výraznou věží s cibulovou střechou.",
    "story": "Roku 1327 je Oberwart poprvé doložen jako Fels-Eör, uherská pohraniční strážní osada. Strážníci střežili západní hranici království a jejich označení „Wart“ přežilo v názvu města i okolní krajiny. Výraznou stopu tu zanechala také reformace. Většina obyvatel přijala protestantství a roku 1681 získala zdejší reformovaná obec zvláštní postavení artikulární obce. Mohla tak pokračovat navzdory protireformačním tlakům a v letech 1771–1773 postavit kostel, vysvěcený ještě před tolerančním patentem z roku 1781. Věž s cibulovou střechou přibyla v letech 1808–1809. Oberwart se mezitím stal obchodním a správním centrem jižního Burgenlandska. Jeho dnešní charakter utvářejí německé, maďarské, chorvatské i romské tradice; podloubní domy v centru připomínají místní obchodní minulost."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Burgenland",
    "title": "Oberwart – reformierte Kirche und Grenzgeschichte im Südburgenland | Europe Explorer",
    "description": "Entdecken Sie Oberwart: eine ehemalige ungarische Grenzwächtersiedlung, die reformierte Kirche des 18. Jahrhunderts und die Vielfalt des Südburgenlandes.",
    "kicker": "Eine Grenzstadt mit außergewöhnlicher reformierter Tradition",
    "lead": "Aus einer ungarischen Grenzwächtersiedlung wurde das Zentrum des Südburgenlandes. Deutsche, ungarische, kroatische und Roma-Traditionen prägen Oberwart bis heute.",
    "support": "Auf der Europe-Explorer-Karte können Sie das Zentrum von Oberwart und seine Umgebung erkunden.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Von der ungarischen Grenzwächtersiedlung zur Stadt vieler Traditionen",
    "factLabel": "Schon gewusst?",
    "fact": "Die reformierte Kirche wurde am 10. Januar 1773 geweiht – acht Jahre vor dem Toleranzpatent von 1781.",
    "imageAlt": "Die reformierte Pfarrkirche in Oberwart mit ihrem markanten Turm und Zwiebelhelm.",
    "story": "1327 wurde Oberwart als Fels-Eör erstmals erwähnt, als ungarische Grenzwächtersiedlung an der Westgrenze des Königreichs. Die Bezeichnung „Wart“ lebt im Stadtnamen weiter. Auch die Reformation prägte den Ort. Viele Einwohner wurden protestantisch; 1681 erhielt die reformierte Gemeinde durch den Ödenburger Landtag den Status einer Artikular-Gemeinde. So durfte sie trotz der Gegenreformation bestehen bleiben und 1771–1773 eine neue Kirche errichten, noch vor dem Toleranzpatent von 1781. Der Turm mit Zwiebelhelm kam 1808–1809 hinzu. Oberwart wurde zum Handels- und Verwaltungszentrum des Südburgenlandes. Bis heute prägen deutsche, ungarische, kroatische und Traditionen der Roma das Stadtleben. Die Arkadenhäuser im Zentrum erinnern an die regionale Bau- und Handelsgeschichte."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Oberwart – Reformed church and frontier history in southern Burgenland | Europe Explorer",
    "description": "Discover Oberwart, a former Hungarian border settlement shaped by its historic Reformed church and a rich mix of cultural traditions.",
    "kicker": "A frontier town shaped by faith and many languages",
    "lead": "Oberwart grew from a Hungarian border settlement into the centre of southern Burgenland. German, Hungarian, Croatian and Roma traditions continue to shape its character.",
    "support": "Use the Europe Explorer map to view Oberwart’s centre and get your bearings in the surrounding area.",
    "cta": "Explore on the map",
    "storyTitle": "From Hungarian frontier settlement to a town of many traditions",
    "factLabel": "Did you know?",
    "fact": "The Reformed Church was consecrated on 10 January 1773, eight years before the Edict of Toleration of 1781.",
    "imageAlt": "Oberwart’s Reformed parish church, with its distinctive onion-domed tower.",
    "story": "First recorded in 1327 as Fels-Eör, Oberwart began as a Hungarian frontier-guard settlement on the kingdom’s western edge. The word “Wart” survives in the town’s name and that of the surrounding region. The Reformation left a lasting mark. Much of the population became Protestant, and in 1681 the Reformed congregation received articular status from the Diet of Sopron. This allowed it to continue despite the Counter-Reformation and build a church in 1771–1773, before the Edict of Toleration of 1781. Its onion-domed tower was added in 1808–1809. Oberwart later grew into a commercial and administrative centre for southern Burgenland. German, Hungarian, Croatian and Roma traditions still shape the town, while its arcaded houses recall a distinctive local architecture and trading past."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Oberwart – iglesia reformada e historia fronteriza del sur de Burgenland | Europe Explorer",
    "description": "Descubre Oberwart, antiguo asentamiento fronterizo húngaro, su histórica iglesia reformada y la diversidad cultural del sur de Burgenland.",
    "kicker": "Una ciudad fronteriza marcada por la fe y la diversidad",
    "lead": "Oberwart pasó de ser un asentamiento fronterizo húngaro a convertirse en el centro del sur de Burgenland. Las tradiciones alemana, húngara, croata y romaní siguen definiendo su carácter.",
    "support": "En el mapa de Europe Explorer puedes situar el centro de Oberwart y explorar su entorno.",
    "cta": "Explorar en el mapa",
    "storyTitle": "De asentamiento fronterizo húngaro a ciudad de muchas tradiciones",
    "factLabel": "¿Sabías que…?",
    "fact": "La iglesia reformada fue consagrada el 10 de enero de 1773, ocho años antes del Edicto de Tolerancia de 1781.",
    "imageAlt": "La iglesia parroquial reformada de Oberwart, con su característica torre de cúpula bulbosa.",
    "story": "Oberwart aparece en documentos de 1327 como Fels-Eör, un asentamiento de guardias fronterizos húngaros en el límite occidental del reino. La Reforma dejó otra huella decisiva. Gran parte de la población adoptó el protestantismo y, en 1681, la asamblea de Sopron reconoció a la comunidad reformada como comunidad articulada. Este estatuto le permitió continuar pese a la Contrarreforma y construir una iglesia entre 1771 y 1773, antes del Edicto de Tolerancia de 1781. La torre con cúpula bulbosa se añadió en 1808–1809. Oberwart se convirtió en centro comercial y administrativo del sur de Burgenland. Las tradiciones alemana, húngara, croata y romaní siguen dando forma a la ciudad; las casas porticadas recuerdan su pasado mercantil."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Burgenland",
    "title": "Oberwart – église réformée et histoire frontalière du sud du Burgenland | Europe Explorer",
    "description": "Découvrez Oberwart, ancien poste-frontière hongrois, son église réformée historique et la diversité culturelle du sud du Burgenland.",
    "kicker": "Une ville frontalière façonnée par la foi et la diversité",
    "lead": "Née comme établissement de gardes-frontières hongrois, Oberwart est devenue le centre du sud du Burgenland. Les traditions allemande, hongroise, croate et rom façonnent toujours son identité.",
    "support": "La carte Europe Explorer permet de situer le centre d’Oberwart et de découvrir ses environs.",
    "cta": "Explorer sur la carte",
    "storyTitle": "D’un poste-frontière hongrois à une ville de traditions multiples",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’église réformée fut consacrée le 10 janvier 1773, huit ans avant l’édit de tolérance de 1781.",
    "imageAlt": "L’église paroissiale réformée d’Oberwart et sa tour caractéristique à bulbe.",
    "story": "Oberwart est mentionnée en 1327 sous le nom de Fels-Eör, comme établissement de gardes-frontières hongrois à l’ouest du royaume. Le mot « Wart » demeure dans le nom de la ville et de la région. La Réforme a marqué son histoire. Une grande partie de la population adopta le protestantisme et, en 1681, la diète de Sopron reconnut la communauté réformée comme communauté « articulée ». Ce statut lui permit de poursuivre son culte malgré la Contre-Réforme et de construire une église entre 1771 et 1773, avant l’édit de tolérance de 1781. La tour à bulbe fut ajoutée en 1808–1809. Oberwart devint un centre commercial et administratif du sud du Burgenland. Les traditions allemande, hongroise, croate et romani façonnent toujours la ville ; les maisons à arcades rappellent son passé marchand."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Oberwart – chiesa riformata e storia di frontiera nel Burgenland meridionale | Europe Explorer",
    "description": "Scopri Oberwart, antico insediamento di frontiera ungherese, la sua chiesa riformata storica e la varietà culturale del Burgenland meridionale.",
    "kicker": "Una città di frontiera tra fede e pluralità culturale",
    "lead": "Oberwart nacque come insediamento di confine ungherese e divenne il centro del Burgenland meridionale. Le tradizioni tedesche, ungheresi, croate e rom continuano a definirne il carattere.",
    "support": "La mappa di Europe Explorer permette di orientarsi nel centro di Oberwart e nei suoi dintorni.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Da insediamento di frontiera ungherese a città di molte tradizioni",
    "factLabel": "Lo sapevi?",
    "fact": "La chiesa riformata fu consacrata il 10 gennaio 1773, otto anni prima dell’Editto di tolleranza del 1781.",
    "imageAlt": "La chiesa parrocchiale riformata di Oberwart, con la sua caratteristica torre dalla cupola a cipolla.",
    "story": "Oberwart è citata nel 1327 come Fels-Eör, insediamento di guardie di frontiera ungheresi al confine occidentale del regno. Anche la Riforma ha lasciato un segno profondo. Gran parte della popolazione aderì al protestantesimo e nel 1681 la dieta di Sopron riconobbe la comunità riformata come comunità articolare. Questo status le permise di continuare il culto nonostante la Controriforma e di costruire una chiesa tra il 1771 e il 1773, prima dell’Editto di tolleranza del 1781. La torre con cupola a cipolla fu aggiunta nel 1808–1809. Oberwart divenne un centro commerciale e amministrativo del Burgenland meridionale. Le tradizioni tedesche, ungheresi, croate e rom caratterizzano ancora la città; le case con portici ricordano il suo passato mercantile."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Burgenland",
    "title": "Oberwart – gereformeerde kerk en grensgeschiedenis in Zuid-Burgenland | Europe Explorer",
    "description": "Ontdek Oberwart: een voormalige Hongaarse grensnederzetting met een historische gereformeerde kerk en een veelzijdige culturele identiteit.",
    "kicker": "Een grensstad gevormd door geloof en culturele diversiteit",
    "lead": "Oberwart groeide van een Hongaarse grensnederzetting uit tot het centrum van Zuid-Burgenland. Duitse, Hongaarse, Kroatische en Roma-tradities bepalen nog steeds het karakter van de stad.",
    "support": "Op de Europe Explorer-kaart kun je het centrum van Oberwart bekijken en de omgeving verkennen.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Van Hongaarse grensnederzetting tot stad met vele tradities",
    "factLabel": "Wist je dat?",
    "fact": "De gereformeerde kerk werd op 10 januari 1773 ingewijd, acht jaar vóór het Tolerantie-edict van 1781.",
    "imageAlt": "De gereformeerde parochiekerk van Oberwart met haar opvallende toren met uivormige spits.",
    "story": "Oberwart werd in 1327 vermeld als Fels-Eör, een Hongaarse grenswachtersnederzetting aan de westgrens van het koninkrijk. Het woord ‘Wart’ leeft voort in de naam van de stad en het omliggende gebied. Ook de Reformatie drukte haar stempel. Veel inwoners werden protestants en in 1681 erkende de Landdag van Sopron de gereformeerde gemeente als artikelgemeente. Daardoor kon zij ondanks de Contrareformatie blijven bestaan en tussen 1771 en 1773 een kerk bouwen, nog vóór het Tolerantie-edict van 1781. De toren met uivormige spits werd in 1808–1809 toegevoegd. Oberwart groeide uit tot handels- en bestuurscentrum van Zuid-Burgenland. Duitse, Hongaarse, Kroatische en Roma-tradities bepalen nog steeds het stadsleven; de huizen met arcaden herinneren aan het handelsverleden."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Oberwart</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Oberwart', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Oberwart', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Oberwart</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="853" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
