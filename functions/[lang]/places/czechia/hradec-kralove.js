import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/hradec-kralove'
const CENTER = { lat: '50.2095', lon: '15.8323', zoom: '16' }
const COORDS = { lat: 50.2095, lon: 15.8323 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Pohled_na_Hradec_Kr%C3%A1lov%C3%A9_z_dronu.jpg/1280px-Pohled_na_Hradec_Kr%C3%A1lov%C3%A9_z_dronu.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Pohled_na_Hradec_Kr%C3%A1lov%C3%A9_z_dronu.jpg',
  author: 'Vít Luštinec, Wikipedia',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const REGION = {
  cs: 'Východní Čechy', de: 'Ostböhmen', en: 'East Bohemia',
  es: 'Bohemia Oriental', fr: 'Bohême orientale',
  it: 'Boemia orientale', nl: 'Oost-Bohemen'
}
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}

const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Hradec Králové – Salon republiky na soutoku Labe a Orlice | Europe Explorer',
    description: 'Poznejte Hradec Králové: královské věnné město s katedrálou sv. Ducha, Bílou věží a výjimečnou moderní architekturou Josefa Gočára.',
    kicker: 'Město královen, bílé věže a odvážné moderní architektury',
    lead: 'Na soutoku Labe a Orlice se potkává středověké město českých královen s moderní architekturou, která Hradci vynesla přezdívku Salon republiky.',
    support: 'Na mapě Europe Exploreru můžete prozkoumat historické centrum, Gočárovy stavby, nábřeží i další místa v okolí.',
    cta: 'Prozkoumat na mapě',
    storyTitle: 'Od věnného města k Salonu republiky',
    story: 'Hradec Králové patří k nejstarším českým městům: jako město je doložen už v listině Přemysla Otakara I. z roku 1225. Ve 14. století se stal královským věnným městem a jeho osudy se propojily s českými královnami, především s Eliškou Rejčkou. Právě s ní je spojována stavba gotického chrámu svatého Ducha, který dnes tvoří s Bílou věží a starou radnicí nezaměnitelnou siluetu Velkého náměstí. Renesanční Bílá věž začala růst z měšťanských darů roku 1574 a její dnešní podoba vznikala až do 18. století. Mnohem později změnila tvář města vojenská pevnost, jejíž zrušení otevřelo cestu k velkorysému rozvoji. Architekt Jan Kotěra vtiskl Hradci výraznou moderní vrstvu a Josef Gočár pak regulačním plánem z let 1926–1928 promyšleně propojil historické jádro s novými čtvrtěmi, zelenými pásy a veřejnými budovami. Právě toto spojení gotiky, renesance a moderního urbanismu vysloužilo městu přezdívku Salon republiky.',
    factLabel: 'Věděli jste?',
    fact: 'Regulační plán Josefa Gočára z let 1926–1928 rozdělil nové městské čtvrti do pěti sektorů oddělených zelenými pásy. Dodnes patří k zásadním dokumentům moderního urbanismu v Česku.',
    imageAlt: 'Letecký pohled na centrum Hradce Králové s řekou Labe, Tyršovým mostem, Muzeem východních Čech, katedrálou sv. Ducha a Bílou věží',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_DE',
    title: 'Hradec Králové – Königgrätz, die Stadt der Königinnen und des modernen Städtebaus | Europe Explorer',
    description: 'Entdecken Sie Hradec Králové mit dem Heilig-Geist-Dom, dem Weißen Turm und der modernen Architektur von Jan Kotěra und Josef Gočár.',
    kicker: 'Königinnenstadt zwischen gotischen Türmen und moderner Architektur',
    lead: 'Am Zusammenfluss von Elbe und Adler begegnet die mittelalterliche Stadt der böhmischen Königinnen einer modernen Architektur, die Hradec den Beinamen Salon der Republik einbrachte.',
    support: 'Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, Bauten von Gočár, die Flussufer und weitere Orte der Umgebung.',
    cta: 'Auf der Karte entdecken',
    storyTitle: 'Von der königlichen Witwenstadt zum Salon der Republik',
    story: 'Hradec Králové, auf Deutsch Königgrätz, zählt zu den ältesten Städten Böhmens: Als Stadt ist es bereits in einer Urkunde Přemysl Ottokars I. aus dem Jahr 1225 belegt. Im 14. Jahrhundert wurde es zur königlichen Leibgedingstadt und eng mit den böhmischen Königinnen verbunden, besonders mit Elisabeth Richenza. Mit ihr wird die Entstehung der gotischen Heilig-Geist-Kirche in Verbindung gebracht, die zusammen mit dem Weißen Turm und dem alten Rathaus die unverwechselbare Silhouette des Großen Platzes prägt. Der Renaissance-Weiße-Turm wurde 1574 aus Spenden der Bürger begonnen und erhielt seine heutige Gestalt erst im 18. Jahrhundert. Später prägte eine Festung die Stadt; ihre Aufhebung eröffnete Raum für eine großzügige Stadterweiterung. Der Architekt Jan Kotěra gab Königgrätz eine markante moderne Schicht. Josef Gočár verband mit seinem Bebauungsplan von 1926 bis 1928 die historische Altstadt mit neuen Vierteln, Grünzügen und öffentlichen Gebäuden. Diese Verbindung von Gotik, Renaissance und durchdachter Stadtplanung brachte Hradec den Beinamen Salon der Republik ein.',
    factLabel: 'Schon gewusst?',
    fact: 'Josef Gočárs Bebauungsplan von 1926–1928 gliederte die neuen Stadtviertel in fünf Bereiche, die durch grüne Korridore voneinander getrennt waren.',
    imageAlt: 'Luftaufnahme des Zentrums von Hradec Králové mit der Elbe, der Tyrš-Brücke, dem Museum Ostböhmens, dem Heilig-Geist-Dom und dem Weißen Turm',
    back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_US',
    title: 'Hradec Králové – the Salon of the Republic on the Elbe and Orlice | Europe Explorer',
    description: 'Explore Hradec Králové, a historic royal dowry town known for the Cathedral of the Holy Spirit, the White Tower and modernist architecture.',
    kicker: 'A city of queens, a white tower and ambitious modern architecture',
    lead: 'Where the Elbe meets the Orlice, a medieval town once linked to Bohemian queens blends with modern architecture that earned Hradec the name Salon of the Republic.',
    support: 'Explore the historic centre, Gočár’s architecture, riverside landmarks and nearby places on the Europe Explorer map.',
    cta: 'Explore on the map',
    storyTitle: 'From a royal dowry town to the Salon of the Republic',
    story: 'Hradec Králové is among Bohemia’s oldest towns: its status as a town is documented in a charter of King Ottokar I from 1225. In the 14th century it became a royal dowry town, closely connected with Bohemian queens, especially Elizabeth Richeza. She is associated with the foundation of the Gothic Church of the Holy Spirit, whose towers, together with the White Tower and the old town hall, define the skyline of Great Square. The Renaissance White Tower was begun in 1574 with donations from townspeople, while its present form took shape over the following centuries. Much later, a military fortress constrained the city’s growth; its abolition opened the way for an ambitious new urban plan. Architect Jan Kotěra gave Hradec a distinctive modern layer, and Josef Gočár’s master plan of 1926–1928 connected the historic core with new districts, green belts and civic buildings. The meeting of Gothic heritage, Renaissance landmarks and carefully planned modern architecture earned the city its enduring nickname, the Salon of the Republic.',
    factLabel: 'Did you know?',
    fact: 'Josef Gočár’s 1926–1928 master plan divided the new districts into five sectors separated by green belts, shaping the city’s modern urban identity.',
    imageAlt: 'Aerial view of central Hradec Králové with the Elbe River, Tyrš Bridge, Museum of Eastern Bohemia, Cathedral of the Holy Spirit and White Tower',
    back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_ES',
    title: 'Hradec Králové – el Salón de la República junto al Elba y el Orlice | Europe Explorer',
    description: 'Descubre Hradec Králové, antigua ciudad real vinculada a las reinas de Bohemia, con la catedral del Espíritu Santo, la Torre Blanca y arquitectura moderna.',
    kicker: 'La ciudad de las reinas, la Torre Blanca y la arquitectura moderna',
    lead: 'En la confluencia del Elba y el Orlice, la ciudad medieval de las reinas de Bohemia se une a una arquitectura moderna que dio a Hradec el apodo de Salón de la República.',
    support: 'Explora en el mapa de Europe Explorer el centro histórico, las obras de Gočár, las riberas y otros lugares cercanos.',
    cta: 'Explorar en el mapa',
    storyTitle: 'De ciudad de las reinas a Salón de la República',
    story: 'Hradec Králové es una de las ciudades más antiguas de Bohemia: su condición de ciudad aparece documentada en una carta del rey Přemysl Otakar I de 1225. En el siglo XIV se convirtió en ciudad de dote real y quedó estrechamente vinculada a las reinas de Bohemia, sobre todo a Isabel Richeza. A ella se asocia la fundación de la iglesia gótica del Espíritu Santo, cuya silueta, junto con la Torre Blanca y el antiguo ayuntamiento, domina la Gran Plaza. La Torre Blanca renacentista comenzó a construirse en 1574 gracias a las donaciones de los habitantes y adquirió su forma actual a lo largo de los siglos siguientes. Mucho después, una fortaleza militar condicionó el crecimiento urbano; su desaparición abrió paso a una expansión cuidadosamente planificada. El arquitecto Jan Kotěra aportó una marcada dimensión moderna y Josef Gočár, con su plan urbanístico de 1926–1928, conectó el núcleo histórico con nuevos barrios, corredores verdes y edificios públicos. La combinación de patrimonio gótico, hitos renacentistas y urbanismo moderno dio a la ciudad su célebre apodo de Salón de la República.',
    factLabel: '¿Sabías que…?',
    fact: 'El plan de Josef Gočár de 1926–1928 organizó los nuevos barrios en cinco sectores separados por franjas verdes.',
    imageAlt: 'Vista aérea del centro de Hradec Králové con el río Elba, el puente Tyrš, el Museo de Bohemia Oriental, la catedral del Espíritu Santo y la Torre Blanca',
    back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Hradec Králové – le Salon de la République au confluent de l’Elbe et de l’Orlice | Europe Explorer',
    description: 'Découvrez Hradec Králové, ancienne ville royale liée aux reines de Bohême, sa cathédrale du Saint-Esprit, sa Tour blanche et son architecture moderne.',
    kicker: 'La ville des reines, de la Tour blanche et de l’architecture moderne',
    lead: 'Au confluent de l’Elbe et de l’Orlice, la ville médiévale des reines de Bohême rencontre une architecture moderne qui valut à Hradec le surnom de Salon de la République.',
    support: 'Explorez sur la carte Europe Explorer le centre historique, les réalisations de Gočár, les quais et les lieux voisins.',
    cta: 'Explorer sur la carte',
    storyTitle: 'De ville des reines au Salon de la République',
    story: 'Hradec Králové compte parmi les plus anciennes villes de Bohême : son statut urbain est attesté dans un acte du roi Přemysl Otakar Ier datant de 1225. Au XIVe siècle, elle devient une ville de douaire royal, étroitement liée aux reines de Bohême, notamment Élisabeth Richeza. On associe à cette dernière la fondation de l’église gothique du Saint-Esprit, dont la silhouette, avec la Tour blanche et l’ancien hôtel de ville, caractérise la Grande Place. La Tour blanche Renaissance fut commencée en 1574 grâce aux dons des habitants et prit sa forme actuelle au cours des siècles suivants. Bien plus tard, une forteresse militaire limita l’expansion urbaine ; sa suppression permit une transformation ambitieuse. L’architecte Jan Kotěra donna à Hradec une forte identité moderne, puis le plan directeur de Josef Gočár, élaboré entre 1926 et 1928, relia le cœur historique aux nouveaux quartiers, aux ceintures vertes et aux bâtiments publics. Cette rencontre entre héritage gothique, monuments Renaissance et urbanisme moderne valut à la ville son surnom durable de Salon de la République.',
    factLabel: 'Le saviez-vous ?',
    fact: 'Le plan de Josef Gočár de 1926–1928 répartissait les nouveaux quartiers en cinq secteurs séparés par des espaces verts.',
    imageAlt: 'Vue aérienne du centre de Hradec Králové avec l’Elbe, le pont Tyrš, le musée de Bohême orientale, la cathédrale du Saint-Esprit et la Tour blanche',
    back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_IT',
    title: 'Hradec Králové – il Salone della Repubblica tra Elba e Orlice | Europe Explorer',
    description: 'Scopri Hradec Králové, antica città reale legata alle regine di Boemia, con la cattedrale dello Spirito Santo, la Torre Bianca e l’architettura moderna.',
    kicker: 'La città delle regine, della Torre Bianca e dell’architettura moderna',
    lead: 'Alla confluenza dell’Elba e dell’Orlice, la città medievale delle regine di Boemia incontra un’architettura moderna che ha dato a Hradec il nome di Salone della Repubblica.',
    support: 'Esplora sulla mappa di Europe Explorer il centro storico, le opere di Gočár, i lungofiumi e altri luoghi vicini.',
    cta: 'Esplora sulla mappa',
    storyTitle: 'Da città delle regine a Salone della Repubblica',
    story: 'Hradec Králové è una delle città più antiche della Boemia: il suo status urbano è documentato in un atto del re Přemysl Otakar I del 1225. Nel XIV secolo divenne una città reale dotale, strettamente legata alle regine di Boemia, in particolare a Elisabetta Richeza. A lei è associata la fondazione della chiesa gotica dello Spirito Santo, la cui sagoma, insieme alla Torre Bianca e al vecchio municipio, caratterizza la Grande Piazza. La Torre Bianca rinascimentale fu iniziata nel 1574 grazie alle donazioni dei cittadini e assunse l’aspetto attuale nei secoli successivi. Molto più tardi, una fortezza militare limitò lo sviluppo urbano; la sua abolizione aprì la strada a una trasformazione pianificata. L’architetto Jan Kotěra diede alla città una forte impronta moderna e il piano regolatore di Josef Gočár del 1926–1928 collegò il centro storico ai nuovi quartieri, alle fasce verdi e agli edifici pubblici. L’incontro tra patrimonio gotico, monumenti rinascimentali e urbanistica moderna valse alla città il soprannome di Salone della Repubblica.',
    factLabel: 'Lo sapevi?',
    fact: 'Il piano di Josef Gočár del 1926–1928 organizzò i nuovi quartieri in cinque settori separati da fasce verdi.',
    imageAlt: 'Veduta aerea del centro di Hradec Králové con il fiume Elba, il ponte Tyrš, il Museo della Boemia orientale, la cattedrale dello Spirito Santo e la Torre Bianca',
    back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Hradec Králové – de Salon van de Republiek aan de Elbe en Orlice | Europe Explorer',
    description: 'Ontdek Hradec Králové, een historische koninklijke stad met de Heilige-Geestkathedraal, de Witte Toren en moderne architectuur.',
    kicker: 'Een stad van koninginnen, een witte toren en moderne architectuur',
    lead: 'Waar de Elbe en Orlice samenvloeien, ontmoet de middeleeuwse stad van Boheemse koninginnen de moderne architectuur die Hradec de bijnaam Salon van de Republiek gaf.',
    support: 'Ontdek op de kaart van Europe Explorer de historische binnenstad, gebouwen van Gočár, de rivieroevers en andere plekken in de omgeving.',
    cta: 'Ontdek op de kaart',
    storyTitle: 'Van koninklijke weduwestad tot Salon van de Republiek',
    story: 'Hradec Králové behoort tot de oudste steden van Bohemen: de status als stad wordt al genoemd in een oorkonde van koning Přemysl Otakar I uit 1225. In de veertiende eeuw werd het een koninklijke weduwestad, nauw verbonden met de Boheemse koninginnen, vooral met Elizabeth Richeza. Met haar wordt de stichting van de gotische Heilige-Geestkerk in verband gebracht; samen met de Witte Toren en het oude stadhuis bepaalt deze kerk het silhouet van het Grote Plein. De renaissancistische Witte Toren werd in 1574 met giften van burgers gebouwd en kreeg in de eeuwen daarna zijn huidige vorm. Veel later beperkte een militaire vesting de stedelijke groei; na de opheffing ervan kon de stad zich ruimtelijk vernieuwen. Architect Jan Kotěra gaf Hradec een uitgesproken modern karakter. Het stedenbouwkundige plan van Josef Gočár uit 1926–1928 verbond de historische kern met nieuwe wijken, groene zones en openbare gebouwen. De combinatie van gotisch erfgoed, renaissancebouwkunst en moderne stedenbouw bezorgde de stad de blijvende bijnaam Salon van de Republiek.',
    factLabel: 'Wist je dat?',
    fact: 'Het plan van Josef Gočár uit 1926–1928 verdeelde de nieuwe wijken in vijf sectoren, gescheiden door groene zones.',
    imageAlt: 'Luchtfoto van het centrum van Hradec Králové met de Elbe, de Tyršbrug, het Museum van Oost-Bohemen, de Heilige-Geestkathedraal en de Witte Toren',
    back: 'Terug naar Europe Explorer'
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })

  const region = regionRegistry.regions.find(item => item.id === 'cz-east-bohemia')
  if (!region || region.record_status !== 'active' || !['source_implemented', 'published'].includes(region.publication_status)) {
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  }

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const regionUrl = SITE + '/' + lang + region.route
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
    { '@type': 'ListItem', position: 2, name: REGION[lang], item: regionUrl },
    { '@type': 'ListItem', position: 3, name: 'Hradec Králové', item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Hradec Králové', alternateName: ['Königgrätz', 'Kralove Hradec'], description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: COORDS.lat, longitude: COORDS.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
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
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:42px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 82% 35%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:0 0 24px;color:#aab7c0;font:11px 'DM Mono',monospace;letter-spacing:.6px;text-transform:uppercase}.crumb a{color:#d2a36f;text-decoration:none}.crumb a:hover{text-decoration:underline}.hero-grid{display:grid;grid-template-columns:minmax(0,.88fr) minmax(0,1.12fr);gap:clamp(28px,5vw,76px);align-items:center}.copy{min-width:0}.kicker{color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:650 clamp(38px,5vw,68px)/1.04 Manrope,sans-serif;letter-spacing:-2.5px;color:#f4f1e9;margin:17px 0 20px}.lead{font-size:clamp(16px,1.6vw,19px);line-height:1.75;color:#c5d0d7;margin:0}.map-support{font-size:14px;line-height:1.7;color:#9eafb9;margin:18px 0 25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta:hover{background:#ffc17d}.cta:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.cta span{font-size:19px}
.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:36px}.hero h1{letter-spacing:-1.7px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{font-size:clamp(36px,11vw,52px)}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}${region.route}">${escapeHtml(REGION[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">Hradec Králové</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Hradec Králové</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="720" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
