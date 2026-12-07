import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'
import { DESTINATION_FRAME_STYLES, renderDestinationFrame } from '../../../_lib/destination-frame.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/italy/palestrina'
const CENTER = { lat: '41.8405', lon: '12.8925', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = { cs: 'Itálie', de: 'Italien', en: 'Italy', es: 'Italia', fr: 'Italie', it: 'Italia', nl: 'Italië' }
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Santuario_nicchie_1.JPG/1280px-Santuario_nicchie_1.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Santuario_nicchie_1.JPG',
  author: 'Zanner',
  license: 'Public domain dedication',
  licenseUrl: 'https://commons.wikimedia.org/wiki/Template:PD-self'
}

const LANGS = {
  "cs": {
    "locale": "cs_IT",
    "title": "Palestrina – starověká Praeneste a svatyně Fortuny | Europe Explorer",
    "description": "Objevte Palestrinu v Laziu: starověkou Praeneste, monumentální svatyni Fortuna Primigenia, Nilskou mozaiku a historické centrum.",
    "kicker": "Město, kde se římská historie zvedá v kamenných terasách",
    "lead": "Na svahu nad údolím východně od Říma leží Palestrina, dnešní pokračovatelka starověké Praeneste. Její terasovitá svatyně bohyně Fortuny patří k nejvýraznějším památkám helénistické architektury v Itálii.",
    "support": "Mapa se otevře u historického centra a svatyně Fortuna Primigenia; dostupné body a podrobnosti závisí na aktuálním mapovém pokrytí.",
    "cta": "Prozkoumat Palestrinu na mapě",
    "storyTitle": "Po stopách starověké Praeneste",
    "story": "Palestrina stojí na místě starověké Praeneste, významného města předřímského Latia. Její siluetu utváří svatyně Fortuna Primigenia, monumentální soustava teras na svahu Monte Ginestro. Rozvíjela se především na konci 2. století př. n. l.; schodiště, rampy a sloupové síně vedly poutníky k věštírně bohyně Fortuny. Na nejvyšší terase stojí renesanční Palazzo Colonna Barberini, dnes sídlo Národního archeologického muzea. Jeho nejslavnějším exponátem je barevná Nilská mozaika s egyptskou krajinou během každoročního rozvodnění řeky. Níže se někdejší římské fórum proměnilo v dnešní centrum kolem Piazza Regina Margherita a katedrály svatého Agapita. Palestrina je také rodištěm skladatele Giovanniho Pierluigiho, jehož hudba ovlivnila evropskou renesanční duchovní tradici.",
    "factLabel": "Věděli jste?",
    "fact": "Slavná Nilská mozaika pochází z pozdního 2. století př. n. l. a patří k nejvýznamnějším dochovaným helénistickým mozaikám.",
    "imageAlt": "Kamenné niky a terasovité ruiny svatyně Fortuna Primigenia v Palestrině",
    "photoCredit": "Fotografie: Zanner · Wikimedia Commons",
    "back": "Zpět na Itálii"
  },
  "de": {
    "locale": "de_IT",
    "title": "Palestrina – das antike Praeneste und das Heiligtum der Fortuna | Europe Explorer",
    "description": "Entdecke Palestrina in Latium: das antike Praeneste, das Heiligtum der Fortuna Primigenia, das Nil-Mosaik und die historische Altstadt.",
    "kicker": "Eine Stadt, in der antike Geschichte terrassenförmig den Hang hinaufsteigt",
    "lead": "Östlich von Rom erhebt sich Palestrina über dem Tal – die heutige Stadt auf dem Boden des antiken Praeneste. Ihr terrassiertes Heiligtum der Fortuna zählt zu den eindrucksvollsten Zeugnissen hellenistischer Architektur in Italien.",
    "support": "Die Karte öffnet nahe der Altstadt und des Heiligtums der Fortuna Primigenia; verfügbare Punkte und Details richten sich nach der aktuellen Kartenabdeckung.",
    "cta": "Palestrina auf der Karte erkunden",
    "storyTitle": "Auf den Spuren des antiken Praeneste",
    "story": "Palestrina entstand am Ort des antiken Praeneste, einer bedeutenden Stadt des vorrömischen Latiums. Das Stadtbild prägt das Heiligtum der Fortuna Primigenia mit Terrassen am Hang des Monte Ginestro. Es wurde vor allem gegen Ende des 2. Jahrhunderts v. Chr. ausgebaut; Treppen und Säulenhallen führten zum Orakel der Göttin Fortuna. Oben steht der Renaissancepalast Colonna Barberini, heute Sitz des Nationalen Archäologischen Museums. Sein berühmtester Schatz ist das Nil-Mosaik mit einer ägyptischen Landschaft während des jährlichen Hochwassers. Weiter unten lag das römische Forum; heute bildet die Piazza Regina Margherita mit der Kathedrale Sant’Agapito das Herz der Altstadt. Palestrina ist Geburtsort des Komponisten Giovanni Pierluigi, dessen Musik die Kirchenmusik der Renaissance prägte.",
    "factLabel": "Schon gewusst?",
    "fact": "Das berühmte Nil-Mosaik stammt aus dem späten 2. Jahrhundert v. Chr. und zählt zu den bedeutendsten erhaltenen hellenistischen Mosaiken.",
    "imageAlt": "Steinerne Nischen und terrassenförmige Ruinen des Heiligtums der Fortuna Primigenia in Palestrina",
    "photoCredit": "Foto: Zanner · Wikimedia Commons",
    "back": "Zurück nach Italien"
  },
  "en": {
    "locale": "en_IT",
    "title": "Palestrina – ancient Praeneste and the Sanctuary of Fortuna | Europe Explorer",
    "description": "Discover Palestrina in Lazio: ancient Praeneste, the terraced Sanctuary of Fortuna Primigenia, the Nile Mosaic and the old town.",
    "kicker": "A hillside town shaped by the terraces of an ancient sanctuary",
    "lead": "East of Rome, Palestrina rises above the valley on the site of ancient Praeneste. Its monumental sanctuary dedicated to Fortuna is one of Italy’s most striking expressions of Hellenistic architecture.",
    "support": "The map opens by Palestrina’s historic centre and the Sanctuary of Fortuna Primigenia; available points and details depend on current map coverage.",
    "cta": "Explore Palestrina on the map",
    "storyTitle": "Following the layers of ancient Praeneste",
    "story": "Palestrina occupies the site of ancient Praeneste, an important city of pre-Roman Latium. Its skyline is shaped by the Sanctuary of Fortuna Primigenia, terraces climbing Monte Ginestro. Developed chiefly in the late second century BC, it used stairways and colonnades to lead worshippers towards the oracle of Fortuna. Above it stands the Renaissance Palazzo Colonna Barberini, now home to the National Archaeological Museum. Its best-known treasure is the Nile Mosaic, showing an Egyptian landscape during the river’s annual flood. Below, the Roman forum survives around Piazza Regina Margherita and the Cathedral of Sant’Agapito. Palestrina is also the birthplace of composer Giovanni Pierluigi, whose music became a defining part of Europe’s Renaissance sacred tradition.",
    "factLabel": "Did you know?",
    "fact": "The celebrated Nile Mosaic dates from the late second century BC and is one of the most important surviving Hellenistic mosaics.",
    "imageAlt": "Stone niches and terraced ruins of the Sanctuary of Fortuna Primigenia in Palestrina",
    "photoCredit": "Photo: Zanner · Wikimedia Commons",
    "back": "Back to Italy"
  },
  "es": {
    "locale": "es_IT",
    "title": "Palestrina – la antigua Praeneste y el santuario de la Fortuna | Europe Explorer",
    "description": "Descubre Palestrina, en el Lacio: la antigua Praeneste, el santuario aterrazado de la Fortuna Primigenia, el Mosaico del Nilo y el casco histórico.",
    "kicker": "Una ciudad en la ladera marcada por un santuario antiguo",
    "lead": "Al este de Roma, Palestrina se eleva sobre el valle en el lugar de la antigua Praeneste. Su santuario aterrazado dedicado a la Fortuna es uno de los testimonios más notables de la arquitectura helenística en Italia.",
    "support": "El mapa se abre junto al centro histórico y el santuario de la Fortuna Primigenia; los puntos y detalles disponibles dependen de la cobertura cartográfica actual.",
    "cta": "Explorar Palestrina en el mapa",
    "storyTitle": "Tras las huellas de la antigua Praeneste",
    "story": "Palestrina ocupa el lugar de la antigua Praeneste, una ciudad destacada del Lacio prerromano. Su silueta está marcada por el santuario de la Fortuna Primigenia, cuyas terrazas ascienden por el monte Ginestro. Desarrollado sobre todo a finales del siglo II a. C., sus escalinatas y pórticos conducían al oráculo de la diosa Fortuna. En la parte alta se alza el palacio renacentista Colonna Barberini, sede del Museo Arqueológico Nacional. Su pieza más famosa es el Mosaico del Nilo, con un paisaje egipcio durante la crecida anual del río. Más abajo, el antiguo foro romano dejó su huella alrededor de Piazza Regina Margherita y la catedral de Sant’Agapito. Palestrina es también la ciudad natal del compositor Giovanni Pierluigi, figura esencial de la música sacra renacentista europea.",
    "factLabel": "¿Sabías que…?",
    "fact": "El célebre Mosaico del Nilo data de finales del siglo II a. C. y es uno de los mosaicos helenísticos conservados más importantes.",
    "imageAlt": "Nichos de piedra y ruinas aterrazadas del santuario de la Fortuna Primigenia en Palestrina",
    "photoCredit": "Fotografía: Zanner · Wikimedia Commons",
    "back": "Volver a Italia"
  },
  "fr": {
    "locale": "fr_IT",
    "title": "Palestrina – l’ancienne Praeneste et le sanctuaire de Fortuna | Europe Explorer",
    "description": "Découvrez Palestrina dans le Latium : l’ancienne Praeneste, le sanctuaire en terrasses de Fortuna Primigenia, la mosaïque du Nil et le centre historique.",
    "kicker": "Une ville en pente façonnée par un sanctuaire antique",
    "lead": "À l’est de Rome, Palestrina domine la vallée sur le site de l’ancienne Praeneste. Son sanctuaire en terrasses dédié à Fortuna compte parmi les témoignages les plus remarquables de l’architecture hellénistique en Italie.",
    "support": "La carte s’ouvre près du centre historique et du sanctuaire de Fortuna Primigenia ; les points et détails disponibles dépendent de la couverture cartographique actuelle.",
    "cta": "Explorer Palestrina sur la carte",
    "storyTitle": "Sur les traces de l’ancienne Praeneste",
    "story": "Palestrina occupe le site de l’ancienne Praeneste, une cité importante du Latium préromain. Son paysage est dominé par le sanctuaire de Fortuna Primigenia et ses terrasses sur le mont Ginestro. Aménagé surtout à la fin du IIe siècle av. J.-C., il conduisait les fidèles vers l’oracle de Fortuna par des escaliers et des portiques. En haut se dresse le palais Renaissance Colonna Barberini, siège du Musée archéologique national. Son trésor le plus célèbre est la mosaïque du Nil, qui représente un paysage égyptien pendant la crue annuelle du fleuve. Plus bas, l’ancien forum romain a laissé son empreinte autour de la Piazza Regina Margherita et de la cathédrale Sant’Agapito. Palestrina est la ville natale du compositeur Giovanni Pierluigi, figure majeure de la musique sacrée européenne.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La célèbre mosaïque du Nil date de la fin du IIe siècle av. J.-C. et compte parmi les mosaïques hellénistiques conservées les plus importantes.",
    "imageAlt": "Niches de pierre et ruines en terrasses du sanctuaire de Fortuna Primigenia à Palestrina",
    "photoCredit": "Photo : Zanner · Wikimedia Commons",
    "back": "Retour en Italie"
  },
  "it": {
    "locale": "it_IT",
    "title": "Palestrina – l’antica Praeneste e il Santuario della Fortuna | Europe Explorer",
    "description": "Scopri Palestrina nel Lazio: l’antica Praeneste, il Santuario terrazzato della Fortuna Primigenia, il Mosaico del Nilo e il centro storico.",
    "kicker": "Una città in salita segnata dalle terrazze di un santuario antico",
    "lead": "A est di Roma, Palestrina domina la valle sul sito dell’antica Praeneste. Il suo santuario terrazzato dedicato alla Fortuna è una delle testimonianze più significative dell’architettura ellenistica in Italia.",
    "support": "La mappa si apre vicino al centro storico e al Santuario della Fortuna Primigenia; punti e dettagli disponibili dipendono dalla copertura cartografica attuale.",
    "cta": "Esplora Palestrina sulla mappa",
    "storyTitle": "Sulle tracce dell’antica Praeneste",
    "story": "Palestrina sorge sul sito dell’antica Praeneste, una città importante del Lazio preromano. Il suo profilo è dominato dal Santuario della Fortuna Primigenia, un complesso di terrazze sul monte Ginestro. Sviluppato soprattutto alla fine del II secolo a.C., guidava i fedeli verso l’oracolo di Fortuna attraverso scalinate e portici. In alto si trova il palazzo rinascimentale Colonna Barberini, sede del Museo Archeologico Nazionale. Il suo tesoro più famoso è il Mosaico del Nilo, con un paesaggio egiziano durante la piena annuale del fiume. Più in basso, l’antico foro romano ha lasciato il segno intorno a piazza Regina Margherita e alla cattedrale di Sant’Agapito. Palestrina è anche la città natale del compositore Giovanni Pierluigi, figura centrale della musica sacra rinascimentale europea.",
    "factLabel": "Lo sapevi?",
    "fact": "Il celebre Mosaico del Nilo risale alla fine del II secolo a.C. ed è uno dei più importanti mosaici ellenistici conservati.",
    "imageAlt": "Nicchie in pietra e rovine terrazzate del Santuario della Fortuna Primigenia a Palestrina",
    "photoCredit": "Foto: Zanner · Wikimedia Commons",
    "back": "Torna in Italia"
  },
  "nl": {
    "locale": "nl_IT",
    "title": "Palestrina – het antieke Praeneste en het heiligdom van Fortuna | Europe Explorer",
    "description": "Ontdek Palestrina in Lazio: het antieke Praeneste, het terrassenheiligdom van Fortuna Primigenia, het Nijlmozaïek en de historische binnenstad.",
    "kicker": "Een heuvelstad gevormd door de terrassen van een antiek heiligdom",
    "lead": "Ten oosten van Rome ligt Palestrina boven het dal, op de plek van het antieke Praeneste. Het terrassenheiligdom van Fortuna is een van de opvallendste voorbeelden van hellenistische architectuur in Italië.",
    "support": "De kaart opent bij het historische centrum en het heiligdom van Fortuna Primigenia; beschikbare punten en details zijn afhankelijk van de actuele kaartdekking.",
    "cta": "Verken Palestrina op de kaart",
    "storyTitle": "In de voetsporen van het antieke Praeneste",
    "story": "Palestrina ligt op de plek van het antieke Praeneste, een belangrijke stad in het voor-Romeinse Latium. Het stadsbeeld wordt bepaald door het heiligdom van Fortuna Primigenia, met terrassen tegen de Monte Ginestro. Het werd aan het einde van de tweede eeuw v.Chr. uitgebouwd; trappen leidden naar het orakel van Fortuna. Bovenaan staat het renaissancepaleis Colonna Barberini, nu de thuisbasis van het Nationaal Archeologisch Museum. Het beroemdste topstuk is het Nijlmozaïek, met een Egyptisch landschap tijdens de jaarlijkse overstroming. Lager leeft de herinnering aan het Romeinse forum voort rond Piazza Regina Margherita en de kathedraal van Sant’Agapito. Palestrina is ook de geboorteplaats van componist Giovanni Pierluigi, een sleutelfiguur in de renaissancemuziek.",
    "factLabel": "Wist je dat?",
    "fact": "Het beroemde Nijlmozaïek dateert uit de late tweede eeuw v.Chr. en behoort tot de belangrijkste bewaard gebleven hellenistische mozaïeken.",
    "imageAlt": "Stenen nissen en terrasvormige ruïnes van het heiligdom van Fortuna Primigenia in Palestrina",
    "photoCredit": "Foto: Zanner · Wikimedia Commons",
    "back": "Terug naar Italië"
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'IT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const countryHref = '/' + lang + '/places/italy'
  const frame = renderDestinationFrame({ lang, languageLinks, countryHref, countryLabel: COUNTRY[lang], footerHref: countryHref, footerLabel: t.back })
  const discovery = await destinationDiscoveryHtml(lang, 'it-palestrina')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Palestrina', alternateName: ['Tusculum Novum'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Lazio' }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 41.8390, longitude: 12.8912 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/italy' },
      { '@type': 'ListItem', position: 2, name: 'Palestrina', item: canonical }
    ] }
  ]
  const styles = [
    DESTINATION_FRAME_STYLES,
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:28px;color:#f2a65a;font:10px "DM Mono",monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb:before{content:"";width:25px;height:1px;background:#f2a65a}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px "DM Mono",monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}}'
  ].join('')
  const html = [
    '<!doctype html><html lang="' + lang + '"><head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>' + styles + '</style></head><body><div class="shell">',
    frame.header,
    '<main><section class="hero" aria-labelledby="page-title"><nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/italy">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">Palestrina</span></nav>',
    '<div class="hero-grid"><div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1 id="page-title">Palestrina</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" alt="' + escapeHtml(t.imageAlt) + '" width="1280" height="960" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">' + escapeHtml(t.photoCredit) + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + escapeHtml(PHOTO.license) + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><aside class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</aside></article></section>',
    discovery, '</main>', frame.footer, '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
