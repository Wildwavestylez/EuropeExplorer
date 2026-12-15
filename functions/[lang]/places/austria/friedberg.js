import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/friedberg'
const DESTINATION_ID = 'at-friedberg'
const CENTER = { lat: '47.44156', lon: '16.05785', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/steiermark'
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/5/53/Friedberg_Stadtplatz.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Friedberg_Stadtplatz.jpg',
  author: 'Josef Moser',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
  width: 1024,
  height: 768
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Štýrsko",
    "title": "Friedberg – historické štýrské město u průsmyku Wechsel | Europe Explorer",
    "description": "Poznejte Friedberg ve východním Štýrsku: středověké hlavní náměstí, kostel sv. Jakuba a příběh pevnosti, která střežila průsmyk Wechsel.",
    "kicker": "Město, které střežilo průsmyk Wechsel",
    "lead": "Friedberg vyrostl jako pohraniční pevnost na důležité cestě přes pohoří Wechsel. Jeho uzavřené historické náměstí, kostel sv. Jakuba a okolní zalesněné kopce dodnes připomínají polohu mezi Štýrskem a Burgenlandem.",
    "support": "Prozkoumejte historické centrum Friedbergu a okolní krajinu Wechselu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Friedberg na mapě",
    "storyTitle": "Pevnost na staré hranici",
    "factLabel": "Věděli jste?",
    "fact": "Po téměř 200 let zde mělo významné postavení soukenictví; městská kronika zmiňuje přibližně třicet soukenických mistrů.",
    "imageAlt": "Hlavní náměstí ve Friedbergu ve Štýrsku s historickými domy a věží kostela.",
    "story": "Friedberg leží na jižní straně pohoří Wechsel, mezi zalesněnými kopci východního Štýrska a Burgenlandu. Vznikl jako pohraniční pevnost Babenberků: vévoda Leopold V. ji roku 1194 založil, aby střežila průsmyk Wechsel a chránila osídlení před vpády z východu. Městská kronika uvádí, že na stavbu připadla část výkupného za anglického krále Richarda Lví srdce. Po staletí zůstával Friedberg zeměpanským městem, ale opakovaně jej zasáhly nájezdy a požáry. Později zde téměř dvě století určovalo život soukenictví; místní mistři vyráběli látky pro obyvatele i armádu. Historické centrum dodnes vypráví o někdejší hranici: uzavřené hlavní náměstí doplňuje kostel sv. Jakuba a dochované úseky opevnění. Nad střechami začínají lesnaté svahy Wechselu, které městu dávají klidný ráz.",
    "back": "Zpět do Štýrska"
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Steiermark",
    "title": "Friedberg – historische Grenzstadt am Wechselpass | Europe Explorer",
    "description": "Entdecken Sie Friedberg in der Oststeiermark: den historischen Hauptplatz, die Stadtpfarrkirche St. Jakob und die Geschichte einer Grenzfestung.",
    "kicker": "Eine Stadt, die den Wechselpass bewachte",
    "lead": "Friedberg entstand als Grenzfestung an einer wichtigen Route über das Wechselgebirge. Der geschlossene historische Hauptplatz, die Stadtpfarrkirche St. Jakob und die bewaldeten Hügel erinnern bis heute an die Lage zwischen Steiermark und Burgenland.",
    "support": "Entdecken Sie die historische Altstadt von Friedberg und die Landschaft des Wechsellands auf der Europe-Explorer-Karte.",
    "cta": "Friedberg auf der Karte entdecken",
    "storyTitle": "Eine Festung an der alten Grenze",
    "factLabel": "Schon gewusst?",
    "fact": "Fast 200 Jahre lang war das Tuchmacherhandwerk ein wichtiger Wirtschaftszweig; die Stadtchronik nennt rund dreißig Tuchmachermeister.",
    "imageAlt": "Der Hauptplatz von Friedberg in der Steiermark mit historischen Häusern und dem Kirchturm.",
    "story": "Friedberg liegt an der Südseite des Wechselgebirges, zwischen den bewaldeten Hügeln der Oststeiermark und dem Burgenland. Die Stadt entstand als Grenzfestung der Babenberger: Herzog Leopold V. ließ sie 1194 errichten, um den Wechselpass zu sichern und die Siedlungen vor Angriffen aus dem Osten zu schützen. Laut Stadtchronik wurde dafür ein Teil des Lösegeldes für den englischen König Richard Löwenherz verwendet. Später prägte das Tuchmacherhandwerk den Ort fast zwei Jahrhunderte lang; die Meister fertigten Stoffe für Bevölkerung und Militär. Der historische Kern erzählt noch heute von dieser Grenzlage: Der geschlossene Hauptplatz, die Stadtpfarrkirche St. Jakob und erhaltene Mauerreste prägen das Stadtbild. Dahinter beginnen die bewaldeten Höhen des Wechsellands.",
    "back": "Zurück in die Steiermark"
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Styria",
    "title": "Friedberg, Styria – a historic town on the Wechsel Pass | Europe Explorer",
    "description": "Discover Friedberg in eastern Styria: its historic main square, St James’s Church and the story of a fortress guarding the Wechsel Pass.",
    "kicker": "A town that guarded the Wechsel Pass",
    "lead": "Friedberg grew as a frontier fortress on an important route across the Wechsel mountains. Its enclosed historic square, parish church of St James and wooded hills still reveal its position between Styria and Burgenland.",
    "support": "Explore Friedberg’s historic centre and the surrounding Wechsel landscape on the Europe Explorer map.",
    "cta": "Explore Friedberg on the map",
    "storyTitle": "A fortress on an old frontier",
    "factLabel": "Did you know?",
    "fact": "Clothmaking remained important here for almost 200 years; the town chronicle records around thirty master clothmakers.",
    "imageAlt": "Friedberg’s main square in Styria, with historic buildings and the church tower.",
    "story": "Friedberg lies on the southern side of the Wechsel mountains, among the wooded hills of eastern Styria near Burgenland. It began as a Babenberg frontier fortress: Duke Leopold V established it in 1194 to guard the Wechsel Pass and protect settlements from attacks from the east. Part of the ransom paid for Richard the Lionheart helped fund its construction, according to the town chronicle. Clothmaking later shaped local life for almost two centuries, as master craftsmen produced fabric for residents and the military. The historic centre still reflects this borderland past through its enclosed main square, the parish church of St James and surviving sections of the old fortifications. Beyond the rooftops, the wooded ridges of the Wechsel give the town its quiet rural character.",
    "back": "Back to Styria"
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Estiria",
    "title": "Friedberg – ciudad histórica de Estiria junto al paso del Wechsel | Europe Explorer",
    "description": "Descubre Friedberg, en Estiria oriental: su plaza histórica, la iglesia de Santiago y la historia de una fortaleza fronteriza.",
    "kicker": "La ciudad que vigilaba el paso del Wechsel",
    "lead": "Friedberg nació como fortaleza fronteriza en una ruta clave a través de las montañas del Wechsel. Su plaza histórica, la iglesia de Santiago y las colinas boscosas recuerdan su posición entre Estiria y Burgenland.",
    "support": "Explora el centro histórico de Friedberg y el paisaje del Wechsel en el mapa de Europe Explorer.",
    "cta": "Explorar Friedberg en el mapa",
    "storyTitle": "Una fortaleza en la antigua frontera",
    "factLabel": "¿Sabías que…?",
    "fact": "La industria pañera fue importante durante casi 200 años; la crónica municipal menciona unos treinta maestros pañeros.",
    "imageAlt": "Plaza principal de Friedberg, en Estiria, con edificios históricos y la torre de la iglesia.",
    "story": "Friedberg se encuentra en la vertiente sur de las montañas del Wechsel, entre las colinas boscosas de Estiria oriental y Burgenland. Nació como fortaleza fronteriza de los Babenberg: en 1194 el duque Leopoldo V la estableció para vigilar el paso del Wechsel y proteger los asentamientos de los ataques del este. La crónica municipal señala que parte del rescate por Ricardo Corazón de León contribuyó a financiar la construcción. Más tarde, la industria pañera marcó la vida local durante casi dos siglos: los maestros artesanos producían tejidos para la población y el ejército. El centro histórico conserva esa memoria fronteriza en su plaza principal de trazado cerrado, la iglesia parroquial de Santiago y varios tramos de las antiguas fortificaciones. El Wechsel enmarca el horizonte boscoso.",
    "back": "Volver a Estiria"
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Styrie",
    "title": "Friedberg – ville historique de Styrie au col du Wechsel | Europe Explorer",
    "description": "Découvrez Friedberg, en Styrie orientale : sa place historique, l’église Saint-Jacques et l’histoire d’une forteresse frontalière.",
    "kicker": "La ville qui surveillait le col du Wechsel",
    "lead": "Friedberg s’est développée comme forteresse frontalière sur une route importante traversant le massif du Wechsel. Sa place historique, l’église Saint-Jacques et les collines boisées rappellent sa position entre la Styrie et le Burgenland.",
    "support": "Explorez le centre historique de Friedberg et les paysages du Wechsel sur la carte Europe Explorer.",
    "cta": "Explorer Friedberg sur la carte",
    "storyTitle": "Une forteresse sur l’ancienne frontière",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le travail du drap a compté pendant près de 200 ans ; la chronique municipale mentionne une trentaine de maîtres drapiers.",
    "imageAlt": "La place principale de Friedberg en Styrie, avec ses maisons historiques et le clocher.",
    "story": "Friedberg se situe sur le versant sud du massif du Wechsel, parmi les collines boisées de la Styrie orientale, près du Burgenland. La ville naquit comme forteresse frontalière des Babenberg : en 1194, le duc Léopold V la fit établir pour surveiller le col du Wechsel et protéger les habitants contre les incursions venues de l’est. Selon la chronique municipale, une partie de la rançon de Richard Cœur de Lion contribua à financer sa construction. Le travail du drap marqua ensuite la vie locale pendant près de deux siècles ; les artisans fournissaient tissus et étoffes à la population comme à l’armée. Le centre historique conserve cette mémoire frontalière autour de sa place principale, de l’église Saint-Jacques et des vestiges des anciennes fortifications. Le Wechsel ferme l’horizon.",
    "back": "Retour en Styrie"
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Stiria",
    "title": "Friedberg – città storica della Stiria sul passo del Wechsel | Europe Explorer",
    "description": "Scopri Friedberg nella Stiria orientale: la piazza storica, la chiesa di San Giacomo e la storia della fortezza sul passo del Wechsel.",
    "kicker": "La città che sorvegliava il passo del Wechsel",
    "lead": "Friedberg nacque come fortezza di confine lungo un’importante via attraverso il massiccio del Wechsel. La piazza storica, la chiesa parrocchiale di San Giacomo e le colline boscose raccontano ancora la sua posizione tra Stiria e Burgenland.",
    "support": "Esplora il centro storico di Friedberg e il paesaggio del Wechsel sulla mappa di Europe Explorer.",
    "cta": "Esplora Friedberg sulla mappa",
    "storyTitle": "Una fortezza sull’antico confine",
    "factLabel": "Lo sapevi?",
    "fact": "La produzione di panni fu importante per quasi 200 anni; la cronaca cittadina ricorda circa trenta maestri tessitori.",
    "imageAlt": "La piazza principale di Friedberg in Stiria, con edifici storici e il campanile.",
    "story": "Friedberg sorge sul versante meridionale del massiccio del Wechsel, tra le colline boscose della Stiria orientale e il Burgenland. Nacque come fortezza di confine dei Babenberg: nel 1194 il duca Leopoldo V la fondò per controllare il passo del Wechsel e proteggere gli insediamenti dalle incursioni provenienti da est. Secondo la cronaca cittadina, parte del riscatto per Riccardo Cuor di Leone contribuì alla costruzione. In seguito la produzione di panni segnò la vita locale per quasi due secoli: gli artigiani realizzavano tessuti per gli abitanti e per l’esercito. Il centro storico conserva questa memoria di città di confine nella piazza principale raccolta, nella chiesa parrocchiale di San Giacomo e in alcuni tratti delle antiche fortificazioni. Intorno si alzano i boschi del Wechsel.",
    "back": "Torna in Stiria"
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Stiermarken",
    "title": "Friedberg – historische grensstad aan de Wechselpas | Europe Explorer",
    "description": "Ontdek Friedberg in Oost-Stiermarken: het historische plein, de Sint-Jakobuskerk en het verhaal van een vesting aan de oude grens.",
    "kicker": "De stad die de Wechselpas bewaakte",
    "lead": "Friedberg groeide als grensvesting aan een belangrijke route door het Wechselgebergte. Het besloten historische plein, de parochiekerk van Sint-Jakobus en de beboste heuvels herinneren aan de ligging tussen Stiermarken en Burgenland.",
    "support": "Ontdek het historische centrum van Friedberg en het landschap van het Wechselgebied op de Europe Explorer-kaart.",
    "cta": "Ontdek Friedberg op de kaart",
    "storyTitle": "Een vesting aan de oude grens",
    "factLabel": "Wist je dat?",
    "fact": "De lakenmakerij bleef bijna 200 jaar belangrijk; de stadskroniek vermeldt ongeveer dertig meester-lakenmakers.",
    "imageAlt": "Het centrale plein van Friedberg in Stiermarken, met historische huizen en de kerktoren.",
    "story": "Friedberg ligt aan de zuidkant van het Wechselgebergte, tussen de beboste heuvels van Oost-Stiermarken en Burgenland. De stad ontstond als grensvesting van de Babenbergers: hertog Leopold V stichtte haar in 1194 om de Wechselpas te bewaken en nederzettingen tegen aanvallen uit het oosten te beschermen. Volgens de stadskroniek werd een deel van het losgeld voor Richard Leeuwenhart voor de bouw gebruikt. Later bepaalde de lakenmakerij bijna twee eeuwen het plaatselijke leven; ambachtsmeesters maakten stoffen voor inwoners en leger. De historische kern bewaart dit grensverleden rond het besloten centrale plein, de parochiekerk van Sint-Jakobus en delen van de oude stadsverdediging. Daarachter beginnen de beboste heuvels van het Wechselgebied.",
    "back": "Terug naar Stiermarken"
  }
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Friedberg</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Friedberg', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.44156, longitude: 16.05785 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Friedberg', item: canonical }
    ] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = \`<!doctype html>
<html lang="\${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>\${escapeHtml(t.title)}</title><meta name="description" content="\${escapeHtml(t.description)}">
<link rel="canonical" href="\${canonical}"><link rel="alternate" hreflang="x-default" href="\${SITE}/en\${SLUG}">\${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="\${t.locale}"><meta property="og:title" content="\${escapeHtml(t.title)}"><meta property="og:description" content="\${escapeHtml(t.description)}"><meta property="og:url" content="\${canonical}"><meta property="og:image" content="\${PHOTO.src}"><meta property="og:image:alt" content="\${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="\${PHOTO.width}"><meta property="og:image:height" content="\${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="\${PHOTO.src}"><meta name="twitter:image:alt" content="\${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">\${JSON.stringify(jsonLd).replace(/</g, '\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">\${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">\${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">\${escapeHtml(t.kicker)}</div><h1>Friedberg</h1><p class="lead">\${escapeHtml(t.lead)}</p><p class="map-support">\${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="\${escapeHtml(mapUrl(lang))}">\${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="\${PHOTO.src}" width="\${PHOTO.width}" height="\${PHOTO.height}" alt="\${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: \${PHOTO.author} · <a href="\${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="\${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">\${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">\${escapeHtml(t.storyTitle)}</h2><p class="story-text">\${escapeHtml(t.story)}</p><div class="fact"><strong>\${escapeHtml(t.factLabel)}</strong> \${escapeHtml(t.fact)}</div></article></section>
\${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">\${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>\`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
