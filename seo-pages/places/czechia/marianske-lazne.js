import { westBohemiaBreadcrumb, westBohemiaRelated, westBohemiaBreadcrumbSchema } from '../../_lib/west-bohemia-navigation.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/marianske-lazne'

// The map view is centred on the historic spa heart, not on the wider municipal area.
const CENTER = { lat: '49.9773', lon: '12.7065', zoom: '17' }

const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Mariánské Lázně – město pramenů, parků a velkolepých kolonád | Europe Explorer',
    description: 'Objevte Mariánské Lázně, lázeňské město vybudované v zeleném údolí kolem minerálních pramenů, s ikonickou kolonádou a dědictvím UNESCO.',
    kicker: 'Město, které vyrostlo z mokřadů v lázeňskou perlu',
    lead: 'V zeleném údolí západních Čech vzniklo město, jehož podobu od počátku určovaly minerální prameny, promyšlené parky a elegantní lázeňská architektura.',
    hook: 'Mariánské Lázně nejsou starobylým městem, které by se kolem lázní rozrostlo až dodatečně. Naopak – celé jejich srdce bylo na počátku 19. století naplánováno jako harmonický lázeňský celek. V údolí, kde místní znali kyselky už ve středověku, postavil lékař Johann Josef Nehr u Křížového pramene první zděný lázeňský dům zvaný Zlatá koule. Opat tepelského kláštera Karel Kašpar Reitenberger podpořil vznik nové obce a zahradník Václav Skalník spolu s architektem Jiřím Fischerem a stavitelem Antonem Turnerem proměnili nehostinné bažinaté údolí v parkové město. Kolonády, pavilony, prameny a zelené promenády tu dodnes tvoří jeden promyšlený celek. Právě tato výjimečná souhra architektury a krajiny přispěla k tomu, že se Mariánské Lázně v roce 2021 staly součástí světového dědictví UNESCO.',
    factLabel: 'Věděli jste?',
    fact: 'Britský král Eduard VII. navštívil Mariánské Lázně poprvé v roce 1897 a poté se sem vrátil ještě osmkrát. Jeho pobyty pomohly upevnit mezinárodní věhlas města.',
    support: 'Další zajímavosti z města i okolí postupně doplňujeme na mapu Europe Exploreru.',
    cta: 'Prozkoumat na mapě',
    back: 'Zpět na Europe Explorer',
    imageAlt: 'Novobarokní hlavní kolonáda v Mariánských Lázních, známá také jako litinová kolonáda'
  },
  de: {
    locale: 'de_DE',
    title: 'Marienbad – Quellen, Parkanlagen und prachtvolle Kolonnaden | Europe Explorer',
    description: 'Entdecken Sie Marienbad, den böhmischen Kurort im grünen Tal mit Mineralquellen, der berühmten Kolonnade und UNESCO-Welterbe.',
    kicker: 'Wie aus einem sumpfigen Tal ein eleganter Kurort wurde',
    lead: 'In einem grünen Tal Westböhmens entstand eine Stadt, deren Charakter von Mineralquellen, sorgfältig angelegten Parks und eleganter Kurarchitektur geprägt wird.',
    hook: 'Marienbad ist keine alte Stadt, die erst später um einen Badebetrieb herumgewachsen wäre. Sein Herz wurde zu Beginn des 19. Jahrhunderts vielmehr als zusammenhängender Kurort geplant. In dem Tal, dessen Sauerbrunnen schon im Mittelalter bekannt waren, errichtete der Arzt Johann Josef Nehr am Kreuzbrunnen das erste gemauerte Badehaus, den Goldenen Globus. Abt Karel Kašpar Reitenberger vom Kloster Tepl unterstützte die Gründung des neuen Ortes. Gemeinsam verwandelten der Gärtner Václav Skalník, der Architekt Jiří Fischer und der Baumeister Anton Turner das unwirtliche Sumpftal in eine Parkstadt. Kolonnaden, Pavillons, Quellen und grüne Promenaden bilden bis heute ein bewusst gestaltetes Ganzes. Dieses Zusammenspiel von Architektur und Landschaft gehört zu den Gründen, weshalb Marienbad 2021 in das UNESCO-Welterbe aufgenommen wurde.',
    factLabel: 'Wussten Sie schon?',
    fact: 'Der britische König Eduard VII. besuchte Marienbad erstmals 1897 und kehrte anschließend noch achtmal zurück. Seine Aufenthalte stärkten den internationalen Ruf des Kurortes.',
    support: 'Weitere Sehenswürdigkeiten aus der Stadt und ihrer Umgebung ergänzen wir nach und nach auf der Europe-Explorer-Karte.',
    cta: 'Auf der Karte entdecken',
    back: 'Zurück zu Europe Explorer',
    imageAlt: 'Die prachtvolle neobarocke Hauptkolonnade in Marienbad, auch als gusseiserne Kolonnade bekannt'
  },
  en: {
    locale: 'en_US',
    title: 'Mariánské Lázně – Mineral springs, green parks and grand colonnades | Europe Explorer',
    description: 'Discover Mariánské Lázně, the West Bohemian spa town shaped by mineral springs, landscaped parks, its celebrated colonnade and UNESCO heritage.',
    kicker: 'A spa town shaped from a marshy valley',
    lead: 'In a green valley of West Bohemia grew a town whose identity was planned around mineral springs, landscaped parks and graceful spa architecture.',
    hook: 'Mariánské Lázně is not an ancient town that gradually expanded around an established spa. Its very heart was planned in the early 19th century as a coherent landscape for visitors seeking the mineral waters. Local people had known the valley’s springs since the Middle Ages, but it was physician Johann Josef Nehr who helped turn them into a destination, building the first substantial spa house, the Golden Globe, near the Cross Spring. Abbot Karel Kašpar Reitenberger of Teplá Monastery backed the creation of the new settlement. Gardener Václav Skalník, architect Jiří Fischer and builder Anton Turner then transformed the marshy valley into a carefully composed park town. Colonnades, pavilions, springs and leafy promenades still belong to one connected design. This remarkable relationship between architecture and landscape helped earn Mariánské Lázně a place on the UNESCO World Heritage List in 2021.',
    factLabel: 'Did you know?',
    fact: 'King Edward VII of Britain first visited Mariánské Lázně in 1897 and returned eight more times. His stays helped make the spa town an international destination.',
    support: 'We are gradually adding more places of interest from the town and its surroundings to the Europe Explorer map.',
    cta: 'Explore on the map',
    back: 'Back to Europe Explorer',
    imageAlt: 'The ornate Neo-Baroque Main Colonnade in Mariánské Lázně, also known as the Cast-Iron Colonnade'
  },
  es: {
    locale: 'es_ES',
    title: 'Mariánské Lázně – Manantiales, parques y grandes columnatas | Europe Explorer',
    description: 'Descubre Mariánské Lázně, ciudad balneario de Bohemia occidental, creada alrededor de manantiales minerales, parques y una célebre columnata, Patrimonio Mundial de la UNESCO.',
    kicker: 'De un valle pantanoso a una elegante ciudad termal',
    lead: 'En un valle verde de Bohemia occidental nació una ciudad concebida alrededor de manantiales minerales, parques cuidados y una elegante arquitectura balnearia.',
    hook: 'Mariánské Lázně no es una ciudad antigua que creciera poco a poco alrededor de unos baños ya existentes. Su corazón se diseñó a comienzos del siglo XIX como un conjunto termal coherente. Los habitantes conocían los manantiales del valle desde la Edad Media, pero el médico Johann Josef Nehr impulsó su aprovechamiento y construyó junto al Manantial de la Cruz la primera casa balnearia de obra, llamada la Esfera Dorada. El abad Karel Kašpar Reitenberger, del monasterio de Teplá, apoyó la creación de la nueva población. Después, el jardinero Václav Skalník, el arquitecto Jiří Fischer y el constructor Anton Turner transformaron el terreno pantanoso en una ciudad-parque cuidadosamente trazada. Columnatas, pabellones, fuentes y paseos arbolados siguen formando un conjunto armonioso. Esta relación excepcional entre arquitectura y paisaje contribuyó a su inclusión en el Patrimonio Mundial de la UNESCO en 2021.',
    factLabel: '¿Sabías que…?',
    fact: 'El rey británico Eduardo VII visitó Mariánské Lázně por primera vez en 1897 y regresó otras ocho veces. Sus estancias reforzaron la fama internacional del balneario.',
    support: 'Estamos incorporando progresivamente al mapa de Europe Explorer más lugares de interés de la ciudad y sus alrededores.',
    cta: 'Explorar en el mapa',
    back: 'Volver a Europe Explorer',
    imageAlt: 'La ornamentada Columnata Principal neobarroca de Mariánské Lázně, también conocida como Columnata de Hierro Fundido'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Mariánské Lázně – Sources minérales, parcs et grandes colonnades | Europe Explorer',
    description: 'Découvrez Mariánské Lázně, ville thermale de Bohême occidentale façonnée par ses sources minérales, ses parcs et sa célèbre colonnade, inscrite au patrimoine mondial de l’UNESCO.',
    kicker: 'D’une vallée marécageuse à une élégante ville d’eaux',
    lead: 'Dans une vallée verdoyante de Bohême occidentale s’est développée une ville pensée autour de sources minérales, de parcs aménagés et d’une élégante architecture thermale.',
    hook: 'Mariánské Lázně n’est pas une vieille ville qui se serait progressivement développée autour d’un établissement thermal préexistant. Son cœur fut au contraire conçu, au début du XIXe siècle, comme un ensemble entièrement dédié aux eaux minérales. Les habitants connaissaient les sources de la vallée depuis le Moyen Âge, mais le médecin Johann Josef Nehr contribua à leur mise en valeur et fit construire près de la source de la Croix la première véritable maison de bains, appelée le Globe d’Or. L’abbé Karel Kašpar Reitenberger, du monastère de Teplá, soutint la création de la nouvelle commune. Le jardinier Václav Skalník, l’architecte Jiří Fischer et le constructeur Anton Turner transformèrent ensuite le terrain marécageux en une ville-parc soigneusement dessinée. Colonnades, pavillons, sources et promenades arborées forment encore un ensemble cohérent. Cette relation remarquable entre architecture et paysage a contribué à l’inscription de Mariánské Lázně au patrimoine mondial de l’UNESCO en 2021.',
    factLabel: 'Le saviez-vous ?',
    fact: 'Le roi britannique Édouard VII visita Mariánské Lázně pour la première fois en 1897, puis y revint encore huit fois. Ses séjours renforcèrent la renommée internationale de la station thermale.',
    support: 'Nous enrichissons progressivement la carte Europe Explorer avec de nouveaux lieux d’intérêt de la ville et de ses environs.',
    cta: 'Explorer sur la carte',
    back: 'Retour à Europe Explorer',
    imageAlt: 'La monumentale colonnade principale néobaroque de Mariánské Lázně, également appelée colonnade de fonte'
  },
  it: {
    locale: 'it_IT',
    title: 'Mariánské Lázně – Sorgenti minerali, parchi e grandi colonnati | Europe Explorer',
    description: 'Scopri Mariánské Lázně, località termale della Boemia occidentale nata attorno a sorgenti minerali, parchi e al celebre colonnato, Patrimonio mondiale UNESCO.',
    kicker: 'Da una valle paludosa a un’elegante città termale',
    lead: 'In una valle verde della Boemia occidentale è nata una città progettata attorno a sorgenti minerali, parchi curati e raffinata architettura termale.',
    hook: 'Mariánské Lázně non è un’antica città cresciuta gradualmente attorno a stabilimenti termali già esistenti. Il suo cuore fu invece progettato all’inizio del XIX secolo come un insieme unitario dedicato alle cure. Gli abitanti conoscevano le sorgenti della valle fin dal Medioevo, ma il medico Johann Josef Nehr ne promosse l’utilizzo e fece costruire vicino alla Sorgente della Croce il primo vero edificio per gli ospiti, chiamato Globo d’Oro. L’abate Karel Kašpar Reitenberger del monastero di Teplá sostenne la nascita del nuovo centro. Il giardiniere Václav Skalník, l’architetto Jiří Fischer e il costruttore Anton Turner trasformarono poi la valle paludosa in una città-giardino attentamente progettata. Colonnati, padiglioni, sorgenti e viali alberati formano ancora oggi un insieme armonioso. Questo rapporto speciale tra architettura e paesaggio ha contribuito all’inserimento di Mariánské Lázně nel Patrimonio mondiale UNESCO nel 2021.',
    factLabel: 'Lo sapevi?',
    fact: 'Il re britannico Edoardo VII visitò Mariánské Lázně per la prima volta nel 1897 e vi tornò altre otto volte. I suoi soggiorni contribuirono alla fama internazionale della località.',
    support: 'Stiamo arricchendo progressivamente la mappa Europe Explorer con nuovi luoghi d’interesse della città e dei dintorni.',
    cta: 'Esplora sulla mappa',
    back: 'Torna a Europe Explorer',
    imageAlt: 'La monumentale Colonnata Principale neobarocca di Mariánské Lázně, nota anche come Colonnato in ghisa'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Mariánské Lázně – Mineraalbronnen, parken en monumentale colonnades | Europe Explorer',
    description: 'Ontdek Mariánské Lázně, het kuuroord in West-Bohemen dat rond mineraalbronnen, parken en de beroemde colonnade is ontworpen en UNESCO-werelderfgoed is.',
    kicker: 'Van moerassig dal tot elegante kuurstad',
    lead: 'In een groen dal van West-Bohemen ontstond een stad die vanaf het begin werd gevormd door mineraalbronnen, aangelegde parken en verfijnde kuurarchitectuur.',
    hook: 'Mariánské Lázně is geen oude stad die geleidelijk rond een bestaand kuuroord is gegroeid. Het hart van de plaats werd aan het begin van de 19e eeuw juist als een samenhangend kuurlandschap ontworpen. De plaatselijke bevolking kende de bronnen in het dal al sinds de middeleeuwen, maar arts Johann Josef Nehr stimuleerde het gebruik ervan en liet bij de Kruisbron het eerste stenen gastenverblijf bouwen, de Gouden Bol. Abt Karel Kašpar Reitenberger van het klooster Teplá steunde de stichting van de nieuwe nederzetting. Tuinier Václav Skalník, architect Jiří Fischer en bouwmeester Anton Turner veranderden het moerassige dal vervolgens in een zorgvuldig aangelegde parkstad. Colonnades, paviljoens, bronnen en groene wandelroutes vormen nog altijd één ontworpen geheel. Deze bijzondere samenhang tussen architectuur en landschap droeg bij aan de UNESCO-werelderfgoedstatus in 2021.',
    factLabel: 'Wist je dat?',
    fact: 'De Britse koning Edward VII bezocht Mariánské Lázně voor het eerst in 1897 en keerde daarna nog acht keer terug. Zijn bezoeken versterkten de internationale reputatie van het kuuroord.',
    support: 'We voegen geleidelijk meer bezienswaardigheden uit de stad en omgeving toe aan de Europe Explorer-kaart.',
    cta: 'Verken op de kaart',
    back: 'Terug naar Europe Explorer',
    imageAlt: 'De rijk versierde neobarokke Hoofdcolonnade in Mariánské Lázně, ook bekend als de Gietijzeren Colonnade'
  }
}

