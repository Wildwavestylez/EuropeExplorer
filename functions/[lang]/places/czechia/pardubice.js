const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/pardubice'
const CENTER = { lat: '50.0383643', lon: '15.7790772', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Pardubice%2C_z%C3%A1mek%2C_hlavn%C3%AD_fas%C3%A1da_a_hodinov%C3%A1_v%C4%9B%C5%BE.jpg/960px-Pardubice%2C_z%C3%A1mek%2C_hlavn%C3%AD_fas%C3%A1da_a_hodinov%C3%A1_v%C4%9B%C5%BE.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Pardubice,_z%C3%A1mek,_hlavn%C3%AD_fas%C3%A1da_a_hodinov%C3%A1_v%C4%9B%C5%BE.jpg',
  author: 'Palickap',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Pardubice – renesanční zámek Pernštejnů a Zelená brána | Europe Explorer",
    "description": "Poznejte Pardubice: renesanční zámek Pernštejnů, historické Pernštýnské náměstí a téměř šedesátimetrovou Zelenou bránu.",
    "kicker": "Město, které se za Pernštejnů rozzářilo renesancí",
    "lead": "Pardubice nejsou jen městem perníku a Velké pardubické. Jejich historické centrum utvářel rod Pernštejnů: renesanční zámek, zdobené měšťanské domy a Zelená brána dodnes připomínají dobu, kdy se z města stalo reprezentativní sídlo mocného panství.",
    "support": "Na mapě Europe Exploreru můžete objevovat historické centrum Pardubic i další místa v okolí; mapové zajímavosti postupně doplňujeme.",
    "cta": "Prozkoumat Pardubice na mapě",
    "storyTitle": "Pernštejnská proměna města",
    "story": "Pardubice se začaly výrazně proměňovat poté, co Vilém z Pernštejna roku 1491 získal zdejší panství a zvolil město za centrum své rozsáhlé državy. Z původního vodního hradu nechal vybudovat reprezentativní rezidenci, kterou obklopil mohutným pozdně gotickým opevněním s rondely a valy. Přestavbu po jeho smrti dokončili synové; v interiérech se dochovaly raně renesanční malby a kazetové stropy, zatímco průčelí získala typickou sgrafitovou výzdobu. Roku 1560 Pernštejnové panství prodali králi, ale jejich stavební odkaz zůstal v centru města. Nad Pernštýnským náměstím se zvedá Zelená brána, téměř šedesátimetrová věž s reliéfem podle návrhu Mikoláše Alše. Pardubice tak spojují neobvykle zachovalý hradní areál s městskou renesancí, která dodnes určuje jejich tvář.",
    "factLabel": "Věděli jste?",
    "fact": "Zelená brána měří téměř 60 metrů. Na vyhlídkovou věž vede 154 schodů a za dobré viditelnosti odtud uvidíte také Kunětickou horu.",
    "imageAlt": "Renesanční zámek Pardubice s výraznou hodinovou věží a sgrafitovou výzdobou",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Pardubitz – Renaissance-Schloss der Pernsteiner und Grünes Tor | Europe Explorer",
    "description": "Entdecken Sie Pardubitz mit dem Renaissance-Schloss der Pernsteiner, dem historischen Pernsteinplatz und dem fast 60 Meter hohen Grünen Tor.",
    "kicker": "Eine Stadt, die unter den Pernsteinern zur Renaissance erblühte",
    "lead": "Pardubitz ist mehr als Lebkuchen und das berühmte Pferderennen. Die historische Altstadt wurde von den Pernsteinern geprägt: Das Renaissanceschloss, reich verzierte Bürgerhäuser und das Grüne Tor erinnern an die Zeit, als die Stadt zum repräsentativen Mittelpunkt einer mächtigen Herrschaft wurde.",
    "support": "Auf der Europe-Explorer-Karte können Sie die historische Altstadt von Pardubitz und weitere Orte der Umgebung entdecken; die Karteninhalte werden schrittweise ergänzt.",
    "cta": "Pardubitz auf der Karte entdecken",
    "storyTitle": "Wie die Pernsteiner die Stadt verwandelten",
    "story": "Pardubitz veränderte sich, als Wilhelm von Pernstein 1491 die Herrschaft erwarb und die Stadt zum Zentrum seines Besitzes machte. Aus der älteren Wasserburg ließ er eine repräsentative Residenz errichten, geschützt durch spätgotische Rondelle und Erdwälle. Seine Söhne setzten den Umbau fort. Im Inneren blieben frühe Renaissance-Malereien und Kassettendecken erhalten; die Fassaden erhielten ihren Sgraffitoschmuck. 1560 verkauften die Pernsteiner die Herrschaft an die Krone, doch ihr Erbe prägt das Zentrum bis heute. Über dem Pernsteinplatz erhebt sich das Grüne Tor, ein fast sechzig Meter hoher Turm mit einem Relief nach einem Entwurf von Mikoláš Aleš. Pardubitz verbindet eine ungewöhnlich gut erhaltene Schlossanlage mit einem Renaissance-Stadtbild.",
    "factLabel": "Schon gewusst?",
    "fact": "Das Grüne Tor ist fast 60 Meter hoch. 154 Stufen führen zur Aussichtsgalerie, von der bei guter Sicht auch die Burg Kunětická hora zu sehen ist.",
    "imageAlt": "Das Renaissance-Schloss Pardubitz mit Uhrturm und Sgraffito-Fassade",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Pardubice – the Pernštejn Renaissance château and the Green Gate | Europe Explorer",
    "description": "Discover Pardubice, from the Pernštejn Renaissance château and historic Pernštejn Square to the nearly 60-metre Green Gate.",
    "kicker": "A town transformed by the Renaissance vision of the Pernštejns",
    "lead": "Pardubice is known for gingerbread and its famous steeplechase, but its historic centre tells another story. The Pernštejn family shaped the town with a remarkable Renaissance château, ornate burgher houses and the Green Gate, landmarks that recall the years when Pardubice became the centre of a powerful estate.",
    "support": "Explore Pardubice’s historic centre and other nearby places on the Europe Explorer map; mapped discoveries are being added progressively.",
    "cta": "Explore Pardubice on the map",
    "storyTitle": "The Pernštejn transformation",
    "story": "Pardubice changed after William of Pernštejn acquired the estate in 1491 and made the town the centre of his domain. He transformed the moated castle into a grand residence, protected by late-Gothic roundels and earth ramparts. His sons continued the work. Early Renaissance wall paintings and coffered ceilings survive inside, while the façades gained their distinctive sgraffito decoration. The Pernštejns sold the estate to the Crown in 1560, but their legacy still shapes the centre. Above Pernštejn Square rises the Green Gate, a tower almost sixty metres high, with a relief based on a design by Mikoláš Aleš. Pardubice combines an unusually intact castle complex with a distinctive Renaissance townscape.",
    "factLabel": "Did you know?",
    "fact": "The Green Gate is almost 60 metres high. Its viewing gallery is reached by 154 steps and offers views towards Kunětická hora on a clear day.",
    "imageAlt": "Pardubice Renaissance château with its distinctive clock tower and sgraffito façade",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Pardubice – el palacio renacentista de los Pernštejn y la Puerta Verde | Europe Explorer",
    "description": "Descubre Pardubice, su palacio renacentista, la histórica plaza Pernštejn y la Puerta Verde, de casi 60 metros de altura.",
    "kicker": "Una ciudad transformada por el Renacimiento de los Pernštejn",
    "lead": "Pardubice es conocida por su pan de jengibre y su célebre carrera de obstáculos, pero su centro histórico cuenta otra historia. La familia Pernštejn dejó su huella en el palacio renacentista, las casas burguesas decoradas y la Puerta Verde, recuerdos de la época en que la ciudad se convirtió en el centro de un poderoso señorío.",
    "support": "En el mapa de Europe Explorer puedes descubrir el centro histórico de Pardubice y otros lugares de sus alrededores; los puntos de interés se incorporan progresivamente.",
    "cta": "Explorar Pardubice en el mapa",
    "storyTitle": "La transformación de los Pernštejn",
    "story": "Pardubice cambió cuando Guillermo de Pernštejn adquirió el señorío en 1491 y convirtió la ciudad en el centro de sus dominios. Transformó el antiguo castillo de agua en una residencia representativa, protegida por baluartes circulares y terraplenes tardogóticos. Sus hijos continuaron las obras. En el interior se conservan pinturas murales y techos artesonados del primer Renacimiento; las fachadas recibieron su decoración de esgrafiado. En 1560 los Pernštejn vendieron el señorío a la Corona, pero su legado sigue definiendo el centro. Sobre la plaza Pernštejn se alza la Puerta Verde, una torre de casi sesenta metros con un relieve basado en un diseño de Mikoláš Aleš. Pardubice reúne un castillo excepcionalmente bien conservado y un paisaje urbano renacentista.",
    "factLabel": "¿Sabías que…?",
    "fact": "La Puerta Verde mide casi 60 metros. Hay que subir 154 escalones para llegar a su mirador, desde donde se divisa Kunětická hora cuando el cielo está despejado.",
    "imageAlt": "Palacio renacentista de Pardubice con su característica torre del reloj y decoración de esgrafiado",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Pardubice – le château Renaissance des Pernštejn et la Porte Verte | Europe Explorer",
    "description": "Découvrez Pardubice, son château Renaissance, la place Pernštejn et la Porte Verte, une tour de près de 60 mètres.",
    "kicker": "Une ville métamorphosée par la Renaissance des Pernštejn",
    "lead": "Pardubice est connue pour son pain d’épices et sa célèbre course hippique, mais son centre historique raconte une autre histoire. La famille Pernštejn a façonné la ville avec un château Renaissance remarquable, des maisons bourgeoises ornées et la Porte Verte, témoins de l’époque où Pardubice devint le centre d’un puissant domaine.",
    "support": "La carte Europe Explorer vous permet de découvrir le centre historique de Pardubice et d’autres lieux des environs ; les points d’intérêt sont ajoutés progressivement.",
    "cta": "Explorer Pardubice sur la carte",
    "storyTitle": "La transformation des Pernštejn",
    "story": "Pardubice connut une profonde transformation lorsque Guillaume de Pernštejn acquit le domaine en 1491 et choisit la ville comme centre de ses possessions. Il fit du château entouré d’eau une résidence prestigieuse, protégée par des bastions circulaires et des remparts de terre de style gothique tardif. Ses fils poursuivirent les travaux. À l’intérieur subsistent des peintures murales et des plafonds à caissons du début de la Renaissance ; les façades reçurent leur décor en sgraffite. En 1560, les Pernštejn vendirent le domaine à la Couronne, mais leur héritage marque toujours le centre. Au-dessus de la place Pernštejn s’élève la Porte Verte, une tour de près de soixante mètres ornée d’un relief inspiré de Mikoláš Aleš. Pardubice associe un château remarquablement préservé à un paysage urbain Renaissance.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La Porte Verte mesure près de 60 mètres. Ses 154 marches mènent à une galerie offrant, par temps clair, une vue sur Kunětická hora.",
    "imageAlt": "Le château Renaissance de Pardubice et sa tour horloge caractéristique",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Pardubice – il castello rinascimentale dei Pernštejn e la Porta Verde | Europe Explorer",
    "description": "Scopri Pardubice, il castello rinascimentale dei Pernštejn, la storica piazza Pernštejn e la Porta Verde alta quasi 60 metri.",
    "kicker": "Una città trasformata dal Rinascimento dei Pernštejn",
    "lead": "Pardubice è famosa per il pan di zenzero e la sua celebre corsa ippica, ma il centro storico racconta un’altra storia. La famiglia Pernštejn ha lasciato il segno con un castello rinascimentale, case borghesi decorate e la Porta Verde, testimonianze dell’epoca in cui la città divenne il centro di un vasto dominio.",
    "support": "Sulla mappa di Europe Explorer puoi scoprire il centro storico di Pardubice e altri luoghi nei dintorni; i punti d’interesse vengono aggiunti progressivamente.",
    "cta": "Esplora Pardubice sulla mappa",
    "storyTitle": "La trasformazione dei Pernštejn",
    "story": "Pardubice cambiò quando Guglielmo di Pernštejn acquistò il dominio nel 1491 e scelse la città come centro dei suoi possedimenti. Trasformò l’antico castello d’acqua in una residenza rappresentativa, protetta da bastioni circolari e terrapieni tardogotici. I figli proseguirono i lavori. All’interno si sono conservati dipinti murali e soffitti a cassettoni del primo Rinascimento; le facciate furono decorate con lo sgraffito. Nel 1560 i Pernštejn vendettero il dominio alla Corona, ma la loro eredità è ancora evidente nel centro. Sopra piazza Pernštejn si innalza la Porta Verde, una torre alta quasi sessanta metri con un rilievo ispirato a Mikoláš Aleš. Pardubice unisce un castello eccezionalmente integro a un paesaggio urbano rinascimentale.",
    "factLabel": "Lo sapevi?",
    "fact": "La Porta Verde è alta quasi 60 metri. Per raggiungere la galleria panoramica bisogna salire 154 gradini; nelle giornate limpide si vede anche Kunětická hora.",
    "imageAlt": "Il castello rinascimentale di Pardubice con la sua caratteristica torre dell’orologio",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Pardubice – het renaissancekasteel van de Pernštejns en de Groene Poort | Europe Explorer",
    "description": "Ontdek Pardubice met het renaissancekasteel van de Pernštejns, het historische Pernštejnplein en de bijna 60 meter hoge Groene Poort.",
    "kicker": "Een stad die door de renaissancevisie van de Pernštejns veranderde",
    "lead": "Pardubice is bekend om zijn peperkoek en de beroemde paardenrace, maar het historische centrum vertelt nog een ander verhaal. De familie Pernštejn drukte haar stempel op de stad met een renaissancekasteel, rijk versierde burgerhuizen en de Groene Poort, herinneringen aan de tijd waarin Pardubice het centrum van een machtig landgoed werd.",
    "support": "Op de Europe Explorer-kaart kun je het historische centrum van Pardubice en andere plekken in de omgeving ontdekken; kaartpunten worden geleidelijk toegevoegd.",
    "cta": "Ontdek Pardubice op de kaart",
    "storyTitle": "De transformatie onder de Pernštejns",
    "story": "Pardubice veranderde toen Willem van Pernštejn het landgoed in 1491 verwierf en de stad tot middelpunt van zijn bezit maakte. Hij liet het oude waterkasteel ombouwen tot een representatieve residentie, beschermd door laatgotische bastions en aarden wallen. Zijn zonen zetten de verbouwing voort. Binnen bleven vroeg-renaissancistische muurschilderingen en cassetteplafonds bewaard; de gevels kregen hun kenmerkende sgrafittoversiering. In 1560 verkochten de Pernštejns het landgoed aan de Kroon, maar hun erfenis bepaalt nog altijd het centrum. Boven het Pernštejnplein rijst de Groene Poort op, een toren van bijna zestig meter met een reliëf naar een ontwerp van Mikoláš Aleš. Pardubice verenigt een uitzonderlijk gaaf kasteelcomplex met een renaissancistisch stadsbeeld.",
    "factLabel": "Wist je dat?",
    "fact": "De Groene Poort is bijna 60 meter hoog. Via 154 treden bereik je het uitzichtplatform, met bij helder weer zicht op Kunětická hora.",
    "imageAlt": "Het renaissancekasteel van Pardubice met zijn kenmerkende klokkentoren en sgrafittogevel",
    "back": "Terug naar Europe Explorer"
  }
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char])
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view:'map', country:'CZ', lat:CENTER.lat, lon:CENTER.lon, zoom:CENTER.zoom, lang })
  return '/?' + params.toString()
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status:404, headers:{'content-type':'text/plain; charset=utf-8'} })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumbItems = [
    { '@type':'ListItem', position:1, name:COUNTRY[lang], item:SITE + '/' + lang + '/places/czechia' },
    { '@type':'ListItem', position:2, name:'Pardubice', item:canonical }
  ]
  const jsonLd = [
    { '@context':'https://schema.org', '@type':'City', name:'Pardubice', alternateName:['Pardubitz'], description:t.description, url:canonical, geo:{ '@type':'GeoCoordinates', latitude:50.0383643, longitude:15.7790772 }, containedInPlace:{ '@type':'AdministrativeArea', name:'Pardubický kraj, Czechia' } },
    { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:breadcrumbItems }
  ]
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:48px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:30px 22px 34px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">Pardubice</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Pardubice</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="720" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'} })
}
