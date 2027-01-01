import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/delle'
const DESTINATION_ID='fr-delle'
const CENTER={"lat":"47.5062","lon":"6.9984","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Delle_-_Place_Raymond_Formi_%26_%C3%89glise_Saint-L%C3%A9ger.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Delle_-_Place_Raymond_Formi_%26_%C3%89glise_Saint-L%C3%A9ger.jpg","author":"JoachimKohler-HB","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":4000,"height":3500}
const REGION_PATH='/places/france/bourgogne-franche-comte'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Delle","Delle, France","Delle, Territoire de Belfort","Delle, Bourgogne-Franche-Comté"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francie",
    "title": "Delle – středověké hradby a město na švýcarské hranici | Europe Explorer",
    "description": "Objevte kostel Saint-Léger, dům Cariatides, zbytky hradeb a náměstí Raymond-Forni u řeky Allaine.",
    "kicker": "Město mezi Francií a Švýcarskem",
    "lead": "Delle leží na řece Allaine u švýcarské hranice; jeho staré centrum si uchovalo stopy opevněného města i přeshraniční vazby.",
    "support": "Mapa se otevře v historickém centru; další body odpovídají aktuálnímu geografickému pokrytí Europe Exploreru.",
    "cta": "Prozkoumat Delle na mapě",
    "storyTitle": "Stopy opevněného pohraničního města",
    "story": "Delle se rozvíjelo v údolí Allaine poblíž soutoku s potokem Batte a jeho poloha na cestách mezi Alsaskem, Burgundskem a Švýcarskem mu dávala význam už v římské době. Ve středověku patřilo k majetku opatství Murbach; po roce 1231 se zde rozvíjelo opevněné sídlo s hradem, hradbami, věžemi a příkopem. Část středověkého půdorysu je dodnes čitelná v husté zástavbě starého města a ve zbytcích opevnění. Mezi památky patří kostel Saint-Léger, dům Cariatides s bohatě zdobenou fasádou, Maison des Remparts a stará radnice v domě Feltin. Delle se v roce 1636 stalo součástí Francie a dnes je druhým největším městem Territoire de Belfort. Poloha u švýcarského kantonu Jura podporuje každodenní přeshraniční pohyb.",
    "factLabel": "Věděli jste?",
    "fact": "Delle bylo opevněným městem už ve 13. století; část středověkého opevnění je stále patrná.",
    "imageAlt": "Náměstí Raymond-Forni a kostel Saint-Léger v Delle",
    "photoCredit": "Photo: JoachimKohler-HB · CC BY-SA 4.0",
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
    "title": "Delle – mittelalterliche Mauern und eine Stadt an der Schweizer Grenze | Europe Explorer",
    "description": "Entdecken Sie die Kirche Saint-Léger, das Haus der Karyatiden, Reste der Stadtmauer und die Place Raymond-Forni.",
    "kicker": "Eine Stadt zwischen Frankreich und der Schweiz",
    "lead": "Delle liegt an der Allaine nahe der Schweizer Grenze; die Altstadt bewahrt Spuren einer befestigten Stadt und grenzüberschreitende Verbindungen.",
    "support": "Die Karte öffnet sich in der historischen Innenstadt; weitere Punkte spiegeln die aktuelle geografische Abdeckung von Europe Explorer wider.",
    "cta": " Delle auf der Karte",
    "storyTitle": "Spuren einer befestigten Grenzstadt",
    "story": "Delle entwickelte sich im Tal der Allaine nahe der Mündung des Baches Batte. Seine Lage an den Wegen zwischen Elsass, Burgund und der Schweiz war bereits in römischer Zeit wichtig. Im Mittelalter gehörte der Ort zur Abtei Murbach; nach 1231 entstand hier eine befestigte Herrschaft mit Burg, Mauern, Türmen und Graben. Teile des mittelalterlichen Grundrisses sind noch heute in der Altstadt und in Resten der Befestigung erkennbar. Zu den markanten Bauwerken zählen die Kirche Saint-Léger, das verzierte Haus der Karyatiden, die Maison des Remparts und das alte Rathaus im Haus Feltin. 1636 kam Delle zu Frankreich; heute ist es die zweitgrößte Stadt des Territoire de Belfort. Die Nähe zum Schweizer Kanton Jura prägt den Alltag mit grenzüberschreitendem Verkehr.",
    "factLabel": "Schon gewusst?",
    "fact": "Delle war bereits im 13. Jahrhundert befestigt; Teile der mittelalterlichen Mauern sind sichtbar.",
    "imageAlt": "Die Place Raymond-Forni und die Kirche Saint-Léger in Delle",
    "photoCredit": "Photo: JoachimKohler-HB · CC BY-SA 4.0",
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
    "title": "Delle – medieval walls and a town on the Swiss border | Europe Explorer",
    "description": "Discover Saint-Léger Church, the House of Caryatids, remnants of the ramparts and Place Raymond-Forni beside the Allaine.",
    "kicker": "A town between France and Switzerland",
    "lead": "Delle stands on the Allaine near the Swiss border; its old centre preserves traces of a fortified town and a strong cross-border identity.",
    "support": "The map opens in the historic centre; nearby points reflect Europe Explorer’s current geographic coverage.",
    "cta": "Explore Delle on the map",
    "storyTitle": "Traces of a fortified border town",
    "story": "Delle grew in the Allaine valley near the meeting point with the Batte stream. Its position on routes between Alsace, Burgundy and Switzerland gave it importance as early as Roman times. In the Middle Ages it belonged to Murbach Abbey; after 1231 it developed as a fortified lordship with a castle, walls, towers and a moat. Parts of the medieval layout can still be read in the old-town streets and surviving fragments of the defences. Landmarks include Saint-Léger Church, the decorated House of Caryatids, the Maison des Remparts and the former town hall in the Maison Feltin. Delle became part of France in 1636 and is now the second-largest town in the Territoire de Belfort. Its location beside the Swiss canton of Jura supports everyday cross-border movement.",
    "factLabel": "Did you know?",
    "fact": "Delle was fortified by the thirteenth century, and parts of its medieval walls remain visible.",
    "imageAlt": "Place Raymond-Forni and Saint-Léger Church in Delle",
    "photoCredit": "Photo: JoachimKohler-HB · CC BY-SA 4.0",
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
    "title": "Delle – murallas medievales y ciudad junto a la frontera suiza | Europe Explorer",
    "description": "Descubre la iglesia de Saint-Léger, la Casa de las Cariátides, las murallas y la Place Raymond-Forni junto al Allaine.",
    "kicker": "Una ciudad entre Francia y Suiza",
    "lead": "Delle se encuentra junto al río Allaine, cerca de la frontera suiza; su casco antiguo conserva huellas de una ciudad fortificada.",
    "support": "El mapa se abre en el centro histórico; los demás puntos reflejan la cobertura geográfica actual de Europe Explorer.",
    "cta": "Explorar Delle en el mapa",
    "storyTitle": "Huellas de una ciudad fronteriza fortificada",
    "story": "Delle creció en el valle del Allaine, cerca de la confluencia con el arroyo Batte. Su posición en las rutas entre Alsacia, Borgoña y Suiza ya era importante en época romana. En la Edad Media perteneció a la abadía de Murbach; después de 1231 se desarrolló como señorío fortificado con castillo, murallas, torres y foso. Parte del trazado medieval todavía se reconoce en el casco antiguo y en los restos de las defensas. Entre sus edificios destacados están la iglesia de Saint-Léger, la Casa de las Cariátides, la Maison des Remparts y el antiguo ayuntamiento de la Maison Feltin. Delle pasó a Francia en 1636 y hoy es la segunda ciudad del Territorio de Belfort. Su proximidad al cantón suizo del Jura favorece la vida transfronteriza.",
    "factLabel": "¿Sabías que…?",
    "fact": "Delle ya estaba fortificada en el siglo XIII; todavía se conservan partes de las murallas.",
    "imageAlt": "La Place Raymond-Forni y la iglesia de Saint-Léger en Delle",
    "photoCredit": "Photo: JoachimKohler-HB · CC BY-SA 4.0",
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
    "title": "Delle – remparts médiévaux et ville à la frontière suisse | Europe Explorer",
    "description": "Découvrez l’église Saint-Léger, la Maison des Cariatides, les vestiges des remparts et la place Raymond-Forni.",
    "kicker": "Une ville entre la France et la Suisse",
    "lead": "Delle se situe sur l’Allaine, près de la frontière suisse ; son centre ancien conserve les traces d’une ville fortifiée.",
    "support": "La carte s’ouvre dans le centre historique ; les autres points reflètent la couverture géographique actuelle d’Europe Explorer.",
    "cta": "Explorer Delle sur la carte",
    "storyTitle": "Les traces d’une ville fortifiée de frontière",
    "story": "Delle s’est développée dans la vallée de l’Allaine, près de la confluence avec le ruisseau de la Batte. Sa position sur les routes reliant l’Alsace, la Bourgogne et la Suisse lui donne une importance dès l’époque romaine. Au Moyen Âge, la ville dépend de l’abbaye de Murbach ; après 1231, elle devient une seigneurie fortifiée avec château, remparts, tours et fossés. Une partie du plan médiéval reste lisible dans le vieux bourg et dans les vestiges des fortifications. Parmi les édifices remarquables figurent l’église Saint-Léger, la Maison des Cariatides, la Maison des Remparts et l’ancienne mairie de la maison Feltin. Delle devient française en 1636 et est aujourd’hui la deuxième ville du Territoire de Belfort. La proximité du canton suisse du Jura favorise les échanges quotidiens.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Delle est fortifiée dès le XIIIe siècle ; des éléments des remparts médiévaux restent visibles.",
    "imageAlt": "La place Raymond-Forni et l’église Saint-Léger à Delle",
    "photoCredit": "Photo: JoachimKohler-HB · CC BY-SA 4.0",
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
    "title": "Delle – mura medievali e città al confine svizzero | Europe Explorer",
    "description": "Scopri la chiesa di Saint-Léger, la Maison des Cariatides, i resti delle mura e Place Raymond-Forni.",
    "kicker": "Una città tra Francia e Svizzera",
    "lead": "Delle sorge sull’Allaine, vicino al confine svizzero; il centro storico conserva tracce della città fortificata.",
    "support": "La mappa si apre nel centro storico; gli altri punti riflettono l’attuale copertura geografica di Europe Explorer.",
    "cta": "Esplora Delle sulla mappa",
    "storyTitle": "Le tracce di una città fortificata di confine",
    "story": "Delle si sviluppò nella valle dell’Allaine, vicino alla confluenza con il torrente Batte. La sua posizione sulle vie tra Alsazia, Borgogna e Svizzera era importante già in epoca romana. Nel Medioevo appartenne all’abbazia di Murbach; dopo il 1231 si sviluppò come signoria fortificata con castello, mura, torri e fossato. Parte dell’impianto medievale è ancora leggibile nelle strade del centro antico e nei resti delle difese. Tra gli edifici notevoli figurano la chiesa di Saint-Léger, la Maison des Cariatides, la Maison des Remparts e l’antico municipio nella Maison Feltin. Delle divenne francese nel 1636 ed è oggi la seconda città del Territoire de Belfort. La vicinanza al cantone svizzero del Giura favorisce gli spostamenti transfrontalieri.",
    "factLabel": "Lo sapevi?",
    "fact": "Delle era fortificata già nel XIII secolo; restano visibili parti delle mura medievali.",
    "imageAlt": "Place Raymond-Forni e la chiesa di Saint-Léger a Delle",
    "photoCredit": "Photo: JoachimKohler-HB · CC BY-SA 4.0",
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
    "title": "Delle – middeleeuwse stadsmuren en een stad aan de Zwitserse grens | Europe Explorer",
    "description": "Ontdek de kerk Saint-Léger, het Huis van de Kariatiden, resten van de stadsmuren en Place Raymond-Forni.",
    "kicker": "Een stad tussen Frankrijk en Zwitserland",
    "lead": "Delle ligt aan de Allaine bij de Zwitserse grens; het oude centrum bewaart sporen van een vestingstad en een grensidentiteit.",
    "support": "De kaart opent in het historische centrum; andere punten weerspiegelen de huidige geografische dekking van Europe Explorer.",
    "cta": "Ontdek Delle op de kaart",
    "storyTitle": "Sporen van een versterkte grensstad",
    "story": "Delle groeide in het dal van de Allaine, vlak bij de samenvloeiing met het beekje Batte. De ligging aan routes tussen de Elzas, Bourgondië en Zwitserland was al in de Romeinse tijd belangrijk. In de middeleeuwen hoorde de plaats bij de abdij van Murbach; na 1231 ontwikkelde zij zich als versterkte heerlijkheid met kasteel, muren, torens en gracht. Delen van het middeleeuwse stratenplan zijn nog te herkennen in de oude kern en de overblijfselen van de verdedigingswerken. Opvallende gebouwen zijn de kerk Saint-Léger, het Huis van de Kariatiden, de Maison des Remparts en het voormalige stadhuis in het Maison Feltin. Delle werd in 1636 Frans en is tegenwoordig de tweede stad van het Territoire de Belfort. De nabijheid van het Zwitserse kanton Jura zorgt voor grensverkeer.",
    "factLabel": "Wist je dat?",
    "fact": "Delle was al in de dertiende eeuw versterkt; delen van de middeleeuwse muren zijn nog zichtbaar.",
    "imageAlt": "Place Raymond-Forni en de kerk Saint-Léger in Delle",
    "photoCredit": "Photo: JoachimKohler-HB · CC BY-SA 4.0",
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
