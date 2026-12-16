import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/bad-schallerbach'
const DESTINATION_ID = 'at-bad-schallerbach'
const CENTER = { lat: '48.23165', lon: '13.91967', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Bad_Schallerbach_-_Rathaus.JPG/960px-Bad_Schallerbach_-_Rathaus.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Bad_Schallerbach_-_Rathaus.JPG",
  "author": "C.Stadler/Bwag",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 960,
  "height": 640
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "region": "Horní Rakousko",
    "country": "Rakousko",
    "title": "Bad Schallerbach – lázeňské město zrozené z termálního pramene | Europe Explorer",
    "description": "Objevte Bad Schallerbach v Horním Rakousku: příběh termálního pramene, historickou radnici a tradici lázeňského města.",
    "kicker": "Lázeňské město v srdci Hausruckviertelu",
    "lead": "Bad Schallerbach vyrostl z nečekaného objevu termální vody při hledání ropy. Dnes jeho lázeňskou minulost připomíná historické centrum i radnice na Rathausplatz.",
    "support": "Mapa Europe Exploreru vás zavede do centra města a pomůže prozkoumat jeho okolí i další místa Horního Rakouska.",
    "cta": "Prozkoumat Bad Schallerbach na mapě",
    "storyTitle": "Když se při hledání ropy našel pramen",
    "factLabel": "Věděli jste?",
    "fact": "Termální voda vytryskla při vrtání 16. listopadu 1918 v hloubce 461,3 metru. První lázeňský provoz se otevřel v roce 1922.",
    "imageAlt": "Historická radnice Bad Schallerbach na náměstí Rathausplatz",
    "back": "Zpět na Europe Explorer",
    "story": "Příběh Bad Schallerbachu začíná dávno před vznikem lázní: Schönau je písemně doložena roku 1142 a název Schallerbach se objevuje roku 1190. Zlom přišel 16. listopadu 1918, kdy se při hledání ropy v hloubce 461,3 metru nečekaně objevila termální voda. Z neúspěšného vrtu se stal základ nové budoucnosti: roku 1921 vznikla společnost Schwefelbad Schallerbach a 20. července 1922 se otevřel první lázeňský provoz. Schönau bylo roku 1924 uznáno jako celoročně fungující lázeňské místo a v roce 1938 dostala obec jméno Bad Schallerbach. Také zdejší radnice vypráví o této proměně: architekt Mauriz Balzarek ji postavil v letech 1923–1924. Budova na Rathausplatz připomíná dobu, kdy se z venkovské obce stával známý lázeňský cíl. Tržní práva získalo město v roce 1946."
  },
  "de": {
    "locale": "de_AT",
    "region": "Oberösterreich",
    "country": "Österreich",
    "title": "Bad Schallerbach – Kurort mit einer ungewöhnlichen Quelle | Europe Explorer",
    "description": "Entdecken Sie Bad Schallerbach in Oberösterreich: die Geschichte der Thermalquelle, das historische Rathaus und die Entwicklung zum Kurort.",
    "kicker": "Kurort im Herzen des Hausruckviertels",
    "lead": "Bad Schallerbach entstand aus einem überraschenden Fund bei der Erdölsuche: Statt Öl trat Thermalwasser zutage. Das historische Ortszentrum und das Rathaus erzählen bis heute von der Entwicklung zum Kurort.",
    "support": "Die Europe-Explorer-Karte führt Sie ins Ortszentrum und hilft Ihnen, die Umgebung und weitere Ziele in Oberösterreich zu entdecken.",
    "cta": "Bad Schallerbach auf der Karte entdecken",
    "storyTitle": "Als die Erdölsuche eine Thermalquelle fand",
    "factLabel": "Schon gewusst?",
    "fact": "Am 16. November 1918 trat bei einer Bohrung in 461,3 Metern Tiefe Thermalwasser zutage. Der Badebetrieb begann 1922.",
    "imageAlt": "Historisches Rathaus von Bad Schallerbach am Rathausplatz",
    "back": "Zurück zu Europe Explorer",
    "story": "Die Geschichte von Bad Schallerbach reicht weiter zurück als seine Thermen: Schönau wurde 1142 urkundlich erwähnt, Schallerbach 1190. Der Wendepunkt kam am 16. November 1918. Bei einer Erdölbohrung trat in 461,3 Metern Tiefe unerwartet Thermalwasser zutage. Aus dem Fehlschlag entstand eine neue Zukunft: 1921 wurde die Gesellschaft Schwefelbad Schallerbach gegründet, am 20. Juli 1922 eröffnete das erste Heilbad. 1924 wurde Schönau als ganzjähriger Kurort anerkannt; 1938 erhielt die Gemeinde den Namen Bad Schallerbach. Auch das Rathaus erzählt von diesem Wandel. Architekt Mauriz Balzarek errichtete es 1923–1924 am Rathausplatz. Es erinnert an die Zeit, in der aus einer ländlichen Gemeinde ein bekannter Kurort wurde. 1946 erhielt Bad Schallerbach das Marktrecht."
  },
  "en": {
    "locale": "en_AT",
    "region": "Upper Austria",
    "country": "Austria",
    "title": "Bad Schallerbach – the spa town born from an unexpected spring | Europe Explorer",
    "description": "Discover Bad Schallerbach in Upper Austria: the story of its thermal spring, historic town hall and spa-town heritage.",
    "kicker": "A spa town in the heart of the Hausruckviertel",
    "lead": "Bad Schallerbach grew from an unexpected discovery during an oil search: instead of petroleum, drillers found thermal water. Its historic centre and town hall still tell the story of its rise as a spa town.",
    "support": "Explore the town centre and discover nearby places across Upper Austria with the Europe Explorer map.",
    "cta": "Explore Bad Schallerbach on the map",
    "storyTitle": "The spring that changed a village",
    "factLabel": "Did you know?",
    "fact": "Thermal water emerged during drilling on 16 November 1918, at a depth of 461.3 metres. The first bathing facility opened in 1922.",
    "imageAlt": "Historic town hall of Bad Schallerbach on Rathausplatz",
    "back": "Back to Europe Explorer",
    "story": "Bad Schallerbach’s story began long before its thermal baths. Schönau was first recorded in 1142; the name Schallerbach appears in 1190. The turning point came on 16 November 1918, when an oil exploration bore unexpectedly struck thermal water 461.3 metres below ground. What seemed a failed search became a new beginning: the Schwefelbad Schallerbach company was founded in 1921, and the first bathing facility opened on 20 July 1922. Schönau became a year-round spa resort in 1924 and took the name Bad Schallerbach in 1938. The town hall also reflects this transformation. Built by architect Mauriz Balzarek in 1923–24, it stands on Rathausplatz as a reminder of the years when a rural settlement became a spa town. Bad Schallerbach received market-town status in 1946."
  },
  "es": {
    "locale": "es_AT",
    "region": "Alta Austria",
    "country": "Austria",
    "title": "Bad Schallerbach – la ciudad termal nacida de un hallazgo inesperado | Europe Explorer",
    "description": "Descubre Bad Schallerbach, en Alta Austria: la historia de su manantial termal, el ayuntamiento histórico y su tradición balnearia.",
    "kicker": "Una ciudad termal en el corazón del Hausruckviertel",
    "lead": "Bad Schallerbach nació de un hallazgo inesperado durante una búsqueda de petróleo: en lugar de crudo apareció agua termal. Su centro histórico y su ayuntamiento cuentan la evolución de la localidad como destino balneario.",
    "support": "Explora el centro y descubre otros lugares de Alta Austria con el mapa de Europe Explorer.",
    "cta": "Explorar Bad Schallerbach en el mapa",
    "storyTitle": "El manantial que cambió una localidad",
    "factLabel": "¿Sabías que…?",
    "fact": "El agua termal apareció durante una perforación el 16 de noviembre de 1918, a 461,3 metros de profundidad. El primer balneario abrió en 1922.",
    "imageAlt": "Ayuntamiento histórico de Bad Schallerbach en Rathausplatz",
    "back": "Volver a Europe Explorer",
    "story": "La historia de Bad Schallerbach comenzó antes de sus termas. Schönau aparece documentada en 1142 y Schallerbach en 1190. El cambio decisivo llegó el 16 de noviembre de 1918, cuando una perforación petrolífera encontró agua termal a 461,3 metros. Aquel hallazgo inesperado abrió una nueva etapa: en 1921 se fundó la sociedad Schwefelbad Schallerbach y el primer balneario abrió el 20 de julio de 1922. Schönau fue reconocida como estación termal durante todo el año en 1924 y adoptó el nombre de Bad Schallerbach en 1938. El ayuntamiento también cuenta esta transformación. Construido por el arquitecto Mauriz Balzarek entre 1923 y 1924, se alza en Rathausplatz y recuerda cómo una comunidad rural se convirtió en destino termal. Bad Schallerbach obtuvo el rango de villa de mercado en 1946."
  },
  "fr": {
    "locale": "fr_AT",
    "region": "Haute-Autriche",
    "country": "Autriche",
    "title": "Bad Schallerbach – la ville thermale née d’une découverte inattendue | Europe Explorer",
    "description": "Découvrez Bad Schallerbach en Haute-Autriche : l’histoire de sa source thermale, son hôtel de ville historique et sa tradition de station thermale.",
    "kicker": "Une ville thermale au cœur du Hausruckviertel",
    "lead": "Bad Schallerbach s’est développée après une découverte inattendue lors d’un forage pétrolier : au lieu du pétrole, les ouvriers ont trouvé de l’eau thermale. Son centre historique et son hôtel de ville racontent encore cette évolution.",
    "support": "Explorez le centre et les environs de la Haute-Autriche grâce à la carte Europe Explorer.",
    "cta": "Explorer Bad Schallerbach sur la carte",
    "storyTitle": "La source qui a changé un village",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’eau thermale est apparue lors d’un forage le 16 novembre 1918, à 461,3 mètres de profondeur. Le premier établissement thermal a ouvert en 1922.",
    "imageAlt": "Hôtel de ville historique de Bad Schallerbach sur la Rathausplatz",
    "back": "Retour à Europe Explorer",
    "story": "L’histoire de Bad Schallerbach précède ses thermes. Schönau est mentionné dès 1142 et Schallerbach en 1190. Le tournant survient le 16 novembre 1918 : un forage pétrolier atteint par surprise une eau thermale à 461,3 mètres. Cet échec apparent ouvre une nouvelle voie. La société Schwefelbad Schallerbach est fondée en 1921 et le premier établissement thermal ouvre le 20 juillet 1922. Schönau est reconnu comme station thermale ouverte toute l’année en 1924, puis prend le nom de Bad Schallerbach en 1938. L’hôtel de ville témoigne aussi de cette transformation. Construit par l’architecte Mauriz Balzarek en 1923–1924, il se dresse sur la Rathausplatz et rappelle le passage d’une commune rurale à une station thermale. Bad Schallerbach obtient le statut de bourg en 1946."
  },
  "it": {
    "locale": "it_AT",
    "region": "Alta Austria",
    "country": "Austria",
    "title": "Bad Schallerbach – la città termale nata da una scoperta inattesa | Europe Explorer",
    "description": "Scopri Bad Schallerbach, in Alta Austria: la storia della sorgente termale, il municipio storico e la tradizione termale della città.",
    "kicker": "Una città termale nel cuore dell’Hausruckviertel",
    "lead": "Bad Schallerbach nacque da una scoperta inattesa durante la ricerca del petrolio: al suo posto emerse acqua termale. Il centro storico e il municipio raccontano ancora la trasformazione in località termale.",
    "support": "Esplora il centro e i dintorni dell’Alta Austria con la mappa di Europe Explorer.",
    "cta": "Esplora Bad Schallerbach sulla mappa",
    "storyTitle": "La sorgente che cambiò un villaggio",
    "factLabel": "Lo sapevi?",
    "fact": "L’acqua termale emerse durante una trivellazione il 16 novembre 1918, a 461,3 metri di profondità. Il primo stabilimento aprì nel 1922.",
    "imageAlt": "Municipio storico di Bad Schallerbach sulla Rathausplatz",
    "back": "Torna a Europe Explorer",
    "story": "La storia di Bad Schallerbach precede le sue terme. Schönau è documentata dal 1142 e Schallerbach compare nel 1190. La svolta arrivò il 16 novembre 1918: una trivellazione petrolifera raggiunse inaspettatamente acqua termale a 461,3 metri. Quello che sembrava un insuccesso aprì una nuova strada. Nel 1921 nacque la società Schwefelbad Schallerbach e il primo stabilimento termale aprì il 20 luglio 1922. Nel 1924 Schönau fu riconosciuta come località termale aperta tutto l’anno e nel 1938 assunse il nome di Bad Schallerbach. Anche il municipio racconta questa trasformazione. Costruito dall’architetto Mauriz Balzarek nel 1923–1924, si affaccia sulla Rathausplatz e ricorda il passaggio da centro rurale a località termale. Bad Schallerbach ottenne lo status di borgo nel 1946."
  },
  "nl": {
    "locale": "nl_AT",
    "region": "Opper-Oostenrijk",
    "country": "Oostenrijk",
    "title": "Bad Schallerbach – de kuurplaats die ontstond door een onverwachte bron | Europe Explorer",
    "description": "Ontdek Bad Schallerbach in Opper-Oostenrijk: het verhaal van de thermale bron, het historische gemeentehuis en de kuurtraditie.",
    "kicker": "Een kuurplaats in het hart van het Hausruckviertel",
    "lead": "Bad Schallerbach groeide uit een onverwachte vondst bij een zoektocht naar aardolie: in plaats van olie kwam thermaal water naar boven. Het historische centrum en het gemeentehuis vertellen nog altijd over de ontwikkeling tot kuuroord.",
    "support": "Verken het centrum en ontdek plaatsen in Opper-Oostenrijk met de Europe Explorer-kaart.",
    "cta": "Ontdek Bad Schallerbach op de kaart",
    "storyTitle": "De bron die een dorp veranderde",
    "factLabel": "Wist je dat?",
    "fact": "Op 16 november 1918 kwam tijdens een boring op 461,3 meter diepte thermaal water naar boven. Het eerste kuurbad opende in 1922.",
    "imageAlt": "Historisch gemeentehuis van Bad Schallerbach aan de Rathausplatz",
    "back": "Terug naar Europe Explorer",
    "story": "De geschiedenis van Bad Schallerbach begon vóór de thermen. Schönau werd al in 1142 vermeld; de naam Schallerbach duikt op in 1190. Het keerpunt volgde op 16 november 1918, toen een boring naar aardolie onverwacht op 461,3 meter diepte thermaal water aanboorde. Wat een mislukte zoektocht leek, werd een nieuw begin. In 1921 werd de onderneming Schwefelbad Schallerbach opgericht en op 20 juli 1922 opende het eerste kuurbad. Schönau werd in 1924 erkend als kuuroord dat het hele jaar geopend was en kreeg in 1938 de naam Bad Schallerbach. Ook het gemeentehuis vertelt dit verhaal. Architect Mauriz Balzarek bouwde het in 1923–1924 aan de Rathausplatz. Het herinnert aan de jaren waarin een landelijke gemeente uitgroeide tot een kuurplaats. In 1946 kreeg Bad Schallerbach marktrechten."
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

function breadcrumbHtml(lang) {
  const t = LANGS[lang]
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Bad Schallerbach</span></nav>'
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
      '@type': 'City',
      name: 'Bad Schallerbach',
      alternateName: ['Schönau', 'Schallerbach'],
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region, containedInPlace: { '@type': 'Country', name: t.country } },
      geo: { '@type': 'GeoCoordinates', latitude: 48.23165, longitude: 13.91967 },
      description: t.description,
      url: canonical,
      image: PHOTO.src
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Bad Schallerbach', item: canonical }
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
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="' + PHOTO.width + '"><meta property="og:image:height" content="' + PHOTO.height + '">',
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
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Bad Schallerbach</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + escapeHtml(mapUrl(lang)) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="960" height="640" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
