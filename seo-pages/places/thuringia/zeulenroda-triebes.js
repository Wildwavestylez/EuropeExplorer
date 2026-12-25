const SITE = 'https://europe-explorer.org'
const SLUG = '/places/thuringia/zeulenroda-triebes'
const CENTER = { lat: '50.6522', lon: '11.9837', zoom: '14' }
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Plzeň – královské město čtyř řek a kolébka plzeňského ležáku | Europe Explorer',
    description: 'Poznejte Plzeň, město založené roku 1295 na soutoku čtyř řek. Objevte katedrálu sv. Bartoloměje, Velkou synagogu i příběh plzeňského ležáku.',
    eyebrow: 'ČESKO · ZÁPADNÍ ČECHY',
    kicker: 'Plzeň – královské město čtyř řek a zrození světového ležáku',
    lead: 'Na soutoku čtyř řek vyrostlo královské město, jehož středověký půdorys, výrazné památky a pivovarský příběh znají daleko za hranicemi Česka.',
    hook: 'Plzeň bývá spojována především s pivem, její příběh je ale mnohem širší. Král Václav II. tu roku 1295 založil nové město na soutoku čtyř řek a na křižovatce obchodních cest, které spojovaly české země s Norimberkem a Řeznem. Pravidelný půdorys historického centra dodnes připomíná promyšlený středověký plán. Nad náměstím Republiky se zvedá věž katedrály sv. Bartoloměje, zatímco nedaleká Velká synagoga vypráví další kapitolu zdejší minulosti. V 19. století pak Plzeň získala světový věhlas díky ležáku, který tu začali vařit roku 1842, a zároveň se proměnila v jedno z významných průmyslových center českých zemí. Plzeň tak není jen místem zrození slavného piva, ale městem s vrstevnatou historií, architekturou a živým charakterem.',
    factLabel: 'Věděli jste?', fact: 'První várka plzeňského ležáku byla uvařena v roce 1842. Právě podle Plzně se později začal po celém světě používat název pilsner.',
    factLabel: 'Věděli jste?', fact: 'První várka plzeňského ležáku byla uvařena v roce 1842. Právě podle Plzně se později začal po celém světě používat název pilsner.',
    support: 'Na mapě Europe Exploreru můžete prozkoumat plzeňské památky, zajímavá zákoutí i další místa v okolí.',
    cta: 'Prozkoumat město', back: 'Zpět na Europe Explorer', tag: 'MAPA OBJEVŮ',
    tagline: 'Místa, příběhy a nečekané objevy',
    imageAlt: 'Katedrála svatého Bartoloměje na náměstí Republiky v Plzni'
  },
  de: {
    locale: 'de_DE',
    title: 'Pilsen – historische Altstadt und Heimat des Pilsner Biers | Europe Explorer',
    description: 'Entdecke Pilsen mit seiner gotischen Altstadt, der eindrucksvollen Großen Synagoge und der Geschichte eines Bieres, das die Brauwelt veränderte. Lerne die 1295 gegründete Königsstadt kennen.',
    eyebrow: 'TSCHECHIEN · WESTBÖHMEN',
    kicker: 'Eine Stadt an vier Flüssen mit weltweiter Geschichte',
    lead: 'Am Zusammenfluss von vier Flüssen entstand eine Königsstadt, deren mittelalterlicher Grundriss, markante Bauwerke und Biergeschichte weit über Tschechien hinaus bekannt sind.',
    hook: 'Pilsen wird oft zuerst mit Bier verbunden, doch die Geschichte der Stadt reicht weit darüber hinaus. König Wenzel II. ließ hier 1295 am Zusammenfluss von vier Flüssen eine neue Stadt an wichtigen Handelswegen nach Nürnberg und Regensburg anlegen. Der regelmäßige Grundriss der Altstadt erzählt noch heute von diesem mittelalterlichen Stadtplan. Über dem Platz der Republik erhebt sich der Turm des gotischen St.-Bartholomäus-Doms; die nahe Große Synagoge bewahrt ein weiteres bedeutendes Kapitel der Stadtgeschichte. Im 19. Jahrhundert wurde Pilsen mit dem 1842 erstmals gebrauten Pilsner Bier weltbekannt und entwickelte sich zugleich zu einem wichtigen Industriestandort Böhmens. So ist Pilsen weit mehr als der Geburtsort eines berühmten Bieres: eine Stadt mit vielschichtiger Geschichte, Architektur und eigenem Charakter.',
    factLabel: 'Wussten Sie schon?', fact: 'Die erste Charge des Pilsner Biers wurde 1842 gebraut. Der Name Pilsner verbreitete sich später von Pilsen aus in der ganzen Welt.',
    factLabel: 'Schon gewusst?', fact: 'Die erste Charge des Pilsner Biers wurde 1842 gebraut. Der Name Pilsner verbreitete sich später von Pilsen aus in der ganzen Welt.',
    support: 'Entdecke auf der Europe-Explorer-Karte Sehenswürdigkeiten, besondere Ecken der Stadt und weitere Orte in der Umgebung.',
    cta: 'Stadt erkunden', back: 'Zurück zu Europe Explorer', tag: 'ENTDECKUNGSKARTE',
    tagline: 'Orte, Geschichten und unerwartete Entdeckungen',
    imageAlt: 'St.-Bartholomäus-Kathedrale am Platz der Republik in Pilsen'
  },
  en: {
    locale: 'en_US',
    title: 'Plzeň (Pilsen) – historic West Bohemian city and home of Pilsner | Europe Explorer',
    description: 'Explore Plzeň, founded in 1295 at the meeting of four rivers. Discover St Bartholomew’s Cathedral, the Great Synagogue and the birthplace of Pilsner lager.',
    eyebrow: 'CZECHIA · WEST BOHEMIA',
    kicker: 'Plzeň (Pilsen) – a royal city of four rivers and the birthplace of Pilsner lager',
    lead: 'At the meeting of four rivers grew a royal city whose medieval plan, striking landmarks and brewing story are known far beyond Czechia.',
    hook: 'Plzeň is often associated above all with beer, but the city’s story reaches much further back. In 1295, King Wenceslas II founded a new royal town here, where four rivers meet and trade routes connected Bohemia with Nuremberg and Regensburg. The regular layout of the historic centre still reflects that carefully planned medieval foundation. Above Republic Square rises the tower of Gothic St Bartholomew’s Cathedral, while the nearby Great Synagogue tells another important chapter of the city’s past. In the 19th century, Plzeň became internationally renowned for the lager first brewed here in 1842 and developed into one of the important industrial centres of the Czech lands. Plzeň is therefore more than the birthplace of a world-famous beer: it is a city shaped by layers of history, striking architecture and a lively character.',
    factLabel: 'Did you know?', fact: 'The first batch of Pilsner lager was brewed in 1842. The name Pilsner later spread from Plzeň around the world.',
    factLabel: 'Did you know?', fact: 'The first batch of Pilsner lager was brewed in 1842. The name Pilsner later spread from Plzeň around the world.',
    support: 'Explore Plzeň’s landmarks, quieter corners and other nearby places on the Europe Explorer map.',
    cta: 'Explore the city', back: 'Back to Europe Explorer', tag: 'DISCOVERY MAP',
    tagline: 'Places, stories and unexpected discoveries',
    imageAlt: 'Cathedral of Saint Bartholomew on Republic Square in Plzeň'
  },
  es: {
    locale: 'es_ES',
    title: 'Plzeň (Pilsen) – historia de Bohemia occidental y origen de la cerveza pilsner | Europe Explorer',
    description: 'Conoce Plzeň, una ciudad de corazón gótico, una sinagoga extraordinaria y una historia cervecera que cambió el mundo. Descubre la ciudad real fundada en 1295 en la confluencia de cuatro ríos.',
    eyebrow: 'CHEQUIA · BOHEMIA OCCIDENTAL',
    kicker: 'Una ciudad de cuatro ríos con una historia universal',
    lead: 'En la confluencia de cuatro ríos nació una ciudad real cuyo trazado medieval, monumentos destacados e historia cervecera son conocidos mucho más allá de Chequia.',
    hook: 'Plzeň suele asociarse ante todo con la cerveza, pero su historia va mucho más allá. En 1295, el rey Wenceslao II fundó aquí una nueva ciudad real, en la confluencia de cuatro ríos y junto a las rutas comerciales que unían Bohemia con Núremberg y Ratisbona. El trazado regular del casco histórico todavía conserva la huella de aquel proyecto medieval. Sobre la plaza de la República se alza la torre de la catedral gótica de San Bartolomé, mientras que la cercana Gran Sinagoga cuenta otro capítulo de la historia local. En el siglo XIX, Plzeň alcanzó fama mundial gracias a la cerveza pilsner elaborada aquí por primera vez en 1842 y se convirtió también en un importante centro industrial de las tierras checas. No es solo la cuna de una cerveza célebre, sino una ciudad de historia, arquitectura y personalidad propias.',
    factLabel: '¿Sabías que…?', fact: 'La primera cerveza pilsner se elaboró en 1842. Más tarde, el nombre pilsner se difundió desde Plzeň por todo el mundo.',
    factLabel: '¿Sabías que…?', fact: 'La primera cerveza pilsner se elaboró en 1842. Más tarde, el nombre pilsner se difundió desde Plzeň por todo el mundo.',
    support: 'Explora en el mapa de Europe Explorer los monumentos de Plzeň, sus rincones especiales y otros lugares cercanos.',
    cta: 'Explorar la ciudad', back: 'Volver a Europe Explorer', tag: 'MAPA DE DESCUBRIMIENTOS',
    tagline: 'Lugares, historias y descubrimientos inesperados',
    imageAlt: 'Catedral de San Bartolomé en la plaza de la República de Plzeň'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Plzeň (Pilsen) – patrimoine de Bohême occidentale et berceau de la pils | Europe Explorer',
    description: 'Explorez Plzeň, fondée en 1295 au confluent de quatre rivières. Découvrez la cathédrale Saint-Barthélemy, la Grande Synagogue et l’histoire de la bière pils.',
    eyebrow: 'TCHÉQUIE · BOHÊME DE L’OUEST',
    kicker: 'Plzeň – cité royale de quatre rivières et berceau de la bière pils',
    lead: 'Au confluent de quatre rivières s’est développée une cité royale dont le plan médiéval, les monuments remarquables et l’histoire brassicole dépassent largement les frontières tchèques.',
    hook: 'Plzeň est souvent associée avant tout à la bière, mais son histoire est bien plus vaste. En 1295, le roi Venceslas II y fonda une nouvelle ville royale, au confluent de quatre rivières et au croisement des routes commerciales reliant la Bohême à Nuremberg et à Ratisbonne. Le plan régulier du centre historique témoigne encore de cette fondation médiévale soigneusement pensée. Au-dessus de la place de la République s’élève la tour de la cathédrale gothique Saint-Barthélemy, tandis que la Grande Synagogue toute proche raconte un autre chapitre important de l’histoire locale. Au XIXe siècle, Plzeň acquit une renommée internationale grâce à la bière blonde brassée ici pour la première fois en 1842 et devint également l’un des grands centres industriels des pays tchèques. Plzeň ne se résume donc pas à la naissance d’une bière célèbre : c’est une ville à l’histoire stratifiée, à l’architecture remarquable et au caractère vivant.',
    factLabel: 'Le saviez-vous ?', fact: 'La première bière pils a été brassée en 1842. Le nom pils s’est ensuite répandu dans le monde entier depuis Plzeň.',
    factLabel: 'Le saviez-vous ?', fact: 'La première bière pils a été brassée en 1842. Le nom pils s’est ensuite répandu dans le monde entier depuis Plzeň.',
    support: 'Explorez sur la carte Europe Explorer les monuments de Plzeň, ses recoins singuliers et d’autres lieux des environs.',
    cta: 'Explorer la ville', back: 'Retour à Europe Explorer', tag: 'CARTE DES DÉCOUVERTES',
    tagline: 'Lieux, histoires et découvertes inattendues',
    imageAlt: 'Cathédrale Saint-Barthélemy sur la place de la République à Plzeň'
  },
  it: {
    locale: 'it_IT',
    title: 'Plzeň (Pilsen) – storia della Boemia occidentale e patria della birra pils | Europe Explorer',
    description: 'Scopri Plzeň, con il suo cuore gotico, la straordinaria Grande Sinagoga e una storia birraria che ha cambiato il mondo. Esplora la città reale fondata nel 1295 alla confluenza di quattro fiumi.',
    eyebrow: 'CECHIA · BOEMIA OCCIDENTALE',
    kicker: 'Una città di quattro fiumi dalla storia famosa nel mondo',
    lead: 'Alla confluenza di quattro fiumi nacque una città reale, nota ben oltre i confini cechi per il suo impianto medievale, i monumenti e la storia della birra.',
    hook: 'Plzeň è spesso associata soprattutto alla birra, ma la sua storia va ben oltre. Nel 1295 il re Venceslao II fondò qui una nuova città reale, alla confluenza di quattro fiumi e lungo le vie commerciali che collegavano la Boemia a Norimberga e Ratisbona. La pianta regolare del centro storico conserva ancora il segno di quel progetto medievale. Sopra piazza della Repubblica si innalza la torre della cattedrale gotica di San Bartolomeo, mentre la vicina Grande Sinagoga racconta un altro capitolo della storia cittadina. Nell’Ottocento Plzeň conquistò fama mondiale grazie alla birra pils prodotta qui dal 1842 e divenne anche uno dei principali centri industriali delle terre ceche. Non è soltanto la culla di una birra celebre, ma una città dalla storia stratificata, dall’architettura ricca e dal carattere vivace.',
    factLabel: 'Lo sapevi?', fact: 'La prima birra pilsner fu prodotta nel 1842. In seguito il nome pilsner si diffuse da Plzeň in tutto il mondo.',
    factLabel: 'Lo sapevi?', fact: 'La prima birra pilsner fu prodotta nel 1842. In seguito il nome pilsner si diffuse da Plzeň in tutto il mondo.',
    support: 'Esplora sulla mappa di Europe Explorer i monumenti di Plzeň, gli angoli meno noti e altri luoghi nei dintorni.',
    cta: 'Esplora la città', back: 'Torna a Europe Explorer', tag: 'MAPPA DELLE SCOPERTE',
    tagline: 'Luoghi, storie e scoperte inaspettate',
    imageAlt: 'Cattedrale di San Bartolomeo in piazza della Repubblica a Plzeň'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Plzeň (Pilsen) – historische stad in West-Bohemen en bakermat van pils | Europe Explorer',
    description: 'Ontdek Plzeň, in 1295 gesticht aan de samenvloeiing van vier rivieren. Bekijk de Sint-Bartholomeüskathedraal, de Grote Synagoge en de bakermat van pilsbier.',
    eyebrow: 'TSJECHIË · WEST-BOHEMEN',
    kicker: 'Plzeň – koningsstad aan vier rivieren en bakermat van pils',
    lead: 'Aan de samenvloeiing van vier rivieren ontstond een koningsstad die ver buiten Tsjechië bekendstaat om haar middeleeuwse stadsplan, markante monumenten en biergeschiedenis.',
    hook: 'Plzeň wordt vaak vooral met bier geassocieerd, maar de geschiedenis van de stad reikt veel verder. In 1295 stichtte koning Wenceslaus II hier een nieuwe koningsstad, waar vier rivieren samenkomen en handelsroutes Bohemen verbonden met Neurenberg en Regensburg. De regelmatige plattegrond van het historische centrum herinnert nog altijd aan dit zorgvuldig ontworpen middeleeuwse stadsplan. Boven het Plein van de Republiek verheft zich de toren van de gotische Sint-Bartholomeüskathedraal, terwijl de nabijgelegen Grote Synagoge een ander belangrijk hoofdstuk uit de stadsgeschiedenis vertelt. In de 19e eeuw verwierf Plzeň internationale bekendheid door het pilsbier dat hier in 1842 voor het eerst werd gebrouwen. Tegelijk groeide de stad uit tot een belangrijk industrieel centrum van de Tsjechische landen. Plzeň is dus veel meer dan de geboorteplaats van een beroemd bier: het is een stad met een gelaagde geschiedenis, bijzondere architectuur en een levendig karakter.',
    factLabel: 'Wist je dat?', fact: 'De eerste pilsner werd in 1842 gebrouwen. De naam pilsner verspreidde zich later vanuit Plzeň over de hele wereld.',
    factLabel: 'Wist je dat?', fact: 'De eerste pilsner werd in 1842 gebrouwen. De naam pilsner verspreidde zich later vanuit Plzeň over de hele wereld.',
    support: 'Ontdek op de kaart van Europe Explorer de bezienswaardigheden van Plzeň, bijzondere hoekjes en andere plekken in de omgeving.',
    cta: 'Verken de stad', back: 'Terug naar Europe Explorer', tag: 'ONTDEKKINGSKAART',
    tagline: 'Plekken, verhalen en onverwachte ontdekkingen',
    imageAlt: 'Sint-Bartholomeüskathedraal aan het Plein van de Republiek in Plzeň'
  }
}
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Katedr%C3%A1la_sv._Bartolom%C4%9Bje%2C_Plze%C5%88.jpg/960px-Katedr%C3%A1la_sv._Bartolom%C4%9Bje%2C_Plze%C5%88.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Katedr%C3%A1la_sv._Bartolom%C4%9Bje,_Plze%C5%88.jpg',
  author: 'Ondřej Žváček',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}

const SUPPORTED = Object.keys(LANGS)

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'DE', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = SUPPORTED.includes(String(params.lang || '').toLowerCase()) ? String(params.lang).toLowerCase() : null
  if (!lang) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const eyebrowParts = t.eyebrow.split(' · ')
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Zeulenroda-Triebes', containedInPlace: { '@type': 'AdministrativeArea', name: 'Thuringia' }, description: t.description, url: canonical },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: eyebrowParts[0], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: eyebrowParts[1], item: SITE + '/' + lang + '/places/czechia/west-bohemia' },
        { '@type': 'ListItem', position: 3, name: 'Plzeň', item: canonical }
      ]
    }
  ]
  const relatedHtml = ''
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
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><div class="crumb"><nav class="eyebrow" aria-label="Breadcrumb"><a href="/${lang}/places/germany">${lang === 'de' ? 'Deutschland' : 'Germany'}</a> · <a href="/${lang}/places/germany/thueringen">${lang === 'de' ? 'Thüringen' : 'Thuringia'}</a> · Zeulenroda-Triebes</nav></div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Zeulenroda-Triebes</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="960" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.kicker)}</h2><p>${escapeHtml(t.hook)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${relatedHtml}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
