import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/germany/kelheim'
const DESTINATION_ID = 'de-kelheim'
const CENTER = { lat: '48.9172', lon: '11.8862', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Befreiungshalle_Kelheim_Aussenansicht.jpg?width=1800',
  filePage: 'https://commons.wikimedia.org/wiki/File:Befreiungshalle_Kelheim_Aussenansicht.jpg',
  author: 'KW2506',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const REGION_PATH = '/places/germany/lower-bavaria'
const COUNTRY_PATH = '/places/germany'

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  cs: {
    locale:'cs_DE', region:'Dolní Bavorsko', country:'Německo',
    title:'Kelheim – historické město na soutoku Dunaje a Altmühlu | Europe Explorer',
    description:'Poznejte Kelheim v Dolním Bavorsku: historické brány, staré město a monumentální Befreiungshalle nad soutokem Dunaje a Altmühlu.',
    kicker:'Wittelsbašské město mezi dvěma řekami a památníkem na kopci',
    lead:'Kelheim leží na soutoku Dunaje a Altmühlu. Nad historickými uličkami se na Michelsbergu zvedá monumentální Befreiungshalle, zatímco řeky otevírají cestu do působivé krajiny Weltenburské soutěsky.',
    support:'Na mapě Europe Exploreru prozkoumáte historické centrum, Befreiungshalle i okolní říční krajinu.',
    cta:'Prozkoumat Kelheim na mapě', factLabel:'Věděli jste?', fact:'Vnitřní kruh Befreiungshalle zdobí 34 monumentálních soch Viktorií, které si podávají ruce jako symbol sjednocení.',
    imageAlt:'Befreiungshalle, monumentální památník na Michelsbergu nad Kelheimem',
    back:'Zpět do Dolního Bavorska', distance:'přibližně', tag:'MAPA OBJEVŮ',
    storyTitle:'Město mezi dvěma řekami a dějinami Bavorska',
    story:'Kelheim vyrůstal na místě, jehož význam určovala řeka a obchodní cesty. Soutok Dunaje a Altmühlu spojoval údolní trasy a chráněná krajina kolem něj lákala osídlení už od pravěku. Ve středověku se město pevně spojilo s Wittelsbachy a stalo se významným bodem jejich bavorského území. Staré centrum dodnes připomínají historické městské brány Donautor, Altmühltür a Mittertor, barevné domy s ozdobnými štíty a uličky kolem Ludwigsplatz s historickou radnicí. Nad městem se tyčí Befreiungshalle, kterou nechal král Ludvík I. Bavorský vystavět jako památník vítězství nad Napoleonem a válek za osvobození. Monumentální kruhová stavba s 34 sochami Viktorií zároveň vyjadřuje ideu jednoty. Kelheim je také vstupní branou k Dunajskému průlomu u Weltenburgu: úzkému údolí, kde řeka protéká mezi vysokými vápencovými stěnami a kde stojí benediktinský klášter Weltenburg.',
    typeLabels:{city:'Město',landmark:'Památka',region:'Region',natural_place:'Přírodní místo',historic_area:'Historická oblast',museum:'Muzeum',other:'Místo k objevování'}, relatedHeading:'Pokračujte v objevování Evropy', relatedIntro:'Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.'
  },
  de: {
    locale:'de_DE', region:'Niederbayern', country:'Deutschland',
    title:'Kelheim – historische Stadt am Zusammenfluss von Donau und Altmühl | Europe Explorer',
    description:'Entdecken Sie Kelheim in Niederbayern mit historischen Stadttoren, Altstadt und der monumentalen Befreiungshalle über Donau und Altmühl.',
    kicker:'Wittelsbacherstadt zwischen zwei Flüssen und einem Denkmal auf dem Berg',
    lead:'Kelheim liegt am Zusammenfluss von Donau und Altmühl. Über den historischen Gassen erhebt sich auf dem Michelsberg die monumentale Befreiungshalle; die Flüsse führen zugleich in die eindrucksvolle Landschaft des Donaudurchbruchs.',
    support:'Auf der Europe-Explorer-Karte entdecken Sie die Altstadt, die Befreiungshalle und die Flusslandschaft ringsum.',
    cta:'Kelheim auf der Karte entdecken', factLabel:'Schon gewusst?', fact:'Im Inneren der Befreiungshalle reichen sich 34 monumentale Siegesgöttinnen die Hände – als Symbol der Einheit.',
    imageAlt:'Befreiungshalle, monumentales Denkmal auf dem Michelsberg über Kelheim',
    back:'Zurück nach Niederbayern', distance:'ca.', tag:'ENTDECKERKARTE',
    storyTitle:'Eine Stadt zwischen zwei Flüssen und Bayerns Geschichte',
    story:'Kelheims Bedeutung wurde früh von seiner Lage geprägt: An der Mündung der Altmühl in die Donau treffen Flusstäler und Handelswege aufeinander. Die geschützte Landschaft war schon in vorgeschichtlicher Zeit besiedelt. Im Mittelalter entwickelte sich Kelheim zu einer wichtigen Wittelsbacher Stadt und zu einem bedeutenden Ort im bayerischen Herrschaftsgebiet. Die Altstadt bewahrt bis heute historische Stadttore wie Donautor, Mittertor, farbige Bürgerhäuser mit kunstvollen Giebeln sowie die Gassen rund um den Ludwigsplatz und das Alte Rathaus. Hoch über der Stadt ließ König Ludwig I. von Bayern die Befreiungshalle als Denkmal für die Siege über Napoleon und die Befreiungskriege errichten. Der monumentale Rundbau mit 34 Siegesgöttinnen, die sich im Inneren die Hände reichen, steht zugleich für den Gedanken der Einheit. Kelheim ist außerdem das Tor zum Donaudurchbruch bei Weltenburg: Hier zwängt sich der Fluss zwischen steilen Kalksteinfelsen, neben denen die Benediktinerabtei Weltenburg liegt.',
    typeLabels:{city:'Stadt',landmark:'Sehenswürdigkeit',region:'Region',natural_place:'Naturort',historic_area:'Historisches Gebiet',museum:'Museum',other:'Ort zum Entdecken'}, relatedHeading:'Europa weiter entdecken', relatedIntro:'Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen.'
  },
  en: {
    locale:'en_DE', region:'Lower Bavaria', country:'Germany',
    title:'Kelheim – historic town at the meeting of the Danube and Altmühl | Europe Explorer',
    description:'Explore Kelheim in Lower Bavaria, with historic town gates, an old town and the monumental Befreiungshalle above the Danube–Altmühl confluence.',
    kicker:'A Wittelsbach town between two rivers and a hilltop monument',
    lead:'Kelheim stands where the Danube and Altmühl meet. Above its historic lanes, the monumental Befreiungshalle crowns Michelsberg, while the rivers open a route into the dramatic scenery of the Danube Gorge.',
    support:'Explore Kelheim’s old town, the Befreiungshalle and the surrounding river landscape on the Europe Explorer map.',
    cta:'Explore Kelheim on the map', factLabel:'Did you know?', fact:'Inside the Befreiungshalle, 34 monumental Victories join hands in a circle, symbolising unity.',
    imageAlt:'Befreiungshalle, monumental memorial on Michelsberg above Kelheim',
    back:'Back to Lower Bavaria', distance:'approx.', tag:'DISCOVERY MAP',
    storyTitle:'A town shaped by two rivers and Bavarian history',
    story:'Kelheim grew at a place where geography shaped trade and settlement. The meeting of the Danube and Altmühl connected river routes, while the surrounding sheltered landscape attracted people from prehistoric times. In the Middle Ages, the town became closely associated with the Wittelsbach dynasty and an important centre within their Bavarian lands. Its old town still preserves historic gates such as Donautor, Mittertor, colourful houses with ornate gables, and lanes around Ludwigsplatz and the Old Town Hall. High above the streets, King Ludwig I of Bavaria commissioned the Befreiungshalle as a memorial to victories over Napoleon and the Wars of Liberation. The monumental circular building, with 34 figures of Victory joining hands inside, also expresses the ideal of unity. Kelheim is a gateway to the Danube Gorge near Weltenburg, where the river passes between towering limestone cliffs and the Benedictine abbey stands close to the water. Town, monument and landscape are closely linked here: the rivers explain Kelheim’s early importance, while the hilltop hall gives its skyline a distinctive silhouette.',
    typeLabels:{city:'Town',landmark:'Landmark',region:'Region',natural_place:'Natural place',historic_area:'Historic area',museum:'Museum',other:'Place to discover'}, relatedHeading:'Keep exploring Europe', relatedIntro:'The eight closest other destinations by straight-line distance, regardless of regional or national borders.'
  },
  es: {
    locale:'es_DE', region:'Baja Baviera', country:'Alemania',
    title:'Kelheim – ciudad histórica en la confluencia del Danubio y el Altmühl | Europe Explorer',
    description:'Descubre Kelheim, en Baja Baviera: puertas históricas, casco antiguo y la monumental Befreiungshalle sobre la confluencia del Danubio y el Altmühl.',
    kicker:'Ciudad de los Wittelsbach entre dos ríos y un monumento en la colina',
    lead:'Kelheim se encuentra donde confluyen el Danubio y el Altmühl. Sobre sus calles históricas se alza la monumental Befreiungshalle en el Michelsberg, y los ríos conducen hacia el espectacular desfiladero del Danubio.',
    support:'Explora en el mapa de Europe Explorer el casco antiguo, la Befreiungshalle y el paisaje fluvial cercano.',
    cta:'Explorar Kelheim en el mapa', factLabel:'¿Sabías que…?', fact:'En el interior de la Befreiungshalle, 34 figuras monumentales de la Victoria se dan la mano como símbolo de unidad.',
    imageAlt:'Befreiungshalle, monumento monumental en el Michelsberg sobre Kelheim',
    back:'Volver a Baja Baviera', distance:'aprox.', tag:'MAPA DE DESCUBRIMIENTOS',
    storyTitle:'Una ciudad entre dos ríos y la historia de Baviera',
    story:'Kelheim creció en un lugar cuya importancia dependía de los ríos y las rutas comerciales. La confluencia del Danubio y el Altmühl conectaba caminos fluviales, y el paisaje protegido de la zona atrajo asentamientos desde la prehistoria. En la Edad Media, la ciudad quedó estrechamente vinculada a la dinastía Wittelsbach y se convirtió en un punto destacado de sus dominios bávaros. El casco antiguo conserva puertas históricas como Donautor, Mittertor, casas coloridas con frontones ornamentados y callejuelas alrededor de Ludwigsplatz y el antiguo ayuntamiento. En lo alto, el rey Luis I de Baviera mandó construir la Befreiungshalle como monumento a las victorias contra Napoleón y las guerras de liberación. El edificio circular, con 34 figuras de la Victoria que se enlazan las manos, expresa también la idea de unidad. Kelheim es además la puerta al desfiladero del Danubio cerca de Weltenburg: el río atraviesa allí altos muros de piedra caliza y junto a sus aguas se encuentra la abadía benedictina de Weltenburg.',
    typeLabels:{city:'Ciudad',landmark:'Monumento',region:'Región',natural_place:'Lugar natural',historic_area:'Zona histórica',museum:'Museo',other:'Lugar por descubrir'}, relatedHeading:'Sigue descubriendo Europa', relatedIntro:'Los ocho destinos distintos más cercanos en línea recta, sin importar las fronteras regionales o nacionales.'
  },
  fr: {
    locale:'fr_DE', region:'Basse-Bavière', country:'Allemagne',
    title:'Kelheim – ville historique au confluent du Danube et de l’Altmühl | Europe Explorer',
    description:'Découvrez Kelheim en Basse-Bavière : portes anciennes, centre historique et monumentale Befreiungshalle au-dessus du confluent du Danube et de l’Altmühl.',
    kicker:'Une ville des Wittelsbach entre deux fleuves et un monument sur la colline',
    lead:'Kelheim se trouve au confluent du Danube et de l’Altmühl. Au-dessus de ses ruelles historiques, la monumentale Befreiungshalle couronne le Michelsberg et les rivières ouvrent la voie vers les paysages spectaculaires des gorges du Danube.',
    support:'Explorez sur la carte Europe Explorer le centre historique, la Befreiungshalle et les paysages fluviaux alentour.',
    cta:'Explorer Kelheim sur la carte', factLabel:'Le saviez-vous ?', fact:'À l’intérieur de la Befreiungshalle, 34 statues monumentales de Victoires se donnent la main en cercle, symbole d’unité.',
    imageAlt:'Befreiungshalle, monument grandiose sur le Michelsberg au-dessus de Kelheim',
    back:'Retour en Basse-Bavière', distance:'env.', tag:'CARTE DE DÉCOUVERTE',
    storyTitle:'Une ville entre deux fleuves et l’histoire bavaroise',
    story:'Kelheim s’est développée dans un lieu dont l’importance dépendait des fleuves et des routes commerciales. Le confluent du Danube et de l’Altmühl reliait les voies fluviales, tandis que le paysage protégé attirait des habitants dès la préhistoire. Au Moyen Âge, la ville s’est étroitement liée à la dynastie des Wittelsbach et est devenue un centre important de leurs terres bavaroises. Le centre ancien conserve des portes historiques comme Donautor, Mittertor, des maisons colorées aux pignons ornés et des ruelles autour de Ludwigsplatz et de l’ancien hôtel de ville. Sur la colline, le roi Louis Ier de Bavière fit construire la Befreiungshalle en mémoire des victoires contre Napoléon et des guerres de libération. Le bâtiment circulaire monumental, avec 34 figures de Victoires se tenant la main, incarne aussi l’idée d’unité. Kelheim ouvre également l’accès aux gorges du Danube près de Weltenburg : le fleuve traverse alors de hautes falaises calcaires, près de l’abbaye bénédictine de Weltenburg.',
    typeLabels:{city:'Ville',landmark:'Monument',region:'Région',natural_place:'Site naturel',historic_area:'Site historique',museum:'Musée',other:'Lieu à découvrir'}, relatedHeading:'Continuez à découvrir l’Europe', relatedIntro:'Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.'
  },
  it: {
    locale:'it_DE', region:'Bassa Baviera', country:'Germania',
    title:'Kelheim – città storica alla confluenza del Danubio e dell’Altmühl | Europe Explorer',
    description:'Scopri Kelheim in Bassa Baviera: antiche porte cittadine, centro storico e la monumentale Befreiungshalle sopra la confluenza del Danubio e dell’Altmühl.',
    kicker:'Città dei Wittelsbach tra due fiumi e un monumento sulla collina',
    lead:'Kelheim sorge dove si incontrano il Danubio e l’Altmühl. Sopra le sue vie storiche, la monumentale Befreiungshalle domina il Michelsberg, mentre i fiumi conducono verso il paesaggio spettacolare della gola del Danubio.',
    support:'Esplora sulla mappa Europe Explorer il centro storico, la Befreiungshalle e il paesaggio fluviale circostante.',
    cta:'Esplora Kelheim sulla mappa', factLabel:'Lo sapevi?', fact:'All’interno della Befreiungshalle, 34 statue monumentali della Vittoria si tengono per mano in cerchio, simbolo di unità.',
    imageAlt:'Befreiungshalle, monumento monumentale sul Michelsberg sopra Kelheim',
    back:'Torna in Bassa Baviera', distance:'circa', tag:'MAPPA DELLE SCOPERTE',
    storyTitle:'Una città tra due fiumi e la storia bavarese',
    story:'Kelheim si sviluppò in un luogo la cui importanza era legata ai fiumi e alle rotte commerciali. La confluenza del Danubio e dell’Altmühl collegava le vie fluviali, mentre il paesaggio riparato attirava insediamenti fin dalla preistoria. Nel Medioevo la città si legò strettamente alla dinastia dei Wittelsbach e divenne un centro importante dei loro territori bavaresi. Il centro storico conserva porte antiche come Donautor, Mittertor, case colorate con frontoni decorati e vicoli intorno a Ludwigsplatz e al vecchio municipio. In alto, il re Ludovico I di Baviera fece costruire la Befreiungshalle come memoriale delle vittorie su Napoleone e delle guerre di liberazione. L’edificio circolare monumentale, con 34 figure della Vittoria che si tengono per mano, esprime anche l’idea di unità. Kelheim è inoltre la porta della gola del Danubio presso Weltenburg: qui il fiume scorre tra alte pareti calcaree e sulle sue rive sorge l’abbazia benedettina di Weltenburg.',
    typeLabels:{city:'Città',landmark:'Monumento',region:'Regione',natural_place:'Luogo naturale',historic_area:'Area storica',museum:'Museo',other:'Luogo da scoprire'}, relatedHeading:'Continua a scoprire l’Europa', relatedIntro:'Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali o nazionali.'
  },
  nl: {
    locale:'nl_DE', region:'Neder-Beieren', country:'Duitsland',
    title:'Kelheim – historische stad aan de samenvloeiing van Donau en Altmühl | Europe Explorer',
    description:'Ontdek Kelheim in Neder-Beieren met historische stadspoorten, een oude binnenstad en de monumentale Befreiungshalle boven de samenvloeiing van Donau en Altmühl.',
    kicker:'Wittelsbachstad tussen twee rivieren en een monument op de heuvel',
    lead:'Kelheim ligt waar de Donau en de Altmühl samenkomen. Boven de historische straatjes torent de monumentale Befreiungshalle op de Michelsberg uit; de rivieren leiden naar het indrukwekkende landschap van de Dona doorbraak.',
    support:'Verken op de Europe Explorer-kaart de oude binnenstad, de Befreiungshalle en het omliggende rivierlandschap.',
    cta:'Kelheim op de kaart verkennen', factLabel:'Wist je dat?', fact:'Binnen in de Befreiungshalle houden 34 monumentale beelden van Overwinning elkaar de hand, als symbool van eenheid.',
    imageAlt:'Befreiungshalle, monumentaal gedenkteken op de Michelsberg boven Kelheim',
    back:'Terug naar Neder-Beieren', distance:'ca.', tag:'ONTDEKKINGSKAART',
    storyTitle:'Een stad tussen twee rivieren en de Beierse geschiedenis',
    story:'Kelheim groeide op een plek waar rivieren en handelsroutes het belang bepaalden. De samenvloeiing van Donau en Altmühl verbond vaarwegen, terwijl het beschutte landschap al in de prehistorie mensen aantrok. In de middeleeuwen raakte de stad nauw verbonden met de dynastie van Wittelsbach en werd zij een belangrijke plaats in hun Beierse gebied. De oude binnenstad bewaart historische poorten zoals Donautor, Donautor, Mittertor, kleurrijke huizen met sierlijke geveltoppen en straatjes rond de Ludwigsplatz en het oude stadhuis. Hoog boven de stad liet koning Ludwig I van Beieren de Befreiungshalle bouwen als monument voor de overwinningen op Napoleon en de bevrijdingsoorlogen. Het ronde monument met 34 beelden van Overwinning die elkaar de hand reiken, verbeeldt ook het idee van eenheid. Kelheim vormt bovendien de toegang tot de Dona doorbraak bij Weltenburg: de rivier stroomt daar tussen hoge kalksteenwanden en vlak bij het water ligt de benedictijner abdij van Weltenburg.',
    typeLabels:{city:'Stad',landmark:'Bezienswaardigheid',region:'Regio',natural_place:'Natuurgebied',historic_area:'Historisch gebied',museum:'Museum',other:'Plek om te ontdekken'}, relatedHeading:'Ontdek verder in Europa', relatedIntro:'De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht regionale of landsgrenzen.'
  }
}

