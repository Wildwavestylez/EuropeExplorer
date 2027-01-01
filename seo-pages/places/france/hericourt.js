import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/hericourt'
const DESTINATION_ID='fr-hericourt'
const CENTER={"lat":"47.5745","lon":"6.7598","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://commons.wikimedia.org/wiki/Special:FilePath/2016-09_-_H%C3%A9ricourt_%28Haute-Sa%C3%B4ne%29_-_01.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:2016-09_-_H%C3%A9ricourt_%28Haute-Sa%C3%B4ne%29_-_01.jpg","author":"A.BourgeoisP","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":4085,"height":4000}
const REGION_PATH='/places/france/bourgogne-franche-comte'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Héricourt","Hericourt, France","Héricourt, Haute-Saône","Héricourt, Bourgogne-Franche-Comté"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francie",
    "title": "Héricourt – středověká věž, muzeum Minal a pevnost nad městem | Europe Explorer",
    "description": "Poznejte zbytky hradu z 12. století, muzeum Minal, kostel Saint-Christophe a pevnost Mont-Vaudois.",
    "kicker": "Město na historickém pomezí",
    "lead": "Héricourt leží mezi Belfortem a Montbéliardem; jeho příběh spojuje středověké opevnění, náboženské dějiny a textilní průmysl.",
    "support": "Mapa se otevře v historickém centru; další body odpovídají aktuálnímu geografickému pokrytí Europe Exploreru.",
    "cta": "Prozkoumat Héricourt na mapě",
    "storyTitle": "Hrad, knížectví a průmyslová proměna",
    "story": "Héricourt je písemně doloženo roku 1173, kdy listina poprvé zmiňuje město i jeho hrad. Středověká pevnost stála na vyvýšenině nad severní částí města a byla obklopena hradbami, věžemi a vodním příkopem. V 18. století byla z větší části rozebrána; zachovala se mohutná věž, která je dnes nejvýraznější připomínkou hradu. Město sdílelo dějiny knížectví Montbéliard a dlouho si uchovalo protestantskou tradici; k Francii bylo připojeno roku 1748. V 19. století se Héricourt proměnilo v průmyslové centrum díky textilní výrobě a pevnost Mont-Vaudois připomíná vojenské dějiny regionu po roce 1870. Zcela jinou kapitolu vypráví muzeum Minal, postavené z odkazu manželů Minal a otevřené roku 1923 pro jejich uměleckou sbírku. Jeho fasáda z cihel a světlého kamene je v regionu neobvyklá.",
    "factLabel": "Věděli jste?",
    "fact": "Muzeum Minal bylo postaveno přímo jako muzeum a veřejnosti se otevřelo 26. srpna 1923.",
    "photoCredit": "Photo: A.BourgeoisP · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "Radnice v Héricourtu s věžičkou nad střechou"
  },
  "de": {
    "locale": "de_DE",
    "region": "Bourgogne-Franche-Comté",
    "country": "Frankreich",
    "title": "Héricourt – mittelalterlicher Burgturm, Musée Minal und Festung | Europe Explorer",
    "description": "Entdecken Sie die Reste der Burg aus dem 12. Jahrhundert, das Musée Minal, die Kirche Saint-Christophe und das Fort du Mont-Vaudois.",
    "kicker": "Eine Stadt an historischen Grenzen",
    "lead": "Héricourt liegt zwischen Belfort und Montbéliard; seine Geschichte verbindet mittelalterliche Befestigungen, Religionsgeschichte und Textilindustrie.",
    "support": "Die Karte öffnet sich in der historischen Innenstadt; weitere Punkte spiegeln die aktuelle geografische Abdeckung von Europe Explorer wider.",
    "cta": " Héricourt auf der Karte",
    "storyTitle": "Burg, Fürstentum und Industriewandel",
    "story": "Héricourt ist seit 1173 urkundlich belegt, als eine Urkunde erstmals die Stadt und ihre Burg erwähnt. Die mittelalterliche Festung stand auf einer Anhöhe im Norden und war von Mauern, Türmen und einem wassergefüllten Graben umgeben. Im 18. Jahrhundert wurde sie größtenteils abgetragen; erhalten blieb der mächtige Turm, der bis heute an die Burg erinnert. Die Stadt teilte lange die Geschichte des Fürstentums Montbéliard und bewahrte eine protestantische Tradition; 1748 kam sie zu Frankreich. Im 19. Jahrhundert entwickelte sich Héricourt dank der Textilproduktion zu einem bedeutenden Industriestandort. Das Fort du Mont-Vaudois erzählt von der Militärgeschichte der Region nach 1870. Eine andere Geschichte bewahrt das Musée Minal: Es wurde aus dem Vermächtnis der Eheleute Minal eigens als Museum errichtet und 1923 für ihre Kunstsammlung eröffnet. Seine Fassade aus Ziegel und hellem Stein ist in der Region ungewöhnlich.",
    "factLabel": "Schon gewusst?",
    "fact": "Das Musée Minal wurde eigens als Museum gebaut und am 26. August 1923 eröffnet.",
    "photoCredit": "Photo: A.BourgeoisP · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "Das Rathaus von Héricourt mit seinem kleinen Dachreiter"
  },
  "en": {
    "locale": "en_GB",
    "region": "Bourgogne-Franche-Comté",
    "country": "France",
    "title": "Héricourt – a medieval tower, the Minal Museum and a hilltop fort | Europe Explorer",
    "description": "Discover the remains of the twelfth-century castle, the Minal Museum, Saint-Christophe Church and Fort du Mont-Vaudois.",
    "kicker": "A town shaped by borderland history",
    "lead": "Héricourt lies between Belfort and Montbéliard, where medieval fortifications, religious history and textile industry meet.",
    "support": "The map opens in the historic centre; nearby points reflect Europe Explorer’s current geographic coverage.",
    "cta": "Explore Héricourt on the map",
    "storyTitle": "A castle, a principality and industry",
    "story": "Héricourt is documented from 1173, when a charter first mentions both the settlement and its castle. The medieval fortress stood on higher ground north of the town, protected by walls, towers and a water-filled moat. Most of it was dismantled in the eighteenth century, leaving the massive tower that remains the clearest reminder of the castle. Héricourt shared the history of the principality of Montbéliard and long retained a Protestant tradition; it became part of France in 1748. During the nineteenth century textile manufacturing turned the town into an important industrial centre, while Fort du Mont-Vaudois recalls the region’s military history after 1870. A very different chapter is told by the Minal Museum, built specifically to house the art collection bequeathed to the town by the Minal couple and opened in 1923. Its unusual brick-and-stone façade stands out in the local architecture.",
    "factLabel": "Did you know?",
    "fact": "The Minal Museum was purpose-built and opened to the public on 26 August 1923.",
    "photoCredit": "Photo: A.BourgeoisP · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "Héricourt town hall with its small rooftop turret"
  },
  "es": {
    "locale": "es_ES",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francia",
    "title": "Héricourt – torre medieval, Museo Minal y fortaleza | Europe Explorer",
    "description": "Descubre los restos del castillo del siglo XII, el Museo Minal, la iglesia de Saint-Christophe y el fuerte de Mont-Vaudois.",
    "kicker": "Una ciudad marcada por la historia fronteriza",
    "lead": "Héricourt se encuentra entre Belfort y Montbéliard, donde se cruzan las fortificaciones medievales, la historia religiosa y la industria textil.",
    "support": "El mapa se abre en el centro histórico; los demás puntos reflejan la cobertura geográfica actual de Europe Explorer.",
    "cta": "Explorar Héricourt en el mapa",
    "storyTitle": "Castillo, principado e industria",
    "story": "Héricourt aparece en los documentos en 1173, cuando una carta menciona por primera vez la localidad y su castillo. La fortaleza medieval se alzaba en una altura al norte de la ciudad y estaba protegida por murallas, torres y un foso con agua. En el siglo XVIII fue desmontada en gran parte; solo quedó la gran torre, hoy el testimonio más visible del castillo. La ciudad compartió la historia del principado de Montbéliard y conservó durante mucho tiempo una tradición protestante; pasó a Francia en 1748. En el siglo XIX, la industria textil convirtió Héricourt en un importante centro industrial, mientras que el fuerte de Mont-Vaudois recuerda la historia militar de la región después de 1870. Otra historia se conserva en el Museo Minal, construido expresamente para albergar la colección artística legada a la ciudad por el matrimonio Minal e inaugurado en 1923. Su fachada de ladrillo y piedra destaca en la arquitectura local.",
    "factLabel": "¿Sabías que…?",
    "fact": "El Museo Minal fue construido expresamente como museo y abrió al público el 26 de agosto de 1923.",
    "photoCredit": "Photo: A.BourgeoisP · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "El ayuntamiento de Héricourt con su pequeño torreón en el tejado"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bourgogne-Franche-Comté",
    "country": "France",
    "title": "Héricourt – tour médiévale, musée Minal et fort | Europe Explorer",
    "description": "Découvrez les vestiges du château du XIIe siècle, le musée Minal, l’église Saint-Christophe et le fort du Mont-Vaudois.",
    "kicker": "Une ville façonnée par l’histoire des frontières",
    "lead": "Héricourt se situe entre Belfort et Montbéliard, au croisement des fortifications médiévales, de l’histoire religieuse et de l’industrie textile.",
    "support": "La carte s’ouvre dans le centre historique ; les autres points reflètent la couverture géographique actuelle d’Europe Explorer.",
    "cta": "Explorer Héricourt sur la carte",
    "storyTitle": "Château, principauté et industrie",
    "story": "Héricourt est mentionnée dès 1173, lorsqu’une charte cite pour la première fois la ville et son château. La forteresse médiévale occupait une hauteur au nord du bourg et était protégée par des remparts, des tours et un fossé alimenté en eau. Démantelée en grande partie au XVIIIe siècle, elle a laissé une grosse tour qui demeure le témoin le plus visible du château. Héricourt partage longtemps l’histoire de la principauté de Montbéliard et conserve une tradition protestante ; la ville devient française en 1748. Au XIXe siècle, l’industrie textile en fait un centre industriel important, tandis que le fort du Mont-Vaudois rappelle l’histoire militaire du territoire après 1870. Une autre page se découvre au musée Minal, construit spécialement pour accueillir la collection léguée à la ville par les époux Minal et inauguré en 1923. Sa façade de brique et de pierre est singulière dans la région.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le musée Minal, conçu dès l’origine pour cet usage, ouvre au public le 26 août 1923.",
    "photoCredit": "Photo: A.BourgeoisP · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "L’hôtel de ville d’Héricourt et son petit clocheton"
  },
  "it": {
    "locale": "it_IT",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francia",
    "title": "Héricourt – torre medievale, Museo Minal e fortezza | Europe Explorer",
    "description": "Scopri i resti del castello del XII secolo, il Museo Minal, la chiesa di Saint-Christophe e il forte del Mont-Vaudois.",
    "kicker": "Una città segnata dalla storia di confine",
    "lead": "Héricourt si trova tra Belfort e Montbéliard, dove si incontrano fortificazioni medievali, storia religiosa e industria tessile.",
    "support": "La mappa si apre nel centro storico; gli altri punti riflettono l’attuale copertura geografica di Europe Explorer.",
    "cta": "Esplora Héricourt sulla mappa",
    "storyTitle": "Castello, principato e industria",
    "story": "Héricourt è documentata dal 1173, quando una carta menziona per la prima volta la città e il suo castello. La fortezza medievale sorgeva su un’altura a nord dell’abitato, protetta da mura, torri e un fossato alimentato da una sorgente. Nel XVIII secolo fu in gran parte smantellata; rimase la grande torre, oggi la testimonianza più evidente del castello. La città condivise a lungo la storia del principato di Montbéliard e mantenne una tradizione protestante; divenne francese nel 1748. Nel XIX secolo l’industria tessile trasformò Héricourt in un importante centro industriale, mentre il forte del Mont-Vaudois ricorda la storia militare della regione dopo il 1870. Un capitolo diverso è raccontato dal Museo Minal, costruito appositamente per ospitare la collezione d’arte donata alla città dai coniugi Minal e aperto nel 1923. La facciata in mattoni e pietra è insolita nel paesaggio locale.",
    "factLabel": "Lo sapevi?",
    "fact": "Il Museo Minal fu progettato fin dall’inizio come museo e aprì al pubblico il 26 agosto 1923.",
    "photoCredit": "Photo: A.BourgeoisP · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "Il municipio di Héricourt con il piccolo campanile sul tetto"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Bourgogne-Franche-Comté",
    "country": "Frankrijk",
    "title": "Héricourt – middeleeuwse toren, Minalmuseum en fort | Europe Explorer",
    "description": "Ontdek de resten van het twaalfde-eeuwse kasteel, het Minalmuseum, de kerk Saint-Christophe en Fort du Mont-Vaudois.",
    "kicker": "Een stad gevormd door grensgeschiedenis",
    "lead": "Héricourt ligt tussen Belfort en Montbéliard, waar middeleeuwse verdedigingswerken, religieuze geschiedenis en textielindustrie samenkomen.",
    "support": "De kaart opent in het historische centrum; andere punten weerspiegelen de huidige geografische dekking van Europe Explorer.",
    "cta": "Ontdek Héricourt op de kaart",
    "storyTitle": "Kasteel, vorstendom en industrie",
    "story": "Héricourt wordt al in 1173 genoemd, wanneer een oorkonde voor het eerst de stad en haar kasteel vermeldt. De middeleeuwse vesting stond op hoger terrein ten noorden van de stad en werd beschermd door muren, torens en een met bronwater gevulde gracht. In de achttiende eeuw werd het grootste deel afgebroken; alleen de grote toren bleef over als duidelijkste herinnering aan het kasteel. Héricourt deelde lange tijd de geschiedenis van het vorstendom Montbéliard en behield een protestantse traditie; in 1748 werd de stad Frans. In de negentiende eeuw maakte de textielindustrie Héricourt tot een belangrijk industrieel centrum. Fort du Mont-Vaudois herinnert aan de militaire geschiedenis van de streek na 1870. Een ander hoofdstuk vertelt het Minalmuseum, dat speciaal werd gebouwd voor de kunstcollectie die het echtpaar Minal aan de stad naliet en in 1923 werd geopend. De gevel van baksteen en natuursteen is bijzonder in de regio.",
    "factLabel": "Wist je dat?",
    "fact": "Het Minalmuseum werd speciaal als museum ontworpen en op 26 augustus 1923 voor het publiek geopend.",
    "photoCredit": "Photo: A.BourgeoisP · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "Het stadhuis van Héricourt met de kleine dakruiter"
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
