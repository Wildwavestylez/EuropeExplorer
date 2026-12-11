import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/dolni-morava'
// Global destination: village and mountain-resort hub in East Bohemia.
const DESTINATION_ID = 'cz-dolni-morava'
const CENTER = { lat: '50.150536', lon: '16.832428', zoom: '14' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Sky_Bridge_721.jpg/1280px-Sky_Bridge_721.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Sky_Bridge_721.jpg',
  author: 'Tomas.drapal',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Dolní Morava – horské údolí pod Králickým Sněžníkem | Europe Explorer',
    description: 'Poznejte Dolní Moravu na historické hranici Čech a Moravy. Objevte Sky Bridge 721, Stezku v oblacích, pramen Moravy i horskou krajinu Králického Sněžníku.',
    kicker: 'Horské údolí, kde se potkávají Čechy a Morava',
    lead: 'Pod Králickým Sněžníkem se řeka Morava vine dlouhým údolím, které spojuje staré horské osady s moderními vyhlídkami. Dolní Morava láká na krajinu, v níž se historie přirozeně potkává s dobrodružstvím.',
    support: 'Na mapě Europe Exploreru prozkoumáte horské údolí, výchozí místa výletů i zajímavosti v okolí.',
    cta: 'Prozkoumat Dolní Moravu',
    storyTitle: 'Údolí rozdělené řekou, spojené horami',
    story: 'Dolní Morava leží v dlouhém údolí pod Králickým Sněžníkem, kde horní tok řeky Moravy po staletí tvořil historickou hranici mezi Čechami a Moravou. Krajina se skládá ze tří někdejších vsí – Dolní, Horní a Velké Moravy. Moravská část je v pramenech doložena roku 1564, česká roku 1577; od roku 1960 tvoří společnou obec. Pod nejvyšším vrcholem pohoří, vysokým 1 424 metrů, pramení řeka, která pak provází celé horské údolí. Starší podobu zdejšího života připomíná klasicistní kostel sv. Aloise ve Velké Moravě, dokončený roku 1802. Dnešní Dolní Morava je známá také celoročním horským resortem. Stezka v oblacích vede ve výšce 1 116 metrů a její vyhlídková konstrukce dosahuje 55 metrů. Sky Bridge 721 zase překlenuje horské údolí v délce 721 metrů a až 95 metrů nad zemí. Vedle těchto výrazných staveb zůstávají hlavním zážitkem lesy, horské hřebeny a pramenící řeka Morava.',
    factLabel: 'Věděli jste?',
    fact: 'Řeka Morava dala obci jméno a její horní tok kdysi odděloval historické země Čechy a Moravu.',
    imageAlt: 'Visutý most Sky Bridge 721 nad zalesněným horským údolím v Dolní Moravě',
    back: 'Zpět na Východní Čechy'
  },
  de: {
    locale: 'de_DE',
    title: 'Dolní Morava – Bergtal am Králický Sněžník | Europe Explorer',
    description: 'Entdecken Sie Dolní Morava an der historischen Grenze zwischen Böhmen und Mähren: Sky Bridge 721, den Sky Walk, die Quelle der March und die Berglandschaft.',
    kicker: 'Ein Bergtal zwischen Böhmen und Mähren',
    lead: 'Unterhalb des Králický Sněžník folgt die March einem langen Tal, in dem alte Bergsiedlungen und moderne Aussichtsbauten aufeinandertreffen. Dolní Morava verbindet Natur, Geschichte und aktive Erlebnisse.',
    support: 'Auf der Europe-Explorer-Karte entdecken Sie das Tal, Ausgangspunkte für Wanderungen und weitere Orte der Umgebung.',
    cta: 'Dolní Morava entdecken',
    storyTitle: 'Ein Tal, geteilt vom Fluss und verbunden durch die Berge',
    story: 'Dolní Morava liegt in einem langen Tal am Fuß des Králický Sněžník. Über Jahrhunderte bildete der Oberlauf der March hier die historische Grenze zwischen Böhmen und Mähren. Das heutige Gemeindegebiet umfasst drei ehemals eigenständige Dörfer: Dolní Morava, Horní Morava und Velká Morava. Der mährische Ortsteil ist 1564 erstmals schriftlich belegt, der böhmische 1577; seit 1960 gehören alle drei zur gemeinsamen Gemeinde. Unterhalb des 1.424 Meter hohen Gipfels entspringt die March und begleitet das Tal auf seinem Weg nach Süden. An die ältere Geschichte erinnert die klassizistische Aloisiuskirche in Velká Morava, die 1802 fertiggestellt wurde. Heute ist Dolní Morava zugleich ein ganzjähriges Berg- und Freizeitziel. Der Sky Walk liegt auf 1.116 Metern Höhe; seine Aussichtskonstruktion ragt 55 Meter über den Boden. Die 721 Meter lange Hängebrücke Sky Bridge 721 führt bis zu 95 Meter über das bewaldete Tal. Doch neben diesen markanten Bauwerken prägen Wälder, Bergrücken und der junge Fluss den Charakter des Ortes.',
    factLabel: 'Schon gewusst?',
    fact: 'Der Fluss March gab der Gemeinde ihren Namen; sein Oberlauf bildete einst die historische Grenze zwischen Böhmen und Mähren.',
    imageAlt: 'Die Hängebrücke Sky Bridge 721 über einem bewaldeten Bergtal in Dolní Morava',
    back: 'Zurück nach Ostböhmen'
  },
  en: {
    locale: 'en_US',
    title: 'Dolní Morava – a mountain valley beneath Králický Sněžník | Europe Explorer',
    description: 'Discover Dolní Morava on the historic Bohemia–Moravia border, with Sky Bridge 721, the Sky Walk, the source of the River Morava and mountain scenery.',
    kicker: 'A mountain valley where Bohemia meets Moravia',
    lead: 'Below Králický Sněžník, the River Morava winds through a long mountain valley where historic settlements meet modern viewpoints. Dolní Morava brings together landscape, local history and outdoor adventure.',
    support: 'Explore the mountain valley, trail starting points and nearby places on the Europe Explorer map.',
    cta: 'Explore Dolní Morava',
    storyTitle: 'A valley divided by a river, joined by mountains',
    story: 'Dolní Morava lies in a long valley below Králický Sněžník, where the upper River Morava once marked the historic boundary between Bohemia and Moravia. The municipality brings together three former villages: Dolní Morava, Horní Morava and Velká Morava. The Moravian settlement appears in written records in 1564 and the Bohemian one in 1577; all three have formed a single municipality since 1960. The river rises beneath the range’s highest summit, Králický Sněžník, at 1,424 metres, then accompanies the valley on its southward course. The older village landscape is represented by the neoclassical Church of St Aloysius in Velká Morava, completed in 1802. Today the area is also a year-round mountain resort. The Sky Walk stands at 1,116 metres above sea level, with a viewing structure rising 55 metres above the ground. Sky Bridge 721 stretches for 721 metres between mountain ridges, reaching up to 95 metres above the valley. Beyond these striking structures, forests, ridgelines and the young River Morava remain the defining features of the landscape.',
    factLabel: 'Did you know?',
    fact: 'The River Morava gave the municipality its name, and its upper course once marked the historic boundary between Bohemia and Moravia.',
    imageAlt: 'Sky Bridge 721 suspension footbridge above the forested mountain valley at Dolní Morava',
    back: 'Back to East Bohemia'
  },
  es: {
    locale: 'es_ES',
    title: 'Dolní Morava – un valle de montaña bajo el Králický Sněžník | Europe Explorer',
    description: 'Descubre Dolní Morava, en la antigua frontera entre Bohemia y Moravia: Sky Bridge 721, el Sky Walk, el nacimiento del río Morava y paisajes de montaña.',
    kicker: 'Un valle de montaña entre Bohemia y Moravia',
    lead: 'Bajo el Králický Sněžník, el río Morava recorre un largo valle donde conviven antiguos pueblos de montaña y miradores contemporáneos. Dolní Morava une naturaleza, historia y aventura.',
    support: 'Explora en el mapa de Europe Explorer el valle, los puntos de partida de las rutas y otros lugares cercanos.',
    cta: 'Explorar Dolní Morava',
    storyTitle: 'Un valle dividido por el río y unido por las montañas',
    story: 'Dolní Morava se encuentra en un largo valle al pie del Králický Sněžník, donde el curso alto del río Morava marcó durante siglos la frontera histórica entre Bohemia y Moravia. El municipio actual reúne tres antiguas aldeas: Dolní Morava, Horní Morava y Velká Morava. La localidad morava aparece en documentos de 1564 y la bohemia en los de 1577; desde 1960 forman un solo municipio. El río nace bajo la cumbre más alta del macizo, el Králický Sněžník, de 1.424 metros, y acompaña después el valle hacia el sur. La iglesia clasicista de San Aloisio, en Velká Morava, terminada en 1802, recuerda el paisaje histórico de estas aldeas. Hoy Dolní Morava es también un destino de montaña para todo el año. El Sky Walk se encuentra a 1.116 metros de altitud y su estructura alcanza 55 metros sobre el terreno. El puente colgante Sky Bridge 721 une dos crestas a lo largo de 721 metros y se eleva hasta 95 metros sobre el valle. Más allá de estas construcciones, los bosques, las lomas y el joven río Morava siguen definiendo el carácter del lugar.',
    factLabel: '¿Sabías que…?',
    fact: 'El río Morava dio nombre al municipio y su curso alto fue antiguamente la frontera histórica entre Bohemia y Moravia.',
    imageAlt: 'El puente colgante Sky Bridge 721 sobre un valle montañoso boscoso en Dolní Morava',
    back: 'Volver a Bohemia Oriental'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Dolní Morava – une vallée de montagne au pied du Králický Sněžník | Europe Explorer',
    description: 'Découvrez Dolní Morava, sur l’ancienne frontière entre Bohême et Moravie : Sky Bridge 721, Sky Walk, source de la Morava et paysages de montagne.',
    kicker: 'Une vallée de montagne entre Bohême et Moravie',
    lead: 'Au pied du Králický Sněžník, la Morava serpente dans une longue vallée où les anciens villages de montagne côtoient des belvédères contemporains. Dolní Morava mêle nature, histoire et aventure.',
    support: 'Explorez sur la carte Europe Explorer la vallée, les départs de randonnée et les lieux des environs.',
    cta: 'Explorer Dolní Morava',
    storyTitle: 'Une vallée séparée par la rivière et réunie par les montagnes',
    story: 'Dolní Morava s’étend dans une longue vallée au pied du Králický Sněžník, où le cours supérieur de la Morava forma pendant des siècles la frontière historique entre la Bohême et la Moravie. La commune actuelle réunit trois anciens villages : Dolní Morava, Horní Morava et Velká Morava. Le village morave est attesté dans les écrits en 1564 et le village bohémien en 1577 ; les trois localités sont réunies depuis 1960. La rivière prend sa source sous le sommet du massif, le Králický Sněžník, qui culmine à 1 424 mètres, puis accompagne la vallée vers le sud. L’église classique Saint-Aloïs de Velká Morava, achevée en 1802, rappelle le passé des villages. Aujourd’hui, Dolní Morava est aussi une destination de montagne en toute saison. Le Sky Walk se trouve à 1 116 mètres d’altitude et sa structure atteint 55 mètres au-dessus du sol. Le pont suspendu Sky Bridge 721 relie deux crêtes sur 721 mètres et s’élève jusqu’à 95 mètres au-dessus de la vallée. Au-delà de ces ouvrages spectaculaires, les forêts, les crêtes et la jeune Morava restent l’essence du paysage.',
    factLabel: 'Le saviez-vous ?',
    fact: 'La rivière Morava a donné son nom à la commune ; son cours supérieur marquait autrefois la frontière historique entre Bohême et Moravie.',
    imageAlt: 'Le pont suspendu Sky Bridge 721 au-dessus de la vallée boisée de Dolní Morava',
    back: 'Retour en Bohême orientale'
  },
  it: {
    locale: 'it_IT',
    title: 'Dolní Morava – una valle alpina ai piedi del Králický Sněžník | Europe Explorer',
    description: 'Scopri Dolní Morava, sull’antico confine tra Boemia e Moravia: Sky Bridge 721, Sky Walk, la sorgente della Morava e paesaggi montani.',
    kicker: 'Una valle di montagna tra Boemia e Moravia',
    lead: 'Ai piedi del Králický Sněžník, il fiume Morava attraversa una lunga valle dove antichi villaggi di montagna incontrano moderni punti panoramici. Dolní Morava unisce natura, storia e avventura.',
    support: 'Esplora sulla mappa di Europe Explorer la valle, i punti di partenza dei sentieri e gli altri luoghi vicini.',
    cta: 'Esplora Dolní Morava',
    storyTitle: 'Una valle divisa dal fiume e unita dalle montagne',
    story: 'Dolní Morava si trova in una lunga valle ai piedi del Králický Sněžník, dove il corso superiore del fiume Morava segnò per secoli il confine storico tra Boemia e Moravia. Il comune attuale riunisce tre villaggi un tempo distinti: Dolní Morava, Horní Morava e Velká Morava. L’insediamento moravo compare nei documenti nel 1564, quello boemo nel 1577; dal 1960 formano un unico comune. Il fiume nasce sotto la vetta più alta del massiccio, il Králický Sněžník, che raggiunge i 1.424 metri, e accompagna poi la valle verso sud. La chiesa neoclassica di Sant’Aloisio a Velká Morava, completata nel 1802, ricorda il passato dei villaggi. Oggi Dolní Morava è anche una destinazione montana aperta tutto l’anno. Lo Sky Walk si trova a 1.116 metri di quota e la sua struttura raggiunge i 55 metri sopra il terreno. Il ponte sospeso Sky Bridge 721 collega due crinali per 721 metri, fino a 95 metri sopra la valle. Oltre a queste opere spettacolari, boschi, creste e il giovane fiume Morava definiscono ancora il paesaggio.',
    factLabel: 'Lo sapevi?',
    fact: 'Il fiume Morava ha dato il nome al comune e il suo corso superiore segnava un tempo il confine storico tra Boemia e Moravia.',
    imageAlt: 'Il ponte sospeso Sky Bridge 721 sopra la valle montana boscosa di Dolní Morava',
    back: 'Torna in Boemia orientale'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Dolní Morava – bergdal aan de voet van de Králický Sněžník | Europe Explorer',
    description: 'Ontdek Dolní Morava op de historische grens van Bohemen en Moravië, met Sky Bridge 721, de Sky Walk, de bron van de Morava en berglandschappen.',
    kicker: 'Een bergdal tussen Bohemen en Moravië',
    lead: 'Onder de Králický Sněžník slingert de rivier de Morava door een lang dal waar oude bergdorpen en moderne uitzichtpunten samenkomen. Dolní Morava verbindt natuur, geschiedenis en avontuur.',
    support: 'Verken op de Europe Explorer-kaart het bergdal, startpunten van wandelroutes en andere plekken in de omgeving.',
    cta: 'Ontdek Dolní Morava',
    storyTitle: 'Een dal verdeeld door de rivier en verbonden door de bergen',
    story: 'Dolní Morava ligt in een lang dal aan de voet van de Králický Sněžník, waar de bovenloop van de rivier de Morava eeuwenlang de historische grens tussen Bohemen en Moravië vormde. De huidige gemeente bestaat uit drie voormalige dorpen: Dolní Morava, Horní Morava en Velká Morava. De Moravische nederzetting wordt in 1564 voor het eerst schriftelijk genoemd, de Boheemse in 1577; sinds 1960 vormen ze samen één gemeente. Onder de hoogste top van het gebergte, de 1.424 meter hoge Králický Sněžník, ontspringt de rivier die vervolgens door het dal naar het zuiden stroomt. De classicistische Sint-Aloysiuskerk in Velká Morava, voltooid in 1802, herinnert aan het oudere dorpsleven. Tegenwoordig is Dolní Morava ook een bergbestemming voor alle seizoenen. De Sky Walk ligt op 1.116 meter hoogte en de uitkijkconstructie reikt 55 meter boven de grond. De hangbrug Sky Bridge 721 verbindt twee bergruggen over een lengte van 721 meter en hangt tot 95 meter boven het dal. Naast deze opvallende bouwwerken bepalen bossen, bergruggen en de jonge Morava het landschap.',
    factLabel: 'Wist je dat?',
    fact: 'De rivier de Morava gaf de gemeente haar naam; de bovenloop vormde vroeger de historische grens tussen Bohemen en Moravië.',
    imageAlt: 'De hangbrug Sky Bridge 721 boven het beboste bergdal van Dolní Morava',
    back: 'Terug naar Oost-Bohemen'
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
    item.id === 'cz-east-bohemia' &&
    item.record_status === 'active' &&
    ['source_implemented', 'published'].includes(item.publication_status) &&
    item.route && item.supported_languages?.includes(lang) &&
    item.destination_ids?.includes(DESTINATION_ID)
  )
  const regionName = region?.localized_names?.[lang] || 'Východní Čechy'
  const canonical = SITE + '/' + lang + SLUG
  const regionUrl = region ? SITE + '/' + lang + region.route : SITE + '/' + lang + '/places/czechia'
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
    '<span aria-hidden="true">›</span><span aria-current="page">Dolní Morava</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Place',
      name: 'Dolní Morava',
      alternateName: ['Dolni Morava', 'Nieder Mohrau'],
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 50.122063949, longitude: 16.800498962 },
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Pardubice Region, Czechia' }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: regionName, item: regionUrl },
        { '@type': 'ListItem', position: 3, name: 'Dolní Morava', item: canonical }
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
<main><section class="hero">${breadcrumbHtml}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Dolní Morava</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="852" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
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
