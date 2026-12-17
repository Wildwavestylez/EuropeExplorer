const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/seegrotte-hinterbruehl'
const CENTER = { lat: '48.086190', lon: '16.257220', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = { cs: 'Rakousko', de: 'Österreich', en: 'Austria', es: 'Austria', fr: 'Autriche', it: 'Austria', nl: 'Oostenrijk' }
const REGION = { cs: 'Dolní Rakousko', de: 'Niederösterreich', en: 'Lower Austria', es: 'Baja Austria', fr: 'Basse-Autriche', it: 'Bassa Austria', nl: 'Neder-Oostenrijk' }
const REGION_PATH = '/places/austria/lower-austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Seegrotte_Austria_06.JPG/1280px-Seegrotte_Austria_06.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Seegrotte_Austria_06.JPG",
  "author": "Petr Vilgus",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
  "width": 1280,
  "height": 854
}
const T = {
  "cs": {
    "locale": "cs_AT",
    "name": "Seegrotte Hinterbrühl",
    "title": "Seegrotte Hinterbrühl – podzemní jezero v bývalém dole | Europe Explorer",
    "description": "Objevte Seegrotte Hinterbrühl: zatopený sádrovcový důl, technickou památku a podzemní jezero s plavbou lodí.",
    "kicker": "Podzemní jezero v bývalém sádrovcovém dole",
    "lead": "Pod kopci u Hinterbrühlu se ukrývá svět štol a komor, které kdysi sloužily těžbě sádrovce. Po zatopení dolu v roce 1912 zde vzniklo rozsáhlé podzemní jezero, po němž dnes návštěvníci plují lodí.",
    "support": "Najděte vstup do Seegrotte na mapě Europe Exploreru a objevte technickou památku nedaleko Vídně.",
    "cta": "Najít Seegrotte na mapě",
    "storyTitle": "Důl, který proměnila voda",
    "story": "V podzemí Wagnerkogelu se od roku 1848 těžila sádra. Důl tvořily chodby a komory v několika úrovních, dokud v roce 1912 při odstřelu nepronikla do nejnižší části voda z pramene. Příval zaplavil důlní prostory a těžba skončila. Podzemní jezero leží přibližně šedesát metrů pod povrchem a podle dolnorakouského muzejního katalogu zabírá asi 6 200 metrů čtverečních. Část areálu se roku 1932 otevřela jako turistický důl. Za druhé světové války byly štoly využity pro skrytou výrobu letadel. Dnešní návštěva proto nevede přírodní jeskyní, ale technickou památkou, v níž se prolíná historie hornictví a průmyslu. Průvodce vede starými chodbami až k jezeru, po jehož hladině pokračují návštěvníci lodí. V podzemí se celoročně drží teplota kolem devíti stupňů, takže se hodí teplé oblečení i v létě.",
    "factLabel": "Věděli jste?",
    "fact": "Podzemní jezero leží přibližně 60 metrů pod povrchem a má rozlohu asi 6 200 m².",
    "imageAlt": "Loď na podzemním jezeře v zatopeném dole Seegrotte Hinterbrühl",
    "back": "Zpět do Dolního Rakouska",
    "visitTitle": "Naplánujte si návštěvu",
    "visitText": "Seegrotte je přístupná pouze s průvodcem. Prohlídka zahrnuje staré důlní chodby a plavbu po podzemním jezeře; v podzemí je celoročně přibližně 9 °C. Aktuální termíny a podmínky ověřte před cestou na oficiálním webu.",
    "officialLabel": "Oficiální web Seegrotte",
    "municipalLabel": "Informace muzejního katalogu Dolního Rakouska"
  },
  "de": {
    "locale": "de_AT",
    "name": "Seegrotte Hinterbrühl",
    "title": "Seegrotte Hinterbrühl – unterirdischer See im ehemaligen Gipsbergwerk | Europe Explorer",
    "description": "Entdecken Sie die Seegrotte Hinterbrühl: ein geflutetes Gipsbergwerk, technisches Denkmal und unterirdischer See mit Bootsfahrt.",
    "kicker": "Ein unterirdischer See im ehemaligen Gipsbergwerk",
    "lead": "Unter den Hügeln bei Hinterbrühl verbirgt sich ein Netz aus Stollen und Kammern eines ehemaligen Gipsbergwerks. Nachdem 1912 Wasser eindrang, entstand hier ein großer unterirdischer See, den Besucher heute mit dem Boot erkunden.",
    "support": "Finden Sie den Eingang der Seegrotte auf der Europe-Explorer-Karte und entdecken Sie ein technisches Denkmal nahe Wien.",
    "cta": "Seegrotte auf der Karte finden",
    "storyTitle": "Ein Bergwerk, das das Wasser verwandelte",
    "story": "Im Wagnerkogel wurde ab 1848 Gips abgebaut. Das Bergwerk bestand aus mehreren Sohlen, bis 1912 bei einer Sprengung Wasser aus einer Quelle in den tiefsten Bereich eindrang. Die Grube wurde überflutet und der Abbau eingestellt. Der unterirdische See liegt rund sechzig Meter tief und umfasst laut dem Museumskatalog Niederösterreichs etwa 6.200 Quadratmeter. 1932 öffnete ein Teil der Anlage als Schaubergwerk. Während des Zweiten Weltkriegs dienten die Stollen einer getarnten Flugzeugproduktion. Heute ist die Seegrotte keine Naturhöhle, sondern ein technisches Denkmal und Zeugnis von Bergbau und Industrie. Führungen führen durch alte Gänge bis zum See, den Besucher mit dem Boot erkunden. Unter Tage herrschen ganzjährig etwa neun Grad. Eine warme Jacke ist daher auch im Sommer sinnvoll.",
    "factLabel": "Schon gewusst?",
    "fact": "Der unterirdische See liegt rund 60 Meter tief und umfasst etwa 6.200 Quadratmeter.",
    "imageAlt": "Boot auf dem unterirdischen See im gefluteten Bergwerk Seegrotte Hinterbrühl",
    "back": "Zurück nach Niederösterreich",
    "visitTitle": "Ihren Besuch planen",
    "visitText": "Die Seegrotte kann nur im Rahmen einer Führung besichtigt werden. Der Rundgang führt durch alte Bergwerksstollen und umfasst eine Bootsfahrt auf dem unterirdischen See. Unter Tage herrschen ganzjährig etwa 9 °C. Aktuelle Termine und Bedingungen finden Sie auf der offiziellen Website.",
    "officialLabel": "Offizielle Seegrotte-Website",
    "municipalLabel": "Museumsmanagement Niederösterreich"
  },
  "en": {
    "locale": "en_AT",
    "name": "Seegrotte Hinterbrühl",
    "title": "Seegrotte Hinterbrühl – an underground lake in a former gypsum mine | Europe Explorer",
    "description": "Explore Seegrotte Hinterbrühl, a flooded gypsum mine, technical monument and underground lake visited by boat.",
    "kicker": "An underground lake in a former gypsum mine",
    "lead": "Beneath the hills near Hinterbrühl lies a network of galleries and chambers once used to mine gypsum. After water flooded the mine in 1912, a vast underground lake formed here, and visitors can now explore it by boat.",
    "support": "Find the entrance to Seegrotte on the Europe Explorer map and discover a remarkable industrial heritage site near Vienna.",
    "cta": "Find Seegrotte on the map",
    "storyTitle": "A mine transformed by water",
    "story": "Gypsum was mined inside the Wagnerkogel from 1848. The mine had several levels until water from a spring broke into its deepest workings during blasting in 1912. The galleries flooded and mining ended. The underground lake lies sixty metres below ground and covers around 6,200 square metres, according to the Lower Austrian museum catalogue. Part of the complex opened as a show mine in 1932. During the Second World War, the tunnels were used for concealed aircraft production. Seegrotte is now a technical monument, not a natural cave, preserving a layered mining and industrial history. Guided tours pass through the old galleries to the lake, which visitors explore by boat. The temperature stays close to nine degrees Celsius throughout the year, so warm clothing is useful even in summer.",
    "factLabel": "Did you know?",
    "fact": "The underground lake lies about 60 metres below ground and covers approximately 6,200 square metres.",
    "imageAlt": "Boat on the underground lake inside the flooded Seegrotte Hinterbrühl mine",
    "back": "Back to Lower Austria",
    "visitTitle": "Plan your visit",
    "visitText": "Seegrotte can only be visited on a guided tour. The route passes through historic mine galleries and includes a boat ride on the underground lake. Temperatures remain close to 9°C all year, so bring warm clothing. Check current tour information on the official website before travelling.",
    "officialLabel": "Official Seegrotte website",
    "municipalLabel": "Lower Austrian museum catalogue"
  },
  "es": {
    "locale": "es_AT",
    "name": "Seegrotte Hinterbrühl",
    "title": "Seegrotte Hinterbrühl – lago subterráneo en una antigua mina | Europe Explorer",
    "description": "Descubre Seegrotte Hinterbrühl, una antigua mina de yeso inundada, monumento técnico y lago subterráneo navegable.",
    "kicker": "Un lago subterráneo en una antigua mina de yeso",
    "lead": "Bajo las colinas próximas a Hinterbrühl se esconde una red de galerías y cámaras de una antigua mina de yeso. Tras la inundación de 1912 se formó aquí un gran lago subterráneo que hoy se puede recorrer en barca.",
    "support": "Localiza la entrada de Seegrotte en el mapa de Europe Explorer y descubre este patrimonio industrial cerca de Viena.",
    "cta": "Encontrar Seegrotte en el mapa",
    "storyTitle": "Una mina transformada por el agua",
    "story": "La extracción de yeso comenzó en el Wagnerkogel en 1848. En 1912, durante una voladura, el agua de un manantial irrumpió en las galerías más profundas. La mina quedó inundada y la extracción terminó. El lago subterráneo está a unos sesenta metros de profundidad y ocupa unos 6.200 metros cuadrados. Una parte del complejo abrió como mina visitable en 1932. Durante la Segunda Guerra Mundial, los túneles se utilizaron para una producción de aviones secreta. Hoy Seegrotte es un monumento técnico, no una cueva natural, y conserva la historia minera e industrial. Las visitas guiadas recorren las antiguas galerías hasta el lago, que se explora en barca. La temperatura se mantiene cerca de los nueve grados durante todo el año, por lo que conviene llevar ropa de abrigo incluso en verano.",
    "factLabel": "¿Sabías que…?",
    "fact": "El lago subterráneo está a unos 60 metros de profundidad y ocupa aproximadamente 6.200 metros cuadrados.",
    "imageAlt": "Barca sobre el lago subterráneo de la mina inundada Seegrotte Hinterbrühl",
    "back": "Volver a Baja Austria",
    "visitTitle": "Planifica tu visita",
    "visitText": "Seegrotte solo puede visitarse con guía. El recorrido atraviesa antiguas galerías mineras e incluye un paseo en barca por el lago subterráneo. La temperatura se mantiene cerca de los 9 °C durante todo el año. Consulta la información actualizada de las visitas en la web oficial antes de viajar.",
    "officialLabel": "Web oficial de Seegrotte",
    "municipalLabel": "Catálogo de museos de Baja Austria"
  },
  "fr": {
    "locale": "fr_AT",
    "name": "Seegrotte Hinterbrühl",
    "title": "Seegrotte Hinterbrühl – lac souterrain dans une ancienne mine | Europe Explorer",
    "description": "Découvrez la Seegrotte Hinterbrühl, ancienne mine de gypse inondée, monument technique et lac souterrain parcouru en bateau.",
    "kicker": "Un lac souterrain dans une ancienne mine de gypse",
    "lead": "Sous les collines près de Hinterbrühl se cache un réseau de galeries et de salles autrefois consacrées à l’extraction du gypse. Après l’inondation de 1912, un vaste lac souterrain s’est formé et se découvre aujourd’hui en bateau.",
    "support": "Repérez l’entrée de la Seegrotte sur la carte Europe Explorer et découvrez ce patrimoine industriel près de Vienne.",
    "cta": "Localiser la Seegrotte sur la carte",
    "storyTitle": "Une mine transformée par l’eau",
    "story": "Le gypse était extrait dans le Wagnerkogel dès 1848. En 1912, lors d’un tir de mine, une source envahit les galeries les plus profondes. L’exploitation fut inondée et l’extraction prit fin. Le lac souterrain se trouve à soixante mètres sous la surface et couvre 6 200 mètres carrés, selon le catalogue régional. Une partie du site ouvrit comme mine touristique en 1932. Pendant la Seconde Guerre mondiale, les galeries servirent à une production aéronautique dissimulée. La Seegrotte est aujourd’hui un monument technique, et non une grotte naturelle, témoin de l’histoire minière et industrielle. Les visites guidées suivent les anciens couloirs jusqu’au lac, que l’on découvre en bateau. La température reste proche de neuf degrés toute l’année. Un vêtement chaud est donc conseillé, même en été.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le lac souterrain se trouve à environ 60 mètres de profondeur et couvre quelque 6 200 mètres carrés.",
    "imageAlt": "Bateau sur le lac souterrain de l’ancienne mine inondée Seegrotte Hinterbrühl",
    "back": "Retour en Basse-Autriche",
    "visitTitle": "Préparer votre visite",
    "visitText": "La Seegrotte se visite uniquement avec un guide. Le parcours traverse les anciennes galeries minières et comprend une promenade en bateau sur le lac souterrain. La température reste proche de 9 °C toute l’année. Consultez les informations officielles sur les visites avant votre déplacement.",
    "officialLabel": "Site officiel de la Seegrotte",
    "municipalLabel": "Catalogue des musées de Basse-Autriche"
  },
  "it": {
    "locale": "it_AT",
    "name": "Seegrotte Hinterbrühl",
    "title": "Seegrotte Hinterbrühl – lago sotterraneo in una miniera di gesso | Europe Explorer",
    "description": "Scopri Seegrotte Hinterbrühl, una miniera di gesso allagata, monumento tecnico e lago sotterraneo da esplorare in barca.",
    "kicker": "Un lago sotterraneo in una miniera di gesso",
    "lead": "Sotto le colline vicino a Hinterbrühl si nasconde una rete di gallerie e sale un tempo utilizzate per estrarre il gesso. Dopo l’allagamento del 1912 si è formato un grande lago sotterraneo, oggi visitabile anche in barca.",
    "support": "Trova l’ingresso della Seegrotte sulla mappa di Europe Explorer e scopri un patrimonio industriale vicino a Vienna.",
    "cta": "Trova la Seegrotte sulla mappa",
    "storyTitle": "Una miniera trasformata dall’acqua",
    "story": "Nel Wagnerkogel l’estrazione del gesso iniziò nel 1848. Nel 1912, durante una brillatura, l’acqua di una sorgente irruppe nelle gallerie più profonde. La miniera si allagò e l’attività estrattiva terminò. Il lago sotterraneo si trova a circa sessanta metri sotto la superficie e copre circa 6.200 metri quadrati. Una parte del complesso aprì ai visitatori nel 1932. Durante la Seconda guerra mondiale, le gallerie furono usate per una produzione aeronautica segreta. Oggi la Seegrotte è un monumento tecnico, non una grotta naturale, e racconta la storia mineraria e industriale del luogo. Le visite guidate attraversano gli antichi cunicoli fino al lago, che si esplora in barca. La temperatura resta intorno ai nove gradi tutto l’anno. Anche in estate è consigliabile portare abiti caldi.",
    "factLabel": "Lo sapevi?",
    "fact": "Il lago sotterraneo si trova a circa 60 metri di profondità e copre circa 6.200 metri quadrati.",
    "imageAlt": "Barca sul lago sotterraneo della miniera allagata Seegrotte Hinterbrühl",
    "back": "Torna alla Bassa Austria",
    "visitTitle": "Organizza la visita",
    "visitText": "La Seegrotte è visitabile soltanto con una guida. Il percorso attraversa le antiche gallerie minerarie e comprende un giro in barca sul lago sotterraneo. La temperatura resta intorno ai 9 °C tutto l’anno. Prima di partire, verifica sul sito ufficiale le informazioni aggiornate sulle visite.",
    "officialLabel": "Sito ufficiale della Seegrotte",
    "municipalLabel": "Catalogo dei musei della Bassa Austria"
  },
  "nl": {
    "locale": "nl_AT",
    "name": "Seegrotte Hinterbrühl",
    "title": "Seegrotte Hinterbrühl – ondergronds meer in een voormalige gipsmijn | Europe Explorer",
    "description": "Ontdek Seegrotte Hinterbrühl: een overstroomde gipsmijn, technisch monument en ondergronds meer dat per boot wordt bezocht.",
    "kicker": "Een ondergronds meer in een voormalige gipsmijn",
    "lead": "Onder de heuvels bij Hinterbrühl ligt een netwerk van gangen en kamers waar vroeger gips werd gewonnen. Nadat de mijn in 1912 onder water liep, ontstond hier een groot ondergronds meer dat bezoekers nu per boot kunnen verkennen.",
    "support": "Vind de ingang van Seegrotte op de kaart van Europe Explorer en ontdek dit industriële erfgoed nabij Wenen.",
    "cta": "Vind Seegrotte op de kaart",
    "storyTitle": "Een mijn veranderd door water",
    "story": "In de Wagnerkogel werd vanaf 1848 gips gewonnen. In 1912 stroomde tijdens een ontploffing water uit een bron de diepste gangen binnen. De mijn liep onder en de winning stopte. Het ondergrondse meer ligt ongeveer zestig meter diep en beslaat volgens de museumcatalogus van Neder-Oostenrijk circa 6.200 vierkante meter. Een deel van het complex werd in 1932 als bezoekersmijn geopend. Tijdens de Tweede Wereldoorlog werden de gangen gebruikt voor verborgen vliegtuigproductie. Seegrotte is nu geen natuurlijke grot, maar een technisch monument dat het mijnbouw- en industrie-verleden bewaart. Rondleidingen volgen de oude gangen tot aan het meer, dat bezoekers per boot verkennen. Onder de grond blijft het het hele jaar ongeveer negen graden. Warme kleding is daarom ook in de zomer verstandig.",
    "factLabel": "Wist je dat?",
    "fact": "Het ondergrondse meer ligt ongeveer 60 meter diep en heeft een oppervlakte van circa 6.200 vierkante meter.",
    "imageAlt": "Boot op het ondergrondse meer in de overstroomde mijn Seegrotte Hinterbrühl",
    "back": "Terug naar Neder-Oostenrijk",
    "visitTitle": "Plan je bezoek",
    "visitText": "Seegrotte is alleen toegankelijk tijdens een rondleiding. De route voert door historische mijngangen en omvat een boottocht over het ondergrondse meer. Onder de grond blijft het het hele jaar ongeveer 9 °C. Controleer vóór vertrek de actuele bezoekinformatie op de officiële website.",
    "officialLabel": "Officiële website van Seegrotte",
    "municipalLabel": "Musea-catalogus Neder-Oostenrijk"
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
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: t.name, alternateName: ['Seegrotte', 'Schaubergwerk Seegrotte', 'Seegrotte Hinterbrühl show mine'], containedInPlace: { '@type': 'Place', name: 'Hinterbrühl', containedInPlace: { '@type': 'AdministrativeArea', name: 'Lower Austria, Austria' } }, geo: { '@type': 'GeoCoordinates', latitude: 48.086190, longitude: 16.257220 }, description: t.description, url: canonical, image: PHOTO.src },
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
    '<section class="visit" aria-labelledby="visit-title"><div class="visit-inner"><h2 id="visit-title">' + esc(t.visitTitle) + '</h2><p>' + esc(t.visitText) + '</p><div class="visit-links"><a href="https://www.seegrotte.at/" target="_blank" rel="noopener noreferrer">' + esc(t.officialLabel) + ' ↗</a><a href="https://www.noemuseen.at/museum/detail/schaubergwerk-seegrotte-hinterbruehl/" target="_blank" rel="noopener noreferrer">' + esc(t.municipalLabel) + ' ↗</a></div></div></section>',
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + REGION_PATH + '">' + esc(t.back) + ' ↗</a></footer></div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
