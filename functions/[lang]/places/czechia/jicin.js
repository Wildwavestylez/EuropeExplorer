const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/jicin'
const CENTER = { lat: '50.4368836', lon: '15.3516667', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/2/22/Czechia%2C_Jicin%2C_Wallenstein%27s_square_in_Spring.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Czechia,_Jicin,_Wallenstein%27s_square_in_Spring.jpg',
  author: 'David Paloch (Caroig)',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Jičín – Valdická brána, Valdštejnovo náměstí a město Albrechta z Valdštejna | Europe Explorer',
    description: 'Poznejte Jičín: Valdickou bránu, podloubí Valdštejnova náměstí a příběh města, které chtěl Albrecht z Valdštejna proměnit v reprezentativní rezidenci.',
    kicker: 'Město, které mělo být srdcem Valdštejnova vévodství',
    lead: 'Jičín si dodnes uchovává podobu města, které Albrecht z Valdštejna zamýšlel proměnit v reprezentativní centrum svého panství. Historickému náměstí vévodí 52 metrů vysoká Valdická brána, podloubí měšťanských domů a někdejší vévodský zámek.',
    support: 'Na mapě Europe Exploreru můžete objevovat historické centrum Jičína i další místa v okolí; mapové zajímavosti postupně doplňujeme.',
    cta: 'Prozkoumat Jičín na mapě',
    storyTitle: 'Valdštejnův velký plán, který město přežilo',
    story: 'Jičín je poprvé písemně doložen roku 1293 a jeho středověké dějiny spojily několik šlechtických rodů. Zásadní proměnu přinesl Albrecht z Valdštejna, který si po Bílé hoře zvolil město za centrum svého rozsáhlého frýdlantského panství. Italští architekti dostali za úkol vytvořit reprezentativní rezidenci: vznikal vévodský palác, koleje, klášterní areály i nová městská čtvrť. Plánovaná velkolepost měla pokračovat až k Valdštejnské lodžii a zahradám pod Zebínem. Vévoda však byl roku 1634 zavražděn v Chebu a stavební rozmach se zastavil. Jičín přesto uchoval mimořádně čitelné jádro tohoto záměru. Valdštejnovo náměstí obklopují domy s podloubím, vévodský zámek a kostel sv. Jakuba; nad průchodem mezi náměstími stojí renesanční Valdická brána. Ta vznikala v letech 1568–1578, tedy ještě před Valdštejnovou érou, a dnešní podobu získala po přestavbě roku 1840. Její ochoz nabízí pohled na město i krajinu Českého ráje.',
    factLabel: 'Věděli jste?',
    fact: 'Valdická brána měří 52 metrů. Na vyhlídkový ochoz vede 156 schodů a původně byla jednou ze tří městských bran.',
    imageAlt: 'Valdštejnovo náměstí v Jičíně s historickými podloubími a Valdickou bránou',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_DE',
    title: 'Jičín – Valditzer Tor, Wallensteinplatz und die Stadt Wallensteins | Europe Explorer',
    description: 'Entdecken Sie Jičín mit dem Valditzer Tor, den Arkaden am Wallensteinplatz und der Geschichte der Residenz, die Albrecht von Wallenstein plante.',
    kicker: 'Eine Stadt, die das Herz von Wallensteins Herzogtum werden sollte',
    lead: 'Jičín bewahrt bis heute den Charakter jener Stadt, die Albrecht von Wallenstein zu einem repräsentativen Zentrum seiner Herrschaft ausbauen wollte. Über dem historischen Platz erhebt sich das 52 Meter hohe Valditzer Tor; Arkadenhäuser und das ehemalige Schloss erzählen von seinen Plänen.',
    support: 'Auf der Europe-Explorer-Karte können Sie das historische Zentrum von Jičín und weitere Orte der Umgebung entdecken; die Karteninhalte werden schrittweise ergänzt.',
    cta: 'Jičín auf der Karte entdecken',
    storyTitle: 'Wallensteins großer Plan und die Stadt, die ihn überdauerte',
    story: 'Jičín wurde 1293 erstmals urkundlich erwähnt; seine mittelalterliche Geschichte war von mehreren Adelsfamilien geprägt. Eine entscheidende Wende brachte Albrecht von Wallenstein, der die Stadt nach der Schlacht am Weißen Berg zum Zentrum seiner weitläufigen Herrschaft Friedland machte. Italienische Architekten sollten eine repräsentative Residenz schaffen: Ein Herzogspalast, Schulen, Klosteranlagen und ein neues Stadtviertel entstanden. Der Plan reichte bis zur Wallenstein-Loggia und den Gärten am Fuß des Zebín. Doch 1634 wurde der Herzog in Eger ermordet, und der Bauboom kam zum Stillstand. Jičín bewahrt dennoch einen ungewöhnlich anschaulichen Kern dieses Vorhabens. Den Wallensteinplatz säumen Arkadenhäuser; dazu kommen das Schloss und die St.-Jakobs-Kirche. Zwischen den Plätzen erhebt sich das Renaissance-Valditzer Tor. Es entstand bereits 1568–1578, also vor Wallensteins Zeit, und erhielt sein heutiges Aussehen bei einem Umbau von 1840. Von der Galerie öffnet sich der Blick über die Stadt und die Landschaft des Böhmischen Paradieses.',
    factLabel: 'Wussten Sie schon?',
    fact: 'Das Valditzer Tor ist 52 Meter hoch. 156 Stufen führen zur Aussichtsgalerie; ursprünglich war es eines von drei Stadttoren.',
    imageAlt: 'Wallensteinplatz in Jičín mit historischen Arkadenhäusern und dem Valditzer Tor',
    back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_US',
    title: 'Jičín – Valdice Gate, Wallenstein Square and Wallenstein’s planned capital | Europe Explorer',
    description: 'Explore Jičín, from the Valdice Gate and arcaded Wallenstein Square to the story of the town Albrecht von Wallenstein planned as his grand residence.',
    kicker: 'The town intended as the heart of Wallenstein’s duchy',
    lead: 'Jičín still carries the shape of a town Albrecht von Wallenstein hoped to turn into a grand centre of power. Its historic square is framed by arcaded houses, the former ducal palace and the 52-metre Valdice Gate, a landmark that has watched over the town for centuries.',
    support: 'Explore historic Jičín and places around it on the Europe Explorer map; mapped points of interest are being added progressively.',
    cta: 'Explore Jičín on the map',
    storyTitle: 'Wallenstein’s grand vision and the town that outlived it',
    story: 'Jičín was first recorded in 1293, and its medieval history passed through the hands of several noble families. Its defining transformation began when Albrecht von Wallenstein made it the centre of his vast Duchy of Friedland after the Battle of White Mountain. Italian architects were invited to create a fitting residence: a ducal palace, schools, monasteries and a new quarter took shape. The ambition extended beyond the town centre to Wallenstein Loggia and gardens beneath Zebín Hill. But Wallenstein was assassinated in Eger in 1634, and the building programme stopped. Jičín nevertheless retains a remarkably legible outline of that unfinished vision. Arcaded burgher houses line Wallenstein Square beside the palace and the Church of St James. The Renaissance Valdice Gate rises between the main square and the smaller Žižkovo Square. Built in 1568–1578, before Wallenstein’s time, it gained its present appearance in an 1840 reconstruction. Its gallery offers views across the town and towards the landscapes of the Bohemian Paradise.',
    factLabel: 'Did you know?',
    fact: 'Valdice Gate stands 52 metres high. Its viewing gallery is reached by 156 steps, and it was originally one of three town gates.',
    imageAlt: 'Wallenstein Square in Jičín, with historic arcades and the Valdice Gate',
    back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_ES',
    title: 'Jičín – la puerta de Valdice, la plaza de Wallenstein y la ciudad de Albrecht | Europe Explorer',
    description: 'Descubre Jičín: la puerta de Valdice, los soportales de la plaza de Wallenstein y la historia de la ciudad que Albrecht von Wallenstein quiso convertir en residencia.',
    kicker: 'La ciudad que debía ser el corazón del ducado de Wallenstein',
    lead: 'Jičín conserva la imagen de la ciudad que Albrecht von Wallenstein quiso transformar en un centro representativo de su poder. La plaza histórica reúne casas porticadas, el antiguo palacio ducal y la puerta renacentista de Valdice, de 52 metros de altura.',
    support: 'En el mapa de Europe Explorer puedes explorar el centro histórico de Jičín y otros lugares de sus alrededores; añadimos puntos de interés progresivamente.',
    cta: 'Explorar Jičín en el mapa',
    storyTitle: 'El gran proyecto de Wallenstein y la ciudad que lo sobrevivió',
    story: 'Jičín aparece por primera vez en un documento de 1293 y durante la Edad Media pasó por las manos de varias familias nobles. Su transformación decisiva llegó cuando Albrecht von Wallenstein la convirtió en el centro de su extenso ducado de Friedland tras la batalla de la Montaña Blanca. Arquitectos italianos recibieron el encargo de crear una residencia representativa: se levantaron un palacio ducal, centros educativos, monasterios y un nuevo barrio. El proyecto también se extendía hasta la logia de Wallenstein y los jardines bajo la colina de Zebín. Pero el duque fue asesinado en Cheb en 1634 y las obras se detuvieron. Aun así, Jičín conserva una imagen muy clara de aquella ambición inacabada. Las casas con soportales rodean la plaza de Wallenstein, junto al palacio y la iglesia de Santiago. Entre la plaza principal y la de Žižkovo se alza la puerta renacentista de Valdice. Se construyó entre 1568 y 1578, antes de la época de Wallenstein, y adquirió su aspecto actual en la reforma de 1840. Desde su galería se contemplan la ciudad y los paisajes del Paraíso de Bohemia.',
    factLabel: '¿Sabías que…?',
    fact: 'La puerta de Valdice mide 52 metros. Para llegar a su galería panorámica hay que subir 156 escalones; fue una de las tres puertas de la ciudad.',
    imageAlt: 'Plaza de Wallenstein en Jičín con soportales históricos y la puerta de Valdice',
    back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Jičín – porte de Valdice, place Wallenstein et ville rêvée par Albrecht | Europe Explorer',
    description: 'Découvrez Jičín, sa porte de Valdice, les arcades de la place Wallenstein et l’histoire de la résidence que voulait créer Albrecht von Wallenstein.',
    kicker: 'La ville destinée à devenir le cœur du duché de Wallenstein',
    lead: 'Jičín conserve le visage d’une ville qu’Albrecht von Wallenstein voulait transformer en centre prestigieux de son pouvoir. Sa place historique réunit maisons à arcades, ancien palais ducal et porte Renaissance de Valdice, haute de 52 mètres.',
    support: 'La carte Europe Explorer permet de découvrir le centre historique de Jičín et les lieux des environs ; les points d’intérêt sont ajoutés progressivement.',
    cta: 'Explorer Jičín sur la carte',
    storyTitle: 'Le grand projet de Wallenstein et la ville qui lui a survécu',
    story: 'Jičín est mentionnée pour la première fois dans un document de 1293. Au Moyen Âge, plusieurs familles nobles façonnèrent son histoire. Sa transformation majeure commença lorsqu’Albrecht von Wallenstein en fit le centre de son vaste duché de Friedland après la bataille de la Montagne Blanche. Des architectes italiens furent chargés de créer une résidence digne de son rang : palais ducal, établissements scolaires, monastères et nouveau quartier sortirent de terre. Le projet se prolongeait jusqu’à la loggia de Wallenstein et aux jardins au pied du mont Zebín. Mais le duc fut assassiné à Eger en 1634 et les chantiers s’arrêtèrent. Jičín conserve pourtant une lecture étonnamment claire de cette ambition inachevée. Des maisons à arcades bordent la place Wallenstein, avec le palais et l’église Saint-Jacques. Entre la grande place et la place Žižkovo s’élève la porte Renaissance de Valdice. Construite entre 1568 et 1578, avant l’époque de Wallenstein, elle reçut son aspect actuel lors de la reconstruction de 1840. Sa galerie offre une vue sur la ville et les paysages du Paradis de Bohême.',
    factLabel: 'Le saviez-vous ?',
    fact: 'La porte de Valdice mesure 52 mètres. Il faut gravir 156 marches pour atteindre sa galerie ; elle était à l’origine l’une des trois portes de la ville.',
    imageAlt: 'Place Wallenstein à Jičín, avec ses arcades historiques et la porte de Valdice',
    back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_IT',
    title: 'Jičín – porta di Valdice, piazza Wallenstein e la città di Albrecht | Europe Explorer',
    description: 'Scopri Jičín: la porta di Valdice, i portici di piazza Wallenstein e la storia della città che Albrecht von Wallenstein voleva trasformare nella propria residenza.',
    kicker: 'La città destinata a diventare il cuore del ducato di Wallenstein',
    lead: 'Jičín conserva ancora l’impronta della città che Albrecht von Wallenstein voleva trasformare in un centro rappresentativo del suo potere. La piazza storica è circondata da case porticate, dall’antico palazzo ducale e dalla porta rinascimentale di Valdice, alta 52 metri.',
    support: 'Sulla mappa di Europe Explorer puoi esplorare il centro storico di Jičín e altri luoghi nei dintorni; i punti di interesse vengono aggiunti progressivamente.',
    cta: 'Esplora Jičín sulla mappa',
    storyTitle: 'Il grande progetto di Wallenstein e la città che gli sopravvisse',
    story: 'Jičín compare per la prima volta in un documento del 1293 e nel Medioevo passò sotto diverse famiglie nobili. La svolta arrivò quando Albrecht von Wallenstein la scelse come centro del vasto ducato di Friedland dopo la battaglia della Montagna Bianca. Architetti italiani furono incaricati di creare una residenza degna del nuovo potere: sorsero un palazzo ducale, scuole, monasteri e un nuovo quartiere. Il progetto proseguiva fino alla loggia di Wallenstein e ai giardini ai piedi del colle Zebín. Ma il duca fu assassinato a Cheb nel 1634 e i lavori si fermarono. Jičín conserva tuttavia un’impronta leggibile di quell’ambizione incompiuta. Case con portici circondano piazza Wallenstein, insieme al palazzo e alla chiesa di San Giacomo. Tra la piazza principale e piazza Žižkovo si innalza la porta rinascimentale di Valdice. Fu costruita tra il 1568 e il 1578, prima dell’epoca di Wallenstein, e assunse l’aspetto attuale con la ricostruzione del 1840. Dalla galleria si ammirano la città e i paesaggi del Paradiso Boemo.',
    factLabel: 'Lo sapevi?',
    fact: 'La porta di Valdice è alta 52 metri. Per raggiungere la galleria panoramica si salgono 156 gradini; in origine era una delle tre porte cittadine.',
    imageAlt: 'Piazza Wallenstein a Jičín, con portici storici e la porta di Valdice',
    back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Jičín – de Valdicepoort, het Wallensteinplein en de stad van Albrecht | Europe Explorer',
    description: 'Ontdek Jičín: de Valdicepoort, de arcaden van het Wallensteinplein en het verhaal van de stad die Albrecht von Wallenstein tot zijn residentie wilde maken.',
    kicker: 'De stad die het hart van Wallensteins hertogdom moest worden',
    lead: 'Jičín bewaart nog altijd het karakter van de stad die Albrecht von Wallenstein wilde uitbouwen tot een representatief machtscentrum. Het historische plein wordt omringd door huizen met arcaden, het voormalige hertogelijke paleis en de 52 meter hoge renaissancepoort van Valdice.',
    support: 'Op de Europe Explorer-kaart kun je het historische centrum van Jičín en andere plekken in de omgeving ontdekken; kaartpunten worden geleidelijk toegevoegd.',
    cta: 'Ontdek Jičín op de kaart',
    storyTitle: 'Wallensteins grootse plan en de stad die het overleefde',
    story: 'Jičín werd voor het eerst schriftelijk vermeld in 1293 en wisselde in de middeleeuwen tussen verschillende adellijke families. De grote verandering begon toen Albrecht von Wallenstein de stad na de Slag op de Witte Berg koos als centrum van zijn uitgestrekte hertogdom Friedland. Italiaanse architecten kregen de opdracht een vorstelijke residentie te ontwerpen: een hertogelijk paleis, scholen, kloosters en een nieuwe stadswijk verrezen. Het plan liep door tot de Wallensteinloggia en de tuinen aan de voet van de heuvel Zebín. Maar de hertog werd in 1634 in Cheb vermoord en de bouw kwam tot stilstand. Toch is de contour van zijn onvoltooide ambitie in Jičín nog goed zichtbaar. Huizen met arcaden omringen het Wallensteinplein, samen met het paleis en de Sint-Jacobskerk. Tussen het grote plein en het kleinere Žižkovo-plein staat de renaissancepoort van Valdice. Die werd gebouwd tussen 1568 en 1578, vóór Wallensteins tijd, en kreeg haar huidige vorm bij een verbouwing in 1840. Vanaf de galerij kijk je uit over de stad en het landschap van het Boheems Paradijs.',
    factLabel: 'Wist je dat?',
    fact: 'De Valdicepoort is 52 meter hoog. Naar de uitkijkgalerij leiden 156 treden; oorspronkelijk was de poort een van de drie stadspoorten.',
    imageAlt: 'Wallensteinplein in Jičín met historische arcaden en de Valdicepoort',
    back: 'Terug naar Europe Explorer'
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
    { '@type':'ListItem', position:2, name:'Jičín', item:canonical }
  ]
  const jsonLd = [
    { '@context':'https://schema.org', '@type':'City', name:'Jičín', alternateName:['Jitschin','Gitschin'], description:t.description, url:canonical, geo:{ '@type':'GeoCoordinates', latitude:50.4368836, longitude:15.3516667 }, containedInPlace:{ '@type':'AdministrativeArea', name:'Královéhradecký kraj, Czechia' } },
    { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:breadcrumbItems }
  ]
  const html = \`<!doctype html>
<html lang="\${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>\${escapeHtml(t.title)}</title><meta name="description" content="\${escapeHtml(t.description)}">
<link rel="canonical" href="\${canonical}"><link rel="alternate" hreflang="x-default" href="\${SITE}/en\${SLUG}">\${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="\${t.locale}"><meta property="og:title" content="\${escapeHtml(t.title)}"><meta property="og:description" content="\${escapeHtml(t.description)}"><meta property="og:url" content="\${canonical}"><meta property="og:image" content="\${PHOTO.src}"><meta property="og:image:alt" content="\${escapeHtml(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="\${PHOTO.src}">
<script type="application/ld+json">\${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script>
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
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">\${languageLinks}</nav></header>
<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/\${lang}/places/czechia">\${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">Jičín</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">\${escapeHtml(t.kicker)}</div><h1>Jičín</h1><p class="lead">\${escapeHtml(t.lead)}</p><p class="map-support">\${escapeHtml(t.support)}</p><a class="cta" href="\${mapUrl(lang)}">\${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="\${PHOTO.src}" width="1280" height="960" alt="\${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: \${PHOTO.author} · <a href="\${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="\${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">\${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">\${escapeHtml(t.storyTitle)}</h2><p>\${escapeHtml(t.story)}</p><div class="fact"><strong>\${escapeHtml(t.factLabel)}</strong> \${escapeHtml(t.fact)}</div></article></section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/\${lang}/places/czechia">\${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>\`
  return new Response(html, { headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'} })
}
