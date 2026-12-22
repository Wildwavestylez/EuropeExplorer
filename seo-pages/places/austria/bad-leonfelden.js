import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/bad-leonfelden'
const DESTINATION_ID = 'at-bad-leonfelden'
const CENTER = { lat: '48.52265', lon: '14.29294', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION_PATH = '/places/austria/upper-austria'
const COUNTRY_PATH = '/places/austria'
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Bad_Leonfelden_Hauptplatz_Brunnen_Linzer_Stra%C3%9Fe.jpg/960px-Bad_Leonfelden_Hauptplatz_Brunnen_Linzer_Stra%C3%9Fe.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Bad_Leonfelden_Hauptplatz_Brunnen_Linzer_Stra%C3%9Fe.jpg',
  author: 'Geolina163',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 960,
  height: 720
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "region": "Horní Rakousko",
    "country": "Rakousko",
    "title": "Bad Leonfelden – historické lázeňské město | Europe Explorer",
    "description": "Objevte Bad Leonfelden v Horním Rakousku: středověké městečko na solné cestě, rašelinné lázně a tradici lázeňství v krajině Mühlviertelu.",
    "kicker": "Od středověké solné cesty k rašelinným lázním",
    "lead": "Na staré solné cestě mezi Podunajím a Čechami vyrostl tržní Leonfelden. Dnes Bad Leonfelden spojuje stopy středověkého opevnění s lázeňskou tradicí založenou na místní rašelině.",
    "support": "Historické centrum, rašeliniště i okolní Mühlviertel můžete objevovat na mapě Europe Exploreru.",
    "cta": "Prozkoumat Bad Leonfelden na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Lázeňským místem se Leonfelden stal roku 1961; jméno Bad Leonfelden získal v roce 1962.",
    "imageAlt": "Náměstí Bad Leonfelden s kašnou a pohledem do ulice Linzer Straße",
    "back": "Zpět na Horní Rakousko",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Od solné cesty k rašelinným lázním",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na regionální a státní hranice.",
    "story": "Bad Leonfelden vyrostlo na cestě spojující Podunají s českými zeměmi. Jméno Leonfelden je doloženo roku 1154 a roku 1356 se místo uvádí jako tržní osada s mýtem a soudní pravomocí. Solná cesta přinášela obchod, poloha u hranic však i nebezpečí. Po husitských vpádech získal trh kolem roku 1470 opevnění; jeho průběh dodnes připomíná okružní Ringstraße. Druhý příběh místa začal díky rašeliništi. Franzensbad získal povolení roku 1881, po první světové válce však zanikl. Roku 1960 se pět místních obyvatel rozhodlo obnovit rašelinné lázně. Leonfelden byl roku 1961 uznán lázeňským místem a o rok později přijal jméno Bad Leonfelden. Středověké obchodní dědictví a lázeňská tradice dodnes utvářejí jeho charakter. Statut města získal roku 2001.",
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
    "title": "Bad Leonfelden – historischer Kurort im Mühlviertel | Europe Explorer",
    "description": "Entdecken Sie Bad Leonfelden in Oberösterreich: den mittelalterlichen Markt an der Salzstraße, die Moorbad-Tradition und das historische Zentrum.",
    "kicker": "Von der Salzstraße zum Moorbad",
    "lead": "Am alten Handelsweg zwischen Donau und Böhmen entstand der Markt Leonfelden. Heute verbindet Bad Leonfelden Spuren mittelalterlicher Befestigung mit einer Kurtradition, die auf dem örtlichen Moor beruht.",
    "support": "Entdecken Sie den historischen Ortskern, das Moor und die Landschaft des Mühlviertels auf der Europe-Explorer-Karte.",
    "cta": "Bad Leonfelden auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Leonfelden wurde 1961 zum Kurort erklärt und erhielt 1962 den Namen Bad Leonfelden.",
    "imageAlt": "Hauptplatz von Bad Leonfelden mit Brunnen und Blick in die Linzer Straße",
    "back": "Zurück nach Oberösterreich",
    "distance": "ca.",
    "tag": "ENTDECKERKARTE",
    "storyTitle": "Von der Salzstraße zum Moorbad",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Reiseziele nach Luftlinie, unabhängig von Regions- und Staatsgrenzen.",
    "story": "Bad Leonfelden entstand an einer alten Handelsroute zwischen dem Donauraum und Böhmen. Der Name Leonfelden ist 1154 belegt; 1356 erscheint der Ort als Markt mit Maut- und Gerichtsrechten. Die Salzstraße brachte Handel, die Grenzlage aber auch Gefahren. Nach den Hussiteneinfällen erhielt der Markt um 1470 eine Befestigung, deren Verlauf heute noch die Ringstraße erkennen lässt. Eine zweite Geschichte begann mit dem Moor. Das Franzensbad erhielt 1881 seine Konzession, schloss jedoch nach dem Ersten Weltkrieg. 1960 beschlossen fünf Einwohner, den Moorbadbetrieb wiederzubeleben. 1961 wurde Leonfelden zum Kurort erklärt, 1962 erhielt es den Namen Bad Leonfelden. Mittelalterlicher Handel und Kurtradition prägen die Stadt bis heute. Stadtrecht erhielt sie 2001.",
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
    "title": "Bad Leonfelden – historic spa town in Upper Austria | Europe Explorer",
    "description": "Discover Bad Leonfelden in Upper Austria: a medieval market on the salt road, a long peat-bath tradition and the historic Mühlviertel town centre.",
    "kicker": "From the medieval salt road to the peat baths",
    "lead": "Leonfelden grew at a trading crossroads between the Danube and Bohemia. Today, Bad Leonfelden brings traces of its medieval defences together with a spa tradition rooted in the surrounding peatland.",
    "support": "Explore the historic centre, peatland and surrounding Mühlviertel on the Europe Explorer map.",
    "cta": "Explore Bad Leonfelden on the map",
    "factLabel": "Did you know?",
    "fact": "Leonfelden was recognised as a spa resort in 1961 and adopted the name Bad Leonfelden in 1962.",
    "imageAlt": "Bad Leonfelden main square, with its fountain and the view towards Linzer Straße",
    "back": "Back to Upper Austria",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "storyTitle": "From the salt road to the peat baths",
    "relatedHeading": "Keep discovering Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "story": "Bad Leonfelden grew along an old trading route between the Danube region and Bohemia. The name Leonfelden is documented in 1154; by 1356 the settlement had market rights, tolls and a court. The salt road brought trade, while the frontier location brought danger. After Hussite incursions, a defensive wall was built around 1470; its former course is still traced by the Ringstraße. A second chapter began with the local peat bog. The Franzensbad received its concession in 1881 but closed after the First World War. In 1960, five residents decided to revive the Moorbad tradition. Leonfelden became a recognised spa resort in 1961 and adopted the name Bad Leonfelden in 1962. Its medieval trading past and spa heritage still shape the town. It gained town status in 2001.",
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
    "title": "Bad Leonfelden – histórica ciudad balneario en Alta Austria | Europe Explorer",
    "description": "Descubre Bad Leonfelden, en Alta Austria: un mercado medieval en la ruta de la sal, la tradición de los baños de turba y el paisaje del Mühlviertel.",
    "kicker": "De la ruta medieval de la sal a los baños de turba",
    "lead": "Leonfelden nació en un cruce comercial entre el Danubio y Bohemia. Hoy Bad Leonfelden combina huellas de sus antiguas defensas con una tradición balnearia ligada a las turberas de la región.",
    "support": "Explora el centro histórico, la turbera y el paisaje del Mühlviertel en el mapa de Europe Explorer.",
    "cta": "Explorar Bad Leonfelden en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "Leonfelden fue reconocido como balneario en 1961 y adoptó el nombre Bad Leonfelden en 1962.",
    "imageAlt": "Plaza principal de Bad Leonfelden, con su fuente y la vista hacia Linzer Straße",
    "back": "Volver a Alta Austria",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTOS",
    "storyTitle": "De la ruta de la sal a los baños de turba",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.",
    "story": "Bad Leonfelden creció junto a una antigua ruta comercial entre el Danubio y Bohemia. El nombre de Leonfelden aparece documentado en 1154 y, en 1356, el lugar ya tenía mercado, peajes y jurisdicción. La ruta de la sal impulsó el comercio, aunque la posición fronteriza también entrañaba peligros. Tras las incursiones husitas se levantó una muralla hacia 1470; su trazado aún se reconoce en la Ringstraße. El Franzensbad obtuvo su concesión en 1881, pero cerró tras la Primera Guerra Mundial. En 1960, cinco vecinos decidieron recuperar los baños de turba. Leonfelden fue reconocido como balneario en 1961 y adoptó el nombre Bad Leonfelden en 1962. Su pasado comercial y la tradición termal siguen definiendo la ciudad, que obtuvo el rango urbano en 2001.",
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
    "title": "Bad Leonfelden – ville thermale historique en Haute-Autriche | Europe Explorer",
    "description": "Découvrez Bad Leonfelden en Haute-Autriche : ancien marché sur la route du sel, bains de tourbe et tradition thermale au cœur du Mühlviertel.",
    "kicker": "De la route du sel aux bains de tourbe",
    "lead": "Leonfelden s’est développé à un carrefour commercial entre le Danube et la Bohême. Bad Leonfelden associe aujourd’hui les traces de ses anciennes fortifications à une tradition thermale liée à la tourbe locale.",
    "support": "Explorez le centre historique, la tourbière et les paysages du Mühlviertel sur la carte Europe Explorer.",
    "cta": "Explorer Bad Leonfelden sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Leonfelden est devenue station thermale en 1961 et a pris le nom de Bad Leonfelden en 1962.",
    "imageAlt": "Place principale de Bad Leonfelden, avec sa fontaine et la rue Linzer Straße en arrière-plan",
    "back": "Retour en Haute-Autriche",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE",
    "storyTitle": "De la route du sel aux bains de tourbe",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "story": "Bad Leonfelden s’est développé sur une ancienne route commerciale entre le Danube et la Bohême. Le nom de Leonfelden est attesté en 1154 et, en 1356, le lieu possède déjà un marché, des péages et une juridiction. La route du sel favorise les échanges, mais la situation frontalière comporte aussi des dangers. Après les incursions hussites, une enceinte est édifiée vers 1470 ; son tracé reste visible dans la Ringstraße. Le Franzensbad obtient une concession en 1881, puis ferme après la Première Guerre mondiale. En 1960, cinq habitants décident de relancer les bains de tourbe. Leonfelden devient station thermale en 1961 et prend le nom de Bad Leonfelden en 1962. Son passé marchand et sa tradition thermale façonnent encore la ville, élevée au rang de ville en 2001.",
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
    "title": "Bad Leonfelden – storica città termale in Alta Austria | Europe Explorer",
    "description": "Scopri Bad Leonfelden in Alta Austria: l’antico mercato sulla via del sale, la tradizione dei bagni di torba e il centro storico del Mühlviertel.",
    "kicker": "Dalla via medievale del sale ai bagni di torba",
    "lead": "Leonfelden nacque all’incrocio delle vie commerciali tra il Danubio e la Boemia. Oggi Bad Leonfelden unisce le tracce delle antiche fortificazioni a una tradizione termale legata alla torba locale.",
    "support": "Scopri il centro storico, la torbiera e il paesaggio del Mühlviertel sulla mappa Europe Explorer.",
    "cta": "Esplora Bad Leonfelden sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Leonfelden fu riconosciuta località termale nel 1961 e assunse il nome Bad Leonfelden nel 1962.",
    "imageAlt": "Piazza principale di Bad Leonfelden, con la fontana e la vista verso Linzer Straße",
    "back": "Torna in Alta Austria",
    "distance": "circa",
    "tag": "MAPPA DELLE SCOPERTE",
    "storyTitle": "Dalla via del sale ai bagni di torba",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.",
    "story": "Bad Leonfelden nacque lungo un’antica via commerciale tra il Danubio e la Boemia. Il nome Leonfelden è documentato dal 1154 e nel 1356 il luogo risulta già un mercato con dazi e giurisdizione. La via del sale favorì gli scambi, ma la posizione di confine comportò anche pericoli. Dopo le incursioni degli Hussiti, intorno al 1470 il mercato fu fortificato; il tracciato delle mura è ancora riconoscibile nella Ringstraße. Il Franzensbad ottenne la concessione nel 1881, ma chiuse dopo la Prima guerra mondiale. Nel 1960 cinque abitanti decisero di rilanciare i bagni di torba. Leonfelden fu riconosciuta località termale nel 1961 e assunse il nome Bad Leonfelden nel 1962. Il passato commerciale e la tradizione termale ne definiscono ancora il carattere; il titolo di città arrivò nel 2001.",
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
    "title": "Bad Leonfelden – historische kuurstad in Opper-Oostenrijk | Europe Explorer",
    "description": "Ontdek Bad Leonfelden in Opper-Oostenrijk: een middeleeuwse markt aan de zoutroute, de veenbadtraditie en het historische Mühlviertel.",
    "kicker": "Van middeleeuwse zoutroute naar veenbad",
    "lead": "Leonfelden ontstond op een handelskruispunt tussen de Donau en Bohemen. Bad Leonfelden verbindt vandaag sporen van de middeleeuwse verdedigingswerken met een kuurtraditie die op het plaatselijke veen steunt.",
    "support": "Ontdek het historische centrum, het veengebied en het Mühlviertel op de kaart van Europe Explorer.",
    "cta": "Ontdek Bad Leonfelden op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "Leonfelden werd in 1961 officieel kuuroord en kreeg in 1962 de naam Bad Leonfelden.",
    "imageAlt": "Hauptplatz in Bad Leonfelden, met de fontein en zicht op de Linzer Straße",
    "back": "Terug naar Opper-Oostenrijk",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "storyTitle": "Van zoutroute naar veenbad",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht regionale of landsgrenzen.",
    "story": "Bad Leonfelden ontstond aan een oude handelsroute tussen het Donaugebied en Bohemen. De naam Leonfelden is in 1154 vermeld; in 1356 had de plaats al marktrechten, tolheffing en rechtspraak. De zoutroute bracht handel, maar de grensligging bracht ook gevaar. Na de Hussitische invallen kreeg de markt rond 1470 een verdedigingsmuur. Het verloop daarvan is nog herkenbaar in de Ringstraße. Een tweede hoofdstuk begon met het plaatselijke veen. Het Franzensbad kreeg in 1881 een vergunning, maar sloot na de Eerste Wereldoorlog. In 1960 besloten vijf inwoners de veenbadtraditie nieuw leven in te blazen. Leonfelden werd in 1961 officieel kuuroord en kreeg in 1962 de naam Bad Leonfelden. Het handelsverleden en de kuurtraditie kenmerken de stad nog altijd. In 2001 kreeg zij stadsrechten.",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Bad Leonfelden</span></nav>'
  const jsonLd = [
    { '@context':'https://schema.org', '@type':'City', name:'Bad Leonfelden', containedInPlace:{ '@type':'AdministrativeArea', name:t.region }, description:t.description, url:canonical },
    { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:[
      { '@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH },
      { '@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH },
      { '@type':'ListItem',position:3,name:'Bad Leonfelden',item:canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Bad Leonfelden</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.region)} · ${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
