import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/neckarsulm'
const DESTINATION_ID='de-neckarsulm'
const CENTER={lat:'49.1916',lon:'9.2250',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Neckarsulm_DtOrdensSchloss01.JPG?width=1800","filePage":"https://commons.wikimedia.org/wiki/File:Neckarsulm_DtOrdensSchloss01.JPG","author":"Joachim Köhler","license":"GFDL 1.2 or later","licenseUrl":"https://www.gnu.org/licenses/old-licenses/fdl-1.2.html"}
const REGION_PATH='/places/germany/baden-wuerttemberg'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bádensko-Württembersko",
    "country": "Německo",
    "title": "Neckarsulm – město Řádu německých rytířů a kolébka značky NSU | Europe Explorer",
    "description": "Objevte Neckarsulm: Deutschordensschloss, kostel sv. Dionýsia, dějiny NSU, muzeum motocyklů i vinařskou tradici u soutoku Neckaru a Sulmu.",
    "kicker": "Bádensko-Württembersko · historické a průmyslové město u Heilbronnu",
    "lead": "Neckarsulm vypráví neobvyklý příběh: od raně středověké osady přes sídlo Řádu německých rytířů až po město, které pomáhalo psát dějiny evropských motocyklů a automobilů.",
    "support": "Prozkoumejte Deutschordensschloss, historické centrum, kostel sv. Dionýsia i dědictví značky NSU na mapě Europe Exploreru.",
    "cta": "Objevit Neckarsulm na mapě",
    "storyTitle": "Od řádového města k průmyslové značce",
    "story": "Neckarsulm se v písemných pramenech objevuje už roku 771 jako villa sulmana, tedy dávné sídlo u řeky Sulm. Ve 13. století zde vzniklo městské sídlo s hradem a počátkem 14. století získal „Sulm“ městská a tržní práva. Zásadní stopu zanechal Řád německých rytířů: roku 1484 město přešlo pod jeho správu a zůstalo v ní až do roku 1805. Jeho někdejší správní centrum připomíná Deutschordensschloss s věží a historickými budovami. Ještě v 19. století zde převládalo zemědělství a vinařství; roku 1855 vzniklo jedno z nejstarších vinařských družstev v regionu. Železnice a továrna Christiana Schmidta, založená v roce 1880, však proměnily město v průmyslové centrum. Pod značkou NSU se zde vyráběla jízdní kola, motocykly i automobily – tradice, na kterou navazuje dnešní Audi.",
    "factLabel": "Věděli jste?",
    "fact": "Nejstarší známá písemná zmínka o Neckarsulmu pochází z roku 771 a uvádí název villa sulmana.",
    "imageAlt": "Historický hrad Řádu německých rytířů v Neckarsulmu",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "region": "Baden-Württemberg",
    "country": "Deutschland",
    "title": "Neckarsulm – Deutschordensstadt und Heimat der Marke NSU | Europe Explorer",
    "description": "Entdecke Neckarsulm mit Deutschordensschloss, St.-Dionysius-Kirche, NSU-Geschichte, Zweiradmuseum und Weinbautradition an Neckar und Sulm.",
    "kicker": "Baden-Württemberg · historische Industriestadt bei Heilbronn",
    "lead": "Neckarsulm erzählt eine ungewöhnliche Geschichte: vom frühmittelalterlichen Ort über die Stadt des Deutschen Ordens bis zu einem Zentrum, das die europäische Motorrad- und Automobilgeschichte mitprägte.",
    "support": "Erkunde Deutschordensschloss, Altstadt, St.-Dionysius-Kirche und das Erbe der Marke NSU auf der Europe-Explorer-Karte.",
    "cta": "Neckarsulm auf der Karte entdecken",
    "storyTitle": "Von der Deutschordensstadt zum Industriestandort",
    "story": "Urkundlich erscheint Neckarsulm bereits 771 als villa sulmana, eine frühe Siedlung an der Sulm. Im 13. Jahrhundert entstand eine befestigte Herrschaftsanlage; Anfang des 14. Jahrhunderts erhielt der Ort Stadt- und Marktrechte. Prägend war die Zeit des Deutschen Ordens: 1484 kam Neckarsulm unter seine Herrschaft, die bis 1805 dauerte. Das ehemalige Verwaltungszentrum ist im Deutschordensschloss mit Bergfried und historischen Gebäuden noch heute sichtbar. Bis weit ins 19. Jahrhundert bestimmten Landwirtschaft und Weinbau das Leben; 1855 wurde hier eine der frühesten württembergischen Weinbaugenossenschaften gegründet. Eisenbahnanschluss und die 1880 gegründete Strickmaschinenfabrik von Christian Schmidt beschleunigten den Wandel zur Industriestadt. Unter dem Namen NSU entstanden Fahrräder, Motorräder und Automobile. Diese Technikgeschichte lebt im Deutschen Zweirad- und NSU-Museum weiter; der Audi-Standort führt die industrielle Tradition fort.",
    "factLabel": "Schon gewusst?",
    "fact": "Die älteste bekannte schriftliche Erwähnung Neckarsulms stammt aus dem Jahr 771 und nennt den Ort villa sulmana.",
    "imageAlt": "Historisches Deutschordensschloss in Neckarsulm",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_US",
    "region": "Baden-Württemberg",
    "country": "Germany",
    "title": "Neckarsulm – a Teutonic Order town and the birthplace of NSU heritage | Europe Explorer",
    "description": "Explore Neckarsulm: the Teutonic Order castle, St Dionysius Church, NSU history, motorcycle museum and vineyards where the Sulm meets the Neckar.",
    "kicker": "Baden-Württemberg · historic industrial town near Heilbronn",
    "lead": "Neckarsulm has an unusual story: from an early medieval settlement to a town ruled by the Teutonic Order, then a place that helped shape European motorcycle and car history.",
    "support": "Discover the Teutonic Order castle, old town, St Dionysius Church and the legacy of NSU on the Europe Explorer map.",
    "cta": "Discover Neckarsulm on the map",
    "storyTitle": "From a Teutonic Order seat to an industrial name",
    "story": "Neckarsulm first appears in written records in 771 as villa sulmana, a settlement by the Sulm. A fortified seat took shape here in the 13th century, and the town gained market and municipal rights in the early 14th century. Its identity was strongly shaped by the Teutonic Order: in 1484 the town came under its rule, which lasted until 1805. The former administrative centre survives in the Deutschordensschloss, with its keep and historic buildings. Farming and winegrowing remained important well into the 19th century; a pioneering regional winegrowers’ cooperative was founded here in 1855. The railway and Christian Schmidt’s knitting-machine factory, established in 1880, accelerated industrial growth. Under the NSU name, the town produced bicycles, motorcycles and cars. That engineering story can be explored at the German Two-Wheeler and NSU Museum, while the Audi site continues the town’s manufacturing tradition.",
    "factLabel": "Did you know?",
    "fact": "The earliest known written reference to Neckarsulm dates to 771 and records the settlement as villa sulmana.",
    "imageAlt": "Historic Teutonic Order castle in Neckarsulm",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "region": "Baden-Wurtemberg",
    "country": "Alemania",
    "title": "Neckarsulm – ciudad de la Orden Teutónica y cuna del legado NSU | Europe Explorer",
    "description": "Descubre Neckarsulm: el castillo de la Orden Teutónica, la iglesia de San Dionisio, la historia de NSU, el museo de motocicletas y la tradición vinícola.",
    "kicker": "Baden-Wurtemberg · ciudad histórica e industrial cerca de Heilbronn",
    "lead": "Neckarsulm tiene una historia singular: de asentamiento altomedieval a ciudad de la Orden Teutónica y, más tarde, centro que contribuyó a la historia europea de la motocicleta y el automóvil.",
    "support": "Explora el castillo de la Orden Teutónica, el casco antiguo, la iglesia de San Dionisio y el legado de NSU en el mapa de Europe Explorer.",
    "cta": "Explorar Neckarsulm en el mapa",
    "storyTitle": "De sede de la Orden Teutónica a ciudad industrial",
    "story": "Neckarsulm aparece en documentos por primera vez en 771 con el nombre de villa sulmana, un asentamiento junto al río Sulm. En el siglo XIII se configuró aquí una residencia fortificada y, a comienzos del XIV, el lugar obtuvo derechos de mercado y ciudad. La Orden Teutónica dejó una huella decisiva: en 1484 Neckarsulm pasó a su dominio, que se prolongó hasta 1805. El antiguo centro administrativo se conserva en el Deutschordensschloss, con su torre y edificios históricos. La agricultura y la viticultura siguieron siendo importantes hasta bien entrado el siglo XIX; en 1855 se fundó aquí una de las primeras cooperativas vinícolas de Württemberg. El ferrocarril y la fábrica de máquinas de tejer de Christian Schmidt, creada en 1880, impulsaron la industrialización. Bajo la marca NSU se produjeron bicicletas, motocicletas y automóviles. El Museo Alemán de las Dos Ruedas y NSU conserva ese legado técnico, continuado hoy por la actividad de Audi.",
    "factLabel": "¿Sabías que…?",
    "fact": "La primera referencia escrita conocida a Neckarsulm data del año 771 y registra el lugar como villa sulmana.",
    "imageAlt": "Histórico castillo de la Orden Teutónica en Neckarsulm",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bade-Wurtemberg",
    "country": "Allemagne",
    "title": "Neckarsulm – cité de l’Ordre teutonique et berceau de l’héritage NSU | Europe Explorer",
    "description": "Découvrez Neckarsulm : château de l’Ordre teutonique, église Saint-Denis, histoire de NSU, musée de la moto et tradition viticole.",
    "kicker": "Bade-Wurtemberg · ville historique et industrielle près de Heilbronn",
    "lead": "Neckarsulm possède une histoire singulière : d’un établissement du haut Moyen Âge à une ville de l’Ordre teutonique, puis à un centre qui a marqué l’histoire européenne de la moto et de l’automobile.",
    "support": "Explorez le château de l’Ordre teutonique, la vieille ville, l’église Saint-Denis et l’héritage de NSU sur la carte Europe Explorer.",
    "cta": "Découvrir Neckarsulm sur la carte",
    "storyTitle": "D’une ville de l’Ordre teutonique à un centre industriel",
    "story": "Neckarsulm apparaît dans les sources écrites dès 771 sous le nom de villa sulmana, un établissement situé près de la Sulm. Une résidence fortifiée s’y développa au XIIIe siècle et le bourg obtint des droits de marché et de ville au début du XIVe siècle. L’Ordre teutonique marqua durablement son histoire : en 1484, Neckarsulm passa sous son autorité, qui dura jusqu’en 1805. Son ancien centre administratif est encore visible dans le Deutschordensschloss, avec son donjon et ses bâtiments historiques. L’agriculture et la viticulture restèrent importantes jusque dans le XIXe siècle ; une coopérative viticole pionnière du Wurtemberg fut fondée ici en 1855. Le chemin de fer et l’usine de machines à tricoter de Christian Schmidt, créée en 1880, accélérèrent l’industrialisation. Sous la marque NSU, on fabriqua vélos, motos et automobiles. Le musée allemand des deux-roues et NSU raconte cette histoire technique, que le site Audi prolonge aujourd’hui.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La plus ancienne mention écrite connue de Neckarsulm date de 771 et désigne le lieu sous le nom de villa sulmana.",
    "imageAlt": "Château historique de l’Ordre teutonique à Neckarsulm",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "region": "Baden-Württemberg",
    "country": "Germania",
    "title": "Neckarsulm – città dell’Ordine Teutonico e culla dell’eredità NSU | Europe Explorer",
    "description": "Scopri Neckarsulm: il castello dell’Ordine Teutonico, la chiesa di San Dionisio, la storia NSU, il museo delle due ruote e la tradizione vinicola.",
    "kicker": "Baden-Württemberg · città storica e industriale vicino a Heilbronn",
    "lead": "Neckarsulm racconta una storia insolita: da insediamento altomedievale a città dell’Ordine Teutonico, fino a diventare un centro che ha contribuito alla storia europea di motociclette e automobili.",
    "support": "Esplora il castello dell’Ordine Teutonico, il centro storico, la chiesa di San Dionisio e l’eredità NSU sulla mappa Europe Explorer.",
    "cta": "Scopri Neckarsulm sulla mappa",
    "storyTitle": "Da città dell’Ordine Teutonico a centro industriale",
    "story": "Neckarsulm compare nelle fonti scritte già nel 771 come villa sulmana, un insediamento presso il fiume Sulm. Nel XIII secolo si sviluppò una residenza fortificata e all’inizio del XIV il borgo ottenne diritti di mercato e di città. L’Ordine Teutonico ne segnò profondamente l’identità: nel 1484 Neckarsulm passò sotto il suo dominio, durato fino al 1805. L’antico centro amministrativo è ancora riconoscibile nel Deutschordensschloss, con il mastio e gli edifici storici. Agricoltura e viticoltura rimasero importanti fino al XIX secolo inoltrato; nel 1855 nacque qui una delle prime cooperative vinicole del Württemberg. La ferrovia e la fabbrica di macchine per maglieria fondata da Christian Schmidt nel 1880 accelerarono l’industrializzazione. Con il marchio NSU furono prodotti biciclette, motociclette e automobili. Il Museo tedesco delle due ruote e NSU racconta questa storia, proseguita oggi dal polo Audi.",
    "factLabel": "Lo sapevi?",
    "fact": "La prima attestazione scritta conosciuta di Neckarsulm risale al 771 e riporta il nome villa sulmana.",
    "imageAlt": "Storico castello dell’Ordine Teutonico a Neckarsulm",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Baden-Württemberg",
    "country": "Duitsland",
    "title": "Neckarsulm – stad van de Duitse Orde en thuisbasis van NSU-erfgoed | Europe Explorer",
    "description": "Ontdek Neckarsulm: het kasteel van de Duitse Orde, de Sint-Dionysiuskerk, NSU-geschiedenis, het motormuseum en de wijnbouwtraditie.",
    "kicker": "Baden-Württemberg · historische industriestad bij Heilbronn",
    "lead": "Neckarsulm heeft een bijzonder verhaal: van vroegmiddeleeuwse nederzetting tot stad van de Duitse Orde en later een plaats die de Europese motor- en autogeschiedenis mede vormgaf.",
    "support": "Verken het kasteel van de Duitse Orde, de oude binnenstad, de Sint-Dionysiuskerk en het erfgoed van NSU op de Europe Explorer-kaart.",
    "cta": "Ontdek Neckarsulm op de kaart",
    "storyTitle": "Van stad van de Duitse Orde tot industriestad",
    "story": "Neckarsulm duikt al in 771 op in schriftelijke bronnen als villa sulmana, een nederzetting bij de Sulm. In de 13e eeuw ontstond hier een versterkte residentie; aan het begin van de 14e eeuw kreeg de plaats markt- en stadsrechten. De Duitse Orde drukte een blijvend stempel: in 1484 kwam Neckarsulm onder haar gezag, dat tot 1805 duurde. Het voormalige bestuurscentrum is nog herkenbaar in het Deutschordensschloss met zijn toren en historische gebouwen. Landbouw en wijnbouw bleven tot ver in de 19e eeuw belangrijk; in 1855 werd hier een van de vroegste wijnbouwcoöperaties van Württemberg opgericht. De spoorweg en de in 1880 gestichte breimachinem fabriek van Christian Schmidt versnelden de industrialisatie. Onder de naam NSU werden fietsen, motorfietsen en auto’s gebouwd. Het Duitse Twee-Wieler- en NSU-museum vertelt dat technische verhaal; de Audi-vestiging zet de industriële traditie voort.",
    "factLabel": "Wist je dat?",
    "fact": "De oudste bekende schriftelijke vermelding van Neckarsulm dateert uit 771 en noemt de plaats villa sulmana.",
    "imageAlt": "Historisch kasteel van de Duitse Orde in Neckarsulm",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Neckarsulm','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'Baden-Württemberg, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Neckarsulm','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Neckarsulm</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Neckarsulm</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="2848" height="2000" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