function typeLabel(type, t) { return t.typeLabels[type] || t.typeLabels.other }
function renderRelatedCards(items, lang, t) {
  return items.map(item => {
    const photo = destinationPhotoIndex.photos?.[item.id]
    const image = photo ? '<img src="' + escapeHtml(photo.src) + '" alt="" loading="lazy" decoding="async" width="160" height="112"><span class="related-photo-credit">Photo: ' + escapeHtml(photo.author) + ' · <a href="' + escapeHtml(photo.filePage) + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + escapeHtml(photo.licenseUrl) + '" target="_blank" rel="license noopener noreferrer">' + escapeHtml(photo.license) + '</a></span>' : ''
    return '<article class="related-item"><a class="related-card" href="/' + lang + escapeHtml(item.route) + '"><span class="related-copy"><strong>' + escapeHtml(item.name) + '</strong><span class="related-type">' + escapeHtml(typeLabel(item.type, t)) + '</span><span class="related-distance">' + escapeHtml(t.distance) + ' ' + escapeHtml(item.distance_km) + ' km</span></span>' + (photo ? '<span class="related-media">' + image.split('<span class="related-photo-credit">')[0] + '</span>' : '') + '</a>' + (photo ? '<span class="related-credit">' + image.split('<span class="related-photo-credit">')[1].replace('</span>', '') + '</span>' : '') + '</article>'
  }).join('')
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view:'map', country:'DE', lat:CENTER.lat, lon:CENTER.lon, zoom:CENTER.zoom, lang }).toString()
}

