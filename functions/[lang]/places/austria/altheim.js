import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/altheim'
// Included in the shared seven-locale destination page contract.
const DESTINATION_ID = 'at-altheim'
const CENTER = { lat: '48.25154', lon: '13.23406', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/7/7e/Pfarrkirche%2C_Altheim_2.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Pfarrkirche,_Altheim_2.jpg",
  "author": "Thomas Ledl",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 6775,
  "height": 6153
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "Altheim – římské stopy a geotermální energie | Europe Explorer",
    "description": "Objevte Altheim v Horním Rakousku: římské archeologické stopy, kostel sv. Vavřince a geotermální teplo z hloubky 2 300 metrů.",
    "kicker": "Římské dědictví a teplo z hlubin Innviertelu",
    "lead": "Altheim propojuje pozůstatky římských venkovských usedlostí, barokní kostel sv. Vavřince a geotermální energii čerpanou z hloubky více než dvou kilometrů.",
    "support": "Prozkoumejte historické centrum Altheimu a jeho okolí přímo na mapě Europe Exploreru.",
    "cta": "Prozkoumat Altheim na mapě",
    "storyTitle": "Od římských usedlostí k městu na geotermální energii",
    "factLabel": "Věděli jste?",
    "fact": "Altheim získal právo používat označení město v roce 2003; v místním referendu pro to hlasovalo 69 % zúčastněných.",
    "imageAlt": "Jižní strana kostela sv. Vavřince v Altheimu a přilehlý hřbitov",
    "back": "Zpět na průvodce Horním Rakouskem",
    "story": "Altheim spojuje dědictví římského venkova s tradicí historického tržního městečka. Archeologické výzkumy v okolí odhalily pozůstatky římských venkovských usedlostí; lokalita Weirading připomíná, že oblast byla součástí zemědělského zázemí římské doby. Jméno Altheim se v písemných pramenech objevuje už roku 903. Dne 6. července 1581 udělil bavorský vévoda Vilém V. obci tržní práva a současně znak. Výraznou sakrální památkou je kostel sv. Vavřince s barokní štukovou výzdobou z roku 1737 a varhanami z roku 1845. Pod městem se skrývá další zvláštnost: od roku 1989 se využívá sirná termální voda z hloubky přibližně 2 300 metrů k zásobování domácností geotermálním teplem. Altheim tak propojuje antické stopy, barokní umění a moderní energii."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "Altheim – römische Spuren und geothermische Energie | Europe Explorer",
    "description": "Entdecken Sie Altheim in Oberösterreich: römische Spuren, die Pfarrkirche St. Laurenz und geothermische Wärme aus der Tiefe.",
    "kicker": "Römisches Erbe und Wärme aus den Tiefen des Innviertels",
    "lead": "Altheim verbindet Überreste römischer Landgüter, die barocke Pfarrkirche St. Laurenz und geothermische Energie aus mehr als zwei Kilometern Tiefe.",
    "support": "Entdecken Sie das historische Zentrum von Altheim und seine Umgebung auf der Europe-Explorer-Karte.",
    "cta": "Altheim auf der Karte entdecken",
    "storyTitle": "Von römischen Landgütern zur Stadt mit Erdwärme",
    "factLabel": "Schon gewusst?",
    "fact": "Altheim erhielt 2003 das Recht, sich Stadt zu nennen; bei der Volksbefragung stimmten 69 Prozent dafür.",
    "imageAlt": "Südseite der Pfarrkirche St. Laurenz in Altheim mit dem angrenzenden Friedhof",
    "back": "Zurück zum Reiseführer Oberösterreich",
    "story": "Altheim verbindet Spuren römischer Landwirtschaft mit dem Erbe eines historischen Marktes. Archäologische Untersuchungen brachten Reste römischer Landgüter zutage; Weirading erinnert an die landwirtschaftliche Bedeutung der Gegend in römischer Zeit. Der Name Altheim ist bereits 903 urkundlich belegt. Am 6. Juli 1581 verlieh Herzog Wilhelm V. von Bayern dem Ort das Marktrecht und ein Wappen. Zu den markanten Bauwerken zählt die Pfarrkirche St. Laurenz mit barockem Stuck von 1737 und einer Orgel aus dem Jahr 1845. Tief unter der Stadt liegt eine weitere Besonderheit: Seit 1989 wird schwefelhaltiges Thermalwasser aus rund 2.300 Metern Tiefe für die geothermische Wärmeversorgung genutzt. So treffen in Altheim römische Vergangenheit, barocke Kunst und moderne Energie aufeinander."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "Altheim – Roman heritage and geothermal energy | Europe Explorer",
    "description": "Discover Altheim in Upper Austria: traces of Roman estates, the Baroque church of St Lawrence and geothermal energy from deep underground.",
    "kicker": "Roman heritage and warmth from deep below the Innviertel",
    "lead": "Altheim brings together traces of Roman country estates, the Baroque parish church of St Lawrence and geothermal energy drawn from more than two kilometres underground.",
    "support": "Explore Altheim’s historic centre and its surroundings on the Europe Explorer map.",
    "cta": "Explore Altheim on the map",
    "storyTitle": "From Roman estates to a town powered by the earth",
    "factLabel": "Did you know?",
    "fact": "Altheim gained the right to call itself a city in 2003; 69% of voters supported the change in a local referendum.",
    "imageAlt": "South side of St Lawrence parish church in Altheim and its adjoining cemetery",
    "back": "Back to the Upper Austria guide",
    "story": "Altheim brings together traces of Roman rural life and the heritage of a market town. Archaeological work nearby uncovered remains of Roman country estates; Weirading recalls the area’s agricultural role in Roman times. The name Altheim appears in written records as early as 903. On 6 July 1581, Duke William V of Bavaria granted the settlement market rights and a coat of arms. A landmark is the parish church of St Lawrence, with Baroque stucco from 1737 and an organ dating from 1845. Another feature lies below ground: since 1989, sulphurous thermal water from about 2,300 metres deep has supplied the town’s geothermal heating network. Altheim connects Roman history, Baroque craftsmanship and modern energy."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Altheim – huellas romanas y energía geotérmica | Europe Explorer",
    "description": "Descubre Altheim, en Alta Austria: vestigios romanos, la iglesia barroca de San Lorenzo y energía geotérmica del subsuelo.",
    "kicker": "Herencia romana y calor bajo el Innviertel",
    "lead": "Altheim reúne vestigios de antiguas explotaciones romanas, la iglesia barroca de San Lorenzo y energía geotérmica extraída a gran profundidad.",
    "support": "Explora el centro histórico de Altheim y sus alrededores en el mapa de Europe Explorer.",
    "cta": "Explorar Altheim en el mapa",
    "storyTitle": "De las villas romanas a la energía de la tierra",
    "factLabel": "¿Sabías que…?",
    "fact": "Altheim obtuvo el derecho a llamarse ciudad en 2003, después de que el 69 % votara a favor en una consulta local.",
    "imageAlt": "Lado sur de la iglesia parroquial de San Lorenzo en Altheim y su cementerio",
    "back": "Volver a la guía de Alta Austria",
    "story": "Altheim reúne vestigios de la vida rural romana y la herencia de un antiguo mercado. Las investigaciones arqueológicas han descubierto restos de explotaciones romanas; Weirading recuerda que la zona formaba parte del entorno agrícola de la época romana. El nombre de Altheim aparece en documentos ya en 903. El 6 de julio de 1581, el duque Guillermo V de Baviera concedió a la localidad el derecho de mercado y un escudo. Entre sus edificios figura la iglesia parroquial de San Lorenzo, con estucos barrocos de 1737 y un órgano de 1845. Bajo la ciudad se esconde otra singularidad: desde 1989 se aprovecha agua termal sulfurosa, extraída de unos 2.300 metros de profundidad, para la calefacción geotérmica. Altheim enlaza la huella romana, el arte barroco y la energía moderna."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "Altheim – héritage romain et énergie géothermique | Europe Explorer",
    "description": "Découvrez Altheim en Haute-Autriche : vestiges romains, église baroque Saint-Laurent et chaleur géothermique venue des profondeurs.",
    "kicker": "Héritage romain et chaleur des profondeurs de l’Innviertel",
    "lead": "Altheim réunit les traces de domaines agricoles romains, l’église baroque Saint-Laurent et une énergie géothermique puisée à plus de deux kilomètres sous terre.",
    "support": "Explorez le centre historique d’Altheim et ses environs sur la carte Europe Explorer.",
    "cta": "Explorer Altheim sur la carte",
    "storyTitle": "Des domaines romains à une ville chauffée par la terre",
    "factLabel": "Le saviez-vous ?",
    "fact": "Altheim a obtenu le droit de porter le titre de ville en 2003, après un référendum remporté par 69 % des voix.",
    "imageAlt": "Côté sud de l’église paroissiale Saint-Laurent à Altheim et son cimetière",
    "back": "Retour au guide de Haute-Autriche",
    "story": "Altheim associe les traces de la vie rurale romaine à l’héritage d’un ancien bourg marchand. Les recherches archéologiques ont révélé des vestiges de domaines agricoles romains ; Weirading rappelle que la région faisait partie de l’arrière-pays agricole de la province de Norique. Le nom d’Altheim apparaît dans les sources dès 903. Le 6 juillet 1581, le duc Guillaume V de Bavière accorda au bourg le droit de marché et ses armoiries. Parmi les édifices marquants figure l’église paroissiale Saint-Laurent, ornée de stucs baroques de 1737 et dotée d’un orgue de 1845. Sous la ville, une eau thermale soufrée puisée à environ 2 300 mètres alimente depuis 1989 le réseau de chauffage géothermique. Altheim relie ainsi héritage romain, art baroque et énergie contemporaine."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Altheim – tracce romane ed energia geotermica | Europe Explorer",
    "description": "Scopri Altheim, in Alta Austria: resti romani, la chiesa barocca di San Lorenzo e il calore geotermico proveniente dal sottosuolo.",
    "kicker": "Eredità romana e calore dalle profondità dell’Innviertel",
    "lead": "Altheim unisce le tracce di antiche ville rustiche romane, la chiesa barocca di San Lorenzo e l’energia geotermica estratta a oltre due chilometri di profondità.",
    "support": "Esplora il centro storico di Altheim e i dintorni sulla mappa di Europe Explorer.",
    "cta": "Esplora Altheim sulla mappa",
    "storyTitle": "Dalle ville romane all’energia della terra",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 2003 Altheim ottenne il diritto di chiamarsi città: il 69% dei votanti si era espresso a favore nel referendum locale.",
    "imageAlt": "Lato sud della chiesa parrocchiale di San Lorenzo ad Altheim e il cimitero adiacente",
    "back": "Torna alla guida dell’Alta Austria",
    "story": "Altheim unisce le tracce della vita rurale romana all’eredità di un antico borgo di mercato. Le ricerche archeologiche hanno portato alla luce resti di ville rustiche romane; Weirading ricorda il ruolo agricolo di questa zona in epoca romana. Il nome di Altheim compare nei documenti già nel 903. Il 6 luglio 1581 il duca Guglielmo V di Baviera concesse al borgo il diritto di mercato e uno stemma. Tra gli edifici più significativi spicca la chiesa parrocchiale di San Lorenzo, con stucchi barocchi del 1737 e un organo del 1845. Sotto la città si nasconde un’altra particolarità: dal 1989 l’acqua termale sulfurea, estratta da circa 2.300 metri, alimenta il riscaldamento geotermico. Altheim unisce così memoria romana, arte barocca ed energia moderna."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "Altheim – Romeinse sporen en geothermische energie | Europe Explorer",
    "description": "Ontdek Altheim in Opper-Oostenrijk: Romeinse sporen, de barokke Sint-Laurentiuskerk en aardwarmte uit de diepe ondergrond.",
    "kicker": "Romeins erfgoed en warmte uit de diepte van het Innviertel",
    "lead": "Altheim verbindt sporen van Romeinse landgoederen met de barokke Sint-Laurentiuskerk en geothermische energie die diep onder de grond wordt gewonnen.",
    "support": "Verken het historische centrum van Altheim en de omgeving op de kaart van Europe Explorer.",
    "cta": "Ontdek Altheim op de kaart",
    "storyTitle": "Van Romeinse landgoederen naar energie uit de aarde",
    "factLabel": "Wist je dat?",
    "fact": "Altheim kreeg in 2003 het recht zich stad te noemen; 69 procent stemde vóór tijdens een plaatselijk referendum.",
    "imageAlt": "Zuidzijde van de Sint-Laurentiuskerk in Altheim met de aangrenzende begraafplaats",
    "back": "Terug naar de gids voor Opper-Oostenrijk",
    "story": "Altheim verenigt sporen van het Romeinse plattelandsleven met het erfgoed van een marktstadje. Archeologisch onderzoek bracht resten van Romeinse landgoederen aan het licht; Weirading herinnert aan de agrarische betekenis van dit gebied in de Romeinse tijd. De naam Altheim wordt al in 903 schriftelijk vermeld. Op 6 juli 1581 verleende hertog Wilhelm V van Beieren de plaats marktrechten en een wapenschild. Een opvallend monument is de parochiekerk van Sint-Laurentius, met barok stucwerk uit 1737 en een orgel uit 1845. Diep onder de stad ligt nog een bijzonderheid: sinds 1989 wordt zwavelhoudend thermaal water van ongeveer 2.300 meter diepte gebruikt voor geothermische stadsverwarming. Zo verbindt Altheim Romeinse geschiedenis, barokke kunst en moderne energie."
  }
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({
    view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon,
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow">' +
    '<a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a>' +
    '<span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a>' +
    '<span aria-hidden="true">›</span><span aria-current="page">Altheim</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Altheim',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 48.25154, longitude: 13.23406 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Altheim', item: canonical }
      ]
    }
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
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Altheim</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="6775" height="6153" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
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
