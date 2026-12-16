import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }
import destinationPhotoIndex from '../../../../data/geography/destination-photos.json' assert { type: 'json' }
import {localLandmarkPhoto} from '../../../_lib/local-cluster-discovery.js'
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/mauthausen'
const DESTINATION_ID = 'at-mauthausen'
const CENTER = { lat: '48.24090', lon: '14.51677', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// Mauthausen destination: seven-locale SSR, verified town panorama and the map deep link.
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mauthausen_-_Ortsansicht.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Mauthausen_-_Ortsansicht.JPG',
  author: 'C.Stadler/Bwag',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 4959,
  height: 3097
}
const REGION_PATH = '/places/austria/lower-austria'
const COUNTRY_PATH = '/places/austria'

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "region": "Horní Rakousko",
    "country": "Rakousko",
    "title": "Mauthausen – historické město na Dunaji a starý trh | Europe Explorer",
    "description": "Objevte historické centrum Mauthausenu: Marktplatz s pranýřem, kostel sv. Mikuláše, karner sv. Barbory a vodní hrad Pragstein.",
    "kicker": "Starý dunajský trh na soutoku obchodních cest",
    "lead": "Mauthausen vyrostl z mýtní stanice na významném obchodním místě u Dunaje. Jeho historické centrum dodnes spojuje středověké náměstí, kostelní areál a někdejší vodní hrad Pragstein.",
    "support": "Prozkoumejte Marktplatz, historické domy i dunajské nábřeží přímo v mapě Europe Exploreru.",
    "cta": "Prozkoumat Mauthausen na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Mauthausen je jako svobodný trh doložen už roku 1335; hrad Pragstein vznikl na skalním výběžku Dunaje kolem roku 1492.",
    "imageAlt": "Jižní pohled na historické centrum Mauthausenu v Horním Rakousku.",
    "back": "Zpět na Horní Rakousko",
    "storyTitle": "Mýto, obchod a kámen na břehu Dunaje",
    "landmarksHeading": "Památky a místa Mauthausenu",
    "landmarksIntro": "Samostatný průvodce památníkem připomíná historii někdejšího koncentračního tábora a jeho dnešní vzdělávací poslání.",
    "storyLink": "Oficiální historie obce",
    "tourismLink": "Historické centrum a jeho památky",
    "story": "Mauthausen vyrostl na křižovatce dunajské obchodní trasy a cesty se solí a železem, která odtud pokračovala na sever do Čech a na Moravu. Babenberkové tu na konci 10. století zřídili mýtní stanici. Osada Muthusen je doložena roku 1208, jako svobodný trh roku 1335. Z mýta vznikl bohatý dunajský trh. Jeho srdcem je Marktplatz se středověkým pranýřem a starými platany. Nad centrem stojí pozdně gotický kostel sv. Mikuláše z poloviny 15. století; románský karner sv. Barbory uchovává fresky kolem roku 1260. Na skalním výběžku u řeky nechal Lasla von Prag kolem roku 1492 postavit vodní hrad Pragstein. Později proslul Mauthausen těžbou granitu. Zdejší kámen se používal na ulice, mosty i základy staveb v Linci, Vídni a Budapešti. Centrum dodnes vypráví o říčním obchodu a kameni."
  },
  "de": {
    "locale": "de_AT",
    "region": "Oberösterreich",
    "country": "Österreich",
    "title": "Mauthausen – historischer Donaumarkt und Ortskern | Europe Explorer",
    "description": "Entdecken Sie Mauthausens historischen Ortskern mit Marktplatz, Pranger, Pfarrkirche St. Nikolaus und Schloss Pragstein.",
    "kicker": "Ein alter Donaumarkt am Kreuzungspunkt der Handelswege",
    "lead": "Aus einer Mautstelle wurde ein bedeutender Handelsort an der Donau. Mauthausens historischer Ortskern vereint bis heute den mittelalterlichen Marktplatz, das Kirchenensemble und das ehemalige Wasserschloss Pragstein.",
    "support": "Entdecken Sie Marktplatz, historische Bürgerhäuser und das Donauufer auf der Europe-Explorer-Karte.",
    "cta": "Mauthausen auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Mauthausen ist bereits 1335 als freier Markt belegt; Schloss Pragstein entstand um 1492 auf einem Felsen in der Donau.",
    "imageAlt": "Südansicht des historischen Ortszentrums von Mauthausen in Oberösterreich.",
    "back": "Zurück nach Oberösterreich",
    "storyTitle": "Maut, Handel und Stein an der Donau",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Mauthausen",
    "landmarksIntro": "Ein eigener Führer zur Gedenkstätte erläutert die Geschichte des ehemaligen Konzentrationslagers und den heutigen Bildungsauftrag.",
    "storyLink": "Offizielle Ortsgeschichte",
    "tourismLink": "Historisches Mauthausen und seine Bauwerke",
    "story": "Mauthausen entstand am Schnittpunkt der Donauroute und der Salz- und Eisenstraße, die nach Norden Richtung Böhmen und Mähren führte. Die Babenberger errichteten hier gegen Ende des 10. Jahrhunderts eine Mautstelle. Die Siedlung „Muthusen“ ist 1208 erwähnt, als freier Markt 1335. Aus dem Zollplatz wurde ein wohlhabender Donaumarkt. Im Zentrum liegt der Marktplatz mit spätgotischem Pranger und Platanen. Oberhalb steht die Pfarrkirche St. Nikolaus aus der Mitte des 15. Jahrhunderts; das romanische Karner-Heiligtum der hl. Barbara bewahrt Fresken um 1260. Um 1492 ließ Lasla von Prag auf einem Felsen an der Donau das Wasserschloss Pragstein errichten. Später prägten Granitsteinbrüche den Ort. Mauthausener Granit wurde in Linz, Wien und Budapest verbaut. Der Ort erzählt von Handel."
  },
  "en": {
    "locale": "en_AT",
    "region": "Upper Austria",
    "country": "Austria",
    "title": "Mauthausen – historic Danube market town and old centre | Europe Explorer",
    "description": "Explore historic Mauthausen: its market square and pillory, St Nicholas’ Church, St Barbara’s charnel chapel and Pragstein Castle.",
    "kicker": "A historic Danube market at the crossroads of trade",
    "lead": "Mauthausen grew from a river toll station into an important trading place on the Danube. Its old centre still brings together a medieval market square, a historic church quarter and the former moated Pragstein Castle.",
    "support": "Explore the market square, historic town houses and Danube waterfront on the Europe Explorer map.",
    "cta": "Explore Mauthausen on the map",
    "factLabel": "Did you know?",
    "fact": "Mauthausen is documented as a free market in 1335; Pragstein Castle was built on a rocky Danube island around 1492.",
    "imageAlt": "Southern view of historic Mauthausen town centre in Upper Austria.",
    "back": "Back to Upper Austria",
    "storyTitle": "Tolls, trade and stone on the Danube",
    "landmarksHeading": "Landmarks and places in Mauthausen",
    "landmarksIntro": "A dedicated guide to the memorial explores the former concentration camp and its role as a place of remembrance and education.",
    "storyLink": "Official town history",
    "tourismLink": "Historic Mauthausen and its buildings",
    "story": "Mauthausen grew where the Danube trading route met a southern salt-and-iron road leading north towards Bohemia and Moravia. The Babenbergs established a toll station here in the late tenth century. The settlement, recorded as “Muthusen” in 1208, appears as a free market in 1335. It became a prosperous Danube market town. Its heart is the square, with a late-Gothic pillory and old plane trees. The parish church of St Nicholas dates from the mid-fifteenth century; St Barbara’s Romanesque charnel chapel has frescoes from around 1260. Around 1492, Lasla von Prag built Pragstein Castle on a rocky outcrop by the river. Later, granite quarrying shaped local life. Mauthausen stone was used in buildings across Austria and beyond. The old town still reflects river trade and stoneworking."
  },
  "es": {
    "locale": "es_AT",
    "region": "Alta Austria",
    "country": "Austria",
    "title": "Mauthausen – mercado histórico del Danubio y casco antiguo | Europe Explorer",
    "description": "Descubre el centro histórico de Mauthausen: la plaza y su picota, la iglesia de San Nicolás, el osario de Santa Bárbara y el castillo de Pragstein.",
    "kicker": "Un antiguo mercado del Danubio en el cruce de rutas comerciales",
    "lead": "Mauthausen pasó de ser una aduana fluvial a convertirse en un importante centro comercial junto al Danubio. Su casco antiguo conserva la plaza medieval, el conjunto religioso y el antiguo castillo de Pragstein.",
    "support": "Explora la plaza, las casas históricas y el paseo junto al Danubio en el mapa de Europe Explorer.",
    "cta": "Explorar Mauthausen en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "Mauthausen está documentado como mercado libre desde 1335; el castillo de Pragstein se construyó hacia 1492 sobre una roca del Danubio.",
    "imageAlt": "Vista meridional del centro histórico de Mauthausen, en Alta Austria.",
    "back": "Volver a Alta Austria",
    "storyTitle": "Peajes, comercio y piedra junto al Danubio",
    "landmarksHeading": "Monumentos y lugares de Mauthausen",
    "landmarksIntro": "Una guía propia del memorial presenta la historia del antiguo campo y su actual labor educativa.",
    "storyLink": "Historia oficial del municipio",
    "tourismLink": "Mauthausen histórico y sus edificios",
    "story": "Mauthausen creció donde la ruta comercial del Danubio se cruzaba con el camino de la sal y el hierro que conducía hacia Bohemia y Moravia. Los Babenberg establecieron aquí una aduana a finales del siglo X. El asentamiento, citado como «Muthusen» en 1208, aparece como mercado libre en 1335. Se convirtió en un próspero mercado danubiano. Su corazón es la plaza, con una picota tardogótica y plátanos. La iglesia de San Nicolás data de mediados del siglo XV; el osario de Santa Bárbara conserva frescos de hacia 1260. Alrededor de 1492, Lasla von Prag mandó construir el castillo de Pragstein sobre un promontorio junto al río. Después, las canteras de granito marcaron la economía local y su piedra llegó a Linz, Viena y Budapest. El casco antiguo conserva la memoria del comercio fluvial."
  },
  "fr": {
    "locale": "fr_AT",
    "region": "Haute-Autriche",
    "country": "Autriche",
    "title": "Mauthausen – ancien marché du Danube et centre historique | Europe Explorer",
    "description": "Découvrez le centre historique de Mauthausen : place du marché, pilori, église Saint-Nicolas, ossuaire Sainte-Barbe et château de Pragstein.",
    "kicker": "Un ancien marché danubien au croisement des routes commerciales",
    "lead": "Mauthausen est passé d’un poste de péage fluvial à un important lieu de commerce sur le Danube. Son centre ancien réunit toujours une place médiévale, un ensemble religieux et l’ancien château d’eau de Pragstein.",
    "support": "Explorez la place du marché, les maisons historiques et les quais du Danube sur la carte Europe Explorer.",
    "cta": "Explorer Mauthausen sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Mauthausen est attesté comme marché libre dès 1335 ; le château de Pragstein fut construit vers 1492 sur un rocher du Danube.",
    "imageAlt": "Vue méridionale du centre historique de Mauthausen en Haute-Autriche.",
    "back": "Retour en Haute-Autriche",
    "storyTitle": "Péage, commerce et pierre au bord du Danube",
    "landmarksHeading": "Monuments et lieux de Mauthausen",
    "landmarksIntro": "Un guide dédié au mémorial présente l’histoire de l’ancien camp et sa mission pédagogique actuelle.",
    "storyLink": "Histoire officielle de la commune",
    "tourismLink": "Mauthausen historique et ses bâtiments",
    "story": "Mauthausen s’est développé au croisement de la route commerciale du Danube et de la route du sel et du fer vers la Bohême et la Moravie. Les Babenberg y établirent un péage à la fin du Xe siècle. Le lieu, nommé « Muthusen », est mentionné en 1208 et attesté comme marché libre en 1335. Il devint un marché danubien prospère. Son cœur est la place, avec son pilori gothique tardif et ses platanes. L’église Saint-Nicolas date du milieu du XVe siècle ; l’ossuaire Sainte-Barbe conserve des fresques vers 1260. Vers 1492, Lasla von Prag fit bâtir le château de Pragstein sur un rocher au bord du fleuve. Plus tard, le granit des carrières locales servit aux rues et aux ponts de Linz, Vienne et Budapest. Le centre ancien rappelle le commerce fluvial et la taille de la pierre."
  },
  "it": {
    "locale": "it_AT",
    "region": "Alta Austria",
    "country": "Austria",
    "title": "Mauthausen – antico mercato sul Danubio e centro storico | Europe Explorer",
    "description": "Scopri il centro storico di Mauthausen: la piazza con la gogna, la chiesa di San Nicola, l’ossario di Santa Barbara e il castello di Pragstein.",
    "kicker": "Un antico mercato danubiano all’incrocio delle vie commerciali",
    "lead": "Da posto di pedaggio fluviale, Mauthausen divenne un importante centro commerciale sul Danubio. Il centro storico conserva la piazza medievale, il complesso religioso e l’antico castello d’acqua di Pragstein.",
    "support": "Esplora la piazza, le case storiche e il lungofiume sulla mappa interattiva di Europe Explorer.",
    "cta": "Esplora Mauthausen sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Mauthausen è documentata come libero mercato dal 1335; il castello di Pragstein fu costruito su uno sperone del Danubio intorno al 1492.",
    "imageAlt": "Veduta meridionale del centro storico di Mauthausen nell’Alta Austria.",
    "back": "Torna in Alta Austria",
    "storyTitle": "Pedaggi, commerci e pietra sul Danubio",
    "landmarksHeading": "Monumenti e luoghi di Mauthausen",
    "landmarksIntro": "Una guida dedicata al memoriale racconta la storia dell’ex campo e la sua attuale missione educativa.",
    "storyLink": "Storia ufficiale del comune",
    "tourismLink": "Mauthausen storico e i suoi edifici",
    "story": "Mauthausen nacque all’incrocio tra la rotta commerciale del Danubio e la strada del sale e del ferro diretta verso Boemia e Moravia. I Babenberg vi istituirono un pedaggio alla fine del X secolo. L’insediamento, citato come «Muthusen» nel 1208, compare come libero mercato nel 1335. Divenne un prospero mercato danubiano. Il cuore è la piazza, con la gogna tardogotica e i platani. La chiesa di San Nicola risale alla metà del XV secolo; l’ossario di Santa Barbara conserva affreschi del 1260 circa. Verso il 1492 Lasla von Prag fece costruire il castello d’acqua di Pragstein su uno sperone presso il fiume. In seguito il granito locale fu impiegato a Linz, Vienna e Budapest. Il centro storico racconta il commercio fluviale e la lavorazione della pietra."
  },
  "nl": {
    "locale": "nl_AT",
    "region": "Opper-Oostenrijk",
    "country": "Oostenrijk",
    "title": "Mauthausen – historische Donaumarkt en oude dorpskern | Europe Explorer",
    "description": "Ontdek het historische centrum van Mauthausen met het marktplein en de schandpaal, de Nicolaaskerk, het knekelhuis van Sint-Barbara en kasteel Pragstein.",
    "kicker": "Een oude Donaumarkt op het kruispunt van handelsroutes",
    "lead": "Mauthausen groeide van een tolpost aan de rivier uit tot een belangrijke handelsplaats aan de Donau. De oude kern verenigt nog altijd het middeleeuwse marktplein, het kerkelijke ensemble en het voormalige waterkasteel Pragstein.",
    "support": "Verken het marktplein, historische huizen en de Donau-oever op de kaart van Europe Explorer.",
    "cta": "Ontdek Mauthausen op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "Mauthausen wordt al in 1335 als vrije markt vermeld; kasteel Pragstein werd rond 1492 op een rotspunt in de Donau gebouwd.",
    "imageAlt": "Zuidelijk uitzicht op het historische centrum van Mauthausen in Opper-Oostenrijk.",
    "back": "Terug naar Opper-Oostenrijk",
    "storyTitle": "Tol, handel en steen aan de Donau",
    "landmarksHeading": "Bezienswaardigheden en plekken in Mauthausen",
    "landmarksIntro": "Een aparte gids voor het monument belicht de geschiedenis van het voormalige kamp en de huidige educatieve opdracht.",
    "storyLink": "Officiële dorpsgeschiedenis",
    "tourismLink": "Historisch Mauthausen en zijn gebouwen",
    "story": "Mauthausen groeide waar de handelsroute over de Donau kruiste met een zout- en ijzerroute naar Bohemen en Moravië. De Babenbergers vestigden hier aan het einde van de tiende eeuw een tolpost. De plaats wordt in 1208 vermeld als ‘Muthusen’ en in 1335 als vrije markt. Zo ontstond een welvarende handelsplaats aan de Donau. Het hart is het marktplein met een laatgotische schandpaal en platanen. De kerk van Sint-Nicolaas dateert uit het midden van de vijftiende eeuw; het knekelhuis van Sint-Barbara bewaart fresco’s van omstreeks 1260. Rond 1492 liet Lasla von Prag op een rotspunt aan de rivier het waterkasteel Pragstein bouwen. Later werd graniet belangrijk; de steen uit Mauthausen kwam terecht in Linz, Wenen en Boedapest. Het oude centrum vertelt over handel en steenbewerking."
  }
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Mauthausen</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Mauthausen', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Mauthausen', item: canonical }
    ] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const landmarks = destinationRegistry.destinations.filter(item => item.parent_id === DESTINATION_ID && item.record_status === 'active' && ['source_implemented', 'published'].includes(item.publication_status) && item.route && item.supported_languages?.includes(lang))
  const landmarkCards = landmarks.map(item => {
    const photo = destinationPhotoIndex.photos?.[item.id] || localLandmarkPhoto(item.id)
    const name = escapeHtml(item.localized_names?.[lang] || item.name)
    const card = '<a class="landmark-card" href="/' + lang + escapeHtml(item.route) + '"><span class="landmark-name">' + name + ' <span aria-hidden="true">↗</span></span>' + (photo ? '<img src="' + escapeHtml(photo.src) + '" alt="" loading="lazy" decoding="async" width="160" height="112">' : '') + '</a>'
    const credit = photo ? '<span class="landmark-credit">Photo: ' + escapeHtml(photo.author) + ' · <a href="' + escapeHtml(photo.filePage) + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + escapeHtml(photo.licenseUrl) + '" target="_blank" rel="license noopener noreferrer">' + escapeHtml(photo.license) + '</a></span>' : ''
    return '<article class="landmark-item">' + card + credit + '</article>'
  }).join('')
  const landmarkSection = landmarks.length
    ? '<section class="landmarks" aria-labelledby="landmarks-title"><h2 id="landmarks-title">' + escapeHtml(t.landmarksHeading) + '</h2><p>' + escapeHtml(t.landmarksIntro) + '</p><div class="landmark-grid">' + landmarkCards + '</div></section>'
    : ''

  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover{text-decoration:underline}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.story-link a{color:#f2a65a;text-decoration:none;border-bottom:1px solid #f2a65a66}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.landmarks,.related{padding:38px clamp(22px,5.5vw,90px);border-top:1px solid #263647}.landmarks h2,.related h2{font:700 clamp(22px,3vw,32px) Manrope,sans-serif;color:#f4f1e9;margin:8px 0}.landmarks p,.related p{color:#aab8c2;line-height:1.7;max-width:760px}.landmark-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}.landmark-item{min-width:0}.landmark-card{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px;border:1px solid #34495b;border-radius:8px;background:#142437;color:#eef2f4;text-decoration:none}.landmark-card:hover{border-color:#e5a45f}.landmark-name{font:650 15px Manrope,sans-serif;overflow-wrap:anywhere}.landmark-name span{color:#e5a45f}.landmark-card img{width:34%;max-width:160px;min-width:100px;height:92px;object-fit:cover;border-radius:5px}.landmark-credit{display:block;padding:5px 3px 0;color:#8798a5;font-size:10px;line-height:1.5}.landmark-credit a{color:#d5ae80;text-decoration:none}.region-back{display:inline-block;margin-top:12px;color:#f2b36e;text-decoration:none;font-weight:700}.region-back:hover{text-decoration:underline}
.related-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px;margin:22px 0}.related-item{min-width:0}.related-card{display:flex;align-items:stretch;justify-content:space-between;gap:12px;min-height:116px;padding:13px;border:1px solid #34495b;border-radius:8px;background:#142437;color:#eef2f4;text-decoration:none;transition:border-color .15s,transform .15s}.related-card:hover{border-color:#e5a45f;transform:translateY(-2px)}.related-card:focus-visible{outline:2px solid #f2a65a;outline-offset:3px}.related-copy{display:flex;min-width:0;flex:1;flex-direction:column;justify-content:center;gap:7px}.related-copy strong{font:650 15px Manrope,sans-serif;overflow-wrap:anywhere}.related-type,.related-distance{font-size:12px;color:#aab8c2}.related-distance{color:#e5a45f;font-family:'DM Mono',monospace}.related-media{flex:0 0 34%;max-width:180px;min-width:100px;display:flex;align-items:center}.related-media img{display:block;width:100%;height:100px;object-fit:cover;border-radius:5px}.related-credit{display:block;padding:5px 3px 0;color:#8798a5;font-size:10px;line-height:1.5}.related-credit a{color:#d5ae80;text-decoration:none}.related-credit a:hover{text-decoration:underline}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:620px){.related-grid{grid-template-columns:1fr}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Mauthausen</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4959" height="3097" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><p class="story-link"><a href="https://mauthausen.at/UNSER_MAUTHAUSEN/Chronik/Geschichte" target="_blank" rel="noopener noreferrer">${escapeHtml(t.storyLink)} ↗</a> · <a href="https://www.mauthausentourismus.com/der-donaumarkt-mauthausen/historisches-mauthausen/index.html" target="_blank" rel="noopener noreferrer">${escapeHtml(t.tourismLink)} ↗</a></p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
${discovery}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
