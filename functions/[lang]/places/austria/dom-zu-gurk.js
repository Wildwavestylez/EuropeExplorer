const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/dom-zu-gurk'
const DESTINATION_ID = 'at-dom-zu-gurk'
const CENTER = { lat: '46.874681', lon: '14.293153', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  route: '/places/austria',
  cs: 'Rakousko', de: 'Österreich', en: 'Austria', es: 'Austria',
  fr: 'Autriche', it: 'Austria', nl: 'Oostenrijk'
}
const REGION = {
  route: '/places/austria/kaernten',
  cs: 'Korutany', de: 'Kärnten', en: 'Carinthia', es: 'Carintia',
  fr: 'Carinthie', it: 'Carinzia', nl: 'Karinthië'
}
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Dom_zu_Gurk_%28K%C3%A4rnten%29.jpg/1280px-Dom_zu_Gurk_%28K%C3%A4rnten%29.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Dom_zu_Gurk_(K%C3%A4rnten).jpg',
  author: 'Naturpuur',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 1280,
  height: 870
}
const OFFICIAL = 'https://www.kath-kirche-kaernten.at/pfarren/kirche/C3028/dom-zu-gurk1'
const T = {
  cs: {
    locale: 'cs_AT', name: 'Katedrála v Gurku',
    title: 'Dom zu Gurk – románská katedrála a krypta svaté Hemmy | Europe Explorer',
    description: 'Poznejte Dom zu Gurk v Korutanech: románskou katedrálu, kryptu se stovkou sloupů, hrob svaté Hemmy a středověké fresky biskupské kaple.',
    kicker: 'Románská katedrála v srdci údolí Gurktal',
    lead: 'Dvě věže bývalé biskupské katedrály se zvedají nad údolím Gurktal. Pod kněžištěm se skrývá mimořádná krypta se stovkou sloupů a hrobem svaté Hemmy z Gurku.',
    support: 'Prohlédněte si katedrálu na jejím skutečném místě v mapě Europe Exploreru a objevujte další Korutany.',
    cta: 'Prozkoumat katedrálu na mapě',
    storyTitle: 'Sto sloupů pod románským kněžištěm',
    story: 'Stavba dnešní baziliky vznikala z podnětu biskupa Romana I. přibližně mezi lety 1140 a 1200 a stala se jedním z nejvýznamnějších románských kostelů Rakouska. Její západní průčelí rámují dvě věže, východní část uzavírají tři apsidy a pod kněžištěm se otevírá krypta nesená stovkou sloupů. Právě sem byly roku 1174 přeneseny ostatky svaté Hemmy z Gurku, šlechtičny a zakladatelky zdejšího duchovního dědictví. Na západní empoře se dochovala biskupská kaple s cyklem pozdně románských fresek ze 13. století. Interiér obohatily barokní oltáře, Donnerova Pieta i postní plátno z roku 1458. Bývalá katedrála dnes zůstává poutním a farním kostelem; její vrstvy vyprávějí příběh víry, umění a proměn Korutan.',
    factLabel: 'Věděli jste?', fact: 'Ostatky svaté Hemmy byly do stosloupové krypty přeneseny už roku 1174.',
    imageAlt: 'Románská katedrála Dom zu Gurk s dvojicí věží a vstupním nádvořím v Korutanech.',
    visitTitle: 'Návštěva katedrály',
    visitText: 'Katedrála je aktivním farním a poutním kostelem. Krypta, biskupská kaple a další historické prostory jsou součástí návštěvnické nabídky, jejíž přístupnost a časy prohlídek se mohou měnit. Před cestou si ověřte aktuální informace u církevní správy katedrály.',
    officialLabel: 'Oficiální informace o katedrále',
    back: 'Zpět na průvodce Korutany'
  },
  de: {
    locale: 'de_AT', name: 'Dom zu Gurk',
    title: 'Dom zu Gurk – romanischer Dom und Hemma-Krypta in Kärnten | Europe Explorer',
    description: 'Entdecken Sie den Dom zu Gurk in Kärnten: romanische Architektur, die Krypta mit hundert Säulen, das Grab der heiligen Hemma und mittelalterliche Fresken.',
    kicker: 'Romanische Baukunst im Gurktal',
    lead: 'Die Doppeltürme des ehemaligen Bischofsdoms prägen das Gurktal. Unter dem Chor liegt eine außergewöhnliche Krypta mit hundert Säulen und dem Grab der heiligen Hemma von Gurk.',
    support: 'Finden Sie den Dom an seinem genauen Standort auf der Europe-Explorer-Karte und entdecken Sie Kärnten.',
    cta: 'Dom auf der Karte entdecken',
    storyTitle: 'Hundert Säulen unter dem romanischen Chor',
    story: 'Der heutige Dom entstand auf Initiative Bischof Romans I. ungefähr zwischen 1140 und 1200 und zählt zu den bedeutendsten romanischen Kirchen Österreichs. Die Doppelturmfassade prägt den Westen, drei Apsiden schließen den Ostteil ab, und unter dem Chor öffnet sich eine von hundert Säulen getragene Krypta. Dorthin wurden 1174 die Gebeine der heiligen Hemma von Gurk übertragen, der Stifterin des geistlichen Erbes dieses Ortes. Auf der Westempore bewahrt die Bischofskapelle einen Zyklus spätromanischer Wandmalereien aus dem 13. Jahrhundert. Später kamen der barocke Hochaltar, die Pietà von Georg Raphael Donner und das Fastentuch von 1458 hinzu. Der ehemalige Bischofssitz ist heute Pfarr- und Wallfahrtskirche. Seine Architektur erzählt von Glauben, Kunst und den Epochen Kärntens.',
    factLabel: 'Schon gewusst?', fact: 'Die Gebeine der heiligen Hemma wurden bereits 1174 in die Krypta mit ihren hundert Säulen übertragen.',
    imageAlt: 'Romanischer Dom zu Gurk mit Doppelturmfassade und historischem Vorplatz in Kärnten.',
    visitTitle: 'Besuch des Doms',
    visitText: 'Der Dom ist eine aktive Pfarr- und Wallfahrtskirche. Krypta, Bischofskapelle und weitere historische Räume gehören zum Besucherangebot; Zugänglichkeit und Führungszeiten können sich ändern. Bitte informieren Sie sich vor der Anreise bei der kirchlichen Verwaltung des Doms.',
    officialLabel: 'Offizielle Informationen zum Dom',
    back: 'Zurück zum Kärnten-Reiseführer'
  },
  en: {
    locale: 'en_AT', name: 'Gurk Cathedral',
    title: 'Gurk Cathedral – Romanesque church and Saint Hemma’s crypt | Europe Explorer',
    description: 'Discover Gurk Cathedral in Carinthia: Romanesque architecture, a hundred-column crypt, the tomb of Saint Hemma and medieval chapel frescoes.',
    kicker: 'Romanesque architecture in the Gurk Valley',
    lead: 'The twin towers of the former cathedral rise above the Gurk Valley. Beneath the choir lies an extraordinary crypt of one hundred columns, holding the tomb of Saint Hemma of Gurk.',
    support: 'Find the cathedral at its precise location on the Europe Explorer map and discover more of Carinthia.',
    cta: 'Explore the cathedral on the map',
    storyTitle: 'One hundred columns beneath the Romanesque choir',
    story: 'Built at the initiative of Bishop Roman I between about 1140 and 1200, Gurk Cathedral is one of Austria’s leading Romanesque churches. Twin towers define its western façade, three apses shape the eastern end, and beneath the choir lies a crypt supported by one hundred columns. In 1174 the relics of Saint Hemma of Gurk were transferred here. Her tomb remains the focus of pilgrimage. The Bishop’s Chapel on the western gallery preserves an exceptional cycle of late Romanesque wall paintings from the thirteenth century. Later additions include a Baroque high altar, Georg Raphael Donner’s Pietà and a Lenten veil from 1458. Once the cathedral of the Diocese of Gurk, the church is now a parish and pilgrimage sanctuary. Its art and architecture trace Carinthia’s spiritual history.',
    factLabel: 'Did you know?', fact: 'The relics of Saint Hemma were transferred to the hundred-column crypt in 1174.',
    imageAlt: 'Gurk Cathedral, a Romanesque church with twin towers and a historic entrance courtyard in Carinthia.',
    visitTitle: 'Visiting the cathedral',
    visitText: 'The cathedral remains an active parish and pilgrimage church. The crypt, Bishop’s Chapel and other historic spaces form part of the visitor experience, but access and guided-tour times may change. Check current details with the cathedral’s church administration before travelling.',
    officialLabel: 'Official cathedral information',
    back: 'Back to the Carinthia guide'
  },
  es: {
    locale: 'es_AT', name: 'Catedral de Gurk',
    title: 'Catedral de Gurk – arquitectura románica y cripta de santa Hemma | Europe Explorer',
    description: 'Descubre la catedral de Gurk en Carintia: arquitectura románica, cripta de cien columnas, sepulcro de santa Hemma y frescos medievales.',
    kicker: 'Arte románico en el valle del Gurk',
    lead: 'Las dos torres de la antigua catedral episcopal dominan el valle del Gurk. Bajo el presbiterio se encuentra una cripta excepcional de cien columnas con el sepulcro de santa Hemma.',
    support: 'Localiza la catedral en su emplazamiento exacto con el mapa de Europe Explorer y descubre Carintia.',
    cta: 'Explorar la catedral en el mapa',
    storyTitle: 'Cien columnas bajo el presbiterio románico',
    story: 'Construida por iniciativa del obispo Roman I entre 1140 y 1200, la catedral de Gurk es un gran templo románico de Austria. La fachada occidental está flanqueada por dos torres, tres ábsides cierran el extremo oriental y, bajo el presbiterio, se encuentra una cripta sostenida por cien columnas. En 1174 fueron trasladadas allí las reliquias de santa Hemma de Gurk. Su sepulcro sigue siendo destino de peregrinación. En la tribuna occidental, la capilla episcopal conserva pinturas tardorrománicas del siglo XIII. A lo largo de los siglos se añadieron el altar mayor barroco, la Piedad de Georg Raphael Donner y un paño de Cuaresma de 1458. Antigua catedral de la diócesis, hoy es iglesia parroquial y santuario de peregrinación. Su arquitectura reúne distintas épocas de fe y arte en Carintia.',
    factLabel: '¿Sabías que…?', fact: 'Las reliquias de santa Hemma fueron trasladadas a la cripta de cien columnas en 1174.',
    imageAlt: 'Catedral románica de Gurk con sus dos torres y el patio histórico de entrada en Carintia.',
    visitTitle: 'Visitar la catedral',
    visitText: 'La catedral sigue siendo una iglesia parroquial y un santuario de peregrinación. La cripta, la capilla episcopal y otros espacios históricos forman parte de la visita, aunque los accesos y horarios de las visitas guiadas pueden cambiar. Consulta la información actualizada con la administración eclesiástica antes de viajar.',
    officialLabel: 'Información oficial de la catedral',
    back: 'Volver a la guía de Carintia'
  },
  fr: {
    locale: 'fr_AT', name: 'Cathédrale de Gurk',
    title: 'Cathédrale de Gurk – art roman et crypte de sainte Hemma | Europe Explorer',
    description: 'Découvrez la cathédrale de Gurk en Carinthie : architecture romane, crypte aux cent colonnes, tombeau de sainte Hemma et fresques médiévales.',
    kicker: 'L’art roman au cœur de la vallée de la Gurk',
    lead: 'Les deux tours de l’ancienne cathédrale épiscopale dominent la vallée de la Gurk. Sous le chœur se trouve une crypte exceptionnelle aux cent colonnes, qui abrite le tombeau de sainte Hemma.',
    support: 'Repérez la cathédrale à son emplacement exact sur la carte Europe Explorer et découvrez la Carinthie.',
    cta: 'Explorer la cathédrale sur la carte',
    storyTitle: 'Cent colonnes sous le chœur roman',
    story: 'Édifiée à l’initiative de l’évêque Roman Ier entre 1140 et 1200 environ, la cathédrale de Gurk compte parmi les grands monuments romans d’Autriche. Sa façade occidentale est encadrée de deux tours, trois absides ferment le chevet et une crypte portée par cent colonnes s’étend sous le chœur. En 1174, les reliques de sainte Hemma de Gurk y furent transférées. Son tombeau demeure un lieu de pèlerinage. Sur la tribune occidentale, la chapelle épiscopale conserve un ensemble remarquable de peintures murales du XIIIe siècle. Les siècles suivants ont ajouté le maître-autel baroque, la Pietà de Georg Raphael Donner et un voile de Carême de 1458. Ancienne cathédrale diocésaine, l’église est aujourd’hui paroissiale et lieu de pèlerinage. Elle réunit plusieurs siècles d’art sacré en Carinthie.',
    factLabel: 'Le saviez-vous ?', fact: 'Les reliques de sainte Hemma furent transférées dans la crypte aux cent colonnes en 1174.',
    imageAlt: 'Cathédrale romane de Gurk, avec ses deux tours et sa cour historique en Carinthie.',
    visitTitle: 'Visiter la cathédrale',
    visitText: 'La cathédrale demeure une église paroissiale et un sanctuaire de pèlerinage. La crypte, la chapelle épiscopale et d’autres espaces historiques font partie de la visite, mais les conditions d’accès et les horaires des visites guidées peuvent évoluer. Vérifiez les informations actuelles auprès de l’administration religieuse avant votre déplacement.',
    officialLabel: 'Informations officielles sur la cathédrale',
    back: 'Retour au guide de Carinthie'
  },
  it: {
    locale: 'it_AT', name: 'Duomo di Gurk',
    title: 'Duomo di Gurk – architettura romanica e cripta di santa Emma | Europe Explorer',
    description: 'Scopri il duomo di Gurk in Carinzia: architettura romanica, cripta con cento colonne, tomba di santa Emma e affreschi medievali.',
    kicker: 'Architettura romanica nella valle del Gurk',
    lead: 'Le due torri dell’antica cattedrale vescovile dominano la valle del Gurk. Sotto il presbiterio si apre una straordinaria cripta con cento colonne e la tomba di santa Emma.',
    support: 'Trova il duomo nella sua posizione esatta sulla mappa di Europe Explorer e scopri la Carinzia.',
    cta: 'Esplora il duomo sulla mappa',
    storyTitle: 'Cento colonne sotto il presbiterio romanico',
    story: 'Costruita per iniziativa del vescovo Romano I tra il 1140 e il 1200 circa, la cattedrale di Gurk è uno dei maggiori edifici romanici dell’Austria. La facciata occidentale è caratterizzata da due torri, tre absidi chiudono il lato orientale e sotto il presbiterio si apre una cripta sostenuta da cento colonne. Nel 1174 vi furono trasferite le reliquie di santa Emma di Gurk, la cui tomba è meta di pellegrinaggio. Sulla tribuna occidentale, la cappella vescovile conserva affreschi tardoromanici del XIII secolo. Nei secoli successivi si aggiunsero l’altare barocco, la Pietà di Georg Raphael Donner e un telo quaresimale del 1458. Già cattedrale della diocesi di Gurk, oggi è chiesa parrocchiale e meta di pellegrinaggio. Architettura e opere d’arte raccontano la storia spirituale della Carinzia.',
    factLabel: 'Lo sapevi?', fact: 'Le reliquie di santa Emma furono trasferite nella cripta delle cento colonne nel 1174.',
    imageAlt: 'Duomo romanico di Gurk con le due torri e il cortile storico d’ingresso in Carinzia.',
    visitTitle: 'Visitare il duomo',
    visitText: 'Il duomo è ancora una chiesa parrocchiale e meta di pellegrinaggio. La cripta, la cappella vescovile e altri ambienti storici fanno parte della visita; accessibilità e orari delle visite guidate possono cambiare. Prima di partire verifica le informazioni aggiornate presso l’amministrazione ecclesiastica del duomo.',
    officialLabel: 'Informazioni ufficiali sul duomo',
    back: 'Torna alla guida della Carinzia'
  },
  nl: {
    locale: 'nl_AT', name: 'Dom van Gurk',
    title: 'Dom van Gurk – romaanse architectuur en crypte van Sint-Hemma | Europe Explorer',
    description: 'Ontdek de dom van Gurk in Karinthië: romaanse architectuur, een crypte met honderd zuilen, het graf van Sint-Hemma en middeleeuwse fresco’s.',
    kicker: 'Romaanse bouwkunst in het Gurktal',
    lead: 'De twee torens van de voormalige bisschopskerk steken boven het Gurktal uit. Onder het koor ligt een bijzondere crypte met honderd zuilen en het graf van de heilige Hemma van Gurk.',
    support: 'Vind de dom op de exacte locatie op de Europe Explorer-kaart en ontdek meer van Karinthië.',
    cta: 'Ontdek de dom op de kaart',
    storyTitle: 'Honderd zuilen onder het romaanse koor',
    story: 'De dom werd op initiatief van bisschop Roman I ongeveer tussen 1140 en 1200 gebouwd en behoort tot de belangrijkste romaanse kerken van Oostenrijk. De westgevel wordt bepaald door twee torens, aan de oostzijde sluiten drie apsissen het gebouw af en onder het koor ligt een crypte op honderd zuilen. In 1174 werden de relieken van de heilige Hemma van Gurk hierheen overgebracht. Haar graf blijft een belangrijk bedevaartsoord. Op de westelijke tribune bewaart de bisschopskapel een cyclus laatromaanse muurschilderingen uit de dertiende eeuw. Later kwamen het barokke hoogaltaar, de piëta van Georg Raphael Donner en een vastendoek uit 1458 erbij. De voormalige bisschopskerk is nu parochiekerk en bedevaartsoord. Architectuur en kunst tonen de religieuze geschiedenis van Karinthië.',
    factLabel: 'Wist je dat?', fact: 'De relieken van de heilige Hemma werden in 1174 naar de crypte met honderd zuilen overgebracht.',
    imageAlt: 'Romaanse dom van Gurk met twee torens en de historische toegangshof in Karinthië.',
    visitTitle: 'Een bezoek aan de dom',
    visitText: 'De dom is nog steeds een actieve parochiekerk en bedevaartsoord. De crypte, bisschopskapel en andere historische ruimten maken deel uit van het bezoek; toegankelijkheid en rondleidingstijden kunnen veranderen. Controleer vóór vertrek de actuele informatie bij het kerkbestuur van de dom.',
    officialLabel: 'Officiële informatie over de dom',
    back: 'Terug naar de gids van Karinthië'
  }
}
function esc(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}
function breadcrumbHtml(lang) {
  return '<nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY.route + '">' + esc(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION.route + '">' + esc(REGION[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + esc(T[lang].name) + '</span></nav>'
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = T[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'TouristAttraction',
      name: 'Dom zu Gurk',
      alternateName: ['Gurk Cathedral', 'Gurker Dom', 'Katedrála v Gurku', 'Duomo di Gurk'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Carinthia, Austria' },
      address: { '@type': 'PostalAddress', streetAddress: 'Domplatz 11', addressLocality: 'Gurk', postalCode: '9342', addressRegion: 'Carinthia', addressCountry: 'AT' },
      geo: { '@type': 'GeoCoordinates', latitude: 46.874681, longitude: 14.293153 },
      description: t.description,
      url: canonical,
      image: PHOTO.src,
      sameAs: [
        'https://gurk.at/dom-zu-gurk/',
        OFFICIAL,
        'https://www.kaernten.at/motorrad/sehenswertes/ausflugsziele-mit-qualitaetszertifikat/dom-zu-gurk/',
        PHOTO.filePage
      ]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + COUNTRY.route },
        { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + REGION.route },
        { '@type': 'ListItem', position: 3, name: t.name, item: canonical }
      ]
    }
  ]
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + esc(t.title) + '</title><meta name="description" content="' + esc(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + esc(t.title) + '"><meta property="og:description" content="' + esc(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + esc(t.imageAlt) + '"><meta property="og:image:width" content="' + PHOTO.width + '"><meta property="og:image:height" content="' + PHOTO.height + '"><meta property="og:image:type" content="image/jpeg">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + esc(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-inner{max-width:1320px;margin:0 auto}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:28px;color:#f2a65a;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 54px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.visit{padding:36px clamp(24px,8vw,130px) 54px;background:#142437;border-top:1px solid #293b4c}.visit-inner{max-width:1180px;margin:0 auto}.visit h2{font:650 clamp(23px,3vw,32px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 12px}.visit p{max-width:850px;color:#b9c6cf;line-height:1.8}.visit-links{display:flex;flex-wrap:wrap;gap:12px;margin-top:20px}.visit-links a{display:inline-flex;align-items:center;min-height:48px;padding:12px 16px;border:1px solid #53697a;border-radius:4px;color:#f1c08d;text-decoration:none;font:600 13px Manrope,sans-serif}.visit-links a:hover{border-color:#f2a65a}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}.visit{padding:32px 24px 42px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.visit-links{flex-direction:column}.visit-links a{justify-content:center}.foot{align-items:flex-start;flex-direction:column}}',
    '</style></head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><div class="hero-inner">' + breadcrumbHtml(lang) + '<div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + esc(t.kicker) + '</p><h1>' + esc(t.name) + '</h1><p class="lead">' + esc(t.lead) + '</p><p class="map-support">' + esc(t.support) + '</p><div class="hero-action"><a class="cta" href="' + esc(mapUrl(lang)) + '">' + esc(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="' + PHOTO.width + '" height="' + PHOTO.height + '" alt="' + esc(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + esc(PHOTO.author) + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + esc(t.storyTitle) + '</h2><p class="story-text">' + esc(t.story) + '</p><div class="fact"><strong>' + esc(t.factLabel) + '</strong> ' + esc(t.fact) + '</div></article></section>',
    '<section class="visit" aria-labelledby="visit-title"><div class="visit-inner"><h2 id="visit-title">' + esc(t.visitTitle) + '</h2><p>' + esc(t.visitText) + '</p><div class="visit-links"><a href="' + OFFICIAL + '" target="_blank" rel="noopener noreferrer">' + esc(t.officialLabel) + ' ↗</a></div></div></section>',
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + REGION.route + '">' + esc(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
