const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/falkenschlucht'
const DESTINATION_ID = 'at-falkenschlucht'
const CENTER = { lat: '47.863360', lon: '15.443998', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const CITY = {
  cs: 'Falkenschlucht',
  de: 'Falkenschlucht',
  en: 'Falkenschlucht Gorge',
  es: 'Garganta Falkenschlucht',
  fr: 'Gorges de Falkenschlucht',
  it: 'Gola della Falkenschlucht',
  nl: 'Falkenschluchtkloof'
}
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Falkenschlucht_bei_T%C3%BCrnitz_01_2015-06.jpg/1280px-Falkenschlucht_bei_T%C3%BCrnitz_01_2015-06.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Falkenschlucht_bei_T%C3%BCrnitz_01_2015-06.jpg',
  author: 'Duke of W4',
  license: 'CC BY-SA 3.0 AT',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/at/'
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
const LANGS = {
  cs: {
    locale: 'cs_AT', country: 'Rakousko',
    title: 'Falkenschlucht – skalní soutěska a přírodní památka u Türnitzu | Europe Explorer',
    description: 'Objevte Falkenschlucht u rakouského Türnitzu: 600 metrů dlouhou soutěsku s až stometrovými skalními stěnami, potokem a jeskyní Nixhöhle.',
    kicker: 'Úzká soutěska ukrytá v lesích Dolního Rakouska',
    lead: 'Potok Retzbach se zařezává mezi vysoké skalní stěny a vytváří jednu z nejpůsobivějších přírodních scenérií okolí Türnitzu. Falkenschlucht je krátká, ale výrazná zastávka na cestě krajinou Mostviertelu.',
    support: 'Prozkoumejte soutěsku, její přístupové cesty i okolní krajinu na mapě Europe Exploreru.',
    cta: 'Prozkoumat Falkenschlucht na mapě',
    storyTitle: 'Šest set metrů mezi skalami a vodou',
    factLabel: 'Věděli jste?',
    fact: 'Falkenschlucht a jeskyně Nixhöhle byly vyhlášeny přírodní památkou v roce 1957.',
    imageAlt: 'Dřevěná lávka a úzký skalní průchod v soutěsce Falkenschlucht u Türnitzu.',
    visitTitle: 'Jak se k soutěsce dostat',
    visitText: 'Od parkoviště Eisernes Tor vede podél Retzbachu přibližně hodinová pěší cesta ke vstupu do soutěsky. Samotný průchod měří asi 600 metrů a zabere přibližně 30 minut. Po cestě lze odbočit k jeskyni Nixhöhle; před výpravou ověřte aktuální stav stezek a přístupnost.',
    officialLabel: 'Oficiální informace obce Türnitz'
  },
  de: {
    locale: 'de_AT', country: 'Österreich',
    title: 'Falkenschlucht – Felsklamm und Naturdenkmal bei Türnitz | Europe Explorer',
    description: 'Entdecken Sie die Falkenschlucht bei Türnitz: eine rund 600 Meter lange Klamm mit bis zu 100 Meter hohen Felswänden, Bachlauf und Nixhöhle.',
    kicker: 'Eine schmale Klamm in den Wäldern Niederösterreichs',
    lead: 'Der Retzbach hat sich tief zwischen steile Felswände eingeschnitten und eine der eindrucksvollsten Naturlandschaften rund um Türnitz geschaffen. Die Falkenschlucht ist ein kurzer, aber unvergesslicher Abstecher im Mostviertel.',
    support: 'Entdecken Sie die Klamm, ihre Zugänge und die umliegende Landschaft auf der Europe-Explorer-Karte.',
    cta: 'Falkenschlucht auf der Karte entdecken',
    storyTitle: 'Sechshundert Meter zwischen Fels und Wasser',
    factLabel: 'Schon gewusst?',
    fact: 'Die Falkenschlucht und die Nixhöhle wurden 1957 zum Naturdenkmal erklärt.',
    imageAlt: 'Holzsteg und schmaler Felsspalt in der Falkenschlucht bei Türnitz.',
    visitTitle: 'Der Weg zur Klamm',
    visitText: 'Vom Parkplatz Eisernes Tor führt ein etwa einstündiger Fußweg entlang des Retzbaches zum Eingang der Klamm. Die Schlucht selbst ist rund 600 Meter lang und in etwa 30 Minuten zu durchqueren. Ein schmaler Steig führt außerdem zur Nixhöhle. Prüfen Sie vor dem Besuch den aktuellen Zustand der Wege und die Zugänglichkeit.',
    officialLabel: 'Offizielle Informationen der Gemeinde Türnitz'
  },
  en: {
    locale: 'en_AT', country: 'Austria',
    title: 'Falkenschlucht Gorge – a natural monument near Türnitz | Europe Explorer',
    description: 'Explore Falkenschlucht near Türnitz in Lower Austria: a 600-metre gorge with cliffs rising up to 100 metres, a year-round stream and Nixhöhle cave.',
    kicker: 'A narrow gorge hidden in the forests of Lower Austria',
    lead: 'The Retzbach stream cuts between steep rock walls to form one of the most striking natural scenes near Türnitz. Falkenschlucht is a compact but memorable stop in the Mostviertel landscape.',
    support: 'Explore the gorge, its access paths and the surrounding countryside on the Europe Explorer map.',
    cta: 'Explore Falkenschlucht on the map',
    storyTitle: 'Six hundred metres between rock and water',
    factLabel: 'Did you know?',
    fact: 'Falkenschlucht and the nearby Nixhöhle cave were designated natural monuments in 1957.',
    imageAlt: 'A wooden footbridge and narrow rock passage inside Falkenschlucht Gorge near Türnitz.',
    visitTitle: 'Reaching the gorge',
    visitText: 'From the Eisernes Tor car park, a walk of about one hour follows the Retzbach stream to the gorge entrance. The gorge itself is around 600 metres long and takes roughly 30 minutes to walk through. A narrow path also leads to Nixhöhle cave. Check current trail conditions and access information before setting out.',
    officialLabel: 'Official information from the municipality of Türnitz'
  },
  es: {
    locale: 'es_AT', country: 'Austria',
    title: 'Falkenschlucht – garganta natural cerca de Türnitz | Europe Explorer',
    description: 'Descubre Falkenschlucht, cerca de Türnitz: una garganta de unos 600 metros, paredes rocosas de hasta 100 metros y la cueva Nixhöhle.',
    kicker: 'Una garganta estrecha entre los bosques de Baja Austria',
    lead: 'El arroyo Retzbach se abre paso entre paredes rocosas escarpadas y crea uno de los paisajes naturales más llamativos de los alrededores de Türnitz. Falkenschlucht es una parada breve, pero inolvidable, en la región de Mostviertel.',
    support: 'Explora la garganta, sus accesos y el paisaje que la rodea en el mapa de Europe Explorer.',
    cta: 'Explorar Falkenschlucht en el mapa',
    storyTitle: 'Seiscientos metros entre roca y agua',
    factLabel: '¿Sabías que…?',
    fact: 'Falkenschlucht y la cercana cueva Nixhöhle fueron declaradas monumentos naturales en 1957.',
    imageAlt: 'Pasarela de madera y estrecho paso rocoso en la garganta Falkenschlucht, cerca de Türnitz.',
    visitTitle: 'Cómo llegar a la garganta',
    visitText: 'Desde el aparcamiento de Eisernes Tor, un camino de aproximadamente una hora sigue el arroyo Retzbach hasta la entrada. El tramo de garganta mide unos 600 metros y se recorre en alrededor de 30 minutos. Un sendero estrecho permite desviarse a la cueva Nixhöhle. Antes de salir, consulta el estado de los caminos y las condiciones de acceso.',
    officialLabel: 'Información oficial del municipio de Türnitz'
  },
  fr: {
    locale: 'fr_AT', country: 'Autriche',
    title: 'Falkenschlucht – gorge naturelle près de Türnitz | Europe Explorer',
    description: 'Découvrez Falkenschlucht près de Türnitz : une gorge de 600 mètres environ, des parois hautes de 100 mètres et la grotte Nixhöhle.',
    kicker: 'Une gorge étroite au cœur des forêts de Basse-Autriche',
    lead: 'Le ruisseau Retzbach s’est frayé un passage entre de hautes parois rocheuses et compose l’un des paysages naturels les plus saisissants des environs de Türnitz. Falkenschlucht est une halte courte, mais marquante, dans le Mostviertel.',
    support: 'Explorez la gorge, ses chemins d’accès et les paysages environnants sur la carte Europe Explorer.',
    cta: 'Explorer Falkenschlucht sur la carte',
    storyTitle: 'Six cents mètres entre la roche et l’eau',
    factLabel: 'Le saviez-vous ?',
    fact: 'Falkenschlucht et la grotte voisine Nixhöhle sont classées monuments naturels depuis 1957.',
    imageAlt: 'Passerelle en bois et passage rocheux étroit dans la gorge Falkenschlucht près de Türnitz.',
    visitTitle: 'Accéder à la gorge',
    visitText: 'Depuis le parking d’Eisernes Tor, un chemin d’environ une heure longe le Retzbach jusqu’à l’entrée de la gorge. Le passage lui-même mesure près de 600 mètres et se parcourt en une trentaine de minutes. Un sentier étroit permet aussi de rejoindre la grotte Nixhöhle. Avant le départ, vérifiez l’état des chemins et les conditions d’accès.',
    officialLabel: 'Informations officielles de la commune de Türnitz'
  },
  it: {
    locale: 'it_AT', country: 'Austria',
    title: 'Falkenschlucht – gola naturale vicino a Türnitz | Europe Explorer',
    description: 'Scopri la Falkenschlucht vicino a Türnitz: una gola lunga circa 600 metri, pareti rocciose alte fino a 100 metri e la grotta Nixhöhle.',
    kicker: 'Una gola stretta nascosta nei boschi della Bassa Austria',
    lead: 'Il torrente Retzbach si è scavato un passaggio tra ripide pareti rocciose, creando uno degli scenari naturali più suggestivi nei dintorni di Türnitz. La Falkenschlucht è una tappa breve ma memorabile nel paesaggio del Mostviertel.',
    support: 'Esplora la gola, i sentieri di accesso e il paesaggio circostante sulla mappa di Europe Explorer.',
    cta: 'Esplora la Falkenschlucht sulla mappa',
    storyTitle: 'Seicento metri tra roccia e acqua',
    factLabel: 'Lo sapevi?',
    fact: 'La Falkenschlucht e la vicina grotta Nixhöhle sono monumenti naturali dal 1957.',
    imageAlt: 'Passerella di legno e stretto passaggio roccioso nella gola Falkenschlucht vicino a Türnitz.',
    visitTitle: 'Come raggiungere la gola',
    visitText: 'Dal parcheggio Eisernes Tor, un percorso a piedi di circa un’ora segue il torrente Retzbach fino all’ingresso della gola. Il tratto nella gola è lungo circa 600 metri e richiede all’incirca 30 minuti. Un sentiero stretto conduce anche alla grotta Nixhöhle. Prima della visita verifica le condizioni dei sentieri e l’accessibilità.',
    officialLabel: 'Informazioni ufficiali del comune di Türnitz'
  },
  nl: {
    locale: 'nl_AT', country: 'Oostenrijk',
    title: 'Falkenschlucht – natuurlijke kloof bij Türnitz | Europe Explorer',
    description: 'Ontdek de Falkenschlucht bij Türnitz: een kloof van circa 600 meter met rotswanden tot 100 meter hoog en de nabijgelegen Nixhöhle.',
    kicker: 'Een smalle kloof verscholen in de bossen van Neder-Oostenrijk',
    lead: 'De beek Retzbach heeft zich tussen steile rotswanden een weg gebaand en zo een van de opvallendste natuurtaferelen bij Türnitz gevormd. De Falkenschlucht is een korte, maar onvergetelijke stop in het landschap van het Mostviertel.',
    support: 'Verken de kloof, de toegangswegen en het omliggende landschap op de kaart van Europe Explorer.',
    cta: 'Ontdek de Falkenschlucht op de kaart',
    storyTitle: 'Zeshonderd meter tussen rotsen en water',
    factLabel: 'Wist je dat?',
    fact: 'De Falkenschlucht en de nabijgelegen grot Nixhöhle zijn sinds 1957 beschermde natuurmonumenten.',
    imageAlt: 'Houten loopbrug en smalle rotspassage in de Falkenschlucht bij Türnitz.',
    visitTitle: 'De kloof bereiken',
    visitText: 'Vanaf de parkeerplaats Eisernes Tor loopt een wandelpad van ongeveer een uur langs de Retzbach naar de ingang van de kloof. De kloof zelf is circa 600 meter lang en vraagt ongeveer 30 minuten om te doorkruisen. Een smal pad leidt ook naar de grot Nixhöhle. Controleer voor vertrek de actuele toestand van de paden en de toegankelijkheid.',
    officialLabel: 'Officiële informatie van de gemeente Türnitz'
  }
}
const STORIES = {
  cs: 'Falkenschlucht leží jižně od Türnitzu v zalesněném údolí, kde se Retzbach postupně mění v úzký horský proud. Voda zde vyhloubila přibližně šest set metrů dlouhou soutěsku, jejíž skalní stěny místy dosahují výšky až sta metrů. Dno je široké jen šest až dvacet metrů a stezka vede těsně kolem vody, přes lávky a skalní průchody. Potok protéká soutěskou po celý rok, takže její podoba se mění podle počasí i množství vody. Falkenschlucht spolu s jeskyní Nixhöhle získala ochranu přírodní památky v roce 1957. K jeskyni odbočuje úzká pěšina, přibližně deset minut od hlavní trasy. Nedaleko vstupu se nachází také Innerebengrotte, skalní dutina s pramenem, který padá volně na její dno. Výlet začíná obvykle u parkoviště Eisernes Tor; odtud vede podél Retzbachu zhruba hodinový pěší přístup. Samotný průchod soutěskou zabere asi půl hodiny. Místo je součástí přírodního okolí Türnitzu a připomíná, jak výraznou krajinu dokáže vytvořit malý vodní tok.',
  de: 'Südlich von Türnitz liegt die Falkenschlucht in einem bewaldeten Tal, in dem der Retzbach zu einem schmalen Gebirgsbach wird. Das Wasser hat hier eine etwa 600 Meter lange Klamm geformt; ihre Felswände ragen stellenweise bis zu 100 Meter hoch auf. Die Sohle ist nur sechs bis zwanzig Meter breit, und der Weg führt dicht am Wasser entlang, über Stege und durch enge Felspassagen. Der Bach führt das ganze Jahr Wasser, sodass sich das Bild der Schlucht je nach Wetter und Wasserstand verändert. Gemeinsam mit der Nixhöhle wurde die Falkenschlucht 1957 zum Naturdenkmal erklärt. Ein schmaler Steig zweigt zur Höhle ab; der Abstecher dauert ungefähr zehn Minuten. Nahe dem Eingang liegt außerdem die Innerebengrotte, eine Felsgrotte mit einer Quelle, deren Wasser frei auf den Boden stürzt. Der übliche Ausgangspunkt ist der Parkplatz Eisernes Tor. Von dort führt ein etwa einstündiger Fußweg am Retzbach entlang zum Schluchteingang. Die Durchquerung der Klamm selbst dauert rund eine halbe Stunde. Der Ort zeigt eindrucksvoll, wie ein kleiner Wasserlauf eine markante Landschaft formen kann.',
  en: 'Falkenschlucht lies south of Türnitz in a wooded valley where the Retzbach narrows into a mountain stream. Over time, the water carved a gorge about 600 metres long, with rock walls rising to around 100 metres in places. The floor is only six to twenty metres wide, and the path follows the water through tight passages and across footbridges. The stream flows throughout the year, so the character of the gorge changes with the weather and water level. Falkenschlucht and the nearby Nixhöhle cave were declared natural monuments in 1957. A narrow path branches off to the cave, around a ten-minute walk from the main route. Near the gorge entrance is also the Innerebengrotte, a rock grotto with a spring that falls freely to the floor below. Most visitors start at the Eisernes Tor car park and walk for about an hour along the Retzbach to reach the entrance. The passage through the gorge itself takes roughly half an hour. This small corner of the Türnitz landscape is a striking reminder of how a modest stream can shape dramatic rock scenery.',
  es: 'Falkenschlucht se encuentra al sur de Türnitz, en un valle boscoso donde el arroyo Retzbach se estrecha hasta convertirse en un torrente de montaña. El agua ha excavado una garganta de unos 600 metros de longitud, con paredes rocosas que alcanzan aproximadamente 100 metros de altura en algunos puntos. El fondo mide apenas entre seis y veinte metros de ancho, y el sendero avanza junto al agua por pasajes estrechos y pasarelas. El arroyo lleva agua durante todo el año, por lo que el aspecto de la garganta cambia con el tiempo y el caudal. Falkenschlucht y la cercana cueva Nixhöhle fueron declaradas monumentos naturales en 1957. Un sendero estrecho se desvía hacia la cueva, a unos diez minutos del recorrido principal. Cerca de la entrada también se encuentra Innerebengrotte, una gruta rocosa con un manantial que cae libremente hasta el suelo. La excursión suele comenzar en el aparcamiento de Eisernes Tor; desde allí se camina alrededor de una hora junto al Retzbach. El paso por la garganta dura aproximadamente media hora. Este rincón del entorno de Türnitz muestra cómo un pequeño arroyo puede modelar un paisaje sorprendente.',
  fr: 'Falkenschlucht se trouve au sud de Türnitz, dans une vallée boisée où le Retzbach se resserre pour devenir un torrent de montagne. L’eau a creusé une gorge d’environ 600 mètres de long, bordée par endroits de parois rocheuses hautes de près de 100 mètres. Le fond ne mesure que six à vingt mètres de largeur et le sentier longe le cours d’eau, franchissant des passerelles et des passages étroits. Le ruisseau coule toute l’année ; l’aspect de la gorge varie donc selon la météo et le niveau de l’eau. Falkenschlucht et la grotte voisine Nixhöhle sont classées monuments naturels depuis 1957. Un petit sentier bifurque vers la grotte, à une dizaine de minutes de l’itinéraire principal. Près de l’entrée se trouve aussi l’Innerebengrotte, une cavité rocheuse où une source se déverse librement sur le sol. La promenade commence généralement au parking d’Eisernes Tor. De là, il faut environ une heure à pied le long du Retzbach pour atteindre l’entrée ; la traversée de la gorge prend une trentaine de minutes. Ce site près de Türnitz illustre la force patiente de l’eau sur la roche.',
  it: 'La Falkenschlucht si trova a sud di Türnitz, in una valle boscosa dove il Retzbach si restringe fino a diventare un torrente di montagna. L’acqua ha scavato una gola lunga circa 600 metri, con pareti rocciose che in alcuni punti raggiungono i 100 metri di altezza. Il fondo è largo soltanto da sei a venti metri e il sentiero segue da vicino il corso d’acqua, attraversando passerelle e stretti passaggi nella roccia. Il torrente scorre durante tutto l’anno e l’aspetto della gola cambia con il meteo e il livello dell’acqua. La Falkenschlucht e la vicina grotta Nixhöhle sono state dichiarate monumenti naturali nel 1957. Un sentiero stretto devia verso la grotta, raggiungibile in circa dieci minuti dal percorso principale. Vicino all’ingresso si trova anche l’Innerebengrotte, una cavità rocciosa con una sorgente che precipita liberamente sul fondo. Il punto di partenza abituale è il parcheggio Eisernes Tor; da qui si cammina per circa un’ora lungo il Retzbach. L’attraversamento della gola richiede circa mezz’ora. Questo angolo vicino a Türnitz mostra la paziente forza dell’acqua nel modellare la roccia.',
  nl: 'De Falkenschlucht ligt ten zuiden van Türnitz in een bebost dal, waar de Retzbach smaller wordt en verandert in een bergbeek. Het water heeft hier een kloof van ongeveer 600 meter lang uitgesleten; de rotswanden reiken op sommige plaatsen tot circa 100 meter hoog. De bodem is slechts zes tot twintig meter breed en het pad volgt de beek langs loopbruggen en nauwe rotspassages. De beek voert het hele jaar water, waardoor de kloof er afhankelijk van het weer en de waterstand telkens anders uitziet. De Falkenschlucht en de nabijgelegen grot Nixhöhle werden in 1957 tot natuurmonument verklaard. Een smal pad buigt af naar de grot, op ongeveer tien minuten van de hoofdroute. Vlak bij de ingang ligt ook de Innerebengrotte, een rotsholte met een bron die vrij naar beneden stroomt. De wandeling begint meestal bij de parkeerplaats Eisernes Tor. Vandaar duurt de tocht langs de Retzbach ongeveer een uur tot de kloofingang. De doorgang door de kloof zelf neemt ongeveer een halfuur in beslag. Deze plek bij Türnitz laat zien hoe een kleine beek een indrukwekkend landschap kan vormen.'
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="crumb"><a href="/' + lang + '/places/austria">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(CITY[lang]) + '</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: CITY[lang], alternateName: ['Falkenschlucht bei Türnitz', 'Falkenschlucht mit Nixluke'], description: t.description, url: canonical, image: PHOTO.src, containedInPlace: { '@type': 'AdministrativeArea', name: 'Türnitz, Lower Austria' }, geo: { '@type': 'GeoCoordinates', latitude: 47.863360, longitude: 15.443998 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + '/places/austria' },
      { '@type': 'ListItem', position: 2, name: CITY[lang], item: canonical }
    ] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:42px clamp(24px,8vw,130px);background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.visit{padding:34px clamp(24px,12vw,190px) 48px;background:#142437;border-top:1px solid #293b4c}.visit-inner{max-width:900px;margin:auto}.visit h2{font:700 26px Manrope,sans-serif;color:#f4f1e9}.visit p{color:#b8c5cd;line-height:1.8}.visit a{color:#f1c08d}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:34px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:30px 22px 34px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><p class="kicker">${escapeHtml(t.kicker)}</p><h1>${escapeHtml(CITY[lang])}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang).replace(/&/g, '&amp;')}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4800" height="3200" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit"><a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">${PHOTO.author} / Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(STORIES[lang])}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
<section class="visit"><div class="visit-inner"><h2>${escapeHtml(t.visitTitle)}</h2><p>${escapeHtml(t.visitText)}</p><p><a href="https://www.tuernitz.gv.at/Tourismus/Entdecken/Falkenschlucht" target="_blank" rel="noopener noreferrer">${escapeHtml(t.officialLabel)} ↗</a></p></div></section>
${discovery}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">Europe Explorer ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
