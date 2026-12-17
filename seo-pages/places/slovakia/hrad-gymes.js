const SITE = 'https://europe-explorer.org'
const SLUG = '/places/slovakia/hrad-gymes'
const CENTER = { lat: '48.378611', lon: '18.223611', zoom: '16' }
const COORDINATES = { lat: 48.378611, lon: 18.223611 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Slovensko', de: 'Slowakei', en: 'Slovakia',
  es: 'Eslovaquia', fr: 'Slovaquie', it: 'Slovacchia', nl: 'Slowakije'
}
const REGION = {
  cs: 'Nitrianský kraj', de: 'Region Nitra', en: 'Nitra Region',
  es: 'Región de Nitra', fr: 'Région de Nitra', it: 'Regione di Nitra', nl: 'Regio Nitra'
}
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Zr%C3%BAcanina_hradu_G%C3%BDme%C5%A1_1.jpg/1280px-Zr%C3%BAcanina_hradu_G%C3%BDme%C5%A1_1.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Zrúcanina_hradu_Gýmeš_1.jpg',
  author: 'Mlevicky',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
  width: 1280,
  height: 960
}
const OFFICIAL = 'https://www.jelenec.sk/obec-2/kultura/hrad-gymes/'
const TOURISM = 'https://slovakia.travel/en/the-gymes-castle'
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]))
const LANGS = {
  cs: {
    locale: 'cs_SK', name: 'Hrad Gýmeš',
    title: 'Hrad Gýmeš – gotická zřícenina v pohoří Tribeč | Europe Explorer',
    description: 'Poznejte hrad Gýmeš nad Jelencem: gotickou pevnost Forgáchovců, barokní přestavbu i pověstný lopatový tanec.',
    kicker: 'Dvojhrad na skalním vrcholu Tribeče',
    lead: 'Na vrchu Dúň nad Jelencem se zachovaly zdi hradu, který se z obranné pevnosti proměnil v barokní šlechtické a duchovní sídlo.',
    support: 'Najděte zříceninu na mapě a prohlédněte si její polohu v lesích pohoří Tribeč.',
    cta: 'Prozkoumat hrad na mapě',
    storyTitle: 'Od středověké pevnosti k baroknímu sídlu',
    story: 'Hrad Gýmeš stojí na skalnatém vrcholu Dúň, 514 metrů nad Jelencem. Kamenný hrad vznikl po tatarském vpádu roku 1241; listina krále Bély IV. z roku 1253 už uvádí sídlo Ondreje, syna Ivanky z rodu Hunt-Poznanovců. Ve 13. století přibylo druhé opevněné sídlo a vznikl neobvyklý dvojhrad. Po zásahu Matúše Čáka na počátku 14. století získali panství zpět Forgáchovci, kteří je drželi po staletí. V 18. století proměnili Pavol IV. a Pavol V. rodové sídlo v barokní rezidenci s posvátným okrskem a kostelem sv. Ignáce. Roku 1730 zavedl biskup Pavol „lopatový tanec“: host dostal čtyři symbolické údery lopatou a zapsal se do knihy hostů. Rodina hrad opustila na počátku 19. století; roku 1846 už byl popisován jako zřícenina a v roce 1950 přešel do majetku státu.',
    factLabel: 'Věděli jste?',
    fact: 'V roce 1730 zavedl Pavol Forgách na hradě „lopatový tanec“ – kuriózní uvítací obřad pro nové hosty.',
    imageAlt: 'Zachované kamenné věže a obvodové zdi zříceniny hradu Gýmeš',
    visit: 'Zřícenina je volně přístupná. Pěší výstup z rekreačního střediska Jelenec-Remitáž trvá přibližně hodinu; před cestou ověřte stav turistických tras.',
    visitLabel: 'Informace obce Jelenec',
    back: 'Zpět na průvodce Nitrou'
  },
  de: {
    locale: 'de_SK', name: 'Burg Gýmeš',
    title: 'Burg Gýmeš – mittelalterliche Ruine im Tribeč | Europe Explorer',
    description: 'Entdecken Sie Burg Gýmeš oberhalb von Jelenec: die gotische Festung der Forgách, den barocken Umbau und den Schaufeltanz.',
    kicker: 'Eine Doppelburg auf dem Felsgipfel des Tribeč',
    lead: 'Auf dem Dúň über Jelenec stehen die Mauern einer Burg, die sich von einer mittelalterlichen Festung zum barocken Adelssitz wandelte.',
    support: 'Finden Sie die Ruine auf der Karte und entdecken Sie ihre Lage in den Wäldern des Tribeč-Gebirges.',
    cta: 'Burg auf der Karte entdecken',
    storyTitle: 'Von der mittelalterlichen Festung zum Barockschloss',
    story: 'Die Burg Gýmeš erhebt sich auf dem Gipfel des Dúň, 514 Meter über Jelenec. Eine Urkunde König Bélas IV. von 1253 nennt bereits die Burg des Ondrej, Sohn des Ivanka aus dem Geschlecht Hont-Pázmány; erbaut wurde sie nach dem Mongoleneinfall von 1241. Im 13. Jahrhundert kam ein zweiter befestigter Wohnsitz hinzu – eine Doppelburg. Nach der Machtübernahme durch Matthäus Csák gelangte das Gut zurück an die Forgách, die es jahrhundertelang besaßen. Im 18. Jahrhundert machten Pavol IV. und Pavol V. daraus eine barocke Residenz mit Ignatiuskapelle. Bischof Pavol führte 1730 den „Schaufeltanz“ ein: Gäste erhielten vier symbolische Schläge und trugen sich ins Gästebuch ein. Anfang des 19. Jahrhunderts zog die Familie fort; 1846 galt Gýmeš als Ruine, 1950 ging es in Staatsbesitz über.',
    factLabel: 'Schon gewusst?',
    fact: 'Bischof Pavol Forgách führte 1730 den „Schaufeltanz“ als ungewöhnlichen Begrüßungsbrauch für Burgbesucher ein.',
    imageAlt: 'Erhaltene Steintürme und Ringmauern der Burgruine Gýmeš',
    visit: 'Die Ruine ist frei zugänglich. Der Fußweg vom Erholungsgebiet Jelenec-Remitáž dauert ungefähr eine Stunde; prüfen Sie vor dem Aufbruch die Wegverhältnisse.',
    visitLabel: 'Informationen der Gemeinde Jelenec',
    back: 'Zurück zum Stadtführer Nitra'
  },
  en: {
    locale: 'en_SK', name: 'Gýmeš Castle',
    title: 'Gýmeš Castle – a Gothic ruin in the Tribeč Mountains | Europe Explorer',
    description: 'Discover Gýmeš Castle above Jelenec, the Forgách family stronghold with a Baroque chapter and a curious spade-dance tradition.',
    kicker: 'A double castle on a rocky Tribeč summit',
    lead: 'The ruins on Dúň hill above Jelenec preserve a stronghold that evolved from a medieval fortress into a Baroque aristocratic and religious residence.',
    support: 'Find the castle on the map and explore its setting in the forested Tribeč Mountains.',
    cta: 'Explore the castle on the map',
    storyTitle: 'From medieval fortress to Baroque residence',
    story: 'Gýmeš Castle crowns the summit of Dúň, 514 metres above Jelenec. A charter issued by King Béla IV in 1253 already records a castle belonging to Ondrej, son of Ivanka of the Hont-Pázmány clan; it was built after the Mongol invasion of 1241. A second fortified residence was added in the 13th century, creating an unusual double castle. After Matthew Csák seized the estate, it returned to the Forgách family, who held it for centuries. In the 18th century Pavol IV and Pavol V transformed it into a Baroque residence with a chapel of St Ignatius. Bishop Pavol introduced the “spade dance” in 1730: first-time guests received four symbolic taps before signing the visitors’ book. The family left in the early 19th century; by 1846 Gýmeš was a ruin, and in 1950 it passed into state ownership.',
    factLabel: 'Did you know?',
    fact: 'In 1730 Bishop Pavol Forgách introduced the “spade dance”, a curious welcome ritual for first-time castle guests.',
    imageAlt: 'Surviving stone towers and curtain walls of Gýmeš Castle ruins',
    visit: 'The ruins are freely accessible. The walk from the Jelenec-Remitáž recreation area takes about an hour; check trail conditions before setting out.',
    visitLabel: 'Jelenec municipal information',
    back: 'Back to the Nitra city guide'
  },
  es: {
    locale: 'es_SK', name: 'Castillo de Gýmeš',
    title: 'Castillo de Gýmeš – ruinas góticas en los montes Tribeč | Europe Explorer',
    description: 'Descubre el castillo de Gýmeš sobre Jelenec: fortaleza de los Forgách, transformación barroca y la curiosa danza de la pala.',
    kicker: 'Un doble castillo sobre una cima rocosa del Tribeč',
    lead: 'En la colina Dúň, sobre Jelenec, se conservan las ruinas de una fortaleza medieval transformada más tarde en residencia barroca.',
    support: 'Localiza el castillo en el mapa y descubre su entorno boscoso en los montes Tribeč.',
    cta: 'Explorar el castillo en el mapa',
    storyTitle: 'De fortaleza medieval a residencia barroca',
    story: 'El castillo de Gýmeš corona la cima de Dúň, a 514 metros sobre Jelenec. Un documento del rey Bela IV de 1253 menciona la fortaleza de Ondrej, hijo de Ivanka, de la familia Hont-Pázmány; fue construida tras la invasión mongola de 1241. En el siglo XIII se añadió una segunda residencia fortificada, formando un singular conjunto doble. Tras la toma del dominio por Matúš Čák, volvió a la familia Forgách, que lo conservó durante siglos. En el siglo XVIII, Pavol IV y Pavol V transformaron la residencia en un conjunto barroco con capilla de san Ignacio. En 1730, el obispo Pavol introdujo el «baile de la pala»: los visitantes recibían cuatro golpes simbólicos antes de firmar el libro. La familia se marchó a comienzos del siglo XIX; en 1846 era una ruina y en 1950 pasó a propiedad estatal.',
    factLabel: '¿Sabías que…?',
    fact: 'En 1730, el obispo Pavol Forgách creó el «baile de la pala», una peculiar bienvenida para los visitantes del castillo.',
    imageAlt: 'Torres de piedra y murallas conservadas de las ruinas del castillo de Gýmeš',
    visit: 'Las ruinas son de acceso libre. La caminata desde el área recreativa Jelenec-Remitáž dura aproximadamente una hora; consulta el estado de los senderos antes de salir.',
    visitLabel: 'Información municipal de Jelenec',
    back: 'Volver a la guía de Nitra'
  },
  fr: {
    locale: 'fr_SK', name: 'Château de Gýmeš',
    title: 'Château de Gýmeš – ruines gothiques dans le massif du Tribeč | Europe Explorer',
    description: 'Découvrez le château de Gýmeš au-dessus de Jelenec : forteresse des Forgách, résidence baroque et curieuse danse de la pelle.',
    kicker: 'Un double château sur un sommet rocheux du Tribeč',
    lead: 'Sur la colline de Dúň, au-dessus de Jelenec, les vestiges racontent l’évolution d’une forteresse médiévale en résidence baroque.',
    support: 'Repérez le château sur la carte et découvrez son environnement forestier dans le massif du Tribeč.',
    cta: 'Explorer le château sur la carte',
    storyTitle: 'De la forteresse médiévale à la résidence baroque',
    story: 'Le château de Gýmeš domine le sommet de Dúň, à 514 mètres au-dessus de Jelenec. Un acte du roi Béla IV daté de 1253 mentionne déjà le château d’Ondrej, fils d’Ivanka, de la famille Hont-Pázmány ; sa construction suivit l’invasion mongole de 1241. Au XIIIe siècle, une seconde résidence fortifiée fut ajoutée, formant un ensemble inhabituel à deux châteaux. Après la prise du domaine par Matthieu Csák, il revint aux Forgách, qui le conservèrent des siècles. Au XVIIIe siècle, Pavol IV et Pavol V en firent une résidence baroque avec une chapelle Saint-Ignace. En 1730, l’évêque Pavol introduisit la « danse de la pelle » : les visiteurs recevaient quatre coups symboliques avant de signer le livre d’or. La famille partit au début du XIXe siècle ; ruine dès 1846, le château passa à l’État en 1950.',
    factLabel: 'Le saviez-vous ?',
    fact: 'En 1730, l’évêque Pavol Forgách instaura la « danse de la pelle », un accueil insolite réservé aux nouveaux visiteurs.',
    imageAlt: 'Tours de pierre et courtines conservées des ruines du château de Gýmeš',
    visit: 'Les ruines sont en accès libre. La marche depuis le centre de loisirs de Jelenec-Remitáž dure environ une heure ; vérifiez l’état des sentiers avant le départ.',
    visitLabel: 'Informations de la commune de Jelenec',
    back: 'Retour au guide de Nitra'
  },
  it: {
    locale: 'it_SK', name: 'Castello di Gýmeš',
    title: 'Castello di Gýmeš – rovine gotiche nei monti Tribeč | Europe Explorer',
    description: 'Scopri il castello di Gýmeš sopra Jelenec: fortezza dei Forgách, trasformazione barocca e curiosa danza della pala.',
    kicker: 'Un doppio castello su una cima rocciosa dei Tribeč',
    lead: 'Sulla collina Dúň, sopra Jelenec, le rovine raccontano la storia di una fortezza medievale trasformata in residenza barocca.',
    support: 'Individua il castello sulla mappa e scopri il suo contesto boschivo nei monti Tribeč.',
    cta: 'Esplora il castello sulla mappa',
    storyTitle: 'Da fortezza medievale a residenza barocca',
    story: 'Il castello di Gýmeš domina la cima del monte Dúň, a 514 metri sopra Jelenec. Un documento del re Béla IV del 1253 menziona già la fortezza di Ondrej, figlio di Ivanka della famiglia Hont-Pázmány; fu costruita dopo l’invasione mongola del 1241. Nel XIII secolo fu aggiunta una seconda residenza fortificata, creando un insolito complesso doppio. Dopo la conquista di Matteo Csák, il dominio tornò ai Forgách, che lo conservarono per secoli. Nel Settecento Pavol IV e Pavol V trasformarono la dimora in una residenza barocca con cappella di sant’Ignazio. Nel 1730 il vescovo Pavol introdusse la «danza della pala»: gli ospiti ricevevano quattro colpi simbolici prima di firmare il libro. La famiglia partì all’inizio dell’Ottocento; nel 1846 era una rovina e nel 1950 passò allo Stato.',
    factLabel: 'Lo sapevi?',
    fact: 'Nel 1730 il vescovo Pavol Forgách introdusse la «danza della pala», un insolito rito di benvenuto per gli ospiti.',
    imageAlt: 'Torri in pietra e mura perimetrali conservate delle rovine del castello di Gýmeš',
    visit: 'Le rovine sono liberamente accessibili. La passeggiata dal centro ricreativo Jelenec-Remitáž dura circa un’ora; verifica le condizioni dei sentieri prima della partenza.',
    visitLabel: 'Informazioni del comune di Jelenec',
    back: 'Torna alla guida di Nitra'
  },
  nl: {
    locale: 'nl_SK', name: 'Kasteel Gýmeš',
    title: 'Kasteel Gýmeš – gotische ruïne in het Tribečgebergte | Europe Explorer',
    description: 'Ontdek Kasteel Gýmeš boven Jelenec: de vesting van de familie Forgách, de barokke verbouwing en de bijzondere schoppendans.',
    kicker: 'Een dubbelkasteel op een rotsachtige top van de Tribeč',
    lead: 'Op de Dúň-heuvel boven Jelenec vertellen de overblijfselen het verhaal van een middeleeuwse vesting die een barokke residentie werd.',
    support: 'Vind het kasteel op de kaart en ontdek de bosrijke omgeving in het Tribečgebergte.',
    cta: 'Ontdek het kasteel op de kaart',
    storyTitle: 'Van middeleeuwse vesting tot barokke residentie',
    story: 'Kasteel Gýmeš staat op de top van de Dúň, 514 meter boven Jelenec. Een oorkonde van koning Béla IV uit 1253 noemt de burcht als bezit van Ondrej, zoon van Ivanka uit het geslacht Hont-Pázmány; de bouw volgde op de Mongoolse inval van 1241. In de dertiende eeuw kwam er een tweede versterkte residentie bij, waardoor een dubbelkasteel ontstond. Nadat Matúš Čák het domein innam, keerde het terug naar de familie Forgách, die het eeuwenlang bezat. In de achttiende eeuw maakten Pavol IV en Pavol V er een barokke residentie van met een kapel voor Sint-Ignatius. In 1730 voerde bisschop Pavol de ‘schoppendans’ in: gasten kregen vier symbolische tikken voordat zij het gastenboek tekenden. De familie vertrok begin negentiende eeuw; in 1846 was het een ruïne en in 1950 kwam het in staatshanden.',
    factLabel: 'Wist je dat?',
    fact: 'Bisschop Pavol Forgách voerde in 1730 de ‘schoppendans’ in als bijzondere begroeting voor nieuwe kasteelgasten.',
    imageAlt: 'Overgebleven stenen torens en ringmuren van de ruïne van Kasteel Gýmeš',
    visit: 'De ruïne is vrij toegankelijk. De wandeling vanaf recreatiegebied Jelenec-Remitáž duurt ongeveer een uur; controleer de toestand van de wandelpaden vooraf.',
    visitLabel: 'Informatie van de gemeente Jelenec',
    back: 'Terug naar de stadsgids Nitra'
  }
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({
    view: 'map', country: 'SK', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang
  }).toString()
}

