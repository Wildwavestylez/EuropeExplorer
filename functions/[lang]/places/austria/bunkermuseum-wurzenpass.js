import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/bunkermuseum-wurzenpass'
const DESTINATION_ID = 'at-bunkermuseum-wurzenpass'
const CENTER = { lat: '46.53523', lon: '13.74665', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/kaernten'
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/5/5d/Anlage_Sperrstellung_Wurzenpass.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Anlage_Sperrstellung_Wurzenpass.jpg',
  author: 'Naturpuur',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 1500,
  height: 875
}
const REGION = { cs: 'Korutany', de: 'Kärnten', en: 'Carinthia', es: 'Carintia', fr: 'Carinthie', it: 'Carinzia', nl: 'Karinthië' }
const COUNTRY = { cs: 'Rakousko', de: 'Österreich', en: 'Austria', es: 'Austria', fr: 'Autriche', it: 'Austria', nl: 'Oostenrijk' }
const LANGS = {
  cs: {
    locale: 'cs_AT', name: 'Bunkermuseum Wurzenpass',
    title: 'Bunkermuseum Wurzenpass – pevnost studené války v Korutanech | Europe Explorer',
    description: 'Poznejte dochované rakouské opevnění studené války na průsmyku Wurzenpass: sedm bunkrů, zákopy a příběh evropské hranice.',
    kicker: 'Dochovaná kapitola studené války v Alpách',
    lead: 'Na horském průsmyku u slovinské hranice zůstala zachována část rakouského obranného systému. Bunkermuseum Wurzenpass ukazuje, jak vypadala někdejší střežená hranice zevnitř.',
    support: 'Na mapě Europe Exploreru najdete muzeum na Wurzenpassu i další místa v okolí trojmezí Rakouska, Slovinska a Itálie.',
    cta: 'Najít bunkermuzeum na mapě',
    storyTitle: 'Z pevnosti studené války místo paměti',
    story: 'Na průsmyku Wurzenpass u slovinské hranice se dochovala část rakouského obranného systému studené války. Stavba začala roku 1963 a opevnění mělo chránit důležitý přechod přes Karavanky. Zdejší jednotky byly v pohotovosti v roce 1968 i roku 1991. Po skončení studené války ztratila pevnost vojenský význam a roku 2002 byla vyřazena z pohotovosti. Bývalý velitel Andreas Scherer se zasadil o její zachování; v srpnu 2005 otevřel areál jako muzeum. Na ploše 11 400 metrů čtverečních vede návštěvníky okruh zákopy, spojovacími chodbami a sedmi dochovanými bunkry. Expozice ukazuje obranné plánování i život vojáků, ale především proměnu někdejší střežené hranice v místo setkávání. Bunkermuseum proto není jen sbírkou vojenských pozůstatků. Je také připomínkou ceny míru a spolupráce v Evropě.',
    factLabel: 'Věděli jste?', fact: 'Areál o rozloze 11 400 m² zahrnuje sedm zachovaných bunkrů a systém spojovacích zákopů a chodeb.',
    imageAlt: 'Areál Bunkermuseum Wurzenpass s historickým opevněním, vystavenou technikou a vstupní budovou.',
    visitTitle: 'Návštěva na horském průsmyku',
    visitText: 'Muzeum leží na silnici B109 přibližně 2,5 km od slovinské hranice. Sezónní provoz obvykle probíhá od května do října; před cestou si ověřte konkrétní otevírací dny a podmínky přímo u provozovatele.',
    officialLabel: 'Oficiální informace pro návštěvníky', back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_AT', name: 'Bunkermuseum Wurzenpass',
    title: 'Bunkermuseum Wurzenpass – Kalter Krieg in Kärnten | Europe Explorer',
    description: 'Entdecken Sie die erhaltene österreichische Sperranlage am Wurzenpass: sieben Bunker, Schützengräben und die Geschichte einer europäischen Grenze.',
    kicker: 'Ein erhaltenes Kapitel des Kalten Krieges in den Alpen',
    lead: 'Am Alpenpass nahe der slowenischen Grenze ist ein Teil des österreichischen Verteidigungssystems erhalten geblieben. Das Bunkermuseum Wurzenpass macht die einst bewachte Grenze von innen erlebbar.',
    support: 'Die Europe-Explorer-Karte zeigt das Museum am Wurzenpass und weitere Ziele im Dreiländereck Österreich–Slowenien–Italien.',
    cta: 'Bunkermuseum auf der Karte finden',
    storyTitle: 'Von der Sperranlage zum Erinnerungsort',
    story: 'Am Wurzenpass nahe der slowenischen Grenze ist ein Teil des Verteidigungssystems aus dem Kalten Krieg erhalten. Der Bau begann 1963, die Anlage sollte einen Übergang über die Karawanken sichern. Die Einheiten waren 1968 und 1991 in Alarmbereitschaft. Nach dem Kalten Krieg verlor die Anlage ihre militärische Aufgabe; 2002 wurde sie außer Dienst gestellt. Der letzte Kommandant Andreas Scherer setzte sich für ihren Erhalt ein und öffnete das Gelände im August 2005 als Museum. Auf 11.400 Quadratmetern führt ein Rundgang durch Gräben, Verbindungsgänge und sieben erhaltene Bunker. Die Ausstellung zeigt Verteidigungsplanung und Soldatenalltag. Zugleich erzählt sie vom Wandel einer bewachten Grenze zu einem Ort der Begegnung. Das Bunkermuseum erinnert so an den Wert von Frieden und Zusammenarbeit in Europa.',
    factLabel: 'Schon gewusst?', fact: 'Das 11.400 Quadratmeter große Gelände umfasst sieben erhaltene Bunker sowie ein Netz aus Gräben und Verbindungsgängen.',
    imageAlt: 'Gelände des Bunkermuseums Wurzenpass mit historischen Sperranlagen, ausgestellter Technik und Eingangsgebäude.',
    visitTitle: 'Besuch am Alpenpass',
    visitText: 'Das Museum liegt an der B109, etwa 2,5 Kilometer vor der slowenischen Staatsgrenze. Die Saison dauert üblicherweise von Mai bis Oktober. Bitte prüfen Sie Öffnungstage und Besuchsbedingungen vor der Anreise direkt beim Betreiber.',
    officialLabel: 'Offizielle Besucherinformationen', back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_AT', name: 'Bunkermuseum Wurzenpass',
    title: 'Bunkermuseum Wurzenpass – Austria’s Cold War fortification | Europe Explorer',
    description: 'Explore Austria’s preserved Cold War defences at Wurzenpass: seven bunkers, trenches and the story of a changing European border.',
    kicker: 'A preserved chapter of the Cold War in the Alps',
    lead: 'On an Alpine pass near the Slovenian border, part of Austria’s former defence system survives. Bunkermuseum Wurzenpass reveals what the once-guarded frontier looked like from within.',
    support: 'Find the Wurzenpass museum and other places around the Austria–Slovenia–Italy border area on the Europe Explorer map.',
    cta: 'Find the bunker museum on the map',
    storyTitle: 'From border fortification to place of memory',
    story: 'At Wurzenpass, near the Slovenian border, part of Austria’s Cold War defence system has been preserved. Construction began in 1963 to secure a crossing through the Karawanks. The troops here were placed on alert in 1968 and again in 1991. After the Cold War, the fortifications lost their military purpose and were taken out of service in 2002. The last commander, Andreas Scherer, worked to preserve the site and opened it as a museum in August 2005. A route across its 11,400-square-metre grounds leads through trenches, connecting passages and seven preserved bunkers. Displays explain defence planning and soldiers’ daily routines. They also tell how a once-guarded frontier became a place of encounter. The museum is a reminder of the value of peace and cooperation in Europe.',
    factLabel: 'Did you know?', fact: 'The 11,400-square-metre museum grounds contain seven preserved bunkers linked by trenches and passages.',
    imageAlt: 'The Bunkermuseum Wurzenpass grounds, with historic fortifications, exhibits and the visitor entrance.',
    visitTitle: 'Visiting the mountain pass',
    visitText: 'The museum stands on the B109, around 2.5 kilometres before the Slovenian border. Its season usually runs from May to October; check exact opening days and visitor conditions with the operator before travelling.',
    officialLabel: 'Official visitor information', back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_AT', name: 'Bunkermuseum Wurzenpass',
    title: 'Bunkermuseum Wurzenpass – fortificaciones de la Guerra Fría | Europe Explorer',
    description: 'Descubre las defensas austríacas conservadas en Wurzenpass: siete búnkeres, trincheras y la historia de una frontera europea.',
    kicker: 'Un capítulo conservado de la Guerra Fría en los Alpes',
    lead: 'En un puerto alpino junto a la frontera eslovena sobrevive parte del antiguo sistema defensivo austríaco. El Bunkermuseum Wurzenpass permite conocer desde dentro aquella frontera vigilada.',
    support: 'El mapa de Europe Explorer sitúa el museo de Wurzenpass y otros lugares del entorno fronterizo entre Austria, Eslovenia e Italia.',
    cta: 'Encontrar el museo en el mapa',
    storyTitle: 'De fortificación fronteriza a lugar de memoria',
    story: 'En el puerto de Wurzenpass, cerca de la frontera eslovena, se conserva el sistema defensivo de la Guerra Fría. Las obras comenzaron en 1963 para proteger el paso por los Karawanken. Las unidades destinadas aquí estuvieron en alerta en 1968 y 1991. Tras la Guerra Fría, las fortificaciones perdieron su función militar y dejaron de estar operativas en 2002. Andreas Scherer, último comandante del puesto, impulsó su conservación y abrió el recinto como museo en agosto de 2005. El recorrido por sus 11.400 metros cuadrados atraviesa trincheras, pasadizos y siete búnkeres conservados. La exposición explica la estrategia defensiva y la vida de los soldados. También muestra cómo una frontera vigilada se convirtió en lugar de encuentro. El museo recuerda el valor de la paz y la cooperación en Europa.',
    factLabel: '¿Sabías que…?', fact: 'El recinto del museo ocupa 11.400 metros cuadrados e incluye siete búnkeres conservados y pasadizos de conexión.',
    imageAlt: 'Recinto del Bunkermuseum Wurzenpass con fortificaciones históricas, piezas expuestas y edificio de acceso.',
    visitTitle: 'Visitar el puerto de montaña',
    visitText: 'El museo está junto a la carretera B109, a unos 2,5 kilómetros de la frontera eslovena. La temporada suele abarcar de mayo a octubre; consulta los días de apertura y las condiciones directamente con el operador.',
    officialLabel: 'Información oficial para visitantes', back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_AT', name: 'Bunkermuseum Wurzenpass',
    title: 'Bunkermuseum Wurzenpass – fortifications de la guerre froide | Europe Explorer',
    description: 'Découvrez les défenses autrichiennes conservées au Wurzenpass : sept bunkers, tranchées et histoire d’une frontière européenne.',
    kicker: 'Un chapitre préservé de la guerre froide dans les Alpes',
    lead: 'Sur un col alpin près de la frontière slovène subsiste une partie de l’ancien système défensif autrichien. Le Bunkermuseum Wurzenpass révèle l’envers de cette frontière autrefois surveillée.',
    support: 'La carte Europe Explorer situe le musée du Wurzenpass et d’autres lieux autour de la frontière entre Autriche, Slovénie et Italie.',
    cta: 'Trouver le musée sur la carte',
    storyTitle: 'D’un ouvrage défensif à un lieu de mémoire',
    story: 'Au col du Wurzenpass, près de la frontière slovène, une partie du système défensif de la guerre froide a été préservée. Les travaux commencèrent en 1963 pour protéger un passage des Karavanke. Les unités furent en alerte en 1968 et en 1991. Après la guerre froide, les fortifications perdirent leur fonction militaire et furent désactivées en 2002. Andreas Scherer, dernier commandant du site, œuvra à sa sauvegarde et ouvrit le terrain au public comme musée en août 2005. Le parcours de 11 400 mètres carrés traverse tranchées, galeries et sept bunkers conservés. L’exposition présente la stratégie défensive et le quotidien des soldats. Elle raconte aussi comment une frontière surveillée est devenue un lieu de rencontre. Le musée rappelle la valeur de la paix et de la coopération en Europe.',
    factLabel: 'Le saviez-vous ?', fact: 'Le site de 11 400 mètres carrés comprend sept bunkers conservés, reliés par des tranchées et des galeries.',
    imageAlt: 'Site du Bunkermuseum Wurzenpass avec fortifications historiques, matériel exposé et bâtiment d’accueil.',
    visitTitle: 'Visiter le col alpin',
    visitText: 'Le musée se trouve sur la route B109, à environ 2,5 kilomètres de la frontière slovène. La saison s’étend généralement de mai à octobre ; vérifiez les jours d’ouverture et les conditions de visite auprès de l’exploitant.',
    officialLabel: 'Informations officielles pour les visiteurs', back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_AT', name: 'Bunkermuseum Wurzenpass',
    title: 'Bunkermuseum Wurzenpass – fortificazioni della Guerra fredda | Europe Explorer',
    description: 'Scopri le difese austriache conservate al Wurzenpass: sette bunker, trincee e la storia di una frontiera europea.',
    kicker: 'Una pagina conservata della Guerra fredda nelle Alpi',
    lead: 'Su un passo alpino vicino al confine sloveno sopravvive una parte del sistema difensivo austriaco. Il Bunkermuseum Wurzenpass mostra dall’interno com’era una frontiera un tempo sorvegliata.',
    support: 'La mappa di Europe Explorer individua il museo del Wurzenpass e altri luoghi nell’area di confine tra Austria, Slovenia e Italia.',
    cta: 'Trova il museo sulla mappa',
    storyTitle: 'Da fortificazione di confine a luogo della memoria',
    story: 'Al passo del Wurzenpass, vicino al confine sloveno, è conservata una parte del sistema difensivo austriaco della Guerra fredda. I lavori iniziarono nel 1963 per proteggere un valico delle Caravanche. Le unità qui dislocate furono in allerta nel 1968 e nel 1991. Dopo la Guerra fredda, le fortificazioni persero la funzione militare e nel 2002 furono dismesse. Andreas Scherer, ultimo comandante del presidio, si impegnò per salvarle e aprì l’area al pubblico come museo nell’agosto 2005. Il percorso nei suoi 11.400 metri quadrati attraversa trincee, corridoi e sette bunker conservati. L’esposizione racconta la difesa e la vita dei soldati, ma anche la trasformazione di un confine sorvegliato in luogo d’incontro. Il museo ricorda il valore della pace e della cooperazione in Europa.',
    factLabel: 'Lo sapevi?', fact: 'L’area museale di 11.400 metri quadrati comprende sette bunker conservati e un sistema di trincee e passaggi.',
    imageAlt: 'Area del Bunkermuseum Wurzenpass con fortificazioni storiche, mezzi esposti e ingresso per i visitatori.',
    visitTitle: 'Visitare il passo alpino',
    visitText: 'Il museo si trova lungo la strada B109, a circa 2,5 chilometri dal confine sloveno. La stagione va generalmente da maggio a ottobre; verifica giorni di apertura e condizioni di visita direttamente con il gestore.',
    officialLabel: 'Informazioni ufficiali per i visitatori', back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_AT', name: 'Bunkermuseum Wurzenpass',
    title: 'Bunkermuseum Wurzenpass – Oostenrijkse Koude Oorlog-verdediging | Europe Explorer',
    description: 'Ontdek de bewaarde Oostenrijkse verdedigingslinie bij Wurzenpass: zeven bunkers, loopgraven en het verhaal van een Europese grens.',
    kicker: 'Een bewaard hoofdstuk uit de Koude Oorlog in de Alpen',
    lead: 'Op een Alpenpas bij de Sloveense grens is een deel van het vroegere Oostenrijkse verdedigingssysteem bewaard. Het Bunkermuseum Wurzenpass laat zien hoe de bewaakte grens er van binnen uitzag.',
    support: 'Op de Europe Explorer-kaart vind je het museum bij Wurzenpass en andere plekken rond het grensgebied van Oostenrijk, Slovenië en Italië.',
    cta: 'Vind het bunkermuseum op de kaart',
    storyTitle: 'Van grensversterking naar herinneringsplek',
    story: 'Bij de Wurzenpass, vlak bij de Sloveense grens, is een deel van het Oostenrijkse verdedigingssysteem uit de Koude Oorlog bewaard. De bouw begon in 1963 om een doorgang door de Karawanken te beschermen. De eenheden waren in 1968 en 1991 gealarmeerd. Na de Koude Oorlog verloor de stelling haar militaire functie en in 2002 werd zij buiten gebruik gesteld. Andreas Scherer, de laatste commandant, zette zich in voor het behoud en opende het terrein in augustus 2005 als museum. Een route over 11.400 vierkante meter voert langs loopgraven, verbindingsgangen en zeven bewaard gebleven bunkers. De tentoonstelling belicht defensieplanning en het soldatenleven. Ook toont zij hoe een bewaakte grens een ontmoetingsplek werd. Het museum herinnert aan de waarde van vrede en samenwerking in Europa.',
    factLabel: 'Wist je dat?', fact: 'Het museumterrein beslaat 11.400 vierkante meter en omvat zeven bewaard gebleven bunkers met verbindingsgangen.',
    imageAlt: 'Terrein van het Bunkermuseum Wurzenpass met historische versterkingen, tentoongesteld materieel en entreegebouw.',
    visitTitle: 'Een bezoek aan de Alpenpas',
    visitText: 'Het museum ligt aan de B109, ongeveer 2,5 kilometer vóór de Sloveense grens. Het seizoen loopt doorgaans van mei tot oktober; controleer de openingsdagen en bezoekvoorwaarden vooraf bij de beheerder.',
    officialLabel: 'Officiële bezoekersinformatie', back: 'Terug naar Europe Explorer'
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character])
}
function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}
function breadcrumbHtml(lang) {
  return '<nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(REGION[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(LANGS[lang].name) + '</span></nav>'
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    {
      '@context': 'https://schema.org', '@type': 'Museum', name: t.name,
      alternateName: ['Wurzenpass-Verteidigungsanlage', 'Sperrstellung Wurzenpass'],
      description: t.description, url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 46.53523, longitude: 13.74665 },
      address: { '@type': 'PostalAddress', streetAddress: 'Krainberg 73', postalCode: '9587', addressLocality: 'Riegersdorf', addressCountry: 'AT' },
      containedInPlace: { '@type': 'AdministrativeArea', name: REGION[lang] + ', ' + COUNTRY[lang] },
      image: PHOTO.src,
      sameAs: ['https://bunkermuseum.at/', 'https://www.visitvillach.at/de/bunkermuseum-wurzenpass.html', 'https://www.bmi.gv.at/magazinfiles/2019/05_06/bunkermuseum_wurzenpass.pdf']
    },
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: t.name, item: canonical }
      ]
    }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="' + PHOTO.width + '"><meta property="og:image:height" content="' + PHOTO.height + '"><meta property="og:image:type" content="image/jpeg">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}',
    '.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.visit{padding:34px clamp(24px,12vw,190px) 48px;background:#142437;border-top:1px solid #293b4c}.visit-inner{max-width:900px;margin:auto}.visit h2{font:700 26px Manrope,sans-serif;color:#f4f1e9}.visit p{color:#b8c5cd;line-height:1.8}.visit a{color:#f1c08d;text-decoration:none}.visit a:hover{text-decoration:underline}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style></head>', '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero">' + breadcrumbHtml(lang) + '<div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.name) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + escapeHtml(mapUrl(lang)) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="' + PHOTO.width + '" height="' + PHOTO.height + '" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + escapeHtml(PHOTO.author) + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + escapeHtml(PHOTO.license) + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '<section class="visit"><div class="visit-inner"><h2>' + escapeHtml(t.visitTitle) + '</h2><p>' + escapeHtml(t.visitText) + '</p><p><a href="https://bunkermuseum.at/" target="_blank" rel="noopener noreferrer">' + escapeHtml(t.officialLabel) + ' ↗</a></p><p>Krainberg 73, 9587 Riegersdorf, Austria · +43 664 2226423</p></div></section>',
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
