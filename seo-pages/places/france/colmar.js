import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/colmar'
const DESTINATION_ID='fr-colmar'
const CENTER={"lat":"48.0794","lon":"7.3585","zoom":"15"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Colmar_%28France%29_4.3.2025_1.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Colmar_(France)_4.3.2025_1.jpg","author":"Karlheinz Klingbeil","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0/","width":8256,"height":5504}
const REGION_PATH='/places/france/grand-est'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Colmar","Colmar, France","Colmar, Haut-Rhin","Colmar, Grand Est"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Grand Est",
    "country": "Francie",
    "title": "Colmar – alsaské hrázděné domy a město vinařské tradice | Europe Explorer",
    "description": "Objevte čtvrť Petite Venise, kostel Saint-Martin, muzeum Unterlinden a historické centrum mezi vinicemi a Vogézami.",
    "kicker": "Město barevných fasád a alsaské kultury",
    "lead": "Colmar leží mezi Vogézami a Rýnem a jeho zachovalé centrum vypráví příběh obchodu, umění a vinařství.",
    "support": "Mapa se otevře v historickém centru; další body odpovídají aktuálnímu geografickému pokrytí Europe Exploreru.",
    "cta": "Prozkoumat Colmar na mapě",
    "storyTitle": "Od středověkého obchodního města k alsaským vinicím",
    "story": "Colmar se v písemných pramenech objevuje v 9. století a roku 1226 získal městská práva. Díky poloze na obchodních cestách mezi Rýnem a Vogézami se stal centrem řemesel, obchodu a vinařství. V uličkách se zachovaly stavby z několika období: gotický Koïfhus, někdejší celnice dokončená roku 1480, renesanční Maison Pfister i hrázděné domy kolem kanálů čtvrti Petite Venise. Nad historickým jádrem se zvedá kolegiátní kostel Saint-Martin, jehož stavba probíhala převážně ve 13. a 14. století. Bývalý dominikánský klášter dnes hostí muzeum Unterlinden, proslulé Isenheimským oltářem. Colmar je také spojen s Augustem Bartholdim, autorem Sochy svobody. Okolní vinice dávají městu pověst jednoho z center alsaské vinařské oblasti.",
    "factLabel": "Věděli jste?",
    "fact": "V Colmaru se narodil sochař Frédéric Auguste Bartholdi, autor Sochy svobody.",
    "imageAlt": "Barevné historické domy a ulice v centru Colmaru",
    "photoCredit": "Photo: Karlheinz Klingbeil · CC BY 4.0",
    "back": "Zpět do Grand Est"
  },
  "de": {
    "locale": "de_DE",
    "region": "Grand Est",
    "country": "Frankreich",
    "title": "Colmar – Fachwerk, Weintradition und elsässisches Stadtbild | Europe Explorer",
    "description": "Entdecken Sie Petite Venise, Saint-Martin, das Unterlinden-Museum und die Altstadt zwischen Weinbergen und Vogesen.",
    "kicker": "Eine Stadt der farbigen Fassaden und elsässischen Kultur",
    "lead": "Colmar liegt zwischen Vogesen und Rhein. Seine gut erhaltene Altstadt erzählt von Handel, Kunst und Weinbau im Elsass.",
    "support": "Die Karte öffnet sich in der historischen Innenstadt; weitere Punkte spiegeln die aktuelle geografische Abdeckung von Europe Explorer wider.",
    "cta": " Colmar auf der Karte",
    "storyTitle": "Von der mittelalterlichen Handelsstadt zu den elsässischen Weinbergen",
    "story": "Colmar wird im 9. Jahrhundert erstmals schriftlich erwähnt und erhielt 1226 Stadtrechte. Durch seine Lage an Handelswegen zwischen Rhein und Vogesen entwickelte es sich zu einem Zentrum von Handwerk, Handel und Weinbau. Erhalten sind das gotische Koïfhus, das 1480 fertiggestellte ehemalige Zollhaus, das Renaissancehaus Maison Pfister und Fachwerkhäuser rund um Petite Venise. Über der Altstadt erhebt sich die Stiftskirche Saint-Martin aus dem 13. und 14. Jahrhundert. Das ehemalige Dominikanerkloster beherbergt heute das Unterlinden-Museum, berühmt für den Isenheimer Altar. Colmar ist außerdem die Geburtsstadt von Auguste Bartholdi, dem Schöpfer der Freiheitsstatue. Die umliegenden Weinberge prägen Colmars Ruf als Zentrum der elsässischen Weinkultur.",
    "factLabel": "Schon gewusst?",
    "fact": "In Colmar wurde Frédéric Auguste Bartholdi geboren, der Bildhauer der Freiheitsstatue.",
    "imageAlt": "Bunte historische Häuser und Straßen in der Altstadt von Colmar",
    "photoCredit": "Photo: Karlheinz Klingbeil · CC BY 4.0",
    "back": "Zurück nach Grand Est"
  },
  "en": {
    "locale": "en_GB",
    "region": "Grand Est",
    "country": "France",
    "title": "Colmar – Alsatian half-timbered streets and wine heritage | Europe Explorer",
    "description": "Discover Petite Venise, Saint-Martin church, the Unterlinden Museum and a historic centre between vineyards and the Vosges.",
    "kicker": "A town of colourful façades and Alsatian culture",
    "lead": "Colmar lies between the Vosges and the Rhine. Its preserved historic centre tells a story of trade, art and wine in Alsace.",
    "support": "The map opens in the historic centre; nearby points reflect Europe Explorer’s current geographic coverage.",
    "cta": "Explore Colmar on the map",
    "storyTitle": "From a medieval trading town to Alsatian wine country",
    "story": "Colmar appears in written records in the ninth century and received town rights in 1226. Its position on routes between the Rhine and the Vosges helped it grow into a centre of crafts, trade and wine production. The old streets preserve the Gothic Koïfhus, a former customs house completed in 1480, the Renaissance Maison Pfister and half-timbered houses beside the canals of Petite Venise. Above the centre rises the collegiate church of Saint-Martin, built mainly in the thirteenth and fourteenth centuries. A former Dominican convent now houses the Unterlinden Museum, renowned for the Isenheim Altarpiece. Colmar is also the birthplace of Auguste Bartholdi, creator of the Statue of Liberty. Vineyards surrounding the town have made Colmar a leading centre of Alsatian wine culture.",
    "factLabel": "Did you know?",
    "fact": "Sculptor Frédéric Auguste Bartholdi, creator of the Statue of Liberty, was born in Colmar.",
    "imageAlt": "Colourful historic houses and streets in Colmar’s old town",
    "photoCredit": "Photo: Karlheinz Klingbeil · CC BY 4.0",
    "back": "Back to Grand Est"
  },
  "es": {
    "locale": "es_ES",
    "region": "Gran Este",
    "country": "Francia",
    "title": "Colmar – casas alsacianas y tradición vitivinícola | Europe Explorer",
    "description": "Descubre Petite Venise, Saint-Martin, el museo Unterlinden y el centro histórico entre viñedos y los Vosgos.",
    "kicker": "Una ciudad de fachadas coloridas y cultura alsaciana",
    "lead": "Colmar se encuentra entre los Vosgos y el Rin. Su centro histórico conserva la historia del comercio, el arte y el vino en Alsacia.",
    "support": "El mapa se abre en el centro histórico; los demás puntos reflejan la cobertura geográfica actual de Europe Explorer.",
    "cta": "Explorar Colmar en el mapa",
    "storyTitle": "De ciudad comercial medieval al corazón del vino alsaciano",
    "story": "Colmar aparece en documentos del siglo IX y obtuvo derechos urbanos en 1226. Su posición en las rutas entre el Rin y los Vosgos favoreció su crecimiento como centro de artesanía, comercio y vino. Sus calles conservan el gótico Koïfhus, antigua aduana terminada en 1480, la renacentista Maison Pfister y casas de entramado de madera junto a los canales de Petite Venise. Sobre el centro se alza la colegiata de Saint-Martin, construida principalmente durante los siglos XIII y XIV. Un antiguo convento dominico alberga hoy el museo Unterlinden, famoso por el Retablo de Isenheim. Colmar es también la ciudad natal de Auguste Bartholdi, creador de la Estatua de la Libertad. Los viñedos cercanos han convertido Colmar en un centro destacado de la cultura vinícola alsaciana.",
    "factLabel": "¿Sabías que…?",
    "fact": "En Colmar nació Frédéric Auguste Bartholdi, escultor de la Estatua de la Libertad.",
    "imageAlt": "Casas históricas de colores y calles del casco antiguo de Colmar",
    "photoCredit": "Photo: Karlheinz Klingbeil · CC BY 4.0",
    "back": "Volver a Gran Este"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Grand Est",
    "country": "France",
    "title": "Colmar – maisons alsaciennes et tradition viticole | Europe Explorer",
    "description": "Découvrez la Petite Venise, la collégiale Saint-Martin, le musée Unterlinden et le centre historique entre vignobles et Vosges.",
    "kicker": "Une ville aux façades colorées et à la culture alsacienne",
    "lead": "Entre les Vosges et le Rhin, Colmar possède un centre historique préservé, témoin du commerce, de l’art et de la viticulture en Alsace.",
    "support": "La carte s’ouvre dans le centre historique ; les autres points reflètent la couverture géographique actuelle d’Europe Explorer.",
    "cta": "Explorer Colmar sur la carte",
    "storyTitle": "De ville marchande médiévale au cœur du vignoble alsacien",
    "story": "Colmar apparaît dans les sources écrites au IXe siècle et obtient le statut de ville en 1226. Sa position sur les routes entre le Rhin et les Vosges favorise son essor commercial et viticole. Les rues anciennes conservent le Koïfhus gothique, ancienne douane achevée en 1480, la Maison Pfister de la Renaissance et les maisons à colombages de la Petite Venise. La collégiale Saint-Martin domine le centre ; sa construction date principalement des XIIIe et XIVe siècles. Un ancien couvent dominicain abrite le musée Unterlinden, célèbre pour le retable d’Issenheim. Colmar est aussi la ville natale d’Auguste Bartholdi, créateur de la Statue de la Liberté. Les vignobles alentour font de Colmar un centre majeur de la culture viticole alsacienne.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Frédéric Auguste Bartholdi, sculpteur de la Statue de la Liberté, est né à Colmar.",
    "imageAlt": "Maisons historiques colorées et rues du centre ancien de Colmar",
    "photoCredit": "Photo: Karlheinz Klingbeil · CC BY 4.0",
    "back": "Retour au Grand Est"
  },
  "it": {
    "locale": "it_IT",
    "region": "Grand Est",
    "country": "Francia",
    "title": "Colmar – case alsaziane e tradizione del vino | Europe Explorer",
    "description": "Scopri Petite Venise, la collegiata di Saint-Martin, il museo Unterlinden e il centro storico tra vigneti e Vosgi.",
    "kicker": "Una città di facciate colorate e cultura alsaziana",
    "lead": "Colmar si trova tra i Vosgi e il Reno. Il suo centro storico racconta commercio, arte e viticoltura nel cuore dell’Alsazia.",
    "support": "La mappa si apre nel centro storico; gli altri punti riflettono l’attuale copertura geografica di Europe Explorer.",
    "cta": "Esplora Colmar sulla mappa",
    "storyTitle": "Da città commerciale medievale al cuore dei vigneti alsaziani",
    "story": "Colmar compare nelle fonti scritte nel IX secolo e ottenne i diritti di città nel 1226. La posizione sulle rotte tra il Reno e i Vosgi ne favorì lo sviluppo commerciale e vinicolo. Le strade conservano il gotico Koïfhus, l’antica dogana completata nel 1480, la Maison Pfister rinascimentale e le case a graticcio della Petite Venise. La collegiata di Saint-Martin domina il centro storico e fu costruita soprattutto tra il XIII e il XIV secolo. Un ex convento domenicano ospita il museo Unterlinden, famoso per la pala d’altare di Isenheim. Colmar è anche la città natale di Auguste Bartholdi, creatore della Statua della Libertà. I vigneti circostanti hanno reso Colmar un centro importante della cultura vinicola alsaziana.",
    "factLabel": "Lo sapevi?",
    "fact": "A Colmar nacque Frédéric Auguste Bartholdi, scultore della Statua della Libertà.",
    "imageAlt": "Case storiche colorate e strade del centro antico di Colmar",
    "photoCredit": "Photo: Karlheinz Klingbeil · CC BY 4.0",
    "back": "Torna al Grand Est"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Grand Est",
    "country": "Frankrijk",
    "title": "Colmar – Elzasser vakwerkhuizen en wijntraditie | Europe Explorer",
    "description": "Ontdek Petite Venise, de collegiale kerk Saint-Martin, het Unterlinden Museum en het historische centrum tussen wijngaarden en de Vogezen.",
    "kicker": "Een stad van kleurrijke gevels en Elzasser cultuur",
    "lead": "Colmar ligt tussen de Vogezen en de Rijn. Het historische centrum vertelt het verhaal van handel, kunst en wijnbouw in de Elzas.",
    "support": "De kaart opent in het historische centrum; andere punten weerspiegelen de huidige geografische dekking van Europe Explorer.",
    "cta": "Ontdek Colmar op de kaart",
    "storyTitle": "Van middeleeuwse handelsstad tot het hart van de Elzasser wijnstreek",
    "story": "Colmar wordt in schriftelijke bronnen uit de negende eeuw genoemd en kreeg in 1226 stadsrechten. De ligging aan handelsroutes tussen de Rijn en de Vogezen maakte de stad tot een centrum van ambacht, handel en wijnbouw. In de oude straten staan het gotische Koïfhus, het voormalige douanegebouw uit 1480, het renaissancehuis Maison Pfister en vakwerkhuizen langs Petite Venise. Boven het centrum staat de collegiale kerk Saint-Martin, grotendeels gebouwd in de dertiende en veertiende eeuw. Een voormalig dominicanenklooster huisvest nu het Unterlinden Museum, bekend om het Isenheimer altaarstuk. Colmar is ook de geboorteplaats van Auguste Bartholdi, maker van het Vrijheidsbeeld. De wijngaarden rond de stad maakten Colmar tot een belangrijk centrum van de Elzasser wijncultuur.",
    "factLabel": "Wist je dat?",
    "fact": "In Colmar werd Frédéric Auguste Bartholdi geboren, de beeldhouwer van het Vrijheidsbeeld.",
    "imageAlt": "Kleurrijke historische huizen en straten in de oude binnenstad van Colmar",
    "photoCredit": "Photo: Karlheinz Klingbeil · CC BY 4.0",
    "back": "Terug naar Grand Est"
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
