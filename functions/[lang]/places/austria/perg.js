import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/perg'
// Included in the shared seven-locale destination page contract.
const DESTINATION_ID = 'at-perg'
const CENTER = { lat: '48.250019', lon: '14.633360', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Kalvarienbergkirche_Perg.jpg/960px-Kalvarienbergkirche_Perg.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Kalvarienbergkirche_Perg.jpg",
  "author": "Pfeifferfranz",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
  "width": 960,
  "height": 1280
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "Perg – město mlýnských kamenů v Mühlviertelu | Europe Explorer",
    "description": "Poznejte Perg v Horním Rakousku: gotický kostel sv. Jakuba, barokní Kalvárie a středověké chodby Ratgöbluckn.",
    "kicker": "Město, jehož kámen putoval Evropou",
    "lead": "Perg vyrostl na řemesle, které proslavilo zdejší mlýnské kameny po střední Evropě. Historické centrum spojuje gotický kostel sv. Jakuba, barokní Kalvárii a stopy dávného podzemního úkrytu.",
    "support": "Prozkoumejte historické centrum Pergu, jeho památky i okolní krajinu Mühlviertelu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Perg na mapě",
    "storyTitle": "Příběh města vytesaný do kamene",
    "factLabel": "Věděli jste?",
    "fact": "Perg získal městská práva 21. dubna 1969, přestože jeho tržní privilegia sahají až do roku 1269.",
    "imageAlt": "Barokní kostel Kalvarienbergkirche na návrší nad městem Perg",
    "back": "Zpět na průvodce Horním Rakouskem",
    "story": "Perg leží na okraji pahorkatiny Mühlviertel, nedaleko úrodné nížiny Machland a Dunaje. Jeho jméno se v dějinách pojí především s kamenem: roku 1269 udělil Přemysl Otakar II. zdejším obyvatelům obchodní výsady a roku 1391 se poprvé písemně připomínají perští kameníci a lamači mlýnských kamenů. Jejich výrobky putovaly do mnoha koutů střední Evropy a po staletí utvářely místní hospodářství. Historické centrum připomíná pozdně gotický farní kostel sv. Jakuba, poprvé doložený roku 1363, i barokní Kalvárie, jejíž stavbu zahájili měšťané roku 1734. Pod městem se navíc skrývá 106 metrů dlouhý středověký systém chodeb Ratgöbluckn, který sloužil jako úkryt v neklidných dobách. Perg získal městská práva roku 1969; jeho příběh však sahá mnohem hlouběji."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "Perg – die Stadt der Mühlsteine im Mühlviertel | Europe Explorer",
    "description": "Entdecken Sie Perg in Oberösterreich: die Jakobskirche, die barocke Kalvarienbergkirche und den mittelalterlichen Erdstall Ratgöbluckn.",
    "kicker": "Eine Stadt, deren Stein durch Europa reiste",
    "lead": "Perg wurde durch sein Mühlsteingewerbe geprägt: Die Erzeugnisse der örtlichen Steinbrecher waren weit über die Region hinaus gefragt. Das Zentrum verbindet gotische Baukunst, barocke Formen und ein verborgenes mittelalterliches Gangsystem.",
    "support": "Entdecken Sie die Altstadt von Perg, ihre Sehenswürdigkeiten und die Landschaft des Mühlviertels auf der Europe-Explorer-Karte.",
    "cta": "Perg auf der Karte entdecken",
    "storyTitle": "Eine Stadt, deren Geschichte in Stein geschrieben ist",
    "factLabel": "Schon gewusst?",
    "fact": "Perg wurde am 21. April 1969 zur Stadt erhoben; die Marktrechte reichen bis 1269 zurück.",
    "imageAlt": "Barocke Kalvarienbergkirche auf einer Anhöhe über Perg",
    "back": "Zurück zum Reiseführer Oberösterreich",
    "story": "Perg liegt am Rand des Mühlviertels, nahe der Ebene des Machlands und der Donau. Seine Geschichte ist eng mit Stein verbunden: 1269 verlieh König Ottokar II. den Bürgern Handelsprivilegien, 1391 wurden die Perger Steinbrecher erstmals urkundlich erwähnt. Ihre Mühlsteine fanden in Mitteleuropa Absatz und prägten lange die örtliche Wirtschaft. Im Zentrum erinnern die spätgotische, 1363 erstmals erwähnte Stadtpfarrkirche St. Jakob und die barocke Kalvarienbergkirche an die Entwicklung des Marktes. Deren Bau beschloss der Marktrat 1734. Unter Perg liegt zudem der 106 Meter lange Erdstall Ratgöbluckn, ein mittelalterliches Gang- und Kammersystem, das in unruhigen Zeiten als Zuflucht diente. Das Stadtrecht erhielt Perg 1969 – seine Geschichte reicht jedoch viel weiter zurück."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "Perg – the millstone town of the Mühlviertel | Europe Explorer",
    "description": "Discover Perg in Upper Austria, from its Gothic parish church and Baroque Calvary church to the medieval Ratgöbluckn passageways.",
    "kicker": "A town shaped by stone and craft",
    "lead": "Perg grew through a craft whose millstones travelled across Central Europe. Its historic centre brings together a Gothic parish church, a distinctive Baroque hilltop chapel and traces of a medieval underground refuge.",
    "support": "Explore Perg’s historic centre, landmarks and the surrounding Mühlviertel landscape on the Europe Explorer map.",
    "cta": "Explore Perg on the map",
    "storyTitle": "A town with a history carved in stone",
    "factLabel": "Did you know?",
    "fact": "Perg became a town on 21 April 1969, although its market privileges date back to 1269.",
    "imageAlt": "Baroque Kalvarienbergkirche on a hill above the town of Perg",
    "back": "Back to the Upper Austria guide",
    "story": "Perg stands on the edge of the Mühlviertel hills, near the Machland plain and the Danube. Its history is tied to stone: in 1269, King Ottokar II granted trading privileges, and Perg’s stonecutters were first recorded in 1391. Their millstones travelled across Central Europe and shaped the local economy for centuries. In the centre, the late-Gothic parish church of St James, documented from 1363, and the Baroque Kalvarienbergkirche reflect the town’s heritage. The market council decided to build the hilltop church in 1734. Beneath Perg lies Ratgöbluckn, a 106-metre medieval network of underground passages and chambers once used as a refuge. Perg received town rights in 1969, but its story reaches much further back."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Perg – la ciudad de las piedras de molino del Mühlviertel | Europe Explorer",
    "description": "Descubre Perg, en Alta Austria: la iglesia gótica de Santiago, la barroca iglesia de Kalvarienberg y las galerías medievales Ratgöbluckn.",
    "kicker": "Una ciudad marcada por la piedra y la artesanía",
    "lead": "Perg prosperó gracias a un oficio cuyos molinos de piedra llegaron a distintos rincones de Europa central. Su centro histórico reúne arquitectura gótica, una capilla barroca en lo alto de una colina y un antiguo refugio subterráneo.",
    "support": "Explora el centro histórico de Perg, sus monumentos y el paisaje del Mühlviertel en el mapa de Europe Explorer.",
    "cta": "Explorar Perg en el mapa",
    "storyTitle": "Una ciudad con una historia tallada en piedra",
    "factLabel": "¿Sabías que…?",
    "fact": "Perg recibió el título de ciudad el 21 de abril de 1969, aunque sus privilegios de mercado datan de 1269.",
    "imageAlt": "Iglesia barroca de Kalvarienberg en una colina sobre Perg",
    "back": "Volver a la guía de Alta Austria",
    "story": "Perg se encuentra al borde del Mühlviertel, cerca de la llanura de Machland y del Danubio. Su historia está ligada a la piedra: en 1269, el rey Otakar II concedió privilegios comerciales a sus habitantes y, en 1391, los canteros locales aparecieron por primera vez en documentos. Sus piedras de molino se distribuyeron por Europa central y marcaron la economía durante siglos. En el centro, la iglesia gótica de Santiago, documentada desde 1363, y la barroca iglesia de Kalvarienberg recuerdan el pasado del lugar. El concejo decidió construir esta última en 1734. Bajo Perg se conserva Ratgöbluckn, un sistema medieval de galerías subterráneas de 106 metros, utilizado como refugio. Perg obtuvo el título de ciudad en 1969, aunque su historia es mucho más antigua."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "Perg – la ville des meules du Mühlviertel | Europe Explorer",
    "description": "Découvrez Perg en Haute-Autriche : église gothique Saint-Jacques, chapelle baroque du Kalvarienberg et galeries médiévales de Ratgöbluckn.",
    "kicker": "Une ville façonnée par la pierre et l’artisanat",
    "lead": "Perg s’est développée grâce à un artisanat dont les meules circulaient dans toute l’Europe centrale. Son centre historique associe architecture gothique, chapelle baroque sur les hauteurs et vestiges d’un refuge souterrain médiéval.",
    "support": "Explorez le centre historique de Perg, ses monuments et les paysages du Mühlviertel sur la carte Europe Explorer.",
    "cta": "Explorer Perg sur la carte",
    "storyTitle": "Une ville dont l’histoire est gravée dans la pierre",
    "factLabel": "Le saviez-vous ?",
    "fact": "Perg est devenue une ville le 21 avril 1969, mais ses privilèges de marché remontent à 1269.",
    "imageAlt": "Église baroque du Kalvarienberg sur une colline au-dessus de Perg",
    "back": "Retour au guide de Haute-Autriche",
    "story": "Perg se situe à la lisière du Mühlviertel, près du Machland et du Danube. Son histoire est liée à la pierre : en 1269, le roi Ottokar II accorda des privilèges commerciaux aux habitants et, en 1391, les tailleurs de pierre furent mentionnés pour la première fois. Leurs meules circulèrent en Europe centrale et façonnèrent l’économie locale pendant des siècles. Au centre, l’église gothique Saint-Jacques, attestée dès 1363, et l’église baroque du Kalvarienberg témoignent du passé du bourg. Le conseil du marché décida de construire cette dernière en 1734. Sous la ville se cache Ratgöbluckn, un réseau médiéval de galeries souterraines de 106 mètres, utilisé comme refuge. Perg obtint le statut de ville en 1969, mais son histoire remonte bien plus loin."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Perg – la città delle macine nel Mühlviertel | Europe Explorer",
    "description": "Scopri Perg in Alta Austria: la chiesa gotica di San Giacomo, la barocca Kalvarienbergkirche e le gallerie medievali di Ratgöbluckn.",
    "kicker": "Una città plasmata dalla pietra e dall’artigianato",
    "lead": "Perg si è sviluppata grazie a un mestiere le cui macine raggiunsero molte regioni dell’Europa centrale. Il centro storico unisce architettura gotica, una cappella barocca sulla collina e le tracce di un rifugio sotterraneo medievale.",
    "support": "Esplora il centro storico di Perg, i suoi monumenti e il paesaggio del Mühlviertel sulla mappa di Europe Explorer.",
    "cta": "Esplora Perg sulla mappa",
    "storyTitle": "Una città con una storia scolpita nella pietra",
    "factLabel": "Lo sapevi?",
    "fact": "Perg ottenne il titolo di città il 21 aprile 1969, mentre i privilegi di mercato risalgono al 1269.",
    "imageAlt": "Chiesa barocca Kalvarienbergkirche su una collina sopra Perg",
    "back": "Torna alla guida dell’Alta Austria",
    "story": "Perg sorge ai margini del Mühlviertel, vicino alla pianura del Machland e al Danubio. La sua storia è legata alla pietra: nel 1269 Ottocaro II concesse agli abitanti privilegi commerciali e nel 1391 gli scalpellini locali furono citati per la prima volta. Le loro macine raggiunsero molte zone dell’Europa centrale e segnarono l’economia per secoli. Nel centro, la chiesa tardogotica di San Giacomo, attestata dal 1363, e la barocca Kalvarienbergkirche raccontano la storia del borgo. Il consiglio del mercato ne decise la costruzione nel 1734. Sotto Perg si trova Ratgöbluckn, un sistema medievale di gallerie e camere sotterranee lungo 106 metri, usato come rifugio nei periodi difficili. Perg ottenne il titolo di città nel 1969, ma la sua storia è molto più antica."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "Perg – de stad van de molenstenen in het Mühlviertel | Europe Explorer",
    "description": "Ontdek Perg in Opper-Oostenrijk: de gotische Sint-Jakobuskerk, de barokke Kalvarienbergkirche en de middeleeuwse gangen van Ratgöbluckn.",
    "kicker": "Een stad gevormd door steen en vakmanschap",
    "lead": "Perg groeide dankzij een ambacht waarvan de molenstenen door Midden-Europa werden verhandeld. Het historische centrum verbindt gotische architectuur, een barokke kapel op de heuvel en sporen van een middeleeuwse ondergrondse schuilplaats.",
    "support": "Ontdek het historische centrum van Perg, zijn bezienswaardigheden en het landschap van het Mühlviertel op de kaart van Europe Explorer.",
    "cta": "Ontdek Perg op de kaart",
    "storyTitle": "Een stad met een geschiedenis in steen",
    "factLabel": "Wist je dat?",
    "fact": "Perg kreeg op 21 april 1969 stadsrechten, maar de marktprivileges dateren al uit 1269.",
    "imageAlt": "Barokke Kalvarienbergkirche op een heuvel boven Perg",
    "back": "Terug naar de gids voor Opper-Oostenrijk",
    "story": "Perg ligt aan de rand van het Mühlviertel, dicht bij de Machlandvlakte en de Donau. De geschiedenis is nauw verbonden met steen: in 1269 verleende koning Ottokar II de inwoners handelsvoorrechten en in 1391 werden de steenhouwers van Perg voor het eerst vermeld. Hun molenstenen werden in Midden-Europa verhandeld en bepaalden eeuwenlang de plaatselijke economie. In het centrum herinneren de laatgotische parochiekerk van Sint-Jakobus, vermeld sinds 1363, en de barokke Kalvarienbergkirche aan het verleden van de plaats. Het marktbestuur besloot in 1734 tot de bouw van die kerk. Onder Perg ligt Ratgöbluckn, een middeleeuws gangen- en kamersysteem van 106 meter dat als schuilplaats diende. Perg kreeg in 1969 stadsrechten, maar zijn geschiedenis gaat veel verder terug."
  }
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({
    view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon,
    zoom: CENTER.zoom, lang
  }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) {
    return new Response('Not found', {
      status: 404,
      headers: { 'content-type': 'text/plain; charset=utf-8' }
    })
  }
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">'
  ).join('\n')
  const languageLinks = SUPPORTED.map(code =>
    '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
    (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>'
  ).join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow">' +
    '<a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a>' +
    '<span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a>' +
    '<span aria-hidden="true">›</span><span aria-current="page">Perg</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Perg',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 48.250019, longitude: 14.633360 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Perg', item: canonical }
      ]
    }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = `<!doctype html><html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap;margin-bottom:26px}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Perg</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="1280" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
