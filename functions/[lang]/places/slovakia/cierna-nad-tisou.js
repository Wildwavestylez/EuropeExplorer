import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/slovakia/cierna-nad-tisou'
const CITY = { lat: '48.4187995', lon: '22.0866839' }
const CENTER = { lat: '48.4194086', lon: '22.0878628', zoom: '15' }
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/%C4%8Cierna_nad_Tisou%2C%C5%BDelezni%C4%8Dn%C3%AD_stanice.jpg/1280px-%C4%8Cierna_nad_Tisou%2C%C5%BDelezni%C4%8Dn%C3%AD_stanice.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:%C4%8Cierna_nad_Tisou%2C%C5%BDelezni%C4%8Dn%C3%AD_stanice.jpg',
  author: 'Vojtěch Dočkal',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const COUNTRY = {
  cs: 'Slovensko', de: 'Slowakei', en: 'Slovakia',
  es: 'Eslovaquia', fr: 'Slovaquie', it: 'Slovacchia', nl: 'Slowakije'
}
const LANGS = {
  "cs": {
    "locale": "cs_SK",
    "title": "Čierna nad Tisou – železniční město na hranici | Europe Explorer",
    "description": "Poznejte Čiernou nad Tisou: město, které vyrostlo kolem železničního překladiště a v roce 1968 hostilo jednání Dubčeka a Brežněva.",
    "eyebrow": "SLOVENSKO · KOŠICKÝ KRAJ",
    "kicker": "Město, které vyrostlo z železnice a vstoupilo do dějin",
    "lead": "Na samém východě Slovenska vyrostla Čierna nad Tisou kolem významného železničního překladiště. V létě 1968 hostila jednání československého a sovětského vedení.",
    "support": "Na mapě Europe Exploreru prozkoumáte železniční uzel, městské centrum i krajinu na trojmezí Slovenska, Ukrajiny a Maďarska.",
    "cta": "Prozkoumat město",
    "back": "Zpět na Slovensko",
    "factLabel": "Věděli jste?",
    "fact": "Město vzniklo roku 1946 a statut města získalo v roce 1968.",
    "imageAlt": "Staniční budova v Čiernej nad Tisou s modrým nápisem názvu města na průčelí.",
    "hook": "Archeologické nálezy připomínají starší minulost zdejší krajiny: objevily se stopy sídliště z mladší doby bronzové, halštatské hroby i pohřebiště z 9. a 10. století. Samotná Čierna nad Tisou však vznikla až roku 1946, kdy zde Československo vybudovalo železniční překladiště pro obchod se Sovětským svazem. Kolem kolejí postupně vyrostly domy a zázemí pro železničáře. Roku 1947 pomohlo překladiště přepravit obilí během velkého sucha; později odbavovalo také ropu, stroje a hnojiva. Městský status získala Čierna nad Tisou v roce 1968. Od 29. července do 1. srpna téhož roku se tu odehrávala důležitá jednání československého a sovětského vedení. Město tak vypráví neobvyklý příběh místa, které vyrostlo z železnice a na okamžik se ocitlo v centru evropských dějin."
  },
  "de": {
    "locale": "de_SK",
    "title": "Čierna nad Tisou – Eisenbahnstadt an der Grenze | Europe Explorer",
    "description": "Entdecken Sie Čierna nad Tisou, eine Stadt am Eisenbahn-Umschlagplatz und Schauplatz wichtiger Gespräche im Jahr 1968.",
    "eyebrow": "SLOWAKEI · REGION KOŠICE",
    "kicker": "Eine Stadt, die aus der Eisenbahn entstand",
    "lead": "Im äußersten Osten der Slowakei entwickelte sich Čierna nad Tisou rund um einen bedeutenden Eisenbahn-Umschlagplatz. 1968 war die Stadt Schauplatz wichtiger Gespräche zwischen Prag und Moskau.",
    "support": "Die Europe-Explorer-Karte zeigt den Bahnhof, das Stadtzentrum und die Grenzlandschaft zwischen Slowakei, Ukraine und Ungarn.",
    "cta": "Stadt entdecken",
    "back": "Zurück zur Slowakei",
    "factLabel": "Schon gewusst?",
    "fact": "Čierna nad Tisou entstand 1946 und erhielt 1968 das Stadtrecht.",
    "imageAlt": "Das Bahnhofsgebäude von Čierna nad Tisou mit dem blauen Stadtnamen an der Fassade.",
    "hook": "Funde belegen eine ältere Besiedlung: Spuren aus der Bronzezeit, Hallstatt-Gräber und Bestattungen aus dem 9. und 10. Jahrhundert wurden entdeckt. Čierna nad Tisou entstand erst 1946, als die Tschechoslowakei hier einen Eisenbahn-Umschlagplatz für den Handel mit der Sowjetunion errichtete. Rund um die Gleise wuchsen Wohnungen und Einrichtungen für Eisenbahner. 1947 wurde hier Getreide während einer Dürre umgeschlagen, später auch Erdöl, Maschinen und Düngemittel. Das Stadtrecht erhielt Čierna nad Tisou 1968. Vom 29. Juli bis zum 1. August desselben Jahres fanden hier wichtige Gespräche zwischen der tschechoslowakischen und sowjetischen Führung statt. So erzählt die Stadt die Geschichte eines Ortes, der aus der Eisenbahn entstand und kurz ins Zentrum europäischer Politik rückte."
  },
  "en": {
    "locale": "en_SK",
    "title": "Čierna nad Tisou – Slovakia’s railway border town | Europe Explorer",
    "description": "Discover Čierna nad Tisou, a town shaped by its railway freight hub and the historic 1968 Czechoslovak-Soviet talks.",
    "eyebrow": "SLOVAKIA · KOŠICE REGION",
    "kicker": "A town built around the railway",
    "lead": "At Slovakia’s eastern edge, Čierna nad Tisou grew around a major railway transshipment hub. In 1968, it hosted pivotal talks between Czechoslovak and Soviet leaders.",
    "support": "Explore the railway station, town centre and the border landscape where Slovakia meets Ukraine and Hungary on the Europe Explorer map.",
    "cta": "Explore the town",
    "back": "Back to Slovakia",
    "factLabel": "Did you know?",
    "fact": "Čierna nad Tisou was founded in 1946 and gained town status in 1968.",
    "imageAlt": "The railway station building in Čierna nad Tisou, with the town’s blue name sign across its facade.",
    "hook": "Archaeological finds reveal the older history of this landscape: traces of a Late Bronze Age settlement, Hallstatt graves and burials from the ninth and tenth centuries have been discovered here. Čierna nad Tisou itself was founded only in 1946, when Czechoslovakia built a railway transshipment centre for trade with the Soviet Union. Homes and facilities for railway workers gradually grew around the tracks. In 1947 the hub moved grain during a severe drought; later it handled oil, machinery and fertilisers. The town gained municipal status in 1968. From 29 July to 1 August that year, it hosted crucial talks between the Czechoslovak and Soviet leaderships. Its story is unusual: a town created by railway logistics that briefly became a stage for events shaping European history."
  },
  "es": {
    "locale": "es_SK",
    "title": "Čierna nad Tisou – ciudad ferroviaria de Eslovaquia | Europe Explorer",
    "description": "Descubre Čierna nad Tisou, una ciudad nacida junto a un gran centro ferroviario y escenario de las conversaciones de 1968.",
    "eyebrow": "ESLOVAQUIA · REGIÓN DE KOŠICE",
    "kicker": "Una ciudad nacida del ferrocarril",
    "lead": "En el extremo oriental de Eslovaquia, Čierna nad Tisou creció alrededor de un importante centro ferroviario de transbordo. En 1968 acogió conversaciones decisivas entre los dirigentes checoslovacos y soviéticos.",
    "support": "Explora la estación, el centro urbano y el paisaje fronterizo entre Eslovaquia, Ucrania y Hungría en el mapa de Europe Explorer.",
    "cta": "Explorar la ciudad",
    "back": "Volver a Eslovaquia",
    "factLabel": "¿Sabías que…?",
    "fact": "Čierna nad Tisou nació en 1946 y obtuvo el título de ciudad en 1968.",
    "imageAlt": "Edificio de la estación ferroviaria de Čierna nad Tisou, con el nombre de la ciudad en letras azules.",
    "hook": "Los hallazgos arqueológicos revelan la antigua historia de este paisaje: aquí se han documentado un asentamiento de la Edad del Bronce tardía, tumbas de Hallstatt y enterramientos de los siglos IX y X. Čierna nad Tisou nació en 1946, cuando Checoslovaquia construyó aquí un centro ferroviario de transbordo para el comercio con la Unión Soviética. Alrededor de las vías surgieron viviendas y servicios para los ferroviarios. En 1947, la terminal transportó cereales durante una sequía; más tarde gestionó petróleo, maquinaria y fertilizantes. La ciudad obtuvo título municipal en 1968. Entre el 29 de julio y el 1 de agosto de ese año acogió negociaciones decisivas entre las direcciones checoslovaca y soviética. Su historia une la logística ferroviaria con un episodio clave de la política europea."
  },
  "fr": {
    "locale": "fr_SK",
    "title": "Čierna nad Tisou – ville ferroviaire de Slovaquie | Europe Explorer",
    "description": "Découvrez Čierna nad Tisou, née autour d’un grand centre ferroviaire et lieu de négociations historiques en 1968.",
    "eyebrow": "SLOVAQUIE · RÉGION DE KOŠICE",
    "kicker": "Une ville née du chemin de fer",
    "lead": "À l’extrême est de la Slovaquie, Čierna nad Tisou s’est développée autour d’une importante plateforme ferroviaire. En 1968, elle accueillit des négociations décisives entre dirigeants tchécoslovaques et soviétiques.",
    "support": "Explorez la gare, le centre-ville et le paysage frontalier entre Slovaquie, Ukraine et Hongrie sur la carte Europe Explorer.",
    "cta": "Explorer la ville",
    "back": "Retour en Slovaquie",
    "factLabel": "Le saviez-vous ?",
    "fact": "Čierna nad Tisou fut fondée en 1946 et obtint le statut de ville en 1968.",
    "imageAlt": "Le bâtiment de la gare de Čierna nad Tisou, avec le nom de la ville en lettres bleues sur la façade.",
    "hook": "Les découvertes archéologiques témoignent de l’ancienneté du paysage : traces d’habitat de l’âge du Bronze récent, tombes de Hallstatt et sépultures des IXe et Xe siècles y ont été retrouvées. Čierna nad Tisou ne fut fondée qu’en 1946, lorsque la Tchécoslovaquie y construisit une plateforme ferroviaire de transbordement. Des logements et équipements pour les cheminots se développèrent autour des voies. En 1947, la plateforme transporta des céréales pendant une grave sécheresse ; elle traita ensuite du pétrole, des machines et des engrais. La ville obtint son statut en 1968. Du 29 juillet au 1er août de cette année, elle accueillit des négociations décisives entre dirigeants tchécoslovaques et soviétiques. Son histoire relie le chemin de fer à un épisode marquant de la politique européenne."
  },
  "it": {
    "locale": "it_SK",
    "title": "Čierna nad Tisou – città ferroviaria della Slovacchia | Europe Explorer",
    "description": "Scopri Čierna nad Tisou, nata attorno a un grande centro ferroviario e sede di importanti colloqui nel 1968.",
    "eyebrow": "SLOVACCHIA · REGIONE DI KOŠICE",
    "kicker": "Una città nata attorno alla ferrovia",
    "lead": "All’estremità orientale della Slovacchia, Čierna nad Tisou si sviluppò attorno a un importante centro ferroviario di trasbordo. Nel 1968 ospitò colloqui cruciali tra i vertici cecoslovacchi e sovietici.",
    "support": "Esplora la stazione, il centro urbano e il paesaggio di confine tra Slovacchia, Ucraina e Ungheria sulla mappa Europe Explorer.",
    "cta": "Esplora la città",
    "back": "Torna in Slovacchia",
    "factLabel": "Lo sapevi?",
    "fact": "Čierna nad Tisou nacque nel 1946 e ottenne lo status di città nel 1968.",
    "imageAlt": "L’edificio della stazione ferroviaria di Čierna nad Tisou, con il nome della città in lettere blu sulla facciata.",
    "hook": "I ritrovamenti archeologici testimoniano la storia più antica di questo territorio: tracce di un insediamento della tarda età del Bronzo, tombe di Hallstatt e sepolture del IX e X secolo. Čierna nad Tisou nacque nel 1946, quando la Cecoslovacchia vi costruì un centro ferroviario di trasbordo per il commercio con l’Unione Sovietica. Attorno ai binari sorsero abitazioni e servizi per i ferrovieri. Nel 1947 il terminale trasportò cereali durante una grave siccità; in seguito vi transitarono petrolio, macchinari e fertilizzanti. La città ottenne lo status urbano nel 1968. Dal 29 luglio al 1º agosto dello stesso anno ospitò colloqui cruciali tra le leadership cecoslovacca e sovietica. La sua storia intreccia la logistica ferroviaria con un momento decisivo della politica europea."
  },
  "nl": {
    "locale": "nl_SK",
    "title": "Čierna nad Tisou – spoorwegstad aan de Slowaakse grens | Europe Explorer",
    "description": "Ontdek Čierna nad Tisou, ontstaan rond een groot spoorwegoverslagstation en bekend om de historische gesprekken van 1968.",
    "eyebrow": "SLOWAKIJE · REGIO KOŠICE",
    "kicker": "Een stad die rond het spoor ontstond",
    "lead": "In het uiterste oosten van Slowakije groeide Čierna nad Tisou rond een belangrijk spoorwegoverslagstation. In 1968 vonden hier beslissende gesprekken plaats tussen de Tsjechoslowaakse en Sovjetleiding.",
    "support": "Verken het station, het stadscentrum en het grenslandschap waar Slowakije, Oekraïne en Hongarije samenkomen op de Europe Explorer-kaart.",
    "cta": "Ontdek de stad",
    "back": "Terug naar Slowakije",
    "factLabel": "Wist je dat?",
    "fact": "Čierna nad Tisou ontstond in 1946 en kreeg in 1968 stadsrechten.",
    "imageAlt": "Het stationsgebouw van Čierna nad Tisou, met de blauwe plaatsnaam op de gevel.",
    "hook": "Archeologische vondsten tonen de oudere geschiedenis van dit landschap: sporen van een nederzetting uit de late bronstijd, Hallstatt-graven en begravingen uit de negende en tiende eeuw. Čierna nad Tisou ontstond in 1946, toen Tsjechoslowakije hier een spoorwegoverslagplaats aanlegde voor de handel met de Sovjet-Unie. Rond de sporen verrezen woningen en voorzieningen voor spoorwegpersoneel. In 1947 vervoerde het station graan tijdens een ernstige droogte; later werden er olie, machines en kunstmest overgeladen. Čierna nad Tisou kreeg in 1968 stadsrechten. Van 29 juli tot 1 augustus van dat jaar vonden hier belangrijke gesprekken plaats tussen de Tsjechoslowaakse en Sovjetleiding. Zo verbindt de stad een spoorwegknooppunt met een beslissend moment in de Europese politiek."
  }
}
const SUPPORTED = Object.keys(LANGS)

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'SK', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = SUPPORTED.includes(String(params.lang || '').toLowerCase()) ? String(params.lang).toLowerCase() : null
  if (!lang) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const region = regionRegistry.regions.find(item => item.id === 'sk-kosice-region')
  if (!region || region.record_status !== 'active' || !['source_implemented', 'published'].includes(region.publication_status)) {
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  }
  const t = LANGS[lang]
  const regionName = region.localized_names?.[lang] || region.name
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Čierna nad Tisou', alternateName: ['Cierna nad Tisou', 'Čierna nad Tisou'], description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: Number(CITY.lat), longitude: Number(CITY.lon) }, containedInPlace: { '@type': 'AdministrativeArea', name: regionName } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/slovakia' },
      { '@type': 'ListItem', position: 2, name: regionName, item: SITE + '/' + lang + region.route },
      { '@type': 'ListItem', position: 3, name: 'Čierna nad Tisou', item: canonical }
    ]}
  ]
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
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><nav class="crumb eyebrow" aria-label="Breadcrumb"><a href="/${lang}/places/slovakia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">·</span><a href="/${lang}${region.route}">${escapeHtml(regionName)}</a><span aria-hidden="true">·</span><span aria-current="page">Čierna nad Tisou</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Čierna nad Tisou</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="720" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.kicker)}</h2><p>${escapeHtml(t.hook)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/slovakia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
