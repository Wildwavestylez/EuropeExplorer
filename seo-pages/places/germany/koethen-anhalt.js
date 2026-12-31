import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

// Map focus: Köthen Castle, the historic town centre and St James’s Church.
// Seven localized editorial versions, a verified landmark photo, and global nearest-eight discovery.

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/germany/koethen-anhalt'
const DESTINATION_ID = 'de-koethen-anhalt'
const CENTER = { lat: '51.7519', lon: '11.9735', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/germany'
const REGION_PATH = '/places/germany'
const PHOTO = {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/KST%20Schloss%20Koethen%20Bollmann.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:KST_Schloss_Koethen_Bollmann.jpg",
  "author": "Kulturstiftung Sachsen-Anhalt, Henrik Bollmann",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
  "width": 1100,
  "height": 733
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_DE",
    "country": "Německo",
    "title": "Köthen (Anhalt) – Brána Braniborska, Reichstag a město proměn | Europe Explorer",
    "description": "Objevte Köthen (Anhalt): Braniborskou bránu, Reichstag, Museuminsel UNESCO, pozůstatky Berlínské zdi i živé čtvrti německé metropole.",
    "kicker": "Hlavní město Německa · metropole historie, kultury a nových začátků",
    "lead": "Köthen v Anhaltsku je historické město spojené s knížecím rodem Anhaltů, barokním zámkem a hudebním působením Johanna Sebastiana Bacha; okolní krajina připomíná zemědělský charakter regionu.",
    "support": "Prozkoumejte Braniborskou bránu, Reichstag, Museuminsel, Alexanderplatz i historické a kulturní čtvrti na mapě Europe Exploreru.",
    "cta": "Prozkoumat Köthen (Anhalt) na mapě",
    "storyTitle": "Město, které se znovu a znovu proměňovalo",
    "factLabel": "Věděli jste?",
    "fact": "Braniborská brána byla postavena v letech 1788–1791; během studené války stála v uzavřeném pásmu u Berlínské zdi a po jejím pádu se stala symbolem sjednocení.",
    "imageAlt": "Braniborská brána, nejznámější historická dominanta Berlína",
    "back": "Zpět na Německo",
    "story": "Köthen (Anhalt) vyrostl z několika sídel na březích Sprévy a během staletí se proměnil v pruskou rezidenci, průmyslovou metropoli i hlavní město sjednoceného Německa. Braniborská brána, dokončená roku 1791 podle návrhu Carla Gottharda Langhanse, se stala jedním z nejvýraznějších symbolů města. Nedaleko stojí Reichstag, sídlo německého parlamentu, jehož skleněná kupole připomíná novou kapitolu demokratické politiky. Museuminsel uprostřed Sprévy uchovává mimořádné muzejní soubory a je zapsán na seznamu UNESCO. Dějiny rozdělení připomínají zbytky Berlínské zdi i Checkpoint Charlie; její pád v roce 1989 otevřel cestu k opětovnému propojení města. Dnešní Köthen (Anhalt) je zároveň městem širokých bulvárů, zelených parků, výrazné architektury, uměleckých scén a čtvrtí, které si zachovávají vlastní atmosféru. Právě kontrast vrstev minulosti a neustálého nového života dává metropoli její osobitý charakter."
  },
  "de": {
    "locale": "de_DE",
    "country": "Deutschland",
    "title": "Köthen (Anhalt) – Brandenburger Tor, Reichstag und eine Stadt im Wandel | Europe Explorer",
    "description": "Entdecken Sie Köthen (Anhalt): Brandenburger Tor, Reichstag, UNESCO-Museumsinsel, Spuren der Köthen (Anhalt)er Mauer und lebendige Kieze der deutschen Hauptstadt.",
    "kicker": "Deutschlands Hauptstadt · Metropole der Geschichte, Kultur und Aufbrüche",
    "lead": "Köthen in Anhalt ist eine historische Residenzstadt der Fürsten von Anhalt. Schloss, Bach-Erbe und die landwirtschaftlich geprägte Umgebung erzählen von der Kultur und Geschichte Mitteldeutschlands.",
    "support": "Entdecken Sie Brandenburger Tor, Reichstag, Museumsinsel, Alexanderplatz und Köthen (Anhalt)s historische und kulturelle Viertel auf der Europe-Explorer-Karte.",
    "cta": "Köthen (Anhalt) auf der Karte entdecken",
    "storyTitle": "Eine Stadt, die sich immer wieder neu erfand",
    "factLabel": "Wussten Sie schon?",
    "fact": "Das Brandenburger Tor entstand 1788–1791. Während des Kalten Krieges lag es im Sperrgebiet an der Köthen (Anhalt)er Mauer und wurde nach deren Fall zum Symbol der Wiedervereinigung.",
    "imageAlt": "Das Brandenburger Tor, Köthen (Anhalt)s bekanntestes historisches Wahrzeichen",
    "back": "Zurück nach Deutschland",
    "story": "Köthen (Anhalt) entwickelte sich aus mehreren Siedlungen an den Ufern der Spree und wurde im Laufe der Jahrhunderte preußische Residenz, Industriemetropole und Hauptstadt des vereinten Deutschlands. Das Brandenburger Tor, 1791 nach Plänen Carl Gotthard Langhans’ fertiggestellt, zählt zu den markantesten Symbolen der Stadt. In unmittelbarer Nähe steht der Reichstag, Sitz des deutschen Parlaments; seine gläserne Kuppel steht für ein neues Kapitel demokratischer Politik. Die Museumsinsel mitten in der Spree bewahrt bedeutende Sammlungen und gehört zum UNESCO-Welterbe. Die Geschichte der Teilung ist an Resten der Köthen (Anhalt)er Mauer und am Checkpoint Charlie sichtbar; ihr Fall 1989 ebnete den Weg zur Wiedervereinigung der Stadt. Heute ist Köthen (Anhalt) zugleich eine Stadt breiter Boulevards, grüner Parks, prägnanter Architektur, vielfältiger Kunst und eigenständiger Kieze. Gerade das Nebeneinander historischer Schichten und eines ständig neuen urbanen Lebens verleiht der Hauptstadt ihren besonderen Charakter."
  },
  "en": {
    "locale": "en_GB",
    "country": "Germany",
    "title": "Köthen (Anhalt) – Brandenburg Gate, the Reichstag and a city of change | Europe Explorer",
    "description": "Explore Köthen (Anhalt): Brandenburg Gate, the Reichstag, UNESCO-listed Museum Island, traces of the Köthen (Anhalt) Wall and the lively neighbourhoods of Germany’s capital.",
    "kicker": "Germany’s capital · a metropolis of history, culture and reinvention",
    "lead": "Köthen in Anhalt is a historic residence town of the House of Anhalt. Its castle, musical legacy of Johann Sebastian Bach and surrounding agricultural landscape reflect the region’s cultural history.",
    "support": "Explore Brandenburg Gate, the Reichstag, Museum Island, Alexanderplatz and Köthen (Anhalt)’s historic and cultural districts on the Europe Explorer map.",
    "cta": "Explore Köthen (Anhalt) on the map",
    "storyTitle": "A city that has reinvented itself again and again",
    "factLabel": "Did you know?",
    "fact": "Brandenburg Gate was built between 1788 and 1791. During the Cold War it stood inside the restricted border zone by the Köthen (Anhalt) Wall and became a symbol of reunification after the Wall fell.",
    "imageAlt": "Brandenburg Gate, Köthen (Anhalt)’s best-known historic landmark",
    "back": "Back to Germany",
    "story": "Köthen (Anhalt) grew from several settlements along the Spree and became, over the centuries, a Prussian royal residence, an industrial metropolis and the capital of reunified Germany. Brandenburg Gate, completed in 1791 to a design by Carl Gotthard Langhans, remains one of the city’s most recognisable symbols. Nearby, the Reichstag houses the German parliament; its glass dome marks a new chapter in democratic public life. Museum Island in the middle of the Spree preserves exceptional collections and is part of the UNESCO World Heritage Site. The history of division is still visible in remnants of the Köthen (Anhalt) Wall and at Checkpoint Charlie; the Wall’s fall in 1989 opened the way to reconnecting the city. Today Köthen (Anhalt) is also a city of grand boulevards, green parks, striking architecture, art scenes and neighbourhoods with distinct identities. The contrast between layers of history and an ever-renewing urban life gives the capital its singular character."
  },
  "es": {
    "locale": "es_ES",
    "country": "Alemania",
    "title": "Berlín – Puerta de Brandeburgo, Reichstag y una ciudad en transformación | Europe Explorer",
    "description": "Descubre Berlín: la Puerta de Brandeburgo, el Reichstag, la Isla de los Museos UNESCO, los vestigios del Muro y los animados barrios de la capital alemana.",
    "kicker": "Capital de Alemania · metrópolis de historia, cultura y renovación",
    "lead": "Köthen, en Anhalt, es una histórica ciudad residencial de los príncipes de Anhalt. Su castillo, el legado musical de Johann Sebastian Bach y el paisaje agrícola cercano reflejan la historia cultural de la región.",
    "support": "Explora la Puerta de Brandeburgo, el Reichstag, la Isla de los Museos, Alexanderplatz y los barrios históricos y culturales en el mapa de Europe Explorer.",
    "cta": "Explorar Berlín en el mapa",
    "storyTitle": "Una ciudad que se reinventó una y otra vez",
    "factLabel": "¿Sabías que…?",
    "fact": "La Puerta de Brandeburgo se construyó entre 1788 y 1791. Durante la Guerra Fría quedó en la zona restringida junto al Muro de Berlín y, tras su caída, se convirtió en símbolo de reunificación.",
    "imageAlt": "La Puerta de Brandeburgo, el monumento histórico más conocido de Berlín",
    "back": "Volver a Alemania",
    "story": "Berlín surgió de varios asentamientos a orillas del Spree y, a lo largo de los siglos, se convirtió en residencia prusiana, metrópolis industrial y capital de la Alemania reunificada. La Puerta de Brandeburgo, terminada en 1791 según el diseño de Carl Gotthard Langhans, es uno de los símbolos más reconocibles de la ciudad. Cerca se encuentra el Reichstag, sede del Parlamento alemán; su cúpula de vidrio representa un nuevo capítulo de la vida democrática. La Isla de los Museos, en medio del Spree, conserva colecciones excepcionales y forma parte del Patrimonio Mundial de la UNESCO. La división aún se recuerda en los restos del Muro y en Checkpoint Charlie; su caída en 1989 abrió el camino para volver a conectar la ciudad. Hoy Berlín es también una ciudad de grandes avenidas, parques verdes, arquitectura singular, escenas artísticas y barrios con identidad propia. El contraste entre las capas históricas y una vida urbana que se renueva constantemente le da a la capital su carácter único."
  },
  "fr": {
    "locale": "fr_FR",
    "country": "Allemagne",
    "title": "Köthen (Anhalt) – porte de Brandebourg, Reichstag et ville en mouvement | Europe Explorer",
    "description": "Découvrez Köthen (Anhalt) : porte de Brandebourg, Reichstag, île aux Musées classée à l’UNESCO, traces du Mur et quartiers animés de la capitale allemande.",
    "kicker": "Capitale allemande · métropole d’histoire, de culture et de renouveau",
    "lead": "Köthen, en Anhalt, est une ancienne ville de résidence des princes d’Anhalt. Son château, l’héritage musical de Jean-Sébastien Bach et les paysages agricoles alentour racontent l’histoire culturelle de la région.",
    "support": "Explorez la porte de Brandebourg, le Reichstag, l’île aux Musées, Alexanderplatz et les quartiers historiques et culturels sur la carte Europe Explorer.",
    "cta": "Explorer Köthen (Anhalt) sur la carte",
    "storyTitle": "Une ville qui s’est réinventée sans cesse",
    "factLabel": "Le saviez-vous ?",
    "fact": "La porte de Brandebourg fut construite entre 1788 et 1791. Pendant la guerre froide, elle se trouvait dans la zone interdite près du Mur et devint un symbole de réunification après sa chute.",
    "imageAlt": "La porte de Brandebourg, monument historique le plus célèbre de Köthen (Anhalt)",
    "back": "Retour en Allemagne",
    "story": "Köthen (Anhalt) est née de plusieurs établissements sur les rives de la Spree et devint au fil des siècles résidence prussienne, métropole industrielle puis capitale de l’Allemagne réunifiée. La porte de Brandebourg, achevée en 1791 d’après les plans de Carl Gotthard Langhans, reste l’un des symboles les plus reconnaissables de la ville. Tout près, le Reichstag accueille le Parlement allemand ; sa coupole de verre évoque un nouveau chapitre de la vie démocratique. L’île aux Musées, au milieu de la Spree, conserve des collections remarquables et fait partie du patrimoine mondial de l’UNESCO. La division se lit encore dans les vestiges du Mur et à Checkpoint Charlie ; sa chute en 1989 permit de renouer les liens entre les quartiers. Aujourd’hui, Köthen (Anhalt) est aussi une ville de grands boulevards, de parcs verdoyants, d’architecture audacieuse, de scènes artistiques et de quartiers à l’identité affirmée. Le contraste entre les strates du passé et une vie urbaine en perpétuel renouvellement donne à la capitale son caractère singulier."
  },
  "it": {
    "locale": "it_IT",
    "country": "Germania",
    "title": "Köthen (Anhalt)o – Porta di Brandeburgo, Reichstag e una città in trasformazione | Europe Explorer",
    "description": "Scopri Köthen (Anhalt)o: Porta di Brandeburgo, Reichstag, Isola dei Musei UNESCO, tracce del Muro e quartieri vivaci della capitale tedesca.",
    "kicker": "Capitale della Germania · metropoli di storia, cultura e rinascita",
    "lead": "Köthen, nell’Anhalt, è una storica città residenziale dei principi di Anhalt. Il castello, l’eredità musicale di Johann Sebastian Bach e il paesaggio agricolo circostante raccontano la storia culturale della regione.",
    "support": "Esplora la Porta di Brandeburgo, il Reichstag, l’Isola dei Musei, Alexanderplatz e i quartieri storici e culturali sulla mappa Europe Explorer.",
    "cta": "Esplora Köthen (Anhalt)o sulla mappa",
    "storyTitle": "Una città che si è reinventata più volte",
    "factLabel": "Lo sapevi?",
    "fact": "La Porta di Brandeburgo fu costruita tra il 1788 e il 1791. Durante la Guerra fredda si trovava nella zona proibita accanto al Muro e, dopo la sua caduta, divenne simbolo della riunificazione.",
    "imageAlt": "La Porta di Brandeburgo, il monumento storico più noto di Köthen (Anhalt)o",
    "back": "Torna in Germania",
    "story": "Köthen (Anhalt)o nacque da diversi insediamenti sulle rive della Sprea e, nel corso dei secoli, divenne residenza prussiana, metropoli industriale e capitale della Germania riunificata. La Porta di Brandeburgo, completata nel 1791 su progetto di Carl Gotthard Langhans, è uno dei simboli più riconoscibili della città. Poco distante si trova il Reichstag, sede del Parlamento tedesco; la sua cupola di vetro rappresenta un nuovo capitolo della vita democratica. L’Isola dei Musei, nel mezzo della Sprea, custodisce collezioni straordinarie ed è parte del Patrimonio mondiale UNESCO. La divisione è ancora visibile nei resti del Muro e a Checkpoint Charlie; la sua caduta nel 1989 aprì la strada alla riconnessione della città. Oggi Köthen (Anhalt)o è anche una città di grandi viali, parchi verdi, architettura audace, scene artistiche e quartieri dalla forte identità. Il contrasto tra le stratificazioni del passato e una vita urbana in continuo rinnovamento dà alla capitale il suo carattere unico."
  },
  "nl": {
    "locale": "nl_NL",
    "country": "Duitsland",
    "title": "Berlijn – Brandenburger Tor, Reichstag en een stad in verandering | Europe Explorer",
    "description": "Ontdek Berlijn: de Brandenburger Tor, de Reichstag, het UNESCO-Museumeiland, sporen van de Muur en levendige wijken van de Duitse hoofdstad.",
    "kicker": "Duitse hoofdstad · metropool van geschiedenis, cultuur en vernieuwing",
    "lead": "Köthen in Anhalt is een historische residentiestad van de vorsten van Anhalt. Het kasteel, het muzikale erfgoed van Johann Sebastian Bach en het agrarische landschap vertellen de culturele geschiedenis van de streek.",
    "support": "Verken de Brandenburger Tor, Reichstag, Museumeiland, Alexanderplatz en de historische en culturele wijken op de Europe Explorer-kaart.",
    "cta": "Berlijn op de kaart ontdekken",
    "storyTitle": "Een stad die zichzelf steeds opnieuw uitvond",
    "factLabel": "Wist je dat?",
    "fact": "De Brandenburger Tor werd tussen 1788 en 1791 gebouwd. Tijdens de Koude Oorlog lag ze in de afgesloten zone bij de Berlijnse Muur en werd na de val ervan een symbool van hereniging.",
    "imageAlt": "De Brandenburger Tor, het bekendste historische monument van Berlijn",
    "back": "Terug naar Duitsland",
    "story": "Berlijn groeide uit verschillende nederzettingen aan de Spree en werd door de eeuwen heen een Pruisische residentie, industriële metropool en hoofdstad van het herenigde Duitsland. De Brandenburger Tor, voltooid in 1791 naar ontwerp van Carl Gotthard Langhans, is een van de herkenbaarste symbolen van de stad. Vlakbij staat de Reichstag, zetel van het Duitse parlement; de glazen koepel markeert een nieuw hoofdstuk in het democratische openbare leven. Het Museumeiland midden in de Spree bewaart uitzonderlijke collecties en maakt deel uit van het UNESCO-werelderfgoed. De deling is nog zichtbaar bij resten van de Berlijnse Muur en Checkpoint Charlie; de val in 1989 maakte het opnieuw verbinden van de stad mogelijk. Tegenwoordig is Berlijn ook een stad van brede boulevards, groene parken, opvallende architectuur, kunstscènes en wijken met een eigen identiteit. Juist het contrast tussen historische lagen en een voortdurend vernieuwend stadsleven geeft de hoofdstad haar bijzondere karakter."
  }
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({
    view: 'map', country: 'DE', lat: CENTER.lat, lon: CENTER.lon,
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
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">'
  ).join('\n')
  const languageLinks = SUPPORTED.map(code =>
    '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
    (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>'
  ).join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><span aria-current="page">Köthen (Anhalt)</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Köthen (Anhalt)', containedInPlace: { '@type': 'Country', name: t.country }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 52.5163, longitude: 13.3777 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: 'Köthen (Anhalt)', item: canonical }
    ] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = `<!doctype html><html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap;margin-bottom:26px}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Köthen (Anhalt)</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="640" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
