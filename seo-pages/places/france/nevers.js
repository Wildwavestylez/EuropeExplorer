import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/nevers'
const DESTINATION_ID='fr-nevers'
const CENTER={"lat":"46.9896","lon":"3.1594","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Nevers-Palais_ducal.JPG?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Nevers-Palais_ducal.JPG","author":"Bh.souzani","license":"CC BY 3.0","licenseUrl":"https://creativecommons.org/licenses/by/3.0/","width":2592,"height":1728}
const REGION_PATH='/places/france/bourgogne-franche-comte'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Nevers","Nevers, France","Nevers, Nièvre","Nevers, Bourgogne-Franche-Comté"]
const T=const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francie",
    "title": "Nevers – vévodský palác, katedrála a modrá fajáns | Europe Explorer",
    "description": "Poznejte renesanční Palais ducal, dvojapsidovou katedrálu Saint-Cyr-et-Sainte-Julitte a tradici modré neverské fajánse.",
    "kicker": "Burgundská brána k Loiře",
    "lead": "Nevers se zvedá nad Loirou jako historické vévodské město, jehož podobu utvářela církevní moc, renesanční dvůr a keramické řemeslo.",
    "support": "Mapa se otevře v historickém centru; další body odpovídají aktuálnímu geografickému pokrytí Europe Exploreru.",
    "cta": "Prozkoumat Nevers na mapě",
    "storyTitle": "Vévodský dvůr a modré řemeslo",
    "story": "Nevers se stalo biskupským sídlem v 6. století a jeho strategická poloha nad Loirou vedla už roku 1194 k opevnění města. V 15. století zde vznikl vévodský palác, jehož stavbu zahájil Jean de Clamecy roku 1464; pozdější přestavby mu daly výraznou renesanční fasádu. Katedrála Saint-Cyr-et-Sainte-Julitte je neobvyklá dvojicí apsid: románský chór z 11. století se obrací na západ, zatímco gotická loď vznikla po požárech ve 13. a 14. století. Nevers proslavila také fajáns, kterou na konci 16. století rozvinuli řemeslníci z italské Mantovy. V 17. století se město stalo předním francouzským centrem tohoto umění a jeho typickým znakem se stal hluboký kobaltový odstín „bleu de Nevers“. Tradici dnes uchovává Muzeum fajánse a výtvarného umění.",
    "factLabel": "Věděli jste?",
    "fact": "Vévodský palác začal vznikat roku 1464 a jeho stavba byla dokončena po smrti Jeana de Clamecy v roce 1491.",
    "photoCredit": "Photo: Bh.souzani · CC BY 3.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "Renesanční Palais ducal, někdejší sídlo vévodů z Nevers"
  },
  "de": {
    "locale": "de_DE",
    "region": "Bourgogne-Franche-Comté",
    "country": "Frankreich",
    "title": "Nevers – Herzogspalast, Kathedrale und blaue Fayence | Europe Explorer",
    "description": "Entdecken Sie den Renaissance-Palast, die Kathedrale Saint-Cyr-et-Sainte-Julitte und die Tradition der blauen Fayence von Nevers.",
    "kicker": "Burgunds Tor zur Loire",
    "lead": "Nevers erhebt sich über der Loire als historische Herzogsstadt, geprägt von kirchlicher Macht, Renaissancehof und Keramikkunst.",
    "support": "Die Karte öffnet sich in der historischen Innenstadt; weitere Punkte spiegeln die aktuelle geografische Abdeckung von Europe Explorer wider.",
    "cta": " Nevers auf der Karte",
    "storyTitle": "Herzoglicher Hof und blaues Kunsthandwerk",
    "story": "Nevers wurde im 6. Jahrhundert Bischofssitz; seine strategische Lage über der Loire führte bereits 1194 zur Befestigung der Stadt. Im 15. Jahrhundert entstand der Herzogspalast, dessen Bau Jean de Clamecy 1464 begann; spätere Umbauten verliehen ihm eine markante Renaissancefassade. Die Kathedrale Saint-Cyr-et-Sainte-Julitte ist wegen ihrer zwei Apsiden ungewöhnlich: Der romanische Chor aus dem 11. Jahrhundert ist nach Westen ausgerichtet, während das gotische Langhaus nach Bränden im 13. und 14. Jahrhundert entstand. Berühmt wurde Nevers auch für Fayence, die Handwerker aus dem italienischen Mantua Ende des 16. Jahrhunderts einführten. Im 17. Jahrhundert entwickelte sich die Stadt zu einem führenden französischen Zentrum dieser Kunst; besonders bekannt wurde das tiefe Kobaltblau „Bleu de Nevers“. Das Museum für Fayence und Bildende Kunst bewahrt dieses Handwerk bis heute.",
    "factLabel": "Schon gewusst?",
    "fact": "Der Herzogspalast wurde ab 1464 errichtet und nach dem Tod Jean de Clamecys 1491 fertiggestellt.",
    "photoCredit": "Photo: Bh.souzani · CC BY 3.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "Der Renaissance-Herzogspalast, einstige Residenz der Herzöge von Nevers"
  },
  "en": {
    "locale": "en_GB",
    "region": "Bourgogne-Franche-Comté",
    "country": "France",
    "title": "Nevers – ducal palace, cathedral and cobalt-blue faience | Europe Explorer",
    "description": "Discover the Renaissance Ducal Palace, the double-apse Cathedral of Saint-Cyr-et-Sainte-Julitte and Nevers’ famous blue pottery.",
    "kicker": "Burgundy’s gateway to the Loire",
    "lead": "Nevers rises above the Loire as a historic ducal town shaped by ecclesiastical power, Renaissance ambition and ceramic craft.",
    "support": "The map opens in the historic centre; nearby points reflect Europe Explorer’s current geographic coverage.",
    "cta": "Explore Nevers on the map",
    "storyTitle": "A ducal court and a blue craft",
    "story": "Nevers became a bishop’s seat in the sixth century, and its strategic position above the Loire led to fortification in 1194. The Ducal Palace took shape in the fifteenth century, when Jean de Clamecy began building a new residence in 1464; later generations gave it a striking Renaissance façade. The Cathedral of Saint-Cyr-et-Sainte-Julitte is unusual for its two apses: the Romanesque choir from the eleventh century faces west, while the Gothic nave followed fires in the thirteenth and fourteenth centuries. Nevers is also renowned for faience pottery, introduced by craftsmen from Mantua in Italy at the end of the sixteenth century. By the seventeenth century the town had become one of France’s leading centres for the craft, celebrated for its deep cobalt shade known as “Bleu de Nevers”. The Museum of Faience and Fine Arts keeps that tradition alive.",
    "factLabel": "Did you know?",
    "fact": "Construction of the Ducal Palace began in 1464 under Jean de Clamecy and was completed after his death in 1491.",
    "photoCredit": "Photo: Bh.souzani · CC BY 3.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "The Renaissance Ducal Palace, former residence of the Dukes of Nevers"
  },
  "es": {
    "locale": "es_ES",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francia",
    "title": "Nevers – palacio ducal, catedral y cerámica azul | Europe Explorer",
    "description": "Descubre el Palacio Ducal renacentista, la catedral de Saint-Cyr-et-Sainte-Julitte y la famosa loza azul de Nevers.",
    "kicker": "La puerta de Borgoña hacia el Loira",
    "lead": "Nevers se alza sobre el Loira como ciudad ducal histórica, marcada por el poder religioso, la corte renacentista y la artesanía cerámica.",
    "support": "El mapa se abre en el centro histórico; los demás puntos reflejan la cobertura geográfica actual de Europe Explorer.",
    "cta": "Explorar Nevers en el mapa",
    "storyTitle": "Corte ducal y artesanía azul",
    "story": "Nevers se convirtió en sede episcopal en el siglo VI y su posición estratégica sobre el Loira llevó a fortificar la ciudad en 1194. El Palacio Ducal tomó forma en el siglo XV, cuando Jean de Clamecy inició una nueva residencia en 1464; generaciones posteriores le dieron una destacada fachada renacentista. La catedral de Saint-Cyr-et-Sainte-Julitte es singular por sus dos ábsides: el coro románico del siglo XI mira hacia el oeste, mientras que la nave gótica se construyó tras los incendios de los siglos XIII y XIV. Nevers también es famosa por su loza, introducida por artesanos de Mantua a finales del siglo XVI. En el siglo XVII la ciudad se convirtió en uno de los principales centros franceses de esta artesanía, conocida por el intenso tono de cobalto llamado «bleu de Nevers». El Museo de la Loza y de Bellas Artes mantiene viva esta tradición.",
    "factLabel": "¿Sabías que…?",
    "fact": "La construcción del Palacio Ducal comenzó en 1464 por iniciativa de Jean de Clamecy y terminó después de su muerte en 1491.",
    "photoCredit": "Photo: Bh.souzani · CC BY 3.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "El Palacio Ducal renacentista, antigua residencia de los duques de Nevers"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bourgogne-Franche-Comté",
    "country": "France",
    "title": "Nevers – palais ducal, cathédrale et faïence bleue | Europe Explorer",
    "description": "Découvrez le Palais ducal Renaissance, la cathédrale Saint-Cyr-et-Sainte-Julitte et la célèbre faïence bleue de Nevers.",
    "kicker": "La porte de la Bourgogne vers la Loire",
    "lead": "Nevers domine la Loire en ancienne cité ducale, façonnée par le pouvoir religieux, la cour Renaissance et l’art de la céramique.",
    "support": "La carte s’ouvre dans le centre historique ; les autres points reflètent la couverture géographique actuelle d’Europe Explorer.",
    "cta": "Explorer Nevers sur la carte",
    "storyTitle": "Cour ducale et artisanat bleu",
    "story": "Nevers devient un siège épiscopal au VIe siècle et sa position stratégique au-dessus de la Loire conduit à fortifier la ville dès 1194. Le Palais ducal prend forme au XVe siècle : Jean de Clamecy lance la construction d’une nouvelle résidence en 1464, puis ses successeurs lui donnent une remarquable façade Renaissance. La cathédrale Saint-Cyr-et-Sainte-Julitte se distingue par ses deux absides : le chœur roman du XIe siècle est tourné vers l’ouest, tandis que la nef gothique est reconstruite après les incendies des XIIIe et XIVe siècles. Nevers est également réputée pour sa faïence, introduite à la fin du XVIe siècle par des artisans venus de Mantoue. Au XVIIe siècle, la ville devient l’un des principaux centres français de cet art, célèbre pour son bleu de cobalt profond, le « bleu de Nevers ». Le musée de la Faïence et des Beaux-Arts perpétue aujourd’hui cette tradition.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La construction du Palais ducal commence en 1464 à l’initiative de Jean de Clamecy et s’achève après sa mort en 1491.",
    "photoCredit": "Photo: Bh.souzani · CC BY 3.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "Le Palais ducal de style Renaissance, ancienne résidence des ducs de Nevers"
  },
  "it": {
    "locale": "it_IT",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francia",
    "title": "Nevers – palazzo ducale, cattedrale e maiolica blu | Europe Explorer",
    "description": "Scopri il Palazzo Ducale rinascimentale, la cattedrale di Saint-Cyr-et-Sainte-Julitte e la celebre maiolica blu di Nevers.",
    "kicker": "La porta della Borgogna verso la Loira",
    "lead": "Nevers domina la Loira come storica città ducale, plasmata dal potere religioso, dalla corte rinascimentale e dall’arte della ceramica.",
    "support": "La mappa si apre nel centro storico; gli altri punti riflettono l’attuale copertura geografica di Europe Explorer.",
    "cta": "Esplora Nevers sulla mappa",
    "storyTitle": "Corte ducale e artigianato blu",
    "story": "Nevers divenne sede vescovile nel VI secolo e la sua posizione strategica sopra la Loira portò alla fortificazione della città nel 1194. Il Palazzo Ducale prese forma nel XV secolo, quando Jean de Clamecy avviò la costruzione di una nuova residenza nel 1464; i successori le conferirono una facciata rinascimentale. La cattedrale di Saint-Cyr-et-Sainte-Julitte è insolita per le sue due absidi: il coro romanico dell’XI secolo è rivolto a ovest, mentre la navata gotica fu ricostruita dopo gli incendi del XIII e XIV secolo. Nevers è famosa anche per la maiolica, introdotta alla fine del XVI secolo da artigiani provenienti da Mantova. Nel XVII secolo la città divenne uno dei principali centri francesi di quest’arte, celebre per il profondo blu cobalto detto “bleu de Nevers”. Il Museo della Maiolica e delle Belle Arti custodisce ancora questa tradizione.",
    "factLabel": "Lo sapevi?",
    "fact": "La costruzione del Palazzo Ducale iniziò nel 1464 per volontà di Jean de Clamecy e terminò dopo la sua morte nel 1491.",
    "photoCredit": "Photo: Bh.souzani · CC BY 3.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "Il Palazzo Ducale rinascimentale, antica residenza dei duchi di Nevers"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Bourgogne-Franche-Comté",
    "country": "Frankrijk",
    "title": "Nevers – hertogelijk paleis, kathedraal en blauw faience | Europe Explorer",
    "description": "Ontdek het renaissancepaleis, de kathedraal Saint-Cyr-et-Sainte-Julitte en het beroemde blauwe aardewerk van Nevers.",
    "kicker": "De Bourgondische poort naar de Loire",
    "lead": "Nevers torent boven de Loire uit als historische hertogstad, gevormd door kerkelijke macht, renaissanceambitie en keramiekkunst.",
    "support": "De kaart opent in het historische centrum; andere punten weerspiegelen de huidige geografische dekking van Europe Explorer.",
    "cta": "Ontdek Nevers op de kaart",
    "storyTitle": "Hertogelijk hof en blauw ambacht",
    "story": "Nevers werd in de zesde eeuw een bisschopszetel; de strategische ligging boven de Loire leidde in 1194 tot de versterking van de stad. Het hertogelijk paleis kreeg in de vijftiende eeuw vorm toen Jean de Clamecy in 1464 een nieuwe residentie liet bouwen; latere generaties gaven het een opvallende renaissancegevel. De kathedraal Saint-Cyr-et-Sainte-Julitte is bijzonder door haar twee apsissen: het romaanse koor uit de elfde eeuw is naar het westen gericht, terwijl het gotische schip na branden in de dertiende en veertiende eeuw werd herbouwd. Nevers staat ook bekend om faience, dat aan het einde van de zestiende eeuw werd geïntroduceerd door ambachtslieden uit het Italiaanse Mantua. In de zeventiende eeuw groeide de stad uit tot een van Frankrijks belangrijkste centra voor dit ambacht, beroemd om het diepe kobaltblauw ‘bleu de Nevers’. Het Museum voor Faience en Schone Kunsten houdt deze traditie levend.",
    "factLabel": "Wist je dat?",
    "fact": "De bouw van het hertogelijk paleis begon in 1464 op initiatief van Jean de Clamecy en werd na zijn dood in 1491 voltooid.",
    "photoCredit": "Photo: Bh.souzani · CC BY 3.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "Het renaissancepaleis, de voormalige residentie van de hertogen van Nevers"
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
