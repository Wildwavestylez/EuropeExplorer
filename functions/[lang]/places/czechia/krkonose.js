import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/krkonose'
const DESTINATION_ID = 'cz-krkonose'
const CENTER = { lat: '50.70000', lon: '15.65000', zoom: '10' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Krkono%C5%A1e.jpg?width=1280',
  filePage: 'https://commons.wikimedia.org/wiki/File:Krkono%C5%A1e.jpg',
  author: 'Mike-fiesta',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const LANGS = {
  cs: { name: "Krkonoše", locale: "cs_CZ", title: "Krkonoše – horská tundra a ledovcová údolí | Europe Explorer", description: "Poznejte Krkonoše, nejvyšší české pohoří s arkto-alpínskou tundrou, ledovcovými kary, horskými loukami a rašeliništi.", kicker: "Horské království na česko-polské hranici", lead: "Krkonoše nejsou jen domovem Sněžky. Jejich hřebeny ukrývají tundru, rašeliniště i stopy dávných ledovců – krajinu, která nemá ve střední Evropě obdoby.", support: "Mapa Europe Exploreru vám pomůže prozkoumat horskou oblast a její okolní místa z jednoho přehledného výřezu.", cta: "Prozkoumat na mapě", storyTitle: "Ostrov severské přírody uprostřed Evropy", factLabel: "Věděli jste?", fact: "Krkonošská arkto-alpínská tundra uchovává glaciální relikty a jedinečná horská rašeliniště.", imageAlt: "Panoramatický pohled na horskou krajinu Krkonoš", back: "Zpět na Severní Čechy", story: "Krkonoše leží na česko-polské hranici a propojují hluboká údolí, ledovcové kary, horské louky i otevřené hřebeny. Sněžka dosahuje 1 603 metrů, největší zvláštností pohoří je však arkto-alpínská tundra. Na náhorních plošinách se zachovala rašeliniště s druhy rostlin a živočichů, které zde přečkaly konec poslední doby ledové. Ledovce vyhloubily například Labský a Obří důl; na svazích se střídají smrčiny, klečové porosty, vodopády a horské louky. Český Krkonošský národní park byl vyhlášen roku 1963, na polské straně vznikl národní park už v roce 1959. Od roku 1992 tvoří obě části přeshraniční biosférickou rezervaci UNESCO. Hřebenová rašeliniště jsou mezinárodně významnými mokřady. Krajina je citlivá na sešlap i erozi, proto její nejcennější partie poznávejme po značených cestách." },
  de: { name: "Riesengebirge", locale: "de_DE", title: "Riesengebirge – Tundra und Gletscherlandschaft | Europe Explorer", description: "Entdecken Sie das Riesengebirge mit arktisch-alpiner Tundra, eiszeitlichen Karen, Bergwiesen und Mooren.", kicker: "Eine Gebirgswelt an der tschechisch-polnischen Grenze", lead: "Das Riesengebirge ist mehr als die Heimat der Schneekoppe. Auf seinen Kämmen bewahrt es Tundra, Moore und Spuren einstiger Gletscher – eine ungewöhnliche Landschaft mitten in Europa.", support: "Die Europe-Explorer-Karte zeigt das Gebirge und seine Umgebung in einem übersichtlichen Kartenausschnitt.", cta: "Auf der Karte entdecken", storyTitle: "Ein Stück des Nordens mitten in Europa", factLabel: "Schon gewusst?", fact: "Die arktisch-alpine Tundra des Riesengebirges bewahrt eiszeitliche Relikte und einzigartige Hochmoore.", imageAlt: "Panoramablick auf die Berglandschaft des Riesengebirges", back: "Zurück nach Nordböhmen", story: "Das Riesengebirge liegt an der tschechisch-polnischen Grenze. Auf engem Raum wechseln tiefe Täler, eiszeitliche Kare, Bergwiesen und offene Kämme. Die Schneekoppe erreicht 1.603 Meter, doch die Besonderheit des Gebirges ist seine arktisch-alpine Tundra. Gletscher formten Kare wie den Elbgrund und den Riesengrund; an den Hängen wechseln Fichtenwälder, Latschenfelder und Wasserfälle. Der tschechische Nationalpark wurde 1963 gegründet, der polnische Nationalpark Karkonosze bereits 1959. Seit 1992 bilden beide Gebirgsseiten ein grenzüberschreitendes UNESCO-Biosphärenreservat. Die empfindlichen Hochlagen reagieren auf Trittschäden und Erosion. Wer diese Landschaft erleben möchte, bleibt deshalb auf den markierten Wegen und lässt die Natur ungestört." },
  en: { name: "Krkonoše Mountains", locale: "en_GB", title: "Krkonoše Mountains – Tundra and Glacial Valleys | Europe Explorer", description: "Explore the Krkonoše Mountains, with arctic-alpine tundra, glacial cirques, mountain meadows and peat bogs.", kicker: "A mountain world on the Czech–Polish border", lead: "The Krkonoše are more than the home of Sněžka. Their ridges preserve tundra, peat bogs and traces of ancient glaciers – a remarkable landscape in the heart of Europe.", support: "The Europe Explorer map brings the mountain range and its surrounding places into one clear view.", cta: "Explore on the map", storyTitle: "A northern landscape in the heart of Europe", factLabel: "Did you know?", fact: "The Krkonoše arctic-alpine tundra preserves glacial relics and distinctive mountain peatlands.", imageAlt: "Panoramic view across the mountain landscape of the Krkonoše", back: "Back to Northern Bohemia", story: "The Krkonoše lie along the Czech–Polish border, bringing deep valleys, glacial cirques, mountain meadows and open ridges together within a compact range. Sněžka rises to 1,603 metres, but the mountains’ defining feature is their arctic-alpine tundra. Glaciers carved striking cirques such as the Elbe Valley and Obří důl; today, spruce forests, dwarf pine, waterfalls and upland meadows shape the slopes. The Czech Krkonoše National Park was established in 1963, while Poland created its Karkonosze National Park in 1959. Since 1992, the two sides have formed a transboundary UNESCO Biosphere Reserve. These fragile high-altitude habitats are vulnerable to trampling and erosion, so visitors should stay on marked trails and protect the mountain landscape." },
  es: { name: "Montes Krkonoše", locale: "es_ES", title: "Montes Krkonoše – tundra y valles glaciares | Europe Explorer", description: "Descubre los montes Krkonoše, con tundra ártico-alpina, circos glaciares, praderas y turberas.", kicker: "Un mundo montañoso entre Chequia y Polonia", lead: "Los Krkonoše son mucho más que la montaña de Sněžka. Sus crestas conservan tundra, turberas y huellas de antiguos glaciares: un paisaje excepcional en el corazón de Europa.", support: "El mapa de Europe Explorer reúne la cordillera y los lugares de sus alrededores en una vista clara.", cta: "Explorar en el mapa", storyTitle: "Un paisaje del norte en el corazón de Europa", factLabel: "¿Sabías que…?", fact: "La tundra ártico-alpina de Krkonoše conserva reliquias glaciares y turberas de montaña singulares.", imageAlt: "Vista panorámica del paisaje montañoso de Krkonoše", back: "Volver a Bohemia del Norte", story: "Los montes Krkonoše se extienden por la frontera entre Chequia y Polonia y reúnen valles profundos, circos glaciares, praderas de montaña y crestas abiertas. Sněžka alcanza los 1.603 metros, pero el rasgo más singular del macizo es su tundra ártico-alpina. Los glaciares excavaron circos como el valle del Elba y Obří důl; hoy, bosques de abetos, pinos enanos, cascadas y praderas cubren las laderas. El parque nacional checo se creó en 1963 y el parque polaco de Karkonosze en 1959. Desde 1992, ambas vertientes forman una reserva de la biosfera transfronteriza de la UNESCO. Estos hábitats de altura son frágiles y sensibles a la erosión, por lo que conviene recorrerlos por senderos señalizados y respetar la naturaleza." },
  fr: { name: "Monts des Krkonoše", locale: "fr_FR", title: "Monts des Krkonoše – toundra et vallées glaciaires | Europe Explorer", description: "Découvrez les monts des Krkonoše, leur toundra arctique-alpine, leurs cirques glaciaires, prairies et tourbières.", kicker: "Un univers montagnard entre Tchéquie et Pologne", lead: "Les Krkonoše ne se résument pas à la Sněžka. Leurs crêtes abritent toundra, tourbières et traces d’anciens glaciers : un paysage remarquable au cœur de l’Europe.", support: "La carte Europe Explorer rassemble le massif et les lieux de ses environs dans une vue claire.", cta: "Explorer sur la carte", storyTitle: "Un paysage nordique au cœur de l’Europe", factLabel: "Le saviez-vous ?", fact: "La toundra arctique-alpine des Krkonoše conserve des reliques glaciaires et des tourbières uniques.", imageAlt: "Vue panoramique sur les paysages montagneux des Krkonoše", back: "Retour en Bohême du Nord", story: "Les monts des Krkonoše s’étendent à la frontière entre la Tchéquie et la Pologne. Vallées profondes, cirques glaciaires, prairies d’altitude et crêtes dégagées s’y côtoient. La Sněžka culmine à 1 603 mètres, mais la singularité du massif réside surtout dans sa toundra arctique-alpine. Les glaciers ont creusé des cirques comme la vallée de l’Elbe et Obří důl ; aujourd’hui, forêts d’épicéas, pins nains, cascades et prairies composent les versants. Le parc national tchèque a été créé en 1963, celui de Karkonosze en Pologne en 1959. Depuis 1992, les deux versants forment une réserve de biosphère transfrontalière de l’UNESCO. Ces milieux fragiles sont sensibles au piétinement et à l’érosion : mieux vaut rester sur les sentiers balisés." },
  it: { name: "Monti Krkonoše", locale: "it_IT", title: "Monti Krkonoše – tundra e valli glaciali | Europe Explorer", description: "Scopri i monti Krkonoše, con tundra artico-alpina, circhi glaciali, prati montani e torbiere.", kicker: "Un mondo montano tra Cechia e Polonia", lead: "I Krkonoše sono molto più della montagna della Sněžka. Le loro creste custodiscono tundra, torbiere e tracce di antichi ghiacciai: un paesaggio raro nel cuore dell’Europa.", support: "La mappa Europe Explorer riunisce il massiccio e i luoghi circostanti in una vista chiara.", cta: "Esplora sulla mappa", storyTitle: "Un paesaggio nordico nel cuore dell’Europa", factLabel: "Lo sapevi?", fact: "La tundra artico-alpina dei Krkonoše conserva relitti glaciali e torbiere montane uniche.", imageAlt: "Vista panoramica sul paesaggio montano dei Krkonoše", back: "Torna alla Boemia settentrionale", story: "I Krkonoše si estendono lungo il confine tra Cechia e Polonia e riuniscono valli profonde, circhi glaciali, prati montani e creste aperte. La Sněžka raggiunge 1.603 metri, ma la caratteristica più rara del massiccio è la tundra artico-alpina. I ghiacciai hanno scavato circhi come la valle dell’Elba e Obří důl; oggi boschi di abeti, pini mughi, cascate e prati alpini disegnano i versanti. Il parco nazionale ceco è stato istituito nel 1963, quello polacco di Karkonosze nel 1959. Dal 1992 i due versanti formano una riserva della biosfera transfrontaliera UNESCO. Le torbiere di cresta sono zone umide di importanza internazionale. Questi ambienti d’alta quota sono fragili e vulnerabili al calpestio e all’erosione: per visitarli è importante restare sui sentieri segnalati." },
  nl: { name: "Reuzengebergte", locale: "nl_NL", title: "Reuzengebergte – toendra en gletsjerdalen | Europe Explorer", description: "Ontdek het Reuzengebergte met arctisch-alpiene toendra, gletsjerketeldalen, bergweiden en veengebieden.", kicker: "Een bergwereld op de grens van Tsjechië en Polen", lead: "Het Reuzengebergte is meer dan alleen de Sněžka. Op de bergkammen liggen toendra, veengebieden en sporen van oude gletsjers: een bijzonder landschap in Midden-Europa.", support: "De Europe Explorer-kaart brengt het gebergte en de omliggende plaatsen samen in één helder kaartbeeld.", cta: "Verkennen op de kaart", storyTitle: "Een noordelijk landschap midden in Europa", factLabel: "Wist je dat?", fact: "De arctisch-alpiene toendra van het Reuzengebergte bewaart glaciale relicten en bijzondere hoogvenen.", imageAlt: "Panoramisch uitzicht over het berglandschap van het Reuzengebergte", back: "Terug naar Noord-Bohemen", story: "Het Reuzengebergte ligt op de grens van Tsjechië en Polen. Diepe dalen, gletsjerketeldalen, bergweiden en open kammen liggen er dicht bij elkaar. De Sněžka is 1.603 meter hoog, maar het meest bijzondere kenmerk is de arctisch-alpiene toendra. Gletsjers slepen keteldalen uit, zoals het Elbedal en Obří důl; tegenwoordig bepalen sparrenbossen, bergdennen, watervallen en bergweiden de hellingen. Het Tsjechische nationale park werd in 1963 opgericht en het Poolse Karkonosze Nationaal Park in 1959. Sinds 1992 vormen beide berghellingen samen een grensoverschrijdend UNESCO-biosfeerreservaat. Deze kwetsbare natuur is gevoelig voor vertrapping en erosie. Wie het landschap wil ontdekken, blijft daarom op de gemarkeerde paden en laat de bergnatuur met rust." }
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
    item.id === 'cz-north-bohemia' &&
    item.record_status === 'active' &&
    ['source_implemented', 'published'].includes(item.publication_status) &&
    item.route && item.supported_languages?.includes(lang) &&
    item.destination_ids?.includes(DESTINATION_ID)
  )
  const regionName = region?.localized_names?.[lang] || 'Severní Čechy'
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
    (region
      ? '<a href="/' + lang + region.route + '">' + escapeHtml(regionName) + '</a>'
      : '<span>' + escapeHtml(regionName) + '</span>') +
    '<span aria-hidden="true">›</span><span aria-current="page">Krkonoše</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Landform',
      name: 'Krkonoše',
      alternateName: ['Giant Mountains', 'Riesengebirge', 'Karkonosze'],
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 50.7, longitude: 15.65 },
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Czechia and Poland' }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: regionName, item: region ? SITE + '/' + lang + region.route : SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 3, name: 'Krkonoše', item: canonical }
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
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumbHtml}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Krkonoše</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1402" height="930" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${await destinationDiscoveryHtml(lang, DESTINATION_ID)}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${region?.route || '/places/czechia'}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
