import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/weiz'
const DESTINATION_ID = 'at-weiz'
// The map opens on the Taborkirche above Weiz's historic main square.
const CENTER = { lat: '47.217124', lon: '15.621594', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/steiermark'
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/a/a0/Taborkirche_Weiz.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Taborkirche_Weiz.jpg',
  author: 'Marion Schneider & Christoph Aistleitner',
  license: 'Public domain (PD-self)',
  licenseUrl: 'https://commons.wikimedia.org/wiki/Template:PD-self',
  width: 2112,
  height: 2816
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Štýrsko",
    "title": "Weiz – historické město energie a opevněného kostela Tabor | Europe Explorer",
    "description": "Objevte Weiz ve Štýrsku: středověkou Taborkirche, barokní baziliku na Weizbergu a příběh rakouského elektrotechnického průmyslu.",
    "kicker": "Štýrské město s opevněným kostelem a průmyslovým příběhem",
    "lead": "Nad hlavním náměstím Weizu se zvedá Taborkirche, někdejší opevněný kostel, který se stal symbolem města. O několik staletí později přinesl Weizu nový rozměr rozvoj elektrotechniky.",
    "support": "Prozkoumejte historický Tabor, hlavní náměstí i baziliku na Weizbergu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Weiz na mapě",
    "storyTitle": "Od středověkého Taboru k městu elektrotechniky",
    "factLabel": "Věděli jste?",
    "fact": "Weiz získal městská práva v roce 1932; jeho znak odkazuje na opevněnou Taborkirche.",
    "imageAlt": "Taborkirche, historický kostel sv. Tomáše na návrší nad hlavním náměstím ve Weizu.",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti bez ohledu na státní hranice.",
    "distance": "cca",
    "back": "Zpět do Štýrska",
    "tag": "MAPA OBJEVOVÁNÍ",
    "story": "Příběh Weizu sahá do středověku, kdy se v údolí řeky Weizbach rozvíjelo sídlo pod správou štýrských šlechtických rodů. Už kolem roku 1130 zde vznikl hrad, který dal místu správní význam; roku 1147 je písemně doloženo Castrum Wides. Na návrší nad dnešním hlavním náměstím stojí Taborkirche, původně kostel sv. Tomáše z konce 12. století. V 16. století ji měšťané obehnali obranným areálem Tabor s branou, věžemi a příkopem. Císař Ferdinand I. udělil Weizu roku 1560 městský znak, jehož motiv dodnes připomíná právě opevněný kostel. Jinou podobu města utváří barokní bazilika na Weizbergu, dokončená v 18. století. Ve 20. století přinesla společnost ELIN rozmach elektrotechnického průmyslu a Weiz se stal významným centrem energie a techniky. Městská práva získal roku 1932."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Steiermark",
    "title": "Weiz – historische Stadt mit befestigter Taborkirche | Europe Explorer",
    "description": "Entdecken Sie Weiz in der Steiermark: die mittelalterliche Taborkirche, die barocke Basilika am Weizberg und die Geschichte der Elektrotechnik.",
    "kicker": "Steirische Stadt zwischen Tabor und Elektrotechnik",
    "lead": "Über dem Hauptplatz von Weiz erhebt sich die Taborkirche, eine einst befestigte Kirche und das Wahrzeichen der Stadt. Später prägte die Elektrotechnik die Entwicklung des Ortes.",
    "support": "Entdecken Sie den historischen Tabor, den Hauptplatz und die Basilika am Weizberg auf der Europe-Explorer-Karte.",
    "cta": "Weiz auf der Karte entdecken",
    "storyTitle": "Vom mittelalterlichen Tabor zum Zentrum der Elektrotechnik",
    "factLabel": "Schon gewusst?",
    "fact": "Weiz erhielt 1932 das Stadtrecht; sein Wappen erinnert an die befestigte Taborkirche.",
    "imageAlt": "Die Taborkirche, die historische Thomaskirche auf der Anhöhe über dem Hauptplatz von Weiz.",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen anderen Ziele nach Luftlinienentfernung, unabhängig von Staatsgrenzen.",
    "distance": "ca.",
    "back": "Zurück in die Steiermark",
    "tag": "ENTDECKUNGSKARTE",
    "story": "Weiz entwickelte sich im Mittelalter im Tal des Weizbachs unter steirischen Adelsfamilien. Um 1130 entstand eine Burg; 1147 ist das Castrum Wides urkundlich belegt. Über dem Hauptplatz steht die Taborkirche, ursprünglich die Ende des 12. Jahrhunderts errichtete Thomaskirche. Im 16. Jahrhundert befestigten Bürger das Gotteshaus mit Tor, Rundtürmen, Ringmauer und Graben zu einem Tabor. Kaiser Ferdinand I. verlieh dem Markt 1560 ein Wappen, dessen Bild bis heute an die befestigte Kirche erinnert. Ein weiteres Wahrzeichen ist die barocke Basilika am Weizberg aus dem 18. Jahrhundert. Im 20. Jahrhundert brachte ELIN den Aufschwung der Elektrotechnik; Weiz wurde zu einem Zentrum für Energie und Technologie. Das Stadtrecht erhielt der Ort 1932."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Styria",
    "title": "Weiz – a Styrian town shaped by its fortified Tabor Church | Europe Explorer",
    "description": "Discover Weiz in Styria: its medieval Tabor Church, the Baroque basilica on Weizberg and its heritage of electrical engineering.",
    "kicker": "A Styrian town of fortified heritage and engineering",
    "lead": "The Tabor Church rises above Weiz’s main square, a once-fortified landmark that became the town’s emblem. Centuries later, electrical engineering gave Weiz a new industrial identity.",
    "support": "Explore the historic Tabor, the main square and the basilica on Weizberg with the Europe Explorer map.",
    "cta": "Explore Weiz on the map",
    "storyTitle": "From a medieval Tabor to a town of electrical engineering",
    "factLabel": "Did you know?",
    "fact": "Weiz received city status in 1932, while its coat of arms recalls the fortified Tabor Church.",
    "imageAlt": "The Tabor Church, the historic Church of St Thomas on the hill above Weiz’s main square.",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of national borders.",
    "distance": "approx.",
    "back": "Back to Styria",
    "tag": "DISCOVERY MAP",
    "story": "Weiz grew in the Middle Ages in the valley of the Weizbach, under Styrian noble families. A castle stood here around 1130; Castrum Wides is documented in 1147. Above the main square rises the Tabor Church, originally the Church of St Thomas, built in the late twelfth century. In the sixteenth century, citizens fortified it with a gate, round towers, a wall and a moat, creating a defensive enclosure known as a Tabor. In 1560 Emperor Ferdinand I granted the market a coat of arms that still recalls the fortified church. Another landmark is the Baroque basilica on Weizberg, completed in the eighteenth century. In the twentieth century, ELIN helped establish electrical engineering as a defining industry, making Weiz a centre for energy and technology. The town received city status in 1932."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Estiria",
    "title": "Weiz – ciudad de Estiria y su histórica iglesia fortificada del Tabor | Europe Explorer",
    "description": "Descubre Weiz, en Estiria: la iglesia medieval del Tabor, la basílica barroca de Weizberg y su legado de ingeniería eléctrica.",
    "kicker": "Una ciudad estiria entre patrimonio e ingeniería",
    "lead": "La iglesia del Tabor domina la plaza principal de Weiz. Este antiguo templo fortificado se convirtió en emblema local; siglos después, la industria electrotécnica dio a la ciudad una nueva identidad.",
    "support": "Explora el Tabor histórico, la plaza principal y la basílica de Weizberg en el mapa de Europe Explorer.",
    "cta": "Explorar Weiz en el mapa",
    "storyTitle": "Del Tabor medieval a la ciudad de la ingeniería eléctrica",
    "factLabel": "¿Sabías que…?",
    "fact": "Weiz obtuvo el título de ciudad en 1932 y su escudo recuerda la iglesia fortificada del Tabor.",
    "imageAlt": "La iglesia del Tabor, el histórico templo de Santo Tomás situado sobre la plaza principal de Weiz.",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los otros ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras nacionales.",
    "distance": "aprox.",
    "back": "Volver a Estiria",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "story": "Weiz creció en la Edad Media, en el valle del arroyo Weizbach y bajo familias nobles de Estiria. Hacia 1130 se levantó un castillo; el Castrum Wides aparece documentado en 1147. Sobre la plaza principal se encuentra la iglesia del Tabor, dedicada originalmente a santo Tomás y construida a finales del siglo XII. En el siglo XVI, los vecinos la fortificaron con puerta, torres, muralla y foso, creando un recinto defensivo llamado Tabor. En 1560, el emperador Fernando I concedió al mercado un escudo que aún recuerda aquella iglesia fortificada. Otro hito es la basílica barroca de Weizberg, terminada en el siglo XVIII. Durante el siglo XX, ELIN impulsó la industria electrotécnica y convirtió Weiz en un centro de energía y tecnología. La localidad obtuvo el título de ciudad en 1932."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Styrie",
    "title": "Weiz – ville de Styrie et église fortifiée du Tabor | Europe Explorer",
    "description": "Découvrez Weiz en Styrie : l’église médiévale du Tabor, la basilique baroque du Weizberg et son héritage électrotechnique.",
    "kicker": "Une ville styrienne entre patrimoine fortifié et industrie",
    "lead": "L’église du Tabor domine la place principale de Weiz. Autrefois fortifiée, elle est devenue l’emblème de la ville ; plus tard, l’électrotechnique a façonné son identité industrielle.",
    "support": "Explorez le Tabor historique, la place principale et la basilique du Weizberg sur la carte Europe Explorer.",
    "cta": "Explorer Weiz sur la carte",
    "storyTitle": "Du Tabor médiéval à la ville de l’électrotechnique",
    "factLabel": "Le saviez-vous ?",
    "fact": "Weiz a obtenu le statut de ville en 1932 ; ses armoiries évoquent l’église fortifiée du Tabor.",
    "imageAlt": "L’église du Tabor, ancienne église Saint-Thomas sur la hauteur dominant la place principale de Weiz.",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières nationales.",
    "distance": "env.",
    "back": "Retour en Styrie",
    "tag": "CARTE DE DÉCOUVERTE",
    "story": "Weiz s’est développé au Moyen Âge dans la vallée du Weizbach, sous l’influence de familles nobles de Styrie. Un château y fut construit vers 1130 ; le Castrum Wides est attesté en 1147. Sur une hauteur au-dessus de la place principale se trouve l’église du Tabor, à l’origine Saint-Thomas, édifiée à la fin du XIIe siècle. Au XVIe siècle, les habitants la fortifièrent avec une porte, des tours, une enceinte et un fossé pour former un Tabor défensif. En 1560, l’empereur Ferdinand Ier accorda au marché des armoiries qui rappellent encore cette église fortifiée. La basilique baroque du Weizberg fut achevée au XVIIIe siècle. Au XXe siècle, ELIN favorisa l’essor de l’électrotechnique et fit de Weiz un centre de l’énergie et de la technologie. La localité obtint le statut de ville en 1932."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Stiria",
    "title": "Weiz – città stiriana e la storica chiesa fortificata del Tabor | Europe Explorer",
    "description": "Scopri Weiz in Stiria: la chiesa medievale del Tabor, la basilica barocca sul Weizberg e il patrimonio dell’industria elettrotecnica.",
    "kicker": "Una città stiriana tra storia fortificata e tecnologia",
    "lead": "La chiesa del Tabor domina la piazza principale di Weiz. Un tempo fortificata, è diventata il simbolo della città; secoli dopo, l’elettrotecnica ne ha definito l’identità industriale.",
    "support": "Esplora il Tabor storico, la piazza principale e la basilica sul Weizberg con la mappa Europe Explorer.",
    "cta": "Esplora Weiz sulla mappa",
    "storyTitle": "Dal Tabor medievale alla città dell’elettrotecnica",
    "factLabel": "Lo sapevi?",
    "fact": "Weiz ottenne il titolo di città nel 1932; il suo stemma richiama la chiesa fortificata del Tabor.",
    "imageAlt": "La chiesa del Tabor, la storica chiesa di San Tommaso sulla collina sopra la piazza principale di Weiz.",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, senza considerare i confini nazionali.",
    "distance": "ca.",
    "back": "Torna in Stiria",
    "tag": "MAPPA DI SCOPERTA",
    "story": "Weiz si sviluppò nel Medioevo nella valle del torrente Weizbach, sotto l’influenza di famiglie nobili della Stiria. Intorno al 1130 fu costruito un castello; il Castrum Wides è attestato nel 1147. Su un’altura sopra la piazza principale sorge la chiesa del Tabor, in origine dedicata a San Tommaso e costruita alla fine del XII secolo. Nel XVI secolo gli abitanti la fortificarono con un portale, torri, mura e fossato, creando un complesso difensivo chiamato Tabor. Nel 1560 l’imperatore Ferdinando I concesse al mercato uno stemma che richiama ancora la chiesa fortificata. La basilica barocca sul Weizberg fu completata nel XVIII secolo. Nel Novecento ELIN favorì lo sviluppo dell’elettrotecnica e Weiz divenne un centro per energia e tecnologia. La località ottenne il titolo di città nel 1932."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Stiermarken",
    "title": "Weiz – stad in Stiermarken met de historische versterkte Taborkirche | Europe Explorer",
    "description": "Ontdek Weiz in Stiermarken: de middeleeuwse Taborkirche, de barokke basiliek op de Weizberg en de geschiedenis van de elektrotechniek.",
    "kicker": "Een stad in Stiermarken met erfgoed en techniek",
    "lead": "Boven het Hauptplatz van Weiz staat de Taborkirche, ooit een versterkte kerk en nu het symbool van de stad. Later gaf de elektrotechnische industrie Weiz een nieuwe identiteit.",
    "support": "Verken de historische Tabor, het Hauptplatz en de basiliek op de Weizberg met de kaart van Europe Explorer.",
    "cta": "Ontdek Weiz op de kaart",
    "storyTitle": "Van middeleeuwse Tabor tot stad van elektrotechniek",
    "factLabel": "Wist je dat?",
    "fact": "Weiz kreeg in 1932 stadsrechten; het stadswapen verwijst naar de versterkte Taborkirche.",
    "imageAlt": "De Taborkirche, de historische Sint-Thomaskerk op de heuvel boven het Hauptplatz van Weiz.",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht andere dichtstbijzijnde bestemmingen in vogelvlucht, ongeacht landsgrenzen.",
    "distance": "ca.",
    "back": "Terug naar Stiermarken",
    "tag": "ONTDEKKINGSKAART",
    "story": "Weiz groeide in de middeleeuwen in het dal van de Weizbach, onder invloed van families uit Stiermarken. Rond 1130 werd hier een burcht gebouwd; Castrum Wides wordt in 1147 schriftelijk vermeld. Boven het Hauptplatz staat de Taborkirche, oorspronkelijk de Sint-Thomaskerk uit het einde van de twaalfde eeuw. In de zestiende eeuw versterkten burgers de kerk met poort, torens, ringmuur en gracht tot een verdedigingscomplex dat Tabor werd genoemd. In 1560 verleende keizer Ferdinand I de markt een stadswapen dat nog aan de versterkte kerk herinnert. De barokke basiliek op de Weizberg werd in de achttiende eeuw voltooid. In de twintigste eeuw stimuleerde ELIN de elektrotechnische industrie en groeide Weiz uit tot een centrum voor energie en technologie. In 1932 kreeg de plaats stadsrechten."
  }
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Weiz</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Weiz', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.217124, longitude: 15.621594 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Weiz', item: canonical }
    ] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Weiz</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
