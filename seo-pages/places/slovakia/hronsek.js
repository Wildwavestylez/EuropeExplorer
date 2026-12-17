const SITE = 'https://europe-explorer.org'
const SLUG = '/places/slovakia/hronsek'
const CENTER = { lat: '48.648970', lon: '19.154910', zoom: '17' }
const PARENT = { route: '/places/slovakia/banska-bystrica', name: 'Banská Bystrica' }
const REGION = { route: '/places/slovakia/banska-bystrica-region', cs: 'Banskobystrický kraj', de: 'Region Banská Bystrica', en: 'Banská Bystrica Region', es: 'Región de Banská Bystrica', fr: 'Région de Banská Bystrica', it: 'Regione di Banská Bystrica', nl: 'Regio Banská Bystrica' }
const COUNTRY = { cs: 'Slovensko', de: 'Slowakei', en: 'Slovakia', es: 'Eslovaquia', fr: 'Slovaquie', it: 'Slovacchia', nl: 'Slowakije' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Hronsek_-_Dreven%C3%BD_artikul%C3%A1rny_kostol.jpg/1280px-Hronsek_-_Dreven%C3%BD_artikul%C3%A1rny_kostol.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Hronsek_-_Dreven%C3%BD_artikul%C3%A1rny_kostol.jpg",
  "author": "Ladislav Luppa",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 1280,
  "height": 853
}
const T = {
  "cs": {
    "locale": "cs_SK",
    "name": "Dřevěný artikulární kostel v Hronseku",
    "title": "Dřevěný artikulární kostel v Hronseku – památka UNESCO | Europe Explorer",
    "description": "Poznejte dřevěný evangelický kostel v Hronseku, dokončený roku 1726 a zapsaný na seznam UNESCO. Historie, architektura a mapa.",
    "kicker": "Dřevěná stavba podle přísných pravidel",
    "lead": "V Hronseku stojí evangelický kostel, který musel vzniknout celý ze dřeva a bez věže. Jeho neobvyklá hrázděná konstrukce i příběh náboženské svobody z něj činí výjimečnou památku slovenských Karpat.",
    "support": "Otevřete přesnou polohu kostela na mapě Europe Exploreru a prozkoumejte také okolí Banské Bystrice.",
    "cta": "Prozkoumat kostel na mapě",
    "storyTitle": "Chrám postavený podle článku 25",
    "factLabel": "Věděli jste?",
    "fact": "Slovenský básník Andrej Sládkovič se v tomto kostele oženil s Júlií Senkovičovou.",
    "imageAlt": "Dřevěný artikulární evangelický kostel v Hronseku",
    "back": "Zpět do Banské Bystrice",
    "story": "Dřevěný artikulární kostel v Hronseku vznikl podle náboženských pravidel potvrzených Šopronským sněmem roku 1681. Článek 25 dovoloval v jedné uherské stolici jen dva evangelické chrámy a stanovil neobvyklé podmínky: stavba musela být celá ze dřeva, bez kovových prvků i věže a vchod nesměl vést přímo z ulice. Práce začaly 23. října 1725 a na podzim 1726 byl kostel hotov. Půdorys má tvar kříže a konstrukce je hrázděná, nikoli roubená. Uvnitř je 1 100 míst, třicet oken a výborná akustika. Samostatná dřevěná zvonice vznikla současně. Varhany zhotovil roku 1764 banskobystrický mistr Martin Podkonický; šest oltářních obrazů Samuela Mialoviče z roku 1771 se střídá podle liturgie. Dne 7. července 2008 byl kostel zapsán na seznam UNESCO jako součást souboru dřevěných kostelů slovenských Karpat.",
    "visitTitle": "Informace k návštěvě",
    "visitText": "Od září do června se prohlídky konají pouze po předchozí domluvě. Před návštěvou kontaktujte evangelickou farnost a ověřte si aktuální podmínky.",
    "officialLabel": "Oficiální informace obce",
    "tourismLabel": "Slovakia.travel – průvodce"
  },
  "de": {
    "locale": "de_SK",
    "name": "Evangelische Artikularkirche von Hronsek",
    "title": "Artikularkirche Hronsek – UNESCO-Holzkirche in der Slowakei | Europe Explorer",
    "description": "Entdecken Sie die evangelische Artikularkirche von Hronsek, 1726 vollendet und UNESCO-Welterbe. Geschichte, Bauweise und Karte.",
    "kicker": "Ein Holzbau unter ungewöhnlichen Auflagen",
    "lead": "In Hronsek steht eine evangelische Kirche, die vollständig aus Holz und ohne Turm errichtet werden musste. Ihre Fachwerkkonstruktion und die Geschichte religiöser Freiheit machen sie zu einem besonderen Denkmal der slowakischen Karpaten.",
    "support": "Öffnen Sie die genaue Lage der Kirche auf der Europe-Explorer-Karte und entdecken Sie auch die Umgebung von Banská Bystrica.",
    "cta": "Kirche auf der Karte entdecken",
    "storyTitle": "Ein Gotteshaus nach Artikel 25",
    "factLabel": "Schon gewusst?",
    "fact": "Der slowakische Dichter Andrej Sládkovič heiratete in dieser Kirche Júlia Senkovičová.",
    "imageAlt": "Die hölzerne evangelische Artikularkirche in Hronsek",
    "back": "Zurück nach Banská Bystrica",
    "story": "Die hölzerne Artikularkirche von Hronsek entstand nach den Regeln des Soproner Landtags von 1681. Artikel 25 erlaubte je Komitat nur zwei evangelische Kirchen: ganz aus Holz, ohne Metallteile und Turm; der Eingang durfte nicht direkt zur Straße führen. Der Bau begann am 23. Oktober 1725 und war im Herbst 1726 fertig. Der Grundriss bildet ein Kreuz; die Konstruktion ist Fachwerk, kein Blockbau. Innen gibt es 1.100 Sitzplätze, dreißig Fenster und eine besondere Akustik. Der separate hölzerne Glockenturm entstand gleichzeitig. Die Orgel baute 1764 Martin Podkonický aus Banská Bystrica. Sechs Altarbilder von Samuel Mialovič aus dem Jahr 1771 wechseln passend zum Kirchenjahr. Am 7. Juli 2008 wurde die Kirche Teil der UNESCO-Welterbestätte der Holzkirchen in den slowakischen Karpaten.",
    "visitTitle": "Informationen für den Besuch",
    "visitText": "Von September bis Juni sind Besichtigungen nur nach vorheriger Vereinbarung möglich. Kontaktieren Sie vor der Anreise die evangelische Gemeinde und prüfen Sie die aktuellen Bedingungen.",
    "officialLabel": "Offizielle Informationen der Gemeinde",
    "tourismLabel": "Slovakia.travel – Reiseführer"
  },
  "en": {
    "locale": "en_SK",
    "name": "Hronsek Wooden Articular Church",
    "title": "Hronsek Wooden Articular Church – UNESCO heritage | Europe Explorer",
    "description": "Discover Hronsek’s wooden evangelical church, completed in 1726 and included in the UNESCO World Heritage List. History, architecture and map.",
    "kicker": "A timber church shaped by strict rules",
    "lead": "Hronsek is home to an evangelical church that had to be built entirely of wood and without a tower. Its unusual timber-frame structure and story of religious freedom make it a remarkable landmark of the Slovak Carpathians.",
    "support": "Open the church’s precise location on the Europe Explorer map and explore the wider Banská Bystrica area.",
    "cta": "Explore the church on the map",
    "storyTitle": "A church built under Article 25",
    "factLabel": "Did you know?",
    "fact": "Slovak poet Andrej Sládkovič married Júlia Senkovičová in this church.",
    "imageAlt": "The wooden evangelical articular church in Hronsek",
    "back": "Back to Banská Bystrica",
    "story": "Hronsek’s wooden articled church followed the religious rules confirmed by the Diet of Sopron in 1681. Article 25 allowed only two evangelical churches of this kind per county: entirely wooden, without metal elements or a tower, and with no entrance directly facing the street. Construction began on 23 October 1725 and ended in autumn 1726. Its plan forms a cross, while the structure uses timber framing rather than log construction. The interior has 1,100 seats, thirty windows and notable acoustics. A separate wooden belfry was built at the same time. The organ was made in 1764 by Martin Podkonický of Banská Bystrica. Six changeable altar paintings by Samuel Mialovič date from 1771. On 7 July 2008, the church joined the UNESCO-listed group of wooden churches in the Slovak Carpathians.",
    "visitTitle": "Visitor information",
    "visitText": "From September to June, visits are available by prior arrangement. Contact the local evangelical congregation before travelling and confirm current arrangements.",
    "officialLabel": "Official municipal information",
    "tourismLabel": "Slovakia.travel – visitor guide"
  },
  "es": {
    "locale": "es_SK",
    "name": "Iglesia articulada de madera de Hronsek",
    "title": "Iglesia articulada de Hronsek – patrimonio UNESCO | Europe Explorer",
    "description": "Descubre la iglesia evangélica de madera de Hronsek, terminada en 1726 e incluida en la lista del Patrimonio Mundial de la UNESCO.",
    "kicker": "Una iglesia de madera bajo reglas singulares",
    "lead": "Hronsek conserva una iglesia evangélica que debía construirse íntegramente en madera y sin torre. Su estructura entramada y la historia de la libertad religiosa la convierten en un monumento excepcional de los Cárpatos eslovacos.",
    "support": "Abre la ubicación exacta de la iglesia en el mapa de Europe Explorer y explora también los alrededores de Banská Bystrica.",
    "cta": "Explorar la iglesia en el mapa",
    "storyTitle": "Un templo construido según el artículo 25",
    "factLabel": "¿Sabías que…?",
    "fact": "El poeta eslovaco Andrej Sládkovič se casó en esta iglesia con Júlia Senkovičová.",
    "imageAlt": "Iglesia evangélica articulada de madera en Hronsek",
    "back": "Volver a Banská Bystrica",
    "story": "La iglesia articulada de madera de Hronsek se construyó según las normas de la Dieta de Sopron de 1681. El artículo 25 permitía solo dos iglesias evangélicas por condado: enteramente de madera, sin metal ni torre, y con entrada no directa a la calle. Las obras comenzaron el 23 de octubre de 1725 y terminaron en otoño de 1726. Su planta tiene forma de cruz y la estructura es entramada, no de troncos. El interior ofrece 1.100 asientos, treinta ventanas y buena acústica. Junto al templo se levantó una torre de madera. El órgano fue construido en 1764 por Martin Podkonický, de Banská Bystrica. Seis pinturas de Samuel Mialovič, fechadas en 1771, se alternan según la liturgia. El 7 de julio de 2008, la iglesia se incorporó al conjunto UNESCO de iglesias de madera de los Cárpatos eslovacos.",
    "visitTitle": "Información para la visita",
    "visitText": "De septiembre a junio, las visitas requieren cita previa. Contacta con la comunidad evangélica local antes de viajar y confirma las condiciones actuales.",
    "officialLabel": "Información oficial del municipio",
    "tourismLabel": "Slovakia.travel – guía"
  },
  "fr": {
    "locale": "fr_SK",
    "name": "Église articulée en bois de Hronsek",
    "title": "Église articulée de Hronsek – patrimoine UNESCO | Europe Explorer",
    "description": "Découvrez l’église évangélique en bois de Hronsek, achevée en 1726 et inscrite au patrimoine mondial de l’UNESCO.",
    "kicker": "Une église de bois soumise à des règles strictes",
    "lead": "Hronsek abrite une église évangélique qui devait être entièrement construite en bois et sans tour. Sa structure à pans de bois et son histoire liée à la liberté religieuse en font un monument remarquable des Carpates slovaques.",
    "support": "Repérez précisément l’église sur la carte Europe Explorer et découvrez aussi les environs de Banská Bystrica.",
    "cta": "Explorer l’église sur la carte",
    "storyTitle": "Un temple construit selon l’article 25",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le poète slovaque Andrej Sládkovič épousa Júlia Senkovičová dans cette église.",
    "imageAlt": "L’église évangélique articulée en bois de Hronsek",
    "back": "Retour à Banská Bystrica",
    "story": "L’église articulée en bois de Hronsek fut construite selon les règles de la Diète de Sopron de 1681. L’article 25 n’autorisait que deux églises évangéliques par région : entièrement en bois, sans métal ni tour, avec une entrée ne donnant pas directement sur la rue. Les travaux commencèrent le 23 octobre 1725 et s’achevèrent à l’automne 1726. Son plan dessine une croix et sa structure est à pans de bois, non en rondins. L’intérieur compte 1 100 places, trente fenêtres et une bonne acoustique. Un clocher en bois fut construit en même temps. L’orgue fut réalisé en 1764 par Martin Podkonický de Banská Bystrica. Six tableaux d’autel de Samuel Mialovič, datés de 1771, alternent selon la liturgie. Le 7 juillet 2008, l’église a rejoint le groupe UNESCO des églises en bois des Carpates slovaques.",
    "visitTitle": "Informations pratiques",
    "visitText": "De septembre à juin, les visites se font uniquement sur réservation préalable. Contactez la communauté évangélique locale avant votre déplacement et vérifiez les conditions actuelles.",
    "officialLabel": "Informations officielles de la commune",
    "tourismLabel": "Slovakia.travel – guide"
  },
  "it": {
    "locale": "it_SK",
    "name": "Chiesa articolare in legno di Hronsek",
    "title": "Chiesa articolare di Hronsek – patrimonio UNESCO | Europe Explorer",
    "description": "Scopri la chiesa evangelica in legno di Hronsek, completata nel 1726 e inserita nel patrimonio mondiale UNESCO. Storia, architettura e mappa.",
    "kicker": "Una chiesa lignea nata da regole rigorose",
    "lead": "A Hronsek si trova una chiesa evangelica che doveva essere costruita interamente in legno e senza torre. La sua insolita struttura a intelaiatura e la storia della libertà religiosa ne fanno un monumento speciale dei Carpazi slovacchi.",
    "support": "Apri la posizione precisa della chiesa sulla mappa di Europe Explorer ed esplora anche i dintorni di Banská Bystrica.",
    "cta": "Esplora la chiesa sulla mappa",
    "storyTitle": "Un tempio costruito secondo l’articolo 25",
    "factLabel": "Lo sapevi?",
    "fact": "Il poeta slovacco Andrej Sládkovič sposò Júlia Senkovičová in questa chiesa.",
    "imageAlt": "La chiesa evangelica articolare in legno di Hronsek",
    "back": "Torna a Banská Bystrica",
    "story": "La chiesa articolare in legno di Hronsek fu costruita secondo le regole della Dieta di Sopron del 1681. L’articolo 25 consentiva solo due chiese evangeliche per contea: interamente in legno, senza metallo né torre, con ingresso non direttamente sulla strada. I lavori iniziarono il 23 ottobre 1725 e terminarono nell’autunno del 1726. La pianta è a croce e la struttura è a intelaiatura lignea, non a tronchi. L’interno offre 1.100 posti, trenta finestre e un’acustica notevole. Accanto fu costruito un campanile ligneo separato. L’organo venne realizzato nel 1764 da Martin Podkonický di Banská Bystrica. Sei dipinti d’altare di Samuel Mialovič, datati 1771, si alternano secondo la liturgia. Il 7 luglio 2008 la chiesa è entrata nel gruppo UNESCO delle chiese lignee dei Carpazi slovacchi.",
    "visitTitle": "Informazioni per la visita",
    "visitText": "Da settembre a giugno le visite sono possibili solo su prenotazione. Contatta la comunità evangelica locale prima di partire e verifica le condizioni aggiornate.",
    "officialLabel": "Informazioni ufficiali del comune",
    "tourismLabel": "Slovakia.travel – guida"
  },
  "nl": {
    "locale": "nl_SK",
    "name": "Houten articuluskerk van Hronsek",
    "title": "Houten articuluskerk Hronsek – UNESCO-erfgoed | Europe Explorer",
    "description": "Ontdek de houten evangelische kerk van Hronsek, voltooid in 1726 en opgenomen op de UNESCO-Werelderfgoedlijst. Geschiedenis, architectuur en kaart.",
    "kicker": "Een houten kerk volgens strenge regels",
    "lead": "In Hronsek staat een evangelische kerk die volledig van hout en zonder toren moest worden gebouwd. De bijzondere vakwerkconstructie en het verhaal van godsdienstvrijheid maken haar tot een opmerkelijk monument in de Slowaakse Karpaten.",
    "support": "Open de exacte locatie van de kerk op de kaart van Europe Explorer en verken ook de omgeving van Banská Bystrica.",
    "cta": "Ontdek de kerk op de kaart",
    "storyTitle": "Een kerk gebouwd volgens artikel 25",
    "factLabel": "Wist je dat?",
    "fact": "De Slowaakse dichter Andrej Sládkovič trouwde in deze kerk met Júlia Senkovičová.",
    "imageAlt": "De houten evangelische articuluskerk in Hronsek",
    "back": "Terug naar Banská Bystrica",
    "story": "De houten articuluskerk van Hronsek werd gebouwd volgens de regels van de Rijksdag van Sopron uit 1681. Artikel 25 stond per comitaat slechts twee evangelische kerken toe: volledig van hout, zonder metaal of toren, en met een ingang die niet direct aan de straat lag. De bouw begon op 23 oktober 1725 en was in de herfst van 1726 voltooid. De plattegrond vormt een kruis en de constructie is vakwerk, geen stapelbouw. Binnen zijn 1.100 zitplaatsen, dertig ramen en een opvallende akoestiek. Tegelijk verrees een houten klokkentoren. Het orgel werd in 1764 gemaakt door Martin Podkonický uit Banská Bystrica. Zes altaarschilderijen van Samuel Mialovič uit 1771 wisselen volgens de liturgie. Op 7 juli 2008 werd de kerk opgenomen in de UNESCO-groep van houten kerken in de Slowaakse Karpaten.",
    "visitTitle": "Bezoekersinformatie",
    "visitText": "Van september tot juni zijn bezoeken alleen mogelijk na voorafgaande afspraak. Neem vóór vertrek contact op met de plaatselijke evangelische gemeente en controleer de actuele voorwaarden.",
    "officialLabel": "Officiële gemeentelijke informatie",
    "tourismLabel": "Slovakia.travel – bezoekersgids"
  }
}
function esc(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'SK', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}
function breadcrumbHtml(lang) {
  return '<nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/slovakia">' + esc(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION.route + '">' + esc(REGION[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + PARENT.route + '">' + esc(PARENT.name) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + esc(T[lang].name) + '</span></nav>'
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = T[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/slovakia' },
    { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + REGION.route },
    { '@type': 'ListItem', position: 3, name: PARENT.name, item: SITE + '/' + lang + PARENT.route },
    { '@type': 'ListItem', position: 4, name: t.name, item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: t.name, alternateName: ['Drevený artikulárny kostol Hronsek', 'Hronsek Wooden Church'], containedInPlace: { '@type': 'City', name: PARENT.name, containedInPlace: { '@type': 'AdministrativeArea', name: REGION[lang] + ', Slovakia' } }, geo: { '@type': 'GeoCoordinates', latitude: 48.648970, longitude: 19.154910 }, description: t.description, url: canonical, image: PHOTO.src },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + esc(t.title) + '</title><meta name="description" content="' + esc(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + esc(t.title) + '"><meta property="og:description" content="' + esc(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + esc(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + esc(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-inner{max-width:1320px;margin:0 auto}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:28px;color:#f2a65a;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.visit{padding:36px clamp(24px,8vw,130px) 54px;background:#142437;border-top:1px solid #293b4c}.visit-inner{max-width:1180px;margin:0 auto}.visit h2{font:650 clamp(23px,3vw,32px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 12px}.visit p{max-width:850px;color:#b9c6cf;line-height:1.8}.visit-links{display:flex;flex-wrap:wrap;gap:12px;margin-top:20px}.visit-links a{display:inline-flex;align-items:center;min-height:48px;padding:12px 16px;border:1px solid #53697a;border-radius:4px;color:#f1c08d;text-decoration:none;font:600 13px Manrope,sans-serif}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}.visit{padding:32px 24px 42px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.visit-links{flex-direction:column}.visit-links a{justify-content:center}.foot{align-items:flex-start;flex-direction:column}}',
    '</style>', '</head>', '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><div class="hero-inner">' + breadcrumbHtml(lang) + '<div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + esc(t.kicker) + '</p><h1>' + esc(t.name) + '</h1><p class="lead">' + esc(t.lead) + '</p><p class="map-support">' + esc(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + esc(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="' + PHOTO.width + '" height="' + PHOTO.height + '" alt="' + esc(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + esc(PHOTO.author) + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + esc(t.storyTitle) + '</h2><p>' + esc(t.story) + '</p><div class="fact"><strong>' + esc(t.factLabel) + '</strong> ' + esc(t.fact) + '</div></article></section>',
    '<section class="visit" aria-labelledby="visit-title"><div class="visit-inner"><h2 id="visit-title">' + esc(t.visitTitle) + '</h2><p>' + esc(t.visitText) + '</p><div class="visit-links"><a href="https://www.hronsek.sk/dreveny-artikularny-kostol-unesco.html" target="_blank" rel="noopener noreferrer">' + esc(t.officialLabel) + ' ↗</a><a href="https://slovakia.travel/en/hronsek-articled-church" target="_blank" rel="noopener noreferrer">' + esc(t.tourismLabel) + ' ↗</a></div></div></section>',
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + PARENT.route + '">' + esc(t.back) + ' ↗</a></footer></div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
