import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/trebic'
const CENTER = { lat: '49.2172', lon: '15.8789', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/T%C5%99eb%C3%AD%C4%8D%2C_pohled_ze_%C5%BEidovsk%C3%A9_%C4%8Dtvrti_%281%29.jpg/1280px-T%C5%99eb%C3%AD%C4%8D%2C_pohled_ze_%C5%BEidovsk%C3%A9_%C4%8Dtvrti_%281%29.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:T%C5%99eb%C3%AD%C4%8D,_pohled_ze_%C5%BEidovsk%C3%A9_%C4%8Dtvrti_(1).jpg',
  author: 'Palickap',
  license: 'CC BY 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/'
}
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}

const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Třebíč – UNESCO, židovská čtvrť a bazilika sv. Prokopa | Europe Explorer',
    description: 'Objevte Třebíč: židovskou čtvrť, starý hřbitov a baziliku sv. Prokopa, jedinečný soubor památek UNESCO na březích Jihlavy.',
    kicker: 'Město, kde se dvě historické kultury otiskly do jedné krajiny',
    lead: 'Na obou březích Jihlavy se v Třebíči setkávají příběhy židovské a křesťanské komunity. Úzké uličky někdejší židovské čtvrti, starý hřbitov a románsko-gotická bazilika sv. Prokopa tvoří mimořádný celek, který UNESCO zapsalo na seznam světového dědictví.',
    support: 'Na mapě Europe Exploreru můžete prozkoumat historickou Třebíč i další zajímavá místa v okolí; mapový obsah průběžně rozšiřujeme.',
    cta: 'Prozkoumat Třebíč na mapě',
    storyTitle: 'Dvě komunity, jedna řeka a dědictví, které přežilo staletí',
    story: "Třebíč vyrostla kolem benediktinského kláštera, který moravští Přemyslovci založili roku 1101 nad údolím Jihlavy. Na protějším břehu se ve středověku rozvíjela židovská obec. Její čtvrť se vtěsnala mezi řeku a příkrý svah; úzké uličky, průchody a těsně sousedící domy dodnes uchovávají původní půdorys. Nad střechami stojí bazilika sv. Prokopa s románskou stavbou a gotickými prvky, připomínka někdejšího klášterního centra. Blízkost dvou náboženských světů dala městu osobitou tvář. Druhá světová válka však židovskou komunitu zničila a deportace roku 1942 přerušily její staletý příběh. Zachované ulice, synagogy, hřbitov a bazilika připomínají kulturní život i jeho tragický konec. Roku 2003 byly židovská čtvrť, hřbitov a bazilika společně zapsány na seznam světového dědictví UNESCO.",
    factLabel: 'Věděli jste?',
    fact: 'Židovský hřbitov v Třebíči uchovává přibližně 4 000 náhrobků. Jeho starší část pochází už z 15. století.',
    imageAlt: 'Pohled na historickou Třebíč z prostoru židovské čtvrti',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_DE',
    title: 'Třebíč – UNESCO, jüdisches Viertel und St.-Prokop-Basilika | Europe Explorer',
    description: 'Entdecken Sie Třebíč mit jüdischem Viertel, altem Friedhof und St.-Prokop-Basilika – ein außergewöhnliches UNESCO-Ensemble an der Jihlava.',
    kicker: 'Eine Stadt, in der zwei Kulturen ihre Spuren hinterließen',
    lead: 'An beiden Ufern der Jihlava begegnen sich in Třebíč die Geschichten jüdischer und christlicher Gemeinschaften. Die engen Gassen des ehemaligen jüdischen Viertels, der alte Friedhof und die romanisch-gotische St.-Prokop-Basilika bilden ein außergewöhnliches Ensemble, das zum UNESCO-Welterbe gehört.',
    support: 'Auf der Europe-Explorer-Karte können Sie das historische Třebíč und weitere interessante Orte der Umgebung entdecken; die Karteninhalte werden laufend erweitert.',
    cta: 'Třebíč auf der Karte entdecken',
    storyTitle: 'Zwei Gemeinschaften, ein Fluss und ein Erbe über viele Jahrhunderte',
    story: "Třebíč entstand im Umfeld eines Benediktinerklosters, das die mährischen Přemysliden 1101 oberhalb des Jihlava-Tals gründeten. Am anderen Ufer entwickelte sich im Mittelalter eine jüdische Gemeinde. Ihr Viertel lag zwischen Fluss und Hang; enge Gassen, Durchgänge und dicht stehende Häuser bewahren den historischen Grundriss. Über den Dächern erhebt sich die St.-Prokop-Basilika mit romanischer Struktur und gotischen Elementen. Die Nähe dieser religiösen Welten prägt Třebíč. Der Zweite Weltkrieg zerstörte das jüdische Gemeindeleben; die Deportationen von 1942 beendeten eine jahrhundertealte Geschichte. Straßen, Synagogen, Friedhof und Basilika erzählen von kulturellem Leben und seinem tragischen Bruch. 2003 wurden das jüdische Viertel, der Friedhof und die Basilika gemeinsam in die UNESCO-Welterbeliste aufgenommen.",
    factLabel: 'Wussten Sie schon?',
    fact: 'Der jüdische Friedhof von Třebíč bewahrt rund 4.000 Grabsteine. Sein ältester Teil stammt bereits aus dem 15. Jahrhundert.',
    imageAlt: 'Blick auf das historische Třebíč vom Bereich des jüdischen Viertels',
    back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_US',
    title: 'Třebíč – UNESCO heritage, Jewish Quarter and St Procopius Basilica | Europe Explorer',
    description: 'Explore Třebíč, where the Jewish Quarter, old cemetery and St Procopius Basilica form an exceptional UNESCO heritage ensemble beside the Jihlava.',
    kicker: 'A town shaped by two communities and one river',
    lead: 'On the banks of the Jihlava, Třebíč brings together the stories of Jewish and Christian communities. The lanes of the former Jewish Quarter, its historic cemetery and the Romanesque-Gothic Basilica of St Procopius form an exceptional ensemble recognised by UNESCO.',
    support: 'Explore historic Třebíč and other places nearby on the Europe Explorer map; mapped content is being expanded over time.',
    cta: 'Explore Třebíč on the map',
    storyTitle: 'Two communities, one river and a heritage that endured',
    story: "Třebíč grew around a Benedictine monastery founded in 1101 by the Moravian Přemyslid princes above the Jihlava valley. Across the river, a Jewish community developed in the Middle Ages. Its quarter occupied a narrow strip between water and hillside; tight lanes, passages and closely packed houses still preserve its historic layout. Above the rooftops stands the Basilica of St Procopius, with Romanesque structure and Gothic details recalling the former monastery. The closeness of these religious worlds gives Třebíč its character. The Second World War destroyed Jewish community life; the deportations of 1942 broke a history lasting centuries. The surviving streets, synagogues, cemetery and basilica speak of cultural life and its tragic rupture. In 2003, the Jewish Quarter, Jewish Cemetery and Basilica of St Procopius were inscribed together on the UNESCO World Heritage List.",
    factLabel: 'Did you know?',
    fact: 'Třebíč’s Jewish Cemetery contains around 4,000 tombstones, and its older section dates back to the 15th century.',
    imageAlt: 'View of historic Třebíč from the Jewish Quarter',
    back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_ES',
    title: 'Třebíč – Patrimonio UNESCO, barrio judío y basílica de San Procopio | Europe Explorer',
    description: 'Descubre Třebíč: el barrio judío, el antiguo cementerio y la basílica de San Procopio, un conjunto excepcional declarado Patrimonio Mundial por la UNESCO.',
    kicker: 'Una ciudad marcada por dos comunidades y un río',
    lead: 'A orillas del río Jihlava, Třebíč reúne las historias de las comunidades judía y cristiana. Las callejuelas del antiguo barrio judío, su cementerio histórico y la basílica románico-gótica de San Procopio forman un conjunto excepcional reconocido por la UNESCO.',
    support: 'Explora la Třebíč histórica y otros lugares de los alrededores en el mapa de Europe Explorer; el contenido cartográfico se amplía progresivamente.',
    cta: 'Explorar Třebíč en el mapa',
    storyTitle: 'Dos comunidades, un río y un legado que atravesó los siglos',
    story: "Třebíč creció alrededor de un monasterio benedictino fundado en 1101 por los príncipes přemyslidas de Moravia, sobre el valle del Jihlava. En la otra orilla se desarrolló una comunidad judía medieval. Su barrio ocupó una franja estrecha entre el río y la ladera; callejuelas, pasajes y casas próximas conservan el trazado histórico. Sobre los tejados se alza la basílica de San Procopio, con estructura románica y elementos góticos que recuerdan el antiguo monasterio. La cercanía de estos mundos religiosos define Třebíč. La Segunda Guerra Mundial destruyó la comunidad judía; las deportaciones de 1942 interrumpieron una historia de siglos. Las calles, sinagogas, el cementerio y la basílica conservados hablan de vida cultural y de su trágica ruptura. En 2003, el barrio judío, el cementerio y la basílica fueron inscritos juntos en la Lista del Patrimonio Mundial de la UNESCO.",
    factLabel: '¿Sabías que…?',
    fact: 'El cementerio judío de Třebíč conserva alrededor de 4.000 lápidas; su parte más antigua se remonta al siglo XV.',
    imageAlt: 'Vista de la Třebíč histórica desde el barrio judío',
    back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Třebíč – Patrimoine UNESCO, quartier juif et basilique Saint-Procope | Europe Explorer',
    description: 'Découvrez Třebíč et son quartier juif, son ancien cimetière et la basilique Saint-Procope, un ensemble exceptionnel inscrit au patrimoine mondial de l’UNESCO.',
    kicker: 'Une ville façonnée par deux communautés et une rivière',
    lead: 'Sur les rives de la Jihlava, Třebíč fait se rencontrer les histoires des communautés juive et chrétienne. Les ruelles de l’ancien quartier juif, son cimetière historique et la basilique romano-gothique Saint-Procope forment un ensemble exceptionnel reconnu par l’UNESCO.',
    support: 'Explorez la Třebíč historique et les lieux des environs sur la carte Europe Explorer ; son contenu est enrichi progressivement.',
    cta: 'Explorer Třebíč sur la carte',
    storyTitle: 'Deux communautés, une rivière et un héritage séculaire',
    story: "Třebíč s’est développée autour d’un monastère bénédictin fondé en 1101 par les princes přemyslides de Moravie, au-dessus de la vallée de la Jihlava. Sur l’autre rive s’est formée une communauté juive au Moyen Âge. Son quartier occupait une bande étroite entre la rivière et le versant ; ruelles, passages et maisons serrées conservent le tracé ancien. Au-dessus des toits se dresse la basilique Saint-Procope, de structure romane avec des éléments gothiques. La proximité de ces univers religieux donne à Třebíč son caractère. La Seconde Guerre mondiale a détruit la communauté juive ; les déportations de 1942 ont interrompu une histoire séculaire. Les rues, synagogues, le cimetière et la basilique témoignent d’une vie culturelle riche et de sa rupture tragique. En 2003, le quartier juif, le cimetière et la basilique ont été inscrits ensemble au patrimoine mondial de l’UNESCO.",
    factLabel: 'Le saviez-vous ?',
    fact: 'Le cimetière juif de Třebíč conserve environ 4 000 pierres tombales ; sa partie la plus ancienne remonte au XVe siècle.',
    imageAlt: 'Vue sur la Třebíč historique depuis le quartier juif',
    back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_IT',
    title: 'Třebíč – Patrimonio UNESCO, quartiere ebraico e basilica di San Procopio | Europe Explorer',
    description: 'Scopri Třebíč, il quartiere ebraico, il vecchio cimitero e la basilica di San Procopio: un eccezionale complesso riconosciuto dall’UNESCO.',
    kicker: 'Una città segnata da due comunità e da un fiume',
    lead: 'Lungo le rive della Jihlava, Třebíč intreccia le storie delle comunità ebraica e cristiana. I vicoli dell’antico quartiere ebraico, il cimitero storico e la basilica romanico-gotica di San Procopio formano un complesso eccezionale riconosciuto dall’UNESCO.',
    support: 'Esplora la Třebíč storica e altri luoghi nei dintorni sulla mappa di Europe Explorer; i contenuti cartografici vengono ampliati progressivamente.',
    cta: 'Esplora Třebíč sulla mappa',
    storyTitle: 'Due comunità, un fiume e un patrimonio durato secoli',
    story: "Třebíč si sviluppò attorno a un monastero benedettino fondato nel 1101 dai principi přemyslidi di Moravia sopra la valle della Jihlava. Sull’altra riva nacque nel Medioevo una comunità ebraica. Il suo quartiere occupava una fascia stretta tra il fiume e il pendio; vicoli, passaggi e case ravvicinate conservano l’impianto storico. Sopra i tetti si erge la basilica di San Procopio, con struttura romanica ed elementi gotici che ricordano l’antico monastero. La vicinanza di questi mondi religiosi definisce Třebíč. La Seconda guerra mondiale distrusse la comunità ebraica; le deportazioni del 1942 interruppero una storia secolare. Strade, sinagoghe, cimitero e basilica raccontano una ricca vita culturale e la sua tragica frattura. Nel 2003 il quartiere ebraico, il cimitero e la basilica furono iscritti insieme nella Lista del Patrimonio Mondiale UNESCO.",
    factLabel: 'Lo sapevi?',
    fact: 'Il cimitero ebraico di Třebíč conserva circa 4.000 lapidi; la sua parte più antica risale al XV secolo.',
    imageAlt: 'Veduta della Třebíč storica dal quartiere ebraico',
    back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Třebíč – UNESCO-erfgoed, Joodse wijk en Sint-Procopiusbasiliek | Europe Explorer',
    description: 'Ontdek Třebíč: de Joodse wijk, de oude begraafplaats en de Sint-Procopiusbasiliek, een bijzonder UNESCO-werelderfgoedensemble.',
    kicker: 'Een stad gevormd door twee gemeenschappen en één rivier',
    lead: 'Aan de oevers van de Jihlava komen in Třebíč de verhalen van Joodse en christelijke gemeenschappen samen. De smalle straten van de voormalige Joodse wijk, de historische begraafplaats en de romaans-gotische Sint-Procopiusbasiliek vormen een bijzonder ensemble dat door UNESCO is erkend.',
    support: 'Ontdek het historische Třebíč en andere plekken in de omgeving op de Europe Explorer-kaart; de kaartinhoud wordt geleidelijk uitgebreid.',
    cta: 'Ontdek Třebíč op de kaart',
    storyTitle: 'Twee gemeenschappen, één rivier en een eeuwenoud erfgoed',
    story: "Třebíč groeide rond een benedictijnenklooster dat in 1101 door de Moravische Přemysliden werd gesticht boven het Jihlavadal. Aan de overkant ontwikkelde zich in de middeleeuwen een Joodse gemeenschap. Haar wijk lag op een smalle strook tussen rivier en helling; straatjes, doorgangen en dicht opeenstaande huizen bewaren het historische patroon. Boven de daken staat de Sint-Procopiusbasiliek, met een romaanse structuur en gotische elementen die herinneren aan het vroegere klooster. De nabijheid van deze religieuze werelden bepaalt Třebíč. De Tweede Wereldoorlog vernietigde het Joodse gemeenschapsleven; de deportaties van 1942 braken een geschiedenis van eeuwen af. Straten, synagogen, begraafplaats en basiliek vertellen over cultureel leven en de tragische breuk. In 2003 werden de Joodse wijk, de begraafplaats en de basiliek samen opgenomen op de UNESCO-Werelderfgoedlijst.",
    factLabel: 'Wist je dat?',
    fact: 'De Joodse begraafplaats van Třebíč telt ongeveer 4.000 grafstenen. Het oudste deel dateert al uit de 15e eeuw.',
    imageAlt: 'Uitzicht op het historische Třebíč vanaf de Joodse wijk',
    back: 'Terug naar Europe Explorer'
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
    { '@type': 'ListItem', position: 2, name: 'Třebíč', item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Třebíč', alternateName: ['Trebitsch', 'Trebic'], description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 49.2149, longitude: 15.8817 }, containedInPlace: { '@type': 'Country', name: 'Czechia' } },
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
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:48px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:30px 22px 34px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">Třebíč</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Třebíč</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="960" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