const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Kolonnade_Eingang_Marianske_Lazne.jpg/1280px-Kolonnade_Eingang_Marianske_Lazne.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Kolonnade_Eingang_Marianske_Lazne.jpg',
  author: 'Superbass',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}

const style = `<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:48px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(320px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;margin-top:22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:50px}.cta:hover{background:#ffc17d}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}.photo-wrap{margin:0;min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.photo-wrap{width:100%}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:36px 22px 44px}.foot{align-items:flex-start;flex-direction:column}}
</style>`

const SUPPORTED = Object.keys(LANGS)

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = SUPPORTED.includes(String(params.lang || '').toLowerCase()) ? String(params.lang).toLowerCase() : null
  if (!lang) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const relatedHtml = await westBohemiaRelated(lang, 'cz-marianske-lazne')
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'City',
    name: 'Mariánské Lázně',
    alternateName: ['Marienbad'],
    containedInPlace: { '@type': 'AdministrativeArea', name: 'Karlovy Vary Region' },
    description: t.description,
    url: canonical
  }
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>${westBohemiaBreadcrumbSchema(lang, 'cz-marianske-lazne')}
${style}
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><div class="crumb">${westBohemiaBreadcrumb(lang, 'cz-marianske-lazne')}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Mariánské Lázně</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="853" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><div class="story-grid"><article><h2 id="story-title">${escapeHtml(t.kicker)}</h2><p>${escapeHtml(t.hook)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></div></section>
${relatedHtml}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
