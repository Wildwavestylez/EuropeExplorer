import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/gallneukirchen'
const DESTINATION_ID = 'at-gallneukirchen'
const CENTER = { lat: '48.352539', lon: '14.416690', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION_PATH = '/places/austria/upper-austria'
const COUNTRY_PATH = '/places/austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Gallneukirchen_Marktplatz-6139.jpg/960px-Gallneukirchen_Marktplatz-6139.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Gallneukirchen_Marktplatz-6139.jpg",
  "author": "Isiwal",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 960,
  "height": 639
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "region": "Horní Rakousko",
    "country": "Rakousko",
    "title": "Gallneukirchen – gotický kostel a evangelické dědictví | Europe Explorer",
    "description": "Objevte Gallneukirchen v Horním Rakousku: gotický kostel sv. Galluse, evangelické dědictví a příběh historického Gusenmarktu.",
    "kicker": "Tržiště mezi dvěma náboženskými tradicemi",
    "lead": "Gallneukirchen vyrostlo kolem starého tržiště a gotického kostela sv. Galluse. Jeho příběh ale utvářely také reformace, evangelická komunita a sociální dílo, které přesáhlo hranice regionu.",
    "support": "Historické centrum a jeho zajímavosti můžete objevovat na mapě Europe Exploreru.",
    "cta": "Prozkoumat Gallneukirchen na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Gallneukirchen leželo na koněspřežné železnici spojující Čechy s Lincem v letech 1832–1872.",
    "imageAlt": "Dlážděné náměstí v Gallneukirchenu s věží kostela sv. Galluse a barevnými měšťanskými domy",
    "back": "Zpět na Horní Rakousko",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Město formované vírou a obchodem",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na regionální a státní hranice.",
    "story": "Gallneukirchen je poprvé písemně doloženo roku 1125, zdejší farnost však patrně existovala už v 9. století. Jméno připomíná irského misionáře Galluse a duchovní dějiny tu po staletí utvářely život města. Světská moc v okolí sídlila na nedalekém hradu Riedegg, založeném roku 1145. Tržní osada se rozvíjela kolem náměstí a kostela sv. Galluse, který získal dnešní gotickou podobu v 15. století. Roku 1562 se za Starhembergů prosadilo luterství; Gallneukirchen zůstalo protestantské až do roku 1625. Na počátku 19. století zde působil katolický kněz Martin Boos, jehož myšlenky posílily evangelickou komunitu. Z její školy a sociálních zařízení vyrostlo Diakoniewerk. Kristův evangelický kostel byl postaven roku 1905. Městem je Gallneukirchen od roku 2001.",
    "typeLabels": {
      "city": "Město",
      "landmark": "Památka",
      "region": "Region",
      "natural_place": "Přírodní místo",
      "historic_area": "Historické místo",
      "museum": "Muzeum",
      "other": "Místo k objevování"
    }
  },
  "de": {
    "locale": "de_AT",
    "region": "Oberösterreich",
    "country": "Österreich",
    "title": "Gallneukirchen – gotische Kirche und evangelisches Erbe | Europe Explorer",
    "description": "Entdecken Sie Gallneukirchen in Oberösterreich: die gotische Pfarrkirche St. Gallus, evangelisches Erbe und die Geschichte des Gusenmarktes.",
    "kicker": "Ein Markt zwischen zwei Glaubenstraditionen",
    "lead": "Gallneukirchen entwickelte sich rund um den alten Markt und die gotische Pfarrkirche St. Gallus. Seine Geschichte wurde ebenso von Reformation, evangelischer Gemeinschaft und sozialem Engagement geprägt.",
    "support": "Entdecken Sie das historische Zentrum und seine Sehenswürdigkeiten auf der Europe-Explorer-Karte.",
    "cta": "Gallneukirchen auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Von 1832 bis 1872 führte die Pferdeeisenbahn zwischen Böhmen und Linz durch Gallneukirchen.",
    "imageAlt": "Gepflasterter Hauptplatz in Gallneukirchen mit dem Turm der Pfarrkirche St. Gallus und bunten Bürgerhäusern",
    "back": "Zurück nach Oberösterreich",
    "distance": "ca.",
    "tag": "ENTDECKERKARTE",
    "storyTitle": "Eine Stadt zwischen Glauben und Handel",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Reiseziele nach Luftlinie, unabhängig von Regions- und Staatsgrenzen.",
    "story": "Gallneukirchen ist 1125 erstmals belegt; eine Pfarre bestand vermutlich schon im 9. Jahrhundert. Der Name erinnert an den irischen Missionar Gallus; Religion prägte den Ort lange. Die Herrschaft der Umgebung lag lange auf der 1145 errichteten Burg Riedegg. Der Markt entwickelte sich rund um den Hauptplatz und die Pfarrkirche St. Gallus, die im 15. Jahrhundert ihre heutige gotische Gestalt erhielt. 1562 wurde unter den Starhembergern die lutherische Lehre eingeführt; bis 1625 blieb Gallneukirchen protestantisch. Anfang des 19. Jahrhunderts wirkte hier der katholische Seelsorger Martin Boos. Seine Ideen stärkten die evangelische Gemeinde; aus ihren sozialen Einrichtungen entstand später das Diakoniewerk. Die Christuskirche entstand 1905. Seit 2001 besitzt Gallneukirchen Stadtrecht.",
    "typeLabels": {
      "city": "Stadt",
      "landmark": "Sehenswürdigkeit",
      "region": "Region",
      "natural_place": "Naturraum",
      "historic_area": "Historischer Ort",
      "museum": "Museum",
      "other": "Entdeckungsort"
    }
  },
  "en": {
    "locale": "en_AT",
    "region": "Upper Austria",
    "country": "Austria",
    "title": "Gallneukirchen – Gothic church and Protestant heritage | Europe Explorer",
    "description": "Discover Gallneukirchen in Upper Austria: its Gothic parish church, distinctive Protestant heritage and the story of the historic Gusen market.",
    "kicker": "A market town shaped by two faith traditions",
    "lead": "Gallneukirchen grew around an old market and the Gothic church of St Gallus. Its story also reflects the Reformation, a strong Protestant community and a tradition of social care that reached far beyond the town.",
    "support": "Explore the historic centre and its points of interest on the Europe Explorer map.",
    "cta": "Explore Gallneukirchen on the map",
    "factLabel": "Did you know?",
    "fact": "The horse-drawn railway linking Bohemia and Linz passed through Gallneukirchen from 1832 to 1872.",
    "imageAlt": "Paved market square in Gallneukirchen, with St Gallus church tower and colourful historic houses",
    "back": "Back to Upper Austria",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "storyTitle": "A town shaped by faith and trade",
    "relatedHeading": "Keep discovering Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "story": "Gallneukirchen was first recorded in 1125, although a parish probably existed here in the ninth century. Its name recalls the Irish missionary Gallus, and faith shaped the town for centuries. Nearby Riedegg Castle, founded in 1145, once held regional power. The market developed around its square and the parish church of St Gallus, which acquired its Gothic form in the fifteenth century. In 1562, the Starhemberg rulers introduced Lutheran teaching, and Gallneukirchen remained Protestant until 1625. In the early nineteenth century, the Catholic priest Martin Boos worked here. His ideas strengthened a Protestant community whose social institutions later developed into the Evangelical Diakoniewerk. Christ Church was built in 1905. Gallneukirchen received city status in 2001.",
    "typeLabels": {
      "city": "Town",
      "landmark": "Landmark",
      "region": "Region",
      "natural_place": "Natural place",
      "historic_area": "Historic place",
      "museum": "Museum",
      "other": "Place to discover"
    }
  },
  "es": {
    "locale": "es_AT",
    "region": "Alta Austria",
    "country": "Austria",
    "title": "Gallneukirchen – iglesia gótica y legado protestante | Europe Explorer",
    "description": "Descubre Gallneukirchen, en Alta Austria: su iglesia gótica, el legado protestante y la historia del antiguo mercado de Gusen.",
    "kicker": "Un mercado entre dos tradiciones religiosas",
    "lead": "Gallneukirchen creció alrededor de un antiguo mercado y de la iglesia gótica de San Galo. Su historia también refleja la Reforma, una comunidad evangélica activa y una tradición de compromiso social.",
    "support": "Explora el centro histórico y sus lugares de interés en el mapa de Europe Explorer.",
    "cta": "Explorar Gallneukirchen en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "Entre 1832 y 1872, el ferrocarril de caballos entre Bohemia y Linz atravesaba Gallneukirchen.",
    "imageAlt": "Plaza empedrada de Gallneukirchen con la torre de San Galo y casas históricas de colores",
    "back": "Volver a Alta Austria",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTOS",
    "storyTitle": "Una localidad marcada por la fe y el comercio",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.",
    "story": "Gallneukirchen aparece documentada por primera vez en 1125, aunque su parroquia quizá ya existía en el siglo IX. Su nombre recuerda al misionero irlandés Galo y la religión marcó la localidad durante siglos. El poder señorial se concentró en el castillo cercano de Riedegg, fundado en 1145. El mercado creció junto a la iglesia gótica de San Galo. En 1562, bajo los Starhemberg, se introdujo la doctrina luterana y Gallneukirchen siguió siendo protestante hasta 1625. A comienzos del siglo XIX trabajó aquí el sacerdote católico Martin Boos. Sus ideas fortalecieron una comunidad evangélica cuyas instituciones sociales dieron origen al posterior Diakoniewerk. La iglesia de Cristo se construyó en 1905. Gallneukirchen obtuvo rango de ciudad en 2001.",
    "typeLabels": {
      "city": "Localidad",
      "landmark": "Monumento",
      "region": "Región",
      "natural_place": "Espacio natural",
      "historic_area": "Lugar histórico",
      "museum": "Museo",
      "other": "Lugar por descubrir"
    }
  },
  "fr": {
    "locale": "fr_AT",
    "region": "Haute-Autriche",
    "country": "Autriche",
    "title": "Gallneukirchen – église gothique et héritage protestant | Europe Explorer",
    "description": "Découvrez Gallneukirchen en Haute-Autriche : son église gothique, son héritage protestant et l’histoire de l’ancien marché du Gusen.",
    "kicker": "Un bourg entre deux traditions religieuses",
    "lead": "Gallneukirchen s’est développé autour d’un ancien marché et de l’église gothique Saint-Gall. Son histoire est aussi marquée par la Réforme, une communauté évangélique active et une longue tradition d’action sociale.",
    "support": "Explorez le centre historique et ses lieux d’intérêt sur la carte Europe Explorer.",
    "cta": "Explorer Gallneukirchen sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "De 1832 à 1872, le chemin de fer hippomobile reliant la Bohême à Linz traversait Gallneukirchen.",
    "imageAlt": "Place pavée de Gallneukirchen avec le clocher de l’église Saint-Gall et des maisons historiques colorées",
    "back": "Retour en Haute-Autriche",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE",
    "storyTitle": "Une ville façonnée par la foi et le commerce",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "story": "Gallneukirchen est attestée pour la première fois en 1125, mais sa paroisse existait probablement dès le IXe siècle. Son nom évoque le missionnaire irlandais Gallus et la religion a marqué la ville durant des siècles. Le pouvoir régional siégeait au château voisin de Riedegg, fondé en 1145. Le bourg se développa autour de la place et de l’église Saint-Gall, de style gothique au XVe siècle. En 1562, sous les Starhemberg, la doctrine luthérienne fut introduite et Gallneukirchen resta protestante jusqu’en 1625. Au début du XIXe siècle, le prêtre catholique Martin Boos y exerça son ministère. Ses idées renforcèrent une communauté évangélique dont les institutions sociales donnèrent naissance au Diakoniewerk. L’église du Christ fut construite en 1905. La ville fut reconnue en 2001.",
    "typeLabels": {
      "city": "Ville",
      "landmark": "Monument",
      "region": "Région",
      "natural_place": "Site naturel",
      "historic_area": "Lieu historique",
      "museum": "Musée",
      "other": "Lieu à découvrir"
    }
  },
  "it": {
    "locale": "it_AT",
    "region": "Alta Austria",
    "country": "Austria",
    "title": "Gallneukirchen – chiesa gotica e tradizione protestante | Europe Explorer",
    "description": "Scopri Gallneukirchen in Alta Austria: la chiesa gotica di San Gallo, il patrimonio protestante e la storia dell’antico mercato del Gusen.",
    "kicker": "Un borgo tra due tradizioni religiose",
    "lead": "Gallneukirchen nacque intorno a un antico mercato e alla chiesa gotica di San Gallo. La sua storia racconta anche la Riforma, una vivace comunità evangelica e una tradizione di impegno sociale.",
    "support": "Esplora il centro storico e i suoi luoghi d’interesse sulla mappa Europe Explorer.",
    "cta": "Esplora Gallneukirchen sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Dal 1832 al 1872 Gallneukirchen fu attraversata dalla ferrovia a cavalli tra Boemia e Linz.",
    "imageAlt": "Piazza lastricata di Gallneukirchen con il campanile di San Gallo e case storiche colorate",
    "back": "Torna in Alta Austria",
    "distance": "circa",
    "tag": "MAPPA DELLE SCOPERTE",
    "storyTitle": "Una città plasmata dalla fede e dal commercio",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.",
    "story": "Gallneukirchen è attestata per la prima volta nel 1125, ma la sua parrocchia potrebbe risalire al IX secolo. Il nome richiama il missionario irlandese Gallo e la religione ne ha segnato la storia. Il potere locale faceva capo al castello di Riedegg, fondato nel 1145. Il borgo si sviluppò intorno alla piazza e alla chiesa di San Gallo, che assunse la forma gotica nel XV secolo. Nel 1562, sotto gli Starhemberg, fu introdotto il luteranesimo e Gallneukirchen rimase protestante fino al 1625. All’inizio dell’Ottocento vi operò il sacerdote cattolico Martin Boos. Le sue idee rafforzarono una comunità evangelica, le cui istituzioni sociali diedero origine al Diakoniewerk. La chiesa protestante di Cristo fu costruita nel 1905. Gallneukirchen ottenne il titolo di città nel 2001.",
    "typeLabels": {
      "city": "Città",
      "landmark": "Monumento",
      "region": "Regione",
      "natural_place": "Luogo naturale",
      "historic_area": "Luogo storico",
      "museum": "Museo",
      "other": "Luogo da scoprire"
    }
  },
  "nl": {
    "locale": "nl_AT",
    "region": "Opper-Oostenrijk",
    "country": "Oostenrijk",
    "title": "Gallneukirchen – gotische kerk en protestants erfgoed | Europe Explorer",
    "description": "Ontdek Gallneukirchen in Opper-Oostenrijk: de gotische parochiekerk, het protestantse erfgoed en de geschiedenis van de oude Gusenmarkt.",
    "kicker": "Een marktstad tussen twee geloofstradities",
    "lead": "Gallneukirchen groeide rond een oude markt en de gotische kerk van St. Gallus. De geschiedenis weerspiegelt ook de Reformatie, een sterke evangelische gemeenschap en een traditie van maatschappelijke zorg.",
    "support": "Ontdek het historische centrum en de bezienswaardigheden op de kaart van Europe Explorer.",
    "cta": "Ontdek Gallneukirchen op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "Van 1832 tot 1872 liep de paardenspoorlijn tussen Bohemen en Linz door Gallneukirchen.",
    "imageAlt": "Het geplaveide marktplein van Gallneukirchen met de toren van St. Gallus en kleurrijke historische huizen",
    "back": "Terug naar Opper-Oostenrijk",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "storyTitle": "Een stad gevormd door geloof en handel",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht regionale of landsgrenzen.",
    "story": "Gallneukirchen wordt voor het eerst vermeld in 1125, al bestond er vermoedelijk al in de negende eeuw een parochie. De naam verwijst naar de Ierse missionaris Gallus en religie vormde de plaats eeuwenlang. De macht in de streek zetelde in het nabijgelegen kasteel Riedegg, gesticht in 1145. De markt groeide rond het plein en de gotische parochiekerk van St. Gallus. In 1562 voerden de Starhembergs het lutheranisme in; tot 1625 bleef Gallneukirchen protestants. Begin negentiende eeuw werkte de katholieke priester Martin Boos hier. Zijn ideeën versterkten een evangelische gemeenschap, waarvan de sociale instellingen later uitgroeiden tot het Evangelische Diakoniewerk. De Christuskirche werd in 1905 gebouwd. In 2001 kreeg Gallneukirchen stadsrechten.",
    "typeLabels": {
      "city": "Stad",
      "landmark": "Bezienswaardigheid",
      "region": "Regio",
      "natural_place": "Natuurgebied",
      "historic_area": "Historische plek",
      "museum": "Museum",
      "other": "Plek om te ontdekken"
    }
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char])
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view:'map', country:'AT', lat:CENTER.lat, lon:CENTER.lon, zoom:CENTER.zoom, lang }).toString()
}

