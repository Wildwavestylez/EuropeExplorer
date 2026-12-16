import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/ried-im-innkreis'
// Included in the shared seven-locale destination page contract.
const DESTINATION_ID = 'at-ried-im-innkreis'
const CENTER = { lat: '48.210052', lon: '13.488682', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/d/dc/Stadtpfarrkirche_Ried_im_Innkreis.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Stadtpfarrkirche_Ried_im_Innkreis.jpg",
  "author": "Herrklaus",
  "license": "Public domain",
  "licenseUrl": "https://commons.wikimedia.org/wiki/Commons:Licensing#Material_in_the_public_domain",
  "width": 957,
  "height": 1815
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "Ried im Innkreis – město čtyř náměstí | Europe Explorer",
    "description": "Objevte Ried im Innkreis: čtyři historická náměstí, farní kostel sv. Petra a Pavla a odkaz sochařské rodiny Schwanthalerů.",
    "kicker": "Čtyři náměstí, jeden příběh na hranici kultur",
    "lead": "Ried im Innkreis spojuje jedinečnou řadu historických náměstí s odkazem rodiny Schwanthalerů a dějinami někdejšího pomezí Bavorska a Rakouska.",
    "support": "Projděte historické centrum Riedu a objevujte jeho památky i okolní Innviertel na mapě Europe Exploreru.",
    "cta": "Prozkoumat Ried na mapě",
    "storyTitle": "Město mezi Bavorskem a Rakouskem",
    "factLabel": "Věděli jste?",
    "fact": "Rodina sochařů Schwanthalerů působila v Riedu v letech 1633–1838 a její tradice zahrnuje 21 známých sochařů.",
    "imageAlt": "Věž farního kostela svatého Petra a Pavla v Ried im Innkreis",
    "back": "Zpět na průvodce Horním Rakouskem",
    "story": "Ried im Innkreis leží v srdci Innviertelu, kraje, jehož hranice se po staletí měnily mezi Bavorskem a Rakouskem. První písemná zmínka o Riedu pochází z roku 1140; kolem roku 1200 přešel trh do majetku bavorských vévodů. Roku 1364 byl při bojích zničen a znovu vystavěn blíže hradu. O jeho obchodní síle svědčí někdejší přibližně stovka tkalcovských dílen a dálkový obchod s plátnem. Město dodnes překvapuje urbanistickou skladbou: čtyři historická náměstí – Hauptplatz, Kirchenplatz, Roßmarkt a Stelzhamerplatz – navazují na sebe jako jedna procházka. V letech 1633–1838 tu působila rodina sochařů Schwanthalerů; jejich díla lze obdivovat ve farním kostele sv. Petra a Pavla i v muzeu Innviertler Volkskundehaus. Ried získal městská práva roku 1857."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "Ried im Innkreis – die Stadt der vier Plätze | Europe Explorer",
    "description": "Entdecken Sie Ried im Innkreis: vier historische Plätze, die Stadtpfarrkirche St. Peter und Paul und das Erbe der Bildhauerfamilie Schwanthaler.",
    "kicker": "Vier Plätze und eine Geschichte zwischen Kulturen",
    "lead": "Ried verbindet eine ungewöhnliche Folge historischer Plätze mit dem künstlerischen Erbe der Schwanthaler und der bewegten Geschichte des Innviertels zwischen Bayern und Österreich.",
    "support": "Entdecken Sie die Altstadt von Ried und das Innviertel auf der Europe-Explorer-Karte.",
    "cta": "Ried auf der Karte entdecken",
    "storyTitle": "Eine Stadt zwischen Bayern und Österreich",
    "factLabel": "Schon gewusst?",
    "fact": "Die Bildhauerfamilie Schwanthaler wirkte von 1633 bis 1838 in Ried; heute sind 21 Bildhauer dieses Namens bekannt.",
    "imageAlt": "Turm der Stadtpfarrkirche St. Peter und Paul in Ried im Innkreis",
    "back": "Zurück zum Reiseführer Oberösterreich",
    "story": "Ried im Innkreis liegt im Herzen des Innviertels, einer Region zwischen Bayern und Österreich. Erstmals erwähnt wurde Ried 1140; um 1200 kam der Markt in den Besitz der bayerischen Herzöge. 1364 wurde er zerstört und näher bei der Burg wieder aufgebaut. Seine Wirtschaft beruhte lange auf der Leinenweberei: In der Blütezeit gab es rund hundert Werkstätten. Bis heute prägt eine ungewöhnliche Stadtanlage das Zentrum: Die vier Plätze Hauptplatz, Kirchenplatz, Roßmarkt und Stelzhamerplatz gehen ineinander über und bilden einen Rundgang. Von 1633 bis 1838 wirkte hier die Bildhauerfamilie Schwanthaler. Ihre Werke sind in der Stadtpfarrkirche St. Peter und Paul und im Innviertler Volkskundehaus zu entdecken. 1857 erhielt Ried das Stadtrecht."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "Ried im Innkreis – the town of four squares | Europe Explorer",
    "description": "Discover Ried im Innkreis: four connected historic squares, the parish church of Saints Peter and Paul, and the Schwanthaler sculptors.",
    "kicker": "Four squares, one story between cultures",
    "lead": "Ried brings together an unusual chain of historic squares, the legacy of the Schwanthaler sculptors and the layered history of the Innviertel borderland.",
    "support": "Explore Ried’s historic centre and the surrounding Innviertel on the Europe Explorer map.",
    "cta": "Explore Ried on the map",
    "storyTitle": "A town between Bavaria and Austria",
    "factLabel": "Did you know?",
    "fact": "The Schwanthaler sculptors worked in Ried from 1633 to 1838; 21 sculptors from the family are known today.",
    "imageAlt": "Tower of the parish church of Saints Peter and Paul in Ried im Innkreis",
    "back": "Back to the Upper Austria guide",
    "story": "Ried im Innkreis lies in the heart of the Innviertel, a region shaped by centuries of changing borders between Bavaria and Austria. First recorded in 1140, the market passed to the Bavarian dukes around 1200. It was destroyed in conflict in 1364 and rebuilt closer to its castle. Linen weaving later brought prosperity: at its peak, around a hundred workshops operated here and supplied a wide cloth trade. The centre still has an unusual layout, with four historic squares – Hauptplatz, Kirchenplatz, Roßmarkt and Stelzhamerplatz – linked in a continuous walking route. The Schwanthaler family of sculptors worked in Ried from 1633 to 1838. Their art can be seen in the parish church of Saints Peter and Paul and in the Innviertler Volkskundehaus museum. Ried became a town in 1857."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Ried im Innkreis – la ciudad de las cuatro plazas | Europe Explorer",
    "description": "Descubre Ried im Innkreis: cuatro plazas históricas, la iglesia de San Pedro y San Pablo y el legado de los escultores Schwanthaler.",
    "kicker": "Cuatro plazas, una historia entre culturas",
    "lead": "Ried reúne una singular secuencia de plazas históricas, el legado artístico de los Schwanthaler y la historia fronteriza del Innviertel.",
    "support": "Explora el centro histórico de Ried y el paisaje del Innviertel en el mapa de Europe Explorer.",
    "cta": "Explorar Ried en el mapa",
    "storyTitle": "Una ciudad entre Baviera y Austria",
    "factLabel": "¿Sabías que…?",
    "fact": "La familia de escultores Schwanthaler trabajó en Ried entre 1633 y 1838; se conocen 21 escultores de este linaje.",
    "imageAlt": "Torre de la iglesia parroquial de San Pedro y San Pablo en Ried im Innkreis",
    "back": "Volver a la guía de Alta Austria",
    "story": "Ried im Innkreis se encuentra en el corazón del Innviertel, una región marcada durante siglos por los cambios de frontera entre Baviera y Austria. Ried aparece en documentos desde 1140; hacia 1200, el mercado pasó a los duques bávaros. Fue destruido en 1364 y reconstruido cerca del castillo. La industria del lino impulsó su prosperidad: en su apogeo hubo unos cien talleres. El centro conserva una estructura singular: cuatro plazas —Hauptplatz, Kirchenplatz, Roßmarkt y Stelzhamerplatz— se enlazan formando un paseo continuo. Entre 1633 y 1838 trabajó aquí la familia de escultores Schwanthaler. Sus obras se contemplan en la iglesia parroquial de San Pedro y San Pablo y en el museo Innviertler Volkskundehaus. Ried obtuvo el título de ciudad en 1857."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "Ried im Innkreis – la ville aux quatre places | Europe Explorer",
    "description": "Découvrez Ried im Innkreis : quatre places historiques, l’église Saints-Pierre-et-Paul et l’héritage des sculpteurs Schwanthaler.",
    "kicker": "Quatre places, une histoire entre deux cultures",
    "lead": "Ried associe un enchaînement rare de places historiques, l’héritage artistique des Schwanthaler et l’histoire mouvementée de l’Innviertel, entre Bavière et Autriche.",
    "support": "Explorez le centre historique de Ried et les paysages de l’Innviertel sur la carte Europe Explorer.",
    "cta": "Explorer Ried sur la carte",
    "storyTitle": "Une ville entre Bavière et Autriche",
    "factLabel": "Le saviez-vous ?",
    "fact": "La famille de sculpteurs Schwanthaler travailla à Ried de 1633 à 1838 ; 21 sculpteurs de cette famille sont connus.",
    "imageAlt": "Tour de l’église paroissiale Saints-Pierre-et-Paul à Ried im Innkreis",
    "back": "Retour au guide de Haute-Autriche",
    "story": "Ried im Innkreis se trouve au cœur de l’Innviertel, une région marquée par les frontières changeantes entre Bavière et Autriche. Ried est mentionnée dès 1140 ; vers 1200, le marché passa aux ducs de Bavière. Détruit en 1364, il fut reconstruit près du château. Le tissage du lin contribua à sa prospérité : à son apogée, une centaine d’ateliers y travaillaient. Le centre conserve une organisation singulière : quatre places – Hauptplatz, Kirchenplatz, Roßmarkt et Stelzhamerplatz – se succèdent pour former une promenade. De 1633 à 1838, la famille de sculpteurs Schwanthaler travailla à Ried. Ses œuvres sont visibles dans l’église Saints-Pierre-et-Paul et au musée Innviertler Volkskundehaus. Ried obtint le statut de ville en 1857."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Ried im Innkreis – la città delle quattro piazze | Europe Explorer",
    "description": "Scopri Ried im Innkreis: quattro piazze storiche, la chiesa dei Santi Pietro e Paolo e l’eredità degli scultori Schwanthaler.",
    "kicker": "Quattro piazze, una storia tra culture",
    "lead": "Ried unisce una singolare successione di piazze storiche, l’eredità artistica degli Schwanthaler e la storia di confine dell’Innviertel.",
    "support": "Esplora il centro storico di Ried e il paesaggio dell’Innviertel sulla mappa di Europe Explorer.",
    "cta": "Esplora Ried sulla mappa",
    "storyTitle": "Una città tra Baviera e Austria",
    "factLabel": "Lo sapevi?",
    "fact": "La famiglia di scultori Schwanthaler lavorò a Ried dal 1633 al 1838; sono noti 21 scultori della famiglia.",
    "imageAlt": "Torre della chiesa parrocchiale dei Santi Pietro e Paolo a Ried im Innkreis",
    "back": "Torna alla guida dell’Alta Austria",
    "story": "Ried im Innkreis si trova nel cuore dell’Innviertel, una regione segnata dai confini mutevoli tra Baviera e Austria. La prima menzione risale al 1140; intorno al 1200 il mercato passò ai duchi bavaresi. Nel 1364 fu distrutto e ricostruito vicino al castello. La tessitura del lino contribuì alla prosperità: nel periodo di massimo sviluppo operavano circa cento laboratori. Il centro conserva una struttura insolita: quattro piazze – Hauptplatz, Kirchenplatz, Roßmarkt e Stelzhamerplatz – si susseguono formando un percorso. Dal 1633 al 1838 lavorò qui la famiglia di scultori Schwanthaler. Le loro opere si ammirano nella chiesa dei Santi Pietro e Paolo e nel museo Innviertler Volkskundehaus. Ried ottenne il titolo di città nel 1857."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "Ried im Innkreis – de stad van vier pleinen | Europe Explorer",
    "description": "Ontdek Ried im Innkreis: vier historische pleinen, de Sint-Petrus-en-Pauluskerk en het erfgoed van de beeldhouwersfamilie Schwanthaler.",
    "kicker": "Vier pleinen, één verhaal tussen culturen",
    "lead": "Ried verbindt een bijzondere reeks historische pleinen met het artistieke erfgoed van de Schwanthalers en de grensgeschiedenis van het Innviertel.",
    "support": "Ontdek het historische centrum van Ried en het landschap van het Innviertel op de kaart van Europe Explorer.",
    "cta": "Ontdek Ried op de kaart",
    "storyTitle": "Een stad tussen Beieren en Oostenrijk",
    "factLabel": "Wist je dat?",
    "fact": "De beeldhouwersfamilie Schwanthaler werkte van 1633 tot 1838 in Ried; er zijn 21 beeldhouwers uit de familie bekend.",
    "imageAlt": "Toren van de parochiekerk van Sint-Petrus en Paulus in Ried im Innkreis",
    "back": "Terug naar de gids voor Opper-Oostenrijk",
    "story": "Ried im Innkreis ligt in het hart van het Innviertel, waar de grens tussen Beieren en Oostenrijk eeuwenlang verschoof. Ried werd voor het eerst vermeld in 1140; rond 1200 kwam de markt in handen van de Beierse hertogen. In 1364 werd de plaats verwoest en dichter bij het kasteel herbouwd. Linnenweverij bracht welvaart: op het hoogtepunt waren er ongeveer honderd werkplaatsen. Het centrum heeft een bijzondere aanleg: vier pleinen – Hauptplatz, Kirchenplatz, Roßmarkt en Stelzhamerplatz – sluiten op elkaar aan en vormen samen een wandeling. Van 1633 tot 1838 werkte de beeldhouwersfamilie Schwanthaler in Ried. Hun kunst is te zien in de parochiekerk van Sint-Petrus en Paulus en in het museum Innviertler Volkskundehaus. Ried kreeg in 1857 stadsrechten."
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
    '<span aria-hidden="true">›</span><span aria-current="page">Ried im Innkreis</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Ried im Innkreis',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 48.210052, longitude: 13.488682 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Ried im Innkreis', item: canonical }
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
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Ried im Innkreis</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="957" height="1815" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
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
