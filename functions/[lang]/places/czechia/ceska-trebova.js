const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/ceska-trebova'
const CENTER = { lat: '49.90182', lon: '16.44765', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Rotunda_svat%C3%A9_Kate%C5%99iny.jpg/960px-Rotunda_svat%C3%A9_Kate%C5%99iny.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Rotunda_svat%C3%A9_Kate%C5%99iny.jpg',
  author: 'VikyV',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Česká Třebová – románská rotunda a město železničních příběhů | Europe Explorer',
    description: 'Objevte Českou Třebovou: románskou rotundu sv. Kateřiny, historické Staré náměstí, park Javorka i příběh významného železničního uzlu.',
    kicker: 'Město, kde se středověká památka potkává s železniční historií',
    lead: 'Česká Třebová spojuje klidné východočeské město s příběhem, který dávno překročil jeho hranice. Nad zdejší minulostí bdí románská rotunda sv. Kateřiny, zatímco železnice proměnila město v jednu z nejdůležitějších dopravních křižovatek českých zemí.',
    support: 'Další zajímavosti z města i okolní krajiny postupně doplňujeme na mapu Europe Exploreru.',
    cta: 'Prozkoumat na mapě',
    storyTitle: 'Od středověké osady k železniční křižovatce',
    story: 'První písemná zmínka o Třebové pochází z roku 1278, městem se sídlo označuje už roku 1292. Její nejstarší příběh připomíná rotunda sv. Kateřiny, románská stavba z první poloviny 13. století, jejíž původ i účel zůstávají částečně záhadou. Historické Staré náměstí s renesanční radnicí a mariánským sloupem vypráví další kapitolu města, které poznamenaly ničivé požáry. Zásadní obrat přišel s železnicí: roku 1845 tudy projel vlak na trati z Olomouce do Prahy a o několik let později přibylo spojení s Brnem. Z malého města se stal významný železniční uzel. Místní identitu dnes připomíná také muzeum s příběhy železnice, letadel a legendárního vozítka Velorex.',
    factLabel: 'Věděli jste?',
    fact: 'Městské muzeum vypráví také příběh Velorexu – tříkolového vozítka, které ve městě vyvinuli bratři Stránští.',
    imageAlt: 'Románská rotunda svaté Kateřiny v České Třebové',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_DE',
    title: 'Česká Třebová – romanische Rotunde und Eisenbahngeschichte | Europe Explorer',
    description: 'Entdecken Sie Česká Třebová mit der romanischen Katharinenrotunde, dem Alten Marktplatz, dem Park Javorka und seiner bedeutenden Eisenbahngeschichte.',
    kicker: 'Wo ein mittelalterliches Denkmal auf die Eisenbahngeschichte trifft',
    lead: 'Česká Třebová verbindet den ruhigen Charakter einer ostböhmischen Stadt mit einer Geschichte von überregionaler Bedeutung. Die romanische Katharinenrotunde erinnert an die frühen Jahrhunderte, während die Eisenbahn den Ort zu einem wichtigen Verkehrsknotenpunkt machte.',
    support: 'Weitere Sehenswürdigkeiten der Stadt und ihrer Umgebung ergänzen wir nach und nach auf der Europe-Explorer-Karte.',
    cta: 'Auf der Karte entdecken',
    storyTitle: 'Vom mittelalterlichen Ort zum Eisenbahnknoten',
    story: 'Die erste schriftliche Erwähnung von Třebová stammt aus dem Jahr 1278; bereits 1292 wird der Ort als Stadt bezeichnet. An die frühe Geschichte erinnert die Katharinenrotunde, ein romanischer Bau aus der ersten Hälfte des 13. Jahrhunderts, dessen ursprünglicher Zweck bis heute nicht vollständig geklärt ist. Der Alte Marktplatz mit Renaissance-Rathaus und Mariensäule erzählt von einer Stadt, die mehrfach von verheerenden Bränden getroffen wurde. Einen tiefgreifenden Wandel brachte die Eisenbahn: 1845 fuhr hier der erste Zug auf der Strecke Olmütz–Prag, wenige Jahre später kam die Verbindung nach Brünn hinzu. Aus dem kleinen Ort wurde ein bedeutender Eisenbahnknoten. Das Stadtmuseum bewahrt weitere ungewöhnliche Geschichten – von der Eisenbahn und frühen Flugversuchen bis zum legendären Velorex, der von den Brüdern Stránský entwickelt wurde.',
    factLabel: 'Schon gewusst?',
    fact: 'Das Stadtmuseum erzählt auch die Geschichte des Velorex, eines dreirädrigen Fahrzeugs, das die Brüder Stránský in der Stadt entwickelten.',
    imageAlt: 'Die romanische Katharinenrotunde in Česká Třebová',
    back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_US',
    title: 'Česká Třebová – a Romanesque rotunda and railway town | Europe Explorer',
    description: 'Explore Česká Třebová, from the Romanesque Rotunda of St Catherine and the Old Square to Javorka Park and the town’s railway heritage.',
    kicker: 'A medieval landmark meets a story shaped by the railway',
    lead: 'Česká Třebová is an East Bohemian town with a story that reaches far beyond its size. The Romanesque Rotunda of St Catherine recalls its medieval roots, while the railway transformed the town into one of the Czech lands’ major transport junctions.',
    support: 'We are gradually adding more places of interest from the town and its surroundings to the Europe Explorer map.',
    cta: 'Explore on the map',
    storyTitle: 'From medieval settlement to railway crossroads',
    story: 'The first written reference to Třebová dates from 1278, and the settlement was already described as a town in 1292. Its earliest history is recalled by the Rotunda of St Catherine, a Romanesque building from the first half of the 13th century whose original purpose remains partly uncertain. The Old Square, with its Renaissance town hall and Marian column, tells another chapter in a town repeatedly struck by devastating fires. The railway brought a decisive change: in 1845 the first train travelled through on the Olomouc–Prague line, followed a few years later by the connection to Brno. A small town became a major railway junction. Today, the local museum preserves further unusual stories, from railway history and early aviation experiments to the Velorex three-wheeler developed by the Stránský brothers.',
    factLabel: 'Did you know?',
    fact: 'The town museum also tells the story of the Velorex, a three-wheeled vehicle developed in Česká Třebová by the Stránský brothers.',
    imageAlt: 'The Romanesque Rotunda of St Catherine in Česká Třebová',
    back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_ES',
    title: 'Česká Třebová – una rotonda románica y una ciudad ferroviaria | Europe Explorer',
    description: 'Descubre Česká Třebová: la rotonda románica de Santa Catalina, la Plaza Vieja, el parque Javorka y su importante historia ferroviaria.',
    kicker: 'Un monumento medieval y una historia marcada por el ferrocarril',
    lead: 'Česká Třebová combina el carácter tranquilo de una ciudad de Bohemia oriental con una historia que va mucho más allá de sus límites. La rotonda románica de Santa Catalina recuerda sus raíces medievales, mientras que el ferrocarril la convirtió en un importante nudo de comunicaciones.',
    support: 'Estamos incorporando progresivamente al mapa de Europe Explorer más lugares de interés de la ciudad y sus alrededores.',
    cta: 'Explorar en el mapa',
    storyTitle: 'De asentamiento medieval a cruce ferroviario',
    story: 'La primera mención escrita de Třebová data de 1278 y en 1292 ya aparece como ciudad. Su pasado más antiguo está representado por la rotonda de Santa Catalina, un edificio románico de la primera mitad del siglo XIII cuyo propósito original sigue siendo parcialmente desconocido. La Plaza Vieja, con su ayuntamiento renacentista y la columna mariana, cuenta la historia de una localidad golpeada varias veces por incendios devastadores. El ferrocarril supuso un cambio decisivo: en 1845 pasó el primer tren de la línea Olomouc–Praga y, pocos años después, llegó la conexión con Brno. La pequeña ciudad se convirtió en un importante nudo ferroviario. El museo local conserva otras historias singulares, desde el ferrocarril y los primeros experimentos aeronáuticos hasta el Velorex de tres ruedas, desarrollado por los hermanos Stránský.',
    factLabel: '¿Sabías que…?',
    fact: 'El museo municipal también cuenta la historia del Velorex, un vehículo de tres ruedas desarrollado en la ciudad por los hermanos Stránský.',
    imageAlt: 'La rotonda románica de Santa Catalina en Česká Třebová',
    back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Česká Třebová – rotonde romane et histoire ferroviaire | Europe Explorer',
    description: 'Découvrez Česká Třebová, sa rotonde romane Sainte-Catherine, sa vieille place, le parc Javorka et son important passé ferroviaire.',
    kicker: 'Un monument médiéval au cœur d’une histoire ferroviaire',
    lead: 'Česká Třebová associe le calme d’une ville de Bohême orientale à une histoire qui dépasse largement ses frontières. La rotonde romane Sainte-Catherine rappelle ses origines médiévales, tandis que le chemin de fer en a fait un carrefour majeur des transports tchèques.',
    support: 'Nous ajoutons progressivement à la carte Europe Explorer d’autres lieux d’intérêt de la ville et de ses environs.',
    cta: 'Explorer sur la carte',
    storyTitle: 'Du bourg médiéval au carrefour ferroviaire',
    story: 'La première mention écrite de Třebová date de 1278 ; dès 1292, le lieu est déjà qualifié de ville. Son passé ancien est évoqué par la rotonde Sainte-Catherine, édifice roman de la première moitié du XIIIe siècle dont la fonction d’origine demeure en partie mystérieuse. La vieille place, avec son hôtel de ville Renaissance et sa colonne mariale, raconte l’histoire d’une cité plusieurs fois ravagée par de grands incendies. Le chemin de fer provoqua un tournant décisif : en 1845, le premier train de la ligne Olomouc–Prague traversa la ville, puis la liaison avec Brno fut ouverte quelques années plus tard. Le petit bourg devint un important nœud ferroviaire. Le musée municipal conserve d’autres récits étonnants, de l’histoire du rail aux premières expériences aéronautiques, jusqu’au Velorex à trois roues imaginé par les frères Stránský.',
    factLabel: 'Le saviez-vous ?',
    fact: 'Le musée municipal raconte aussi l’histoire du Velorex, un véhicule à trois roues mis au point dans la ville par les frères Stránský.',
    imageAlt: 'La rotonde romane Sainte-Catherine à Česká Třebová',
    back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_IT',
    title: 'Česká Třebová – una rotonda romanica e una città ferroviaria | Europe Explorer',
    description: 'Scopri Česká Třebová: la rotonda romanica di Santa Caterina, la Piazza Vecchia, il parco Javorka e la sua storia ferroviaria.',
    kicker: 'Un monumento medievale incontra una storia legata alla ferrovia',
    lead: 'Česká Třebová unisce il carattere tranquillo di una città della Boemia orientale a una storia che supera i suoi confini. La rotonda romanica di Santa Caterina ricorda le origini medievali, mentre la ferrovia trasformò la città in uno dei principali nodi di trasporto delle terre ceche.',
    support: 'Stiamo aggiungendo gradualmente alla mappa di Europe Explorer altri luoghi d’interesse della città e dei dintorni.',
    cta: 'Esplora sulla mappa',
    storyTitle: 'Da insediamento medievale a crocevia ferroviario',
    story: 'La prima menzione scritta di Třebová risale al 1278; già nel 1292 l’insediamento viene indicato come città. La sua storia più antica è ricordata dalla rotonda di Santa Caterina, edificio romanico della prima metà del XIII secolo, la cui funzione originaria resta in parte incerta. La Piazza Vecchia, con il municipio rinascimentale e la colonna mariana, racconta di una città più volte colpita da incendi devastanti. La ferrovia portò una svolta decisiva: nel 1845 vi transitò il primo treno sulla linea Olomouc–Praga e pochi anni dopo arrivò il collegamento con Brno. Da piccolo centro, Česká Třebová divenne un importante nodo ferroviario. Il museo cittadino conserva altre storie sorprendenti, dalla ferrovia ai primi esperimenti aeronautici, fino al Velorex a tre ruote ideato dai fratelli Stránský.',
    factLabel: 'Lo sapevi?',
    fact: 'Il museo cittadino racconta anche la storia del Velorex, un veicolo a tre ruote sviluppato in città dai fratelli Stránský.',
    imageAlt: 'La rotonda romanica di Santa Caterina a Česká Třebová',
    back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Česká Třebová – romaanse rotonde en spoorwegstad | Europe Explorer',
    description: 'Ontdek Česká Třebová met de romaanse Sint-Catharin rotonde, het Oude Plein, Javorka-park en de rijke spoorweggeschiedenis.',
    kicker: 'Een middeleeuws monument en een stad gevormd door de spoorwegen',
    lead: 'Česká Třebová combineert het rustige karakter van een stad in Oost-Bohemen met een geschiedenis die veel verder reikt. De romaanse rotonde van Sint-Catharina herinnert aan de middeleeuwse oorsprong; de spoorwegen maakten de stad tot een belangrijk vervoersknooppunt.',
    support: 'We voegen geleidelijk meer bezienswaardigheden uit de stad en omgeving toe aan de Europe Explorer-kaart.',
    cta: 'Ontdek op de kaart',
    storyTitle: 'Van middeleeuwse nederzetting tot spoorwegknooppunt',
    story: 'De eerste schriftelijke vermelding van Třebová dateert uit 1278; in 1292 wordt de plaats al als stad aangeduid. De oudste geschiedenis wordt herinnerd door de rotonde van Sint-Catharina, een romaans gebouw uit de eerste helft van de dertiende eeuw waarvan de oorspronkelijke functie deels onzeker blijft. Het Oude Plein met het renaissance-stadhuis en de Mariakolom vertelt over een stad die herhaaldelijk door verwoestende branden werd getroffen. De spoorweg bracht een beslissende verandering: in 1845 reed de eerste trein over de lijn Olomouc–Praag en enkele jaren later volgde de verbinding met Brno. Zo groeide de kleine stad uit tot een belangrijk spoorwegknooppunt. Het stadsmuseum bewaart ook bijzondere verhalen over spoorwegen, vroege luchtvaart en de Velorex-driewieler die door de gebroeders Stránský werd ontwikkeld.',
    factLabel: 'Wist je dat?',
    fact: 'Het stadsmuseum vertelt ook het verhaal van de Velorex, een driewielig voertuig dat in de stad door de gebroeders Stránský werd ontwikkeld.',
    imageAlt: 'De romaanse rotonde van Sint-Catharina in Česká Třebová',
    back: 'Terug naar Europe Explorer'
  }
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char])
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view:'map', country:'CZ', lat:CENTER.lat, lon:CENTER.lon, zoom:CENTER.zoom, lang })
  return '/?' + params.toString()
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status:404, headers:{'content-type':'text/plain; charset=utf-8'} })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumbItems = [
    { '@type':'ListItem', position:1, name:COUNTRY[lang], item:SITE + '/' + lang + '/places/czechia' },
    { '@type':'ListItem', position:2, name:'Česká Třebová', item:canonical }
  ]
  const jsonLd = [
    { '@context':'https://schema.org', '@type':'City', name:'Česká Třebová', alternateName:['Ceska Trebova'], description:t.description, url:canonical, geo:{ '@type':'GeoCoordinates', latitude:49.90182, longitude:16.44765 }, containedInPlace:{ '@type':'AdministrativeArea', name:'Pardubický kraj, Czechia' } },
    { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:breadcrumbItems }
  ]
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:48px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:30px 22px 34px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">Česká Třebová</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Česká Třebová</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="720" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'} })
}
