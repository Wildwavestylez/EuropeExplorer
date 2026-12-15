import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/frohnleiten'
const DESTINATION_ID = 'at-frohnleiten'
const CENTER = { lat: '47.269680', lon: '15.324440', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/steiermark'
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/c/c6/Frohnleiten_-_Altstadt.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Frohnleiten_-_Altstadt.JPG',
  author: 'C.Stadler/Bwag',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 5000,
  height: 2970
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Štýrsko",
    "title": "Frohnleiten – malebné historické město na řece Mur | Europe Explorer",
    "description": "Objevte Frohnleiten ve Štýrsku: barevné historické centrum na řece Mur, středověký Tabor a příběh města, které vyrostlo díky starému mostu.",
    "kicker": "Historické město na březích Muru",
    "lead": "Frohnleiten se rozvinul u důležitého přechodu přes řeku Mur. Jeho barevná silueta, staré náměstí a stopy středověkého opevnění připomínají dobu, kdy zdejší most přiváděl obchodníky i cestovatele.",
    "support": "Prozkoumejte historické centrum, nábřeží Muru i okolní štýrskou krajinu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Frohnleiten na mapě",
    "storyTitle": "Město, které vyrostlo díky mostu přes Mur",
    "factLabel": "Věděli jste?",
    "fact": "Frohnleiten získal status Stadtgemeinde v roce 2001.",
    "imageAlt": "Historické centrum Frohnleitenu s barevnými domy, kostelem a řekou Mur v popředí.",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti bez ohledu na státní hranice.",
    "distance": "cca",
    "back": "Zpět do Štýrska",
    "tag": "MAPA OBJEVOVÁNÍ",
    "story": "Příběh Frohnleitenu začal u Muru, který byl ve středověku důležitou dopravní tepnou. Na konci 13. století nechali hrabata z Pfannbergu postavit most v místě, kde obchodní cesta směrem ke Grazu přecházela na druhý břeh. Most nebyl jen technickou stavbou: přiváděl obchod, cestující i příjmy z mýta. Na vyvýšeném svahu nad řekou proto vznikl trh, který rychle prosperoval díky poloze na cestě i napojení na dálkovou plavbu a voroplavbu. V 15. a 16. století se po Muru přepravovalo dřevo, železo a sůl, proti proudu mířilo mimo jiné víno a med. Železnice otevřená roku 1844 tuto dopravní výhodu změnila a město muselo hledat nové hospodářské příležitosti. Historické jádro si však uchovalo svou osobitou siluetu, Tabor z 15. století i klášterní kostel ze 17. století. Novodobou kapitolou se stalo lázeňství a roku 2001 získal Frohnleiten status městské obce."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Steiermark",
    "title": "Frohnleiten – historische Murstadt mit malerischer Altstadtsilhouette | Europe Explorer",
    "description": "Entdecken Sie Frohnleiten in der Steiermark: die farbenfrohe Altstadt an der Mur, den mittelalterlichen Tabor und die Geschichte einer Stadt am alten Brückenweg.",
    "kicker": "Historische Stadt an der Mur",
    "lead": "Frohnleiten entwickelte sich an einem wichtigen Murübergang. Die farbige Häuserzeile, der historische Hauptplatz und Spuren der mittelalterlichen Befestigung erzählen von einer Zeit, in der die Brücke Händler und Reisende anzog.",
    "support": "Entdecken Sie die Altstadt, das Murufer und die steirische Landschaft rund um Frohnleiten auf der Europe-Explorer-Karte.",
    "cta": "Frohnleiten auf der Karte entdecken",
    "storyTitle": "Eine Stadt, die mit einer Brücke begann",
    "factLabel": "Schon gewusst?",
    "fact": "Frohnleiten erhielt im Jahr 2001 den Status einer Stadtgemeinde.",
    "imageAlt": "Die historische Altstadt von Frohnleiten mit farbigen Häusern, Kirche und der Mur im Vordergrund.",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen anderen Ziele nach Luftlinienentfernung, unabhängig von Staatsgrenzen.",
    "distance": "ca.",
    "back": "Zurück in die Steiermark",
    "tag": "ENTDECKUNGSKARTE",
    "story": "Frohnleitens Geschichte ist eng mit der Mur verbunden, die im Mittelalter eine wichtige Verkehrsader war. Gegen Ende des 13. Jahrhunderts ließen die Grafen von Pfannberg an einer Stelle eine Brücke errichten, an der ein bedeutender Handelsweg in Richtung Graz das Flussufer wechselte. Eine solche Brücke war damals eine seltene und aufwendige Anlage, zugleich aber ein Treffpunkt für Reisende und eine Einnahmequelle durch Maut. Auf dem freien Hang über dem Fluss entstand deshalb ein Markt, der dank seiner Lage rasch zu Wohlstand kam. Im 15. und 16. Jahrhundert ergänzten Schifffahrt und Flößerei den Handel: Holz, Eisen und Salz wurden murabwärts transportiert, Wein und Honig kamen flussaufwärts. Mit der Eröffnung der Eisenbahnlinie im Jahr 1844 verlor der alte Wasserweg an Bedeutung, und Frohnleiten musste neue wirtschaftliche Wege finden. Das historische Zentrum bewahrte dennoch seine markante Silhouette, den Tabor aus dem 15. Jahrhundert und die ehemalige Servitenkirche aus dem späten 17. Jahrhundert. Später prägte auch der Kurbetrieb das Stadtbild; 2001 wurde Frohnleiten zur Stadtgemeinde erhoben."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Styria",
    "title": "Frohnleiten – a picturesque historic town on the Mur | Europe Explorer",
    "description": "Discover Frohnleiten in Styria: a colourful old town beside the Mur, its medieval Tabor fortification and the story of a settlement shaped by a river crossing.",
    "kicker": "A historic town on the River Mur",
    "lead": "Frohnleiten grew around an important crossing of the River Mur. Its colourful riverside skyline, old market square and traces of medieval defences recall the days when a bridge brought merchants and travellers here.",
    "support": "Explore the historic centre, the Mur riverfront and the surrounding Styrian landscape on the Europe Explorer map.",
    "cta": "Explore Frohnleiten on the map",
    "storyTitle": "A town shaped by a bridge across the Mur",
    "factLabel": "Did you know?",
    "fact": "Frohnleiten received the status of a Stadtgemeinde in 2001.",
    "imageAlt": "Frohnleiten’s historic centre, with colourful buildings, its church and the River Mur in the foreground.",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of national borders.",
    "distance": "approx.",
    "back": "Back to Styria",
    "tag": "DISCOVERY MAP",
    "story": "Frohnleiten’s story began with the Mur, a major route for people and goods in the Middle Ages. Towards the end of the thirteenth century, the Counts of Pfannberg built a bridge where an important road towards Graz crossed from one riverbank to the other. Such bridges were rare and technically demanding, but they also attracted travellers, trade and toll revenue. A market settlement grew on the open slope above the river and soon prospered from its position on the road and the wider network of river transport. In the fifteenth and sixteenth centuries, boats and rafts carried timber, iron and salt downstream, while wine and honey travelled upstream. The railway, opened along the Mürzzuschlag–Graz line in 1844, redirected much of the traffic and forced the market to find a new economic role. Its historic core nevertheless retained a distinctive riverside silhouette, the fifteenth-century Tabor fortification and the former Servite church built in the late seventeenth century. Spa tourism later added another chapter, and Frohnleiten became a Stadtgemeinde in 2001."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Estiria",
    "title": "Frohnleiten – una ciudad histórica junto al río Mur | Europe Explorer",
    "description": "Descubra Frohnleiten, en Estiria: un casco antiguo de fachadas coloridas junto al Mur, la fortificación medieval del Tabor y una historia ligada a un puente comercial.",
    "kicker": "Una ciudad histórica a orillas del Mur",
    "lead": "Frohnleiten creció junto a un importante paso sobre el río Mur. Su perfil de casas coloridas, la plaza histórica y los restos de las defensas medievales recuerdan la época en que el puente atraía a comerciantes y viajeros.",
    "support": "Explore el casco histórico, la ribera del Mur y el paisaje de Estiria en el mapa de Europe Explorer.",
    "cta": "Explorar Frohnleiten en el mapa",
    "storyTitle": "Una ciudad nacida alrededor de un puente",
    "factLabel": "¿Sabía que…?",
    "fact": "Frohnleiten obtuvo la categoría de Stadtgemeinde en 2001.",
    "imageAlt": "Centro histórico de Frohnleiten, con casas de colores, la iglesia y el río Mur en primer plano.",
    "relatedHeading": "Siga descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras nacionales.",
    "distance": "aprox.",
    "back": "Volver a Estiria",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "story": "La historia de Frohnleiten está unida al Mur, que en la Edad Media era una vía esencial para transportar personas y mercancías. A finales del siglo XIII, los condes de Pfannberg construyeron un puente en el punto donde una importante ruta comercial hacia Graz cambiaba de orilla. Aquella obra, poco común y técnicamente compleja para su época, atraía viajeros, facilitaba el comercio y permitía cobrar peajes. En la ladera abierta sobre el río surgió un mercado que prosperó gracias a su posición en la ruta y a la navegación fluvial. Durante los siglos XV y XVI, barcos y balsas transportaban madera, hierro y sal río abajo, mientras que el vino y la miel viajaban en sentido contrario. La llegada del ferrocarril en 1844 desvió buena parte del tráfico y obligó al mercado a reinventarse. El casco antiguo conservó, sin embargo, su inconfundible silueta junto al agua, el Tabor defensivo del siglo XV y la antigua iglesia servita construida entre 1679 y 1689. Más tarde, el termalismo también marcó la vida local. En 2001 Frohnleiten obtuvo oficialmente la categoría de municipio urbano."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Styrie",
    "title": "Frohnleiten – une ville historique au bord de la Mur | Europe Explorer",
    "description": "Découvrez Frohnleiten en Styrie : une vieille ville colorée au bord de la Mur, le Tabor médiéval et l’histoire d’un marché né autour d’un pont commercial.",
    "kicker": "Une ville historique au bord de la Mur",
    "lead": "Frohnleiten s’est développé près d’un important passage sur la Mur. Sa silhouette de maisons colorées, sa place historique et les traces de ses défenses médiévales rappellent l’époque où un pont attirait marchands et voyageurs.",
    "support": "Explorez le centre historique, les berges de la Mur et les paysages de Styrie sur la carte Europe Explorer.",
    "cta": "Explorer Frohnleiten sur la carte",
    "storyTitle": "Une ville façonnée par un pont sur la Mur",
    "factLabel": "Le saviez-vous ?",
    "fact": "Frohnleiten a obtenu le statut de Stadtgemeinde en 2001.",
    "imageAlt": "Le centre historique de Frohnleiten, ses maisons colorées, son église et la rivière Mur au premier plan.",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières nationales.",
    "distance": "env.",
    "back": "Retour en Styrie",
    "tag": "CARTE DE DÉCOUVERTE",
    "story": "L’histoire de Frohnleiten est liée à la Mur, qui constituait au Moyen Âge une importante voie de transport. Vers la fin du XIIIe siècle, les comtes de Pfannberg firent construire un pont à l’endroit où une grande route commerciale en direction de Graz passait d’une rive à l’autre. Rare et difficile à réaliser à l’époque, un tel ouvrage attirait les voyageurs, favorisait les échanges et procurait des recettes de péage. Un marché se développa sur le versant dégagé au-dessus du fleuve et prospéra grâce à cette position stratégique ainsi qu’au transport fluvial. Aux XVe et XVIe siècles, bateaux et radeaux acheminaient le bois, le fer et le sel vers l’aval, tandis que le vin et le miel remontaient le courant. L’ouverture de la ligne ferroviaire en 1844 détourna une grande partie du trafic et obligea le marché à trouver un nouveau rôle économique. Le centre ancien conserva pourtant sa silhouette caractéristique, le Tabor défensif du XVe siècle et l’ancienne église des Servites, construite à la fin du XVIIe siècle. Le thermalisme marqua ensuite une autre période de son histoire. Frohnleiten devint une Stadtgemeinde en 2001."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Stiria",
    "title": "Frohnleiten – città storica e colorata sulle rive della Mur | Europe Explorer",
    "description": "Scoprite Frohnleiten in Stiria: un centro storico dalle facciate colorate, il Tabor medievale e la storia di un borgo cresciuto attorno a un ponte commerciale.",
    "kicker": "Una città storica sulle rive della Mur",
    "lead": "Frohnleiten si sviluppò presso un importante attraversamento della Mur. Il profilo colorato delle case lungo il fiume, la piazza storica e le tracce delle fortificazioni medievali raccontano il tempo in cui il ponte attirava mercanti e viaggiatori.",
    "support": "Esplorate il centro storico, il lungofiume e il paesaggio della Stiria sulla mappa di Europe Explorer.",
    "cta": "Esplora Frohnleiten sulla mappa",
    "storyTitle": "Una città nata intorno a un ponte sulla Mur",
    "factLabel": "Lo sapevate?",
    "fact": "Frohnleiten ha ottenuto lo status di Stadtgemeinde nel 2001.",
    "imageAlt": "Il centro storico di Frohnleiten con edifici colorati, la chiesa e il fiume Mur in primo piano.",
    "relatedHeading": "Continua a esplorare l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini nazionali.",
    "distance": "circa",
    "back": "Torna in Stiria",
    "tag": "MAPPA DI SCOPERTA",
    "story": "La storia di Frohnleiten è legata alla Mur, che nel Medioevo rappresentava una via fondamentale per il trasporto di persone e merci. Verso la fine del XIII secolo i conti di Pfannberg fecero costruire un ponte nel punto in cui un’importante strada commerciale diretta a Graz attraversava il fiume. Per l’epoca era un’opera rara e complessa, ma attirava viaggiatori, favoriva gli scambi e garantiva entrate attraverso i pedaggi. Sul pendio libero sopra la riva nacque un mercato che prosperò grazie alla posizione sulla strada e ai collegamenti fluviali. Nei secoli XV e XVI barche e zattere trasportavano legname, ferro e sale verso valle, mentre vino e miele risalivano la corrente. L’apertura della ferrovia nel 1844 spostò gran parte del traffico e costrinse il mercato a reinventarsi. Il centro storico conservò però il suo profilo caratteristico, il Tabor difensivo del XV secolo e l’antica chiesa dei Serviti, costruita tra il 1679 e il 1689. In seguito anche l’attività termale segnò la vita locale. Nel 2001 Frohnleiten ottenne lo status di Stadtgemeinde."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Stiermarken",
    "title": "Frohnleiten – historische stad aan de rivier de Mur | Europe Explorer",
    "description": "Ontdek Frohnleiten in Stiermarken: een kleurrijke oude stad aan de Mur, de middeleeuwse Tabor-versterking en het verhaal van een marktstad bij een oude brug.",
    "kicker": "Een historische stad aan de Mur",
    "lead": "Frohnleiten groeide bij een belangrijke oversteek van de rivier de Mur. De kleurrijke gevelrij langs het water, het historische plein en de resten van middeleeuwse verdedigingswerken herinneren aan de tijd waarin de brug handelaren en reizigers aantrok.",
    "support": "Verken het historische centrum, de oevers van de Mur en het omliggende landschap van Stiermarken op de kaart van Europe Explorer.",
    "cta": "Ontdek Frohnleiten op de kaart",
    "storyTitle": "Een stad die ontstond dankzij een brug over de Mur",
    "factLabel": "Wist je dat?",
    "fact": "Frohnleiten kreeg in 2001 de status van Stadtgemeinde.",
    "imageAlt": "De historische binnenstad van Frohnleiten met kleurrijke huizen, de kerk en de rivier de Mur op de voorgrond.",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht andere dichtstbijzijnde bestemmingen in vogelvlucht, ongeacht landsgrenzen.",
    "distance": "ca.",
    "back": "Terug naar Stiermarken",
    "tag": "ONTDEKKINGSKAART",
    "story": "De geschiedenis van Frohnleiten is nauw verbonden met de Mur, die in de middeleeuwen een belangrijke route voor vervoer en handel vormde. Tegen het einde van de dertiende eeuw lieten de graven van Pfannberg een brug bouwen op de plek waar een belangrijke handelsweg naar Graz van oever wisselde. Zo’n brug was destijds zeldzaam en technisch ingewikkeld, maar trok reizigers aan, stimuleerde handel en leverde tolgelden op. Op de open helling boven de rivier ontstond een markt die dankzij haar ligging snel welvarend werd. In de vijftiende en zestiende eeuw vervoerden schepen en vlotten hout, ijzer en zout stroomafwaarts; wijn en honing gingen juist stroomopwaarts. De opening van de spoorlijn in 1844 verlegde een groot deel van het verkeer en dwong de markt een nieuwe economische rol te zoeken. Het historische centrum behield wel zijn herkenbare silhouet, de Tabor-versterking uit de vijftiende eeuw en de voormalige Servietenkerk uit de late zeventiende eeuw. Later gaf ook het kuuroordverleden de plaats een eigen karakter. In 2001 kreeg Frohnleiten de status van Stadtgemeinde."
  }
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Frohnleiten</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Frohnleiten', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 46.9545, longitude: 15.88845 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Frohnleiten', item: canonical }
    ] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Frohnleiten</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
