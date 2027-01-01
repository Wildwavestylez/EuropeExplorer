import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/macon'
const DESTINATION_ID='fr-macon'
const CENTER={"lat":"46.3053","lon":"4.8359","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://commons.wikimedia.org/wiki/Special:FilePath/M%C3%A2con_-_Pont-Saint-Laurent_-_1.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:M%C3%A2con_-_Pont-Saint-Laurent_-_1.jpg","author":"Benjamin Smith","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":6666,"height":3333}
const REGION_PATH='/places/france/bourgogne-franche-comte'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Mâcon","Macon, France","Mâcon, Saône-et-Loire","Mâcon, Bourgogne-Franche-Comté"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francie",
    "title": "Mâcon – město na Saôně, most Saint-Laurent a burgundské víno | Europe Explorer",
    "description": "Projděte se po nábřeží Saôny, přes most Saint-Laurent a k románským pozůstatkům Vieux Saint-Vincent.",
    "kicker": "Jižní brána Burgundska",
    "lead": "Mâcon se táhne podél Saôny mezi vinicemi Mâconnais a kopci Beaujolais; jeho barevné fasády připomínají jižanský ráz města.",
    "support": "Mapa se otevře v historickém centru; další body odpovídají aktuálnímu geografickému pokrytí Europe Exploreru.",
    "cta": "Prozkoumat Mâcon na mapě",
    "storyTitle": "Od antického Matisca k Lamartinovi",
    "story": "Dějiny Mâconu sahají k antickému Matiscu, keltskému sídlu založenému ve 2. století před naším letopočtem. Poloha na Saôně mu přinesla význam jako přechodu přes řeku i obchodnímu centru mezi severem a jihem. Starý most Saint-Laurent spojuje město s protějším břehem a jeho kamenné oblouky patří k nejvýraznějším pohledům na Mâcon. V historickém jádru se zachovaly barevné domy, dřevěné hrázděné fasády a pozůstatky staré katedrály Vieux Saint-Vincent. Nová katedrála Saint-Vincent vznikla v letech 1806–1816 v neoklasicistním stylu a její stavbu podpořil Napoleon po návštěvě města. Mâcon je také rodištěm básníka Alphonse de Lamartine, jehož odkaz připomíná místní muzeum a kulturní trasy. Okolní vinice Mâconnais dávají městu jeho gastronomickou identitu.",
    "factLabel": "Věděli jste?",
    "fact": "Starý most Saint-Laurent překonává Saônu a jeho počátky se kladou nejpozději do 11. století.",
    "photoCredit": "Photo: Benjamin Smith · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "Most Saint-Laurent přes Saônu v Mâconu"
  },
  "de": {
    "locale": "de_DE",
    "region": "Bourgogne-Franche-Comté",
    "country": "Frankreich",
    "title": "Mâcon – Stadt an der Saône, Pont Saint-Laurent und Burgunder Wein | Europe Explorer",
    "description": "Spazieren Sie an der Saône entlang, über die Brücke Saint-Laurent und zu den romanischen Resten von Vieux Saint-Vincent.",
    "kicker": "Südliches Tor Burgunds",
    "lead": "Mâcon zieht sich am Ufer der Saône entlang, zwischen den Weinbergen des Mâconnais und den Hügeln des Beaujolais; farbige Fassaden verleihen der Stadt südliches Flair.",
    "support": "Die Karte öffnet sich in der historischen Innenstadt; weitere Punkte spiegeln die aktuelle geografische Abdeckung von Europe Explorer wider.",
    "cta": " Mâcon auf der Karte",
    "storyTitle": "Vom antiken Matisco zu Lamartine",
    "story": "Die Geschichte von Mâcon reicht bis zum antiken Matisco zurück, einer keltischen Siedlung aus dem 2. Jahrhundert v. Chr. Seine Lage an der Saône machte den Ort zu einem wichtigen Flussübergang und Handelszentrum zwischen Nord und Süd. Die alte Brücke Saint-Laurent verbindet die Stadt mit dem gegenüberliegenden Ufer; ihre Steinbögen gehören zu den bekanntesten Ansichten von Mâcon. In der Altstadt sind farbige Häuser, Fachwerkfassaden und Reste der alten Kathedrale Vieux Saint-Vincent erhalten. Die neue Kirche Saint-Vincent wurde zwischen 1806 und 1816 im neoklassizistischen Stil errichtet; Napoleon unterstützte das Projekt nach seinem Besuch in der Stadt. Mâcon ist außerdem Geburtsort des Dichters Alphonse de Lamartine, an den ein Museum und Kulturwege erinnern. Die umliegenden Weinberge des Mâconnais prägen die kulinarische Identität der Stadt.",
    "factLabel": "Schon gewusst?",
    "fact": "Die alte Brücke Saint-Laurent überspannt die Saône; ihre Ursprünge reichen mindestens bis ins 11. Jahrhundert zurück.",
    "photoCredit": "Photo: Benjamin Smith · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "Die Brücke Saint-Laurent über die Saône in Mâcon"
  },
  "en": {
    "locale": "en_GB",
    "region": "Bourgogne-Franche-Comté",
    "country": "France",
    "title": "Mâcon – a Saône-side town of bridges and Burgundy wine | Europe Explorer",
    "description": "Walk along the Saône, cross the Saint-Laurent Bridge and explore the Romanesque remains of Old Saint-Vincent.",
    "kicker": "The southern gateway to Burgundy",
    "lead": "Mâcon stretches along the Saône between the vineyards of the Mâconnais and the hills of Beaujolais, with colourful façades giving the town a southern feel.",
    "support": "The map opens in the historic centre; nearby points reflect Europe Explorer’s current geographic coverage.",
    "cta": "Explore Mâcon on the map",
    "storyTitle": "From ancient Matisco to Lamartine",
    "story": "Mâcon’s history reaches back to ancient Matisco, a Celtic settlement founded in the second century BC. Its position on the Saône made it an important river crossing and trading centre between north and south. The old Saint-Laurent Bridge links the town with the opposite bank, and its stone arches remain one of Mâcon’s best-known views. The historic centre preserves colourful houses, timber-framed façades and the remains of the old cathedral of Vieux Saint-Vincent. The new Saint-Vincent church was built between 1806 and 1816 in a neoclassical style, with Napoleon supporting the project after a visit to the town. Mâcon is also the birthplace of poet Alphonse de Lamartine, remembered through a local museum and cultural routes. The surrounding vineyards of the Mâconnais give the town its distinctive food and wine identity.",
    "factLabel": "Did you know?",
    "fact": "The old Saint-Laurent Bridge crosses the Saône and dates back at least to the eleventh century.",
    "photoCredit": "Photo: Benjamin Smith · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "The Saint-Laurent Bridge crossing the Saône at Mâcon"
  },
  "es": {
    "locale": "es_ES",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francia",
    "title": "Mâcon – ciudad del Saona, puente Saint-Laurent y vino borgoñón | Europe Explorer",
    "description": "Pasea junto al Saona, cruza el puente Saint-Laurent y descubre los restos románicos del Vieux Saint-Vincent.",
    "kicker": "La puerta meridional de Borgoña",
    "lead": "Mâcon se extiende a orillas del Saona, entre los viñedos del Mâconnais y las colinas del Beaujolais; sus fachadas coloridas le dan un aire meridional.",
    "support": "El mapa se abre en el centro histórico; los demás puntos reflejan la cobertura geográfica actual de Europe Explorer.",
    "cta": "Explorar Mâcon en el mapa",
    "storyTitle": "De la antigua Matisco a Lamartine",
    "story": "La historia de Mâcon se remonta al antiguo Matisco, un asentamiento celta fundado en el siglo II antes de nuestra era. Su posición junto al Saona convirtió la ciudad en un importante paso fluvial y centro comercial entre el norte y el sur. El viejo puente Saint-Laurent une la ciudad con la otra orilla y sus arcos de piedra forman una de las vistas más conocidas de Mâcon. El centro histórico conserva casas de colores, fachadas con entramado de madera y los restos de la antigua catedral de Vieux Saint-Vincent. La nueva iglesia de Saint-Vincent se construyó entre 1806 y 1816 en estilo neoclásico, con el apoyo de Napoleón tras su visita a la ciudad. Mâcon es también la ciudad natal del poeta Alphonse de Lamartine, recordado por un museo y rutas culturales. Los viñedos del Mâconnais completan la identidad gastronómica de la ciudad.",
    "factLabel": "¿Sabías que…?",
    "fact": "El antiguo puente Saint-Laurent cruza el Saona y sus orígenes se remontan al menos al siglo XI.",
    "photoCredit": "Photo: Benjamin Smith · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "El puente Saint-Laurent sobre el Saona en Mâcon"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bourgogne-Franche-Comté",
    "country": "France",
    "title": "Mâcon – ville de Saône, pont Saint-Laurent et vins de Bourgogne | Europe Explorer",
    "description": "Parcourez les quais de Saône, traversez le pont Saint-Laurent et découvrez les vestiges romans du Vieux Saint-Vincent.",
    "kicker": "La porte sud de la Bourgogne",
    "lead": "Mâcon s’étire le long de la Saône, entre les vignobles du Mâconnais et les collines du Beaujolais ; ses façades colorées lui donnent un air méridional.",
    "support": "La carte s’ouvre dans le centre historique ; les autres points reflètent la couverture géographique actuelle d’Europe Explorer.",
    "cta": "Explorer Mâcon sur la carte",
    "storyTitle": "De Matisco antique à Lamartine",
    "story": "L’histoire de Mâcon remonte à Matisco, un établissement celte fondé au IIe siècle avant notre ère. Sa position sur la Saône en fait un passage fluvial et un centre commercial important entre le nord et le sud. Le vieux pont Saint-Laurent relie la ville à l’autre rive ; ses arches de pierre comptent parmi les vues les plus connues de Mâcon. Le centre historique conserve des maisons colorées, des façades à pans de bois et les vestiges de l’ancienne cathédrale du Vieux Saint-Vincent. La nouvelle église Saint-Vincent est construite entre 1806 et 1816 dans un style néoclassique, avec le soutien de Napoléon après sa visite. Mâcon est aussi la ville natale du poète Alphonse de Lamartine, auquel un musée et des parcours culturels rendent hommage. Les vignobles du Mâconnais donnent enfin à la ville son identité gastronomique.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le vieux pont Saint-Laurent franchit la Saône ; ses origines remontent au moins au XIe siècle.",
    "photoCredit": "Photo: Benjamin Smith · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "Le pont Saint-Laurent franchissant la Saône à Mâcon"
  },
  "it": {
    "locale": "it_IT",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francia",
    "title": "Mâcon – città sulla Saona, ponte Saint-Laurent e vini di Borgogna | Europe Explorer",
    "description": "Passeggia lungo la Saona, attraversa il ponte Saint-Laurent e scopri i resti romanici del Vieux Saint-Vincent.",
    "kicker": "La porta meridionale della Borgogna",
    "lead": "Mâcon si sviluppa lungo la Saona, tra i vigneti del Mâconnais e le colline del Beaujolais; le facciate colorate le conferiscono un carattere meridionale.",
    "support": "La mappa si apre nel centro storico; gli altri punti riflettono l’attuale copertura geografica di Europe Explorer.",
    "cta": "Esplora Mâcon sulla mappa",
    "storyTitle": "Dall’antica Matisco a Lamartine",
    "story": "La storia di Mâcon risale all’antica Matisco, un insediamento celtico fondato nel II secolo a.C. La posizione sulla Saona rese la città un importante attraversamento fluviale e centro commerciale tra nord e sud. Il vecchio ponte Saint-Laurent collega la città alla riva opposta e i suoi archi di pietra sono tra le vedute più note di Mâcon. Il centro storico conserva case colorate, facciate a graticcio e i resti dell’antica cattedrale di Vieux Saint-Vincent. La nuova chiesa di Saint-Vincent fu costruita tra il 1806 e il 1816 in stile neoclassico, con il sostegno di Napoleone dopo una visita alla città. Mâcon è anche la città natale del poeta Alphonse de Lamartine, ricordato da un museo e da itinerari culturali. I vigneti del Mâconnais completano l’identità gastronomica della città.",
    "factLabel": "Lo sapevi?",
    "fact": "Il vecchio ponte Saint-Laurent attraversa la Saona e risale almeno all’XI secolo.",
    "photoCredit": "Photo: Benjamin Smith · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "Il ponte Saint-Laurent sulla Saona a Mâcon"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Bourgogne-Franche-Comté",
    "country": "Frankrijk",
    "title": "Mâcon – stad aan de Saône, de Saint-Laurentbrug en Bourgondische wijn | Europe Explorer",
    "description": "Wandel langs de Saône, steek de Saint-Laurentbrug over en ontdek de romaanse resten van Vieux Saint-Vincent.",
    "kicker": "De zuidelijke toegangspoort tot Bourgondië",
    "lead": "Mâcon strekt zich uit langs de Saône, tussen de wijngaarden van de Mâconnais en de heuvels van de Beaujolais; kleurrijke gevels geven de stad een zuidelijk karakter.",
    "support": "De kaart opent in het historische centrum; andere punten weerspiegelen de huidige geografische dekking van Europe Explorer.",
    "cta": "Ontdek Mâcon op de kaart",
    "storyTitle": "Van het oude Matisco tot Lamartine",
    "story": "De geschiedenis van Mâcon gaat terug tot het oude Matisco, een Keltische nederzetting uit de tweede eeuw voor Christus. De ligging aan de Saône maakte de stad tot een belangrijke rivierovergang en handelsplaats tussen noord en zuid. De oude Saint-Laurentbrug verbindt Mâcon met de overkant; de stenen bogen vormen een van de bekendste stadsgezichten. In het historische centrum staan kleurrijke huizen en vakwerkgevels, naast de resten van de oude kathedraal Vieux Saint-Vincent. De nieuwe kerk Saint-Vincent werd tussen 1806 en 1816 in neoclassicistische stijl gebouwd, met steun van Napoleon na zijn bezoek aan de stad. Mâcon is ook de geboorteplaats van dichter Alphonse de Lamartine, die wordt herdacht met een museum en culturele routes. De omliggende wijngaarden van de Mâconnais geven de stad haar eigen wijn- en eetcultuur.",
    "factLabel": "Wist je dat?",
    "fact": "De oude Saint-Laurentbrug overspant de Saône en dateert minstens uit de elfde eeuw.",
    "photoCredit": "Photo: Benjamin Smith · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "De Saint-Laurentbrug over de Saône in Mâcon"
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
