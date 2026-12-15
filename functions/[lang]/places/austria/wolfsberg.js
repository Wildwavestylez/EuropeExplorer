import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/wolfsberg'
const DESTINATION_ID = 'at-wolfsberg'
const CENTER = { lat: '46.8409996', lon: '14.8441000', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/kaernten'
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Wolfsberg_%28K%C3%A4rnten%29_-_Schloss_%28b%29.JPG/960px-Wolfsberg_%28K%C3%A4rnten%29_-_Schloss_%28b%29.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Wolfsberg_(K%C3%A4rnten)_-_Schloss_(b).JPG',
  author: 'C.Stadler/Bwag',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 960,
  height: 640
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Korutany",
    "title": "Wolfsberg – zámek v tudorovském stylu a historické srdce Lavanttalu | Europe Explorer",
    "description": "Objevte Wolfsberg v Korutanech: zámek v anglickém tudorovském stylu, středověké město, kostel sv. Marka a příběh údolí Lavanttal.",
    "kicker": "Zámecká silueta nad historickým městem v údolí Lavanttal",
    "lead": "Wolfsberg spojuje středověké obchodní město s výrazným zámkem, který po přestavbě v 19. století získal podobu romantického sídla v anglickém tudorovském stylu.",
    "support": "Prozkoumejte zámek, historické centrum a krajinu Lavanttalu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Wolfsberg na mapě",
    "storyTitle": "Od bamberského města k tudorovskému zámku",
    "factLabel": "Věděli jste?",
    "fact": "Zámek Wolfsberg je písemně doložen už roku 1178; jeho dnešní tudorovskou podobu určily přestavby zahájené roku 1846.",
    "imageAlt": "Zámek Wolfsberg v Korutanech, romantická přestavba v anglickém tudorovském stylu.",
    "back": "Zpět do Korutan",
    "story": "Wolfsberg vyrostl v údolí Lavanttal na obchodní cestě mezi Alpami a východem. Hrad nad městem je doložen roku 1178 pod jménem Wolfsperch. Po staletí patřilo město bamberskému biskupství; roku 1331 získalo městská práva. Zbytky hradeb, Paurisches Haus a Reckturm připomínají středověké jádro mezi řekou Lavant a zámeckým kopcem. Roku 1846 získal panství rod Henckelů z Donnersmarcku. Vídeňští architekti Johann Romano a August Schwendenwein poté přestavěli hrad na romantické sídlo v anglickém tudorovském stylu. Pod ním stojí pozdně románská Markuskirche s vysokou věží. Mariensäule na Hoher Platz, vztyčená roku 1718, připomíná slib obyvatel během morové epidemie. Wolfsberg tak spojuje příběh obchodního města, církevní vrchnosti a šlechtické reprezentace devatenáctého století."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Kärnten",
    "title": "Wolfsberg – Schloss im Tudorstil und historische Stadt im Lavanttal | Europe Explorer",
    "description": "Entdecken Sie Wolfsberg in Kärnten: das Schloss im englischen Tudorstil, die mittelalterliche Altstadt, die Markuskirche und das Lavanttal.",
    "kicker": "Ein Tudorschloss über der historischen Stadt im Lavanttal",
    "lead": "Wolfsberg verbindet eine mittelalterliche Handelsstadt mit einem markanten Schloss, das im 19. Jahrhundert seine romantische Gestalt im englischen Tudorstil erhielt.",
    "support": "Entdecken Sie Schloss, Altstadt und das Lavanttal auf der Karte von Europe Explorer.",
    "cta": "Wolfsberg auf der Karte entdecken",
    "storyTitle": "Von der Bamberger Stadt zum Tudorschloss",
    "factLabel": "Wussten Sie schon?",
    "fact": "Die Burg Wolfsberg ist bereits 1178 urkundlich belegt; ihr heutiges Tudorstil-Erscheinungsbild entstand durch den Umbau ab 1846.",
    "imageAlt": "Schloss Wolfsberg in Kärnten, romantischer Umbau im englischen Tudorstil.",
    "back": "Zurück nach Kärnten",
    "story": "Wolfsberg entstand im Lavanttal an einer Handelsroute zwischen den Alpen und dem Osten. Die Burg ist 1178 als Wolfsperch belegt. Über Jahrhunderte gehörte der Ort zum Hochstift Bamberg; 1331 erhielt er Stadtrecht. Mauerreste, das Paurische Haus und der Reckturm erinnern an die mittelalterliche Stadt zwischen Lavant und Schlossberg. 1846 erwarben die Grafen Henckel von Donnersmarck das Schloss. Die Wiener Architekten Johann Romano und August Schwendenwein formten es zum romantischen Sitz im englischen Tudorstil um. Darunter prägt die spätromanische Stadtpfarrkirche St. Markus das Zentrum. Die Mariensäule am Hohen Platz entstand 1718 nach einem Gelübde während einer Pestepidemie. Wolfsberg verbindet Handel, kirchliche Herrschaft und aristokratische Repräsentation des 19. Jahrhunderts."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Carinthia",
    "title": "Wolfsberg – Tudor Gothic castle and historic Lavant Valley town | Europe Explorer",
    "description": "Discover Wolfsberg in Carinthia: its English Tudor-style castle, medieval old town, St Mark’s Church and the story of the Lavant Valley.",
    "kicker": "A Tudor castle above the historic Lavant Valley",
    "lead": "Wolfsberg pairs a medieval trading town with a striking castle, reshaped in the nineteenth century as a romantic residence in the English Tudor style.",
    "support": "Explore the castle, historic centre and Lavant Valley on the Europe Explorer map.",
    "cta": "Explore Wolfsberg on the map",
    "storyTitle": "From Bamberg’s town to a Tudor castle",
    "factLabel": "Did you know?",
    "fact": "Wolfsberg Castle is documented as early as 1178; its present Tudor-style appearance dates from the major rebuilding begun in 1846.",
    "imageAlt": "Wolfsberg Castle in Carinthia, rebuilt in the romantic English Tudor style.",
    "back": "Back to Carinthia",
    "story": "Wolfsberg grew in the Lavant Valley along a trade route between the Alps and the east. Its castle is documented in 1178 as Wolfsperch. For centuries, the town belonged to the Prince-Bishopric of Bamberg; it received town rights in 1331. Wall remains, the Paurisches Haus and the Reckturm recall the medieval settlement between the Lavant and castle hill. In 1846, the Henckel von Donnersmarck family acquired the estate. Vienna architects Johann Romano and August Schwendenwein reshaped the fortress as a romantic English Tudor residence. Below it, the late-Romanesque parish church of St Mark defines the centre. The Marian Column on Hoher Platz, erected in 1718, recalls a civic vow during a plague outbreak. Wolfsberg brings together trade, ecclesiastical rule and aristocratic ambition."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Carintia",
    "title": "Wolfsberg – castillo Tudor y ciudad histórica del valle del Lavant | Europe Explorer",
    "description": "Descubre Wolfsberg, en Carintia: su castillo de estilo Tudor inglés, el casco medieval, la iglesia de San Marcos y el valle del Lavant.",
    "kicker": "Un castillo Tudor sobre la ciudad histórica del valle del Lavant",
    "lead": "Wolfsberg une una antigua ciudad comercial medieval con un castillo singular, transformado en el siglo XIX en una residencia romántica de estilo Tudor inglés.",
    "support": "Explora el castillo, el casco histórico y el valle del Lavant en el mapa de Europe Explorer.",
    "cta": "Explorar Wolfsberg en el mapa",
    "storyTitle": "De ciudad de Bamberg a castillo Tudor",
    "factLabel": "¿Sabías que…?",
    "fact": "El castillo de Wolfsberg aparece documentado en 1178; su aspecto Tudor actual procede de la gran remodelación iniciada en 1846.",
    "imageAlt": "Castillo de Wolfsberg en Carintia, reconstruido en el romántico estilo Tudor inglés.",
    "back": "Volver a Carintia",
    "story": "Wolfsberg creció en el valle del Lavant, junto a una ruta comercial entre los Alpes y el este. Su castillo aparece documentado en 1178 como Wolfsperch. La ciudad perteneció al principado episcopal de Bamberg y obtuvo derechos urbanos en 1331. Los restos de murallas, la Paurisches Haus y la torre Reckturm evocan el núcleo medieval entre el río Lavant y el castillo. En 1846, la familia Henckel von Donnersmarck adquirió la propiedad. Los arquitectos vieneses Johann Romano y August Schwendenwein transformaron la fortaleza en residencia Tudor inglesa. La iglesia tardorrománica de San Marcos domina el centro. La columna mariana de Hoher Platz, erigida en 1718, recuerda un voto vecinal durante la peste. Wolfsberg reúne comercio, poder eclesiástico y ambición aristocrática del siglo XIX."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Carinthie",
    "title": "Wolfsberg – château Tudor et ville historique de la vallée de la Lavant | Europe Explorer",
    "description": "Découvrez Wolfsberg en Carinthie : son château de style Tudor anglais, son centre médiéval, l’église Saint-Marc et la vallée de la Lavant.",
    "kicker": "Un château Tudor au-dessus de la ville historique de la Lavant",
    "lead": "Wolfsberg associe une ancienne ville marchande médiévale à un château remarquable, transformé au XIXe siècle en résidence romantique de style Tudor anglais.",
    "support": "Explorez le château, le centre historique et la vallée de la Lavant sur la carte Europe Explorer.",
    "cta": "Explorer Wolfsberg sur la carte",
    "storyTitle": "De la ville de Bamberg au château Tudor",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le château de Wolfsberg est attesté dès 1178 ; son apparence Tudor actuelle résulte de la grande transformation commencée en 1846.",
    "imageAlt": "Le château de Wolfsberg en Carinthie, reconstruit dans le style romantique Tudor anglais.",
    "back": "Retour en Carinthie",
    "story": "Wolfsberg s’est développée dans la vallée de la Lavant, sur une route commerciale entre les Alpes et l’est. Son château est attesté dès 1178 sous le nom de Wolfsperch. La ville dépendit longtemps de la principauté épiscopale de Bamberg ; elle obtint ses droits urbains en 1331. Les remparts, la Paurisches Haus et la tour Reckturm rappellent le noyau médiéval entre la Lavant et le château. En 1846, la famille Henckel von Donnersmarck acquit le domaine. Les architectes viennois Johann Romano et August Schwendenwein transformèrent la forteresse en résidence Tudor anglaise. L’église Saint-Marc, d’origine romano-tardive, marque le centre. La colonne mariale de Hoher Platz, élevée en 1718, rappelle un vœu pendant la peste. Wolfsberg associe commerce, pouvoir religieux et ambition aristocratique."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Carinzia",
    "title": "Wolfsberg – castello Tudor e città storica nella valle della Lavant | Europe Explorer",
    "description": "Scopri Wolfsberg in Carinzia: il castello in stile Tudor inglese, il centro medievale, la chiesa di San Marco e la valle della Lavant.",
    "kicker": "Un castello Tudor sopra la città storica della valle della Lavant",
    "lead": "Wolfsberg unisce un’antica città commerciale medievale a un castello distintivo, trasformato nell’Ottocento in una residenza romantica in stile Tudor inglese.",
    "support": "Esplora il castello, il centro storico e la valle della Lavant sulla mappa Europe Explorer.",
    "cta": "Esplora Wolfsberg sulla mappa",
    "storyTitle": "Da città di Bamberga a castello Tudor",
    "factLabel": "Lo sapevi?",
    "fact": "Il castello di Wolfsberg è documentato dal 1178; l’aspetto Tudor attuale deriva dalla grande ristrutturazione iniziata nel 1846.",
    "imageAlt": "Il castello di Wolfsberg in Carinzia, ricostruito nel romantico stile Tudor inglese.",
    "back": "Torna in Carinzia",
    "story": "Wolfsberg si sviluppò nella valle della Lavant lungo una via commerciale tra le Alpi e l’est. Il castello è documentato dal 1178 come Wolfsperch. Per secoli la città appartenne al principato vescovile di Bamberga e ottenne i diritti urbani nel 1331. Resti delle mura, la Paurisches Haus e la torre Reckturm ricordano il nucleo medievale tra la Lavant e il castello. Nel 1846 la famiglia Henckel von Donnersmarck acquistò la proprietà. Gli architetti viennesi Johann Romano e August Schwendenwein trasformarono la fortezza in una residenza Tudor inglese. La chiesa tardoromanica di San Marco caratterizza il centro. La colonna mariana di Hoher Platz, eretta nel 1718, ricorda un voto durante la peste. Wolfsberg unisce commercio, potere ecclesiastico e ambizione aristocratica ottocentesca."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Karinthië",
    "title": "Wolfsberg – Tudorkasteel en historische stad in het Lavantdal | Europe Explorer",
    "description": "Ontdek Wolfsberg in Karinthië: het kasteel in Engelse Tudorstijl, de middeleeuwse binnenstad, de Sint-Marcuskerk en het Lavantdal.",
    "kicker": "Een Tudorkasteel boven de historische stad in het Lavantdal",
    "lead": "Wolfsberg verbindt een middeleeuwse handelsstad met een markant kasteel, dat in de negentiende eeuw werd omgevormd tot een romantisch verblijf in Engelse Tudorstijl.",
    "support": "Ontdek het kasteel, de historische binnenstad en het Lavantdal op de Europe Explorer-kaart.",
    "cta": "Ontdek Wolfsberg op de kaart",
    "storyTitle": "Van stad onder Bamberg tot Tudorkasteel",
    "factLabel": "Wist je dat?",
    "fact": "Het kasteel van Wolfsberg wordt al in 1178 vermeld; zijn huidige Tudorstijl ontstond bij de grote verbouwing die in 1846 begon.",
    "imageAlt": "Kasteel Wolfsberg in Karinthië, herbouwd in de romantische Engelse Tudorstijl.",
    "back": "Terug naar Karinthië",
    "story": "Wolfsberg groeide in het Lavantdal langs een handelsroute tussen de Alpen en het oosten. Het kasteel wordt sinds 1178 vermeld als Wolfsperch. De stad behoorde tot het prinsbisdom Bamberg en kreeg in 1331 stadsrechten. Resten van de stadsmuur, het Paurische Haus en de Reckturm herinneren aan de middeleeuwse kern tussen de Lavant en het kasteel. In 1846 verwierf de familie Henckel von Donnersmarck het landgoed. De Weense architecten Johann Romano en August Schwendenwein verbouwden de vesting tot een romantisch kasteel in Engelse Tudorstijl. De laatromaanse kerk van Sint-Marcus markeert het centrum. De Mariensäule op de Hoher Platz, opgericht in 1718, herinnert aan een gelofte tijdens de pest. Wolfsberg verbindt handel, kerkelijke macht en aristocratische ambities uit de negentiende eeuw."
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
    '<span aria-hidden="true">›</span><span aria-current="page">Wolfsberg</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Wolfsberg',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 46.8409996, longitude: 14.8441000 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Wolfsberg', item: canonical }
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
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Wolfsberg</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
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
