import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/illmitz'
const DESTINATION_ID = 'at-illmitz'
const CENTER = {"lat":"47.760861","lon":"16.800001","zoom":"16"}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION_PATH = '/places/austria/burgenland'
const COUNTRY_PATH = '/places/austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Illmitz%2C_Ortszentrum_mit_Kirche_-_austria.jpg/960px-Illmitz%2C_Ortszentrum_mit_Kirche_-_austria.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Illmitz,_Ortszentrum_mit_Kirche_-_austria.jpg",
  "author": "Lysippos",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 960,
  "height": 599
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Burgenlandsko",
    "title": "Illmitz – přírodní srdce Seewinkelu u Neziderského jezera | Europe Explorer",
    "description": "Objevte Illmitz v Burgenlandsku: historický kostel sv. Bartoloměje, slaná jezera a mokřady národního parku Neusiedler See–Seewinkel i vinařskou tradici.",
    "kicker": "Vesnice mezi slanými jezery, rákosinami a vinicemi",
    "lead": "Na východním břehu Neziderského jezera se Illmitz otevírá do jedinečné krajiny Seewinkelu. Historický kostel sv. Bartoloměje tu stojí na dohled od mokřadů, slaných jezer a pannonických vinic.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické centrum Illmitzu i okolní krajinu národního parku.",
    "cta": "Prozkoumat Illmitz na mapě",
    "storyTitle": "Mezi středověkou osadou a krajinou národního parku",
    "factLabel": "Věděli jste?",
    "fact": "Illmitz je od roku 1993 národní parkovou obcí; jeho mokřady patří k významným evropským ptačím oblastem.",
    "imageAlt": "Centrum Illmitzu s farním kostelem svatého Bartoloměje a okolními domy.",
    "story": "Illmitz leží v Seewinkelu na východním břehu Neziderského jezera, v krajině rákosin, slaných jezer a mokřadních luk. První písemná zmínka o obci pochází z roku 1217, kdy se její jméno objevilo v podobě Ygmeleech. Po staletí se rozlišoval Horní a Dolní Illmitz, které patřily různým vrchnostem. Starší kostel svatého Martina u Kirchsee je doložen už roku 1299. Dnešní farní kostel svatého Bartoloměje v centru získal základní kámen roku 1775 a dokončen byl roku 1792. Illmitz se stal tržním městečkem v roce 1967 a národní parkovou obcí roku 1993. Okolní mokřady jsou součástí národního parku Neusiedler See–Seewinkel, založeného téhož roku; kulturní krajina Neziderského jezera je od roku 2001 na seznamu UNESCO. Místní identitu dotváří vinařství, jehož moderní rozvoj začal roku 1955."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Burgenland",
    "title": "Illmitz – Naturzentrum des Seewinkels am Neusiedler See | Europe Explorer",
    "description": "Entdecken Sie Illmitz im Burgenland: die Pfarrkirche zum heiligen Bartholomäus, salzige Lacken und Feuchtgebiete des Nationalparks Neusiedler See–Seewinkel sowie Weintradition.",
    "kicker": "Zwischen Salzlacken, Schilf und Weingärten",
    "lead": "Am Ostufer des Neusiedler Sees öffnet sich Illmitz zur besonderen Landschaft des Seewinkels. Die Pfarrkirche zum heiligen Bartholomäus steht unweit von Feuchtgebieten, salzigen Lacken und pannonischen Weingärten.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte das Ortszentrum von Illmitz und die Landschaft des Nationalparks.",
    "cta": "Illmitz auf der Karte entdecken",
    "storyTitle": "Zwischen historischer Siedlung und Nationalparklandschaft",
    "factLabel": "Schon gewusst?",
    "fact": "Illmitz ist seit 1993 Nationalparkgemeinde; seine Feuchtgebiete zählen zu den bedeutenden Vogelräumen Europas.",
    "imageAlt": "Das Ortszentrum von Illmitz mit der Pfarrkirche zum heiligen Bartholomäus und den umliegenden Häusern.",
    "story": "Illmitz liegt im Seewinkel am Ostufer des Neusiedler Sees, zwischen Schilf, salzigen Lacken und Feuchtwiesen. Erstmals urkundlich erwähnt wurde der Ort 1217 als Ygmeleech. Lange unterschied man Ober- und Unterillmitz, die verschiedenen Grundherrschaften angehörten. Eine ältere Martinskirche am Kirchsee ist 1299 belegt. Die heutige Pfarrkirche zum heiligen Bartholomäus prägt das Ortszentrum: Ihr Grundstein wurde 1775 gelegt, 1792 war der Bau vollendet. Seit 1967 besitzt Illmitz das Marktrecht; 1993 wurde die Gemeinde zur Nationalparkgemeinde. Die umliegenden Feuchtgebiete gehören zum Nationalpark Neusiedler See–Seewinkel. Die Kulturlandschaft Neusiedler See ist seit 2001 UNESCO-Welterbe. Auch der Weinbau prägt Illmitz; seine moderne Entwicklung begann 1955."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Illmitz – nature gateway to the Seewinkel by Lake Neusiedl | Europe Explorer",
    "description": "Discover Illmitz in Burgenland: St Bartholomew's parish church, salt lakes and wetlands of Neusiedler See–Seewinkel National Park, and a long wine-growing tradition.",
    "kicker": "A village among salt lakes, reed beds and vineyards",
    "lead": "On the eastern shore of Lake Neusiedl, Illmitz opens onto the distinctive landscapes of the Seewinkel. St Bartholomew's parish church stands within reach of wetlands, salt lakes and Pannonian vineyards.",
    "support": "Explore Illmitz's historic centre and the surrounding national park landscape on the Europe Explorer map.",
    "cta": "Explore Illmitz on the map",
    "storyTitle": "Between a historic settlement and a national park landscape",
    "factLabel": "Did you know?",
    "fact": "Illmitz has been a National Park community since 1993, and its wetlands are among Europe's important bird habitats.",
    "imageAlt": "Illmitz town centre with the parish church of St Bartholomew and surrounding village houses.",
    "story": "Illmitz lies in the Seewinkel on the eastern shore of Lake Neusiedl, amid reed beds, salt lakes and wet meadows. It was first recorded in 1217 as Ygmeleech. For centuries, Oberillmitz and Unterillmitz belonged to different estates. An earlier church dedicated to St Martin near the Kirchsee was documented in 1299. The present parish church of St Bartholomew marks the village centre: its foundation stone was laid in 1775 and construction finished in 1792. Illmitz received market-town status in 1967 and became a National Park community in 1993. The surrounding wetlands belong to Neusiedler See–Seewinkel National Park. The Lake Neusiedl cultural landscape joined the UNESCO World Heritage List in 2001. Vine-growing is another defining feature; modern viticulture began here in 1955."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Illmitz – naturaleza y paisajes del Seewinkel junto al lago Neusiedl | Europe Explorer",
    "description": "Descubre Illmitz, en Burgenland: la iglesia de san Bartolomé, las lagunas salinas y humedales del Parque Nacional Neusiedler See-Seewinkel y su tradición vinícola.",
    "kicker": "Un pueblo entre lagunas salinas, carrizales y viñedos",
    "lead": "En la orilla oriental del lago Neusiedl, Illmitz se abre a los paisajes singulares del Seewinkel. La iglesia parroquial de san Bartolomé queda cerca de humedales, lagunas salinas y viñedos panónicos.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico de Illmitz y el paisaje del parque nacional.",
    "cta": "Explorar Illmitz en el mapa",
    "storyTitle": "Entre un asentamiento histórico y el paisaje del parque nacional",
    "factLabel": "¿Sabías que…?",
    "fact": "Illmitz es municipio del parque nacional desde 1993 y sus humedales son un importante refugio europeo para las aves.",
    "imageAlt": "Centro de Illmitz con la iglesia parroquial de san Bartolomé y las casas del pueblo.",
    "story": "Illmitz se encuentra en el Seewinkel, en la orilla oriental del lago Neusiedl, entre carrizales, lagunas salinas y praderas húmedas. La primera mención escrita data de 1217, con el nombre Ygmeleech. Oberillmitz y Unterillmitz pertenecieron durante siglos a señoríos diferentes. Una antigua iglesia de san Martín, junto al Kirchsee, aparece en documentos de 1299. La actual iglesia parroquial de san Bartolomé caracteriza el centro: la primera piedra se colocó en 1775 y las obras concluyeron en 1792. Illmitz obtuvo el rango de municipio con mercado en 1967 y pasó a ser municipio del parque nacional en 1993. Los humedales forman parte del Parque Nacional Neusiedler See-Seewinkel. El paisaje del lago Neusiedl es Patrimonio Mundial de la UNESCO desde 2001. La viticultura local comenzó en 1955."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Burgenland",
    "title": "Illmitz – nature du Seewinkel au bord du lac de Neusiedl | Europe Explorer",
    "description": "Découvrez Illmitz dans le Burgenland : l’église Saint-Barthélemy, les lacs salés et zones humides du parc national Neusiedler See-Seewinkel et la tradition viticole.",
    "kicker": "Un village entre lacs salés, roselières et vignobles",
    "lead": "Sur la rive orientale du lac de Neusiedl, Illmitz s’ouvre sur les paysages singuliers du Seewinkel. L’église paroissiale Saint-Barthélemy se trouve à proximité des zones humides, des lacs salés et des vignobles pannonniens.",
    "support": "Explorez sur la carte Europe Explorer le centre historique d’Illmitz et les paysages du parc national.",
    "cta": "Explorer Illmitz sur la carte",
    "storyTitle": "Entre village historique et paysages de parc national",
    "factLabel": "Le saviez-vous ?",
    "fact": "Illmitz est une commune du parc national depuis 1993 ; ses zones humides comptent parmi les grands habitats ornithologiques d’Europe.",
    "imageAlt": "Le centre d’Illmitz avec l’église paroissiale Saint-Barthélemy et les maisons du village.",
    "story": "Illmitz se trouve dans le Seewinkel, sur la rive orientale du lac de Neusiedl, entre roselières, lacs salés et prairies humides. Le village est mentionné en 1217 sous la forme Ygmeleech. Oberillmitz et Unterillmitz relevaient autrefois de seigneuries différentes. Une ancienne église Saint-Martin près du Kirchsee est attestée dès 1299. L’église paroissiale actuelle, dédiée à saint Barthélemy, marque le centre : sa première pierre fut posée en 1775 et sa construction achevée en 1792. Illmitz obtint le statut de bourg en 1967, puis celui de commune du parc national en 1993. Les zones humides voisines font partie du parc national Neusiedler See-Seewinkel. Le paysage du lac de Neusiedl est inscrit au patrimoine mondial de l’UNESCO depuis 2001. La viticulture locale démarra en 1955."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Illmitz – natura del Seewinkel sulle rive del lago di Neusiedl | Europe Explorer",
    "description": "Scopri Illmitz nel Burgenland: la chiesa di san Bartolomeo, le lagune salmastre e le zone umide del Parco nazionale Neusiedler See-Seewinkel e la tradizione vinicola.",
    "kicker": "Un borgo tra lagune salmastre, canneti e vigneti",
    "lead": "Sulla sponda orientale del lago di Neusiedl, Illmitz si apre ai paesaggi particolari del Seewinkel. La chiesa parrocchiale di san Bartolomeo sorge vicino a zone umide, lagune salmastre e vigneti pannonici.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico di Illmitz e il paesaggio del parco nazionale.",
    "cta": "Esplora Illmitz sulla mappa",
    "storyTitle": "Tra insediamento storico e paesaggio del parco nazionale",
    "factLabel": "Lo sapevi?",
    "fact": "Dal 1993 Illmitz è un comune del parco nazionale e le sue zone umide sono importanti habitat europei per gli uccelli.",
    "imageAlt": "Il centro di Illmitz con la chiesa parrocchiale di san Bartolomeo e le case del paese.",
    "story": "Illmitz si trova nel Seewinkel, sulla sponda orientale del lago di Neusiedl, tra canneti, lagune salmastre e prati umidi. La prima menzione scritta risale al 1217, con il nome Ygmeleech. Oberillmitz e Unterillmitz appartennero a signorie diverse. Una chiesa più antica dedicata a san Martino, presso il Kirchsee, è attestata nel 1299. L’attuale chiesa parrocchiale di san Bartolomeo caratterizza il centro: la prima pietra fu posata nel 1775 e i lavori terminarono nel 1792. Illmitz ottenne lo status di borgo nel 1967 e divenne comune del parco nazionale nel 1993. Le zone umide circostanti fanno parte del Parco nazionale Neusiedler See-Seewinkel. Il paesaggio del lago di Neusiedl è Patrimonio mondiale UNESCO dal 2001. La viticoltura moderna si sviluppò qui dal 1955."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Burgenland",
    "title": "Illmitz – natuur in de Seewinkel aan de Neusiedler See | Europe Explorer",
    "description": "Ontdek Illmitz in Burgenland: de Sint-Bartholomeuskerk, zoute plassen en wetlands van Nationaal Park Neusiedler See-Seewinkel en de wijnbouwtraditie.",
    "kicker": "Een dorp tussen zoute plassen, rietvelden en wijngaarden",
    "lead": "Aan de oostelijke oever van de Neusiedler See opent Illmitz zich naar het bijzondere landschap van de Seewinkel. De parochiekerk van Sint-Bartholomeus ligt vlak bij wetlands, zoute plassen en Pannonische wijngaarden.",
    "support": "Verken op de Europe Explorer-kaart het historische centrum van Illmitz en het landschap van het nationale park.",
    "cta": "Ontdek Illmitz op de kaart",
    "storyTitle": "Tussen historische nederzetting en nationaal parklandschap",
    "factLabel": "Wist je dat?",
    "fact": "Illmitz is sinds 1993 een nationaleparkgemeente; de wetlands behoren tot de belangrijke vogelgebieden van Europa.",
    "imageAlt": "Het dorpscentrum van Illmitz met de parochiekerk van Sint-Bartholomeus en omliggende huizen.",
    "story": "Illmitz ligt in de Seewinkel aan de oostelijke oever van de Neusiedler See, tussen rietvelden, zoute plassen en natte graslanden. De plaats is vermeld in 1217 als Ygmeleech. Oberillmitz en Unterillmitz vielen vroeger onder verschillende heerlijkheden. Een oudere Sint-Martinuskerk bij de Kirchsee wordt al in 1299 genoemd. De huidige parochiekerk van Sint-Bartholomeus vormt het dorpscentrum: de eerste steen werd gelegd in 1775 en de bouw was in 1792 voltooid. Illmitz kreeg in 1967 marktrechten en werd in 1993 een nationaleparkgemeente. De wetlands maken deel uit van het Nationaal Park Neusiedler See-Seewinkel. Het cultuurlandschap rond de Neusiedler See staat sinds 2001 op de Werelderfgoedlijst van UNESCO. Wijnbouw bepaalt de identiteit; de moderne ontwikkeling begon in 1955."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Illmitz</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Illmitz', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Illmitz', item: canonical }
    ] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Illmitz</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="599" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
