import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/chalon-sur-saone'
const DESTINATION_ID='fr-chalon-sur-saone'
const CENTER={"lat":"46.781931","lon":"4.858322","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Chalon-sur-Sa%C3%B4ne_-_Cath%C3%A9drale_Saint-Vincent_-_39.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Chalon-sur-Sa%C3%B4ne_-_Cath%C3%A9drale_Saint-Vincent_-_39.jpg","author":"Cantepien","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":6000,"height":4000}
const REGION_PATH='/places/france/bourgogne-franche-comte'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Chalon-sur-Saône","Chalon-sur-Saône, France","Chalon-sur-Saône, Saône-et-Loire","Chalon-sur-Saône, Bourgogne-Franche-Comté"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francie",
    "title": "Chalon-sur-Saône – rodiště fotografie na břehu Saôny | Europe Explorer",
    "description": "Poznejte katedrálu Saint-Vincent, muzeum Nicéphore Niépce, historické nábřeží a ostrov Saint-Laurent.",
    "kicker": "Město, které zachytilo první obraz",
    "lead": "Chalon-sur-Saône spojuje obchodní dějiny řeky Saôny s odkazem Nicéphora Niépce, jednoho z průkopníků fotografie.",
    "support": "Mapa se otevře v historickém centru; další body odpovídají aktuálnímu geografickému pokrytí Europe Exploreru.",
    "cta": "Prozkoumat Chalon-sur-Saône na mapě",
    "storyTitle": "Říční obchod a počátky fotografie",
    "story": "Chalon-sur-Saône vyrostlo na místě antického Cabillonum a díky poloze na Saôně se stalo důležitým obchodním a říčním přístavem. Středověké město si dodnes uchovalo katedrálu Saint-Vincent, jejíž stavba spojila románské základy s gotickými a pozdějšími prvky. Na náměstích a v ulicích starého centra se střídají hrázděné domy, měšťanské paláce a pozůstatky někdejšího opevnění. Nejznámější osobností města je Nicéphore Niépce, narozený v Chalon roku 1765. Jeho experimenty s heliografií vedly v roce 1826 k zachycení jednoho z prvních trvalých fotografických obrazů. Muzeum Nicéphore Niépce dnes sleduje vývoj fotografie od prvních pokusů až po digitální obraz. Nábřeží Saôny a most Saint-Laurent propojují historické jádro s ostrovem Saint-Laurent a připomínají, jak zásadní byla řeka pro život města.",
    "factLabel": "Věděli jste?",
    "fact": "Nicéphore Niépce použil roku 1826 název heliografie pro svůj postup, kterým dokázal trvale zachytit obraz.",
    "photoCredit": "Photo: Cantepien · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "Katedrála Saint-Vincent v historickém centru Chalon-sur-Saône"
  },
  "de": {
    "locale": "de_DE",
    "region": "Bourgogne-Franche-Comté",
    "country": "Frankreich",
    "title": "Chalon-sur-Saône – Geburtsort der Fotografie an der Saône | Europe Explorer",
    "description": "Entdecken Sie die Kathedrale Saint-Vincent, das Musée Nicéphore Niépce, die historischen Ufer und die Île Saint-Laurent.",
    "kicker": "Eine Stadt, die das erste Bild festhielt",
    "lead": "Chalon-sur-Saône verbindet die Handelsgeschichte der Saône mit dem Erbe von Nicéphore Niépce, einem Pionier der Fotografie.",
    "support": "Die Karte öffnet sich in der historischen Innenstadt; weitere Punkte spiegeln die aktuelle geografische Abdeckung von Europe Explorer wider.",
    "cta": " Chalon-sur-Saône auf der Karte",
    "storyTitle": "Flusshandel und die Anfänge der Fotografie",
    "story": "Chalon-sur-Saône entstand am Ort des antiken Cabillonum und wurde dank seiner Lage an der Saône zu einem wichtigen Handels- und Flusshafen. Die mittelalterliche Stadt bewahrt bis heute die Kathedrale Saint-Vincent, deren Bau romanische Grundlagen mit gotischen und späteren Elementen verbindet. In den Straßen und auf den Plätzen der Altstadt stehen Fachwerkhäuser, Bürgerpalais und Reste ehemaliger Befestigungen. Die bekannteste Persönlichkeit der Stadt ist Nicéphore Niépce, der 1765 in Chalon geboren wurde. Seine Experimente mit der Heliografie führten 1826 zu einem der ersten dauerhaft fixierten fotografischen Bilder. Das Musée Nicéphore Niépce zeichnet die Entwicklung der Fotografie von den frühen Versuchen bis zum digitalen Bild nach. Die Ufer der Saône und die Brücke Saint-Laurent verbinden die Altstadt mit der Île Saint-Laurent und zeigen, wie sehr der Fluss das Leben der Stadt geprägt hat.",
    "factLabel": "Schon gewusst?",
    "fact": "Nicéphore Niépce bezeichnete sein Verfahren zur dauerhaften Bildfixierung 1826 als Heliografie.",
    "photoCredit": "Photo: Cantepien · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "Die Kathedrale Saint-Vincent in der Altstadt von Chalon-sur-Saône"
  },
  "en": {
    "locale": "en_GB",
    "region": "Bourgogne-Franche-Comté",
    "country": "France",
    "title": "Chalon-sur-Saône – birthplace of photography on the Saône | Europe Explorer",
    "description": "Discover Saint-Vincent Cathedral, the Nicéphore Niépce Museum, the historic riverfront and Saint-Laurent Island.",
    "kicker": "A town that helped capture the first image",
    "lead": "Chalon-sur-Saône links the trading history of the Saône with the legacy of Nicéphore Niépce, one of the pioneers of photography.",
    "support": "The map opens in the historic centre; nearby points reflect Europe Explorer’s current geographic coverage.",
    "cta": "Explore Chalon-sur-Saône on the map",
    "storyTitle": "River trade and the beginnings of photography",
    "story": "Chalon-sur-Saône grew on the site of Roman Cabillonum and became an important trading town and river port thanks to its position on the Saône. The medieval centre still preserves Saint-Vincent Cathedral, whose architecture brings together Romanesque foundations, Gothic work and later additions. Timber-framed houses, merchants’ residences and traces of the old fortifications line the historic streets and squares. The town’s best-known figure is Nicéphore Niépce, born in Chalon in 1765. His experiments with heliography led in 1826 to one of the earliest photographic images fixed permanently. The Nicéphore Niépce Museum traces the history of photography from those first experiments to the digital image. The Saône quays and Saint-Laurent Bridge connect the old centre with Saint-Laurent Island, recalling how deeply the river shaped the town’s economy and daily life.",
    "factLabel": "Did you know?",
    "fact": "In 1826 Nicéphore Niépce used the word heliography for his process of fixing an image permanently.",
    "photoCredit": "Photo: Cantepien · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "Saint-Vincent Cathedral in the historic centre of Chalon-sur-Saône"
  },
  "es": {
    "locale": "es_ES",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francia",
    "title": "Chalon-sur-Saône – cuna de la fotografía a orillas del Saona | Europe Explorer",
    "description": "Descubre la catedral de Saint-Vincent, el Museo Nicéphore Niépce, los muelles históricos y la isla Saint-Laurent.",
    "kicker": "Una ciudad que ayudó a fijar la primera imagen",
    "lead": "Chalon-sur-Saône une la historia comercial del Saona con el legado de Nicéphore Niépce, uno de los pioneros de la fotografía.",
    "support": "El mapa se abre en el centro histórico; los demás puntos reflejan la cobertura geográfica actual de Europe Explorer.",
    "cta": "Explorar Chalon-sur-Saône en el mapa",
    "storyTitle": "Comercio fluvial y orígenes de la fotografía",
    "story": "Chalon-sur-Saône creció en el lugar de la antigua Cabillonum romana y, gracias a su posición junto al Saona, se convirtió en un importante centro comercial y puerto fluvial. El casco medieval conserva la catedral de Saint-Vincent, cuya arquitectura reúne bases románicas, elementos góticos y reformas posteriores. Las calles y plazas históricas muestran casas con entramado de madera, residencias burguesas y restos de las antiguas fortificaciones. La figura más conocida de la ciudad es Nicéphore Niépce, nacido en Chalon en 1765. Sus experimentos con la heliografía dieron lugar en 1826 a una de las primeras imágenes fotográficas fijadas de forma permanente. El Museo Nicéphore Niépce recorre la evolución de la fotografía desde aquellos primeros ensayos hasta la imagen digital. Los muelles del Saona y el puente Saint-Laurent enlazan el centro antiguo con la isla Saint-Laurent y recuerdan la importancia del río en la vida urbana.",
    "factLabel": "¿Sabías que…?",
    "fact": "En 1826 Nicéphore Niépce llamó heliografía a su procedimiento para fijar una imagen de forma permanente.",
    "photoCredit": "Photo: Cantepien · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "La catedral de Saint-Vincent en el centro histórico de Chalon-sur-Saône"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bourgogne-Franche-Comté",
    "country": "France",
    "title": "Chalon-sur-Saône – berceau de la photographie au bord de la Saône | Europe Explorer",
    "description": "Découvrez la cathédrale Saint-Vincent, le musée Nicéphore Niépce, les quais historiques et l’île Saint-Laurent.",
    "kicker": "Une ville qui a contribué à fixer la première image",
    "lead": "Chalon-sur-Saône associe l’histoire commerciale de la Saône à l’héritage de Nicéphore Niépce, pionnier de la photographie.",
    "support": "La carte s’ouvre dans le centre historique ; les autres points reflètent la couverture géographique actuelle d’Europe Explorer.",
    "cta": "Explorer Chalon-sur-Saône sur la carte",
    "storyTitle": "Commerce fluvial et naissance de la photographie",
    "story": "Chalon-sur-Saône s’est développée sur le site de l’antique Cabillonum et devient un port fluvial et une ville commerçante grâce à sa position sur la Saône. Le centre médiéval conserve la cathédrale Saint-Vincent, dont l’architecture associe des bases romanes, des éléments gothiques et des ajouts plus tardifs. Les rues et les places anciennes mêlent maisons à pans de bois, hôtels particuliers et traces des anciennes fortifications. La figure la plus célèbre de la ville est Nicéphore Niépce, né à Chalon en 1765. Ses recherches sur l’héliographie aboutissent en 1826 à l’une des premières images photographiques fixées durablement. Le musée Nicéphore Niépce retrace aujourd’hui l’histoire de la photographie, des premières expériences à l’image numérique. Les quais de Saône et le pont Saint-Laurent relient le centre ancien à l’île Saint-Laurent et rappellent le rôle essentiel du fleuve dans la vie de la cité.",
    "factLabel": "Le saviez-vous ?",
    "fact": "En 1826, Nicéphore Niépce emploie le terme héliographie pour désigner son procédé de fixation durable d’une image.",
    "photoCredit": "Photo: Cantepien · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "La cathédrale Saint-Vincent dans le centre historique de Chalon-sur-Saône"
  },
  "it": {
    "locale": "it_IT",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francia",
    "title": "Chalon-sur-Saône – città natale della fotografia sulle rive della Saona | Europe Explorer",
    "description": "Scopri la cattedrale di Saint-Vincent, il Museo Nicéphore Niépce, le banchine storiche e l’isola Saint-Laurent.",
    "kicker": "Una città che contribuì a fissare la prima immagine",
    "lead": "Chalon-sur-Saône unisce la storia commerciale della Saona all’eredità di Nicéphore Niépce, pioniere della fotografia.",
    "support": "La mappa si apre nel centro storico; gli altri punti riflettono l’attuale copertura geografica di Europe Explorer.",
    "cta": "Esplora Chalon-sur-Saône sulla mappa",
    "storyTitle": "Commercio fluviale e origini della fotografia",
    "story": "Chalon-sur-Saône sorse sul sito dell’antica Cabillonum romana e, grazie alla posizione sulla Saona, divenne un importante centro commerciale e porto fluviale. Il centro medievale conserva la cattedrale di Saint-Vincent, la cui architettura unisce basi romaniche, elementi gotici e aggiunte successive. Le strade e le piazze storiche alternano case a graticcio, dimore borghesi e resti delle antiche fortificazioni. La figura più nota della città è Nicéphore Niépce, nato a Chalon nel 1765. I suoi esperimenti con l’eliografia portarono nel 1826 a una delle prime immagini fotografiche fissate in modo permanente. Il Museo Nicéphore Niépce ripercorre oggi la storia della fotografia dai primi esperimenti fino all’immagine digitale. Le banchine della Saona e il ponte Saint-Laurent collegano il centro storico all’isola Saint-Laurent e ricordano quanto il fiume abbia influenzato l’economia e la vita cittadina.",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 1826 Nicéphore Niépce chiamò eliografia il suo procedimento per fissare un’immagine in modo permanente.",
    "photoCredit": "Photo: Cantepien · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "La cattedrale di Saint-Vincent nel centro storico di Chalon-sur-Saône"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Bourgogne-Franche-Comté",
    "country": "Frankrijk",
    "title": "Chalon-sur-Saône – geboorteplaats van de fotografie aan de Saône | Europe Explorer",
    "description": "Ontdek de kathedraal Saint-Vincent, het Nicéphore Niépce Museum, de historische kades en het eiland Saint-Laurent.",
    "kicker": "Een stad die hielp het eerste beeld vast te leggen",
    "lead": "Chalon-sur-Saône verbindt de handelsgeschiedenis van de Saône met het erfgoed van Nicéphore Niépce, een pionier van de fotografie.",
    "support": "De kaart opent in het historische centrum; andere punten weerspiegelen de huidige geografische dekking van Europe Explorer.",
    "cta": "Ontdek Chalon-sur-Saône op de kaart",
    "storyTitle": "Rivierhandel en het begin van de fotografie",
    "story": "Chalon-sur-Saône ontstond op de plek van het Romeinse Cabillonum en groeide dankzij de ligging aan de Saône uit tot een belangrijke handelsstad en rivierhaven. In het middeleeuwse centrum staat nog altijd de kathedraal Saint-Vincent, met romaanse fundamenten, gotische onderdelen en latere toevoegingen. In de historische straten en pleinen staan vakwerkhuizen, burgerlijke herenhuizen en resten van de oude verdedigingswerken. De bekendste inwoner is Nicéphore Niépce, die in 1765 in Chalon werd geboren. Zijn experimenten met heliografie leidden in 1826 tot een van de eerste fotografische beelden die blijvend konden worden vastgelegd. Het Nicéphore Niépce Museum volgt de geschiedenis van de fotografie vanaf die eerste experimenten tot het digitale beeld. De kades van de Saône en de Saint-Laurentbrug verbinden het oude centrum met het eiland Saint-Laurent en tonen hoe sterk de rivier het stadsleven heeft gevormd.",
    "factLabel": "Wist je dat?",
    "fact": "Nicéphore Niépce gebruikte in 1826 de naam heliografie voor zijn methode om een beeld blijvend vast te leggen.",
    "photoCredit": "Photo: Cantepien · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "De kathedraal Saint-Vincent in het historische centrum van Chalon-sur-Saône"
  }
}

const style="\n@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');\n:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}\n@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}\n@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n"

export async function onRequestGet({params}){
  const lang=SUPPORTED.includes(params.lang)?params.lang:'en'
  const t=T[lang]
  const cityName=t.title.split(' – ')[0]
  const canonical=SITE+'/'+lang+SLUG
  const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('')
  const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('')
  const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'image':PHOTO.src,'containedInPlace':{'@type':'AdministrativeArea','name':t.region+', '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':t.region,'addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}]}
  const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">'+esc(cityName)+'</span></div></div>'
  const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
  const html=`<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${esc(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head>
<body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><div class="hero-action"><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>
<section class="explore">${discovery}</section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`
  return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}

export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
