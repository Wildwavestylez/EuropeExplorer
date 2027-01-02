import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/cahors'
const DESTINATION_ID='fr-cahors'
const CENTER={lat:'44.4471',lon:'1.4405',zoom:'16'}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO={"src":"https://upload.wikimedia.org/wikipedia/commons/e/e0/Cahors-Pont_Valentr%C3%A9-France.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Cahors-Pont_Valentr%C3%A9-France.jpg","author":"Jacquym","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":4608,"height":3456}
const REGION_PATH='/places/france/occitanie'
const COUNTRY_PATH='/places/france'
const ALIASES=['Cahors','Cadurques','Cahors, Lot','Cahors, Occitanie','Cahors, France']
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Occitanie",
    "country": "Francie",
    "title": "Cahors – kamenný most Valentré a středověké město nad Lotem | Europe Explorer",
    "description": "Poznejte Cahors: most Pont Valentré, katedrálu Saint-Étienne a příběh středověkých obchodníků z údolí Lotu.",
    "kicker": "Osm oblouků, tři věže a město v meandru Lotu",
    "lead": "Cahors leží v sevření širokého meandru řeky Lot. Nad hladinou se zvedá obranný most Valentré, zatímco v historickém jádru se potkává románská tradice s gotikou.",
    "support": "Mapa vás zavede k mostu Valentré, katedrále Saint-Étienne i do starých ulic mezi řekou a někdejšími městskými branami.",
    "cta": "Prozkoumat Cahors na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Most Valentré se stavěl po většinu 14. století a jeho stavba je spojena s legendou o ďáblovi.",
    "storyTitle": "Město, které chránila řeka i kamenné věže",
    "imageAlt": "Středověký most Pont Valentré s kamennými věžemi nad řekou Lot v Cahors",
    "story": "Cahors se rozkládá v hlubokém zákrutu řeky Lot, který chránil sídlo už od římských dob. Antická Divona Cadurcorum byla založena v 1. století a její pozůstatky připomínají, že tudy vedly důležité cesty jihozápadní Galie. Ve středověku město zbohatlo díky obchodníkům zvaným Caorsini, jejichž síť sahala daleko za hranice Francie. Jejich éru dodnes připomínají kupecké domy, úzké ulice a katedrála Saint-Étienne s dvojicí mohutných kopulí. Nejznámější obraz Cahors však tvoří most Valentré: osm oblouků a tři opevněné věže, jejichž stavba začala roku 1308. Legenda tvrdí, že stavitel uzavřel dohodu s ďáblem, aby dílo dokončil. Most se stal součástí poutních cest do Santiaga de Compostela zapsaných na seznamu UNESCO. Cahors tak spojuje římské kořeny, středověký obchod i živou paměť poutníků.",
    "back": "Zpět do Occitanie"
  },
  "de": {
    "locale": "de_DE",
    "region": "Occitanie",
    "country": "Frankreich",
    "title": "Cahors – die befestigte Pont Valentré und die Altstadt am Lot | Europe Explorer",
    "description": "Entdecken Sie Cahors mit der Pont Valentré, der Kathedrale Saint-Étienne und der Geschichte mittelalterlicher Händler.",
    "kicker": "Acht Bögen, drei Türme und eine Stadt in der Flussschleife",
    "lead": "Cahors liegt in einer weiten Schleife des Lot. Über dem Wasser erhebt sich die befestigte Pont Valentré, während in der Altstadt romanische und gotische Baukunst zusammentreffen.",
    "support": "Die Karte führt zur Pont Valentré, zur Kathedrale Saint-Étienne und durch die Gassen der historischen Halbinsel.",
    "cta": "Cahors auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Der Bau der Pont Valentré begann 1308 und zog sich über einen großen Teil des 14. Jahrhunderts hin.",
    "storyTitle": "Eine Stadt zwischen Fluss, Handel und Wehrturm",
    "imageAlt": "Die mittelalterliche Steinbrücke Pont Valentré mit ihren Türmen über dem Fluss Lot in Cahors",
    "story": "Cahors liegt in einer Schleife des Lot, die den Ort schon in römischer Zeit schützte. Divona Cadurcorum entstand im 1. Jahrhundert; ihre Reste erinnern an die Wege durch Südwestgallien. Im Mittelalter brachte Handel Wohlstand. Die Caorsini, Kaufleute aus Cahors, waren weit über Frankreich hinaus bekannt. Ihre Epoche klingt in alten Handelshäusern, engen Gassen und der Kathedrale Saint-Étienne nach, deren zwei große Kuppeln das Zentrum prägen. Das berühmteste Bauwerk ist die Pont Valentré: acht Bögen und drei befestigte Türme, deren Bau 1308 begann. Eine Legende erzählt, der Baumeister habe den Teufel um Hilfe gebeten und ihn später überlistet. Die Brücke gehört zu den Jakobswegen, die zum UNESCO-Welterbe zählen. Cahors verbindet römische Ursprünge, Handel und Pilgererinnerung.",
    "back": "Zurück nach Occitanie"
  },
  "en": {
    "locale": "en_GB",
    "region": "Occitanie",
    "country": "France",
    "title": "Cahors – the fortified Pont Valentré and the old town above the Lot | Europe Explorer",
    "description": "Explore Cahors through the Pont Valentré, Saint-Étienne Cathedral and the story of its medieval trading families.",
    "kicker": "Eight arches, three towers and a town in the Lot’s great bend",
    "lead": "Cahors sits inside a broad loop of the Lot. The fortified Valentré Bridge rises above the river, while Romanesque and Gothic architecture meet in the historic centre.",
    "support": "The map leads to Pont Valentré, Saint-Étienne Cathedral and the old lanes between the river and the former town gates.",
    "cta": "Explore Cahors on the map",
    "factLabel": "Did you know?",
    "fact": "Construction of Pont Valentré began in 1308 and continued through much of the 14th century.",
    "storyTitle": "A town shaped by river, trade and stone",
    "imageAlt": "The medieval Pont Valentré stone bridge and its fortified towers over the Lot in Cahors",
    "story": "Cahors sits in a loop of the Lot, a natural defence since Roman times. Divona Cadurcorum was founded in the first century; its remains recall routes across south-western Gaul. In the Middle Ages, trade brought wealth. The town’s merchants, the Caorsini, became known far beyond France. Their era remains visible in old trading houses, narrow lanes and Saint-Étienne Cathedral, whose two great domes dominate the centre. The best-known landmark is Pont Valentré: eight arches and three fortified towers, begun in 1308. Local legend says its builder sought the devil’s help before outwitting him. The bridge forms part of the French Routes of Santiago de Compostela, recognised by UNESCO. Cahors joins Roman roots, medieval commerce and the memory of pilgrims.",
    "back": "Back to Occitanie"
  },
  "es": {
    "locale": "es_ES",
    "region": "Occitanie",
    "country": "Francia",
    "title": "Cahors – el puente fortificado de Valentré y la ciudad vieja junto al Lot | Europe Explorer",
    "description": "Descubre Cahors a través del puente Valentré, la catedral de Saint-Étienne y el pasado de sus comerciantes medievales.",
    "kicker": "Ocho arcos, tres torres y una ciudad en el meandro del Lot",
    "lead": "Cahors se asienta dentro de una amplia curva del río Lot. Sobre el agua se alza el puente fortificado de Valentré y, en el centro histórico, conviven el románico y el gótico.",
    "support": "El mapa te guía al puente Valentré, a la catedral de Saint-Étienne y a las calles antiguas de la península histórica.",
    "cta": "Explorar Cahors en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "La construcción del puente Valentré comenzó en 1308 y continuó durante buena parte del siglo XIV.",
    "storyTitle": "Una ciudad entre el río, el comercio y la piedra",
    "imageAlt": "El puente medieval de piedra Pont Valentré con sus torres fortificadas sobre el río Lot en Cahors",
    "story": "Cahors ocupa un meandro del Lot, una defensa natural desde la época romana. Divona Cadurcorum nació en el siglo I y sus restos recuerdan las rutas del suroeste de la Galia. En la Edad Media, el comercio enriqueció la ciudad. Sus mercaderes, los Caorsini, alcanzaron fama fuera de Francia. Su época sigue presente en antiguas casas comerciales, calles estrechas y la catedral de Saint-Étienne, cuyas dos grandes cúpulas dominan el centro. El símbolo más famoso es el puente Valentré: ocho arcos y tres torres defensivas, cuya construcción empezó en 1308. Una leyenda cuenta que el maestro pidió ayuda al diablo y después logró burlarlo. El puente forma parte de los Caminos de Santiago en Francia, reconocidos por la UNESCO. Cahors une raíces romanas, comercio medieval y memoria peregrina.",
    "back": "Volver a Occitanie"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Occitanie",
    "country": "France",
    "title": "Cahors – le pont fortifié de Valentré et la vieille ville au bord du Lot | Europe Explorer",
    "description": "Découvrez Cahors avec le pont Valentré, la cathédrale Saint-Étienne et l’histoire de ses marchands médiévaux.",
    "kicker": "Huit arches, trois tours et une ville dans le méandre du Lot",
    "lead": "Cahors s’inscrit dans une large boucle du Lot. Le pont fortifié de Valentré se dresse au-dessus de l’eau, tandis que les héritages roman et gothique se rencontrent dans le centre ancien.",
    "support": "La carte vous conduit au pont Valentré, à la cathédrale Saint-Étienne et dans les ruelles de la presqu’île historique.",
    "cta": "Explorer Cahors sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "La construction du pont Valentré a commencé en 1308 et s’est poursuivie pendant une grande partie du XIVe siècle.",
    "storyTitle": "Une ville façonnée par la rivière, le commerce et la pierre",
    "imageAlt": "Le pont médiéval de Valentré et ses tours fortifiées au-dessus du Lot à Cahors",
    "story": "Cahors occupe un méandre du Lot, défense romaine. Divona Cadurcorum fut fondée au Ier siècle et ses vestiges rappellent les voies de la Gaule. Au Moyen Âge, le commerce lointain enrichit la ville. Les marchands cadurciens, les Caorsini, étaient connus au-delà de la France. Leur époque demeure visible dans les maisons de négoce, les ruelles et la cathédrale Saint-Étienne, dont deux coupoles dominent le centre ancien. Le monument le plus célèbre reste le pont Valentré : huit arches et trois tours fortifiées, commencé en 1308. Une légende raconte que son bâtisseur demanda l’aide du diable avant de le tromper. Le pont appartient aux chemins de Saint-Jacques, inscrits au patrimoine mondial de l’UNESCO. Cahors unit héritage romain, commerce et mémoire des pèlerins.",
    "back": "Retour en Occitanie"
  },
  "it": {
    "locale": "it_IT",
    "region": "Occitanie",
    "country": "Francia",
    "title": "Cahors – il ponte fortificato di Valentré e il centro storico sul Lot | Europe Explorer",
    "description": "Scopri Cahors attraverso il ponte Valentré, la cattedrale di Saint-Étienne e la storia dei mercanti medievali.",
    "kicker": "Otto arcate, tre torri e una città nella curva del Lot",
    "lead": "Cahors sorge all’interno di un’ampia ansa del Lot. Il ponte fortificato di Valentré domina il fiume, mentre nel centro storico si incontrano architetture romaniche e gotiche.",
    "support": "La mappa conduce al ponte Valentré, alla cattedrale di Saint-Étienne e ai vicoli della penisola storica.",
    "cta": "Esplora Cahors sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "La costruzione del ponte Valentré iniziò nel 1308 e proseguì per gran parte del XIV secolo.",
    "storyTitle": "Una città tra fiume, commerci e pietra",
    "imageAlt": "Il ponte medievale di pietra Pont Valentré con le sue torri fortificate sul fiume Lot a Cahors",
    "story": "Cahors sorge in un meandro del Lot, difesa naturale fin dall’epoca romana. Divona Cadurcorum fu fondata nel I secolo e i suoi resti ricordano le vie della Gallia sud-occidentale. Nel Medioevo il commercio portò ricchezza. I mercanti locali, i Caorsini, erano conosciuti ben oltre la Francia. La loro epoca vive nelle case commerciali, nei vicoli e nella cattedrale di Saint-Étienne, le cui due cupole dominano il centro. Il simbolo più celebre è il ponte Valentré: otto arcate e tre torri fortificate, la cui costruzione iniziò nel 1308. Una leggenda narra che il maestro chiese aiuto al diavolo, riuscendo poi a ingannarlo. Il ponte fa parte dei cammini francesi di Santiago, riconosciuti dall’UNESCO. Cahors unisce origini romane, commercio e memoria dei pellegrini.",
    "back": "Torna in Occitanie"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Occitanie",
    "country": "Frankrijk",
    "title": "Cahors – de versterkte Pont Valentré en de oude stad aan de Lot | Europe Explorer",
    "description": "Ontdek Cahors met de Pont Valentré, de kathedraal Saint-Étienne en het verhaal van middeleeuwse kooplieden.",
    "kicker": "Acht bogen, drie torens en een stad in de bocht van de Lot",
    "lead": "Cahors ligt in een brede lus van de Lot. De versterkte Valentrébrug rijst boven het water uit, terwijl romaanse en gotische bouwkunst samenkomen in het oude centrum.",
    "support": "De kaart brengt je naar de Pont Valentré, de kathedraal Saint-Étienne en de oude straten op het historische schiereiland.",
    "cta": "Ontdek Cahors op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "De bouw van de Pont Valentré begon in 1308 en duurde een groot deel van de veertiende eeuw.",
    "storyTitle": "Een stad gevormd door rivier, handel en steen",
    "imageAlt": "De middeleeuwse stenen Pont Valentré met haar versterkte torens boven de Lot in Cahors",
    "story": "Cahors ligt in een bocht van de Lot, een natuurlijke verdediging sinds de Romeinse tijd. Divona Cadurcorum werd in de eerste eeuw gesticht; de resten herinneren aan routes door Gallië. In de middeleeuwen bracht handel welvaart. De kooplieden van Cahors, de Caorsini, genoten faam ver buiten Frankrijk. Hun tijd klinkt door in oude handelshuizen, smalle straten en de kathedraal Saint-Étienne, waarvan de twee koepels boven het centrum uitsteken. Het bekendste bouwwerk is de Pont Valentré: acht bogen en drie verdedigingstorens, waarvan de bouw in 1308 begon. Volgens een legende riep de bouwmeester de hulp van de duivel in, om hem later te slim af te zijn. De brug maakt deel uit van pelgrimsroutes naar Santiago, erkend door UNESCO. Cahors verbindt Romeinse wortels, handel en pelgrimsherinnering.",
    "back": "Terug naar Occitanie"
  }
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const style="\n@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');\n:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}\n@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}\n@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n"


export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const cityName='Cahors';const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'image':PHOTO.src,'containedInPlace':{'@type':'AdministrativeArea','name':t.region+', '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':t.region,'addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}]};const breadcrumb='<div class="crumb"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> › <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> › '+esc(cityName)+'</div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} ↗</a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="license">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story"><article><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section><section>${discovery}</section></main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${REGION_PATH}">${esc(t.back)}</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