export async function onRequestGet({ params, env }) {
  const lang = SUPPORTED.includes(String(params.lang || '').toLowerCase()) ? String(params.lang).toLowerCase() : null
  if (!lang) return new Response('Not found', { status:404, headers:{'content-type':'text/plain; charset=utf-8'} })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context':'https://schema.org', '@type':'City', name:'Kelheim', alternateName:['Kelheim'], containedInPlace:{ '@type':'AdministrativeArea', name:'Lower Bavaria' }, description:t.description, url:canonical },
    { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:[
      { '@type':'ListItem', position:1, name:t.country, item:SITE+'/'+lang+COUNTRY_PATH },
      { '@type':'ListItem', position:2, name:t.region, item:SITE+'/'+lang+REGION_PATH },
      { '@type':'ListItem', position:3, name:'Kelheim', item:canonical }
    ]}
  ]
  const registryEntry = destinationRegistry.destinations.find(item => item.id === DESTINATION_ID)
  const relations = await getDestinationRelations(DESTINATION_ID)
  const related = relations?.[lang] || []
  const relatedCards = renderRelatedCards(related, lang, t)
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
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.related{padding:38px clamp(22px,5.5vw,90px);border-top:1px solid #263647}.related h2{font:700 clamp(22px,3vw,32px) Manrope,sans-serif;color:#f4f1e9;margin:8px 0}.related p{color:#aab8c2;line-height:1.7;max-width:760px}.related-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px;margin:22px 0}.related-item{min-width:0}.related-card{display:flex;align-items:stretch;justify-content:space-between;gap:12px;min-height:116px;padding:13px;border:1px solid #34495b;border-radius:8px;background:#142437;color:#eef2f4;text-decoration:none}.related-card:hover{border-color:#e5a45f}.related-copy{display:flex;min-width:0;flex:1;flex-direction:column;justify-content:center;gap:7px}.related-copy strong{font:650 15px Manrope,sans-serif;overflow-wrap:anywhere}.related-type,.related-distance{font-size:12px;color:#aab8c2}.related-distance{color:#e5a45f;font-family:'DM Mono',monospace}.related-media{flex:0 0 34%;max-width:180px;min-width:100px;display:flex;align-items:center}.related-media img{display:block;width:100%;height:100px;object-fit:cover;border-radius:5px}.related-credit{display:block;padding:5px 3px 0;color:#8798a5;font-size:10px;line-height:1.5}.related-credit a{color:#d5ae80;text-decoration:none}.related-credit a:hover{text-decoration:underline}.region-back{display:inline-block;margin-top:12px;color:#f2b36e;text-decoration:none;font-weight:700}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:620px){.related-grid{grid-template-columns:1fr}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb"><div class="eyebrow"><a href="/${lang}${COUNTRY_PATH}">${escapeHtml(t.country)}</a> · <a href="/${lang}${REGION_PATH}">${escapeHtml(t.region)}</a> · <span aria-current="page">Kelheim</span></div></div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Kelheim</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="3840" height="2560" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang==='cs'?'Zpět na Europe Explorer':lang==='de'?'Zurück zu Europe Explorer':lang==='en'?'Back to Europe Explorer':lang==='es'?'Volver a Europe Explorer':lang==='fr'?'Retour à Europe Explorer':lang==='it'?'Torna a Europe Explorer':'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'} })
}
