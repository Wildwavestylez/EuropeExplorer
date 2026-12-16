import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/saualpe'
const DESTINATION_ID = 'at-saualpe'
// The hero photograph shows the open ridge north of Ladinger Spitz.
// Saualpe is a standalone natural destination, not a city hub.
const CENTER = { lat: '46.863360', lon: '14.642870', zoom: '13' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/LadingerSpitz_Gertrusk_Kienberg.jpg/1280px-LadingerSpitz_Gertrusk_Kienberg.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:LadingerSpitz_Gertrusk_Kienberg.jpg',
  author: 'Niki.L',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 1280,
  height: 850
}
const COUNTRY = {
  cs: 'Rakousko', de: 'Österreich', en: 'Austria',
  es: 'Austria', fr: 'Autriche', it: 'Austria', nl: 'Oostenrijk'
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "title": "Saualpe – horský hřeben a alpské louky v Korutanech | Europe Explorer",
    "description": "Objevte Saualpe, Ladinger Spitz (2 079 m), horská jezírka Meeraugen, skalní útvary Öfen a turistické chaty.",
    "h1": "Saualpe",
    "kicker": "Otevřený horský hřeben s jezírky a kamennými útvary",
    "lead": "Mezi údolími Lavantu a Görtschitz se zvedá Saualpe: krajina rozlehlých horských luk, oblé vrcholové linie a neobvyklých skupin balvanů. Nejvýše vystupuje Ladinger Spitz ve výšce 2 079 metrů.",
    "support": "Na mapě Europe Exploreru prozkoumáte Ladinger Spitz, Meeraugen, horské chaty i hřeben Saualpe.",
    "cta": "Prozkoumat Saualpe na mapě",
    "storyTitle": "Horská krajina Öfen a Meeraugen",
    "factLabel": "Věděli jste?",
    "fact": "Ladinger Spitz je nejvyšším vrcholem Saualpe a dosahuje 2 079 metrů.",
    "imageAlt": "Otevřený travnatý hřeben Saualpe s vrcholy Gertrusk a Kienberg v dálce, pohled z Ladinger Spitz.",
    "back": "Zpět na Europe Explorer",
    "story": "Saualpe je široký horský hřbet v Lavanttalských Alpách mezi údolími Lavantu a Görtschitz. Nejvyšší bod, Ladinger Spitz, dosahuje 2 079 metrů, zdejší krajina však působí mírněji než v mnoha jiných alpských skupinách. Charakter jí dávají otevřené horské louky, oblé hřebeny a skupiny žulových balvanů zvané Öfen, které po tisíciletí odolávají zvětrávání. V horském kotli pod hlavním hřebenem leží dvě drobná jezírka Meeraugen. Trasy od Gießlhütte přes Offnerhütte a Wolfsberger Hütte vedou kolem těchto přírodních zvláštností k vrcholům Gertrusk a Ladinger Spitz. Za jasného počasí se otevírají výhledy na Korutany, Karavanky i vzdálenější alpské skupiny. Saualpe tak spojuje klidnou pastvinnou krajinu s opravdovým vysokohorským rozhledem."
  },
  "de": {
    "locale": "de_AT",
    "title": "Saualpe – Almen, Gipfel und Bergseen in Kärnten | Europe Explorer",
    "description": "Entdecken Sie die Saualpe mit Ladinger Spitz (2.079 m), Meeraugen, den markanten Öfen und ihren Berghütten.",
    "h1": "Saualpe",
    "kicker": "Weite Almrücken, kleine Bergseen und uralte Felsblöcke",
    "lead": "Zwischen Lavanttal und Görtschitztal erhebt sich die Saualpe mit offenen Almflächen, sanften Gipfelrücken und den ungewöhnlichen Felsgruppen der Öfen. Höchster Punkt ist der 2.079 Meter hohe Ladinger Spitz.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte den Ladinger Spitz, die Meeraugen, Berghütten und den Saualpen-Höhenzug.",
    "cta": "Saualpe auf der Karte entdecken",
    "storyTitle": "Eine Berglandschaft aus Öfen und Meeraugen",
    "factLabel": "Schon gewusst?",
    "fact": "Der Ladinger Spitz ist mit 2.079 Metern der höchste Gipfel der Saualpe.",
    "imageAlt": "Offener Grasrücken der Saualpe mit den Gipfeln Gertrusk und Kienberg in der Ferne, gesehen vom Ladinger Spitz.",
    "back": "Zurück zu Europe Explorer",
    "story": "Die Saualpe ist ein breiter Gebirgsrücken der Lavanttaler Alpen zwischen Lavanttal und Görtschitztal. Ihr höchster Punkt, der Ladinger Spitz, erreicht 2.079 Meter, doch die Landschaft wirkt sanfter als in vielen anderen Alpenregionen. Prägend sind offene Almwiesen, runde Kämme und markante Granitblöcke, die sogenannten Öfen, die der Verwitterung über lange Zeiträume widerstanden haben. In einem Kar unterhalb des Hauptkamms liegen die beiden kleinen Bergseen Meeraugen. Wanderwege von der Gießlhütte über Offnerhütte und Wolfsberger Hütte führen an diesen Naturbesonderheiten vorbei zu den Gipfeln von Gertrusk und Ladinger Spitz. Bei klarer Sicht reicht der Blick über Kärnten bis zu den Karawanken und weiteren Alpenzügen. Die Saualpe verbindet ruhige Almlandschaft mit weitem Bergpanorama."
  },
  "en": {
    "locale": "en_AT",
    "title": "Saualpe – alpine pastures and peaks in Carinthia | Europe Explorer",
    "description": "Explore the Saualpe, Ladinger Spitz (2,079 m), the Meeraugen tarns, distinctive rock formations and mountain huts.",
    "h1": "Saualpe",
    "kicker": "Open mountain ridges, small tarns and ancient rock formations",
    "lead": "Between the Lavant and Görtschitz valleys, the Saualpe unfolds as a landscape of open alpine pastures, rounded summits and unusual clusters of boulders. Its highest point is Ladinger Spitz at 2,079 metres.",
    "support": "Explore Ladinger Spitz, the Meeraugen tarns, mountain huts and the Saualpe ridge on the Europe Explorer map.",
    "cta": "Explore Saualpe on the map",
    "storyTitle": "A mountain landscape shaped by Öfen and Meeraugen",
    "factLabel": "Did you know?",
    "fact": "At 2,079 metres, Ladinger Spitz is the highest summit of the Saualpe.",
    "imageAlt": "Open grassy ridge of the Saualpe with Gertrusk and Kienberg in the distance, viewed from Ladinger Spitz.",
    "back": "Back to Europe Explorer",
    "story": "The Saualpe is a broad ridge in the Lavanttal Alps, between the Lavant and Görtschitz valleys. Its highest point, Ladinger Spitz, reaches 2,079 metres, yet the landscape feels gentler than many rugged Alpine groups. Open pastures, rounded ridgelines and clusters of granite boulders known as Öfen define the scenery; these formations have resisted weathering for immense periods. Two small tarns, the Meeraugen, lie in a high basin below the main ridge. Walking routes from Gießlhütte via Offnerhütte and Wolfsberger Hütte pass these natural features on the way to Gertrusk and Ladinger Spitz. On clear days, views extend across Carinthia towards the Karawanks and other Alpine ranges. The Saualpe brings together quiet upland pastures and broad mountain views."
  },
  "es": {
    "locale": "es_AT",
    "title": "Saualpe – praderas alpinas y cumbres de Carintia | Europe Explorer",
    "description": "Descubre Saualpe, el Ladinger Spitz (2.079 m), las lagunas Meeraugen, sus formaciones rocosas y refugios.",
    "h1": "Saualpe",
    "kicker": "Crestas abiertas, pequeñas lagunas y antiguas formaciones rocosas",
    "lead": "Entre los valles del Lavant y del Görtschitz se extiende Saualpe, un paisaje de pastos alpinos, cumbres redondeadas y curiosos grupos de bloques de piedra. Su punto más alto es el Ladinger Spitz, con 2.079 metros.",
    "support": "Explora en el mapa de Europe Explorer el Ladinger Spitz, las lagunas Meeraugen, los refugios y la cresta de Saualpe.",
    "cta": "Explorar Saualpe en el mapa",
    "storyTitle": "Un paisaje de montaña entre Öfen y Meeraugen",
    "factLabel": "¿Sabías que…?",
    "fact": "El Ladinger Spitz es la cumbre más alta de Saualpe y alcanza los 2.079 metros.",
    "imageAlt": "Cresta herbosa y abierta de Saualpe, con Gertrusk y Kienberg al fondo, vista desde el Ladinger Spitz.",
    "back": "Volver a Europe Explorer",
    "story": "La Saualpe es una cresta de los Alpes del valle del Lavant, entre los valles del Lavant y del Görtschitz. Su punto más alto, el Ladinger Spitz, alcanza 2.079 metros, aunque el paisaje es más suave que el de otras zonas alpinas. Lo caracterizan los pastos de altura, las lomas redondeadas y los bloques de granito llamados Öfen, que han resistido la erosión durante larguísimos periodos. Bajo la cresta principal se encuentran dos lagunas llamadas Meeraugen. Las rutas desde Gießlhütte, pasando por Offnerhütte y Wolfsberger Hütte, recorren estos parajes y continúan hacia Gertrusk y Ladinger Spitz. En días despejados, la vista alcanza Carintia, las Karawanken y otras cordilleras alpinas. La Saualpe combina praderas tranquilas y amplios horizontes de montaña."
  },
  "fr": {
    "locale": "fr_AT",
    "title": "Saualpe – alpages et sommets de Carinthie | Europe Explorer",
    "description": "Découvrez la Saualpe, le Ladinger Spitz (2 079 m), les petits lacs Meeraugen, les formations rocheuses et les refuges.",
    "h1": "Saualpe",
    "kicker": "Crêtes ouvertes, petits lacs et blocs de roche anciens",
    "lead": "Entre les vallées de la Lavant et de la Görtschitz, la Saualpe déploie ses alpages ouverts, ses sommets arrondis et ses étonnants amas de blocs rocheux. Son point culminant est le Ladinger Spitz, à 2 079 mètres.",
    "support": "Explorez sur la carte Europe Explorer le Ladinger Spitz, les lacs Meeraugen, les refuges et la crête de la Saualpe.",
    "cta": "Explorer la Saualpe sur la carte",
    "storyTitle": "Un paysage de montagne façonné par les Öfen et les Meeraugen",
    "factLabel": "Le saviez-vous ?",
    "fact": "Avec 2 079 mètres, le Ladinger Spitz est le point culminant de la Saualpe.",
    "imageAlt": "Crête herbeuse de la Saualpe avec les sommets du Gertrusk et du Kienberg au loin, vue depuis le Ladinger Spitz.",
    "back": "Retour à Europe Explorer",
    "story": "La Saualpe forme un relief de crête dans les Alpes de la vallée de la Lavant, entre les vallées de la Lavant et de la Görtschitz. Son point culminant, le Ladinger Spitz, atteint 2 079 mètres, mais le paysage est plus doux que celui d’autres massifs alpins. Il se distingue par ses alpages ouverts, ses croupes arrondies et ses blocs granitiques appelés Öfen, sculptés par l’érosion. Sous la crête principale se trouvent deux petits lacs d’altitude, les Meeraugen. Des itinéraires partant de la Gießlhütte et passant par l’Offnerhütte et la Wolfsberger Hütte traversent ces paysages avant de rejoindre le Gertrusk et le Ladinger Spitz. Par temps clair, la vue porte sur la Carinthie, les Karawanken et d’autres chaînes alpines. La Saualpe associe pâturages paisibles et panoramas d’altitude."
  },
  "it": {
    "locale": "it_AT",
    "title": "Saualpe – pascoli alpini e cime in Carinzia | Europe Explorer",
    "description": "Scopri la Saualpe, il Ladinger Spitz (2.079 m), i laghetti Meeraugen, le formazioni rocciose e i rifugi.",
    "h1": "Saualpe",
    "kicker": "Dorsali aperte, piccoli laghi alpini e antiche rocce",
    "lead": "Tra le valli della Lavant e della Görtschitz si estende la Saualpe, con pascoli aperti, cime arrotondate e insoliti gruppi di massi. Il punto più alto è il Ladinger Spitz, a 2.079 metri.",
    "support": "Esplora sulla mappa di Europe Explorer il Ladinger Spitz, i laghetti Meeraugen, i rifugi e la dorsale della Saualpe.",
    "cta": "Esplora la Saualpe sulla mappa",
    "storyTitle": "Un paesaggio montano tra Öfen e Meeraugen",
    "factLabel": "Lo sapevi?",
    "fact": "Con i suoi 2.079 metri, il Ladinger Spitz è la cima più alta della Saualpe.",
    "imageAlt": "La cresta erbosa della Saualpe con le cime del Gertrusk e del Kienberg in lontananza, vista dal Ladinger Spitz.",
    "back": "Torna a Europe Explorer",
    "story": "La Saualpe è un ampio crinale delle Alpi della valle della Lavant, tra le valli della Lavant e della Görtschitz. La cima più alta, il Ladinger Spitz, raggiunge i 2.079 metri, ma il paesaggio è più dolce rispetto a quello di molti massicci alpini. Lo caratterizzano pascoli aperti, dorsali arrotondate e blocchi di granito chiamati Öfen, modellati da lunghissimi processi di erosione. Sotto la cresta principale si trovano due piccoli laghi alpini, i Meeraugen. I sentieri dalla Gießlhütte, passando per l’Offnerhütte e la Wolfsberger Hütte, attraversano questi ambienti e proseguono verso il Gertrusk e il Ladinger Spitz. Nelle giornate limpide lo sguardo spazia sulla Carinzia, sulle Karawanken e su altre catene alpine. La Saualpe unisce pascoli tranquilli e ampi panorami."
  },
  "nl": {
    "locale": "nl_AT",
    "title": "Saualpe – alpenweiden en bergtoppen in Karinthië | Europe Explorer",
    "description": "Ontdek de Saualpe met de Ladinger Spitz (2.079 m), de Meeraugen-bergmeertjes, rotsformaties en berghutten.",
    "h1": "Saualpe",
    "kicker": "Open bergruggen, kleine bergmeertjes en oeroude rotsen",
    "lead": "Tussen het Lavantdal en het Görtschitzdal strekt de Saualpe zich uit met open alpenweiden, afgeronde toppen en bijzondere groepen rotsblokken. Het hoogste punt is de 2.079 meter hoge Ladinger Spitz.",
    "support": "Verken de Ladinger Spitz, de Meeraugen, berghutten en de bergrug van de Saualpe op de Europe Explorer-kaart.",
    "cta": "Ontdek de Saualpe op de kaart",
    "storyTitle": "Een berglandschap van Öfen en Meeraugen",
    "factLabel": "Wist je dat?",
    "fact": "De Ladinger Spitz is met 2.079 meter de hoogste top van de Saualpe.",
    "imageAlt": "Open, met gras begroeide bergrug van de Saualpe met Gertrusk en Kienberg in de verte, gezien vanaf de Ladinger Spitz.",
    "back": "Terug naar Europe Explorer",
    "story": "De Saualpe is een brede bergrug in de Lavanttal-Alpen, tussen het Lavantdal en het Görtschitzdal. Het hoogste punt, de Ladinger Spitz, bereikt 2.079 meter, maar het landschap is zachter dan dat van veel ruigere Alpenmassieven. Open alpenweiden, afgeronde kammen en opvallende groepen granietblokken, de Öfen, bepalen het uitzicht. Deze rotsformaties hebben de erosie gedurende zeer lange tijd doorstaan. In een hooggelegen kom onder de hoofdkam liggen twee kleine bergmeertjes: de Meeraugen. Wandelroutes vanaf de Gießlhütte via de Offnerhütte en de Wolfsberger Hütte voeren langs deze natuurverschijnselen naar de Gertrusk en de Ladinger Spitz. Bij helder weer reikt het uitzicht over Karinthië naar de Karawanken en andere Alpenketens. De Saualpe verenigt rustige bergweiden met weidse panorama’s."
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">Saualpe</span></nav>'
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Place',
      name: 'Saualpe',
      alternateName: ['Saualm', 'Saualpe Mountains', 'Ladinger Spitz', 'Svinška planina'],
      containedInPlace: { '@type': 'Country', name: COUNTRY[lang] },
      geo: { '@type': 'GeoCoordinates', latitude: 46.86336, longitude: 14.64287 },
      description: t.description,
      url: canonical,
      image: PHOTO.src,
      sameAs: [
        'https://saualpe.com/route/',
        'https://www.wanderdoerfer.at/wanderweg/saualpe-giesslhuette-ladingerspitz/',
        'https://www.verwaltung.steiermark.at/cms/dokumente/12104065_110669261/83fb712c/LRT_Saualpe_2022.pdf',
        'https://commons.wikimedia.org/wiki/Category:Saualpe'
      ]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: 'Saualpe', item: canonical }
      ]
    }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="' + PHOTO.width + '"><meta property="og:image:height" content="' + PHOTO.height + '"><meta property="og:image:type" content="image/jpeg">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.breadcrumb{margin-bottom:28px}.eyebrow,.kicker,.footer{font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style></head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><div class="crumb">' + breadcrumbHtml(lang) + '</div><div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.h1) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + escapeHtml(mapUrl(lang)) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="850" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}

// Page source and map framing are validated by the shared seven-locale destination contract.
