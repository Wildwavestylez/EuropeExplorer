import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/blaustein'
const DESTINATION_ID='de-blaustein'
const CENTER={lat:'48.4166',lon:'9.8982',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Schloss_Klingenstein%2C_Blaustein_%28Alb-Donau-Kreis%29.jpg?width=1800","filePage":"https://commons.wikimedia.org/wiki/File:Schloss_Klingenstein,_Blaustein_(Alb-Donau-Kreis).jpg","author":"Olga Ernst","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"}
const REGION_PATH='/places/germany/baden-wuerttemberg'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bádensko-Württembersko",
    "country": "Německo",
    "title": "Blaustein – pravěké dědictví a zelené údolí řeky Blau | Europe Explorer",
    "description": "Objevte Blaustein u Ulmu: hrad Klingenstein, pravěkou osadu Ehrenstein, řeku Blau a přírodní krajinu Kleine Lautertal.",
    "kicker": "Bádensko-Württembersko · krajina řek Blau a Lauter",
    "lead": "Na okraji Ulmu se Blaustein rozkládá mezi údolími řek Blau a Lauter a spojuje středověké hrady, pravěké dědictví i klidnou krajinu Švábské Alby.",
    "support": "Prozkoumejte hrad Klingenstein, pravěkou osadu Ehrenstein i údolí Blau a Lauter na mapě Europe Exploreru.",
    "cta": "Objevit Blaustein na mapě",
    "storyTitle": "Město, jehož příběh sahá šest tisíciletí do minulosti",
    "story": "Blaustein leží v údolí Blau na západním okraji Ulmu, kde se krajina říčních niv postupně zvedá k Švábské Albě. Jeho dnešní podoba vznikla spojením Ehrensteinu a Klingensteinu v roce 1968; později se připojily další obce a v roce 2014 získal Blaustein městský status. Historie je však mnohem starší. V Ehrensteinu existovala před zhruba šesti tisíci lety neolitická osada, jejíž archeologické vrstvy se zachovaly pod hladinou podzemní vody. Nálezy keramiky, nástrojů a zvláštních kamenných disků vypovídají o každodenním životě dávných obyvatel. Nad údolím se tyčí hrad Klingenstein, doložený ve středověku a spojený s ulmskou královskou falcí. Dnes Blaustein nabízí kontrast moderního sídla, starých dějin a zelených stezek podél Blau a Lauter; nedaleké Kleine Lautertal láká pěší i cyklisty.",
    "factLabel": "Věděli jste?",
    "fact": "Ehrenstein je nejsevernějším nalezištěm UNESCO pravěkých kůlových staveb kolem Alp; osada vznikla asi před 6 000 lety.",
    "imageAlt": "Hrad Klingenstein na skalním výběžku nad údolím Blau",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "region": "Baden-Württemberg",
    "country": "Deutschland",
    "title": "Blaustein – steinzeitliches Erbe und grünes Blautal | Europe Explorer",
    "description": "Entdecke Blaustein bei Ulm mit Schloss Klingenstein, der jungsteinzeitlichen Siedlung Ehrenstein, der Blau und dem Kleinen Lautertal.",
    "kicker": "Baden-Württemberg · Blau- und Lautertal",
    "lead": "Am Rand von Ulm liegt Blaustein zwischen den Tälern von Blau und Lauter und verbindet mittelalterliche Burglandschaft, steinzeitliche Geschichte und die Natur der Schwäbischen Alb.",
    "support": "Erkunde Schloss Klingenstein, die jungsteinzeitliche Siedlung Ehrenstein und die Täler von Blau und Lauter auf der Europe-Explorer-Karte.",
    "cta": "Blaustein auf der Karte entdecken",
    "storyTitle": "Eine Stadt mit einer Geschichte von sechs Jahrtausenden",
    "story": "Blaustein liegt im Blautal westlich von Ulm, wo sich die Flussauen allmählich zur Schwäbischen Alb erheben. Das heutige Stadtgebiet entstand 1968 durch den Zusammenschluss von Ehrenstein und Klingenstein; später kamen weitere Ortsteile hinzu. 2014 erhielt Blaustein Stadtrecht. Die Geschichte reicht jedoch viel weiter zurück: In Ehrenstein bestand vor rund 6.000 Jahren eine jungsteinzeitliche Siedlung, deren archäologische Schichten unter dem Grundwasser erhalten blieben. Keramik, Werkzeuge und ungewöhnliche Kalksteinscheiben erzählen vom Alltag der frühen Bewohner. Über dem Tal erhebt sich Schloss Klingenstein, eine mittelalterliche Burg, die mit der Ulmer Königspfalz verbunden war. Heute verbindet Blaustein modernes Gemeindeleben mit historischen Spuren und grünen Wegen entlang von Blau und Lauter. Das nahe Kleine Lautertal ist ein beliebtes Ziel zum Wandern und Radfahren.",
    "factLabel": "Schon gewusst?",
    "fact": "Ehrenstein ist der nördlichste Fundort des UNESCO-Welterbes „Prähistorische Pfahlbauten um die Alpen“; die Siedlung entstand vor etwa 6.000 Jahren.",
    "imageAlt": "Schloss Klingenstein auf einem Felsvorsprung über dem Blautal",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_US",
    "region": "Baden-Württemberg",
    "country": "Germany",
    "title": "Blaustein – prehistoric heritage and the green Blau Valley | Europe Explorer",
    "description": "Explore Blaustein near Ulm: Klingenstein Castle, the Neolithic settlement of Ehrenstein, the Blau River and the Kleine Lautertal landscape.",
    "kicker": "Baden-Württemberg · the Blau and Lauter valleys",
    "lead": "On the edge of Ulm, Blaustein stretches between the Blau and Lauter valleys, bringing medieval castles, prehistoric heritage and the landscapes of the Swabian Alb together.",
    "support": "Explore Klingenstein Castle, the Neolithic settlement at Ehrenstein and the Blau and Lauter valleys on the Europe Explorer map.",
    "cta": "Discover Blaustein on the map",
    "storyTitle": "A town whose story reaches back six millennia",
    "story": "Blaustein lies in the Blau Valley west of Ulm, where river meadows rise gradually towards the Swabian Alb. The modern municipality took shape in 1968 when Ehrenstein and Klingenstein joined; further villages were incorporated later, and Blaustein became a town in 2014. Its history reaches much further back. Around 6,000 years ago, a Neolithic settlement stood at Ehrenstein, where archaeological layers survived protected beneath the groundwater. Pottery, tools and unusual limestone discs reveal details of everyday life in the prehistoric community. Above the valley stands Klingenstein Castle, a medieval stronghold connected with Ulm’s royal residence. Today Blaustein combines a modern local centre with traces of older history and green paths beside the Blau and Lauter rivers. Nearby Kleine Lautertal offers a scenic setting for walking and cycling, with rocky slopes, open meadows and quiet stretches of water.",
    "factLabel": "Did you know?",
    "fact": "Ehrenstein is the northernmost site of the UNESCO-listed Prehistoric Pile Dwellings around the Alps; the settlement dates back about 6,000 years.",
    "imageAlt": "Klingenstein Castle on a rocky ridge above the Blau Valley",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "region": "Baden-Württemberg",
    "country": "Alemania",
    "title": "Blaustein – patrimonio prehistórico y el verde valle del Blau | Europe Explorer",
    "description": "Descubre Blaustein junto a Ulm: el castillo de Klingenstein, el poblado neolítico de Ehrenstein, el río Blau y Kleine Lautertal.",
    "kicker": "Baden-Württemberg · los valles del Blau y el Lauter",
    "lead": "A las afueras de Ulm, Blaustein se extiende entre los valles del Blau y el Lauter y reúne castillos medievales, vestigios prehistóricos y paisajes de los Alpes Suabos.",
    "support": "Explora el castillo de Klingenstein, el asentamiento neolítico de Ehrenstein y los valles del Blau y el Lauter en el mapa de Europe Explorer.",
    "cta": "Descubrir Blaustein en el mapa",
    "storyTitle": "Una ciudad con seis milenios de historia",
    "story": "Blaustein se encuentra en el valle del Blau, al oeste de Ulm, donde las praderas fluviales ascienden gradualmente hacia los Alpes Suabos. El municipio actual nació en 1968 con la unión de Ehrenstein y Klingenstein; más tarde incorporó otras localidades y obtuvo el título de ciudad en 2014. Sin embargo, su historia es mucho más antigua. Hace unos 6.000 años existió en Ehrenstein un asentamiento neolítico cuyas capas arqueológicas quedaron protegidas bajo las aguas subterráneas. La cerámica, las herramientas y unos discos de piedra caliza poco comunes revelan aspectos de la vida cotidiana de sus habitantes. Sobre el valle se alza el castillo de Klingenstein, fortaleza medieval vinculada a la residencia real de Ulm. Hoy Blaustein combina vida moderna, memoria histórica y senderos verdes junto a los ríos Blau y Lauter. El cercano Kleine Lautertal invita a caminar y pedalear entre rocas, prados y paisajes tranquilos.",
    "factLabel": "¿Sabías que…?",
    "fact": "Ehrenstein es el yacimiento más septentrional del Patrimonio Mundial de palafitos prehistóricos de los Alpes; su poblado tiene unos 6.000 años.",
    "imageAlt": "Castillo de Klingenstein sobre un promontorio rocoso del valle del Blau",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bade-Wurtemberg",
    "country": "Allemagne",
    "title": "Blaustein – héritage préhistorique et vallée verdoyante de la Blau | Europe Explorer",
    "description": "Découvrez Blaustein près d’Ulm : le château de Klingenstein, le village néolithique d’Ehrenstein, la Blau et le paysage du Kleine Lautertal.",
    "kicker": "Bade-Wurtemberg · vallées de la Blau et de la Lauter",
    "lead": "Aux portes d’Ulm, Blaustein s’étend entre les vallées de la Blau et de la Lauter, entre châteaux médiévaux, vestiges préhistoriques et paysages du Jura souabe.",
    "support": "Explorez le château de Klingenstein, le site néolithique d’Ehrenstein et les vallées de la Blau et de la Lauter sur la carte Europe Explorer.",
    "cta": "Découvrir Blaustein sur la carte",
    "storyTitle": "Une ville dont l’histoire remonte à six millénaires",
    "story": "Blaustein se situe dans la vallée de la Blau, à l’ouest d’Ulm, où les prairies riveraines s’élèvent peu à peu vers le Jura souabe. La commune actuelle est née en 1968 de la réunion d’Ehrenstein et de Klingenstein ; d’autres villages l’ont ensuite rejoint et Blaustein est devenue une ville en 2014. Son histoire est pourtant bien plus ancienne. Il y a environ 6 000 ans, un habitat néolithique existait à Ehrenstein, dont les couches archéologiques ont été préservées sous la nappe phréatique. Céramiques, outils et disques de calcaire singuliers éclairent la vie quotidienne de ses habitants. Au-dessus de la vallée se dresse le château de Klingenstein, forteresse médiévale liée à la résidence royale d’Ulm. Aujourd’hui, Blaustein associe vie contemporaine, traces historiques et chemins verdoyants le long de la Blau et de la Lauter. Le proche Kleine Lautertal invite à la randonnée et au vélo dans un paysage de rochers et de prairies.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Ehrenstein est le site le plus septentrional du patrimoine UNESCO des habitats préhistoriques sur pilotis autour des Alpes, vieux d’environ 6 000 ans.",
    "imageAlt": "Château de Klingenstein sur un éperon rocheux dominant la vallée de la Blau",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "region": "Baden-Württemberg",
    "country": "Germania",
    "title": "Blaustein – eredità preistorica e la verde valle del Blau | Europe Explorer",
    "description": "Scopri Blaustein vicino a Ulm: il castello di Klingenstein, l’insediamento neolitico di Ehrenstein, il fiume Blau e il Kleine Lautertal.",
    "kicker": "Baden-Württemberg · le valli del Blau e del Lauter",
    "lead": "Ai margini di Ulm, Blaustein si sviluppa tra le valli del Blau e del Lauter, unendo castelli medievali, testimonianze preistoriche e paesaggi dell’Altopiano Svevo.",
    "support": "Esplora il castello di Klingenstein, il sito neolitico di Ehrenstein e le valli del Blau e del Lauter sulla mappa Europe Explorer.",
    "cta": "Scoprire Blaustein sulla mappa",
    "storyTitle": "Una città con una storia lunga sei millenni",
    "story": "Blaustein si trova nella valle del Blau, a ovest di Ulm, dove i prati fluviali salgono gradualmente verso l’Altopiano Svevo. Il comune attuale nacque nel 1968 dall’unione di Ehrenstein e Klingenstein; in seguito si aggiunsero altri villaggi e nel 2014 Blaustein ottenne il titolo di città. La sua storia è però molto più antica. Circa 6.000 anni fa a Ehrenstein esisteva un insediamento neolitico, i cui strati archeologici si sono conservati protetti sotto la falda acquifera. Ceramiche, utensili e insoliti dischi di calcare raccontano la vita quotidiana degli abitanti preistorici. Sopra la valle sorge il castello di Klingenstein, fortezza medievale legata alla residenza reale di Ulm. Oggi Blaustein unisce vita moderna, memoria storica e sentieri verdi lungo i fiumi Blau e Lauter. Il vicino Kleine Lautertal offre paesaggi tranquilli per escursioni a piedi e in bicicletta, tra rocce e prati.",
    "factLabel": "Lo sapevi?",
    "fact": "Ehrenstein è il sito più settentrionale del patrimonio UNESCO delle palafitte preistoriche alpine; l’insediamento risale a circa 6.000 anni fa.",
    "imageAlt": "Castello di Klingenstein su uno sperone roccioso sopra la valle del Blau",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Baden-Württemberg",
    "country": "Duitsland",
    "title": "Blaustein – prehistorisch erfgoed en het groene Blau-dal | Europe Explorer",
    "description": "Ontdek Blaustein bij Ulm: kasteel Klingenstein, de neolithische nederzetting Ehrenstein, de rivier Blau en het Kleine Lautertal.",
    "kicker": "Baden-Württemberg · de dalen van Blau en Lauter",
    "lead": "Aan de rand van Ulm ligt Blaustein tussen de dalen van Blau en Lauter, waar middeleeuwse kastelen, prehistorisch erfgoed en het landschap van de Schwäbische Alb samenkomen.",
    "support": "Verken kasteel Klingenstein, de neolithische nederzetting Ehrenstein en de dalen van Blau en Lauter op de Europe Explorer-kaart.",
    "cta": "Blaustein op de kaart ontdekken",
    "storyTitle": "Een stad met een geschiedenis van zes millennia",
    "story": "Blaustein ligt in het Blau-dal ten westen van Ulm, waar rivierweiden geleidelijk omhooglopen naar de Schwäbische Alb. De huidige gemeente ontstond in 1968 door de samenvoeging van Ehrenstein en Klingenstein; later kwamen andere dorpen erbij en in 2014 kreeg Blaustein stadsrechten. De geschiedenis gaat veel verder terug. Ongeveer 6.000 jaar geleden lag in Ehrenstein een neolithische nederzetting waarvan archeologische lagen onder het grondwater bewaard bleven. Aardewerk, werktuigen en bijzondere kalkstenen schijven vertellen over het dagelijks leven van de vroege bewoners. Boven het dal ligt kasteel Klingenstein, een middeleeuwse burcht die verbonden was met de koninklijke residentie van Ulm. Tegenwoordig combineert Blaustein modern dorpsleven met historische sporen en groene routes langs de Blau en Lauter. Het nabijgelegen Kleine Lautertal is geliefd bij wandelaars en fietsers vanwege rotsen, weiden en rustige rivierlandschappen.",
    "factLabel": "Wist je dat?",
    "fact": "Ehrenstein is de noordelijkste vindplaats van het UNESCO-erfgoed van prehistorische paalwoningen rond de Alpen; de nederzetting is circa 6.000 jaar oud.",
    "imageAlt": "Kasteel Klingenstein op een rotsrichel boven het Blau-dal",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequestGet/({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Blaustein','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'Baden-Württemberg, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Blaustein','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Blaustein</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Blaustein</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="2848" height="2000" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
