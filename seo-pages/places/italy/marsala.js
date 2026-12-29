import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'
const SITE = 'https://europe-explorer.org'
const SLUG = '/places/italy/marsala'
const CENTER = { lat: '37.7980', lon: '12.4350', zoom: '16' }
const PHOTO = { src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Marsala%20salina%20windmill.jpg?width=1600', filePage: 'https://commons.wikimedia.org/wiki/File:Marsala_salina_windmill.jpg', author: 'Mboesch', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' }
const LANGS = {
  "cs": {
    "locale": "cs_IT",
    "eyebrow": "ITÁLIE · SICÍLIE",
    "title": "Marsala – historické město, víno a západní Sicílie | Europe Explorer",
    "description": "Objevte Marsalu: historické centrum, Porta Garibaldi, vinařskou tradici a lagunu Stagnone.",
    "kicker": "Marsala – sicilské město s příběhem vína a moře",
    "lead": "Na západním pobřeží Sicílie spojuje Marsala historické centrum, slavné fortifikované víno a námořní dějiny. Porta Garibaldi otevírá cestu do města, zatímco nedaleká laguna Stagnone nabízí solné pláně a ostrovy.",
    "storyTitle": "Historické město vína na západě Sicílie",
    "hook": "Marsala leží na západním pobřeží Sicílie, kde se městská historie potkává s lagunou Stagnone a výhledy na Egadské ostrovy. Do historického centra vede Porta Garibaldi, monumentální městská brána zvaná také Porta di Mare, která připomíná někdejší vztah města k přístavu a moři. Ulice kolem Piazza della Repubblica vedou ke kostelům, palácům a katedrále, jejíž počátky sahají do normanského období. Marsalu proslavilo především stejnojmenné fortifikované víno, jehož výroba se rozvinula v 18. století díky středomořským obchodním kontaktům. Za městem se rozprostírá přírodní rezervace laguny Stagnone s mělkou vodou, solnými pánvemi a ostrovem Mozia, kde archeologické nálezy připomínají fénickou minulost. Marsala tak nabízí víc než vinařský příběh: historické uličky, pobřežní krajinu a vrstvy kultur, které formovaly západní Sicílii.",
    "factLabel": "Věděli jste?",
    "fact": "Marsala dala jméno slavnému sicilskému fortifikovanému vínu, jehož mezinárodní obchod se rozvinul v 18. století.",
    "support": "Prozkoumejte v mapě Europe Explorer historické centrum Marsaly, Porta Garibaldi, lagunu Stagnone i okolní památky.",
    "cta": "Prozkoumat město na mapě",
    "back": "Zpět na Europe Explorer",
    "tag": "MAPA OBJEVŮ",
    "tagline": "Místa, příběhy a nečekané objevy",
    "imageAlt": "Porta Garibaldi, historická městská brána v Marsale na Sicílii"
  },
  "de": {
    "locale": "de_IT",
    "eyebrow": "ITALIEN · SIZILIEN",
    "title": "Marsala – Altstadt, Weintradition und Westsizilien | Europe Explorer",
    "description": "Entdecken Sie Marsala mit Altstadt, Porta Garibaldi, berühmtem Marsala-Wein und der Lagune Stagnone.",
    "kicker": "Marsala – Siziliens Stadt zwischen Wein und Meer",
    "lead": "An Siziliens Westküste verbindet Marsala eine historische Altstadt, den berühmten Likörwein und maritime Geschichte. Porta Garibaldi führt ins Zentrum, während die nahe Lagune Stagnone Salinen und Inseln in einer besonderen Küstenlandschaft vereint.",
    "storyTitle": "Historische Weinstadt im Westen Siziliens",
    "hook": "Marsala liegt an der Westküste Siziliens, wo Stadtgeschichte auf die Lagune Stagnone und weite Ausblicke zu den Ägadischen Inseln trifft. Durch die Porta Garibaldi, ein monumentales Stadttor, das auch Porta di Mare genannt wird, gelangt man in die historische Altstadt; es erinnert an die enge Verbindung des Ortes mit Hafen und Meer. Die Straßen rund um die Piazza della Repubblica führen zu Kirchen, Palästen und zur Kathedrale, deren Ursprünge in die normannische Zeit zurückreichen. Berühmt wurde Marsala vor allem durch den gleichnamigen verstärkten Wein, dessen Herstellung sich im 18. Jahrhundert dank mediterraner Handelskontakte entwickelte. Außerhalb der Stadt erstreckt sich das Naturschutzgebiet der Lagune Stagnone mit flachem Wasser, Salinen und der Insel Mozia, wo archäologische Funde an die phönizische Vergangenheit erinnern. Marsala bietet mehr als Wein: historische Gassen, eine besondere Küstenlandschaft und die kulturellen Schichten Westsiziliens.",
    "factLabel": "Wussten Sie schon?",
    "fact": "Marsala gab dem berühmten sizilianischen Likörwein seinen Namen; sein internationaler Handel entwickelte sich im 18. Jahrhundert.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte Marsalas Altstadt, Porta Garibaldi, die Lagune Stagnone und Sehenswürdigkeiten der Umgebung.",
    "cta": "Stadt auf der Karte erkunden",
    "back": "Zurück zu Europe Explorer",
    "tag": "ENTDECKUNGSKARTE",
    "tagline": "Orte, Geschichten und unerwartete Entdeckungen",
    "imageAlt": "Porta Garibaldi, historisches Stadttor in Marsala auf Sizilien"
  },
  "en": {
    "locale": "en_IT",
    "eyebrow": "ITALY · SICILY",
    "title": "Marsala – historic town, wine heritage and western Sicily | Europe Explorer",
    "description": "Explore Marsala: its old town, Porta Garibaldi, famous fortified wine and the Stagnone lagoon.",
    "kicker": "Marsala – a Sicilian town shaped by wine and the sea",
    "lead": "On Sicily’s western coast, Marsala brings together a historic centre, renowned fortified wine and centuries of maritime connections. Porta Garibaldi marks the entrance to town, while nearby Stagnone lagoon reveals salt pans, islands and a distinctive coastal landscape.",
    "storyTitle": "A historic wine town in western Sicily",
    "hook": "Marsala stands on Sicily’s western coast, where the town’s history meets the Stagnone lagoon and views toward the Egadi Islands. The monumental Porta Garibaldi, also known as Porta di Mare, leads into the historic centre and recalls the city’s longstanding relationship with its harbour and the sea. Streets around Piazza della Repubblica open onto churches, palaces and the cathedral, whose origins reach back to the Norman period. Marsala is best known for its namesake fortified wine, production of which expanded in the eighteenth century through Mediterranean trading connections. Beyond the town lies the Stagnone lagoon nature reserve, with shallow waters, salt pans and the island of Mozia, where archaeological remains tell of the area’s Phoenician past. Marsala offers more than a wine story: historic lanes, a remarkable coastal setting and the cultural layers that shaped western Sicily.",
    "factLabel": "Did you know?",
    "fact": "Marsala gave its name to Sicily’s famous fortified wine, whose international trade grew during the 18th century.",
    "support": "Explore Marsala’s old town, Porta Garibaldi, Stagnone lagoon and nearby sights on the Europe Explorer map.",
    "cta": "Explore the city on the map",
    "back": "Back to Europe Explorer",
    "tag": "DISCOVERY MAP",
    "tagline": "Places, stories and unexpected discoveries",
    "imageAlt": "Porta Garibaldi, historic city gate in Marsala, Sicily"
  },
  "es": {
    "locale": "es_IT",
    "eyebrow": "ITALIA · SICILIA",
    "title": "Marsala – casco histórico, vino y Sicilia occidental | Europe Explorer",
    "description": "Descubre Marsala: casco antiguo, Porta Garibaldi, vino fortificado y laguna de Stagnone.",
    "kicker": "Marsala – ciudad siciliana entre el vino y el mar",
    "lead": "En la costa occidental de Sicilia, Marsala reúne un centro histórico, su célebre vino fortificado y una larga historia marítima. Porta Garibaldi da entrada a la ciudad, mientras la laguna de Stagnone ofrece salinas, islas y un paisaje costero singular.",
    "storyTitle": "Ciudad histórica del vino en Sicilia occidental",
    "hook": "Marsala se encuentra en la costa occidental de Sicilia, donde la historia urbana se une a la laguna de Stagnone y a las vistas hacia las islas Egadi. La monumental Porta Garibaldi, llamada también Porta di Mare, conduce al centro histórico y recuerda la relación de la ciudad con el puerto y el mar. Las calles alrededor de Piazza della Repubblica llevan a iglesias, palacios y a la catedral, cuyos orígenes se remontan a la época normanda. Marsala es conocida por el vino fortificado que lleva su nombre y cuya producción creció en el siglo XVIII gracias a los contactos comerciales mediterráneos. Fuera de la ciudad se extiende la reserva natural de la laguna de Stagnone, con aguas poco profundas, salinas y la isla de Mozia, donde los restos arqueológicos evocan el pasado fenicio. Marsala ofrece calles antiguas, un paisaje costero especial y las culturas que dieron forma al oeste de Sicilia.",
    "factLabel": "¿Sabías que?",
    "fact": "Marsala dio nombre al famoso vino fortificado siciliano, cuyo comercio internacional creció durante el siglo XVIII.",
    "support": "Explora en el mapa de Europe Explorer el casco antiguo de Marsala, Porta Garibaldi, la laguna de Stagnone y los lugares cercanos.",
    "cta": "Explorar la ciudad en el mapa",
    "back": "Volver a Europe Explorer",
    "tag": "MAPA DE DESCUBRIMIENTOS",
    "tagline": "Lugares, historias y descubrimientos inesperados",
    "imageAlt": "Porta Garibaldi, puerta histórica de Marsala en Sicilia"
  },
  "fr": {
    "locale": "fr_IT",
    "eyebrow": "ITALIE · SICILE",
    "title": "Marsala – vieille ville, vin et Sicile occidentale | Europe Explorer",
    "description": "Découvrez Marsala : centre historique, Porta Garibaldi, vin fortifié célèbre et lagune de Stagnone.",
    "kicker": "Marsala – une ville sicilienne entre vin et mer",
    "lead": "Sur la côte occidentale de la Sicile, Marsala associe un centre historique, son célèbre vin fortifié et une longue histoire maritime. Porta Garibaldi ouvre la ville, tandis que la lagune de Stagnone dévoile salines, îles et paysages côtiers singuliers.",
    "storyTitle": "Ville historique du vin dans l’ouest de la Sicile",
    "hook": "Marsala se situe sur la côte occidentale de la Sicile, là où l’histoire urbaine rencontre la lagune de Stagnone et les vues vers les îles Égades. La monumentale Porta Garibaldi, également appelée Porta di Mare, mène au centre historique et rappelle les liens anciens de la ville avec son port et la mer. Les rues autour de la Piazza della Repubblica conduisent aux églises, aux palais et à la cathédrale, dont les origines remontent à l’époque normande. Marsala est connue pour le vin fortifié qui porte son nom, dont la production s’est développée au XVIIIe siècle grâce aux échanges méditerranéens. À l’extérieur s’étend la réserve naturelle de la lagune de Stagnone, avec ses eaux peu profondes, ses salines et l’île de Mozia, où les vestiges évoquent le passé phénicien. Marsala offre ruelles anciennes, littoral remarquable et héritages culturels de la Sicile occidentale.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Marsala a donné son nom au célèbre vin fortifié sicilien, dont le commerce international s’est développé au XVIIIe siècle.",
    "support": "Explorez sur la carte Europe Explorer la vieille ville de Marsala, Porta Garibaldi, la lagune de Stagnone et les sites voisins.",
    "cta": "Explorer la ville sur la carte",
    "back": "Retour à Europe Explorer",
    "tag": "CARTE DE DÉCOUVERTE",
    "tagline": "Lieux, histoires et découvertes inattendues",
    "imageAlt": "Porta Garibaldi, porte historique de Marsala en Sicile"
  },
  "it": {
    "locale": "it_IT",
    "eyebrow": "ITALIA · SICILIA",
    "title": "Marsala – centro storico, vino e Sicilia occidentale | Europe Explorer",
    "description": "Scopri Marsala: centro storico, Porta Garibaldi, celebre vino liquoroso e laguna dello Stagnone.",
    "kicker": "Marsala – città siciliana tra vino e mare",
    "lead": "Sulla costa occidentale della Sicilia, Marsala unisce un centro storico, il celebre vino liquoroso e una lunga storia marittima. Porta Garibaldi introduce alla città, mentre la laguna dello Stagnone offre saline, isole e un paesaggio costiero particolare.",
    "storyTitle": "Città storica del vino nella Sicilia occidentale",
    "hook": "Marsala sorge sulla costa occidentale della Sicilia, dove la storia urbana incontra la laguna dello Stagnone e le vedute verso le isole Egadi. La monumentale Porta Garibaldi, chiamata anche Porta di Mare, conduce nel centro storico e ricorda il legame della città con il porto e il mare. Le strade intorno a Piazza della Repubblica portano a chiese, palazzi e alla cattedrale, le cui origini risalgono all’epoca normanna. Marsala è conosciuta per il vino liquoroso che porta il suo nome, la cui produzione si sviluppò nel XVIII secolo grazie ai commerci mediterranei. Fuori città si estende la riserva naturale della laguna dello Stagnone, con acque basse, saline e l’isola di Mozia, dove i reperti raccontano il passato fenicio. Marsala offre vicoli antichi, un paesaggio costiero speciale e le culture che hanno plasmato la Sicilia occidentale.",
    "factLabel": "Lo sapevi?",
    "fact": "Marsala ha dato il nome al celebre vino liquoroso siciliano, il cui commercio internazionale si sviluppò nel XVIII secolo.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico di Marsala, Porta Garibaldi, la laguna dello Stagnone e i luoghi vicini.",
    "cta": "Esplora la città sulla mappa",
    "back": "Torna a Europe Explorer",
    "tag": "MAPPA DELLE SCOPERTE",
    "tagline": "Luoghi, storie e scoperte inattese",
    "imageAlt": "Porta Garibaldi, storica porta cittadina di Marsala in Sicilia"
  },
  "nl": {
    "locale": "nl_IT",
    "eyebrow": "ITALIË · SICILIË",
    "title": "Marsala – historische stad, wijntraditie en westelijk Sicilië | Europe Explorer",
    "description": "Ontdek Marsala: de oude stad, Porta Garibaldi, beroemde versterkte wijn en de lagune Stagnone.",
    "kicker": "Marsala – Siciliaanse stad tussen wijn en zee",
    "lead": "Aan de westkust van Sicilië brengt Marsala een historische binnenstad, beroemde versterkte wijn en een lange maritieme geschiedenis samen. Porta Garibaldi vormt de toegang; de lagune Stagnone toont zoutpannen, eilanden en een bijzonder kustlandschap.",
    "storyTitle": "Historische wijnstad in westelijk Sicilië",
    "hook": "Marsala ligt aan de westkust van Sicilië, waar de stadsgeschiedenis samenkomt met de lagune Stagnone en uitzichten op de Egadische eilanden. De monumentale Porta Garibaldi, ook Porta di Mare genoemd, leidt naar het historische centrum en herinnert aan de band met de haven en de zee. De straten rond Piazza della Repubblica voeren langs kerken, paleizen en de kathedraal, waarvan de oorsprong teruggaat tot de Normandische periode. Marsala is vooral bekend om de versterkte wijn die zijn naam draagt; de productie groeide in de achttiende eeuw dankzij mediterrane handelscontacten. Buiten de stad ligt het natuurreservaat van de lagune Stagnone, met ondiep water, zoutpannen en het eiland Mozia, waar vondsten herinneren aan het Fenicische verleden. Marsala biedt historische straatjes, een bijzondere kust en de culturele lagen die westelijk Sicilië vormden.",
    "factLabel": "Wist je dat?",
    "fact": "Marsala gaf zijn naam aan de beroemde Siciliaanse versterkte wijn, waarvan de internationale handel in de 18e eeuw groeide.",
    "support": "Verken op de Europe Explorer-kaart de oude stad Marsala, Porta Garibaldi, de lagune Stagnone en bezienswaardigheden in de buurt.",
    "cta": "Verken de stad op de kaart",
    "back": "Terug naar Europe Explorer",
    "tag": "ONTDEKKINGSKAART",
    "tagline": "Plaatsen, verhalen en onverwachte ontdekkingen",
    "imageAlt": "Porta Garibaldi, historische stadspoort in Marsala op Sicilië"
  }
}

const SUPPORTED = Object.keys(LANGS)

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function marsalaBreadcrumb(lang) {
  const region = lang === 'cs' ? 'Sicílie' : lang === 'de' ? 'Sizilien' : lang === 'en' ? 'Sicily' : lang === 'es' ? 'Sicilia' : lang === 'fr' ? 'Sicile' : lang === 'it' ? 'Sicilia' : 'Sicilië'
  return '<a href="/">Europe Explorer</a> / <a href="/places/italy/sicilia">' + region + '</a> / <span aria-current="page">Marsala</span>'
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
    { '@context': 'https://schema.org', '@type': 'City', name: 'Marsala', alternateName: ['Marsala, Sicily', 'Marsala, Italy'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Sicily' }, description: t.description, url: canonical },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: eyebrowParts[0], item: SITE + '/' + lang + '/places/italy' },
        { '@type': 'ListItem', position: 2, name: eyebrowParts[1], item: SITE + '/' + lang + '/places/italy/sicilia' },
        { '@type': 'ListItem', position: 3, name: 'Marsala', item: canonical }
      ]
    }
  ]
  const relatedHtml = await destinationDiscoveryHtml(lang, 'it-marsala')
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
<section class="hero"><div class="crumb">${'<a href="/">Europe Explorer</a> / <a href="/places/italy/sicilia">' + (lang==='cs'?'Sicílie':lang==='de'?'Sizilien':lang==='en'?'Sicily':lang==='es'?'Sicilia':lang==='fr'?'Sicile':lang==='it'?'Sicilia':'Sicilië') + '</a> / <span aria-current="page">Marsala</span>'}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Marsala</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="960" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.hook)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${relatedHtml}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}