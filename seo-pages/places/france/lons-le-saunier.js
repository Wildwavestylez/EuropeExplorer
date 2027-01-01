import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/lons-le-saunier'
const DESTINATION_ID='fr-lons-le-saunier'
const CENTER={"lat":"46.6754","lon":"5.555","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Place_de_la_libert%C3%A9_a_Lons_le_Saunier.JPG?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Place_de_la_libert%C3%A9_a_Lons_le_Saunier.JPG","author":"Toutaitanous","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/","width":3527,"height":2361}
const REGION_PATH='/places/france/bourgogne-franche-comte'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Lons-le-Saunier","Lons-le-Saunier, France","Lons-le-Saunier, Jura","Lons-le-Saunier, Bourgogne-Franche-Comté"]
const T=const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francie",
    "title": "Lons-le-Saunier – město soli, termálních pramenů a živých podloubí | Europe Explorer",
    "description": "Poznejte historická podloubí, termální lázně, Place de la Liberté a příběh slavného sýra La Vache qui Rit.",
    "kicker": "Město, které vyrostlo díky soli",
    "lead": "Lons-le-Saunier leží na úpatí Jury a jeho dějiny po staletí utvářela slaná voda, obchod i lázeňská tradice.",
    "support": "Mapa se otevře v historickém centru; další body odpovídají aktuálnímu geografickému pokrytí Europe Exploreru.",
    "cta": "Prozkoumat Lons-le-Saunier na mapě",
    "storyTitle": "Sůl, lázně a městské tradice",
    "story": "Lons-le-Saunier je historickým centrem oblasti Lédonie, kde se už v antice těžila a zpracovávala sůl. Právě slané prameny daly městu jeho hospodářský význam a později podpořily rozvoj termálních lázní. V centru se otevírá Place de la Liberté, obklopené podloubími a obchody, a nedaleko stojí divadlo v italském stylu i románský kostel Saint-Désiré. Město je také rodištěm skladatele Clauda-Josepha Rouget de Lisle, autora francouzské Marseillaisy, jehož socha připomíná místní kulturní dědictví. Současnou identitu doplňuje Maison de La Vache qui Rit, muzeum věnované značce sýra, která se v Lons-le-Saunier zrodila. Park des Bains s historickou lázeňskou budovou propojuje městské centrum s krajinou prvních svahů Jury.",
    "factLabel": "Věděli jste?",
    "fact": "Starověké jméno Ledo Salinarius odkazovalo na místní slané prameny a jejich význam.",
    "photoCredit": "Photo: Toutaitanous · CC BY-SA 3.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "Place de la Liberté s historickými podloubími v Lons-le-Saunier"
  },
  "de": {
    "locale": "de_DE",
    "region": "Bourgogne-Franche-Comté",
    "country": "Frankreich",
    "title": "Lons-le-Saunier – Salzstadt mit Thermalquellen und Arkaden | Europe Explorer",
    "description": "Entdecken Sie historische Arkaden, Thermalbäder, die Place de la Liberté und die Geschichte von La Vache qui Rit.",
    "kicker": "Eine Stadt, die vom Salz geprägt wurde",
    "lead": "Lons-le-Saunier liegt am Fuß des Jura; Salzquellen, Handel und Thermaltradition haben die Stadt über Jahrhunderte geprägt.",
    "support": "Die Karte öffnet sich in der historischen Innenstadt; weitere Punkte spiegeln die aktuelle geografische Abdeckung von Europe Explorer wider.",
    "cta": " Lons-le-Saunier auf der Karte",
    "storyTitle": "Salz, Thermalquellen und Stadtgeschichte",
    "story": "Lons-le-Saunier ist das historische Zentrum der Landschaft Lédonie, in der bereits in der Antike Salz gewonnen und verarbeitet wurde. Die salzhaltigen Quellen begründeten die wirtschaftliche Bedeutung des Ortes und förderten später die Entwicklung des Thermalbads. Im Zentrum öffnet sich die Place de la Liberté mit Arkaden und Geschäften; in der Nähe stehen ein Theater im italienischen Stil und die romanische Kirche Saint-Désiré. Die Stadt ist außerdem Geburtsort des Komponisten Claude-Joseph Rouget de Lisle, dessen Marseillaise Frankreichs Nationalhymne wurde. An eine jüngere lokale Erfolgsgeschichte erinnert die Maison de La Vache qui Rit, ein Museum zur Käsemarke, die hier entstand. Der Parc des Bains mit seinem historischen Badehaus verbindet das Zentrum mit den ersten Hängen des Jura.",
    "factLabel": "Schon gewusst?",
    "fact": "Der antike Name Ledo Salinarius verwies auf die salzhaltigen Quellen der Stadt.",
    "photoCredit": "Photo: Toutaitanous · CC BY-SA 3.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "Die Place de la Liberté mit ihren historischen Arkaden in Lons-le-Saunier"
  },
  "en": {
    "locale": "en_GB",
    "region": "Bourgogne-Franche-Comté",
    "country": "France",
    "title": "Lons-le-Saunier – a salt town of thermal springs and arcades | Europe Explorer",
    "description": "Discover the historic arcades, thermal baths, Place de la Liberté and the story of La Vache qui Rit.",
    "kicker": "A town shaped by salt",
    "lead": "Lons-le-Saunier sits at the foot of the Jura, where salt-rich water, trade and spa culture have shaped local life for centuries.",
    "support": "The map opens in the historic centre; nearby points reflect Europe Explorer’s current geographic coverage.",
    "cta": "Explore Lons-le-Saunier on the map",
    "storyTitle": "Salt, springs and local traditions",
    "story": "Lons-le-Saunier is the historic centre of the Lédonie area, where salt was extracted and processed as far back as antiquity. Its saline springs gave the town economic importance and later supported the growth of its thermal spa. The heart of the centre is Place de la Liberté, framed by arcades and shops; nearby stand an Italian-style theatre and the Romanesque church of Saint-Désiré. The town is also the birthplace of composer Claude-Joseph Rouget de Lisle, author of La Marseillaise, whose statue recalls this cultural legacy. A more recent local story is told at the Maison de La Vache qui Rit, a museum devoted to the cheese brand that originated here. The Parc des Bains and its historic spa building connect the town centre with the first slopes of the Jura.",
    "factLabel": "Did you know?",
    "fact": "The ancient name Ledo Salinarius referred to the saline springs that shaped the town.",
    "photoCredit": "Photo: Toutaitanous · CC BY-SA 3.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "Place de la Liberté and its historic arcades in Lons-le-Saunier"
  },
  "es": {
    "locale": "es_ES",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francia",
    "title": "Lons-le-Saunier – ciudad de sal, aguas termales y soportales | Europe Explorer",
    "description": "Descubre los soportales históricos, los baños termales, la Place de la Liberté y la historia de La Vache qui Rit.",
    "kicker": "Una ciudad marcada por la sal",
    "lead": "Lons-le-Saunier se encuentra al pie del Jura, donde el agua salina, el comercio y la tradición termal han marcado la vida local durante siglos.",
    "support": "El mapa se abre en el centro histórico; los demás puntos reflejan la cobertura geográfica actual de Europe Explorer.",
    "cta": "Explorar Lons-le-Saunier en el mapa",
    "storyTitle": "Sal, termas y tradiciones locales",
    "story": "Lons-le-Saunier es el centro histórico de la región de Lédonie, donde ya en la Antigüedad se extraía y trabajaba la sal. Sus manantiales salinos dieron importancia económica a la localidad y más tarde favorecieron el desarrollo de los baños termales. En el corazón de la ciudad se abre la Place de la Liberté, rodeada de soportales y comercios; cerca se encuentran un teatro de estilo italiano y la iglesia románica de Saint-Désiré. La ciudad también es el lugar de nacimiento del compositor Claude-Joseph Rouget de Lisle, autor de La Marsellesa, cuya estatua recuerda este legado cultural. Una historia local más reciente se cuenta en la Maison de La Vache qui Rit, museo dedicado a la marca de queso nacida aquí. El Parc des Bains y su histórico edificio termal enlazan el centro con las primeras laderas del Jura.",
    "factLabel": "¿Sabías que…?",
    "fact": "El nombre antiguo Ledo Salinarius hacía referencia a los manantiales salinos que dieron forma a la ciudad.",
    "photoCredit": "Photo: Toutaitanous · CC BY-SA 3.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "La Place de la Liberté y sus soportales históricos en Lons-le-Saunier"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bourgogne-Franche-Comté",
    "country": "France",
    "title": "Lons-le-Saunier – ville du sel, des thermes et des arcades | Europe Explorer",
    "description": "Découvrez les arcades historiques, les thermes, la place de la Liberté et l’histoire de La Vache qui Rit.",
    "kicker": "Une ville façonnée par le sel",
    "lead": "Au pied du Jura, Lons-le-Saunier doit une part de son histoire à ses eaux salées, au commerce et à la tradition thermale.",
    "support": "La carte s’ouvre dans le centre historique ; les autres points reflètent la couverture géographique actuelle d’Europe Explorer.",
    "cta": "Explorer Lons-le-Saunier sur la carte",
    "storyTitle": "Sel, thermes et traditions locales",
    "story": "Lons-le-Saunier est le centre historique du pays lédonien, où le sel était déjà extrait et exploité dans l’Antiquité. Ses sources salées ont assuré l’importance économique de la ville et favorisé plus tard l’essor du thermalisme. Au cœur du centre, la place de la Liberté est bordée d’arcades et de commerces ; tout près se trouvent un théâtre à l’italienne et l’église romane Saint-Désiré. La ville est aussi celle de naissance du compositeur Claude-Joseph Rouget de Lisle, auteur de La Marseillaise, dont la statue rappelle l’héritage culturel local. Une histoire plus récente se découvre à la Maison de La Vache qui Rit, musée consacré à la marque fromagère née ici. Le parc des Bains et son établissement thermal historique relient le centre aux premiers reliefs du Jura.",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’ancien nom Ledo Salinarius faisait référence aux sources salées qui ont marqué la ville.",
    "photoCredit": "Photo: Toutaitanous · CC BY-SA 3.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "La place de la Liberté et ses arcades historiques à Lons-le-Saunier"
  },
  "it": {
    "locale": "it_IT",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francia",
    "title": "Lons-le-Saunier – città del sale, delle terme e dei portici | Europe Explorer",
    "description": "Scopri i portici storici, le terme, Place de la Liberté e la storia di La Vache qui Rit.",
    "kicker": "Una città plasmata dal sale",
    "lead": "Lons-le-Saunier sorge ai piedi del Giura, dove l’acqua salata, il commercio e la tradizione termale hanno segnato la vita locale per secoli.",
    "support": "La mappa si apre nel centro storico; gli altri punti riflettono l’attuale copertura geografica di Europe Explorer.",
    "cta": "Esplora Lons-le-Saunier sulla mappa",
    "storyTitle": "Sale, terme e tradizioni locali",
    "story": "Lons-le-Saunier è il centro storico del territorio lédonien, dove il sale veniva estratto e lavorato già nell’antichità. Le sorgenti saline diedero alla città importanza economica e favorirono in seguito lo sviluppo delle terme. Nel cuore del centro si apre Place de la Liberté, circondata da portici e negozi; nelle vicinanze si trovano un teatro all’italiana e la chiesa romanica di Saint-Désiré. La città è anche il luogo natale del compositore Claude-Joseph Rouget de Lisle, autore della Marsigliese, ricordato da una statua. Una storia locale più recente è raccontata dalla Maison de La Vache qui Rit, museo dedicato al marchio di formaggio nato qui. Il Parc des Bains e il suo storico edificio termale collegano il centro ai primi rilievi del Giura.",
    "factLabel": "Lo sapevi?",
    "fact": "L’antico nome Ledo Salinarius richiamava le sorgenti saline che hanno segnato la città.",
    "photoCredit": "Photo: Toutaitanous · CC BY-SA 3.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "Place de la Liberté con i suoi portici storici a Lons-le-Saunier"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Bourgogne-Franche-Comté",
    "country": "Frankrijk",
    "title": "Lons-le-Saunier – zoutstad met thermale bronnen en arcaden | Europe Explorer",
    "description": "Ontdek de historische arcaden, thermale baden, Place de la Liberté en het verhaal van La Vache qui Rit.",
    "kicker": "Een stad gevormd door zout",
    "lead": "Lons-le-Saunier ligt aan de voet van de Jura, waar zout water, handel en kuurtraditie het stadsleven eeuwenlang hebben bepaald.",
    "support": "De kaart opent in het historische centrum; andere punten weerspiegelen de huidige geografische dekking van Europe Explorer.",
    "cta": "Ontdek Lons-le-Saunier op de kaart",
    "storyTitle": "Zout, bronnen en lokale tradities",
    "story": "Lons-le-Saunier is het historische centrum van het gebied Lédonie, waar al in de oudheid zout werd gewonnen en verwerkt. De zoute bronnen gaven de stad economische betekenis en stimuleerden later de ontwikkeling van het kuuroord. In het centrum ligt Place de la Liberté, omringd door arcaden en winkels; vlakbij staan een theater in Italiaanse stijl en de romaanse kerk Saint-Désiré. De stad is ook de geboorteplaats van componist Claude-Joseph Rouget de Lisle, auteur van La Marseillaise, die met een standbeeld wordt herdacht. Een recenter lokaal verhaal komt tot leven in Maison de La Vache qui Rit, een museum over het kaasmerk dat hier ontstond. Parc des Bains en het historische kuurgebouw verbinden het centrum met de eerste hellingen van de Jura.",
    "factLabel": "Wist je dat?",
    "fact": "De oude naam Ledo Salinarius verwees naar de zoute bronnen die de stad vormgaven.",
    "photoCredit": "Photo: Toutaitanous · CC BY-SA 3.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "Place de la Liberté met de historische arcaden in Lons-le-Saunier"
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
