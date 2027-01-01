// Final static SEO cache refresh retry 2 for verified photo batch 588f0ca8.
import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/croatia/sisak'
const DESTINATION_ID='hr-sisak'
const CENTER={lat:'45.4870',lon:'16.3750',zoom:'15'}
const COUNTRY_PATH='/places/croatia/central-croatia-slavonia'
const REGION_PATH='/places/croatia/central-croatia-slavonia'
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const T={
  "cs": {
    "locale": "cs_HR",
    "country": "Chorvatsko",
    "region": "Střední Chorvatsko a Slavonie",
    "title": "Sisak | Europe Explorer",
    "description": "Poznejte Sisak na soutoku Sávy a Kupy: římskou Siscii, pevnost Staré město, říční nábřeží a průmyslovou historii.",
    "kicker": "Město na soutoku dvou řek s římskými kořeny",
    "lead": "Sisak leží tam, kde se Kupa vlévá do Sávy. Jeho poloha na důležité vodní cestě utvářela město od antické Siscii až po dnešní přístavní a průmyslové centrum.",
    "support": "Na mapě prozkoumejte pevnost Stari grad, soutok Sávy a Kupy, historické centrum i říční nábřeží.",
    "cta": "Prozkoumat Sisak na mapě",
    "storyTitle": "Od římské Siscii k pevnosti nad Kupou",
    "story": "Sisak patří k nejstarším městům kontinentálního Chorvatska. V římské době zde ležela Siscia, významné správní, obchodní a vojenské středisko na řece Sávě. Její minulost připomínají archeologické nálezy i poloha města na soutoku Sávy a Kupy. Výraznou dominantou je pevnost Stari grad, renesanční opevnění z 16. století, které sehrálo roli při obraně proti osmanským vpádům. Řeky dlouhodobě určovaly místní hospodářství, dopravu i podobu nábřeží; později se k nim přidaly rafinerie a další průmyslové provozy. Dnešní Sisak tak spojuje antické dědictví, vojenskou architekturu a industriální kapitolu s promenádami podél vody a zelenými říčními břehy.",
    "factLabel": "Věděli jste?",
    "fact": "Římská Siscia byla důležitým centrem provincie Panonie a razila vlastní mince.",
    "imageAlt": "Pevnost Stari grad v Sisaku u soutoku řek Sávy a Kupy"
  },
  "de": {
    "locale": "de_HR",
    "country": "Kroatien",
    "region": "Zentralkroatien und Slawonien",
    "title": "Sisak | Europe Explorer",
    "description": "Entdecken Sie Sisak am Zusammenfluss von Save und Kupa: das römische Siscia, die Festung Stari grad und die Flussufer.",
    "kicker": "Eine Stadt am Zusammenfluss mit römischen Wurzeln",
    "lead": "Sisak liegt dort, wo die Kupa in die Save mündet. Seine Lage an einer wichtigen Wasserstraße prägte die Stadt von der römischen Siedlung Siscia bis zum heutigen Hafen- und Industriestandort.",
    "support": "Entdecken Sie auf der Karte die Festung Stari grad, den Zusammenfluss von Save und Kupa, die Altstadt und die Flusspromenaden.",
    "cta": "Sisak auf der Karte entdecken",
    "storyTitle": "Vom römischen Siscia zur Festung an der Kupa",
    "story": "Sisak zählt zu den ältesten Städten im kontinentalen Kroatien. In römischer Zeit befand sich hier Siscia, ein bedeutendes Verwaltungs-, Handels- und Militärzentrum an der Save. Archäologische Funde und die Lage am Zusammenfluss von Save und Kupa erinnern an diese Vergangenheit. Wahrzeichen der Stadt ist die Festung Stari grad, eine Renaissancebefestigung aus dem 16. Jahrhundert, die bei der Verteidigung gegen osmanische Einfälle eine Rolle spielte. Die Flüsse bestimmten lange Zeit Wirtschaft, Verkehr und das Stadtbild am Ufer; später kamen Raffinerien und weitere Industriebetriebe hinzu. Heute verbindet Sisak antikes Erbe, Wehrarchitektur und Industriegeschichte mit Uferwegen und grünen Flusslandschaften.",
    "factLabel": "Schon gewusst?",
    "fact": "Das römische Siscia war ein bedeutendes Zentrum der Provinz Pannonien und prägte eigene Münzen.",
    "imageAlt": "Die Festung Stari grad in Sisak am Zusammenfluss von Save und Kupa"
  },
  "en": {
    "locale": "en_HR",
    "country": "Croatia",
    "region": "Central Croatia and Slavonia",
    "title": "Sisak | Europe Explorer",
    "description": "Explore Sisak at the confluence of the Sava and Kupa: Roman Siscia, Stari grad fortress, riverfront and industrial heritage.",
    "kicker": "A riverside city with Roman roots",
    "lead": "Sisak stands where the Kupa flows into the Sava. Its position on an important waterway shaped the city from Roman Siscia to its modern role as a river port and industrial centre.",
    "support": "Find Stari grad Fortress, the Sava–Kupa confluence, the historic centre and riverside walks on the map.",
    "cta": "Explore Sisak on the map",
    "storyTitle": "From Roman Siscia to the fortress above the Kupa",
    "story": "Sisak is among the oldest towns in continental Croatia. In Roman times, Siscia was an important administrative, commercial and military centre on the Sava. Archaeological remains and the town’s position where the Sava and Kupa meet preserve that legacy. Its best-known landmark is Stari grad, a Renaissance fortress built in the sixteenth century that formed part of the region’s defences against Ottoman incursions. The rivers long shaped local trade, transport and the waterfront; refineries and other industries later added a new chapter to the town’s economy. Modern Sisak brings together ancient history, defensive architecture and industrial heritage, with promenades and green riverbanks offering a quieter view of the confluence.",
    "factLabel": "Did you know?",
    "fact": "Roman Siscia was an important centre of the province of Pannonia and issued its own coins.",
    "imageAlt": "Stari grad Fortress in Sisak near the confluence of the Sava and Kupa"
  },
  "es": {
    "locale": "es_HR",
    "country": "Croacia",
    "region": "Croacia central y Eslavonia",
    "title": "Sisak | Europe Explorer",
    "description": "Descubre Sisak en la confluencia del Sava y el Kupa: la Siscia romana, la fortaleza Stari grad y su patrimonio fluvial e industrial.",
    "kicker": "Una ciudad fluvial con raíces romanas",
    "lead": "Sisak se encuentra donde el Kupa desemboca en el Sava. Su posición en una vía navegable importante marcó su historia desde la Siscia romana hasta su papel actual como puerto fluvial y centro industrial.",
    "support": "Localiza en el mapa la fortaleza Stari grad, la confluencia de los ríos, el centro histórico y los paseos junto al agua.",
    "cta": "Explorar Sisak en el mapa",
    "storyTitle": "De la Siscia romana a la fortaleza sobre el Kupa",
    "story": "Sisak es una de las ciudades más antiguas de la Croacia continental. En época romana, Siscia fue un destacado centro administrativo, comercial y militar a orillas del Sava. Los hallazgos arqueológicos y la ubicación donde se unen el Sava y el Kupa mantienen viva esa herencia. Su monumento más reconocible es Stari grad, una fortaleza renacentista del siglo XVI que formó parte de las defensas frente a las incursiones otomanas. Durante siglos, los ríos condicionaron el comercio, el transporte y el paisaje urbano; más tarde, las refinerías y otras industrias añadieron una nueva etapa a la economía local. El Sisak actual combina patrimonio antiguo, arquitectura defensiva e historia industrial con paseos y orillas verdes.",
    "factLabel": "¿Sabías que…?",
    "fact": "La Siscia romana fue un centro importante de la provincia de Panonia y acuñó sus propias monedas.",
    "imageAlt": "La fortaleza Stari grad de Sisak junto a la confluencia del Sava y el Kupa"
  },
  "fr": {
    "locale": "fr_HR",
    "country": "Croatie",
    "region": "Croatie centrale et Slavonie",
    "title": "Sisak | Europe Explorer",
    "description": "Découvrez Sisak au confluent de la Save et de la Kupa : la Siscia romaine, la forteresse Stari grad et le patrimoine fluvial et industriel.",
    "kicker": "Une ville au confluent des rivières, aux racines romaines",
    "lead": "Sisak se trouve là où la Kupa rejoint la Save. Sa position sur une voie navigable majeure a façonné la ville, de la Siscia romaine à son rôle actuel de port fluvial et de centre industriel.",
    "support": "Repérez sur la carte la forteresse Stari grad, le confluent de la Save et de la Kupa, le centre historique et les quais.",
    "cta": "Explorer Sisak sur la carte",
    "storyTitle": "De la Siscia romaine à la forteresse sur la Kupa",
    "story": "Sisak compte parmi les plus anciennes villes de la Croatie continentale. À l’époque romaine, Siscia était un centre administratif, commercial et militaire important sur la Save. Les vestiges archéologiques et la situation au confluent de la Save et de la Kupa témoignent encore de cet héritage. Le monument emblématique est Stari grad, une forteresse Renaissance du XVIe siècle qui participa à la défense contre les incursions ottomanes. Les rivières ont longtemps déterminé le commerce, les transports et le paysage des quais ; les raffineries et d’autres industries ont ensuite marqué une nouvelle étape de l’économie locale. Sisak associe aujourd’hui histoire antique, architecture défensive et mémoire industrielle, avec des promenades et des berges verdoyantes.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La Siscia romaine fut un centre important de la province de Pannonie et frappait sa propre monnaie.",
    "imageAlt": "La forteresse Stari grad à Sisak près du confluent de la Save et de la Kupa"
  },
  "it": {
    "locale": "it_HR",
    "country": "Croazia",
    "region": "Croazia centrale e Slavonia",
    "title": "Sisak | Europe Explorer",
    "description": "Scopri Sisak alla confluenza tra Sava e Kupa: la romana Siscia, la fortezza Stari grad e il patrimonio fluviale e industriale.",
    "kicker": "Una città alla confluenza dei fiumi, con radici romane",
    "lead": "Sisak sorge dove la Kupa confluisce nella Sava. La posizione lungo un’importante via d’acqua ha plasmato la città dalla romana Siscia fino all’attuale porto fluviale e centro industriale.",
    "support": "Individua sulla mappa la fortezza Stari grad, la confluenza dei fiumi, il centro storico e le passeggiate lungo le rive.",
    "cta": "Esplora Sisak sulla mappa",
    "storyTitle": "Dalla Siscia romana alla fortezza sopra la Kupa",
    "story": "Sisak è una delle città più antiche della Croazia continentale. In epoca romana, Siscia era un importante centro amministrativo, commerciale e militare sulla Sava. I reperti archeologici e la posizione alla confluenza tra Sava e Kupa conservano la memoria di quel passato. Il monumento più riconoscibile è Stari grad, una fortezza rinascimentale del XVI secolo che contribuì alla difesa dalle incursioni ottomane. Per secoli i fiumi hanno influenzato commercio, trasporti e paesaggio urbano; in seguito raffinerie e altre industrie hanno aggiunto una nuova fase alla storia economica locale. Oggi Sisak unisce eredità antica, architettura difensiva e memoria industriale, con passeggiate e rive verdi.",
    "factLabel": "Lo sapevi?",
    "fact": "La Siscia romana fu un centro importante della provincia di Pannonia e coniò monete proprie.",
    "imageAlt": "La fortezza Stari grad a Sisak vicino alla confluenza tra Sava e Kupa"
  },
  "nl": {
    "locale": "nl_HR",
    "country": "Kroatië",
    "region": "Centraal-Kroatië en Slavonië",
    "title": "Sisak | Europe Explorer",
    "description": "Ontdek Sisak bij de samenvloeiing van de Sava en Kupa: het Romeinse Siscia, fort Stari grad en het rivier- en industrieel erfgoed.",
    "kicker": "Een rivierstad met Romeinse wortels",
    "lead": "Sisak ligt waar de Kupa in de Sava stroomt. De ligging aan een belangrijke vaarroute vormde de stad vanaf het Romeinse Siscia tot haar huidige rol als rivierhaven en industrieel centrum.",
    "support": "Bekijk op de kaart fort Stari grad, de samenvloeiing van Sava en Kupa, het historische centrum en de rivieroevers.",
    "cta": "Ontdek Sisak op de kaart",
    "storyTitle": "Van Romeins Siscia tot het fort boven de Kupa",
    "story": "Sisak behoort tot de oudste steden van continentaal Kroatië. In de Romeinse tijd was Siscia een belangrijk bestuurlijk, handels- en militair centrum aan de Sava. Archeologische vondsten en de ligging waar de Sava en Kupa samenkomen herinneren aan dat verleden. Het bekendste herkenningspunt is Stari grad, een renaissancefort uit de zestiende eeuw dat deel uitmaakte van de verdediging tegen Ottomaanse invallen. De rivieren bepaalden eeuwenlang handel, vervoer en de vorm van de kades; later voegden raffinaderijen en andere industrieën een nieuw hoofdstuk toe. Het huidige Sisak verbindt antieke geschiedenis, vestingarchitectuur en industrieel erfgoed met wandelroutes en groene rivieroevers.",
    "factLabel": "Wist je dat?",
    "fact": "Het Romeinse Siscia was een belangrijk centrum van de provincie Pannonia en sloeg eigen munten.",
    "imageAlt": "Fort Stari grad in Sisak bij de samenvloeiing van de Sava en Kupa"
  }
}
const PHOTO={src:"https://upload.wikimedia.org/wikipedia/commons/9/9b/Sisak_Fortress%2C_Croatia_.jpg",filePage:"https://commons.wikimedia.org/wiki/File:Sisak_Fortress,_Croatia_.jpg",author:"Kittykay18",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0"}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function mapUrl(lang){return '/?view=map&country=HR&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():'en';const t=T[lang],canonical=SITE+'/'+lang+SLUG,alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join(''),languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join(''),discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Sisak',containedInPlace:{'@type':'AdministrativeArea',name:'Sisak-Moslavina County'},description:t.description,url:canonical},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Sisak',item:canonical}]}];const breadcrumb='<nav class="crumb" aria-label="Breadcrumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Sisak</span></div></nav>';const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:1.1fr .9fr;gap:38px;align-items:center}.copy{max-width:900px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero{padding-top:42px}.hero-grid{grid-template-columns:1fr}.photo-wrap{order:2}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Sisak</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="960" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.country)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
