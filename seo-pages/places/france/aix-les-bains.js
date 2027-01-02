import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/aix-les-bains'
const DESTINATION_ID='fr-aix-les-bains'
const CENTER={lat:'45.688610',lon:'5.914720',zoom:'16'}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/H%C3%B4tel_de_ville_d%27Aix-les-Bains_%28%C3%A9t%C3%A9_2017%29.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:H%C3%B4tel_de_ville_d'Aix-les-Bains_(été_2017).jpg","author":"Mathis73 B. (Mathis Brancquart)","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":4502,"height":3372}
const REGION_PATH='/places/france/auvergne-rhone-alpes'
const COUNTRY_PATH='/places/france'
const ALIASES=["Aix-les-Bains","Aix les Bains","Aix-les-Bains, France","Aix-les-Bains, Savoie","Aix-les-Bains, Auvergne-Rhône-Alpes"]
const T=const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Francie",
    "title": "Aix-les-Bains – lázeňské město u jezera Bourget | Europe Explorer",
    "description": "Aix-les-Bains proslulo římskými lázněmi, Belle Époque a polohou u jezera Bourget. Objevte antické památky, historickou radnici i promenády.",
    "kicker": "Lázeňské město u jezera Bourget",
    "lead": "Aix-les-Bains spojuje římské lázně, architekturu Belle Époque a pobřeží jezera Bourget pod alpskými svahy.",
    "support": "Mapa vás provede od radnice a antických památek k historickým lázním, promenádám a přístavu Grand Port.",
    "cta": "Prozkoumat Aix-les-Bains na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Římské lázně a osada Aquae stály u zrodu zdejší lázeňské tradice.",
    "storyTitle": "Od antických pramenů k Belle Époque u jezera",
    "imageAlt": "Radnice Aix-les-Bains v někdejším zámku na Place Maurice-Mollard",
    "story": "Aix-les-Bains vyrostlo díky teplým pramenům na východním břehu jezera Bourget. Už v římské době zde fungovaly lázně a osada Aquae; z antického období se dochoval oblouk Campanus i pozůstatky chrámu zasvěceného Dianě. Po staletích, kdy šlo spíše o malé opevněné městečko, obnovil moderní lázeňství král Viktor Amadeus III., který v roce 1777 nařídil stavbu Královských lázní. V 19. století přivedla železnice a rostoucí pověst léčivých vod do města evropskou aristokracii. Vznikaly hotely, vily a promenády Belle Époque; mezi návštěvníky patřily královna Viktorie i císařovna Alžběta zvaná Sissi. Historické lázně, radnice v někdejším zámku a kasino Grand Cercle připomínají tuto dobu. Přístav Grand Port a promenády dnes propojují lázeňské centrum s pobřežím.",
    "back": "Zpět do Auvergne-Rhône-Alpes"
  },
  "de": {
    "locale": "de_DE",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankreich",
    "title": "Aix-les-Bains – Kurstadt am Lac du Bourget | Europe Explorer",
    "description": "Aix-les-Bains ist für römische Thermen, Belle Époque und die Lage am Lac du Bourget bekannt. Entdecken Sie antike Stätten, Rathaus und Promenaden.",
    "kicker": "Kurstadt am Lac du Bourget",
    "lead": "Aix-les-Bains verbindet römische Thermen, Belle-Époque-Architektur und das Ufer des Lac du Bourget vor den Alpen.",
    "support": "Die Karte führt vom Rathaus und den antiken Stätten zu den historischen Thermen, Promenaden und zum Grand Port.",
    "cta": "Aix-les-Bains auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Die römischen Bäder und die Siedlung Aquae begründeten die lange Kurtradition.",
    "storyTitle": "Von antiken Quellen zur Belle Époque am See",
    "imageAlt": "Rathaus von Aix-les-Bains im ehemaligen Schloss am Place Maurice-Mollard",
    "story": "Aix-les-Bains entstand an den warmen Quellen am Ostufer des Lac du Bourget. Schon in römischer Zeit gab es hier Badeanlagen und eine Siedlung namens Aquae; aus der Antike blieben der Campanus-Bogen und Reste eines Diana-Tempels erhalten. Nach Jahrhunderten als eher kleiner ummauerter Ort belebte König Viktor Amadeus III. den modernen Badebetrieb neu und ließ 1777 das königliche Badehaus errichten. Im 19. Jahrhundert brachten die Eisenbahn und der Ruf der Heilquellen ein internationales Publikum in die Stadt. Hotels, Villen und Promenaden der Belle Époque entstanden; zu den Gästen zählten Königin Victoria und Kaiserin Elisabeth, bekannt als Sisi. Die historischen Thermen, das Rathaus im ehemaligen Schloss und das Casino Grand Cercle erinnern an diese Zeit.",
    "back": "Zurück nach Auvergne-Rhône-Alpes"
  },
  "en": {
    "locale": "en_US",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Aix-les-Bains – spa town beside Lake Bourget | Europe Explorer",
    "description": "Aix-les-Bains is known for Roman baths, Belle Époque heritage and its setting beside Lake Bourget. Discover ancient remains, the town hall and promenades.",
    "kicker": "A spa town beside Lake Bourget",
    "lead": "Aix-les-Bains brings together Roman baths, Belle Époque architecture and the shore of Lake Bourget beneath the Alpine slopes.",
    "support": "The map guides you from the town hall and ancient remains to the historic baths, promenades and Grand Port.",
    "cta": "Explore Aix-les-Bains on the map",
    "factLabel": "Did you know?",
    "fact": "Roman baths and the settlement of Aquae laid the foundations for the town’s spa tradition.",
    "storyTitle": "From ancient springs to Belle Époque lakeside life",
    "imageAlt": "Aix-les-Bains town hall in the former château on Place Maurice-Mollard",
    "story": "Aix-les-Bains grew around the warm springs on the eastern shore of Lake Bourget. Baths and a settlement known as Aquae existed here in Roman times; the Arch of Campanus and remains associated with a temple to Diana recall that ancient period. After centuries as a small walled town, modern spa life was revived when King Victor Amadeus III ordered a new royal bathhouse in 1777. In the nineteenth century, the railway and the growing reputation of the mineral waters brought an international society to the town. Belle Époque hotels, villas and promenades appeared, attracting guests such as Queen Victoria and Empress Elisabeth, known as Sisi. The historic baths, the town hall housed in a former castle and the Grand Cercle casino preserve the memory of that era.",
    "back": "Back to Auvergne-Rhône-Alpes"
  },
  "es": {
    "locale": "es_ES",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Francia",
    "title": "Aix-les-Bains – ciudad termal junto al lago Bourget | Europe Explorer",
    "description": "Aix-les-Bains destaca por sus baños romanos, el patrimonio de la Belle Époque y su ubicación junto al lago Bourget.",
    "kicker": "Una ciudad termal junto al lago Bourget",
    "lead": "Aix-les-Bains reúne baños romanos, arquitectura de la Belle Époque y la orilla del lago Bourget bajo las montañas alpinas.",
    "support": "El mapa te guía desde el Ayuntamiento y los vestigios antiguos hasta los baños históricos, los paseos y el Grand Port.",
    "cta": "Explorar Aix-les-Bains en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "Los baños romanos y el asentamiento de Aquae dieron origen a la tradición termal de la ciudad.",
    "storyTitle": "De las fuentes antiguas a la Belle Époque junto al lago",
    "imageAlt": "Ayuntamiento de Aix-les-Bains en el antiguo castillo de la plaza Maurice-Mollard",
    "story": "Aix-les-Bains nació alrededor de sus aguas termales en la orilla oriental del lago Bourget. En época romana ya existían baños y un asentamiento llamado Aquae; el Arco de Campanus y los restos vinculados a un templo de Diana recuerdan aquel pasado. Tras siglos como una pequeña localidad amurallada, el termalismo moderno renació cuando el rey Víctor Amadeo III ordenó construir un establecimiento real en 1777. En el siglo XIX, el ferrocarril y la fama de sus aguas minerales atrajeron a visitantes de toda Europa. Surgieron hoteles, villas y paseos de la Belle Époque, frecuentados por figuras como la reina Victoria y la emperatriz Isabel, conocida como Sissi. Los antiguos baños, el Ayuntamiento instalado en un antiguo castillo y el casino Grand Cercle conservan la memoria de aquella época.",
    "back": "Volver a Auvergne-Rhône-Alpes"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Aix-les-Bains – ville thermale au bord du lac du Bourget | Europe Explorer",
    "description": "Aix-les-Bains est connue pour ses thermes romains, son patrimoine Belle Époque et sa situation au bord du lac du Bourget.",
    "kicker": "Une ville thermale au bord du lac du Bourget",
    "lead": "Aix-les-Bains réunit thermes romains, architecture Belle Époque et rives du lac du Bourget au pied des montagnes alpines.",
    "support": "La carte vous mène de l’hôtel de ville et des vestiges antiques aux thermes historiques, aux promenades et au Grand Port.",
    "cta": "Explorer Aix-les-Bains sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les thermes romains et le vicus Aquae sont à l’origine de la tradition thermale de la ville.",
    "storyTitle": "Des sources antiques à la Belle Époque au bord du lac",
    "imageAlt": "Hôtel de ville d’Aix-les-Bains dans l’ancien château place Maurice-Mollard",
    "story": "Aix-les-Bains s’est développée autour de ses sources chaudes, sur la rive orientale du lac du Bourget. Des thermes et un vicus nommé Aquae existaient déjà à l’époque romaine ; l’arc de Campanus et les vestiges liés au temple de Diane rappellent cette période. Après des siècles comme petit bourg fortifié, le thermalisme moderne renaît lorsque le roi Victor-Amédée III ordonne la construction d’un établissement royal en 1777. Au XIXe siècle, le chemin de fer et la réputation des eaux attirent une clientèle internationale. Hôtels, villas et promenades de la Belle Époque se multiplient ; la reine Victoria et l’impératrice Élisabeth, dite Sissi, figurent parmi les visiteuses célèbres. Le Grand Port et les promenades relient aujourd’hui le centre thermal aux rives.",
    "back": "Retour à Auvergne-Rhône-Alpes"
  },
  "it": {
    "locale": "it_IT",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Francia",
    "title": "Aix-les-Bains – città termale sul lago del Bourget | Europe Explorer",
    "description": "Aix-les-Bains è nota per le terme romane, il patrimonio della Belle Époque e la posizione sul lago del Bourget.",
    "kicker": "Una città termale sulle rive del lago del Bourget",
    "lead": "Aix-les-Bains unisce terme romane, architettura della Belle Époque e le rive del lago del Bourget ai piedi delle Alpi.",
    "support": "La mappa conduce dal municipio e dai resti antichi alle terme storiche, alle passeggiate e al Grand Port.",
    "cta": "Esplora Aix-les-Bains sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Le terme romane e l’insediamento di Aquae diedero origine alla tradizione termale della città.",
    "storyTitle": "Dalle sorgenti antiche alla Belle Époque sul lago",
    "imageAlt": "Municipio di Aix-les-Bains nell’antico castello di Place Maurice-Mollard",
    "story": "Aix-les-Bains è cresciuta intorno alle sorgenti calde sulla riva orientale del lago del Bourget. In epoca romana esistevano già terme e un insediamento chiamato Aquae; l’Arco di Campanus e i resti legati a un tempio di Diana ricordano quel passato. Dopo secoli come piccolo borgo fortificato, il termalismo moderno rinacque quando il re Vittorio Amedeo III ordinò nel 1777 la costruzione delle terme reali. Nell’Ottocento la ferrovia e la fama delle acque minerali attirarono un pubblico internazionale. Sorsero alberghi, ville e passeggiate della Belle Époque, frequentati anche dalla regina Vittoria e dall’imperatrice Elisabetta, detta Sissi. Le terme storiche, il municipio ospitato in un antico castello e il casinò Grand Cercle conservano la memoria di quell’epoca.",
    "back": "Torna ad Auvergne-Rhône-Alpes"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankrijk",
    "title": "Aix-les-Bains – kuurstad aan het meer van Bourget | Europe Explorer",
    "description": "Aix-les-Bains staat bekend om Romeinse baden, Belle Époque-erfgoed en de ligging aan het meer van Bourget.",
    "kicker": "Een kuurstad aan het meer van Bourget",
    "lead": "Aix-les-Bains combineert Romeinse baden, Belle Époque-architectuur en de oever van het meer van Bourget aan de voet van de Alpen.",
    "support": "De kaart leidt vanaf het stadhuis en de antieke resten naar de historische thermen, promenades en de Grand Port.",
    "cta": "Ontdek Aix-les-Bains op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "De Romeinse baden en de nederzetting Aquae vormden het begin van de kuurtraditie.",
    "storyTitle": "Van antieke bronnen naar Belle Époque aan het meer",
    "imageAlt": "Stadhuis van Aix-les-Bains in het voormalige kasteel aan Place Maurice-Mollard",
    "story": "Aix-les-Bains groeide rond de warme bronnen aan de oostelijke oever van het meer van Bourget. In de Romeinse tijd waren hier al baden en een nederzetting met de naam Aquae; de Arc de Campanus en resten die met een Dianatempel worden verbonden herinneren aan die oudheid. Na eeuwen als kleine ommuurde plaats kreeg het moderne kuuroord nieuw leven toen koning Victor Amadeus III in 1777 opdracht gaf voor een koninklijk badhuis. In de negentiende eeuw brachten de spoorweg en de faam van het bronwater een internationaal publiek naar de stad. Hotels, villa’s en promenades uit de Belle Époque verrezen; onder de gasten waren koningin Victoria en keizerin Elisabeth, bekend als Sisi. De Grand Port en de promenades verbinden het kuurcentrum met de oevers.",
    "back": "Terug naar Auvergne-Rhône-Alpes"
  }
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const style="\n@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');\n:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}\n@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}\n@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n"

export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const cityName='Aix-les-Bains';const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'image':PHOTO.src,'containedInPlace':{'@type':'AdministrativeArea','name':t.region+', '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':t.region,'addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}]};const breadcrumb='<div class="crumb"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> › <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> › '+esc(cityName)+'</div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} ↗</a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="license">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story"><article><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section><section>${discovery}</section></main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${REGION_PATH}">${esc(t.back)}</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
