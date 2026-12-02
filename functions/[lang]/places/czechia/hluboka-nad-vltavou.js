import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/hluboka-nad-vltavou'
const CENTER = { lat: '49.050848', lon: '14.4390453', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const NAME = 'Zámek Hluboká nad Vltavou'
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/2/27/Wider_detail_of_Hlubok%C3%A1_Castle_in_Hlubok%C3%A1_nad_Vltavou%2C_%C4%8Cesk%C3%A9_Bud%C4%9Bjovice_District.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Wider_detail_of_Hlubok%C3%A1_Castle_in_Hlubok%C3%A1_nad_Vltavou,_%C4%8Cesk%C3%A9_Bud%C4%9Bjovice_District.JPG',
  author: 'Jiří Sedláček',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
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
  cs: {
    locale: 'cs_CZ',
    title: 'Zámek Hluboká nad Vltavou – příběh novogotické perly inspirované Windsorem | Europe Explorer',
    description: 'Poznejte zámek Hluboká nad Vltavou: královský hrad ze 13. století, schwarzenberskou přestavbu v novogotickém stylu, inspiraci Windsorem i zámecký park.',
    kicker: 'Romantická novogotika nad Vltavou',
    lead: 'Bílé věže, cimbuří a bohatě členěné fasády dávají Hluboké podobu pohádkového sídla. Za dnešním vzhledem se však skrývá příběh královského hradu, několika šlechtických rodů a velkolepé přestavby, která proměnila starší zámek v jednu z nejvýraznějších romantických staveb v Česku.',
    support: 'Prohlédněte si zámek a jeho okolí na mapě Europe Explorer. Mapa vám pomůže zasadit historické sídlo do krajiny nad Vltavou.',
    cta: 'Prozkoumat na mapě',
    storyTitle: 'Od královského hradu k českému Windsoru',
    story: 'Na skalnatém ostrohu nad Vltavou vznikl v polovině 13. století královský strážní hrad. V dalších staletích se postupně měnil – nejprve v renesanční zámek, později v barokní šlechtické sídlo. Zásadní proměna přišla v 19. století, kdy Schwarzenbergové nechali Hlubokou přestavět v romantickém novogotickém stylu. Inspirací se stal anglický královský Windsor. Přestavba trvala více než třicet let a proměnila nejen samotný zámek, ale také park a okolní krajinu. Vzniklo tak sídlo s věžemi, cimbuřím a bohatě členěnými fasádami, které připomínají romantickou představu středověkého hradu. Interiéry dodnes ukazují reprezentativní podobu šlechtického bydlení. Schwarzenbergové zámek opustili na konci roku 1939 a v roce 1947 byl jejich majetek zestátněn.',
    factLabel: 'Věděli jste?',
    fact: 'Hlavní inspirací novogotické přestavby nebyl žádný český hrad, ale anglický královský Windsor. Současná podoba Hluboké vznikala po více než tři desetiletí.',
    imageAlt: 'Novogotický zámek Hluboká nad Vltavou s věžemi a cimbuřím, pohled na hlavní průčelí',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_DE',
    title: 'Schloss Hluboká – die neugotische Perle nach dem Vorbild von Windsor | Europe Explorer',
    description: 'Entdecken Sie Schloss Hluboká: eine königliche Burg aus dem 13. Jahrhundert, den neugotischen Umbau der Schwarzenberger, das Vorbild Windsor und den Schlosspark.',
    kicker: 'Romantische Neugotik über der Moldau',
    lead: 'Helle Türme, Zinnen und reich gegliederte Fassaden verleihen Schloss Hluboká das Aussehen einer märchenhaften Residenz. Hinter dieser Gestalt verbirgt sich jedoch die Geschichte einer königlichen Burg, mehrerer Adelsfamilien und eines großen Umbaus, der das Schloss zu einem der markantesten romantischen Bauwerke Tschechiens machte.',
    support: 'Entdecken Sie das Schloss und seine Umgebung auf der Europe-Explorer-Karte und betrachten Sie die historische Residenz im Landschaftsraum über der Moldau.',
    cta: 'Auf der Karte entdecken',
    storyTitle: 'Von der königlichen Burg zum böhmischen Windsor',
    story: 'Auf einem Felsvorsprung über der Moldau entstand Mitte des 13. Jahrhunderts eine königliche Wachburg. Im Laufe der Jahrhunderte wandelte sie sich zunächst zu einem Renaissance-Schloss und später zu einem barocken Adelssitz. Die entscheidende Veränderung erfolgte im 19. Jahrhundert: Die Schwarzenberger ließen Hluboká im romantischen neugotischen Stil umbauen. Als Vorbild diente das englische Königsschloss Windsor. Der Umbau dauerte mehr als drei Jahrzehnte und umfasste nicht nur das Schloss, sondern auch den Park und die umliegende Landschaft. So entstand ein Ensemble mit Türmen, Zinnen und reich gegliederten Fassaden, das an eine romantische Vorstellung des Mittelalters erinnert. Die Innenräume vermitteln bis heute einen Eindruck vom repräsentativen Leben des Adels. Ende 1939 verließen die Schwarzenberger das Schloss; 1947 wurde ihr Besitz verstaatlicht.',
    factLabel: 'Schon gewusst?',
    fact: 'Das wichtigste Vorbild für den neugotischen Umbau war nicht eine böhmische Burg, sondern das englische Königsschloss Windsor. Die heutige Gestalt entstand über mehr als drei Jahrzehnte.',
    imageAlt: 'Neugotisches Schloss Hluboká mit Türmen und Zinnen, Blick auf die Hauptfassade',
    back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_US',
    title: 'Hluboká Castle – the Gothic Revival landmark inspired by Windsor | Europe Explorer',
    description: 'Discover Hluboká Castle: a 13th-century royal stronghold, its Schwarzenberg Gothic Revival transformation, the influence of Windsor and the landscaped park.',
    kicker: 'Romantic Gothic Revival above the Vltava',
    lead: 'Bright towers, battlements and richly articulated façades give Hluboká Castle the appearance of a storybook residence. Yet behind its striking silhouette lies the story of a royal stronghold, successive noble families and an ambitious transformation that made it one of the most distinctive Romantic landmarks in Czechia.',
    support: 'Explore the castle and its surroundings on the Europe Explorer map, and see how this historic residence sits within the landscape above the Vltava.',
    cta: 'Explore on the map',
    storyTitle: 'From royal stronghold to the Windsor of Bohemia',
    story: 'A royal guard castle was founded on a rocky promontory above the Vltava in the mid-13th century. Over the centuries it gradually changed, first becoming a Renaissance château and later a Baroque aristocratic residence. Its defining transformation came in the 19th century, when the Schwarzenberg family commissioned a Romantic Gothic Revival redesign. The principal inspiration was England’s royal Windsor Castle. The work lasted more than three decades and reshaped not only the building but also its park and surrounding landscape. The result is an architectural ensemble of towers, battlements and richly detailed façades, reflecting a Romantic vision of the medieval castle. Inside, the historic rooms still convey the grandeur of aristocratic life. The Schwarzenbergs left Hluboká at the end of 1939, and their property was nationalised in 1947.',
    factLabel: 'Did you know?',
    fact: 'The main model for Hluboká’s Gothic Revival transformation was not a Czech castle but England’s royal Windsor Castle. The present appearance took shape over more than three decades.',
    imageAlt: 'Gothic Revival Hluboká Castle with towers and battlements, view of the main façade',
    back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_ES',
    title: 'Castillo de Hluboká – la joya neogótica inspirada en Windsor | Europe Explorer',
    description: 'Descubre el castillo de Hluboká: una fortaleza real del siglo XIII, su transformación neogótica bajo los Schwarzenberg, la inspiración de Windsor y el parque.',
    kicker: 'Romanticismo neogótico sobre el Moldava',
    lead: 'Sus torres claras, almenas y fachadas llenas de detalles dan al castillo de Hluboká el aspecto de una residencia de cuento. Pero detrás de su silueta se esconde la historia de una fortaleza real, varias familias nobles y una gran transformación que lo convirtió en uno de los monumentos románticos más singulares de Chequia.',
    support: 'Explora el castillo y sus alrededores en el mapa de Europe Explorer y descubre cómo se integra esta residencia histórica en el paisaje sobre el Moldava.',
    cta: 'Explorar en el mapa',
    storyTitle: 'De fortaleza real al Windsor de Bohemia',
    story: 'A mediados del siglo XIII se construyó una fortaleza real de vigilancia sobre un promontorio rocoso junto al Moldava. Con el paso de los siglos se transformó primero en un castillo renacentista y después en una residencia aristocrática barroca. Su cambio más importante llegó en el siglo XIX, cuando los Schwarzenberg encargaron una reconstrucción romántica neogótica. El principal modelo fue el castillo real inglés de Windsor. Las obras duraron más de treinta años y transformaron tanto el edificio como el parque y el paisaje que lo rodea. Así nació un conjunto de torres, almenas y fachadas ricamente decoradas que evoca una imagen romántica de la Edad Media. Los interiores conservan el carácter representativo de una residencia nobiliaria. Los Schwarzenberg abandonaron el castillo a finales de 1939 y sus propiedades fueron nacionalizadas en 1947.',
    factLabel: '¿Sabías que…?',
    fact: 'El principal modelo de la reconstrucción neogótica no fue un castillo checo, sino el castillo real inglés de Windsor. La forma actual se creó durante más de tres décadas.',
    imageAlt: 'Castillo neogótico de Hluboká con torres y almenas, vista de la fachada principal',
    back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Château de Hluboká – le joyau néogothique inspiré de Windsor | Europe Explorer',
    description: 'Découvrez le château de Hluboká : forteresse royale du XIIIe siècle, transformation néogothique des Schwarzenberg, modèle de Windsor et parc paysager.',
    kicker: 'Le romantisme néogothique au-dessus de la Vltava',
    lead: 'Ses tours claires, ses créneaux et ses façades richement composées donnent au château de Hluboká l’allure d’une demeure de conte. Derrière cette silhouette se cache pourtant l’histoire d’une forteresse royale, de plusieurs familles nobles et d’une transformation ambitieuse qui en a fait l’un des monuments romantiques les plus singuliers de Tchéquie.',
    support: 'Explorez le château et ses environs sur la carte Europe Explorer et découvrez son inscription dans le paysage qui domine la Vltava.',
    cta: 'Explorer sur la carte',
    storyTitle: 'De forteresse royale au Windsor de Bohême',
    story: 'Au milieu du XIIIe siècle, une forteresse royale de garde fut fondée sur un promontoire rocheux dominant la Vltava. Au fil des siècles, elle devint d’abord un château Renaissance, puis une résidence aristocratique baroque. Sa transformation majeure eut lieu au XIXe siècle, lorsque les Schwarzenberg firent reconstruire Hluboká dans un style romantique néogothique. Le modèle principal était le château royal anglais de Windsor. Les travaux durèrent plus de trente ans et concernèrent autant le bâtiment que le parc et le paysage environnant. Il en résulta un ensemble de tours, de créneaux et de façades richement composées, évoquant une vision romantique du Moyen Âge. Les intérieurs témoignent encore du caractère prestigieux d’une résidence noble. Les Schwarzenberg quittèrent le château à la fin de 1939 et leurs biens furent nationalisés en 1947.',
    factLabel: 'Le saviez-vous ?',
    fact: 'Le modèle principal de la reconstruction néogothique n’était pas un château tchèque, mais le château royal anglais de Windsor. La silhouette actuelle prit forme pendant plus de trente ans.',
    imageAlt: 'Château néogothique de Hluboká avec ses tours et ses créneaux, vue de la façade principale',
    back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_IT',
    title: 'Castello di Hluboká – il gioiello neogotico ispirato a Windsor | Europe Explorer',
    description: 'Scopri il castello di Hluboká: fortezza reale del XIII secolo, ricostruzione neogotica degli Schwarzenberg, modello di Windsor e parco storico.',
    kicker: 'Romanticismo neogotico sopra la Moldava',
    lead: 'Le torri chiare, i merli e le facciate riccamente articolate conferiscono al castello di Hluboká l’aspetto di una residenza fiabesca. Dietro questa sagoma si cela però la storia di una fortezza reale, di diverse famiglie nobili e di una grande trasformazione che lo ha reso uno dei monumenti romantici più caratteristici della Cechia.',
    support: 'Esplora il castello e i suoi dintorni sulla mappa di Europe Explorer e osserva come questa residenza storica si inserisce nel paesaggio sopra la Moldava.',
    cta: 'Esplora sulla mappa',
    storyTitle: 'Da fortezza reale al Windsor della Boemia',
    story: 'A metà del XIII secolo, su uno sperone roccioso sopra la Moldava fu fondata una fortezza reale di guardia. Nei secoli successivi si trasformò prima in un castello rinascimentale e poi in una residenza aristocratica barocca. La svolta decisiva arrivò nel XIX secolo, quando gli Schwarzenberg ne promossero la ricostruzione romantica in stile neogotico. Il modello principale fu il castello reale inglese di Windsor. I lavori durarono più di trent’anni e interessarono non soltanto l’edificio, ma anche il parco e il paesaggio circostante. Nacque così un complesso di torri, merli e facciate riccamente articolate, ispirato a un’immagine romantica del Medioevo. Gli interni conservano il carattere rappresentativo di una residenza nobiliare. Gli Schwarzenberg lasciarono il castello alla fine del 1939 e i loro beni furono nazionalizzati nel 1947.',
    factLabel: 'Lo sapevi?',
    fact: 'Il modello principale della ricostruzione neogotica non fu un castello ceco, ma il castello reale inglese di Windsor. L’aspetto attuale prese forma in oltre trent’anni.',
    imageAlt: 'Castello neogotico di Hluboká con torri e merli, vista della facciata principale',
    back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Kasteel Hluboká – het neogotische juweel geïnspireerd op Windsor | Europe Explorer',
    description: 'Ontdek kasteel Hluboká: een koninklijke burcht uit de 13e eeuw, de neogotische verbouwing door de Schwarzenbergs, Windsor als voorbeeld en het landschapspark.',
    kicker: 'Romantische neogotiek boven de Moldau',
    lead: 'De lichte torens, kantelen en rijk gelede gevels geven kasteel Hluboká het uiterlijk van een sprookjesachtige residentie. Achter dat beeld schuilt echter het verhaal van een koninklijke burcht, verschillende adellijke families en een ingrijpende verbouwing die het kasteel tot een van de opvallendste romantische monumenten van Tsjechië maakte.',
    support: 'Ontdek het kasteel en de omgeving op de kaart van Europe Explorer en bekijk hoe deze historische residentie deel uitmaakt van het landschap boven de Moldau.',
    cta: 'Ontdek op de kaart',
    storyTitle: 'Van koninklijke burcht tot de Windsor van Bohemen',
    story: 'Halverwege de dertiende eeuw werd op een rotsachtige uitloper boven de Moldau een koninklijke wachtburcht gesticht. In de eeuwen daarna veranderde zij eerst in een renaissancekasteel en later in een barokke adellijke residentie. De grootste verandering vond plaats in de negentiende eeuw, toen de Schwarzenbergs Hluboká lieten verbouwen in romantische neogotische stijl. Het belangrijkste voorbeeld was het Engelse koninklijke Windsor Castle. De werkzaamheden duurden meer dan dertig jaar en omvatten niet alleen het kasteel, maar ook het park en het omliggende landschap. Zo ontstond een geheel van torens, kantelen en rijk gelede gevels dat een romantisch beeld van de middeleeuwen oproept. De interieurs tonen nog altijd de representatieve uitstraling van een adellijke residentie. De Schwarzenbergs verlieten het kasteel eind 1939; in 1947 werd hun bezit genationaliseerd.',
    factLabel: 'Wist je dat?',
    fact: 'Het belangrijkste voorbeeld voor de neogotische verbouwing was niet een Tsjechisch kasteel, maar het Engelse koninklijke Windsor Castle. De huidige vorm ontstond in ruim dertig jaar.',
    imageAlt: 'Neogotisch kasteel Hluboká met torens en kantelen, zicht op de voorgevel',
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
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Hluboká nad Vltavou',
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: Number(CENTER.lat), longitude: Number(CENTER.lon) }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'TouristAttraction',
      name: NAME,
      alternateName: 'Schloss Frauenberg',
      description: t.description,
      url: canonical,
      image: PHOTO.src,
      geo: { '@type': 'GeoCoordinates', latitude: Number(CENTER.lat), longitude: Number(CENTER.lon) },
      containedInPlace: { '@type': 'AdministrativeArea', name: REGION[lang] + ', ' + COUNTRY[lang] }
    },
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
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1000" height="667" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
