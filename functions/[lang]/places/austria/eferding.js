import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/eferding'
const DESTINATION_ID = 'at-eferding'
const CENTER = { lat: '48.30858', lon: '14.02339', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Eferding_Stadtplatz-5142.jpg/1280px-Eferding_Stadtplatz-5142.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Eferding_Stadtplatz-5142.jpg",
  "author": "Isiwal",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 1280,
  "height": 852
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "Eferding – jedno z nejstarších rakouských měst a jeho gotické srdce | Europe Explorer",
    "description": "Objevte Eferding, město s právy od roku 1222, středověkým Stadtplatzem, gotickým kostelem sv. Hippolyta a zámkem Starhemberg.",
    "kicker": "Středověké město, kde se potkává gotika s příběhem starých rodů",
    "lead": "Eferding patří k nejstarším rakouským městům. Jeho dlouhý Stadtplatz, gotický kostel sv. Hippolyta a zámek Starhemberg připomínají dobu, kdy se zde po staletí střetávaly zájmy pasovských biskupů, Schaunbergů a Starhembergů.",
    "support": "Prozkoumejte historické centrum Eferdingu, jeho kostely i další místa Horního Rakouska na mapě Europe Exploreru.",
    "cta": "Prozkoumat Eferding na mapě",
    "storyTitle": "Město, jehož středověký půdorys stále žije",
    "factLabel": "Věděli jste?",
    "fact": "Eferding získal městská práva už roku 1222 a jeho Stadtplatz si dodnes uchovává základní podobu založenou ve 13. století.",
    "imageAlt": "Historický Stadtplatz v Eferdingu s kašnou a řadou měšťanských domů",
    "back": "Zpět na průvodce Horním Rakouskem",
    "story": "Eferding leží v úrodné krajině severně od Dunaje a jeho kořeny sahají do raného středověku. Samotné město se vyvinulo z raně středověké osady, kterou písemné prameny poprvé připomínají roku 1067. Už v roce 1222 získalo městská práva a jeho protáhlý Stadtplatz dodnes uchovává základní půdorys středověkého tržiště. Roku 1367 přešlo panství na hrabata ze Schaunbergu a od roku 1559 je spojeno s rodem Starhembergů. Nejvýraznější památkou je trojlodní kostel svatého Hippolyta, jehož pozdně gotická přestavba začala roku 1451 a základní podobu získal roku 1505. Pozdější barokní úpravy proměnily část interiéru, aniž potlačily jeho gotickou strukturu. Nedaleký zámek Starhemberg připomíná šlechtické dějiny města a dnes hostí také městské muzeum."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "Eferding – eine der ältesten Städte Österreichs | Europe Explorer",
    "description": "Entdecken Sie Eferding mit seinem mittelalterlichen Stadtplatz, dem spätgotischen Dom St. Hippolyt und Schloss Starhemberg.",
    "kicker": "Mittelalterliche Stadt zwischen Gotik und adeliger Geschichte",
    "lead": "Eferding zählt zu den ältesten Städten Österreichs. Der langgestreckte Stadtplatz, die spätgotische Stadtpfarrkirche St. Hippolyt und Schloss Starhemberg erzählen von einer Stadt, die über Jahrhunderte von Passauer Bischöfen und bedeutenden Adelsfamilien geprägt wurde.",
    "support": "Entdecken Sie Eferdings Altstadt, ihre Kirchen und weitere Orte Oberösterreichs auf der Europe-Explorer-Karte.",
    "cta": "Eferding auf der Karte entdecken",
    "storyTitle": "Eine Stadt, deren mittelalterlicher Grundriss bis heute lebt",
    "factLabel": "Schon gewusst?",
    "fact": "Eferding erhielt bereits 1222 das Stadtrecht; der Stadtplatz bewahrt noch heute seine mittelalterliche Grundstruktur.",
    "imageAlt": "Historischer Stadtplatz von Eferding mit Brunnen und Bürgerhäusern",
    "back": "Zurück zum Reiseführer Oberösterreich",
    "story": "Der Ort entwickelte sich aus einer frühmittelalterlichen Siedlung und wird 1067 erstmals urkundlich erwähnt. Bereits 1222 erhielt Eferding das Stadtrecht, und der langgestreckte Stadtplatz bewahrt bis heute den Grundriss des mittelalterlichen Marktes. 1367 ging die Herrschaft an die Grafen von Schaunberg über, seit 1559 ist die Stadt eng mit der Familie Starhemberg verbunden. Das wichtigste sakrale Bauwerk ist die dreischiffige Stadtpfarrkirche St. Hippolyt. Ihr spätgotischer Neubau begann 1451 und erhielt 1505 seine wesentliche Gestalt; spätere barocke Veränderungen prägten Teile des Innenraums. Schloss Starhemberg erinnert in unmittelbarer Nähe an die adelige Geschichte Eferdings und beherbergt heute auch das Stadtmuseum."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "Eferding – one of Austria’s oldest towns | Europe Explorer",
    "description": "Explore Eferding, a historic Upper Austrian town with a medieval square, the late-Gothic Church of St Hippolytus and Starhemberg Castle.",
    "kicker": "A medieval town shaped by Gothic architecture and noble families",
    "lead": "Eferding is among Austria’s oldest towns. Its long market square, late-Gothic parish church of St Hippolytus and Starhemberg Castle recall centuries in which bishops, the Schaunberg counts and the Starhemberg family shaped local life.",
    "support": "Explore Eferding’s historic centre, churches and other places in Upper Austria on the Europe Explorer map.",
    "cta": "Explore Eferding on the map",
    "storyTitle": "A town whose medieval plan is still part of daily life",
    "factLabel": "Did you know?",
    "fact": "Eferding received its town charter in 1222, and the basic layout of its market square still reflects its thirteenth-century origins.",
    "imageAlt": "Historic Stadtplatz in Eferding, with its fountain and rows of traditional town houses",
    "back": "Back to the Upper Austria guide",
    "story": "It received town rights in 1222, while its elongated Stadtplatz still preserves the basic layout of a medieval market town. In 1367 the lordship passed to the counts of Schaunberg, and from 1559 the Starhemberg family shaped the town’s history. Eferding’s most striking religious landmark is the three-aisled parish church of St Hippolytus. Its late-Gothic rebuilding began in 1451 and reached its essential form in 1505; later Baroque alterations enriched parts of the interior. Nearby, Starhemberg Castle recalls the noble families who influenced the town and now houses the town museum. Together, the square, church and castle create a compact historic centre where civic privileges, religious power and aristocratic heritage remain visible in the streetscape."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Eferding – una de las ciudades más antiguas de Austria | Europe Explorer",
    "description": "Descubre Eferding, con su plaza medieval, la iglesia gótica de San Hipólito y el castillo de Starhemberg, en Alta Austria.",
    "kicker": "Una ciudad medieval entre el gótico y la historia de la nobleza",
    "lead": "Eferding figura entre las ciudades más antiguas de Austria. Su larga plaza, la iglesia parroquial tardogótica de San Hipólito y el castillo de Starhemberg evocan siglos de historia marcados por obispos, condes y familias nobles.",
    "support": "Explora el centro histórico de Eferding, sus iglesias y otros lugares de Alta Austria en el mapa de Europe Explorer.",
    "cta": "Explorar Eferding en el mapa",
    "storyTitle": "Una ciudad cuyo trazado medieval sigue vivo",
    "factLabel": "¿Sabías que…?",
    "fact": "Eferding obtuvo sus derechos de ciudad en 1222 y su plaza conserva la estructura esencial de la fundación medieval.",
    "imageAlt": "La histórica Stadtplatz de Eferding, con su fuente y casas burguesas tradicionales",
    "back": "Volver a la guía de Alta Austria",
    "story": "En 1222 obtuvo derechos de ciudad y su larga Stadtplatz conserva todavía el trazado esencial de aquel mercado medieval. En 1367 el señorío pasó a los condes de Schaunberg y, desde 1559, quedó ligado a la familia Starhemberg. El principal monumento religioso es la iglesia parroquial de San Hipólito, un edificio de tres naves cuya reconstrucción tardogótica comenzó en 1451 y alcanzó su forma esencial en 1505. Las reformas barrocas posteriores enriquecieron partes de su interior. Muy cerca, el castillo de Starhemberg recuerda el papel de la nobleza en la historia local y alberga hoy el museo de la ciudad. La plaza, la iglesia y el castillo forman un conjunto compacto que permite descubrir la evolución de Eferding a través de sus calles y fachadas."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "Eferding – l’une des plus anciennes villes d’Autriche | Europe Explorer",
    "description": "Découvrez Eferding, son centre médiéval, l’église gothique Saint-Hippolyte et le château de Starhemberg en Haute-Autriche.",
    "kicker": "Une ville médiévale entre héritage gothique et histoire aristocratique",
    "lead": "Eferding compte parmi les plus anciennes villes d’Autriche. Sa longue place centrale, l’église paroissiale gothique Saint-Hippolyte et le château de Starhemberg témoignent d’une histoire façonnée par les évêques de Passau et de grandes familles nobles.",
    "support": "Explorez le centre historique d’Eferding, ses églises et d’autres lieux de Haute-Autriche sur la carte Europe Explorer.",
    "cta": "Explorer Eferding sur la carte",
    "storyTitle": "Une ville dont le plan médiéval demeure vivant",
    "factLabel": "Le saviez-vous ?",
    "fact": "Eferding obtint ses droits de ville en 1222 et sa place centrale conserve encore la trame de son origine médiévale.",
    "imageAlt": "La Stadtplatz historique d’Eferding avec sa fontaine et ses maisons bourgeoises",
    "back": "Retour au guide de Haute-Autriche",
    "story": "Eferding se situe dans les terres fertiles au nord du Danube et ses origines remontent au haut Moyen Âge. La ville s’est développée à partir d’un noyau du haut Moyen Âge mentionné pour la première fois dans un document de 1067. Elle obtint ses droits urbains en 1222, et sa longue Stadtplatz conserve encore le tracé essentiel d’un marché médiéval planifié. En 1367, la seigneurie passa aux comtes de Schaunberg, puis la famille Starhemberg marqua durablement la ville à partir de 1559. Le principal monument religieux est l’église paroissiale Saint-Hippolyte, vaste édifice à trois nefs dont la reconstruction gothique tardive commença en 1451 et prit sa forme essentielle en 1505. Des transformations baroques ultérieures enrichirent certaines parties de l’intérieur."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Eferding – una delle città più antiche dell’Austria | Europe Explorer",
    "description": "Scopri Eferding, con la piazza medievale, la chiesa tardogotica di Sant’Ippolito e il castello Starhemberg nell’Alta Austria.",
    "kicker": "Una città medievale tra architettura gotica e storia nobiliare",
    "lead": "Eferding è una delle città più antiche dell’Austria. La lunga piazza, la chiesa parrocchiale tardogotica di Sant’Ippolito e il castello Starhemberg raccontano secoli di storia segnati da vescovi e importanti famiglie aristocratiche.",
    "support": "Esplora il centro storico di Eferding, le sue chiese e altri luoghi dell’Alta Austria sulla mappa di Europe Explorer.",
    "cta": "Esplora Eferding sulla mappa",
    "storyTitle": "Una città in cui il disegno medievale è ancora presente",
    "factLabel": "Lo sapevi?",
    "fact": "Eferding ottenne i diritti di città nel 1222 e la piazza conserva ancora l’impianto essenziale della fondazione medievale.",
    "imageAlt": "La storica Stadtplatz di Eferding con la fontana e le tradizionali case cittadine",
    "back": "Torna alla guida dell’Alta Austria",
    "story": "La città si sviluppò da un nucleo altomedievale citato per la prima volta in un documento del 1067. Nel 1222 ottenne i diritti cittadini e la lunga Stadtplatz conserva ancora l’impianto essenziale di un mercato medievale progettato. Nel 1367 la signoria passò ai conti di Schaunberg e, dal 1559, la famiglia Starhemberg ebbe un ruolo importante nella storia locale. Il principale edificio religioso è la chiesa parrocchiale di Sant’Ippolito, una costruzione a tre navate la cui ricostruzione tardogotica iniziò nel 1451 e raggiunse la forma essenziale attuale nel 1505. Successivi interventi barocchi arricchirono alcune parti dell’interno. Poco distante, il castello Starhemberg ricorda il ruolo delle famiglie nobili e ospita oggi il museo cittadino."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "Eferding – een van de oudste steden van Oostenrijk | Europe Explorer",
    "description": "Ontdek Eferding met zijn middeleeuwse plein, de laatgotische parochiekerk Sint-Hippolytus en Schloss Starhemberg in Opper-Oostenrijk.",
    "kicker": "Een middeleeuwse stad met gotiek en adellijke geschiedenis",
    "lead": "Eferding behoort tot de oudste steden van Oostenrijk. Het langgerekte marktplein, de laatgotische parochiekerk van Sint-Hippolytus en Schloss Starhemberg herinneren aan eeuwen waarin bisschoppen en invloedrijke adellijke families het stadsleven bepaalden.",
    "support": "Verken het historische centrum van Eferding, de kerken en andere plaatsen in Opper-Oostenrijk op de Europe Explorer-kaart.",
    "cta": "Ontdek Eferding op de kaart",
    "storyTitle": "Een stad waar het middeleeuwse stratenplan voortleeft",
    "factLabel": "Wist je dat?",
    "fact": "Eferding kreeg al in 1222 stadsrechten; de grote Stadtplatz bewaart nog steeds de basisvorm van de middeleeuwse stadsaanleg.",
    "imageAlt": "Het historische Stadtplatz in Eferding met de fontein en traditionele burgerhuizen",
    "back": "Terug naar de gids van Opper-Oostenrijk",
    "story": "De stad groeide uit een vroegmiddeleeuwse nederzetting die in 1067 voor het eerst schriftelijk werd vermeld. In 1222 kreeg Eferding stadsrechten; het langgerekte Stadtplatz bewaart nog altijd de basisvorm van de middeleeuwse marktplaats. In 1367 kwam het gebied in handen van de graven van Schaunberg en vanaf 1559 speelde de familie Starhemberg een belangrijke rol. Het belangrijkste religieuze monument is de driebeukige parochiekerk van Sint-Hippolytus. De laatgotische nieuwbouw begon in 1451 en kreeg in 1505 haar wezenlijke vorm; latere barokke aanpassingen verrijkten delen van het interieur. Vlakbij herinnert Schloss Starhemberg aan de adellijke families die de stad beïnvloedden en tegenwoordig is er ook het stadsmuseum gevestigd."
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
    '<span aria-hidden="true">›</span><span aria-current="page">Eferding</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Eferding',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 48.30858, longitude: 14.02339 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Eferding', item: canonical }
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
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Eferding</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="852" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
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
