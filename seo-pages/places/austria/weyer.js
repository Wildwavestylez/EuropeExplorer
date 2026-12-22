import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/weyer'
const DESTINATION_ID = 'at-weyer'
const CENTER = { lat: '47.857478', lon: '14.664486', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION_PATH = '/places/austria/upper-austria'
const COUNTRY_PATH = '/places/austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Weyer_%28O%C3%96%29_-_Kirche.JPG/1280px-Weyer_%28O%C3%96%29_-_Kirche.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Weyer_(O%C3%96)_-_Kirche.JPG",
  "author": "C.Stadler/Bwag",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 1280,
  "height": 900
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "region": "Horní Rakousko",
    "country": "Rakousko",
    "title": "Weyer – historické městečko v údolí Enže | Europe Explorer",
    "description": "Objevte Weyer v Horním Rakousku: středověký trh, měšťanské domy, kostel svatého Jana a Egererův zámek.",
    "kicker": "Zlaté městečko staré železářské oblasti",
    "lead": "V údolí Enže vyrostl Weyer jako bohatý trh spojený s obchodem se železem. Historické náměstí, kostel svatého Jana a Egererův zámek připomínají jeho někdejší význam.",
    "support": "Na mapě Europe Exploreru prozkoumejte historické jádro Weyer i další místa údolí Enže a Horního Rakouska.",
    "cta": "Prozkoumat Weyer na mapě",
    "factLabel": "Věděli jste?",
    "fact": "V 15. a 16. století se Weyer díky obchodu se železem přezdívalo „zlaté městečko“.",
    "imageAlt": "Kostel svatého Jana Evangelisty v historickém městečku Weyer",
    "back": "Zpět na Horní Rakousko",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Od železářského trhu ke zlatému městečku",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na regionální a státní hranice.",
    "story": "Weyer se poprvé objevuje v písemných pramenech roku 1259, kdy byla v místě „in piscina“ vysvěcena filiální kaple svatého Jana. Osada v údolí Enže brzy těžila z obchodu se železem a práce hamrů, které spojovaly alpské doly s řemeslnými dílnami. Roku 1390 potvrdil vévoda Albrecht III. zdejší týdenní trh; v 15. a 16. století se Weyer díky prosperitě přezdívalo „zlaté městečko“. Bohatství připomínají měšťanské domy na náměstí i Egererův zámek, který nechal roku 1561 vystavět hamernický mistr Wolf Egerer. Tržní znak udělil Ferdinand I. roku 1564. Dějiny poznamenal také požár a plenění roku 1532, po němž se městečko znovu zvedlo. Dnešní Weyer si uchovává historické jádro, kostel svatého Jana a atmosféru někdejšího centra železářské oblasti Eisenwurzen.",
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
    "title": "Weyer – historischer Marktort im Ennstal | Europe Explorer",
    "description": "Entdecken Sie Weyer in Oberösterreich: den alten Eisenmarkt, Bürgerhäuser, die Pfarrkirche und das Egererschlössl.",
    "kicker": "Das goldene Märktl der Eisenwurzen",
    "lead": "Im Ennstal entwickelte sich Weyer zu einem wohlhabenden Markt des Eisenhandels. Der historische Marktplatz, die Pfarrkirche und das Egererschlössl erinnern an seine frühere Bedeutung.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte den historischen Ortskern und weitere Ziele im Ennstal und in Oberösterreich.",
    "cta": "Weyer auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Im 15. und 16. Jahrhundert wurde Weyer wegen seines Wohlstands „goldenes Märktl“ genannt.",
    "imageAlt": "Die Pfarrkirche St. Johannes Evangelist im historischen Markt Weyer",
    "back": "Zurück nach Oberösterreich",
    "distance": "ca.",
    "tag": "ENTDECKERKARTE",
    "storyTitle": "Vom Eisenmarkt zum goldenen Märktl",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Reiseziele nach Luftlinie, unabhängig von Regions- und Staatsgrenzen.",
    "story": "Weyer wird erstmals 1259 urkundlich erwähnt, als „in piscina“ eine dem heiligen Johannes geweihte Filialkirche entstand. Der Ort im Ennstal entwickelte sich durch Eisenhandel und Hammerwerke, die alpine Erzgewinnung mit dem Handwerk verbanden. 1390 bestätigte Herzog Albrecht III. den Wochenmarkt; im 15. und 16. Jahrhundert brachte der Wohlstand Weyer den Beinamen „goldenes Märktl“ ein. Bürgerhäuser am Marktplatz und das Egererschlössl erinnern daran. Hammerherr Wolf Egerer ließ das Schloss 1561 errichten. 1564 verlieh Kaiser Ferdinand I. dem Markt ein eigenes Wappen. 1532 wurde Weyer geplündert und in Brand gesetzt, doch der Ort baute sich wieder auf. Heute bewahren der Ortskern, die Pfarrkirche und historische Häuser die Atmosphäre eines einstigen Zentrums der Eisenwurzen.",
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
    "title": "Weyer – historic market town in the Enns valley | Europe Explorer",
    "description": "Discover Weyer in Upper Austria: its historic iron market, old merchant houses, parish church and Egerer Castle.",
    "kicker": "The golden little market of the Eisenwurzen",
    "lead": "Weyer grew into a prosperous iron-trading market in the Enns valley. Its historic square, Saint John’s parish church and Egerer Castle recall the town’s former importance.",
    "support": "Explore Weyer’s historic centre and other destinations in the Enns valley and Upper Austria on the Europe Explorer map.",
    "cta": "Explore Weyer on the map",
    "factLabel": "Did you know?",
    "fact": "In the fifteenth and sixteenth centuries, Weyer was known as the “golden little market” for its prosperity.",
    "imageAlt": "The parish church of Saint John the Evangelist in historic Weyer",
    "back": "Back to Upper Austria",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "storyTitle": "From iron market to golden little town",
    "relatedHeading": "Keep discovering Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "story": "Weyer first appears in written records in 1259, when a chapel dedicated to Saint John was consecrated here. The settlement in the Enns valley grew through the iron trade and hammer mills linking Alpine ore with skilled workshops. In 1390 Duke Albert III confirmed its weekly market; prosperity in the fifteenth and sixteenth centuries earned Weyer the name “golden little market”. Historic houses around the square and Egerer Castle recall that era. Ironmaster Wolf Egerer built the castle in 1561. In 1564 Emperor Ferdinand I granted the market its own coat of arms. Raiders plundered and burned Weyer in 1532, but residents rebuilt it. Today, the compact centre, Saint John’s parish church and old merchant houses preserve the character of a former hub of the Eisenwurzen ironworking region.",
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
    "title": "Weyer – localidad histórica del valle del Enns | Europe Explorer",
    "description": "Descubre Weyer, en Alta Austria: su antiguo mercado del hierro, casas históricas, iglesia parroquial y castillo Egerer.",
    "kicker": "El pequeño mercado dorado de Eisenwurzen",
    "lead": "Weyer prosperó como mercado del hierro en el valle del Enns. Su plaza histórica, la iglesia de san Juan y el castillo Egerer recuerdan la importancia que tuvo el comercio en la localidad.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico de Weyer y otros destinos del valle del Enns y Alta Austria.",
    "cta": "Explorar Weyer en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "En los siglos XV y XVI, la prosperidad del comercio del hierro hizo que Weyer fuera conocido como el «pequeño mercado de oro».",
    "imageAlt": "La iglesia parroquial de san Juan Evangelista en el histórico Weyer",
    "back": "Volver a Alta Austria",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTOS",
    "storyTitle": "Del mercado del hierro al pequeño mercado dorado",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.",
    "story": "Weyer aparece en documentos en 1259, cuando se consagró aquí una capilla filial dedicada a san Juan. Situada en el valle del Enns, la localidad prosperó gracias al comercio del hierro y a los martinetes que unían las minas alpinas con talleres artesanos. En 1390 el duque Alberto III confirmó su mercado semanal; la prosperidad de los siglos XV y XVI le valió el apodo de «pequeño mercado de oro». Las casas históricas de la plaza y el castillo Egerer recuerdan aquella época. El maestro herrero Wolf Egerer construyó el castillo en 1561. En 1564 el emperador Fernando I concedió al mercado su escudo. En 1532 una incursión saqueó e incendió Weyer, que fue reconstruida. Hoy, el centro histórico, la iglesia de san Juan y las casas burguesas conservan el carácter de un núcleo de Eisenwurzen.",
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
    "title": "Weyer – bourg historique dans la vallée de l’Enns | Europe Explorer",
    "description": "Découvrez Weyer en Haute-Autriche : ancien marché du fer, maisons bourgeoises, église Saint-Jean et château Egerer.",
    "kicker": "Le petit marché d’or de l’Eisenwurzen",
    "lead": "Weyer prospéra comme marché du fer dans la vallée de l’Enns. Sa place historique, l’église Saint-Jean et le château Egerer rappellent l’importance passée du bourg.",
    "support": "Explorez sur la carte Europe Explorer le centre historique de Weyer et d’autres destinations de la vallée de l’Enns et de Haute-Autriche.",
    "cta": "Explorer Weyer sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Aux XVe et XVIe siècles, Weyer était surnommé le « petit marché d’or » en raison de sa prospérité.",
    "imageAlt": "L’église paroissiale Saint-Jean l’Évangéliste dans le bourg historique de Weyer",
    "back": "Retour en Haute-Autriche",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE",
    "storyTitle": "Du marché du fer au petit marché d’or",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "story": "Weyer apparaît en 1259, lors de la consécration d’une chapelle filiale dédiée à saint Jean. Situé dans la vallée de l’Enns, le bourg prospéra grâce au commerce du fer et aux martinets reliant les mines alpines aux ateliers. En 1390, le duc Albert III confirma son marché hebdomadaire ; la prospérité des XVe et XVIe siècles valut à Weyer le surnom de « petit marché d’or ». Les maisons anciennes de la place et le château Egerer rappellent cette époque. Le maître de forge Wolf Egerer fit construire le château en 1561. En 1564, l’empereur Ferdinand Ier accorda au marché ses armoiries. En 1532, des pillards incendièrent Weyer, ensuite reconstruite. Aujourd’hui, le centre historique, l’église Saint-Jean et les maisons bourgeoises évoquent un ancien foyer sidérurgique de l’Eisenwurzen.",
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
    "title": "Weyer – borgo storico nella valle dell’Enns | Europe Explorer",
    "description": "Scopri Weyer in Alta Austria: l’antico mercato del ferro, le case storiche, la chiesa di San Giovanni e il castello Egerer.",
    "kicker": "Il piccolo mercato d’oro dell’Eisenwurzen",
    "lead": "Weyer prosperò come mercato del ferro nella valle dell’Enns. La piazza storica, la chiesa di San Giovanni e il castello Egerer ricordano l’importanza commerciale del borgo.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico di Weyer e altre destinazioni nella valle dell’Enns e in Alta Austria.",
    "cta": "Esplora Weyer sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Nei secoli XV e XVI Weyer era chiamata «piccolo mercato d’oro» per la sua prosperità.",
    "imageAlt": "La chiesa parrocchiale di San Giovanni Evangelista nel borgo storico di Weyer",
    "back": "Torna in Alta Austria",
    "distance": "circa",
    "tag": "MAPPA DELLE SCOPERTE",
    "storyTitle": "Dal mercato del ferro al piccolo borgo d’oro",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.",
    "story": "Weyer compare nei documenti nel 1259, quando fu consacrata una cappella filiale dedicata a san Giovanni. Il borgo nella valle dell’Enns prosperò grazie al commercio del ferro e ai magli che collegavano le miniere alpine alle botteghe. Nel 1390 il duca Alberto III confermò il mercato settimanale; la ricchezza dei secoli XV e XVI valse a Weyer il soprannome di «piccolo mercato d’oro». Le case della piazza e il castello Egerer ricordano quell’epoca. Il maestro fabbro Wolf Egerer fece costruire il castello nel 1561. Nel 1564 l’imperatore Ferdinando I concesse al mercato il proprio stemma. Nel 1532 un’incursione incendiò Weyer, poi ricostruita dagli abitanti. Oggi il centro, la chiesa di San Giovanni e le case borghesi conservano il carattere di un antico centro siderurgico dell’Eisenwurzen.",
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
    "title": "Weyer – historisch marktstadje in het Ennsdal | Europe Explorer",
    "description": "Ontdek Weyer in Opper-Oostenrijk: de oude ijzermarkt, historische koopmanshuizen, de Johanneskerk en het Egererschlössl.",
    "kicker": "Het gouden marktje van de Eisenwurzen",
    "lead": "Weyer groeide uit tot een welvarende ijzermarkt in het Ennsdal. Het historische plein, de Johanneskerk en het Egererschlössl herinneren aan het vroegere belang van de plaats.",
    "support": "Verken het historische centrum van Weyer en andere bestemmingen in het Ennsdal en Opper-Oostenrijk op de Europe Explorer-kaart.",
    "cta": "Ontdek Weyer op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "In de vijftiende en zestiende eeuw stond Weyer vanwege zijn welvaart bekend als het ‘gouden marktje’.",
    "imageAlt": "De parochiekerk van Johannes de Evangelist in het historische Weyer",
    "back": "Terug naar Opper-Oostenrijk",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "storyTitle": "Van ijzermarkt naar gouden marktje",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht regionale of landsgrenzen.",
    "story": "Weyer wordt genoemd in bronnen uit 1259, toen hier een aan Johannes gewijde bijkerk werd ingewijd. De plaats in het Ennsdal groeide dankzij de ijzerhandel en hamermolens die Alpenmijnen met werkplaatsen verbonden. In 1390 bevestigde hertog Albrecht III de wekelijkse markt; de welvaart in de vijftiende en zestiende eeuw leverde Weyer de bijnaam ‘gouden marktje’ op. Historische huizen rond het plein en het Egererschlössl herinneren aan die tijd. IJzermeester Wolf Egerer liet het kasteel in 1561 bouwen. In 1564 verleende keizer Ferdinand I de markt een eigen wapenschild. In 1532 werd Weyer geplunderd en in brand gestoken, waarna de inwoners de plaats herbouwden. Het centrum, de Johanneskerk en oude koopmanshuizen bewaren de sfeer van een voormalig ijzercentrum in de Eisenwurzen.",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Weyer</span></nav>'
  const jsonLd = [
    { '@context':'https://schema.org', '@type':'City', name:'Weyer', containedInPlace:{ '@type':'AdministrativeArea', name:t.region }, description:t.description, url:canonical },
    { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:[
      { '@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH },
      { '@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH },
      { '@type':'ListItem',position:3,name:'Weyer',item:canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Weyer</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
