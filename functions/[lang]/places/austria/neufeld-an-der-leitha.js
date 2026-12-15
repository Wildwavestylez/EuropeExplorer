import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/neufeld-an-der-leitha'
const DESTINATION_ID = 'at-neufeld-an-der-leitha'
const CENTER = {"lat":"47.870828","lon":"16.378789","zoom":"16"}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION_PATH = '/places/austria/burgenland'
const COUNTRY_PATH = '/places/austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/20160807_Neufeld_Leitha_Uhrturm.jpg/1280px-20160807_Neufeld_Leitha_Uhrturm.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:20160807_Neufeld_Leitha_Uhrturm.jpg",
  "author": "Giacomo1970",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
  "width": 1280,
  "height": 1280
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Burgenlandsko",
    "title": "Neufeld an der Leitha – od uhelného dolu k jezeru | Europe Explorer",
    "description": "Poznejte Neufeld an der Leitha: město s průmyslovou minulostí, hodinovou věží a jezerem Neufelder See, které vzniklo v bývalém hnědouhelném dole.",
    "kicker": "Město, kde se průmyslová minulost proměnila v jezerní krajinu",
    "lead": "Neufeld vyrostl díky hnědému uhlí a železnici. Dnes jeho příběh připomíná hodinová věž a zatopený důl, který se stal oblíbeným jezerem.",
    "support": "Na mapě Europe Exploreru prozkoumáte hodinovou věž, městský park i okolí Neufelder See.",
    "cta": "Prozkoumat Neufeld na mapě",
    "storyTitle": "Od těžební jámy k městskému jezeru",
    "factLabel": "Věděli jste?",
    "fact": "Neufelder See vzniklo po uzavření povrchového hnědouhelného dolu v roce 1932.",
    "imageAlt": "Hodinová věž v Neufeldu an der Leitha, připomínka průmyslového rozvoje města.",
    "story": "Neufeld an der Leitha vyrostl na severu Burgenlandska nedaleko řeky Leithy. Osadu založil hrabě z Nádasdy v letech 1648–1653; její další vývoj však brzy změnila industrializace. Na počátku 19. století se v okolí začalo těžit hnědé uhlí a železnice otevřela cestu novým podnikům. Roku 1886 zde vznikla chemická továrna, později také velká jutová továrna. Když byl povrchový důl v roce 1932 uzavřen, přestala se odčerpávat podzemní voda a těžební jáma se postupně naplnila. Tak vzniklo dnešní Neufelder See, které se stalo novým centrem rekreace a místní ekonomiky. Průmyslovou minulost připomíná hodinová věž, zatímco městský park a břeh jezera ukazují, jak se Neufeld proměnil. Roku 1997 získal status města."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Burgenland",
    "title": "Neufeld an der Leitha – vom Bergbau zum See | Europe Explorer",
    "description": "Entdecken Sie Neufeld an der Leitha: eine Stadt mit Industriegeschichte, Uhrturm und dem aus einem ehemaligen Braunkohletagebau entstandenen Neufelder See.",
    "kicker": "Eine Stadt, in der Bergbaugeschichte zur Seelandschaft wurde",
    "lead": "Braunkohle und Eisenbahn prägten Neufeld. Heute erinnern der Uhrturm und der geflutete Tagebau daran, aus dem ein beliebtes Naherholungsgebiet wurde.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte den Uhrturm, den Stadtpark und die Umgebung des Neufelder Sees.",
    "cta": "Neufeld auf der Karte entdecken",
    "storyTitle": "Vom Tagebau zum Stadtsee",
    "factLabel": "Schon gewusst?",
    "fact": "Der Neufelder See entstand, nachdem der Braunkohletagebau 1932 geschlossen worden war.",
    "imageAlt": "Der Uhrturm in Neufeld an der Leitha als Erinnerung an die industrielle Entwicklung der Stadt.",
    "story": "Neufeld an der Leitha liegt im nördlichen Burgenland an der Leitha. Graf Nádasdy gründete die Siedlung 1648–1653; bald prägte jedoch die Industrialisierung ihre Entwicklung. Anfang des 19. Jahrhunderts wurde Braunkohle entdeckt. Die Bahn brachte neue Betriebe. 1886 eröffnete eine chemische Fabrik, einige Jahre später folgte eine große Jutefabrik. Als der Tagebau 1932 geschlossen wurde, musste das Grundwasser nicht länger abgepumpt werden. Die Grube füllte sich nach und nach mit Wasser – so entstand der heutige Neufelder See. Aus dem Bergbaugebiet wurde ein beliebtes Erholungsgebiet und Motor des Strukturwandels. Der Uhrturm erinnert an die industrielle Vergangenheit; Stadtpark und Seeufer zeigen das heutige Neufeld. 1997 erhielt der Ort das Stadtrecht."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Neufeld an der Leitha – from coal mine to lake | Europe Explorer",
    "description": "Discover Neufeld an der Leitha, a Burgenland town shaped by lignite mining and railways, with its industrial clock tower and the Neufelder See lake.",
    "kicker": "A town where an industrial past became a lakeside landscape",
    "lead": "Lignite and railways once shaped Neufeld. Today its clock tower recalls that era, while a flooded former mine has become a popular lake.",
    "support": "Explore the clock tower, town park and the Neufelder See area on the Europe Explorer map.",
    "cta": "Explore Neufeld on the map",
    "storyTitle": "From open-cast mine to town lake",
    "factLabel": "Did you know?",
    "fact": "Neufelder See formed after the open-cast lignite mine closed in 1932.",
    "imageAlt": "The clock tower in Neufeld an der Leitha, a reminder of the town’s industrial development.",
    "story": "Neufeld an der Leitha lies in northern Burgenland on the River Leitha. Count Nádasdy founded the settlement between 1648 and 1653, but industrialisation soon reshaped it. Lignite was discovered nearby in the early nineteenth century, and railways brought new industry. A chemical factory opened in 1886, followed a few years later by a large jute mill. When the open-cast mine closed in 1932, groundwater no longer had to be pumped away. The former workings gradually filled with water, creating today’s Neufelder See. The lake became a focus for leisure and tourism as the economy moved beyond mining. The clock tower recalls the industrial era, while the town park and lakeshore express Neufeld’s later transformation. Neufeld became a town in 1997."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Neufeld an der Leitha – del carbón al lago | Europe Explorer",
    "description": "Descubre Neufeld an der Leitha, una localidad marcada por la minería y el ferrocarril, con su torre del reloj industrial y el lago Neufelder See.",
    "kicker": "Una ciudad donde el pasado industrial se convirtió en paisaje lacustre",
    "lead": "El lignito y el ferrocarril marcaron Neufeld. Hoy la torre del reloj recuerda aquella época y una antigua mina inundada se ha convertido en un lago popular.",
    "support": "Explora en el mapa de Europe Explorer la torre del reloj, el parque urbano y el entorno de Neufelder See.",
    "cta": "Explorar Neufeld en el mapa",
    "storyTitle": "De la mina a cielo abierto al lago urbano",
    "factLabel": "¿Sabías que…?",
    "fact": "Neufelder See se formó tras el cierre de la mina de lignito a cielo abierto en 1932.",
    "imageAlt": "La torre del reloj de Neufeld an der Leitha, recuerdo del desarrollo industrial de la ciudad.",
    "story": "Neufeld an der Leitha se encuentra en el norte de Burgenland, junto al río Leitha. El conde de Nádasdy fundó el asentamiento entre 1648 y 1653, pero la industrialización pronto cambió su rumbo. A comienzos del siglo XIX se descubrió lignito y el tren atrajo nuevas industrias. En 1886 abrió una fábrica química y, algunos años después, una gran fábrica de yute. Cuando la mina a cielo abierto cerró en 1932, dejó de ser necesario bombear el agua subterránea. La explotación se fue llenando de agua y dio origen al actual Neufelder See. El lago se convirtió en un centro de ocio y turismo y acompañó la reconversión local. La torre del reloj recuerda el pasado industrial; el parque urbano y la orilla del lago muestran el Neufeld actual. En 1997 obtuvo el título de ciudad."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Burgenland",
    "title": "Neufeld an der Leitha – de la mine au lac | Europe Explorer",
    "description": "Découvrez Neufeld an der Leitha, ville marquée par le lignite et le chemin de fer, avec sa tour-horloge industrielle et le lac Neufelder See.",
    "kicker": "Une ville où l’héritage industriel est devenu paysage lacustre",
    "lead": "Le lignite et le chemin de fer ont façonné Neufeld. Aujourd’hui, la tour-horloge rappelle cette époque et une ancienne mine inondée est devenue un lac apprécié.",
    "support": "Explorez sur la carte Europe Explorer la tour-horloge, le parc municipal et les abords du Neufelder See.",
    "cta": "Explorer Neufeld sur la carte",
    "storyTitle": "De la mine à ciel ouvert au lac de la ville",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le Neufelder See s’est formé après la fermeture de la mine de lignite à ciel ouvert en 1932.",
    "imageAlt": "La tour-horloge de Neufeld an der Leitha, témoin du développement industriel de la ville.",
    "story": "Neufeld an der Leitha se situe dans le nord du Burgenland, au bord de la Leitha. Le comte de Nádasdy fonda le village entre 1648 et 1653, mais son destin fut bientôt marqué par l’industrialisation. Du lignite fut découvert au début du XIXe siècle et le rail attira de nouvelles entreprises. Une usine chimique ouvrit en 1886, suivie d’une grande filature de jute. Lorsque la mine à ciel ouvert ferma en 1932, il ne fut plus nécessaire de pomper les eaux souterraines. La fosse se remplit et forma le lac Neufelder See. Celui-ci devint un centre de loisirs et de tourisme et accompagna la reconversion locale. La tour de l’horloge rappelle l’époque industrielle, tandis que le parc municipal et les rives du lac racontent le Neufeld d’aujourd’hui. La localité obtint le statut de ville en 1997."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Neufeld an der Leitha – dalla miniera al lago | Europe Explorer",
    "description": "Scopri Neufeld an der Leitha, città segnata dalla lignite e dalla ferrovia, con la torre dell’orologio industriale e il lago Neufelder See.",
    "kicker": "Una città dove il passato industriale è diventato paesaggio lacustre",
    "lead": "La lignite e la ferrovia hanno segnato Neufeld. Oggi la torre dell’orologio ricorda quell’epoca e una miniera allagata è diventata un lago molto frequentato.",
    "support": "Esplora sulla mappa Europe Explorer la torre dell’orologio, il parco cittadino e i dintorni del Neufelder See.",
    "cta": "Esplora Neufeld sulla mappa",
    "storyTitle": "Dalla miniera a cielo aperto al lago cittadino",
    "factLabel": "Lo sapevi?",
    "fact": "Il Neufelder See si è formato dopo la chiusura della miniera di lignite a cielo aperto nel 1932.",
    "imageAlt": "La torre dell’orologio di Neufeld an der Leitha, memoria dello sviluppo industriale della città.",
    "story": "Neufeld an der Leitha si trova nel nord del Burgenland, sul fiume Leitha. Il conte Nádasdy fondò il paese tra il 1648 e il 1653, ma il suo sviluppo cambiò presto con l’industrializzazione. All’inizio del XIX secolo fu scoperta la lignite e la ferrovia attirò nuove industrie. Nel 1886 aprì una fabbrica chimica, seguita da uno stabilimento per la lavorazione della juta. Quando la miniera a cielo aperto chiuse nel 1932, non fu più necessario pompare via le acque sotterranee. Lo scavo si riempì d’acqua, dando origine all’attuale Neufelder See. Il lago divenne un centro per il tempo libero e il turismo, sostenendo la riconversione. La torre dell’orologio ricorda il passato industriale, mentre il parco e la riva del lago raccontano la Neufeld di oggi. Nel 1997 ottenne il titolo di città."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Burgenland",
    "title": "Neufeld an der Leitha – van bruinkoolmijn tot meer | Europe Explorer",
    "description": "Ontdek Neufeld an der Leitha, een stad gevormd door bruinkoolwinning en spoorwegen, met de industriële klokkentoren en het meer Neufelder See.",
    "kicker": "Een stad waar een industrieel verleden veranderde in een merenlandschap",
    "lead": "Bruinkool en spoorwegen bepaalden ooit de ontwikkeling van Neufeld. De klokkentoren herinnert aan die tijd; een ondergelopen mijn werd een geliefd meer.",
    "support": "Ontdek op de Europe Explorer-kaart de klokkentoren, het stadspark en de omgeving van Neufelder See.",
    "cta": "Ontdek Neufeld op de kaart",
    "storyTitle": "Van dagbouwmijn naar stadsmeer",
    "factLabel": "Wist je dat?",
    "fact": "Neufelder See ontstond nadat de bruinkoolmijn in 1932 werd gesloten.",
    "imageAlt": "De klokkentoren in Neufeld an der Leitha, herinnering aan de industriële ontwikkeling van de stad.",
    "story": "Neufeld an der Leitha ligt in het noorden van Burgenland, dicht bij de rivier de Leitha. Graaf Nádasdy stichtte de nederzetting tussen 1648 en 1653, maar de industrialisatie veranderde de plaats al snel. Begin negentiende eeuw werd bruinkool ontdekt en de spoorverbinding trok nieuwe bedrijven aan. In 1886 opende een chemische fabriek; later volgde een grote jutefabriek. Toen de dagbouwmijn in 1932 sloot, hoefde het grondwater niet langer te worden weggepompt. De groeve liep vol en vormde het huidige Neufelder See. Het meer werd een centrum voor recreatie en toerisme en hielp de economie zich opnieuw uit te vinden. De klokkentoren herinnert aan het industriële verleden; het stadspark en de oever tonen het Neufeld van nu. In 1997 kreeg de plaats stadsrechten."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Neufeld an der Leitha</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Neufeld an der Leitha', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Neufeld an der Leitha', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Neufeld an der Leitha</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="1280" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
