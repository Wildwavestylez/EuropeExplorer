import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/slovakia/trnava-region'
const REGION_ID = 'sk-trnava-region'
const CENTER = { lat: 48.38, lon: 17.58, zoom: 8 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION = regionRegistry.regions.find(region => region.id === REGION_ID)

const LANGS = {
  cs: {
    locale: 'cs_SK', name: 'Trnavský kraj',
    title: 'Trnavský kraj – Trnava, Piešťany, Malé Karpaty a Podunají | Europe Explorer',
    description: 'Poznejte Trnavský kraj: historickou Trnavu, lázeňské Piešťany, Malé Karpaty, Záhoří a nížinnou krajinu Dunaje a Váhu.',
    kicker: 'Historická města, karpatské svahy a široká krajina řek',
    hook: 'Trnavský kraj spojuje několik velmi rozdílných podob západního Slovenska. V Trnavě se za hradbami a věžemi zachovalo jedno z nejvýraznějších historických center země, Piešťany proslavily lázně a léčivé bahno a severní část kraje se zvedá do zalesněných Malých Karpat. Na západě se krajina otevírá do Záhoří, zatímco jih a východ přecházejí do úrodných nížin, lužních oblastí a říčního světa Dunaje a Váhu.',
    scope: 'Administrativní kraj tvoří sedm okresů: Dunajská Streda, Galanta, Hlohovec, Piešťany, Senica, Skalica a Trnava. Jeho území sahá od Záhorské a Podunajské nížiny přes Malé Karpaty až k Žitnému ostrovu.',
    cta: 'Prozkoumat kraj na mapě',
    areasHeading: 'Čtyři tváře Trnavského kraje',
    areasIntro: 'Na relativně malém území se střídají historická města, lázeňská tradice, karpatské lesy, vinařské svahy a vodní krajina velkých řek.',
    areas: [
      ['Trnava a historická města', 'Krajské město s mimořádně zachovaným historickým jádrem doplňují Skalica, Hlohovec a další sídla, jejichž příběhy formovala obchodní poloha, řemesla i církevní instituce.'],
      ['Malé Karpaty a vinařská krajina', 'Zalesněné hřebeny, krasové útvary a jeskyně Driny vytvářejí přírodní osu severní části kraje. Pod jejich svahy leží Smolenice, vinařské obce a historická šlechtická sídla.'],
      ['Záhoří a západní okraj kraje', 'Rovinatější krajina na západě nabízí borové lesy, rybníky a kulturní památky. Výrazným poutním místem je Šaštín-Stráže a Skalica připomíná dlouhou tradici městského života na moravském pomezí.'],
      ['Piešťany, Podunají a Žitný ostrov', 'Piešťany jsou spojené s lázeňstvím a řekou Váh. Jižní část kraje přechází do Podunajské nížiny, kde se střídají vodní kanály, lužní krajina, termální prameny a zemědělská sídla.']
    ],
    mapHeading: 'Objevujte Trnavský kraj v mapě',
    mapText: 'Mapa Europe Exploreru nabízí geografický pohled na kraj a jeho okolí. Dostupnost jednotlivých míst se může lišit podle aktuálního mapového pokrytí.',
    back: 'Zpět na průvodce Slovenskem',
    tag: 'REGIONÁLNÍ PRŮVODCE',
    breadcrumbHome: 'Slovensko'
  },
  de: {
    locale: 'de_SK', name: 'Region Trnava',
    title: 'Region Trnava – Trnava, Piešťany, Kleine Karpaten und Donau | Europe Explorer',
    description: 'Entdecken Sie die Region Trnava mit der historischen Stadt Trnava, dem Kurort Piešťany, den Kleinen Karpaten, Záhorie und dem Donautiefland.',
    kicker: 'Historische Städte, Karpatenhänge und weite Flusslandschaften',
    hook: 'Die Region Trnava vereint sehr unterschiedliche Landschaften und Geschichten der Westslowakei. In Trnava blieb hinter Mauern und Türmen eine der markantesten historischen Altstädte des Landes erhalten. Piešťany ist für seine Kurtradition und seinen Heilschlamm bekannt, während sich im Norden die bewaldeten Kleinen Karpaten erheben. Im Westen öffnet sich die Landschaft von Záhorie; im Süden und Osten gehen die Ebenen in Auen und die Flusslandschaften von Donau und Waag über.',
    scope: 'Die Verwaltungsregion umfasst sieben Bezirke: Dunajská Streda, Galanta, Hlohovec, Piešťany, Senica, Skalica und Trnava. Sie reicht von den Ebenen Záhorie und Donau über die Kleinen Karpaten bis zur Großen Schüttinsel.',
    cta: 'Die Region auf der Karte entdecken',
    areasHeading: 'Vier Gesichter der Region Trnava',
    areasIntro: 'Auf engem Raum wechseln sich historische Städte, Kurtradition, Karpatenwälder, Weinberge und die Wasserlandschaften großer Flüsse ab.',
    areas: [
      ['Trnava und historische Städte', 'Die Regionalhauptstadt besitzt eine bemerkenswert erhaltene Altstadt. Skalica, Hlohovec und weitere Orte erzählen von Handel, Handwerk und kirchlicher Geschichte.'],
      ['Kleine Karpaten und Weinlandschaft', 'Bewaldete Höhenzüge, Karstformen und die Höhle Driny prägen den Norden. An den Hängen liegen Smolenice, Weinorte und historische Adelssitze.'],
      ['Záhorie und der westliche Landesteil', 'Die flachere Landschaft im Westen bietet Kiefernwälder, Teiche und Kulturdenkmäler. Šaštín-Stráže ist ein bedeutender Wallfahrtsort, während Skalica eine lange städtische Tradition bewahrt.'],
      ['Piešťany, Donaugebiet und Große Schüttinsel', 'Piešťany verbindet Kurwesen und Waag. Im Süden geht die Landschaft in das Donautiefland mit Kanälen, Auen, Thermalquellen und landwirtschaftlich geprägten Orten über.']
    ],
    mapHeading: 'Die Region Trnava auf der Karte entdecken',
    mapText: 'Die Europe-Explorer-Karte bietet einen geografischen Überblick über die Region und ihre Umgebung. Die Verfügbarkeit einzelner Orte hängt vom aktuellen Kartenbestand ab.',
    back: 'Zurück zum Slowakei-Reiseführer',
    tag: 'REGIONALER REISEFÜHRER',
    breadcrumbHome: 'Slowakei'
  },
  en: {
    locale: 'en_US', name: 'Trnava Region',
    title: 'Trnava Region – Trnava, Piešťany, Little Carpathians and the Danube | Europe Explorer',
    description: 'Explore Slovakia’s Trnava Region: historic Trnava, the spa town of Piešťany, the Little Carpathians, Záhorie and the Danubian lowlands.',
    kicker: 'Historic towns, Carpathian slopes and broad river landscapes',
    hook: 'The Trnava Region brings together several distinct faces of western Slovakia. Trnava preserves one of the country’s most striking historic centres behind its former walls and towers; Piešťany is known for its spa tradition and therapeutic mud; and the wooded Little Carpathians rise across the north. To the west, the landscape opens into Záhorie, while the south and east descend into fertile lowlands, floodplain habitats and the river worlds of the Danube and Váh.',
    scope: 'The administrative region has seven districts: Dunajská Streda, Galanta, Hlohovec, Piešťany, Senica, Skalica and Trnava. It extends from the Záhorie and Danubian lowlands across the Little Carpathians to Žitný ostrov, the Great Rye Island.',
    cta: 'Explore the region on the map',
    areasHeading: 'Four sides of the Trnava Region',
    areasIntro: 'Within a relatively compact area, historic towns, spa heritage, Carpathian woodland, vineyards and the waterways of major rivers meet.',
    areas: [
      ['Trnava and historic towns', 'The regional capital has a remarkably preserved historic centre. Skalica, Hlohovec and other towns add stories shaped by trade, crafts and religious institutions.'],
      ['Little Carpathians and wine country', 'Wooded ridges, karst scenery and Driny Cave form a natural spine in the north. Smolenice, traditional wine villages and historic aristocratic estates lie along the foothills.'],
      ['Záhorie and the western edge', 'The flatter western landscape is known for pine forests, ponds and cultural heritage. Šaštín-Stráže is an important pilgrimage destination, while Skalica reflects a long urban tradition near the Moravian border.'],
      ['Piešťany, the Danube lowlands and Žitný ostrov', 'Piešťany is closely associated with spa culture and the Váh River. Further south, the Danubian Lowland features canals, floodplain landscapes, thermal springs and agricultural settlements.']
    ],
    mapHeading: 'Explore the Trnava Region on the map',
    mapText: 'The Europe Explorer map provides a geographic view of the region and its surroundings. Availability of individual places depends on current map coverage.',
    back: 'Back to the Slovakia guide',
    tag: 'REGIONAL GUIDE',
    breadcrumbHome: 'Slovakia'
  },
  es: {
    locale: 'es_SK', name: 'Región de Trnava',
    title: 'Región de Trnava – Trnava, Piešťany, Pequeños Cárpatos y Danubio | Europe Explorer',
    description: 'Descubre la región eslovaca de Trnava: la histórica Trnava, el balneario de Piešťany, los Pequeños Cárpatos, Záhorie y las llanuras del Danubio.',
    kicker: 'Ciudades históricas, laderas carpáticas y grandes ríos',
    hook: 'La región de Trnava reúne paisajes e historias muy diferentes del oeste de Eslovaquia. Trnava conserva uno de los centros históricos más destacados del país, marcado por sus antiguas murallas y torres. Piešťany es conocida por su tradición termal y su barro terapéutico, mientras que los bosques de los Pequeños Cárpatos se elevan en el norte. Al oeste se abre Záhorie y, hacia el sur y el este, aparecen las llanuras fértiles y los paisajes fluviales del Danubio y el Váh.',
    scope: 'La región administrativa comprende siete distritos: Dunajská Streda, Galanta, Hlohovec, Piešťany, Senica, Skalica y Trnava. Se extiende desde las llanuras de Záhorie y del Danubio, atraviesa los Pequeños Cárpatos y llega hasta Žitný ostrov.',
    cta: 'Explorar la región en el mapa',
    areasHeading: 'Cuatro paisajes de la región de Trnava',
    areasIntro: 'En un territorio relativamente compacto conviven ciudades históricas, tradición balnearia, bosques carpáticos, viñedos y grandes ríos.',
    areas: [
      ['Trnava y las ciudades históricas', 'La capital regional conserva un centro histórico excepcional. Skalica, Hlohovec y otras localidades suman historias de comercio, artesanía e instituciones religiosas.'],
      ['Pequeños Cárpatos y viñedos', 'Las crestas boscosas, el paisaje kárstico y la cueva de Driny forman el eje natural del norte. En sus laderas se encuentran Smolenice, pueblos vinícolas y antiguas residencias nobiliarias.'],
      ['Záhorie y el oeste de la región', 'El paisaje más llano del oeste reúne pinares, estanques y patrimonio cultural. Šaštín-Stráže es un importante lugar de peregrinación y Skalica conserva una larga tradición urbana.'],
      ['Piešťany, las tierras bajas del Danubio y Žitný ostrov', 'Piešťany está ligada a los balnearios y al río Váh. Más al sur, la llanura danubiana combina canales, bosques de ribera, aguas termales y localidades agrícolas.']
    ],
    mapHeading: 'Explora la región de Trnava en el mapa',
    mapText: 'El mapa de Europe Explorer ofrece una visión geográfica de la región y sus alrededores. La disponibilidad de cada lugar depende de la cobertura cartográfica actual.',
    back: 'Volver a la guía de Eslovaquia',
    tag: 'GUÍA REGIONAL',
    breadcrumbHome: 'Eslovaquia'
  },
  fr: {
    locale: 'fr_SK', name: 'Région de Trnava',
    title: 'Région de Trnava – Trnava, Piešťany, Petites Carpates et Danube | Europe Explorer',
    description: 'Découvrez la région slovaque de Trnava : la ville historique de Trnava, la station thermale de Piešťany, les Petites Carpates, Záhorie et les plaines du Danube.',
    kicker: 'Villes historiques, versants carpatiques et paysages fluviaux',
    hook: 'La région de Trnava rassemble plusieurs visages de l’ouest de la Slovaquie. Trnava conserve, derrière ses anciennes murailles et ses tours, l’un des centres historiques les plus remarquables du pays. Piešťany est réputée pour ses thermes et sa boue thérapeutique, tandis que les forêts des Petites Carpates s’élèvent au nord. À l’ouest s’ouvre le paysage de Záhorie ; au sud et à l’est, les plaines fertiles rejoignent les zones alluviales et les cours du Danube et du Váh.',
    scope: 'Cette région administrative comprend sept districts : Dunajská Streda, Galanta, Hlohovec, Piešťany, Senica, Skalica et Trnava. Elle s’étend des plaines de Záhorie et du Danube aux Petites Carpates et à Žitný ostrov.',
    cta: 'Explorer la région sur la carte',
    areasHeading: 'Quatre paysages de la région de Trnava',
    areasIntro: 'Sur un territoire relativement compact se rencontrent villes historiques, tradition thermale, forêts carpatiques, vignobles et grands cours d’eau.',
    areas: [
      ['Trnava et les villes historiques', 'La capitale régionale possède un centre ancien remarquablement préservé. Skalica, Hlohovec et d’autres villes racontent une histoire marquée par le commerce, l’artisanat et les institutions religieuses.'],
      ['Petites Carpates et vignobles', 'Les crêtes boisées, les reliefs karstiques et la grotte de Driny structurent le nord. Smolenice, des villages viticoles et d’anciennes demeures aristocratiques occupent les piémonts.'],
      ['Záhorie et l’ouest de la région', 'Le paysage plus plat de l’ouest associe pinèdes, étangs et patrimoine culturel. Šaštín-Stráže est un lieu de pèlerinage important et Skalica conserve une longue tradition urbaine.'],
      ['Piešťany, plaines du Danube et Žitný ostrov', 'Piešťany est liée au thermalisme et au Váh. Plus au sud, la plaine danubienne alterne canaux, forêts alluviales, sources thermales et villages agricoles.']
    ],
    mapHeading: 'Découvrir la région de Trnava sur la carte',
    mapText: 'La carte Europe Explorer offre une vue géographique de la région et de ses environs. La disponibilité des lieux dépend de la couverture cartographique actuelle.',
    back: 'Retour au guide de la Slovaquie',
    tag: 'GUIDE RÉGIONAL',
    breadcrumbHome: 'Slovaquie'
  },
  it: {
    locale: 'it_SK', name: 'Regione di Trnava',
    title: 'Regione di Trnava – Trnava, Piešťany, Piccoli Carpazi e Danubio | Europe Explorer',
    description: 'Scopri la regione slovacca di Trnava: la storica Trnava, la località termale di Piešťany, i Piccoli Carpazi, Záhorie e le pianure del Danubio.',
    kicker: 'Città storiche, pendii carpatici e paesaggi fluviali',
    hook: 'La regione di Trnava riunisce paesaggi e storie diverse della Slovacchia occidentale. Trnava conserva, dietro le antiche mura e le torri, uno dei centri storici più caratteristici del paese. Piešťany è famosa per la tradizione termale e i fanghi curativi, mentre a nord si innalzano i boschi dei Piccoli Carpazi. A ovest si apre il paesaggio di Záhorie; a sud e a est le pianure fertili incontrano le zone golenali e i corsi del Danubio e del Váh.',
    scope: 'La regione amministrativa comprende sette distretti: Dunajská Streda, Galanta, Hlohovec, Piešťany, Senica, Skalica e Trnava. Si estende dalle pianure di Záhorie e del Danubio attraverso i Piccoli Carpazi fino a Žitný ostrov.',
    cta: 'Esplora la regione sulla mappa',
    areasHeading: 'Quattro paesaggi della regione di Trnava',
    areasIntro: 'In un territorio relativamente compatto si alternano città storiche, tradizione termale, boschi carpatici, vigneti e grandi fiumi.',
    areas: [
      ['Trnava e le città storiche', 'Il capoluogo regionale conserva un centro storico notevole. Skalica, Hlohovec e altre località raccontano storie di commercio, artigianato e istituzioni religiose.'],
      ['Piccoli Carpazi e vigneti', 'Crinali boscosi, paesaggi carsici e la grotta di Driny caratterizzano il nord. Ai piedi dei monti si trovano Smolenice, villaggi vinicoli e antiche residenze nobiliari.'],
      ['Záhorie e il margine occidentale', 'Il paesaggio più pianeggiante a ovest offre pinete, stagni e patrimonio culturale. Šaštín-Stráže è un importante luogo di pellegrinaggio e Skalica conserva una lunga tradizione cittadina.'],
      ['Piešťany, pianura danubiana e Žitný ostrov', 'Piešťany è legata alle terme e al fiume Váh. Più a sud, la pianura danubiana alterna canali, boschi ripariali, sorgenti termali e centri agricoli.']
    ],
    mapHeading: 'Esplora la regione di Trnava sulla mappa',
    mapText: 'La mappa di Europe Explorer offre una visione geografica della regione e dei suoi dintorni. La disponibilità dei singoli luoghi dipende dalla copertura cartografica attuale.',
    back: 'Torna alla guida della Slovacchia',
    tag: 'GUIDA REGIONALE',
    breadcrumbHome: 'Slovacchia'
  },
  nl: {
    locale: 'nl_SK', name: 'Regio Trnava',
    title: 'Regio Trnava – Trnava, Piešťany, Kleine Karpaten en de Donau | Europe Explorer',
    description: 'Ontdek de Slowaakse regio Trnava: het historische Trnava, kuuroord Piešťany, de Kleine Karpaten, Záhorie en het Donau-laagland.',
    kicker: 'Historische steden, Karpatenhellingen en brede rivierlandschappen',
    hook: 'De regio Trnava brengt verschillende landschappen en verhalen van West-Slowakije samen. Trnava heeft achter zijn oude muren en torens een van de opvallendste historische centra van het land behouden. Piešťany staat bekend om zijn kuurtraditie en geneeskrachtige modder, terwijl in het noorden de beboste Kleine Karpaten oprijzen. In het westen opent het landschap van Záhorie zich; in het zuiden en oosten lopen vruchtbare laaglanden over in uiterwaarden en de rivierenwereld van de Donau en de Váh.',
    scope: 'De bestuurlijke regio bestaat uit zeven districten: Dunajská Streda, Galanta, Hlohovec, Piešťany, Senica, Skalica en Trnava. Het gebied loopt van de laaglanden van Záhorie en de Donau via de Kleine Karpaten tot Žitný ostrov.',
    cta: 'Ontdek de regio op de kaart',
    areasHeading: 'Vier gezichten van de regio Trnava',
    areasIntro: 'In een relatief compact gebied komen historische steden, kuurtraditie, Karpatenbossen, wijngaarden en grote rivieren samen.',
    areas: [
      ['Trnava en historische steden', 'De regionale hoofdstad heeft een opmerkelijk goed bewaard historisch centrum. Skalica, Hlohovec en andere plaatsen vertellen verhalen over handel, ambachten en religieuze instellingen.'],
      ['Kleine Karpaten en wijnlandschap', 'Beboste bergkammen, karstlandschap en de grot Driny bepalen het noorden. Aan de voet liggen Smolenice, traditionele wijndorpen en historische adellijke landhuizen.'],
      ['Záhorie en de westelijke rand', 'Het vlakkere westen biedt dennenbossen, vijvers en cultureel erfgoed. Šaštín-Stráže is een belangrijk bedevaartsoord en Skalica bewaart een lange stedelijke traditie.'],
      ['Piešťany, Donau-laagland en Žitný ostrov', 'Piešťany is verbonden met kuuroorden en de rivier de Váh. Verder naar het zuiden wisselen kanalen, ooibossen, thermale bronnen en landbouwplaatsen elkaar af.']
    ],
    mapHeading: 'Ontdek de regio Trnava op de kaart',
    mapText: 'De Europe Explorer-kaart biedt een geografisch overzicht van de regio en haar omgeving. De beschikbaarheid van afzonderlijke plaatsen hangt af van de actuele kaartdekking.',
    back: 'Terug naar de gids voor Slowakije',
    tag: 'REGIOGIDS',
    breadcrumbHome: 'Slowakije'
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang) || !REGION) return new Response('Not found', { status: 404 })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const countryUrl = '/' + lang + '/places/slovakia'
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const destinations = REGION.destination_ids
    .map(id => destinationRegistry.destinations.find(item => item.id === id))
    .filter(item => item && item.route && item.source_file && item.record_status === 'active' && ['source_implemented', 'published'].includes(item.publication_status))
  const placeCards = destinations.map(item => '<a class="place-card" href="/' + lang + item.route + '"><span class="place-name">' + escapeHtml(item.localized_names?.[lang] || item.name) + '</span><span class="card-arrow" aria-hidden="true">↗</span></a>').join('')
  const placesSection = placeCards ? '<section class="places-section" aria-labelledby="places-heading"><h2 class="section-heading" id="places-heading">' + escapeHtml(lang === 'cs' ? 'Města a místa k objevování' : lang === 'de' ? 'Städte und Orte zum Entdecken' : lang === 'en' ? 'Towns and places to discover' : lang === 'es' ? 'Ciudades y lugares por descubrir' : lang === 'fr' ? 'Villes et lieux à découvrir' : lang === 'it' ? 'Città e luoghi da scoprire' : 'Steden en plekken om te ontdekken') + '</h2><div class="place-grid">' + placeCards + '</div></section>' : ''
  const areaCards = t.areas.map(([name, description]) => '<article class="area-card"><h3>' + escapeHtml(name) + '</h3><p>' + escapeHtml(description) + '</p></article>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'AdministrativeArea', name: t.name, containedInPlace: { '@type': 'Country', name: 'Slovakia' }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: t.breadcrumbHome, item: SITE + countryUrl }, { '@type': 'ListItem', position: 2, name: t.name, item: canonical }] }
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
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{position:relative;overflow:hidden;min-height:470px;padding:clamp(54px,8vw,100px) clamp(24px,10vw,160px);display:flex;align-items:center;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.copy{max-width:880px;position:relative;z-index:2}.breadcrumb{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.breadcrumb a{color:#f2a65a;text-decoration:none}.breadcrumb a:hover{text-decoration:underline}.breadcrumb .sep{color:#728594}.kicker{margin-top:27px;color:#9aabb7;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:790px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.8;margin:0}.support{font-size:14px;color:#9eafb9;margin-top:18px;line-height:1.7}.hero-action{margin-top:28px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:250px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible,.breadcrumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.cta span{font-size:19px}.art{position:absolute;right:7%;top:50%;transform:translateY(-50%);width:min(31vw,390px);height:300px;opacity:.92}.orb{position:absolute;inset:32px 50px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#42647a,#203b50 58%,#172a3b);box-shadow:inset -20px -12px 35px #0b1724,0 0 65px #294b6144}.grid-lines{position:absolute;inset:0;border-radius:50%;background:repeating-linear-gradient(0deg,transparent 0 27px,#b1c1c51c 28px 29px),repeating-linear-gradient(90deg,transparent 0 27px,#b1c1c51c 28px 29px);transform:rotate(-18deg)}.orbit{position:absolute;left:14px;top:93px;width:360px;height:130px;border:1px solid #e3a35c66;border-radius:50%;transform:rotate(-28deg)}.orbit.two{transform:rotate(34deg);border-color:#8fa9b744}.pin{position:absolute;width:9px;height:9px;border-radius:50%;background:#f2a65a;box-shadow:0 0 0 7px #f2a65a25}.pin.one{top:83px;left:166px}.pin.two{top:153px;left:243px}.pin.three{top:194px;left:112px}.visual-label{position:absolute;color:#d2a36f;font:9px 'DM Mono',monospace;letter-spacing:1px}.visual-label.a{left:0;top:20px}.visual-label.b{right:0;bottom:15px}.content{padding:64px clamp(24px,10vw,160px) 90px}.section-heading{font:600 clamp(25px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;letter-spacing:-.8px;margin:0 0 12px}.section-intro{max-width:760px;color:#9eafb9;line-height:1.75;margin:0 0 28px}.area-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.area-card{padding:25px 26px;background:#17283a;border:1px solid #2a4053;border-radius:5px;min-height:170px}.area-card h3{font:600 17px Manrope,sans-serif;color:#f2a65a;margin:0 0 12px}.area-card p{color:#b5c1c9;font-size:14px;line-height:1.75;margin:0}.map-note{margin-top:42px;padding:28px;border:1px solid #34495a;background:#142334;border-radius:5px}.map-note h2{font:600 23px Manrope,sans-serif;color:#f4f1e9;margin:0 0 10px}.map-note p{color:#aebdc6;line-height:1.7;margin:0;max-width:760px}.places-section{margin-top:42px}.place-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.place-card{display:flex;align-items:center;justify-content:space-between;padding:18px 20px;border:1px solid #34495a;background:#17283a;color:#f4f1e9;text-decoration:none;border-radius:4px}.place-card:hover{border-color:#f2a65a}.foot{padding:24px clamp(24px,10vw,160px);border-top:1px solid #263647;display:flex;justify-content:space-between;gap:18px;color:#738795;font:10px 'DM Mono',monospace;letter-spacing:.8px}.foot a{color:#f2a65a;text-decoration:none}.foot a:hover{text-decoration:underline}
@media(max-width:850px){.art{right:-55px;opacity:.3}.hero{padding-right:30px}.copy{max-width:100%}.place-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:600px){.topbar{align-items:flex-start;flex-direction:column;padding:14px 20px}.languages{justify-content:flex-start}.hero{padding:55px 23px 54px;min-height:0}.hero h1{letter-spacing:-1.8px}.hook{font-size:16px;line-height:1.68}.art{right:-155px;top:52%;opacity:.18}.cta{width:100%;min-width:0}.content{padding:40px 23px 56px}.area-grid,.place-grid{grid-template-columns:1fr}.area-card{min-height:0}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="copy"><nav class="breadcrumb" aria-label="Breadcrumb"><a href="${countryUrl}">${escapeHtml(t.breadcrumbHome)}</a><span class="sep">/</span><span aria-current="page">${escapeHtml(t.name)}</span></nav><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(t.name)}</h1><p class="hook">${escapeHtml(t.hook)}</p><p class="support">${escapeHtml(t.scope)}</p><div class="hero-action"><a class="cta" href="/?view=map&amp;country=SK&amp;lat=${CENTER.lat}&amp;lon=${CENTER.lon}&amp;zoom=${CENTER.zoom}&amp;lang=${lang}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><div class="art" aria-hidden="true"><div class="orb"><div class="grid-lines"></div><i class="pin one"></i><i class="pin two"></i><i class="pin three"></i></div><div class="orbit"></div><div class="orbit two"></div><span class="visual-label a">${escapeHtml(t.tag)}</span><span class="visual-label b">${CENTER.lat}° · ${CENTER.lon}°</span></div></section>
<section class="content" aria-labelledby="areas-heading"><h2 class="section-heading" id="areas-heading">${escapeHtml(t.areasHeading)}</h2><p class="section-intro">${escapeHtml(t.areasIntro)}</p><div class="area-grid">${areaCards}</div>
<section class="map-note" aria-labelledby="map-heading"><h2 id="map-heading">${escapeHtml(t.mapHeading)}</h2><p>${escapeHtml(t.mapText)}</p></section>
${placesSection}
</section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="${countryUrl}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
