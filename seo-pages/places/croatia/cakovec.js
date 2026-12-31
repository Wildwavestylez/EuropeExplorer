import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'
const SITE = 'https://europe-explorer.org'
const SLUG = '/places/croatia/cakovec'
const CENTER = { lat: '46.3890', lon: '16.4320', zoom: '16' }
const LANGS = {
  "cs": {
    "locale": "cs_HR",
    "title": "Čakovec – město Zrinských, hrad a příběhy Međimurje | Europe Explorer",
    "description": "Poznejte Čakovec, historické centrum Međimurje s hradem Zrinských, muzeem, parkem a legendou o drakovi Pozojovi.",
    "eyebrow": "CHORVATSKO · MEĐIMURJE",
    "kicker": "Čakovec – město Zrinských a živé dědictví severního Chorvatska",
    "lead": "Čakovec spojuje klidné městské centrum s příběhem šlechtického rodu Zrinských, mohutným Starým městem a zeleným parkem, který obklopuje jeho historické srdce.",
    "hook": "Čakovec je správním a kulturním centrem Međimurje, kraje sevřeného mezi řekami Murou a Drávou. Jeho příběh začíná u středověké pevnosti, jejíž počátky se tradičně spojují s hrabětem Dimitrijem Čakem a 13. stoletím; podle něj mělo město získat své jméno. V polovině 16. století se Čakovec dostal do rukou rodu Zrinských, který zde vybudoval rezidenci a po několik generací formoval místní společenský i kulturní život. Staré město dnes stojí uprostřed Perivoje Zrinskih a hostí Muzeum Međimurje Čakovec s archeologickými, historickými a etnografickými sbírkami i galerií. K městské identitě patří také Zrinská garda a pověst o drakovi Pozojovi, který podle legendy spí pod hradem. Čakovec tak nabízí kompaktní historické centrum, v němž se šlechtická minulost přirozeně potkává s každodenním životem severního Chorvatska.",
    "factLabel": "Věděli jste?",
    "fact": "Staré město Čakovce je spojováno s rodem Zrinských, který zde sídlil od poloviny 16. století až do roku 1670.",
    "support": "Na mapě Europe Exploreru prozkoumejte Staré město, park Zrinských, historické ulice i další místa Međimurje.",
    "cta": "Prozkoumat město",
    "back": "Zpět na Europe Explorer",
    "tag": "MAPA OBJEVŮ",
    "tagline": "Místa, příběhy a nečekané objevy",
    "imageAlt": "Obnovený hradní komplex Staré město Zrinských v Čakovci"
  },
  "de": {
    "locale": "de_HR",
    "title": "Čakovec – Stadt der Zrinski, Burg und Geschichte Međimurjes | Europe Explorer",
    "description": "Entdecke Čakovec, das historische Zentrum Međimurjes mit der Zrinski-Burg, Museum, Park und der Legende vom Drachen Pozoj.",
    "eyebrow": "KROATIEN · MEĐIMURJE",
    "kicker": "Čakovec – Stadt der Zrinski und lebendiges Erbe Nordkroatiens",
    "lead": "Čakovec verbindet ein ruhiges Stadtzentrum mit der Geschichte der Adelsfamilie Zrinski, der mächtigen Altstadtburg und einem grünen Park rund um das historische Herz.",
    "hook": "Čakovec ist das Verwaltungs- und Kulturzentrum von Međimurje, einer Region zwischen den Flüssen Mur und Drau. Seine Geschichte beginnt mit einer mittelalterlichen Befestigung, deren Ursprung traditionell mit Graf Dimitrije Čak und dem 13. Jahrhundert verbunden wird; nach ihm soll die Stadt ihren Namen erhalten haben. Mitte des 16. Jahrhunderts kam Čakovec in den Besitz der Familie Zrinski, die hier ihre Residenz ausbaute und das gesellschaftliche wie kulturelle Leben über Generationen prägte. Die Altstadt liegt heute im Zrinski-Park und beherbergt das Museum Međimurje Čakovec mit archäologischen, historischen und ethnografischen Sammlungen sowie einer Galerie. Zur Identität der Stadt gehören auch die Zrinski-Garde und die Legende vom Drachen Pozoj, der angeblich unter der Burg schläft. Čakovec bietet damit ein überschaubares historisches Zentrum, in dem aristokratische Vergangenheit und der Alltag Nordkroatiens zusammenfinden.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Altstadt von Čakovec ist eng mit der Familie Zrinski verbunden, die hier von der Mitte des 16. Jahrhunderts bis 1670 residierte.",
    "support": "Entdecke auf der Europe-Explorer-Karte die Altstadt, den Zrinski-Park, historische Straßen und weitere Orte in Međimurje.",
    "cta": "Stadt erkunden",
    "back": "Zurück zu Europe Explorer",
    "tag": "ENTDECKUNGSKARTE",
    "tagline": "Orte, Geschichten und unerwartete Entdeckungen",
    "imageAlt": "Renovierter Burgkomplex der Zrinski-Altstadt in Čakovec"
  },
  "en": {
    "locale": "en_HR",
    "title": "Čakovec – town of the Zrinski family, castle and Međimurje heritage | Europe Explorer",
    "description": "Explore Čakovec, the historic heart of Međimurje, with Zrinski Castle, its museum, park and the legend of the dragon Pozoj.",
    "eyebrow": "CROATIA · MEĐIMURJE",
    "kicker": "Čakovec – the Zrinski town and living heritage of northern Croatia",
    "lead": "Čakovec pairs a relaxed town centre with the story of the Zrinski noble family, a substantial Old Town castle and a leafy park surrounding its historic heart.",
    "hook": "Čakovec is the administrative and cultural centre of Međimurje, a region enclosed by the Mura and Drava rivers. Its story begins with a medieval fort whose origins are traditionally linked to Count Dimitrije Čak and the 13th century; the town is said to have taken its name from him. In the mid-16th century Čakovec came into the hands of the Zrinski family, who developed their residence here and shaped local social and cultural life for generations. Today the Old Town stands within Zrinski Park and houses the Međimurje Museum Čakovec, with archaeological, historical and ethnographic collections as well as an art gallery. The town’s identity also includes the Zrinski Guard and the legend of Pozoj, a dragon said to sleep beneath the castle. Čakovec offers a compact historic centre where aristocratic history meets the everyday life of northern Croatia.",
    "factLabel": "Did you know?",
    "fact": "Čakovec’s Old Town was home to the Zrinski family from the mid-16th century until 1670.",
    "support": "Explore the Old Town, Zrinski Park, historic streets and other places in Međimurje on the Europe Explorer map.",
    "cta": "Explore the city",
    "back": "Back to Europe Explorer",
    "tag": "DISCOVERY MAP",
    "tagline": "Places, stories and unexpected discoveries",
    "imageAlt": "The restored Zrinski Old Town castle complex in Čakovec"
  },
  "es": {
    "locale": "es_HR",
    "title": "Čakovec – ciudad de los Zrinski, castillo y patrimonio de Međimurje | Europe Explorer",
    "description": "Descubre Čakovec, el centro histórico de Međimurje, con el castillo Zrinski, su museo, parque y la leyenda del dragón Pozoj.",
    "eyebrow": "CROACIA · MEĐIMURJE",
    "kicker": "Čakovec – la ciudad de los Zrinski y el patrimonio vivo del norte de Croacia",
    "lead": "Čakovec combina un centro urbano tranquilo con la historia de la familia noble Zrinski, el imponente castillo de la Ciudad Vieja y un parque verde que rodea su núcleo histórico.",
    "hook": "Čakovec es el centro administrativo y cultural de Međimurje, una región situada entre los ríos Mura y Drava. Su historia comienza con una fortaleza medieval cuyos orígenes se relacionan tradicionalmente con el conde Dimitrije Čak y el siglo XIII; se dice que la ciudad tomó de él su nombre. A mediados del siglo XVI, Čakovec pasó a manos de la familia Zrinski, que desarrolló aquí su residencia y marcó durante generaciones la vida social y cultural local. Hoy la Ciudad Vieja se encuentra en el parque Zrinski y alberga el Museo de Međimurje Čakovec, con colecciones arqueológicas, históricas y etnográficas, además de una galería de arte. La identidad de la ciudad también incluye la Guardia Zrinski y la leyenda de Pozoj, un dragón que, según cuentan, duerme bajo el castillo. Čakovec ofrece así un centro histórico compacto donde el pasado aristocrático convive con la vida cotidiana del norte de Croacia.",
    "factLabel": "¿Sabías que…?",
    "fact": "La Ciudad Vieja de Čakovec fue residencia de la familia Zrinski desde mediados del siglo XVI hasta 1670.",
    "support": "Explora en el mapa de Europe Explorer la Ciudad Vieja, el parque Zrinski, las calles históricas y otros lugares de Međimurje.",
    "cta": "Explorar la ciudad",
    "back": "Volver a Europe Explorer",
    "tag": "MAPA DE DESCUBRIMIENTOS",
    "tagline": "Lugares, historias y descubrimientos inesperados",
    "imageAlt": "Complejo restaurado del castillo de la Ciudad Vieja de los Zrinski en Čakovec"
  },
  "fr": {
    "locale": "fr_HR",
    "title": "Čakovec – ville des Zrinski, château et patrimoine du Međimurje | Europe Explorer",
    "description": "Découvrez Čakovec, le cœur historique du Međimurje, avec le château des Zrinski, son musée, son parc et la légende du dragon Pozoj.",
    "eyebrow": "CROATIE · MEĐIMURJE",
    "kicker": "Čakovec – ville des Zrinski et patrimoine vivant du nord de la Croatie",
    "lead": "Čakovec associe un centre-ville paisible à l’histoire de la famille noble des Zrinski, au vaste château de la Vieille Ville et à un parc verdoyant autour de son cœur historique.",
    "hook": "Čakovec est le centre administratif et culturel du Međimurje, une région encadrée par les rivières Mura et Drava. Son histoire commence avec une fortification médiévale dont les origines sont traditionnellement liées au comte Dimitrije Čak et au XIIIe siècle ; la ville aurait pris son nom de lui. Au milieu du XVIe siècle, Čakovec passa aux mains de la famille Zrinski, qui développa sa résidence et marqua la vie sociale et culturelle locale pendant plusieurs générations. Aujourd’hui, la Vieille Ville se trouve dans le parc Zrinski et abrite le musée du Međimurje de Čakovec, avec des collections archéologiques, historiques et ethnographiques ainsi qu’une galerie d’art. L’identité de la ville comprend aussi la garde des Zrinski et la légende de Pozoj, un dragon qui dormirait sous le château. Čakovec offre ainsi un centre historique à taille humaine où le passé aristocratique rencontre la vie quotidienne du nord de la Croatie.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La Vieille Ville de Čakovec fut la résidence des Zrinski du milieu du XVIe siècle jusqu’en 1670.",
    "support": "Explorez sur la carte Europe Explorer la Vieille Ville, le parc Zrinski, les rues historiques et d’autres lieux du Međimurje.",
    "cta": "Explorer la ville",
    "back": "Retour à Europe Explorer",
    "tag": "CARTE DES DÉCOUVERTES",
    "tagline": "Lieux, histoires et découvertes inattendues",
    "imageAlt": "Complexe restauré du château de la Vieille Ville des Zrinski à Čakovec"
  },
  "it": {
    "locale": "it_HR",
    "title": "Čakovec – città degli Zrinski, castello e patrimonio del Međimurje | Europe Explorer",
    "description": "Scopri Čakovec, il centro storico del Međimurje con il castello degli Zrinski, il museo, il parco e la leggenda del drago Pozoj.",
    "eyebrow": "CROAZIA · MEĐIMURJE",
    "kicker": "Čakovec – città degli Zrinski e patrimonio vivo della Croazia settentrionale",
    "lead": "Čakovec unisce un tranquillo centro cittadino alla storia della nobile famiglia Zrinski, all’imponente castello della Città Vecchia e a un parco verde che circonda il cuore storico.",
    "hook": "Čakovec è il centro amministrativo e culturale del Međimurje, una regione racchiusa tra i fiumi Mura e Drava. La sua storia inizia con una fortificazione medievale le cui origini sono tradizionalmente legate al conte Dimitrije Čak e al XIII secolo; si dice che la città abbia preso il nome da lui. A metà del XVI secolo Čakovec passò alla famiglia Zrinski, che sviluppò qui la propria residenza e influenzò per generazioni la vita sociale e culturale locale. Oggi la Città Vecchia si trova nel parco Zrinski e ospita il Museo del Međimurje di Čakovec, con collezioni archeologiche, storiche ed etnografiche e una galleria d’arte. L’identità cittadina comprende anche la Guardia degli Zrinski e la leggenda di Pozoj, un drago che, secondo il racconto, dorme sotto il castello. Čakovec offre così un centro storico raccolto, dove il passato aristocratico incontra la vita quotidiana della Croazia settentrionale.",
    "factLabel": "Lo sapevi?",
    "fact": "La Città Vecchia di Čakovec fu residenza degli Zrinski dalla metà del XVI secolo fino al 1670.",
    "support": "Esplora sulla mappa di Europe Explorer la Città Vecchia, il parco Zrinski, le vie storiche e altri luoghi del Međimurje.",
    "cta": "Esplora la città",
    "back": "Torna a Europe Explorer",
    "tag": "MAPPA DELLE SCOPERTE",
    "tagline": "Luoghi, storie e scoperte inaspettate",
    "imageAlt": "Complesso restaurato del castello della Città Vecchia degli Zrinski a Čakovec"
  },
  "nl": {
    "locale": "nl_HR",
    "title": "Čakovec – stad van de Zrinski, kasteel en erfgoed van Međimurje | Europe Explorer",
    "description": "Ontdek Čakovec, het historische hart van Međimurje met het Zrinski-kasteel, museum, park en de legende van draak Pozoj.",
    "eyebrow": "KROATIË · MEĐIMURJE",
    "kicker": "Čakovec – de Zrinski-stad en levend erfgoed van Noord-Kroatië",
    "lead": "Čakovec combineert een rustig stadscentrum met het verhaal van de adellijke familie Zrinski, het indrukwekkende kasteel van de Oude Stad en een groen park rond het historische hart.",
    "hook": "Čakovec is het bestuurlijke en culturele centrum van Međimurje, een streek tussen de rivieren Mura en Drava. Het verhaal begint bij een middeleeuwse vesting waarvan de oorsprong traditioneel wordt verbonden met graaf Dimitrije Čak en de 13e eeuw; de stad zou zijn naam aan hem ontlenen. In het midden van de 16e eeuw kwam Čakovec in handen van de familie Zrinski, die hier een residentie uitbouwde en generaties lang het sociale en culturele leven beïnvloedde. De Oude Stad ligt tegenwoordig in het Zrinski-park en huisvest het Museum van Međimurje in Čakovec, met archeologische, historische en etnografische collecties en een kunstgalerie. Ook de Zrinski-garde en de legende van Pozoj, een draak die volgens het verhaal onder het kasteel slaapt, horen bij de identiteit van de stad. Zo biedt Čakovec een compact historisch centrum waar adellijke geschiedenis en het dagelijkse leven van Noord-Kroatië samenkomen.",
    "factLabel": "Wist je dat?",
    "fact": "De Oude Stad van Čakovec was van het midden van de 16e eeuw tot 1670 de residentie van de familie Zrinski.",
    "support": "Verken op de Europe Explorer-kaart de Oude Stad, het Zrinski-park, historische straten en andere plekken in Međimurje.",
    "cta": "Verken de stad",
    "back": "Terug naar Europe Explorer",
    "tag": "ONTDEKKINGSKAART",
    "tagline": "Plekken, verhalen en onverwachte ontdekkingen",
    "imageAlt": "Het gerestaureerde kasteelcomplex van de Zrinski-Oude Stad in Čakovec"
  }
}
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Stari_grad_Zrinskih,_Čakovec_(2021).JPG?width=1600',
  filePage: 'https://commons.wikimedia.org/wiki/File:Stari_grad_Zrinskih,_Čakovec_(2021).JPG',
  author: 'Silverije',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}

const SUPPORTED = Object.keys(LANGS)

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'HR', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = SUPPORTED.includes(String(params.lang || '').toLowerCase()) ? String(params.lang).toLowerCase() : null
  if (!lang) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const eyebrowParts = t.eyebrow.split(' · ')
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Čakovec', alternateName: ['Čakovec', 'Csáktornya'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Međimurje County, Croatia' }, description: t.description, url: canonical },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: eyebrowParts[0], item: SITE + '/' + lang + '/places/croatia/central-croatia-slavonia' },
        { '@type': 'ListItem', position: 2, name: eyebrowParts[1], item: SITE + '/' + lang + '/places/croatia/central-croatia-slavonia' },
        { '@type': 'ListItem', position: 3, name: 'Čakovec', item: canonical }
      ]
    }
  ]
  const relatedHtml = await destinationDiscoveryHtml(lang, 'hr-cakovec')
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
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><div class="crumb"><a href="/${lang}/places/croatia/central-croatia-slavonia">Croatia · Central Croatia and Slavonia</a> / <span aria-current="page">Čakovec</span></div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Čakovec</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="960" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.kicker)}</h2><p>${escapeHtml(t.hook)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${relatedHtml}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
