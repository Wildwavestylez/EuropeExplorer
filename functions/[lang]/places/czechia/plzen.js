import { westBohemiaBreadcrumb, westBohemiaRelated } from '../../../_lib/west-bohemia-navigation.js'
const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/plzen'
const CENTER = { lat: '49.7475', lon: '13.3776', zoom: '16' }
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Plzeň – královské město čtyř řek a kolébka plzeňského ležáku | Europe Explorer',
    description: 'Poznejte Plzeň, město založené roku 1295 na soutoku čtyř řek. Objevte katedrálu sv. Bartoloměje, Velkou synagogu i příběh plzeňského ležáku.',
    eyebrow: 'ČESKO · ZÁPADNÍ ČECHY',
    kicker: 'Plzeň – královské město čtyř řek a zrození světového ležáku',
    lead: 'Na soutoku čtyř řek vyrostlo královské město, jehož středověký půdorys, výrazné památky a pivovarský příběh znají daleko za hranicemi Česka.',
    hook: 'Plzeň bývá spojována především s pivem, její příběh je ale mnohem širší. Král Václav II. tu roku 1295 založil nové město na soutoku čtyř řek a na křižovatce obchodních cest, které spojovaly české země s Norimberkem a Řeznem. Pravidelný půdorys historického centra dodnes připomíná promyšlený středověký plán. Nad náměstím Republiky se zvedá věž katedrály sv. Bartoloměje, zatímco nedaleká Velká synagoga vypráví další kapitolu zdejší minulosti. V 19. století pak Plzeň získala světový věhlas díky ležáku, který tu začali vařit roku 1842, a zároveň se proměnila v jedno z významných průmyslových center českých zemí. Plzeň tak není jen místem zrození slavného piva, ale městem s vrstevnatou historií, architekturou a živým charakterem.',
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
    support: 'Ontdek op de kaart van Europe Explorer de bezienswaardigheden van Plzeň, bijzondere hoekjes en andere plekken in de omgeving.',
    cta: 'Verken de stad', back: 'Terug naar Europe Explorer', tag: 'ONTDEKKINGSKAART',
    tagline: 'Plekken, verhalen en onverwachte ontdekkingen',
    imageAlt: 'Sint-Bartholomeüskathedraal aan het Plein van de Republiek in Plzeň'
  }
}
const DISCOVERY = {
  cs: { heading: 'Objevte také v okolí', intro: 'Plzeň je skvělým výchozím bodem pro poznávání západních Čech i dalších výrazných míst české historie. Vydejte se za lázeňskou architekturou, středověkými městy nebo významnými památkami.', distance: 'vzdušnou čarou' },
  de: { heading: 'Entdecken Sie auch die Umgebung', intro: 'Pilsen ist ein idealer Ausgangspunkt, um Westböhmen und weitere geschichtsträchtige Orte Tschechiens kennenzulernen. Entdecken Sie traditionsreiche Kurorte, mittelalterliche Städte und bedeutende Kulturdenkmäler.', distance: 'Luftlinie' },
  en: { heading: 'Discover more nearby', intro: 'Plzeň makes an excellent starting point for exploring West Bohemia and other places that have shaped Czech history. Continue to elegant spa towns, medieval centres and landmarks of national importance.', distance: 'straight-line distance' },
  es: { heading: 'Descubre también los alrededores', intro: 'Plzeň es un excelente punto de partida para conocer Bohemia occidental y otros lugares esenciales de la historia checa. Continúa hacia ciudades balneario, centros medievales y monumentos destacados.', distance: 'en línea recta' },
  fr: { heading: 'À découvrir aussi dans les environs', intro: 'Plzeň constitue un excellent point de départ pour explorer la Bohême occidentale et d’autres lieux marquants de l’histoire tchèque. Poursuivez vers des villes thermales, des centres médiévaux et des monuments remarquables.', distance: 'à vol d’oiseau' },
  it: { heading: 'Scopri anche i dintorni', intro: 'Plzeň è un ottimo punto di partenza per esplorare la Boemia occidentale e altri luoghi importanti della storia ceca. Prosegui verso città termali, centri medievali e monumenti di grande valore.', distance: 'in linea d’aria' },
  nl: { heading: 'Ontdek ook de omgeving', intro: 'Plzeň is een uitstekend vertrekpunt om West-Bohemen en andere belangrijke plekken uit de Tsjechische geschiedenis te verkennen. Ontdek kuuroorden, middeleeuwse stadskernen en bijzondere monumenten.', distance: 'hemelsbreed' }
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
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = SUPPORTED.includes(String(params.lang || '').toLowerCase()) ? String(params.lang).toLowerCase() : null
  if (!lang) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const discovery = DISCOVERY[lang]
  const eyebrowParts = t.eyebrow.split(' · ')
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Plzeň', alternateName: ['Pilsen', 'Plzeň'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Plzeň Region' }, description: t.description, url: canonical },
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
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{position:relative;overflow:hidden;min-height:510px;padding:clamp(58px,9vw,112px) clamp(24px,10vw,160px);display:flex;align-items:center;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.copy{max-width:790px;position:relative;z-index:2}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66;transition:color .2s,border-color .2s}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.kicker{margin-top:29px;color:#9aabb7}.hero-action{margin-top:24px}.hero-action .cta{width:auto;min-width:230px;max-width:100%}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:750px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.8;margin:0}.hero-action{margin-top:28px;display:flex;justify-content:flex-start}.hero-action .cta{min-width:230px}.art{position:absolute;right:7%;top:50%;transform:translateY(-50%);width:min(31vw,390px);height:300px;opacity:.92}.orb{position:absolute;inset:32px 50px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#42647a,#203b50 58%,#172a3b);box-shadow:inset -20px -12px 35px #0b1724,0 0 65px #294b6144}.grid{position:absolute;inset:0;border-radius:50%;background:repeating-linear-gradient(0deg,transparent 0 27px,#b1c1c51c 28px 29px),repeating-linear-gradient(90deg,transparent 0 27px,#b1c1c51c 28px 29px);transform:rotate(-18deg)}.orbit{position:absolute;left:14px;top:93px;width:360px;height:130px;border:1px solid #e3a35c66;border-radius:50%;transform:rotate(-28deg)}.orbit.two{transform:rotate(34deg);border-color:#8fa9b744}.pin{position:absolute;width:9px;height:9px;border-radius:50%;background:#f2a65a;box-shadow:0 0 0 7px #f2a65a25}.pin.one{top:83px;left:166px}.pin.two{top:153px;left:243px}.pin.three{top:194px;left:112px}.visual-label{position:absolute;color:#d2a36f;font-size:9px}.visual-label.a{right:0;top:15px}.visual-label.b{left:0;bottom:13px}.recommendations{padding:0 clamp(24px,10vw,160px) 76px}.recommendations h2{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.recommendations-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 28px;max-width:820px}.recommendation-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.recommendation{display:flex;flex-direction:column;justify-content:space-between;min-height:112px;padding:19px 18px;border:1px solid #2b4052;border-radius:4px;background:#142437;color:#f0eee8;text-decoration:none;transition:border-color .15s,transform .15s}.recommendation:hover{border-color:#f2a65a;transform:translateY(-2px)}.recommendation-name{font:600 15px Manrope,sans-serif}.recommendation-meta{margin-top:16px;color:#9aabb7;font:10px 'DM Mono',monospace}.recommendation-meta span{color:#f2a65a}@media(max-width:850px){.recommendation-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:520px){.recommendations{padding:0 23px 52px}.recommendation-grid{grid-template-columns:1fr}}\n.explore{padding:52px clamp(24px,10vw,160px) 68px;display:grid;grid-template-columns:minmax(0,1.2fr) minmax(260px,.8fr);gap:50px;align-items:center}.explore h2{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.explore p{font-size:15px;line-height:1.8;color:#aab7c0;margin:0;max-width:720px}.action{display:flex;justify-content:flex-end}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.art{right:-55px;opacity:.28}.hero{min-height:450px}.explore{grid-template-columns:1fr;gap:26px}.action{justify-content:flex-start}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:65px 23px 58px}.hero h1{letter-spacing:-1.8px}.art{right:-155px;top:52%;opacity:.2}.explore{padding:38px 23px 52px}.cta{width:100%}.foot{align-items:flex-start;flex-direction:column}}

/* Responsive editorial hero: copy + real destination photograph */
.hero{min-height:0;padding:clamp(42px,6vw,82px) clamp(24px,8vw,120px);display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(28px,5vw,72px);align-items:center;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}
.copy{max-width:760px;min-width:0}.kicker{margin-top:22px}.hero h1{margin:14px 0 16px}.lead{max-width:720px;color:#e0e6e9;font-size:clamp(17px,1.6vw,20px);line-height:1.65;margin:0}.map-support{max-width:700px;color:#aab8c2;font-size:14px;line-height:1.65;margin:16px 0 0}.hero-action{margin-top:20px}.hero-media{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;aspect-ratio:auto;object-fit:contain;border-radius:7px;border:1px solid #53697a55;background:#172b3e}.photo-credit{margin:9px 0 0;color:#9eacb6;font:11px/1.5 'DM Sans',sans-serif}.photo-credit a{color:#d5a36d;text-decoration:underline;text-underline-offset:2px}.story{padding:42px clamp(24px,8vw,120px) 54px;border-bottom:1px solid #263647}.story-inner{max-width:1050px;margin:0 auto}.story h2{font:600 clamp(23px,3vw,32px) Manrope,sans-serif;color:#f4f1e9;margin:0 0 16px}.story p{font-size:16px;line-height:1.85;color:#c3cdd3;margin:0;max-width:980px}
@media(max-width:850px){.hero{grid-template-columns:1fr;gap:18px;padding:42px 28px 34px}.copy{max-width:100%}.hero-media{width:100%;max-width:760px}.hero-photo{aspect-ratio:auto;max-height:none;object-fit:contain}.story{padding:34px 28px 42px}.art{display:none}}
@media(max-width:520px){.hero{padding:34px 23px 30px;gap:16px}.hero h1{letter-spacing:-1.8px}.lead{font-size:17px;line-height:1.58}.map-support{font-size:13px;margin-top:12px}.hero-action{margin-top:16px}.hero-action .cta{width:100%;min-width:0}.hero-photo{aspect-ratio:auto;max-height:none;object-fit:contain}.photo-credit{font-size:10px}.story{padding:30px 23px 38px}.story p{font-size:15px;line-height:1.78}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero" aria-labelledby="destination-title">
  <div class="copy">
    ${westBohemiaBreadcrumb(lang, 'cz-plzen')}
    <div class="kicker">${escapeHtml(t.kicker)}</div>
    <h1 id="destination-title">Plzeň</h1>
    <p class="lead">${escapeHtml(t.lead)}</p>
    <p class="map-support">${escapeHtml(t.support)}</p>
    <div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
  </div>
  <figure class="hero-media">
    <img class="hero-photo" src="${PHOTO.src}" alt="${escapeHtml(t.imageAlt)}" width="1280" height="960" loading="eager" fetchpriority="high" decoding="async">
    <figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption>
  </figure>
</section>
<section class="story" aria-labelledby="plzen-story-title">
  <div class="story-inner">
    <h2 id="plzen-story-title">${escapeHtml(t.kicker)}</h2>
    <p>${escapeHtml(t.hook)}</p>
  </div>
</section>
${westBohemiaRelated(lang, 'cz-plzen')}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
