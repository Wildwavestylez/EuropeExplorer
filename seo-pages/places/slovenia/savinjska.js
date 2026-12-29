import regionRegistry from '../../../data/geography/regions.json' with { type: 'json' }
import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/slovenia/savinjska'
const REGION_ID = 'si-savinjska'
const CENTER = { lat: 46.2, lon: 15.1, zoom: 9 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION = regionRegistry.regions.find(region => region.id === REGION_ID)

const LANGS = {
  "cs": {
    "locale": "cs_SI",
    "name": "Savinjska",
    "title": "Savinjska – údolí řeky Savinja, Celje, lázně a alpská údolí | Europe Explorer",
    "description": "Objevte Savinjskou oblast Slovinska: historické Celje, údolí Savinje, chmelařskou krajinu Žalce, lázně i alpskou Logarskou dolinu.",
    "kicker": "Slovinsko mezi alpskými údolími, řekou Savinja a zelenou nížinou",
    "hook": "Savinjska spojuje několik velmi odlišných krajin středního a severního Slovinska. V dolní části údolí Savinje leží Celje, město s výrazným středověkým hradem, a Žalec, jehož okolí je spojené s pěstováním chmele a slovinskou pivovarnickou tradicí. Směrem na sever se krajina zvedá k horní Savinjské dolině, kde se mezi Kamnicko-Savinjskými Alpami otevírá Logarská dolina, chráněná ledovcová krajina s vodopádem Rinka, horskými stezkami a tradičními usedlostmi. Region doplňují lázeňská místa, lesy, řeka a města, která připomínají průmyslovou i kulturní proměnu Slovinska. Savinjska je cestou od historických měst přes zelenou zemědělskou krajinu až k alpským panoramatům.",
    "scope": "Slovinský statistický region Savinjska zahrnuje údolí Savinje, Celje a Žalec, Velenje i horskou oblast Solčavy a Logarské doliny.",
    "cta": "Prozkoumat Savinjskou oblast na mapě",
    "areasHeading": "Čtyři tváře Savinjske",
    "areasIntro": "Od městského dědictví a chmelařských polí až k chráněným alpským údolím se region mění s tokem Savinje.",
    "placesHeading": "Města a místa k objevování",
    "placesIntro": "Přehled bude propojovat samostatné průvodce Europe Exploreru, jakmile budou jednotlivé stránky dokončené.",
    "emptyPlaces": "Městské a místní průvodce Savinjskou oblastí se budou postupně doplňovat po dokončení vlastních landing pages.",
    "back": "Zpět na průvodce Slovinskem",
    "tag": "SAVINJSKA · SLOVINSKO",
    "areas": [
      [
        "Celje a středověké dědictví",
        "Celje vyrůstá z dlouhé historie hrabat z Celje; nad městem se tyčí hradní areál a v centru se potkávají staré ulice s městským životem."
      ],
      [
        "Žalec a chmelařská krajina",
        "Dolní údolí Savinje je známé pěstováním chmele. Žalec propojuje zemědělskou tradici, místní historii a návštěvnické centrum slovinského chmelařství."
      ],
      [
        "Velenje a jezera",
        "Velenje připomíná modernější průmyslovou historii regionu, ale také proměnu krajiny kolem jezera a kulturního života města."
      ],
      [
        "Solčava a Logarská dolina",
        "Na severu se údolí zužuje pod Kamnicko-Savinjskými Alpami. Logarská dolina, vodopád Rinka a horské farmy představují chráněnou alpskou krajinu."
      ]
    ]
  },
  "de": {
    "locale": "de_SI",
    "name": "Savinjska",
    "title": "Savinjska – Savinja-Tal, Celje, Hopfenland und alpine Täler | Europe Explorer",
    "description": "Entdecken Sie Savinjska in Slowenien: das historische Celje, das Savinja-Tal, Žalecs Hopfenlandschaft, Thermen und das alpine Logar-Tal.",
    "kicker": "Slowenien zwischen Alpen Tälern, Savinja und grüner Ebene",
    "hook": "Savinjska verbindet sehr unterschiedliche Landschaften im mittleren und nördlichen Slowenien. Im unteren Savinja-Tal liegt Celje mit seiner markanten mittelalterlichen Burg; Žalec ist eng mit dem Hopfenanbau und der slowenischen Brautradition verbunden. Weiter im Norden steigt das Gelände zum oberen Savinja-Tal an. Zwischen den Steiner-Sanntaler Alpen öffnet sich das geschützte Logar-Tal, eine eiszeitlich geprägte Landschaft mit dem Rinka-Wasserfall, Bergwegen und traditionellen Höfen. Thermenorte, Wälder, der Fluss und Städte mit industrieller wie kultureller Geschichte ergänzen das Bild. Savinjska führt von historischen Stadtzentren über grüne Agrarlandschaften bis zu alpinen Panoramen.",
    "scope": "Die slowenische statistische Region Savinjska umfasst das Savinja-Tal, Celje und Žalec, Velenje sowie Solčava und das Logar-Tal.",
    "cta": "Savinjska auf der Karte entdecken",
    "areasHeading": "Vier Gesichter von Savinjska",
    "areasIntro": "Vom städtischen Erbe und Hopfenfeldern bis zu geschützten Alpentälern verändert sich die Region entlang der Savinja.",
    "placesHeading": "Städte und Orte zum Entdecken",
    "placesIntro": "Hier werden eigenständige Europe-Explorer-Führer verlinkt, sobald die jeweiligen Seiten fertiggestellt sind.",
    "emptyPlaces": "Stadt- und Ortsführer für Savinjska werden nach Fertigstellung ihrer eigenen Landingpages schrittweise ergänzt.",
    "back": "Zurück zum Slowenien-Reiseführer",
    "tag": "SAVINJSKA · SLOWENIEN",
    "areas": [
      [
        "Celje und mittelalterliches Erbe",
        "Celje blickt auf die Geschichte der Grafen von Cilli zurück. Über der Stadt liegt die Burg, während im Zentrum historische Gassen und modernes Stadtleben zusammentreffen."
      ],
      [
        "Žalec und Hopfenlandschaft",
        "Das untere Savinja-Tal ist für den Hopfenanbau bekannt. Žalec verbindet Landwirtschaft, Ortsgeschichte und ein Besucherzentrum zur slowenischen Hopfenkultur."
      ],
      [
        "Velenje und die Seen",
        "Velenje erzählt von der jüngeren Industriegeschichte der Region und zugleich vom Wandel der Landschaft rund um den See und das kulturelle Stadtleben."
      ],
      [
        "Solčava und das Logar-Tal",
        "Im Norden verengt sich das Tal unter den Steiner-Sanntaler Alpen. Das Logar-Tal, der Rinka-Wasserfall und Bergbauernhöfe stehen für geschützte alpine Natur."
      ]
    ]
  },
  "en": {
    "locale": "en_SI",
    "name": "Savinjska",
    "title": "Savinjska – the Savinja Valley, Celje, hop country and Alpine valleys | Europe Explorer",
    "description": "Explore Slovenia’s Savinjska region: historic Celje, the Savinja Valley, Žalec’s hop-growing landscape, thermal resorts and the Alpine Logar Valley.",
    "kicker": "Slovenia between Alpine valleys, the Savinja River and green lowlands",
    "hook": "Savinjska brings together several contrasting landscapes in central and northern Slovenia. In the lower Savinja Valley, Celje is known for its striking medieval castle, while Žalec is closely linked with hop cultivation and Slovenia’s brewing heritage. Farther north, the valley climbs towards the Upper Savinja and the Kamnik–Savinja Alps, where the protected Logar Valley opens into a glacial landscape of the Rinka waterfall, mountain trails and traditional farms. Thermal towns, forests, the river and settlements shaped by industrial and cultural change complete the picture. Savinjska is a journey from historic urban centres through green agricultural country to high Alpine scenery.",
    "scope": "Slovenia’s Savinjska statistical region covers the Savinja Valley, Celje and Žalec, Velenje, and the mountain area around Solčava and the Logar Valley.",
    "cta": "Explore Savinjska on the map",
    "areasHeading": "Four sides of Savinjska",
    "areasIntro": "From urban heritage and hop fields to protected Alpine valleys, the region changes along the Savinja.",
    "placesHeading": "Towns and places to explore",
    "placesIntro": "This overview will link to individual Europe Explorer guides as their landing pages are completed.",
    "emptyPlaces": "Town and place guides for Savinjska will be added gradually as their individual landing pages are completed.",
    "back": "Back to the Slovenia guide",
    "tag": "SAVINJSKA · SLOVENIA",
    "areas": [
      [
        "Celje and medieval heritage",
        "Celje carries the legacy of the Counts of Celje. Its castle rises above the town, while historic streets meet contemporary city life below."
      ],
      [
        "Žalec and hop country",
        "The lower Savinja Valley is known for growing hops. Žalec brings together farming traditions, local history and a visitor centre dedicated to Slovenian hop culture."
      ],
      [
        "Velenje and its lakes",
        "Velenje reflects the region’s modern industrial history and the changing landscape around its lake, alongside a lively cultural scene."
      ],
      [
        "Solčava and the Logar Valley",
        "In the north, the valley narrows beneath the Kamnik–Savinja Alps. The Logar Valley, Rinka waterfall and mountain farms represent protected Alpine scenery."
      ]
    ]
  },
  "es": {
    "locale": "es_SI",
    "name": "Savinjska",
    "title": "Savinjska – valle del Savinja, Celje, campos de lúpulo y valles alpinos | Europe Explorer",
    "description": "Descubre Savinjska, en Eslovenia: la histórica Celje, el valle del Savinja, los campos de lúpulo de Žalec, balnearios y el valle alpino de Logar.",
    "kicker": "Eslovenia entre valles alpinos, el río Savinja y verdes llanuras",
    "hook": "Savinjska reúne paisajes muy distintos del centro y norte de Eslovenia. En el bajo valle del Savinja se encuentra Celje, con su destacado castillo medieval, mientras Žalec está ligada al cultivo del lúpulo y a la tradición cervecera eslovena. Más al norte, el valle asciende hacia la Alta Savinja y los Alpes de Kamnik y Savinja, donde aparece el protegido valle de Logar, un paisaje glaciar con la cascada Rinka, rutas de montaña y granjas tradicionales. Balnearios, bosques, el río y ciudades marcadas por la transformación industrial y cultural completan la región. Savinjska permite pasar de centros históricos a campos verdes y panoramas alpinos.",
    "scope": "La región estadística eslovena de Savinjska comprende el valle del Savinja, Celje y Žalec, Velenje y la zona montañosa de Solčava y el valle de Logar.",
    "cta": "Explorar Savinjska en el mapa",
    "areasHeading": "Cuatro paisajes de Savinjska",
    "areasIntro": "Del patrimonio urbano y los campos de lúpulo a los valles alpinos protegidos, la región cambia siguiendo el Savinja.",
    "placesHeading": "Ciudades y lugares por descubrir",
    "placesIntro": "Esta página enlazará con guías individuales de Europe Explorer cuando estén terminadas.",
    "emptyPlaces": "Las guías de ciudades y lugares de Savinjska se añadirán gradualmente cuando estén listas sus páginas individuales.",
    "back": "Volver a la guía de Eslovenia",
    "tag": "SAVINJSKA · ESLOVENIA",
    "areas": [
      [
        "Celje y el legado medieval",
        "Celje conserva la historia de los condes de Celje. Su castillo domina la ciudad y las calles históricas conviven con la vida urbana actual."
      ],
      [
        "Žalec y los campos de lúpulo",
        "El bajo valle del Savinja es conocido por el cultivo del lúpulo. Žalec combina tradición agrícola, historia local y un centro dedicado a la cultura eslovena del lúpulo."
      ],
      [
        "Velenje y sus lagos",
        "Velenje refleja la historia industrial más reciente de la región y la transformación del paisaje alrededor del lago, junto con su vida cultural."
      ],
      [
        "Solčava y el valle de Logar",
        "Al norte, el valle se estrecha bajo los Alpes de Kamnik y Savinja. El valle de Logar, la cascada Rinka y las granjas de montaña muestran una naturaleza alpina protegida."
      ]
    ]
  },
  "fr": {
    "locale": "fr_SI",
    "name": "Savinjska",
    "title": "Savinjska – vallée de la Savinja, Celje, houblon et vallées alpines | Europe Explorer",
    "description": "Découvrez la région slovène de Savinjska : Celje historique, vallée de la Savinja, houblonnières de Žalec, stations thermales et vallée alpine de Logar.",
    "kicker": "La Slovénie entre vallées alpines, rivière Savinja et plaines verdoyantes",
    "hook": "Savinjska réunit des paysages contrastés du centre et du nord de la Slovénie. Dans la basse vallée de la Savinja, Celje se distingue par son château médiéval, tandis que Žalec est liée à la culture du houblon et à la tradition brassicole slovène. Plus au nord, la vallée remonte vers la Haute Savinja et les Alpes de Kamnik et de Savinja. La vallée protégée de Logar dévoile un paysage glaciaire avec la cascade de Rinka, des sentiers de montagne et des fermes traditionnelles. Stations thermales, forêts, rivière et villes marquées par les transformations industrielles et culturelles complètent la région. Savinjska mène des centres historiques aux campagnes verdoyantes puis aux panoramas alpins.",
    "scope": "La région statistique slovène de Savinjska comprend la vallée de la Savinja, Celje et Žalec, Velenje ainsi que Solčava et la vallée de Logar.",
    "cta": "Explorer Savinjska sur la carte",
    "areasHeading": "Quatre paysages de Savinjska",
    "areasIntro": "Du patrimoine urbain aux champs de houblon et aux vallées alpines protégées, la région évolue le long de la Savinja.",
    "placesHeading": "Villes et lieux à découvrir",
    "placesIntro": "Cette page reliera les guides Europe Explorer individuels dès que leurs landing pages seront terminées.",
    "emptyPlaces": "Les guides des villes et lieux de Savinjska seront ajoutés progressivement lorsque leurs pages individuelles seront prêtes.",
    "back": "Retour au guide de Slovénie",
    "tag": "SAVINJSKA · SLOVÉNIE",
    "areas": [
      [
        "Celje et l’héritage médiéval",
        "Celje porte l’histoire des comtes de Celje. Son château domine la ville, tandis que les ruelles historiques côtoient la vie urbaine contemporaine."
      ],
      [
        "Žalec et les champs de houblon",
        "La basse vallée de la Savinja est connue pour le houblon. Žalec associe traditions agricoles, histoire locale et centre consacré à la culture slovène du houblon."
      ],
      [
        "Velenje et ses lacs",
        "Velenje évoque l’histoire industrielle récente de la région et la transformation du paysage autour du lac, avec une vie culturelle dynamique."
      ],
      [
        "Solčava et la vallée de Logar",
        "Au nord, la vallée se resserre sous les Alpes de Kamnik et de Savinja. La vallée de Logar, la cascade de Rinka et les fermes de montagne illustrent une nature alpine protégée."
      ]
    ]
  },
  "it": {
    "locale": "it_SI",
    "name": "Savinjska",
    "title": "Savinjska – valle della Savinja, Celje, campi di luppolo e valli alpine | Europe Explorer",
    "description": "Scopri la regione slovena di Savinjska: la storica Celje, la valle della Savinja, i campi di luppolo di Žalec, le terme e la valle alpina di Logar.",
    "kicker": "Slovenia tra valli alpine, fiume Savinja e pianure verdi",
    "hook": "Savinjska riunisce paesaggi molto diversi nel centro e nel nord della Slovenia. Nella bassa valle della Savinja si trova Celje, con il suo importante castello medievale, mentre Žalec è legata alla coltivazione del luppolo e alla tradizione birraria slovena. Più a nord la valle sale verso l’Alta Savinja e le Alpi di Kamnik e della Savinja, dove si apre la protetta valle di Logar, un paesaggio glaciale con la cascata Rinka, sentieri montani e fattorie tradizionali. Terme, foreste, il fiume e città segnate dalle trasformazioni industriali e culturali completano la regione. Savinjska conduce dai centri storici alle campagne verdi e poi ai panorami alpini.",
    "scope": "La regione statistica slovena di Savinjska comprende la valle della Savinja, Celje e Žalec, Velenje e l’area montana di Solčava e della valle di Logar.",
    "cta": "Esplora Savinjska sulla mappa",
    "areasHeading": "Quattro paesaggi di Savinjska",
    "areasIntro": "Dal patrimonio urbano ai campi di luppolo e alle valli alpine protette, la regione cambia seguendo la Savinja.",
    "placesHeading": "Città e luoghi da scoprire",
    "placesIntro": "La panoramica collegherà le guide individuali di Europe Explorer non appena le relative landing page saranno completate.",
    "emptyPlaces": "Le guide di città e luoghi di Savinjska saranno aggiunte gradualmente al completamento delle singole pagine.",
    "back": "Torna alla guida della Slovenia",
    "tag": "SAVINJSKA · SLOVENIA",
    "areas": [
      [
        "Celje e il patrimonio medievale",
        "Celje conserva la storia dei conti di Celje. Il castello domina la città e le strade storiche si intrecciano con la vita urbana contemporanea."
      ],
      [
        "Žalec e i campi di luppolo",
        "La bassa valle della Savinja è nota per il luppolo. Žalec unisce tradizione agricola, storia locale e un centro dedicato alla cultura slovena del luppolo."
      ],
      [
        "Velenje e i suoi laghi",
        "Velenje racconta la storia industriale più recente della regione e la trasformazione del paesaggio attorno al lago, insieme a una vivace scena culturale."
      ],
      [
        "Solčava e la valle di Logar",
        "A nord la valle si restringe sotto le Alpi di Kamnik e della Savinja. La valle di Logar, la cascata Rinka e le fattorie montane rappresentano una natura alpina protetta."
      ]
    ]
  },
  "nl": {
    "locale": "nl_SI",
    "name": "Savinjska",
    "title": "Savinjska – Savinja-vallei, Celje, hopvelden en Alpenvalleien | Europe Explorer",
    "description": "Ontdek Savinjska in Slovenië: het historische Celje, de Savinja-vallei, hopland rond Žalec, thermale badplaatsen en de Alpenvallei Logar.",
    "kicker": "Slovenië tussen Alpenvalleien, de Savinja en groene laaglanden",
    "hook": "Savinjska brengt uiteenlopende landschappen in centraal en noordelijk Slovenië samen. In de benedenvallei van de Savinja ligt Celje met zijn markante middeleeuwse kasteel; Žalec is verbonden met hopteelt en de Sloveense brouwtraditie. Verder naar het noorden stijgt de vallei naar de bovenloop van de Savinja en de Kamnik-Savinja-Alpen. Daar ligt de beschermde Logar-vallei, een gletsjerlandschap met de Rinka-waterval, bergpaden en traditionele boerderijen. Thermale plaatsen, bossen, de rivier en steden met een industriële en culturele geschiedenis maken het beeld compleet. Savinjska voert van historische stadscentra via groene landbouwgebieden naar alpiene panorama’s.",
    "scope": "De Sloveense statistische regio Savinjska omvat de Savinja-vallei, Celje en Žalec, Velenje en het berggebied rond Solčava en de Logar-vallei.",
    "cta": "Ontdek Savinjska op de kaart",
    "areasHeading": "Vier kanten van Savinjska",
    "areasIntro": "Van stedelijk erfgoed en hopvelden tot beschermde Alpenvalleien verandert de regio langs de Savinja.",
    "placesHeading": "Steden en plaatsen om te ontdekken",
    "placesIntro": "Dit overzicht verwijst naar afzonderlijke Europe Explorer-gidsen zodra de bijbehorende landingspagina’s klaar zijn.",
    "emptyPlaces": "Stads- en plaatsgidsen voor Savinjska worden geleidelijk toegevoegd zodra hun eigen landingspagina’s klaar zijn.",
    "back": "Terug naar de Slovenië-gids",
    "tag": "SAVINJSKA · SLOVENIË",
    "areas": [
      [
        "Celje en middeleeuws erfgoed",
        "Celje draagt de geschiedenis van de graven van Celje. Het kasteel torent boven de stad uit, terwijl historische straten samengaan met het moderne stadsleven."
      ],
      [
        "Žalec en hopland",
        "De benedenvallei van de Savinja staat bekend om hopteelt. Žalec verbindt landbouwtradities, lokale geschiedenis en een bezoekerscentrum over de Sloveense hopcultuur."
      ],
      [
        "Velenje en de meren",
        "Velenje weerspiegelt de moderne industriële geschiedenis van de regio en de veranderende omgeving rond het meer, naast een levendig cultureel leven."
      ],
      [
        "Solčava en de Logar-vallei",
        "In het noorden wordt de vallei smaller onder de Kamnik-Savinja-Alpen. De Logar-vallei, Rinka-waterval en bergboerderijen tonen beschermd alpien landschap."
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

// Regional overview for Savinjska; editorial coverage spans the lower Savinja valley and the Alpine Upper Savinja.
