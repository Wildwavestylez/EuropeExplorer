import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/myrafaelle'
const DESTINATION_ID = 'at-myrafaelle'
// Myrafälle is an independent natural destination in Muggendorf, not a town landing page.
// Focus on the central cascade area, not the wider municipality of Muggendorf.
const CENTER = { lat: '47.914444', lon: '15.935278', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const CITY = {
  cs: 'Myrafälle',
  de: 'Myrafälle',
  en: 'Myra Waterfalls',
  es: 'Cascadas de Myra',
  fr: 'Cascades de la Myra',
  it: 'Cascate della Myra',
  nl: 'Myrawatervallen'
}
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Wasserfall_3.jpg/1280px-Wasserfall_3.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Wasserfall_3.jpg',
  author: 'Aktulisert',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "title": "Myrafälle – kaskády, soutěska a stezka přes 26 mostů | Europe Explorer",
    "description": "Objevte Myrafälle u Muggendorfu v Dolním Rakousku: čtrnáct vodních stupňů, 125 metrů převýšení a stezka přes dřevěné mosty a schodiště.",
    "kicker": "Vodní kaskády v romantické soutěsce Piestingtalu",
    "lead": "Potok Myra se u Muggendorfu řítí přes skalní stupně do zalesněné soutěsky. Myrafälle spojují přírodní divadlo vody s historickou stezkou, která vede přes desítky dřevěných mostů a schodišť.",
    "support": "Na mapě Europe Exploreru prozkoumáte polohu vodopádů, přístupovou trasu i okolní krajinu Muggendorfu.",
    "cta": "Prozkoumat Myrafälle na mapě",
    "storyTitle": "Čtrnáct stupňů vody a cesta nad proudem",
    "factLabel": "Věděli jste?",
    "fact": "Kaskády překonávají převýšení přibližně 125 metrů a stezka vede přes 26 mostů.",
    "imageAlt": "Vodopád Myra padající přes skalní stupně v soutěsce Myrafälle u Muggendorfu.",
    "visitTitle": "Plánování návštěvy",
    "visitText": "Okružní naučná trasa měří přibližně 2,5 km a obvykle zabere asi 1,5 hodiny. Průtok vody se mění podle počasí a roční doby; před cestou ověřte aktuální přístup, stav stezek a informace o vstupném.",
    "officialLabel": "Oficiální informace Myrafälle",
    "story": "Myrafälle nejsou jediný vodopád, ale celý stupňovitý svět vody v úzké soutěsce u Muggendorfu v Dolním Rakousku. Potok Myra přitéká z krasového masivu Unterberg, přibližně sedm kilometrů odtud, a mezi skalami překonává čtrnáct kaskád, z nichž osm tvoří hlavní vodopády. Celý výškový rozdíl dosahuje asi 125 metrů. První cestopisné zmínky o vodopádech pocházejí z roku 1802; roku 1885 zpřístupnil soutěsku Österreichischer Touristenklub. Dnešní stezka vede přes 26 dřevěných mostů a lávek a osm schodišť. Voda po staletí poháněla mlýny a pily v údolí a později také elektrárenské turbíny. Jedenáct tematických zastavení dnes vypráví o přírodě i této technické minulosti. Nejvýraznější bývá proud po jarním tání, jeho síla se však mění podle počasí a množství vody."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "title": "Myrafälle – Kaskaden, Schlucht und Steig über 26 Brücken | Europe Explorer",
    "description": "Entdecken Sie die Myrafälle bei Muggendorf in Niederösterreich: vierzehn Wasserstufen, 125 Meter Höhenunterschied und ein Steig über Holzbrücken.",
    "kicker": "Wasserkaskaden in einer romantischen Schlucht des Piestingtals",
    "lead": "Der Myrabach stürzt bei Muggendorf über Felsstufen in eine bewaldete Schlucht. Die Myrafälle verbinden ein eindrucksvolles Naturschauspiel mit einem historischen Steig über zahlreiche Holzbrücken und Treppen.",
    "support": "Entdecken Sie die Wasserfälle, den Zugang und die Landschaft rund um Muggendorf auf der Europe-Explorer-Karte.",
    "cta": "Myrafälle auf der Karte entdecken",
    "storyTitle": "Vierzehn Wasserstufen und ein Weg über dem Bach",
    "factLabel": "Schon gewusst?",
    "fact": "Die Kaskaden überwinden rund 125 Höhenmeter; der Steig führt über 26 Brücken.",
    "imageAlt": "Ein Wasserfall des Myrabachs über Felsstufen in der Schlucht der Myrafälle bei Muggendorf.",
    "visitTitle": "Besuch planen",
    "visitText": "Der Rundweg des Naturlehrpfads ist etwa 2,5 km lang und dauert ungefähr 1,5 Stunden. Die Wassermenge hängt von Wetter und Jahreszeit ab. Prüfen Sie vor dem Besuch aktuelle Zugangs-, Weg- und Eintrittsinformationen.",
    "officialLabel": "Offizielle Informationen zu den Myrafällen",
    "story": "Die Myrafälle sind eine Kaskadenlandschaft in einer engen Schlucht bei Muggendorf in Niederösterreich. Der Myrabach entspringt im Kalkstock des Unterbergs, etwa sieben Kilometer entfernt, und überwindet vierzehn Stufen, darunter acht größere Fälle. Der Höhenunterschied beträgt rund 125 Meter. Erste Reiseberichte erwähnten die Wasserfälle 1802; 1885 machte der Österreichische Touristenklub die Schlucht begehbar. Der heutige Weg führt über 26 Holzbrücken und Stege sowie acht Treppen. Über Jahrhunderte trieb das Wasser Mühlen und Sägewerke an, später auch Turbinen eines Kraftwerks. Elf Themenstationen erzählen heute von Natur und Technikgeschichte. Zur Schneeschmelze ist die Myra oft besonders eindrucksvoll; ihre Wassermenge hängt jedoch von Wetter und Jahreszeit ab."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "title": "Myra Waterfalls – cascades and a gorge trail over 26 bridges | Europe Explorer",
    "description": "Discover the Myra Waterfalls near Muggendorf in Lower Austria: fourteen cascades, a 125-metre drop and a trail crossing wooden bridges.",
    "kicker": "A cascade-filled gorge in the Piesting Valley",
    "lead": "Near Muggendorf, the Myra stream tumbles over rocky ledges into a wooded gorge. The Myrafälle combine a vivid waterside landscape with a historic path that crosses a succession of wooden bridges and steps.",
    "support": "Explore the waterfalls, access route and surrounding Muggendorf landscape on the Europe Explorer map.",
    "cta": "Explore the Myra Waterfalls on the map",
    "storyTitle": "Fourteen cascades and a path above the stream",
    "factLabel": "Did you know?",
    "fact": "The cascades descend around 125 metres, and the trail crosses 26 bridges.",
    "imageAlt": "A cascade of the Myra stream flowing over rocky ledges in the Myrafälle gorge near Muggendorf.",
    "visitTitle": "Planning a visit",
    "visitText": "The circular educational trail is about 2.5 km long and usually takes around 1.5 hours. Water levels vary with weather and season, so check current access, trail conditions and admission information before setting out.",
    "officialLabel": "Official Myrafälle information",
    "story": "The Myrafälle are a chain of cascades in a narrow rocky gorge near Muggendorf in Lower Austria. The Myra stream rises in the limestone massif of the Unterberg, about seven kilometres away, then descends through fourteen stages, including eight principal waterfalls. The total drop is around 125 metres. The falls appeared in travel accounts in 1802; in 1885, the Austrian Tourist Club opened the gorge to visitors. Today the route crosses 26 wooden bridges and walkways and climbs eight stairways. For centuries, the stream powered mills and sawmills in the valley, followed by turbines at a small hydroelectric plant. Eleven interpretive stations now introduce the area's nature and water-powered past. Snowmelt often brings the strongest flow, although water levels vary with weather and season."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "title": "Myrafälle – cascadas y sendero por un desfiladero con 26 puentes | Europe Explorer",
    "description": "Descubre las cascadas Myrafälle, cerca de Muggendorf: catorce saltos, 125 metros de desnivel y un sendero entre puentes de madera.",
    "kicker": "Cascadas en un desfiladero del valle del Piesting",
    "lead": "Cerca de Muggendorf, el arroyo Myra cae por escalones rocosos hacia un desfiladero boscoso. Myrafälle combina el espectáculo del agua con un sendero histórico que cruza numerosos puentes y escaleras de madera.",
    "support": "Explora las cascadas, el acceso y el paisaje de Muggendorf en el mapa de Europe Explorer.",
    "cta": "Explorar Myrafälle en el mapa",
    "storyTitle": "Catorce saltos y un camino sobre el arroyo",
    "factLabel": "¿Sabías que…?",
    "fact": "Las cascadas salvan unos 125 metros de desnivel y el sendero cruza 26 puentes.",
    "imageAlt": "Una cascada del arroyo Myra sobre escalones rocosos en el desfiladero de Myrafälle, cerca de Muggendorf.",
    "visitTitle": "Planifica la visita",
    "visitText": "El sendero circular interpretativo tiene unos 2,5 km y suele recorrerse en aproximadamente una hora y media. El caudal cambia según el tiempo y la estación; consulta antes las condiciones de acceso, los caminos y la entrada.",
    "officialLabel": "Información oficial de Myrafälle",
    "story": "Las Myrafälle forman una sucesión de cascadas en un desfiladero rocoso cerca de Muggendorf, en la Baja Austria. El arroyo Myra nace en el macizo calcáreo del Unterberg, a unos siete kilómetros, y desciende en catorce saltos, ocho de ellos principales. El desnivel alcanza unos 125 metros. Las cascadas aparecen en relatos de viaje desde 1802; en 1885, el Club Alpino Austríaco acondicionó el desfiladero. Hoy el sendero atraviesa 26 puentes y pasarelas de madera y ocho tramos de escaleras. Durante siglos, el agua movió molinos y aserraderos y, más tarde, turbinas hidroeléctricas. Once estaciones temáticas explican la naturaleza y la historia del aprovechamiento del agua. El deshielo suele ofrecer un espectáculo intenso, aunque el caudal cambia con el tiempo y la estación."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "title": "Myrafälle – cascades et sentier de gorge avec 26 ponts | Europe Explorer",
    "description": "Découvrez les cascades de Myrafälle près de Muggendorf : quatorze ressauts, 125 mètres de dénivelé et un sentier ponctué de ponts en bois.",
    "kicker": "Des cascades au cœur d’une gorge du Piestingtal",
    "lead": "Près de Muggendorf, le ruisseau Myra dévale des gradins rocheux dans une gorge boisée. Les Myrafälle associent un spectacle d’eau vive à un ancien sentier franchissant de nombreux ponts et escaliers en bois.",
    "support": "Explorez les cascades, leur accès et les paysages de Muggendorf sur la carte Europe Explorer.",
    "cta": "Explorer les Myrafälle sur la carte",
    "storyTitle": "Quatorze ressauts et un chemin au-dessus du torrent",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les cascades présentent environ 125 mètres de dénivelé et le sentier franchit 26 ponts.",
    "imageAlt": "Une cascade du ruisseau Myra dévalant des gradins rocheux dans la gorge des Myrafälle près de Muggendorf.",
    "visitTitle": "Préparer la visite",
    "visitText": "Le circuit pédagogique mesure environ 2,5 km et demande généralement une heure et demie. Le débit varie selon la météo et la saison ; vérifiez avant le départ l’accès, l’état des sentiers et les conditions d’entrée.",
    "officialLabel": "Informations officielles des Myrafälle",
    "story": "Les Myrafälle forment une succession de cascades dans une gorge près de Muggendorf, en Basse-Autriche. Le ruisseau Myra prend sa source dans le massif calcaire de l’Unterberg, à environ sept kilomètres, puis franchit quatorze ressauts, dont huit chutes principales. Le dénivelé atteint près de 125 mètres. Les cascades sont citées dès 1802 ; en 1885, le Club touristique autrichien aménagea un accès dans la gorge. Le parcours emprunte 26 ponts et passerelles en bois ainsi que huit escaliers. Pendant des siècles, l’eau fit tourner moulins et scieries, puis les turbines d’une centrale hydroélectrique. Onze stations présentent aujourd’hui la nature et cette histoire. Le débit est souvent spectaculaire à la fonte des neiges, mais varie selon la météo et la saison."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "title": "Myrafälle – cascate e sentiero nella gola con 26 ponti | Europe Explorer",
    "description": "Scopri le cascate Myrafälle vicino a Muggendorf: quattordici salti, 125 metri di dislivello e un sentiero tra ponti di legno.",
    "kicker": "Cascate e gole nel paesaggio della valle del Piesting",
    "lead": "Vicino a Muggendorf il torrente Myra precipita tra gradini rocciosi in una gola boscosa. Le Myrafälle uniscono lo spettacolo dell’acqua a un sentiero storico che attraversa ponti e scalinate di legno.",
    "support": "Esplora le cascate, il percorso di accesso e il paesaggio intorno a Muggendorf sulla mappa Europe Explorer.",
    "cta": "Esplora le Myrafälle sulla mappa",
    "storyTitle": "Quattordici salti e un sentiero sopra il torrente",
    "factLabel": "Lo sapevi?",
    "fact": "Le cascate superano un dislivello di circa 125 metri e il percorso attraversa 26 ponti.",
    "imageAlt": "Una cascata del torrente Myra che scende tra gradini rocciosi nella gola delle Myrafälle vicino a Muggendorf.",
    "visitTitle": "Organizzare la visita",
    "visitText": "Il percorso circolare didattico misura circa 2,5 km e richiede normalmente un’ora e mezza. La portata varia con il meteo e la stagione: prima della visita controlla accessi, condizioni dei sentieri e informazioni sui biglietti.",
    "officialLabel": "Informazioni ufficiali sulle Myrafälle",
    "story": "Le Myrafälle sono una serie di cascate in una stretta gola vicino a Muggendorf, nella Bassa Austria. Il torrente Myra nasce nel massiccio calcareo dell’Unterberg, a circa sette chilometri, e scende in quattordici salti, otto dei quali principali. Il dislivello è di circa 125 metri. Le cascate compaiono nei resoconti di viaggio dal 1802; nel 1885 il Club turistico austriaco rese accessibile la gola. Oggi il percorso attraversa 26 ponti e passerelle di legno e otto scalinate. Per secoli l’acqua azionò mulini e segherie, poi le turbine di una piccola centrale idroelettrica. Undici stazioni tematiche raccontano la natura e la storia dell’energia idraulica. Il disgelo primaverile offre spesso lo spettacolo più intenso, ma la portata varia con il meteo e la stagione."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "title": "Myrafälle – watervallen en kloofpad over 26 bruggen | Europe Explorer",
    "description": "Ontdek de Myrafälle bij Muggendorf in Neder-Oostenrijk: veertien watervallen, 125 meter hoogteverschil en een route over houten bruggen.",
    "kicker": "Watervalcascades in een kloof van het Piestingdal",
    "lead": "Bij Muggendorf stort de beek Myra zich over rotsplateaus in een beboste kloof. De Myrafälle combineren een indrukwekkend waterspektakel met een historisch wandelpad over houten bruggen en trappen.",
    "support": "Verken de watervallen, de toegangsroute en het landschap rond Muggendorf op de Europe Explorer-kaart.",
    "cta": "Ontdek de Myrafälle op de kaart",
    "storyTitle": "Veertien watervallen en een pad boven de beek",
    "factLabel": "Wist je dat?",
    "fact": "De cascades overbruggen ongeveer 125 meter hoogteverschil en het pad telt 26 bruggen.",
    "imageAlt": "Een waterval van de beek Myra die over rotsplateaus stroomt in de kloof van de Myrafälle bij Muggendorf.",
    "visitTitle": "Een bezoek plannen",
    "visitText": "De educatieve rondwandeling is ongeveer 2,5 km lang en duurt meestal anderhalf uur. De waterstand wisselt met het weer en het seizoen; controleer vooraf de toegang, de toestand van de paden en de entree-informatie.",
    "officialLabel": "Officiële informatie over de Myrafälle",
    "story": "De Myrafälle vormen een reeks watervallen in een smalle rotskloof bij Muggendorf in Neder-Oostenrijk. De beek Myra ontspringt in het kalkmassief van de Unterberg, zeven kilometer verderop, en stort zich via veertien trappen naar beneden, waaronder acht grotere watervallen. Het hoogteverschil bedraagt ongeveer 125 meter. De watervallen werden al in reisverslagen uit 1802 genoemd; in 1885 maakte de Oostenrijkse Toeristenclub de kloof toegankelijk. De route voert over 26 houten bruggen en vlonders en acht trappen. Eeuwenlang dreven de beek molens en houtzagerijen aan, later ook turbines van een waterkrachtcentrale. Elf themastations vertellen over natuur en waterkracht. Bij de voorjaarssneeuwsmelt zijn de cascades vaak indrukwekkend, maar de waterstand wisselt met weer en seizoen."
  }
}
const STORIES = {
  "cs": "Myrafälle nejsou jediný vodopád, ale celý stupňovitý svět vody v úzké soutěsce u Muggendorfu v Dolním Rakousku. Potok Myra přitéká z krasového masivu Unterberg, přibližně sedm kilometrů odtud, a mezi skalami překonává čtrnáct kaskád, z nichž osm tvoří hlavní vodopády. Celý výškový rozdíl dosahuje asi 125 metrů. První cestopisné zmínky o vodopádech pocházejí z roku 1802; roku 1885 zpřístupnil soutěsku Österreichischer Touristenklub. Dnešní stezka vede přes 26 dřevěných mostů a lávek a osm schodišť. Voda po staletí poháněla mlýny a pily v údolí a později také elektrárenské turbíny. Jedenáct tematických zastavení dnes vypráví o přírodě i této technické minulosti. Nejvýraznější bývá proud po jarním tání, jeho síla se však mění podle počasí a množství vody.",
  "de": "Die Myrafälle sind eine Kaskadenlandschaft in einer engen Schlucht bei Muggendorf in Niederösterreich. Der Myrabach entspringt im Kalkstock des Unterbergs, etwa sieben Kilometer entfernt, und überwindet vierzehn Stufen, darunter acht größere Fälle. Der Höhenunterschied beträgt rund 125 Meter. Erste Reiseberichte erwähnten die Wasserfälle 1802; 1885 machte der Österreichische Touristenklub die Schlucht begehbar. Der heutige Weg führt über 26 Holzbrücken und Stege sowie acht Treppen. Über Jahrhunderte trieb das Wasser Mühlen und Sägewerke an, später auch Turbinen eines Kraftwerks. Elf Themenstationen erzählen heute von Natur und Technikgeschichte. Zur Schneeschmelze ist die Myra oft besonders eindrucksvoll; ihre Wassermenge hängt jedoch von Wetter und Jahreszeit ab.",
  "en": "The Myrafälle are a chain of cascades in a narrow rocky gorge near Muggendorf in Lower Austria. The Myra stream rises in the limestone massif of the Unterberg, about seven kilometres away, then descends through fourteen stages, including eight principal waterfalls. The total drop is around 125 metres. The falls appeared in travel accounts in 1802; in 1885, the Austrian Tourist Club opened the gorge to visitors. Today the route crosses 26 wooden bridges and walkways and climbs eight stairways. For centuries, the stream powered mills and sawmills in the valley, followed by turbines at a small hydroelectric plant. Eleven interpretive stations now introduce the area's nature and water-powered past. Snowmelt often brings the strongest flow, although water levels vary with weather and season.",
  "es": "Las Myrafälle forman una sucesión de cascadas en un desfiladero rocoso cerca de Muggendorf, en la Baja Austria. El arroyo Myra nace en el macizo calcáreo del Unterberg, a unos siete kilómetros, y desciende en catorce saltos, ocho de ellos principales. El desnivel alcanza unos 125 metros. Las cascadas aparecen en relatos de viaje desde 1802; en 1885, el Club Alpino Austríaco acondicionó el desfiladero. Hoy el sendero atraviesa 26 puentes y pasarelas de madera y ocho tramos de escaleras. Durante siglos, el agua movió molinos y aserraderos y, más tarde, turbinas hidroeléctricas. Once estaciones temáticas explican la naturaleza y la historia del aprovechamiento del agua. El deshielo suele ofrecer un espectáculo intenso, aunque el caudal cambia con el tiempo y la estación.",
  "fr": "Les Myrafälle forment une succession de cascades dans une gorge près de Muggendorf, en Basse-Autriche. Le ruisseau Myra prend sa source dans le massif calcaire de l’Unterberg, à environ sept kilomètres, puis franchit quatorze ressauts, dont huit chutes principales. Le dénivelé atteint près de 125 mètres. Les cascades sont citées dès 1802 ; en 1885, le Club touristique autrichien aménagea un accès dans la gorge. Le parcours emprunte 26 ponts et passerelles en bois ainsi que huit escaliers. Pendant des siècles, l’eau fit tourner moulins et scieries, puis les turbines d’une centrale hydroélectrique. Onze stations présentent aujourd’hui la nature et cette histoire. Le débit est souvent spectaculaire à la fonte des neiges, mais varie selon la météo et la saison.",
  "it": "Le Myrafälle sono una serie di cascate in una stretta gola vicino a Muggendorf, nella Bassa Austria. Il torrente Myra nasce nel massiccio calcareo dell’Unterberg, a circa sette chilometri, e scende in quattordici salti, otto dei quali principali. Il dislivello è di circa 125 metri. Le cascate compaiono nei resoconti di viaggio dal 1802; nel 1885 il Club turistico austriaco rese accessibile la gola. Oggi il percorso attraversa 26 ponti e passerelle di legno e otto scalinate. Per secoli l’acqua azionò mulini e segherie, poi le turbine di una piccola centrale idroelettrica. Undici stazioni tematiche raccontano la natura e la storia dell’energia idraulica. Il disgelo primaverile offre spesso lo spettacolo più intenso, ma la portata varia con il meteo e la stagione.",
  "nl": "De Myrafälle vormen een reeks watervallen in een smalle rotskloof bij Muggendorf in Neder-Oostenrijk. De beek Myra ontspringt in het kalkmassief van de Unterberg, zeven kilometer verderop, en stort zich via veertien trappen naar beneden, waaronder acht grotere watervallen. Het hoogteverschil bedraagt ongeveer 125 meter. De watervallen werden al in reisverslagen uit 1802 genoemd; in 1885 maakte de Oostenrijkse Toeristenclub de kloof toegankelijk. De route voert over 26 houten bruggen en vlonders en acht trappen. Eeuwenlang dreven de beek molens en houtzagerijen aan, later ook turbines van een waterkrachtcentrale. Elf themastations vertellen over natuur en waterkracht. Bij de voorjaarssneeuwsmelt zijn de cascades vaak indrukwekkend, maar de waterstand wisselt met weer en seizoen."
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
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: CITY[lang], alternateName: ['Myra Waterfalls', 'Mirafälle', 'Myrafälle bei Muggendorf'], description: t.description, url: canonical, image: PHOTO.src, containedInPlace: { '@type': 'AdministrativeArea', name: 'Muggendorf, Lower Austria' }, geo: { '@type': 'GeoCoordinates', latitude: 47.914444, longitude: 15.935278 } },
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
<section class="visit"><div class="visit-inner"><h2>${escapeHtml(t.visitTitle)}</h2><p>${escapeHtml(t.visitText)}</p><p><a href="https://www.myrafaelle.at/" target="_blank" rel="noopener noreferrer">${escapeHtml(t.officialLabel)} ↗</a></p></div></section>
${discovery}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">Europe Explorer ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
