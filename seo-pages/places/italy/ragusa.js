import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'
const SITE = 'https://europe-explorer.org'
const SLUG = '/places/italy/ragusa'
const CENTER = { lat: '36.9261', lon: '14.7367', zoom: '16' }
const LANGS = {
  "cs": {
    "locale": "cs_IT",
    "title": "Ragusa – římská vila Casale UNESCO a mozaiky Sicílie | Europe Explorer",
    "description": "Objevte Ragusa na Sicílii: římskou vilu Casale s mozaikami UNESCO, středověké uličky, barokní katedrálu i Palio dei Normanni.",
    "eyebrow": "ITÁLIE · SICÍLIE",
    "kicker": "Ragusa – sicilské město, kde antika vypráví v mozaikách",
    "lead": "Ve vnitrozemí Sicílie se Ragusa zvedá nad zelenými kopci a středověkými uličkami. Nedaleko města ukrývá římská vila Casale jedinečný obraz života pozdní antiky v tisících barevných mozaik.",
    "hook": "Ragusa se po zemětřesení roku 1693 proměnila v jeden z nejpůsobivějších obrazů sicilského baroka. Město se rozvíjelo ve dvou částech: nové Ragusa Superiore na výšině a starší Ragusa Ibla, která se vine údolím pod ní. Schodiště, uličky a vyhlídky obě části propojují a otevírají pohledy na hustou zástavbu, kostelní kupole i okolní krajinu. Ibla je součástí památky UNESCO „Pozdně barokní města Val di Noto“, zapsané roku 2002. Jejím symbolem je katedrála sv. Jiří, kterou navrhl architekt Rosario Gagliardi a jejíž monumentální průčelí dominuje náměstí Piazza Duomo. Vedle ní město ukazuje barokní kostely, paláce a zdobené balkony, například Palazzo Cosentini. Ragusa není jen souborem památek: její kouzlo spočívá v kontrastu horního města a Ibly, členitém terénu a architektuře přizpůsobené sicilským kopcům. Město zve k pomalému objevování.",
    "factLabel": "Věděli jste?",
    "fact": "Mozaiky vily Casale pokrývají přibližně 3 500 m²; areál UNESCO byl zapsán v roce 1997.",
    "support": "Na mapě Europe Exploreru prozkoumejte římskou vilu, historické centrum, katedrálu i další místa v okolí Ragusa.",
    "cta": "Prozkoumat město na mapě",
    "back": "Zpět na Europe Explorer",
    "tag": "MAPA OBJEVŮ",
    "tagline": "Místa, příběhy a nečekané objevy",
    "imageAlt": "Barevné antické podlahové mozaiky ve Villa Romana del Casale u Ragusa"
  },
  "de": {
    "locale": "de_IT",
    "title": "Ragusa – UNESCO-Römervilla Casale und antike Mosaike | Europe Explorer",
    "description": "Entdecken Sie Ragusa auf Sizilien: die UNESCO-Villa Romana del Casale mit Mosaiken, mittelalterliche Gassen, Barockdom und Palio dei Normanni.",
    "eyebrow": "ITALIEN · SIZILIEN",
    "kicker": "Ragusa – Siziliens Stadt, in der die Antike in Mosaiken erzählt",
    "lead": "Im sizilianischen Inselinneren erhebt sich Ragusa über grünen Hügeln und mittelalterlichen Gassen. Gleich außerhalb bewahrt die römische Villa Casale in farbenprächtigen Mosaiken ein außergewöhnliches Bild des spätantiken Lebens.",
    "hook": "Nach dem Erdbeben von 1693 wurde Ragusa zu einem eindrucksvollen Schauplatz des sizilianischen Barock. Die Stadt entwickelte sich in zwei Teilen: Ragusa Superiore auf der Höhe und das ältere Ragusa Ibla, das sich durch das Tal darunter zieht. Treppen, Gassen und Aussichtspunkte verbinden beide Bereiche und eröffnen Blicke auf dicht gebaute Viertel, Kirchenkuppeln und die umliegende Landschaft. Ibla gehört zum UNESCO-Welterbe „Spätbarocke Städte des Val di Noto“, das 2002 aufgenommen wurde. Ein markantes Wahrzeichen ist der Dom San Giorgio, entworfen vom Architekten Rosario Gagliardi; seine monumentale Fassade beherrscht die Piazza Duomo. Daneben zeigt die Stadt weitere Barockkirchen, Paläste und kunstvoll verzierte Balkone, darunter den Palazzo Cosentini. Ragusa ist mehr als eine Sammlung von Sehenswürdigkeiten: Ihr Reiz liegt im Gegensatz zwischen oberer Stadt und Ibla, im steilen Gelände und in der Architektur, die sich den sizilianischen Hügeln anpasst. Die Stadt lädt zum langsamen Entdecken ein.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Mosaike der Villa Casale bedecken rund 3.500 m²; die UNESCO nahm die Anlage 1997 in die Welterbeliste auf.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die römische Villa, Altstadt, Kathedrale und weitere Orte rund um Ragusa.",
    "cta": "Stadt auf der Karte erkunden",
    "back": "Zurück zu Europe Explorer",
    "tag": "ENTDECKUNGSKARTE",
    "tagline": "Orte, Geschichten und unerwartete Entdeckungen",
    "imageAlt": "Farbenprächtige antike Bodenmosaike in der Villa Romana del Casale bei Ragusa"
  },
  "en": {
    "locale": "en_IT",
    "title": "Ragusa – UNESCO Villa Romana del Casale and Roman mosaics | Europe Explorer",
    "description": "Explore Ragusa in Sicily: the UNESCO-listed Villa Romana del Casale and its mosaics, medieval lanes, Baroque cathedral and Palio dei Normanni.",
    "eyebrow": "ITALY · SICILY",
    "kicker": "Ragusa – a Sicilian town where mosaics bring antiquity to life",
    "lead": "In Sicily’s inland hills, Ragusa rises above green slopes and medieval lanes. Just beyond town, the Roman Villa del Casale preserves an extraordinary portrait of late-antique life in vivid floor mosaics.",
    "hook": "After the earthquake of 1693, Ragusa became one of Sicily’s most striking expressions of Baroque town planning. The city grew in two parts: newer Ragusa Superiore on the plateau and older Ragusa Ibla, winding through the valley below. Stairways, narrow lanes and viewpoints link the districts, revealing dense rooftops, church domes and the surrounding countryside. Ibla belongs to the UNESCO World Heritage site “Late Baroque Towns of the Val di Noto,” inscribed in 2002. Its defining landmark is the Cathedral of San Giorgio, designed by architect Rosario Gagliardi, whose monumental façade dominates Piazza Duomo. Nearby, Baroque churches, palaces and ornate balconies add layers to the streetscape, including the celebrated Palazzo Cosentini. Ragusa is not simply a collection of monuments: its character comes from the contrast between the upper town and Ibla, the dramatic terrain and architecture that follows the Sicilian hills. Walking between the two, the city’s history unfolds in stone and changing views.",
    "factLabel": "Did you know?",
    "fact": "The Villa del Casale mosaics cover about 3,500 square metres; the site joined the UNESCO World Heritage List in 1997.",
    "support": "Explore the Roman villa, historic centre, cathedral and other nearby places on the Europe Explorer map.",
    "cta": "Explore the town on the map",
    "back": "Back to Europe Explorer",
    "tag": "DISCOVERY MAP",
    "tagline": "Places, stories and unexpected discoveries",
    "imageAlt": "Colourful ancient floor mosaics inside the Villa Romana del Casale near Ragusa"
  },
  "es": {
    "locale": "es_IT",
    "title": "Ragusa – Villa Romana del Casale UNESCO y mosaicos antiguos | Europe Explorer",
    "description": "Descubre Ragusa, en Sicilia: la villa romana del Casale y sus mosaicos UNESCO, callejuelas medievales, catedral barroca y Palio dei Normanni.",
    "eyebrow": "ITALIA · SICILIA",
    "kicker": "Ragusa – una ciudad siciliana donde los mosaicos cuentan la Antigüedad",
    "lead": "En las colinas del interior de Sicilia, Ragusa se alza entre laderas verdes y calles medievales. A las afueras, la villa romana del Casale conserva en sus mosaicos una imagen excepcional de la vida antigua.",
    "hook": "Tras el terremoto de 1693, Ragusa se convirtió en una de las expresiones más notables del barroco siciliano. La ciudad creció en dos partes: Ragusa Superiore, en la meseta, y la antigua Ragusa Ibla, que se despliega por el valle inferior. Escaleras, callejuelas y miradores conectan ambos barrios y ofrecen vistas de tejados compactos, cúpulas y el paisaje circundante. Ibla forma parte del sitio UNESCO «Ciudades del barroco tardío del Val di Noto», inscrito en 2002. Su emblema es la catedral de San Giorgio, diseñada por el arquitecto Rosario Gagliardi, cuya monumental fachada domina la Piazza Duomo. Cerca aparecen otras iglesias barrocas, palacios y balcones ornamentados, como el conocido Palazzo Cosentini. Ragusa no es solo un conjunto de monumentos: su atractivo nace del contraste entre la ciudad alta e Ibla, del relieve escarpado y de una arquitectura que se adapta a las colinas sicilianas. La ciudad invita a descubrirla sin prisa.",
    "factLabel": "¿Sabías que…?",
    "fact": "Los mosaicos de la Villa del Casale cubren unos 3.500 m²; el sitio entró en la lista UNESCO en 1997.",
    "support": "Explora en el mapa de Europe Explorer la villa romana, el centro histórico, la catedral y otros lugares cercanos.",
    "cta": "Explorar la ciudad en el mapa",
    "back": "Volver a Europe Explorer",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "tagline": "Lugares, historias y descubrimientos inesperados",
    "imageAlt": "Mosaicos antiguos de suelo con vivos colores en la Villa Romana del Casale, cerca de Ragusa"
  },
  "fr": {
    "locale": "fr_IT",
    "title": "Ragusa – Villa romaine du Casale UNESCO et mosaïques antiques | Europe Explorer",
    "description": "Découvrez Ragusa en Sicile : la villa romaine du Casale et ses mosaïques UNESCO, les ruelles médiévales, la cathédrale baroque et le Palio dei Normanni.",
    "eyebrow": "ITALIE · SICILE",
    "kicker": "Ragusa – une ville sicilienne où les mosaïques racontent l’Antiquité",
    "lead": "Dans les collines de l’intérieur sicilien, Ragusa domine les pentes verdoyantes et les ruelles médiévales. À proximité, la villa romaine du Casale conserve dans ses mosaïques un portrait remarquable de la vie antique.",
    "hook": "Après le séisme de 1693, Raguse est devenue l’une des expressions les plus remarquables du baroque sicilien. La ville s’est développée en deux parties : Ragusa Superiore sur le plateau et l’ancienne Ragusa Ibla, qui serpente dans la vallée en contrebas. Escaliers, ruelles et belvédères relient les quartiers et dévoilent les toits serrés, les coupoles et les paysages environnants. Ibla fait partie du site UNESCO « Villes du baroque tardif du Val di Noto », inscrit en 2002. Son emblème est la cathédrale San Giorgio, conçue par l’architecte Rosario Gagliardi, dont la façade monumentale domine la Piazza Duomo. À proximité, églises baroques, palais et balcons ornés enrichissent le décor, notamment le célèbre Palazzo Cosentini. Raguse ne se résume pas à ses monuments : son charme naît du contraste entre la ville haute et Ibla, du relief escarpé et de l’architecture qui épouse les collines siciliennes. Elle invite à prendre le temps de la découvrir.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les mosaïques de la Villa del Casale couvrent environ 3 500 m² ; le site a rejoint la liste UNESCO en 1997.",
    "support": "Explorez sur la carte Europe Explorer la villa romaine, le centre historique, la cathédrale et les environs.",
    "cta": "Explorer la ville sur la carte",
    "back": "Retour à Europe Explorer",
    "tag": "CARTE DE DÉCOUVERTE",
    "tagline": "Lieux, histoires et découvertes inattendues",
    "imageAlt": "Mosaïques antiques colorées dans la Villa Romana del Casale près de Ragusa"
  },
  "it": {
    "locale": "it_IT",
    "title": "Ragusa – Villa Romana del Casale UNESCO e mosaici antichi | Europe Explorer",
    "description": "Scopri Ragusa in Sicilia: la Villa Romana del Casale con i mosaici UNESCO, vicoli medievali, cattedrale barocca e Palio dei Normanni.",
    "eyebrow": "ITALIA · SICILIA",
    "kicker": "Ragusa – la città siciliana dove i mosaici raccontano l’antichità",
    "lead": "Nelle colline dell’entroterra siciliano, Ragusa si affaccia su pendii verdi e vicoli medievali. Poco fuori dal centro, la Villa Romana del Casale conserva nei suoi mosaici un ritratto straordinario della vita tardoantica.",
    "hook": "Dopo il terremoto del 1693, Ragusa divenne una delle espressioni più suggestive del barocco siciliano. La città si sviluppò in due parti: la nuova Ragusa Superiore sull’altopiano e la più antica Ragusa Ibla, che si snoda nella valle sottostante. Scale, vicoli e belvedere collegano i quartieri e aprono scorci su tetti fitti, cupole e paesaggi circostanti. Ibla fa parte del sito UNESCO «Città tardo barocche del Val di Noto», inserito nel 2002. Il suo simbolo è il Duomo di San Giorgio, progettato dall’architetto Rosario Gagliardi, con la monumentale facciata che domina Piazza Duomo. Nei dintorni si incontrano altre chiese barocche, palazzi e balconi decorati, come il celebre Palazzo Cosentini. Ragusa non è soltanto un insieme di monumenti: il suo fascino nasce dal contrasto tra città alta e Ibla, dal terreno scosceso e da un’architettura che segue le colline siciliane. La città invita a scoprirla con calma.",
    "factLabel": "Lo sapevi?",
    "fact": "I mosaici della Villa del Casale coprono circa 3.500 m²; il sito è entrato nella lista UNESCO nel 1997.",
    "support": "Esplora sulla mappa Europe Explorer la villa romana, il centro storico, la cattedrale e i luoghi vicini.",
    "cta": "Esplora la città sulla mappa",
    "back": "Torna a Europe Explorer",
    "tag": "MAPPA DELLE SCOPERTE",
    "tagline": "Luoghi, storie e scoperte inattese",
    "imageAlt": "Mosaici pavimentali antichi e colorati nella Villa Romana del Casale vicino a Ragusa"
  },
  "nl": {
    "locale": "nl_IT",
    "title": "Ragusa – UNESCO-Romeinse villa Casale en antieke mozaïeken | Europe Explorer",
    "description": "Ontdek Ragusa op Sicilië: de UNESCO-villa Romana del Casale met mozaïeken, middeleeuwse straatjes, barokke kathedraal en Palio dei Normanni.",
    "eyebrow": "ITALIË · SICILIË",
    "kicker": "Ragusa – de Siciliaanse stad waar mozaïeken de oudheid vertellen",
    "lead": "In het heuvelachtige binnenland van Sicilië ligt Ragusa boven groene hellingen en middeleeuwse straatjes. Vlak buiten de stad bewaart de Romeinse villa Casale in kleurrijke mozaïeken een uitzonderlijk beeld van het laat-antieke leven.",
    "hook": "Na de aardbeving van 1693 werd Ragusa een van de indrukwekkendste voorbeelden van Siciliaanse barok. De stad groeide in twee delen: het nieuwe Ragusa Superiore op het plateau en het oudere Ragusa Ibla, dat zich door het dal beneden slingert. Trappen, smalle straatjes en uitzichtpunten verbinden de wijken en tonen dicht opeengepakte daken, kerkkoepels en het omliggende landschap. Ibla maakt deel uit van de UNESCO-werelderfgoedlocatie ‘Laatbarokke steden van de Val di Noto’, die in 2002 werd ingeschreven. Het herkenningspunt is de kathedraal San Giorgio, ontworpen door architect Rosario Gagliardi; de monumentale gevel beheerst Piazza Duomo. Ook andere barokke kerken, paleizen en sierlijke balkons bepalen het straatbeeld, waaronder Palazzo Cosentini. Ragusa is meer dan een verzameling monumenten: haar charme komt voort uit het contrast tussen de bovenstad en Ibla, het steile terrein en de architectuur die de Siciliaanse heuvels volgt. De stad nodigt uit om rustig rond te dwalen.",
    "factLabel": "Wist je dat?",
    "fact": "De mozaïeken van Villa del Casale beslaan ongeveer 3.500 m²; de site werd in 1997 UNESCO-werelderfgoed.",
    "support": "Ontdek op de Europe Explorer-kaart de Romeinse villa, het historische centrum, de kathedraal en andere plekken in de omgeving.",
    "cta": "Ontdek de stad op de kaart",
    "back": "Terug naar Europe Explorer",
    "tag": "ONTDEKKINGSKAART",
    "tagline": "Plekken, verhalen en onverwachte ontdekkingen",
    "imageAlt": "Kleurrijke antieke vloermozaïeken in de Villa Romana del Casale bij Ragusa"
  }
}

