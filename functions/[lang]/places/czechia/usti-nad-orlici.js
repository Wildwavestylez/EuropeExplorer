const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/usti-nad-orlici'
const CENTER = { lat: '49.97363', lon: '16.39391', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/%C3%9Ast%C3%AD_nad_Orlic%C3%AD_-_M%C3%ADrov%C3%A9_n%C3%A1m%C4%9Bst%C3%AD.jpg/960px-%C3%9Ast%C3%AD_nad_Orlic%C3%AD_-_M%C3%ADrov%C3%A9_n%C3%A1m%C4%9Bst%C3%AD.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:%C3%9Ast%C3%AD_nad_Orlic%C3%AD_-_M%C3%ADrov%C3%A9_n%C3%A1m%C4%9Bst%C3%AD.jpg',
  author: 'Fojsinek',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Ústí nad Orlicí – od tkalcovského města k architektonickému klenotu | Europe Explorer",
    "description": "Poznejte Ústí nad Orlicí: podloubí Mírového náměstí, secesní Hernychovu vilu, funkcionalistické Roškotovo divadlo a příběh východočeského Manchesteru.",
    "kicker": "Město, kde se textilní minulost potkává s moderní architekturou",
    "lead": "Ústí nad Orlicí vyrostlo na soutoku dvou řek a z někdejšího tkalcovského města se proměnilo v průmyslové centrum s nečekaně pestrou architekturou. Historické podloubí Mírového náměstí tu stojí jen kousek od secesní Hernychovy vily a funkcionalistického Roškotova divadla.",
    "support": "Další zajímavosti z města i okolí postupně doplňujeme na mapu Europe Exploreru.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Od starého Oustí k východočeskému Manchesteru",
    "story": "Ústí nad Orlicí leží na soutoku Tiché Orlice a Třebovky. Z osady Oustí vyrostlo město, jehož téměř čtvercové Mírové náměstí připomíná založení ve druhé polovině 13. století. Podloubí kdysi chránila obchody a řemeslnické dílny; uprostřed stojí mariánský sloup vysvěcený roku 1739. Zásadní proměnu přinesla železnice. Trať Olomouc–Praha, budovaná v letech 1843–1845, pomohla rozmachu textilních továren a městu vynesla přezdívku „východočeský Manchester“. Průmyslové bohatství připomíná secesní Hernychova vila z roku 1906, dnes městské muzeum. Jinou tvář 20. století představuje funkcionalistické Roškotovo divadlo, dokončené roku 1936 a chráněné jako národní kulturní památka. Ústí tak spojuje středověký půdorys, textilní minulost a výraznou moderní architekturu.",
    "factLabel": "Věděli jste?",
    "fact": "Roškotovo divadlo, dokončené roku 1936 podle návrhu architekta Kamila Roškota, patří mezi národní kulturní památky a výrazné příklady české meziválečné funkcionalistické architektury.",
    "imageAlt": "Mírové náměstí v Ústí nad Orlicí s historickými podloubími a mariánským sloupem",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Ústí nad Orlicí – vom Weberort zur Stadt markanter Architektur | Europe Explorer",
    "description": "Entdecken Sie Ústí nad Orlicí: den Arkadenplatz, die Jugendstilvilla Hernych, das funktionalistische Roškot-Theater und die Geschichte des ostböhmischen Manchester.",
    "kicker": "Wo Textilgeschichte auf moderne Architektur trifft",
    "lead": "Ústí nad Orlicí entstand am Zusammenfluss zweier Flüsse. Aus einem Weberort wurde ein bedeutendes Industriezentrum mit überraschend vielfältiger Architektur: historische Arkaden, eine Jugendstilvilla und ein markantes Theater liegen hier nah beieinander.",
    "support": "Weitere Sehenswürdigkeiten der Stadt und ihrer Umgebung ergänzen wir nach und nach auf der Europe-Explorer-Karte.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Vom alten Oustí zum ostböhmischen Manchester",
    "story": "Ústí nad Orlicí liegt am Zusammenfluss von Tichá Orlice und Třebovka. Aus Oustí entstand eine Stadt, deren fast quadratischer Marktplatz an die Gründung in der zweiten Hälfte des 13. Jahrhunderts erinnert. Die Arkaden schützten einst Läden und Werkstätten; in der Mitte steht die 1739 geweihte Mariensäule. Die Bahn veränderte die Stadt. Die Strecke Olmütz–Prag, gebaut zwischen 1843 und 1845, förderte die Textilindustrie und brachte der Stadt den Beinamen „Ostböhmisches Manchester“ ein. An die Unternehmer erinnert die Jugendstilvilla Hernych von 1906, heute Sitz des Stadtmuseums. Einen modernen Kontrast setzt das funktionalistische Roškot-Theater, 1936 fertiggestellt und nationales Kulturdenkmal. So verbindet die Stadt mittelalterlichen Grundriss, Industriegeschichte und moderne Architektur.",
    "factLabel": "Schon gewusst?",
    "fact": "Das Roškot-Theater wurde 1936 nach Plänen des Architekten Kamil Roškot fertiggestellt. Heute ist es ein nationales Kulturdenkmal und ein bedeutendes Beispiel tschechischer Zwischenkriegsarchitektur.",
    "imageAlt": "Der Mírové-Platz in Ústí nad Orlicí mit historischen Arkaden und Mariensäule",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Ústí nad Orlicí – from weaving town to architectural landmark | Europe Explorer",
    "description": "Explore Ústí nad Orlicí: the arcades of Mírové Square, Art Nouveau Hernych Villa, functionalist Roškot Theatre and its textile-industry past.",
    "kicker": "A town where textile heritage meets modern architecture",
    "lead": "Ústí nad Orlicí grew where two rivers meet. Once a town of home weaving, it became an industrial centre with a surprisingly varied architectural legacy: historic arcades, an Art Nouveau villa and a striking modernist theatre.",
    "support": "We are gradually adding more places of interest from the town and its surroundings to the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "From old Oustí to the Manchester of Eastern Bohemia",
    "story": "Ústí nad Orlicí lies where the Tichá Orlice meets the Třebovka. Oustí grew into a town whose almost square main square recalls its foundation in the second half of the 13th century. Arcades once sheltered shops and workshops; at the centre stands a Marian column consecrated in 1739. The railway reshaped Ústí. The Olomouc–Prague line, built between 1843 and 1845, helped textile factories expand and earned the town the nickname “the Manchester of Eastern Bohemia”. The prosperity of textile entrepreneurs is reflected in the Art Nouveau Hernych Villa, built in 1906 and now the town museum. A modern contrast is the functionalist Roškot Theatre, completed in 1936 and protected as a national cultural monument. Ústí brings together a medieval town plan, industrial heritage and modern architecture.",
    "factLabel": "Did you know?",
    "fact": "The Roškot Theatre was completed in 1936 to a design by architect Kamil Roškot. It is now a national cultural monument and an important example of Czech interwar functionalist architecture.",
    "imageAlt": "Mírové Square in Ústí nad Orlicí with its historic arcades and Marian column",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Ústí nad Orlicí – de ciudad textil a referente de arquitectura | Europe Explorer",
    "description": "Descubre Ústí nad Orlicí: los soportales de la plaza de la Paz, la villa Hernych modernista, el teatro Roškot y su pasado textil.",
    "kicker": "Una ciudad donde la herencia textil se encuentra con la arquitectura moderna",
    "lead": "Ústí nad Orlicí nació en la confluencia de dos ríos. De localidad de tejedores pasó a ser un centro industrial con un patrimonio arquitectónico sorprendente: soportales históricos, una villa modernista y un teatro funcionalista.",
    "support": "Estamos incorporando progresivamente al mapa de Europe Explorer más lugares de interés de la ciudad y sus alrededores.",
    "cta": "Explorar en el mapa",
    "storyTitle": "De la antigua Oustí al Manchester de Bohemia Oriental",
    "story": "Ústí nad Orlicí se encuentra donde confluyen los ríos Tichá Orlice y Třebovka. El asentamiento de Oustí se convirtió en una ciudad cuya plaza cuadrada recuerda su fundación en la segunda mitad del siglo XIII. Los soportales protegían tiendas y talleres; en el centro se alza una columna mariana consagrada en 1739. El ferrocarril cambió la ciudad. La línea Olomouc–Praga, construida entre 1843 y 1845, impulsó la industria textil y dio a Ústí el apodo de «Manchester de Bohemia Oriental». La villa modernista Hernych, construida en 1906 y hoy museo municipal, recuerda la prosperidad de aquellos empresarios. Un contraste ofrece el teatro funcionalista Roškot, terminado en 1936 y protegido como monumento cultural nacional. La ciudad une trazado medieval, memoria industrial y arquitectura moderna.",
    "factLabel": "¿Sabías que…?",
    "fact": "El teatro Roškot se terminó en 1936 según el proyecto del arquitecto Kamil Roškot. Hoy está protegido como monumento cultural nacional y es un ejemplo destacado del funcionalismo checo de entreguerras.",
    "imageAlt": "La plaza de la Paz de Ústí nad Orlicí con soportales históricos y columna mariana",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Ústí nad Orlicí – de cité textile à ville d’architecture | Europe Explorer",
    "description": "Découvrez Ústí nad Orlicí : les arcades de la place de la Paix, la villa Art nouveau Hernych, le théâtre fonctionnaliste Roškot et son passé textile.",
    "kicker": "Une ville où l’héritage textile rencontre l’architecture moderne",
    "lead": "Ústí nad Orlicí s’est développée au confluent de deux rivières. Ancienne ville de tisserands, elle est devenue un centre industriel doté d’un patrimoine architectural étonnamment varié : arcades historiques, villa Art nouveau et théâtre moderniste.",
    "support": "Nous ajoutons progressivement à la carte Europe Explorer d’autres lieux d’intérêt de la ville et de ses environs.",
    "cta": "Explorer sur la carte",
    "storyTitle": "De l’ancien Oustí au Manchester de Bohême orientale",
    "story": "Ústí nad Orlicí se trouve au confluent de la Tichá Orlice et de la Třebovka. Oustí est devenu une ville dont la place presque carrée rappelle la fondation au XIIIe siècle. Les arcades abritaient boutiques et ateliers ; au centre se dresse une colonne mariale consacrée en 1739. Le chemin de fer a transformé la ville. La ligne Olomouc–Prague, construite entre 1843 et 1845, a favorisé le textile et valu à Ústí le surnom de « Manchester de Bohême orientale ». La villa Art nouveau Hernych, construite en 1906 et aujourd’hui musée municipal, témoigne de la fortune des industriels. Le théâtre fonctionnaliste Roškot, achevé en 1936 et protégé comme monument culturel national, contraste avec son histoire plus ancienne. La ville associe plan médiéval, mémoire industrielle et architecture moderne.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le théâtre Roškot, achevé en 1936 d’après les plans de l’architecte Kamil Roškot, est classé monument culturel national et compte parmi les exemples marquants du fonctionnalisme tchèque de l’entre-deux-guerres.",
    "imageAlt": "La place de la Paix à Ústí nad Orlicí avec ses arcades historiques et la colonne mariale",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Ústí nad Orlicí – dalla città dei tessitori a un gioiello architettonico | Europe Explorer",
    "description": "Scopri Ústí nad Orlicí: i portici di piazza della Pace, la villa Hernych Art Nouveau, il teatro funzionalista Roškot e il passato tessile.",
    "kicker": "Una città in cui la storia tessile incontra l’architettura moderna",
    "lead": "Ústí nad Orlicí è nata alla confluenza di due fiumi. Da centro di tessitura domestica è diventata una città industriale con un patrimonio architettonico sorprendente: portici storici, una villa Art Nouveau e un teatro modernista.",
    "support": "Stiamo aggiungendo gradualmente alla mappa di Europe Explorer altri luoghi d’interesse della città e dei dintorni.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Dall’antica Oustí alla Manchester della Boemia orientale",
    "story": "Ústí nad Orlicí si trova alla confluenza della Tichá Orlice e della Třebovka. Dall’insediamento di Oustí nacque una città la cui piazza ricorda la fondazione nel XIII secolo. I portici ospitavano botteghe; al centro si trova una colonna mariana consacrata nel 1739. La ferrovia cambiò la città. La linea Olomouc–Praga, costruita tra il 1843 e il 1845, favorì le fabbriche tessili e valse a Ústí il soprannome di «Manchester della Boemia orientale». La villa Hernych in stile Art Nouveau, costruita nel 1906 e oggi museo, ricorda la ricchezza degli industriali. Il teatro funzionalista Roškot, completato nel 1936 e protetto come monumento culturale nazionale, contrasta con il centro storico. La città unisce impianto medievale, memoria industriale e architettura moderna.",
    "factLabel": "Lo sapevi?",
    "fact": "Il teatro Roškot fu completato nel 1936 su progetto dell’architetto Kamil Roškot. Oggi è un monumento culturale nazionale e un importante esempio del funzionalismo ceco tra le due guerre.",
    "imageAlt": "Piazza della Pace a Ústí nad Orlicí con i portici storici e la colonna mariana",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Ústí nad Orlicí – van weversstad tot architectonische blikvanger | Europe Explorer",
    "description": "Ontdek Ústí nad Orlicí: de arcades van het Vredesplein, de art-nouveau-Hernychvilla, het functionalistische Roškot-theater en het textielverleden.",
    "kicker": "Een stad waar textielgeschiedenis en moderne architectuur samenkomen",
    "lead": "Ústí nad Orlicí ontstond waar twee rivieren samenvloeien. De vroegere weversstad groeide uit tot een industrieel centrum met een verrassend gevarieerd architectonisch erfgoed: historische arcades, een art-nouveauvilla en een modernistisch theater.",
    "support": "We voegen geleidelijk meer bezienswaardigheden uit de stad en omgeving toe aan de Europe Explorer-kaart.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Van het oude Oustí tot het Manchester van Oost-Bohemen",
    "story": "Ústí nad Orlicí ligt waar de Tichá Orlice en de Třebovka samenvloeien. Uit Oustí groeide een stad waarvan het bijna vierkante marktplein herinnert aan de stichting in de tweede helft van de dertiende eeuw. De arcades boden beschutting aan winkels; in het midden staat een Mariakolom die in 1739 werd ingewijd. De spoorweg veranderde de stad. De lijn Olomouc–Praag, aangelegd tussen 1843 en 1845, stimuleerde de textielindustrie en bezorgde Ústí de bijnaam ‘Manchester van Oost-Bohemen’. De art-nouveau-Hernychvilla uit 1906, nu het stadsmuseum, herinnert aan de welvaart van textielondernemers. Het functionalistische Roškot-theater, voltooid in 1936 en beschermd als nationaal cultureel monument, vormt een modern contrast. Zo komen middeleeuwse stadsplanning, industrieel erfgoed en moderne architectuur samen.",
    "factLabel": "Wist je dat?",
    "fact": "Het Roškot-theater werd in 1936 voltooid naar een ontwerp van architect Kamil Roškot. Het is nu een nationaal cultureel monument en een belangrijk voorbeeld van Tsjechische functionalistische architectuur uit het interbellum.",
    "imageAlt": "Het Vredesplein in Ústí nad Orlicí met historische arcades en de Mariakolom",
    "back": "Terug naar Europe Explorer"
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
    { '@type':'ListItem', position:2, name:'Ústí nad Orlicí', item:canonical }
  ]
  const jsonLd = [
    { '@context':'https://schema.org', '@type':'City', name:'Ústí nad Orlicí', alternateName:['Wildenschwert'], description:t.description, url:canonical, geo:{ '@type':'GeoCoordinates', latitude:49.97363, longitude:16.39391 }, containedInPlace:{ '@type':'AdministrativeArea', name:'Pardubický kraj, Czechia' } },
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
<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">Ústí nad Orlicí</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Ústí nad Orlicí</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="419" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'} })
}
