import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/katerloch-grasslhoehle'
const DESTINATION_ID = 'at-katerloch-grasslhoehle'
const CENTER = { lat: '47.249108', lon: '15.550264', zoom: '15' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/steiermark'
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Katerloch.JPG/1280px-Katerloch.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Katerloch.JPG',
  author: 'Koch Werner Klaus',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
  width: 1280,
  height: 830
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  cs: {
    locale: 'cs_AT', country: 'Rakousko', region: 'Štýrsko', name: 'Katerloch a Grasslhöhle',
    title: 'Katerloch a Grasslhöhle – dvě jeskyně ve Štýrsku | Europe Explorer',
    description: 'Objevte Katerloch a Grasslhöhle u Naasu: dvě výjimečné štýrské jeskyně, jejich krápníkové síně, podzemní jezero i společnou turistickou trasu.',
    kicker: 'Dvě podzemní krajiny, jeden výlet',
    lead: 'Na svazích Sattelberge u Naasu leží dvě pozoruhodné krasové jeskyně. Katerloch ohromuje rozlehlými síněmi a jezírkem, Grasslhöhle patří k nejstarším zpřístupněným jeskyním Rakouska.',
    support: 'Obě jeskyně i jejich polohu v krajině Sattelberge najdete na mapě Europe Exploreru.',
    cta: 'Prozkoumat jeskyně na mapě',
    storyTitle: 'Dvě jeskyně a příběh objevitelů Hoferových',
    story: 'Na jižním svahu Lärchsattelu u obce Naas leží dvě jeskyně, které spojuje jeden výlet, ale každá vypráví jiný příběh. Grasslhöhle byla objevena patrně kolem roku 1750 a písemně se připomíná od roku 1816; dnes je označována za nejstarší zpřístupněnou výstavní jeskyni Rakouska. Katerloch, známý už v 19. století, získal novou kapitolu díky manželům Hermannovi a Regině Hoferovým. Ti od roku 1950 obnovovali Grasslhöhle a současně pronikali do rozsáhlého podzemí Katerlochu. Jejich objevy z let 1952 a 1955 odhalily Fantazijní síň, Kouzelné království i Jeskynní ráj s jezírkem. Katerloch byl roku 1954 prohlášen přírodní památkou a pro veřejnost se otevřel v roce 1958. Obě jeskyně dnes propojuje Naaser Höhlenweg, okružní trasa krajinou Sattelberge.',
    factLabel: 'Věděli jste?',
    fact: 'Prohlídková trasa Katerlochu měří přibližně 900 metrů, překonává 135 metrů převýšení a vede přes zhruba 470 schodů.',
    imageAlt: 'Podzemní jezero Seeparadies obklopené mohutnými krápníkovými útvary v jeskyni Katerloch.',
    visitTitle: 'Naplánujte si návštěvu',
    visitText: 'Prohlídka Katerlochu trvá přibližně dvě hodiny a vyžaduje předchozí telefonickou rezervaci. Grasslhöhle má samostatný návštěvní režim. Před cestou ověřte termíny, podmínky a dostupnost u obou provozovatelů. V Katerlochu je chladno, přibližně 5 °C, a trasa vede po schodech.',
    katerlochLabel: 'Oficiální informace a rezervace Katerloch',
    grasslLabel: 'Oficiální informace Grasslhöhle',
    trailLabel: 'Naaser Höhlenweg – turistická trasa',
    photoLabel: 'Foto',
    languageLabel: 'Jazyk',
    back: 'Zpět do Štýrska'
  },
  de: {
    locale: 'de_AT', country: 'Österreich', region: 'Steiermark', name: 'Katerloch und Grasslhöhle',
    title: 'Katerloch und Grasslhöhle – zwei Schauhöhlen in der Steiermark | Europe Explorer',
    description: 'Entdecken Sie Katerloch und Grasslhöhle bei Naas: zwei besondere Höhlen mit Tropfsteinwelten, unterirdischem See und gemeinsamem Wanderweg.',
    kicker: 'Zwei unterirdische Welten, ein Ausflug',
    lead: 'An den Hängen der Sattelberge bei Naas liegen zwei bemerkenswerte Karsthöhlen. Das Katerloch beeindruckt mit gewaltigen Hallen und einem Höhlensee, die Grasslhöhle zählt zu Österreichs ältesten Schauhöhlen.',
    support: 'Beide Höhlen und ihre Lage in der Landschaft der Sattelberge finden Sie auf der Europe-Explorer-Karte.',
    cta: 'Höhlen auf der Karte entdecken',
    storyTitle: 'Zwei Höhlen und die Entdeckungen der Familie Hofer',
    story: 'Am Südhang des Lärchsattels bei Naas liegen zwei Höhlen, die einen Ausflug verbinden und doch eigene Geschichten erzählen. Die Grasslhöhle wurde vermutlich um 1750 entdeckt und ist seit 1816 schriftlich belegt; sie gilt als älteste Schauhöhle Österreichs. Das Katerloch war schon im 19. Jahrhundert bekannt. Seine moderne Erforschung ist eng mit Hermann und Regina Hofer verbunden: Ab 1950 erneuerte das Paar die Wege in der Grasslhöhle und erkundete zugleich das größere Katerloch. Entdeckungen von 1952 und 1955 führten zur Fantasiehalle, zum Zauberreich und zum Seeparadies mit unterirdischem See. 1954 wurde das Katerloch zum Naturdenkmal erklärt, 1958 öffnete es als Schauhöhle. Der Naaser Höhlenweg verbindet heute beide Höhlen auf einer Rundwanderung durch die Sattelberge.',
    factLabel: 'Schon gewusst?',
    fact: 'Der Führungsweg im Katerloch ist rund 900 Meter lang, überwindet 135 Höhenmeter und umfasst etwa 470 Stufen.',
    imageAlt: 'Der unterirdische See Seeparadies mit mächtigen Tropfsteinformationen im Katerloch.',
    visitTitle: 'Besuch planen',
    visitText: 'Eine Führung im Katerloch dauert etwa zwei Stunden und muss telefonisch vorab gebucht werden. Für die Grasslhöhle gelten eigene Besuchszeiten. Prüfen Sie Termine, Bedingungen und Verfügbarkeit vor der Anreise direkt bei beiden Betreibern. Im Katerloch herrschen etwa 5 °C; der Weg führt über zahlreiche Stufen.',
    katerlochLabel: 'Offizielle Informationen und Buchung für das Katerloch',
    grasslLabel: 'Offizielle Informationen zur Grasslhöhle',
    trailLabel: 'Naaser Höhlenweg – Wanderroute',
    photoLabel: 'Foto',
    languageLabel: 'Sprache',
    back: 'Zurück zur Steiermark'
  },
  en: {
    locale: 'en_AT', country: 'Austria', region: 'Styria', name: 'Katerloch and Grassl Cave',
    title: 'Katerloch and Grassl Cave – two show caves in Styria | Europe Explorer',
    description: 'Explore Katerloch and Grassl Cave near Naas in Styria, with spectacular dripstone chambers, an underground lake and a trail linking both caves.',
    kicker: 'Two underground worlds, one excursion',
    lead: 'On the slopes of the Sattelberge near Naas lie two remarkable karst caves. Katerloch is known for its vast chambers and underground lake, while Grassl Cave is regarded as Austria’s oldest show cave.',
    support: 'Find both caves and their setting in the Sattelberge hills on the Europe Explorer map.',
    cta: 'Explore the caves on the map',
    storyTitle: 'Two caves and the discoveries of the Hofer explorers',
    story: 'On the southern slope of the Lärchsattel near Naas, two caves make one rewarding excursion while keeping distinct stories. Grassl Cave was probably discovered around 1750 and is documented from 1816; it is regarded as Austria’s oldest show cave. Katerloch was already known in the nineteenth century. Its modern exploration is closely linked to Hermann and Regina Hofer: from 1950, the couple restored paths in Grassl Cave while investigating the larger Katerloch. Their discoveries in 1952 and 1955 revealed the Fantasy Hall, the Magic Realm and Lake Paradise, with its underground pool. Katerloch became a protected natural monument in 1954 and opened as a show cave in 1958. Today, the Naas Cave Trail links both entrances on a circular walk through the Sattelberge hills.',
    factLabel: 'Did you know?',
    fact: 'The guided route through Katerloch is about 900 metres long, climbs 135 metres and includes around 470 steps.',
    imageAlt: 'The underground Lake Paradise surrounded by massive dripstone formations inside Katerloch Cave.',
    visitTitle: 'Plan your visit',
    visitText: 'A guided Katerloch tour takes about two hours and must be booked in advance by telephone. Grassl Cave has separate visiting arrangements. Check dates, conditions and availability directly with both operators before travelling. Katerloch stays at around 5°C and its route includes many steps.',
    katerlochLabel: 'Official Katerloch information and booking',
    grasslLabel: 'Official Grassl Cave information',
    trailLabel: 'Naas Cave Trail – hiking route',
    photoLabel: 'Photo',
    languageLabel: 'Language',
    back: 'Back to Styria'
  },
  es: {
    locale: 'es_AT', country: 'Austria', region: 'Estiria', name: 'Katerloch y cueva Grassl',
    title: 'Katerloch y cueva Grassl – dos cuevas turísticas de Estiria | Europe Explorer',
    description: 'Descubra Katerloch y la cueva Grassl, cerca de Naas: salas de estalactitas, un lago subterráneo y una ruta que conecta ambas cuevas.',
    kicker: 'Dos mundos subterráneos, una excursión',
    lead: 'En las laderas de Sattelberge, cerca de Naas, se encuentran dos cuevas kársticas excepcionales. Katerloch destaca por sus grandes salas y su lago subterráneo; Grasslhöhle está considerada la cueva turística más antigua de Austria.',
    support: 'Localice ambas cuevas y su entorno en las colinas de Sattelberge en el mapa de Europe Explorer.',
    cta: 'Explorar las cuevas en el mapa',
    storyTitle: 'Dos cuevas y los descubrimientos de los Hofer',
    story: 'En la ladera sur del Lärchsattel, cerca de Naas, dos cuevas forman una misma excursión, aunque cada una conserva su historia. Grasslhöhle fue descubierta probablemente hacia 1750 y aparece documentada desde 1816; se considera la cueva turística más antigua de Austria. Katerloch ya era conocida en el siglo XIX. Su exploración moderna está ligada a Hermann y Regina Hofer: desde 1950, la pareja renovó los senderos de Grasslhöhle y exploró el mayor sistema subterráneo de Katerloch. Sus hallazgos de 1952 y 1955 revelaron la Sala de la Fantasía, el Reino Mágico y el Paraíso del Lago, con su lago subterráneo. Katerloch fue declarado monumento natural en 1954 y abrió como cueva turística en 1958. Hoy, el sendero de Naas une ambas entradas en una ruta circular por las colinas de Sattelberge.',
    factLabel: '¿Sabía que…?',
    fact: 'La visita guiada de Katerloch recorre unos 900 metros, salva 135 metros de desnivel y cuenta con alrededor de 470 escalones.',
    imageAlt: 'El lago subterráneo Seeparadies rodeado de grandes formaciones de estalactitas en Katerloch.',
    visitTitle: 'Planifique la visita',
    visitText: 'La visita guiada de Katerloch dura unas dos horas y requiere reserva telefónica previa. Grasslhöhle tiene horarios propios. Antes de viajar, consulte fechas, condiciones y disponibilidad directamente con ambos operadores. En Katerloch la temperatura ronda los 5 °C y el recorrido incluye numerosos escalones.',
    katerlochLabel: 'Información oficial y reservas de Katerloch',
    grasslLabel: 'Información oficial de la cueva Grassl',
    trailLabel: 'Sendero de cuevas de Naas – ruta de senderismo',
    photoLabel: 'Foto',
    languageLabel: 'Idioma',
    back: 'Volver a Estiria'
  },
  fr: {
    locale: 'fr_AT', country: 'Autriche', region: 'Styrie', name: 'Katerloch et grotte de Grassl',
    title: 'Katerloch et grotte de Grassl – deux grottes en Styrie | Europe Explorer',
    description: 'Découvrez le Katerloch et la grotte de Grassl près de Naas : salles de concrétions, lac souterrain et sentier reliant les deux grottes.',
    kicker: 'Deux mondes souterrains, une excursion',
    lead: 'Sur les pentes du Sattelberge, près de Naas, deux grottes karstiques remarquables se visitent au cours d’une même escapade. Le Katerloch impressionne par ses vastes salles et son lac souterrain ; la Grasslhöhle est considérée comme la plus ancienne grotte touristique d’Autriche.',
    support: 'Retrouvez les deux grottes et leur cadre naturel dans les collines du Sattelberge sur la carte Europe Explorer.',
    cta: 'Explorer les grottes sur la carte',
    storyTitle: 'Deux grottes et les découvertes des explorateurs Hofer',
    story: 'Sur le versant sud du Lärchsattel, près de Naas, deux grottes composent une même excursion, chacune avec sa propre histoire. La Grasslhöhle aurait été découverte vers 1750 et apparaît dans les sources dès 1816 ; elle est considérée comme la plus ancienne grotte touristique d’Autriche. Le Katerloch était déjà connu au XIXe siècle. Son exploration est liée à Hermann et Regina Hofer : dès 1950, le couple restaura les chemins de la Grasslhöhle tout en explorant le vaste Katerloch. Leurs découvertes de 1952 et 1955 révélèrent la Salle Fantaisie, le Royaume magique et le Paradis du lac avec son lac souterrain. Classé monument naturel en 1954, le Katerloch ouvrit au public en 1958. Aujourd’hui, le sentier des grottes de Naas relie les deux entrées par une boucle dans les collines du Sattelberge.',
    factLabel: 'Le saviez-vous ?',
    fact: 'Le parcours guidé du Katerloch mesure environ 900 mètres, présente 135 mètres de dénivelé et compte près de 470 marches.',
    imageAlt: 'Le lac souterrain Seeparadies entouré de grandes concrétions dans la grotte du Katerloch.',
    visitTitle: 'Préparer votre visite',
    visitText: 'La visite guidée du Katerloch dure environ deux heures et nécessite une réservation téléphonique préalable. La Grasslhöhle possède ses propres horaires. Avant le départ, vérifiez les dates, conditions et disponibilités auprès des deux exploitants. Il fait environ 5 °C dans le Katerloch et le parcours comporte de nombreuses marches.',
    katerlochLabel: 'Informations officielles et réservation du Katerloch',
    grasslLabel: 'Informations officielles sur la grotte de Grassl',
    trailLabel: 'Sentier des grottes de Naas – itinéraire de randonnée',
    photoLabel: 'Photo',
    languageLabel: 'Langue',
    back: 'Retour en Styrie'
  },
  it: {
    locale: 'it_AT', country: 'Austria', region: 'Stiria', name: 'Katerloch e grotta Grassl',
    title: 'Katerloch e grotta Grassl – due grotte in Stiria | Europe Explorer',
    description: 'Scoprite il Katerloch e la grotta Grassl vicino a Naas: grandi sale di concrezioni, un lago sotterraneo e un sentiero che collega entrambe.',
    kicker: 'Due mondi sotterranei, un’unica escursione',
    lead: 'Sui pendii dei Sattelberge, vicino a Naas, si trovano due notevoli grotte carsiche. Il Katerloch stupisce con le sue grandi sale e il lago sotterraneo; la Grasslhöhle è considerata la più antica grotta turistica d’Austria.',
    support: 'La mappa di Europe Explorer mostra entrambe le grotte e il paesaggio dei Sattelberge che le circonda.',
    cta: 'Esplora le grotte sulla mappa',
    storyTitle: 'Due grotte e le scoperte degli esploratori Hofer',
    story: 'Sul versante sud del Lärchsattel, presso Naas, due grotte formano un’unica escursione, pur conservando storie diverse. La Grasslhöhle fu probabilmente scoperta intorno al 1750 ed è documentata dal 1816; è considerata la più antica grotta turistica d’Austria. Il Katerloch era già noto nel XIX secolo. La sua esplorazione è legata a Hermann e Regina Hofer: dal 1950 la coppia restaurò i percorsi della Grasslhöhle e studiò il più vasto Katerloch. Le scoperte del 1952 e 1955 rivelarono la Sala della Fantasia, il Regno Magico e il Paradiso del Lago con il suo bacino sotterraneo. Dichiarato monumento naturale nel 1954, il Katerloch aprì al pubblico nel 1958. Oggi il sentiero delle grotte di Naas collega i due ingressi con un percorso circolare tra le colline del Sattelberge.',
    factLabel: 'Lo sapevate?',
    fact: 'Il percorso guidato del Katerloch è lungo circa 900 metri, supera 135 metri di dislivello e comprende circa 470 gradini.',
    imageAlt: 'Il lago sotterraneo Seeparadies circondato da grandi concrezioni nella grotta Katerloch.',
    visitTitle: 'Organizzate la visita',
    visitText: 'La visita guidata del Katerloch dura circa due ore e richiede la prenotazione telefonica anticipata. La Grasslhöhle segue orari separati. Prima di partire, verificate date, condizioni e disponibilità direttamente con entrambi i gestori. Nel Katerloch la temperatura è di circa 5 °C e il percorso comprende numerosi gradini.',
    katerlochLabel: 'Informazioni ufficiali e prenotazioni per il Katerloch',
    grasslLabel: 'Informazioni ufficiali sulla grotta Grassl',
    trailLabel: 'Sentiero delle grotte di Naas – itinerario escursionistico',
    photoLabel: 'Foto',
    languageLabel: 'Lingua',
    back: 'Torna in Stiria'
  },
  nl: {
    locale: 'nl_AT', country: 'Oostenrijk', region: 'Stiermarken', name: 'Katerloch en Grasslhöhle',
    title: 'Katerloch en Grasslhöhle – twee grotten in Stiermarken | Europe Explorer',
    description: 'Ontdek Katerloch en de Grasslhöhle bij Naas: indrukwekkende druipsteenzalen, een ondergronds meer en een wandelroute tussen beide grotten.',
    kicker: 'Twee ondergrondse werelden, één uitstap',
    lead: 'Op de hellingen van de Sattelberge bij Naas liggen twee bijzondere karstgrotten. Katerloch verrast met enorme zalen en een ondergronds meer; de Grasslhöhle geldt als de oudste showgrot van Oostenrijk.',
    support: 'Op de kaart van Europe Explorer vindt u beide grotten en het omliggende landschap van de Sattelberge.',
    cta: 'Ontdek de grotten op de kaart',
    storyTitle: 'Twee grotten en de ontdekkingen van de familie Hofer',
    story: 'Op de zuidhelling van de Lärchsattel bij Naas liggen twee grotten die samen één uitstap vormen, elk met een eigen verhaal. De Grasslhöhle werd vermoedelijk rond 1750 ontdekt en is sinds 1816 schriftelijk vermeld; ze geldt als de oudste showgrot van Oostenrijk. Het Katerloch was al in de negentiende eeuw bekend. De verkenning is verbonden met Hermann en Regina Hofer: vanaf 1950 herstelde het echtpaar de paden in de Grasslhöhle en onderzocht het het grotere Katerloch. Ontdekkingen uit 1952 en 1955 brachten de Fantasiehal, het Toverrijk en het Meerparadijs met zijn ondergrondse meer aan het licht. In 1954 werd het Katerloch een beschermd natuurmonument; in 1958 opende het als showgrot. Vandaag verbindt de Naaser Höhlenweg beide ingangen via een rondwandeling door de Sattelberge.',
    factLabel: 'Wist u dat?',
    fact: 'De rondleiding door Katerloch is ongeveer 900 meter lang, overbrugt 135 meter hoogteverschil en telt circa 470 treden.',
    imageAlt: 'Het ondergrondse meer Seeparadies, omringd door grote druipsteenformaties in de Katerloch-grot.',
    visitTitle: 'Plan uw bezoek',
    visitText: 'Een rondleiding door Katerloch duurt ongeveer twee uur en moet vooraf telefonisch worden geboekt. Voor de Grasslhöhle gelden aparte bezoekuren. Controleer data, voorwaarden en beschikbaarheid rechtstreeks bij beide beheerders. In Katerloch is het ongeveer 5 °C en de route bevat veel trappen.',
    katerlochLabel: 'Officiële informatie en reservering Katerloch',
    grasslLabel: 'Officiële informatie Grasslhöhle',
    trailLabel: 'Naaser Höhlenweg – wandelroute',
    photoLabel: 'Foto',
    languageLabel: 'Taal',
    back: 'Terug naar Stiermarken'
  }
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({
    view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon,
    zoom: CENTER.zoom, lang
  }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) {
    return new Response('Not found', {
      status: 404,
      headers: { 'content-type': 'text/plain; charset=utf-8' }
    })
  }

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">'
  ).join('\n')
  const languageLinks = SUPPORTED.map(code =>
    '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
    (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>'
  ).join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow">' +
    '<a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a>' +
    '<span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a>' +
    '<span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(t.name) + '</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'TouristAttraction',
      name: t.name,
      alternateName: ['Katerloch', 'Grasslhöhle', 'Grassl Cave', 'Katerloch and Grassl Cave'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Naas, Weiz District, ' + t.region + ', ' + t.country },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 47.249108, longitude: 15.550264 },
      image: PHOTO.src,
      sameAs: ['https://www.katerloch.at/', 'https://www.grasslhoehle.at/']
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: t.name, item: canonical }
      ]
    }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="' + PHOTO.width + '"><meta property="og:image:height" content="' + PHOTO.height + '"><meta property="og:image:type" content="image/jpeg">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url("https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap");',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#f2a65a;margin:0 0 15px;font:11px DM Mono,monospace;letter-spacing:1.1px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.visit{padding:34px clamp(24px,8vw,130px) 48px;background:#142437;border-top:1px solid #293b4c}.visit-inner{max-width:1180px;margin:0 auto}.visit h2{font:650 clamp(23px,3vw,32px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 12px}.visit p{max-width:900px;color:#b9c6cf;line-height:1.8}.visit-links{display:flex;flex-wrap:wrap;gap:12px;margin-top:20px}.visit-links a{display:inline-flex;align-items:center;min-height:46px;padding:11px 15px;border:1px solid #53697a;border-radius:4px;color:#f1c08d;text-decoration:none;font:600 12px Manrope,sans-serif}.visit-links a:hover{border-color:#f2a65a;color:#f4f1e9}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}.visit{padding:32px 24px 42px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.visit-links{flex-direction:column}.visit-links a{justify-content:center}.foot{align-items:flex-start;flex-direction:column}}',
    '</style>',
    '</head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="' + escapeHtml(t.languageLabel) + '">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><div class="crumb">' + breadcrumb + '</div><div class="hero-grid">',
    '<div class="copy"><div class="kicker">' + escapeHtml(t.kicker) + '</div><h1>' + escapeHtml(t.name) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><a class="cta" href="' + escapeHtml(mapUrl(lang)) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="' + PHOTO.width + '" height="' + PHOTO.height + '" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">' + escapeHtml(t.photoLabel) + ': ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    '<section class="visit" aria-labelledby="visit-title"><div class="visit-inner"><h2 id="visit-title">' + escapeHtml(t.visitTitle) + '</h2><p>' + escapeHtml(t.visitText) + '</p><div class="visit-links"><a href="https://www.katerloch.at/en/" target="_blank" rel="noopener noreferrer">' + escapeHtml(t.katerlochLabel) + ' ↗</a><a href="https://www.grasslhoehle.at/" target="_blank" rel="noopener noreferrer">' + escapeHtml(t.grasslLabel) + ' ↗</a><a href="https://www.tourismus-weiz.at/natur-aktiv/wandern-laufen/wandern/naaser-hoehlenweg/" target="_blank" rel="noopener noreferrer">' + escapeHtml(t.trailLabel) + ' ↗</a></div></div></section>',
    discovery,
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
