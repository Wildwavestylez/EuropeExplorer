import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/muckenkogel-hinteralm'
const DESTINATION_ID = 'at-muckenkogel-hinteralm'
const CENTER = { lat: '47.9762', lon: '15.6090', zoom: '14' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/MuckenkogelHinteralm.jpg?width=1280',
  filePage: 'https://commons.wikimedia.org/wiki/File:MuckenkogelHinteralm.jpg',
  author: 'WA-Wien',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  cs: {
    locale: 'cs_AT', country: 'Rakousko', name: 'Muckenkogel a Hinteralm',
    title: 'Muckenkogel a Hinteralm – horské louky nad Lilienfeldem | Europe Explorer',
    description: 'Poznejte Muckenkogel (1 248 m) a Hinteralm (1 313 m) v Gutensteinských Alpách. Panoramatické výhledy, horské chaty a stopa lyžařského průkopníka Mathiase Zdarského.',
    kicker: 'Dva panoramatické vrcholy nad Lilienfeldem',
    lead: 'Nad údolím Traisen se zvedají dvě horské výšiny propojené loukami, lesními cestami a panoramatickou stezkou. Muckenkogel a Hinteralm spojují alpské výhledy s příběhem zrodu závodního lyžování.',
    support: 'Prozkoumejte vrcholy, horské chaty, lanovku i turistické trasy v okolí Lilienfeldu na mapě Europe Exploreru.',
    cta: 'Prozkoumat Muckenkogel a Hinteralm na mapě',
    storyTitle: 'Krajina, kde se psaly první kapitoly alpského lyžování',
    story: 'Muckenkogel a Hinteralm tvoří výraznou horskou dvojici nad Lilienfeldem v Gutensteinských Alpách. Muckenkogel dosahuje 1 248 metrů, sousední Hinteralm 1 313 metrů a její vrcholové louky patří k nejvýše položeným vyhlídkovým místům okresu. Za jasného počasí se odtud otevírá pohled přes Dunajské údolí i hluboko do Alp. Muckenkogel je spojen se jménem Mathiase Zdarského, který zde 19. března 1905 uspořádal první slalomový závod v historii alpského lyžování. Jeho odkaz připomíná naučná stezka s modely vynálezů i panoramatická trasa. Ta vede od horní stanice sedačkové lanovky přes oba vrcholy a Hinteralm zpět přes Klosteralm. Na loukách Hinteralm stojí Traisnerhütte, tradiční horská chata s výhledem do okolních hor. Oblast nabízí klidné alpské pastviny, lesní úseky, vodopády i značené cesty pro pěší a horská kola.',
    factLabel: 'Věděli jste?', fact: 'Mathias Zdarsky zde 19. března 1905 uspořádal první slalomový závod alpského lyžování.',
    imageAlt: 'Pohled od západu na Muckenkogel vlevo a horskou oblast Hinteralm vpravo.',
    visitTitle: 'Lanovkou vzhůru, pěšky mezi vrcholy',
    visitText: 'Sedačková lanovka z Lilienfeldu usnadňuje výstup na Muckenkogel; od její horní stanice pokračuje panoramatický okruh přes Muckenkogel a Hinteralm zpět přes Klosteralm a trvá přibližně dvě a půl hodiny. K Traisnerhütte na Hinteralm je to od horní stanice asi 45 minut pěšky, z Lilienfeldu přibližně dvě a půl hodiny. Provoz lanovky i horských chat je sezonní nebo se může měnit, proto si před cestou ověřte aktuální podmínky.',
    officialLabel: 'Oficiální informace o turistice na Muckenkogelu',
    back: 'Zpět na průvodce Rakouskem'
  },
  de: {
    locale: 'de_AT', country: 'Österreich', name: 'Muckenkogel und Hinteralm',
    title: 'Muckenkogel und Hinteralm – Almen über Lilienfeld | Europe Explorer',
    description: 'Entdecken Sie Muckenkogel (1.248 m) und Hinteralm (1.313 m) in den Gutensteiner Alpen: Panoramablicke, Berghütten und die Geschichte des Skipioniers Mathias Zdarsky.',
    kicker: 'Zwei aussichtsreiche Gipfel über Lilienfeld',
    lead: 'Über dem Traisental erheben sich zwei Berge, verbunden durch Almwiesen, Waldwege und einen aussichtsreichen Rundweg. Muckenkogel und Hinteralm vereinen alpine Weite mit der Geschichte des frühen Skirennsports.',
    support: 'Entdecken Sie Gipfel, Berghütten, Sessellift und Wanderwege rund um Lilienfeld auf der Europe-Explorer-Karte.',
    cta: 'Muckenkogel und Hinteralm auf der Karte entdecken',
    storyTitle: 'Wo ein Kapitel der alpinen Skigeschichte begann',
    story: 'Muckenkogel und Hinteralm bilden ein markantes Bergpaar oberhalb von Lilienfeld in den Gutensteiner Alpen. Der Muckenkogel ist 1.248 Meter hoch, die benachbarte Hinteralm erreicht 1.313 Meter. Ihre offenen Almflächen zählen zu den aussichtsreichen Höhen des Bezirks. Bei klarer Sicht reicht der Blick über das Donautal und weit in die Alpen. Der Muckenkogel ist eng mit dem Skipionier Mathias Zdarsky verbunden: Am 19. März 1905 veranstaltete er hier den ersten Torlauf der alpinen Skigeschichte. Ein Erfinderweg mit originalgetreuen Modellen und ein Panoramaweg halten seine Geschichte lebendig. Der Rundweg führt von der Bergstation des Sessellifts über Muckenkogel und Hinteralm und kehrt über die Klosteralm zurück. Auf den Wiesen der Hinteralm steht die Traisnerhütte, eine traditionsreiche Einkehr mit weitem Bergblick. Die Landschaft verbindet Almwiesen, Waldpassagen, Wasserfälle und markierte Wege für Wanderer und Mountainbiker.',
    factLabel: 'Schon gewusst?', fact: 'Mathias Zdarsky veranstaltete hier am 19. März 1905 den ersten Torlauf der alpinen Skigeschichte.',
    imageAlt: 'Blick von Westen auf den Muckenkogel links und die Hinteralm rechts.',
    visitTitle: 'Mit dem Sessellift hinauf und zu Fuß über die Gipfel',
    visitText: 'Der Sessellift von Lilienfeld erleichtert den Aufstieg zum Muckenkogel. Von der Bergstation führt ein etwa zweieinhalbstündiger Panorama-Rundweg über Muckenkogel und Hinteralm zurück zur Klosteralm. Zur Traisnerhütte auf der Hinteralm sind es ab der Bergstation rund 45 Gehminuten; von Lilienfeld etwa zweieinhalb Stunden. Betriebszeiten des Lifts und Öffnungszeiten der Hütten können saisonal variieren – prüfen Sie vor der Tour die aktuellen Angaben.',
    officialLabel: 'Offizielle Wanderinformationen zum Muckenkogel',
    back: 'Zurück zum Österreich-Reiseführer'
  },
  en: {
    locale: 'en_AT', country: 'Austria', name: 'Muckenkogel and Hinteralm',
    title: 'Muckenkogel and Hinteralm – alpine pastures above Lilienfeld | Europe Explorer',
    description: 'Explore Muckenkogel (1,248 m) and Hinteralm (1,313 m) in the Gutenstein Alps, with panoramic trails, mountain huts and the legacy of ski pioneer Mathias Zdarsky.',
    kicker: 'Two panoramic peaks above Lilienfeld',
    lead: 'Above the Traisen valley, two mountain heights rise among alpine meadows, forest paths and a scenic ridge walk. Muckenkogel and Hinteralm bring together wide-open views and the story of early alpine ski racing.',
    support: 'Explore the summits, mountain huts, chairlift and walking routes around Lilienfeld on the Europe Explorer map.',
    cta: 'Explore Muckenkogel and Hinteralm on the map',
    storyTitle: 'A mountain landscape linked to the beginnings of alpine skiing',
    story: 'Muckenkogel and Hinteralm form a distinctive pair of mountains above Lilienfeld in the Gutenstein Alps. Muckenkogel reaches 1,248 metres, while neighbouring Hinteralm rises to 1,313 metres. Its open alpine meadows are among the district’s most rewarding viewpoints, with clear-day views north across the Danube valley and south into the Alps. Muckenkogel is closely associated with ski pioneer Mathias Zdarsky, who organised the first alpine skiing slalom race here on 19 March 1905. A themed inventor’s trail with life-size models and a panoramic hiking route keep that story present in the landscape. The circular route starts at the chairlift’s upper station, crosses Muckenkogel and Hinteralm, then returns via Klosteralm. The Traisnerhütte stands on the Hinteralm meadows, offering a traditional mountain stop and far-reaching views. Around the two peaks, marked trails pass through pastureland, forest and waterfall scenery, welcoming walkers and mountain bikers.',
    factLabel: 'Did you know?', fact: 'On 19 March 1905, Mathias Zdarsky organised the first alpine skiing slalom race on Muckenkogel.',
    imageAlt: 'View from the west showing Muckenkogel on the left and the Hinteralm mountain area on the right.',
    visitTitle: 'Ride the chairlift, then walk between the peaks',
    visitText: 'The Lilienfeld chairlift makes the ascent towards Muckenkogel easier. From its upper station, the panoramic circular trail crosses Muckenkogel and Hinteralm and returns via Klosteralm in about two and a half hours. The walk from the lift station to Traisnerhütte on Hinteralm takes around 45 minutes; walking up from Lilienfeld takes about two and a half hours. Lift and hut schedules can vary by season, so check current local information before setting out.',
    officialLabel: 'Official hiking information for Muckenkogel',
    back: 'Back to the Austria guide'
  },
  es: {
    locale: 'es_AT', country: 'Austria', name: 'Muckenkogel y Hinteralm',
    title: 'Muckenkogel y Hinteralm – praderas alpinas sobre Lilienfeld | Europe Explorer',
    description: 'Descubre Muckenkogel (1.248 m) y Hinteralm (1.313 m), en los Alpes de Gutenstein: miradores, refugios y la historia del pionero del esquí Mathias Zdarsky.',
    kicker: 'Dos cumbres panorámicas sobre Lilienfeld',
    lead: 'Sobre el valle del Traisen se alzan dos montañas unidas por praderas alpinas, caminos forestales y una ruta panorámica. Muckenkogel y Hinteralm combinan grandes vistas con la historia de los primeros años del esquí alpino.',
    support: 'Explora las cumbres, los refugios, el telesilla y las rutas de senderismo de Lilienfeld en el mapa de Europe Explorer.',
    cta: 'Explorar Muckenkogel y Hinteralm en el mapa',
    storyTitle: 'Un paisaje ligado a los comienzos del esquí alpino',
    story: 'Muckenkogel y Hinteralm forman una pareja de montañas característica sobre Lilienfeld, en los Alpes de Gutenstein. Muckenkogel alcanza los 1.248 metros y la vecina Hinteralm llega a los 1.313. Sus praderas abiertas ofrecen miradores amplios: con buen tiempo, la vista se extiende hacia el valle del Danubio al norte y hacia los Alpes al sur. Muckenkogel está ligado al pionero del esquí Mathias Zdarsky, que organizó aquí el primer eslalon de la historia del esquí alpino el 19 de marzo de 1905. Un sendero temático con modelos de sus inventos y una ruta panorámica recuerdan aquel episodio. El recorrido circular parte de la estación superior del telesilla, pasa por ambas cumbres y regresa por Klosteralm. En las praderas de Hinteralm se encuentra la Traisnerhütte, un refugio tradicional con vistas a las montañas. Los senderos señalizados atraviesan pastos, bosques y zonas de cascadas, y atraen tanto a caminantes como a ciclistas de montaña.',
    factLabel: '¿Sabías que…?', fact: 'El 19 de marzo de 1905, Mathias Zdarsky organizó en Muckenkogel el primer eslalon del esquí alpino.',
    imageAlt: 'Vista desde el oeste con Muckenkogel a la izquierda y la zona montañosa de Hinteralm a la derecha.',
    visitTitle: 'Subir en telesilla y caminar entre las cumbres',
    visitText: 'El telesilla de Lilienfeld facilita la subida hacia Muckenkogel. Desde la estación superior, el sendero panorámico circular pasa por Muckenkogel y Hinteralm y vuelve por Klosteralm en unas dos horas y media. Desde la estación hasta el refugio Traisnerhütte hay unos 45 minutos a pie; desde Lilienfeld, alrededor de dos horas y media. Los horarios del telesilla y de los refugios pueden variar según la temporada: consulta la información local antes de salir.',
    officialLabel: 'Información oficial de senderismo en Muckenkogel',
    back: 'Volver a la guía de Austria'
  },
  fr: {
    locale: 'fr_AT', country: 'Autriche', name: 'Muckenkogel et Hinteralm',
    title: 'Muckenkogel et Hinteralm – alpages au-dessus de Lilienfeld | Europe Explorer',
    description: 'Découvrez le Muckenkogel (1 248 m) et la Hinteralm (1 313 m), dans les Alpes de Gutenstein : panoramas, refuges et histoire du pionnier du ski Mathias Zdarsky.',
    kicker: 'Deux sommets panoramiques au-dessus de Lilienfeld',
    lead: 'Au-dessus de la vallée de la Traisen, deux sommets se relient par des alpages, des chemins forestiers et un itinéraire panoramique. Le Muckenkogel et la Hinteralm associent grands paysages et histoire des débuts du ski alpin.',
    support: 'Explorez les sommets, les refuges, le télésiège et les sentiers autour de Lilienfeld sur la carte Europe Explorer.',
    cta: 'Explorer le Muckenkogel et la Hinteralm sur la carte',
    storyTitle: 'Un paysage lié aux débuts du ski alpin',
    story: 'Le Muckenkogel et la Hinteralm forment un duo montagneux emblématique au-dessus de Lilienfeld, dans les Alpes de Gutenstein. Le Muckenkogel culmine à 1 248 mètres et la Hinteralm voisine à 1 313 mètres. Ses prairies ouvertes comptent parmi les beaux belvédères du district : par temps clair, le regard porte vers le nord au-delà de la vallée du Danube et vers le sud au cœur des Alpes. Le Muckenkogel est associé au pionnier du ski Mathias Zdarsky, qui y organisa le premier slalom de l’histoire du ski alpin le 19 mars 1905. Un sentier consacré à ses inventions, jalonné de modèles, et un itinéraire panoramique perpétuent ce souvenir. La boucle part de la station supérieure du télésiège, passe par les deux sommets et revient par la Klosteralm. Sur les prairies de la Hinteralm se trouve le refuge traditionnel Traisnerhütte. Les chemins balisés traversent alpages, forêts et paysages de cascades, pour les randonneurs comme pour les vététistes.',
    factLabel: 'Le saviez-vous ?', fact: 'Le 19 mars 1905, Mathias Zdarsky organisa au Muckenkogel le premier slalom de l’histoire du ski alpin.',
    imageAlt: 'Vue depuis l’ouest montrant le Muckenkogel à gauche et le secteur montagneux de la Hinteralm à droite.',
    visitTitle: 'Prendre le télésiège puis marcher entre les sommets',
    visitText: 'Le télésiège de Lilienfeld facilite la montée vers le Muckenkogel. Depuis la station supérieure, le circuit panoramique passe par le Muckenkogel et la Hinteralm avant de revenir par la Klosteralm ; comptez environ deux heures et demie. La marche jusqu’au refuge Traisnerhütte depuis la station dure environ 45 minutes, contre près de deux heures et demie depuis Lilienfeld. Les horaires du télésiège et des refuges peuvent varier selon la saison : vérifiez les informations locales avant le départ.',
    officialLabel: 'Informations officielles sur les randonnées au Muckenkogel',
    back: 'Retour au guide de l’Autriche'
  },
  it: {
    locale: 'it_AT', country: 'Austria', name: 'Muckenkogel e Hinteralm',
    title: 'Muckenkogel e Hinteralm – pascoli alpini sopra Lilienfeld | Europe Explorer',
    description: 'Scopri il Muckenkogel (1.248 m) e la Hinteralm (1.313 m), nelle Alpi di Gutenstein: panorami, rifugi e la storia del pioniere dello sci Mathias Zdarsky.',
    kicker: 'Due cime panoramiche sopra Lilienfeld',
    lead: 'Sopra la valle del Traisen si innalzano due montagne collegate da pascoli alpini, sentieri nel bosco e un itinerario panoramico. Muckenkogel e Hinteralm uniscono ampi orizzonti e la storia degli inizi dello sci alpino.',
    support: 'Esplora le cime, i rifugi, la seggiovia e i sentieri intorno a Lilienfeld sulla mappa di Europe Explorer.',
    cta: 'Esplora Muckenkogel e Hinteralm sulla mappa',
    storyTitle: 'Un paesaggio legato agli inizi dello sci alpino',
    story: 'Muckenkogel e Hinteralm formano una coppia di montagne riconoscibile sopra Lilienfeld, nelle Alpi di Gutenstein. Il Muckenkogel raggiunge i 1.248 metri, mentre la vicina Hinteralm arriva a 1.313 metri. I suoi prati aperti sono tra i punti panoramici più belli del distretto: nelle giornate limpide lo sguardo spazia a nord oltre la valle del Danubio e a sud verso le Alpi. Il Muckenkogel è legato al pioniere dello sci Mathias Zdarsky, che qui organizzò il primo slalom della storia dello sci alpino il 19 marzo 1905. Un sentiero dedicato alle sue invenzioni, con modelli in scala reale, e un percorso panoramico ne ricordano l’eredità. L’itinerario circolare parte dalla stazione a monte della seggiovia, attraversa entrambe le cime e rientra passando per la Klosteralm. Sui prati della Hinteralm sorge la tradizionale Traisnerhütte. I sentieri segnalati attraversano alpeggi, boschi e cascate e sono adatti a escursionisti e appassionati di mountain bike.',
    factLabel: 'Lo sapevi?', fact: 'Il 19 marzo 1905 Mathias Zdarsky organizzò al Muckenkogel il primo slalom della storia dello sci alpino.',
    imageAlt: 'Veduta da ovest con il Muckenkogel a sinistra e l’area montuosa della Hinteralm a destra.',
    visitTitle: 'In seggiovia e poi a piedi tra le cime',
    visitText: 'La seggiovia di Lilienfeld facilita la salita verso il Muckenkogel. Dalla stazione a monte, il percorso panoramico circolare attraversa Muckenkogel e Hinteralm e ritorna passando per la Klosteralm in circa due ore e mezza. Dalla stazione alla Traisnerhütte sulla Hinteralm occorrono circa 45 minuti a piedi; da Lilienfeld circa due ore e mezza. Orari della seggiovia e dei rifugi possono variare con la stagione: verifica le informazioni locali prima della partenza.',
    officialLabel: 'Informazioni ufficiali sui sentieri del Muckenkogel',
    back: 'Torna alla guida dell’Austria'
  },
  nl: {
    locale: 'nl_AT', country: 'Oostenrijk', name: 'Muckenkogel en Hinteralm',
    title: 'Muckenkogel en Hinteralm – alpenweiden boven Lilienfeld | Europe Explorer',
    description: 'Ontdek de Muckenkogel (1.248 m) en Hinteralm (1.313 m) in de Gutensteiner Alpen, met panoramapaden, berghutten en het verhaal van skisportpionier Mathias Zdarsky.',
    kicker: 'Twee panoramische toppen boven Lilienfeld',
    lead: 'Boven het Traisental rijzen twee bergtoppen op, verbonden door alpenweiden, bospaden en een panoramische rondwandeling. Muckenkogel en Hinteralm combineren weidse uitzichten met de geschiedenis van het vroege alpineskiën.',
    support: 'Verken de toppen, berghutten, stoeltjeslift en wandelroutes rond Lilienfeld op de kaart van Europe Explorer.',
    cta: 'Ontdek Muckenkogel en Hinteralm op de kaart',
    storyTitle: 'Een berglandschap verbonden met het begin van het alpineskiën',
    story: 'Muckenkogel en Hinteralm vormen een herkenbaar bergduo boven Lilienfeld in de Gutensteiner Alpen. De Muckenkogel is 1.248 meter hoog en de naburige Hinteralm bereikt 1.313 meter. De open alpenweiden behoren tot de mooiste uitzichtpunten van het district: bij helder weer reikt het zicht noordwaarts over het Donaugebied en zuidwaarts diep de Alpen in. De Muckenkogel is verbonden met skisportpionier Mathias Zdarsky, die hier op 19 maart 1905 de eerste slalomwedstrijd uit de geschiedenis van het alpineskiën organiseerde. Een themapad met modellen van zijn uitvindingen en een panoramische wandelroute houden die geschiedenis levend. De rondwandeling begint bij het bergstation van de stoeltjeslift, loopt over beide toppen en keert via de Klosteralm terug. Op de weiden van de Hinteralm staat de traditionele Traisnerhütte. Gemarkeerde paden voeren door alpenweiden, bossen en langs watervallen en zijn geschikt voor wandelaars en mountainbikers.',
    factLabel: 'Wist je dat?', fact: 'Mathias Zdarsky organiseerde op 19 maart 1905 op de Muckenkogel de eerste slalomwedstrijd in de geschiedenis van het alpineskiën.',
    imageAlt: 'Uitzicht vanuit het westen met de Muckenkogel links en het berggebied Hinteralm rechts.',
    visitTitle: 'Met de stoeltjeslift omhoog en te voet over de toppen',
    visitText: 'De stoeltjeslift vanuit Lilienfeld maakt de klim richting Muckenkogel eenvoudiger. Vanaf het bergstation loopt een panoramische rondroute over Muckenkogel en Hinteralm terug via de Klosteralm; reken op ongeveer tweeënhalf uur. Naar de Traisnerhütte op de Hinteralm wandel je vanaf het bergstation circa 45 minuten; vanuit Lilienfeld ongeveer tweeënhalf uur. De openingstijden van lift en hutten kunnen per seizoen verschillen. Controleer vóór vertrek de actuele lokale informatie.',
    officialLabel: 'Officiële wandelinformatie over de Muckenkogel',
    back: 'Terug naar de Oostenrijk-gids'
  }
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(t.name) + '</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: t.name, alternateName: ['Muckenkogel', 'Hinteralm', 'Hinteralpe'], description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: 47.9762, longitude: 15.6090 }, containedInPlace: { '@type': 'MountainRange', name: 'Gutenstein Alps' } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.name, item: canonical }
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
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:48px clamp(24px,8vw,130px) 42px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:24px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:54px 28px 44px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:26px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.visit{max-width:1180px;margin:0 auto;padding:0 28px 48px}.visit h2{font:650 22px Manrope,sans-serif;color:#f4f1e9;margin:0 0 12px}.visit p{max-width:850px;color:#b9c6cf;line-height:1.8;font-size:14px;margin:0}.visit a{color:#e8c69f}.related{padding:38px clamp(22px,5.5vw,90px);border-top:1px solid #263647}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:40px 24px}.visit{padding:0 24px 40px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 34px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:32px 22px 36px}.visit{padding:0 22px 36px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(t.name)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="2800" height="1866" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
<section class="visit" aria-labelledby="visit-title"><h2 id="visit-title">${escapeHtml(t.visitTitle)}</h2><p>${escapeHtml(t.visitText)}</p><p><a href="https://www.sessellift-lilienfeld.at/wandern" target="_blank" rel="noopener noreferrer">${escapeHtml(t.officialLabel)} ↗</a></p></section>
${discovery}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
