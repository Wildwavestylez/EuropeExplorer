import regionRegistry from '../../../data/geography/regions.json' with { type: 'json' }
import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/switzerland/kanton-ticino'
const REGION_ID = 'ch-kanton-ticino'
const CENTER = { lat: 46.195, lon: 9.02, zoom: 9 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION = regionRegistry.regions.find(region => region.id === REGION_ID)
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Castelgrande_in_Bellinzona_TI_%282015%29.jpg?width=1800',
  filePage: 'https://commons.wikimedia.org/wiki/File:Castelgrande_in_Bellinzona_TI_(2015).jpg',
  author: 'JoachimKohler-HB',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const LANGS = {
  "cs": {
    "locale": "cs_CH",
    "name": "Kanton Ticino",
    "title": "Kanton Ticino – Bodamské jezero, ovocné sady a historické hrady | Europe Explorer",
    "description": "Objevte Ticino mezi Bodamským jezerem a předalpím: Bellinzona, Ittingen, Monte San Giorgio, ovocné sady a cyklotrasy.",
    "kicker": "Švýcarsko mezi Bodamským jezerem, sady a mírnými kopci",
    "hook": "Ticino leží na jihu Švýcarska, kde se alpské svahy otevírají k jezerům Lago Maggiore a Lugano. Italský jazyk a středomořská atmosféra se tu potkávají s horskými údolími, kamennými vesnicemi a stezkami podél řek. Bellinzona je známá trojicí středověkých hradů zapsaných na seznamu UNESCO, zatímco Locarno a Ascona lákají na promenády u jezera. Krajina sahá od palem na březích až k vysokým horským průsmykům.",
    "scope": "Ticino má rozlohu přibližně 864 km², pět okresů a 80 obcí. Na konci roku 2025 zde žilo 300 097 obyvatel. Nejvyšším bodem je Monte Tamaro s výškou 991 metrů.",
    "cta": "Prozkoumat kanton na mapě",
    "heading": "Čtyři tváře kantonu Ticino",
    "intro": "Od Lugana a Locarna přes Bellinzonu až k jižním alpským údolím a jezerním promenádám",
    "areas": [
      [
        "Bellinzona – kantonální centrum",
        "Bellinzona spojuje historické centrum, hrad a muzea; je přirozeným výchozím bodem pro poznávání kantonu."
      ]
    ],
    "mapHeading": "Bodamské jezero a Lugano|Pobřežní stezky, přístavy a cyklotrasy nabízejí výhledy přes vodu do Německa a klidná místa k odpočinku.",
    "mapText": "Jezera a hory a zvlněná krajina|Ticino je známý jabloňovými sady, vinicemi a zelenými kopci. Na jaře krajinu rozjasní květ stromů.",
    "placesHeading": "Ittingen a Monte San Giorgio|Bývalý klášter Ittingen nabízí muzea a zahrady, Monte San Giorgio nad Lugano připomíná Napoleona III. a evropské dějiny 19. století.",
    "placesIntro": "Objevujte Ticino na mapě",
    "emptyPlaces": "Mapa Europe Exploreru se otevírá u Bellinzonau a pomůže prozkoumat Bodamské jezero, Lugano, historická sídla i krajinu sadů.",
    "back": "Města a místa k objevování",
    "tag": "Zobrazí se zde pouze skutečně implementované lokalizované stránky kantonu.",
    "breadcrumbHome": "Další průvodci pro Ticino přibudou po dokončení vlastních landing pages.",
    "imageAlt": "Zpět na průvodce Švýcarskem"
  },
  "de": {
    "locale": "de_CH",
    "name": "Kanton Ticino",
    "title": "Kanton Ticino – Lago Maggiore, Alpen und Seen und historische Schlösser | Europe Explorer",
    "description": "Entdecken Sie den Ticino zwischen Lago Maggiore und Voralpen: Bellinzona, Ittingen, Monte San Giorgio, Alpen und Seen und Velowege.",
    "kicker": "Die Ostschweiz zwischen See, Alpen und Seen und sanften Hügeln",
    "hook": "Der Ticino liegt im Nordosten der Schweiz zwischen Lago Maggiore, Rhein und Voralpen. Sanfte Hügel, Alpen und Seen und Weinberge prägen eine ruhigere Landschaft als die Hochalpen. Die Kantonshauptstadt Bellinzona bietet eine historische Altstadt und ein Schloss; Seeufer und Lugano laden zum Velofahren, Baden und zu Schifffahrten ein. Klöster und historische Landsitze erinnern an die kulturellen Verbindungen zwischen der Schweiz und Süddeutschland.",
    "scope": "Der Ticino umfasst rund 864 km², fünf Bezirke und 80 Gemeinden. Ende 2025 lebten hier 300’097 Menschen. Der höchste Punkt ist der Monte Tamaro mit 991 Metern.",
    "cta": "Kanton auf der Karte entdecken",
    "heading": "Vier Facetten des Ticinos",
    "intro": "Vom kantonalen Zentrum über das Seeufer bis zu Alpen und Seen und historischen Orten",
    "areas": [
      [
        "Bellinzona – kantonales Zentrum",
        "Bellinzona verbindet Altstadt, Schloss und Museen und ist ein guter Ausgangspunkt für die Kantonsreise."
      ]
    ],
    "mapHeading": "Lago Maggiore und Lugano|Uferwege, Häfen und Velorouten eröffnen Ausblicke über den See nach Deutschland.",
    "mapText": "Alpen und Seen und sanfte Landschaft|Der Ticino ist für Apfelgärten, Reben und grüne Hügel bekannt. Im Frühling blühen die Bäume.",
    "placesHeading": "Ittingen und Monte San Giorgio|Die Bellinzona beherbergt Museen und Gärten. Monte San Giorgio erinnert an Napoleon III. und die europäische Geschichte des 19. Jahrhunderts.",
    "placesIntro": "Ticino auf der Karte entdecken",
    "emptyPlaces": "Die Karte öffnet bei Bellinzona und führt weiter zum Lago Maggiore, Lugano, historischen Orten und Alpen und Seen.",
    "back": "Städte und Orte entdecken",
    "tag": "Hier erscheinen nur tatsächlich implementierte und lokalisierte Europe-Explorer-Seiten.",
    "breadcrumbHome": "Weitere Ticino-Guides folgen, sobald eigene Landingpages fertig sind.",
    "imageAlt": "Zurück zum Schweiz-Guide"
  },
  "en": {
    "locale": "en_CH",
    "name": "Canton of Ticino",
    "title": "Canton of Ticino – Lake Maggiore, lakes and mountains and historic castles | Europe Explorer",
    "description": "Explore Ticino between Lake Maggiore and the Alpine foothills: Bellinzona, Ittingen, Monte San Giorgio, lakes and mountains and lakeside cycling.",
    "kicker": "Northeastern Switzerland between lake, lakes and mountains and rolling hills",
    "hook": "Ticino lies in northeastern Switzerland between Lake Maggiore, the Rhine and the Alpine foothills. Rolling hills, lakes and mountains and vineyards create a gentler landscape than the high Alps. Cantonal capital Bellinzona has a historic centre and castle, while the lake and Lugano invite cycling, swimming and boat trips. Former monasteries and historic estates reflect cultural links between Switzerland and southern Germany.",
    "scope": "Ticino covers about 864 km² and includes five districts and 80 municipalities. Its population was 300,097 at the end of 2025. The highest point is Monte Tamaro, at 991 metres.",
    "cta": "Explore the canton on the map",
    "heading": "Four sides of Ticino",
    "intro": "From the cantonal centre to lakeside paths, lakes and mountains and historic places",
    "areas": [
      [
        "Bellinzona – cantonal centre",
        "Bellinzona combines an old town, castle and museums, making it a natural base for exploring the canton."
      ]
    ],
    "mapHeading": "Lake Maggiore and Lugano|Lakeside paths, harbours and cycling routes offer views across the water towards Germany.",
    "mapText": "Orchards and rolling countryside|Ticino is known for apple lakes and mountains, vineyards and green hills. Spring brings blossom across the countryside.",
    "placesHeading": "Ittingen and Monte San Giorgio|The former Ittingen charterhouse houses museums and gardens; Monte San Giorgio recalls Napoleon III and nineteenth-century European history.",
    "placesIntro": "Discover Ticino on the map",
    "emptyPlaces": "The map opens near Bellinzona and helps explore Lake Maggiore, Lugano, historic places and orchard country.",
    "back": "Towns and places to discover",
    "tag": "Only genuinely implemented and localised Europe Explorer pages will appear here.",
    "breadcrumbHome": "More Ticino guides will be added as their own landing pages are completed.",
    "imageAlt": "Back to the Switzerland guide"
  },
  "es": {
    "locale": "es_CH",
    "name": "Cantón de Ticino",
    "title": "Cantón de Ticino – lago de Constanza, huertos y castillos históricos | Europe Explorer",
    "description": "Descubre Ticino entre el lago de Constanza y las estribaciones alpinas: Bellinzona, Ittingen, Monte San Giorgio y rutas ciclistas.",
    "kicker": "Suiza nororiental entre lago, huertos y colinas suaves",
    "hook": "Ticino ocupa el sur de Suiza, donde las laderas alpinas descienden hacia los lagos Mayor y de Lugano. La lengua italiana y el ambiente mediterráneo conviven con valles de montaña, pueblos de piedra y senderos junto a los ríos. Bellinzona destaca por sus tres castillos medievales, declarados Patrimonio Mundial por la UNESCO, mientras Locarno y Ascona ofrecen paseos junto al lago. El paisaje va de las palmeras de la ribera a los altos puertos alpinos.",
    "scope": "Ticino tiene unos 864 km², cinco distritos y 80 municipios. A finales de 2025 contaba con 300.097 habitantes. Su punto más alto es Monte Tamaro, con 991 metros.",
    "cta": "Explorar el cantón en el mapa",
    "heading": "Cuatro paisajes de Ticino",
    "intro": "De Lugano y Locarno a los castillos de Bellinzona y los valles alpinos del sur",
    "areas": [
      [
        "Bellinzona – centro cantonal",
        "Bellinzona reúne un casco antiguo, un castillo y museos; es un buen punto de partida para conocer el cantón."
      ]
    ],
    "mapHeading": "Lago de Constanza y Lugano|Caminos costeros, puertos y rutas ciclistas ofrecen vistas hacia Alemania y espacios tranquilos.",
    "mapText": "Huertos y colinas|Ticino es conocida por sus manzanos, viñedos y colinas verdes. En primavera florecen los árboles.",
    "placesHeading": "Ittingen y Monte San Giorgio|La antigua cartuja de Ittingen alberga museos y jardines. Monte San Giorgio recuerda a Napoleón III y la historia europea del siglo XIX.",
    "placesIntro": "Explorar Ticino en el mapa",
    "emptyPlaces": "El mapa se abre cerca de Bellinzona y permite descubrir el lago, Lugano, lugares históricos y huertos.",
    "back": "Ciudades y lugares por descubrir",
    "tag": "Aquí aparecerán únicamente páginas localizadas de Europe Explorer realmente implementadas.",
    "breadcrumbHome": "Se añadirán más guías de Ticino cuando estén listas sus propias páginas.",
    "imageAlt": "Volver a la guía de Suiza"
  },
  "fr": {
    "locale": "fr_CH",
    "name": "Canton de Ticino",
    "title": "Canton de Ticino – lac de Constance, vergers et châteaux historiques | Europe Explorer",
    "description": "Explorez la Ticino entre le lac de Constance et les Préalpes : Bellinzona, Ittingen, Monte San Giorgio et itinéraires cyclables.",
    "kicker": "La Suisse orientale entre lac, vergers et collines douces",
    "hook": "Le Tessin occupe le sud de la Suisse, là où les pentes alpines s’ouvrent sur le lac Majeur et le lac de Lugano. La langue italienne et l’atmosphère méditerranéenne y côtoient des vallées de montagne, des villages de pierre et des sentiers au bord des rivières. Bellinzone est célèbre pour ses trois châteaux médiévaux classés au patrimoine mondial de l’UNESCO, tandis que Locarno et Ascona invitent à flâner au bord du lac. Le paysage s’étend des palmiers des rives aux hauts cols alpins.",
    "scope": "La Ticino couvre environ 864 km², compte cinq districts et 80 communes. Elle comptait 300 097 habitants fin 2025. Son point culminant est le Monte Tamaro, à 991 mètres.",
    "cta": "Explorer le canton sur la carte",
    "heading": "Quatre visages de la Ticino",
    "intro": "De Lugano et Locarno aux châteaux de Bellinzone et aux vallées alpines du sud",
    "areas": [
      [
        "Bellinzona – centre cantonal",
        "Bellinzona associe vieille ville, château et musées ; c’est un point de départ naturel pour découvrir le canton."
      ]
    ],
    "mapHeading": "Lac de Constance et Lugano|Sentiers riverains, ports et pistes cyclables offrent des vues vers l’Allemagne.",
    "mapText": "Vergers et collines|La Ticino est connue pour ses pommiers, ses vignes et ses collines vertes. Au printemps, les arbres fleurissent.",
    "placesHeading": "Ittingen et Monte San Giorgio|L’ancienne chartreuse d’Ittingen accueille musées et jardins. Monte San Giorgio évoque Napoléon III et l’histoire du XIXe siècle.",
    "placesIntro": "Explorer la Ticino sur la carte",
    "emptyPlaces": "La carte s’ouvre près de Bellinzona pour découvrir le lac, l’Lugano, les sites historiques et les vergers.",
    "back": "Villes et lieux à découvrir",
    "tag": "Seules les pages Europe Explorer localisées et réellement mises en œuvre apparaîtront ici.",
    "breadcrumbHome": "D’autres guides de Ticino suivront la création de leurs pages dédiées.",
    "imageAlt": "Retour au guide de la Suisse"
  },
  "it": {
    "locale": "it_CH",
    "name": "Cantone di Ticino",
    "title": "Cantone di Ticino – Lago di Costanza, frutteti e castelli storici | Europe Explorer",
    "description": "Scopri la Ticino tra il Lago di Costanza e le Prealpi: Bellinzona, Ittingen, Monte San Giorgio, frutteti e percorsi ciclabili.",
    "kicker": "Svizzera nordorientale tra lago, frutteti e colline",
    "hook": "Il Ticino si trova nel sud della Svizzera, dove i pendii alpini si aprono verso il Lago Maggiore e il Lago di Lugano. La lingua italiana e l’atmosfera mediterranea convivono con vallate montane, borghi in pietra e sentieri lungo i fiumi. Bellinzona è celebre per i suoi tre castelli medievali iscritti nel Patrimonio mondiale UNESCO, mentre Locarno e Ascona invitano a passeggiare sul lungolago. Il paesaggio passa dalle palme sulle rive agli alti valichi alpini.",
    "scope": "La Ticino si estende per circa 864 km², comprende cinque distretti e 80 comuni. Alla fine del 2025 contava 300.097 abitanti. Il punto più alto è l’Monte Tamaro, a 991 metri.",
    "cta": "Esplora il cantone sulla mappa",
    "heading": "Quattro paesaggi della Ticino",
    "intro": "Dalle piazze di Lugano e Locarno ai castelli di Bellinzona e alle valli alpine",
    "areas": [
      [
        "Bellinzona – centro cantonale",
        "Bellinzona unisce centro storico, castello e musei; è una base ideale per conoscere il cantone."
      ]
    ],
    "mapHeading": "Lago di Costanza e Lugano|Sentieri sul lungolago, porti e piste ciclabili offrono viste verso la Germania.",
    "mapText": "Frutteti e colline|La Ticino è famosa per i meleti, i vigneti e le colline verdi. In primavera gli alberi fioriscono.",
    "placesHeading": "Ittingen e Monte San Giorgio|L’antica certosa di Ittingen ospita musei e giardini. Monte San Giorgio ricorda Napoleone III e la storia europea del XIX secolo.",
    "placesIntro": "Scopri la Ticino sulla mappa",
    "emptyPlaces": "La mappa si apre vicino a Bellinzona e aiuta a esplorare lago, Lugano, luoghi storici e frutteti.",
    "back": "Città e luoghi da scoprire",
    "tag": "Qui appariranno soltanto pagine localizzate di Europe Explorer realmente implementate.",
    "breadcrumbHome": "Altre guide della Ticino arriveranno con la realizzazione delle rispettive landing page.",
    "imageAlt": "Torna alla guida della Svizzera"
  },
  "nl": {
    "locale": "nl_CH",
    "name": "Kanton Ticino",
    "title": "Kanton Ticino – Bodenmeer, boomgaarden en historische kastelen | Europe Explorer",
    "description": "Ontdek Ticino tussen het Bodenmeer en de Vooralpen: Bellinzona, Ittingen, Monte San Giorgio, boomgaarden en fietsroutes.",
    "kicker": "Noordoost-Zwitserland tussen meer, boomgaarden en glooiende heuvels",
    "hook": "Ticino ligt in het zuiden van Zwitserland, waar de Alpenhellingen uitkomen bij het Lago Maggiore en het Meer van Lugano. De Italiaanse taal en mediterrane sfeer gaan er samen met bergdalen, stenen dorpen en wandelpaden langs rivieren. Bellinzona is bekend om zijn drie middeleeuwse kastelen op de UNESCO-Werelderfgoedlijst, terwijl Locarno en Ascona uitnodigen tot een wandeling langs het meer. Het landschap loopt van palmen aan de oever tot hoge Alpenpassen.",
    "scope": "Ticino beslaat ongeveer 864 km² en telt vijf districten en 80 gemeenten. Eind 2025 woonden er 300.097 mensen. Het hoogste punt is de Monte Tamaro op 991 meter.",
    "cta": "Ontdek het kanton op de kaart",
    "heading": "Vier kanten van Ticino",
    "intro": "Van de boulevards van Lugano en Locarno naar de kastelen van Bellinzona en de zuidelijke Alpenvalleien",
    "areas": [
      [
        "Bellinzona – kantonaal centrum",
        "Bellinzona combineert een oude stad, kasteel en musea en is een logisch vertrekpunt om het kanton te ontdekken."
      ]
    ],
    "mapHeading": "Bodenmeer en Lugano|Oeverpaden, havens en fietsroutes bieden uitzicht over het water naar Duitsland.",
    "mapText": "Boomgaarden en glooiend landschap|Ticino staat bekend om appelboomgaarden, wijngaarden en groene heuvels. In de lente bloeien de bomen.",
    "placesHeading": "Ittingen en Monte San Giorgio|Het voormalige klooster Ittingen herbergt musea en tuinen. Monte San Giorgio herinnert aan Napoleon III en de Europese geschiedenis van de negentiende eeuw.",
    "placesIntro": "Ontdek Ticino op de kaart",
    "emptyPlaces": "De kaart opent bij Bellinzona en helpt het Bodenmeer, Lugano, historische plekken en boomgaarden te verkennen.",
    "back": "Steden en plekken om te ontdekken",
    "tag": "Hier verschijnen alleen daadwerkelijk geïmplementeerde en gelokaliseerde Europe Explorer-pagina’s.",
    "breadcrumbHome": "Meer Ticino-gidsen volgen zodra hun eigen landingpages klaar zijn.",
    "imageAlt": "Terug naar de Zwitserlandgids"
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
