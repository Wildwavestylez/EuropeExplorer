import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/slovakia/sobrance'
const CITY = { lat: '48.7447', lon: '22.1807' }
const CENTER = { lat: '48.7463006', lon: '22.1789641', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/9/9f/Sobrance%2C_N%C3%A1mestie_slobody.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Sobrance,_N%C3%A1mestie_slobody.jpg',
  author: 'Vojtěch Dočkal',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const COUNTRY = {
  cs: 'Slovensko', de: 'Slowakei', en: 'Slovakia',
  es: 'Eslovaquia', fr: 'Slovaquie', it: 'Slovacchia', nl: 'Slowakije'
}
const LANGS = {
  cs: {
    locale: 'cs_SK',
    title: 'Sobrance – tržní město Dolního Zemplína | Europe Explorer',
    description: 'Poznejte Sobrance: historické tržní město u Vihorlatu, Námestie slobody a jedinečné Gitarové múzeum.',
    kicker: 'Město na cestě mezi Zemplínem a Vihorlatem',
    lead: 'Sobrance vyrostly jako tržní osada na důležité cestě mezi Michalovci a Užhorodem. Dnes překvapí Gitarovým múzeem, vinařským zázemím a polohou na prahu krajiny pod Vihorlatem.',
    support: 'Na mapě Europe Exploreru prozkoumáte centrum Sobranec i další místa Dolního Zemplína.',
    cta: 'Prozkoumat na mapě',
    storyTitle: 'Od středověkých trhů ke kytarám a Vihorlatu',
    factLabel: 'Věděli jste?',
    fact: 'První expozici Gitarového múzea otevřel Janči Ferko v roce 1996.',
    imageAlt: 'Námestie slobody, hlavní náměstí v Sobrancích',
    back: 'Zpět na Slovensko',
    story: "Sobrance leží mezi Východoslovenskou nížinou a Podvihorlatskou pahorkatinou, nedaleko ukrajinské hranice. Vznikly jako tržní osada na cestě mezi Michalovci a Užhorodem: první přímá písemná zpráva o městě pochází podle historického výzkumu z roku 1409, doklad o zdejších trzích z roku 1411. Po staletí utvářel místní život obchod a zemědělství Dolního Zemplína. Dnes jsou Sobrance správním centrem okresu a vstupní branou do krajiny pod Vihorlatem. Neobvyklou kulturní zastávkou je Gitarové múzeum na Gorkého ulici. Janči Ferko zde otevřel první expozici roku 1996; vznikla tak sbírka kytar, dobových nástrojů, fotografií a dalších předmětů spojených s rockovou hudbou. Námestie slobody tvoří přirozené centrum města a okolní vinice připomínají vinařskou tradici regionu."
  },
  de: {
    locale: 'de_SK',
    title: 'Sobrance – historische Marktstadt am Vihorlat | Europe Explorer',
    description: 'Entdecken Sie Sobrance: die historische Marktstadt im Unteren Zemplín mit Gitarrenmuseum und Landschaft am Vihorlat.',
    kicker: 'Eine Stadt zwischen Zemplín und Vihorlat',
    lead: 'Sobrance entstand als Marktsiedlung an einer wichtigen Straße zwischen Michalovce und Uschhorod. Heute überraschen das Gitarrenmuseum, die Weinbautradition und die Lage am Fuß des Vihorlat.',
    support: 'Entdecken Sie auf der Europe-Explorer-Karte das Zentrum von Sobrance und weitere Orte im Unteren Zemplín.',
    cta: 'Auf der Karte entdecken',
    storyTitle: 'Von mittelalterlichen Märkten zu Gitarren und Vihorlat',
    factLabel: 'Schon gewusst?',
    fact: 'Janči Ferko eröffnete 1996 die erste Ausstellung des Gitarrenmuseums.',
    imageAlt: 'Der Freiheitsplatz, der Hauptplatz von Sobrance',
    back: 'Zurück zur Slowakei',
    story: "Sobrance liegt zwischen der Ostslowakischen Tiefebene und den Hügeln am Vihorlat, nahe der ukrainischen Grenze. Der Ort entwickelte sich als Marktsiedlung an der Straße zwischen Michalovce und Uschhorod: Die erste direkte schriftliche Erwähnung stammt nach historischen Forschungen aus dem Jahr 1409, ein Beleg für Märkte in Sobrance ist für 1411 überliefert. Handel und Landwirtschaft prägten das Leben im Unteren Zemplín. Eine ungewöhnliche kulturelle Station ist das Gitarrenmuseum in der Gorkého-Straße. Janči Ferko eröffnete dort 1996 die erste Ausstellung; daraus entstand eine Sammlung von Gitarren, historischen Instrumenten, Fotografien und Erinnerungsstücken der Rockmusik. Der Freiheitsplatz bildet das Zentrum der Stadt; Weinberge erinnern an die regionale Weinbautradition."
  },
  en: {
    locale: 'en_SK',
    title: 'Sobrance – a historic market town in Lower Zemplín | Europe Explorer',
    description: 'Explore Sobrance, a historic market town near the Vihorlat with a distinctive guitar museum and local wine-growing heritage.',
    kicker: 'A town between Zemplín and the Vihorlat',
    lead: 'Sobrance grew as a market settlement on an important route between Michalovce and Uzhhorod. Today, its guitar museum, wine-growing heritage and setting below the Vihorlat give the town a character of its own.',
    support: 'Explore the centre of Sobrance and other places in Lower Zemplín on the Europe Explorer map.',
    cta: 'Explore on the map',
    storyTitle: 'From medieval markets to guitars and the Vihorlat',
    factLabel: 'Did you know?',
    fact: 'Janči Ferko opened the first exhibition of the Guitar Museum in 1996.',
    imageAlt: 'Freedom Square, the main square in Sobrance',
    back: 'Back to Slovakia',
    story: "Sobrance lies between the East Slovak Lowland and the foothills of the Vihorlat, near the Ukrainian border. It developed as a market settlement on the route between Michalovce and Uzhhorod: historical research dates the first direct written record to 1409, while a record of markets held here dates to 1411. Trade and farming shaped Lower Zemplín for centuries. Today Sobrance is the administrative centre of its district and a gateway to the Vihorlat. An unusual cultural stop is the Guitar Museum on Gorkého Street. Janči Ferko opened its first exhibition in 1996; it grew into a collection of guitars, period instruments, photographs and objects connected with rock music. Freedom Square is the town centre, while nearby vineyards recall the region’s wine-growing tradition."
  },
  es: {
    locale: 'es_SK',
    title: 'Sobrance – ciudad histórica de mercado en el Bajo Zemplín | Europe Explorer',
    description: 'Descubre Sobrance, su historia de mercado, el Museo de la Guitarra y su entorno junto al Vihorlat.',
    kicker: 'Una ciudad entre Zemplín y el Vihorlat',
    lead: 'Sobrance nació como localidad de mercado en una ruta importante entre Michalovce y Užhorod. Hoy destacan su Museo de la Guitarra, la tradición vinícola y su ubicación al pie del Vihorlat.',
    support: 'Explora en el mapa de Europe Explorer el centro de Sobrance y otros lugares del Bajo Zemplín.',
    cta: 'Explorar en el mapa',
    storyTitle: 'De los mercados medievales a las guitarras y el Vihorlat',
    factLabel: '¿Sabías que…?',
    fact: 'Janči Ferko abrió la primera exposición del Museo de la Guitarra en 1996.',
    imageAlt: 'La Plaza de la Libertad, plaza principal de Sobrance',
    back: 'Volver a Eslovaquia',
    story: "Sobrance se encuentra entre la llanura de Eslovaquia Oriental y las colinas del Vihorlat, cerca de Ucrania. Surgió como localidad de mercado en la ruta entre Michalovce y Užhorod: la primera mención escrita directa identificada por la investigación histórica data de 1409, y un documento sobre los mercados locales es de 1411. El comercio y la agricultura del Bajo Zemplín marcaron la vida local. Hoy es el centro administrativo del distrito. Una parada cultural singular es el Museo de la Guitarra, en la calle Gorkého. Janči Ferko abrió allí la primera exposición en 1996; la colección reúne guitarras, instrumentos de época, fotografías y objetos relacionados con la historia del rock. La Plaza de la Libertad es el centro de la ciudad y los viñedos recuerdan la tradición vinícola regional."
  },
  fr: {
    locale: 'fr_SK',
    title: 'Sobrance – ancienne ville de marché du Bas-Zemplín | Europe Explorer',
    description: 'Découvrez Sobrance, son passé de ville de marché, son musée de la Guitare et les paysages du Vihorlat.',
    kicker: 'Une ville entre le Zemplín et le Vihorlat',
    lead: 'Sobrance s’est développée comme lieu de marché sur une route importante entre Michalovce et Oujhorod. Son musée de la Guitare, sa tradition viticole et sa situation au pied du Vihorlat lui donnent aujourd’hui son caractère.',
    support: 'Explorez sur la carte Europe Explorer le centre de Sobrance et d’autres lieux du Bas-Zemplín.',
    cta: 'Explorer sur la carte',
    storyTitle: 'Des marchés médiévaux aux guitares, au pied du Vihorlat',
    factLabel: 'Le saviez-vous ?',
    fact: 'Janči Ferko a ouvert la première exposition du musée de la Guitare en 1996.',
    imageAlt: 'La place de la Liberté, place principale de Sobrance',
    back: 'Retour en Slovaquie',
    story: "Sobrance se situe entre la plaine de Slovaquie orientale et les collines du Vihorlat, près de la frontière ukrainienne. La ville s’est développée comme lieu de marché sur la route entre Michalovce et Oujhorod : sa première mention écrite directe date de 1409, selon les recherches historiques ; un témoignage sur les marchés locaux date de 1411. Le commerce et l’agriculture ont façonné le Bas-Zemplín. Le musée de la Guitare, rue Gorkého, offre une halte culturelle singulière. Janči Ferko y a ouvert la première exposition en 1996 ; la collection rassemble guitares, instruments anciens, photographies et objets liés à l’histoire du rock. La place de la Liberté reste le cœur de la ville, tandis que les vignobles rappellent la tradition viticole locale."
  },
  it: {
    locale: 'it_SK',
    title: 'Sobrance – storica città di mercato nel Basso Zemplín | Europe Explorer',
    description: 'Scopri Sobrance, la sua storia di mercato, il Museo della Chitarra e il paesaggio ai piedi del Vihorlat.',
    kicker: 'Una città tra lo Zemplín e il Vihorlat',
    lead: 'Sobrance nacque come insediamento di mercato su un’importante strada tra Michalovce e Užhorod. Oggi il Museo della Chitarra, la tradizione vinicola e il paesaggio del Vihorlat ne definiscono il carattere.',
    support: 'Esplora sulla mappa Europe Explorer il centro di Sobrance e altri luoghi del Basso Zemplín.',
    cta: 'Esplora sulla mappa',
    storyTitle: 'Dai mercati medievali alle chitarre, ai piedi del Vihorlat',
    factLabel: 'Lo sapevi?',
    fact: 'Janči Ferko aprì la prima esposizione del Museo della Chitarra nel 1996.',
    imageAlt: 'Piazza della Libertà, la piazza principale di Sobrance',
    back: 'Torna in Slovacchia',
    story: "Sobrance si trova tra la pianura della Slovacchia orientale e le colline del Vihorlat, vicino al confine ucraino. Nacque come insediamento di mercato sulla strada tra Michalovce e Užhorod: secondo la ricerca storica, la prima attestazione scritta diretta risale al 1409; un documento sui mercati locali è del 1411. Il commercio e l’agricoltura del Basso Zemplín ne hanno segnato la vita. Oggi Sobrance è il centro amministrativo del distretto e una porta verso il Vihorlat. Il Museo della Chitarra in via Gorkého è una tappa culturale insolita. Janči Ferko vi aprì la prima esposizione nel 1996; la raccolta comprende chitarre, strumenti d’epoca, fotografie e oggetti legati alla storia del rock. Piazza della Libertà è il centro cittadino e i vigneti ricordano la tradizione vinicola locale."
  },
  nl: {
    locale: 'nl_SK',
    title: 'Sobrance – historische marktstad in Neder-Zemplín | Europe Explorer',
    description: 'Ontdek Sobrance, de historische marktstad met het Gitaarmuseum en het landschap aan de voet van de Vihorlat.',
    kicker: 'Een stad tussen Zemplín en de Vihorlat',
    lead: 'Sobrance groeide als marktplaats aan een belangrijke route tussen Michalovce en Oezjhorod. Tegenwoordig geven het Gitaarmuseum, de wijntraditie en de ligging bij de Vihorlat de stad haar eigen karakter.',
    support: 'Ontdek het centrum van Sobrance en andere plekken in Neder-Zemplín op de Europe Explorer-kaart.',
    cta: 'Ontdek op de kaart',
    storyTitle: 'Van middeleeuwse markten tot gitaren en de Vihorlat',
    factLabel: 'Wist je dat?',
    fact: 'Janči Ferko opende in 1996 de eerste tentoonstelling van het Gitaarmuseum.',
    imageAlt: 'Het Vrijheidsplein, het centrale plein van Sobrance',
    back: 'Terug naar Slowakije',
    story: "Sobrance ligt tussen de Oost-Slowaakse Laagvlakte en de heuvels van de Vihorlat, dicht bij de Oekraïense grens. De plaats groeide als marktnederzetting aan de route tussen Michalovce en Oezjhorod: historisch onderzoek dateert de eerste rechtstreekse schriftelijke vermelding op 1409; een document over markten stamt uit 1411. Handel en landbouw bepaalden eeuwenlang het leven in Neder-Zemplín. Het Gitaarmuseum aan de Gorkého-straat is een bijzondere culturele halte. Janči Ferko opende er in 1996 de eerste tentoonstelling; de collectie omvat gitaren, historische instrumenten, foto's en andere voorwerpen uit de rockgeschiedenis. Het Vrijheidsplein vormt het centrum van de stad en wijngaarden herinneren aan de regionale wijntraditie."
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'SK', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })

  const region = regionRegistry.regions.find(item => item.id === 'sk-kosice-region')
  if (!region || region.record_status !== 'active' || !['source_implemented', 'published'].includes(region.publication_status)) {
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  }
  const t = LANGS[lang]
  const regionName = region.localized_names?.[lang] || region.name
  const canonical = SITE + '/' + lang + SLUG
  const regionUrl = SITE + '/' + lang + region.route
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/slovakia' },
    { '@type': 'ListItem', position: 2, name: regionName, item: regionUrl },
    { '@type': 'ListItem', position: 3, name: 'Sobrance', item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Sobrance', alternateName: ['Szobránc', 'Sobranec'], description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: Number(CITY.lat), longitude: Number(CITY.lon) }, containedInPlace: { '@type': 'AdministrativeArea', name: regionName } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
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
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/slovakia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}${region.route}">${escapeHtml(regionName)}</a><span aria-hidden="true">›</span><span aria-current="page">Sobrance</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Sobrance</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4608" height="2592" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/slovakia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
