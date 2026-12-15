import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/straden'
const DESTINATION_ID = 'at-straden'
const CENTER = { lat: '46.80591', lon: '15.87064', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/steiermark'
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/e/e3/Straden_-_Himmelsberg_%28b%29.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Straden_-_Himmelsberg_%28b%29.JPG',
  author: 'C.Stadler/Bwag',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 5185,
  height: 2915
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Štýrsko",
    "title": "Straden – čtyři kostely a opevněný Himmelsberg ve Štýrsku | Europe Explorer",
    "description": "Objevte Straden v jihovýchodním Štýrsku: čtyři kostely, tři věže, historický Tabor a stopy středověkého opevnění.",
    "kicker": "Čtyři kostely na výrazném kopci jihovýchodního Štýrska",
    "lead": "Straden dominuje krajině jihovýchodního Štýrska souborem čtyř kostelů a tří věží na Himmelsbergu. Za jeho působivou siluetou se skrývá příběh starobylé farnosti i opevněného útočiště.",
    "support": "Prozkoumejte Himmelsberg, historický kostelní okrsek i okolí Stradenu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Straden na mapě",
    "storyTitle": "Himmelsberg – kostelní vrch a útočiště",
    "factLabel": "Věděli jste?",
    "fact": "Stradenská farnost je doložena už roku 1188; na obranné zdi Himmelsbergu se dochovaly sluneční hodiny z roku 1521.",
    "imageAlt": "Jižní pohled na historický kostelní soubor Himmelsberg ve Stradenu.",
    "back": "Zpět do Štýrska",
    "story": "Na Himmelsbergu nad jihovýchodním Štýrskem se Straden poznává podle čtyř kostelů a tří věží. Jeho farnost patří k nejstarším v oblasti: roku 1188 je doložen farář Henricus de Merin. Název Merin se objevuje také roku 1265 u trhu Marktl, zapsaného jako „forum Merein“. Opevněný církevní okrsek Tabor poskytoval při vpádech útočiště obyvatelům okolních vesnic. Vysoká zeď chránila kostely a faru; dodnes na ní zůstaly stopy obranných prvků. Po požáru kolem roku 1460 byla farní kostelní stavba přestavěna v pozdně gotickém stylu. Straden odolal útoku hajduků roku 1605. Na zdi se dochovaly sluneční hodiny z roku 1521; kostel svatého Floriána byl vysvěcen roku 1686. Současná tržní obec vznikla roku 2015 spojením čtyř dřívějších obcí."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Steiermark",
    "title": "Straden – vier Kirchen und der befestigte Himmelsberg | Europe Explorer",
    "description": "Entdecken Sie Straden in der Südoststeiermark: vier Kirchen, drei Türme, den historischen Tabor und Spuren mittelalterlicher Befestigung.",
    "kicker": "Vier Kirchen auf einem markanten Hügel der Südoststeiermark",
    "lead": "Straden prägt mit vier Kirchen und drei Türmen auf dem Himmelsberg die Landschaft der Südoststeiermark. Hinter der markanten Silhouette verbirgt sich die Geschichte einer alten Pfarre und eines befestigten Zufluchtsortes.",
    "support": "Entdecken Sie den Himmelsberg, den historischen Kirchenbezirk und die Umgebung von Straden auf der Europe-Explorer-Karte.",
    "cta": "Straden auf der Karte entdecken",
    "storyTitle": "Der Himmelsberg – Kirchenhügel und Zufluchtsort",
    "factLabel": "Wussten Sie schon?",
    "fact": "Die Pfarre Straden ist bereits 1188 belegt; an der Wehrmauer des Himmelsbergs ist eine Sonnenuhr aus dem Jahr 1521 erhalten.",
    "imageAlt": "Südwestansicht des historischen Kirchenensembles auf dem Himmelsberg in Straden.",
    "back": "Zurück zur Steiermark",
    "story": "Auf dem Himmelsberg über der südoststeirischen Hügellandschaft ist Straden an vier Kirchen und drei Türmen zu erkennen. Die Pfarre zählt zu den ältesten der Gegend: 1188 wird der Pfarrer Henricus de Merin urkundlich genannt. Der Name Merin erscheint auch 1265, als Marktl als „forum Merein“ belegt ist. Der befestigte Kirchenbezirk Tabor bot den Menschen der umliegenden Dörfer bei Einfällen Schutz. Seine Wehrmauer schützte Kirchen und Pfarrhof; Reste der Verteidigungsanlagen sind bis heute sichtbar. Nach einem Brand um 1460 wurde die Pfarrkirche spätgotisch erneuert. Straden widerstand 1605 den Hajduken. An der Mauer ist eine Sonnenuhr aus dem Jahr 1521 erhalten; die Florianikirche wurde 1686 geweiht. Die Marktgemeinde entstand 2015 durch den Zusammenschluss von vier früheren Gemeinden."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Styria",
    "title": "Straden – four churches on the fortified Himmelsberg | Europe Explorer",
    "description": "Explore Straden in southeastern Styria, with its four churches, three towers, historic Tabor precinct and medieval defensive remains.",
    "kicker": "Four churches above the hills of southeastern Styria",
    "lead": "Four churches and three towers crown Straden’s Himmelsberg, giving the small Styrian market town a remarkable silhouette. Behind it lies the story of an ancient parish and a fortified refuge.",
    "support": "Explore Himmelsberg, its historic church precinct and the surroundings of Straden on the Europe Explorer map.",
    "cta": "Explore Straden on the map",
    "storyTitle": "Himmelsberg – a church hill and place of refuge",
    "factLabel": "Did you know?",
    "fact": "Straden’s parish is documented as early as 1188, and a historic sundial dated 1521 survives on the Himmelsberg defensive wall.",
    "imageAlt": "Southwest view of the historic church ensemble on Himmelsberg in Straden.",
    "back": "Back to Styria",
    "story": "Straden rises above the hills of southeastern Styria, its Himmelsberg marked by four churches and three towers. The parish is among the oldest in the region: its priest, Henricus de Merin, appears in a document from 1188. The name Merin appears again in 1265, when Marktl was recorded as “forum Merein”. The fortified church precinct known as the Tabor offered refuge to villagers. Its defensive wall protected the churches and parish buildings; traces of its former purpose remain visible. After a fire around 1460, the parish church was rebuilt in the late Gothic style. A sundial dated 1521 survives on the wall, and the Florianikirche was consecrated in 1686. The present market municipality was formed in 2015 by merging four former municipalities."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Estiria",
    "title": "Straden – cuatro iglesias en la colina fortificada de Himmelsberg | Europe Explorer",
    "description": "Descubra Straden, en el sureste de Estiria: cuatro iglesias, tres torres, el recinto histórico del Tabor y restos de fortificaciones medievales.",
    "kicker": "Cuatro iglesias sobre las colinas del sureste de Estiria",
    "lead": "Cuatro iglesias y tres torres coronan el Himmelsberg de Straden y dibujan una silueta singular en el paisaje estirio. Tras ella se esconde la historia de una antigua parroquia y de un refugio fortificado.",
    "support": "Explore Himmelsberg, su histórico recinto religioso y los alrededores de Straden en el mapa de Europe Explorer.",
    "cta": "Explorar Straden en el mapa",
    "storyTitle": "Himmelsberg: colina de iglesias y refugio histórico",
    "factLabel": "¿Sabía que…?",
    "fact": "La parroquia de Straden está documentada desde 1188 y conserva en la muralla del Himmelsberg un reloj de sol de 1521.",
    "imageAlt": "Vista suroeste del conjunto histórico de iglesias de Himmelsberg en Straden.",
    "back": "Volver a Estiria",
    "story": "Straden se alza sobre las colinas del sureste de Estiria y destaca por el conjunto del Himmelsberg: cuatro iglesias y tres torres. Su parroquia figura entre las más antiguas de la región; un documento de 1188 menciona al sacerdote Henricus de Merin y Marktl aparece en 1265 como «forum Merein». El recinto fortificado conocido como Tabor ofrecía refugio a los habitantes de los pueblos vecinos frente a las incursiones del este. Tras un incendio hacia 1460, la iglesia parroquial fue reconstruida en estilo gótico tardío. En la muralla permanece un reloj de sol de 1521 y la iglesia de San Florián fue consagrada en 1686. El municipio actual nació en 2015 al unirse cuatro antiguas localidades de la zona."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Styrie",
    "title": "Straden – quatre églises sur la colline fortifiée du Himmelsberg | Europe Explorer",
    "description": "Découvrez Straden, en Styrie du Sud-Est : quatre églises, trois tours, l’enceinte historique du Tabor et des vestiges défensifs médiévaux.",
    "kicker": "Quatre églises au-dessus des collines du sud-est de la Styrie",
    "lead": "Quatre églises et trois tours couronnent le Himmelsberg de Straden et dessinent une silhouette singulière dans le paysage styrien. Ce panorama raconte l’histoire d’une ancienne paroisse et d’un refuge fortifié.",
    "support": "Explorez le Himmelsberg, son ancien quartier religieux et les environs de Straden sur la carte Europe Explorer.",
    "cta": "Explorer Straden sur la carte",
    "storyTitle": "Le Himmelsberg – colline des églises et refuge",
    "factLabel": "Le saviez-vous ?",
    "fact": "La paroisse de Straden est attestée dès 1188 ; un cadran solaire de 1521 est conservé sur le mur défensif du Himmelsberg.",
    "imageAlt": "Vue sud-ouest de l’ensemble religieux historique du Himmelsberg à Straden.",
    "back": "Retour en Styrie",
    "story": "Sur la colline du Himmelsberg, au sud-est de la Styrie, Straden se distingue par quatre églises et trois tours. Sa paroisse compte parmi les plus anciennes : le prêtre Henricus de Merin est cité en 1188 et le marché de Marktl apparaît en 1265 sous le nom « forum Merein ». L’enceinte fortifiée appelée Tabor servait de refuge aux habitants des villages alentour lors des incursions venues de l’est. Après un incendie vers 1460, l’église paroissiale fut reconstruite dans le style gothique tardif. Un cadran solaire de 1521, encore visible, subsiste sur le mur et l’église Saint-Florian fut consacrée en 1686. La commune actuelle fut créée en 2015 par la réunion de quatre anciennes communes de la région."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Stiria",
    "title": "Straden – quattro chiese sulla collina fortificata dell’Himmelsberg | Europe Explorer",
    "description": "Scoprite Straden nella Stiria sud-orientale: quattro chiese, tre torri, il recinto storico del Tabor e tracce di fortificazioni medievali.",
    "kicker": "Quattro chiese sulle colline della Stiria sud-orientale",
    "lead": "Quattro chiese e tre torri coronano l’Himmelsberg di Straden e disegnano una sagoma inconfondibile nel paesaggio stiriano. Dietro questo profilo si cela la storia di un’antica parrocchia e di un rifugio fortificato.",
    "support": "Esplorate l’Himmelsberg, il suo storico complesso religioso e i dintorni di Straden sulla mappa di Europe Explorer.",
    "cta": "Esplora Straden sulla mappa",
    "storyTitle": "Himmelsberg – collina di chiese e rifugio",
    "factLabel": "Lo sapevate?",
    "fact": "La parrocchia di Straden è documentata già nel 1188; sulle mura difensive dell’Himmelsberg si conserva una meridiana del 1521.",
    "imageAlt": "Veduta sud-occidentale dello storico complesso di chiese sull’Himmelsberg a Straden.",
    "back": "Torna in Stiria",
    "story": "Sulla collina dell’Himmelsberg, nella Stiria sud-orientale, Straden si riconosce per quattro chiese e tre torri. La sua parrocchia è tra le più antiche della regione: il sacerdote Henricus de Merin è citato in un documento del 1188. Il nome Merin ricompare nel 1265, quando il mercato di Marktl è menzionato come «forum Merein». Il recinto fortificato noto come Tabor offriva rifugio agli abitanti dei villaggi vicini durante le incursioni da est. Le mura proteggevano chiese e canonica e conservano tracce della funzione difensiva. Dopo un incendio intorno al 1460, la chiesa parrocchiale fu ricostruita in stile tardo gotico. Sulla cinta è visibile una meridiana del 1521; la chiesa di San Floriano fu consacrata nel 1686. L’attuale comune nacque nel 2015 dall’unione di quattro precedenti comuni."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Stiermarken",
    "title": "Straden – vier kerken op de versterkte Himmelsberg | Europe Explorer",
    "description": "Ontdek Straden in Zuidoost-Stiermarken: vier kerken, drie torens, het historische Tabor-complex en middeleeuwse verdedigingsresten.",
    "kicker": "Vier kerken boven de heuvels van Zuidoost-Stiermarken",
    "lead": "Vier kerken en drie torens bekronen de Himmelsberg van Straden en geven het plaatsje een opvallend silhouet. Daarachter schuilt de geschiedenis van een oude parochie en een versterkte schuilplaats.",
    "support": "Verken de Himmelsberg, het historische kerkgebied en de omgeving van Straden op de kaart van Europe Explorer.",
    "cta": "Ontdek Straden op de kaart",
    "storyTitle": "Himmelsberg – kerkheuvel en historische schuilplaats",
    "factLabel": "Wist je dat?",
    "fact": "De parochie van Straden is al in 1188 vermeld; op de verdedigingsmuur van de Himmelsberg bleef een zonnewijzer uit 1521 bewaard.",
    "imageAlt": "Zuidwestelijk zicht op het historische kerkensemble op de Himmelsberg in Straden.",
    "back": "Terug naar Stiermarken",
    "story": "Op de Himmelsberg boven Zuidoost-Stiermarken is Straden herkenbaar aan vier kerken en drie torens. De parochie behoort tot de oudste van de streek: priester Henricus de Merin wordt genoemd in een oorkonde uit 1188. De naam Merin duikt opnieuw op in 1265, wanneer Marktl wordt vermeld als ‘forum Merein’. Het versterkte kerkgebied, de Tabor, bood inwoners van omliggende dorpen bescherming tegen invallen uit het oosten. De muur beschutte kerken en pastorie; sporen van de verdedigingsfunctie zijn nog zichtbaar. Na een brand rond 1460 werd de parochiekerk in laatgotische stijl herbouwd. In de muur bleef een zonnewijzer uit 1521 bewaard; de Florianikerk werd in 1686 ingewijd. De huidige marktgemeente ontstond in 2015 door de samenvoeging van vier voormalige gemeenten."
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
    '<span aria-hidden="true">›</span><span aria-current="page">Straden</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Straden',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 46.80591, longitude: 15.87064 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Straden', item: canonical }
      ]
    }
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
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#f2a65a;margin:0 0 15px;font:11px 'DM Mono',monospace;letter-spacing:1.1px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Straden</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="5185" height="2915" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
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
