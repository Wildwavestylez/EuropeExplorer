// Force incremental static HTML refresh after the verified Wikimedia photo-index update d1a8a7e4.
const SITE = 'https://europe-explorer.org'
const SLUG = '/places/thuringia/zeulenroda-triebes'
const CENTER = { lat: '50.6522', lon: '11.9837', zoom: '14' }
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Zeulenroda-Triebes – durynské město u přehrady Zeulenroda | Europe Explorer",
    "description": "Objevte Zeulenroda-Triebes v Durynsku: klasicistní radnici, Karpfenpfeiferovu fontánu, historický Triebes a krajinu přehrady Zeulenroda.",
    "eyebrow": "NĚMECKO · DURYNSKO",
    "kicker": "Zeulenroda-Triebes – město na výšině u durynského moře",
    "lead": "Dvojměstí v Durynském Vogtlandu spojuje klasicistní městské centrum, řemeslnou historii a rozlehlou vodní krajinu přehrady Zeulenroda.",
    "hook": "Zeulenroda-Triebes leží ve východním Durynsku, v kopcovité krajině Durynského Vogtlandu. Dnešní dvojměstí vzniklo v roce 2006 spojením Zeulenrody a Triebes, dvou míst s odlišným historickým vývojem. Zeulenrodu charakterizuje výrazná klasicistní radnice, postavená v letech 1825–1827 podle plánů místního punčochářského podnikatele Christiana Heinricha Schoppera. Na náměstí připomíná místní humor a tradice Karpfenpfeiferova fontána. V Triebes stojí Winkelmannův dům, hrázděný a roubený historický objekt datovaný do roku 1617, který patří k nejstarším místním domům. Městské muzeum vypráví o řemeslech, punčochářství i typickém nábytku, které formovaly zdejší hospodářství. Za městem se rozprostírá přehrada Zeulenroda, často přezdívaná Zeulenrodaer Meer. Její zalesněné břehy, pláže a značené pěší trasy dávají městu neobvyklé spojení historického centra a vodní rekreace.",
    "factLabel": "Věděli jste?",
    "fact": "Zeulenroda a Triebes se spojily v jednu městskou obec 1. února 2006. Historické centrum Zeulenrody si přitom zachovalo svou výraznou klasicistní radnici.",
    "support": "Na mapě Europe Exploreru prozkoumejte centrum města, okolní vesnice i přehradu Zeulenroda a její zelené břehy.",
    "cta": "Prozkoumat město",
    "back": "Zpět na Europe Explorer",
    "tag": "MAPA OBJEVŮ",
    "tagline": "Místa, příběhy a nečekané objevy",
    "imageAlt": "Klasicistní radnice v Zeulenrodě, Durynsko"
  },
  "de": {
    "locale": "de_DE",
    "title": "Zeulenroda-Triebes – Thüringer Stadt am Zeulenrodaer Meer | Europe Explorer",
    "description": "Entdecke Zeulenroda-Triebes in Thüringen: das klassizistische Rathaus, den Karpfenpfeifer-Brunnen, das historische Triebes und die Landschaft der Talsperre Zeulenroda.",
    "eyebrow": "DEUTSCHLAND · THÜRINGEN",
    "kicker": "Zeulenroda-Triebes – Stadt auf der Höhe am Thüringer Meer",
    "lead": "Die Doppelstadt im Thüringer Vogtland verbindet ein klassizistisches Zentrum, eine traditionsreiche Handwerksgeschichte und die weite Wasserlandschaft der Talsperre Zeulenroda.",
    "hook": "Zeulenroda-Triebes liegt im Osten Thüringens, in der hügeligen Landschaft des Thüringer Vogtlands. Die heutige Doppelstadt entstand 2006 durch den Zusammenschluss von Zeulenroda und Triebes, zwei Orten mit eigener Geschichte. Zeulenroda prägt das eindrucksvolle klassizistische Rathaus, das 1825 bis 1827 nach Plänen des örtlichen Strumpfwarenunternehmers Christian Heinrich Schopper errichtet wurde. Auf dem Marktplatz erinnert der Karpfenpfeifer-Brunnen an eine lokale Figur mit augenzwinkernder Geschichte. In Triebes steht das Winkelmannsche Haus, ein historisches Fachwerk- und Blockhaus aus dem Jahr 1617. Das Stadtmuseum erzählt von Handwerk, Strumpfwirkerei und der für die Stadt typischen Möbeltradition. Außerhalb des Zentrums breitet sich die Talsperre Zeulenroda aus, oft auch „Zeulenrodaer Meer“ genannt. Bewaldete Ufer, Badeplätze und ausgewiesene Wanderwege machen den Ort zu einer ungewöhnlichen Verbindung aus kleinstädtischer Geschichte und Naturerlebnis.",
    "factLabel": "Schon gewusst?",
    "fact": "Zeulenroda und Triebes wurden am 1. Februar 2006 zu einer Stadt zusammengeschlossen. Das historische Zentrum Zeulenrodas bewahrt bis heute sein markantes klassizistisches Rathaus.",
    "support": "Erkunde auf der Europe-Explorer-Karte die Innenstadt, umliegende Orte und die Talsperre Zeulenroda mit ihren grünen Ufern.",
    "cta": "Stadt erkunden",
    "back": "Zurück zu Europe Explorer",
    "tag": "ENTDECKUNGSKARTE",
    "tagline": "Orte, Geschichten und unerwartete Entdeckungen",
    "imageAlt": "Klassizistisches Rathaus in Zeulenroda, Thüringen"
  },
  "en": {
    "locale": "en_US",
    "title": "Zeulenroda-Triebes – Thuringian town beside the Zeulenroda Reservoir | Europe Explorer",
    "description": "Explore Zeulenroda-Triebes in Thuringia: its neoclassical town hall, Karpfenpfeifer fountain, historic Triebes and the landscapes of the Zeulenroda Reservoir.",
    "eyebrow": "GERMANY · THURINGIA",
    "kicker": "Zeulenroda-Triebes – a hilltop town beside Thuringia’s lake country",
    "lead": "This twin town in the Thuringian Vogtland brings together a neoclassical town centre, a rich craft heritage and the broad waterside landscape of the Zeulenroda Reservoir.",
    "hook": "Zeulenroda-Triebes lies in eastern Thuringia, amid the rolling countryside of the Thuringian Vogtland. The present twin town was formed in 2006 by the merger of Zeulenroda and Triebes, two places with distinct histories. Zeulenroda is marked by its imposing neoclassical town hall, built between 1825 and 1827 to plans by local hosiery entrepreneur Christian Heinrich Schopper. The market square’s Karpfenpfeifer fountain recalls a character from local folklore with a playful story. In Triebes, the Winkelmann House is a historic timber-and-block building dating to 1617. The town museum explores local crafts, hosiery production and the furniture tradition that shaped the area’s economy. Beyond the centre stretches the Zeulenroda Reservoir, often nicknamed the “Zeulenroda Sea”. Its wooded shores, bathing areas and signed walking trails create an unusual blend of small-town heritage and waterside recreation.",
    "factLabel": "Did you know?",
    "fact": "Zeulenroda and Triebes became one municipality on 1 February 2006, while Zeulenroda’s historic centre retains its distinctive neoclassical town hall.",
    "support": "Explore the town centre, surrounding villages and the green shores of the Zeulenroda Reservoir on the Europe Explorer map.",
    "cta": "Explore the town",
    "back": "Back to Europe Explorer",
    "tag": "DISCOVERY MAP",
    "tagline": "Places, stories and unexpected discoveries",
    "imageAlt": "Neoclassical town hall in Zeulenroda, Thuringia"
  },
  "es": {
    "locale": "es_ES",
    "title": "Zeulenroda-Triebes – ciudad de Turingia junto al embalse de Zeulenroda | Europe Explorer",
    "description": "Descubre Zeulenroda-Triebes, en Turingia: su ayuntamiento neoclásico, la fuente Karpfenpfeifer, el histórico Triebes y el paisaje del embalse de Zeulenroda.",
    "eyebrow": "ALEMANIA · TURINGIA",
    "kicker": "Zeulenroda-Triebes – ciudad en altura junto al mar de Turingia",
    "lead": "Esta ciudad doble del Vogtland turingio combina un centro neoclásico, una tradición artesanal y el amplio paisaje acuático del embalse de Zeulenroda.",
    "hook": "Zeulenroda-Triebes se encuentra en el este de Turingia, entre las colinas del Vogtland turingio. La ciudad doble actual nació en 2006 al unirse Zeulenroda y Triebes, dos localidades con trayectorias históricas propias. Zeulenroda destaca por su imponente ayuntamiento neoclásico, construido entre 1825 y 1827 según los planos del empresario local de artículos de punto Christian Heinrich Schopper. En la plaza del mercado, la fuente Karpfenpfeifer recuerda una figura popular de la ciudad con una historia humorística. En Triebes se conserva la casa Winkelmann, un edificio histórico de entramado y madera fechado en 1617. El museo municipal presenta los oficios tradicionales, la producción de medias y la fabricación de muebles que marcaron la economía local. A las afueras se extiende el embalse de Zeulenroda, conocido también como el «mar de Zeulenroda». Sus orillas boscosas, zonas de baño y rutas señalizadas combinan patrimonio urbano y ocio junto al agua.",
    "factLabel": "¿Sabías que…?",
    "fact": "Zeulenroda y Triebes se unieron en un solo municipio el 1 de febrero de 2006. El centro histórico de Zeulenroda conserva su característico ayuntamiento neoclásico.",
    "support": "Explora en el mapa de Europe Explorer el centro urbano, los pueblos cercanos y las orillas verdes del embalse de Zeulenroda.",
    "cta": "Explorar la ciudad",
    "back": "Volver a Europe Explorer",
    "tag": "MAPA DE DESCUBRIMIENTOS",
    "tagline": "Lugares, historias y descubrimientos inesperados",
    "imageAlt": "Ayuntamiento neoclásico de Zeulenroda, Turingia"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Zeulenroda-Triebes – ville de Thuringe au bord du réservoir de Zeulenroda | Europe Explorer",
    "description": "Découvrez Zeulenroda-Triebes en Thuringe : son hôtel de ville néoclassique, la fontaine Karpfenpfeifer, le vieux Triebes et les paysages du réservoir de Zeulenroda.",
    "eyebrow": "ALLEMAGNE · THURINGE",
    "kicker": "Zeulenroda-Triebes – ville des hauteurs au bord du lac thuringien",
    "lead": "Cette ville double du Vogtland thuringien associe un centre néoclassique, une tradition artisanale et les vastes paysages aquatiques du réservoir de Zeulenroda.",
    "hook": "Zeulenroda-Triebes se situe dans l’est de la Thuringe, au cœur des collines du Vogtland thuringien. La ville double actuelle est née en 2006 de la fusion de Zeulenroda et Triebes, deux localités à l’histoire distincte. Zeulenroda est dominée par son imposant hôtel de ville néoclassique, construit entre 1825 et 1827 d’après les plans de Christian Heinrich Schopper, entrepreneur local dans la bonneterie. Sur la place du marché, la fontaine Karpfenpfeifer évoque un personnage populaire au récit plein d’humour. À Triebes se trouve la maison Winkelmann, bâtiment historique à pans de bois et en bois massif datant de 1617. Le musée municipal raconte les métiers traditionnels, la fabrication de bas et la tradition du mobilier qui ont marqué l’économie locale. À l’extérieur du centre s’étend le réservoir de Zeulenroda, surnommé le « lac de Zeulenroda ». Ses rives boisées, ses plages et ses sentiers balisés réunissent patrimoine urbain et loisirs au bord de l’eau.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Zeulenroda et Triebes ont fusionné en une seule commune le 1er février 2006. Le centre historique de Zeulenroda conserve son hôtel de ville néoclassique emblématique.",
    "support": "Explorez sur la carte Europe Explorer le centre-ville, les villages voisins et les rives verdoyantes du réservoir de Zeulenroda.",
    "cta": "Explorer la ville",
    "back": "Retour à Europe Explorer",
    "tag": "CARTE DES DÉCOUVERTES",
    "tagline": "Lieux, histoires et découvertes inattendues",
    "imageAlt": "Hôtel de ville néoclassique de Zeulenroda, Thuringe"
  },
  "it": {
    "locale": "it_IT",
    "title": "Zeulenroda-Triebes – città della Turingia sul bacino di Zeulenroda | Europe Explorer",
    "description": "Scopri Zeulenroda-Triebes in Turingia: il municipio neoclassico, la fontana Karpfenpfeifer, la storica Triebes e il paesaggio del bacino di Zeulenroda.",
    "eyebrow": "GERMANIA · TURINGIA",
    "kicker": "Zeulenroda-Triebes – città in altura tra le acque della Turingia",
    "lead": "Questa città doppia del Vogtland turingio unisce un centro neoclassico, una ricca tradizione artigiana e il vasto paesaggio del bacino di Zeulenroda.",
    "hook": "Zeulenroda-Triebes si trova nella Turingia orientale, tra le colline del Vogtland turingio. L’attuale città doppia nacque nel 2006 dall’unione di Zeulenroda e Triebes, due località dalla storia distinta. Zeulenroda è caratterizzata dall’imponente municipio neoclassico, costruito tra il 1825 e il 1827 su progetto dell’imprenditore locale della maglieria Christian Heinrich Schopper. Nella piazza del mercato, la fontana Karpfenpfeifer ricorda un personaggio popolare legato a una storia scherzosa. A Triebes si trova la casa Winkelmann, un edificio storico in legno e a graticcio datato 1617. Il museo cittadino racconta i mestieri tradizionali, la produzione di calze e la lavorazione dei mobili che hanno segnato l’economia locale. Fuori dal centro si estende il bacino di Zeulenroda, spesso soprannominato «mare di Zeulenroda». Le rive boscose, le aree balneari e i sentieri segnalati offrono un’insolita combinazione di storia cittadina e attività sul lago.",
    "factLabel": "Lo sapevi?",
    "fact": "Zeulenroda e Triebes si unirono in un unico comune il 1º febbraio 2006. Il centro storico di Zeulenroda conserva il suo caratteristico municipio neoclassico.",
    "support": "Esplora sulla mappa di Europe Explorer il centro, i villaggi vicini e le rive verdi del bacino di Zeulenroda.",
    "cta": "Esplora la città",
    "back": "Torna a Europe Explorer",
    "tag": "MAPPA DELLE SCOPERTE",
    "tagline": "Luoghi, storie e scoperte inaspettate",
    "imageAlt": "Municipio neoclassico di Zeulenroda, Turingia"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Zeulenroda-Triebes – Thüringer stad aan het stuwmeer van Zeulenroda | Europe Explorer",
    "description": "Ontdek Zeulenroda-Triebes in Thüringen: het neoklassieke stadhuis, de Karpfenpfeifer-fontein, het historische Triebes en het landschap van het stuwmeer.",
    "eyebrow": "DUITSLAND · THÜRINGEN",
    "kicker": "Zeulenroda-Triebes – stad op hoogte aan het Thüringer meer",
    "lead": "Deze dubbelstad in het Thüringer Vogtland combineert een neoklassiek centrum, een rijke ambachtelijke geschiedenis en het uitgestrekte waterlandschap van het stuwmeer van Zeulenroda.",
    "hook": "Zeulenroda-Triebes ligt in het oosten van Thüringen, in het glooiende landschap van het Thüringer Vogtland. De huidige dubbelstad ontstond in 2006 door de samenvoeging van Zeulenroda en Triebes, twee plaatsen met een eigen geschiedenis. Zeulenroda wordt gekenmerkt door het imposante neoklassieke stadhuis, gebouwd tussen 1825 en 1827 naar plannen van de plaatselijke kousenondernemer Christian Heinrich Schopper. Op het marktplein herinnert de Karpfenpfeifer-fontein aan een lokale figuur met een humoristisch verhaal. In Triebes staat het historische Winkelmann-huis, een houten vakwerk- en blokgebouw uit 1617. Het stadsmuseum vertelt over ambachten, kousenproductie en de meubeltraditie die de lokale economie vormgaven. Buiten het centrum ligt het stuwmeer van Zeulenroda, ook wel het ‘Zeulenrodaer Meer’ genoemd. De beboste oevers, zwemstranden en gemarkeerde wandelroutes verbinden stedelijk erfgoed met ontspanning aan het water.",
    "factLabel": "Wist je dat?",
    "fact": "Zeulenroda en Triebes werden op 1 februari 2006 één gemeente. Het historische centrum van Zeulenroda heeft zijn opvallende neoklassieke stadhuis behouden.",
    "support": "Ontdek op de Europe Explorer-kaart het centrum, omliggende dorpen en de groene oevers van het stuwmeer van Zeulenroda.",
    "cta": "Verken de stad",
    "back": "Terug naar Europe Explorer",
    "tag": "ONTDEKKINGSKAART",
    "tagline": "Plekken, verhalen en onverwachte ontdekkingen",
    "imageAlt": "Neoklassiek stadhuis in Zeulenroda, Thüringen"
  }
}
const FAQ = {
  "cs": {
    "faqTitle": "Časté otázky",
    "faq": [
      "Čím je Zeulenroda-Triebes známá?",
      "Město je známé klasicistní radnicí, řemeslnou a punčochářskou tradicí i přehradou Zeulenroda, která nabízí koupání a pěší výlety.",
      "Co stojí za návštěvu v Triebes?",
      "Winkelmannův dům z roku 1617 připomíná historickou zástavbu Triebes; další místní historii představuje městské muzeum."
    ]
  },
  "de": {
    "faqTitle": "Häufige Fragen",
    "faq": [
      "Wofür ist Zeulenroda-Triebes bekannt?",
      "Die Stadt ist für ihr klassizistisches Rathaus, ihre Handwerks- und Strumpfwirkereitradition sowie die Talsperre Zeulenroda mit Bade- und Wandermöglichkeiten bekannt.",
      "Was lohnt sich in Triebes?",
      "Das Winkelmannsche Haus von 1617 vermittelt einen Eindruck vom historischen Triebes; weitere lokale Geschichte zeigt das Stadtmuseum."
    ]
  },
  "en": {
    "faqTitle": "Frequently asked questions",
    "faq": [
      "What is Zeulenroda-Triebes known for?",
      "The town is known for its neoclassical town hall, craft and hosiery heritage, and the Zeulenroda Reservoir with swimming and walking opportunities.",
      "What is worth seeing in Triebes?",
      "The 1617 Winkelmann House offers a glimpse of historic Triebes, while the town museum presents more of the area’s local history."
    ]
  },
  "es": {
    "faqTitle": "Preguntas frecuentes",
    "faq": [
      "¿Por qué es conocida Zeulenroda-Triebes?",
      "La ciudad destaca por su ayuntamiento neoclásico, su tradición artesanal y textil, y el embalse de Zeulenroda, ideal para bañarse y caminar.",
      "¿Qué merece la pena visitar en Triebes?",
      "La casa Winkelmann de 1617 conserva el recuerdo del Triebes histórico; el museo municipal muestra más historia local."
    ]
  },
  "fr": {
    "faqTitle": "Questions fréquentes",
    "faq": [
      "Pourquoi Zeulenroda-Triebes est-elle connue ?",
      "La ville est réputée pour son hôtel de ville néoclassique, ses traditions artisanales et textiles, ainsi que le réservoir de Zeulenroda propice à la baignade et aux promenades.",
      "Que voir à Triebes ?",
      "La maison Winkelmann de 1617 témoigne du Triebes historique ; le musée municipal présente d’autres aspects de l’histoire locale."
    ]
  },
  "it": {
    "faqTitle": "Domande frequenti",
    "faq": [
      "Per cosa è nota Zeulenroda-Triebes?",
      "La città è nota per il municipio neoclassico, la tradizione artigiana e della maglieria e il bacino di Zeulenroda, ideale per nuotare e camminare.",
      "Cosa vale la pena vedere a Triebes?",
      "La casa Winkelmann del 1617 racconta la Triebes storica; il museo cittadino approfondisce la storia locale."
    ]
  },
  "nl": {
    "faqTitle": "Veelgestelde vragen",
    "faq": [
      "Waar staat Zeulenroda-Triebes om bekend?",
      "De stad staat bekend om het neoklassieke stadhuis, de ambachtelijke en kousenmakerstraditie en het stuwmeer van Zeulenroda met zwem- en wandelmogelijkheden.",
      "Wat is er te zien in Triebes?",
      "Het Winkelmann-huis uit 1617 geeft een beeld van het historische Triebes; het stadsmuseum vertelt meer over de lokale geschiedenis."
    ]
  }
}
const PHOTO = {src:"https://upload.wikimedia.org/wikipedia/commons/8/83/Rathaus_Zeulenroda.JPG",filePage:"https://commons.wikimedia.org/wiki/File:Rathaus_Zeulenroda.JPG",author:"Michael Sander",license:"CC BY-SA 3.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/3.0/"}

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
        { '@type': 'ListItem', position: 1, name: eyebrowParts[0], item: SITE + '/' + lang + '/places/germany' },
        { '@type': 'ListItem', position: 2, name: eyebrowParts[1], item: SITE + '/' + lang + '/places/germany/thueringen' },
        { '@type': 'ListItem', position: 3, name: 'Zeulenroda-Triebes', item: canonical }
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
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.faq dl{margin:0}.faq dt{font:600 16px Manrope,sans-serif;color:#e8c69f;margin:24px 0 8px}.faq dd{margin:0;color:#b9c6cf;font-size:15px;line-height:1.8}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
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
<figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="1600" height="1200" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.kicker)}</h2><p>${escapeHtml(t.hook)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${relatedHtml}
<section class="story faq" aria-labelledby="faq-title"><h2 id="faq-title">${escapeHtml(FAQ[lang].faqTitle)}</h2><dl><dt>${escapeHtml(FAQ[lang].faq[0])}</dt><dd>${escapeHtml(FAQ[lang].faq[1])}</dd><dt>${escapeHtml(FAQ[lang].faq[2])}</dt><dd>${escapeHtml(FAQ[lang].faq[3])}</dd></dl></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
