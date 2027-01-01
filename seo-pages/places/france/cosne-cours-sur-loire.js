import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/cosne-cours-sur-loire'
const DESTINATION_ID='fr-cosne-cours-sur-loire'
const CENTER={"lat":"47.4117","lon":"2.9256","zoom":"15"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Pont_de_Cosne-Cours-sur-Loire.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Pont_de_Cosne-Cours-sur-Loire.jpg","author":"Ville de Cosne-Cours-sur-Loire","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":1280,"height":960}
const REGION_PATH='/places/france/bourgogne-franche-comte'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Cosne-Cours-sur-Loire","Cosne-Cours-sur-Loire, France","Cosne-Cours-sur-Loire, Nièvre","Cosne-Cours-sur-Loire, Bourgogne-Franche-Comté"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francie",
    "title": "Cosne-Cours-sur-Loire – město na břehu Loiry a v kraji vín | Europe Explorer",
    "description": "Objevte nábřeží Loiry, historický most, Muzeum Loiry a kostely Saint-Jacques a Saint-Agnan.",
    "kicker": "Řeka, obchod a vinařská krajina",
    "lead": "Cosne-Cours-sur-Loire leží na pravém břehu Loiry, na pomezí Burgundska a Berry, kde se potkává říční dědictví s okolními vinicemi.",
    "support": "Mapa se otevře v historickém centru; další body odpovídají aktuálnímu geografickému pokrytí Europe Exploreru.",
    "cta": "Prozkoumat Cosne-Cours-sur-Loire na mapě",
    "storyTitle": "Říční přístav a vinařské okolí",
    "story": "Poloha u Loiry dala Cosne-Cours-sur-Loire po staletí roli přístavu, obchodního města a místa, kde se setkávali vinaři, lodníci i cestující. Nábřeží a most přes řeku dodnes připomínají dobu, kdy byla Loire důležitou dopravní tepnou. Historické centrum uchovává kostely Saint-Jacques a Saint-Agnan, staré domy a někdejší Palais épiscopal. Muzeum Loiry přibližuje přírodní i lidskou historii řeky, její plavbu, rybolov a každodenní život v údolí. Město je také výchozím bodem k vinařským oblastem Coteaux du Giennois, Pouilly-Fumé a Sancerre, které leží na obou stranách řeky. Procházka od Palais de Loire přes staré ulice k nábřeží ukazuje, jak se zde propojuje městský život s širokou říční krajinou.",
    "factLabel": "Věděli jste?",
    "fact": "Cosne leží na rozhraní tří vinařských oblastí s označením AOC: Coteaux du Giennois, Pouilly-Fumé a Sancerre.",
    "photoCredit": "Photo: Ville de Cosne-Cours-sur-Loire · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "Most přes Loiru a nábřeží v Cosne-Cours-sur-Loire"
  },
  "de": {
    "locale": "de_DE",
    "region": "Bourgogne-Franche-Comté",
    "country": "Frankreich",
    "title": "Cosne-Cours-sur-Loire – Stadt an der Loire im Weinland | Europe Explorer",
    "description": "Entdecken Sie die Loire-Ufer, die historische Brücke, das Musée de la Loire und die Kirchen Saint-Jacques und Saint-Agnan.",
    "kicker": "Fluss, Handel und Weinlandschaft",
    "lead": "Cosne-Cours-sur-Loire liegt am Ufer der Loire zwischen Burgund und Berry, wo Flusserbe und Weinlandschaft aufeinandertreffen.",
    "support": "Die Karte öffnet sich in der historischen Innenstadt; weitere Punkte spiegeln die aktuelle geografische Abdeckung von Europe Explorer wider.",
    "cta": " Cosne-Cours-sur-Loire auf der Karte",
    "storyTitle": "Flusshafen und Weinlandschaft",
    "story": "Die Lage an der Loire machte Cosne-Cours-sur-Loire über Jahrhunderte zu einem Hafen- und Handelsort, an dem Winzer, Schiffer und Reisende zusammenkamen. Die Uferpromenade und die Brücke erinnern noch heute an die Zeit, als der Fluss eine wichtige Verkehrsader war. Die Altstadt bewahrt die Kirchen Saint-Jacques und Saint-Agnan, alte Häuser und den ehemaligen Bischofspalast. Das Musée de la Loire erzählt die Natur- und Kulturgeschichte des Flusses, von Schifffahrt und Fischerei bis zum Alltag im Tal. Zugleich ist die Stadt ein Ausgangspunkt zu den Weinbaugebieten Coteaux du Giennois, Pouilly-Fumé und Sancerre, die sich beiderseits der Loire erstrecken. Ein Spaziergang vom Palais de Loire durch die alten Straßen bis ans Wasser zeigt, wie eng Stadtleben und Flusslandschaft verbunden sind.",
    "factLabel": "Schon gewusst?",
    "fact": "Cosne liegt am Schnittpunkt dreier AOC-Weinbaugebiete: Coteaux du Giennois, Pouilly-Fumé und Sancerre.",
    "photoCredit": "Photo: Ville de Cosne-Cours-sur-Loire · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "Die Loire-Brücke und das Flussufer in Cosne-Cours-sur-Loire"
  },
  "en": {
    "locale": "en_GB",
    "region": "Bourgogne-Franche-Comté",
    "country": "France",
    "title": "Cosne-Cours-sur-Loire – a Loire town among famous vineyards | Europe Explorer",
    "description": "Explore the river quays, historic bridge, Loire Museum and the churches of Saint-Jacques and Saint-Agnan.",
    "kicker": "River trade and vineyard country",
    "lead": "Cosne-Cours-sur-Loire stands on the Loire between Burgundy and Berry, where river heritage meets a celebrated wine landscape.",
    "support": "The map opens in the historic centre; nearby points reflect Europe Explorer’s current geographic coverage.",
    "cta": "Explore Cosne-Cours-sur-Loire on the map",
    "storyTitle": "A river port among vineyards",
    "story": "Its position beside the Loire made Cosne-Cours-sur-Loire a river port and trading town for centuries, bringing together wine growers, boatmen and travellers. The quays and bridge still recall the days when the river was a major transport route. The historic centre preserves the churches of Saint-Jacques and Saint-Agnan, old town houses and the former episcopal palace. The Loire Museum explores the river’s natural and human history, from navigation and fishing to everyday life along the valley. The town is also a gateway to three nearby wine appellations: Coteaux du Giennois, Pouilly-Fumé and Sancerre, spread across both sides of the river. Walking from the Palais de Loire through the old streets to the waterfront reveals how closely the town is tied to its broad river setting.",
    "factLabel": "Did you know?",
    "fact": "Cosne sits where three AOC wine areas meet: Coteaux du Giennois, Pouilly-Fumé and Sancerre.",
    "photoCredit": "Photo: Ville de Cosne-Cours-sur-Loire · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "The Loire bridge and riverfront at Cosne-Cours-sur-Loire"
  },
  "es": {
    "locale": "es_ES",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francia",
    "title": "Cosne-Cours-sur-Loire – ciudad del Loira entre viñedos | Europe Explorer",
    "description": "Descubre los muelles del Loira, el puente histórico, el Museo del Loira y las iglesias de Saint-Jacques y Saint-Agnan.",
    "kicker": "Río, comercio y paisaje vinícola",
    "lead": "Cosne-Cours-sur-Loire se encuentra junto al Loira, entre Borgoña y Berry, donde el patrimonio fluvial se une a una región de vinos.",
    "support": "El mapa se abre en el centro histórico; los demás puntos reflejan la cobertura geográfica actual de Europe Explorer.",
    "cta": "Explorar Cosne-Cours-sur-Loire en el mapa",
    "storyTitle": "Puerto fluvial entre viñedos",
    "story": "Su posición junto al Loira convirtió a Cosne-Cours-sur-Loire durante siglos en un puerto y centro comercial que reunía a viticultores, navegantes y viajeros. Los muelles y el puente recuerdan la época en que el río era una importante vía de transporte. El casco histórico conserva las iglesias de Saint-Jacques y Saint-Agnan, casas antiguas y el antiguo palacio episcopal. El Museo del Loira presenta la historia natural y humana del río, desde la navegación y la pesca hasta la vida cotidiana del valle. La ciudad también sirve de puerta de entrada a tres denominaciones vinícolas cercanas: Coteaux du Giennois, Pouilly-Fumé y Sancerre, situadas a ambos lados del río. El paseo desde el Palais de Loire por las calles antiguas hasta el agua muestra la estrecha relación entre la ciudad y su paisaje fluvial.",
    "factLabel": "¿Sabías que…?",
    "fact": "Cosne se encuentra en el encuentro de tres zonas vinícolas AOC: Coteaux du Giennois, Pouilly-Fumé y Sancerre.",
    "photoCredit": "Photo: Ville de Cosne-Cours-sur-Loire · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "El puente sobre el Loira y el paseo fluvial de Cosne-Cours-sur-Loire"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bourgogne-Franche-Comté",
    "country": "France",
    "title": "Cosne-Cours-sur-Loire – une ville ligérienne au milieu des vignobles | Europe Explorer",
    "description": "Découvrez les quais de Loire, le pont historique, le Musée de la Loire et les églises Saint-Jacques et Saint-Agnan.",
    "kicker": "La rivière, le commerce et les paysages viticoles",
    "lead": "Cosne-Cours-sur-Loire se trouve au bord de la Loire, entre Bourgogne et Berry, là où le patrimoine fluvial rencontre les vignobles.",
    "support": "La carte s’ouvre dans le centre historique ; les autres points reflètent la couverture géographique actuelle d’Europe Explorer.",
    "cta": "Explorer Cosne-Cours-sur-Loire sur la carte",
    "storyTitle": "Port fluvial et vignobles",
    "story": "Sa position sur la Loire a fait de Cosne-Cours-sur-Loire un port et une ville commerçante pendant des siècles, fréquentée par les vignerons, les mariniers et les voyageurs. Les quais et le pont rappellent l’époque où le fleuve constituait un axe majeur de transport. Le centre ancien conserve les églises Saint-Jacques et Saint-Agnan, des maisons anciennes et l’ancien palais épiscopal. Le Musée de la Loire raconte l’histoire naturelle et humaine du fleuve, de la navigation à la pêche et à la vie quotidienne dans la vallée. La ville ouvre aussi la route de trois vignobles réputés : les Coteaux du Giennois, Pouilly-Fumé et Sancerre, répartis sur les deux rives. En reliant le Palais de Loire aux quais par les rues anciennes, on découvre le lien étroit entre la ville et son grand paysage fluvial.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Cosne se trouve au croisement de trois appellations viticoles AOC : Coteaux du Giennois, Pouilly-Fumé et Sancerre.",
    "photoCredit": "Photo: Ville de Cosne-Cours-sur-Loire · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "Le pont sur la Loire et les quais de Cosne-Cours-sur-Loire"
  },
  "it": {
    "locale": "it_IT",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francia",
    "title": "Cosne-Cours-sur-Loire – città della Loira tra i vigneti | Europe Explorer",
    "description": "Scopri le banchine della Loira, il ponte storico, il Museo della Loira e le chiese di Saint-Jacques e Saint-Agnan.",
    "kicker": "Il fiume, il commercio e il paesaggio del vino",
    "lead": "Cosne-Cours-sur-Loire sorge lungo la Loira, tra Borgogna e Berry, dove il patrimonio fluviale incontra una regione vitivinicola.",
    "support": "La mappa si apre nel centro storico; gli altri punti riflettono l’attuale copertura geografica di Europe Explorer.",
    "cta": "Esplora Cosne-Cours-sur-Loire sulla mappa",
    "storyTitle": "Porto fluviale tra i vigneti",
    "story": "La posizione sulla Loira fece di Cosne-Cours-sur-Loire per secoli un porto fluviale e una città commerciale, frequentata da viticoltori, barcaioli e viaggiatori. Le banchine e il ponte ricordano il periodo in cui il fiume era una grande via di trasporto. Il centro storico conserva le chiese di Saint-Jacques e Saint-Agnan, antiche case e l’ex palazzo episcopale. Il Museo della Loira racconta la storia naturale e umana del fiume, dalla navigazione alla pesca e alla vita quotidiana nella valle. La città è anche una porta d’accesso a tre zone vinicole vicine: Coteaux du Giennois, Pouilly-Fumé e Sancerre, distribuite su entrambe le rive. Passeggiando dal Palais de Loire attraverso le vie antiche fino all’acqua si comprende il legame tra la città e il suo ampio paesaggio fluviale.",
    "factLabel": "Lo sapevi?",
    "fact": "Cosne si trova all’incrocio di tre aree vinicole AOC: Coteaux du Giennois, Pouilly-Fumé e Sancerre.",
    "photoCredit": "Photo: Ville de Cosne-Cours-sur-Loire · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "Il ponte sulla Loira e il lungofiume di Cosne-Cours-sur-Loire"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Bourgogne-Franche-Comté",
    "country": "Frankrijk",
    "title": "Cosne-Cours-sur-Loire – Loirestad tussen de wijngaarden | Europe Explorer",
    "description": "Ontdek de kades van de Loire, de historische brug, het Loiremuseum en de kerken Saint-Jacques en Saint-Agnan.",
    "kicker": "Rivierhandel en wijnlandschap",
    "lead": "Cosne-Cours-sur-Loire ligt aan de Loire tussen Bourgondië en Berry, waar riviergeschiedenis en wijnlandschap samenkomen.",
    "support": "De kaart opent in het historische centrum; andere punten weerspiegelen de huidige geografische dekking van Europe Explorer.",
    "cta": "Ontdek Cosne-Cours-sur-Loire op de kaart",
    "storyTitle": "Rivierhaven tussen wijngaarden",
    "story": "De ligging aan de Loire maakte Cosne-Cours-sur-Loire eeuwenlang tot een rivierhaven en handelsplaats waar wijnbouwers, schippers en reizigers elkaar ontmoetten. De kades en de brug herinneren aan de tijd waarin de rivier een belangrijke verkeersader was. De historische kern bewaart de kerken Saint-Jacques en Saint-Agnan, oude huizen en het voormalige bisschoppelijke paleis. Het Loiremuseum vertelt het natuurlijke en menselijke verhaal van de rivier, van scheepvaart en visserij tot het dagelijkse leven in het dal. De stad is bovendien een toegangspoort tot drie bekende wijngebieden: Coteaux du Giennois, Pouilly-Fumé en Sancerre, aan beide oevers van de rivier. Een wandeling van het Palais de Loire door de oude straten naar de kade laat zien hoe sterk de stad met het rivierlandschap verbonden is.",
    "factLabel": "Wist je dat?",
    "fact": "Cosne ligt op het kruispunt van drie AOC-wijngebieden: Coteaux du Giennois, Pouilly-Fumé en Sancerre.",
    "photoCredit": "Photo: Ville de Cosne-Cours-sur-Loire · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "De Loirebrug en de rivierkade van Cosne-Cours-sur-Loire"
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
