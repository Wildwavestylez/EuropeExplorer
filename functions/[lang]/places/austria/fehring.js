import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

// Fehring is a standalone city destination, not a parent hub for surrounding municipalities.

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/fehring'
const DESTINATION_ID = 'at-fehring'
const CENTER = { lat: '46.93674', lon: '16.01109', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/steiermark'
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Fehring_hauptplatz.JPG/960px-Fehring_hauptplatz.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Fehring_hauptplatz.JPG',
  author: 'Ueb-at',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
  width: 960,
  height: 720
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Štýrsko",
    "title": "Fehring – historické městečko v údolí Raabu | Europe Explorer",
    "description": "Objevte Fehring ve východním Štýrsku: historické náměstí, kostel sv. Josefa s opevněným Taborem a krajinu vinic a sopečných kopců.",
    "kicker": "Štýrské městečko s opevněným kostelním areálem",
    "lead": "Nad údolím Raabu leží Fehring, někdejší pohraniční tržní sídlo, jehož příběh dodnes připomíná opevněný Tabor kolem farního kostela i živé hlavní náměstí.",
    "support": "Prozkoumejte historické centrum, kostel sv. Josefa i okolní krajinu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Fehring na mapě",
    "storyTitle": "Tržní městečko na východním okraji Štýrska",
    "factLabel": "Věděli jste?",
    "fact": "Fehringský městský znak s borovicí získal svou podobu roku 1550, kdy jej udělil císař Ferdinand I.",
    "imageAlt": "Hlavní náměstí ve Fehringu s Mariánským sloupem a věží farního kostela sv. Josefa",
    "back": "Zpět do Štýrska",
    "story": "Fehring leží na terase nad údolím řeky Raab, na východním okraji Štýrska. Poprvé je písemně doloženo roku 1265; staré listiny uvádějí podoby Veringa či Vering. Roku 1362 udělil vévoda Rudolf IV. místu tržní právo a o tři roky později zde vznikla samostatná farnost. Kostel připomínaný roku 1305 si uchoval pozdně gotické jádro, které bylo začleněno do přestavby z let 1716–1723. Kolem něj se ve druhé polovině 15. století rozvinul Tabor – opevněný areál chránící obyvatele v neklidném pohraničí. Dodnes jsou patrné části hradeb i brána s letopočtem 1615. Fehring získal městský status roku 1962, přesto si hlavní náměstí uchovalo měřítko menšího štýrského centra. Okolní krajinu utvářejí vinice, mírné sopečné kopce a údolí Raabu."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Steiermark",
    "title": "Fehring – historische Kleinstadt im Raabtal | Europe Explorer",
    "description": "Entdecken Sie Fehring in der Oststeiermark: Hauptplatz, Pfarrkirche St. Joseph mit historischem Tabor und eine Landschaft aus Weingärten und Vulkanhügeln.",
    "kicker": "Oststeirische Kleinstadt mit befestigtem Kirchenbezirk",
    "lead": "Über dem Raabtal liegt Fehring, ein ehemaliger Grenzmarkt, dessen Geschichte der befestigte Tabor rund um die Pfarrkirche und der lebendige Hauptplatz bis heute erzählen.",
    "support": "Entdecken Sie den historischen Ortskern, die Pfarrkirche St. Joseph und die Landschaft rundherum auf der Europe-Explorer-Karte.",
    "cta": "Fehring auf der Karte entdecken",
    "storyTitle": "Ein Marktort am östlichen Rand der Steiermark",
    "factLabel": "Wussten Sie schon?",
    "fact": "Das Fehringer Stadtwappen mit einer Föhre wurde 1550 von Kaiser Ferdinand I. verliehen.",
    "imageAlt": "Hauptplatz von Fehring mit Mariensäule und dem Turm der Pfarrkirche St. Joseph",
    "back": "Zurück zur Steiermark",
    "story": "Fehring liegt auf einer Terrasse über dem Raabtal am östlichen Rand der Steiermark. Erstmals urkundlich erwähnt wurde der Ort 1265. 1362 verlieh Herzog Rudolf IV. Fehring das Marktrecht, drei Jahre später entstand eine selbstständige Pfarre. Die 1305 erwähnte Kirche bewahrte einen spätgotischen Kern, der in den Umbau von 1716 bis 1723 einbezogen wurde. Um das Gotteshaus entwickelte sich in der zweiten Hälfte des 15. Jahrhunderts ein Tabor – eine befestigte Anlage zum Schutz der Bevölkerung in unruhigen Grenzzeiten. Ein Torturm mit der Jahreszahl 1615 ist noch erkennbar. 1962 wurde Fehring zur Stadt erhoben, doch der Hauptplatz hat den überschaubaren Charakter eines oststeirischen Kleinstadtzentrums bewahrt. Weingärten, sanfte Vulkanhügel und das Raabtal prägen die Landschaft ringsum."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Styria",
    "title": "Fehring – a historic market town in the Raab valley | Europe Explorer",
    "description": "Discover Fehring in eastern Styria: its main square, fortified church precinct, historic Tabor and a landscape of vineyards and volcanic hills.",
    "kicker": "An eastern Styrian town with a fortified church precinct",
    "lead": "Above the Raab valley, Fehring grew as a frontier market town. Its historic Tabor around the parish church and welcoming main square still reveal layers of its past.",
    "support": "Explore the historic centre, St Joseph’s Church and the surrounding countryside on the Europe Explorer map.",
    "cta": "Explore Fehring on the map",
    "storyTitle": "A market town on Styria’s eastern edge",
    "factLabel": "Did you know?",
    "fact": "Fehring’s coat of arms, showing a pine tree, was granted by Emperor Ferdinand I in 1550.",
    "imageAlt": "Fehring’s main square with its Marian column and the tower of St Joseph’s parish church",
    "back": "Back to Styria",
    "story": "Fehring stands on a terrace above the Raab valley, on Styria’s eastern edge. First recorded in 1265, it received market rights from Duke Rudolf IV in 1362; an independent parish followed three years later. The church, mentioned in 1305, retained a late-Gothic core that was incorporated into a rebuilding between 1716 and 1723. Around it grew a Tabor, a fortified enclosure developed in the later fifteenth century to protect local people during unsettled times along the frontier. Sections of its walls and a small gate tower dated 1615 can still be recognised. Fehring became a town in 1962, yet its main square keeps the welcoming scale of an eastern Styrian market centre. Vineyards, gentle volcanic hills and the Raab valley shape the countryside beyond the streets."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Estiria",
    "title": "Fehring – ciudad histórica en el valle del Raab | Europe Explorer",
    "description": "Descubre Fehring, en el este de Estiria: su plaza principal, la iglesia fortificada, el histórico Tabor y un paisaje de viñedos y colinas volcánicas.",
    "kicker": "Una pequeña ciudad estiria con un recinto eclesiástico fortificado",
    "lead": "Sobre el valle del Raab se encuentra Fehring, antiguo mercado fronterizo cuyo pasado aún se reconoce en el Tabor fortificado junto a la iglesia y en su animada plaza.",
    "support": "Explora el centro histórico, la iglesia de San José y el paisaje cercano en el mapa de Europe Explorer.",
    "cta": "Explorar Fehring en el mapa",
    "storyTitle": "Un mercado histórico en el este de Estiria",
    "factLabel": "¿Sabías que…?",
    "fact": "El escudo de Fehring, con un pino, fue concedido en 1550 por el emperador Fernando I.",
    "imageAlt": "Plaza principal de Fehring con la columna mariana y la torre de la iglesia parroquial de San José",
    "back": "Volver a Estiria",
    "story": "Fehring se alza en una terraza sobre el valle del Raab, en el extremo oriental de Estiria. La localidad aparece documentada por primera vez en 1265. En 1362, el duque Rodolfo IV le concedió el derecho de mercado y en 1365 nació la parroquia. La iglesia, mencionada ya en 1305, conservó un núcleo gótico tardío integrado en la reforma realizada entre 1716 y 1723. A su alrededor surgió en la segunda mitad del siglo XV un Tabor, recinto fortificado que protegía a la población en una frontera expuesta a incursiones. Todavía se distinguen partes de sus muros y una torre de acceso fechada en 1615. Fehring obtuvo el rango de ciudad en 1962, pero su plaza conserva la escala acogedora de una pequeña localidad estiria. Viñedos, suaves colinas volcánicas y el valle del Raab definen el paisaje cercano."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Styrie",
    "title": "Fehring – petite ville historique dans la vallée de la Raab | Europe Explorer",
    "description": "Découvrez Fehring, en Styrie orientale : sa place centrale, son église fortifiée, son Tabor historique et ses paysages de vignobles et de collines volcaniques.",
    "kicker": "Une petite ville styrienne et son enceinte fortifiée",
    "lead": "Au-dessus de la vallée de la Raab, Fehring s’est développée comme un marché frontalier. Le Tabor autour de l’église paroissiale et la place animée en gardent la mémoire.",
    "support": "Explorez le centre historique, l’église Saint-Joseph et les paysages environnants sur la carte Europe Explorer.",
    "cta": "Explorer Fehring sur la carte",
    "storyTitle": "Un ancien marché à l’est de la Styrie",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les armoiries de Fehring, qui représentent un pin, furent accordées en 1550 par l’empereur Ferdinand Ier.",
    "imageAlt": "Place principale de Fehring avec la colonne mariale et le clocher de l’église Saint-Joseph",
    "back": "Retour en Styrie",
    "story": "Fehring occupe une terrasse au-dessus de la vallée de la Raab, à l’extrémité orientale de la Styrie. Elle est attestée dès 1265. En 1362, le duc Rodolphe IV lui accorda le droit de tenir marché ; une paroisse autonome fut créée trois ans plus tard. L’église, attestée dès 1305, conserva un noyau gothique tardif intégré à la reconstruction menée de 1716 à 1723. Autour du sanctuaire se développa, dans la seconde moitié du XVe siècle, un Tabor, enceinte fortifiée protégeant les habitants dans cette région frontalière exposée aux incursions. La tour-porte datée de 1615 est encore visible. Fehring devint une ville en 1962, mais sa place principale garde l’échelle accueillante d’un petit centre de Styrie orientale. Vignobles, collines volcaniques et vallée de la Raab composent le paysage."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Stiria",
    "title": "Fehring – borgo storico nella valle del Raab | Europe Explorer",
    "description": "Scopri Fehring, nella Stiria orientale: la piazza principale, la chiesa fortificata, lo storico Tabor e un paesaggio di vigneti e colline vulcaniche.",
    "kicker": "Un centro della Stiria orientale con un recinto ecclesiastico fortificato",
    "lead": "Sopra la valle del Raab sorge Fehring, antico mercato di frontiera. Il Tabor fortificato attorno alla chiesa parrocchiale e la piazza centrale ne conservano la memoria.",
    "support": "Esplora il centro storico, la chiesa di San Giuseppe e il paesaggio circostante sulla mappa di Europe Explorer.",
    "cta": "Esplora Fehring sulla mappa",
    "storyTitle": "Un antico mercato al confine orientale della Stiria",
    "factLabel": "Lo sapevi?",
    "fact": "Lo stemma di Fehring, con un pino, fu concesso nel 1550 dall’imperatore Ferdinando I.",
    "imageAlt": "Piazza principale di Fehring con la colonna mariana e il campanile della chiesa di San Giuseppe",
    "back": "Torna in Stiria",
    "story": "Fehring sorge su una terrazza sopra la valle del Raab, al margine orientale della Stiria. La località è attestata per la prima volta nel 1265. Nel 1362 il duca Rodolfo IV le concesse il diritto di mercato. La chiesa, documentata già nel 1305, conservò un nucleo tardogotico poi integrato nella ricostruzione del 1716–1723. Attorno all’edificio si sviluppò, nella seconda metà del XV secolo, un Tabor: un recinto fortificato che proteggeva gli abitanti in una zona di confine esposta alle incursioni. Sono ancora visibili parti delle mura e una piccola torre d’accesso datata 1615. Fehring divenne città nel 1962, ma la piazza principale conserva la dimensione raccolta di un centro della Stiria orientale. Vigneti, dolci colline vulcaniche e la valle del Raab caratterizzano i dintorni."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Stiermarken",
    "title": "Fehring – historisch stadje in het Raabdal | Europe Explorer",
    "description": "Ontdek Fehring in Oost-Stiermarken: het centrale plein, de versterkte parochiekerk, de historische Tabor en een landschap van wijngaarden en vulkanische heuvels.",
    "kicker": "Oost-Stiermarkse stad met een versterkt kerkterrein",
    "lead": "Boven het Raabdal ligt Fehring, een voormalige grensmarkt. De historische Tabor rond de parochiekerk en het levendige centrale plein vertellen nog altijd over dat verleden.",
    "support": "Verken het historische centrum, de Sint-Jozefkerk en het omliggende landschap op de kaart van Europe Explorer.",
    "cta": "Fehring op de kaart ontdekken",
    "storyTitle": "Een historische marktstad aan de oostrand van Stiermarken",
    "factLabel": "Wist je dat?",
    "fact": "Het stadswapen van Fehring toont een dennenboom en werd in 1550 verleend door keizer Ferdinand I.",
    "imageAlt": "Het centrale plein van Fehring met de Mariakolom en de toren van de Sint-Jozefparochiekerk",
    "back": "Terug naar Stiermarken",
    "story": "Fehring ligt op een terras boven het dal van de Raab, aan de oostrand van Stiermarken. De eerste vermelding dateert uit 1265. In 1362 verleende hertog Rudolf IV marktrechten; in 1365 werd een zelfstandige parochie gesticht. De kerk, al genoemd in 1305, behield een laatgotische kern die werd opgenomen in de verbouwing van 1716 tot 1723. Rond de kerk ontstond in de tweede helft van de vijftiende eeuw een Tabor: een versterkte omwalling die bewoners in onrustige grensperioden moest beschermen. Delen van de muren en een kleine poorttoren met het jaartal 1615 zijn nog herkenbaar. Fehring kreeg in 1962 stadsrechten, maar het centrale plein heeft de menselijke maat van een Oost-Stiermarkse provinciestad behouden. Wijngaarden, glooiende vulkanische heuvels en het Raabdal bepalen het landschap."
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
    '<span aria-hidden="true">›</span><span aria-current="page">Fehring</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Fehring',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 46.93674, longitude: 16.01109 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Fehring', item: canonical }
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
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Fehring</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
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
