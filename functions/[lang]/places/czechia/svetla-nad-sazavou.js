import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/svetla-nad-sazavou'
const DESTINATION_ID = 'cz-svetla-nad-sazavou'
const REGION_ID = 'cz-vysocina'
const CENTER = { lat: '49.6677', lon: '15.4042', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Sv%C4%9Btl%C3%A1_nad_S%C3%A1zavou_-_z%C3%A1mek.jpg/1280px-Sv%C4%9Btl%C3%A1_nad_S%C3%A1zavou_-_z%C3%A1mek.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Sv%C4%9Btl%C3%A1_nad_S%C3%A1zavou_-_z%C3%A1mek.jpg',
  author: 'BíláVrána',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Světlá nad Sázavou – zámek, sklářství a město kamene | Europe Explorer',
    description: 'Objevte Světlou nad Sázavou: renesanční zámek na břehu Sázavy, dědictví rodu Trčků z Lípy a tradici sklářství, granátů a kamenictví.',
    kicker: 'Město, kde se příběh šlechtického sídla potkává se sklem a kamenem',
    lead: 'Na březích Sázavy vyrostlo město s renesančním zámkem, příběhem rodu Trčků z Lípy a řemeslnou tradicí, která dala Světlé jméno města skla a kamene.',
    storyTitle: 'Město skla a kamene',
    factLabel: 'Věděli jste?',
    fact: 'Ve Světlé se téměř dvě století brousily české granáty a další polodrahokamy.',
    support: 'Mapové zajímavosti z města a okolí postupně doplňujeme na mapu Europe Exploreru.',
    cta: 'Prozkoumat na mapě',
    back: 'Zpět na Europe Explorer',
    imageAlt: 'Novorenesanční čtyřkřídlý zámek Světlá nad Sázavou s hlavním vstupem a nádvořím.',
    hook: 'Světlá se v pramenech objevuje už roku 1207 jako majetek vilémovského kláštera; její dnešní tvář však výrazně utvářel rod Trčků z Lípy. Na místě starší tvrze vzniklo v 16. století renesanční sídlo, které další majitelé postupně rozšiřovali. Zámek na břehu Sázavy tak spojuje středověké základy, renesanční stopu i pozdější barokní a empírové úpravy. Jeho dějiny připomínají také dramatický konec Trčků: Adam Erdmann, poslední mužský potomek rodu, byl roku 1634 zavražděn v Chebu spolu s Albrechtem z Valdštejna. Světlá ale není jen městem šlechtické rezidence. V okolních lesích se rozvíjelo sklářství a téměř dvě století se tu brousily české granáty i další polodrahokamy. Později získalo význam kamenictví a těžba žuly. Spojení skla, kamene a řeky Sázavy dává městu jeho osobitý charakter.'
  },
  de: {
    locale: 'de_DE',
    title: 'Světlá nad Sázavou – Schloss, Glas und Stein an der Sázava | Europe Explorer',
    description: 'Entdecken Sie Světlá nad Sázavou mit Schloss am Fluss, der Geschichte der Trčka von Lípa und der Tradition von Glasherstellung und Steinbearbeitung.',
    kicker: 'Eine Stadt zwischen Adelssitz, Glaskunst und Steinhandwerk',
    lead: 'An den Ufern der Sázava verbindet Světlá ein Schloss mit Renaissancegeschichte und das Erbe der Trčka von Lípa mit einer langen Tradition der Glas- und Steinbearbeitung.',
    storyTitle: 'Eine Stadt aus Glas und Stein',
    factLabel: 'Schon gewusst?',
    fact: 'Fast zwei Jahrhunderte lang wurden in Světlá böhmische Granate und andere Halbedelsteine geschliffen.',
    support: 'Weitere kartierte Orte in der Stadt und ihrer Umgebung ergänzen wir nach und nach auf der Europe-Explorer-Karte.',
    cta: 'Auf der Karte entdecken',
    back: 'Zurück zu Europe Explorer',
    imageAlt: 'Das vierflügelige Schloss von Světlá nad Sázavou mit seinem Haupteingang und Innenhof.',
    hook: 'Světlá wird 1207 als Besitz des Klosters Vilémov erwähnt. Besonders geprägt wurde die Stadt vom Geschlecht Trčka von Lípa. Im 16. Jahrhundert entstand aus einer älteren Festung ein Renaissancewohnsitz, den spätere Besitzer erweiterten. Das Schloss an der Sázava verbindet mittelalterliche Ursprünge mit Renaissance, Barock und Empire. Adam Erdmann, der letzte männliche Trčka, wurde 1634 in Cheb zusammen mit Albrecht von Wallenstein ermordet. Doch Světlá ist mehr als ein Adelssitz. In den umliegenden Wäldern entwickelte sich die Glasherstellung; fast zwei Jahrhunderte lang wurden hier böhmische Granate geschliffen. Später kamen Steinmetzhandwerk und Granitabbau hinzu. Glas, Stein und die Sázava prägen bis heute den besonderen Charakter der Stadt.'
  },
  en: {
    locale: 'en_US',
    title: 'Světlá nad Sázavou – a château, glassmaking and stone | Europe Explorer',
    description: 'Explore Světlá nad Sázavou, its riverside château, the story of the Trčka family and a heritage of Bohemian garnets, glass and stone.',
    kicker: 'A riverside town shaped by a noble château and skilled crafts',
    lead: 'On the banks of the Sázava, Světlá brings together a Renaissance château, the legacy of the Trčka family and a craft heritage of glass and stone.',
    storyTitle: 'A town of glass and stone',
    factLabel: 'Did you know?',
    fact: 'For almost two centuries, workshops in Světlá cut Bohemian garnets and other semi-precious stones.',
    support: 'We are gradually adding more mapped places in the town and its surroundings to the Europe Explorer map.',
    cta: 'Explore on the map',
    back: 'Back to Europe Explorer',
    imageAlt: 'The four-winged château of Světlá nad Sázavou, showing its main entrance and courtyard.',
    hook: 'Světlá appears in records in 1207 as a possession of the monastery at Vilémov. The Trčka family of Lípa later shaped the town’s character. In the sixteenth century, a Renaissance residence replaced an older fortress and was enlarged by later owners. The château beside the Sázava combines medieval origins with Renaissance, Baroque and Empire features. Adam Erdmann, the last male Trčka heir, was killed in Cheb in 1634 alongside Albrecht von Wallenstein. Yet Světlá is more than an aristocratic residence. Glassmaking developed in the surrounding woods, and for almost two centuries local workshops cut Bohemian garnets. Stoneworking and granite quarrying later joined this tradition. Glass, stone and the Sázava River still give the town its distinctive identity.'
  },
  es: {
    locale: 'es_ES',
    title: 'Světlá nad Sázavou – castillo, vidrio y piedra junto al Sázava | Europe Explorer',
    description: 'Descubre Světlá nad Sázavou, su castillo junto al río, la historia de los Trčka de Lípa y la tradición del vidrio, los granates y la piedra.',
    kicker: 'Una ciudad entre un castillo señorial y los oficios del vidrio y la piedra',
    lead: 'A orillas del Sázava, Světlá reúne un castillo renacentista, la memoria de los Trčka de Lípa y una tradición artesanal ligada al vidrio y la piedra.',
    storyTitle: 'La ciudad del vidrio y la piedra',
    factLabel: '¿Sabías que…?',
    fact: 'Durante casi dos siglos se tallaron en Světlá granates de Bohemia y otras piedras semipreciosas.',
    support: 'Estamos incorporando poco a poco más lugares de la ciudad y sus alrededores al mapa de Europe Explorer.',
    cta: 'Explorar en el mapa',
    back: 'Volver a Europe Explorer',
    imageAlt: 'El castillo de cuatro alas de Světlá nad Sázavou, con su entrada principal y patio.',
    hook: 'Světlá aparece en documentos de 1207 como propiedad del monasterio de Vilémov. La familia Trčka de Lípa marcó después la identidad de la ciudad. En el siglo XVI, una residencia renacentista sustituyó a una antigua fortaleza y fue ampliada más tarde. El castillo junto al río Sázava combina orígenes medievales con elementos renacentistas, barrocos y del estilo Imperio. Adam Erdmann, último heredero varón de los Trčka, fue asesinado en Cheb en 1634 junto con Albrecht von Wallenstein. Pero Světlá es mucho más que una residencia señorial. En los bosques cercanos prosperó la fabricación de vidrio y durante casi dos siglos se tallaron aquí granates de Bohemia. Más tarde se sumaron el trabajo de la piedra y la extracción de granito. El vidrio, la piedra y el río Sázava siguen dando a la ciudad un carácter propio.'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Světlá nad Sázavou – château, verrerie et pierre au bord de la Sázava | Europe Explorer',
    description: 'Découvrez Světlá nad Sázavou, son château au bord de la rivière, l’histoire des Trčka de Lípa et les traditions du verre et de la pierre.',
    kicker: 'Une ville façonnée par un château et des savoir-faire artisanaux',
    lead: 'Au bord de la Sázava, Světlá associe un château Renaissance, l’héritage des Trčka de Lípa et une longue tradition du verre et de la pierre.',
    storyTitle: 'La ville du verre et de la pierre',
    factLabel: 'Le saviez-vous ?',
    fact: 'Pendant près de deux siècles, on a taillé à Světlá des grenats de Bohême et d’autres pierres semi-précieuses.',
    support: 'Nous ajoutons progressivement à la carte Europe Explorer d’autres lieux de la ville et de ses environs.',
    cta: 'Explorer sur la carte',
    back: 'Retour à Europe Explorer',
    imageAlt: 'Le château à quatre ailes de Světlá nad Sázavou, avec son entrée principale et sa cour.',
    hook: 'Světlá apparaît dès 1207 comme une possession du monastère de Vilémov. Les Trčka de Lípa ont ensuite façonné l’identité de la ville. Au XVIe siècle, une résidence Renaissance remplaça une ancienne forteresse, puis fut agrandie. Le château au bord de la Sázava associe des origines médiévales à des éléments Renaissance, baroques et Empire. Adam Erdmann, dernier héritier masculin des Trčka, fut assassiné à Cheb en 1634 avec Albrecht von Wallenstein. Světlá ne se résume pourtant pas à sa résidence aristocratique. La verrerie s’est développée dans les forêts voisines et, pendant près de deux siècles, on y a taillé des grenats de Bohême. La taille de pierre et l’extraction du granite ont ensuite pris de l’importance. Le verre, la pierre et la rivière Sázava donnent encore à la ville son caractère singulier.'
  },
  it: {
    locale: 'it_IT',
    title: 'Světlá nad Sázavou – castello, vetro e pietra lungo la Sázava | Europe Explorer',
    description: 'Scopri Světlá nad Sázavou, il castello sul fiume, la storia dei Trčka di Lípa e la tradizione del vetro, dei granati e della pietra.',
    kicker: 'Una città tra residenza nobiliare e antichi mestieri',
    lead: 'Sulle rive della Sázava, Světlá unisce un castello rinascimentale, la memoria dei Trčka di Lípa e una tradizione artigianale legata al vetro e alla pietra.',
    storyTitle: 'La città del vetro e della pietra',
    factLabel: 'Lo sapevi?',
    fact: 'Per quasi due secoli a Světlá furono lavorati i granati boemi e altre pietre semipreziose.',
    support: 'Stiamo aggiungendo gradualmente alla mappa Europe Explorer altri luoghi della città e dei suoi dintorni.',
    cta: 'Esplora sulla mappa',
    back: 'Torna a Europe Explorer',
    imageAlt: 'Il castello a quattro ali di Světlá nad Sázavou, con l’ingresso principale e il cortile.',
    hook: 'Světlá compare nei documenti già nel 1207 come proprietà del monastero di Vilémov. I Trčka di Lípa segnarono poi l’identità della città. Nel XVI secolo, una residenza rinascimentale sostituì un’antica fortezza e fu ampliata in seguito. Il castello sulla Sázava unisce origini medievali, elementi rinascimentali e trasformazioni barocche e in stile Impero. Adam Erdmann, ultimo erede maschio dei Trčka, fu ucciso a Cheb nel 1634 insieme ad Albrecht von Wallenstein. Světlá, però, non è soltanto una residenza aristocratica. Nei boschi circostanti si sviluppò la produzione del vetro e per quasi due secoli qui furono lavorati i granati boemi. In seguito si affermarono la lavorazione della pietra e l’estrazione del granito. Vetro, pietra e fiume Sázava danno ancora oggi alla città un carattere particolare.'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Světlá nad Sázavou – kasteel, glas en steen aan de Sázava | Europe Explorer',
    description: 'Ontdek Světlá nad Sázavou, het kasteel aan de rivier, de geschiedenis van de familie Trčka en de traditie van glas, granaten en steen.',
    kicker: 'Een stad gevormd door een kasteel en eeuwenoud vakmanschap',
    lead: 'Aan de Sázava combineert Světlá een renaissancekasteel, het erfgoed van de familie Trčka van Lípa en een lange traditie van glas- en steenbewerking.',
    storyTitle: 'De stad van glas en steen',
    factLabel: 'Wist je dat?',
    fact: 'Bijna twee eeuwen lang werden in Světlá Boheemse granaten en andere halfedelstenen geslepen.',
    support: 'We voegen geleidelijk meer locaties in de stad en omgeving toe aan de Europe Explorer-kaart.',
    cta: 'Ontdek op de kaart',
    back: 'Terug naar Europe Explorer',
    imageAlt: 'Het kasteel met vier vleugels in Světlá nad Sázavou, met de hoofdingang en binnenplaats.',
    hook: 'Světlá wordt al in 1207 vermeld als bezit van het klooster van Vilémov. De familie Trčka van Lípa bepaalde later sterk het karakter van de stad. In de zestiende eeuw verving een renaissanceverblijf een oudere burcht; latere eigenaars breidden het uit. Het kasteel aan de Sázava verenigt middeleeuwse oorsprong met renaissancevormen en latere barokke en empire-aanpassingen. Adam Erdmann, de laatste mannelijke erfgenaam van de Trčka’s, werd in 1634 in Cheb samen met Albrecht von Wallenstein vermoord. Světlá is echter meer dan een adellijk verblijf. In de omliggende bossen ontwikkelde zich de glasproductie en bijna twee eeuwen lang werden hier Boheemse granaten geslepen. Later kwamen steenbewerking en granietwinning op. Glas, steen en de rivier de Sázava geven de stad nog altijd een eigen karakter.'
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character])
}
function mapUrl(lang) {
  return '/?' + new URLSearchParams({
    view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon,
    zoom: CENTER.zoom, lang
  }).toString()
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) {
    return new Response('Not found', {
      status: 404,
      headers: { 'content-type': 'text/plain; charset=utf-8' }
    })
  }
  const t = LANGS[lang]
  const region = (regionRegistry.regions || []).find(item =>
    item.id === REGION_ID &&
    item.record_status === 'active' &&
    ['source_implemented', 'published'].includes(item.publication_status) &&
    item.route && item.source_file &&
    item.supported_languages?.includes(lang) &&
    item.destination_ids?.includes(DESTINATION_ID)
  )
  const regionName = region?.localized_names?.[lang] || 'Vysočina'
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">'
  ).join('\n')
  const languageLinks = SUPPORTED.map(code =>
    '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
    (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>'
  ).join('')
  const breadcrumbHtml = '<nav class="crumb" aria-label="Breadcrumb">' +
    '<a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    (region ? '<a href="/' + lang + escapeHtml(region.route) + '">' + escapeHtml(regionName) + '</a>' :
      '<span>' + escapeHtml(regionName) + '</span>') +
    '<span aria-hidden="true">›</span><span aria-current="page">Světlá nad Sázavou</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Světlá nad Sázavou',
      alternateName: ['Svetla nad Sazavou', 'Swietla ob der Sasau'],
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 49.6677, longitude: 15.4042 },
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Vysočina Region, Czechia' }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: regionName, item: SITE + '/' + lang + (region?.route || '/places/czechia/vysocina') },
        { '@type': 'ListItem', position: 3, name: 'Světlá nad Sázavou', item: canonical }
      ]
    }
  ]
  const html = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumbHtml}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Světlá nad Sázavou</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="960" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.hook)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${await destinationDiscoveryHtml(lang, DESTINATION_ID)}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>\`
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
