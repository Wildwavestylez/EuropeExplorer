const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/burg-liechtenstein'
const CENTER = { lat: '48.092720', lon: '16.270370', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = { cs: 'Rakousko', de: 'Österreich', en: 'Austria', es: 'Austria', fr: 'Autriche', it: 'Austria', nl: 'Oostenrijk' }
const REGION = { cs: 'Dolní Rakousko', de: 'Niederösterreich', en: 'Lower Austria', es: 'Baja Austria', fr: 'Basse-Autriche', it: 'Bassa Austria', nl: 'Neder-Oostenrijk' }
const REGION_PATH = '/places/austria/lower-austria'
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Maria_Enzersdorf_-_Burg_Liechtenstein_%283%29.JPG/1280px-Maria_Enzersdorf_-_Burg_Liechtenstein_%283%29.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Maria_Enzersdorf_-_Burg_Liechtenstein_(3).JPG",
  "author": "C.Stadler/Bwag",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 1280,
  "height": 801
}
const T = {
  "cs": {
    "locale": "cs_AT",
    "name": "Hrad Liechtenstein",
    "title": "Hrad Liechtenstein – románská pevnost u Vídně | Europe Explorer",
    "description": "Objevte hrad Liechtenstein v Maria Enzersdorfu: románské počátky kolem roku 1135, historistická obnova a prohlídky.",
    "kicker": "Rodový hrad knížat z Lichtenštejna",
    "lead": "Na skalním výběžku nad Maria Enzersdorfem se zvedá hrad, jehož počátky sahají do 12. století. Románské jádro, stopy válečných pohrom a romantická obnova 19. století vyprávějí příběh rodu Liechtensteinů.",
    "support": "Najděte přesnou polohu hradu na mapě Europe Exploreru a prozkoumejte jižní okraj Vídeňského lesa.",
    "cta": "Najít hrad na mapě",
    "storyTitle": "Od románské věže k romantickému hradu",
    "story": "Hrad Liechtenstein vznikl kolem roku 1135, kdy zde Hugo z Liechtensteinu nechal na skalním výběžku Lichten Stain postavit obrannou věž s kaplí. Hugo je považován za předka knížecího rodu Lichtenštejnů. Rod hrad ve druhé polovině 13. století ztratil a pevnost vystřídala několik majitelů. Osmanské vpády ji opakovaně ničily: po zpustošení roku 1480 následovalo zničení roku 1529 a další zkáza v roce 1683. Roku 1807 koupil zříceninu kníže Jan I. a zahájil obnovu. Od roku 1873 pokračovala přestavba v duchu historismu, který hradu vtiskl dnešní romantickou podobu. Nejde tedy o nedotčenou středověkou pevnost, ale o osobitou obnovu se zachovanými románskými částmi. Hrad zůstává spojen s rodovou historií Lichtenštejnů a dnes je přístupný při komentovaných prohlídkách.",
    "factLabel": "Věděli jste?",
    "fact": "Hugo z Liechtensteinu, spojovaný se založením hradu kolem roku 1135, je považován za předka knížecího rodu.",
    "imageAlt": "Jihovýchodní pohled na hrad Liechtenstein nad Maria Enzersdorfem",
    "back": "Zpět do Dolního Rakouska",
    "visitTitle": "Naplánujte si prohlídku",
    "visitText": "Hrad je přístupný při komentovaných prohlídkách. Délka, termíny, jazyky i ceny se mohou lišit; před cestou ověřte aktuální nabídku a rezervaci na oficiálním webu.",
    "officialLabel": "Oficiální web hradu",
    "municipalLabel": "Historie hradu – obec Maria Enzersdorf"
  },
  "de": {
    "locale": "de_AT",
    "name": "Burg Liechtenstein",
    "title": "Burg Liechtenstein – romanische Stammburg bei Wien | Europe Explorer",
    "description": "Entdecken Sie die Burg Liechtenstein in Maria Enzersdorf: romanische Anfänge um 1135, historistische Wiederherstellung und Führungen.",
    "kicker": "Die Stammburg des Fürstenhauses Liechtenstein",
    "lead": "Auf einem Felsvorsprung oberhalb von Maria Enzersdorf erhebt sich eine Burg mit Wurzeln im 12. Jahrhundert. Romanische Bauteile, Spuren mehrerer Zerstörungen und der romantische Wiederaufbau des 19. Jahrhunderts erzählen ihre wechselvolle Geschichte.",
    "support": "Finden Sie die genaue Lage der Burg auf der Europe-Explorer-Karte und entdecken Sie den südlichen Wienerwald.",
    "cta": "Burg auf der Karte finden",
    "storyTitle": "Vom romanischen Wehrturm zur romantischen Burg",
    "story": "Die Burg Liechtenstein entstand um 1135: Hugo von Liechtenstein ließ auf dem Felsvorsprung „Lichten Stain“ einen Wehrturm mit Kapelle errichten. Er gilt als Stammvater des Fürstenhauses Liechtenstein. Osmanische Einfälle verwüsteten die Anlage 1480, zerstörten sie 1529 und richteten 1683 erneut schwere Schäden an. 1807 erwarb Fürst Johann I. von Liechtenstein die Ruine und ließ sie instand setzen. Ab 1873 wurde die Burg im Geist des Historismus weitergestaltet und erhielt ihr heutiges romantisches Erscheinungsbild. Sie ist keine unverändert erhaltene mittelalterliche Festung, sondern eine eigenständige Wiederherstellung mit romanischen Bauteilen. Heute ist sie eng mit der Geschichte des Fürstenhauses verbunden und kann bei Führungen besichtigt werden.",
    "factLabel": "Schon gewusst?",
    "fact": "Hugo von Liechtenstein, der die Burg um 1135 errichten ließ, gilt als Stammvater des Fürstenhauses.",
    "imageAlt": "Südostansicht der Burg Liechtenstein oberhalb von Maria Enzersdorf",
    "back": "Zurück nach Niederösterreich",
    "visitTitle": "Ihren Besuch planen",
    "visitText": "Die Burg kann im Rahmen geführter Besichtigungen besucht werden. Dauer, Termine, Sprachen und Preise können variieren; prüfen Sie vor der Anreise das aktuelle Angebot und die Buchungsmöglichkeiten auf der offiziellen Website.",
    "officialLabel": "Offizielle Burg-Website",
    "municipalLabel": "Burggeschichte – Gemeinde Maria Enzersdorf"
  },
  "en": {
    "locale": "en_AT",
    "name": "Liechtenstein Castle",
    "title": "Liechtenstein Castle – a Romanesque stronghold near Vienna | Europe Explorer",
    "description": "Explore Liechtenstein Castle in Maria Enzersdorf: origins around 1135, its nineteenth-century restoration and guided visits.",
    "kicker": "The ancestral castle of the Princely House",
    "lead": "A castle rises from a rocky outcrop above Maria Enzersdorf, with origins reaching back to the twelfth century. Romanesque fabric, traces of repeated destruction and a romantic nineteenth-century restoration shape its distinctive story.",
    "support": "Open the castle’s precise location on the Europe Explorer map and explore the southern edge of the Vienna Woods.",
    "cta": "Find the castle on the map",
    "storyTitle": "From a Romanesque tower to a romantic castle",
    "story": "Liechtenstein Castle dates to around 1135, when Hugo of Liechtenstein built a defensive tower and chapel on a rocky outcrop called Lichten Stain. He is regarded as the ancestor of the Princely House of Liechtenstein. Ottoman incursions devastated the castle in 1480, destroyed it in 1529 and damaged it again in 1683. In 1807, Prince Johann I of Liechtenstein acquired the ruins and began repairs. From 1873, the castle was reshaped in the spirit of nineteenth-century historicism, gaining its present romantic appearance. It is not an untouched medieval fortress, but a distinctive restoration that retains Romanesque elements. Today it remains closely tied to the princely family’s history and welcomes visitors on guided tours.",
    "factLabel": "Did you know?",
    "fact": "Hugo of Liechtenstein, associated with the castle’s foundation around 1135, is regarded as the ancestor of the princely family.",
    "imageAlt": "South-east view of Liechtenstein Castle above Maria Enzersdorf",
    "back": "Back to Lower Austria",
    "visitTitle": "Plan your visit",
    "visitText": "The castle is open for guided visits. Tour length, dates, languages and prices may vary, so check the current programme and booking information on the official website before travelling.",
    "officialLabel": "Official castle website",
    "municipalLabel": "Castle history – Maria Enzersdorf municipality"
  },
  "es": {
    "locale": "es_AT",
    "name": "Castillo de Liechtenstein",
    "title": "Castillo de Liechtenstein – fortaleza románica cerca de Viena | Europe Explorer",
    "description": "Descubre el castillo de Liechtenstein en Maria Enzersdorf: orígenes hacia 1135, restauración historicista y visitas guiadas.",
    "kicker": "El castillo ancestral de la casa principesca",
    "lead": "Sobre un espolón rocoso junto a Maria Enzersdorf se alza un castillo cuyos orígenes se remontan al siglo XII. Sus elementos románicos, las huellas de varias destrucciones y la restauración romántica del siglo XIX definen su historia.",
    "support": "Abre la ubicación exacta del castillo en el mapa de Europe Explorer y explora el extremo sur del Bosque de Viena.",
    "cta": "Encontrar el castillo en el mapa",
    "storyTitle": "De torre románica a castillo romántico",
    "story": "El castillo de Liechtenstein se remonta a alrededor de 1135, cuando Hugo de Liechtenstein levantó una torre defensiva y una capilla sobre el espolón rocoso de Lichten Stain. Se le considera antepasado de la casa principesca. Las incursiones otomanas lo devastaron en 1480, lo destruyeron en 1529 y volvieron a dañarlo en 1683. En 1807, el príncipe Juan I de Liechtenstein adquirió las ruinas e inició su restauración. Desde 1873, las obras siguieron el historicismo del siglo XIX y dieron al castillo su actual aspecto romántico. No es una fortaleza medieval intacta, sino una reconstrucción singular que conserva elementos románicos. Hoy sigue ligada a la historia de la familia principesca y puede visitarse mediante recorridos guiados.",
    "factLabel": "¿Sabías que…?",
    "fact": "Hugo de Liechtenstein, vinculado a la fundación del castillo hacia 1135, es considerado antepasado de la familia principesca.",
    "imageAlt": "Vista sureste del castillo de Liechtenstein sobre Maria Enzersdorf",
    "back": "Volver a Baja Austria",
    "visitTitle": "Planifica tu visita",
    "visitText": "El castillo puede visitarse mediante recorridos guiados. La duración, las fechas, los idiomas y los precios pueden variar; consulta la oferta y la reserva actuales en la web oficial antes de viajar.",
    "officialLabel": "Web oficial del castillo",
    "municipalLabel": "Historia del castillo – municipio de Maria Enzersdorf"
  },
  "fr": {
    "locale": "fr_AT",
    "name": "Château de Liechtenstein",
    "title": "Château de Liechtenstein – forteresse romane près de Vienne | Europe Explorer",
    "description": "Découvrez le château de Liechtenstein à Maria Enzersdorf : origines vers 1135, restauration historiciste et visites guidées.",
    "kicker": "Le château ancestral de la maison princière",
    "lead": "Sur un éperon rocheux près de Maria Enzersdorf se dresse un château dont les origines remontent au XIIe siècle. Éléments romans, traces de destructions successives et restauration romantique du XIXe siècle composent son histoire singulière.",
    "support": "Repérez précisément le château sur la carte Europe Explorer et découvrez la lisière sud du Wienerwald.",
    "cta": "Localiser le château sur la carte",
    "storyTitle": "De la tour romane au château romantique",
    "story": "Le château de Liechtenstein remonte à 1135 environ, lorsque Hugo de Liechtenstein fit bâtir une tour défensive et une chapelle sur l’éperon rocheux de Lichten Stain. Il est considéré comme l’ancêtre de la maison princière. Les incursions ottomanes ravagèrent le château en 1480, le détruisirent en 1529 et l’endommageèrent de nouveau en 1683. En 1807, le prince Jean Ier de Liechtenstein acquit les ruines et lança leur restauration. À partir de 1873, les travaux suivirent l’historicisme du XIXe siècle et donnèrent au château son apparence romantique actuelle. Ce n’est pas une forteresse médiévale intacte, mais une restauration singulière qui conserve des éléments romans. Aujourd’hui, il reste lié à l’histoire de la maison princière et se visite lors de visites guidées.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Hugo de Liechtenstein, associé à la fondation du château vers 1135, est considéré comme l’ancêtre de la famille princière.",
    "imageAlt": "Vue sud-est du château de Liechtenstein au-dessus de Maria Enzersdorf",
    "back": "Retour en Basse-Autriche",
    "visitTitle": "Préparer votre visite",
    "visitText": "Le château se visite dans le cadre de visites guidées. La durée, les dates, les langues et les tarifs peuvent varier ; consultez les informations et les réservations sur le site officiel avant votre déplacement.",
    "officialLabel": "Site officiel du château",
    "municipalLabel": "Histoire du château – commune de Maria Enzersdorf"
  },
  "it": {
    "locale": "it_AT",
    "name": "Castello di Liechtenstein",
    "title": "Castello di Liechtenstein – fortezza romanica vicino a Vienna | Europe Explorer",
    "description": "Scopri il castello di Liechtenstein a Maria Enzersdorf: origini intorno al 1135, restauro storicista e visite guidate.",
    "kicker": "Il castello ancestrale della casa principesca",
    "lead": "Su uno sperone roccioso sopra Maria Enzersdorf sorge un castello le cui origini risalgono al XII secolo. Elementi romanici, tracce di ripetute distruzioni e il restauro romantico dell’Ottocento ne definiscono la storia.",
    "support": "Apri la posizione esatta del castello sulla mappa di Europe Explorer ed esplora il margine meridionale del Bosco Viennese.",
    "cta": "Trova il castello sulla mappa",
    "storyTitle": "Da torre romanica a castello romantico",
    "story": "Il castello di Liechtenstein risale al 1135 circa, quando Hugo di Liechtenstein fece costruire una torre difensiva e una cappella sullo sperone roccioso di Lichten Stain. È considerato il capostipite della casa principesca. Le incursioni ottomane lo devastarono nel 1480, lo distrussero nel 1529 e lo danneggiarono ancora nel 1683. Nel 1807 il principe Giovanni I del Liechtenstein acquistò le rovine e avviò i restauri. Dal 1873 i lavori seguirono lo storicismo ottocentesco, dando al castello l’attuale aspetto romantico. Non è una fortezza medievale intatta, ma una ricostruzione particolare che conserva elementi romanici. Oggi resta legato alla storia della casa principesca ed è visitabile con visite guidate.",
    "factLabel": "Lo sapevi?",
    "fact": "Hugo di Liechtenstein, legato alla fondazione del castello intorno al 1135, è considerato il capostipite della famiglia principesca.",
    "imageAlt": "Veduta sud-orientale del castello di Liechtenstein sopra Maria Enzersdorf",
    "back": "Torna alla Bassa Austria",
    "visitTitle": "Organizza la visita",
    "visitText": "Il castello è visitabile con visite guidate. Durata, date, lingue e prezzi possono variare: prima di partire verifica il programma e le modalità di prenotazione sul sito ufficiale.",
    "officialLabel": "Sito ufficiale del castello",
    "municipalLabel": "Storia del castello – comune di Maria Enzersdorf"
  },
  "nl": {
    "locale": "nl_AT",
    "name": "Kasteel Liechtenstein",
    "title": "Kasteel Liechtenstein – romaanse burcht bij Wenen | Europe Explorer",
    "description": "Ontdek kasteel Liechtenstein in Maria Enzersdorf: oorsprong rond 1135, negentiende-eeuwse herbouw en rondleidingen.",
    "kicker": "Het stamslot van het vorstenhuis Liechtenstein",
    "lead": "Op een rotsuitloper boven Maria Enzersdorf staat een kasteel waarvan de oorsprong teruggaat tot de twaalfde eeuw. Romaanse bouwdelen, sporen van herhaalde verwoesting en een romantische restauratie in de negentiende eeuw vertellen het verhaal.",
    "support": "Open de exacte locatie van het kasteel op de kaart van Europe Explorer en ontdek de zuidelijke rand van het Wienerwald.",
    "cta": "Vind het kasteel op de kaart",
    "storyTitle": "Van romaanse toren tot romantisch kasteel",
    "story": "Kasteel Liechtenstein dateert van rond 1135, toen Hugo von Liechtenstein op de rotsuitloper Lichten Stain een verdedigingstoren met kapel liet bouwen. Hij geldt als stamvader van het vorstenhuis Liechtenstein. Ottomaanse invallen verwoestten de vesting in 1480, vernietigden haar in 1529 en richtten in 1683 opnieuw grote schade aan. In 1807 kocht vorst Johann I van Liechtenstein de ruïne en liet herstel uitvoeren. Vanaf 1873 kreeg het werk een vervolg in de stijl van het negentiende-eeuwse historisme, dat het kasteel zijn huidige romantische uiterlijk gaf. Het is geen onaangeroerde middeleeuwse burcht, maar een bijzondere herbouw met bewaarde romaanse delen. Vandaag blijft het verbonden met de geschiedenis van het vorstenhuis en is het tijdens rondleidingen te bezoeken.",
    "factLabel": "Wist je dat?",
    "fact": "Hugo von Liechtenstein, verbonden met de stichting van het kasteel rond 1135, geldt als stamvader van het vorstenhuis.",
    "imageAlt": "Zuidoostelijk aanzicht van kasteel Liechtenstein boven Maria Enzersdorf",
    "back": "Terug naar Neder-Oostenrijk",
    "visitTitle": "Plan je bezoek",
    "visitText": "Het kasteel is te bezoeken tijdens rondleidingen. Duur, data, talen en prijzen kunnen verschillen; controleer vóór vertrek het actuele aanbod en de reserveringsmogelijkheden op de officiële website.",
    "officialLabel": "Officiële kasteelwebsite",
    "municipalLabel": "Kasteelgeschiedenis – gemeente Maria Enzersdorf"
  }
}
function esc(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
function mapUrl(lang) {
  return '/?view=map&country=AT&lat=' + CENTER.lat + '&lon=' + CENTER.lon + '&zoom=' + CENTER.zoom + '&lang=' + lang
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = T[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/austria">' + esc(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + esc(REGION[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + esc(t.name) + '</span></nav>'
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/austria' },
    { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + REGION_PATH },
    { '@type': 'ListItem', position: 3, name: t.name, item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: t.name, alternateName: ['Burg Liechtenstein', 'Liechtenstein Castle', 'Burg Liechtenstein Maria Enzersdorf'], containedInPlace: { '@type': 'Place', name: 'Maria Enzersdorf', containedInPlace: { '@type': 'AdministrativeArea', name: 'Lower Austria, Austria' } }, geo: { '@type': 'GeoCoordinates', latitude: 48.092720, longitude: 16.270370 }, description: t.description, url: canonical, image: PHOTO.src },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + esc(t.title) + '</title><meta name="description" content="' + esc(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + esc(t.title) + '"><meta property="og:description" content="' + esc(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + esc(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + esc(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-inner{max-width:1320px;margin:0 auto}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:28px;color:#f2a65a;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.visit{padding:36px clamp(24px,8vw,130px) 54px;background:#142437;border-top:1px solid #293b4c}.visit-inner{max-width:1180px;margin:0 auto}.visit h2{font:650 clamp(23px,3vw,32px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 12px}.visit p{max-width:850px;color:#b9c6cf;line-height:1.8}.visit-links{display:flex;flex-wrap:wrap;gap:12px;margin-top:20px}.visit-links a{display:inline-flex;align-items:center;min-height:48px;padding:12px 16px;border:1px solid #53697a;border-radius:4px;color:#f1c08d;text-decoration:none;font:600 13px Manrope,sans-serif}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}.visit{padding:32px 24px 42px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.visit-links{flex-direction:column}.visit-links a{justify-content:center}.foot{align-items:flex-start;flex-direction:column}}',
    '</style>', '</head>', '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><div class="hero-inner">' + breadcrumb + '<div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + esc(t.kicker) + '</p><h1>' + esc(t.name) + '</h1><p class="lead">' + esc(t.lead) + '</p><p class="map-support">' + esc(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + esc(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="' + PHOTO.width + '" height="' + PHOTO.height + '" alt="' + esc(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + esc(PHOTO.author) + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + esc(t.storyTitle) + '</h2><p class="story-text">' + esc(t.story) + '</p><div class="fact"><strong>' + esc(t.factLabel) + '</strong> ' + esc(t.fact) + '</div></article></section>',
    '<section class="visit" aria-labelledby="visit-title"><div class="visit-inner"><h2 id="visit-title">' + esc(t.visitTitle) + '</h2><p>' + esc(t.visitText) + '</p><div class="visit-links"><a href="https://www.burgliechtenstein.eu/en/" target="_blank" rel="noopener noreferrer">' + esc(t.officialLabel) + ' ↗</a><a href="https://www.mariaenzersdorf.gv.at/Burg_Liechtenstein_7" target="_blank" rel="noopener noreferrer">' + esc(t.municipalLabel) + ' ↗</a></div></div></section>',
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + REGION_PATH + '">' + esc(t.back) + ' ↗</a></footer></div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
