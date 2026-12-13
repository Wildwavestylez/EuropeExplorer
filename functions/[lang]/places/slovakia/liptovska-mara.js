import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/slovakia/liptovska-mara'
const DESTINATION_ID = 'sk-liptovska-mara'
const CENTER = { lat: '49.103', lon: '19.5', zoom: '12' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Liptovsk%C3%A1_Mara%2C_Liptov%2C_Slovensko.jpg/1280px-Liptovsk%C3%A1_Mara%2C_Liptov%2C_Slovensko.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Liptovsk%C3%A1_Mara,_Liptov,_Slovensko.jpg",
  "author": "Zelené lode",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
}
const COUNTRY = {
  cs: 'Slovensko', de: 'Slowakei', en: 'Slovakia',
  es: 'Eslovaquia', fr: 'Slovaquie', it: 'Slovacchia', nl: 'Slowakije'
}
const LANGS = {
  "cs": {
    "locale": "cs_SK",
    "name": "Liptovská Mara",
    "title": "Liptovská Mara – přehrada a Liptovské moře | Europe Explorer",
    "description": "Poznejte Liptovskou Maru, největší slovenskou vodní nádrž podle objemu, její horské panorama, vodní sporty i příběh zatopených obcí.",
    "kicker": "Liptovské moře pod štíty hor",
    "lead": "Rozlehlá hladina mezi Nízkými a Západními Tatrami je symbolem Liptova. Liptovská Mara nabízí výhledy, plavby i vodní sporty, ale také připomíná vesnice a historickou krajinu, které zůstaly pod její hladinou.",
    "support": "Prohlédněte si nádrž, hráz, zátoky i okolní liptovské obce na mapě Europe Exploreru.",
    "cta": "Prozkoumat Liptovskou Maru na mapě",
    "storyTitle": "Krajina, kterou změnila voda",
    "factLabel": "Věděli jste?",
    "fact": "Při výstavbě bylo zatopeno 13 obcí, z toho 12 zcela; z domovů odešlo 940 rodin.",
    "imageAlt": "Večerní hladina Liptovské Mary s odrazem oblohy a horským panoramatem.",
    "back": "Zpět na průvodce Slovenskem",
    "story": "Liptovská Mara je největší slovenskou vodní nádrží podle objemu zadržené vody. Vodní dílo vznikalo v letech 1965 až 1975 na řece Váh a jeho hlavními úkoly se staly ochrana před povodněmi a výroba elektřiny. Hladina o rozloze přibližně 22 kilometrů čtverečních však přinesla zásadní proměnu Liptovské kotliny: zatopila třináct obcí, z nichž dvanáct zmizelo úplně, a k novému domovu se muselo přesunout 940 rodin. Cenné části některých staveb byly zachráněny a přeneseny do Muzea liptovské vesnice v Pribylině. Dnes se technické dílo stalo také rekreačním centrem s plážemi, přístavem v Liptovském Trnovci, vyhlídkovými plavbami a možnostmi rybolovu i vodních sportů. Nad hladinou se otevírají pohledy na Nízké a Západní Tatry."
  },
  "de": {
    "locale": "de_SK",
    "name": "Stausee Liptovská Mara",
    "title": "Stausee Liptovská Mara – das Liptauer Meer | Europe Explorer",
    "description": "Entdecken Sie den Stausee Liptovská Mara in der Slowakei: Bergpanorama, Wassersport, Ausflugsfahrten und die Geschichte der überfluteten Dörfer.",
    "kicker": "Das Liptauer Meer vor der Kulisse der Berge",
    "lead": "Zwischen Niederen und Westlichen Tatra breitet sich eine weite Wasserfläche aus. Der Stausee Liptovská Mara lockt mit Ausblicken, Bootsfahrten und Wassersport – und bewahrt zugleich die Erinnerung an eine versunkene Kulturlandschaft.",
    "support": "Die Europe-Explorer-Karte zeigt den Stausee, den Damm, Buchten und die umliegenden Orte im Liptau.",
    "cta": "Stausee Liptovská Mara auf der Karte entdecken",
    "storyTitle": "Eine Landschaft, die das Wasser veränderte",
    "factLabel": "Schon gewusst?",
    "fact": "Beim Bau wurden 13 Dörfer überflutet, zwölf davon vollständig; 940 Familien mussten ihre Heimat verlassen.",
    "imageAlt": "Abendliche Wasserfläche des Stausees Liptovská Mara mit Bergpanorama und Spiegelungen.",
    "back": "Zurück zum Slowakei-Reiseführer",
    "story": "Liptovská Mara ist nach dem Wasservolumen der größte Stausee der Slowakei. Das Wasserbauwerk entstand zwischen 1965 und 1975 an der Waag, vor allem zum Hochwasserschutz und zur Stromerzeugung. Die rund 22 Quadratkilometer große Wasserfläche veränderte das Liptauer Becken: Dreizehn Dörfer wurden überflutet, zwölf vollständig, und 940 Familien mussten umgesiedelt werden. Wertvolle Bauteile historischer Gebäude rettete man und brachte sie in das Freilichtmuseum des Liptauer Dorfes in Pribylina. Heute ist der Stausee auch ein Erholungsgebiet. Strände, der Hafen in Liptovský Trnovec, Rundfahrten und Wassersport ziehen Besucher an. Über dem Wasser öffnen sich Blicke auf die Niedere und die Westliche Tatra. So erzählt Liptovská Mara von einem großen Eingriff in die Landschaft."
  },
  "en": {
    "locale": "en_SK",
    "name": "Liptovská Mara Reservoir",
    "title": "Liptovská Mara Reservoir – Slovakia’s Liptov Sea | Europe Explorer",
    "description": "Discover Liptovská Mara, Slovakia’s largest reservoir by stored volume, with mountain views, boat trips, watersports and the story of villages beneath its waters.",
    "kicker": "The Liptov Sea beneath the mountains",
    "lead": "A broad sheet of water lies between the Low and Western Tatras. Liptovská Mara is known for its views, boat trips and watersports, yet its calm surface also conceals the story of a landscape reshaped by a dam.",
    "support": "Explore the reservoir, dam, bays and surrounding Liptov villages on the Europe Explorer map.",
    "cta": "Explore Liptovská Mara on the map",
    "storyTitle": "A landscape transformed by water",
    "factLabel": "Did you know?",
    "fact": "The project flooded 13 villages, 12 of them completely, and displaced 940 families.",
    "imageAlt": "Evening light reflected across Liptovská Mara, with a mountain panorama on the horizon.",
    "back": "Back to the Slovakia guide",
    "story": "Liptovská Mara is Slovakia’s largest reservoir by stored water volume. Built on the Váh between 1965 and 1975, it was designed for flood protection and electricity generation. Its 22-square-kilometre surface transformed the Liptov Basin: thirteen villages were flooded, twelve entirely, and 940 families had to leave. Valuable architectural elements were rescued and transferred to the Museum of the Liptov Village at Pribylina. Today, the reservoir is also a place for recreation. Beaches, the harbour at Liptovský Trnovec, cruises, fishing and watersports draw visitors. The open water creates views towards the Low and Western Tatras. Liptovská Mara tells two stories: an engineering project that changed an inhabited landscape, and a lakeside destination that is now part of Liptov’s identity."
  },
  "es": {
    "locale": "es_SK",
    "name": "Embalse de Liptovská Mara",
    "title": "Embalse de Liptovská Mara – el mar de Liptov | Europe Explorer",
    "description": "Descubre Liptovská Mara, el mayor embalse de Eslovaquia por volumen, con paisajes de montaña, paseos en barco, deportes acuáticos y la historia de los pueblos inundados.",
    "kicker": "El mar de Liptov al pie de las montañas",
    "lead": "Una extensa lámina de agua se abre entre los Bajos y los Altos Tatras occidentales. Liptovská Mara invita a disfrutar de sus vistas, paseos en barco y deportes acuáticos, pero también guarda la memoria de un territorio transformado por una presa.",
    "support": "El mapa de Europe Explorer muestra el embalse, la presa, las bahías y los pueblos del entorno de Liptov.",
    "cta": "Explorar Liptovská Mara en el mapa",
    "storyTitle": "Un paisaje transformado por el agua",
    "factLabel": "¿Sabías que…?",
    "fact": "La construcción inundó 13 pueblos, doce por completo, y obligó a trasladarse a 940 familias.",
    "imageAlt": "Luz del atardecer reflejada en el embalse de Liptovská Mara, con montañas en el horizonte.",
    "back": "Volver a la guía de Eslovaquia",
    "story": "Liptovská Mara es el mayor embalse de Eslovaquia por volumen de agua. Construido en el río Váh entre 1965 y 1975, se destinó a reducir las inundaciones y producir electricidad. Su superficie de 22 km² transformó Liptov: trece pueblos quedaron anegados, doce por completo, y 940 familias tuvieron que marcharse. Algunos elementos arquitectónicos valiosos se salvaron y trasladaron al Museo de la Aldea de Liptov, en Pribylina. Hoy el embalse es también un lugar de ocio. Sus playas, el puerto de Liptovský Trnovec, los paseos en barco, la pesca y los deportes acuáticos atraen visitantes. La lámina de agua ofrece vistas hacia los Bajos y los Tatras Occidentales. Liptovská Mara reúne la memoria de una transformación territorial y la vida de un destino recreativo ligado a la identidad de Liptov."
  },
  "fr": {
    "locale": "fr_SK",
    "name": "Réservoir de Liptovská Mara",
    "title": "Réservoir de Liptovská Mara – la mer du Liptov | Europe Explorer",
    "description": "Découvrez le réservoir de Liptovská Mara, le plus grand de Slovaquie par son volume, ses panoramas montagneux, ses excursions en bateau et l’histoire des villages engloutis.",
    "kicker": "La mer du Liptov au pied des montagnes",
    "lead": "Entre les Basses Tatras et les Tatras occidentales s’étend une vaste étendue d’eau. Liptovská Mara attire pour ses panoramas, ses promenades en bateau et les sports nautiques, tout en gardant la mémoire d’un territoire transformé par un barrage.",
    "support": "La carte Europe Explorer présente le réservoir, le barrage, les baies et les villages alentour du Liptov.",
    "cta": "Explorer Liptovská Mara sur la carte",
    "storyTitle": "Un paysage transformé par l’eau",
    "factLabel": "Le saviez-vous ?",
    "fact": "La mise en eau a submergé 13 villages, dont 12 entièrement, et déplacé 940 familles.",
    "imageAlt": "Lumière du soir se reflétant sur le réservoir de Liptovská Mara, avec les montagnes à l’horizon.",
    "back": "Retour au guide de la Slovaquie",
    "story": "Liptovská Mara est le plus grand réservoir de Slovaquie par le volume d’eau retenu. Construit sur le Váh entre 1965 et 1975, il sert à limiter les crues et à produire de l’électricité. Sa surface d’environ 22 kilomètres carrés a transformé le bassin du Liptov : treize villages ont été submergés, dont douze entièrement, et 940 familles ont dû partir. Des éléments architecturaux précieux ont été sauvés et transférés au musée du village du Liptov, à Pribylina. Aujourd’hui, le réservoir est aussi un lieu de loisirs. Plages, port de Liptovský Trnovec, croisières, pêche et sports nautiques animent ses rives. L’étendue d’eau ouvre des vues sur les Basses Tatras et les Tatras occidentales. Liptovská Mara associe le souvenir d’une transformation majeure à une destination emblématique du Liptov."
  },
  "it": {
    "locale": "it_SK",
    "name": "Bacino di Liptovská Mara",
    "title": "Bacino di Liptovská Mara – il mare del Liptov | Europe Explorer",
    "description": "Scopri Liptovská Mara, il più grande bacino slovacco per volume d’acqua, tra panorami montani, gite in barca, sport acquatici e la storia dei villaggi sommersi.",
    "kicker": "Il mare del Liptov ai piedi delle montagne",
    "lead": "Tra i Bassi Tatra e i Tatra Occidentali si apre una vasta distesa d’acqua. Liptovská Mara offre panorami, escursioni in barca e sport acquatici, ma conserva anche la memoria di un paesaggio trasformato dalla diga.",
    "support": "La mappa Europe Explorer mostra il bacino, la diga, le baie e i villaggi del Liptov circostante.",
    "cta": "Esplora Liptovská Mara sulla mappa",
    "storyTitle": "Un paesaggio trasformato dall’acqua",
    "factLabel": "Lo sapevi?",
    "fact": "La costruzione sommerse 13 villaggi, dodici completamente, e costrinse 940 famiglie a trasferirsi.",
    "imageAlt": "La luce serale si riflette sulle acque di Liptovská Mara, con le montagne all’orizzonte.",
    "back": "Torna alla guida della Slovacchia",
    "story": "Liptovská Mara è il più grande bacino artificiale della Slovacchia per volume d’acqua. Costruita sul Váh tra il 1965 e il 1975, serve a ridurre le alluvioni e a produrre energia. La superficie di circa 22 chilometri quadrati trasformò la conca del Liptov: tredici villaggi furono sommersi, dodici interamente, e 940 famiglie dovettero trasferirsi. Alcuni elementi architettonici di valore furono salvati e portati al Museo del villaggio del Liptov a Pribylina. Oggi il bacino è anche una meta ricreativa. Spiagge, il porto di Liptovský Trnovec, crociere, pesca e sport acquatici animano le rive. La distesa d’acqua apre vedute sui Bassi Tatra e sui Tatra Occidentali. Liptovská Mara racconta una grande trasformazione del territorio e la nascita di un luogo di svago legato all’identità del Liptov."
  },
  "nl": {
    "locale": "nl_SK",
    "name": "Stuwmeer Liptovská Mara",
    "title": "Stuwmeer Liptovská Mara – de Liptovzee tussen de bergen | Europe Explorer",
    "description": "Ontdek Liptovská Mara, het grootste stuwmeer van Slowakije naar watervolume, met bergpanorama’s, boottochten, watersport en het verhaal van verdronken dorpen.",
    "kicker": "De Liptovzee aan de voet van de bergen",
    "lead": "Tussen de Lage Tatra en de Westelijke Tatra ligt een uitgestrekte waterwereld. Liptovská Mara lokt met vergezichten, boottochten en watersport, maar bewaart ook de herinnering aan een landschap dat door een stuwdam veranderde.",
    "support": "De Europe Explorer-kaart toont het stuwmeer, de dam, baaien en omliggende dorpen in Liptov.",
    "cta": "Ontdek Liptovská Mara op de kaart",
    "storyTitle": "Een landschap veranderd door water",
    "factLabel": "Wist je dat?",
    "fact": "Bij de aanleg verdwenen 13 dorpen onder water, twaalf volledig, en moesten 940 gezinnen verhuizen.",
    "imageAlt": "Avondlicht weerspiegelt op het water van Liptovská Mara, met bergen aan de horizon.",
    "back": "Terug naar de gids voor Slowakije",
    "story": "Liptovská Mara is het grootste stuwmeer van Slowakije naar watervolume. Het werd tussen 1965 en 1975 aan de Váh gebouwd om overstromingen te beperken en elektriciteit op te wekken. Het wateroppervlak van ongeveer 22 vierkante kilometer veranderde Liptov: dertien dorpen kwamen onder water te staan, twaalf volledig, en 940 gezinnen moesten verhuizen. Waardevolle bouwdelen werden gered en overgebracht naar het Museum van het Liptov-dorp in Pribylina. Tegenwoordig is het stuwmeer ook een recreatiegebied. Stranden, de haven van Liptovský Trnovec, rondvaarten, vissen en watersport trekken bezoekers. Over het water zijn de Lage en Westelijke Tatra zichtbaar. Liptovská Mara vertelt het verhaal van een landschapsverandering en van een bestemming die deel is geworden van de identiteit van Liptov."
  }
};


function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character])
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({
    view: 'map', country: 'SK', lat: CENTER.lat, lon: CENTER.lon,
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
  const region = null
  const regionName = 'Liptovský Mikuláš District, Žilina Region'
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">'
  ).join('\n')
  const languageLinks = SUPPORTED.map(code =>
    '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
    (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>'
  ).join('')
  const breadcrumbHtml = '<nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/slovakia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(t.name) + '</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BodyOfWater',
      name: t.name,
      alternateName: ['Vodná nádrž Liptovská Mara', 'Liptovská Mara Reservoir', 'Liptauer Stausee', 'Liptov Sea'],
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 49.103, longitude: 19.5 },
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Liptovský Mikuláš District, Žilina Region, Slovakia' }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/slovakia' },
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
<main><section class="hero">${breadcrumbHtml}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(t.name)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="720" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${await destinationDiscoveryHtml(lang, DESTINATION_ID)}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${region?.route || '/places/slovakia'}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
