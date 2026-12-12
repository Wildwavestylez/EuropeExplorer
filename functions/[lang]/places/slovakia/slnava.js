import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/slovakia/slnava'
const DESTINATION_ID = 'sk-slnava'
const CENTER = { lat: '48.55322713', lon: '17.82585001', zoom: '13' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Slnava_Piestany.jpg/1280px-Slnava_Piestany.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Slnava_Piestany.jpg',
  author: 'Szombat78',
  license: 'CC0 1.0',
  licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/'
}
const COUNTRY = {
  cs: 'Slovensko', de: 'Slowakei', en: 'Slovakia',
  es: 'Eslovaquia', fr: 'Slovaquie', it: 'Slovacchia', nl: 'Slowakije'
}
const LANGS = {
  "cs": {
    "locale": "cs_SK",
    "name": "Sĺňava",
    "title": "Sĺňava – vodní krajina, ostrov Čajka a ptačí ráj | Europe Explorer",
    "description": "Poznejte Sĺňavu u Piešťan: vodní nádrž na Váhu, chráněný ostrov Čajka, ptactvo, cyklotrasu i vodní sporty.",
    "kicker": "Vodní hladina, která se stala útočištěm ptactva",
    "lead": "Sĺňava spojuje širokou hladinu Váhu, technické dědictví vodního díla Drahovce–Madunice a chráněný ptačí ostrov Čajka. Kolem vody vede oblíbená trasa pro pěší i cyklisty.",
    "support": "Mapa Europe Exploreru vám ukáže nádrž, hráze, zátoky i okolní Piešťany a místa pro výlety.",
    "cta": "Prozkoumat Sĺňavu na mapě",
    "storyTitle": "Od technické nádrže k cennému ptačímu území",
    "factLabel": "Věděli jste?",
    "fact": "Ostrov Čajka vznikl roku 1976, má rozlohu 2,8 hektaru a hnízdí na něm přibližně 20 druhů ptáků.",
    "imageAlt": "Vodní nádrž Sĺňava u Piešťan, pohled z jižní strany",
    "back": "Zpět na průvodce Slovenskem",
    "story": "Sĺňava vznikla na Váhu na konci padesátých let jako zásobní nádrž vodní elektrárny Madunice. Hráz a vodní dílo Drahovce–Madunice proměnily říční nivu jihovýchodně od Piešťan v rozsáhlou vodní krajinu. Nádrž o rozloze přibližně 430 hektarů však brzy získala i ekologický význam: údolí Váhu leží na důležité tahové trase vodních ptáků. Roku 1976 vznikl uprostřed hladiny umělý štěrkový ostrov Čajka, který se stal hnízdištěm racků, rybáků a dalších druhů. Sĺňava byla roku 1980 vyhlášena chráněným územím a dnes patří do soustavy Natura 2000. Ostrov i citlivá hnízdiště zůstávají veřejnosti nepřístupné; ptáky lze pozorovat z přístupných břehů nebo z výletní lodi. Kolem nádrže vede přibližně dvanáctikilometrová trasa pro pěší a cyklisty. Zátoky u Piešťan a Ratnoviec lákají k vodním sportům."
  },
  "de": {
    "locale": "de_SK",
    "name": "Stausee Sĺňava",
    "title": "Stausee Sĺňava – Vogelinsel und Wasserlandschaft bei Piešťany | Europe Explorer",
    "description": "Entdecken Sie den Stausee Sĺňava bei Piešťany mit der Vogelinsel Čajka, geschützten Ufern, Radweg und Wassersport.",
    "kicker": "Ein Stausee wird zum Rückzugsort für Wasservögel",
    "lead": "Sĺňava verbindet die weite Wasserfläche der Waag mit dem Wasserbauwerk Drahovce–Madunice und der geschützten Vogelinsel Čajka. Ein Uferweg lädt zum Wandern und Radfahren ein.",
    "support": "Die Europe-Explorer-Karte zeigt den Stausee, Dämme, Buchten und die Umgebung von Piešťany.",
    "cta": "Stausee Sĺňava auf der Karte entdecken",
    "storyTitle": "Vom technischen Speicher zum wertvollen Vogelgebiet",
    "factLabel": "Schon gewusst?",
    "fact": "Die Insel Čajka entstand 1976, ist 2,8 Hektar groß und bietet rund 20 Vogelarten Brutplätze.",
    "imageAlt": "Stausee Sĺňava bei Piešťany, Blick von Süden",
    "back": "Zurück zum Slowakei-Reiseführer",
    "story": "Der Stausee Sĺňava entstand Ende der 1950er-Jahre an der Waag als Speicherbecken für das Kraftwerk Madunice. Das Wasserbauwerk Drahovce–Madunice verwandelte die Flussaue südöstlich von Piešťany in eine weite Wasserlandschaft. Das rund 430 Hektar große Becken ist auch ökologisch bedeutend: Das Waagtal dient Wasservögeln als Zugroute. 1976 wurde mitten im See die künstliche Kiesinsel Čajka angelegt. Sie bietet Möwen, Seeschwalben und anderen Arten Brutplätze. Sĺňava steht seit 1980 unter Schutz und gehört zum Natura-2000-Netz. Die Insel und empfindliche Brutgebiete sind gesperrt; Vögel lassen sich von zugänglichen Uferwegen oder vom Ausflugsschiff beobachten. Ein rund zwölf Kilometer langer Weg verläuft auf dem Damm und eignet sich für Spaziergänge und Radtouren."
  },
  "en": {
    "locale": "en_SK",
    "name": "Sĺňava Reservoir",
    "title": "Sĺňava Reservoir – Bird Island and waterside nature near Piešťany | Europe Explorer",
    "description": "Discover Sĺňava Reservoir near Piešťany, with Bird Island Čajka, protected habitats, a lakeside route and watersports.",
    "kicker": "A reservoir that became a refuge for waterbirds",
    "lead": "Sĺňava brings together the broad waters of the Váh, the Drahovce–Madunice waterworks and the protected Bird Island Čajka. A waterside route invites walkers and cyclists.",
    "support": "The Europe Explorer map shows the reservoir, embankments, bays and nearby Piešťany.",
    "cta": "Explore Sĺňava on the map",
    "storyTitle": "From working reservoir to a haven for birds",
    "factLabel": "Did you know?",
    "fact": "Bird Island Čajka was created in 1976; it covers 2.8 hectares and hosts around 20 nesting bird species.",
    "imageAlt": "Sĺňava Reservoir near Piešťany, viewed from the south",
    "back": "Back to the Slovakia guide",
    "story": "Sĺňava was created on the Váh in the late 1950s as a storage reservoir for the Madunice power station. The Drahovce–Madunice waterworks transformed the floodplain southeast of Piešťany into a broad waterside landscape. Covering about 430 hectares, the reservoir is also ecologically important: the Váh valley is a major migration route for waterbirds. In 1976, an artificial gravel island called Čajka was built in the lake. It became a nesting site for gulls, terns and other species. Sĺňava has been protected since 1980 and is part of the Natura 2000 network. The island and sensitive nesting areas are closed to visitors, but birds can be watched from accessible shores or on sightseeing cruises. A twelve-kilometre path follows the embankment for walkers and cyclists."
  },
  "es": {
    "locale": "es_SK",
    "name": "Embalse de Sĺňava",
    "title": "Embalse de Sĺňava – isla de las aves y naturaleza junto a Piešťany | Europe Explorer",
    "description": "Descubre el embalse de Sĺňava cerca de Piešťany, la isla protegida Čajka, sus aves, rutas junto al agua y deportes náuticos.",
    "kicker": "Un embalse convertido en refugio para las aves acuáticas",
    "lead": "Sĺňava reúne las aguas del Váh, la obra hidráulica de Drahovce–Madunice y la protegida isla de las aves Čajka. Un recorrido junto al agua invita a caminar y pedalear.",
    "support": "El mapa de Europe Explorer muestra el embalse, los diques, las bahías y la cercana Piešťany.",
    "cta": "Explorar Sĺňava en el mapa",
    "storyTitle": "De reserva técnica a valioso refugio de aves",
    "factLabel": "¿Sabías que…?",
    "fact": "La isla Čajka se creó en 1976, ocupa 2,8 hectáreas y alberga la nidificación de unas 20 especies de aves.",
    "imageAlt": "Embalse de Sĺňava cerca de Piešťany, visto desde el sur",
    "back": "Volver a la guía de Eslovaquia",
    "story": "Sĺňava nació en el Váh a finales de los años cincuenta como embalse para la central hidroeléctrica de Madunice. El sistema de Drahovce–Madunice transformó la llanura fluvial al sureste de Piešťany en un paisaje de agua. Con unas 430 hectáreas, el embalse adquirió también importancia ecológica: el valle del Váh es una ruta migratoria clave para las aves acuáticas. En 1976 se construyó la isla artificial de grava Čajka, lugar de nidificación para gaviotas, charranes y otras especies. Sĺňava está protegida desde 1980 y forma parte de la red Natura 2000. La isla y los hábitats sensibles están cerrados al público, pero las aves pueden observarse desde las orillas accesibles o en barco. Un sendero de unos doce kilómetros recorre el dique y permite pasear o ir en bicicleta."
  },
  "fr": {
    "locale": "fr_SK",
    "name": "Réservoir de Sĺňava",
    "title": "Réservoir de Sĺňava – île aux oiseaux et nature près de Piešťany | Europe Explorer",
    "description": "Découvrez le réservoir de Sĺňava près de Piešťany, l’île protégée de Čajka, ses oiseaux et ses itinéraires au bord de l’eau.",
    "kicker": "Une retenue devenue refuge pour les oiseaux d’eau",
    "lead": "Sĺňava associe les eaux du Váh, l’aménagement de Drahovce–Madunice et l’île protégée de Čajka. Un itinéraire au bord du lac invite à la marche et au vélo.",
    "support": "La carte Europe Explorer montre le réservoir, les digues, les baies et les environs de Piešťany.",
    "cta": "Explorer Sĺňava sur la carte",
    "storyTitle": "D’une réserve technique à un refuge ornithologique",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’île Čajka a été créée en 1976 ; elle couvre 2,8 hectares et accueille environ 20 espèces d’oiseaux nicheurs.",
    "imageAlt": "Réservoir de Sĺňava près de Piešťany, vu du sud",
    "back": "Retour au guide de la Slovaquie",
    "story": "Le réservoir de Sĺňava a été créé sur le Váh à la fin des années 1950 pour alimenter la centrale de Madunice. L’aménagement de Drahovce–Madunice a transformé la plaine au sud-est de Piešťany en un paysage lacustre. Cette retenue de 430 ha est aussi importante pour la nature : la vallée du Váh est un couloir migratoire pour les oiseaux d’eau. En 1976, un îlot artificiel de graviers nommé Čajka a été aménagé au milieu du lac. Il accueille la nidification de mouettes, de sternes et d’autres espèces. Sĺňava est protégée depuis 1980 et fait partie du réseau Natura 2000. L’île et les zones sensibles sont interdites d’accès, mais les oiseaux s’observent depuis les rives accessibles ou en bateau. Un itinéraire d’environ douze kilomètres longe la retenue pour les promeneurs et cyclistes."
  },
  "it": {
    "locale": "it_SK",
    "name": "Bacino di Sĺňava",
    "title": "Bacino di Sĺňava – isola degli uccelli e natura vicino a Piešťany | Europe Explorer",
    "description": "Scopri il bacino di Sĺňava vicino a Piešťany, l’isola protetta Čajka, gli uccelli e i percorsi lungo l’acqua.",
    "kicker": "Un bacino artificiale diventato rifugio per gli uccelli acquatici",
    "lead": "Sĺňava unisce le acque del Váh, il sistema idraulico di Drahovce–Madunice e l’isola protetta Čajka. Un percorso lungo le rive invita a camminare e pedalare.",
    "support": "La mappa Europe Explorer mostra il bacino, gli argini, le baie e la vicina Piešťany.",
    "cta": "Esplora Sĺňava sulla mappa",
    "storyTitle": "Da riserva tecnica a prezioso habitat per gli uccelli",
    "factLabel": "Lo sapevi?",
    "fact": "L’isola Čajka fu creata nel 1976, misura 2,8 ettari ed è luogo di nidificazione per circa 20 specie di uccelli.",
    "imageAlt": "Bacino di Sĺňava vicino a Piešťany, visto da sud",
    "back": "Torna alla guida della Slovacchia",
    "story": "Sĺňava nacque sul Váh alla fine degli anni Cinquanta come bacino per la centrale idroelettrica di Madunice. Il sistema di Drahovce–Madunice trasformò la pianura fluviale a sud-est di Piešťany in un paesaggio d’acqua. Il bacino, di circa 430 ettari, acquisì anche importanza ecologica: la valle del Váh è una rotta migratoria per gli uccelli acquatici. Nel 1976 fu costruita al centro del lago l’isola artificiale di ghiaia Čajka, divenuta sito di nidificazione per gabbiani, sterne e altre specie. Sĺňava è protetta dal 1980 e fa parte della rete Natura 2000. L’isola e gli habitat sensibili sono chiusi ai visitatori, ma gli uccelli si osservano dalle rive accessibili o in barca. Un percorso di circa dodici chilometri segue gli argini per pedoni e ciclisti."
  },
  "nl": {
    "locale": "nl_SK",
    "name": "Stuwmeer Sĺňava",
    "title": "Stuwmeer Sĺňava – vogeleiland en waternatuur bij Piešťany | Europe Explorer",
    "description": "Ontdek stuwmeer Sĺňava bij Piešťany, het beschermde vogeleiland Čajka, de vogels, wandelroute en watersport.",
    "kicker": "Een stuwmeer dat een toevluchtsoord voor watervogels werd",
    "lead": "Sĺňava verbindt het brede water van de Váh met het waterwerk Drahovce–Madunice en het beschermde vogeleiland Čajka. Een route langs de oever nodigt uit tot wandelen en fietsen.",
    "support": "De Europe Explorer-kaart toont het stuwmeer, de dijken, baaien en het nabijgelegen Piešťany.",
    "cta": "Ontdek Sĺňava op de kaart",
    "storyTitle": "Van waterreservoir tot waardevol vogelgebied",
    "factLabel": "Wist je dat?",
    "fact": "Het eiland Čajka werd in 1976 aangelegd, is 2,8 hectare groot en biedt ongeveer 20 vogelsoorten een broedplaats.",
    "imageAlt": "Stuwmeer Sĺňava bij Piešťany, gezien vanuit het zuiden",
    "back": "Terug naar de gids voor Slowakije",
    "story": "Het stuwmeer Sĺňava ontstond eind jaren vijftig in de Váh als spaarbekken voor de centrale van Madunice. Het waterwerk Drahovce–Madunice veranderde de uiterwaard ten zuidoosten van Piešťany in een uitgestrekt waterlandschap. Het meer beslaat ongeveer 430 hectare en is ook ecologisch belangrijk: het Váh-dal is een trekroute voor watervogels. In 1976 werd midden in het water het kunstmatige grindereiland Čajka aangelegd. Het werd een broedplaats voor meeuwen, sterns en andere soorten. Sĺňava is sinds 1980 beschermd en maakt deel uit van het Natura 2000-netwerk. Het eiland en kwetsbare broedgebieden zijn niet toegankelijk, maar vogels zijn te bekijken vanaf de oevers of tijdens een rondvaart. Een route van twaalf kilometer loopt over de dijk en is geschikt om te wandelen en te fietsen."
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
  const region = (regionRegistry.regions || []).find(item =>
    item.id === 'sk-trnava-region' &&
    item.record_status === 'active' &&
    ['source_implemented', 'published'].includes(item.publication_status) &&
    item.route && item.supported_languages?.includes(lang) &&
    item.destination_ids?.includes(DESTINATION_ID)
  )
  const regionName = region?.localized_names?.[lang] || 'Trnavský kraj'
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">'
  ).join('\n')
  const languageLinks = SUPPORTED.map(code =>
    '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
    (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>'
  ).join('')
  const breadcrumbHtml = '<nav class="crumb" aria-label="Breadcrumb">' +
    '<a href="/' + lang + '/places/slovakia">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    (region
      ? '<a href="/' + lang + region.route + '">' + escapeHtml(regionName) + '</a>'
      : '<span>' + escapeHtml(regionName) + '</span>') +
    '<span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(t.name) + '</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BodyOfWater',
      name: t.name,
      alternateName: ['Vodná nádrž Sĺňava', 'Sĺňava Reservoir', 'Stausee Sĺňava', 'Lake Sĺňava'],
      
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 48.55322713, longitude: 17.82585001 },
      containedInPlace: { '@type': 'AdministrativeArea', name: regionName + ', ' + COUNTRY[lang] }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/slovakia' },
        { '@type': 'ListItem', position: 2, name: regionName, item: region ? SITE + '/' + lang + region.route : SITE + '/' + lang + '/places/slovakia' },
        { '@type': 'ListItem', position: 3, name: t.name, item: canonical }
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
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="960" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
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
