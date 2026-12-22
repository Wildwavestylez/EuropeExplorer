const SITE = 'https://europe-explorer.org'
const SLUG = '/places/germany/giessen'
const CENTER = { lat: '50.5875', lon: '8.6752', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/2005-09_Gie%C3%9Fen_Stadtkirchenturm.jpg?width=1800',
  filePage: 'https://commons.wikimedia.org/wiki/File:2005-09_Gie%C3%9Fen_Stadtkirchenturm.jpg',
  author: 'Ralf Lotys (Sicherlich)',
  license: 'CC BY 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/3.0/'
}
const REGION = {
  cs: 'Hesensko', de: 'Hessen', en: 'Hesse', es: 'Hesse',
  fr: 'Hesse', it: 'Assia', nl: 'Hessen'
}
const LANGS = {
  cs: {
    locale: 'cs_CZ', title: 'Gießen – univerzitní město Lahny, vědy a zelených zákoutí | Europe Explorer',
    description: 'Poznejte Gießen v Hesensku: univerzitu založenou roku 1607, matematické muzeum Mathematikum, historické centrum a řeku Lahn.',
    kicker: 'Univerzitní město, kde se věda potkává s řekou a historií',
    lead: 'Gießen spojuje živou studentskou atmosféru, historické univerzitní tradice a zelené údolí Lahny. Město zve k objevování vědy, kultury i klidných míst mezi centrem a řekou.',
    storyTitle: 'Město, které proměnilo vědu v každodenní zážitek',
    story: 'Gießen je město, jehož současný rytmus výrazně utváří univerzita založená roku 1607. Vznikla v době, kdy se hesenské země rozdělily podle náboženských směrů a luteránská vzdělávací instituce našla své místo právě zde. O více než dvě století později působil na univerzitě chemik Justus Liebig, jehož výzkum pomohl proměnit chemii v moderní experimentální vědu. Jeho někdejší laboratoř dnes připomíná Liebigovo muzeum. Gießen ale není jen akademickým městem: Lahn rozděluje i propojuje jeho čtvrti a podél řeky se otevírají zelené promenády i místa k odpočinku. Botanická zahrada, založená roku 1609, patří k nejstarším botanickým zahradám v Německu a stále stojí na původním místě. Současnou vědeckou zvědavost nejlépe vystihuje Mathematikum, interaktivní muzeum matematiky, kde se abstraktní principy zkoušejí vlastníma rukama. Historické centrum s kostelní věží, divadlem a univerzitními budovami dává městu další vrstvu. Gießen tak nabízí neobvyklé spojení dlouhé akademické tradice, hravého poznávání a příjemné krajiny Lahny.',
    factLabel: 'Věděli jste?', fact: 'Botanická zahrada v Gießenu byla založena roku 1609 a dodnes se nachází na svém původním místě.',
    support: 'Na mapě Europe Exploreru můžete prozkoumat historické centrum, muzea, univerzitní místa i okolí Lahny.',
    cta: 'Prozkoumat na mapě', back: 'Zpět na Europe Explorer',
    imageAlt: 'Gotická věž bývalého městského kostela v Gießenu'
  },
  de: {
    locale: 'de_DE', title: 'Gießen – Universitätsstadt an der Lahn, Wissenschaft und grüne Orte | Europe Explorer',
    description: 'Entdecke Gießen in Hessen: die Universität von 1607, das Mitmachmuseum Mathematikum, die historische Innenstadt und die Lahn.',
    kicker: 'Eine Universitätsstadt, in der Wissenschaft, Fluss und Geschichte zusammenkommen',
    lead: 'Gießen verbindet lebendiges Studentenleben, lange akademische Tradition und das grüne Lahntal. Die Stadt lädt dazu ein, Wissenschaft, Kultur und ruhige Plätze zwischen Zentrum und Fluss zu entdecken.',
    storyTitle: 'Eine Stadt, die Wissenschaft erlebbar macht',
    story: 'Gießens heutiger Rhythmus wird stark von der Universität geprägt, die 1607 gegründet wurde. Sie entstand in einer Zeit konfessioneller Spannungen in Hessen: Als Marburg reformiert wurde, erhielt die lutherische Hochschule in Gießen ein neues Zuhause. Mehr als zwei Jahrhunderte später wirkte hier der Chemiker Justus Liebig, dessen Forschung die Chemie zu einer modernen experimentellen Wissenschaft weiterentwickelte. Sein früheres Labor ist heute als Liebig-Museum zu erleben. Gießen ist jedoch nicht nur ein akademischer Ort. Die Lahn teilt die Stadt und verbindet zugleich ihre Viertel; an ihren Ufern liegen grüne Wege und Plätze zum Durchatmen. Der 1609 gegründete Botanische Garten zählt zu den ältesten botanischen Gärten Deutschlands und befindet sich noch immer an seinem ursprünglichen Standort. Die Neugier der Gegenwart verkörpert das Mathematikum: In diesem interaktiven Museum werden mathematische Ideen mit über 170 Exponaten spielerisch begreifbar. Historische Kirchenreste, Theater und Universitätsgebäude geben der Innenstadt weitere Facetten. So verbindet Gießen eine jahrhundertealte Bildungstradition mit lebendiger Forschung, überraschenden Mitmach-Erlebnissen und der Landschaft des Lahntals.',
    factLabel: 'Schon gewusst?', fact: 'Der Botanische Garten Gießen wurde 1609 gegründet und liegt bis heute an seinem ursprünglichen Standort.',
    support: 'Entdecke auf der Europe-Explorer-Karte die Altstadt, Museen, Universitätsorte und weitere Plätze an der Lahn.',
    cta: 'Auf der Karte entdecken', back: 'Zurück zu Europe Explorer',
    imageAlt: 'Gotischer Turm der ehemaligen Stadtkirche in Gießen'
  },
  en: {
    locale: 'en_US', title: 'Giessen – university city on the Lahn, science and green spaces | Europe Explorer',
    description: 'Explore Giessen in Hesse: its 1607 university, hands-on Mathematikum museum, historic centre and green riverside setting.',
    kicker: 'A university city where science meets the river and history',
    lead: 'Giessen brings together a lively student atmosphere, centuries of academic tradition and the green Lahn valley. Discover science, culture and peaceful corners between the centre and the river.',
    storyTitle: 'A city that makes science part of everyday discovery',
    story: 'Giessen’s modern character is closely tied to its university, founded in 1607. It emerged during a period of religious division in Hesse, when a Lutheran institution found a new home in the town after Marburg became Calvinist. More than two centuries later, chemist Justus Liebig taught and researched here, helping turn chemistry into a modern experimental science. His former laboratory is now the Liebig Museum. Yet Giessen is more than an academic centre. The Lahn runs through the city, separating districts while linking them with riverside paths and green places to pause. The Botanical Garden, established in 1609, is among Germany’s oldest and still occupies its original site. Contemporary curiosity finds a playful home at Mathematikum, an interactive mathematics museum where visitors can explore ideas through hands-on exhibits rather than formulas alone. The historic centre adds another layer, with surviving church architecture, university buildings and a theatre whose origins reflect the city’s civic pride. Giessen offers a distinctive mix of long scholarly tradition, accessible science, student energy and the gentle landscape of the Lahn valley—an inviting destination for visitors who enjoy discovering how a city thinks as well as how it looks.',
    factLabel: 'Did you know?', fact: 'Giessen’s Botanical Garden was founded in 1609 and remains on its original site today.',
    support: 'Explore the historic centre, museums, university landmarks and riverside places on the Europe Explorer map.',
    cta: 'Explore on the map', back: 'Back to Europe Explorer',
    imageAlt: 'Gothic tower of the former town church in Giessen'
  },
  es: {
    locale: 'es_ES', title: 'Gießen – ciudad universitaria junto al Lahn, ciencia y espacios verdes | Europe Explorer',
    description: 'Descubre Gießen, en Hesse: su universidad de 1607, el museo interactivo Mathematikum, el centro histórico y el valle del Lahn.',
    kicker: 'Una ciudad universitaria donde se encuentran la ciencia, el río y la historia',
    lead: 'Gießen combina un ambiente estudiantil animado, una larga tradición académica y el verde valle del Lahn. Invita a descubrir ciencia, cultura y rincones tranquilos entre el centro y el río.',
    storyTitle: 'Una ciudad que convierte la ciencia en descubrimiento',
    story: 'El carácter actual de Gießen está estrechamente ligado a su universidad, fundada en 1607. Nació en una época de divisiones religiosas en Hesse, cuando una institución luterana encontró aquí una nueva sede después de que Marburgo adoptara el calvinismo. Más de dos siglos después, el químico Justus Liebig enseñó e investigó en la ciudad y contribuyó a convertir la química en una ciencia experimental moderna. Su antiguo laboratorio alberga hoy el Museo Liebig. Sin embargo, Gießen no es solo un centro académico. El río Lahn atraviesa la ciudad, separa barrios y al mismo tiempo los conecta mediante senderos verdes y espacios para descansar. El Jardín Botánico, creado en 1609, es uno de los más antiguos de Alemania y permanece en su emplazamiento original. La curiosidad contemporánea encuentra una expresión lúdica en Mathematikum, un museo interactivo donde se exploran conceptos matemáticos con experimentos prácticos. El centro histórico aporta otras capas: arquitectura eclesiástica conservada, edificios universitarios y un teatro que refleja el orgullo cívico local. Gießen reúne tradición intelectual, ciencia accesible, energía estudiantil y el paisaje amable del valle del Lahn; una ciudad que merece descubrirse tanto por sus ideas como por sus calles.',
    factLabel: '¿Sabías que…?', fact: 'El Jardín Botánico de Gießen se fundó en 1609 y continúa en su ubicación original.',
    support: 'Explora en el mapa de Europe Explorer el centro histórico, los museos, los espacios universitarios y la ribera del Lahn.',
    cta: 'Explorar en el mapa', back: 'Volver a Europe Explorer',
    imageAlt: 'Torre gótica de la antigua iglesia municipal de Gießen'
  },
  fr: {
    locale: 'fr_FR', title: 'Gießen – ville universitaire sur la Lahn, sciences et espaces verts | Europe Explorer',
    description: 'Découvrez Gießen en Hesse : son université fondée en 1607, le musée interactif Mathematikum, le centre historique et la vallée de la Lahn.',
    kicker: 'Une ville universitaire où sciences, rivière et histoire se rencontrent',
    lead: 'Gießen associe une atmosphère étudiante animée, une longue tradition universitaire et la vallée verdoyante de la Lahn. On y découvre sciences, culture et coins paisibles entre le centre et la rivière.',
    storyTitle: 'Une ville qui transforme la science en découverte',
    story: 'Le visage actuel de Gießen est étroitement lié à son université, fondée en 1607. Elle naquit dans une période de divisions religieuses en Hesse, lorsqu’une institution luthérienne trouva refuge dans la ville après le passage de Marbourg au calvinisme. Plus de deux siècles plus tard, le chimiste Justus Liebig y enseigna et mena ses recherches, contribuant à faire de la chimie une science expérimentale moderne. Son ancien laboratoire abrite aujourd’hui le musée Liebig. Gießen n’est pourtant pas seulement un centre universitaire. La Lahn traverse la ville, sépare ses quartiers tout en les reliant par des promenades verdoyantes et des lieux de pause. Le jardin botanique, créé en 1609, compte parmi les plus anciens d’Allemagne et se trouve toujours à son emplacement d’origine. La curiosité contemporaine prend une forme ludique au Mathematikum, musée interactif où les visiteurs explorent les idées mathématiques par l’expérience. Le centre historique ajoute d’autres nuances, entre vestiges d’architecture religieuse, bâtiments universitaires et théâtre témoignant de la fierté civique. Gießen réunit tradition intellectuelle, science accessible, énergie étudiante et douceur du paysage de la Lahn : une ville à découvrir autant pour ses idées que pour ses rues.',
    factLabel: 'Le saviez-vous ?', fact: 'Le jardin botanique de Gießen a été fondé en 1609 et se trouve toujours sur son site d’origine.',
    support: 'Explorez sur la carte Europe Explorer le centre historique, les musées, les lieux universitaires et les rives de la Lahn.',
    cta: 'Explorer sur la carte', back: 'Retour à Europe Explorer',
    imageAlt: 'Tour gothique de l’ancienne église municipale de Gießen'
  },
  it: {
    locale: 'it_IT', title: 'Gießen – città universitaria sulla Lahn, scienza e spazi verdi | Europe Explorer',
    description: 'Scopri Gießen in Assia: l’università del 1607, il museo interattivo Mathematikum, il centro storico e la valle della Lahn.',
    kicker: 'Una città universitaria dove scienza, fiume e storia si incontrano',
    lead: 'Gießen unisce una vivace atmosfera studentesca, una lunga tradizione accademica e la verde valle della Lahn. Invita a scoprire scienza, cultura e angoli tranquilli tra il centro e il fiume.',
    storyTitle: 'Una città che rende la scienza una scoperta quotidiana',
    story: 'Il carattere contemporaneo di Gießen è legato alla sua università, fondata nel 1607. Nacque in un periodo di divisioni religiose in Assia, quando un istituto luterano trovò qui una nuova sede dopo che Marburgo era diventata calvinista. Più di due secoli dopo, il chimico Justus Liebig insegnò e svolse ricerche in città, contribuendo a trasformare la chimica in una moderna scienza sperimentale. Il suo antico laboratorio è oggi il Museo Liebig. Gießen, però, non è soltanto un centro accademico. La Lahn attraversa la città, divide i quartieri ma li collega anche con sentieri verdi e luoghi dove fermarsi. L’Orto Botanico, fondato nel 1609, è tra i più antichi della Germania e si trova ancora nella sede originaria. La curiosità di oggi trova una forma giocosa nel Mathematikum, museo interattivo dove i visitatori esplorano concetti matematici attraverso esperimenti pratici. Il centro storico aggiunge altre sfumature, tra architetture ecclesiastiche, edifici universitari e un teatro che racconta l’orgoglio civico. Gießen combina tradizione intellettuale, scienza accessibile, vitalità studentesca e il paesaggio dolce della valle della Lahn: una città da conoscere per le sue idee quanto per le sue strade.',
    factLabel: 'Lo sapevi?', fact: 'L’Orto Botanico di Gießen fu fondato nel 1609 e si trova ancora nella sua sede originaria.',
    support: 'Esplora sulla mappa Europe Explorer il centro storico, i musei, i luoghi universitari e le rive della Lahn.',
    cta: 'Esplora sulla mappa', back: 'Torna a Europe Explorer',
    imageAlt: 'Torre gotica dell’antica chiesa cittadina di Gießen'
  },
  nl: {
    locale: 'nl_NL', title: 'Gießen – universiteitsstad aan de Lahn, wetenschap en groen | Europe Explorer',
    description: 'Ontdek Gießen in Hessen: de universiteit uit 1607, het interactieve Mathematikum, het historische centrum en de groene Lahndal.',
    kicker: 'Een universiteitsstad waar wetenschap, rivier en geschiedenis samenkomen',
    lead: 'Gießen combineert een levendige studentensfeer, eeuwenoude academische traditie en het groene Lahndal. De stad nodigt uit tot ontdekkingen op het gebied van wetenschap, cultuur en rustige plekjes tussen centrum en rivier.',
    storyTitle: 'Een stad die wetenschap tot ontdekking maakt',
    story: 'Het huidige karakter van Gießen is nauw verbonden met de universiteit, die in 1607 werd opgericht. Ze ontstond in een periode van religieuze verdeeldheid in Hessen, toen een lutherse instelling hier een nieuwe plek kreeg nadat Marburg calvinistisch was geworden. Ruim twee eeuwen later werkte chemicus Justus Liebig in de stad en hielp hij de chemie ontwikkelen tot een moderne experimentele wetenschap. Zijn voormalige laboratorium is nu het Liebig Museum. Gießen is echter meer dan een academisch centrum. De Lahn stroomt door de stad, scheidt wijken en verbindt ze tegelijk met groene wandelpaden en plekken om even stil te staan. De Botanische Tuin, gesticht in 1609, behoort tot de oudste van Duitsland en ligt nog altijd op de oorspronkelijke locatie. De nieuwsgierigheid van nu krijgt een speelse vorm in Mathematikum, een interactief museum waar bezoekers wiskundige ideeën met proefjes ontdekken. Het historische centrum voegt eigen accenten toe met kerkelijke architectuur, universiteitsgebouwen en een theater dat de burgerlijke trots weerspiegelt. Gießen brengt intellectuele traditie, toegankelijke wetenschap, studentenenergie en het zachte landschap van het Lahndal samen: een stad die je zowel om haar ideeën als om haar straten leert kennen.',
    factLabel: 'Wist je dat?', fact: 'De Botanische Tuin van Gießen werd in 1609 gesticht en ligt nog steeds op de oorspronkelijke plek.',
    support: 'Ontdek op de Europe Explorer-kaart het historische centrum, musea, universiteitslocaties en de oevers van de Lahn.',
    cta: 'Verken op de kaart', back: 'Terug naar Europe Explorer',
    imageAlt: 'Gotische toren van de voormalige stadskerk in Gießen'
  }
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'DE', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}
export async function onRequestGet({ params, env }) {
  const lang = SUPPORTED.includes(String(params.lang || '').toLowerCase()) ? String(params.lang).toLowerCase() : null
  if (!lang) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Gießen', alternateName: ['Giessen'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Hesse, Germany' }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: lang === 'cs' ? 'Německo' : lang === 'de' ? 'Deutschland' : lang === 'en' ? 'Germany' : lang === 'es' ? 'Alemania' : lang === 'fr' ? 'Allemagne' : lang === 'it' ? 'Germania' : 'Duitsland', item: SITE + '/' + lang + '/places/germany' },
      { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + '/places/germany/hessen' },
      { '@type': 'ListItem', position: 3, name: 'Gießen', item: canonical }
    ]}
  ]
  const relatedHtml = await fetch(new URL('/data/geography/relations/de-giessen.json', SITE)).then(r => r.ok ? r.json() : null).then(data => data ? renderRelated(data, lang) : '')
  function renderRelated(data, lang) {
    return '<section class="related"><h2>' + (lang === 'cs' ? 'Pokračujte v objevování Evropy' : lang === 'de' ? 'Europa weiter entdecken' : lang === 'en' ? 'Keep discovering Europe' : lang === 'es' ? 'Sigue descubriendo Europa' : lang === 'fr' ? 'Continuez à découvrir l’Europe' : lang === 'it' ? 'Continua a scoprire l’Europa' : 'Ontdek verder in Europa') + '</h2><div class="cards">' + (data.destinations || []).map(d => '<a class="card" href="/' + lang + '/places/' + escapeHtml(d.countrySlug) + '/' + escapeHtml(d.slug) + '"><span>' + escapeHtml(d.name[lang] || d.name.en || d.name) + '</span></a>').join('') + '</div></section>'
  }
  const html = `<!doctype html><html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1500px;margin:auto;padding:0 24px}.topbar{display:flex;align-items:center;justify-content:space-between;padding:22px 0;border-bottom:1px solid #293849}.brand{font:800 22px Manrope,sans-serif;color:#f2b544;text-decoration:none;letter-spacing:-.04em}.nav{display:flex;gap:8px;flex-wrap:wrap}.nav a{color:#b8c5d2;text-decoration:none;padding:7px 9px;font:500 12px 'DM Mono',monospace}.nav a.active{color:#f2b544}.crumb{font:12px 'DM Mono',monospace;color:#93a5b8;margin:26px 0 18px}.crumb a{color:#f2b544;text-decoration:none}.hero{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:40px;align-items:center;padding:16px 0 36px}.eyebrow{font:12px 'DM Mono',monospace;color:#f2b544;text-transform:uppercase;letter-spacing:.1em}.kicker{font:600 16px Manrope,sans-serif;color:#b8c5d2;margin:14px 0}.hero h1{font:800 clamp(38px,6vw,72px)/1.02 Manrope,sans-serif;letter-spacing:-.055em;margin:10px 0 18px}.lead{font-size:18px;line-height:1.6;color:#d4dde6;max-width:680px}.support{font-size:14px;line-height:1.6;color:#9eafc0;margin:20px 0}.cta{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:14px 22px;border-radius:8px;background:#f2b544;color:#172434;font-weight:700;text-decoration:none}.photo{width:100%;height:auto;display:block;border-radius:12px;border:1px solid #344456}.story{max-width:850px;padding:34px 0 48px;border-top:1px solid #293849}.story h2,.related h2{font:700 28px Manrope,sans-serif;color:#f2b544}.story p{font-size:17px;line-height:1.8;color:#d4dde6}.fact{margin:24px 0;padding:20px 24px;border-left:3px solid #f2b544;background:#17283a}.fact h3{margin:0 0 8px;color:#f2b544;font:600 14px 'DM Mono',monospace}.fact p{margin:0;color:#d4dde6;line-height:1.65}.related{padding:30px 0 60px;border-top:1px solid #293849}.cards{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.card{padding:18px;border:1px solid #344456;border-radius:8px;color:#e9edf0;text-decoration:none;background:#17283a}.footer{border-top:1px solid #293849;padding:24px 0;color:#8294a8;font-size:12px}.footer a{color:#f2b544}@media(max-width:800px){.hero{grid-template-columns:1fr;gap:24px;padding-top:0}.hero h1{font-size:42px}.lead{font-size:16px}.photo{order:2}.cards{grid-template-columns:repeat(2,minmax(0,1fr))}.topbar{align-items:flex-start;gap:12px;flex-direction:column}.shell{padding:0 18px}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/">EUROPE EXPLORER</a><nav class="nav" aria-label="Language">${languageLinks}</nav></header>
<nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/germany">${escapeHtml(jsonLd[1].itemListElement[0].name)}</a> / <a href="/${lang}/places/germany/hessen">${escapeHtml(REGION[lang])}</a> / Gießen</nav>
<main><section class="hero"><div><div class="eyebrow">${escapeHtml(jsonLd[1].itemListElement[0].name)} · ${escapeHtml(REGION[lang])}</div><p class="kicker">${escapeHtml(t.kicker)}</p><h1>Gießen</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} ↗</a></div><img class="photo" src="${PHOTO.src}" alt="${escapeHtml(t.imageAlt)}" width="1704" height="2272" fetchpriority="high"></section>
<section class="story"><h2>${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><aside class="fact"><h3>${escapeHtml(t.factLabel)}</h3><p>${escapeHtml(t.fact)}</p></aside></section>${relatedHtml}</main>
<footer class="footer">Europe Explorer · <a href="/">${escapeHtml(t.back)}</a> · <a href="${PHOTO.filePage}">Photo: ${escapeHtml(PHOTO.author)}</a> · <a href="${PHOTO.licenseUrl}">${escapeHtml(PHOTO.license)}</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300' } })
}
