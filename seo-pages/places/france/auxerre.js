import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/auxerre'
const DESTINATION_ID='fr-auxerre'
const CENTER={"lat":"47.7978","lon":"3.5729","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://commons.wikimedia.org/wiki/Special:FilePath/AUXERRE_Cath%C3%A9drale_Saint-Etienne.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:AUXERRE_Cath%C3%A9drale_Saint-Etienne.jpg","author":"Marie-Claude BASTIEN SAINT-VANNE","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":5092,"height":3395}
const REGION_PATH='/places/france/bourgogne-franche-comte'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Auxerre","Auxerre, France","Auxerre, Yonne","Auxerre, Bourgogne-Franche-Comté"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francie",
    "title": "Auxerre – gotická katedrála, opatství Saint-Germain a hodinová věž | Europe Explorer",
    "description": "Objevte katedrálu Saint-Étienne, karolinskou kryptu opatství Saint-Germain a astronomické hodiny v historickém centru.",
    "kicker": "Město s šestnácti stoletími dějin",
    "lead": "Auxerre vyrůstalo na řece Yonne a dodnes spojuje gotické památky, středověké uličky a vinařskou krajinu Burgundska.",
    "support": "Mapa se otevře v historickém centru; další body odpovídají aktuálnímu geografickému pokrytí Europe Exploreru.",
    "cta": "Prozkoumat Auxerre na mapě",
    "storyTitle": "Opatství, katedrála a městský čas",
    "story": "Antické Autessiodurum stálo na římské cestě a poloha na Yonne pomohla městu vyrůst v obchodní a církevní centrum. Opatství Saint-Germain založila podle tradice královna Chlotilda v 5. století; v 9. století zde působila významná klášterní škola karolinské renesance. Krypta uchovává mimořádně staré nástěnné malby. Katedrála Saint-Étienne patří k nejvýraznějším gotickým chrámům Burgundska a její románská krypta skrývá fresky z 11. století. Ve starém městě stojí také hodinová věž, která získala městské hodiny roku 1483; její dvě ručičky ukazují sluneční čas i fáze Měsíce. Hrázděné domy, nábřeží Yonne a blízké vinice Chablis dotvářejí charakter Auxerre.",
    "factLabel": "Věděli jste?",
    "fact": "Hodinový stroj věže Auxerre funguje od roku 1483 a zobrazuje sluneční čas i měsíční fáze.",
    "imageAlt": "Katedrála Saint-Étienne v historickém centru Auxerre",
    "photoCredit": "Photo: Marie-Claude BASTIEN SAINT-VANNE · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    }
  },
  "de": {
    "locale": "de_DE",
    "region": "Bourgogne-Franche-Comté",
    "country": "Frankreich",
    "title": "Auxerre – gotische Kathedrale, Abtei Saint-Germain und Uhrturm | Europe Explorer",
    "description": "Entdecken Sie Saint-Étienne, die karolingische Krypta der Abtei Saint-Germain und die astronomische Uhr der Altstadt.",
    "kicker": "Eine Stadt mit sechzehn Jahrhunderten Geschichte",
    "lead": "Auxerre entwickelte sich an der Yonne und verbindet gotische Baukunst, mittelalterliche Gassen und die Weinlandschaft Burgunds.",
    "support": "Die Karte öffnet sich in der historischen Innenstadt; weitere Punkte spiegeln die aktuelle geografische Abdeckung von Europe Explorer wider.",
    "cta": " Auxerre auf der Karte",
    "storyTitle": "Abtei, Kathedrale und die Zeit der Stadt",
    "story": "Das antike Autessiodurum lag an einer Römerstraße; die Lage an der Yonne machte Auxerre zu einem Handels- und Kirchenzentrum. Die Abtei Saint-Germain wurde der Überlieferung nach im 5. Jahrhundert von Königin Chlothilde gegründet. Im 9. Jahrhundert beherbergte sie eine bedeutende Klosterschule der karolingischen Renaissance. Ihre Krypta bewahrt außergewöhnlich alte Wandmalereien. Die Kathedrale Saint-Étienne zählt zu den bedeutendsten gotischen Kirchen Burgunds; in ihrer romanischen Krypta befinden sich Fresken aus dem 11. Jahrhundert. In der Altstadt steht außerdem der Uhrturm, der 1483 eine städtische Uhr erhielt. Seine zwei Zeiger zeigen Sonnenzeit und Mondphasen. Fachwerkhäuser, die Ufer der Yonne und die Weinberge von Chablis prägen das Stadtbild.",
    "factLabel": "Schon gewusst?",
    "fact": "Das Uhrwerk des Turms von Auxerre läuft seit 1483 und zeigt Sonnenzeit sowie Mondphasen.",
    "imageAlt": "Die Kathedrale Saint-Étienne in der Altstadt von Auxerre",
    "photoCredit": "Photo: Marie-Claude BASTIEN SAINT-VANNE · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    }
  },
  "en": {
    "locale": "en_GB",
    "region": "Bourgogne-Franche-Comté",
    "country": "France",
    "title": "Auxerre – Gothic cathedral, Saint-Germain Abbey and the clock tower | Europe Explorer",
    "description": "Discover Saint-Étienne Cathedral, the Carolingian crypt at Saint-Germain Abbey and the old town’s astronomical clock.",
    "kicker": "A town with sixteen centuries of history",
    "lead": "Auxerre grew beside the Yonne and brings together Gothic landmarks, medieval streets and Burgundy’s vineyards.",
    "support": "The map opens in the historic centre; nearby points reflect Europe Explorer’s current geographic coverage.",
    "cta": "Explore Auxerre on the map",
    "storyTitle": "Abbey, cathedral and the town’s clock",
    "story": "Roman Autessiodurum stood on an important road, while the Yonne helped Auxerre grow into a trading and ecclesiastical centre. According to tradition, Saint-Germain Abbey was founded by Queen Clotilde in the fifth century; by the ninth century it housed a notable school of the Carolingian Renaissance. Its crypt preserves exceptionally early wall paintings. Saint-Étienne Cathedral is one of Burgundy’s leading Gothic churches, and its Romanesque crypt contains eleventh-century frescoes. The old town is also marked by the Clock Tower, which received a municipal clock in 1483. Its two hands indicate solar time and the phases of the moon. Half-timbered houses, the Yonne riverfront and the nearby vineyards of Chablis complete the character of Auxerre.",
    "factLabel": "Did you know?",
    "fact": "The clock mechanism in Auxerre’s tower has operated since 1483 and indicates solar time and lunar phases.",
    "imageAlt": "Saint-Étienne Cathedral in the historic centre of Auxerre",
    "photoCredit": "Photo: Marie-Claude BASTIEN SAINT-VANNE · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    }
  },
  "es": {
    "locale": "es_ES",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francia",
    "title": "Auxerre – catedral gótica, abadía de Saint-Germain y torre del reloj | Europe Explorer",
    "description": "Descubre Saint-Étienne, la cripta carolingia de Saint-Germain y el reloj astronómico del casco antiguo.",
    "kicker": "Una ciudad con dieciséis siglos de historia",
    "lead": "Auxerre creció junto al Yonne y reúne monumentos góticos, calles medievales y viñedos de Borgoña.",
    "support": "El mapa se abre en el centro histórico; los demás puntos reflejan la cobertura geográfica actual de Europe Explorer.",
    "cta": "Explorar Auxerre en el mapa",
    "storyTitle": "Abadía, catedral y el tiempo de la ciudad",
    "story": "La antigua Autessiodurum se encontraba en una vía romana; su posición junto al Yonne ayudó a Auxerre a convertirse en centro comercial y religioso. Según la tradición, la abadía de Saint-Germain fue fundada en el siglo V por la reina Clotilde. En el siglo IX albergó una escuela monástica vinculada al Renacimiento carolingio y su cripta conserva pinturas murales muy antiguas. La catedral de Saint-Étienne es uno de los grandes templos góticos de Borgoña y su cripta románica guarda frescos del siglo XI. El casco antiguo también está marcado por la torre del reloj, que recibió un reloj municipal en 1483. Sus dos agujas indican la hora solar y las fases de la Luna. Las casas con entramado de madera, las orillas del Yonne y los viñedos de Chablis completan el carácter de Auxerre.",
    "factLabel": "¿Sabías que…?",
    "fact": "El mecanismo del reloj de Auxerre funciona desde 1483 e indica la hora solar y las fases lunares.",
    "imageAlt": "La catedral de Saint-Étienne en el centro histórico de Auxerre",
    "photoCredit": "Photo: Marie-Claude BASTIEN SAINT-VANNE · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    }
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bourgogne-Franche-Comté",
    "country": "France",
    "title": "Auxerre – cathédrale gothique, abbaye Saint-Germain et tour de l’Horloge | Europe Explorer",
    "description": "Découvrez la cathédrale Saint-Étienne, la crypte carolingienne de Saint-Germain et l’horloge astronomique du centre ancien.",
    "kicker": "Une ville de seize siècles d’histoire",
    "lead": "Auxerre s’est développée au bord de l’Yonne et réunit patrimoine gothique, ruelles médiévales et vignobles bourguignons.",
    "support": "La carte s’ouvre dans le centre historique ; les autres points reflètent la couverture géographique actuelle d’Europe Explorer.",
    "cta": "Explorer Auxerre sur la carte",
    "storyTitle": "Abbaye, cathédrale et horloge de la ville",
    "story": "L’antique Autessiodurum se trouvait sur une voie romaine ; sa position sur l’Yonne a fait d’Auxerre un centre commercial et religieux. Selon la tradition, l’abbaye Saint-Germain fut fondée au Ve siècle par la reine Clotilde. Au IXe siècle, elle abrita une école monastique renommée, liée à la Renaissance carolingienne. Sa crypte conserve des peintures murales très anciennes. La cathédrale Saint-Étienne est l’un des grands édifices gothiques de Bourgogne ; sa crypte romane renferme des fresques du XIe siècle. La vieille ville est également marquée par la tour de l’Horloge, dotée d’une horloge municipale en 1483. Ses deux aiguilles indiquent l’heure solaire et les phases de la Lune. Maisons à pans de bois, quais de l’Yonne et vignobles de Chablis complètent le paysage.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le mécanisme de l’horloge d’Auxerre fonctionne depuis 1483 et indique l’heure solaire ainsi que les phases lunaires.",
    "imageAlt": "La cathédrale Saint-Étienne dans le centre historique d’Auxerre",
    "photoCredit": "Photo: Marie-Claude BASTIEN SAINT-VANNE · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    }
  },
  "it": {
    "locale": "it_IT",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francia",
    "title": "Auxerre – cattedrale gotica, abbazia di Saint-Germain e torre dell’orologio | Europe Explorer",
    "description": "Scopri Saint-Étienne, la cripta carolingia dell’abbazia Saint-Germain e l’orologio astronomico del centro storico.",
    "kicker": "Una città con sedici secoli di storia",
    "lead": "Auxerre si è sviluppata lungo la Yonne e conserva architetture gotiche, vicoli medievali e vigneti borgognoni.",
    "support": "La mappa si apre nel centro storico; gli altri punti riflettono l’attuale copertura geografica di Europe Explorer.",
    "cta": "Esplora Auxerre sulla mappa",
    "storyTitle": "Abbazia, cattedrale e l’orologio della città",
    "story": "L’antica Autessiodurum sorgeva lungo una strada romana; la posizione sulla Yonne aiutò Auxerre a diventare un centro commerciale ed ecclesiastico. Secondo la tradizione, l’abbazia di Saint-Germain fu fondata nel V secolo dalla regina Clotilde. Nel IX secolo ospitò una celebre scuola monastica legata al Rinascimento carolingio. La cripta conserva pitture murali molto antiche. La cattedrale di Saint-Étienne è uno dei principali edifici gotici della Borgogna e la sua cripta romanica custodisce affreschi dell’XI secolo. Nel centro antico si trova anche la torre dell’orologio, dotata di un orologio cittadino nel 1483. Le sue lancette indicano l’ora solare e le fasi lunari. Case a graticcio, rive della Yonne e vigneti di Chablis completano il carattere della città.",
    "factLabel": "Lo sapevi?",
    "fact": "Il meccanismo dell’orologio di Auxerre è in funzione dal 1483 e indica l’ora solare e le fasi della Luna.",
    "imageAlt": "La cattedrale di Saint-Étienne nel centro storico di Auxerre",
    "photoCredit": "Photo: Marie-Claude BASTIEN SAINT-VANNE · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    }
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Bourgogne-Franche-Comté",
    "country": "Frankrijk",
    "title": "Auxerre – gotische kathedraal, abdij Saint-Germain en de klokkentoren | Europe Explorer",
    "description": "Ontdek Saint-Étienne, de Karolingische crypte van Saint-Germain en de astronomische klok in de oude stad.",
    "kicker": "Een stad met zestien eeuwen geschiedenis",
    "lead": "Auxerre groeide aan de Yonne en verenigt gotische monumenten, middeleeuwse straatjes en Bourgondische wijngaarden.",
    "support": "De kaart opent in het historische centrum; andere punten weerspiegelen de huidige geografische dekking van Europe Explorer.",
    "cta": "Ontdek Auxerre op de kaart",
    "storyTitle": "Abdij, kathedraal en de stadsklok",
    "story": "Het Romeinse Autessiodurum lag aan een belangrijke weg; de ligging aan de Yonne maakte Auxerre tot een handels- en kerkelijk centrum. Volgens de overlevering werd de abdij Saint-Germain in de vijfde eeuw gesticht door koningin Clotilde. In de negende eeuw huisvestte zij een kloosterschool uit de Karolingische renaissance. De crypte bewaart uitzonderlijk oude muurschilderingen. De kathedraal Saint-Étienne is een van de belangrijkste gotische kerken van Bourgondië; de romaanse crypte bevat fresco’s uit de elfde eeuw. In de oude stad staat ook de klokkentoren, die in 1483 een stadsuurwerk kreeg. De wijzers tonen zonnetijd en maanfasen. Vakwerkhuizen, de kades van de Yonne en de wijngaarden van Chablis geven Auxerre zijn karakter.",
    "factLabel": "Wist je dat?",
    "fact": "Het uurwerk van de toren in Auxerre werkt sinds 1483 en toont zonnetijd en maanfasen.",
    "imageAlt": "De kathedraal Saint-Étienne in het historische centrum van Auxerre",
    "photoCredit": "Photo: Marie-Claude BASTIEN SAINT-VANNE · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    }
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
