import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/ossiacher-see-stift-ossiach'
const DESTINATION_ID = 'at-ossiacher-see-stift-ossiach'
const CENTER = { lat: '46.668702', lon: '13.960528', zoom: '12' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/kaernten'
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Ossiacher_See%2C_K%C3%A4rnten_mit_Blick_zum_Stift_Ossiach.jpg/1280px-Ossiacher_See%2C_K%C3%A4rnten_mit_Blick_zum_Stift_Ossiach.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Ossiacher_See,_K%C3%A4rnten_mit_Blick_zum_Stift_Ossiach.jpg',
  author: 'Naturpuur',
  license: 'CC BY 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  width: 1280,
  height: 836
}

const REGION = { cs: 'Korutany', de: 'Kärnten', en: 'Carinthia', es: 'Carintia', fr: 'Carinthie', it: 'Carinzia', nl: 'Karinthië' }
const COUNTRY = {
  cs: 'Rakousko', de: 'Österreich', en: 'Austria',
  es: 'Austria', fr: 'Autriche', it: 'Austria', nl: 'Oostenrijk'
}
const LANGS = {
  cs: {
    locale: 'cs_AT',
    title: 'Ossiašské jezero a klášter Ossiach – voda a tisíciletá historie | Europe Explorer',
    description: 'Poznejte Ossiašské jezero a klášter Ossiach: korutanskou krajinu, benediktinské dědictví a hudební festival Carinthischer Sommer.',
    h1: 'Ossiacher See & Stift Ossiach',
    kicker: 'Jezero, které má na břehu tisíciletý příběh',
    lead: 'Na jižním břehu korutanského jezera se zrcadlí někdejší benediktinské opatství. Ossiašské jezero a Stift Ossiach tvoří jeden celek, v němž se alpská krajina potkává s historií a hudbou.',
    support: 'Na mapě Europe Exploreru prozkoumáte jezero, klášterní areál i okolní krajinu pod Gerlitzenskými svahy.',
    cta: 'Prozkoumat jezero a klášter na mapě',
    storyTitle: 'Od klášterního založení k letní hudební scéně',
    story: "Ossiašské jezero leží severovýchodně od Villachu a patří k největším korutanským jezerům. Jeho dlouhá hladina se opírá o svahy Gerlitzenu a Ossiašských Taur, zatímco na jižním břehu stojí někdejší benediktinské opatství. Klášter založili kolem roku 1024 bavorský šlechtic Ozi I. a jeho žena; roku 1028 jej jejich syn Ozi II. předal bratru Popponovi, patriarchovi aquilejskému. S místem se pojí legenda o polském králi Boleslavovi, který zde měl dožít jako kajícník. Po požáru roku 1484 následovalo dlouhé období proměn a roku 1783 bylo opatství zrušeno. Budovy sloužily jako kasárna a hřebčinec, část areálu byla stržena. Od roku 1969 se zde koná hudební festival Carinthischer Sommer. Jezero a klášter tak spojují přírodní krajinu s živou kulturní pamětí Korutan.",
    factLabel: 'Věděli jste?',
    fact: 'Festival Carinthischer Sommer se v prostorách opatství koná od roku 1969.',
    imageAlt: 'Zimní pohled přes Ossiašské jezero směrem ke klášteru Stift Ossiach.',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_AT',
    title: 'Ossiacher See und Stift Ossiach – See, Kloster und Musik | Europe Explorer',
    description: 'Entdecken Sie den Ossiacher See und das Stift Ossiach: Kärntner Seenlandschaft, benediktinisches Erbe und den Carinthischen Sommer.',
    h1: 'Ossiacher See & Stift Ossiach',
    kicker: 'Ein See mit tausendjähriger Geschichte am Ufer',
    lead: 'Am Südufer des Kärntner Sees spiegelt sich das ehemalige Benediktinerstift. Ossiacher See und Stift Ossiach bilden einen gemeinsamen Erlebnisraum aus alpiner Landschaft, Geschichte und Musik.',
    support: 'Entdecken Sie auf der Europe-Explorer-Karte den See, das Stiftsareal und die Landschaft am Fuß der Gerlitzen.',
    cta: 'See und Stift auf der Karte entdecken',
    storyTitle: 'Vom Kloster zur sommerlichen Musikbühne',
    story: "Der Ossiacher See nordöstlich von Villach ist Kärntens drittgrößter See. Seine lang gestreckte Wasserfläche liegt zwischen den Hängen der Gerlitzen und der Ossiacher Tauern; am Südufer erhebt sich das ehemalige Benediktinerstift. Das Kloster wurde um 1024 vom bayerischen Adeligen Ozi I. und seiner Frau gegründet. 1028 übertrug ihr Sohn Ozi II. die Stiftung seinem Bruder Poppo, dem Patriarchen von Aquileia. Eine Legende verbindet den Ort mit dem polnischen König Bolesław. Ein Brand beschädigte Kirche und Kloster 1484; 1783 hob Kaiser Joseph II. das Stift auf. Die Gebäude dienten später als Kaserne und Gestüt. Seit 1969 prägt der Carinthische Sommer das kulturelle Leben des Hauses. See und Kloster verbinden Kärntens Landschaft mit einer vielschichtigen Geschichte.",
    factLabel: 'Schon gewusst?',
    fact: 'Der Carinthische Sommer findet seit 1969 im ehemaligen Stift statt.',
    imageAlt: 'Winterlicher Blick über den Ossiacher See in Richtung Stift Ossiach.',
    back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_AT',
    title: 'Lake Ossiach and Ossiach Abbey – lake, heritage and music | Europe Explorer',
    description: 'Explore Lake Ossiach and Ossiach Abbey in Carinthia, where an Alpine lakeside landscape meets Benedictine history and a celebrated music festival.',
    h1: 'Ossiacher See & Stift Ossiach',
    kicker: 'A lakeside landscape with a thousand-year story',
    lead: 'On the southern shore of this Carinthian lake, a former Benedictine abbey looks out across the water. Lake Ossiach and Ossiach Abbey form one destination where Alpine scenery meets history and music.',
    support: 'Explore the lake, the abbey grounds and the landscape below the Gerlitzen on the Europe Explorer map.',
    cta: 'Explore the lake and abbey on the map',
    storyTitle: 'From a medieval monastery to a summer music stage',
    story: "Lake Ossiach, northeast of Villach, is Carinthia’s third-largest lake. Its long shoreline lies beneath the Gerlitzen and the Ossiach Tauern; on the southern shore stands the former Benedictine abbey. The monastery was founded around 1024 by the Bavarian nobleman Ozi I and his wife. In 1028 their son Ozi II transferred it to his brother Poppo, Patriarch of Aquileia. An old legend links the abbey with the Polish king Bolesław, who was said to have lived there as a penitent. A fire damaged the church and monastery in 1484, and the institution was dissolved in 1783. The buildings later served as barracks and a stud farm. Since 1969 the Carinthian Summer festival has brought music to the abbey. Lake and monastery unite the region’s natural setting with a living cultural history.",
    factLabel: 'Did you know?',
    fact: 'The Carinthian Summer festival has been held at the abbey since 1969.',
    imageAlt: 'Winter view across Lake Ossiach towards Ossiach Abbey.',
    back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_AT',
    title: 'Lago Ossiach y abadía de Ossiach – paisaje e historia | Europe Explorer',
    description: 'Descubre el lago Ossiach y la abadía de Ossiach, donde el paisaje alpino de Carintia se une al legado benedictino y la música.',
    h1: 'Ossiacher See & Stift Ossiach',
    kicker: 'Un lago con mil años de historia en su orilla',
    lead: 'En la orilla meridional de este lago de Carintia se alza una antigua abadía benedictina. El lago Ossiach y el monasterio forman un destino común donde el paisaje alpino se encuentra con la historia y la música.',
    support: 'Explora en el mapa de Europe Explorer el lago, el recinto monástico y las laderas del Gerlitzen.',
    cta: 'Explorar el lago y la abadía en el mapa',
    storyTitle: 'Del monasterio medieval a un escenario musical estival',
    story: "El lago Ossiach, al noreste de Villach, es el tercero mayor de Carintia. Su larga orilla se extiende entre las laderas del Gerlitzen y los montes Ossiacher Tauern; en la ribera sur se alza la antigua abadía benedictina. El monasterio fue fundado hacia 1024 por el noble bávaro Ozi I. En 1028, su hijo Ozi II lo entregó a su hermano Poppo, patriarca de Aquilea. Una leyenda relaciona el lugar con el rey polaco Boleslao, que habría vivido allí como penitente. Un incendio dañó la iglesia y el monasterio en 1484, y la institución fue suprimida en 1783. Después, los edificios se utilizaron como cuartel y yeguada. Desde 1969, el festival Carinthischer Sommer llena de música el antiguo monasterio. El lago y la abadía reúnen paisaje, memoria y cultura viva.",
    factLabel: '¿Sabías que…?',
    fact: 'El festival Carinthischer Sommer se celebra en la antigua abadía desde 1969.',
    imageAlt: 'Vista invernal a través del lago Ossiach hacia la abadía de Ossiach.',
    back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_AT',
    title: 'Lac d’Ossiach et abbaye d’Ossiach – paysage et histoire | Europe Explorer',
    description: 'Découvrez le lac d’Ossiach et son ancienne abbaye bénédictine, entre paysage alpin de Carinthie, histoire monastique et musique.',
    h1: 'Ossiacher See & Stift Ossiach',
    kicker: 'Un lac dont les rives racontent mille ans d’histoire',
    lead: 'Sur la rive sud de ce lac de Carinthie se dresse une ancienne abbaye bénédictine. Le lac d’Ossiach et l’abbaye forment une même destination où le paysage alpin rencontre l’histoire et la musique.',
    support: 'Explorez sur la carte Europe Explorer le lac, l’ancien ensemble monastique et les pentes du Gerlitzen.',
    cta: 'Explorer le lac et l’abbaye sur la carte',
    storyTitle: 'Du monastère médiéval à une scène musicale estivale',
    story: "Le lac d’Ossiach, au nord-est de Villach, est le troisième plus grand lac de Carinthie. Sa longue rive s’étire entre le Gerlitzen et les monts Ossiacher Tauern ; sur la rive sud se dresse l’ancienne abbaye bénédictine. Le monastère fut fondé vers 1024 par le noble bavarois Ozi Ier et son épouse. En 1028, leur fils Ozi II le céda à son frère Poppon, patriarche d’Aquilée. Une ancienne légende associe le lieu au roi polonais Boleslas, qui aurait vécu ici en pénitent. Un incendie endommagea l’église et le monastère en 1484 ; l’établissement fut supprimé en 1783. Les bâtiments servirent ensuite de caserne et de haras. Depuis 1969, le festival Carinthischer Sommer fait résonner la musique dans l’ancien monastère. Le lac et l’abbaye unissent paysage, mémoire et culture vivante.",
    factLabel: 'Le saviez-vous ?',
    fact: 'Le festival Carinthischer Sommer se tient dans l’ancienne abbaye depuis 1969.',
    imageAlt: 'Vue hivernale sur le lac d’Ossiach en direction de l’abbaye.',
    back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_AT',
    title: 'Lago di Ossiach e abbazia di Ossiach – paesaggio e storia | Europe Explorer',
    description: 'Scopri il lago di Ossiach e l’antica abbazia benedettina in Carinzia, tra paesaggio alpino, storia monastica e musica.',
    h1: 'Ossiacher See & Stift Ossiach',
    kicker: 'Un lago con mille anni di storia sulle sue rive',
    lead: 'Sulla sponda meridionale di questo lago carinziano sorge un’antica abbazia benedettina. Il lago di Ossiach e l’abbazia formano un’unica destinazione, dove il paesaggio alpino incontra storia e musica.',
    support: 'Esplora sulla mappa Europe Explorer il lago, il complesso abbaziale e i pendii del Gerlitzen.',
    cta: 'Esplora lago e abbazia sulla mappa',
    storyTitle: 'Dal monastero medievale a un palcoscenico musicale estivo',
    story: "Il lago di Ossiach, a nord-est di Villaco, è il terzo lago più grande della Carinzia. La sua lunga riva si distende tra il Gerlitzen e i monti Ossiacher Tauern; sulla sponda meridionale sorge l’antica abbazia benedettina. Il monastero fu fondato intorno al 1024 dal nobile bavarese Ozi I e da sua moglie. Nel 1028 il figlio Ozi II lo affidò al fratello Poppo, patriarca di Aquileia. Un’antica leggenda collega il luogo al re polacco Boleslao, che avrebbe vissuto qui in penitenza. Un incendio danneggiò chiesa e monastero nel 1484; l’abbazia fu soppressa nel 1783. Gli edifici furono poi usati come caserma e allevamento di cavalli. Dal 1969 il festival Carinthischer Sommer porta la musica nell’antico monastero. Lago e abbazia intrecciano paesaggio, memoria e cultura viva.",
    factLabel: 'Lo sapevi?',
    fact: 'Il festival Carinthischer Sommer si svolge nell’antica abbazia dal 1969.',
    imageAlt: 'Veduta invernale sul lago di Ossiach in direzione dell’abbazia.',
    back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_AT',
    title: 'Ossiacher See en abdij van Ossiach – landschap en geschiedenis | Europe Explorer',
    description: 'Ontdek de Ossiacher See en de voormalige abdij van Ossiach, waar het Alpenlandschap van Karinthië samenkomt met kloostergeschiedenis en muziek.',
    h1: 'Ossiacher See & Stift Ossiach',
    kicker: 'Een meer met duizend jaar geschiedenis aan de oever',
    lead: 'Aan de zuidoever van dit Karinthische meer staat een voormalige benedictijnenabdij. De Ossiacher See en de abdij van Ossiach vormen samen één bestemming waar Alpenlandschap, geschiedenis en muziek elkaar ontmoeten.',
    support: 'Ontdek op de Europe Explorer-kaart het meer, het abdijcomplex en de hellingen van de Gerlitzen.',
    cta: 'Ontdek het meer en de abdij op de kaart',
    storyTitle: 'Van middeleeuws klooster tot zomers muziekpodium',
    story: "De Ossiacher See, ten noordoosten van Villach, is het op twee na grootste meer van Karinthië. De langgerekte oever ligt tussen de Gerlitzen en de Ossiacher Tauern; aan de zuidoever staat de voormalige benedictijnenabdij. Het klooster werd rond 1024 gesticht door de Beierse edelman Ozi I en zijn vrouw. In 1028 droeg hun zoon Ozi II het over aan zijn broer Poppo, patriarch van Aquileia. Een oude legende verbindt de plek met de Poolse koning Bolesław, die er als boeteling zou hebben geleefd. Een brand beschadigde kerk en klooster in 1484; in 1783 werd de abdij opgeheven. De gebouwen dienden later als kazerne en stoeterij. Sinds 1969 brengt het festival Carinthischer Sommer muziek naar het voormalige klooster. Meer en abdij verbinden landschap, herinnering en cultuur.",
    factLabel: 'Wist je dat?',
    fact: 'Het festival Carinthischer Sommer wordt sinds 1969 in de voormalige abdij gehouden.',
    imageAlt: 'Winterse blik over de Ossiacher See in de richting van de abdij van Ossiach.',
    back: 'Terug naar Europe Explorer'
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(REGION[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">Ossiacher See &amp; Stift Ossiach</span></nav>'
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
      name: 'Ossiacher See & Stift Ossiach',
      alternateName: ['Lake Ossiach and Ossiach Abbey', 'Ossiašské jezero a klášter Ossiach', 'Ossiacher See', 'Stift Ossiach'],
      containedInPlace: { '@type': 'AdministrativeArea', name: REGION[lang] },
      geo: { '@type': 'GeoCoordinates', latitude: 46.668702, longitude: 13.960528 },
      description: t.description,
      url: canonical,
      image: PHOTO.src,
      sameAs: ['https://www.ossiach.gv.at/Stift_Ossiach_1', 'https://www.visitcarinthia.at/destinations/places/ossiach/', 'https://www.kaernten.at/seen/ossiacher-see/']
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Ossiacher See & Stift Ossiach', item: canonical }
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
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="836" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
