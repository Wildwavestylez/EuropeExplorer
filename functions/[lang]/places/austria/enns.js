import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/enns'
const DESTINATION_ID = 'at-enns'
const CENTER = { lat: '48.214234', lon: '14.479530', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Enns_-_Hauptplatz_mit_Stadtturm.JPG/960px-Enns_-_Hauptplatz_mit_Stadtturm.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Enns_-_Hauptplatz_mit_Stadtturm.JPG",
  "author": "C.Stadler/Bwag",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 960,
  "height": 677
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "Enns – římské Lauriacum a historické město s věží | Europe Explorer",
    "description": "Objevte Enns v Horním Rakousku: římské Lauriacum, nejstarší dochovanou městskou listinu Rakouska a renesanční městskou věž.",
    "kicker": "Město s nejstarší dochovanou městskou listinou Rakouska",
    "lead": "Enns spojuje římské dědictví Lauriaca se středověkým centrem, jemuž dominuje téměř šedesátimetrová městská věž na náměstí Hauptplatz.",
    "support": "Mapové zajímavosti z této oblasti pro vás připravujeme.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Od římského Lauriaca k městu s listinou z roku 1212",
    "factLabel": "Věděli jste?",
    "fact": "Městská věž měří téměř 60 metrů a na vyhlídkovou galerii vede 157 schodů.",
    "imageAlt": "Městská věž Stadtturm uprostřed historického náměstí Hauptplatz v Ennsu",
    "back": "Zpět na průvodce Horním Rakouskem",
    "story": "Příběh Ennsu sahá od římského Lauriaca až k jedné z nejdůležitějších listin středověkého Rakouska. Římský legionářský tábor Lauriacum, dokončený roku 205, chránil dunajskou hranici a v jeho sousedství vzniklo rozsáhlé civilní sídlo. Enns získal 22. dubna 1212 městské právo; dochovaná listina je nejstarším zachovaným městským právním dokumentem v Rakousku. Zbytky opevnění, budovaného od let 1193–1194, dodnes vymezují historické jádro. Nad náměstím Hauptplatz se tyčí téměř šedesátimetrová městská věž, postavená měšťany v letech 1564–1568 jako zvonice a strážní věž. Její architektura spojuje pozdní gotiku s renesancí. V někdejší radnici sídlí Museum Lauriacum, kde archeologické nálezy připomínají římské kořeny města."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "Enns – römisches Lauriacum und historische Stadt mit Stadtturm | Europe Explorer",
    "description": "Entdecken Sie Enns in Oberösterreich: das römische Lauriacum, Österreichs ältestes erhaltenes Stadtrecht und den Renaissance-Stadtturm.",
    "kicker": "Eine Stadt mit Österreichs ältestem erhaltenem Stadtrecht",
    "lead": "Enns verbindet das römische Erbe von Lauriacum mit einer mittelalterlichen Altstadt, deren Hauptplatz vom fast 60 Meter hohen Stadtturm geprägt wird.",
    "support": "Die Karteneinträge zu dieser Gegend bereiten wir derzeit vor.",
    "cta": "Auf der Karte erkunden",
    "storyTitle": "Von Lauriacum zur Stadt mit der Urkunde von 1212",
    "factLabel": "Schon gewusst?",
    "fact": "Der Stadtturm ist fast 60 Meter hoch; zur Aussichtsgalerie führen 157 Stufen.",
    "imageAlt": "Der Stadtturm erhebt sich inmitten des historischen Hauptplatzes von Enns",
    "back": "Zurück zum Reiseführer Oberösterreich",
    "story": "Die Geschichte von Enns reicht vom römischen Lauriacum bis zu einer bedeutenden Urkunde des mittelalterlichen Österreich. Das Legionslager, 205 fertiggestellt, sicherte die Donaugrenze; daneben entstand eine zivile Siedlung. Am 22. April 1212 erhielt Enns das Stadtrecht. Die erhaltene Urkunde gilt als ältestes überliefertes Stadtrecht Österreichs. Reste der ab 1193/94 errichteten Befestigung prägen noch heute die Altstadt. Über dem Hauptplatz erhebt sich der fast 60 Meter hohe Stadtturm, den die Bürgerschaft zwischen 1564 und 1568 als Glocken- und Wachtturm errichten ließ. Seine Architektur verbindet Spätgotik und Renaissance. Im ehemaligen Rathaus erzählt das Museum Lauriacum anhand archäologischer Funde von den römischen Wurzeln der Stadt."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "Enns – Roman Lauriacum and a historic town crowned by its tower | Europe Explorer",
    "description": "Discover Enns in Upper Austria: Roman Lauriacum, Austria’s oldest surviving town charter and the Renaissance Town Tower.",
    "kicker": "Home to Austria’s oldest surviving town charter",
    "lead": "Enns brings together the Roman legacy of Lauriacum and a medieval old town watched over by the nearly 60-metre tower on its main square.",
    "support": "Map highlights for this area are being prepared.",
    "cta": "Explore on the map",
    "storyTitle": "From Roman Lauriacum to the charter of 1212",
    "factLabel": "Did you know?",
    "fact": "The Town Tower is nearly 60 metres high, with 157 steps leading to its viewing gallery.",
    "imageAlt": "The Town Tower rising above the historic Hauptplatz square in Enns",
    "back": "Back to the Upper Austria guide",
    "story": "Enns carries a story from the Roman settlement of Lauriacum to a landmark legal document of medieval Austria. The legionary camp, completed in 205, guarded the Danube frontier, with a civilian settlement growing beside it. Enns received its town charter on 22 April 1212; the surviving document is Austria’s oldest preserved town charter. Remains of fortifications begun in 1193–94 still shape the old centre. Above the Hauptplatz rises the nearly 60-metre Town Tower, built by citizens between 1564 and 1568 as a bell and watchtower. Its design combines late Gothic and Renaissance elements. The former town hall now houses Museum Lauriacum, where archaeological finds recall the town’s Roman beginnings."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Enns – la romana Lauriacum y una ciudad histórica con torre | Europe Explorer",
    "description": "Descubre Enns, en Alta Austria: la romana Lauriacum, la carta municipal conservada más antigua de Austria y su torre renacentista.",
    "kicker": "La ciudad de la carta municipal conservada más antigua de Austria",
    "lead": "Enns reúne el legado romano de Lauriacum y un casco medieval presidido por la torre de casi sesenta metros que se alza en la plaza principal.",
    "support": "Estamos preparando los puntos de interés del mapa para esta zona.",
    "cta": "Explorar en el mapa",
    "storyTitle": "De Lauriacum romana a la carta municipal de 1212",
    "factLabel": "¿Sabías que…?",
    "fact": "La torre municipal mide casi 60 metros y tiene 157 escalones hasta la galería panorámica.",
    "imageAlt": "La torre municipal se eleva sobre la histórica plaza Hauptplatz de Enns",
    "back": "Volver a la guía de Alta Austria",
    "story": "Enns conserva una historia que va desde la ciudad romana de Lauriacum hasta un documento clave de la Austria medieval. El campamento legionario, terminado en 205, protegía la frontera del Danubio y junto a él creció un asentamiento civil. Enns recibió sus derechos de ciudad el 22 de abril de 1212; el documento conservado es la carta municipal más antigua que se mantiene en Austria. Los restos de las fortificaciones, iniciadas en 1193–1194, aún definen el casco antiguo. Sobre la plaza Hauptplatz se alza la torre municipal, de casi sesenta metros, construida entre 1564 y 1568 como campanario y torre de vigilancia. Su arquitectura combina el gótico tardío y el Renacimiento. El antiguo ayuntamiento alberga el Museum Lauriacum, con hallazgos que evocan los orígenes romanos de Enns."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "Enns – Lauriacum romaine et cité historique dominée par sa tour | Europe Explorer",
    "description": "Découvrez Enns en Haute-Autriche : Lauriacum romaine, la plus ancienne charte urbaine conservée d’Autriche et la tour Renaissance.",
    "kicker": "La ville de la plus ancienne charte urbaine conservée d’Autriche",
    "lead": "Enns associe l’héritage romain de Lauriacum à un centre médiéval dominé par la tour de près de soixante mètres qui marque la place principale.",
    "support": "Nous préparons les points d’intérêt cartographiques de cette région.",
    "cta": "Explorer sur la carte",
    "storyTitle": "De Lauriacum romaine à la charte de 1212",
    "factLabel": "Le saviez-vous ?",
    "fact": "La tour municipale mesure près de 60 mètres et compte 157 marches jusqu’à sa galerie panoramique.",
    "imageAlt": "La tour municipale au milieu de la place historique Hauptplatz à Enns",
    "back": "Retour au guide de Haute-Autriche",
    "story": "Enns possède une histoire qui va de la cité romaine de Lauriacum à un document majeur de l’Autriche médiévale. Le camp légionnaire, achevé en 205, protégeait la frontière du Danube ; une agglomération civile s’étendait à proximité. Enns obtint ses droits de ville le 22 avril 1212. La charte conservée est la plus ancienne charte urbaine préservée d’Autriche. Les vestiges des fortifications, commencées en 1193–1194, marquent toujours la vieille ville. Au-dessus de la Hauptplatz s’élève la tour municipale, haute de près de soixante mètres, construite entre 1564 et 1568 comme beffroi et tour de guet. Son architecture associe gothique tardif et Renaissance. L’ancien hôtel de ville abrite le Museum Lauriacum, où les découvertes archéologiques évoquent les origines romaines d’Enns."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Enns – la romana Lauriacum e una città storica dominata dalla torre | Europe Explorer",
    "description": "Scopri Enns in Alta Austria: la romana Lauriacum, il più antico statuto urbano austriaco conservato e la torre rinascimentale.",
    "kicker": "La città del più antico statuto urbano conservato d’Austria",
    "lead": "Enns unisce l’eredità romana di Lauriacum a un centro medievale dominato dalla torre di quasi sessanta metri sulla piazza principale.",
    "support": "Stiamo preparando i punti di interesse cartografici di questa zona.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Dalla romana Lauriacum allo statuto del 1212",
    "factLabel": "Lo sapevi?",
    "fact": "La torre civica è alta quasi 60 metri e 157 gradini conducono alla galleria panoramica.",
    "imageAlt": "La torre civica si innalza sulla storica piazza Hauptplatz di Enns",
    "back": "Torna alla guida dell’Alta Austria",
    "story": "Enns conserva una storia che va dalla città romana di Lauriacum a un documento fondamentale dell’Austria medievale. Il campo legionario, completato nel 205, proteggeva il confine danubiano; accanto sorse un insediamento civile. Il 22 aprile 1212 Enns ottenne i diritti cittadini: il documento conservato è il più antico statuto urbano ancora esistente in Austria. I resti delle fortificazioni, iniziate nel 1193–1194, caratterizzano tuttora il centro storico. Sulla Hauptplatz svetta la torre civica, alta quasi sessanta metri, costruita tra il 1564 e il 1568 come campanile e torre di guardia. La sua architettura unisce gotico tardo e Rinascimento. Nell’antico municipio si trova il Museum Lauriacum, dove reperti archeologici ricordano le origini romane della città."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "Enns – Romeins Lauriacum en een historische stad met markante toren | Europe Explorer",
    "description": "Ontdek Enns in Opper-Oostenrijk: het Romeinse Lauriacum, de oudste bewaard gebleven stadsrechtakte van Oostenrijk en de renaissancistische stadstoren.",
    "kicker": "De stad met de oudste bewaard gebleven stadsrechtakte van Oostenrijk",
    "lead": "Enns verbindt het Romeinse erfgoed van Lauriacum met een middeleeuws centrum dat wordt beheerst door de bijna zestig meter hoge toren op het centrale plein.",
    "support": "De kaartpunten voor deze omgeving zijn in voorbereiding.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Van Romeins Lauriacum naar de oorkonde van 1212",
    "factLabel": "Wist je dat?",
    "fact": "De stadstoren is bijna 60 meter hoog; 157 treden leiden naar de uitkijkgalerij.",
    "imageAlt": "De stadstoren torent boven het historische Hauptplatz in Enns uit",
    "back": "Terug naar de gids van Opper-Oostenrijk",
    "story": "Enns heeft een geschiedenis die loopt van de Romeinse nederzetting Lauriacum tot een belangrijk document uit het middeleeuwse Oostenrijk. Het legioenskamp, voltooid in 205, bewaakte de Donaugrens; daarnaast groeide een burgerlijke nederzetting. Op 22 april 1212 kreeg Enns stadsrechten. De bewaard gebleven oorkonde is de oudste nog bestaande stadsrechtakte van Oostenrijk. Resten van de vestingwerken, aangelegd vanaf 1193–1194, bepalen nog steeds het beeld van de oude stad. Boven de Hauptplatz staat de bijna zestig meter hoge stadstoren, tussen 1564 en 1568 gebouwd als klokken- en wachttoren. De architectuur verenigt laatgotische en renaissancistische elementen. In het voormalige stadhuis vertelt Museum Lauriacum met archeologische vondsten over de Romeinse oorsprong van Enns."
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
    '<span aria-hidden="true">›</span><span aria-current="page">Enns</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Enns',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 48.214234, longitude: 14.479530 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Enns', item: canonical }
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
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Enns</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="677" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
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
