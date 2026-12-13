import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const ID = 'sk-hrad-zborov'
const SLUG = '/places/slovakia/hrad-zborov'
// Standalone global landmark; the small village of Zborov has no parent-town page.
const CENTER = { lat: '49.353424', lon: '21.298546', zoom: '16' }
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Zborov_castle.png/1280px-Zborov_castle.png",
  "filePage": "https://commons.wikimedia.org/wiki/File:Zborov_castle.png",
  "author": "Terrus38",
  "license": "CC0 1.0",
  "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  "cs": "Slovensko",
  "de": "Slowakei",
  "en": "Slovakia",
  "es": "Eslovaquia",
  "fr": "Slovaquie",
  "it": "Slovacchia",
  "nl": "Slowakije"
}
const LANGS = {
  "cs": {
    "locale": "cs_SK",
    "name": "Hrad Zborov",
    "title": "Hrad Zborov – Makovica, renesanční pevnost nad Šarišem | Europe Explorer",
    "description": "Objevte zříceninu hradu Zborov neboli Makovica. Poznejte jeho renesanční opevnění, příběh Rákócziovců i obnovu dobrovolníky.",
    "kicker": "Makovica – pevnost, která střežila cestu do Polska",
    "lead": "Nad obcí Zborov se rozkládá mohutná zřícenina hradu Makovica. Středověké sídlo se proměnilo v rozsáhlou renesanční pevnost, střežilo obchodní cestu do Polska a dodnes připomíná bouřlivé dějiny horního Šariše.",
    "support": "Prozkoumejte hradní návrší, dochované opevnění i okolní krajinu na mapě Europe Exploreru.",
    "cta": "Prozkoumat hrad na mapě",
    "storyTitle": "Makovica – hrad na hranici království",
    "factLabel": "Věděli jste?",
    "fact": "Hrad je známý také jako Makovica; stejné jméno neslo i rozsáhlé panství, jehož správním centrem byl.",
    "imageAlt": "Kamenná vstupní část zříceniny hradu Zborov s dřevěným mostem a věžemi",
    "back": "Zpět na Slovensko",
    "story": "Zřícenina hradu Zborov, známá také jako Makovica, stojí na zalesněném návrší nad obcí Zborov. Její poloha měla strategický význam: hrad střežil obchodní cestu mezi Uherským královstvím a Polskem. První bezpečná písemná zmínka pochází z roku 1347; roku 1364 získal panství Peter Cudar. V 16. století nechal Gašpar Šerédy starší gotické jádro přestavět na rozsáhlou renesanční pevnost s pásy opevnění a baštami. Roku 1601 přešla Makovica na Rákócziovce. Hrad se stal svědkem rodinných dějin: roku 1666 se zde oženil František I. Rákóczi s Helenou Zrínskou. Během povstání Imricha Thökölyho hrad v roce 1684 dobylo císařské vojsko a jeho vojenská role skončila. Dnes jeho zdi, věže a nádvoří postupně zachraňují dobrovolníci. Přístupovou cestu lemují staré duby, které patří k chráněnému hradnímu vrchu."
  },
  "de": {
    "locale": "de_SK",
    "name": "Burg Zborov",
    "title": "Burg Zborov – Makovica, Renaissancefestung im Šariš | Europe Explorer",
    "description": "Entdecken Sie die Ruine der Burg Zborov, auch Makovica genannt. Erfahren Sie mehr über ihre Renaissancebefestigung, die Rákóczi und die Restaurierung.",
    "kicker": "Makovica – die Festung am Handelsweg nach Polen",
    "lead": "Über dem Dorf Zborov erhebt sich die weitläufige Ruine der Burg Makovica. Aus einer mittelalterlichen Burg wurde eine große Renaissancefestung, die den Handelsweg nach Polen bewachte und bis heute von der bewegten Geschichte der oberen Šariš-Region erzählt.",
    "support": "Entdecken Sie die Burganlage, ihre erhaltenen Befestigungen und die umliegende Landschaft auf der Europe-Explorer-Karte.",
    "cta": "Burg auf der Karte entdecken",
    "storyTitle": "Makovica – eine Burg an der Grenze der Königreiche",
    "factLabel": "Schon gewusst?",
    "fact": "Die Burg ist auch als Makovica bekannt; so hieß ebenso die weitläufige Herrschaft mit ihrem Verwaltungszentrum.",
    "imageAlt": "Steinerner Eingang der Burgruine Zborov mit Holzbrücke und Türmen",
    "back": "Zurück zur Slowakei",
    "story": "Die Ruine der Burg Zborov, auch Makovica genannt, liegt auf einem bewaldeten Höhenrücken über dem Dorf Zborov. Sie bewachte den Handelsweg zwischen dem Königreich Ungarn und Polen. Die erste schriftliche Erwähnung stammt aus dem Jahr 1347; 1364 erhielt Peter Cudar die Herrschaft. Im 16. Jahrhundert ließ Gašpar Šerédy den älteren gotischen Kern zu einer Renaissancefestung mit Verteidigungslinien und Bastionen ausbauen. 1601 kam Makovica in den Besitz der Familie Rákóczi. 1666 heirateten hier Franz I. Rákóczi und Helena Zrinska. Während des Aufstands von Imre Thököly eroberte das kaiserliche Heer die Burg 1684; ihre militärische Rolle endete. Heute helfen Freiwillige, Mauern, Türme und Höfe der Ruine zu bewahren. Eichen säumen den Weg hinauf zum geschützten Burgberg."
  },
  "en": {
    "locale": "en_GB",
    "name": "Zborov Castle",
    "title": "Zborov Castle – Makovica, a Renaissance stronghold in Šariš | Europe Explorer",
    "description": "Explore the ruins of Zborov Castle, also known as Makovica. Discover its Renaissance defences, the Rákóczi story and ongoing conservation.",
    "kicker": "Makovica – the stronghold guarding the road to Poland",
    "lead": "A vast castle ruin crowns the hill above Zborov. Once a medieval stronghold, Makovica grew into an extensive Renaissance fortress guarding the trade route to Poland; its walls still tell the turbulent story of the Upper Šariš region.",
    "support": "Explore the castle hill, surviving fortifications and surrounding landscape on the Europe Explorer map.",
    "cta": "Explore the castle on the map",
    "storyTitle": "Makovica – a fortress on the edge of kingdoms",
    "factLabel": "Did you know?",
    "fact": "The castle was also known as Makovica, a name shared by the extensive estate administered from this stronghold.",
    "imageAlt": "Stone entrance of Zborov Castle ruins with a wooden bridge and towers",
    "back": "Back to Slovakia",
    "story": "The ruins of Zborov Castle, also known as Makovica, stand on a wooded ridge above the village of Zborov. Their position was strategic: the stronghold guarded a trade route between the Kingdom of Hungary and Poland. The earliest secure written reference dates from 1347; in 1364 the estate passed to Peter Cudar. In the sixteenth century, Gašpar Šerédy transformed the older Gothic core into a Renaissance fortress with defensive lines and bastions. Makovica passed to the Rákóczi family in 1601. In 1666, Francis I Rákóczi married Helena Zrinska here. During Imre Thököly’s uprising, imperial troops captured the castle in 1684, ending its military role. Today, volunteers work to preserve its walls, towers and courtyards. Ancient oaks line the approach to the protected castle hill."
  },
  "es": {
    "locale": "es_ES",
    "name": "Castillo de Zborov",
    "title": "Castillo de Zborov – Makovica, fortaleza renacentista | Europe Explorer",
    "description": "Descubre las ruinas del castillo de Zborov, también llamado Makovica: sus defensas renacentistas, la historia de los Rákóczi y su conservación.",
    "kicker": "Makovica – la fortaleza que vigilaba el camino a Polonia",
    "lead": "Sobre el pueblo de Zborov se alzan las extensas ruinas de Makovica. La fortaleza medieval se convirtió en un gran castillo renacentista que protegía la ruta comercial hacia Polonia y cuyas murallas aún evocan la agitada historia de la región de Šariš Superior.",
    "support": "Explora la colina del castillo, sus fortificaciones conservadas y el paisaje circundante en el mapa de Europe Explorer.",
    "cta": "Explorar el castillo en el mapa",
    "storyTitle": "Makovica – una fortaleza entre reinos",
    "factLabel": "¿Sabías que…?",
    "fact": "El castillo también se conoce como Makovica, nombre que compartía con el extenso señorío administrado desde la fortaleza.",
    "imageAlt": "Entrada de piedra de las ruinas del castillo de Zborov con puente de madera y torres",
    "back": "Volver a Eslovaquia",
    "story": "Las ruinas del castillo de Zborov, también llamado Makovica, se alzan sobre una loma boscosa junto al pueblo de Zborov. Su ubicación era estratégica: protegía la ruta comercial entre el Reino de Hungría y Polonia. La primera referencia data de 1347; en 1364 el señorío pasó a Peter Cudar. En el siglo XVI, Gašpar Šerédy convirtió el núcleo gótico en una fortaleza renacentista con defensas y bastiones. En 1601 Makovica pasó a la familia Rákóczi. En 1666 se celebró aquí el matrimonio de Francisco I Rákóczi y Helena Zrinska. Durante el levantamiento de Imre Thököly, las tropas imperiales conquistaron el castillo en 1684 y terminó su función militar. Hoy, voluntarios ayudan a conservar sus murallas, torres y patios. Robles centenarios acompañan el sendero por la colina protegida."
  },
  "fr": {
    "locale": "fr_FR",
    "name": "Château de Zborov",
    "title": "Château de Zborov – Makovica, forteresse Renaissance | Europe Explorer",
    "description": "Découvrez les ruines du château de Zborov, dit Makovica : ses défenses Renaissance, l’histoire des Rákóczi et sa restauration.",
    "kicker": "Makovica – la forteresse qui surveillait la route de Pologne",
    "lead": "Au-dessus du village de Zborov s’étendent les ruines de Makovica. Cette forteresse médiévale devint un vaste château Renaissance chargé de surveiller la route commerciale vers la Pologne. Ses remparts racontent encore l’histoire mouvementée de la Haute-Šariš.",
    "support": "Explorez la colline du château, ses fortifications conservées et le paysage alentour sur la carte Europe Explorer.",
    "cta": "Explorer le château sur la carte",
    "storyTitle": "Makovica – une forteresse aux confins des royaumes",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le château portait aussi le nom de Makovica, également donné au vaste domaine administré depuis la forteresse.",
    "imageAlt": "Entrée en pierre des ruines du château de Zborov avec pont en bois et tours",
    "back": "Retour en Slovaquie",
    "story": "Les ruines du château de Zborov, également appelé Makovica, dominent une crête boisée au-dessus du village de Zborov. Leur position était stratégique : la forteresse surveillait la route commerciale entre le royaume de Hongrie et la Pologne. La première mention date de 1347 ; en 1364, le domaine passa à Peter Cudar. Au XVIe siècle, Gašpar Šerédy transforma le noyau gothique en forteresse Renaissance dotée de lignes défensives et de bastions. Makovica entra dans la possession des Rákóczi en 1601. En 1666, François Ier Rákóczi y épousa Helena Zrinska. Pendant le soulèvement d’Imre Thököly, l’armée impériale prit le château en 1684, mettant fin à son rôle militaire. Aujourd’hui, des bénévoles préservent ses murs, ses tours et ses cours. Des chênes bordent le sentier de la colline protégée."
  },
  "it": {
    "locale": "it_IT",
    "name": "Castello di Zborov",
    "title": "Castello di Zborov – Makovica, fortezza rinascimentale | Europe Explorer",
    "description": "Scopri le rovine del castello di Zborov, detto anche Makovica: le difese rinascimentali, la storia dei Rákóczi e i lavori di conservazione.",
    "kicker": "Makovica – la fortezza che sorvegliava la via per la Polonia",
    "lead": "Sopra il villaggio di Zborov si estendono le rovine di Makovica. La fortezza medievale divenne un vasto castello rinascimentale a difesa della via commerciale verso la Polonia; le sue mura raccontano ancora la storia turbolenta dell’Alto Šariš.",
    "support": "Esplora la collina del castello, le fortificazioni conservate e il paesaggio circostante sulla mappa di Europe Explorer.",
    "cta": "Esplora il castello sulla mappa",
    "storyTitle": "Makovica – una fortezza ai confini dei regni",
    "factLabel": "Lo sapevi?",
    "fact": "Il castello era noto anche come Makovica, nome condiviso con l’ampio feudo amministrato dalla fortezza.",
    "imageAlt": "Ingresso in pietra delle rovine del castello di Zborov con ponte di legno e torri",
    "back": "Torna in Slovacchia",
    "story": "Le rovine del castello di Zborov, noto anche come Makovica, sorgono su un crinale boscoso sopra il villaggio di Zborov. La posizione era strategica: la fortezza sorvegliava la via commerciale tra il Regno d’Ungheria e la Polonia. La prima menzione risale al 1347; nel 1364 la signoria passò a Peter Cudar. Nel XVI secolo Gašpar Šerédy trasformò il nucleo gotico in una fortezza rinascimentale, con linee difensive e bastioni. Nel 1601 Makovica passò alla famiglia Rákóczi. Nel 1666 vi si celebrarono le nozze di Francesco I Rákóczi ed Helena Zrinska. Durante la rivolta di Imre Thököly, nel 1684 le truppe imperiali conquistarono il castello, ponendo fine alla sua funzione militare. Volontari aiutano a conservare mura, torri e cortili. Antiche querce costeggiano il sentiero sul colle protetto."
  },
  "nl": {
    "locale": "nl_NL",
    "name": "Kasteel Zborov",
    "title": "Kasteel Zborov – Makovica, renaissancevesting in Šariš | Europe Explorer",
    "description": "Ontdek de ruïnes van kasteel Zborov, ook Makovica genoemd. Lees over de renaissanceverdediging, de familie Rákóczi en het behoud van de burcht.",
    "kicker": "Makovica – de vesting die de route naar Polen bewaakte",
    "lead": "Boven het dorp Zborov liggen de uitgestrekte ruïnes van Makovica. De middeleeuwse burcht groeide uit tot een grote renaissancevesting die de handelsroute naar Polen bewaakte. De muren vertellen nog altijd het bewogen verhaal van de regio Boven-Šariš.",
    "support": "Verken de kasteelheuvel, de bewaarde verdedigingswerken en het omringende landschap op de kaart van Europe Explorer.",
    "cta": "Ontdek het kasteel op de kaart",
    "storyTitle": "Makovica – een vesting op de grens van koninkrijken",
    "factLabel": "Wist je dat?",
    "fact": "Het kasteel stond ook bekend als Makovica; die naam droeg eveneens het uitgestrekte domein dat vanuit de burcht werd bestuurd.",
    "imageAlt": "Stenen ingang van de ruïnes van kasteel Zborov met houten brug en torens",
    "back": "Terug naar Slowakije",
    "story": "De ruïnes van kasteel Zborov, ook bekend als Makovica, liggen op een beboste heuvelrug boven het dorp Zborov. De ligging was strategisch: het kasteel bewaakte de handelsroute tussen het Koninkrijk Hongarije en Polen. De schriftelijke vermelding dateert uit 1347; in 1364 kwam het domein in handen van Peter Cudar. In de zestiende eeuw maakte Gašpar Šerédy er een renaissancevesting van met verdedigingslinies en bastions. In 1601 kwam Makovica in bezit van de familie Rákóczi. In 1666 trouwden Frans I Rákóczi en Helena Zrinska hier. Tijdens de opstand van Imre Thököly veroverden keizerlijke troepen het kasteel in 1684; daarmee eindigde zijn militaire functie. Tegenwoordig helpen vrijwilligers de muren, torens en binnenplaatsen te behouden. Eiken markeren het pad naar de burchtheuvel."
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'SK', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}
function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/slovakia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(LANGS[lang].name) + '</span></nav>'
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: t.name, alternateName: ['Makovica', 'Zborovský hrad', 'Makovický hrad', 'Zborov Castle'], containedInPlace: { '@type': 'Place', name: 'Zborov, Prešov Region, Slovakia' }, geo: { '@type': 'GeoCoordinates', latitude: 49.353424, longitude: 21.298546 }, description: t.description, url: canonical, image: PHOTO.src },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/slovakia' }, { '@type': 'ListItem', position: 2, name: t.name, item: canonical }] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, ID)
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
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
    '</style>', '</head>', '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><div class="crumb">' + breadcrumbHtml(lang) + '</div><div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.name) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="960" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,'</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer></div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
