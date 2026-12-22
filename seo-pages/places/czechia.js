const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia'
const CENTER = { lat: 49.8, lon: 15.5, zoom: 7 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

const LANGS = {
  cs: {
    locale: 'cs_CZ', name: 'Česká republika', shortName: 'Česko',
    title: 'Česká republika – historické země, regiony a místa k objevování | Europe Explorer',
    description: 'Poznejte Českou republiku od Čech přes Moravu po české Slezsko. Objevujte historická města, památky UNESCO, lázně, krajinu a regiony.',
    breadcrumb: 'Česká republika',
    kicker: 'Země tří historických zemí, starých měst a rozmanité krajiny',
    hook: 'Česko leží ve středu Evropy, ale jeho příběh se nedá zredukovat na polohu mezi čtyřmi sousedy. Tvoří ho tři historické země – Čechy, Morava a česká část Slezska – jejichž rozdílné tradice, krajina i města se po staletí proplétaly. V Praze se potkává středověké dědictví s příběhem české státnosti, na Moravě se vedle historických měst otevírá vinařská krajina a ve Slezsku připomínají minulost hrady, průmyslová města i horské oblasti. Mezi nimi leží pohraniční hory, říční údolí, rybníky, lázeňská města a desítky míst, která vyprávějí vlastní kapitoly středoevropských dějin.',
    support: 'Mapa Europe Exploreru vám pomůže pokračovat od známých měst k menším sídlům, památkám i přírodním zajímavostem napříč Českem.',
    cta: 'Prozkoumat Česko na mapě',
    regionHeading: 'Regionální průvodci',
    regionIntro: 'Vyberte si oblast Česka a pokračujte k jejím městům, památkám i přírodním zajímavostem. Další regionální průvodce budeme doplňovat postupně.',
    regionName: 'Západní Čechy',
    regionDescription: '',
    southRegionName: 'Jižní Čechy',
    southRegionDescription: '',
    prague: 'Hlavní město Praha',
    central: 'Střední Čechy',
    north: 'Severní Čechy',
    east: 'Východní Čechy',
    vysocina: 'Vysočina',
    southMoravia: 'Jižní Morava',
    centralMoravia: 'Střední Morava',
    northMoraviaSilesia: 'Severní Morava a Slezsko',
    soon: 'Průvodce připravujeme',
    back: 'Zpět na Europe Explorer', tag: 'PRŮVODCE ČESKEM'
  },
  de: {
    locale: 'de_DE', name: 'Tschechien', shortName: 'Tschechien',
    title: 'Tschechien – historische Länder, Regionen und sehenswerte Orte | Europe Explorer',
    description: 'Entdecken Sie Tschechien von Böhmen über Mähren bis nach Tschechisch-Schlesien: historische Städte, UNESCO-Stätten, Kurorte, Landschaften und Regionen.',
    breadcrumb: 'Tschechien',
    kicker: 'Ein Land dreier historischer Länder, alter Städte und vielfältiger Landschaften',
    hook: 'Tschechien liegt im Herzen Europas, doch seine Geschichte lässt sich nicht auf seine Lage zwischen vier Nachbarstaaten reduzieren. Das Land umfasst drei historische Gebiete – Böhmen, Mähren und den tschechischen Teil Schlesiens –, deren Traditionen, Landschaften und Städte sich über Jahrhunderte miteinander verflochten haben. In Prag begegnet das mittelalterliche Erbe der Geschichte tschechischer Staatlichkeit. In Mähren liegen historische Städte neben Weinlandschaften, während in Schlesien Burgen, Industriestädte und Gebirgsregionen an eine bewegte Vergangenheit erinnern. Dazwischen finden sich Grenzgebirge, Flusstäler, Teichlandschaften, traditionsreiche Kurorte und viele Orte, die ihre eigenen Kapitel mitteleuropäischer Geschichte erzählen.',
    support: 'Die Europe-Explorer-Karte führt Sie von bekannten Städten zu kleineren Orten, Kulturdenkmälern und Naturschauplätzen in ganz Tschechien.',
    cta: 'Tschechien auf der Karte entdecken',
    regionHeading: 'Regionale Reiseführer',
    regionIntro: 'Wählen Sie eine Region Tschechiens und entdecken Sie ihre Städte, Sehenswürdigkeiten und Naturlandschaften. Weitere Regionalführer werden nach und nach ergänzt.',
    regionName: 'Westböhmen',
    regionDescription: '',
    southRegionName: 'Südböhmen',
    southRegionDescription: '',
    prague: 'Hauptstadt Prag',
    central: 'Mittelböhmen',
    north: 'Nordböhmen',
    east: 'Ostböhmen',
    vysocina: 'Vysočina',
    southMoravia: 'Südmähren',
    centralMoravia: 'Mittelmähren',
    northMoraviaSilesia: 'Nordmähren und Schlesien',
    soon: 'Reiseführer in Vorbereitung',
    back: 'Zurück zu Europe Explorer', tag: 'TSCHECHIEN ENTDECKEN'
  },
  en: {
    locale: 'en_US', name: 'Czechia', shortName: 'Czechia',
    title: 'Czechia – historic lands, regions and places to discover | Europe Explorer',
    description: 'Explore Czechia from Bohemia through Moravia to Czech Silesia. Discover historic towns, UNESCO heritage, spa towns, landscapes and regions.',
    breadcrumb: 'Czechia',
    kicker: 'A country shaped by three historic lands, old towns and varied landscapes',
    hook: 'Czechia sits at the heart of Europe, but its story is about much more than its position between four neighbours. The country brings together three historic lands – Bohemia, Moravia and the Czech part of Silesia – whose traditions, landscapes and towns have been intertwined for centuries. In Prague, medieval heritage meets the long story of Czech statehood. Across Moravia, historic towns share the landscape with vineyards, while castles, industrial cities and mountain districts in Silesia reveal another side of the country’s past. Between them lie border ranges, river valleys, fishpond country, spa towns and countless places with their own chapter in Central European history.',
    support: 'Use the Europe Explorer map to move beyond the best-known cities and discover smaller towns, heritage sites and natural places across Czechia.',
    cta: 'Explore Czechia on the map',
    regionHeading: 'Regional guides',
    regionIntro: 'Choose a region of Czechia and explore its towns, heritage and natural highlights. More regional guides will be added over time.',
    regionName: 'West Bohemia',
    regionDescription: '',
    southRegionName: 'South Bohemia',
    southRegionDescription: '',
    prague: 'Capital City of Prague',
    central: 'Central Bohemia',
    north: 'North Bohemia',
    east: 'East Bohemia',
    vysocina: 'Vysočina',
    southMoravia: 'South Moravia',
    centralMoravia: 'Central Moravia',
    northMoraviaSilesia: 'Northern Moravia and Silesia',
    soon: 'Guide coming soon',
    back: 'Back to Europe Explorer', tag: 'CZECHIA COUNTRY GUIDE'
  },
  es: {
    locale: 'es_ES', name: 'Chequia', shortName: 'Chequia',
    title: 'Chequia – tierras históricas, regiones y lugares por descubrir | Europe Explorer',
    description: 'Descubre Chequia desde Bohemia y Moravia hasta la Silesia checa: ciudades históricas, patrimonio UNESCO, balnearios, paisajes y regiones.',
    breadcrumb: 'Chequia',
    kicker: 'Un país de tres tierras históricas, ciudades antiguas y paisajes diversos',
    hook: 'Chequia se encuentra en el corazón de Europa, pero su historia va mucho más allá de su posición entre cuatro países vecinos. El territorio reúne tres tierras históricas – Bohemia, Moravia y la parte checa de Silesia – cuyas tradiciones, paisajes y ciudades se han entrelazado durante siglos. En Praga, el legado medieval se une a la historia del Estado checo. En Moravia, las ciudades históricas conviven con paisajes vitivinícolas, mientras que en Silesia los castillos, las ciudades industriales y las montañas recuerdan otros capítulos del pasado. Entre ellas se extienden montañas fronterizas, valles fluviales, estanques, ciudades balneario y numerosos lugares que cuentan su propia historia centroeuropea.',
    support: 'El mapa de Europe Explorer permite pasar de las ciudades más conocidas a localidades pequeñas, monumentos y lugares naturales de toda Chequia.',
    cta: 'Explorar Chequia en el mapa',
    regionHeading: 'Guías regionales',
    regionIntro: 'Elige una región de Chequia y descubre sus ciudades, monumentos y paisajes naturales. Añadiremos más guías regionales progresivamente.',
    regionName: 'Bohemia Occidental',
    regionDescription: '',
    southRegionName: 'Bohemia del Sur',
    southRegionDescription: '',
    prague: 'Capital, Praga',
    central: 'Bohemia Central',
    north: 'Bohemia del Norte',
    east: 'Bohemia Oriental',
    vysocina: 'Vysočina',
    southMoravia: 'Moravia Meridional',
    centralMoravia: 'Moravia Central',
    northMoraviaSilesia: 'Moravia Septentrional y Silesia',
    soon: 'Guía en preparación',
    back: 'Volver a Europe Explorer', tag: 'GUÍA DE CHEQUIA'
  },
  fr: {
    locale: 'fr_FR', name: 'Tchéquie', shortName: 'Tchéquie',
    title: 'Tchéquie – terres historiques, régions et lieux à découvrir | Europe Explorer',
    description: 'Découvrez la Tchéquie, de la Bohême à la Moravie et à la Silésie tchèque : villes historiques, patrimoine UNESCO, stations thermales et paysages.',
    breadcrumb: 'Tchéquie',
    kicker: 'Un pays façonné par trois terres historiques, des villes anciennes et des paysages variés',
    hook: 'La Tchéquie se trouve au cœur de l’Europe, mais son histoire ne se résume pas à sa position entre quatre pays voisins. Le territoire réunit trois terres historiques – la Bohême, la Moravie et la partie tchèque de la Silésie – dont les traditions, les paysages et les villes se sont mêlés au fil des siècles. À Prague, l’héritage médiéval rencontre l’histoire de l’État tchèque. En Moravie, les villes historiques côtoient les paysages viticoles, tandis qu’en Silésie, châteaux, cités industrielles et montagnes racontent d’autres facettes du passé. Entre ces territoires s’étendent des montagnes frontalières, des vallées fluviales, des étangs, des villes thermales et de nombreux lieux porteurs d’histoires d’Europe centrale.',
    support: 'La carte Europe Explorer vous invite à dépasser les villes les plus connues pour découvrir aussi de petites localités, des monuments et des sites naturels dans toute la Tchéquie.',
    cta: 'Explorer la Tchéquie sur la carte',
    regionHeading: 'Guides régionaux',
    regionIntro: 'Choisissez une région de Tchéquie et découvrez ses villes, son patrimoine et ses paysages naturels. D’autres guides régionaux seront ajoutés progressivement.',
    regionName: 'Bohême occidentale',
    regionDescription: '',
    southRegionName: 'Bohême du Sud',
    southRegionDescription: '',
    prague: 'Capitale, Prague',
    central: 'Bohême centrale',
    north: 'Bohême du Nord',
    east: 'Bohême orientale',
    vysocina: 'Vysočina',
    southMoravia: 'Moravie du Sud',
    centralMoravia: 'Moravie centrale',
    northMoraviaSilesia: 'Moravie du Nord et Silésie',
    soon: 'Guide en préparation',
    back: 'Retour à Europe Explorer', tag: 'GUIDE DE LA TCHÉQUIE'
  },
  it: {
    locale: 'it_IT', name: 'Cechia', shortName: 'Cechia',
    title: 'Cechia – terre storiche, regioni e luoghi da scoprire | Europe Explorer',
    description: 'Scopri la Cechia dalla Boemia alla Moravia e alla Slesia ceca: città storiche, patrimonio UNESCO, località termali, paesaggi e regioni.',
    breadcrumb: 'Cechia',
    kicker: 'Un paese di tre terre storiche, città antiche e paesaggi diversi',
    hook: 'La Cechia si trova nel cuore dell’Europa, ma la sua storia va ben oltre la posizione tra quattro paesi confinanti. Il territorio riunisce tre terre storiche – Boemia, Moravia e la parte ceca della Slesia – le cui tradizioni, paesaggi e città si sono intrecciati per secoli. A Praga il patrimonio medievale incontra la storia dello Stato ceco. In Moravia, le città storiche si alternano ai paesaggi dei vigneti, mentre in Slesia castelli, città industriali e montagne raccontano altri capitoli del passato. Tra queste terre si trovano montagne di confine, valli fluviali, stagni, città termali e tanti luoghi che custodiscono storie dell’Europa centrale.',
    support: 'La mappa di Europe Explorer permette di andare oltre le città più note e scoprire piccoli centri, monumenti e luoghi naturali in tutta la Cechia.',
    cta: 'Esplora la Cechia sulla mappa',
    regionHeading: 'Guide regionali',
    regionIntro: 'Scegli una regione della Cechia e scopri città, monumenti e paesaggi naturali. Altre guide regionali saranno aggiunte gradualmente.',
    regionName: 'Boemia occidentale',
    regionDescription: '',
    southRegionName: 'Boemia meridionale',
    southRegionDescription: '',
    prague: 'Capitale, Praga',
    central: 'Boemia centrale',
    north: 'Boemia settentrionale',
    east: 'Boemia orientale',
    vysocina: 'Vysočina',
    southMoravia: 'Moravia meridionale',
    centralMoravia: 'Moravia centrale',
    northMoraviaSilesia: 'Moravia settentrionale e Slesia',
    soon: 'Guida in preparazione',
    back: 'Torna a Europe Explorer', tag: 'GUIDA DELLA CECHIA'
  },
  nl: {
    locale: 'nl_NL', name: 'Tsjechië', shortName: 'Tsjechië',
    title: 'Tsjechië – historische landen, regio’s en plekken om te ontdekken | Europe Explorer',
    description: 'Ontdek Tsjechië van Bohemen via Moravië tot Tsjechisch Silezië: historische steden, UNESCO-erfgoed, kuuroorden, landschappen en regio’s.',
    breadcrumb: 'Tsjechië',
    kicker: 'Een land van drie historische gebieden, oude steden en gevarieerde landschappen',
    hook: 'Tsjechië ligt in het hart van Europa, maar zijn verhaal gaat verder dan de ligging tussen vier buurlanden. Het land bestaat uit drie historische gebieden – Bohemen, Moravië en het Tsjechische deel van Silezië – waarvan de tradities, landschappen en steden eeuwenlang met elkaar verweven zijn geweest. In Praag komt middeleeuws erfgoed samen met de geschiedenis van de Tsjechische staat. In Moravië liggen historische steden naast wijnlandschappen, terwijl kastelen, industriesteden en berggebieden in Silezië andere hoofdstukken uit het verleden vertellen. Daartussen liggen grensgebergten, rivierdalen, vijverlandschappen, kuuroorden en talloze plekken met een eigen verhaal uit de geschiedenis van Midden-Europa.',
    support: 'Met de kaart van Europe Explorer ontdek je naast de bekende steden ook kleinere plaatsen, monumenten en natuurgebieden in heel Tsjechië.',
    cta: 'Ontdek Tsjechië op de kaart',
    regionHeading: 'Regionale gidsen',
    regionIntro: 'Kies een regio in Tsjechië en ontdek de steden, bezienswaardigheden en natuur. Meer regionale gidsen worden geleidelijk toegevoegd.',
    regionName: 'West-Bohemen',
    regionDescription: '',
    southRegionName: 'Zuid-Bohemen',
    southRegionDescription: '',
    prague: 'Hoofdstad Praag',
    central: 'Midden-Bohemen',
    north: 'Noord-Bohemen',
    east: 'Oost-Bohemen',
    vysocina: 'Vysočina',
    southMoravia: 'Zuid-Moravië',
    centralMoravia: 'Centraal-Moravië',
    northMoraviaSilesia: 'Noord-Moravië en Silezië',
    soon: 'Gids in voorbereiding',
    back: 'Terug naar Europe Explorer', tag: 'LANDENGIDS TSJECHIË'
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
  const lang = SUPPORTED.includes(String(params.lang || '').toLowerCase()) ? String(params.lang).toLowerCase() : null
  if (!lang) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: t.breadcrumb, item: canonical }] }
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'Country', name: 'Czechia', alternateName: ['Czech Republic', 'Česko', 'Česká republika'], containedInPlace: { '@type': 'Place', name: 'Central Europe' }, description: t.description, url: canonical },
    breadcrumb
  ]
  const regionCard = (name, href) => href
    ? '<a class="region-card" href="' + href + '"><span class="card-name">' + escapeHtml(name) + '</span><span class="card-arrow" aria-hidden="true">↗</span></a>'
    : '<div class="region-card is-planned" aria-disabled="true"><span class="card-name">' + escapeHtml(name) + '</span><span class="card-status">' + escapeHtml(t.soon) + '</span></div>'
  const regionCards = '<div class="region-rows">' +
    '<div class="region-grid">' + regionCard(t.prague, '/' + lang + '/places/czechia/prague') + regionCard(t.central, '/' + lang + '/places/czechia/central-bohemia') + '</div>' +
    '<div class="region-grid">' + regionCard(t.southRegionName, '/' + lang + '/places/czechia/south-bohemia') + regionCard(t.regionName, '/' + lang + '/places/czechia/west-bohemia') + '</div>' +
    '<div class="region-grid">' + regionCard(t.north, '/' + lang + '/places/czechia/north-bohemia') + regionCard(t.east, '/' + lang + '/places/czechia/east-bohemia') + '</div>' +
    '<div class="region-grid">' + regionCard(t.vysocina, '/' + lang + '/places/czechia/vysocina') + regionCard(t.southMoravia, null) + '</div>' +
    '<div class="region-grid">' + regionCard(t.centralMoravia, '/' + lang + '/places/czechia/central-moravia') + regionCard(t.northMoraviaSilesia, '/' + lang + '/places/czechia/north-moravia-silesia') + '</div>' +
    '</div>'
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}">
<meta name="twitter:card" content="summary">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{position:relative;overflow:hidden;min-height:490px;padding:clamp(54px,8vw,100px) clamp(24px,10vw,160px);display:flex;align-items:center;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.copy{max-width:850px;position:relative;z-index:2}.breadcrumb{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.breadcrumb:before{content:'';width:25px;height:1px;background:#f2a65a}.breadcrumb [aria-current=page]{color:#aab7c0}.kicker{margin-top:27px;color:#9aabb7;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:790px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.8;margin:0}.hero-action{margin-top:28px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:250px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible,.region-card:focus-visible,.place-card:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.cta span{font-size:19px}.art{position:absolute;right:7%;top:50%;transform:translateY(-50%);width:min(31vw,390px);height:300px;opacity:.92}.orb{position:absolute;inset:32px 50px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#42647a,#203b50 58%,#172a3b);box-shadow:inset -20px -12px 35px #0b1724,0 0 65px #294b6144}.grid-lines{position:absolute;inset:0;border-radius:50%;background:repeating-linear-gradient(0deg,transparent 0 27px,#b1c1c51c 28px 29px),repeating-linear-gradient(90deg,transparent 0 27px,#b1c1c51c 28px 29px);transform:rotate(-18deg)}.orbit{position:absolute;left:14px;top:93px;width:360px;height:130px;border:1px solid #e3a35c66;border-radius:50%;transform:rotate(-28deg)}.orbit.two{transform:rotate(34deg);border-color:#8fa9b744}.pin{position:absolute;width:9px;height:9px;border-radius:50%;background:#f2a65a;box-shadow:0 0 0 7px #f2a65a25}.pin.one{top:83px;left:166px}.pin.two{top:153px;left:243px}.pin.three{top:194px;left:112px}.visual-label{position:absolute;color:#d2a36f;font:9px 'DM Mono',monospace;letter-spacing:1px}.visual-label.a{right:0;top:15px}.visual-label.b{left:0;bottom:13px}.content{padding:48px clamp(24px,10vw,160px) 74px}.section-heading{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.section-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 26px;max-width:850px}.region-card{position:relative;display:flex;align-items:center;min-height:50px;padding:11px 38px 11px 15px;border:1px solid #2b4052;border-radius:4px;background:#142437;color:#f0eee8;text-decoration:none;transition:border-color .15s,transform .15s}.region-rows{display:flex;flex-direction:column;gap:9px;max-width:1080px}.region-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.region-card{max-width:none;min-height:50px;border-color:#795c3e;background:linear-gradient(110deg,#1a2c3d,#172638)}.region-card.is-planned{opacity:.72;cursor:default;border-color:#34485a}.region-card.is-planned:hover{transform:none;border-color:#34485a}.card-status{margin-left:auto;color:#8295a2;font:9px 'DM Mono',monospace;text-transform:uppercase;letter-spacing:.5px;padding-right:2px}.region-card:not(.is-planned):hover{border-color:#f2a65a;transform:translateY(-2px)}.card-name{font:600 14px Manrope,sans-serif;padding-right:0}.card-description{display:none}.card-arrow{position:absolute;right:14px;top:50%;transform:translateY(-50%);color:#f2a65a;font-size:18px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:950px){.art{right:-55px;opacity:.26}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:62px 23px 54px;min-height:0}.hero h1{letter-spacing:-1.8px}.hook{font-size:16px;line-height:1.68}.art{right:-155px;top:52%;opacity:.18}.cta{width:100%;min-width:0}.content{padding:38px 23px 52px}.region-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.region-card{max-width:none;padding:10px 28px 10px 11px;min-height:48px}.card-name{font-size:12px}.card-status{font-size:8px}.card-arrow{right:10px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="copy"><nav class="breadcrumb" aria-label="Breadcrumb"><span aria-current="page">${escapeHtml(t.breadcrumb)}</span></nav><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(t.name)}</h1><p class="hook">${escapeHtml(t.hook)}</p><p class="hook" style="font-size:14px;margin-top:18px;color:#9eafb9">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><div class="art" aria-hidden="true"><div class="orb"><div class="grid-lines"></div><i class="pin one"></i><i class="pin two"></i><i class="pin three"></i></div><div class="orbit"></div><div class="orbit two"></div><span class="visual-label a">${escapeHtml(t.tag)}</span><span class="visual-label b">49.8° N · 15.5° E</span></div></section>
<section class="content" aria-labelledby="regions-heading"><h2 class="section-heading" id="regions-heading">${escapeHtml(t.regionHeading)}</h2><p class="section-intro">${escapeHtml(t.regionIntro)}</p>${regionCards}
</section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
