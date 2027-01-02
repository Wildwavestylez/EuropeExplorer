import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/chambery'
const DESTINATION_ID='fr-chambery'
const CENTER={lat:'45.5663',lon:'5.9204',zoom:'16'}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Toits_centre_historique_de_Chamb%C3%A9ry_%28septembre_2025%29.JPG?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Toits_centre_historique_de_Chamb%C3%A9ry_(septembre_2025).JPG","author":"Florian Pépellin","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":3264,"height":2448}
const REGION_PATH='/places/france/auvergne-rhone-alpes'
const COUNTRY_PATH='/places/france'
const ALIASES=["Chambéry","Chambery","Chambéry, France","Chambéry, Savoie","Chambéry, Auvergne-Rhône-Alpes"]
const T=const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Francie",
    "title": "Chambéry – bývalé hlavní město Savojského vévodství | Europe Explorer",
    "description": "Chambéry bývalo sídlem savojských vévodů. Objevte hrad, historické allées, Fontaine des Éléphants a uličky starého města.",
    "kicker": "Bývalé hlavní město Savojského vévodství",
    "lead": "Chambéry spojuje savojskou historii, italsky laděné staré město a alpskou polohu na křižovatce cest.",
    "support": "Mapa vás provede od hradu savojských vévodů přes podloubí starého města k Fontaine des Éléphants.",
    "cta": "Prozkoumat Chambéry na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Chambéry bylo po staletí sídlem savojských hrabat a vévodů.",
    "storyTitle": "Od středověkého sídla k živému alpskému městu",
    "imageAlt": "Střechy historického centra Chambéry z věže hradu",
    "story": "Chambéry vyrostlo na důležité křižovatce cest mezi údolím Rhôny, Alpami a Itálií. V antice se v okolí připomíná sídlo Lemencum, ale středověké město se rozvinulo pod kopcem Montjay. Ve 13. století získali nad městem vládu savojští hrabata a Chambéry se stalo jejich sídlem i správním centrem. Hrad vévodů savojských dodnes připomíná politický význam města; jeho areál se postupně proměňoval z pevnosti v knížecí rezidenci a dnes v něm sídlí část veřejné správy. Historické centrum si zachovalo úzké ulice, podloubí a skryté průchody zvané allées, které propojují dvory za měšťanskými domy. Na náměstích se potkává italský vliv savojské architektury s každodenním životem kaváren a obchodů. Hrad a staré uličky zůstávají přirozeným výchozím bodem pro poznávání města.",
    "back": "Zpět do Auvergne-Rhône-Alpes"
  },
  "de": {
    "locale": "de_DE",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankreich",
    "title": "Chambéry – ehemalige Hauptstadt Savoyens | Europe Explorer",
    "description": "Chambéry war Residenz der Herzöge von Savoyen. Entdecken Sie das Schloss, die historischen Allées und den Elefantenbrunnen.",
    "kicker": "Die frühere Hauptstadt der Savoyer",
    "lead": "Chambéry verbindet savoyische Geschichte, eine italienisch geprägte Altstadt und seine alpine Lage an alten Verkehrswegen.",
    "support": "Die Karte führt vom Schloss der Herzöge von Savoyen durch die Arkaden der Altstadt bis zum Elefantenbrunnen.",
    "cta": "Chambéry auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Chambéry war jahrhundertelang Residenz der Grafen und Herzöge von Savoyen.",
    "storyTitle": "Von der mittelalterlichen Residenz zur lebendigen Alpenstadt",
    "imageAlt": "Dächer der Altstadt von Chambéry vom Schlossturm",
    "story": "Chambéry entwickelte sich an einer wichtigen Kreuzung zwischen dem Rhônetal, den Alpen und Italien. In der Antike ist in der Umgebung der Ort Lemencum belegt; die mittelalterliche Stadt wuchs jedoch am Fuß des Hügels Montjay. Im 13. Jahrhundert erlangten die Grafen von Savoyen die Herrschaft und machten Chambéry zu ihrer Residenz und Verwaltungsstadt. Das Schloss der Herzöge von Savoyen erinnert bis heute an diese politische Bedeutung. Die Anlage wandelte sich von einer Festung zu einer fürstlichen Residenz und beherbergt heute Teile der öffentlichen Verwaltung. Die Altstadt bewahrt enge Gassen, Arkaden und versteckte Durchgänge, die Allées, welche Innenhöfe hinter den Bürgerhäusern verbinden.",
    "back": "Zurück nach Auvergne-Rhône-Alpes"
  },
  "en": {
    "locale": "en_US",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Chambéry – former capital of the Savoy states | Europe Explorer",
    "description": "Chambéry was once the residence of the dukes of Savoy. Discover its château, historic allées, Elephant Fountain and old-town lanes.",
    "kicker": "The former capital of the Savoy states",
    "lead": "Chambéry combines Savoyard history, an Italian-influenced old town and an Alpine setting at a historic crossroads.",
    "support": "The map guides you from the Château des Ducs de Savoie through the old town’s arcades to the Elephant Fountain.",
    "cta": "Explore Chambéry on the map",
    "factLabel": "Did you know?",
    "fact": "Chambéry served for centuries as the residence of the counts and dukes of Savoy.",
    "storyTitle": "From medieval residence to lively Alpine city",
    "imageAlt": "Historic rooftops of Chambéry viewed from the castle tower",
    "story": "Chambéry grew at an important crossroads linking the Rhône valley, the Alps and Italy. The ancient settlement of Lemencum is recorded nearby, while the medieval town developed below Montjay hill. In the thirteenth century the counts of Savoy acquired control and made Chambéry their residence and administrative centre. The Château des Ducs de Savoie still reflects that political role. It evolved from a fortress into a princely residence and today houses parts of the public administration. The old town preserves narrow lanes, arcades and hidden passages known as allées, which connect courtyards behind merchant houses. Its squares blend the Italian influence of Savoyard architecture with the everyday rhythm of cafés and shops.",
    "back": "Back to Auvergne-Rhône-Alpes"
  },
  "es": {
    "locale": "es_ES",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Francia",
    "title": "Chambéry – antigua capital de los Estados de Saboya | Europe Explorer",
    "description": "Chambéry fue residencia de los duques de Saboya. Descubre su castillo, las allées históricas, la Fuente de los Elefantes y el casco antiguo.",
    "kicker": "La antigua capital de los Estados de Saboya",
    "lead": "Chambéry reúne la historia saboyana, un casco antiguo de influencia italiana y una ubicación alpina en un cruce histórico.",
    "support": "El mapa te guía desde el castillo de los duques de Saboya por los soportales del casco antiguo hasta la Fuente de los Elefantes.",
    "cta": "Explorar Chambéry en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "Chambéry fue durante siglos residencia de los condes y duques de Saboya.",
    "storyTitle": "De residencia medieval a ciudad alpina viva",
    "imageAlt": "Tejados del centro histórico de Chambéry desde la torre del castillo",
    "story": "Chambéry creció en un cruce de caminos que unía el valle del Ródano, los Alpes e Italia. En la Antigüedad se documenta cerca el asentamiento de Lemencum, mientras que la ciudad medieval se desarrolló al pie de la colina de Montjay. En el siglo XIII los condes de Saboya tomaron el control y convirtieron Chambéry en su residencia y centro administrativo. El Château des Ducs de Savoie sigue recordando ese papel político. El recinto pasó de fortaleza a residencia principesca y hoy alberga parte de la administración pública. El casco antiguo conserva calles estrechas, soportales y pasajes escondidos llamados allées, que conectan patios interiores detrás de las casas históricas. Sus plazas combinan la influencia italiana de la arquitectura saboyana con la vida cotidiana de cafés y comercios.",
    "back": "Volver a Auvergne-Rhône-Alpes"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Chambéry – ancienne capitale des États de Savoie | Europe Explorer",
    "description": "Chambéry fut la résidence des ducs de Savoie. Découvrez son château, ses allées historiques, la fontaine des Éléphants et le centre ancien.",
    "kicker": "L’ancienne capitale des États de Savoie",
    "lead": "Chambéry associe histoire savoyarde, centre ancien d’influence italienne et situation alpine au croisement des routes.",
    "support": "La carte vous mène du château des ducs de Savoie aux allées du centre ancien, puis à la fontaine des Éléphants.",
    "cta": "Explorer Chambéry sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Chambéry fut pendant des siècles la résidence des comtes puis des ducs de Savoie.",
    "storyTitle": "D’une résidence médiévale à une ville alpine vivante",
    "imageAlt": "Toits du centre historique de Chambéry vus depuis le château",
    "story": "Chambéry s’est développée à un carrefour important entre la vallée du Rhône, les Alpes et l’Italie. Dans l’Antiquité, le site voisin de Lemencum est attesté, tandis que la ville médiévale prend forme au pied de la colline de Montjay. Au XIIIe siècle, les comtes de Savoie acquièrent les droits seigneuriaux et font de Chambéry leur résidence et leur centre administratif. Le château des ducs de Savoie rappelle encore ce rôle politique. D’abord forteresse, il devient résidence princière et accueille aujourd’hui une partie des services publics. Le centre ancien conserve des rues étroites, des arcades et des passages discrets appelés allées, qui relient les cours intérieures des hôtels particuliers.",
    "back": "Retour à Auvergne-Rhône-Alpes"
  },
  "it": {
    "locale": "it_IT",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Francia",
    "title": "Chambéry – antica capitale degli Stati di Savoia | Europe Explorer",
    "description": "Chambéry fu residenza dei duchi di Savoia. Scopri il castello, le allées storiche, la Fontana degli Elefanti e il centro antico.",
    "kicker": "L’antica capitale degli Stati di Savoia",
    "lead": "Chambéry unisce la storia sabauda, un centro antico dall’influenza italiana e una posizione alpina su antiche vie di passaggio.",
    "support": "La mappa conduce dal castello dei duchi di Savoia attraverso i portici del centro storico fino alla Fontana degli Elefanti.",
    "cta": "Esplora Chambéry sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Per secoli Chambéry fu la residenza dei conti e dei duchi di Savoia.",
    "storyTitle": "Da residenza medievale a vivace città alpina",
    "imageAlt": "Tetti del centro storico di Chambéry visti dalla torre del castello",
    "story": "Chambéry si è sviluppata in un importante crocevia tra la valle del Rodano, le Alpi e l’Italia. Nell’antichità è attestato nelle vicinanze l’insediamento di Lemencum, mentre la città medievale nacque ai piedi della collina di Montjay. Nel XIII secolo i conti di Savoia acquisirono i diritti sulla città e fecero di Chambéry la loro residenza e il centro amministrativo dei domini. Il Castello dei Duchi di Savoia ricorda ancora questo ruolo politico. Nato come fortezza, divenne una residenza principesca e oggi ospita parte dell’amministrazione pubblica. Il centro storico conserva vicoli, portici e passaggi nascosti chiamati allées, che collegano i cortili interni delle dimore. Le piazze uniscono l’influenza italiana dell’architettura savoiarda alla vita quotidiana di caffè e negozi.",
    "back": "Torna ad Auvergne-Rhône-Alpes"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankrijk",
    "title": "Chambéry – voormalige hoofdstad van Savoye | Europe Explorer",
    "description": "Chambéry was de residentie van de hertogen van Savoye. Ontdek het kasteel, de historische allées en de Olifantenfontein.",
    "kicker": "De voormalige hoofdstad van Savoye",
    "lead": "Chambéry combineert de geschiedenis van Savoye, een oud centrum met Italiaanse invloeden en een Alpenligging op historische routes.",
    "support": "De kaart leidt vanaf het kasteel van de hertogen van Savoye door de arcades van de oude stad naar de Olifantenfontein.",
    "cta": "Ontdek Chambéry op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "Chambéry was eeuwenlang de residentie van de graven en hertogen van Savoye.",
    "storyTitle": "Van middeleeuwse residentie naar levendige Alpenstad",
    "imageAlt": "Daken van het historische centrum van Chambéry vanaf de kasteeltoren",
    "story": "Chambéry groeide op een belangrijk kruispunt tussen het Rhône-dal, de Alpen en Italië. In de oudheid wordt in de omgeving de nederzetting Lemencum vermeld, terwijl de middeleeuwse stad zich onder de heuvel Montjay ontwikkelde. In de dertiende eeuw kregen de graven van Savoye de macht en maakten zij Chambéry tot hun residentie en bestuurlijk centrum. Het Château des Ducs de Savoie herinnert nog altijd aan die politieke rol. Het complex veranderde van een vesting in een vorstelijke residentie en huisvest tegenwoordig delen van het openbaar bestuur. De oude stad bewaart smalle straten, arcades en verborgen doorgangen, de allées, die binnenplaatsen achter historische huizen met elkaar verbinden.",
    "back": "Terug naar Auvergne-Rhône-Alpes"
  }
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const style="\n@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');\n:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}\n@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}\n@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n"

export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const cityName='Chambéry';const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'image':PHOTO.src,'containedInPlace':{'@type':'AdministrativeArea','name':t.region+', '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':t.region,'addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}]};const breadcrumb='<div class="crumb"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> › <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> › '+esc(cityName)+'</div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} ↗</a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="license">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story"><article><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section><section>${discovery}</section></main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${REGION_PATH}">${esc(t.back)}</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
