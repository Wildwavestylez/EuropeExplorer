import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/losenstein'
const DESTINATION_ID = 'at-losenstein'
const CENTER = { lat: '47.9249', lon: '14.4340', zoom: '15' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION_PATH = '/places/austria/upper-austria'
const COUNTRY_PATH = '/places/austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Losenstein_-_Burgruine.JPG/1280px-Losenstein_-_Burgruine.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Losenstein_-_Burgruine.JPG",
  "author": "C.Stadler/Bwag",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 1280,
  "height": 816
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "region": "Horní Rakousko",
    "country": "Rakousko",
    "title": "Losenstein – městečko a hrad v údolí Enže | Europe Explorer",
    "description": "Objevte Losenstein v Horním Rakousku: středověký hrad na skále, historii rodu Losensteinů a tradici hřebíkářů.",
    "kicker": "Hradní skála nad údolím Enže",
    "lead": "Nad městečkem Losenstein se zvedá rozsáhlá zřícenina hradu, který kdysi střežil důležitou cestu údolím Enže. Pod hradem si obec uchovala vlastní řemeslnou historii.",
    "support": "Prozkoumejte Losenstein, hradní ostroh i okolní krajinu údolí Enže přímo na mapě Europe Exploreru.",
    "cta": "Prozkoumat Losenstein na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Místní hřebíkářský cech měl vlastní řád už roku 1498.",
    "imageAlt": "Západní pohled na zříceninu hradu Losenstein nad městečkem",
    "back": "Zpět na Horní Rakousko",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Hrad, který střežil cestu údolím Enže",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na regionální a státní hranice.",
    "story": "Losenstein leží v údolí Enže pod skalním ostrohem, na němž se zachovala rozsáhlá středověká zřícenina. Štýrští Otakarové založili hrad kolem roku 1150; první písemná zmínka pochází z roku 1170. Pevnost střežila důležitou cestu podél řeky a měla právo vybírat mýto. Roku 1252 získal Dietmar ze Steyru hrad a panství výměnou za město Steyr. Jeho potomci přijali jméno Losenstein a sídlili zde až do roku 1418, kdy hrad opustili. Od poloviny 16. století stavba chátrala a po vymření rodu roku 1692 přešla na Auerspergy. Horní Rakousko zříceninu koupilo roku 1905 a zachránilo její zdivo. Místní identitu utvářelo také řemeslo: hřebíkáři měli vlastní cechovní řád už roku 1498. Dnes hradní skála dominuje městečku a připomíná dobu, kdy šlechtická pevnost kontrolovala cestu údolím Enže.",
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
    "title": "Losenstein – Burg und historischer Ort im Ennstal | Europe Explorer",
    "description": "Entdecken Sie Losenstein in Oberösterreich: die mittelalterliche Burgruine, die Herren von Losenstein und die Nagelschmiedetradition.",
    "kicker": "Eine Burg über dem Ennstal",
    "lead": "Über dem Ort Losenstein erhebt sich eine große mittelalterliche Burgruine, die einst den Verkehrsweg durch das Ennstal sicherte. Der Ort bewahrt zugleich eine eigene Handwerkstradition.",
    "support": "Entdecken Sie Losenstein, den Burgfelsen und die Landschaft des Ennstals auf der Europe-Explorer-Karte.",
    "cta": "Losenstein auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Die Nagelschmiede von Losenstein erhielten bereits 1498 eine Zunftordnung.",
    "imageAlt": "Westansicht der Burgruine Losenstein über dem Ort",
    "back": "Zurück nach Oberösterreich",
    "distance": "ca.",
    "tag": "ENTDECKERKARTE",
    "storyTitle": "Eine Burg als Wächterin des Ennstals",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Reiseziele nach Luftlinie, unabhängig von Regions- und Staatsgrenzen.",
    "story": "Losenstein liegt im Ennstal unter einem Felsen mit ausgedehnter mittelalterlicher Burgruine. Die steirischen Otakare errichteten die Burg um 1150; erstmals urkundlich erwähnt wurde sie 1170. 1252 erhielt Dietmar von Steyr Burg und Herrschaft Losenstein im Tausch gegen die Stadt Steyr. Seine Nachkommen, die Herren von Losenstein, verließen die Burg 1418 und verlegten ihren Verwaltungssitz. Ab der Mitte des 16. Jahrhunderts verfiel das Bauwerk; nach dem Aussterben der Familie 1692 fiel die Ruine an die Auersperg. 1905 erwarb das Land Oberösterreich die Anlage und sicherte den Baubestand. Auch das Handwerk prägte den Ort: Die Nagelschmiede erhielten bereits 1498 eine Zunftordnung. Heute erhebt sich der Burgfelsen über dem Dorf und erinnert an die Geschichte eines einstigen Herrschaftssitzes.",
    "typeLabels": {
      "city": "Ort",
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
    "title": "Losenstein – historic village and castle in the Enns valley | Europe Explorer",
    "description": "Discover Losenstein in Upper Austria: its medieval castle ruins, the Lords of Losenstein and a long nail-making tradition.",
    "kicker": "A castle above the Enns valley",
    "lead": "A substantial medieval castle ruin crowns the rocky ridge above Losenstein. Below it, the village preserves the story of a noble family and generations of skilled nail-makers.",
    "support": "Explore Losenstein, its castle rock and the surrounding Enns valley on the Europe Explorer map.",
    "cta": "Explore Losenstein on the map",
    "factLabel": "Did you know?",
    "fact": "Losenstein’s nail-makers had a guild ordinance as early as 1498.",
    "imageAlt": "West-facing view of Losenstein castle ruins above the village",
    "back": "Back to Upper Austria",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "storyTitle": "The castle that guarded the Enns valley",
    "relatedHeading": "Keep discovering Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "story": "Losenstein lies in the Enns valley beneath a rocky outcrop crowned by the remains of a medieval castle. Styrian Otakars built it around 1150; records first mention it in 1170. In 1252 Dietmar of Steyr received the castle and lordship of Losenstein in exchange for the town of Steyr. The Lords of Losenstein left the castle in 1418 and moved their seat elsewhere. The fortress fell into decline from the mid-sixteenth century; after the family died out in 1692, the ruin passed to the Auerspergs. Upper Austria acquired it in 1905 to safeguard the surviving walls. Losenstein’s nail-makers had a guild ordinance as early as 1498. Today the castle rock rises above the settlement, recalling the time when a stronghold controlled the Enns valley.",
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
    "title": "Losenstein – pueblo histórico y castillo en el valle del Enns | Europe Explorer",
    "description": "Descubre Losenstein, en Alta Austria: su castillo medieval, la familia noble de Losenstein y la tradición de los claveros.",
    "kicker": "Un castillo sobre el valle del Enns",
    "lead": "Las ruinas de un gran castillo medieval coronan la roca sobre Losenstein. A sus pies, el pueblo conserva la memoria de una familia noble y de sus antiguos artesanos.",
    "support": "Explora Losenstein, la roca del castillo y el paisaje del valle del Enns en el mapa de Europe Explorer.",
    "cta": "Explorar Losenstein en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "Los fabricantes de clavos de Losenstein ya tenían ordenanzas gremiales en 1498.",
    "imageAlt": "Vista occidental de las ruinas del castillo de Losenstein sobre el pueblo",
    "back": "Volver a Alta Austria",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTOS",
    "storyTitle": "La fortaleza que vigilaba el valle del Enns",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.",
    "story": "Losenstein se encuentra en el valle del Enns, bajo un promontorio rocoso coronado por los restos de un castillo medieval. Los Otakar de Estiria la construyeron hacia 1150; aparece en documentos en 1170. En 1252 Dietmar de Steyr recibió la fortaleza y el señorío de Losenstein a cambio de la ciudad de Steyr. Los señores de Losenstein la abandonaron en 1418 y trasladaron su sede. El deterioro comenzó a mediados del siglo XVI; tras extinguirse la familia en 1692, la ruina pasó a los Auersperg. En 1905 la adquirió el estado de Alta Austria para conservar sus muros. Los fabricantes de clavos ya tenían ordenanzas gremiales en 1498. Hoy, la roca del castillo domina el pueblo y recuerda cuando una fortaleza señorial controlaba el paso por el valle.",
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
    "title": "Losenstein – bourg historique et château dans la vallée de l’Enns | Europe Explorer",
    "description": "Découvrez Losenstein en Haute-Autriche : son château médiéval, les seigneurs de Losenstein et la tradition des cloutiers.",
    "kicker": "Un château au-dessus de la vallée de l’Enns",
    "lead": "Une vaste ruine médiévale couronne le rocher au-dessus de Losenstein. Le bourg conserve aussi la mémoire d’une famille seigneuriale et de ses artisans.",
    "support": "Explorez Losenstein, son rocher fortifié et les paysages de la vallée de l’Enns sur la carte Europe Explorer.",
    "cta": "Explorer Losenstein sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les cloutiers de Losenstein possédaient déjà un règlement de corporation en 1498.",
    "imageAlt": "Vue occidentale des ruines du château de Losenstein au-dessus du bourg",
    "back": "Retour en Haute-Autriche",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE",
    "storyTitle": "Le château qui gardait la vallée de l’Enns",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "story": "Losenstein se trouve dans la vallée de l’Enns, au pied d’un éperon rocheux couronné par les vestiges d’un château médiéval. Les Otakars de Styrie bâtirent la forteresse vers 1150, mentionnée pour la première fois en 1170. En 1252, Dietmar de Steyr reçut le château et la seigneurie de Losenstein en échange de la ville de Steyr. Les seigneurs de Losenstein quittèrent le château en 1418 et déplacèrent leur siège. Le déclin commença au milieu du XVIe siècle ; après l’extinction de la famille en 1692, les ruines passèrent aux Auersperg. En 1905, la Haute-Autriche les acquit pour préserver les vestiges. Les cloutiers possédaient déjà un règlement de corporation en 1498. Aujourd’hui, le rocher du château domine le village et rappelle l’époque où la forteresse contrôlait la vallée.",
    "typeLabels": {
      "city": "Bourg",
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
    "title": "Losenstein – borgo storico e castello nella valle dell’Enns | Europe Explorer",
    "description": "Scopri Losenstein in Alta Austria: le rovine medievali, i signori di Losenstein e la tradizione dei fabbri chiodaioli.",
    "kicker": "Un castello sopra la valle dell’Enns",
    "lead": "Un’ampia rovina medievale domina Losenstein da uno sperone roccioso. Il borgo conserva anche la memoria di una famiglia nobile e degli antichi artigiani.",
    "support": "Esplora Losenstein, la rocca del castello e il paesaggio della valle dell’Enns sulla mappa Europe Explorer.",
    "cta": "Esplora Losenstein sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "I fabbri chiodaioli di Losenstein avevano già un ordinamento corporativo nel 1498.",
    "imageAlt": "Veduta occidentale delle rovine del castello di Losenstein sopra il borgo",
    "back": "Torna in Alta Austria",
    "distance": "circa",
    "tag": "MAPPA DELLE SCOPERTE",
    "storyTitle": "Il castello che sorvegliava la valle dell’Enns",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.",
    "story": "Losenstein si trova nella valle dell’Enns, ai piedi di uno sperone roccioso dominato dai resti di un castello medievale. Gli Otakar di Stiria lo costruirono intorno al 1150; è citato per la prima volta nel 1170. Nel 1252 Dietmar di Steyr ricevette il castello e la signoria di Losenstein in cambio della città di Steyr. I signori di Losenstein abbandonarono la fortezza nel 1418 e trasferirono altrove la propria sede. Il declino iniziò verso la metà del Cinquecento; dopo l’estinzione della famiglia nel 1692, la rovina passò agli Auersperg. Nel 1905 l’Alta Austria la acquistò per salvaguardarne le mura. I fabbri chiodaioli avevano già un ordinamento corporativo nel 1498. Oggi la rocca domina il paese e ricorda il tempo in cui il castello controllava la valle.",
    "typeLabels": {
      "city": "Borgo",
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
    "title": "Losenstein – historisch dorp en kasteel in het Ennsdal | Europe Explorer",
    "description": "Ontdek Losenstein in Opper-Oostenrijk: de middeleeuwse kasteelruïne, de heren van Losenstein en de traditie van nagelsmeden.",
    "kicker": "Een burcht boven het Ennsdal",
    "lead": "Een grote middeleeuwse kasteelruïne bekroont de rots boven Losenstein. Het dorp bewaart daarnaast de geschiedenis van een adellijke familie en oude ambachten.",
    "support": "Verken Losenstein, de kasteelrots en het landschap van het Ennsdal op de Europe Explorer-kaart.",
    "cta": "Ontdek Losenstein op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "De nagelsmeden van Losenstein hadden al in 1498 een eigen gildeverordening.",
    "imageAlt": "Westelijk zicht op de kasteelruïne van Losenstein boven het dorp",
    "back": "Terug naar Opper-Oostenrijk",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "storyTitle": "De burcht die het Ennsdal bewaakte",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht regionale of landsgrenzen.",
    "story": "Losenstein ligt in het Ennsdal onder een rots waarop de resten van een middeleeuws kasteel staan. De Stiermarkse Otakaren bouwden het rond 1150; de eerste vermelding dateert uit 1170. In 1252 kreeg Dietmar van Steyr het kasteel en de heerlijkheid Losenstein in ruil voor de stad Steyr. De heren van Losenstein verlieten de burcht in 1418 en verplaatsten hun bestuurszetel. Vanaf het midden van de zestiende eeuw raakte het complex in verval; na het uitsterven van de familie in 1692 kwam de ruïne bij de Auerspergs. Opper-Oostenrijk kocht haar in 1905 om de muren te behouden. De nagelsmeden hadden al in 1498 een eigen gildeverordening. Vandaag torent de kasteelrots boven de plaats uit en herinnert zij aan de tijd waarin de burcht het dal beheerste.",
    "typeLabels": {
      "city": "Plaats",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Losenstein</span></nav>'
  const jsonLd = [
    { '@context':'https://schema.org', '@type':'City', name:'Losenstein', containedInPlace:{ '@type':'AdministrativeArea', name:t.region }, description:t.description, url:canonical },
    { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:[
      { '@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH },
      { '@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH },
      { '@type':'ListItem',position:3,name:'Losenstein',item:canonical }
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
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Losenstein</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
