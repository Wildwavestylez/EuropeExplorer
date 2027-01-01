import regionRegistry from '../../../data/geography/regions.json' with { type: 'json' }
import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
const SITE = 'https://europe-explorer.org'
const SLUG = '/places/france/grand-est'
const NAME = 'Grand Est'
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

const LANGS = const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Grand Est – Alsasko, Champagne a Lotrinsko | Europe Explorer",
    "description": "Objevte Grand Est: Alsasko, Champagne, Lotrinsko, historická města, vinice a krajinu na východě Francie.",
    "eyebrow": "FRANCIE · GRAND EST",
    "kicker": "Východní Francie mezi Rýnem, Champagne a Vogézami",
    "hook": "Grand Est vznikl v roce 2016 sloučením Alsaska, Champagne-Ardenne a Lotrinska. Region na východě Francie propojuje krajinu Rýna, pohoří Vogézy, vinice Champagne a Alsaska i průmyslová a univerzitní města. Strasbourg připomíná evropské instituce a hrázděnou architekturu Alsaska, Reims je spojen s korunovacemi francouzských králů a Champagne, zatímco Nancy uchovává mimořádný soubor barokního a secesního umění. Metz nabízí katedrálu s rozsáhlými vitrážemi a Charleville-Mézières zase Place Ducale a odkaz básníka Arthura Rimbauda. Grand Est je regionem hranic, výměny kultur, vinařských tradic a výrazných historických měst.",
    "support": "Tento rozcestník představuje administrativní region Grand Est a odkazuje na samostatné průvodce měst. Region sám není samostatnou mapovou destinací.",
    "cta": "Prozkoumat region",
    "discoveryHeading": "Města a místa Grand Est",
    "discoveryIntro": "Začněte v Charleville-Mézières, pokračujte do Sedanu a objevte historické centrum Troyes. Haguenau, Colmar, Mulhouse, Épinal a Saint-Dié-des-Vosges doplňují průvodce po Alsasku a Lotrinsku.",
    "back": "Zpět na Francii",
    "tag": "REGIONÁLNÍ PRŮVODCE",
    "cards": [
      [
        "Charleville-Mézières",
        "/places/france/charleville-mezieres"
      ],
      [
        "Sedan",
        "/places/france/sedan"
      ],
      [
        "Troyes",
        "/places/france/troyes"
      ],
      [
        "Chaumont",
        "/places/france/chaumont"
      ],
      [
        "Nancy",
        "/places/france/nancy"
      ],
      [
        "Vandœuvre-lès-Nancy",
        "/places/france/vandoeuvre-les-nancy"
      ],
      [
        "Bar-le-Duc",
        "/places/france/bar-le-duc"
      ],
      [
        "Verdun",
        "/places/france/verdun"
      ],
      [
        "Metz",
        "/places/france/metz"
      ],
      [
        "Thionville",
        "/places/france/thionville"
      ],
      [
        "Saint-Dizier",
        "/places/france/saint-dizier"
      ],
      [
        "Haguenau",
        "/places/france/haguenau"
      ],
      [
        "Colmar",
        "/places/france/colmar"
      ],
      [
        "Mulhouse",
        "/places/france/mulhouse"
      ],
      [
        "Épinal",
        "/places/france/epinal"
      ],
      [
        "Saint-Dié-des-Vosges",
        "/places/france/saint-die-des-vosges"
      ]
    ]
  },
  "de": {
    "locale": "de_DE",
    "title": "Grand Est – Elsass, Champagne und Lothringen | Europe Explorer",
    "description": "Entdecken Sie Grand Est mit Elsass, Champagne, Lothringen, historischen Städten, Weinbergen und Landschaften im Osten Frankreichs.",
    "eyebrow": "FRANKREICH · GRAND EST",
    "kicker": "Ostfrankreich zwischen Rhein, Champagne und Vogesen",
    "hook": "Grand Est entstand 2016 durch den Zusammenschluss von Elsass, Champagne-Ardenne und Lothringen. Die Region im Osten Frankreichs verbindet die Landschaft am Rhein, die Vogesen, die Weinberge der Champagne und des Elsass sowie Industrie- und Universitätsstädte. Straßburg steht für europäische Institutionen und Fachwerkarchitektur, Reims für die Krönungen französischer Könige und die Champagne, während Nancy ein herausragendes Ensemble aus Barock und Jugendstil bewahrt. Metz beeindruckt mit einer Kathedrale voller Glasfenster; Charleville-Mézières ist für die Place Ducale und den Dichter Arthur Rimbaud bekannt. Grand Est ist eine Region der Grenzen, des kulturellen Austauschs, der Weintraditionen und markanter historischer Städte.",
    "support": "Dieser Wegweiser stellt die Verwaltungsregion Grand Est vor und verweist auf eigene Stadtführer. Die Region selbst ist kein eigenständiges Kartenziel.",
    "cta": "Region entdecken",
    "discoveryHeading": "Städte und Orte in Grand Est",
    "discoveryIntro": "Beginnen Sie in Charleville-Mézières, besuchen Sie Sedan und entdecken Sie die Altstadt von Troyes. Haguenau, Colmar, Mulhouse, Épinal und Saint-Dié-des-Vosges ergänzen die Stadtführer für Elsass und Lothringen.",
    "back": "Zurück nach Frankreich",
    "tag": "REGIONALER REISEFÜHRER",
    "cards": [
      [
        "Charleville-Mézières",
        "/places/france/charleville-mezieres"
      ],
      [
        "Sedan",
        "/places/france/sedan"
      ],
      [
        "Troyes",
        "/places/france/troyes"
      ],
      [
        "Chaumont",
        "/places/france/chaumont"
      ],
      [
        "Nancy",
        "/places/france/nancy"
      ],
      [
        "Vandœuvre-lès-Nancy",
        "/places/france/vandoeuvre-les-nancy"
      ],
      [
        "Bar-le-Duc",
        "/places/france/bar-le-duc"
      ],
      [
        "Verdun",
        "/places/france/verdun"
      ],
      [
        "Metz",
        "/places/france/metz"
      ],
      [
        "Thionville",
        "/places/france/thionville"
      ],
      [
        "Saint-Dizier",
        "/places/france/saint-dizier"
      ],
      [
        "Haguenau",
        "/places/france/haguenau"
      ],
      [
        "Colmar",
        "/places/france/colmar"
      ],
      [
        "Mulhouse",
        "/places/france/mulhouse"
      ],
      [
        "Épinal",
        "/places/france/epinal"
      ],
      [
        "Saint-Dié-des-Vosges",
        "/places/france/saint-die-des-vosges"
      ]
    ]
  },
  "en": {
    "locale": "en_US",
    "title": "Grand Est – Alsace, Champagne and Lorraine | Europe Explorer",
    "description": "Discover Grand Est: Alsace, Champagne, Lorraine, historic cities, vineyards and landscapes in eastern France.",
    "eyebrow": "FRANCE · GRAND EST",
    "kicker": "Eastern France between the Rhine, Champagne and the Vosges",
    "hook": "Grand Est was created in 2016 by merging Alsace, Champagne-Ardenne and Lorraine. This region in eastern France brings together the Rhine landscape, the Vosges mountains, the vineyards of Champagne and Alsace, and industrial and university cities. Strasbourg is known for European institutions and Alsatian half-timbered architecture; Reims recalls the coronations of French kings and the Champagne tradition; Nancy preserves an exceptional legacy of Baroque and Art Nouveau design. Metz offers a cathedral famed for its stained glass, while Charleville-Mézières is associated with Place Ducale and the poet Arthur Rimbaud. Grand Est is a region of borders, cultural exchange, wine traditions and distinctive historic towns.",
    "support": "This directory introduces the administrative region of Grand Est and links to individual city guides. The region itself is not a standalone map destination.",
    "cta": "Explore the region",
    "discoveryHeading": "Cities and places in Grand Est",
    "discoveryIntro": "Start in Charleville-Mézières, continue to Sedan and explore the historic centre of Troyes. Haguenau, Colmar, Mulhouse, Épinal and Saint-Dié-des-Vosges add more city guides across Alsace and Lorraine.",
    "back": "Back to France",
    "tag": "REGIONAL GUIDE",
    "cards": [
      [
        "Charleville-Mézières",
        "/places/france/charleville-mezieres"
      ],
      [
        "Sedan",
        "/places/france/sedan"
      ],
      [
        "Troyes",
        "/places/france/troyes"
      ],
      [
        "Chaumont",
        "/places/france/chaumont"
      ],
      [
        "Nancy",
        "/places/france/nancy"
      ],
      [
        "Vandœuvre-lès-Nancy",
        "/places/france/vandoeuvre-les-nancy"
      ],
      [
        "Bar-le-Duc",
        "/places/france/bar-le-duc"
      ],
      [
        "Verdun",
        "/places/france/verdun"
      ],
      [
        "Metz",
        "/places/france/metz"
      ],
      [
        "Thionville",
        "/places/france/thionville"
      ],
      [
        "Saint-Dizier",
        "/places/france/saint-dizier"
      ],
      [
        "Haguenau",
        "/places/france/haguenau"
      ],
      [
        "Colmar",
        "/places/france/colmar"
      ],
      [
        "Mulhouse",
        "/places/france/mulhouse"
      ],
      [
        "Épinal",
        "/places/france/epinal"
      ],
      [
        "Saint-Dié-des-Vosges",
        "/places/france/saint-die-des-vosges"
      ]
    ]
  },
  "es": {
    "locale": "es_ES",
    "title": "Grand Est – Alsacia, Champaña y Lorena | Europe Explorer",
    "description": "Descubre Grand Est: Alsacia, Champaña, Lorena, ciudades históricas, viñedos y paisajes del este de Francia.",
    "eyebrow": "FRANCIA · GRAND EST",
    "kicker": "El este de Francia entre el Rin, Champaña y los Vosgos",
    "hook": "Grand Est nació en 2016 con la unión de Alsacia, Champaña-Ardenas y Lorena. Esta región del este de Francia reúne el paisaje del Rin, los Vosgos, los viñedos de Champaña y Alsacia y ciudades industriales y universitarias. Estrasburgo destaca por sus instituciones europeas y la arquitectura alsaciana de entramado de madera; Reims recuerda las coronaciones de los reyes franceses y la tradición de Champaña; Nancy conserva un extraordinario legado barroco y modernista. Metz ofrece una catedral famosa por sus vidrieras, mientras que Charleville-Mézières está ligada a la Place Ducale y al poeta Arthur Rimbaud. Grand Est es una región de fronteras, intercambio cultural, tradición vinícola y ciudades históricas singulares.",
    "support": "Este directorio presenta la región administrativa Grand Est y enlaza guías de ciudades. La región no es un destino cartográfico independiente.",
    "cta": "Explorar la región",
    "discoveryHeading": "Ciudades y lugares de Grand Est",
    "discoveryIntro": "Empieza en Charleville-Mézières, continúa hacia Sedan y descubre el centro histórico de Troyes. Haguenau, Colmar, Mulhouse, Épinal y Saint-Dié-des-Vosges amplían la selección de ciudades de Alsacia y Lorena.",
    "back": "Volver a Francia",
    "tag": "GUÍA REGIONAL",
    "cards": [
      [
        "Charleville-Mézières",
        "/places/france/charleville-mezieres"
      ],
      [
        "Sedan",
        "/places/france/sedan"
      ],
      [
        "Troyes",
        "/places/france/troyes"
      ],
      [
        "Chaumont",
        "/places/france/chaumont"
      ],
      [
        "Nancy",
        "/places/france/nancy"
      ],
      [
        "Vandœuvre-lès-Nancy",
        "/places/france/vandoeuvre-les-nancy"
      ],
      [
        "Bar-le-Duc",
        "/places/france/bar-le-duc"
      ],
      [
        "Verdun",
        "/places/france/verdun"
      ],
      [
        "Metz",
        "/places/france/metz"
      ],
      [
        "Thionville",
        "/places/france/thionville"
      ],
      [
        "Saint-Dizier",
        "/places/france/saint-dizier"
      ],
      [
        "Haguenau",
        "/places/france/haguenau"
      ],
      [
        "Colmar",
        "/places/france/colmar"
      ],
      [
        "Mulhouse",
        "/places/france/mulhouse"
      ],
      [
        "Épinal",
        "/places/france/epinal"
      ],
      [
        "Saint-Dié-des-Vosges",
        "/places/france/saint-die-des-vosges"
      ]
    ]
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Grand Est – Alsace, Champagne et Lorraine | Europe Explorer",
    "description": "Découvrez le Grand Est : Alsace, Champagne, Lorraine, villes historiques, vignobles et paysages de l’est de la France.",
    "eyebrow": "FRANCE · GRAND EST",
    "kicker": "L’est de la France entre Rhin, Champagne et Vosges",
    "hook": "Le Grand Est est créé en 2016 par la fusion de l’Alsace, de la Champagne-Ardenne et de la Lorraine. Cette région de l’est de la France réunit les paysages du Rhin, les Vosges, les vignobles de Champagne et d’Alsace ainsi que des villes industrielles et universitaires. Strasbourg est connue pour les institutions européennes et l’architecture à colombages alsacienne ; Reims évoque les sacres des rois de France et la tradition champenoise ; Nancy conserve un patrimoine exceptionnel baroque et Art nouveau. Metz possède une cathédrale célèbre pour ses vitraux, tandis que Charleville-Mézières est liée à la place Ducale et au poète Arthur Rimbaud. Le Grand Est est une région de frontières, d’échanges culturels, de traditions viticoles et de villes historiques singulières.",
    "support": "Ce répertoire présente la région administrative Grand Est et renvoie vers des guides de villes. La région n’est pas une destination cartographique autonome.",
    "cta": "Explorer la région",
    "discoveryHeading": "Villes et lieux du Grand Est",
    "discoveryIntro": "Commencez à Charleville-Mézières, poursuivez à Sedan et découvrez le centre historique de Troyes. Haguenau, Colmar, Mulhouse, Épinal et Saint-Dié-des-Vosges complètent les guides urbains d’Alsace et de Lorraine.",
    "back": "Retour en France",
    "tag": "GUIDE RÉGIONAL",
    "cards": [
      [
        "Charleville-Mézières",
        "/places/france/charleville-mezieres"
      ],
      [
        "Sedan",
        "/places/france/sedan"
      ],
      [
        "Troyes",
        "/places/france/troyes"
      ],
      [
        "Chaumont",
        "/places/france/chaumont"
      ],
      [
        "Nancy",
        "/places/france/nancy"
      ],
      [
        "Vandœuvre-lès-Nancy",
        "/places/france/vandoeuvre-les-nancy"
      ],
      [
        "Bar-le-Duc",
        "/places/france/bar-le-duc"
      ],
      [
        "Verdun",
        "/places/france/verdun"
      ],
      [
        "Metz",
        "/places/france/metz"
      ],
      [
        "Thionville",
        "/places/france/thionville"
      ],
      [
        "Saint-Dizier",
        "/places/france/saint-dizier"
      ],
      [
        "Haguenau",
        "/places/france/haguenau"
      ],
      [
        "Colmar",
        "/places/france/colmar"
      ],
      [
        "Mulhouse",
        "/places/france/mulhouse"
      ],
      [
        "Épinal",
        "/places/france/epinal"
      ],
      [
        "Saint-Dié-des-Vosges",
        "/places/france/saint-die-des-vosges"
      ]
    ]
  },
  "it": {
    "locale": "it_IT",
    "title": "Grand Est – Alsazia, Champagne e Lorena | Europe Explorer",
    "description": "Scopri il Grand Est: Alsazia, Champagne, Lorena, città storiche, vigneti e paesaggi della Francia orientale.",
    "eyebrow": "FRANCIA · GRAND EST",
    "kicker": "La Francia orientale tra Reno, Champagne e Vosgi",
    "hook": "Il Grand Est è nato nel 2016 dall’unione di Alsazia, Champagne-Ardenne e Lorena. Questa regione della Francia orientale riunisce il paesaggio del Reno, i Vosgi, i vigneti della Champagne e dell’Alsazia e città industriali e universitarie. Strasburgo è nota per le istituzioni europee e le case a graticcio alsaziane; Reims ricorda le incoronazioni dei re di Francia e la tradizione della Champagne; Nancy conserva un eccezionale patrimonio barocco e Art Nouveau. Metz offre una cattedrale celebre per le vetrate, mentre Charleville-Mézières è legata a Place Ducale e al poeta Arthur Rimbaud. Il Grand Est è una regione di confini, scambi culturali, tradizioni vinicole e città storiche distintive.",
    "support": "Questa guida presenta la regione amministrativa Grand Est e rimanda a guide dedicate alle città. La regione non è una destinazione cartografica autonoma.",
    "cta": "Esplora la regione",
    "discoveryHeading": "Città e luoghi del Grand Est",
    "discoveryIntro": "Inizia da Charleville-Mézières, prosegui verso Sedan e scopri il centro storico di Troyes. Haguenau, Colmar, Mulhouse, Épinal e Saint-Dié-des-Vosges arricchiscono le guide urbane di Alsazia e Lorena.",
    "back": "Torna in Francia",
    "tag": "GUIDA REGIONALE",
    "cards": [
      [
        "Charleville-Mézières",
        "/places/france/charleville-mezieres"
      ],
      [
        "Sedan",
        "/places/france/sedan"
      ],
      [
        "Troyes",
        "/places/france/troyes"
      ],
      [
        "Chaumont",
        "/places/france/chaumont"
      ],
      [
        "Nancy",
        "/places/france/nancy"
      ],
      [
        "Vandœuvre-lès-Nancy",
        "/places/france/vandoeuvre-les-nancy"
      ],
      [
        "Bar-le-Duc",
        "/places/france/bar-le-duc"
      ],
      [
        "Verdun",
        "/places/france/verdun"
      ],
      [
        "Metz",
        "/places/france/metz"
      ],
      [
        "Thionville",
        "/places/france/thionville"
      ],
      [
        "Saint-Dizier",
        "/places/france/saint-dizier"
      ],
      [
        "Haguenau",
        "/places/france/haguenau"
      ],
      [
        "Colmar",
        "/places/france/colmar"
      ],
      [
        "Mulhouse",
        "/places/france/mulhouse"
      ],
      [
        "Épinal",
        "/places/france/epinal"
      ],
      [
        "Saint-Dié-des-Vosges",
        "/places/france/saint-die-des-vosges"
      ]
    ]
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Grand Est – Elzas, Champagne en Lotharingen | Europe Explorer",
    "description": "Ontdek Grand Est: Elzas, Champagne, Lotharingen, historische steden, wijngaarden en landschappen in Oost-Frankrijk.",
    "eyebrow": "FRANKRIJK · GRAND EST",
    "kicker": "Oost-Frankrijk tussen de Rijn, Champagne en de Vogezen",
    "hook": "Grand Est ontstond in 2016 door de samenvoeging van Elzas, Champagne-Ardenne en Lotharingen. De regio in Oost-Frankrijk omvat het Rijnlandschap, de Vogezen, de wijngaarden van Champagne en Elzas en industriële en universiteitssteden. Straatsburg staat bekend om Europese instellingen en Elzasser vakwerkarchitectuur; Reims herinnert aan de kroningen van Franse koningen en de Champagne-traditie; Nancy bewaart een uitzonderlijk erfgoed van barok en art nouveau. Metz heeft een kathedraal die beroemd is om haar glas-in-loodramen, terwijl Charleville-Mézières verbonden is met de Place Ducale en dichter Arthur Rimbaud. Grand Est is een regio van grenzen, culturele uitwisseling, wijntradities en karakteristieke historische steden.",
    "support": "Deze gids introduceert de administratieve regio Grand Est en verwijst naar afzonderlijke stadsgidsen. De regio zelf is geen zelfstandige kaartbestemming.",
    "cta": "Ontdek de regio",
    "discoveryHeading": "Steden en plaatsen in Grand Est",
    "discoveryIntro": "Begin in Charleville-Mézières, reis verder naar Sedan en ontdek het historische centrum van Troyes. Haguenau, Colmar, Mulhouse, Épinal en Saint-Dié-des-Vosges vullen de stadsgidsen voor de Elzas en Lotharingen aan.",
    "back": "Terug naar Frankrijk",
    "tag": "REGIONALE GIDS",
    "cards": [
      [
        "Charleville-Mézières",
        "/places/france/charleville-mezieres"
      ],
      [
        "Sedan",
        "/places/france/sedan"
      ],
      [
        "Troyes",
        "/places/france/troyes"
      ],
      [
        "Chaumont",
        "/places/france/chaumont"
      ],
      [
        "Nancy",
        "/places/france/nancy"
      ],
      [
        "Vandœuvre-lès-Nancy",
        "/places/france/vandoeuvre-les-nancy"
      ],
      [
        "Bar-le-Duc",
        "/places/france/bar-le-duc"
      ],
      [
        "Verdun",
        "/places/france/verdun"
      ],
      [
        "Metz",
        "/places/france/metz"
      ],
      [
        "Thionville",
        "/places/france/thionville"
      ],
      [
        "Saint-Dizier",
        "/places/france/saint-dizier"
      ],
      [
        "Haguenau",
        "/places/france/haguenau"
      ],
      [
        "Colmar",
        "/places/france/colmar"
      ],
      [
        "Mulhouse",
        "/places/france/mulhouse"
      ],
      [
        "Épinal",
        "/places/france/epinal"
      ],
      [
        "Saint-Dié-des-Vosges",
        "/places/france/saint-die-des-vosges"
      ]
    ]
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })

  const region = regionRegistry.regions.find(item => item.id === 'fr-grand-est')
  if (!region || region.record_status !== 'active' || !['source_implemented', 'published'].includes(region.publication_status)) {
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  }

  const t = LANGS[lang]
  const pageName = t.title.split(' – ')[0]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'TouristDestination',
      name: NAME,
      alternateName: ['Grand Est', 'Alsace-Champagne-Ardenne-Lorraine'],
      containedInPlace: { '@type': 'Country', name: 'France' },
      description: t.description,
      url: canonical
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: lang === 'cs' ? 'Francie' : ({de:'Frankreich',en:'France',es:'Francia',fr:'France',it:'Francia',nl:'Frankrijk'}[lang]), item: SITE + '/' + lang + '/places/france' },
        { '@type': 'ListItem', position: 2, name: NAME, item: canonical }
      ]
    }
  ]
  const activeDestinationRoutes = new Set(destinationRegistry.destinations.filter(destination => destination.record_status === 'active' && ['source_implemented', 'published'].includes(destination.publication_status)).map(destination => destination.route))
  const cards = t.cards.map(([name, route]) => {
    const card = '<span class="place-name">' + escapeHtml(name) + '</span>'
    return activeDestinationRoutes.has(route)
      ? '<a class="place-card" href="/' + lang + route + '">' + card + '<span class="place-arrow" aria-hidden="true">↗</span></a>'
      : '<article class="place-card">' + card + '</article>'
  }).join('')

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
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{position:relative;overflow:hidden;min-height:500px;padding:clamp(54px,8vw,100px) clamp(24px,10vw,160px);display:flex;align-items:center;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.copy{max-width:850px;position:relative;z-index:2}.eyebrow,.kicker{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}.kicker{margin-top:27px;color:#9aabb7}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:790px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.78;margin:0}.hero-action{margin-top:28px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:250px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.discovery{padding:52px clamp(24px,10vw,160px) 76px}.discovery h2{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.discovery-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 28px;max-width:820px}.place-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}.place-card{position:relative;display:flex;align-items:center;min-height:50px;padding:11px 38px 11px 15px;border:1px solid #2b4052;border-radius:4px;background:#142437;color:#f0eee8;text-decoration:none;transition:border-color .15s,transform .15s}.place-card:hover{border-color:#f2a65a;transform:translateY(-2px)}.lipno-card{margin-top:10px;max-width:100%}.place-name{font:600 14px Manrope,sans-serif;padding-right:0}.place-description{display:none}.place-arrow{position:absolute;right:14px;top:50%;transform:translateY(-50%);color:#f2a65a;font-size:17px}.parent-link{display:inline-flex;margin-top:30px;color:#f2b36e;text-decoration:none;font-weight:700}.parent-link:hover{text-decoration:underline}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:950px){.place-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:62px 23px 54px;min-height:0}.hero h1{letter-spacing:-1.8px}.hook{font-size:16px;line-height:1.65}.cta{width:100%;min-width:0}.discovery{padding:38px 23px 52px}.place-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.place-card{min-height:48px;padding:10px 30px 10px 11px}.place-name{font-size:12px}.place-arrow{right:10px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/${lang}/places/france"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="copy"><nav class="eyebrow" aria-label="Breadcrumb"><a href="/${lang}/places/france">${escapeHtml(lang === 'cs' ? 'Francie' : ({de:'Frankreich',en:'France',es:'Francia',fr:'France',it:'Francia',nl:'Frankrijk'}[lang]))}</a><span aria-hidden="true">›</span><span aria-current="page">${escapeHtml(pageName)}</span></nav><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(pageName)}</h1><p class="hook">${escapeHtml(t.hook)}</p><p class="hook" style="font-size:14px;margin-top:18px;color:#9eafb9">${escapeHtml(t.support)}</p></div></section>
<section class="discovery" aria-labelledby="discovery-heading"><h2 id="discovery-heading">${escapeHtml(t.discoveryHeading)}</h2><p class="discovery-intro">${escapeHtml(t.discoveryIntro)}</p><div class="place-grid">${cards}</div><a class="parent-link" href="/${lang}/places/france">← ${escapeHtml(t.back)}</a></section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/france">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
