import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/garsten'
const DESTINATION_ID = 'at-garsten'
const CENTER = { lat: '48.0216', lon: '14.4079', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION_PATH = '/places/austria/upper-austria'
const COUNTRY_PATH = '/places/austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Garsten_Ehem.Klosterkirche_Am_Platzl_%2801%29.JPG/960px-Garsten_Ehem.Klosterkirche_Am_Platzl_%2801%29.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Garsten_Ehem.Klosterkirche_Am_Platzl_(01).JPG",
  "author": "Bodory Thomas (brightness and contrast adjusted by Bede735)",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
  "width": 960,
  "height": 1280
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "region": "Horní Rakousko",
    "country": "Rakousko",
    "title": "Garsten – bývalý klášter a barokní kostel | Europe Explorer",
    "description": "Objevte Garsten v Horním Rakousku: bývalé benediktinské opatství, barokní kostel s bohatou výzdobou a příběh kláštera zrušeného roku 1787.",
    "kicker": "Barokní dědictví na okraji Steyru",
    "lead": "V Garstenu se nad historickým jádrem zvedá monumentální průčelí někdejšího benediktinského kostela. Barokní chrám přežil zánik kláštera i proměnu jeho budov ve věznici.",
    "support": "Další zajímavosti z Garstenu a okolí postupně doplňujeme do mapy Europe Exploreru.",
    "cta": "Prozkoumat Garsten na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Klášter byl zrušen roku 1787, ale jeho někdejší kostel dodnes slouží jako farní chrám.",
    "imageAlt": "Západní pohled na barokní průčelí bývalého klášterního kostela v Garstenu",
    "back": "Zpět na Horní Rakousko",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Klášter, který proměnil Garsten",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na regionální a státní hranice.",
    "story": "Garsten vyrostlo kolem benediktinského kláštera založeného roku 1082. Jeho počátky jsou spojeny s Otakarem II.; mniši přišli z Göttweigu a za opata Bertholda se klášter stal duchovním i hospodářským centrem okolních údolí. Dnešní podoba areálu vznikla při barokní přestavbě zahájené roku 1677. Kostel navrhl Pietro Francesco Carlone a po jeho smrti pokračovali v práci synové Carlo Antonio a Giovanni Battista; na klášterních budovách se podílel také Jakob Prandtauer. Chrám byl vysvěcen roku 1693. Interiér zdobí štuky, fresky a nizozemské gobelíny. V Losensteinské kapli připomínají monumentální náhrobky šlechtický rod spojený s dějinami regionu. Klášter byl zrušen roku 1787 a jeho budovy od 19. století slouží jako věznice. Kostel však zůstal farním chrámem a dodnes uchovává barokní dědictví.",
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
    "title": "Garsten – ehemaliges Benediktinerstift und Barockkirche | Europe Explorer",
    "description": "Entdecken Sie Garsten in Oberösterreich: das ehemalige Benediktinerstift, seine prachtvolle Barockkirche und die Geschichte der aufgehobenen Abtei.",
    "kicker": "Barockes Erbe vor den Toren von Steyr",
    "lead": "Die mächtige Fassade der ehemaligen Benediktiner-Stiftskirche prägt Garstens Ortskern. Die Barockkirche blieb erhalten, obwohl das Kloster aufgehoben und sein Bau später zum Gefängnis wurde.",
    "support": "Weitere Entdeckungen in Garsten und im Ennstal ergänzen wir nach und nach auf der Europe-Explorer-Karte.",
    "cta": "Garsten auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Das Stift wurde 1787 aufgehoben; die ehemalige Klosterkirche blieb Pfarrkirche.",
    "imageAlt": "Westansicht der barocken Fassade der ehemaligen Stiftskirche in Garsten",
    "back": "Zurück nach Oberösterreich",
    "distance": "ca.",
    "tag": "ENTDECKERKARTE",
    "storyTitle": "Ein Kloster, das Garsten prägte",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Reiseziele nach Luftlinie, unabhängig von Regions- und Staatsgrenzen.",
    "story": "Garsten wuchs um ein Benediktinerkloster, das 1082 gegründet wurde. Mönche aus Göttweig kamen hierher; unter Abt Berthold wurde die Abtei zum geistlichen und wirtschaftlichen Zentrum der Täler. Die heutige Anlage entstand beim barocken Neubau ab 1677. Pietro Francesco Carlone entwarf die Kirche; nach seinem Tod führten seine Söhne Carlo Antonio und Giovanni Battista die Arbeiten fort. Jakob Prandtauer wirkte an den Klostergebäuden mit. 1693 wurde die Kirche geweiht. Stuck, Fresken und niederländische Gobelins prägen den Innenraum. Die Losensteinerkapelle bewahrt monumentale Grabmäler des Adelsgeschlechts. 1787 wurde das Stift aufgehoben; seit dem 19. Jahrhundert dient der Klosterbau als Justizanstalt. Die Kirche blieb Pfarrkirche und bewahrt das barocke Erbe Garstens.",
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
    "title": "Garsten – former abbey and Baroque church in Upper Austria | Europe Explorer",
    "description": "Discover Garsten in Upper Austria: its former Benedictine abbey, richly decorated Baroque church and the story of a monastery dissolved in 1787.",
    "kicker": "A Baroque legacy beside Steyr",
    "lead": "Garsten’s historic centre is shaped by the monumental façade of its former Benedictine abbey church. The Baroque church survived the dissolution of the monastery and the conversion of its buildings into a prison.",
    "support": "More places in Garsten and the Enns valley are being added to the Europe Explorer map over time.",
    "cta": "Explore Garsten on the map",
    "factLabel": "Did you know?",
    "fact": "The abbey was dissolved in 1787, but its former church remains the parish church.",
    "imageAlt": "Western view of the Baroque façade of Garsten’s former abbey church",
    "back": "Back to Upper Austria",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "storyTitle": "The abbey that shaped Garsten",
    "relatedHeading": "Keep discovering Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "story": "Garsten grew around a Benedictine monastery founded in 1082. Monks came from Göttweig, and under Abbot Berthold the abbey became a spiritual and economic centre for the valleys. The present complex took shape during a Baroque rebuilding begun in 1677. Pietro Francesco Carlone designed the church; after his death, his sons Carlo Antonio and Giovanni Battista continued the work, while Jakob Prandtauer contributed to the monastery buildings. Consecrated in 1693, the church is noted for its stucco, frescoes and Dutch tapestries. Monumental tombs in the Losenstein Chapel recall a noble family tied to the region. The abbey was dissolved in 1787; since the nineteenth century its buildings have housed a prison. The church remained the parish church and preserves Garsten’s Baroque heritage.",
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
    "title": "Garsten – antigua abadía e iglesia barroca en Alta Austria | Europe Explorer",
    "description": "Descubre Garsten, en Alta Austria: su antigua abadía benedictina, la iglesia barroca y la historia del monasterio suprimido en 1787.",
    "kicker": "Un legado barroco junto a Steyr",
    "lead": "El centro histórico de Garsten está dominado por la monumental fachada de la antigua iglesia abacial benedictina. El templo barroco sobrevivió a la supresión del monasterio y al uso penitenciario de sus edificios.",
    "support": "Estamos incorporando poco a poco más lugares de Garsten y del valle del Enns al mapa de Europe Explorer.",
    "cta": "Explorar Garsten en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "La abadía fue suprimida en 1787, pero la antigua iglesia monástica sigue siendo parroquial.",
    "imageAlt": "Vista occidental de la fachada barroca de la antigua iglesia abacial de Garsten",
    "back": "Volver a Alta Austria",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTOS",
    "storyTitle": "La abadía que dio forma a Garsten",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.",
    "story": "Garsten creció junto a un monasterio benedictino fundado en 1082. Bajo el abad Berthold, la abadía fue centro espiritual y económico de los valles cercanos. El conjunto nació de la reconstrucción barroca iniciada en 1677. Pietro Francesco Carlone diseñó la iglesia y, tras su muerte, sus hijos Carlo Antonio y Giovanni Battista continuaron las obras; Jakob Prandtauer trabajó en los edificios monásticos. El templo fue consagrado en 1693. Su interior destaca por los estucos, los frescos y los tapices neerlandeses. La capilla de los Losenstein conserva sepulcros monumentales de una familia noble local. La abadía fue suprimida en 1787 y sus edificios albergan una prisión desde el siglo XIX. La iglesia siguió siendo parroquial y conserva el legado barroco de Garsten.",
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
    "title": "Garsten – ancienne abbaye et église baroque en Haute-Autriche | Europe Explorer",
    "description": "Découvrez Garsten en Haute-Autriche : son ancienne abbaye bénédictine, son église baroque et l’histoire du monastère supprimé en 1787.",
    "kicker": "Un héritage baroque près de Steyr",
    "lead": "Le centre historique de Garsten est marqué par la façade monumentale de l’ancienne église abbatiale bénédictine. L’église baroque a survécu à la suppression du monastère, dont les bâtiments sont devenus une prison.",
    "support": "Nous ajoutons progressivement d’autres lieux de Garsten et de la vallée de l’Enns à la carte Europe Explorer.",
    "cta": "Explorer Garsten sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’abbaye fut supprimée en 1787, mais son ancienne église est restée paroissiale.",
    "imageAlt": "Vue occidentale de la façade baroque de l’ancienne église abbatiale de Garsten",
    "back": "Retour en Haute-Autriche",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE",
    "storyTitle": "L’abbaye qui a façonné Garsten",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "story": "Garsten s’est développé autour d’un monastère bénédictin fondé en 1082. Des moines venus de Göttweig s’y installèrent et, sous l’abbé Berthold, l’abbaye devint un centre spirituel des vallées voisines. L’ensemble prit forme lors de la reconstruction baroque commencée en 1677. Pietro Francesco Carlone conçut l’église ; après sa mort, ses fils Carlo Antonio et Giovanni Battista poursuivirent les travaux, avec Jakob Prandtauer pour les bâtiments conventuels. Consacrée en 1693, l’église se distingue par ses stucs, ses fresques et ses tapisseries néerlandaises. La chapelle des Losenstein conserve les tombeaux d’une famille noble locale. L’abbaye fut supprimée en 1787 ; ses bâtiments servent de prison depuis le XIXe siècle. L’église est restée paroissiale et garde le patrimoine baroque.",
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
    "title": "Garsten – antica abbazia e chiesa barocca in Alta Austria | Europe Explorer",
    "description": "Scopri Garsten in Alta Austria: l’antica abbazia benedettina, la ricca chiesa barocca e la storia del monastero soppresso nel 1787.",
    "kicker": "Un’eredità barocca alle porte di Steyr",
    "lead": "Il centro storico di Garsten è dominato dalla facciata monumentale dell’antica chiesa abbaziale benedettina. La chiesa barocca è sopravvissuta alla soppressione del monastero, i cui edifici sono poi diventati un carcere.",
    "support": "Stiamo aggiungendo gradualmente alla mappa Europe Explorer altri luoghi di Garsten e della valle dell’Enns.",
    "cta": "Esplora Garsten sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "L’abbazia fu soppressa nel 1787, ma l’antica chiesa è rimasta parrocchiale.",
    "imageAlt": "Veduta occidentale della facciata barocca dell’antica chiesa abbaziale di Garsten",
    "back": "Torna in Alta Austria",
    "distance": "circa",
    "tag": "MAPPA DELLE SCOPERTE",
    "storyTitle": "L’abbazia che ha segnato Garsten",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.",
    "story": "Garsten crebbe attorno a un monastero benedettino fondato nel 1082. Monaci provenienti da Göttweig vi si stabilirono e, sotto l’abate Berthold, l’abbazia divenne un centro spirituale delle valli vicine. Il complesso assunse la forma attuale con la ricostruzione barocca iniziata nel 1677. Pietro Francesco Carlone progettò la chiesa; dopo la sua morte i figli Carlo Antonio e Giovanni Battista continuarono i lavori. Jakob Prandtauer intervenne negli edifici conventuali. Consacrata nel 1693, la chiesa è nota per stucchi, affreschi e arazzi olandesi. La cappella dei Losenstein conserva i sepolcri di una famiglia nobile della regione. L’abbazia fu soppressa nel 1787; dal XIX secolo gli edifici ospitano un carcere. La chiesa è rimasta parrocchiale e custodisce il patrimonio barocco di Garsten.",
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
    "title": "Garsten – voormalige abdij en barokke kloosterkerk | Europe Explorer",
    "description": "Ontdek Garsten in Opper-Oostenrijk: de voormalige benedictijnenabdij, de rijk versierde barokkerk en de geschiedenis van het klooster.",
    "kicker": "Barok erfgoed bij Steyr",
    "lead": "De monumentale gevel van de voormalige benedictijnse abdijkerk bepaalt het historische centrum van Garsten. De barokkerk bleef behouden, hoewel het klooster werd opgeheven en de gebouwen later een gevangenis werden.",
    "support": "We voegen geleidelijk meer bezienswaardigheden in Garsten en het Ennsdal toe aan de Europe Explorer-kaart.",
    "cta": "Ontdek Garsten op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "De abdij werd in 1787 opgeheven, maar de voormalige kloosterkerk bleef parochiekerk.",
    "imageAlt": "Westelijk zicht op de barokke gevel van de voormalige abdijkerk in Garsten",
    "back": "Terug naar Opper-Oostenrijk",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "storyTitle": "De abdij die Garsten vormgaf",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht regionale of landsgrenzen.",
    "story": "Garsten groeide rond een benedictijnenklooster dat in 1082 werd gesticht. Monniken uit Göttweig vestigden zich hier en onder abt Berthold werd de abdij een geestelijk en economisch centrum voor de omliggende dalen. Het complex kreeg zijn huidige vorm tijdens de barokke herbouw vanaf 1677. Pietro Francesco Carlone ontwierp de kerk; na zijn dood zetten zijn zonen Carlo Antonio en Giovanni Battista het werk voort. Jakob Prandtauer werkte mee aan de kloostergebouwen. De kerk werd in 1693 ingewijd en valt op door stucwerk, fresco’s en Nederlandse wandtapijten. De Losensteinerkapel bewaart graven van een adellijke familie uit de streek. In 1787 werd de abdij opgeheven; sinds de negentiende eeuw zijn de gebouwen een gevangenis. De kerk bleef parochiekerk en bewaart het erfgoed van Garsten.",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Garsten</span></nav>'
  const jsonLd = [
    { '@context':'https://schema.org', '@type':'City', name:'Garsten', containedInPlace:{ '@type':'AdministrativeArea', name:t.region }, description:t.description, url:canonical },
    { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:[
      { '@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH },
      { '@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH },
      { '@type':'ListItem',position:3,name:'Garsten',item:canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Garsten</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.region)} · ${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
