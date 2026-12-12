import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/radhost'
const DESTINATION_ID = 'cz-radhost'
const CENTER = { lat: '49.491906', lon: '18.222792', zoom: '15' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/e/eb/Radho%C5%A1%C5%A5%2C_vys%C3%ADla%C4%8D_a_kaple.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Radho%C5%A1%C5%A5,_vys%C3%ADla%C4%8D_a_kaple.jpg',
  author: 'Palickap',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "name": "Radhošť",
    "title": "Radhošť – bájná hora Beskyd s kaplí Cyrila a Metoděje | Europe Explorer",
    "description": "Objevte Radhošť, beskydský vrchol ve výšce 1 129 metrů, kapli sv. Cyrila a Metoděje, sochu Radegasta i daleké výhledy.",
    "kicker": "Beskydská hora opředená pověstmi a poutní tradicí",
    "lead": "Radhošť spojuje otevřený horský vrchol, příběhy o Radegastovi a kapli svatých Cyrila a Metoděje. Hřebenová cesta z Pusteven nabízí výhledy i setkání s výraznými sochařskými díly.",
    "support": "Prozkoumejte vrchol, kapli, sochu Radegasta i okolní beskydské trasy na mapě Europe Exploreru.",
    "cta": "Prozkoumat Radhošť na mapě",
    "storyTitle": "Hora mezi valašskými pověstmi a poutní historií",
    "factLabel": "Věděli jste?",
    "fact": "Radhošť měří 1 129 metrů; kaple na jeho vrcholu byla vysvěcena v roce 1898.",
    "imageAlt": "Kaple svatých Cyrila a Metoděje a vysílač na vrcholu Radhoště",
    "back": "Zpět na Europe Explorer",
    "story": "Radhošť se zvedá do výšky 1 129 metrů nad hřebenem Moravskoslezských Beskyd a patří k symbolům Valašska. Jeho jméno se pojí s pověstmi o slovanském bohu Radegastovi, které jsou součástí místní tradice. Na vrcholu stojí kaple svatých Cyrila a Metoděje: základní kámen byl posvěcen 5. července 1896 a dokončenou stavbu vysvětil arcibiskup Theodor Kohn 11. září 1898. Architektura odkazuje k byzantským kořenům věrozvěstů a interiér zdobí mozaiky. Hřebenová cesta směrem k Pustevnám míjí sochu Radegasta od frenštátského rodáka Albína Poláška; dnešní podoba je kopií z roku 1998. Za dobré viditelnosti se z otevřeného vrcholu ukazují Jeseníky, Javorníky i Malá Fatra. Radhošť zůstává poutním místem a červencové slavnosti připomínají cyrilometodějskou tradici."
  },
  "de": {
    "locale": "de_DE",
    "name": "Radhošť",
    "title": "Radhošť – sagenumwobener Gipfel der Beskiden | Europe Explorer",
    "description": "Entdecken Sie den 1.129 Meter hohen Radhošť mit der Kyrill-und-Method-Kapelle, der Radegast-Statue und weiten Bergblicken.",
    "kicker": "Ein Beskidengipfel zwischen Legenden und Wallfahrt",
    "lead": "Radhošť vereint einen offenen Berggipfel, Erzählungen über Radegast und die Kapelle der Heiligen Kyrill und Method. Der Kammweg von Pustevny bietet weite Ausblicke und eindrucksvolle Skulpturen.",
    "support": "Entdecken Sie Gipfel, Kapelle, Radegast-Statue und Beskidenwege auf der Europe-Explorer-Karte.",
    "cta": "Radhošť auf der Karte entdecken",
    "storyTitle": "Ein Berg zwischen walachischen Legenden und Wallfahrt",
    "factLabel": "Schon gewusst?",
    "fact": "Der Radhošť ist 1.129 Meter hoch; seine Gipfelkapelle wurde 1898 geweiht.",
    "imageAlt": "Die Kapelle der Heiligen Kyrill und Method und der Sendemast auf dem Radhošť",
    "back": "Zurück zu Europe Explorer",
    "story": "Der Radhošť erhebt sich auf 1.129 Meter über dem Kamm der Mährisch-Schlesischen Beskiden und ist ein Wahrzeichen der Walachei. Sein Name ist mit Legenden über den slawischen Gott Radegast verbunden. Auf dem Gipfel steht die Kapelle der Heiligen Kyrill und Method: Der Grundstein wurde am 5. Juli 1896 geweiht, Erzbischof Theodor Kohn konsekrierte den Bau am 11. September 1898. Die Architektur erinnert an byzantinische Vorbilder und im Inneren sind Mosaike zu sehen. Der Kammweg nach Pustevny führt an der Radegast-Statue des Bildhauers Albín Polášek vorbei; das heutige Werk ist eine Kopie von 1998. Bei klarer Sicht reicht der Blick zum Altvatergebirge, zu den Javorníky und bis zur Kleinen Fatra. Radhošť ist ein Wallfahrtsort, an dem die Feiern im Juli die Tradition von Kyrill und Method lebendig halten."
  },
  "en": {
    "locale": "en_GB",
    "name": "Radhošť",
    "title": "Radhošť – a legendary Beskids summit and pilgrimage site | Europe Explorer",
    "description": "Discover Radhošť, a 1,129-metre Beskids summit with the Chapel of Saints Cyril and Methodius, the Radegast statue and sweeping views.",
    "kicker": "A Beskids summit shaped by legend and pilgrimage",
    "lead": "Radhošť brings together an open mountain summit, stories of Radegast and the Chapel of Saints Cyril and Methodius. The ridge walk from Pustevny rewards visitors with wide views and striking sculpture.",
    "support": "Explore the summit, chapel, Radegast statue and nearby Beskids trails on the Europe Explorer map.",
    "cta": "Explore Radhošť on the map",
    "storyTitle": "A mountain between Wallachian legend and pilgrimage",
    "factLabel": "Did you know?",
    "fact": "Radhošť rises to 1,129 metres, and its summit chapel was consecrated in 1898.",
    "imageAlt": "The Chapel of Saints Cyril and Methodius and the broadcast mast on Radhošť",
    "back": "Back to Europe Explorer",
    "story": "Radhošť rises to 1,129 metres above the ridge of the Moravian-Silesian Beskids and is a landmark of the Wallachian region. Its name is linked with local stories of Radegast, a Slavic god. At the summit stands the Chapel of Saints Cyril and Methodius: its foundation stone was blessed on 5 July 1896, and Archbishop Theodor Kohn consecrated it on 11 September 1898. The architecture recalls Byzantine roots, while mosaics decorate the interior. The ridge path towards Pustevny passes the statue of Radegast by Albín Polášek; the figure now on display is a 1998 replica. On clear days, the open summit offers views towards the Jeseníky, Javorníky and Malá Fatra ranges. Radhošť remains a place of pilgrimage, with July celebrations honouring Cyril and Methodius."
  },
  "es": {
    "locale": "es_ES",
    "name": "Radhošť",
    "title": "Radhošť – montaña legendaria de los Beskides | Europe Explorer",
    "description": "Descubre Radhošť, una cima de 1.129 metros con la capilla de Cirilo y Metodio, la estatua de Radegast y amplias vistas.",
    "kicker": "Una cima de los Beskides entre leyendas y peregrinaciones",
    "lead": "Radhošť reúne una cumbre abierta, relatos sobre Radegast y la capilla de san Cirilo y san Metodio. El sendero desde Pustevny ofrece amplias vistas y esculturas destacadas.",
    "support": "Explora la cima, la capilla, la estatua de Radegast y las rutas cercanas en el mapa de Europe Explorer.",
    "cta": "Explorar Radhošť en el mapa",
    "storyTitle": "Una montaña entre leyendas valacas y peregrinación",
    "factLabel": "¿Sabías que…?",
    "fact": "Radhošť alcanza los 1.129 metros y su capilla fue consagrada en 1898.",
    "imageAlt": "La capilla de san Cirilo y san Metodio y el transmisor en la cima de Radhošť",
    "back": "Volver a Europe Explorer",
    "story": "El Radhošť alcanza los 1.129 metros sobre la cresta de los Beskides de Moravia-Silesia y es un símbolo de la región valaca. Su nombre se asocia a las leyendas locales sobre Radegast, una divinidad eslava. En la cima se encuentra la capilla de san Cirilo y san Metodio: la primera piedra fue bendecida el 5 de julio de 1896 y el arzobispo Theodor Kohn consagró el edificio el 11 de septiembre de 1898. Su arquitectura recuerda los orígenes bizantinos de los misioneros y el interior conserva mosaicos. El sendero hacia Pustevny pasa junto a la estatua de Radegast, obra de Albín Polášek; la figura actual es una réplica de 1998. Con buen tiempo se divisan los montes Jeseníky, Javorníky y la Pequeña Fatra. Radhošť sigue siendo lugar de peregrinación, con celebraciones en julio dedicadas a Cirilo y Metodio."
  },
  "fr": {
    "locale": "fr_FR",
    "name": "Radhošť",
    "title": "Radhošť – sommet légendaire des Beskides | Europe Explorer",
    "description": "Découvrez le Radhošť, sommet de 1 129 mètres avec la chapelle des saints Cyrille et Méthode, la statue de Radegast et de vastes panoramas.",
    "kicker": "Un sommet des Beskides entre légendes et pèlerinage",
    "lead": "Le Radhošť associe un sommet dégagé, les récits de Radegast et la chapelle des saints Cyrille et Méthode. Le sentier de crête depuis Pustevny offre de beaux panoramas et des sculptures remarquables.",
    "support": "Explorez le sommet, la chapelle, la statue de Radegast et les sentiers des Beskides sur la carte Europe Explorer.",
    "cta": "Explorer le Radhošť sur la carte",
    "storyTitle": "Une montagne entre légendes valaques et pèlerinage",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le Radhošť culmine à 1 129 mètres et sa chapelle a été consacrée en 1898.",
    "imageAlt": "La chapelle des saints Cyrille et Méthode et l’émetteur au sommet du Radhošť",
    "back": "Retour à Europe Explorer",
    "story": "Le Radhošť culmine à 1 129 mètres au-dessus de la crête des Beskides moravo-silésiennes et symbolise la région valaque. Son nom est associé aux légendes locales sur Radegast, divinité slave. Au sommet se dresse la chapelle des saints Cyrille et Méthode : sa première pierre fut bénie le 5 juillet 1896, puis l’archevêque Theodor Kohn consacra l’édifice le 11 septembre 1898. Son architecture évoque les origines byzantines des missionnaires et l’intérieur conserve des mosaïques. Le sentier vers Pustevny passe devant la statue de Radegast, œuvre d’Albín Polášek ; l’exemplaire actuel est une copie de 1998. Par temps clair, le sommet offre des vues vers les Jeseníky, les Javorníky et la Petite Fatra. Radhošť demeure un lieu de pèlerinage, animé en juillet par les célébrations de Cyrille et Méthode."
  },
  "it": {
    "locale": "it_IT",
    "name": "Radhošť",
    "title": "Radhošť – la vetta leggendaria dei Beschidi | Europe Explorer",
    "description": "Scopri il Radhošť, vetta di 1.129 metri con la cappella dei santi Cirillo e Metodio, la statua di Radegast e ampi panorami.",
    "kicker": "Una vetta dei Beschidi tra leggende e pellegrinaggi",
    "lead": "Il Radhošť unisce una cima aperta, i racconti su Radegast e la cappella dei santi Cirillo e Metodio. Il sentiero di cresta da Pustevny regala panorami e sculture suggestive.",
    "support": "Esplora la vetta, la cappella, la statua di Radegast e i sentieri vicini sulla mappa Europe Explorer.",
    "cta": "Esplora il Radhošť sulla mappa",
    "storyTitle": "Una montagna tra leggende valacche e pellegrinaggi",
    "factLabel": "Lo sapevi?",
    "fact": "Il Radhošť raggiunge i 1.129 metri e la cappella sulla vetta fu consacrata nel 1898.",
    "imageAlt": "La cappella dei santi Cirillo e Metodio e il ripetitore sulla vetta del Radhošť",
    "back": "Torna a Europe Explorer",
    "story": "Il Radhošť raggiunge i 1.129 metri sopra la cresta dei Beschidi moravo-slesiani ed è un simbolo della Valacchia morava. Il suo nome è legato alle leggende locali su Radegast, divinità slava. Sulla vetta sorge la cappella dei santi Cirillo e Metodio: la prima pietra fu benedetta il 5 luglio 1896 e l’arcivescovo Theodor Kohn consacrò l’edificio l’11 settembre 1898. L’architettura richiama le origini bizantine dei missionari e all’interno si conservano mosaici. Il sentiero verso Pustevny passa accanto alla statua di Radegast, opera di Albín Polášek; quella visibile oggi è una copia del 1998. Nelle giornate limpide si vedono i monti Jeseníky, Javorníky e la Piccola Fatra. Radhošť è ancora meta di pellegrinaggio, con celebrazioni a luglio dedicate a Cirillo e Metodio."
  },
  "nl": {
    "locale": "nl_NL",
    "name": "Radhošť",
    "title": "Radhošť – legendarische bergtop in de Beskiden | Europe Explorer",
    "description": "Ontdek de 1.129 meter hoge Radhošť met de kapel van Cyrillus en Methodius, het standbeeld van Radegast en weidse uitzichten.",
    "kicker": "Een Beskidentop vol legendes en pelgrimstraditie",
    "lead": "De Radhošť combineert een open bergtop, verhalen over Radegast en de kapel van de heiligen Cyrillus en Methodius. De bergkamroute vanaf Pustevny biedt weidse uitzichten en bijzondere beeldhouwwerken.",
    "support": "Ontdek de top, de kapel, het beeld van Radegast en nabijgelegen Beskidenroutes op de kaart van Europe Explorer.",
    "cta": "Ontdek Radhošť op de kaart",
    "storyTitle": "Een berg tussen Walachijse legendes en bedevaart",
    "factLabel": "Wist je dat?",
    "fact": "De Radhošť is 1.129 meter hoog; de kapel op de top werd in 1898 ingewijd.",
    "imageAlt": "De kapel van de heiligen Cyrillus en Methodius en de zendmast op de top van de Radhošť",
    "back": "Terug naar Europe Explorer",
    "story": "De Radhošť reikt tot 1.129 meter boven de bergkam van de Moravisch-Silezische Beskiden en is een symbool van Walachije. De naam is verbonden met plaatselijke verhalen over Radegast, een Slavische godheid. Op de top staat de kapel van de heiligen Cyrillus en Methodius: de eerste steen werd op 5 juli 1896 gezegend en aartsbisschop Theodor Kohn wijdde de kapel op 11 september 1898 in. De architectuur verwijst naar Byzantijnse wortels en binnen zijn mozaïeken te zien. Het pad richting Pustevny voert langs het standbeeld van Radegast van Albín Polášek; het huidige beeld is een replica uit 1998. Bij helder weer reikt het uitzicht tot het Jeseníkygebergte, de Javorníky en de Kleine Fatra. Radhošť is nog altijd een bedevaartsoord, met vieringen voor Cyrillus en Methodius in juli."
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character])
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({
    view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon,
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
  const breadcrumbHtml = '<nav class="crumb" aria-label="Breadcrumb">' +
    '<a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<span aria-current="page">' + escapeHtml(t.name) + '</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Landform',
      name: 'Radhošť',
      alternateName: ['Radhost', 'Radhošť Mountain', 'Mount Radhošť'],
      description: t.description,
      url: canonical,
      image: PHOTO.src,
      geo: { '@type': 'GeoCoordinates', latitude: Number(CENTER.lat), longitude: Number(CENTER.lon) },
      containedInPlace: { '@type': 'MountainRange', name: 'Moravian-Silesian Beskids' },
      additionalProperty: { '@type': 'PropertyValue', name: 'Elevation', value: 1129, unitText: 'metres' }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: t.name, item: canonical }
      ]
    }
  ]
  const html = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumbHtml}<div class="hero-grid"><div class="copy"><p class="kicker">${escapeHtml(t.kicker)}</p><h1>${escapeHtml(t.name)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="3538" height="2510" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${await destinationDiscoveryHtml(lang, DESTINATION_ID)}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
