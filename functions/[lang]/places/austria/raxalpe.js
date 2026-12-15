import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/raxalpe'
const DESTINATION_ID = 'at-raxalpe'
const CENTER = { lat: '47.717083', lon: '15.778416', zoom: '12' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/8/8b/Raxalpe_01.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Raxalpe_01.JPG',
  author: 'Iswoar',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
  width: 6000,
  height: 4000
}
const COUNTRY = {
  cs: 'Rakousko', de: 'Österreich', en: 'Austria',
  es: 'Austria', fr: 'Autriche', it: 'Austria', nl: 'Oostenrijk'
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char])
}
const LANGS = {
  "cs": {
    "name": "Raxalpe",
    "locale": "cs_AT",
    "title": "Raxalpe – vápencový masiv, horská plošina a první rakouská lanovka | Europe Explorer",
    "description": "Poznejte Raxalpe, vápencový masiv na hranici Dolního Rakouska a Štýrska s horskou plošinou, vrcholem Heukuppe a historickou lanovkou z roku 1926.",
    "kicker": "Vápencový svět nad údolím Schwarzy",
    "lead": "Raxalpe spojuje vysokohorskou krajinu na hranici dvou spolkových zemí s příběhem lanovky, která v roce 1926 změnila přístup do hor.",
    "support": "Mapa Europe Exploreru ukazuje horní stanici lanovky, horskou plošinu a okolní trasy i chaty.",
    "cta": "Prozkoumat Raxalpe na mapě",
    "storyTitle": "Lanovka, která otevřela cestu na náhorní plošinu",
    "factLabel": "Věděli jste?",
    "fact": "Heukuppe je s výškou 2 007 metrů nejvyšším bodem masivu Rax.",
    "imageAlt": "Vápencový masiv Raxalpe s horskou plošinou a skalnatými svahy",
    "back": "Zpět na Rakousko",
    "story": "Raxalpe tvoří výrazný vápencový masiv na pomezí Dolního Rakouska a Štýrska. Jeho nejvyšším bodem je Heukuppe ve výšce 2 007 metrů, zatímco známá náhorní plošina nabízí horské louky, skalní hrany a daleké výhledy. Dlouho sem mířili pěší turisté a horolezci náročnými výstupy z údolí. Zásadní změnu přinesla lanovka z Hirschwangu, otevřená 9. června 1926 jako první osobní visutá lanová dráha v Rakousku. Horní stanice leží přibližně v 1 547 metrech a otevírá přístup k síti tras i horským chatám. K oblíbeným cílům patří Ottohaus, vyhlídka Höllentalaussicht a další zastavení na plošině. Rax tak spojuje ranou historii alpské dopravy s krajinou, kterou je třeba poznávat s respektem k počasí i křehké přírodě."
  },
  "de": {
    "name": "Raxalpe",
    "locale": "de_AT",
    "title": "Raxalpe – Kalkplateau und Pioniergeschichte der Seilbahn | Europe Explorer",
    "description": "Entdecken Sie die Raxalpe mit ihrem Kalkhochplateau, der 2.007 Meter hohen Heukuppe und Österreichs erster Personen-Seilschwebebahn von 1926.",
    "kicker": "Ein Kalkplateau über den Tälern",
    "lead": "Die Rax verbindet eine hochalpine Landschaft an der Grenze zweier Bundesländer mit der Geschichte einer Seilbahn, die 1926 den Bergzugang veränderte.",
    "support": "Die Europe-Explorer-Karte zeigt die Bergstation, das Hochplateau sowie Wege und Schutzhütten in der Umgebung.",
    "cta": "Die Raxalpe auf der Karte entdecken",
    "storyTitle": "Eine Seilbahn verändert den Zugang zum Hochplateau",
    "factLabel": "Schon gewusst?",
    "fact": "Die Heukuppe ist mit 2.007 Metern der höchste Punkt des Raxmassivs.",
    "imageAlt": "Das Kalkmassiv der Raxalpe mit Hochplateau und felsigen Hängen",
    "back": "Zurück nach Österreich",
    "story": "Die Raxalpe ist ein markanter Kalkstock an der Grenze zwischen Niederösterreich und der Steiermark. Ihr höchster Punkt ist die Heukuppe auf 2.007 Metern; das bekannte Hochplateau prägen Almflächen, schroffe Felskanten und weite Ausblicke. Lange erreichten Wanderer und Bergsteiger die Höhe nur über anspruchsvolle Wege aus den Tälern. Eine neue Epoche begann mit der Seilbahn von Hirschwang, die am 9. Juni 1926 als erste Personen-Seilschwebebahn Österreichs eröffnet wurde. Ihre Bergstation liegt auf rund 1.547 Metern und erschließt ein Netz von Wanderwegen und Schutzhütten. Zu den beliebten Zielen zählen das Ottohaus, die Höllentalaussicht und weitere Plätze auf dem Plateau. Die Rax vereint alpine Technikgeschichte und empfindliche Bergnatur."
  },
  "en": {
    "name": "Rax Alps",
    "locale": "en_AT",
    "title": "Rax Alps – limestone plateau and Austria’s first passenger cableway | Europe Explorer",
    "description": "Explore the Rax Alps, a limestone massif with the 2,007-metre Heukuppe summit, a broad plateau and Austria’s pioneering 1926 cable car.",
    "kicker": "A limestone world above the valleys",
    "lead": "The Rax combines a high Alpine landscape on the border of two Austrian states with the story of a cableway that transformed access to the mountains in 1926.",
    "support": "The Europe Explorer map brings together the cable car’s mountain station, the plateau, nearby trails and mountain huts.",
    "cta": "Explore the Rax Alps on the map",
    "storyTitle": "The cableway that opened the plateau",
    "factLabel": "Did you know?",
    "fact": "At 2,007 metres, Heukuppe is the highest point of the Rax massif.",
    "imageAlt": "The limestone Rax massif with its high plateau and rocky slopes",
    "back": "Back to Austria",
    "story": "The Rax Alps form a distinctive limestone massif on the border of Lower Austria and Styria. Their highest point is Heukuppe at 2,007 metres, while the celebrated plateau is known for alpine meadows, rocky edges and far-reaching views. For generations, hikers and climbers reached the high ground on demanding routes from the valleys. A new chapter began when the cable car from Hirschwang opened on 9 June 1926 as Austria’s first passenger aerial cableway. Its mountain station stands at about 1,547 metres and gives access to a network of trails and mountain huts. Popular destinations include the Ottohaus, the Höllentalaussicht viewpoint and other stops across the plateau. The Rax links Alpine transport history with a fragile mountain landscape."
  },
  "es": {
    "name": "Macizo del Rax",
    "locale": "es_AT",
    "title": "Macizo del Rax – meseta alpina y primer teleférico de Austria | Europe Explorer",
    "description": "Descubre el macizo del Rax, con la cima Heukuppe de 2.007 metros, una amplia meseta alpina y el histórico teleférico inaugurado en 1926.",
    "kicker": "Un mundo de caliza sobre los valles",
    "lead": "El Rax combina un paisaje de alta montaña entre dos estados austríacos con la historia de un teleférico que transformó el acceso a las cumbres en 1926.",
    "support": "El mapa de Europe Explorer reúne la estación superior, la meseta y los senderos y refugios de los alrededores.",
    "cta": "Explorar el Rax en el mapa",
    "storyTitle": "El teleférico que abrió el acceso a la meseta",
    "factLabel": "¿Sabías que…?",
    "fact": "Con 2.007 metros, Heukuppe es el punto más alto del macizo del Rax.",
    "imageAlt": "El macizo calcáreo del Rax con su meseta y laderas rocosas",
    "back": "Volver a Austria",
    "story": "Los Alpes de Rax forman un macizo calcáreo característico en la frontera entre Baja Austria y Estiria. Su punto más alto es Heukuppe, con 2.007 metros, mientras que la conocida meseta reúne praderas alpinas, crestas rocosas y amplias panorámicas. Durante generaciones, excursionistas y alpinistas alcanzaron las alturas por senderos exigentes desde los valles. Una nueva etapa comenzó con el teleférico de Hirschwang, inaugurado el 9 de junio de 1926 como el primer teleférico aéreo de pasajeros de Austria. Su estación superior se encuentra a unos 1.547 metros y da acceso a rutas y refugios de montaña. Entre los destinos populares figuran el refugio Ottohaus y el mirador Höllentalaussicht. Rax une historia del transporte alpino y naturaleza de alta montaña."
  },
  "fr": {
    "name": "Massif du Rax",
    "locale": "fr_AT",
    "title": "Massif du Rax – plateau alpin et premier téléphérique d’Autriche | Europe Explorer",
    "description": "Découvrez le massif du Rax, son sommet Heukuppe à 2 007 mètres, son vaste plateau et le téléphérique historique inauguré en 1926.",
    "kicker": "Un monde calcaire au-dessus des vallées",
    "lead": "Le Rax associe un paysage de haute montagne à la frontière de deux Länder autrichiens à l’histoire d’un téléphérique qui transforma l’accès aux sommets en 1926.",
    "support": "La carte Europe Explorer situe la station supérieure, le plateau, les sentiers et les refuges voisins.",
    "cta": "Explorer le massif du Rax sur la carte",
    "storyTitle": "Le téléphérique qui ouvrit l’accès au plateau",
    "factLabel": "Le saviez-vous ?",
    "fact": "Avec 2 007 mètres, la Heukuppe est le point culminant du massif du Rax.",
    "imageAlt": "Le massif calcaire du Rax, son plateau et ses pentes rocheuses",
    "back": "Retour en Autriche",
    "story": "Le massif du Rax est un ensemble calcaire remarquable à la frontière entre la Basse-Autriche et la Styrie. Son point culminant, la Heukuppe, atteint 2 007 mètres ; le vaste plateau est connu pour ses alpages, ses arêtes rocheuses et ses panoramas. Pendant longtemps, randonneurs et alpinistes ne pouvaient gagner ces hauteurs que par des sentiers exigeants depuis les vallées. Une nouvelle époque commence avec le téléphérique de Hirschwang, inauguré le 9 juin 1926 comme première remontée aérienne pour voyageurs d’Autriche. Sa station supérieure se trouve vers 1 547 mètres et donne accès à un réseau de chemins et de refuges. Parmi les étapes appréciées figurent l’Ottohaus et le belvédère Höllentalaussicht. Le Rax unit histoire des transports alpins et nature de haute montagne."
  },
  "it": {
    "name": "Massiccio del Rax",
    "locale": "it_AT",
    "title": "Massiccio del Rax – altopiano alpino e prima funivia per passeggeri in Austria | Europe Explorer",
    "description": "Scopri il massiccio del Rax, la vetta Heukuppe a 2.007 metri, l’ampio altopiano e la storica funivia inaugurata nel 1926.",
    "kicker": "Un mondo calcareo sopra le valli",
    "lead": "Il Rax unisce un paesaggio d’alta montagna al confine tra due Länder austriaci alla storia di una funivia che cambiò l’accesso alle vette nel 1926.",
    "support": "La mappa Europe Explorer mostra la stazione a monte, l’altopiano, i sentieri e i rifugi vicini.",
    "cta": "Esplora il massiccio del Rax sulla mappa",
    "storyTitle": "La funivia che aprì la strada all’altopiano",
    "factLabel": "Lo sapevi?",
    "fact": "Con 2.007 metri, la Heukuppe è la cima più alta del massiccio del Rax.",
    "imageAlt": "Il massiccio calcareo del Rax con l’altopiano e i pendii rocciosi",
    "back": "Torna all’Austria",
    "story": "Il massiccio del Rax è un’imponente formazione calcarea al confine tra la Bassa Austria e la Stiria. La sua cima più alta è la Heukuppe, a 2.007 metri; il celebre altopiano è caratterizzato da pascoli alpini, pareti rocciose e ampi panorami. Per generazioni escursionisti e alpinisti hanno raggiunto queste quote lungo impegnativi sentieri che risalgono le valli. Una nuova fase iniziò con la funivia da Hirschwang, inaugurata il 9 giugno 1926 come prima funivia aerea per passeggeri in Austria. La stazione a monte si trova a circa 1.547 metri e apre l’accesso a percorsi e rifugi. Tra le mete più amate figurano l’Ottohaus e il punto panoramico Höllentalaussicht. Il Rax unisce storia dei trasporti alpini e natura d’alta montagna."
  },
  "nl": {
    "name": "Raxmassief",
    "locale": "nl_AT",
    "title": "Raxmassief – Alpenplateau en de eerste passagierskabelbaan van Oostenrijk | Europe Explorer",
    "description": "Ontdek het Raxmassief met de 2.007 meter hoge Heukuppe, het uitgestrekte Alpenplateau en de historische kabelbaan uit 1926.",
    "kicker": "Een kalkstenen wereld boven de dalen",
    "lead": "De Rax verbindt een hoogalpien landschap op de grens van twee Oostenrijkse deelstaten met het verhaal van een kabelbaan die in 1926 de bergtoegang veranderde.",
    "support": "De kaart van Europe Explorer toont het bergstation, het plateau en de wandelpaden en berghutten in de omgeving.",
    "cta": "Ontdek het Raxmassief op de kaart",
    "storyTitle": "De kabelbaan die het plateau bereikbaar maakte",
    "factLabel": "Wist je dat?",
    "fact": "Met 2.007 meter is de Heukuppe het hoogste punt van het Raxmassief.",
    "imageAlt": "Het kalkstenen Raxmassief met het hoogplateau en de rotsachtige hellingen",
    "back": "Terug naar Oostenrijk",
    "story": "Het Raxmassief is een markant kalksteenmassief op de grens van Neder-Oostenrijk en Stiermarken. Het hoogste punt is de Heukuppe op 2.007 meter; het bekende hoogplateau wordt gekenmerkt door alpenweiden, rotsranden en weidse uitzichten. Generaties wandelaars en bergbeklimmers bereikten de hoogte via veeleisende paden vanuit de dalen. Een nieuw tijdperk begon met de kabelbaan vanuit Hirschwang, die op 9 juni 1926 werd geopend als de eerste personenluchtkabelbaan van Oostenrijk. Het bergstation ligt op ongeveer 1.547 meter en geeft toegang tot wandelroutes en berghutten. Populaire bestemmingen zijn het Ottohaus en het uitzichtpunt Höllentalaussicht. De Rax verbindt vroege bergtechniek met kwetsbare natuur op hoogte."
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
  const breadcrumbHtml = '<nav class="crumb" aria-label="Breadcrumb">' +
    '<a href="/' + lang + '/places/austria">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(t.name) + '</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Landform',
      name: 'Raxalpe',
      alternateName: ['Rax', 'Rax Alps', 'Rax-Schneeberg Group'],
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 47.717083, longitude: 15.778416 },
      containedInPlace: { '@type': 'Mountain', name: 'Northern Limestone Alps' }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/austria' },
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
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="6000" height="4000" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${await destinationDiscoveryHtml(lang, DESTINATION_ID)}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/austria">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
