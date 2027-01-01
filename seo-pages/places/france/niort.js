import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG="/places/france/niort"
const DESTINATION_ID="fr-niort"
const CENTER={"lat":"46.324873","lon":"-0.465012","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
// Wikimedia Commons attribution verified: Dominic Nelson, CC BY-SA 4.0.
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Donjon_de_Niort_HDR.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Donjon_de_Niort_HDR.jpg","author":"Dominic Nelson","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":4458,"height":2972}
const REGION_PATH="/places/france/nouvelle-aquitaine"
const COUNTRY_PATH="/places/france"
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Niort","Niort, France","Niort, Deux-Sèvres","Niort, Nouvelle-Aquitaine"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Nová Akvitánie",
    "country": "Francie",
    "title": "Niort – dvojitá věž, říční obchod a středověké město | Europe Explorer",
    "description": "Objevte Niort na řece Sèvre Niortaise: dvojitý donjon Plantagenetů, středověké hradby a obchodní dědictví Poitou.",
    "kicker": "Město, které vyrostlo díky řece a obchodu",
    "lead": "Niort spojuje mohutný dvojitý donjon na břehu Sèvre Niortaise s historií přístavu, tržišť a cest, které propojovaly Poitou s Atlantikem.",
    "support": "Mapa Europe Exploreru vás zavede k donjonu, starému centru a historickým halám v srdci města.",
    "cta": "Prozkoumat Niort na mapě",
    "storyTitle": "Pevnost, která střežila obchodní cestu",
    "factLabel": "Věděli jste?",
    "fact": "Niort získal už roku 1203 postavení jedné z prvních francouzských obcí spravovaných starostou a královská obchodní privilegia.",
    "imageAlt": "Dvojitý středověký donjon v Niort na břehu řeky Sèvre Niortaise",
    "back": "Zpět do Nové Akvitánie",
    "story": "Niort vyrostl na břehu Sèvre Niortaise, jejíž splavný tok spojoval vnitrozemí Poitou s přístavy a obchodními cestami směrem k Atlantiku. Strategický význam místa rozpoznal Jindřich II. Plantagenet, anglický král a manžel Eleonory Akvitánské. Od poloviny 12. století zde nechal budovat hrad chráněný dlouhým opevněním; jeho dvojitý donjon, dokončovaný na přelomu 12. a 13. století, je dnes nejvýraznější připomínkou celé pevnosti. Niort se však nestal jen vojenským bodem. Roku 1203 získal mezi prvními francouzskými městy správu prostřednictvím starosty a královská privilegia podpořila trhy i řemesla. Ve 13. století se obchod rozvíjel díky řece a velkým krytým tržištím, odkud putovalo zboží do Anglie a Flander. Staré hradby dlouhé přibližně 2,6 kilometru chránily vstupy do města a kontrolovaly pohyb zboží. Dnešní Halles, postavené v letech 1867–1871 z litiny, skla a oceli v duchu Baltardových tržnic, navazují na tuto obchodní tradici. Donjon a tržiště tak vyprávějí dvě stránky téhož příběhu: obranu města a jeho otevřenost dálkovému obchodu."
  },
  "de": {
    "locale": "de_DE",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankreich",
    "title": "Niort – Doppelturm, Flusshandel und mittelalterliche Stadt | Europe Explorer",
    "description": "Entdecken Sie Niort an der Sèvre Niortaise mit dem Doppelturm der Plantagenets, mittelalterlichen Mauern und der Handelsgeschichte des Poitou.",
    "kicker": "Eine Stadt, die vom Fluss und Handel geprägt wurde",
    "lead": "Niort verbindet den mächtigen Doppelturm am Ufer der Sèvre Niortaise mit der Geschichte eines Hafens, der Märkte und der Handelswege zum Atlantik.",
    "support": "Die Europe-Explorer-Karte führt zum Donjon, in die Altstadt und zu den historischen Markthallen im Zentrum.",
    "cta": "Niort auf der Karte entdecken",
    "storyTitle": "Eine Festung über einer wichtigen Handelsroute",
    "factLabel": "Schon gewusst?",
    "fact": "1203 erhielt Niort als eine der ersten französischen Städte eine kommunale Verwaltung mit Bürgermeister sowie königliche Handelsprivilegien.",
    "imageAlt": "Der mittelalterliche Doppelturm von Niort am Ufer der Sèvre Niortaise",
    "back": "Zurück nach Nouvelle-Aquitaine",
    "story": "Niort entstand am Ufer der Sèvre Niortaise, deren schiffbarer Lauf das Binnenland des Poitou mit Häfen und Handelswegen zum Atlantik verband. Heinrich II. Plantagenet, König von England und Ehemann Eleonores von Aquitanien, erkannte die strategische Lage. Ab der Mitte des 12. Jahrhunderts ließ er hier eine Burg errichten, die durch eine lange Befestigung geschützt wurde. Ihr Doppelturm, der um die Wende vom 12. zum 13. Jahrhundert vollendet wurde, ist heute der markanteste Rest der Anlage. Niort blieb jedoch nicht nur ein Militärstützpunkt. Bereits 1203 erhielt die Stadt als eine der ersten in Frankreich eine Verwaltung mit Bürgermeister; königliche Privilegien förderten Märkte und Handwerk. Im 13. Jahrhundert wuchs der Handel dank des Flusses und großer überdachter Markthallen, von denen Waren nach England und Flandern gelangten. Die rund 2,6 Kilometer langen Stadtmauern kontrollierten die Zugänge und den Warenverkehr. Die heutigen Halles wurden 1867 bis 1871 aus Gusseisen, Glas und Stahl im Stil der Baltard-Markthallen errichtet und knüpfen an diese Tradition an. Donjon und Markthallen erzählen so zwei Seiten derselben Geschichte: den Schutz der Stadt und ihre Offenheit für Fernhandel."
  },
  "en": {
    "locale": "en_GB",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Niort – twin keeps, river trade and a medieval market town | Europe Explorer",
    "description": "Discover Niort on the Sèvre Niortaise, from its Plantagenet twin keeps and medieval walls to the trading heritage of Poitou.",
    "kicker": "A town shaped by its river and its markets",
    "lead": "Niort pairs a remarkable twin-towered keep beside the Sèvre Niortaise with the story of a port and market town linked to Atlantic trade.",
    "support": "The Europe Explorer map leads to the keep, the old town and the historic market halls at the heart of Niort.",
    "cta": "Explore Niort on the map",
    "storyTitle": "A fortress guarding a trading town",
    "factLabel": "Did you know?",
    "fact": "In 1203 Niort became one of the first French communes administered by a mayor and received royal privileges for trade.",
    "imageAlt": "The medieval twin keep of Niort beside the Sèvre Niortaise river",
    "back": "Back to Nouvelle-Aquitaine",
    "story": "Niort grew beside the Sèvre Niortaise, a navigable river that linked the inland plains of Poitou with ports and trading routes towards the Atlantic. Henry II Plantagenet, King of England and husband of Eleanor of Aquitaine, recognised the strategic value of the site. From the middle of the twelfth century he developed a castle protected by an extensive circuit of walls. Its twin keeps, completed around the turn of the thirteenth century, are now the most striking remains of the fortress. Niort soon became more than a military outpost. In 1203 it was among the first French communes to be administered by a mayor, and royal privileges encouraged markets and crafts. During the thirteenth century the river helped turn the town into an important commercial centre, with covered market halls and routes carrying goods to England and Flanders. The medieval walls extended for about 2.6 kilometres and controlled the entrances as well as the movement of merchandise. The present Halles, built between 1867 and 1871 in iron, glass and steel in the style associated with Baltard, continue that market tradition. The keep and the market halls reveal two sides of Niort’s identity: a fortified town whose prosperity depended on exchange and movement."
  },
  "es": {
    "locale": "es_ES",
    "region": "Nueva Aquitania",
    "country": "Francia",
    "title": "Niort – torres gemelas, comercio fluvial y ciudad medieval | Europe Explorer",
    "description": "Descubre Niort junto al río Sèvre Niortaise, con su torreón gemelo plantagenet, murallas medievales y tradición comercial de Poitou.",
    "kicker": "Una ciudad moldeada por el río y los mercados",
    "lead": "Niort combina el imponente torreón de dos torres junto al Sèvre Niortaise con la historia de un puerto y mercado conectado con el Atlántico.",
    "support": "El mapa de Europe Explorer te lleva al torreón, al casco antiguo y a las históricas naves del mercado en el centro.",
    "cta": "Explorar Niort en el mapa",
    "storyTitle": "Una fortaleza que protegía una ciudad mercantil",
    "factLabel": "¿Sabías que…?",
    "fact": "En 1203 Niort fue una de las primeras comunas francesas administradas por un alcalde y recibió privilegios reales para el comercio.",
    "imageAlt": "El torreón medieval de dos cuerpos de Niort junto al río Sèvre Niortaise",
    "back": "Volver a Nueva Aquitania",
    "story": "Niort creció junto al Sèvre Niortaise, un río navegable que conectaba las llanuras interiores de Poitou con los puertos y las rutas comerciales hacia el Atlántico. Enrique II Plantagenet, rey de Inglaterra y esposo de Leonor de Aquitania, comprendió el valor estratégico del lugar. Desde mediados del siglo XII impulsó la construcción de un castillo protegido por un amplio recinto amurallado. Sus dos torres principales, terminadas entre finales del siglo XII y comienzos del XIII, son hoy el vestigio más reconocible de la fortaleza. Sin embargo, Niort pronto superó su función militar. En 1203 se convirtió en una de las primeras comunas francesas gobernadas por un alcalde y obtuvo privilegios reales que favorecieron el comercio y los oficios. Durante el siglo XIII, el río sostuvo una intensa actividad mercantil y grandes mercados cubiertos facilitaron el intercambio con Inglaterra y Flandes. Las murallas medievales se extendían unos 2,6 kilómetros y controlaban las entradas y el tránsito de mercancías. Las actuales Halles, construidas entre 1867 y 1871 con hierro, vidrio y acero siguiendo el estilo Baltard, mantienen viva esa tradición. El torreón y el mercado resumen dos caras de Niort: una ciudad fortificada cuya prosperidad dependía del intercambio."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Niort – donjon double, commerce fluvial et ville marchande médiévale | Europe Explorer",
    "description": "Découvrez Niort sur la Sèvre Niortaise, son donjon double plantagenêt, ses remparts médiévaux et l’histoire commerciale du Poitou.",
    "kicker": "Une ville façonnée par la rivière et les marchés",
    "lead": "Niort associe un remarquable donjon à deux tours au bord de la Sèvre Niortaise à l’histoire d’un port et d’une ville marchande tournée vers l’Atlantique.",
    "support": "La carte Europe Explorer vous conduit au donjon, dans le centre ancien et aux halles historiques du cœur de ville.",
    "cta": "Explorer Niort sur la carte",
    "storyTitle": "Une forteresse au cœur d’une ville de commerce",
    "factLabel": "Le saviez-vous ?",
    "fact": "En 1203, Niort devient l’une des premières communes françaises administrées par un maire et reçoit des privilèges royaux pour le commerce.",
    "imageAlt": "Le donjon médiéval à deux tours de Niort, au bord de la Sèvre Niortaise",
    "back": "Retour en Nouvelle-Aquitaine",
    "story": "Niort s’est développée sur les rives de la Sèvre Niortaise, une rivière navigable qui reliait les plaines du Poitou aux ports et aux routes commerciales de l’Atlantique. Henri II Plantagenêt, roi d’Angleterre et époux d’Aliénor d’Aquitaine, comprend l’intérêt stratégique du site. À partir du milieu du XIIe siècle, il fait édifier un château protégé par une vaste enceinte. Son donjon double, achevé entre la fin du XIIe et le début du XIIIe siècle, en est aujourd’hui le vestige le plus spectaculaire. Niort ne reste pourtant pas une simple place militaire. En 1203, elle figure parmi les premières communes françaises administrées par un maire et reçoit des privilèges royaux qui favorisent marchés et métiers. Au XIIIe siècle, la rivière soutient un commerce actif et de grandes halles couvertes facilitent les échanges avec l’Angleterre et les Flandres. Les remparts médiévaux s’étendent sur environ 2,6 kilomètres et contrôlent les accès comme la circulation des marchandises. Les halles actuelles, construites de 1867 à 1871 en fonte, verre et acier dans l’esprit Baltard, prolongent cette tradition. Le donjon et les marchés racontent ainsi les deux dimensions de Niort : une ville fortifiée dont la prospérité repose sur les échanges."
  },
  "it": {
    "locale": "it_IT",
    "region": "Nuova Aquitania",
    "country": "Francia",
    "title": "Niort – torri gemelle, commercio fluviale e città medievale | Europe Explorer",
    "description": "Scopri Niort sulla Sèvre Niortaise, con il donjon gemello dei Plantageneti, le mura medievali e la tradizione commerciale del Poitou.",
    "kicker": "Una città plasmata dal fiume e dai mercati",
    "lead": "Niort unisce il possente donjon a due torri sulle rive della Sèvre Niortaise alla storia di un porto e di una città mercantile legata all’Atlantico.",
    "support": "La mappa di Europe Explorer conduce al donjon, al centro storico e alle antiche Halles nel cuore della città.",
    "cta": "Esplora Niort sulla mappa",
    "storyTitle": "Una fortezza a guardia di una città commerciale",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 1203 Niort fu una delle prime comuni francesi amministrate da un sindaco e ottenne privilegi reali per il commercio.",
    "imageAlt": "Il donjon medievale a due torri di Niort sulle rive della Sèvre Niortaise",
    "back": "Torna in Nuova Aquitania",
    "story": "Niort si sviluppò lungo la Sèvre Niortaise, un fiume navigabile che collegava le pianure interne del Poitou ai porti e alle rotte commerciali verso l’Atlantico. Enrico II Plantageneto, re d’Inghilterra e marito di Eleonora d’Aquitania, riconobbe il valore strategico del luogo. Dalla metà del XII secolo fece costruire un castello protetto da una lunga cinta muraria. Il suo donjon gemello, completato tra la fine del XII e l’inizio del XIII secolo, è oggi il resto più riconoscibile della fortezza. Niort non rimase però soltanto un presidio militare. Nel 1203 divenne una delle prime comuni francesi amministrate da un sindaco e ricevette privilegi reali che favorirono mercati e mestieri. Nel XIII secolo il fiume sostenne un intenso commercio e grandi mercati coperti facilitarono gli scambi con Inghilterra e Fiandre. Le mura medievali si estendevano per circa 2,6 chilometri e controllavano ingressi e merci. Le Halles attuali, costruite tra il 1867 e il 1871 in ghisa, vetro e acciaio secondo lo stile Baltard, continuano questa tradizione. Donjon e mercati raccontano così due aspetti di Niort: una città fortificata la cui prosperità dipendeva dagli scambi."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankrijk",
    "title": "Niort – tweelingtorens, rivierhandel en een middeleeuwse marktstad | Europe Explorer",
    "description": "Ontdek Niort aan de Sèvre Niortaise, met de dubbele Plantagenet-donjon, middeleeuwse stadsmuren en de handelsgeschiedenis van Poitou.",
    "kicker": "Een stad gevormd door de rivier en de markten",
    "lead": "Niort combineert een markante dubbele donjon aan de Sèvre Niortaise met het verhaal van een haven- en handelsstad die met de Atlantische kust verbonden was.",
    "support": "De kaart van Europe Explorer leidt naar de donjon, de oude binnenstad en de historische markthallen in het centrum.",
    "cta": "Ontdek Niort op de kaart",
    "storyTitle": "Een vesting die een handelsstad beschermde",
    "factLabel": "Wist je dat?",
    "fact": "In 1203 werd Niort een van de eerste Franse gemeenten met een burgemeester en kreeg de stad koninklijke handelsprivileges.",
    "imageAlt": "De middeleeuwse dubbele donjon van Niort aan de rivier de Sèvre Niortaise",
    "back": "Terug naar Nouvelle-Aquitaine",
    "story": "Niort groeide aan de Sèvre Niortaise, een bevaarbare rivier die de binnenlanden van Poitou verbond met havens en handelsroutes richting de Atlantische Oceaan. Hendrik II Plantagenet, koning van Engeland en echtgenoot van Eleonora van Aquitanië, zag het strategische belang van deze plek. Vanaf het midden van de twaalfde eeuw liet hij een kasteel bouwen dat door een lange omwalling werd beschermd. De dubbele donjon, voltooid rond de overgang van de twaalfde naar de dertiende eeuw, is nu het opvallendste overblijfsel van de vesting. Niort bleef echter niet alleen een militaire post. In 1203 kreeg de stad als een van de eerste Franse gemeenten een bestuur met burgemeester; koninklijke privileges stimuleerden markten en ambachten. In de dertiende eeuw zorgde de rivier voor levendige handel en maakten grote overdekte markthallen uitwisseling met Engeland en Vlaanderen mogelijk. De middeleeuwse muren waren ongeveer 2,6 kilometer lang en controleerden de toegang en goederenstromen. De huidige Halles, gebouwd tussen 1867 en 1871 uit gietijzer, glas en staal in Baltard-stijl, zetten die traditie voort. Donjon en markthallen tonen zo twee kanten van Niort: een versterkte stad die haar welvaart aan handel dankte."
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
