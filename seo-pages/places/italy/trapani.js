import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'
const SITE = 'https://europe-explorer.org'
const SLUG = '/places/italy/trapani'
const CENTER = { lat: '38.0176', lon: '12.5360', zoom: '16' }
const PHOTO = { src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Trapani%20salt%20pans%20windmills.jpg?width=1600', filePage: 'https://commons.wikimedia.org/wiki/Category:Salt_pans_of_Trapani', author: 'Wikimedia Commons contributors', license: 'See file page for license', licenseUrl: 'https://commons.wikimedia.org/wiki/Category:Salt_pans_of_Trapani' }
const LANGS = {
  "cs": {
    "locale": "cs_IT",
    "eyebrow": "ITÁLIE · SICÍLIE",
    "title": "Trapani – přístav, historické centrum a solné pláně | Europe Explorer",
    "description": "Objevte Trapani na západě Sicílie: historické uličky, přístav, solné pláně a ostrovy Egadi.",
    "kicker": "Trapani – sicilské město mezi mořem a solnými pláněmi",
    "lead": "Trapani leží na západním cípu Sicílie, kde se staré město protahuje do moře a přístav otevírá cestu k ostrovům Egadi. Barokní kostely, úzké uličky a bílé solné větrné mlýny dávají okolní krajině osobitý charakter.",
    "storyTitle": "Přístavní město na západním cípu Sicílie",
    "hook": "Trapani se rozkládá na nízkém výběžku západní Sicílie, který z historického centra vytváří téměř poloostrov obklopený mořem. Staré ulice vedou ke kostelům, palácům a přístavním promenádám, zatímco městský život se přirozeně obrací k vodě. V centru zaujme Corso Vittorio Emanuele, katedrála San Lorenzo a kostel Sant’Agostino s charakteristickou fasádou. Na okraji města začínají solné pláně, kde mělké nádrže, bílé hromady soli a větrné mlýny vytvářejí výraznou krajinu, zejména při západu slunce. Trapani je také důležitým východiskem k ostrovům Egadi a k historickému Erice na kopci nad pobřežím. Místní kuchyně spojuje sicilské chutě s rybářskou tradicí a kuskus s rybou připomíná dlouhé středomořské kontakty. Město nabízí příjemnou kombinaci kompaktního historického centra, mořských výhledů a výletů do okolí.",
    "factLabel": "Věděli jste?",
    "fact": "Trapani’s salt pans have shaped the western Sicilian coast for centuries; their shallow basins and windmills are especially vivid in the evening light.",
    "support": "Prozkoumejte v mapě Europe Explorer historické centrum, přístav, solné pláně a okolí Trapani.",
    "cta": "Prozkoumat město na mapě",
    "back": "Zpět na Europe Explorer",
    "tag": "MAPA OBJEVŮ",
    "tagline": "Místa, příběhy a nečekané objevy",
    "imageAlt": "Historické centrum Trapani, přístav a solné pláně na západě Sicílie"
  },
  "de": {
    "locale": "de_IT",
    "eyebrow": "ITALIEN · SIZILIEN",
    "title": "Trapani – Hafenstadt, Altstadt und Salinen | Europe Explorer",
    "description": "Entdecken Sie Trapani im Westen Siziliens: historische Gassen, Hafen, Salinen und die Ägadischen Inseln.",
    "kicker": "Trapani – Siziliens Stadt zwischen Meer und Salinen",
    "lead": "Trapani liegt an der Westspitze Siziliens, wo die Altstadt ins Meer hinausragt und der Hafen den Weg zu den Ägadischen Inseln öffnet. Barocke Kirchen, schmale Gassen und weiße Salzmühlen prägen die Umgebung.",
    "storyTitle": "Hafenstadt an Siziliens Westspitze",
    "hook": "Trapani liegt auf einer niedrigen Landzunge im Westen Siziliens, sodass die historische Altstadt fast wie eine Halbinsel vom Meer umgeben ist. Die alten Straßen führen zu Kirchen, Palästen und Hafenpromenaden, während sich das Stadtleben ganz natürlich zum Wasser orientiert. Sehenswert sind der Corso Vittorio Emanuele, die Kathedrale San Lorenzo und die Kirche Sant’Agostino mit ihrer markanten Fassade. Am Stadtrand beginnen die Salinen: flache Becken, weiße Salzberge und Windmühlen formen eine besondere Landschaft, die besonders bei Sonnenuntergang eindrucksvoll ist. Trapani ist außerdem ein wichtiger Ausgangspunkt zu den Ägadischen Inseln und zum historischen Erice auf dem Hügel über der Küste. Die lokale Küche verbindet sizilianische Aromen mit der Fischereitradition; Fischcouscous erinnert an die langen mediterranen Verbindungen. Die Stadt vereint eine kompakte Altstadt, Meerblicke und Ausflüge in die Umgebung.",
    "factLabel": "Wussten Sie schon?",
    "fact": "Die Salinen von Trapani prägen die Westküste Siziliens seit Jahrhunderten; ihre flachen Becken und Windmühlen wirken besonders im Abendlicht.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte Altstadt, Hafen, Salinen und die Umgebung von Trapani.",
    "cta": "Stadt auf der Karte erkunden",
    "back": "Zurück zu Europe Explorer",
    "tag": "ENTDECKUNGSKARTE",
    "tagline": "Orte, Geschichten und unerwartete Entdeckungen",
    "imageAlt": "Altstadt von Trapani, Hafen und Salinen im Westen Siziliens"
  },
  "en": {
    "locale": "en_IT",
    "eyebrow": "ITALY · SICILY",
    "title": "Trapani – harbour town, old streets and salt pans | Europe Explorer",
    "description": "Explore Trapani in western Sicily: historic lanes, its harbour, salt pans and the nearby Egadi Islands.",
    "kicker": "Trapani – a Sicilian town between sea and salt pans",
    "lead": "Trapani sits on Sicily’s western tip, where the old town reaches into the sea and the harbour opens a route to the Egadi Islands. Baroque churches, narrow lanes and white salt windmills give the surrounding landscape its distinctive character.",
    "storyTitle": "A harbour town on Sicily’s western edge",
    "hook": "Trapani occupies a low promontory on Sicily’s western coast, making its historic centre feel almost like a peninsula surrounded by water. Old streets lead to churches, palaces and waterfront promenades, while daily life naturally turns toward the sea. Highlights include Corso Vittorio Emanuele, the Cathedral of San Lorenzo and Sant’Agostino church with its distinctive façade. Beyond the town, salt pans begin to spread across the coast: shallow ponds, bright salt mounds and windmills create a striking landscape, especially at sunset. Trapani is also a key departure point for the Egadi Islands and for historic Erice, perched on a hill above the shore. Local cuisine blends Sicilian flavours with fishing traditions, while fish couscous reflects the area’s long Mediterranean connections. The city offers a pleasing mix of compact historic streets, sea views and excursions nearby.",
    "factLabel": "Did you know?",
    "fact": "Trapani’s salt pans have shaped Sicily’s western coast for centuries, with shallow basins and windmills glowing in the evening light.",
    "support": "Explore Trapani’s old town, harbour, salt pans and nearby sights on the Europe Explorer map.",
    "cta": "Explore the city on the map",
    "back": "Back to Europe Explorer",
    "tag": "DISCOVERY MAP",
    "tagline": "Places, stories and unexpected discoveries",
    "imageAlt": "Trapani old town, harbour and salt pans in western Sicily"
  },
  "es": {
    "locale": "es_IT",
    "eyebrow": "ITALIA · SICILIA",
    "title": "Trapani – puerto, casco histórico y salinas | Europe Explorer",
    "description": "Descubre Trapani, en el oeste de Sicilia: calles históricas, puerto, salinas e islas Egadi.",
    "kicker": "Trapani – una ciudad siciliana entre el mar y las salinas",
    "lead": "Trapani se encuentra en el extremo occidental de Sicilia, donde el casco antiguo se adentra en el mar y el puerto abre la ruta hacia las islas Egadi. Iglesias barrocas, callejuelas y molinos blancos de sal caracterizan el paisaje.",
    "storyTitle": "Ciudad portuaria en el extremo occidental de Sicilia",
    "hook": "Trapani ocupa una pequeña península en la costa occidental de Sicilia, de modo que su centro histórico parece casi rodeado por el mar. Las calles antiguas conducen a iglesias, palacios y paseos portuarios, mientras la vida cotidiana se orienta naturalmente hacia el agua. Destacan Corso Vittorio Emanuele, la catedral de San Lorenzo y la iglesia de Sant’Agostino, con su fachada característica. A las afueras comienzan las salinas: estanques poco profundos, montones blancos de sal y molinos forman un paisaje singular, especialmente al atardecer. Trapani también es un punto de partida importante hacia las islas Egadi y la histórica Erice, situada en una colina sobre la costa. La cocina local combina sabores sicilianos con la tradición pesquera; el cuscús de pescado recuerda los antiguos vínculos mediterráneos. La ciudad reúne un centro histórico compacto, vistas al mar y excursiones cercanas.",
    "factLabel": "¿Sabías que?",
    "fact": "Las salinas de Trapani han marcado la costa occidental de Sicilia durante siglos; sus estanques y molinos destacan especialmente con la luz del atardecer.",
    "support": "Explora en el mapa de Europe Explorer el casco antiguo, el puerto, las salinas y los alrededores de Trapani.",
    "cta": "Explorar la ciudad en el mapa",
    "back": "Volver a Europe Explorer",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "tagline": "Lugares, historias y descubrimientos inesperados",
    "imageAlt": "Casco antiguo de Trapani, puerto y salinas en el oeste de Sicilia"
  },
  "fr": {
    "locale": "fr_IT",
    "eyebrow": "ITALIE · SICILE",
    "title": "Trapani – port, vieille ville et salines | Europe Explorer",
    "description": "Découvrez Trapani, à l’ouest de la Sicile : ruelles historiques, port, salines et îles Égades.",
    "kicker": "Trapani – une ville sicilienne entre mer et salines",
    "lead": "Trapani se trouve à la pointe occidentale de la Sicile, là où la vieille ville s’avance dans la mer et où le port ouvre la route des îles Égades. Églises baroques, ruelles étroites et moulins à sel blancs marquent le paysage.",
    "storyTitle": "Ville portuaire à la pointe occidentale de la Sicile",
    "hook": "Trapani occupe un promontoire bas sur la côte occidentale de la Sicile, donnant à son centre historique l’impression d’une presqu’île entourée d’eau. Les rues anciennes conduisent aux églises, aux palais et aux promenades du port, tandis que la vie locale se tourne naturellement vers la mer. On remarque le Corso Vittorio Emanuele, la cathédrale San Lorenzo et l’église Sant’Agostino à la façade singulière. Aux abords de la ville s’étendent les salines : bassins peu profonds, monticules de sel blanc et moulins composent un paysage saisissant, surtout au coucher du soleil. Trapani est aussi un point de départ majeur vers les îles Égades et Erice, cité historique perchée sur la colline au-dessus du littoral. La cuisine locale associe les saveurs siciliennes à la tradition de la pêche ; le couscous de poisson évoque les échanges méditerranéens de longue date. La ville mêle centre ancien compact, vues marines et excursions alentour.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les salines de Trapani façonnent la côte occidentale de la Sicile depuis des siècles ; leurs bassins et moulins sont particulièrement beaux au crépuscule.",
    "support": "Explorez sur la carte Europe Explorer la vieille ville, le port, les salines et les environs de Trapani.",
    "cta": "Explorer la ville sur la carte",
    "back": "Retour à Europe Explorer",
    "tag": "CARTE DE DÉCOUVERTE",
    "tagline": "Lieux, histoires et découvertes inattendues",
    "imageAlt": "Vieille ville de Trapani, port et salines dans l’ouest de la Sicile"
  },
  "it": {
    "locale": "it_IT",
    "eyebrow": "ITALIA · SICILIA",
    "title": "Trapani – porto, centro storico e saline | Europe Explorer",
    "description": "Scopri Trapani nella Sicilia occidentale: vicoli storici, porto, saline e isole Egadi.",
    "kicker": "Trapani – città siciliana tra mare e saline",
    "lead": "Trapani si trova all’estremità occidentale della Sicilia, dove il centro storico si protende sul mare e il porto apre la rotta verso le isole Egadi. Chiese barocche, vicoli stretti e mulini bianchi delle saline caratterizzano il paesaggio.",
    "storyTitle": "Città portuale all’estremità occidentale della Sicilia",
    "hook": "Trapani sorge su un basso promontorio della costa occidentale siciliana, dando al centro storico l’aspetto di una penisola quasi circondata dal mare. Le strade antiche conducono a chiese, palazzi e passeggiate sul porto, mentre la vita cittadina si rivolge naturalmente all’acqua. Da vedere il Corso Vittorio Emanuele, la Cattedrale di San Lorenzo e la chiesa di Sant’Agostino con la sua facciata caratteristica. Fuori città si estendono le saline: vasche poco profonde, cumuli bianchi di sale e mulini creano un paesaggio suggestivo, soprattutto al tramonto. Trapani è anche un importante punto di partenza per le isole Egadi e per la storica Erice, arroccata sulla collina sopra la costa. La cucina locale unisce sapori siciliani e tradizione marinara; il cous cous di pesce richiama i lunghi scambi mediterranei. La città offre un centro storico raccolto, panorami sul mare e gite nei dintorni.",
    "factLabel": "Lo sapevi?",
    "fact": "Le saline di Trapani caratterizzano la costa occidentale siciliana da secoli; vasche e mulini sono particolarmente suggestivi nella luce serale.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico, il porto, le saline e i dintorni di Trapani.",
    "cta": "Esplora la città sulla mappa",
    "back": "Torna a Europe Explorer",
    "tag": "MAPPA DELLE SCOPERTE",
    "tagline": "Luoghi, storie e scoperte inattese",
    "imageAlt": "Centro storico di Trapani, porto e saline nella Sicilia occidentale"
  },
  "nl": {
    "locale": "nl_IT",
    "eyebrow": "ITALIË · SICILIË",
    "title": "Trapani – havenstad, oude centrum en zoutpannen | Europe Explorer",
    "description": "Ontdek Trapani in westelijk Sicilië: historische straatjes, haven, zoutpannen en de Egadische eilanden.",
    "kicker": "Trapani – Siciliaanse stad tussen zee en zoutpannen",
    "lead": "Trapani ligt op de westpunt van Sicilië, waar de oude stad de zee in steekt en de haven de route naar de Egadische eilanden opent. Barokke kerken, smalle straatjes en witte zoutmolens geven het landschap een eigen karakter.",
    "storyTitle": "Havenstad op de westpunt van Sicilië",
    "hook": "Trapani ligt op een lage landtong aan de westkust van Sicilië, waardoor het historische centrum bijna als een schiereiland door zee wordt omringd. Oude straten leiden naar kerken, paleizen en wandelpromenades langs de haven, terwijl het stadsleven zich vanzelf op het water richt. Bezienswaardig zijn Corso Vittorio Emanuele, de kathedraal San Lorenzo en de kerk Sant’Agostino met haar karakteristieke gevel. Buiten de stad liggen de zoutpannen: ondiepe bassins, witte zoutbergen en molens vormen een opvallend landschap, vooral bij zonsondergang. Trapani is bovendien een belangrijk vertrekpunt naar de Egadische eilanden en het historische Erice, hoog op de heuvel boven de kust. De lokale keuken combineert Siciliaanse smaken met de visserstraditie; viscouscous herinnert aan de lange mediterrane contacten. De stad biedt een compact historisch centrum, zeezichten en uitstapjes in de omgeving.",
    "factLabel": "Wist je dat?",
    "fact": "De zoutpannen van Trapani bepalen al eeuwen het westen van Sicilië; de bassins en molens zijn vooral bij avondlicht bijzonder fraai.",
    "support": "Verken op de Europe Explorer-kaart de oude stad, haven, zoutpannen en omgeving van Trapani.",
    "cta": "Ontdek de stad op de kaart",
    "back": "Terug naar Europe Explorer",
    "tag": "ONTDEKKINGSKAART",
    "tagline": "Plekken, verhalen en onverwachte ontdekkingen",
    "imageAlt": "Oude stad Trapani, haven en zoutpannen in westelijk Sicilië"
  }
}

const SUPPORTED = Object.keys(LANGS)

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function trapaniBreadcrumb(lang) {
  const region = lang === 'cs' ? 'Sicílie' : lang === 'de' ? 'Sizilien' : lang === 'en' ? 'Sicily' : lang === 'es' ? 'Sicilia' : lang === 'fr' ? 'Sicile' : lang === 'it' ? 'Sicilia' : 'Sicilië'
  return '<a href="/">Europe Explorer</a> / <a href="/places/italy/sicilia">' + region + '</a> / <span aria-current="page">Trapani</span>'
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'IT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = SUPPORTED.includes(String(params.lang || '').toLowerCase()) ? String(params.lang).toLowerCase() : null
  if (!lang) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const eyebrowParts = t.eyebrow.split(' · ')
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Trapani', alternateName: ['Trapani, Sicily', 'Trapani, Italy'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Sicily' }, description: t.description, url: canonical },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: eyebrowParts[0], item: SITE + '/' + lang + '/places/italy' },
        { '@type': 'ListItem', position: 2, name: eyebrowParts[1], item: SITE + '/' + lang + '/places/italy/sicilia' },
        { '@type': 'ListItem', position: 3, name: 'Trapani', item: canonical }
      ]
    }
  ]
  const relatedHtml = await destinationDiscoveryHtml(lang, 'it-trapani')
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><div class="crumb">${'<a href="/">Europe Explorer</a> / <a href="/places/italy/sicilia">' + (lang==='cs'?'Sicílie':lang==='de'?'Sizilien':lang==='en'?'Sicily':lang==='es'?'Sicilia':lang==='fr'?'Sicile':lang==='it'?'Sicilia':'Sicilië') + '</a> / <span aria-current="page">Trapani</span>'}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Trapani</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="960" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.hook)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${relatedHtml}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}