import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const ID = 'sk-viglassky-zamok'
const SLUG = '/places/slovakia/viglassky-zamok'
const CENTER = { lat: '48.555278', lon: '19.299444', zoom: '16' }
const COORDINATES = { lat: 48.555278, lon: 19.299444 }
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Z%C3%A1mok_V%C3%ADg%C4%BEa%C5%A1.jpg/1280px-Z%C3%A1mok_V%C3%ADg%C4%BEa%C5%A1.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Z%C3%A1mok_V%C3%ADg%C4%BEa%C5%A1.jpg',
  author: 'Zamok Viglas',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 1280,
  height: 1280
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Slovensko', de: 'Slowakei', en: 'Slovakia',
  es: 'Eslovaquia', fr: 'Slovaquie', it: 'Slovacchia', nl: 'Slowakije'
}
const T = {
  "cs": {
    "locale": "cs_SK",
    "name": "Vígľašský zámek",
    "title": "Vígľašský zámek – královské sídlo a Dračí řád | Europe Explorer",
    "description": "Poznejte Vígľašský zámek nad údolím Slatiny: někdejší královské lovecké sídlo, Dračí řád i citlivou obnovu památky.",
    "kicker": "Královský zámek nad údolím Slatiny",
    "lead": "Nad obcí Vígľaš se zvedá zámek, jehož příběh propojuje středověké královské sídlo, legendu Dračího řádu a pozoruhodnou novodobou obnovu.",
    "support": "Otevřete přesnou polohu zámku v mapě Europe Exploreru a objevte historické památky středního Slovenska.",
    "cta": "Prozkoumat zámek na mapě",
    "storyTitle": "Od královského loveckého sídla k obnovené památce",
    "factLabel": "Věděli jste?",
    "fact": "Vígľaš je spojován se založením Dračího řádu roku 1408 za vlády Zikmunda Lucemburského.",
    "imageAlt": "Obnovený Vígľašský zámek s věžemi, nádvořím a lesnatým okolím",
    "back": "Zpět na Slovensko",
    "story": "Vígľašský zámek vyrůstá nad údolím Slatiny na místě významném už ve středověku. Starší slovanské hradiště vystřídal klášterní objekt spojovaný s templáři a později královské sídlo. Panovníci z rodu Anjou zde budovali hradní zázemí; za Zikmunda Lucemburského se proměnil v lovecký zámek. Roku 1408 je Vígľaš spojován se založením Dračího řádu, jednou z nejvýraznějších kapitol zdejší historie. V dalších staletích se areál měnil v rukou šlechtických rodů a v 16. století získal mohutnější opevnění. Poškození na konci druhé světové války a dlouhé chátrání málem přerušily jeho příběh. Obnova zahájená po roce 2007 vrátila zámku historickou podobu; rekonstrukce skončila roku 2013 a v září 2014 se areál znovu otevřel veřejnosti. Dnes propojuje památkovou architekturu s hotelem a kulturními akcemi."
  },
  "de": {
    "locale": "de_SK",
    "name": "Schloss Vígľaš",
    "title": "Schloss Vígľaš – königlicher Jagdsitz und Drachenorden | Europe Explorer",
    "description": "Entdecken Sie Schloss Vígľaš in der Slowakei: königlicher Jagdsitz, Drachenorden und die Wiederherstellung eines historischen Denkmals.",
    "kicker": "Königliches Schloss über dem Slatina-Tal",
    "lead": "Über dem Ort Vígľaš erhebt sich ein Schloss, dessen Geschichte einen mittelalterlichen Königssitz, den Drachenorden und eine bemerkenswerte Restaurierung verbindet.",
    "support": "Entdecken Sie die genaue Lage des Schlosses auf der Europe-Explorer-Karte und weitere historische Orte der Mittelslowakei.",
    "cta": "Schloss auf der Karte entdecken",
    "storyTitle": "Vom königlichen Jagdsitz zum restaurierten Denkmal",
    "factLabel": "Schon gewusst?",
    "fact": "Vígľaš wird mit der Gründung des Drachenordens im Jahr 1408 unter König Sigismund verbunden.",
    "imageAlt": "Restauriertes Schloss Vígľaš mit Türmen, Innenhof und bewaldeter Umgebung",
    "back": "Zurück zur Slowakei",
    "story": "Schloss Vígľaš erhebt sich über dem Tal der Slatina an einem Ort, der schon im Mittelalter Bedeutung hatte. Auf eine ältere slawische Burgstätte folgte eine Klosteranlage, die mit den Templern verbunden wird, später entstand hier ein königlicher Sitz. Die Herrscher aus dem Haus Anjou bauten die Burg aus; unter Sigismund von Luxemburg wurde sie zum Jagdschloss. Mit Vígľaš wird die Gründung des Drachenordens im Jahr 1408 verbunden – eine prägende Episode der Ortsgeschichte. Kriegsschäden und langer Verfall bedrohten ihren Bestand. Eine nach 2007 begonnene Restaurierung gab dem Schloss sein historisches Erscheinungsbild zurück. Die Arbeiten endeten 2013, im September 2014 wurde die Anlage wieder für Besucher geöffnet. Heute verbindet Vígľaš Denkmalarchitektur mit Hotelbetrieb und kulturellen Veranstaltungen."
  },
  "en": {
    "locale": "en_GB",
    "name": "Vígľaš Castle",
    "title": "Vígľaš Castle – royal hunting seat and the Order of the Dragon | Europe Explorer",
    "description": "Discover Vígľaš Castle in central Slovakia: a royal hunting residence, the Order of the Dragon and a remarkable restoration.",
    "kicker": "A royal castle above the Slatina valley",
    "lead": "Above the village of Vígľaš stands a castle whose story links a medieval royal residence, the Order of the Dragon and a remarkable modern restoration.",
    "support": "Find the castle on the Europe Explorer map and explore historic places across central Slovakia.",
    "cta": "Explore the castle on the map",
    "storyTitle": "From royal hunting seat to restored landmark",
    "factLabel": "Did you know?",
    "fact": "Vígľaš is associated with the establishment of the Order of the Dragon in 1408 under Sigismund of Luxembourg.",
    "imageAlt": "Restored Vígľaš Castle with its towers, courtyard and wooded surroundings",
    "back": "Back to Slovakia",
    "story": "Vígľaš Castle stands above the Slatina valley on a site with a long medieval past. An earlier Slavic hillfort was followed by a religious complex associated with the Knights Templar, before the place became a royal residence. Rulers of the House of Anjou developed the stronghold, and Sigismund of Luxembourg later reshaped it as a hunting seat. The castle is closely linked with the establishment of the Order of the Dragon in 1408, a distinctive chapter in its history. War damage and decades of neglect brought the complex close to ruin. A restoration project launched after 2007 recovered much of its historic character. Work was completed in 2013, and the castle reopened to the public in September 2014. Today, its heritage architecture shares the site with a hotel and cultural events."
  },
  "es": {
    "locale": "es_SK",
    "name": "Castillo de Vígľaš",
    "title": "Castillo de Vígľaš – residencia real y Orden del Dragón | Europe Explorer",
    "description": "Descubre el castillo de Vígľaš, en Eslovaquia central: residencia real, Orden del Dragón y una notable restauración.",
    "kicker": "Un castillo real sobre el valle del Slatina",
    "lead": "Sobre el pueblo de Vígľaš se alza un castillo que une la historia de una residencia real medieval, la Orden del Dragón y una notable restauración.",
    "support": "Localiza el castillo en el mapa de Europe Explorer y descubre otros lugares históricos de Eslovaquia central.",
    "cta": "Explorar el castillo en el mapa",
    "storyTitle": "De residencia real de caza a monumento restaurado",
    "factLabel": "¿Sabías que…?",
    "fact": "Vígľaš está vinculado con la fundación de la Orden del Dragón en 1408, bajo Segismundo de Luxemburgo.",
    "imageAlt": "Castillo de Vígľaš restaurado, con sus torres, patio y entorno boscoso",
    "back": "Volver a Eslovaquia",
    "story": "El castillo de Vígľaš se alza sobre el valle del Slatina, en un lugar con una larga historia medieval. Un antiguo asentamiento fortificado eslavo dio paso a un conjunto religioso relacionado con los templarios y, más tarde, a una residencia real. Los monarcas de la casa de Anjou desarrollaron la fortaleza; Segismundo de Luxemburgo la transformó en residencia de caza. Vígľaš está vinculado con la fundación de la Orden del Dragón en 1408, uno de los episodios más singulares de su pasado. Los daños de la guerra y décadas de abandono estuvieron a punto de borrar el conjunto. Una restauración iniciada después de 2007 recuperó buena parte de su carácter histórico. Las obras concluyeron en 2013 y el castillo volvió a abrir al público en septiembre de 2014. Hoy, su arquitectura convive con un hotel y actividades culturales."
  },
  "fr": {
    "locale": "fr_SK",
    "name": "Château de Vígľaš",
    "title": "Château de Vígľaš – résidence royale et ordre du Dragon | Europe Explorer",
    "description": "Découvrez le château de Vígľaš, en Slovaquie centrale : résidence royale, ordre du Dragon et remarquable restauration.",
    "kicker": "Un château royal au-dessus de la vallée de la Slatina",
    "lead": "Au-dessus du village de Vígľaš se dresse un château dont l’histoire unit résidence royale médiévale, ordre du Dragon et restauration remarquable.",
    "support": "Repérez le château sur la carte Europe Explorer et découvrez d’autres lieux historiques de Slovaquie centrale.",
    "cta": "Explorer le château sur la carte",
    "storyTitle": "De résidence royale de chasse à monument restauré",
    "factLabel": "Le saviez-vous ?",
    "fact": "Vígľaš est associé à la fondation de l’ordre du Dragon en 1408, sous Sigismond de Luxembourg.",
    "imageAlt": "Château de Vígľaš restauré, avec ses tours, sa cour et son cadre boisé",
    "back": "Retour en Slovaquie",
    "story": "Le château de Vígľaš domine la vallée de la Slatina, sur un site important dès le Moyen Âge. Un ancien oppidum slave fut suivi d’un établissement religieux associé aux Templiers, puis d’une résidence royale. Les souverains de la maison d’Anjou développèrent la forteresse ; Sigismond de Luxembourg la transforma en résidence de chasse. Vígľaš est lié à la fondation de l’ordre du Dragon en 1408, épisode marquant de son histoire. Les dégâts de guerre et des décennies d’abandon faillirent entraîner sa disparition. Un programme de restauration lancé après 2007 lui a rendu une grande partie de son caractère historique. Les travaux s’achevèrent en 2013 et le château rouvrit au public en septembre 2014. Aujourd’hui, son architecture accueille aussi un hôtel et des événements culturels."
  },
  "it": {
    "locale": "it_SK",
    "name": "Castello di Vígľaš",
    "title": "Castello di Vígľaš – residenza reale e Ordine del Drago | Europe Explorer",
    "description": "Scopri il castello di Vígľaš, nella Slovacchia centrale: residenza reale, Ordine del Drago e un notevole restauro.",
    "kicker": "Un castello reale sopra la valle della Slatina",
    "lead": "Sopra il villaggio di Vígľaš sorge un castello che unisce la storia di una residenza reale medievale, l’Ordine del Drago e un importante restauro.",
    "support": "Individua il castello sulla mappa di Europe Explorer e scopri altri luoghi storici della Slovacchia centrale.",
    "cta": "Esplora il castello sulla mappa",
    "storyTitle": "Da residenza reale di caccia a monumento restaurato",
    "factLabel": "Lo sapevi?",
    "fact": "Vígľaš è legato alla fondazione dell’Ordine del Drago nel 1408, durante il regno di Sigismondo di Lussemburgo.",
    "imageAlt": "Castello di Vígľaš restaurato, con torri, cortile e dintorni boscosi",
    "back": "Torna in Slovacchia",
    "story": "Il castello di Vígľaš domina la valle della Slatina da un luogo importante già nel Medioevo. A un antico insediamento fortificato slavo seguì un complesso religioso associato ai Templari e, in seguito, una residenza reale. I sovrani della casa d’Angiò svilupparono la fortezza; Sigismondo di Lussemburgo la trasformò in residenza di caccia. Vígľaš è legato alla fondazione dell’Ordine del Drago nel 1408, uno dei capitoli più caratteristici della sua storia. I danni della guerra e decenni di abbandono portarono il complesso vicino alla rovina. Un progetto di restauro avviato dopo il 2007 ne recuperò gran parte dell’aspetto storico. I lavori terminarono nel 2013 e nel settembre 2014 il castello riaprì al pubblico. Oggi l’architettura storica convive con un hotel e iniziative culturali."
  },
  "nl": {
    "locale": "nl_SK",
    "name": "Kasteel Vígľaš",
    "title": "Kasteel Vígľaš – koninklijk jachtslot en de Orde van de Draak | Europe Explorer",
    "description": "Ontdek kasteel Vígľaš in Slowakije: een koninklijk jachtslot, de Orde van de Draak en een bijzondere restauratie.",
    "kicker": "Een koninklijk kasteel boven het Slatina-dal",
    "lead": "Boven het dorp Vígľaš staat een kasteel waar een middeleeuwse koninklijke residentie, de Orde van de Draak en een bijzondere restauratie samenkomen.",
    "support": "Bekijk de exacte ligging op de kaart van Europe Explorer en ontdek historische plaatsen in Midden-Slowakije.",
    "cta": "Ontdek het kasteel op de kaart",
    "storyTitle": "Van koninklijk jachtslot tot gerestaureerd monument",
    "factLabel": "Wist je dat?",
    "fact": "Vígľaš wordt verbonden met de stichting van de Orde van de Draak in 1408 onder Sigismund van Luxemburg.",
    "imageAlt": "Het gerestaureerde kasteel Vígľaš met torens, binnenplaats en beboste omgeving",
    "back": "Terug naar Slowakije",
    "story": "Kasteel Vígľaš ligt boven het dal van de Slatina, op een plek die al in de middeleeuwen belangrijk was. Een Slavische versterkte nederzetting maakte plaats voor een religieus complex dat met de Tempeliers wordt verbonden, en later voor een koninklijke residentie. Heersers uit het huis Anjou bouwden de burcht uit; Sigismund van Luxemburg liet haar tot jachtslot verbouwen. Vígľaš is nauw verbonden met de stichting van de Orde van de Draak in 1408, een markant hoofdstuk uit zijn geschiedenis. Oorlogsschade en langdurig verval brachten het gebouw dicht bij de ondergang. Een restauratieproject dat na 2007 begon, herstelde veel van het historische karakter. De werkzaamheden eindigden in 2013 en in september 2014 ging het kasteel weer open voor bezoekers. Nu gaan erfgoedarchitectuur, een hotel en culturele evenementen samen."
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'SK', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404 })
  const t = T[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/slovakia">' + COUNTRY[lang] + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(t.name) + '</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: t.name, description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: COORDINATES.lat, longitude: COORDINATES.lon }, isAccessibleForFree: false },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/slovakia' },
      { '@type': 'ListItem', position: 2, name: t.name, item: canonical }
    ]}
  ]
  const discovery = await destinationDiscoveryHtml(lang, ID)
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:42px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:24px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}
.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:36px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:30px 22px 36px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><p class="kicker">${escapeHtml(t.kicker)}</p><h1>${escapeHtml(t.name)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="1280" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>${discovery}</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/slovakia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
