import regionRegistry from '../../../data/geography/regions.json' with { type: 'json' }
import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/slovenia/koroska'
const REGION_ID = 'si-koroska'
const CENTER = { lat: 46.5, lon: 14.8, zoom: 9 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION = regionRegistry.regions.find(region => region.id === REGION_ID)

const LANGS = {
  "cs": {
    "locale": "cs_SI",
    "name": "Koroška",
    "title": "Koroška – slovinské Korutany, horská údolí, lesy a alpská krajina | Europe Explorer",
    "description": "Objevte Korošku na severu Slovinska: horské lesy, údolí řeky Drávy a Meže, historická města, průmyslovou tradici i stezky pod Karavankami.",
    "kicker": "Slovinské Korutany mezi alpskými hřebeny, lesy a údolími",
    "hook": "Koroška leží na severu Slovinska u hranic s Rakouskem a její krajinu určují horské masivy, husté lesy a údolí řek Drávy a Meže. Statistický region tvoří tři údolní oblasti kolem Slovenj Gradece, Ravne na Koroškem a Dravogradu; nad nimi se zvedají Karavanky, Pohorje a kopce Kozjaku. Historická sídla se tu prolínají s průmyslovou minulostí, zejména s dlouhou tradicí železářství a ocelářství v Ravne. Kraj je zároveň známý přírodními stezkami, lesními cestami a výhledy na severní slovinské hory. Koroška nabízí odlišnou tvář Slovinska: klidnější, zelenou a horskou, s kulturními centry ukrytými v údolích a přírodou na dosah.",
    "scope": "Slovinský statistický region Koroška leží na severu země. Mapa se zaměřuje na Slovenj Gradec, Ravne na Koroškem, Dravograd, údolí Meže a Drávy i horské okolí.",
    "cta": "Prozkoumat Korošku na mapě",
    "areasHeading": "Čtyři krajinné oblasti Korošky",
    "areasIntro": "Od městských údolí k lesnatým svahům a horským hranicím se Korutany mění v každém údolí.",
    "placesHeading": "Města a místa k objevování",
    "placesIntro": "Přehled bude propojovat samostatné průvodce Europe Exploreru, jakmile budou jednotlivé stránky dokončené.",
    "emptyPlaces": "Městské a místní průvodce Koroškou se budou postupně doplňovat po dokončení vlastních landing pages.",
    "back": "Zpět na průvodce Slovinskem",
    "tag": "KOROŠKA · SLOVINSKO",
    "areas": [
      [
        "Slovenj Gradec a Mislinjské údolí",
        "Slovenj Gradec je kulturním a správním centrem regionu; město leží v širokém údolí obklopeném zalesněnými svahy a menšími sídly."
      ],
      [
        "Ravne na Koroškem a údolí Meže",
        "Ravne navazuje na dlouhou ocelářskou tradici a průmyslovou historii údolí Meže, které se táhne mezi horskými svahy a obcemi."
      ],
      [
        "Dravograd a údolí Drávy",
        "Dravograd leží na soutoku Drávy a Meže poblíž hranic s Rakouskem; říční koridor propojuje sídla, dopravní trasy a horské zázemí."
      ],
      [
        "Karavanky, Pohorje a Kozjak",
        "Lesnaté hřebeny a horské oblasti nabízejí pěší trasy, přírodní scenérie, vyhlídky a klidnější místa mimo hlavní údolní centra."
      ]
    ]
  },
  "de": {
    "locale": "de_SI",
    "name": "Koroška",
    "title": "Koroška – Slowenische Kärntner Berge, Täler, Wälder und Alpenlandschaft | Europe Explorer",
    "description": "Entdecken Sie Koroška im Norden Sloweniens: Bergwälder, die Täler von Drau und Meža, historische Orte, Industriegeschichte und Wege unter den Karawanken.",
    "kicker": "Slowenisches Kärnten zwischen Alpenkämmen, Wäldern und Tälern",
    "hook": "Koroška liegt im Norden Sloweniens an der Grenze zu Österreich. Die Landschaft wird von Bergmassiven, dichten Wäldern und den Tälern der Drau und Meža geprägt. Die statistische Region umfasst drei Talräume rund um Slovenj Gradec, Ravne na Koroškem und Dravograd; darüber erheben sich die Karawanken, das Pohorje und die Hügel des Kozjak. Historische Orte verbinden sich hier mit einer industriellen Vergangenheit, besonders mit der langen Eisen- und Stahltradition von Ravne. Zugleich ist die Gegend für Naturwege, Waldpfade und Ausblicke auf die nordslowenischen Berge bekannt. Koroška zeigt eine andere Seite Sloweniens: ruhiger, grüner und bergiger, mit kulturellen Zentren in den Tälern und Natur direkt vor der Haustür.",
    "scope": "Die slowenische statistische Region Koroška liegt im Norden des Landes. Die Karte konzentriert sich auf Slovenj Gradec, Ravne na Koroškem, Dravograd, die Täler von Meža und Drau sowie die Berge ringsum.",
    "cta": "Koroška auf der Karte entdecken",
    "areasHeading": "Vier Landschaften von Koroška",
    "areasIntro": "Von den städtischen Tälern bis zu bewaldeten Hängen und alpinen Grenzgebieten verändert sich Kärnten mit jedem Tal.",
    "placesHeading": "Städte und Orte zum Entdecken",
    "placesIntro": "Hier werden eigenständige Europe-Explorer-Führer verlinkt, sobald die jeweiligen Seiten fertiggestellt sind.",
    "emptyPlaces": "Stadt- und Ortsführer für Koroška werden nach Fertigstellung ihrer eigenen Landingpages schrittweise ergänzt.",
    "back": "Zurück zum Slowenien-Reiseführer",
    "tag": "KOROŠKA · SLOWENIEN",
    "areas": [
      [
        "Slovenj Gradec und Mislinja-Tal",
        "Slovenj Gradec ist das kulturelle und administrative Zentrum der Region. Die Stadt liegt in einem breiten Tal, umgeben von bewaldeten Hängen und kleineren Orten."
      ],
      [
        "Ravne na Koroškem und Meža-Tal",
        "Ravne knüpft an die lange Stahltradition und Industriegeschichte des Meža-Tals an, das sich zwischen Berghängen und Gemeinden erstreckt."
      ],
      [
        "Dravograd und Drautal",
        "Dravograd liegt am Zusammenfluss von Drau und Meža nahe der österreichischen Grenze. Der Flusskorridor verbindet Orte, Verkehrswege und Berglandschaften."
      ],
      [
        "Karawanken, Pohorje und Kozjak",
        "Bewaldete Kämme und Bergregionen bieten Wanderwege, Naturblicke, Aussichtspunkte und ruhigere Gegenden abseits der wichtigsten Talzentren."
      ]
    ]
  },
  "en": {
    "locale": "en_SI",
    "name": "Koroška",
    "title": "Koroška – Slovenian Carinthia, mountain valleys, forests and Alpine scenery | Europe Explorer",
    "description": "Explore Koroška in northern Slovenia: mountain forests, the Drava and Meža valleys, historic towns, industrial heritage and trails beneath the Karawanks.",
    "kicker": "Slovenian Carinthia among Alpine ridges, forests and valleys",
    "hook": "Koroška lies in northern Slovenia near the Austrian border, where mountain ranges, dense forests and the valleys of the Drava and Meža shape the landscape. The statistical region is formed by three valley areas around Slovenj Gradec, Ravne na Koroškem and Dravograd, with the Karawanks, Pohorje and Kozjak hills rising above them. Historic settlements share the region with an industrial past, especially the long ironworking and steelmaking tradition of Ravne. The area is also known for nature trails, forest paths and views across Slovenia’s northern mountains. Koroška offers a different side of Slovenia: quieter, greener and more mountainous, with cultural centres tucked into valleys and outdoor landscapes close at hand.",
    "scope": "Slovenia’s Koroška statistical region lies in the north. The map focuses on Slovenj Gradec, Ravne na Koroškem, Dravograd, the Meža and Drava valleys and nearby mountain landscapes.",
    "cta": "Explore Koroška on the map",
    "areasHeading": "Four landscapes of Koroška",
    "areasIntro": "From town-filled valleys to wooded slopes and mountain borders, Carinthia changes from one valley to the next.",
    "placesHeading": "Towns and places to explore",
    "placesIntro": "This overview will link to individual Europe Explorer guides as their landing pages are completed.",
    "emptyPlaces": "Town and place guides for Koroška will be added gradually as their individual landing pages are completed.",
    "back": "Back to the Slovenia guide",
    "tag": "KOROŠKA · SLOVENIA",
    "areas": [
      [
        "Slovenj Gradec and the Mislinja Valley",
        "Slovenj Gradec is the region’s cultural and administrative centre, set in a broad valley surrounded by wooded slopes and smaller settlements."
      ],
      [
        "Ravne na Koroškem and the Meža Valley",
        "Ravne reflects a long steelmaking tradition and the industrial history of the Meža Valley, which runs between mountain slopes and local communities."
      ],
      [
        "Dravograd and the Drava Valley",
        "Dravograd stands where the Drava and Meža meet near the Austrian border; the river corridor links settlements, transport routes and mountain scenery."
      ],
      [
        "Karawanks, Pohorje and Kozjak",
        "Wooded ridges and mountain areas offer walking trails, natural scenery, viewpoints and quieter places beyond the main valley centres."
      ]
    ]
  },
  "es": {
    "locale": "es_SI",
    "name": "Koroška",
    "title": "Koroška – la Carintia eslovena, valles montañosos, bosques y paisaje alpino | Europe Explorer",
    "description": "Descubre Koroška, en el norte de Eslovenia: bosques de montaña, los valles del Drava y el Meža, ciudades históricas, tradición industrial y rutas bajo los Karavancos.",
    "kicker": "La Carintia eslovena entre crestas alpinas, bosques y valles",
    "hook": "Koroška se encuentra en el norte de Eslovenia, junto a la frontera austríaca, y su paisaje está definido por montañas, densos bosques y los valles de los ríos Drava y Meža. La región estadística reúne tres áreas de valle alrededor de Slovenj Gradec, Ravne na Koroškem y Dravograd; sobre ellas se elevan los Karavancos, Pohorje y las colinas de Kozjak. Los asentamientos históricos conviven con un pasado industrial, especialmente con la larga tradición siderúrgica de Ravne. La zona también destaca por sus senderos naturales, caminos forestales y vistas de las montañas del norte esloveno. Koroška ofrece otra cara de Eslovenia: más tranquila, verde y montañosa, con centros culturales en los valles y naturaleza al alcance.",
    "scope": "La región estadística eslovena de Koroška se encuentra en el norte del país. El mapa se centra en Slovenj Gradec, Ravne na Koroškem, Dravograd, los valles del Meža y Drava y las montañas cercanas.",
    "cta": "Explorar Koroška en el mapa",
    "areasHeading": "Cuatro paisajes de Koroška",
    "areasIntro": "Desde los valles urbanos hasta las laderas boscosas y las fronteras alpinas, Carintia cambia de un valle a otro.",
    "placesHeading": "Ciudades y lugares por descubrir",
    "placesIntro": "Esta página enlazará con guías individuales de Europe Explorer cuando estén terminadas.",
    "emptyPlaces": "Las guías de ciudades y lugares de Koroška se añadirán gradualmente cuando estén listas sus páginas individuales.",
    "back": "Volver a la guía de Eslovenia",
    "tag": "KOROŠKA · ESLOVENIA",
    "areas": [
      [
        "Slovenj Gradec y el valle de Mislinja",
        "Slovenj Gradec es el centro cultural y administrativo de la región, situado en un amplio valle rodeado de laderas boscosas y pequeñas localidades."
      ],
      [
        "Ravne na Koroškem y el valle del Meža",
        "Ravne conserva una larga tradición siderúrgica y la historia industrial del valle del Meža, que se extiende entre laderas montañosas y pueblos."
      ],
      [
        "Dravograd y el valle del Drava",
        "Dravograd se encuentra donde confluyen el Drava y el Meža, cerca de Austria; el corredor fluvial conecta poblaciones, rutas y paisajes de montaña."
      ],
      [
        "Karavancos, Pohorje y Kozjak",
        "Las crestas boscosas y zonas montañosas ofrecen senderos, paisajes naturales, miradores y rincones tranquilos lejos de los principales valles."
      ]
    ]
  },
  "fr": {
    "locale": "fr_SI",
    "name": "Koroška",
    "title": "Koroška – la Carinthie slovène, vallées de montagne, forêts et paysages alpins | Europe Explorer",
    "description": "Découvrez Koroška, au nord de la Slovénie : forêts de montagne, vallées de la Drava et de la Meža, villes historiques, héritage industriel et sentiers sous les Karavanke.",
    "kicker": "La Carinthie slovène entre crêtes alpines, forêts et vallées",
    "hook": "Koroška se situe dans le nord de la Slovénie, près de la frontière autrichienne. Son paysage est façonné par les massifs montagneux, les forêts denses et les vallées de la Drava et de la Meža. La région statistique rassemble trois secteurs de vallée autour de Slovenj Gradec, Ravne na Koroškem et Dravograd, dominés par les Karavanke, le Pohorje et les collines du Kozjak. Les bourgs historiques côtoient un passé industriel, notamment la longue tradition du fer et de l’acier à Ravne. Le territoire est aussi connu pour ses sentiers naturels, ses chemins forestiers et ses vues sur les montagnes du nord slovène. Koroška révèle une autre facette de la Slovénie : plus calme, verdoyante et montagneuse, avec des centres culturels dans les vallées et la nature tout près.",
    "scope": "La région statistique slovène de Koroška se trouve au nord du pays. La carte met l’accent sur Slovenj Gradec, Ravne na Koroškem, Dravograd, les vallées de la Meža et de la Drava et les montagnes voisines.",
    "cta": "Explorer Koroška sur la carte",
    "areasHeading": "Quatre paysages de Koroška",
    "areasIntro": "Des vallées urbaines aux pentes boisées et aux frontières alpines, la Carinthie change d’un vallon à l’autre.",
    "placesHeading": "Villes et lieux à découvrir",
    "placesIntro": "Cette page reliera les guides Europe Explorer individuels dès que leurs landing pages seront terminées.",
    "emptyPlaces": "Les guides des villes et lieux de Koroška seront ajoutés progressivement lorsque leurs pages individuelles seront prêtes.",
    "back": "Retour au guide de Slovénie",
    "tag": "KOROŠKA · SLOVÉNIE",
    "areas": [
      [
        "Slovenj Gradec et la vallée de Mislinja",
        "Slovenj Gradec est le centre culturel et administratif de la région, installé dans une large vallée entourée de versants boisés et de petites localités."
      ],
      [
        "Ravne na Koroškem et la vallée de la Meža",
        "Ravne s’inscrit dans une longue tradition sidérurgique et l’histoire industrielle de la vallée de la Meža, entre pentes montagneuses et villages."
      ],
      [
        "Dravograd et la vallée de la Drava",
        "Dravograd se trouve au confluent de la Drava et de la Meža, près de la frontière autrichienne ; le corridor fluvial relie villages, routes et paysages de montagne."
      ],
      [
        "Karavanke, Pohorje et Kozjak",
        "Les crêtes boisées et les zones montagneuses offrent des sentiers, des paysages naturels, des points de vue et des lieux plus paisibles à l’écart des grands centres de vallée."
      ]
    ]
  },
  "it": {
    "locale": "it_SI",
    "name": "Koroška",
    "title": "Koroška – la Carinzia slovena, valli montane, foreste e paesaggi alpini | Europe Explorer",
    "description": "Scopri Koroška, nel nord della Slovenia: foreste di montagna, valli della Drava e della Meža, città storiche, tradizione industriale e sentieri sotto le Caravanche.",
    "kicker": "La Carinzia slovena tra creste alpine, foreste e vallate",
    "hook": "Koroška si trova nel nord della Slovenia, vicino al confine austriaco, e il suo paesaggio è caratterizzato da massicci montuosi, fitte foreste e dalle valli della Drava e della Meža. La regione statistica comprende tre aree vallive intorno a Slovenj Gradec, Ravne na Koroškem e Dravograd; sopra di esse si innalzano le Caravanche, il Pohorje e le colline del Kozjak. Gli insediamenti storici convivono con un passato industriale, soprattutto con la lunga tradizione siderurgica di Ravne. La zona è nota anche per sentieri naturalistici, percorsi forestali e panorami sulle montagne settentrionali slovene. Koroška mostra un volto diverso della Slovenia: più tranquillo, verde e montuoso, con centri culturali nelle valli e la natura a portata di mano.",
    "scope": "La regione statistica slovena di Koroška si trova nel nord del paese. La mappa si concentra su Slovenj Gradec, Ravne na Koroškem, Dravograd, le valli della Meža e della Drava e le montagne vicine.",
    "cta": "Esplora Koroška sulla mappa",
    "areasHeading": "Quattro paesaggi di Koroška",
    "areasIntro": "Dalle valli urbane ai versanti boscosi e ai confini alpini, la Carinzia cambia da una valle all’altra.",
    "placesHeading": "Città e luoghi da scoprire",
    "placesIntro": "La panoramica collegherà le guide individuali di Europe Explorer non appena le relative landing page saranno completate.",
    "emptyPlaces": "Le guide di città e luoghi di Koroška saranno aggiunte gradualmente al completamento delle singole pagine.",
    "back": "Torna alla guida della Slovenia",
    "tag": "KOROŠKA · SLOVENIA",
    "areas": [
      [
        "Slovenj Gradec e valle della Mislinja",
        "Slovenj Gradec è il centro culturale e amministrativo della regione, situato in un’ampia valle circondata da pendii boscosi e piccoli centri."
      ],
      [
        "Ravne na Koroškem e valle della Meža",
        "Ravne richiama una lunga tradizione siderurgica e la storia industriale della valle della Meža, che si snoda tra pendii montani e villaggi."
      ],
      [
        "Dravograd e valle della Drava",
        "Dravograd sorge alla confluenza della Drava e della Meža, vicino al confine austriaco; il corridoio fluviale collega centri, vie di trasporto e paesaggi montani."
      ],
      [
        "Caravanche, Pohorje e Kozjak",
        "Cime boscose e aree montane offrono sentieri, paesaggi naturali, punti panoramici e luoghi più tranquilli fuori dai principali centri vallivi."
      ]
    ]
  },
  "nl": {
    "locale": "nl_SI",
    "name": "Koroška",
    "title": "Koroška – Sloveens Karinthië, bergdalen, bossen en alpien landschap | Europe Explorer",
    "description": "Ontdek Koroška in het noorden van Slovenië: bergbossen, de Drava- en Meža-valleien, historische plaatsen, industrieel erfgoed en wandelroutes onder de Karawanken.",
    "kicker": "Sloveens Karinthië tussen Alpenruggen, bossen en valleien",
    "hook": "Koroška ligt in het noorden van Slovenië, bij de Oostenrijkse grens. Bergmassieven, dichte bossen en de valleien van de Drava en Meža bepalen het landschap. De statistische regio bestaat uit drie dalgebieden rond Slovenj Gradec, Ravne na Koroškem en Dravograd, met de Karawanken, Pohorje en de heuvels van Kozjak erboven. Historische plaatsen gaan samen met een industrieel verleden, vooral de lange ijzer- en staaltraditie van Ravne. De streek staat ook bekend om natuurpaden, boswegen en uitzichten op de noordelijke Sloveense bergen. Koroška laat een andere kant van Slovenië zien: rustiger, groener en bergachtiger, met culturele centra in de valleien en natuur dichtbij.",
    "scope": "De Sloveense statistische regio Koroška ligt in het noorden van het land. De kaart richt zich op Slovenj Gradec, Ravne na Koroškem, Dravograd, de Meža- en Drava-valleien en de omliggende bergen.",
    "cta": "Ontdek Koroška op de kaart",
    "areasHeading": "Vier landschappen van Koroška",
    "areasIntro": "Van stedelijke valleien tot beboste hellingen en berggrenzen verandert Karinthië van dal tot dal.",
    "placesHeading": "Steden en plaatsen om te ontdekken",
    "placesIntro": "Dit overzicht verwijst naar afzonderlijke Europe Explorer-gidsen zodra de bijbehorende landingspagina’s klaar zijn.",
    "emptyPlaces": "Gidsen voor steden en plaatsen in Koroška worden geleidelijk toegevoegd zodra hun afzonderlijke pagina’s gereed zijn.",
    "back": "Terug naar de Slovenië-gids",
    "tag": "KOROŠKA · SLOVENIË",
    "areas": [
      [
        "Slovenj Gradec en de Mislinja-vallei",
        "Slovenj Gradec is het culturele en bestuurlijke centrum van de regio, gelegen in een brede vallei met beboste hellingen en kleinere plaatsen."
      ],
      [
        "Ravne na Koroškem en de Meža-vallei",
        "Ravne weerspiegelt een lange staaltraditie en de industriële geschiedenis van de Meža-vallei, die tussen berghellingen en dorpen loopt."
      ],
      [
        "Dravograd en de Drava-vallei",
        "Dravograd ligt bij de samenvloeiing van de Drava en Meža, vlak bij Oostenrijk; de riviercorridor verbindt plaatsen, routes en berglandschap."
      ],
      [
        "Karawanken, Pohorje en Kozjak",
        "Beboste bergkammen en berggebieden bieden wandelpaden, natuurschoon, uitzichtpunten en rustige plekken buiten de belangrijkste dalcentra."
      ]
    ]
  }
}

const PLACE_DESCRIPTIONS = {}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang) || !REGION) return new Response('Not found', { status: 404 })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const destinations = REGION.destination_ids
    .map(id => destinationRegistry.destinations.find(item => item.id === id))
    .filter(item => item && item.route && item.source_file && item.record_status === 'active' && ['source_implemented', 'published'].includes(item.publication_status))
  const areaCards = t.areas.map(([name, description]) => '<article class="area-card"><h3>' + escapeHtml(name) + '</h3><p>' + escapeHtml(description) + '</p></article>').join('')
  const placeCards = destinations.map(item => '<a class="place-card" href="/' + lang + item.route + '"><span class="place-name">' + escapeHtml(item.localized_names?.[lang] || item.name) + '</span><span class="place-description">' + escapeHtml(item.name === 'Bratislava' ? t.areas[0][1] : (PLACE_DESCRIPTIONS[lang]?.[item.id] || '')) + '</span><span class="card-arrow" aria-hidden="true">↗</span></a>').join('')
  const placesContent = placeCards || '<p class="empty">' + escapeHtml(t.emptyPlaces) + '</p>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'AdministrativeArea', name: t.name, containedInPlace: { '@type': 'Country', name: 'Slovenia' }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: t.name, item: canonical }] }
  ]
  return new Response(`<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}">
<meta name="twitter:card" content="summary">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{position:relative;overflow:hidden;min-height:470px;padding:clamp(54px,8vw,100px) clamp(24px,10vw,160px);display:flex;align-items:center;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.copy{max-width:850px;position:relative;z-index:2}.breadcrumb{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.breadcrumb:before{content:'';width:25px;height:1px;background:#f2a65a}.kicker{margin-top:27px;color:#9aabb7;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:790px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.8;margin:0}.support{font-size:14px;color:#9eafb9;margin-top:18px;line-height:1.7}.hero-action{margin-top:28px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:250px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible,.place-card:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.cta span,.card-arrow{font-size:19px}.art{position:absolute;right:7%;top:50%;transform:translateY(-50%);width:min(31vw,390px);height:300px;opacity:.92}.orb{position:absolute;inset:32px 50px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#42647a,#203b50 58%,#172a3b);box-shadow:inset -20px -12px 35px #0b1724,0 0 65px #294b6144}.grid-lines{position:absolute;inset:0;border-radius:50%;background:repeating-linear-gradient(0deg,transparent 0 27px,#b1c1c51c 28px 29px),repeating-linear-gradient(90deg,transparent 0 27px,#b1c1c51c 28px 29px);transform:rotate(-18deg)}.orbit{position:absolute;left:14px;top:93px;width:360px;height:130px;border:1px solid #e3a35c66;border-radius:50%;transform:rotate(-28deg)}.orbit.two{transform:rotate(34deg);border-color:#8fa9b744}.pin{position:absolute;width:9px;height:9px;border-radius:50%;background:#f2a65a;box-shadow:0 0 0 7px #f2a65a25}.pin.one{top:83px;left:166px}.pin.two{top:153px;left:243px}.pin.three{top:194px;left:112px}.visual-label{position:absolute;color:#d2a36f;font:9px 'DM Mono',monospace;letter-spacing:1px}.visual-label.a{right:0;top:15px}.visual-label.b{left:0;bottom:13px}.content{padding:48px clamp(24px,10vw,160px) 74px}.section-heading{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.section-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 26px;max-width:850px}.area-grid,.place-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.area-card,.place-card{position:relative;display:flex;flex-direction:column;gap:10px;min-height:132px;padding:21px 20px;border:1px solid #2b4052;border-radius:4px;background:#142437;color:#f0eee8;text-decoration:none}.area-card h3{font:600 16px Manrope,sans-serif;margin:0}.area-card p,.place-description{color:#aab7c0;font-size:13px;line-height:1.6;margin:0}.place-card[href]:hover{border-color:#f2a65a;transform:translateY(-2px)}.place-name{font:600 16px Manrope,sans-serif;padding-right:24px}.card-arrow{position:absolute;right:18px;top:18px;color:#f2a65a}.places-section{padding-top:55px}.empty{color:#aab7c0;line-height:1.7;border:1px dashed #34495b;padding:20px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:950px){.art{right:-55px;opacity:.26}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:62px 23px 54px;min-height:0}.hero h1{letter-spacing:-1.8px}.hook{font-size:16px;line-height:1.68}.art{right:-155px;top:52%;opacity:.18}.cta{width:100%;min-width:0}.content{padding:38px 23px 52px}.area-grid,.place-grid{grid-template-columns:1fr}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="copy"><nav class="breadcrumb" aria-label="Breadcrumb"><span aria-current="page">${escapeHtml(t.name)}</span></nav><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(t.name)}</h1><p class="hook">${escapeHtml(t.hook)}</p><p class="support">${escapeHtml(t.scope)}</p><div class="hero-action"><a class="cta" href="/?view=map&amp;country=SI&amp;lat=${CENTER.lat}&amp;lon=${CENTER.lon}&amp;zoom=${CENTER.zoom}&amp;lang=${lang}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><div class="art" aria-hidden="true"><div class="orb"><div class="grid-lines"></div><i class="pin one"></i><i class="pin two"></i><i class="pin three"></i></div><div class="orbit"></div><div class="orbit two"></div><span class="visual-label a">${escapeHtml(t.tag)}</span><span class="visual-label b">${CENTER.lat}° · ${CENTER.lon}°</span></div></section>
<section class="content" aria-labelledby="areas-heading"><h2 class="section-heading" id="areas-heading">${escapeHtml(t.areasHeading)}</h2><p class="section-intro">${escapeHtml(t.areasIntro)}</p><div class="area-grid">${areaCards}</div>
<section class="places-section" aria-labelledby="places-heading"><h2 class="section-heading" id="places-heading">${escapeHtml(t.placesHeading)}</h2><p class="section-intro">${escapeHtml(t.placesIntro)}</p><div class="place-grid">${placesContent}</div></section>
</section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/slovenia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}

// Incremental destination-registration refresh: this regional overview consumes the live destination registry and must be rerendered when Ravne na Koroškem is added.
