import regionRegistry from '../../../../data/geography/regions.json'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/lipensko'
const NAME = 'Lipensko'
const CENTER = { lat: 48.745, lon: 14.107, zoom: 9 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Lipensko – Lipenská přehrada, Šumava a výlety kolem jezera | Europe Explorer",
    "description": "Objevte Lipensko: Lipenskou přehradu, Černou v Pošumaví, Horní Planou, Frymburk, Lipno nad Vltavou, Vyšší Brod a šumavskou krajinu.",
    "eyebrow": "ČESKO · LIPENSKO",
    "kicker": "Jezero, šumavské lesy a cesty podél Vltavy",
    "hook": "Lipensko je kraj vody a šumavských horizontů. Dlouhá hladina Lipenské přehrady se zařezává mezi zalesněné svahy, malé přístavy a vesnice na obou březích. Každé místo má trochu jinou atmosféru: Horní Planá připomíná literární krajinu Adalberta Stiftera, Frymburk zve do historického centra u vody a Lipno nad Vltavou je výchozím bodem k výhledům z Kramolína. Na druhém konci oblasti se Vltava znovu zužuje a pokračuje směrem k Vyššímu Brodu.",
    "support": "Lipensko zde chápeme jako turistickou oblast kolem vodní nádrže Lipno a horní Vltavy, nikoli jako přesně vymezenou správní jednotku. Výchozí mapa je záměrně otevřená v širším měřítku: pro detail jednotlivých obcí a výletních míst je potřeba přiblížit.",
    "cta": "Prozkoumat Lipensko na mapě",
    "discoveryHeading": "Místa, kterými začít",
    "discoveryIntro": "Přehrada je dlouhá a každá její část nabízí jiný zážitek. Začněte na severním břehu, v centrální části u Černé v Pošumaví nebo na jižním břehu směrem k Frymburku a Lipnu.",
    "back": "Zpět na Českou republiku",
    "tag": "TURISTICKÁ OBLAST",
    "cards": [
      [
        "Horní Planá",
        "Severní břeh přehrady, pláže a krajina spojená se spisovatelem Adalbertem Stifterem.",
        "/?view=map&country=CZ&lat=48.767&lon=14.032&zoom=13"
      ],
      [
        "Černá v Pošumaví",
        "Poloostrovy, zátoky a výchozí bod pro poznávání centrální části Lipna.",
        "/?view=map&country=CZ&lat=48.745&lon=14.107&zoom=13"
      ],
      [
        "Frymburk",
        "Historické městečko na poloostrově s výhledy přes vodní hladinu.",
        "/?view=map&country=CZ&lat=48.660&lon=14.165&zoom=13"
      ],
      [
        "Lipno nad Vltavou",
        "Kramolín, Stezka korunami stromů a jižní břeh přehrady.",
        "/?view=map&country=CZ&lat=48.639&lon=14.229&zoom=13"
      ],
      [
        "Vyšší Brod",
        "Cisterciácký klášter a údolí horní Vltavy pod přehradou.",
        "/?view=map&country=CZ&lat=48.615&lon=14.311&zoom=13"
      ],
      [
        "Vítkův hrádek",
        "Zřícenina nad Svatotomášským pohořím s dalekými výhledy na Lipensko.",
        "/?view=map&country=CZ&lat=48.652&lon=14.060&zoom=13"
      ]
    ]
  },
  "de": {
    "locale": "de_DE",
    "title": "Lipno-Gebiet – Stausee, Böhmerwald und Ausflüge am See | Europe Explorer",
    "description": "Entdecken Sie die Lipno-Region mit dem Lipno-Stausee, Horní Planá, Černá v Pošumaví, Frymburk, Lipno nad Vltavou und Vyšší Brod.",
    "eyebrow": "TSCHECHIEN · LIPNO-GEBIET",
    "kicker": "See, Böhmerwald und Wege entlang der Moldau",
    "hook": "Das Lipno-Gebiet ist eine Landschaft aus Wasser und den weiten Horizonten des Böhmerwaldes. Der lange Stausee zieht sich zwischen bewaldeten Hängen, kleinen Häfen und Dörfern an beiden Ufern entlang. Horní Planá erinnert an die literarische Heimat Adalbert Stifters, Frymburk verbindet einen historischen Ortskern mit dem See, und Lipno nad Vltavou ist ein Ausgangspunkt für die Aussicht vom Kramolín. Unterhalb des Stausees verengt sich die Moldau wieder und fließt weiter in Richtung Vyšší Brod.",
    "support": "Diese Seite versteht das Lipno-Gebiet als Tourismusregion rund um den Stausee und die obere Moldau, nicht als exakt abgegrenzte Verwaltungseinheit. Die Karte beginnt bewusst mit einem weiten Ausschnitt; für einzelne Orte und Ausflugsziele bitte näher heranzoomen.",
    "cta": "Lipno-Gebiet auf der Karte entdecken",
    "discoveryHeading": "Orte für den Anfang",
    "discoveryIntro": "Der Stausee ist lang und jeder Abschnitt bietet ein anderes Erlebnis. Beginnen Sie am Nordufer, im zentralen Bereich bei Černá v Pošumaví oder am Südufer bei Frymburk und Lipno.",
    "back": "Zurück zu Tschechien",
    "tag": "TOURISMUSREGION",
    "cards": [
      [
        "Horní Planá",
        "Nordufer, Strände und die mit Adalbert Stifter verbundene Landschaft.",
        "/?view=map&country=CZ&lat=48.767&lon=14.032&zoom=13"
      ],
      [
        "Černá v Pošumaví",
        "Halbinseln, Buchten und ein guter Ausgangspunkt für den mittleren Seeabschnitt.",
        "/?view=map&country=CZ&lat=48.745&lon=14.107&zoom=13"
      ],
      [
        "Frymburk",
        "Historischer Ort auf einer Halbinsel mit Blick über den See.",
        "/?view=map&country=CZ&lat=48.660&lon=14.165&zoom=13"
      ],
      [
        "Lipno nad Vltavou",
        "Kramolín, Baumwipfelpfad und das Südufer des Stausees.",
        "/?view=map&country=CZ&lat=48.639&lon=14.229&zoom=13"
      ],
      [
        "Vyšší Brod",
        "Zisterzienserkloster und das Tal der oberen Moldau unterhalb des Stausees.",
        "/?view=map&country=CZ&lat=48.615&lon=14.311&zoom=13"
      ],
      [
        "Vítkův hrádek",
        "Burgruine mit weitem Blick über das Lipno-Gebiet.",
        "/?view=map&country=CZ&lat=48.652&lon=14.060&zoom=13"
      ]
    ]
  },
  "en": {
    "locale": "en_US",
    "title": "Lipno Region – reservoir, Bohemian Forest and lakeside escapes | Europe Explorer",
    "description": "Explore the Lipno Region: Lipno Reservoir, Horní Planá, Černá v Pošumaví, Frymburk, Lipno nad Vltavou, Vyšší Brod and the Bohemian Forest.",
    "eyebrow": "CZECHIA · LIPNO REGION",
    "kicker": "A lake, forested hills and routes along the Vltava",
    "hook": "The Lipno Region is a landscape of water and the broad horizons of the Bohemian Forest. The long reservoir winds between wooded slopes, small harbours and villages on both shores. Each place has its own character: Horní Planá is linked with the writer Adalbert Stifter, Frymburk pairs a historic centre with lakeside views, and Lipno nad Vltavou is a gateway to the Kramolín lookout area. Beyond the dam, the Vltava narrows again and continues towards Vyšší Brod.",
    "support": "Here, the Lipno Region means the tourism area around Lipno Reservoir and the upper Vltava, not a precisely defined administrative unit. The map deliberately opens at a broad scale; zoom in to explore individual villages and places.",
    "cta": "Explore the Lipno Region on the map",
    "discoveryHeading": "Places to start with",
    "discoveryIntro": "The reservoir is long, and each stretch offers a different experience. Start on the northern shore, around Černá v Pošumaví in the middle, or on the southern shore near Frymburk and Lipno.",
    "back": "Back to Czechia",
    "tag": "TOURISM REGION",
    "cards": [
      [
        "Horní Planá",
        "Northern shore, beaches and landscapes associated with writer Adalbert Stifter.",
        "/?view=map&country=CZ&lat=48.767&lon=14.032&zoom=13"
      ],
      [
        "Černá v Pošumaví",
        "Peninsulas, coves and a useful starting point for the central reservoir.",
        "/?view=map&country=CZ&lat=48.745&lon=14.107&zoom=13"
      ],
      [
        "Frymburk",
        "A historic small town on a peninsula overlooking the water.",
        "/?view=map&country=CZ&lat=48.660&lon=14.165&zoom=13"
      ],
      [
        "Lipno nad Vltavou",
        "Kramolín, the Treetop Walkway and the southern shore.",
        "/?view=map&country=CZ&lat=48.639&lon=14.229&zoom=13"
      ],
      [
        "Vyšší Brod",
        "A Cistercian monastery and the upper Vltava valley below the reservoir.",
        "/?view=map&country=CZ&lat=48.615&lon=14.311&zoom=13"
      ],
      [
        "Vítkův hrádek",
        "A hilltop castle ruin with wide views across the Lipno landscape.",
        "/?view=map&country=CZ&lat=48.652&lon=14.060&zoom=13"
      ]
    ]
  },
  "es": {
    "locale": "es_ES",
    "title": "Región de Lipno – embalse, Bosque de Bohemia y excursiones junto al lago | Europe Explorer",
    "description": "Descubre la región de Lipno, su embalse, Horní Planá, Černá v Pošumaví, Frymburk, Lipno nad Vltavou y Vyšší Brod.",
    "eyebrow": "CHEQUIA · REGIÓN DE LIPNO",
    "kicker": "Un lago, bosques y caminos junto al Moldava",
    "hook": "La región de Lipno es un paisaje de agua y horizontes abiertos del Bosque de Bohemia. El largo embalse serpentea entre laderas boscosas, pequeños puertos y pueblos situados en ambas orillas. Horní Planá está vinculada al escritor Adalbert Stifter; Frymburk combina un centro histórico con vistas al lago, y Lipno nad Vltavou sirve de acceso a la zona panorámica de Kramolín. Más abajo de la presa, el Moldava vuelve a estrecharse y continúa hacia Vyšší Brod.",
    "support": "Aquí entendemos la región de Lipno como un área turística alrededor del embalse y del curso alto del Moldava, no como una unidad administrativa de límites exactos. El mapa comienza deliberadamente con una vista amplia; acerca la imagen para explorar cada localidad.",
    "cta": "Explorar la región de Lipno en el mapa",
    "discoveryHeading": "Lugares para empezar",
    "discoveryIntro": "El embalse es largo y cada tramo ofrece una experiencia diferente. Empieza por la orilla norte, la zona central de Černá v Pošumaví o la orilla sur cerca de Frymburk y Lipno.",
    "back": "Volver a Chequia",
    "tag": "REGIÓN TURÍSTICA",
    "cards": [
      [
        "Horní Planá",
        "Orilla norte, playas y paisajes vinculados al escritor Adalbert Stifter.",
        "/?view=map&country=CZ&lat=48.767&lon=14.032&zoom=13"
      ],
      [
        "Černá v Pošumaví",
        "Penínsulas, bahías y un buen punto de partida para la parte central del embalse.",
        "/?view=map&country=CZ&lat=48.745&lon=14.107&zoom=13"
      ],
      [
        "Frymburk",
        "Pequeña localidad histórica en una península con vistas al agua.",
        "/?view=map&country=CZ&lat=48.660&lon=14.165&zoom=13"
      ],
      [
        "Lipno nad Vltavou",
        "Kramolín, el sendero entre las copas de los árboles y la orilla sur.",
        "/?view=map&country=CZ&lat=48.639&lon=14.229&zoom=13"
      ],
      [
        "Vyšší Brod",
        "Monasterio cisterciense y valle del alto Moldava bajo el embalse.",
        "/?view=map&country=CZ&lat=48.615&lon=14.311&zoom=13"
      ],
      [
        "Vítkův hrádek",
        "Ruinas de un castillo en altura con amplias vistas de Lipno.",
        "/?view=map&country=CZ&lat=48.652&lon=14.060&zoom=13"
      ]
    ]
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Région de Lipno – lac de retenue, forêt de Bohême et escapades au bord de l’eau | Europe Explorer",
    "description": "Découvrez la région de Lipno, son lac de retenue, Horní Planá, Černá v Pošumaví, Frymburk, Lipno nad Vltavou et Vyšší Brod.",
    "eyebrow": "TCHÉQUIE · RÉGION DE LIPNO",
    "kicker": "Un lac, des forêts et des chemins le long de la Vltava",
    "hook": "La région de Lipno est un paysage d’eau et de vastes horizons de la forêt de Bohême. Le long réservoir serpente entre les pentes boisées, les petits ports et les villages installés sur les deux rives. Horní Planá est liée à l’écrivain Adalbert Stifter, Frymburk associe un centre historique aux vues sur le lac, et Lipno nad Vltavou ouvre l’accès au secteur panoramique de Kramolín. En aval du barrage, la Vltava se resserre et poursuit son cours vers Vyšší Brod.",
    "support": "La région de Lipno est présentée ici comme un territoire touristique autour du réservoir et de la haute Vltava, et non comme une unité administrative aux limites précises. La carte s’ouvre volontairement à grande échelle ; zoomez pour découvrir les villages et les sites.",
    "cta": "Explorer la région de Lipno sur la carte",
    "discoveryHeading": "Quelques lieux pour commencer",
    "discoveryIntro": "Le réservoir est long et chaque secteur propose une expérience différente. Commencez par la rive nord, le secteur central de Černá v Pošumaví ou la rive sud vers Frymburk et Lipno.",
    "back": "Retour en Tchéquie",
    "tag": "RÉGION TOURISTIQUE",
    "cards": [
      [
        "Horní Planá",
        "Rive nord, plages et paysages associés à l’écrivain Adalbert Stifter.",
        "/?view=map&country=CZ&lat=48.767&lon=14.032&zoom=13"
      ],
      [
        "Černá v Pošumaví",
        "Péninsules, anses et point de départ pratique pour le centre du lac.",
        "/?view=map&country=CZ&lat=48.745&lon=14.107&zoom=13"
      ],
      [
        "Frymburk",
        "Petite ville historique sur une presqu’île avec vue sur l’eau.",
        "/?view=map&country=CZ&lat=48.660&lon=14.165&zoom=13"
      ],
      [
        "Lipno nad Vltavou",
        "Kramolín, le sentier dans les arbres et la rive sud du lac.",
        "/?view=map&country=CZ&lat=48.639&lon=14.229&zoom=13"
      ],
      [
        "Vyšší Brod",
        "Abbaye cistercienne et vallée de la haute Vltava en aval du réservoir.",
        "/?view=map&country=CZ&lat=48.615&lon=14.311&zoom=13"
      ],
      [
        "Vítkův hrádek",
        "Ruines d’un château en hauteur offrant de vastes panoramas sur Lipno.",
        "/?view=map&country=CZ&lat=48.652&lon=14.060&zoom=13"
      ]
    ]
  },
  "it": {
    "locale": "it_IT",
    "title": "Regione di Lipno – lago artificiale, Foresta Boema ed escursioni sul lago | Europe Explorer",
    "description": "Scopri la regione di Lipno: il bacino di Lipno, Horní Planá, Černá v Pošumaví, Frymburk, Lipno nad Vltavou e Vyšší Brod.",
    "eyebrow": "CECHIA · REGIONE DI LIPNO",
    "kicker": "Un lago, boschi e sentieri lungo la Moldava",
    "hook": "La regione di Lipno è un paesaggio d’acqua e di ampi orizzonti della Foresta Boema. Il lungo bacino si snoda tra pendii boscosi, piccoli porti e villaggi sulle due rive. Horní Planá è legata allo scrittore Adalbert Stifter, Frymburk unisce un centro storico alle vedute sul lago e Lipno nad Vltavou è la porta d’accesso alla zona panoramica di Kramolín. A valle della diga la Moldava si restringe e prosegue verso Vyšší Brod.",
    "support": "Qui la regione di Lipno è intesa come area turistica intorno al bacino e all’alto corso della Moldava, non come unità amministrativa dai confini precisi. La mappa si apre volutamente su un’area ampia: ingrandisci per esplorare i singoli paesi e luoghi.",
    "cta": "Esplora la regione di Lipno sulla mappa",
    "discoveryHeading": "Luoghi da cui iniziare",
    "discoveryIntro": "Il bacino è lungo e ogni tratto offre un’esperienza diversa. Inizia dalla riva nord, dalla zona centrale di Černá v Pošumaví o dalla riva sud verso Frymburk e Lipno.",
    "back": "Torna alla Cechia",
    "tag": "REGIONE TURISTICA",
    "cards": [
      [
        "Horní Planá",
        "Riva nord, spiagge e paesaggi legati allo scrittore Adalbert Stifter.",
        "/?view=map&country=CZ&lat=48.767&lon=14.032&zoom=13"
      ],
      [
        "Černá v Pošumaví",
        "Penisole, baie e un buon punto di partenza per la parte centrale del lago.",
        "/?view=map&country=CZ&lat=48.745&lon=14.107&zoom=13"
      ],
      [
        "Frymburk",
        "Borgo storico su una penisola con vista sull’acqua.",
        "/?view=map&country=CZ&lat=48.660&lon=14.165&zoom=13"
      ],
      [
        "Lipno nad Vltavou",
        "Kramolín, il percorso tra le chiome degli alberi e la riva sud.",
        "/?view=map&country=CZ&lat=48.639&lon=14.229&zoom=13"
      ],
      [
        "Vyšší Brod",
        "Monastero cistercense e valle dell’alto corso della Moldava sotto il bacino.",
        "/?view=map&country=CZ&lat=48.615&lon=14.311&zoom=13"
      ],
      [
        "Vítkův hrádek",
        "Rovine di un castello in altura con ampie vedute sulla regione di Lipno.",
        "/?view=map&country=CZ&lat=48.652&lon=14.060&zoom=13"
      ]
    ]
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Lipno-regio – stuwmeer, Bohemer Woud en uitstapjes aan het water | Europe Explorer",
    "description": "Ontdek de Lipno-regio met het Lipno-stuwmeer, Horní Planá, Černá v Pošumaví, Frymburk, Lipno nad Vltavou en Vyšší Brod.",
    "eyebrow": "TSJECHIË · LIPNO-REGIO",
    "kicker": "Een meer, beboste heuvels en routes langs de Moldau",
    "hook": "De Lipno-regio is een landschap van water en weidse vergezichten over het Bohemer Woud. Het lange stuwmeer slingert tussen beboste hellingen, kleine havens en dorpen aan beide oevers. Horní Planá is verbonden met schrijver Adalbert Stifter, Frymburk combineert een historisch centrum met uitzicht over het water en Lipno nad Vltavou is een toegangspoort tot het uitzichtgebied van Kramolín. Beneden de dam wordt de Moldau weer smaller en stroomt zij verder richting Vyšší Brod.",
    "support": "Hier bedoelen we met de Lipno-regio het toeristische gebied rond het stuwmeer en de bovenloop van de Moldau, niet een bestuurlijke eenheid met exact vastgelegde grenzen. De kaart opent bewust op een brede schaal; zoom in om dorpen en bezienswaardigheden te verkennen.",
    "cta": "Ontdek de Lipno-regio op de kaart",
    "discoveryHeading": "Plekken om mee te beginnen",
    "discoveryIntro": "Het stuwmeer is lang en elk deel biedt een andere ervaring. Begin aan de noordelijke oever, in het centrale gebied bij Černá v Pošumaví of aan de zuidelijke oever bij Frymburk en Lipno.",
    "back": "Terug naar Tsjechië",
    "tag": "TOERISTISCHE REGIO",
    "cards": [
      [
        "Horní Planá",
        "Noordoever, stranden en landschappen die verbonden zijn met schrijver Adalbert Stifter.",
        "/?view=map&country=CZ&lat=48.767&lon=14.032&zoom=13"
      ],
      [
        "Černá v Pošumaví",
        "Schiereilanden, baaien en een goed vertrekpunt voor het centrale deel van het meer.",
        "/?view=map&country=CZ&lat=48.745&lon=14.107&zoom=13"
      ],
      [
        "Frymburk",
        "Historisch stadje op een schiereiland met uitzicht over het water.",
        "/?view=map&country=CZ&lat=48.660&lon=14.165&zoom=13"
      ],
      [
        "Lipno nad Vltavou",
        "Kramolín, het boomkroonpad en de zuidelijke oever van het meer.",
        "/?view=map&country=CZ&lat=48.639&lon=14.229&zoom=13"
      ],
      [
        "Vyšší Brod",
        "Cisterciënzerklooster en het dal van de bovenloop van de Moldau onder het stuwmeer.",
        "/?view=map&country=CZ&lat=48.615&lon=14.311&zoom=13"
      ],
      [
        "Vítkův hrádek",
        "Kasteelruïne op hoogte met weidse uitzichten over de Lipno-regio.",
        "/?view=map&country=CZ&lat=48.652&lon=14.060&zoom=13"
      ]
    ]
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })

  const region = regionRegistry.regions.find(item => item.id === 'cz-lipensko')
  if (!region || region.record_status !== 'active' || !['source_implemented', 'published'].includes(region.publication_status)) {
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  }

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'TouristDestination',
      name: NAME,
      alternateName: ['South Bohemia', 'Südböhmen', 'Bohemia del Sur', 'Bohême du Sud', 'Boemia meridionale', 'Zuid-Bohemen'],
      containedInPlace: { '@type': 'Country', name: 'Czechia' },
      description: t.description,
      url: canonical
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: lang === 'cs' ? 'Česká republika' : ({de:'Tschechien',en:'Czechia',es:'Chequia',fr:'Tchéquie',it:'Cechia',nl:'Tsjechië'}[lang]), item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: NAME, item: canonical }
      ]
    }
  ]
  const cards = t.cards.map(([name, description, route]) => '<a class="place-card" href="' + route + '&lang=' + lang + '"><span class="place-name">' + escapeHtml(name) + '</span><span class="place-description">' + escapeHtml(description) + '</span><span class="place-arrow" aria-hidden="true">↗</span></a>').join('')

  const html = `<!doctype html>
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
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{position:relative;overflow:hidden;min-height:500px;padding:clamp(54px,8vw,100px) clamp(24px,10vw,160px);display:flex;align-items:center;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.copy{max-width:850px;position:relative;z-index:2}.eyebrow,.kicker,.visual-label{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}.kicker{margin-top:27px;color:#9aabb7}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:790px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.78;margin:0}.hero-action{margin-top:28px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:250px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.art{position:absolute;right:7%;top:50%;transform:translateY(-50%);width:min(31vw,390px);height:300px;opacity:.92}.orb{position:absolute;inset:32px 50px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#42647a,#203b50 58%,#172a3b);box-shadow:inset -20px -12px 35px #0b1724,0 0 65px #294b6144}.grid-lines{position:absolute;inset:0;border-radius:50%;background:repeating-linear-gradient(0deg,transparent 0 27px,#b1c1c51c 28px 29px),repeating-linear-gradient(90deg,transparent 0 27px,#b1c1c51c 28px 29px);transform:rotate(-18deg)}.orbit{position:absolute;left:14px;top:93px;width:360px;height:130px;border:1px solid #e3a35c66;border-radius:50%;transform:rotate(-28deg)}.orbit.two{transform:rotate(34deg);border-color:#8fa9b744}.pin{position:absolute;width:9px;height:9px;border-radius:50%;background:#f2a65a;box-shadow:0 0 0 7px #f2a65a25}.pin.one{top:83px;left:166px}.pin.two{top:153px;left:243px}.pin.three{top:194px;left:112px}.visual-label{position:absolute;color:#d2a36f;font-size:9px}.visual-label.a{right:0;top:15px}.visual-label.b{left:0;bottom:13px}.discovery{padding:52px clamp(24px,10vw,160px) 76px}.discovery h2{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.discovery-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 28px;max-width:820px}.place-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.place-card{position:relative;display:flex;flex-direction:column;gap:12px;min-height:158px;padding:20px 19px;border:1px solid #2b4052;border-radius:4px;background:#142437;color:#f0eee8;text-decoration:none;transition:border-color .15s,transform .15s}.place-card:hover{border-color:#f2a65a;transform:translateY(-2px)}.place-name{font:600 16px Manrope,sans-serif;padding-right:20px}.place-description{color:#aab7c0;font-size:13px;line-height:1.55}.place-arrow{position:absolute;right:17px;top:18px;color:#f2a65a;font-size:17px}.parent-link{display:inline-flex;margin-top:30px;color:#f2b36e;text-decoration:none;font-weight:700}.parent-link:hover{text-decoration:underline}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:950px){.place-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.art{right:-55px;opacity:.26}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:62px 23px 54px;min-height:0}.hero h1{letter-spacing:-1.8px}.hook{font-size:16px;line-height:1.65}.art{right:-155px;top:52%;opacity:.18}.cta{width:100%;min-width:0}.discovery{padding:38px 23px 52px}.place-grid{grid-template-columns:1fr}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="copy"><nav class="eyebrow" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(lang === 'cs' ? 'Česká republika' : ({de:'Tschechien',en:'Czechia',es:'Chequia',fr:'Tchéquie',it:'Cechia',nl:'Tsjechië'}[lang]))}</a><span aria-hidden="true">›</span><span aria-current="page">${escapeHtml(t.eyebrow.split(' · ')[1])}</span></nav><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(NAME)}</h1><p class="hook">${escapeHtml(t.hook)}</p><p class="hook" style="font-size:14px;margin-top:18px;color:#9eafb9">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><div class="art" aria-hidden="true"><div class="orb"><div class="grid-lines"></div><i class="pin one"></i><i class="pin two"></i><i class="pin three"></i></div><div class="orbit"></div><div class="orbit two"></div><span class="visual-label a">${escapeHtml(t.tag)}</span><span class="visual-label b">48.745° N · 14.107° E</span></div></section>
<section class="discovery" aria-labelledby="discovery-heading"><h2 id="discovery-heading">${escapeHtml(t.discoveryHeading)}</h2><p class="discovery-intro">${escapeHtml(t.discoveryIntro)}</p><div class="place-grid">${cards}</div><a class="parent-link" href="/${lang}/places/czechia">← ${escapeHtml(t.back)}</a></section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