function breadcrumbHtml(lang, currentName) {
  const links = [
    '<a href="/' + lang + '/places/slovakia">' + COUNTRY[lang] + '</a>',
    '<a href="/' + lang + '/places/slovakia/nitra-region">' + REGION[lang] + '</a>',
    '<a href="/' + lang + '/places/slovakia/nitra">Nitra</a>'
  ]
  return '<nav class="breadcrumb" aria-label="Breadcrumb">' + links.join('<span aria-hidden="true">›</span>') +
    '<span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(currentName) + '</span></nav>'
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!Object.hasOwn(LANGS, lang)) return new Response('Not found', { status: 404 })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">'
  ).join('\n')
  const languageLinks = SUPPORTED.map(code =>
    '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
    (code === lang ? ' class="active" aria-current="page"' : '') + '>' + code.toUpperCase() + '</a>'
  ).join('')
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'TouristAttraction',
      name: t.name,
      alternateName: ['Hrad Gýmeš', 'Gýmeš Castle', 'Burg Gýmeš'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Jelenec' },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Jelenec',
        postalCode: '951 73',
        addressRegion: 'Nitriansky kraj',
        addressCountry: 'SK'
      },
      geo: { '@type': 'GeoCoordinates', latitude: COORDINATES.lat, longitude: COORDINATES.lon },
      description: t.description,
      url: canonical,
      image: PHOTO.src,
      sameAs: [OFFICIAL, TOURISM]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/slovakia' },
        { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + '/places/slovakia/nitra-region' },
        { '@type': 'ListItem', position: 3, name: 'Nitra', item: SITE + '/' + lang + '/places/slovakia/nitra' },
        { '@type': 'ListItem', position: 4, name: t.name, item: canonical }
      ]
    }
  ]
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(schema).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:34px clamp(23px,7vw,100px) 48px;background:radial-gradient(ellipse at 78% 30%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-inner{max-width:1320px;margin:0 auto}.breadcrumb{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:0 0 30px;color:#91a2ae;font:11px DM Mono,monospace;letter-spacing:.3px}.breadcrumb a{color:#d7a36d;text-decoration:none}.breadcrumb a:hover,.breadcrumb a:focus-visible{text-decoration:underline}.breadcrumb [aria-current=page]{color:#e9edf0}',
    '.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(340px,.92fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{min-width:0}.kicker{margin:0 0 17px;color:#e5a45f;font:11px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:700 clamp(46px,6vw,78px)/1.04 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{max-width:720px;color:#c3cdd3;font-size:clamp(16px,1.55vw,19px);line-height:1.75;margin:0}.map-support{max-width:650px;color:#aab8c2;font-size:14px;line-height:1.7;margin:17px 0 0}.hero-action{margin-top:22px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:4px;min-width:220px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{margin:0;min-width:0;padding:0;background:#142437;border:1px solid #34495b;border-radius:10px;overflow:hidden}.hero-photo{display:block;width:100%;height:auto;max-width:100%;object-fit:contain}.photo-credit{padding:11px 14px;color:#aab8c2;font-size:11px;line-height:1.6;border-top:1px solid #34495b}.photo-credit a{color:#e5a45f;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
    '.story{padding:54px clamp(23px,7vw,100px) 42px;background:#101c2b}.story article{max-width:920px;margin:0 auto}.story h2{font:700 clamp(24px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 18px}.story p{font-size:16px;line-height:1.9;color:#c3cdd3;margin:0}.visit{max-width:920px;margin:0 auto 54px;padding:18px 20px;border-left:2px solid #e5a45f;background:#142437;color:#c3cdd3;line-height:1.7}.visit a{color:#f2b36e;text-decoration:none}.visit a:hover{text-decoration:underline}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:25px}.hero{padding-top:28px}.photo-wrap{max-width:760px}.story{padding-top:40px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:24px 20px 34px}.breadcrumb{font-size:10px;gap:7px;margin-bottom:24px}.hero-grid{gap:22px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 20px 30px}.story p{font-size:15px;line-height:1.8}.visit{margin:0 20px 40px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style>',
    '</head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main>',
    '<section class="hero"><div class="hero-inner">' + breadcrumbHtml(lang, t.name) + '<div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.name) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="' + PHOTO.width + '" height="' + PHOTO.height + '" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p></article></section>',
    '<aside class="visit"><p>' + escapeHtml(t.visit) + ' <a href="' + OFFICIAL + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(t.visitLabel) + ' ↗</a></p></aside>',
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/slovakia/nitra">' + escapeHtml(t.back) + ' ↗</a></footer>',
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