function renderRelatedCards(items, lang, t) {
  return items.map(item => {
    const photo = destinationPhotoIndex.photos?.[item.id]
    const image = photo
      ? '<img src="' + escapeHtml(photo.src) + '" alt="" loading="lazy" decoding="async" width="160" height="112"><span class="related-photo-credit">Photo: ' + escapeHtml(photo.author) + ' · <a href="' + escapeHtml(photo.filePage) + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + escapeHtml(photo.licenseUrl) + '" target="_blank" rel="license noopener noreferrer">' + escapeHtml(photo.license) + '</a></span>'
      : ''
    return '<article class="related-item"><a class="related-card" href="/' + lang + escapeHtml(item.route) + '"><span class="related-copy"><strong>' + escapeHtml(item.name) + '</strong><span class="related-type">' + escapeHtml(t.typeLabels[item.type] || t.typeLabels.other) + '</span><span class="related-distance">' + escapeHtml(t.distance) + ' ' + escapeHtml(item.distance_km) + ' km</span></span>' + (photo ? '<span class="related-media">' + image.split('<span class="related-photo-credit">')[0] + '</span>' : '') + '</a>' + (photo ? '<span class="related-credit">' + image.split('<span class="related-photo-credit">')[1].replace('</span>', '') + '</span>' : '') + '</article>'
  }).join('')
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status:404, headers:{'content-type':'text/plain; charset=utf-8'} })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Gallneukirchen</span></nav>'
  const jsonLd = [
    { '@context':'https://schema.org', '@type':'City', name:'Gallneukirchen', containedInPlace:{ '@type':'AdministrativeArea', name:t.region }, description:t.description, url:canonical },
    { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:[
      { '@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH },
      { '@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH },
      { '@type':'ListItem',position:3,name:'Gallneukirchen',item:canonical }
    ]}
  ]
  const relations = await getDestinationRelations(DESTINATION_ID)
  const related = relations?.[lang] || []
  const relatedCards = renderRelatedCards(related,lang,t)
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover{text-decoration:underline}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.related{padding:38px clamp(22px,5.5vw,90px);border-top:1px solid #263647}.related h2{font:700 clamp(22px,3vw,32px) Manrope,sans-serif;color:#f4f1e9;margin:8px 0}.related p{color:#aab8c2;line-height:1.7;max-width:760px}.related-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px;margin:22px 0}.related-item{min-width:0}.related-card{display:flex;align-items:stretch;justify-content:space-between;gap:12px;min-height:116px;padding:13px;border:1px solid #34495b;border-radius:8px;background:#142437;color:#eef2f4;text-decoration:none;transition:border-color .15s,transform .15s}.related-card:hover{border-color:#e5a45f;transform:translateY(-2px)}.related-card:focus-visible{outline:2px solid #f2a65a;outline-offset:3px}.related-copy{display:flex;min-width:0;flex:1;flex-direction:column;justify-content:center;gap:7px}.related-copy strong{font:650 15px Manrope,sans-serif;overflow-wrap:anywhere}.related-type,.related-distance{font-size:12px;color:#aab8c2}.related-distance{color:#e5a45f;font-family:'DM Mono',monospace}.related-media{flex:0 0 34%;max-width:180px;min-width:100px;display:flex;align-items:center}.related-media img{display:block;width:100%;height:100px;object-fit:cover;border-radius:5px}.related-credit{display:block;padding:5px 3px 0;color:#8798a5;font-size:10px;line-height:1.5}.related-credit a{color:#d5ae80;text-decoration:none}.related-credit a:hover{text-decoration:underline}.region-back{display:inline-block;margin-top:12px;color:#f2b36e;text-decoration:none;font-weight:700}.region-back:hover{text-decoration:underline}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:620px){.related-grid{grid-template-columns:1fr}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Gallneukirchen</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.region)} · ${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