const PHOTO = {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Ragusa_Ibla_in_Sicily.jpg?width=1280",
  "filePage": "https://commons.wikimedia.org/wiki/File:Ragusa_Ibla_in_Sicily.jpg",
  "author": "Nicolas Chadeville",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
}
const SUPPORTED = Object.keys(LANGS)

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function piazzaArmerinaBreadcrumb(lang) {
  const region = lang === 'cs' ? 'Sicílie' : lang === 'de' ? 'Sizilien' : lang === 'en' ? 'Sicily' : lang === 'es' ? 'Sicilia' : lang === 'fr' ? 'Sicile' : lang === 'it' ? 'Sicilia' : 'Sicilië'
  return '<a href="/">Europe Explorer</a> / <a href="/places/italy/sicilia">' + region + '</a> / <span aria-current="page">Ragusa</span>'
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
    { '@context': 'https://schema.org', '@type': 'City', name: 'Ragusa', alternateName: ['Ragusa, Sicily', 'Ragusa, Enna'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Sicily' }, description: t.description, url: canonical },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: eyebrowParts[0], item: SITE + '/' + lang + '/places/italy' },
        { '@type': 'ListItem', position: 2, name: eyebrowParts[1], item: SITE + '/' + lang + '/places/italy/sicilia' },
        { '@type': 'ListItem', position: 3, name: 'Ragusa', item: canonical }
      ]
    }
  ]
  const relatedHtml = destinationDiscoveryHtml('it-ragusa', lang)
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
<section class="hero"><div class="crumb">${'<a href="/">Europe Explorer</a> / <a href="/places/italy/sicilia">' + (lang==='cs'?'Sicílie':lang==='de'?'Sizilien':lang==='en'?'Sicily':lang==='es'?'Sicilia':lang==='fr'?'Sicile':lang==='it'?'Sicilia':'Sicilië') + '</a> / <span aria-current="page">Ragusa</span>'}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Ragusa</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="960" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.kicker)}</h2><p>${escapeHtml(t.hook)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${relatedHtml}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}