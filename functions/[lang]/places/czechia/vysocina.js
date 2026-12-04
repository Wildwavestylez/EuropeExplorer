import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/vysocina'
const NAME = 'Vysočina'
const REGION_ID = 'cz-vysocina'
const CENTER = { lat: 49.42, lon: 15.55, zoom: 8 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

const LANGS = {
  cs: { locale: 'cs_CZ', country: 'ČESKO', tag: 'TURISTICKO-GEOGRAFICKÁ OBLAST', title: 'Vysočina – krajina lesů, rybníků, památek UNESCO a historických měst', description: 'Objevte Vysočinu: Jihlavu, Telč, Třebíč, Žďárské vrchy, hluboké lesy, rybníky, poutní místa i historická města na pomezí Čech a Moravy.', kicker: 'Krajina na pomezí Čech a Moravy', hook: 'Vysočina není jen název kraje na mapě. Je to široká, zvlněná krajina na historické hranici Čech a Moravy, kde se střídají lesnaté vrchy, rybníky, louky, kamenné vesnice a města s mimořádným kulturním dědictvím. Jihlava vyrostla díky stříbru, Telč okouzluje renesančním náměstím a Třebíč uchovává jedinečné židovské dědictví i baziliku sv. Prokopa. Na severu se zvedají Žďárské vrchy a poutní krajina kolem Zelené hory.', support: 'Vysočinu představujeme jako širší turisticko-geografickou oblast na pomezí Čech a Moravy, nikoli pouze jako administrativní kraj. Její historické, přírodní a kulturní vazby přesahují hranice dnešního Kraje Vysočina.', cta: 'Prozkoumat Vysočinu na mapě', areasHeading: 'Krajiny a příběhy Vysočiny', intro: 'Vysočina se nejlépe poznává po jednotlivých oblastech – od historických měst a poutních míst po lesnaté vrchy, rybníky a údolí.', regionsHeading: 'Města a místa Vysočiny', regionsIntro: 'Jihlavu, Telč, Třebíč, Nové Město na Moravě, Pelhřimov, Humpolec, Havlíčkův Brod, Žďár nad Sázavou i samostatnou Zelenou horu už můžete objevovat v průvodcích; další místa budeme postupně doplňovat.', back: 'Zpět na Českou republiku' },
  de: { locale: 'de_DE', country: 'TSCHECHIEN', tag: 'TOURISTISCH-GEOGRAFISCHE REGION', title: 'Vysočina – Wälder, Teiche, UNESCO-Erbe und historische Städte', description: 'Entdecken Sie Vysočina mit Jihlava, Telč, Třebíč, den Žďárské vrchy, Wäldern, Teichen und historischen Orten zwischen Böhmen und Mähren.', kicker: 'Eine Landschaft zwischen Böhmen und Mähren', hook: 'Vysočina ist mehr als der Name einer Verwaltungsregion. Es ist eine weitläufige, sanft gewellte Landschaft an der historischen Grenze zwischen Böhmen und Mähren. Wälder, Teiche, Wiesen und kleine Dörfer wechseln sich mit Städten von außergewöhnlichem Kulturerbe ab. Jihlava wuchs durch den Silberbergbau, Telč begeistert mit seinem Renaissanceplatz und Třebíč bewahrt ein einzigartiges jüdisches Viertel sowie die Basilika des heiligen Prokop. Im Norden erheben sich die Žďárské vrchy.', support: 'Vysočina wird hier als größere touristisch-geografische Landschaft zwischen Böhmen und Mähren verstanden, nicht nur als heutige Verwaltungseinheit. Ihre historischen und landschaftlichen Verbindungen reichen über die Grenzen der heutigen Region hinaus.', cta: 'Vysočina auf der Karte entdecken', areasHeading: 'Landschaften und Geschichten der Vysočina', intro: 'Am besten entdeckt man Vysočina Abschnitt für Abschnitt – von historischen Städten und Wallfahrtsorten bis zu bewaldeten Höhen, Teichen und Tälern.', regionsHeading: 'Städte und Orte der Vysočina', regionsIntro: 'Jihlava, Teltsch, Třebíč, Neustadt in Mähren, Pilgrams, Humpoletz, Deutschbrod, Saar und den Grünen Berg können Sie bereits in eigenen Reiseführern entdecken; weitere Orte ergänzen wir nach und nach.', back: 'Zurück zu Tschechien' },
  en: { locale: 'en_US', country: 'CZECHIA', tag: 'TOURISM & GEOGRAPHIC REGION', title: 'Vysočina – forests, ponds, UNESCO heritage and historic towns', description: 'Explore Vysočina: Jihlava, Telč, Třebíč, the Žďárské vrchy, wooded hills, ponds and historic places between Bohemia and Moravia.', kicker: 'A landscape between Bohemia and Moravia', hook: 'Vysočina is more than the name of an administrative region. It is a broad, rolling landscape along the historic boundary between Bohemia and Moravia, where wooded hills, ponds, meadows and stone-built villages meet towns with remarkable cultural heritage. Jihlava grew wealthy through silver mining, Telč is famed for its Renaissance square, and Třebíč preserves an exceptional Jewish Quarter and the Basilica of St Procopius. In the north, the Žďárské vrchy rise above a landscape shaped by pilgrimage, forests and quiet valleys.', support: 'Here, Vysočina means the wider tourism and geographic landscape between Bohemia and Moravia, not simply the present-day administrative region. Its historic, natural and cultural connections extend beyond modern regional boundaries.', cta: 'Explore Vysočina on the map', areasHeading: 'Landscapes and stories of Vysočina', intro: 'Vysočina is best explored through its distinct landscapes – from historic towns and pilgrimage sites to wooded uplands, ponds and valleys.', regionsHeading: 'Towns and places of Vysočina', regionsIntro: 'You can already explore Jihlava, Telč, Třebíč, Nové Město na Moravě, Pelhřimov, Humpolec, Havlíčkův Brod, Žďár nad Sázavou and the standalone Zelená hora pilgrimage site in their own guides; more places will follow.', back: 'Back to Czechia' },
  es: { locale: 'es_ES', country: 'CHEQUIA', tag: 'REGIÓN TURÍSTICA Y GEOGRÁFICA', title: 'Vysočina – bosques, estanques, patrimonio UNESCO y ciudades históricas', description: 'Descubre Vysočina: Jihlava, Telč, Třebíč, los montes Žďárské vrchy, bosques, estanques y lugares históricos entre Bohemia y Moravia.', kicker: 'Un paisaje entre Bohemia y Moravia', hook: 'Vysočina es mucho más que el nombre de una región administrativa. Es un amplio paisaje ondulado en la frontera histórica entre Bohemia y Moravia, donde se alternan colinas boscosas, estanques, prados y pueblos de piedra con ciudades de un patrimonio cultural excepcional. Jihlava prosperó gracias a la minería de plata, Telč destaca por su plaza renacentista y Třebíč conserva un barrio judío único y la basílica de San Procopio. Al norte se elevan los montes Žďárské vrchy.', support: 'Aquí presentamos Vysočina como una región turística y geográfica más amplia entre Bohemia y Moravia, no solo como la región administrativa actual. Sus vínculos históricos, naturales y culturales superan los límites modernos.', cta: 'Explorar Vysočina en el mapa', areasHeading: 'Paisajes e historias de Vysočina', intro: 'Vysočina se descubre mejor por sus distintas zonas: ciudades históricas, lugares de peregrinación, colinas boscosas, estanques y valles.', regionsHeading: 'Ciudades y lugares de Vysočina', regionsIntro: 'Ya puedes descubrir Jihlava, Telč, Třebíč, Nové Město na Moravě, Pelhřimov, Humpolec, Havlíčkův Brod, Žďár nad Sázavou y el santuario independiente de Zelená hora en sus propias guías; iremos incorporando más lugares.', back: 'Volver a Chequia' },
  fr: { locale: 'fr_FR', country: 'TCHÉQUIE', tag: 'RÉGION TOURISTIQUE ET GÉOGRAPHIQUE', title: 'Vysočina – forêts, étangs, patrimoine UNESCO et villes historiques', description: 'Découvrez la Vysočina : Jihlava, Telč, Třebíč, les monts Žďárské vrchy, les forêts, les étangs et les villes entre Bohême et Moravie.', kicker: 'Un paysage entre la Bohême et la Moravie', hook: 'La Vysočina est bien plus qu’un nom de région administrative. C’est un vaste paysage vallonné situé sur la frontière historique entre la Bohême et la Moravie, où alternent collines boisées, étangs, prairies et villages de pierre, ainsi que des villes au patrimoine culturel remarquable. Jihlava s’est développée grâce à l’argent, Telč séduit par sa place Renaissance et Třebíč conserve un quartier juif exceptionnel ainsi que la basilique Saint-Procope. Au nord, les monts Žďárské vrchy dessinent un paysage de forêts et de lieux de pèlerinage.', support: 'Nous présentons ici la Vysočina comme un ensemble touristique et géographique plus vaste entre la Bohême et la Moravie, et non comme la seule région administrative actuelle. Ses liens historiques, naturels et culturels dépassent les frontières modernes.', cta: 'Explorer la Vysočina sur la carte', areasHeading: 'Paysages et histoires de la Vysočina', intro: 'La Vysočina se découvre à travers ses différents paysages : villes historiques, lieux de pèlerinage, collines boisées, étangs et vallées.', regionsHeading: 'Villes et lieux de la Vysočina', regionsIntro: 'Jihlava, Telč, Třebíč, Nové Město na Moravě, Pelhřimov, Humpolec, Havlíčkův Brod, Žďár nad Sázavou et le sanctuaire indépendant de Zelená hora disposent déjà de leurs propres guides ; d’autres sites viendront ensuite.', back: 'Retour en Tchéquie' },
  it: { locale: 'it_IT', country: 'CECHIA', tag: 'REGIONE TURISTICA E GEOGRAFICA', title: 'Vysočina – foreste, stagni, patrimonio UNESCO e città storiche', description: 'Scopri la Vysočina: Jihlava, Telč, Třebíč, i monti Žďárské vrchy, boschi, stagni e luoghi storici tra Boemia e Moravia.', kicker: 'Un paesaggio tra Boemia e Moravia', hook: 'La Vysočina è molto più del nome di una regione amministrativa. È un vasto paesaggio ondulato lungo il confine storico tra Boemia e Moravia, dove colline boscose, stagni, prati e villaggi in pietra si alternano a città dal notevole patrimonio culturale. Jihlava si sviluppò grazie all’estrazione dell’argento, Telč affascina con la sua piazza rinascimentale e Třebíč conserva un eccezionale quartiere ebraico e la basilica di San Procopio. A nord si innalzano i monti Žďárské vrchy.', support: 'Qui la Vysočina è intesa come un territorio turistico e geografico più ampio tra Boemia e Moravia, non soltanto come regione amministrativa attuale. I suoi legami storici, naturali e culturali superano i confini moderni.', cta: 'Esplora la Vysočina sulla mappa', areasHeading: 'Paesaggi e storie della Vysočina', intro: 'La Vysočina si scopre al meglio attraverso le sue diverse aree: città storiche, luoghi di pellegrinaggio, colline boscose, stagni e valli.', regionsHeading: 'Città e luoghi della Vysočina', regionsIntro: 'Jihlava, Telč, Třebíč, Nové Město na Moravě, Pelhřimov, Humpolec, Havlíčkův Brod, Žďár nad Sázavou e il santuario autonomo di Zelená hora hanno già una guida dedicata; aggiungeremo gradualmente altri luoghi.', back: 'Torna in Cechia' },
  nl: { locale: 'nl_NL', country: 'TSJECHIË', tag: 'TOERISTISCHE EN GEOGRAFISCHE REGIO', title: 'Vysočina – bossen, vijvers, UNESCO-erfgoed en historische steden', description: 'Ontdek Vysočina: Jihlava, Telč, Třebíč, het Žďárské vrchy-gebergte, bossen, vijvers en historische plaatsen tussen Bohemen en Moravië.', kicker: 'Een landschap tussen Bohemen en Moravië', hook: 'Vysočina is meer dan de naam van een bestuurlijke regio. Het is een uitgestrekt, glooiend landschap langs de historische grens tussen Bohemen en Moravië, met beboste heuvels, vijvers, weiden en stenen dorpen naast steden met bijzonder cultureel erfgoed. Jihlava groeide dankzij de zilvermijnbouw, Telč staat bekend om zijn renaissanceplein en Třebíč bewaart een uitzonderlijke Joodse wijk en de basiliek van Sint-Procopius. In het noorden liggen de Žďárské vrchy.', support: 'Vysočina wordt hier voorgesteld als het bredere toeristische en geografische landschap tussen Bohemen en Moravië, niet alleen als de huidige bestuurlijke regio. De historische, natuurlijke en culturele verbanden reiken verder dan moderne regiogrenzen.', cta: 'Ontdek Vysočina op de kaart', areasHeading: 'Landschappen en verhalen van Vysočina', intro: 'Vysočina ontdek je het best via de verschillende landschappen: historische steden, bedevaartsoorden, beboste hoogten, vijvers en valleien.', regionsHeading: 'Steden en plaatsen van Vysočina', regionsIntro: 'Jihlava, Telč, Třebíč, Nové Město na Moravě, Pelhřimov, Humpolec, Havlíčkův Brod, Žďár nad Sázavou en het zelfstandige bedevaartsoord Zelená hora hebben al een eigen gids; meer plaatsen volgen geleidelijk.', back: 'Terug naar Tsjechië' }
}

const AREAS = {
  "cs": [
    [
      "Jihlavsko",
      "Jihlava připomíná středověkou stříbrnou horečku, hornické dějiny i podobu města na historické česko-moravské hranici."
    ],
    [
      "Telčsko a jihozápadní Vysočina",
      "Renesanční Telč, rybníky, zámecká krajina a klidná venkovská sídla na cestách k jižním Čechám."
    ],
    [
      "Třebíčsko",
      "Židovská čtvrť, židovský hřbitov a bazilika sv. Prokopa tvoří mimořádný soubor zapsaný na seznamu UNESCO."
    ],
    [
      "Žďárské vrchy a severní Vysočina",
      "Lesnatá vrchovina, prameny řek a poutní krajina kolem Zelené hory."
    ]
  ],
  "de": [
    [
      "Raum Jihlava",
      "Jihlava erinnert an den mittelalterlichen Silberbergbau und die historische Grenze zwischen Böhmen und Mähren."
    ],
    [
      "Telč und südwestliche Vysočina",
      "Die Renaissance-Stadt Telč, Teiche und ruhige Dörfer auf den Wegen nach Südböhmen."
    ],
    [
      "Raum Třebíč",
      "Jüdisches Viertel, jüdischer Friedhof und die Basilika des heiligen Prokop bilden ein außergewöhnliches UNESCO-Ensemble."
    ],
    [
      "Žďárské vrchy und Norden",
      "Bewaldete Höhen, Flussquellen und die Wallfahrtslandschaft um Zelená hora."
    ]
  ],
  "en": [
    [
      "Jihlava and its surroundings",
      "Jihlava recalls the medieval silver boom, its mining heritage and its position on the historic Bohemian–Moravian boundary."
    ],
    [
      "Telč and the south-west",
      "Renaissance Telč, historic ponds and quiet villages on the routes towards South Bohemia."
    ],
    [
      "Třebíč and its heritage",
      "The Jewish Quarter, Jewish cemetery and Basilica of St Procopius form an exceptional UNESCO-listed ensemble."
    ],
    [
      "Žďárské vrchy and the north",
      "Wooded uplands, river sources and the pilgrimage landscape around Zelená hora."
    ]
  ],
  "es": [
    [
      "Jihlava y sus alrededores",
      "Jihlava recuerda el auge medieval de la minería de plata y la histórica frontera entre Bohemia y Moravia."
    ],
    [
      "Telč y el suroeste",
      "Telč renacentista, estanques históricos y pueblos tranquilos en dirección a Bohemia del Sur."
    ],
    [
      "Třebíč y su patrimonio",
      "El barrio judío, el cementerio judío y la basílica de San Procopio forman un conjunto excepcional inscrito en la UNESCO."
    ],
    [
      "Žďárské vrchy y el norte",
      "Colinas boscosas, nacimientos de ríos y el paisaje de peregrinación de Zelená hora."
    ]
  ],
  "fr": [
    [
      "Jihlava et ses environs",
      "Jihlava évoque l’essor médiéval de l’extraction de l’argent et l’ancienne frontière entre Bohême et Moravie."
    ],
    [
      "Telč et le sud-ouest",
      "Telč et sa place Renaissance, des étangs historiques et des villages paisibles vers la Bohême du Sud."
    ],
    [
      "Třebíč et son patrimoine",
      "Le quartier juif, le cimetière juif et la basilique Saint-Procope forment un ensemble exceptionnel inscrit à l’UNESCO."
    ],
    [
      "Žďárské vrchy et le nord",
      "Collines boisées, sources de rivières et paysage de pèlerinage autour de Zelená hora."
    ]
  ],
  "it": [
    [
      "Jihlava e dintorni",
      "Jihlava ricorda il boom medievale dell’argento e l’antico confine tra Boemia e Moravia."
    ],
    [
      "Telč e il sud-ovest",
      "La Telč rinascimentale, stagni storici e villaggi tranquilli verso la Boemia meridionale."
    ],
    [
      "Třebíč e il suo patrimonio",
      "Il quartiere ebraico, il cimitero ebraico e la basilica di San Procopio formano uno straordinario complesso UNESCO."
    ],
    [
      "Žďárské vrchy e il nord",
      "Alture boscose, sorgenti di fiumi e il paesaggio di pellegrinaggio intorno a Zelená hora."
    ]
  ],
  "nl": [
    [
      "Jihlava en omgeving",
      "Jihlava herinnert aan de middeleeuwse zilverkoorts en de historische grens tussen Bohemen en Moravië."
    ],
    [
      "Telč en het zuidwesten",
      "Renaissance-Telč, historische vijvers en rustige dorpen op de routes naar Zuid-Bohemen."
    ],
    [
      "Třebíč en haar erfgoed",
      "De Joodse wijk, de Joodse begraafplaats en de basiliek van Sint-Procopius vormen een bijzonder UNESCO-ensemble."
    ],
    [
      "Žďárské vrchy en het noorden",
      "Beboste hoogten, bronnen van rivieren en het bedevaartlandschap rond Zelená hora."
    ]
  ]
}

const VYSOCINA_PLACES = {
  cs: [['Jihlava', 'jihlava'], ['Telč', 'telc'], ['Třebíč', 'trebic'], ['Nové Město na Moravě', 'nove-mesto-na-morave'], ['Pelhřimov', 'pelhrimov'], ['Humpolec', 'humpolec'], ['Havlíčkův Brod', 'havlickuv-brod'], ['Žďár nad Sázavou', 'zdar-nad-sazavou'], ['Zelená hora', 'zelena-hora']],
  de: [['Iglau', 'jihlava'], ['Teltsch', 'telc'], ['Třebíč', 'trebic'], ['Neustadt in Mähren', 'nove-mesto-na-morave'], ['Pilgrams', 'pelhrimov'], ['Humpoletz', 'humpolec'], ['Deutschbrod', 'havlickuv-brod'], ['Saar', 'zdar-nad-sazavou'], ['Grünberg', 'zelena-hora']],
  en: [['Jihlava', 'jihlava'], ['Telč', 'telc'], ['Třebíč', 'trebic'], ['Nové Město na Moravě', 'nove-mesto-na-morave'], ['Pelhřimov', 'pelhrimov'], ['Humpolec', 'humpolec'], ['Havlíčkův Brod', 'havlickuv-brod'], ['Žďár nad Sázavou', 'zdar-nad-sazavou'], ['Zelená hora', 'zelena-hora']],
  es: [['Jihlava', 'jihlava'], ['Telč', 'telc'], ['Třebíč', 'trebic'], ['Nové Město na Moravě', 'nove-mesto-na-morave'], ['Pelhřimov', 'pelhrimov'], ['Humpolec', 'humpolec'], ['Havlíčkův Brod', 'havlickuv-brod'], ['Žďár nad Sázavou', 'zdar-nad-sazavou'], ['Zelená hora', 'zelena-hora']],
  fr: [['Jihlava', 'jihlava'], ['Telč', 'telc'], ['Třebíč', 'trebic'], ['Nové Město na Moravě', 'nove-mesto-na-morave'], ['Pelhřimov', 'pelhrimov'], ['Humpolec', 'humpolec'], ['Havlíčkův Brod', 'havlickuv-brod'], ['Žďár nad Sázavou', 'zdar-nad-sazavou'], ['Zelená hora', 'zelena-hora']],
  it: [['Jihlava', 'jihlava'], ['Telč', 'telc'], ['Třebíč', 'trebic'], ['Nové Město na Moravě', 'nove-mesto-na-morave'], ['Pelhřimov', 'pelhrimov'], ['Humpolec', 'humpolec'], ['Havlíčkův Brod', 'havlickuv-brod'], ['Žďár nad Sázavou', 'zdar-nad-sazavou'], ['Zelená hora', 'zelena-hora']],
  nl: [['Jihlava', 'jihlava'], ['Telč', 'telc'], ['Třebíč', 'trebic'], ['Nové Město na Moravě', 'nove-mesto-na-morave'], ['Pelhřimov', 'pelhrimov'], ['Humpolec', 'humpolec'], ['Havlíčkův Brod', 'havlickuv-brod'], ['Žďár nad Sázavou', 'zdar-nad-sazavou'], ['Zelená hora', 'zelena-hora']]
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

  const region = regionRegistry.regions.find(item => item.id === REGION_ID)
  if (!region || region.record_status !== 'active' || !['source_implemented', 'published'].includes(region.publication_status)) {
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  }

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristDestination', name: NAME, alternateName: ['Českomoravská vrchovina', 'Bohemian-Moravian Highlands', 'Böhmisch-Mährische Höhe'], containedInPlace: { '@type': 'Country', name: 'Czechia' }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + '/places/czechia' },
      { '@type': 'ListItem', position: 2, name: NAME, item: canonical }
    ]}
  ]
  const areas = AREAS[lang].map(([name, description]) => '<article class="area-card"><h3>' + escapeHtml(name) + '</h3><p>' + escapeHtml(description) + '</p></article>').join('')
  const districtTowns = VYSOCINA_PLACES[lang].map(([name, slug]) => '<article class="town-card"><a href="/' + lang + '/places/czechia/' + slug + '">' + escapeHtml(name) + '</a></article>').join('')

  const css = [
    "@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap')",
    ":root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}",
    ".topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}",
    ".hero{position:relative;overflow:hidden;min-height:500px;padding:clamp(54px,8vw,100px) clamp(24px,10vw,160px);display:flex;align-items:center;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.copy{max-width:850px;position:relative;z-index:2}.eyebrow,.kicker,.visual-label{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.kicker{margin-top:27px;color:#9aabb7}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:790px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.8;margin:0}.map-support{max-width:790px;color:#9eafb9;font-size:14px;line-height:1.7;margin:18px 0 0}.hero-action{margin-top:28px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:250px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.cta span{font-size:19px}",
    ".art{position:absolute;right:7%;top:50%;transform:translateY(-50%);width:min(31vw,390px);height:300px;opacity:.92}.orb{position:absolute;inset:32px 50px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#42647a,#203b50 58%,#172a3b);box-shadow:inset -20px -12px 35px #0b1724,0 0 65px #294b6144}.grid-lines{position:absolute;inset:0;border-radius:50%;background:repeating-linear-gradient(0deg,transparent 0 27px,#b1c1c51c 28px 29px),repeating-linear-gradient(90deg,transparent 0 27px,#b1c1c51c 28px 29px);transform:rotate(-18deg)}.orbit{position:absolute;left:14px;top:93px;width:360px;height:130px;border:1px solid #e3a35c66;border-radius:50%;transform:rotate(-28deg)}.orbit.two{transform:rotate(34deg);border-color:#8fa9b744}.pin{position:absolute;width:9px;height:9px;border-radius:50%;background:#f2a65a;box-shadow:0 0 0 7px #f2a65a25}.pin.one{top:83px;left:166px}.pin.two{top:153px;left:243px}.pin.three{top:194px;left:112px}.visual-label{position:absolute;color:#d2a36f;font:9px 'DM Mono',monospace;letter-spacing:1px}.visual-label.a{right:0;top:15px}.visual-label.b{left:0;bottom:13px}",
    ".content{padding:48px clamp(24px,10vw,160px) 74px}.section-heading{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.section-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 26px;max-width:850px}.area-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}.area-card{padding:18px 17px;border:1px solid #2b4052;border-radius:4px;background:linear-gradient(145deg,#172b3e,#142437);min-height:140px}.area-card h3{font:600 14px/1.4 Manrope,sans-serif;color:#f0eee8;margin:0 0 9px}.area-card p{font-size:13px;line-height:1.65;color:#aab7c0;margin:0}.regions{padding-top:48px}.town-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;max-width:1050px}.town-card{padding:18px 20px;border:1px solid #2b4052;border-radius:4px;background:linear-gradient(110deg,#1a2c3d,#172638);min-height:66px;display:flex;align-items:center}.town-card a,.town-card span{font:600 15px Manrope,sans-serif;color:#f0eee8;text-decoration:none}.town-card a:hover{color:#f2a65a}.town-card a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}",
    "@media(max-width:1050px){.area-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.art{right:-55px;opacity:.26}}",
    "@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:62px 23px 54px;min-height:0}.hero h1{letter-spacing:-1.8px}.hook{font-size:16px;line-height:1.68}.art{right:-155px;top:52%;opacity:.18}.cta{width:100%;min-width:0}.content{padding:38px 23px 52px}.area-grid{grid-template-columns:1fr;gap:8px}.area-card{min-height:0;padding:15px}.regions{padding-top:36px}.town-grid{grid-template-columns:1fr}.foot{align-items:flex-start;flex-direction:column}}"
  ].join('')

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
<style>${css}</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="copy"><nav class="eyebrow" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(t.country)}</a><span aria-hidden="true">›</span><span aria-current="page">${escapeHtml(NAME)}</span></nav><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(NAME)}</h1><p class="hook">${escapeHtml(t.hook)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><div class="art" aria-hidden="true"><div class="orb"><div class="grid-lines"></div><i class="pin one"></i><i class="pin two"></i><i class="pin three"></i></div><div class="orbit"></div><div class="orbit two"></div><span class="visual-label a">${escapeHtml(t.tag)}</span><span class="visual-label b">49.42° N · 15.55° E</span></div></section>
<section class="content" aria-labelledby="areas-heading"><h2 class="section-heading" id="areas-heading">${escapeHtml(t.areasHeading)}</h2><p class="section-intro">${escapeHtml(t.intro)}</p><div class="area-grid">${areas}</div>
<div class="regions" aria-labelledby="regions-heading"><h2 class="section-heading" id="regions-heading">${escapeHtml(t.regionsHeading)}</h2><p class="section-intro">${escapeHtml(t.regionsIntro)}</p><div class="town-grid">${districtTowns}</div></div></section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
