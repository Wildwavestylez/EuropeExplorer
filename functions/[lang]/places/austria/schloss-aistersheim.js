import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/schloss-aistersheim'
const DESTINATION_ID = 'at-schloss-aistersheim'
const CENTER = { lat: '48.18641', lon: '13.73989', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Aistersheim_-_Schloss.JPG/800px-Aistersheim_-_Schloss.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Aistersheim_-_Schloss.JPG",
  "author": "C.Stadler/Bwag",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 800,
  "height": 533
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "region": "Horní Rakousko",
    "country": "Rakousko",
    "title": "Schloss Aistersheim – renesanční vodní zámek v Horním Rakousku | Europe Explorer",
    "description": "Objevte Schloss Aistersheim, vodní zámek s renesančními arkádami, nádvořím a příběhem středověké pohraniční pevnosti.",
    "kicker": "Renesanční sídlo obklopené vodou",
    "lead": "Schloss Aistersheim patří k výrazným renesančním zámkům Horního Rakouska. Mohutné nárožní věže, arkádové nádvoří a vodní příkop připomínají jeho někdejší obrannou roli.",
    "support": "Mapa Europe Exploreru vás zavede přímo k zámku a ukáže jeho polohu v krajině Hausruckviertelu.",
    "cta": "Prozkoumat Schloss Aistersheim na mapě",
    "storyTitle": "Pohraniční pevnost proměněná v renesanční sídlo",
    "factLabel": "Věděli jste?",
    "fact": "Zámek stojí na dřevěných pilotech a je celý obklopen vodou; ke vstupům vedou dva mosty.",
    "imageAlt": "Jižní pohled na vodní zámek Schloss Aistersheim se čtyřmi nárožními věžemi",
    "back": "Zpět na Europe Explorer",
    "story": "Vodní zámek Aistersheim v Hausruckviertelu má počátky přibližně v polovině 12. století a jeho založení se spojuje s minnesängrem Dietmarem von Aist. Hrad střežil někdejší hranici mezi bavorským a rakouským územím. Roku 1471 byl napaden a v červenci 1620 po osm dní obléhán bavorskými vojsky. Renesanční přestavba mu dala dnešní podobu: roku 1603 získal dvoupatrové arkády a dvě schodiště, zatímco v nádvoří zůstaly gotické portály. Třípatrovou stavbu zvýrazňují mohutné okrouhlé nárožní věže. Zámek stojí na dřevěných pilotech a obklopuje jej voda; ke vstupům vedou dva mosty. Za zdmi se nachází arkádové nádvoří, rytířský sál, knihovna a kaple. Jde o soukromé historické sídlo, nikoli běžné muzeum, a prohlídky je proto nutné domluvit předem."
  },
  "de": {
    "locale": "de_AT",
    "region": "Oberösterreich",
    "country": "Österreich",
    "title": "Schloss Aistersheim – Renaissance-Wasserschloss in Oberösterreich | Europe Explorer",
    "description": "Entdecken Sie Schloss Aistersheim: ein Renaissance-Wasserschloss mit Arkadenhof, Ecktürmen und bewegter Grenzgeschichte.",
    "kicker": "Ein Renaissancejuwel im Wasser",
    "lead": "Schloss Aistersheim zählt zu den markanten Renaissanceanlagen Oberösterreichs. Runde Ecktürme, Arkadenhof und Wassergraben erinnern an seine frühere Funktion als Grenzbefestigung.",
    "support": "Die Europe-Explorer-Karte führt Sie direkt zum Schloss und zeigt seine Lage im Hausruckviertel.",
    "cta": "Schloss Aistersheim auf der Karte entdecken",
    "storyTitle": "Von der Grenzfeste zum Renaissancewohnsitz",
    "factLabel": "Schon gewusst?",
    "fact": "Das Schloss steht auf Holzpiloten und ist vollständig von Wasser umgeben; zwei Brücken führen zu den Eingängen.",
    "imageAlt": "Südansicht des Wasserschlosses Schloss Aistersheim mit seinen runden Ecktürmen",
    "back": "Zurück zu Europe Explorer",
    "story": "Das Wasserschloss Aistersheim im Hausruckviertel geht auf die Mitte des 12. Jahrhunderts zurück und wird mit dem Minnesänger Dietmar von Aist verbunden. Die Anlage sicherte einst die Grenze zwischen Bayern und Österreich. 1471 wurde das Schloss angegriffen; 1620 nahmen bayerische Truppen es nach achttägiger Belagerung ein. Die Renaissance gab ihm seine heutige Gestalt: 1603 entstanden zweigeschossige Arkadengänge und Stiegenhäuser, im Innenhof blieben gotische Tore erhalten. Der dreigeschossige Bau besitzt runde Ecktürme. Er ruht auf Holzpiloten und ist von Wasser umgeben; zwei Brücken führen zu den Eingängen. Im Inneren liegen Arkadenhof, Rittersaal, Bibliothek und Kapelle. Schloss Aistersheim ist privat bewohnt, kein gewöhnliches Museum. Besichtigungen müssen vorab vereinbart werden."
  },
  "en": {
    "locale": "en_AT",
    "region": "Upper Austria",
    "country": "Austria",
    "title": "Schloss Aistersheim – Renaissance water castle in Upper Austria | Europe Explorer",
    "description": "Discover Schloss Aistersheim, a Renaissance water castle with arcaded courtyard, corner towers and a remarkable frontier history.",
    "kicker": "A Renaissance castle surrounded by water",
    "lead": "Schloss Aistersheim is one of Upper Austria’s distinctive Renaissance residences. Its round corner towers, arcaded courtyard and moat recall its former role as a fortified frontier seat.",
    "support": "The Europe Explorer map takes you directly to the castle and places it in the wider Hausruckviertel landscape.",
    "cta": "Explore Schloss Aistersheim on the map",
    "storyTitle": "From frontier stronghold to Renaissance residence",
    "factLabel": "Did you know?",
    "fact": "The castle stands on wooden piles and is completely surrounded by water, with two bridges leading to its entrances.",
    "imageAlt": "South view of Schloss Aistersheim water castle and its round corner towers",
    "back": "Back to Europe Explorer",
    "story": "Aistersheim Water Castle in the Hausruckviertel dates back to the middle of the twelfth century and is linked to the minnesinger Dietmar von Aist. The stronghold once guarded the frontier between Bavaria and Austria. It was attacked in 1471 and taken by Bavarian troops after an eight-day siege in 1620. Renaissance rebuilding gave it its present form: in 1603, two-storey arcades and staircases were added, while Gothic gateways survived in the courtyard. The three-storey building has round corner towers. It stands on wooden piles and is surrounded by water; two bridges lead to the entrances. Inside are an arcaded courtyard, knights’ hall, library and chapel. Schloss Aistersheim remains a privately owned historic residence, not a conventional museum. Visits must be arranged in advance."
  },
  "es": {
    "locale": "es_AT",
    "region": "Alta Austria",
    "country": "Austria",
    "title": "Schloss Aistersheim – castillo renacentista sobre el agua | Europe Explorer",
    "description": "Descubre Schloss Aistersheim, un castillo renacentista rodeado de agua, con patio porticado y torres en las esquinas.",
    "kicker": "Una joya renacentista rodeada de agua",
    "lead": "Schloss Aistersheim es una de las residencias renacentistas más singulares de Alta Austria. Sus torres circulares, el patio porticado y el foso recuerdan su antigua función defensiva.",
    "support": "El mapa de Europe Explorer te lleva hasta el castillo y muestra su ubicación en el paisaje del Hausruckviertel.",
    "cta": "Explorar Schloss Aistersheim en el mapa",
    "storyTitle": "De fortaleza fronteriza a residencia renacentista",
    "factLabel": "¿Sabías que…?",
    "fact": "El castillo se levanta sobre pilotes de madera y está completamente rodeado de agua; dos puentes conducen a sus entradas.",
    "imageAlt": "Vista sur del castillo de agua Schloss Aistersheim con sus torres circulares",
    "back": "Volver a Europe Explorer",
    "story": "El castillo de agua de Aistersheim, en el Hausruckviertel, se remonta a mediados del siglo XII y su fundación se relaciona con el trovador Dietmar von Aist. La fortaleza protegía la frontera entre Baviera y Austria. Fue atacada en 1471 y tomada por tropas bávaras tras ocho días de asedio en 1620. La reconstrucción renacentista le dio su aspecto actual: en 1603 recibió galerías de dos pisos; en el patio se conservaron portales góticos. El edificio tiene torres circulares en las esquinas. Se levanta sobre pilotes de madera y está rodeado de agua; dos puentes conducen a las entradas. Dentro se encuentran el patio porticado, la sala de los caballeros, la biblioteca y la capilla. Schloss Aistersheim es una residencia privada, no un museo. Las visitas deben concertarse con antelación."
  },
  "fr": {
    "locale": "fr_AT",
    "region": "Haute-Autriche",
    "country": "Autriche",
    "title": "Schloss Aistersheim – château d’eau Renaissance en Haute-Autriche | Europe Explorer",
    "description": "Découvrez Schloss Aistersheim, un château d’eau Renaissance aux tours d’angle et à la cour à arcades.",
    "kicker": "Un joyau Renaissance entouré d’eau",
    "lead": "Schloss Aistersheim compte parmi les demeures Renaissance remarquables de Haute-Autriche. Ses tours rondes, sa cour à arcades et ses douves rappellent son ancien rôle défensif.",
    "support": "La carte Europe Explorer vous conduit au château et situe le domaine dans le paysage du Hausruckviertel.",
    "cta": "Explorer Schloss Aistersheim sur la carte",
    "storyTitle": "D’une forteresse frontalière à une demeure Renaissance",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le château repose sur des pilotis de bois et est entièrement entouré d’eau ; deux ponts conduisent aux entrées.",
    "imageAlt": "Vue méridionale du château d’eau Schloss Aistersheim et de ses tours rondes",
    "back": "Retour à Europe Explorer",
    "story": "Le château d’eau d’Aistersheim, dans le Hausruckviertel, remonte au milieu du XIIe siècle et sa fondation est associée au Minnesänger Dietmar von Aist. La forteresse fut attaquée en 1471 puis prise par les troupes bavaroises après huit jours de siège en 1620. La reconstruction Renaissance lui donna son aspect actuel : en 1603, des galeries à deux niveaux furent aménagées et des portails gothiques conservés dans la cour. L’édifice possède des tours rondes d’angle. Il repose sur des pilotis et est entouré d’eau ; deux ponts mènent aux entrées. À l’intérieur se trouvent une cour à arcades, une salle des chevaliers, une bibliothèque et une chapelle. Schloss Aistersheim demeure une résidence privée, non un musée. Les visites doivent être convenues à l’avance."
  },
  "it": {
    "locale": "it_AT",
    "region": "Alta Austria",
    "country": "Austria",
    "title": "Schloss Aistersheim – castello rinascimentale sull’acqua | Europe Explorer",
    "description": "Scopri Schloss Aistersheim, castello rinascimentale circondato dall’acqua, con cortile porticato e torri angolari.",
    "kicker": "Un gioiello rinascimentale sull’acqua",
    "lead": "Schloss Aistersheim è una delle residenze rinascimentali più caratteristiche dell’Alta Austria. Le torri circolari, il cortile porticato e il fossato ricordano la sua antica funzione difensiva.",
    "support": "La mappa di Europe Explorer conduce direttamente al castello e ne mostra la posizione nel paesaggio dell’Hausruckviertel.",
    "cta": "Esplora Schloss Aistersheim sulla mappa",
    "storyTitle": "Da fortezza di confine a residenza rinascimentale",
    "factLabel": "Lo sapevi?",
    "fact": "Il castello poggia su pali di legno ed è completamente circondato dall’acqua; due ponti conducono agli ingressi.",
    "imageAlt": "Veduta meridionale del castello sull’acqua Schloss Aistersheim con torri angolari",
    "back": "Torna a Europe Explorer",
    "story": "Il castello sull’acqua di Aistersheim, nell’Hausruckviertel, risale alla metà del XII secolo ed è legato al Minnesänger Dietmar von Aist. La fortezza proteggeva l’antico confine tra Baviera e Austria. Fu attaccata nel 1471 e conquistata dalle truppe bavaresi dopo un assedio di otto giorni nel 1620. La ricostruzione rinascimentale gli diede l’aspetto attuale: nel 1603 furono aggiunte arcate su due livelli, mentre nel cortile rimasero portali gotici. L’edificio di tre piani ha torri circolari agli angoli. Poggia su pali di legno ed è circondato dall’acqua; due ponti conducono agli ingressi. All’interno si trovano un cortile porticato, la sala dei cavalieri, una biblioteca e una cappella. Schloss Aistersheim è una residenza privata, non un museo. Le visite vanno concordate in anticipo."
  },
  "nl": {
    "locale": "nl_AT",
    "region": "Opper-Oostenrijk",
    "country": "Oostenrijk",
    "title": "Schloss Aistersheim – renaissance-waterkasteel in Opper-Oostenrijk | Europe Explorer",
    "description": "Ontdek Schloss Aistersheim, een renaissance-waterkasteel met arcadehof, ronde hoektorens en een rijke grensgeschiedenis.",
    "kicker": "Een renaissancejuweel omringd door water",
    "lead": "Schloss Aistersheim is een bijzondere renaissancewoning in Opper-Oostenrijk. De ronde hoektorens, arcadehof en slotgracht herinneren aan de vroegere verdedigingsfunctie.",
    "support": "De Europe Explorer-kaart brengt u rechtstreeks naar het kasteel en toont de ligging in het Hausruckviertel.",
    "cta": "Ontdek Schloss Aistersheim op de kaart",
    "storyTitle": "Van grensvesting tot renaissancewoning",
    "factLabel": "Wist je dat?",
    "fact": "Het kasteel staat op houten palen en is volledig door water omgeven; twee bruggen leiden naar de ingangen.",
    "imageAlt": "Zuidaanzicht van waterslot Schloss Aistersheim met ronde hoektorens",
    "back": "Terug naar Europe Explorer",
    "story": "Waterslot Aistersheim in het Hausruckviertel dateert van het midden van de twaalfde eeuw en wordt verbonden met minnezanger Dietmar von Aist. Het kasteel bewaakte ooit de grens tussen Beieren en Oostenrijk. In 1471 werd het aangevallen; in 1620 namen Beierse troepen het na een beleg van acht dagen in. Een renaissanceverbouwing gaf het zijn huidige vorm: in 1603 kreeg het arcades op twee verdiepingen, terwijl gotische poorten op de binnenplaats bewaard bleven. Het kasteel heeft ronde hoektorens. Het staat op houten palen en is omgeven door water; twee bruggen leiden naar de ingangen. Binnen bevinden zich een arcadehof, ridderzaal, bibliotheek en kapel. Schloss Aistersheim is een particulier woonverblijf, geen gewoon museum. Een bezoek moet vooraf worden afgesproken."
  }
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

function breadcrumbHtml(lang) {
  const t = LANGS[lang]
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Schloss Aistersheim</span></nav>'
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'LandmarksOrHistoricalBuildings',
      name: 'Schloss Aistersheim',
      alternateName: ['Wasserschloss Aistersheim', 'Aistersheim Castle'],
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region, containedInPlace: { '@type': 'Country', name: t.country } },
      geo: { '@type': 'GeoCoordinates', latitude: 48.18641, longitude: 13.73989 },
      description: t.description,
      url: canonical,
      image: PHOTO.src
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Schloss Aistersheim', item: canonical }
      ]
    }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="' + PHOTO.width + '"><meta property="og:image:height" content="' + PHOTO.height + '">',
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
    '</style></head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><div class="crumb">' + breadcrumbHtml(lang) + '</div><div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Schloss Aistersheim</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + escapeHtml(mapUrl(lang)) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="960" height="640" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
