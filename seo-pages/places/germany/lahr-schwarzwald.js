import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/lahr-schwarzwald'
const DESTINATION_ID='de-lahr-schwarzwald'
const CENTER={lat:'48.3379',lon:'7.8716',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Storchenturm_Lahr.jpg?width=1800","filePage":"https://commons.wikimedia.org/wiki/File:Storchenturm_Lahr.jpg","author":"Bigbratze","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"}
const REGION_PATH='/places/germany/baden-wuerttemberg'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bádensko-Württembersko",
    "country": "Německo",
    "title": "Lahr/Schwarzwald – středověká věž, kupecké město a Chrysanthema | Europe Explorer",
    "description": "Objevte Lahr na úpatí Černého lesa: Storchenturm, historické kupecké centrum, průmyslové dědictví a květinový festival Chrysanthema.",
    "kicker": "Bádensko-Württembersko · historické město na okraji Černého lesa",
    "lead": "Lahr vyrostl kolem středověkého hradu Geroldsecků a později se stal obchodním i průmyslovým centrem Ortenau. Jeho staré město, věž Storchenturm a květinová Chrysanthema spojují dějiny s živou kulturou.",
    "support": "Na mapě Europe Exploreru prozkoumejte Storchenturm, historické centrum, městský park i další místa Ortenau.",
    "cta": "Objevit Lahr na mapě",
    "storyTitle": "Od hradu Geroldsecků k městu obchodu a květin",
    "story": "Lahr začal kolem roku 1218/20, kdy Geroldseckové postavili hrad v ústí údolí Schutter. Pod jeho ochranou vznikla osada, která roku 1278 získala městská práva. Z původní pevnosti zůstal Storchenturm, dnes symbol města, s mohutným kvádrovým zdivem a stopami středověkých kameníků. Lahr ležel na obchodní cestě z Rýnské nížiny do údolí Schutter a v 18. století se stal významným obchodním centrem Horního Rýna. Kaiserstraße a Urteilsplatz dodnes připomínají tuto dobu měšťanskými a kupeckými domy. V 19. století se obchod proměnil v průmysl: tabák, kartonáž a později elektrotechnika, kovovýroba i strojírenství formovaly město. Dnešní radnice sídlí v někdejší průmyslové budově s fasádou Friedricha Weinbrennera. Lahr si zachoval i kulturní tvář: Stadtpark, městské muzeum a podzimní Chrysanthema, festival květin a kultury, dávají historickému městu současný a otevřený charakter.",
    "factLabel": "Věděli jste?",
    "fact": "Storchenturm je jedinou zachovanou částí bývalé hluboké pevnosti Geroldsecků; Lahr získal městská práva roku 1278.",
    "imageAlt": "Storchenturm, dochovaná středověká věž hradu Geroldsecků v historickém centru Lahru",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "region": "Baden-Württemberg",
    "country": "Deutschland",
    "title": "Lahr/Schwarzwald – mittelalterlicher Storchenturm, Handelsstadt und Chrysanthema | Europe Explorer",
    "description": "Entdecke Lahr am Schwarzwaldrand: den Storchenturm, die historische Handelsstadt, ihr Industrieerbe und das Blumenfestival Chrysanthema.",
    "kicker": "Baden-Württemberg · historische Stadt am Rand des Schwarzwalds",
    "lead": "Lahr entstand rund um eine mittelalterliche Burg der Geroldsecker und wurde später Handels- und Industriestadt der Ortenau. Altstadt, Storchenturm und Chrysanthema verbinden Geschichte mit lebendiger Kultur.",
    "support": "Entdecke auf der Europe-Explorer-Karte den Storchenturm, die Altstadt, den Stadtpark und weitere Orte der Ortenau.",
    "cta": "Lahr auf der Karte entdecken",
    "storyTitle": "Von der Geroldsecker Burg zur Handelsstadt und Blumenmetropole",
    "story": "Lahrs Geschichte begann um 1218/20, als die Geroldsecker am Ausgang des Schuttertals eine Tiefburg errichteten. In ihrem Schutz entstand eine Siedlung, die 1278 Stadtrecht erhielt. Vom einstigen Kastell ist der Storchenturm geblieben; heute gilt er als Wahrzeichen und zeigt mit seinem mächtigen Quadermauerwerk Spuren mittelalterlicher Steinmetze. Lahr lag an einer Handelsroute von der Rheinebene ins Schuttertal und entwickelte sich im 18. Jahrhundert zu einer bedeutenden Handelsstadt am Oberrhein. Kaiserstraße und Urteilsplatz erinnern mit Bürger- und Handelshäusern an diese Blütezeit. Im 19. Jahrhundert wandelte sich der Handel zur Industrie: Tabak, Kartonagen und später Elektro-, Metall- und Maschinenbau prägten die Stadt. Das heutige Rathaus befindet sich in einem früheren Industriebau mit einer Fassade von Friedrich Weinbrenner. Zugleich blieb Lahr kulturell lebendig. Der Stadtpark, das Stadtmuseum und die Chrysanthema, ein herbstliches Blumen- und Kulturfestival, geben der historischen Stadt einen modernen, offenen Charakter.",
    "factLabel": "Schon gewusst?",
    "fact": "Der Storchenturm ist der erhaltene Rest der Geroldsecker Tiefburg. Lahr erhielt 1278 Stadtrecht.",
    "imageAlt": "Storchenturm, erhaltene mittelalterliche Burganlage der Geroldsecker in Lahrs Altstadt",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_GB",
    "region": "Baden-Württemberg",
    "country": "Germany",
    "title": "Lahr/Schwarzwald – medieval tower, trading town and Chrysanthema | Europe Explorer",
    "description": "Explore Lahr on the edge of the Black Forest: Storchenturm, its historic trading centre, industrial heritage and the Chrysanthema flower festival.",
    "kicker": "Baden-Württemberg · historic town at the edge of the Black Forest",
    "lead": "Lahr grew around a medieval Geroldseck castle before becoming a trading and industrial centre in Ortenau. Its old town, Storchenturm and Chrysanthema bring together history and a lively cultural scene.",
    "support": "Explore Storchenturm, the historic centre, Stadtpark and other Ortenau places on the Europe Explorer map.",
    "cta": "Discover Lahr on the map",
    "storyTitle": "From a Geroldseck fortress to trade and flower culture",
    "story": "Lahr’s story began around 1218–20, when the Geroldseck family built a lowland castle at the mouth of the Schutter valley. A settlement grew under its protection and received town rights in 1278. The Storchenturm survives from the former fortified complex; now the town’s landmark, its massive stonework still bears traces of medieval masons. Lahr developed along a trading route from the Rhine plain into the Schutter valley and became an important Upper Rhine market town in the eighteenth century. Kaiserstraße and Urteilsplatz retain merchant and burgher houses from this prosperous era. In the nineteenth century, trade gave way to industry: tobacco, cardboard packaging and later electrical, metal and machinery businesses shaped the town. The present town hall occupies a former industrial building with a façade by Friedrich Weinbrenner. Yet Lahr has kept a strong cultural identity. Its Stadtpark, municipal museum and Chrysanthema, an autumn flower and culture festival, give the old town a contemporary and welcoming spirit.",
    "factLabel": "Did you know?",
    "fact": "Storchenturm is the surviving part of the former Geroldseck fortress; Lahr received town rights in 1278.",
    "imageAlt": "Storchenturm, the surviving medieval Geroldseck castle tower in historic Lahr",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "region": "Baden-Wurtemberg",
    "country": "Alemania",
    "title": "Lahr/Schwarzwald – torre medieval, ciudad comercial y Chrysanthema | Europe Explorer",
    "description": "Descubre Lahr, junto a la Selva Negra: la torre Storchenturm, el centro histórico comercial, su legado industrial y el festival floral Chrysanthema.",
    "kicker": "Baden-Wurtemberg · ciudad histórica al borde de la Selva Negra",
    "lead": "Lahr creció junto a un castillo medieval de los Geroldseck y más tarde se convirtió en centro comercial e industrial de Ortenau. El casco antiguo, Storchenturm y Chrysanthema unen historia y cultura viva.",
    "support": "Explora en el mapa de Europe Explorer Storchenturm, el centro histórico, el parque municipal y otros lugares de Ortenau.",
    "cta": "Descubrir Lahr en el mapa",
    "storyTitle": "De la fortaleza de los Geroldseck a la ciudad del comercio y las flores",
    "story": "La historia de Lahr comenzó hacia 1218–1220, cuando los Geroldseck construyeron una fortaleza en la salida del valle del Schutter. Bajo su protección surgió un asentamiento que obtuvo derechos de ciudad en 1278. De aquella fortaleza se conserva Storchenturm, hoy símbolo local, con su potente mampostería y las huellas de los canteros medievales. Lahr se desarrolló en una ruta comercial que unía la llanura del Rin con el valle del Schutter y en el siglo XVIII se convirtió en una importante ciudad mercantil del Alto Rin. Kaiserstraße y Urteilsplatz conservan casas de comerciantes y burgueses de aquella época próspera. En el siglo XIX el comercio dio paso a la industria: tabaco, envases de cartón y luego sectores eléctrico, metalúrgico y mecánico transformaron la ciudad. El ayuntamiento actual ocupa un antiguo edificio industrial con fachada de Friedrich Weinbrenner. Lahr mantiene además una identidad cultural viva: el parque municipal, el museo y Chrysanthema, festival otoñal de flores y cultura, aportan un carácter contemporáneo y acogedor.",
    "factLabel": "¿Sabías que…?",
    "fact": "Storchenturm es el resto conservado de la antigua fortaleza de los Geroldseck. Lahr obtuvo derechos de ciudad en 1278.",
    "imageAlt": "Storchenturm, torre medieval conservada del castillo de los Geroldseck en el centro histórico de Lahr",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bade-Wurtemberg",
    "country": "Allemagne",
    "title": "Lahr/Schwarzwald – tour médiévale, ville marchande et Chrysanthema | Europe Explorer",
    "description": "Découvrez Lahr aux portes de la Forêt-Noire : Storchenturm, centre historique marchand, héritage industriel et festival floral Chrysanthema.",
    "kicker": "Bade-Wurtemberg · ville historique au bord de la Forêt-Noire",
    "lead": "Lahr s’est développée autour d’un château médiéval des Geroldseck avant de devenir un centre commercial et industriel de l’Ortenau. Vieille ville, Storchenturm et Chrysanthema mêlent histoire et culture vivante.",
    "support": "Explorez sur la carte Europe Explorer Storchenturm, le centre historique, le parc municipal et d’autres lieux de l’Ortenau.",
    "cta": "Découvrir Lahr sur la carte",
    "storyTitle": "Du château des Geroldseck à la ville du commerce et des fleurs",
    "story": "L’histoire de Lahr commence vers 1218–1220, lorsque les Geroldseck bâtissent un château fort dans la vallée de la Schutter. Un village se développe à l’abri de ses murs et obtient les droits de ville en 1278. Le Storchenturm est le vestige de cette ancienne forteresse ; devenu emblème de Lahr, son puissant appareil de pierre porte encore les marques des tailleurs médiévaux. Située sur une route commerciale reliant la plaine du Rhin à la vallée de la Schutter, Lahr devient au XVIIIe siècle une importante ville marchande du Rhin supérieur. Kaiserstraße et Urteilsplatz conservent des maisons de négociants et de bourgeois de cette période prospère. Au XIXe siècle, le commerce cède la place à l’industrie : tabac, emballages en carton puis secteurs électrique, métallurgique et mécanique façonnent la ville. L’hôtel de ville actuel occupe un ancien bâtiment industriel doté d’une façade de Friedrich Weinbrenner. Lahr garde une vie culturelle intense : parc historique, musée municipal et Chrysanthema, festival automnal des fleurs et de la culture, donnent à la ville un visage contemporain et accueillant.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le Storchenturm est le vestige de l’ancienne forteresse des Geroldseck. Lahr obtint ses droits de ville en 1278.",
    "imageAlt": "Storchenturm, tour médiévale conservée du château des Geroldseck dans le centre historique de Lahr",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "region": "Baden-Württemberg",
    "country": "Germania",
    "title": "Lahr/Schwarzwald – torre medievale, città commerciale e Chrysanthema | Europe Explorer",
    "description": "Scopri Lahr ai margini della Foresta Nera: Storchenturm, centro storico commerciale, eredità industriale e festival floreale Chrysanthema.",
    "kicker": "Baden-Württemberg · città storica ai margini della Foresta Nera",
    "lead": "Lahr nacque attorno a un castello medievale dei Geroldseck e divenne poi un centro commerciale e industriale dell’Ortenau. Centro storico, Storchenturm e Chrysanthema intrecciano storia e cultura viva.",
    "support": "Esplora sulla mappa Europe Explorer Storchenturm, il centro storico, il parco cittadino e altri luoghi dell’Ortenau.",
    "cta": "Scopri Lahr sulla mappa",
    "storyTitle": "Dal castello dei Geroldseck alla città del commercio e dei fiori",
    "story": "La storia di Lahr iniziò intorno al 1218–1220, quando i Geroldseck costruirono una fortezza all’imbocco della valle dello Schutter. Sotto la sua protezione crebbe un insediamento che ottenne i diritti di città nel 1278. Della fortificazione originaria resta lo Storchenturm, oggi simbolo cittadino, con la sua possente muratura e i segni degli scalpellini medievali. Lahr si sviluppò lungo una via commerciale dalla pianura del Reno alla valle dello Schutter e nel XVIII secolo divenne un importante centro mercantile dell’Alto Reno. Kaiserstraße e Urteilsplatz conservano case di mercanti e cittadini di quell’epoca prospera. Nel XIX secolo il commercio lasciò spazio all’industria: tabacco, imballaggi in cartone e poi attività elettriche, metallurgiche e meccaniche cambiarono la città. L’attuale municipio occupa un ex edificio industriale con facciata di Friedrich Weinbrenner. Lahr mantiene però una vivace identità culturale: parco storico, museo cittadino e Chrysanthema, festival autunnale di fiori e cultura, rendono la città accogliente e contemporanea.",
    "factLabel": "Lo sapevi?",
    "fact": "Lo Storchenturm è ciò che resta dell’antica fortezza dei Geroldseck. Lahr ottenne i diritti di città nel 1278.",
    "imageAlt": "Storchenturm, torre medievale superstite del castello dei Geroldseck nel centro storico di Lahr",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Baden-Württemberg",
    "country": "Duitsland",
    "title": "Lahr/Schwarzwald – middeleeuwse toren, handelsstad en Chrysanthema | Europe Explorer",
    "description": "Ontdek Lahr aan de rand van het Zwarte Woud: Storchenturm, het historische handelscentrum, industrieel erfgoed en bloemenfestival Chrysanthema.",
    "kicker": "Baden-Württemberg · historische stad aan de rand van het Zwarte Woud",
    "lead": "Lahr groeide rond een middeleeuwse burcht van de Geroldseckers en werd later een handels- en industriestad in Ortenau. De oude binnenstad, Storchenturm en Chrysanthema verbinden geschiedenis met levendige cultuur.",
    "support": "Verken Storchenturm, het historische centrum, het stadspark en andere plekken in Ortenau op de Europe Explorer-kaart.",
    "cta": "Ontdek Lahr op de kaart",
    "storyTitle": "Van Geroldseck-burcht tot handelsstad en bloemenfestival",
    "story": "De geschiedenis van Lahr begon rond 1218–1220, toen de Geroldseckers een burcht bouwden bij de uitgang van het Schutterdal. Onder bescherming van de burcht groeide een nederzetting die in 1278 stadsrechten kreeg. De Storchenturm is het overblijfsel van het voormalige versterkte complex en geldt nu als het herkenningsteken van de stad; het zware metselwerk toont nog sporen van middeleeuwse steenhouwers. Lahr ontwikkelde zich langs een handelsroute van de Rijnvlakte naar het Schutterdal en werd in de achttiende eeuw een belangrijke handelsstad aan de Boven-Rijn. Kaiserstraße en Urteilsplatz bewaren koopmans- en burgerhuizen uit die bloeiperiode. In de negentiende eeuw maakte handel plaats voor industrie: tabak, kartonnen verpakkingen en later elektrische, metaal- en machinebedrijven vormden de stad. Het huidige stadhuis is gevestigd in een voormalig industrieel gebouw met een gevel van Friedrich Weinbrenner. Toch bleef Lahr cultureel levendig. Het historische Stadtpark, stadsmuseum en Chrysanthema, een herfstfestival van bloemen en cultuur, geven de stad een eigentijdse en gastvrije uitstraling.",
    "factLabel": "Wist je dat?",
    "fact": "Storchenturm is het overgebleven deel van de oude Geroldseck-burcht. Lahr kreeg in 1278 stadsrechten.",
    "imageAlt": "Storchenturm, de bewaard gebleven middeleeuwse kasteeltoren van de Geroldseckers in het historische centrum van Lahr",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Lahr/Schwarzwald','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'Baden-Württemberg, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Lahr/Schwarzwald','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Lahr/Schwarzwald</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Lahr/Schwarzwald</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="2848" height="2000" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
