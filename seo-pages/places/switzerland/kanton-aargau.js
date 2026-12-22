import regionRegistry from '../../../data/geography/regions.json' with { type: 'json' }
import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/switzerland/kanton-aargau'
const REGION_ID = 'ch-kanton-aargau'
const CENTER = { lat: 47.3925, lon: 8.0442, zoom: 8 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION = regionRegistry.regions.find(region => region.id === REGION_ID)
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Aarau_Altstadt_2015-03-12_02.jpg?width=1800',
  filePage: 'https://commons.wikimedia.org/wiki/File:Aarau_Altstadt_2015-03-12_02.jpg',
  author: 'Lutz Fischer',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const LANGS = {
  "cs": {
    "locale": "cs_CH",
    "name": "Kanton Aargau",
    "title": "Kanton Aargau – hrady, římské dědictví a krajina řeky Aary",
    "description": "Poznejte Aargau: Aarau, římské Vindonissa, hrady Lenzburg a Habsburg, termální Baden a údolí řek.",
    "kicker": "Severní Švýcarsko mezi římskou minulostí, hrady a řekou Aarou",
    "hook": "Aargau leží na severu Švýcarska v krajině řek, úrodných údolí a zalesněných pahorků. Kantonální centrum Aarau láká malovanými štíty historických domů. Nedaleko Windisch leží Vindonissa, někdejší římský legionářský tábor, zatímco hrady Lenzburg a Habsburg připomínají středověké dějiny regionu. Baden proslulo termálními prameny a historickou rolí na obchodních trasách. Kanton tak spojuje archeologické stopy Říma, opevněná sídla i současná města podél Aary a jejích přítoků.",
    "scope": "Kanton vznikl roku 1803. Oficiální přehled pro rok 2026 uvádí 196 politických obcí a 11 okresů na ploše přibližně 1 404 km².",
    "cta": "Prozkoumat kanton na mapě",
    "heading": "Čtyři tváře kantonu Aargau",
    "intro": "Aarau, římské Vindonissa, hradní krajina a města podél řek a termálních pramenů",
    "areas": [
      [
        null,
        null
      ],
      [
        null,
        null
      ],
      [
        null,
        null
      ],
      [
        null,
        null
      ]
    ],
    "mapHeading": "Historické Aarau|Aarau se stalo hlavním městem kantonu v roce 1803. Staré město je známé malovanými štíty, věží Obertor a městským kostelem; řeka Aara dotváří jeho polohu.|Vindonissa a Římané|Ve Windischu leží Vindonissa, římský vojenský tábor z počátku 1. století. Archeologické nálezy přibližují život legionářů a význam římské přítomnosti v dnešním Švýcarsku.|Lenzburg a Habsburg|Hrad Lenzburg patří k výrazným dominantám regionu a nedaleký Habsburg připomíná původ dynastie, která ovlivnila evropské dějiny. Aargau je krajem desítek hradů, pevností a zřícenin.|Baden, Rheinfelden a řeky|Baden proslulo termálními prameny, Rheinfelden historickým centrem na Rýně. Aara, Reuss a Limmat formují údolí propojující města, zemědělskou krajinu i lesnaté pahorky",
    "mapText": "Objevujte Aargau na mapě",
    "placesHeading": "Mapa Europe Exploreru otevírá široký pohled na kanton u Aarau. Odtud můžete pokračovat k Vindonisse, hradům Lenzburg a Habsburg, lázním Baden i dalším městům a údolím.",
    "placesIntro": "Města a místa k objevování",
    "emptyPlaces": "Samostatné průvodce budeme doplňovat postupně. Zobrazí se zde pouze stránky Europe Exploreru, které jsou skutečně implementované.",
    "back": "Další průvodci pro kanton Aargau přibudou po dokončení vlastních lokalizovaných landing pages.",
    "tag": "Zpět na průvodce Švýcarskem",
    "breadcrumbHome": "KANTONÁLNÍ HUB",
    "imageAlt": "Švýcarsko"
  },
  "de": {
    "locale": "de_CH",
    "name": "Kanton Aargau",
    "title": "Kanton Aargau – Burgen, Römergeschichte und das Aaretal",
    "description": "Entdecken Sie Aarau, das römische Vindonissa, die Schlösser Lenzburg und Habsburg, Baden und die Flusslandschaften.",
    "kicker": "Die Nordschweiz zwischen römischem Erbe, Burgen und Aare",
    "hook": "Der Aargau liegt im Norden der Schweiz zwischen Flusstälern, fruchtbaren Ebenen und bewaldeten Hügeln. Die Kantonshauptstadt Aarau begeistert mit bemalten Dachgiebeln. Bei Windisch liegt Vindonissa, einst ein römisches Legionslager; Lenzburg und Habsburg erinnern an die mittelalterliche Machtgeschichte. Baden ist für seine Thermalquellen bekannt. So vereint der Kanton römische Archäologie, Burgen und moderne Städte entlang der Aare und ihrer Zuflüsse.",
    "scope": "Der Kanton entstand 1803. Der offizielle Überblick 2026 nennt 196 politische Gemeinden und 11 Bezirke auf rund 1.404 km².",
    "cta": "Kanton auf der Karte entdecken",
    "heading": "Vier Facetten des Kantons Aargau",
    "intro": "Aarau, römisches Vindonissa, Burgen und Städte an Flüssen und Thermalquellen",
    "areas": [
      [
        null,
        null
      ],
      [
        null,
        null
      ],
      [
        null,
        null
      ],
      [
        null,
        null
      ]
    ],
    "mapHeading": "Aarau – kantonales Zentrum|Aarau wurde 1803 Kantonshauptstadt. Die Altstadt ist für bemalte Dachgiebel, den Obertorturm und die Stadtkirche bekannt; die Aare prägt ihre Atmosphäre.|Vindonissa und Rom|In Windisch liegt Vindonissa, ein römisches Legionslager aus dem frühen 1. Jahrhundert. Funde erzählen vom Alltag der Legionäre und Roms Bedeutung in der heutigen Schweiz.|Lenzburg und Habsburg|Schloss Lenzburg gehört zu den markanten Wahrzeichen; Habsburg erinnert an den Ursprung einer Dynastie, die Europas Geschichte prägte. Der Aargau besitzt zahlreiche Burgen und Ruinen.|Baden, Rheinfelden und Aare|Baden ist für Thermalquellen bekannt, Rheinfelden für seine Altstadt am Rhein. Aare, Reuss und Limmat formen Täler zwischen Städten, Landwirtschaft und bewaldeten Hügeln.",
    "mapText": "Aargau auf der Karte entdecken",
    "placesHeading": "Die Karte öffnet mit einem weiten Blick auf den Kanton bei Aarau. Von dort können Sie Vindonissa, Lenzburg und Habsburg, Baden sowie weitere Städte und Täler erkunden.",
    "placesIntro": "Städte und Orte zum Entdecken",
    "emptyPlaces": "Eigene Reiseführer ergänzen wir nach und nach. Hier erscheinen nur tatsächlich implementierte Europe-Explorer-Seiten.",
    "back": "Weitere Aargau-Guides folgen, sobald ihre lokalisierten Landingpages fertig sind.",
    "tag": "Zurück zum Schweiz-Guide",
    "breadcrumbHome": "KANTONALER HUB",
    "imageAlt": "Schweiz"
  },
  "en": {
    "locale": "en_CH",
    "name": "Canton of Aargau",
    "title": "Canton of Aargau – castles, Roman heritage and the Aare valley",
    "description": "Explore Aarau, Roman Vindonissa, Lenzburg and Habsburg castles, Baden’s thermal springs and the Aare valley.",
    "kicker": "Northern Switzerland between Roman history, castles and the Aare",
    "hook": "Aargau lies in northern Switzerland among river valleys, fertile farmland and wooded hills. The cantonal capital Aarau is known for its painted gables. Nearby Windisch preserves Vindonissa, once a Roman legionary camp, while Lenzburg and Habsburg castles recall medieval power. Baden became famous for its thermal springs. Aargau brings together Roman archaeology, fortified strongholds and modern towns in landscapes shaped by the Aare and its tributaries.",
    "scope": "The canton was established in 1803. The official 2026 overview lists 196 political municipalities and 11 districts across about 1,404 km².",
    "cta": "Explore the canton on the map",
    "heading": "Four sides of Canton Aargau",
    "intro": "Historic Aarau, Roman Vindonissa, castle country and towns along rivers and thermal springs",
    "areas": [
      [
        null,
        null
      ],
      [
        null,
        null
      ],
      [
        null,
        null
      ],
      [
        null,
        null
      ]
    ],
    "mapHeading": "Aarau – cantonal centre|Aarau became the cantonal capital in 1803. Its old town is known for painted gables, the Obertor tower and town church, with the Aare shaping its setting.|Vindonissa and Roman heritage|Windisch is home to Vindonissa, a Roman military camp established in the early first century AD. Archaeological remains reveal legionary life and Rome’s presence in today’s Switzerland.|Lenzburg, Habsburg and castles|Lenzburg Castle is a striking landmark, while nearby Habsburg recalls the origins of a dynasty that shaped Europe. Aargau is home to numerous castles, fortresses and ruins.|Baden, Rheinfelden and the Aare|Baden is celebrated for thermal springs; Rheinfelden has a historic town on the Rhine. The Aare, Reuss and Limmat shape valleys connecting towns, farmland and wooded hills.",
    "mapText": "Discover Aargau on the map",
    "placesHeading": "The map opens with a broad view of the canton around Aarau. Explore Vindonissa, Lenzburg and Habsburg castles, Baden’s thermal baths and other towns and valleys.",
    "placesIntro": "Towns and places to discover",
    "emptyPlaces": "Dedicated guides will be added over time. Only Europe Explorer pages that have actually been implemented appear here.",
    "back": "More Aargau guides will appear as localized landing pages are completed.",
    "tag": "Back to the Switzerland guide",
    "breadcrumbHome": "CANTONAL HUB",
    "imageAlt": "Switzerland"
  },
  "es": {
    "locale": "es_CH",
    "name": "Cantón de Argovia",
    "title": "Cantón de Argovia – castillos, legado romano y valle del Aar",
    "description": "Descubra Aarau, la Vindonissa romana, los castillos de Lenzburg y Habsburgo, Baden y el valle del Aar.",
    "kicker": "El norte de Suiza entre la historia romana, los castillos y el Aar",
    "hook": "Argovia se encuentra en el norte de Suiza, entre valles fluviales, tierras fértiles y colinas boscosas. Aarau destaca por sus frontones pintados. Cerca de Windisch se conserva Vindonissa, antiguo campamento romano, mientras que Lenzburg y Habsburgo evocan el poder medieval. Baden es conocida por sus aguas termales. Argovia reúne arqueología romana, fortalezas y ciudades actuales en los paisajes del Aar y sus afluentes.",
    "scope": "El cantón se constituyó en 1803. El resumen oficial de 2026 registra 196 municipios y 11 distritos en unos 1.404 km².",
    "cta": "Explorar el cantón en el mapa",
    "heading": "Cuatro facetas de Argovia",
    "intro": "Aarau histórica, Vindonissa romana, castillos y ciudades junto a ríos y aguas termales",
    "areas": [
      [
        null,
        null
      ],
      [
        null,
        null
      ],
      [
        null,
        null
      ],
      [
        null,
        null
      ]
    ],
    "mapHeading": "Aarau – centro cantonal|Aarau se convirtió en capital cantonal en 1803. Su casco antiguo destaca por frontones pintados, la torre Obertor y la iglesia; el Aar define su entorno.|Vindonissa romana|En Windisch se encuentra Vindonissa, un campamento romano de comienzos del siglo I. Los restos arqueológicos muestran la vida de los legionarios y la presencia romana en Suiza.|Lenzburg, Habsburgo y castillos|El castillo de Lenzburg es uno de los monumentos más destacados; Habsburgo recuerda el origen de una dinastía influyente en Europa. Argovia conserva numerosos castillos y ruinas.|Baden, Rheinfelden y el Aar|Baden destaca por sus aguas termales y Rheinfelden por su casco histórico junto al Rin. Aar, Reuss y Limmat forman valles entre ciudades, campos y colinas boscosas.",
    "mapText": "Descubra Argovia en el mapa",
    "placesHeading": "El mapa se abre con una vista amplia del cantón alrededor de Aarau. Explore Vindonissa, los castillos de Lenzburg y Habsburgo, las termas de Baden y otros pueblos y valles.",
    "placesIntro": "Ciudades y lugares por descubrir",
    "emptyPlaces": "Los guías se incorporarán progresivamente. Aquí solo aparecen páginas de Europe Explorer ya implementadas.",
    "back": "Se añadirán más guías de Argovia cuando estén listas sus páginas localizadas.",
    "tag": "Volver a la guía de Suiza",
    "breadcrumbHome": "HUB CANTONAL",
    "imageAlt": "Suiza"
  },
  "fr": {
    "locale": "fr_CH",
    "name": "Canton d’Argovie",
    "title": "Canton d’Argovie – châteaux, héritage romain et vallée de l’Aar",
    "description": "Découvrez Aarau, Vindonissa romaine, les châteaux de Lenzbourg et de Habsbourg, Baden et la vallée de l’Aar.",
    "kicker": "Le nord de la Suisse entre héritage romain, châteaux et Aar",
    "hook": "L’Argovie se situe au nord de la Suisse, entre vallées fluviales, terres fertiles et collines boisées. Aarau séduit par ses pignons peints. À Windisch, Vindonissa conserve le souvenir d’un camp romain ; les châteaux de Lenzbourg et de Habsbourg évoquent le pouvoir médiéval. Baden est réputée pour ses sources thermales. Le canton réunit vestiges romains, forteresses et villes actuelles dans les paysages de l’Aar et de ses affluents.",
    "scope": "Le canton a été créé en 1803. Le portrait officiel de 2026 indique 196 communes et 11 districts sur environ 1 404 km².",
    "cta": "Explorer le canton sur la carte",
    "heading": "Quatre facettes de l’Argovie",
    "intro": "Aarau historique, Vindonissa romaine, châteaux et villes au bord des rivières et sources thermales",
    "areas": [
      [
        null,
        null
      ],
      [
        null,
        null
      ],
      [
        null,
        null
      ],
      [
        null,
        null
      ]
    ],
    "mapHeading": "Aarau – centre cantonal|Aarau devient capitale cantonale en 1803. Sa vieille ville est connue pour ses pignons peints, la tour Obertor et l’église ; l’Aar façonne son cadre.|Vindonissa romaine|Windisch abrite Vindonissa, un camp romain établi au début du Ier siècle. Les vestiges racontent la vie des légionnaires et la présence de Rome dans l’actuelle Suisse.|Lenzbourg, Habsbourg et châteaux|Le château de Lenzbourg compte parmi les monuments marquants ; Habsbourg rappelle l’origine d’une dynastie européenne. L’Argovie possède de nombreux châteaux et ruines.|Baden, Rheinfelden et l’Aar|Baden est célèbre pour ses sources thermales et Rheinfelden pour sa vieille ville sur le Rhin. Aar, Reuss et Limmat dessinent des vallées entre villes, campagnes et collines.",
    "mapText": "Découvrir l’Argovie sur la carte",
    "placesHeading": "La carte s’ouvre sur une vue large du canton autour d’Aarau. Découvrez Vindonissa, les châteaux de Lenzbourg et de Habsbourg, les bains de Baden et d’autres villes et vallées.",
    "placesIntro": "Villes et lieux à découvrir",
    "emptyPlaces": "Des guides seront ajoutés progressivement. Seules les pages Europe Explorer réellement mises en œuvre apparaissent ici.",
    "back": "D’autres guides de l’Argovie seront publiés lorsque leurs pages localisées seront prêtes.",
    "tag": "Retour au guide de la Suisse",
    "breadcrumbHome": "HUB CANTONAL",
    "imageAlt": "Suisse"
  },
  "it": {
    "locale": "it_CH",
    "name": "Cantone di Argovia",
    "title": "Cantone di Argovia – castelli, eredità romana e valle dell’Aar",
    "description": "Scoprite Aarau, Vindonissa romana, i castelli di Lenzburg e Habsburg, Baden e la valle dell’Aar.",
    "kicker": "La Svizzera settentrionale tra storia romana, castelli e Aar",
    "hook": "L’Argovia si trova nel nord della Svizzera, tra valli fluviali, campagne fertili e colline boscose. Aarau è nota per i frontoni dipinti. A Windisch si trova Vindonissa, antico accampamento romano; i castelli di Lenzburg e Habsburg ricordano il potere medievale. Baden è famosa per le sorgenti termali. Il cantone riunisce archeologia romana, fortezze e città contemporanee nei paesaggi dell’Aar e dei suoi affluenti.",
    "scope": "Il cantone fu istituito nel 1803. Il profilo ufficiale del 2026 indica 196 comuni e 11 distretti su circa 1.404 km².",
    "cta": "Esplorare il cantone sulla mappa",
    "heading": "Quattro volti del Cantone di Argovia",
    "intro": "Aarau storica, Vindonissa romana, castelli e città lungo fiumi e sorgenti termali",
    "areas": [
      [
        null,
        null
      ],
      [
        null,
        null
      ],
      [
        null,
        null
      ],
      [
        null,
        null
      ]
    ],
    "mapHeading": "Aarau – centro cantonale|Aarau divenne capitale cantonale nel 1803. Il centro storico è noto per i frontoni dipinti, la torre Obertor e la chiesa; l’Aar ne definisce il paesaggio.|Vindonissa romana|A Windisch si trova Vindonissa, un campo romano fondato all’inizio del I secolo d.C. I reperti raccontano la vita dei legionari e la presenza romana nell’attuale Svizzera.|Lenzburg, Habsburg e castelli|Il castello di Lenzburg è un monumento importante; Habsburg ricorda le origini di una dinastia che segnò l’Europa. L’Argovia conserva numerosi castelli e rovine.|Baden, Rheinfelden e Aar|Baden è celebre per le terme e Rheinfelden per il centro storico sul Reno. Aar, Reuss e Limmat formano valli tra città, campagne e colline boscose.",
    "mapText": "Scoprire l’Argovia sulla mappa",
    "placesHeading": "La mappa si apre con una vista ampia del cantone vicino ad Aarau. Esplorate Vindonissa, i castelli di Lenzburg e Habsburg, le terme di Baden e altri luoghi.",
    "placesIntro": "Città e luoghi da scoprire",
    "emptyPlaces": "Le guide saranno aggiunte progressivamente. Qui compaiono solo pagine Europe Explorer effettivamente implementate.",
    "back": "Altre guide dell’Argovia saranno pubblicate quando saranno pronte le pagine localizzate.",
    "tag": "Torna alla guida della Svizzera",
    "breadcrumbHome": "HUB CANTONALE",
    "imageAlt": "Svizzera"
  },
  "nl": {
    "locale": "nl_CH",
    "name": "Kanton Aargau",
    "title": "Kanton Aargau – kastelen, Romeins erfgoed en het Aaredal",
    "description": "Ontdek Aarau, Romeins Vindonissa, kastelen Lenzburg en Habsburg, Baden en het Aaredal.",
    "kicker": "Noord-Zwitserland tussen Romeinse geschiedenis, kastelen en de Aare",
    "hook": "Aargau ligt in het noorden van Zwitserland, tussen rivierdal­en, vruchtbare landbouwgrond en beboste heuvels. Hoofdstad Aarau staat bekend om beschilderde dakgevels. Bij Windisch ligt Vindonissa, ooit een Romeins legioenskamp; de kastelen Lenzburg en Habsburg herinneren aan middeleeuwse macht. Baden werd beroemd om zijn thermale bronnen. Zo brengt Aargau Romeinse archeologie, burchten en moderne steden samen in het landschap van de Aare en haar zijrivieren.",
    "scope": "Het kanton werd in 1803 gevormd. Het officiële overzicht voor 2026 vermeldt 196 politieke gemeenten en 11 districten op ongeveer 1.404 km².",
    "cta": "Ontdek het kanton op de kaart",
    "heading": "Vier gezichten van kanton Aargau",
    "intro": "Historisch Aarau, Romeins Vindonissa, kastelen en steden langs rivieren en thermale bronnen",
    "areas": [
      [
        null,
        null
      ],
      [
        null,
        null
      ],
      [
        null,
        null
      ],
      [
        null,
        null
      ]
    ],
    "mapHeading": "Aarau – kantonaal centrum|Aarau werd in 1803 de kantonhoofdstad. De oude stad staat bekend om beschilderde dakgevels, de Obertor-toren en de stadskerk; de Aare bepaalt de sfeer.|Vindonissa en Rome|In Windisch ligt Vindonissa, een Romeins militair kamp uit het begin van de eerste eeuw. Archeologische vondsten vertellen over legionairs en Romeinse aanwezigheid in het huidige Zwitserland.|Lenzburg, Habsburg en kastelen|Schloss Lenzburg is een opvallend historisch monument; Habsburg verwijst naar de oorsprong van een dynastie die Europa vormgaf. Aargau telt talrijke kastelen en ruïnes.|Baden, Rheinfelden en de Aare|Baden is bekend om thermale bronnen; Rheinfelden heeft een oude stad aan de Rijn. Aare, Reuss en Limmat vormen dalen tussen steden, landbouw en beboste heuvels.",
    "mapText": "Ontdek Aargau op de kaart",
    "placesHeading": "De kaart opent met een breed overzicht van het kanton rond Aarau. Ontdek Vindonissa, kastelen Lenzburg en Habsburg, de thermale baden van Baden en andere plaatsen.",
    "placesIntro": "Steden en plaatsen om te ontdekken",
    "emptyPlaces": "Eigen gidsen worden geleidelijk toegevoegd. Hier verschijnen alleen Europe Explorer-pagina’s die daadwerkelijk zijn geïmplementeerd.",
    "back": "Meer Aargau-gidsen verschijnen zodra hun gelokaliseerde landingspagina’s klaar zijn.",
    "tag": "Terug naar de Zwitserland-gids",
    "breadcrumbHome": "KANTONALE HUB",
    "imageAlt": "Zwitserland"
  }
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang) || !REGION || REGION.record_status !== 'active' || !['source_implemented', 'published'].includes(REGION.publication_status)) {
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  }

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const countryUrl = '/' + lang + '/places/switzerland'
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const destinations = REGION.destination_ids
    .map(id => destinationRegistry.destinations.find(item => item.id === id))
    .filter(item => item && item.route && item.source_file && item.record_status === 'active' && ['source_implemented', 'published'].includes(item.publication_status))
  const placeCards = destinations.map(item => '<a class="place-card" href="/' + lang + item.route + '"><span class="place-name">' + escapeHtml(item.localized_names?.[lang] || item.name) + '</span><span class="card-arrow" aria-hidden="true">↗</span></a>').join('')
  const areaCards = t.areas.map(([name, description]) => '<article class="area-card"><h3>' + escapeHtml(name) + '</h3><p>' + escapeHtml(description) + '</p></article>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'AdministrativeArea', name: t.name, containedInPlace: { '@type': 'Country', name: 'Switzerland' }, description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: CENTER.lat, longitude: CENTER.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.breadcrumbHome, item: SITE + countryUrl },
      { '@type': 'ListItem', position: 2, name: t.name, item: canonical }
    ]}
  ]
  const placesSection = '<section class="places-section" aria-labelledby="places-heading"><h2 class="section-heading" id="places-heading">' + escapeHtml(t.placesHeading) + '</h2><p class="section-intro">' + escapeHtml(t.placesIntro) + '</p>' + (placeCards ? '<div class="place-grid">' + placeCards + '</div>' : '<p class="empty">' + escapeHtml(t.emptyPlaces) + '</p>') + '</section>'

  return new Response(`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
:root{font-family:system-ui,-apple-system,'Segoe UI',sans-serif;color:#e9edf0;background:#101c2b}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}.topbar{min-height:72px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{color:#f4f1e9;text-decoration:none;font-weight:800;letter-spacing:1.5px}.brand span{color:#f2a65a}.languages{display:flex;gap:4px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:11px monospace}.languages a.active{color:#f2a65a;background:#263647}.hero{padding:clamp(48px,8vw,95px) clamp(24px,8vw,130px);background:radial-gradient(ellipse at 78% 45%,#20394d 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(280px,.8fr);gap:clamp(28px,5vw,70px);align-items:center}.copy{max-width:900px}.breadcrumb,.kicker,.tag{font:11px monospace;letter-spacing:1.2px;text-transform:uppercase}.breadcrumb{color:#f2a65a}.breadcrumb a{color:inherit;text-decoration:none}.kicker{margin-top:24px;color:#9aabb7}.hero h1{font:600 clamp(40px,6vw,72px)/1.08 system-ui,sans-serif;letter-spacing:-2px;color:#f4f1e9;margin:17px 0 20px}.hook{color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.8;margin:0}.support{font-size:14px;color:#9eafb9;margin-top:18px;line-height:1.7}.hero-action{margin-top:28px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font-weight:700;border-radius:3px;min-width:250px;min-height:52px}.cta:hover{background:#ffc17d}.hero-photo{margin:0}.hero-photo img{display:block;width:100%;height:auto;border-radius:5px}.hero-photo figcaption{font-size:11px;color:#93a5b1;line-height:1.5;margin-top:9px}.hero-photo a{color:inherit}.content{padding:48px clamp(24px,8vw,130px) 74px}.section-heading{font-size:clamp(22px,3vw,31px);color:#f0eee8;margin:0 0 13px}.section-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 26px;max-width:850px}.area-grid,.place-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.area-card,.place-card{display:flex;flex-direction:column;gap:10px;min-height:132px;padding:21px 20px;border:1px solid #2b4052;border-radius:4px;background:#142437;color:#f0eee8;text-decoration:none}.area-card h3{font-size:16px;margin:0;color:#f2a65a}.area-card p{color:#aab7c0;font-size:13px;line-height:1.65;margin:0}.places-section{padding-top:55px}.empty{color:#aab7c0;line-height:1.7;border:1px dashed #34495b;padding:20px}.map-note{margin-top:42px;padding:28px;border:1px solid #34495a;background:#142334;border-radius:5px}.map-note h2{font-size:23px;color:#f4f1e9;margin:0 0 10px}.map-note p{color:#aebdc6;line-height:1.7;margin:0;max-width:760px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;color:#81919d;font:10px monospace;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:720px){.hero-grid{grid-template-columns:1fr}.hero-photo{order:2}.copy{order:1}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:45px 22px}.cta{width:100%;min-width:0}.content{padding:38px 22px 52px}.area-grid,.place-grid{grid-template-columns:1fr}.foot{flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER <span>/ DISCOVER</span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero"><div class="hero-grid"><div class="copy"><nav class="breadcrumb" aria-label="Breadcrumb"><a href="${countryUrl}">${escapeHtml(t.breadcrumbHome)}</a> › <span aria-current="page">${escapeHtml(t.name)}</span></nav><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(t.name)}</h1><p class="hook">${escapeHtml(t.hook)}</p><p class="support">${escapeHtml(t.scope)}</p><div class="hero-action"><a class="cta" href="/?view=map&amp;country=CH&amp;lat=${CENTER.lat}&amp;lon=${CENTER.lon}&amp;zoom=${CENTER.zoom}&amp;lang=${lang}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><figure class="hero-photo"><img src="${PHOTO.src}" alt="${escapeHtml(t.imageAlt)}" loading="eager" decoding="async" width="3952" height="3172"><figcaption><a href="${PHOTO.filePage}">© ${PHOTO.author}</a> · <a href="${PHOTO.licenseUrl}">${PHOTO.license}</a> · Wikimedia Commons</figcaption></figure></div></section><section class="content" aria-labelledby="areas-heading"><h2 class="section-heading" id="areas-heading">${escapeHtml(t.heading)}</h2><p class="section-intro">${escapeHtml(t.intro)}</p><div class="area-grid">${areaCards}</div><section class="map-note" aria-labelledby="map-heading"><h2 id="map-heading">${escapeHtml(t.mapHeading)}</h2><p>${escapeHtml(t.mapText)}</p></section>${placesSection}</section></main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="${countryUrl}">${escapeHtml(t.back)} ↗</a></footer></div></body></html>`, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
