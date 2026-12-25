import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

// Map focus: historic centre of Burg bei Magdeburg, near the old town and Stendal Gate.
// Seven localized editorial versions, a verified landmark photo, and global nearest-eight discovery.

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/germany/burg-bei-magdeburg'
const DESTINATION_ID = 'de-burg-bei-magdeburg'
const CENTER = { lat: '52.2718', lon: '11.8558', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/germany'
const REGION_PATH = '/places/germany/saxony-anhalt'
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Burg%20%28bei%20Magdeburg%29%2C%20der%20Roland.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Burg_(bei_Magdeburg),_der_Roland.jpg',
  author: 'Dguendel',
  license: 'CC BY 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
  width: 2551,
  height: 1701
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_DE",
    "country": "Německo",
    "region": "Sasko-Anhaltsko",
    "title": "Burg bei Magdeburg – město věží, románských kostelů a historického Rolanda | Europe Explorer",
    "description": "Objevte Burg bei Magdeburg, historické město Jerichower Land s berlínskou městskou bránou, románskými kostely, Rolandem a zelenými parky.",
    "kicker": "Jerichower Land · město věží, bran a zahrad",
    "lead": "Burg bei Magdeburg je starobylé město v Sasku-Anhaltsku, kde středověké věže a románské kostely doplňují historická radnice, městský Roland a rozlehlé parky.",
    "support": "Prozkoumejte Berliner Torturm, kostely sv. Nikolaje a Unser Lieben Frauen, Rolanda i zelené parky na mapě Europe Exploreru.",
    "cta": "Prozkoumat Burg bei Magdeburg na mapě",
    "storyTitle": "Město, které si uchovalo středověké věže i zahradní promenády",
    "factLabel": "Věděli jste?",
    "fact": "Burg je jedním ze saskoanhaltských Rolandových měst; jeho kamenný Roland na Rolandplatz měří přibližně 5,6 metru a váží 12 tun.",
    "imageAlt": "Historické centrum Burg bei Magdeburg s městským Rolandem",
    "back": "Zpět na Europe Explorer",
    "story": "Burg bei Magdeburg se v písemných pramenech objevuje už roku 948 jako centrum někdejšího hradského okrsku. Ve 12. století sem přicházeli osadníci především z Nizozemska a Belgie a místní městské právo, známé jako jus Burgense, se později promítlo do Burger Landrechtu. Obchod s plátnem a obilím přinesl městu prosperitu, ale také spory s Magdeburkem o obchodní výsady. Z původních hlavních bran opevnění se dochovala Brandenburgská brána, později nazývaná Berliner Torturm; ve městě zůstaly také další historické věže. Siluetu starého Burg utvářejí dvě pozoruhodné sakrální stavby: románská Nicolaikirche, jejíž počátky se kladou do 12. století, a gotický kostel Unser Lieben Frauen. Na Rolandplatz připomíná městská svoboda monumentální kamenný Roland, zatímco radnice uchovává torzo starší sochy a příběhy místních legend. Burg dnes spojuje středověké dědictví s klidnými parky, zahradami a promenádami, které dávají historickému centru nečekaně zelený charakter."
  },
  "de": {
    "locale": "de_DE",
    "country": "Deutschland",
    "region": "Sachsen-Anhalt",
    "title": "Burg bei Magdeburg – Stadt der Türme, romanischen Kirchen und des Rolands | Europe Explorer",
    "description": "Entdecken Sie Burg bei Magdeburg im Jerichower Land mit Berliner Torturm, romanischen Kirchen, Rolandfigur, historischem Rathaus und grünen Parkanlagen.",
    "kicker": "Jerichower Land · Stadt der Türme, Tore und Gärten",
    "lead": "Burg bei Magdeburg ist eine traditionsreiche Stadt in Sachsen-Anhalt, in der mittelalterliche Türme und romanische Kirchen auf ein historisches Rathaus, den steinernen Roland und grüne Parklandschaften treffen.",
    "support": "Entdecken Sie Berliner Torturm, Nicolaikirche, Kirche Unser Lieben Frauen, Roland und die historischen Parks auf der Europe-Explorer-Karte.",
    "cta": "Burg bei Magdeburg auf der Karte entdecken",
    "storyTitle": "Mittelalterliche Türme und grüne Gartenachsen",
    "factLabel": "Schon gewusst?",
    "fact": "Burg gehört zu den Rolandstädten Sachsen-Anhalts. Der steinerne Roland auf dem Rolandplatz ist etwa 5,6 Meter hoch und wiegt rund zwölf Tonnen.",
    "imageAlt": "Historische Altstadt von Burg bei Magdeburg mit der Rolandfigur",
    "back": "Zurück zu Europe Explorer",
    "story": "Burg bei Magdeburg wird bereits 948 in einer Stiftungsurkunde Kaiser Ottos I. für das Bistum Brandenburg als Zentrum eines Burgwards erwähnt. Im 12. Jahrhundert kamen zahlreiche Siedler vor allem aus den Niederlanden und Belgien hinzu. Für die Stadt entwickelte sich ein eigenes Recht, das jus Burgense, dessen Regeln später in das Burger Landrecht aus der Mitte des 13. Jahrhunderts einflossen. Handel mit Tuchen und Weizen brachte Wohlstand, führte aber auch zu Auseinandersetzungen mit Magdeburg um Stapelrechte. Von den einstigen Haupttoren der Stadtbefestigung blieb das Brandenburgische Tor erhalten, das später Berliner Torturm genannt wurde. Mehrere weitere Türme prägen noch heute die Altstadt. Zu den markanten Kirchen gehören die romanische Nicolaikirche, deren Baugeschichte bis ins 12. Jahrhundert zurückreicht, und die gotische Kirche Unser Lieben Frauen. Auf dem Rolandplatz erinnert die große steinerne Rolandfigur an städtische Rechte und Freiheit; das historische Rathaus bewahrt zudem den Torso des älteren Rolands und die Sage vom Burger Trommler. Burg verbindet dieses mittelalterliche Erbe mit grünen Parkanlagen, Gärten und Spazierwegen, die der Stadt ihr besonderes, ruhiges Gesicht verleihen."
  },
  "en": {
    "locale": "en_DE",
    "country": "Germany",
    "region": "Saxony-Anhalt",
    "title": "Burg bei Magdeburg – town of towers, Romanesque churches and the Roland | Europe Explorer",
    "description": "Explore Burg bei Magdeburg in Jerichower Land: its medieval gate tower, Romanesque churches, historic Roland statue, town hall and leafy parks.",
    "kicker": "Jerichower Land · a town of towers, gates and gardens",
    "lead": "Burg bei Magdeburg is a historic Saxony-Anhalt town where medieval towers and Romanesque churches stand alongside an old town hall, a monumental Roland and green parks.",
    "support": "Explore the Berliner Torturm, St Nicholas and Our Lady churches, the Roland statue and historic parks on the Europe Explorer map.",
    "cta": "Explore Burg bei Magdeburg on the map",
    "storyTitle": "A historic town framed by towers and garden promenades",
    "factLabel": "Did you know?",
    "fact": "Burg is one of Saxony-Anhalt’s Roland towns. Its stone Roland on Rolandplatz stands about 5.6 metres tall and weighs roughly 12 tonnes.",
    "imageAlt": "Historic centre of Burg bei Magdeburg and its Roland statue",
    "back": "Back to Europe Explorer",
    "story": "Burg bei Magdeburg appears in written records as early as 948, when it was described as the centre of a castle district in a foundation document of Emperor Otto I for the Brandenburg diocese. During the twelfth century, settlers arrived especially from the Netherlands and Belgium, and the town developed its own Burger law, or jus Burgense, later reflected in the Burger Landrecht of the mid-thirteenth century. Trade in cloth and wheat brought prosperity, but also disputes with Magdeburg over commercial privileges. Of the former principal gates in the town defences, the Brandenburg Gate survived; it later became known as the Berliner Torturm. Other historic towers remain part of the old town’s distinctive skyline. Two churches give Burg a notable architectural character: the Romanesque St Nicholas Church, whose origins reach back to the twelfth century, and the Gothic Church of Our Lady. On Rolandplatz, a monumental stone Roland symbolises civic rights and freedom, while the historic town hall preserves the torso of an earlier figure and the local legend of the Burger Drummer. Today Burg combines this medieval heritage with leafy parks, gardens and walking paths that give the old centre a surprisingly green and tranquil atmosphere."
  },
  "es": {
    "locale": "es_DE",
    "country": "Alemania",
    "region": "Sajonia-Anhalt",
    "title": "Burg bei Magdeburg – ciudad de torres, iglesias románicas y el Roland | Europe Explorer",
    "description": "Descubre Burg bei Magdeburg, en Jerichower Land, con su torre medieval, iglesias románicas, estatua del Roland, ayuntamiento histórico y parques verdes.",
    "kicker": "Jerichower Land · ciudad de torres, puertas y jardines",
    "lead": "Burg bei Magdeburg es una ciudad histórica de Sajonia-Anhalt donde las torres medievales y las iglesias románicas conviven con el antiguo ayuntamiento, el monumental Roland y parques frondosos.",
    "support": "Explora la Berliner Torturm, las iglesias de San Nicolás y Nuestra Señora, el Roland y los parques históricos en el mapa de Europe Explorer.",
    "cta": "Explorar Burg bei Magdeburg en el mapa",
    "storyTitle": "Torres medievales y paseos entre jardines",
    "factLabel": "¿Sabías que…?",
    "fact": "Burg forma parte de las ciudades del Roland de Sajonia-Anhalt. La figura de piedra de Roland en Rolandplatz mide unos 5,6 metros y pesa cerca de 12 toneladas.",
    "imageAlt": "Centro histórico de Burg bei Magdeburg con la estatua de Roland",
    "back": "Volver a Europe Explorer",
    "story": "Burg bei Magdeburg aparece en documentos desde 948, cuando una escritura de fundación del emperador Otón I para la diócesis de Brandeburgo la menciona como centro de un distrito fortificado. En el siglo XII llegaron numerosos colonos, sobre todo de los Países Bajos y Bélgica. La ciudad desarrolló un derecho propio, el jus Burgense, cuyas disposiciones se incorporaron más tarde al Burger Landrecht de mediados del siglo XIII. El comercio de tejidos y trigo generó prosperidad, aunque también provocó conflictos con Magdeburgo por los privilegios comerciales. De las antiguas puertas principales de las fortificaciones se conserva la puerta de Brandeburgo, conocida posteriormente como Berliner Torturm. Otras torres históricas siguen definiendo el perfil del casco antiguo. Entre sus edificios religiosos destacan la iglesia románica de San Nicolás, con orígenes en el siglo XII, y la iglesia gótica de Nuestra Señora. En Rolandplatz, una gran figura de piedra de Roland simboliza los derechos y la libertad urbana; el ayuntamiento histórico conserva además el torso de una estatua anterior y la leyenda del Tamborilero de Burg. Hoy la ciudad combina este legado medieval con parques, jardines y paseos que aportan un carácter verde y sereno."
  },
  "fr": {
    "locale": "fr_DE",
    "country": "Allemagne",
    "region": "Saxe-Anhalt",
    "title": "Burg bei Magdeburg – ville des tours, des églises romanes et du Roland | Europe Explorer",
    "description": "Découvrez Burg bei Magdeburg, dans le Jerichower Land, avec sa tour médiévale, ses églises romanes, le Roland, son hôtel de ville ancien et ses parcs.",
    "kicker": "Jerichower Land · ville de tours, de portes et de jardins",
    "lead": "Burg bei Magdeburg est une ville historique de Saxe-Anhalt où tours médiévales et églises romanes côtoient l’ancien hôtel de ville, le Roland monumental et des parcs verdoyants.",
    "support": "Explorez la Berliner Torturm, les églises Saint-Nicolas et Notre-Dame, le Roland et les parcs historiques sur la carte Europe Explorer.",
    "cta": "Explorer Burg bei Magdeburg sur la carte",
    "storyTitle": "Tours médiévales et promenades au milieu des jardins",
    "factLabel": "Le saviez-vous ?",
    "fact": "Burg fait partie des villes du Roland de Saxe-Anhalt. La statue de pierre sur la Rolandplatz mesure environ 5,6 mètres et pèse près de 12 tonnes.",
    "imageAlt": "Centre historique de Burg bei Magdeburg et statue du Roland",
    "back": "Retour à Europe Explorer",
    "story": "Burg bei Magdeburg est mentionnée dès 948 dans un acte de fondation de l’empereur Otton Ier pour le diocèse de Brandebourg, comme centre d’un ancien district fortifié. Au XIIe siècle, de nombreux colons arrivèrent notamment des Pays-Bas et de Belgique. La ville développa son propre droit, le jus Burgense, dont les règles furent ensuite intégrées au Burger Landrecht au milieu du XIIIe siècle. Le commerce des draps et du blé apporta la prospérité, mais provoqua aussi des conflits avec Magdebourg au sujet des privilèges commerciaux. Parmi les anciennes portes principales des fortifications, seule la porte de Brandebourg subsiste ; elle fut ensuite appelée Berliner Torturm. D’autres tours historiques continuent de marquer le paysage de la vieille ville. Deux édifices religieux lui donnent une identité architecturale forte : l’église romane Saint-Nicolas, dont les origines remontent au XIIe siècle, et l’église gothique Notre-Dame. Sur la Rolandplatz, un Roland monumental en pierre symbolise les droits et la liberté municipale ; l’hôtel de ville historique conserve aussi le torse d’une ancienne statue et la légende du Tambour de Burg. Aujourd’hui, la ville associe ce patrimoine médiéval à des parcs, jardins et promenades qui lui confèrent une atmosphère paisible et verdoyante."
  },
  "it": {
    "locale": "it_DE",
    "country": "Germania",
    "region": "Sassonia-Anhalt",
    "title": "Burg bei Magdeburg – città delle torri, chiese romaniche e del Roland | Europe Explorer",
    "description": "Scopri Burg bei Magdeburg, nel Jerichower Land, con la torre medievale, le chiese romaniche, il Roland, il municipio storico e i parchi verdi.",
    "kicker": "Jerichower Land · città di torri, porte e giardini",
    "lead": "Burg bei Magdeburg è una città storica della Sassonia-Anhalt dove torri medievali e chiese romaniche si affiancano al municipio antico, al monumentale Roland e a parchi rigogliosi.",
    "support": "Esplora la Berliner Torturm, le chiese di San Nicola e Nostra Signora, il Roland e i parchi storici sulla mappa Europe Explorer.",
    "cta": "Esplora Burg bei Magdeburg sulla mappa",
    "storyTitle": "Torri medievali e passeggiate tra i giardini",
    "factLabel": "Lo sapevi?",
    "fact": "Burg è una delle città del Roland della Sassonia-Anhalt. La statua di pietra sulla Rolandplatz è alta circa 5,6 metri e pesa quasi 12 tonnellate.",
    "imageAlt": "Centro storico di Burg bei Magdeburg con la statua del Roland",
    "back": "Torna a Europe Explorer",
    "story": "Burg bei Magdeburg è documentata già nel 948, quando un atto di fondazione dell’imperatore Ottone I per la diocesi di Brandeburgo la cita come centro di un antico distretto fortificato. Nel XII secolo arrivarono numerosi coloni, soprattutto dai Paesi Bassi e dal Belgio. La città sviluppò un proprio diritto, il jus Burgense, le cui norme confluirono in seguito nel Burger Landrecht della metà del XIII secolo. Il commercio di tessuti e grano portò prosperità, ma anche controversie con Magdeburgo sui privilegi commerciali. Delle antiche porte principali delle fortificazioni rimane la Porta di Brandeburgo, poi chiamata Berliner Torturm. Altre torri storiche fanno ancora parte del profilo del centro antico. Due chiese ne definiscono il carattere architettonico: la romanica chiesa di San Nicola, con origini nel XII secolo, e la gotica chiesa di Nostra Signora. Sulla Rolandplatz, un grande Roland in pietra simboleggia i diritti e la libertà civica; il municipio storico conserva inoltre il torso di una statua precedente e la leggenda del Tamburino di Burg. Oggi la città unisce questo patrimonio medievale a parchi, giardini e viali pedonali dall’atmosfera tranquilla e verde."
  },
  "nl": {
    "locale": "nl_DE",
    "country": "Duitsland",
    "region": "Saksen-Anhalt",
    "title": "Burg bei Magdeburg – stad van torens, romaanse kerken en de Roland | Europe Explorer",
    "description": "Ontdek Burg bei Magdeburg in Jerichower Land met de middeleeuwse poorttoren, romaanse kerken, Rolandbeeld, historisch stadhuis en groene parken.",
    "kicker": "Jerichower Land · stad van torens, poorten en tuinen",
    "lead": "Burg bei Magdeburg is een historische stad in Saksen-Anhalt waar middeleeuwse torens en romaanse kerken samengaan met een oud stadhuis, een monumentale Roland en groene parken.",
    "support": "Ontdek de Berliner Torturm, de Nicolaikerk en Onze-Lieve-Vrouwekerk, de Roland en historische parken op de Europe Explorer-kaart.",
    "cta": "Ontdek Burg bei Magdeburg op de kaart",
    "storyTitle": "Middeleeuwse torens en groene tuinpromenades",
    "factLabel": "Wist je dat?",
    "fact": "Burg is een van de Rolandsteden van Saksen-Anhalt. Het stenen Rolandbeeld op de Rolandplatz is ongeveer 5,6 meter hoog en weegt zo’n 12 ton.",
    "imageAlt": "Historisch centrum van Burg bei Magdeburg met het Rolandbeeld",
    "back": "Terug naar Europe Explorer",
    "story": "Burg bei Magdeburg wordt al in 948 genoemd in een stichtingsakte van keizer Otto I voor het bisdom Brandenburg, als centrum van een vroegere burchtregio. In de twaalfde eeuw vestigden zich hier veel kolonisten, vooral uit Nederland en België. De stad ontwikkelde een eigen recht, het jus Burgense, waarvan bepalingen later werden opgenomen in het Burger Landrecht uit het midden van de dertiende eeuw. Handel in laken en graan bracht welvaart, maar leidde ook tot conflicten met Magdeburg over handelsprivileges. Van de vroegere hoofdpoorten van de stadsverdediging bleef de Brandenburgse poort bewaard, later bekend als Berliner Torturm. Andere historische torens bepalen nog steeds het silhouet van de oude stad. Twee kerken geven Burg een bijzonder architectonisch karakter: de romaanse Nicolaikerk, waarvan de geschiedenis teruggaat tot de twaalfde eeuw, en de gotische kerk Unser Lieben Frauen. Op de Rolandplatz staat een monumentale stenen Roland als symbool van stedelijke rechten en vrijheid; het historische stadhuis bewaart ook de torso van een oudere figuur en de legende van de Burger Trommelaar. Tegenwoordig combineert Burg dit middeleeuwse erfgoed met groene parken, tuinen en wandelpaden die het centrum een rustige sfeer geven."
  }
};
/* LANGS_COMPLETE */

function mapUrl(lang) {
  return '/?' + new URLSearchParams({
    view: 'map', country: 'DE', lat: CENTER.lat, lon: CENTER.lon,
    zoom: CENTER.zoom, lang
  }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) {
    return new Response('Not found', {
      status: 404,
      headers: { 'content-type': 'text/plain; charset=utf-8' }
    })
  }
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">'
  ).join('\n')
  const languageLinks = SUPPORTED.map(code =>
    '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
    (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>'
  ).join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow">' +
    '<a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a>' +
    '<span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a>' +
    '<span aria-hidden="true">›</span><span aria-current="page">Burg bei Magdeburg</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Burg bei Magdeburg',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 52.2718, longitude: 11.8558 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Burg bei Magdeburg', item: canonical }
      ]
    }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = `<!doctype html><html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap;margin-bottom:26px}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Burg bei Magdeburg</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="640" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
