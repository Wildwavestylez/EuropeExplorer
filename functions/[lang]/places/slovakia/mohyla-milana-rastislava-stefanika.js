import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const ID = 'sk-mohyla-milana-rastislava-stefanika'
const SLUG = '/places/slovakia/mohyla-milana-rastislava-stefanika'
const CENTER = { lat: '48.679444', lon: '17.563333', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/e/e1/Bradlo_Mohyla.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Bradlo_Mohyla.jpg',
  author: 'Peter Zelizňák (photograph; monument designed by Dušan Jurkovič)',
  license: 'CC0 1.0',
  licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/'
}
const COUNTRY = {
  cs: 'Slovensko', de: 'Slowakei', en: 'Slovakia',
  es: 'Eslovaquia', fr: 'Slovaquie', it: 'Slovacchia', nl: 'Slowakije'
}
const REGION = {
  cs: 'Trenčianský kraj', de: 'Region Trenčín', en: 'Trenčín Region',
  es: 'Región de Trenčín', fr: 'Région de Trenčín', it: 'Regione di Trenčín', nl: 'Regio Trenčín'
}
const LANGS = {
  "cs": {
    "locale": "cs_SK",
    "name": "Mohyla Milana Rastislava Štefánika",
    "title": "Mohyla Milana Rastislava Štefánika – památník na Bradle | Europe Explorer",
    "description": "Poznejte mohylu na Bradle: monument Dušana Jurkoviče, místo posledního odpočinku Milana Rastislava Štefánika a výraznou dominantu nad Brezovou pod Bradlom.",
    "kicker": "Monumentální památník na vrchu Bradlo",
    "lead": "Na vrchu Bradlo nad Brezovou pod Bradlom stojí kamenná mohyla, která spojuje památku Milana Rastislava Štefánika s mimořádným dílem architekta Dušana Jurkoviče.",
    "support": "Mapa Europe Exploreru vás zavede přímo k mohyle a ukáže její polohu v krajině Myjavských kopanic.",
    "cta": "Prozkoumat mohylu na mapě",
    "storyTitle": "Paměť vytesaná do bílého travertinu",
    "factLabel": "Věděli jste?",
    "fact": "Čtyři obelisky v rozích horní terasy měří přibližně 12 metrů.",
    "imageAlt": "Mohyla Milana Rastislava Štefánika na vrchu Bradlo s kamennou terasou a obelisky",
    "back": "Zpět na Slovensko",
    "story": "Mohyla na vrchu Bradlo nad Brezovou pod Bradlom připomíná Milana Rastislava Štefánika, astronoma, diplomata, francouzského generála a jednu z klíčových osobností vzniku Československa. Po jeho smrti při letecké havárii u Bratislavy 4. května 1919 byly jeho ostatky 11. května uloženy na Bradle spolu s ostatky italských letců, kteří zahynuli při stejné tragédii. Architekt Dušan Jurkovič představil první návrh pomníku roku 1920; základní kámen byl položen v květnu 1924. Stavba z bílého spišského travertinu zabrala 280 pracovních dní a slavnostní odhalení se konalo 23. září 1928. Dvě terasy, mohutné kamenné kvádry a čtyři dvanáctimetrové obelisky vytvářejí výraznou siluetu. Mohyla je od roku 1968 národní kulturní památkou a roku 2009 byla zapsána mezi Evropské kulturní dědictví."
  },
  "de": {
    "locale": "de_SK",
    "name": "Mausoleum von Milan Rastislav Štefánik",
    "title": "Štefánik-Mausoleum auf Bradlo – Denkmal in der Slowakei | Europe Explorer",
    "description": "Entdecken Sie das Mausoleum von Milan Rastislav Štefánik auf dem Bradlo, ein monumentales Werk des Architekten Dušan Jurkovič.",
    "kicker": "Ein Denkmal auf dem Gipfel des Bradlo",
    "lead": "Auf dem Berg Bradlo über Brezová pod Bradlom erinnert ein monumentales steinernes Mausoleum an Milan Rastislav Štefánik und das Werk des Architekten Dušan Jurkovič.",
    "support": "Die Europe-Explorer-Karte führt direkt zum Mausoleum und zeigt seine Lage in der Landschaft der Myjava-Berge.",
    "cta": "Mausoleum auf der Karte entdecken",
    "storyTitle": "Erinnerung in weißem Travertin",
    "factLabel": "Schon gewusst?",
    "fact": "Die vier Obelisken an den Ecken der oberen Terrasse sind etwa zwölf Meter hoch.",
    "imageAlt": "Mausoleum von Milan Rastislav Štefánik auf dem Berg Bradlo mit steinerner Terrasse und Obelisken",
    "back": "Zurück in die Slowakei",
    "story": "Das Mausoleum auf dem Berg Bradlo oberhalb von Brezová pod Bradlom erinnert an Milan Rastislav Štefánik, Astronom, Diplomat, französischer General und Mitbegründer der Tschechoslowakei. Nach seinem Tod bei einem Flugzeugunglück nahe Bratislava am 4. Mai 1919 wurden seine sterblichen Überreste am 11. Mai auf Bradlo beigesetzt. Architekt Dušan Jurkovič legte 1920 einen ersten Entwurf vor; der Grundstein wurde im Mai 1924 gelegt. Der Bau aus weißem Zipser Travertin dauerte 280 Arbeitstage und wurde am 23. September 1928 feierlich enthüllt. Zwei Terrassen, massive Steinquader und vier zwölf Meter hohe Obelisken prägen die Silhouette auf dem offenen Bergrücken. Seit 1968 ist das Mausoleum ein nationales Kulturdenkmal; 2009 wurde es in das Europäische Kulturerbe aufgenommen."
  },
  "en": {
    "locale": "en_GB",
    "name": "Milan Rastislav Štefánik Mausoleum",
    "title": "Milan Rastislav Štefánik Mausoleum on Bradlo | Europe Explorer",
    "description": "Discover the Bradlo mausoleum, Dušan Jurkovič’s landmark memorial to Milan Rastislav Štefánik above Brezová pod Bradlom.",
    "kicker": "A monumental memorial on Bradlo Hill",
    "lead": "Above Brezová pod Bradlom, a striking stone mausoleum crowns Bradlo Hill, commemorating Milan Rastislav Štefánik through the architecture of Dušan Jurkovič.",
    "support": "The Europe Explorer map takes you to the mausoleum and places it within the landscape of the Myjava Hills.",
    "cta": "Explore the mausoleum on the map",
    "storyTitle": "A memorial carved in white travertine",
    "factLabel": "Did you know?",
    "fact": "The four obelisks at the corners of the upper terrace rise about twelve metres.",
    "imageAlt": "Milan Rastislav Štefánik Mausoleum on Bradlo Hill, showing its stone terrace and obelisks",
    "back": "Back to Slovakia",
    "story": "The mausoleum crowns Bradlo Hill above Brezová pod Bradlom and commemorates Milan Rastislav Štefánik, astronomer, diplomat, French army general and a key figure in Czechoslovakia's creation. After his death in an aircraft crash near Bratislava on 4 May 1919, his remains were buried on Bradlo on 11 May alongside Italian airmen who died in the same tragedy. Architect Dušan Jurkovič presented an initial design in 1920; the foundation stone was laid in May 1924. Built from white Spiš travertine, the monument took 280 working days and was unveiled on 23 September 1928. Two terraces, massive stone blocks and four twelve-metre obelisks form a striking silhouette on the open hilltop. The memorial became a national cultural monument in 1968 and received the European Heritage Label in 2009."
  },
  "es": {
    "locale": "es_ES",
    "name": "Mausoleo de Milan Rastislav Štefánik",
    "title": "Mausoleo de Štefánik en Bradlo – monumento de Eslovaquia | Europe Explorer",
    "description": "Descubre el mausoleo de Bradlo, monumento de Dušan Jurkovič dedicado a Milan Rastislav Štefánik, sobre Brezová pod Bradlom.",
    "kicker": "Un monumento en la cima de Bradlo",
    "lead": "Sobre Brezová pod Bradlom, un mausoleo de piedra corona la colina de Bradlo y recuerda a Milan Rastislav Štefánik mediante la arquitectura de Dušan Jurkovič.",
    "support": "El mapa de Europe Explorer te lleva hasta el mausoleo y muestra su posición en el paisaje de las colinas de Myjava.",
    "cta": "Explorar el mausoleo en el mapa",
    "storyTitle": "Memoria tallada en travertino blanco",
    "factLabel": "¿Sabías que…?",
    "fact": "Los cuatro obeliscos de las esquinas de la terraza superior miden unos doce metros.",
    "imageAlt": "Mausoleo de Milan Rastislav Štefánik en Bradlo, con su terraza de piedra y obeliscos",
    "back": "Volver a Eslovaquia",
    "story": "El mausoleo corona la colina de Bradlo, sobre Brezová pod Bradlom, y recuerda a Milan Rastislav Štefánik, científico, diplomático y general francés, figura clave de la historia checoslovaca. Tras morir en un accidente aéreo cerca de Bratislava el 4 de mayo de 1919, sus restos fueron enterrados en Bradlo el día 11. El arquitecto Dušan Jurkovič presentó el primer proyecto en 1920 y la primera piedra se colocó en mayo de 1924. Construido con travertino blanco de Spiš, el monumento requirió 280 jornadas de trabajo y se inauguró el 23 de septiembre de 1928. Dos terrazas, grandes bloques de piedra y cuatro obeliscos de doce metros forman una silueta poderosa sobre la cima. El mausoleo es monumento cultural nacional desde 1968 y recibió el Sello de Patrimonio Europeo en 2009."
  },
  "fr": {
    "locale": "fr_FR",
    "name": "Mausolée de Milan Rastislav Štefánik",
    "title": "Mausolée de Štefánik à Bradlo – monument slovaque | Europe Explorer",
    "description": "Découvrez le mausolée de Bradlo, œuvre de Dušan Jurkovič dédiée à Milan Rastislav Štefánik, au-dessus de Brezová pod Bradlom.",
    "kicker": "Un monument au sommet de Bradlo",
    "lead": "Au-dessus de Brezová pod Bradlom, un mausolée de pierre couronne la colline de Bradlo et rend hommage à Milan Rastislav Štefánik par l’architecture de Dušan Jurkovič.",
    "support": "La carte Europe Explorer vous conduit au mausolée et situe le monument dans le paysage des collines de Myjava.",
    "cta": "Explorer le mausolée sur la carte",
    "storyTitle": "La mémoire sculptée dans le travertin blanc",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les quatre obélisques aux angles de la terrasse supérieure mesurent environ douze mètres.",
    "imageAlt": "Mausolée de Milan Rastislav Štefánik à Bradlo, avec sa terrasse de pierre et ses obélisques",
    "back": "Retour en Slovaquie",
    "story": "Le mausolée domine la colline de Bradlo, au-dessus de Brezová pod Bradlom, et rend hommage à Milan Rastislav Štefánik, astronome, diplomate, général français et acteur majeur de la fondation de la Tchécoslovaquie. Après sa mort dans un accident d’avion près de Bratislava, le 4 mai 1919, sa dépouille fut inhumée à Bradlo le 11 mai. L’architecte Dušan Jurkovič présenta un premier projet en 1920 ; la première pierre fut posée en mai 1924. Construit en travertin blanc de Spiš, le monument demanda 280 journées de travail et fut inauguré le 23 septembre 1928. Deux terrasses, de grands blocs de pierre et quatre obélisques de douze mètres composent une silhouette puissante sur la crête. Le mausolée est monument culturel national depuis 1968 et a reçu le Label du patrimoine européen en 2009."
  },
  "it": {
    "locale": "it_IT",
    "name": "Mausoleo di Milan Rastislav Štefánik",
    "title": "Mausoleo di Štefánik a Bradlo – monumento slovacco | Europe Explorer",
    "description": "Scopri il mausoleo di Bradlo, opera di Dušan Jurkovič dedicata a Milan Rastislav Štefánik, sopra Brezová pod Bradlom.",
    "kicker": "Un monumento sulla cima di Bradlo",
    "lead": "Sopra Brezová pod Bradlom, un mausoleo in pietra domina la collina di Bradlo e ricorda Milan Rastislav Štefánik attraverso l’architettura di Dušan Jurkovič.",
    "support": "La mappa di Europe Explorer conduce al mausoleo e ne mostra la posizione nel paesaggio delle colline di Myjava.",
    "cta": "Esplora il mausoleo sulla mappa",
    "storyTitle": "La memoria scolpita nel travertino bianco",
    "factLabel": "Lo sapevi?",
    "fact": "I quattro obelischi agli angoli della terrazza superiore sono alti circa dodici metri.",
    "imageAlt": "Mausoleo di Milan Rastislav Štefánik a Bradlo, con terrazza in pietra e obelischi",
    "back": "Torna in Slovacchia",
    "story": "Il mausoleo sorge sulla collina di Bradlo, sopra Brezová pod Bradlom, e ricorda Milan Rastislav Štefánik, astronomo, diplomatico, generale francese e protagonista della nascita della Cecoslovacchia. Dopo la sua morte in un incidente aereo vicino a Bratislava, il 4 maggio 1919, le sue spoglie furono sepolte a Bradlo l’11 maggio. L’architetto Dušan Jurkovič presentò il primo progetto nel 1920; la prima pietra fu posata nel maggio 1924. Realizzato in travertino bianco di Spiš, il monumento richiese 280 giornate di lavoro e fu inaugurato il 23 settembre 1928. Due terrazze, grandi blocchi di pietra e quattro obelischi alti dodici metri disegnano una sagoma imponente sulla cima. Dal 1968 il mausoleo è monumento culturale nazionale e nel 2009 ha ricevuto il Marchio del patrimonio europeo."
  },
  "nl": {
    "locale": "nl_NL",
    "name": "Mausoleum van Milan Rastislav Štefánik",
    "title": "Mausoleum van Štefánik op Bradlo – monument in Slowakije | Europe Explorer",
    "description": "Ontdek het mausoleum op Bradlo, het monument van Dušan Jurkovič voor Milan Rastislav Štefánik boven Brezová pod Bradlom.",
    "kicker": "Een monument op de top van Bradlo",
    "lead": "Boven Brezová pod Bradlom bekroont een monumentaal stenen mausoleum de heuvel Bradlo, ter nagedachtenis aan Milan Rastislav Štefánik en het werk van architect Dušan Jurkovič.",
    "support": "De Europe Explorer-kaart brengt je naar het mausoleum en toont de ligging in het landschap van de Myjava-heuvels.",
    "cta": "Ontdek het mausoleum op de kaart",
    "storyTitle": "Herinnering in wit travertijn",
    "factLabel": "Wist je dat?",
    "fact": "De vier obelisken op de hoeken van het bovenste terras zijn ongeveer twaalf meter hoog.",
    "imageAlt": "Mausoleum van Milan Rastislav Štefánik op Bradlo met stenen terras en obelisken",
    "back": "Terug naar Slowakije",
    "story": "Het mausoleum staat op de heuvel Bradlo boven Brezová pod Bradlom en herdenkt Milan Rastislav Štefánik, astronoom, diplomaat, Franse generaal en een belangrijke grondlegger van Tsjecho-Slowakije. Na zijn dood bij een vliegtuigongeluk nabij Bratislava op 4 mei 1919 werden zijn stoffelijke resten op 11 mei op Bradlo begraven. Architect Dušan Jurkovič presenteerde in 1920 een eerste ontwerp; de eerste steen werd in mei 1924 gelegd. De bouw in wit travertijn uit Spiš duurde 280 werkdagen en het monument werd op 23 september 1928 plechtig onthuld. Twee terrassen, zware stenen blokken en vier twaalf meter hoge obelisken vormen een krachtig silhouet op de open heuveltop. Sinds 1968 is het mausoleum een nationaal cultureel monument; in 2009 kreeg het het Europees Erfgoedlabel."
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'SK', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404 })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const countryUrl = SITE + '/' + lang + '/places/slovakia'
  const regionUrl = SITE + '/' + lang + '/places/slovakia/trencin-region'
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: 'Mohyla Milana Rastislava Štefánika', alternateName: ['Mohyla M. R. Štefánika', 'Štefánik Mausoleum', 'Bradlo Mausoleum', 'Štefánikova mohyla'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Trenčín Region, Slovakia' }, geo: { '@type': 'GeoCoordinates', latitude: 48.679444, longitude: 17.563333 }, description: t.description, url: canonical, image: PHOTO.src },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: countryUrl },
      { '@type': 'ListItem', position: 2, name: REGION[lang], item: regionUrl },
      { '@type': 'ListItem', position: 3, name: t.name, item: canonical }
    ]}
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
    '.hero{padding:48px clamp(24px,8vw,130px) 46px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.breadcrumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.breadcrumb{display:flex;align-items:center;gap:10px;color:#f2a65a}.breadcrumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.breadcrumb a:hover{text-decoration:underline}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(38px,5vw,68px)/1.06 Manrope,sans-serif;letter-spacing:-2.6px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px}.cta:hover{background:#ffc17d}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
    '.story{max-width:1180px;margin:0 auto;padding:54px 28px 62px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:26px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:26px}.hero{padding-top:34px}.story{padding:40px 24px 46px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:30px 22px 34px}.hero h1{letter-spacing:-1.6px}.cta{width:100%}.story{padding:32px 22px 40px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style>', '</head>', '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><nav class="breadcrumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/slovakia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + '/places/slovakia/trencin-region">' + escapeHtml(REGION[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(t.name) + '</span></nav><div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.name) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1559" height="1039" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery, '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/slovakia">' + escapeHtml(t.back) + ' ↗</a></footer></div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
