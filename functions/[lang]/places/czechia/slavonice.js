import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/slavonice'
const NAME = 'Slavonice'
const CENTER = { lat: '48.9979', lon: '15.3512', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Slavonice_-_N%C3%A1m%C4%9Bst%C3%AD_M%C3%ADru_-_ICE_Fisheye_View.jpg/1280px-Slavonice_-_N%C3%A1m%C4%9Bst%C3%AD_M%C3%ADru_-_ICE_Fisheye_View.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Slavonice_-_N%C3%A1m%C4%9Bst%C3%AD_M%C3%ADru_-_ICE_Fisheye_View.jpg',
  author: 'Txllxt TxllxT',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const REGION = {
  cs: 'Jižní Čechy', de: 'Südböhmen', en: 'South Bohemia',
  es: 'Bohemia del Sur', fr: 'Bohême du Sud',
  it: 'Boemia meridionale', nl: 'Zuid-Bohemen'
}
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Slavonice – renesanční město sgrafit a skrytých příběhů | Europe Explorer",
    "description": "Objevte Slavonice: renesanční domy se sgrafity, dvě historická náměstí, městskou věž a středověké podzemí.",
    "kicker": "Renesanční klenot na pomezí Čech a Moravy",
    "lead": "Slavonice si uchovaly mimořádný soubor renesančních domů, jejichž fasády zdobí jemná sgrafita i figurální výjevy. Dvě historická náměstí, městská věž a spletité podzemí vyprávějí příběh města na staré cestě mezi Prahou a Vídní.",
    "support": "Na mapě Europe Exploreru můžete prozkoumat historické jádro Slavonic i místa v okolní krajině České Kanady.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Město, kde renesance zůstala vepsaná do fasád",
    "story": "Slavonice se připomínají už roku 1260, jejich nejvýraznější podoba však vznikla v 16. století. Město tehdy těžilo z polohy na významné obchodní a poštovní cestě mezi Prahou a Vídní. Bohatství místních měšťanů se promítlo do domů na náměstí Míru a Horním náměstí: jejich štíty a průčelí pokrývají renesanční sgrafita, někdy také složité figurální a biblické výjevy. Obě náměstí spojuje kostel Nanebevzetí Panny Marie s vysokou městskou věží, která patří k hlavním orientačním bodům historického centra. Pod domy se navíc skrývá středověký systém sklepů a chodeb, původně sloužící odvodnění i obraně. Po přesunu poštovní trasy a válečných pohromách se rozvoj města zpomalil; právě proto se jeho historická podoba dochovala v neobvyklé celistvosti. Slavonice jsou dnes městskou památkovou rezervací a jejich renesanční domy jsou zařazeny na předběžný seznam UNESCO – nikoli však mezi již zapsané památky světového dědictví.",
    "factLabel": "Věděli jste?",
    "fact": "Slavonické renesanční domy jsou od roku 2001 na předběžném seznamu UNESCO. Jde o kandidaturu k možnému budoucímu zápisu, nikoli o status památky světového dědictví.",
    "imageAlt": "Renesanční domy se sgrafitovými fasádami na náměstí Míru ve Slavonicích",
    "back": "Zpět na Českou republiku"
  },
  "de": {
    "locale": "de_DE",
    "title": "Slavonice – Renaissance-Stadt mit Sgraffiti und verborgenen Geschichten | Europe Explorer",
    "description": "Entdecken Sie Slavonice mit Renaissancehäusern, Sgraffiti, zwei historischen Plätzen, Stadtturm und mittelalterlichen unterirdischen Gängen.",
    "kicker": "Ein Renaissancejuwel zwischen Böhmen und Mähren",
    "lead": "Slavonice bewahrt ein außergewöhnliches Ensemble von Renaissancehäusern, deren Fassaden mit Sgraffiti und figürlichen Darstellungen geschmückt sind. Zwei historische Plätze, der Stadtturm und ein verzweigtes unterirdisches Gangsystem erzählen von einer Stadt an der alten Straße zwischen Prag und Wien.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt von Slavonice und die Landschaft der Böhmischen Kanada-Region.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Eine Stadt, deren Fassaden die Renaissance bewahren",
    "story": "Slavonice wurde erstmals 1260 erwähnt, doch sein prägendes Stadtbild entstand im 16. Jahrhundert. Damals profitierte die Stadt von ihrer Lage an einer wichtigen Handels- und Poststraße zwischen Prag und Wien. Der Wohlstand der Bürger spiegelte sich in den Häusern am Míru-Platz und am Oberen Platz wider: Giebel und Fassaden tragen Renaissance-Sgraffiti, teils mit aufwendigen figürlichen und biblischen Szenen. Zwischen den beiden Plätzen steht die Kirche Mariä Himmelfahrt mit ihrem hohen Stadtturm, einem markanten Orientierungspunkt der Altstadt. Unter den Häusern verbirgt sich zudem ein mittelalterliches System aus Kellern und Gängen, das ursprünglich der Entwässerung und Verteidigung diente. Als die Postroute verlegt wurde und Kriege die Stadt trafen, verlangsamte sich ihre Entwicklung. Dadurch blieb das historische Stadtbild ungewöhnlich geschlossen erhalten. Slavonice ist heute ein städtisches Denkmalschutzgebiet; seine Renaissancehäuser stehen auf der Vorschlagsliste des UNESCO-Welterbes, sind jedoch noch keine eingetragenen Welterbestätten.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Renaissancehäuser von Slavonice stehen seit 2001 auf der Vorschlagsliste des UNESCO-Welterbes – nicht auf der Liste der bereits anerkannten Welterbestätten.",
    "imageAlt": "Renaissancehäuser mit Sgraffitofassaden am Míru-Platz in Slavonice",
    "back": "Zurück zu Tschechien"
  },
  "en": {
    "locale": "en_US",
    "title": "Slavonice – a Renaissance town of sgraffito and hidden stories | Europe Explorer",
    "description": "Explore Slavonice: Renaissance houses with sgraffito façades, two historic squares, a town tower and medieval underground passages.",
    "kicker": "A Renaissance jewel between Bohemia and Moravia",
    "lead": "Slavonice preserves an extraordinary collection of Renaissance houses, their façades decorated with delicate sgraffito and figurative scenes. Two historic squares, a town tower and a network of underground passages tell the story of a town on the old road between Prague and Vienna.",
    "support": "Explore the historic centre of Slavonice and the surrounding Czech Canada landscape on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "A town where the Renaissance remains written on the façades",
    "story": "Slavonice was first mentioned in 1260, but its most distinctive character took shape in the 16th century. The town prospered thanks to its position on an important trade and postal route between Prague and Vienna. The wealth of local burghers is still visible in the houses around Míru Square and Horní Square: their gables and façades are covered with Renaissance sgraffito, including intricate figurative and biblical scenes. Between the two squares stands the Church of the Assumption of the Virgin Mary, crowned by a tall town tower that remains a landmark of the historic centre. Beneath the houses lies a medieval system of cellars and passages, originally used for drainage and defence. When the postal route moved elsewhere and wars disrupted the town, its growth slowed. That period of relative stagnation helped preserve an unusually coherent historic townscape. Slavonice is now an urban conservation area, and its Renaissance houses appear on UNESCO’s Tentative List – a possible future nomination, not an inscription on the World Heritage List.",
    "factLabel": "Did you know?",
    "fact": "Slavonice’s Renaissance houses have been on UNESCO’s Tentative List since 2001. This is a candidate listing, not World Heritage status.",
    "imageAlt": "Renaissance houses with sgraffito façades on Míru Square in Slavonice",
    "back": "Back to Czechia"
  },
  "es": {
    "locale": "es_ES",
    "title": "Slavonice – ciudad renacentista de esgrafiados e historias ocultas | Europe Explorer",
    "description": "Descubre Slavonice: casas renacentistas con esgrafiados, dos plazas históricas, una torre urbana y pasadizos medievales.",
    "kicker": "Una joya renacentista entre Bohemia y Moravia",
    "lead": "Slavonice conserva un conjunto excepcional de casas renacentistas, con fachadas decoradas con esgrafiados y escenas figurativas. Dos plazas históricas, la torre de la ciudad y una red de pasadizos subterráneos cuentan la historia de una población situada en la antigua ruta entre Praga y Viena.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico de Slavonice y el paisaje de la región conocida como la Canadá Checa.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Una ciudad donde el Renacimiento quedó grabado en las fachadas",
    "story": "Slavonice aparece mencionada por primera vez en 1260, aunque su aspecto más característico se formó en el siglo XVI. La ciudad prosperó gracias a su ubicación en una importante ruta comercial y postal entre Praga y Viena. La riqueza de sus habitantes se refleja en las casas de las plazas Míru y Horní: sus fachadas y frontones están cubiertos de esgrafiados renacentistas, algunos con complejas escenas figurativas y bíblicas. Entre ambas plazas se alza la iglesia de la Asunción de la Virgen María, con una alta torre que domina el centro histórico. Bajo las casas se conserva además un sistema medieval de sótanos y pasadizos, utilizado originalmente para el drenaje y la defensa. Cuando la ruta postal perdió importancia y las guerras afectaron a la localidad, su desarrollo se ralentizó. Esa etapa contribuyó a conservar un conjunto urbano histórico excepcionalmente íntegro. Slavonice es hoy una zona de conservación urbana y sus casas renacentistas figuran en la Lista Indicativa de la UNESCO, pero todavía no están inscritas como Patrimonio Mundial.",
    "factLabel": "¿Sabías que…?",
    "fact": "Las casas renacentistas de Slavonice figuran en la Lista Indicativa de la UNESCO desde 2001; esto no equivale a estar inscritas como Patrimonio Mundial.",
    "imageAlt": "Casas renacentistas con esgrafiados en la plaza Míru de Slavonice",
    "back": "Volver a Chequia"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Slavonice – ville Renaissance aux sgraffites et aux histoires cachées | Europe Explorer",
    "description": "Découvrez Slavonice : maisons Renaissance ornées de sgraffites, deux places historiques, tour urbaine et passages souterrains médiévaux.",
    "kicker": "Un joyau de la Renaissance entre Bohême et Moravie",
    "lead": "Slavonice conserve un ensemble remarquable de maisons Renaissance dont les façades sont ornées de sgraffites délicats et de scènes figuratives. Deux places historiques, une tour urbaine et un réseau de passages souterrains racontent l’histoire d’une ville située sur l’ancienne route entre Prague et Vienne.",
    "support": "Explorez sur la carte Europe Explorer le centre historique de Slavonice et les paysages de la région surnommée la Canada tchèque.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Une ville où la Renaissance est inscrite sur les façades",
    "story": "Slavonice est mentionnée pour la première fois en 1260, mais son visage le plus caractéristique date du XVIe siècle. La ville prospérait grâce à sa position sur une importante route commerciale et postale entre Prague et Vienne. La richesse des bourgeois se lit encore sur les maisons des places Míru et Horní : leurs pignons et façades sont couverts de sgraffites Renaissance, parfois ornés de scènes figuratives et bibliques complexes. Entre les deux places se dresse l’église de l’Assomption de la Vierge Marie, dominée par une haute tour qui marque le centre historique. Sous les maisons se cache également un réseau médiéval de caves et de passages, utilisé à l’origine pour le drainage et la défense. Le déplacement de la route postale et les guerres ralentirent ensuite le développement de la ville. Cette stagnation contribua à préserver un ensemble urbain historique d’une rare cohérence. Slavonice est aujourd’hui une zone de conservation urbaine et ses maisons Renaissance figurent sur la liste indicative de l’UNESCO, sans être encore inscrites au patrimoine mondial.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les maisons Renaissance de Slavonice figurent sur la liste indicative de l’UNESCO depuis 2001, ce qui ne signifie pas qu’elles sont inscrites au patrimoine mondial.",
    "imageAlt": "Maisons Renaissance aux façades en sgraffite sur la place Míru à Slavonice",
    "back": "Retour en Tchéquie"
  },
  "it": {
    "locale": "it_IT",
    "title": "Slavonice – città rinascimentale tra graffiti e storie nascoste | Europe Explorer",
    "description": "Scopri Slavonice: case rinascimentali con decorazioni a graffito, due piazze storiche, una torre civica e passaggi sotterranei medievali.",
    "kicker": "Un gioiello rinascimentale tra Boemia e Moravia",
    "lead": "Slavonice conserva uno straordinario insieme di case rinascimentali, con facciate decorate da raffinati graffiti e scene figurative. Due piazze storiche, la torre civica e una rete di passaggi sotterranei raccontano la storia di una città sulla vecchia strada tra Praga e Vienna.",
    "support": "Esplora sulla mappa di Europe Explorer il centro storico di Slavonice e il paesaggio della regione chiamata Canada Ceca.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Una città in cui il Rinascimento è inciso sulle facciate",
    "story": "Slavonice è menzionata per la prima volta nel 1260, ma il suo aspetto più caratteristico prese forma nel XVI secolo. La città prosperò grazie alla posizione su un’importante via commerciale e postale tra Praga e Vienna. La ricchezza dei cittadini si riflette ancora nelle case delle piazze Míru e Horní: frontoni e facciate sono ricoperti di graffiti rinascimentali, talvolta con complesse scene figurative e bibliche. Tra le due piazze sorge la chiesa dell’Assunzione della Vergine Maria, dominata da un’alta torre che caratterizza il centro storico. Sotto le case si estende inoltre un sistema medievale di cantine e passaggi, originariamente destinato al drenaggio e alla difesa. Lo spostamento della via postale e le guerre rallentarono in seguito lo sviluppo della città. Questa fase contribuì a conservare un tessuto storico urbano insolitamente integro. Oggi Slavonice è un’area urbana di conservazione e le sue case rinascimentali figurano nella Lista propositiva UNESCO, ma non sono ancora iscritte nel Patrimonio Mondiale.",
    "factLabel": "Lo sapevi?",
    "fact": "Le case rinascimentali di Slavonice figurano nella Lista propositiva UNESCO dal 2001: non significa che siano già Patrimonio Mondiale.",
    "imageAlt": "Case rinascimentali con facciate a graffito in piazza Míru a Slavonice",
    "back": "Torna in Cechia"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Slavonice – renaissancestad vol sgrafitto en verborgen verhalen | Europe Explorer",
    "description": "Ontdek Slavonice: renaissancehuizen met sgrafitto, twee historische pleinen, een stadstoren en middeleeuwse ondergrondse gangen.",
    "kicker": "Een renaissancejuweel tussen Bohemen en Moravië",
    "lead": "Slavonice bewaart een uitzonderlijk geheel van renaissancehuizen met gevels vol verfijnd sgrafitto en figuratieve voorstellingen. Twee historische pleinen, een stadstoren en een netwerk van ondergrondse gangen vertellen het verhaal van een stad aan de oude route tussen Praag en Wenen.",
    "support": "Ontdek op de Europe Explorer-kaart het historische centrum van Slavonice en het landschap van de regio Tsjechisch Canada.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Een stad waar de renaissance in de gevels is gegrift",
    "story": "Slavonice wordt voor het eerst vermeld in 1260, maar het meest kenmerkende stadsbeeld ontstond in de zestiende eeuw. De stad bloeide dankzij haar ligging aan een belangrijke handels- en postroute tussen Praag en Wenen. De rijkdom van de burgers is nog te zien aan de huizen rond het Míru-plein en het Bovenplein: gevels en topgevels zijn versierd met renaissancesgrafitto, soms met ingewikkelde figuratieve en Bijbelse scènes. Tussen de twee pleinen staat de kerk van Maria-Tenhemelopneming met een hoge stadstoren die het historische centrum markeert. Onder de huizen ligt bovendien een middeleeuws stelsel van kelders en gangen, oorspronkelijk bedoeld voor afwatering en verdediging. Toen de postroute werd verlegd en oorlogen de stad troffen, vertraagde de ontwikkeling. Juist daardoor bleef het historische stadsbeeld opvallend gaaf bewaard. Slavonice is nu een beschermd stadsgezicht; de renaissancehuizen staan op de voorlopige UNESCO-lijst, maar zijn nog niet ingeschreven als Werelderfgoed.",
    "factLabel": "Wist je dat?",
    "fact": "De renaissancehuizen van Slavonice staan sinds 2001 op de voorlopige UNESCO-lijst. Dat is nog geen inschrijving op de Werelderfgoedlijst.",
    "imageAlt": "Renaissancehuizen met sgrafitto-gevels aan het Míru-plein in Slavonice",
    "back": "Terug naar Tsjechië"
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
  const region = regionRegistry.regions.find(item => item.id === 'cz-south-bohemia')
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
    { '@type': 'ListItem', position: 3, name: NAME, item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Tabor', 'Hradiště'], containedInPlace: { '@type': 'AdministrativeArea', name: 'South Bohemian Region' }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="article"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:42px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(38px,5.5vw,68px)/1.08 Manrope,sans-serif;letter-spacing:-2.6px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:35px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:30px 22px 36px}.hero h1{letter-spacing:-1.6px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}${region.route}">${escapeHtml(REGION[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">${escapeHtml(NAME)}</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(NAME)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="857" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
