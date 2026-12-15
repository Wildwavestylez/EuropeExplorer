import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/bad-radkersburg'
const DESTINATION_ID = 'at-bad-radkersburg'
const CENTER = { lat: '46.68773', lon: '15.98644', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/steiermark'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Bad_Radkersburg_-_Altstadt.JPG/960px-Bad_Radkersburg_-_Altstadt.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Bad_Radkersburg_-_Altstadt.JPG",
  "author": "C.Stadler/Bwag",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 960,
  "height": 579
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Štýrsko",
    "title": "Bad Radkersburg – renesanční pohraniční město a štýrské lázně | Europe Explorer",
    "description": "Poznejte Bad Radkersburg na jihu Štýrska: renesanční opevnění, zachovalé historické centrum, řeku Mur a termální prameny.",
    "kicker": "Renesanční město na hranici Štýrska a Slovinska",
    "lead": "Bad Radkersburg spojuje atmosféru renesančního pohraničního města s lázeňskou tradicí. Jeho arkádová náměstí, staré opevnění a poloha u řeky Mury vyprávějí příběh místa, které po staletí spojovalo obchodní cesty.",
    "support": "Prozkoumejte historické centrum, městské opevnění i okolí řeky Mury na mapě Europe Exploreru.",
    "cta": "Prozkoumat Bad Radkersburg na mapě",
    "storyTitle": "Od obchodní pevnosti k lázeňskému městu",
    "factLabel": "Věděli jste?",
    "fact": "Městský znak zobrazuje osmipaprskové zlaté kolo na červeném štítě, přestože název města s kolem nesouvisí.",
    "imageAlt": "Jižní pohled na historické centrum Bad Radkersburgu s řekou Mur v popředí.",
    "back": "Zpět do Štýrska",
    "story": "Radkersburg vyrostl na křižovatce cest z Uher a vodní trasy po Muru. Jméno je doloženo roku 1182, městský status roku 1299. Obchod s dobytkem, vínem, medem, dřevem, solí a železem z něj do konce 15. století učinil po Grazu významné štýrské centrum. Poloha u uherské hranice vedla k výstavbě bastionové pevnosti podle italských vzorů; roku 1582 získalo město status říšské pevnosti. Její vojenská role zanikla, ale renesanční domy, arkádová nádvoří a zbytky hradeb dodnes utvářejí staré město. Po první světové válce rozdělila nová hranice historický celek a jeho jižní část připadla Slovinsku. Při vrtu na ropu byl roku 1927 objeven minerální pramen; rozvoj termálních lázní přinesl městu přívlastek Bad. Za péči o historické centrum získalo roku 1978 Evropskou zlatou medaili."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Steiermark",
    "title": "Bad Radkersburg – Renaissance-Altstadt und Thermenort an der Mur | Europe Explorer",
    "description": "Entdecken Sie Bad Radkersburg in der Südsteiermark: Renaissancebefestigung, historische Altstadt, Mur und Thermalquellen.",
    "kicker": "Renaissance-Stadt an der Grenze zu Slowenien",
    "lead": "Bad Radkersburg verbindet die Atmosphäre einer Renaissance-Grenzstadt mit einer lebendigen Thermenkultur. Arkaden, Befestigungsreste und die Lage an der Mur erzählen von einem Ort, an dem sich über Jahrhunderte Handelswege kreuzten.",
    "support": "Entdecken Sie die Altstadt, die historischen Befestigungen und die Mur auf der Karte von Europe Explorer.",
    "cta": "Bad Radkersburg auf der Karte entdecken",
    "storyTitle": "Von der Handelsfestung zum Thermenort",
    "factLabel": "Wussten Sie schon?",
    "fact": "Das Stadtwappen zeigt ein goldenes Rad mit acht Speichen auf rotem Schild – obwohl der Name der Stadt nichts mit einem Rad zu tun hat.",
    "imageAlt": "Südansicht der Altstadt von Bad Radkersburg mit der Mur im Vordergrund.",
    "back": "Zurück zur Steiermark",
    "story": "Radkersburg entstand am Schnittpunkt ungarischer Landwege und der Mur. Name und Stadtstatus sind 1182 bzw. 1299 belegt. Der Handel machte Radkersburg zu einem steirischen Zentrum. Ab 1546 wurde die mittelalterliche Mauer zur Bastionärfestung ausgebaut; 1582 erhielt Radkersburg den Rang einer Reichsfestung. Renaissancehäuser, Arkadenhöfe und Mauerreste prägen bis heute die Altstadt. Nach dem Ersten Weltkrieg teilte die neue Grenze den Stadtraum; der Süden gehört heute zu Slowenien. 1927 stieß eine Erdölbohrung auf eine Mineralwasserquelle. Die Nutzung des Thermalwassers machte Radkersburg zum Kurort und brachte den Namenszusatz Bad. Für die Erhaltung des Zentrums erhielt die Stadt 1978 die Europagoldmedaille für Denkmalpflege."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Styria",
    "title": "Bad Radkersburg – Renaissance old town and spa town on the Mur | Europe Explorer",
    "description": "Discover Bad Radkersburg in southern Styria: Renaissance fortifications, a preserved old town, the River Mur and thermal springs.",
    "kicker": "A Renaissance border town beside Slovenia",
    "lead": "Bad Radkersburg blends the character of a Renaissance border town with a long spa tradition. Arcaded squares, historic defences and its setting beside the Mur tell the story of a place shaped by trade and changing borders.",
    "support": "Explore the historic centre, old fortifications and the River Mur on the Europe Explorer map.",
    "cta": "Explore Bad Radkersburg on the map",
    "storyTitle": "From trading fortress to spa town",
    "factLabel": "Did you know?",
    "fact": "The town’s coat of arms shows a golden eight-spoked wheel on a red shield, although the town’s name has no connection with a wheel.",
    "imageAlt": "South view of the old town of Bad Radkersburg with the River Mur in the foreground.",
    "back": "Back to Styria",
    "story": "Radkersburg grew where routes from Hungary met the River Mur. Its name is recorded in 1182 and its town status in 1299. Trade in cattle, wine, salt and iron made it an important Styrian centre. From 1546, medieval walls were remodelled as an Italian-style bastioned fortress; in 1582 Radkersburg became an imperial fortress. Renaissance houses, arcaded courtyards and traces of the walls still shape the old town. After the First World War, a new border divided the historic urban area, leaving its southern part in Slovenia. An oil borehole unexpectedly found a mineral spring in 1927. The later use of thermal waters made Radkersburg a spa town and gave it the prefix Bad. In 1978, its preserved centre received the European Gold Medal for monument conservation."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Estiria",
    "title": "Bad Radkersburg – casco renacentista y ciudad termal junto al Mur | Europe Explorer",
    "description": "Descubre Bad Radkersburg, en el sur de Estiria: fortificaciones renacentistas, casco histórico, río Mur y aguas termales.",
    "kicker": "Una ciudad renacentista en la frontera con Eslovenia",
    "lead": "Bad Radkersburg combina el carácter de una ciudad fronteriza renacentista con una larga tradición termal. Sus plazas porticadas, antiguas defensas y ubicación junto al Mur cuentan una historia marcada por el comercio y las fronteras.",
    "support": "Explora el centro histórico, las antiguas fortificaciones y el río Mur en el mapa de Europe Explorer.",
    "cta": "Explorar Bad Radkersburg en el mapa",
    "storyTitle": "De fortaleza comercial a ciudad termal",
    "factLabel": "¿Sabías que…?",
    "fact": "El escudo municipal muestra una rueda dorada de ocho radios sobre fondo rojo, aunque el nombre de la ciudad no guarda relación con una rueda.",
    "imageAlt": "Vista sur del casco antiguo de Bad Radkersburg con el río Mur en primer plano.",
    "back": "Volver a Estiria",
    "story": "Radkersburg creció donde los caminos de Hungría se unían a la ruta fluvial del Mur. Su nombre aparece en 1182 y su condición de ciudad en 1299. El comercio la convirtió en un centro importante de Estiria. Desde 1546, las murallas se transformaron en una fortaleza abaluartada italiana; en 1582 obtuvo el rango imperial. Las casas renacentistas, los patios porticados y los restos de las murallas aún definen el casco antiguo. Tras la Primera Guerra Mundial, una nueva frontera dividió la ciudad y su parte sur quedó en Eslovenia. En 1927, una perforación petrolífera encontró por casualidad un manantial mineral. El uso de las aguas termales dio a Radkersburg carácter balneario y el prefijo Bad. En 1978, su centro recibió la Medalla de Oro Europea de conservación monumental."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Styrie",
    "title": "Bad Radkersburg – vieille ville Renaissance et station thermale sur la Mur | Europe Explorer",
    "description": "Découvrez Bad Radkersburg, au sud de la Styrie : fortifications Renaissance, vieille ville préservée, rivière Mur et sources thermales.",
    "kicker": "Une ville Renaissance à la frontière slovène",
    "lead": "Bad Radkersburg associe le caractère d’une ville frontière de la Renaissance à une tradition thermale ancienne. Places à arcades, anciennes fortifications et rives de la Mur racontent une histoire façonnée par le commerce et les frontières.",
    "support": "Explorez le centre historique, les fortifications et la Mur sur la carte Europe Explorer.",
    "cta": "Explorer Bad Radkersburg sur la carte",
    "storyTitle": "De place commerciale fortifiée à ville thermale",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les armoiries montrent une roue d’or à huit rayons sur fond rouge, bien que le nom de la ville n’ait aucun lien avec une roue.",
    "imageAlt": "Vue sud de la vieille ville de Bad Radkersburg avec la Mur au premier plan.",
    "back": "Retour en Styrie",
    "story": "Radkersburg s’est développée au croisement des routes venant de Hongrie et de la Mur. Son nom est attesté en 1182 et son statut de ville en 1299. Le commerce en fit un centre de Styrie. Dès 1546, les remparts furent transformés en forteresse bastionnée ; en 1582, Radkersburg reçut le rang de forteresse impériale. Maisons Renaissance, cours à arcades et vestiges des remparts façonnent toujours la vieille ville. Après la Première Guerre mondiale, une nouvelle frontière partagea la ville ; le sud se trouve aujourd’hui en Slovénie. En 1927, un forage pétrolier révéla une source minérale. L’exploitation des eaux thermales fit de Radkersburg une ville thermale et lui apporta le préfixe Bad. En 1978, son centre préservé reçut la médaille d’or européenne pour la conservation du patrimoine."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Stiria",
    "title": "Bad Radkersburg – centro rinascimentale e città termale sulla Mur | Europe Explorer",
    "description": "Scopri Bad Radkersburg, nella Stiria meridionale: fortificazioni rinascimentali, centro storico, fiume Mur e sorgenti termali.",
    "kicker": "Una città rinascimentale al confine con la Slovenia",
    "lead": "Bad Radkersburg unisce il carattere di una città di confine rinascimentale a una lunga tradizione termale. Piazze porticate, antiche fortificazioni e la posizione lungo la Mur raccontano una storia di commerci e frontiere mutevoli.",
    "support": "Esplora il centro storico, le fortificazioni e il fiume Mur sulla mappa di Europe Explorer.",
    "cta": "Esplora Bad Radkersburg sulla mappa",
    "storyTitle": "Da fortezza commerciale a città termale",
    "factLabel": "Lo sapevi?",
    "fact": "Lo stemma cittadino raffigura una ruota dorata a otto raggi su fondo rosso, anche se il nome della città non ha legami con una ruota.",
    "imageAlt": "Veduta meridionale del centro storico di Bad Radkersburg con la Mur in primo piano.",
    "back": "Torna in Stiria",
    "story": "Radkersburg nacque all’incrocio tra le strade dall’Ungheria e la via fluviale della Mur. Il nome è attestato nel 1182 e la qualifica di città nel 1299. Il commercio ne fece un centro della Stiria. Dal 1546 le mura medievali furono trasformate in fortezza bastionata italiana; nel 1582 Radkersburg ottenne il rango di fortezza imperiale. Case rinascimentali, cortili porticati e resti delle mura caratterizzano ancora il centro. Dopo la Prima guerra mondiale un nuovo confine divise l’antico spazio urbano e il sud appartiene oggi alla Slovenia. Nel 1927 una trivellazione petrolifera scoprì una sorgente minerale. Lo sviluppo delle terme rese Radkersburg una città termale, aggiungendo al nome il prefisso Bad. Nel 1978 il centro ricevette la Medaglia d’oro europea per la tutela dei monumenti."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Stiermarken",
    "title": "Bad Radkersburg – renaissancebinnenstad en kuuroord aan de Mur | Europe Explorer",
    "description": "Ontdek Bad Radkersburg in Zuid-Stiermarken: renaissancevestingwerken, historische binnenstad, de rivier de Mur en thermale bronnen.",
    "kicker": "Een renaissancestad aan de grens met Slovenië",
    "lead": "Bad Radkersburg combineert het karakter van een renaissancestad aan de grens met een lange kuurtraditie. Arcadenpleinen, oude verdedigingswerken en de ligging aan de Mur vertellen over een plaats die door handel en veranderende grenzen is gevormd.",
    "support": "Ontdek de historische binnenstad, vestingwerken en de rivier de Mur op de kaart van Europe Explorer.",
    "cta": "Bad Radkersburg op de kaart ontdekken",
    "storyTitle": "Van handelsvesting tot kuuroord",
    "factLabel": "Wist je dat?",
    "fact": "Het stadswapen toont een gouden wiel met acht spaken op een rood schild, hoewel de naam van de stad niets met een wiel te maken heeft.",
    "imageAlt": "Zuidelijk uitzicht op de oude binnenstad van Bad Radkersburg met de Mur op de voorgrond.",
    "back": "Terug naar Stiermarken",
    "story": "Radkersburg ontstond waar wegen uit Hongarije samenkwamen met de handelsroute over de Mur. De naam is vermeld in 1182; als stad wordt de plaats genoemd in 1299. De handel maakte Radkersburg tot een centrum van Stiermarken. Vanaf 1546 werden de middeleeuwse muren uitgebouwd tot een bastionvesting; in 1582 kreeg de stad de status van rijksvesting. Renaissancehuizen, arcadenhoven en muurresten bepalen nog altijd het centrum. Na de Eerste Wereldoorlog deelde een nieuwe grens het oude stedelijke gebied; het zuiden ligt tegenwoordig in Slovenië. Bij een boring naar olie werd in 1927 onverwacht een mineraalwaterbron gevonden. Het gebruik van thermaal water maakte Radkersburg tot kuuroord en leverde de toevoeging Bad. In 1978 ontving de binnenstad de Europese Gouden Medaille voor monumentenzorg."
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
    '<span aria-hidden="true">›</span><span aria-current="page">Bad Radkersburg</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Bad Radkersburg',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 46.68773, longitude: 15.98644 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Bad Radkersburg', item: canonical }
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
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Bad Radkersburg</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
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
