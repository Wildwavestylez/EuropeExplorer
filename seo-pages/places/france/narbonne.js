import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/narbonne'
const DESTINATION_ID='fr-narbonne'
const CENTER={lat:'43.1833',lon:'3.0035',zoom:'16'}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Narbonne_Cathedrale_Saint_Just.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Narbonne_Cathedrale_Saint_Just.jpg","author":"Thomas Kaffenberger","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/","width":2349,"height":2034}
const REGION_PATH='/places/france/occitanie'
const COUNTRY_PATH='/places/france'
const ALIASES=["Narbonne","Narbo Martius","Narbonne, Aude","Narbonne, Occitanie","Narbonne, France"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Occitanie",
    "country": "Francie",
    "title": "Narbonne – římské kořeny pod gotickou katedrálou | Europe Explorer",
    "description": "Objevte Narbonne: římskou Narbo Martius, Via Domitia, podzemní Horreum a nedokončenou gotickou katedrálu.",
    "kicker": "Město, kde se Řím potkává s jižní Francií",
    "lead": "Narbonne spojuje odkaz první římské kolonie v Galii s monumentální gotickou katedrálou, arcibiskupským palácem a kanálem Robine.",
    "support": "Mapa vás zavede k Via Domitia, katedrále Saint-Just-et-Saint-Pasteur, Horreu i k mostu Pont des Marchands.",
    "cta": "Prozkoumat Narbonne na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Narbo Martius byla založena roku 118 př. n. l. jako první římská kolonie v Galii.",
    "storyTitle": "Římská křižovatka a gotická silueta nad Robine",
    "imageAlt": "Gotická katedrála Saint-Just-et-Saint-Pasteur v Narbonne",
    "story": "Narbonne vyrostlo na křižovatce cest západního Středomoří. Roku 118 př. n. l. zde Římané založili Narbo Martius, první římskou kolonii v Galii. Přístav a Via Domitia spojující Itálii s Hispánií proměnily město v obchodní uzel. Antickou minulost připomíná úsek římské silnice před radnicí i podzemní Horreum, soustava skladových galerií. Středověké Narbonne se rozvíjelo na obou březích Aude; později městský tok nahradil Canal de la Robine, dnes součást světového dědictví. Nad centrem se zvedá katedrála Saint-Just-et-Saint-Pasteur, jejíž stavba začala roku 1272. Gotický chrám nebyl nikdy dokončen: otevřený chór a opěrné oblouky mu dávají zvláštní siluetu. Se sousedním arcibiskupským palácem tvoří monumentální srdce města, v němž se římská minulost potkává s jihem Francie.",
    "back": "Zpět do Occitanie"
  },
  "de": {
    "locale": "de_DE",
    "region": "Occitanie",
    "country": "Frankreich",
    "title": "Narbonne – römische Wurzeln unter einer gotischen Kathedrale | Europe Explorer",
    "description": "Entdecken Sie Narbonne: das römische Narbo Martius, die Via Domitia, das unterirdische Horreum und die unvollendete Kathedrale.",
    "kicker": "Wo Rom auf Südfrankreich trifft",
    "lead": "Narbonne bewahrt das Erbe der ersten römischen Kolonie in Gallien: Kathedrale, Erzbischöflicher Palast und Canal de la Robine prägen die Stadt.",
    "support": "Die Karte führt zur Via Domitia, zur Kathedrale Saint-Just-et-Saint-Pasteur, zum Horreum und zur Pont des Marchands.",
    "cta": "Narbonne auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Narbo Martius wurde 118 v. Chr. als erste römische Kolonie in Gallien gegründet.",
    "storyTitle": "Römischer Knotenpunkt und gotische Silhouette an der Robine",
    "imageAlt": "Die gotische Kathedrale Saint-Just-et-Saint-Pasteur in Narbonne",
    "story": "Narbonne entstand am Mittelmeer. 118 v. Chr. gründeten die Römer hier Narbo Martius, ihre erste Kolonie in Gallien. Hafen und Via Domitia nach Hispanien machten die Stadt zum Handelszentrum. An die Antike erinnern ein Abschnitt der Straße vor dem Rathaus und das unterirdische Horreum mit Lagergalerien. Das mittelalterliche Narbonne entwickelte sich an beiden Ufern der Aude; später ersetzte der Canal de la Robine den Flusslauf und gehört heute zum UNESCO-Welterbe. Über der Altstadt erhebt sich die Kathedrale Saint-Just-et-Saint-Pasteur, deren Bau 1272 begann. Das gotische Vorhaben blieb unvollendet: Der offene Chor und die Strebebögen prägen die Silhouette. Zusammen mit dem Erzbischöflichen Palast bildet die Kathedrale das Zentrum einer Stadt, in der Rom und Südfrankreich zusammentreffen.",
    "back": "Zurück nach Occitanie"
  },
  "en": {
    "locale": "en_US",
    "region": "Occitanie",
    "country": "France",
    "title": "Narbonne – Roman roots beneath a Gothic cathedral | Europe Explorer",
    "description": "Explore Narbonne: Roman Narbo Martius, the Via Domitia, the underground Horreum and its unfinished Gothic cathedral.",
    "kicker": "Where Rome meets the south of France",
    "lead": "Narbonne brings together the legacy of Gaul’s first Roman colony, a monumental Gothic cathedral, the Archbishops’ Palace and the Canal de la Robine.",
    "support": "The map guides you to the Via Domitia, Saint-Just-et-Saint-Pasteur Cathedral, the Horreum and the Pont des Marchands.",
    "cta": "Explore Narbonne on the map",
    "factLabel": "Did you know?",
    "fact": "Narbo Martius was founded in 118 BC as Rome’s first colony in Gaul.",
    "storyTitle": "A Roman crossroads beneath a Gothic skyline",
    "imageAlt": "The Gothic Cathedral of Saint-Just-et-Saint-Pasteur in Narbonne",
    "story": "Narbonne grew where routes met along the western Mediterranean. In 118 BC, Rome founded Narbo Martius here, its first colony in Gaul. Its port and the Via Domitia towards Hispania made it a crossroads. Roman traces remain in a stretch of road outside the town hall and in the Horreum, underground storage galleries. Medieval Narbonne developed on both banks of the Aude; the Canal de la Robine later replaced the urban river course and is now part of a UNESCO-listed waterway. Above the historic centre rises the Cathedral of Saint-Just-et-Saint-Pasteur, begun in 1272. The Gothic project was never completed, leaving an open choir and flying buttresses that give it a distinctive outline. Beside it, the former Archbishops’ Palace forms a heart for a city where Rome meets the south of France.",
    "back": "Back to Occitanie"
  },
  "es": {
    "locale": "es_ES",
    "region": "Occitanie",
    "country": "Francia",
    "title": "Narbonne – raíces romanas bajo una catedral gótica | Europe Explorer",
    "description": "Descubre Narbonne: la Narbo Martius romana, la Via Domitia, el Horreum subterráneo y su catedral gótica inacabada.",
    "kicker": "Donde Roma se encuentra con el sur de Francia",
    "lead": "Narbonne reúne la herencia de la primera colonia romana de la Galia con una catedral gótica y el canal de la Robine.",
    "support": "El mapa te guía a la Via Domitia, la catedral de Saint-Just-et-Saint-Pasteur, el Horreum y el Pont des Marchands.",
    "cta": "Explorar Narbonne en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "Narbo Martius fue fundada en 118 a. C. como la primera colonia romana de la Galia.",
    "storyTitle": "Una encrucijada romana bajo una silueta gótica",
    "imageAlt": "La catedral gótica de Saint-Just-et-Saint-Pasteur en Narbonne",
    "story": "Narbonne nació en un cruce de rutas del Mediterráneo occidental. En 118 a. C., Roma fundó aquí Narbo Martius, su primera colonia en la Galia. Su puerto y la Via Domitia hacia Hispania hicieron de la ciudad un punto de paso. El pasado romano sigue visible en un tramo de calzada frente al ayuntamiento y en el Horreum, galerías subterráneas de almacenamiento. La Narbona medieval creció en ambas orillas del Aude; más tarde, el canal de la Robine sustituyó el cauce y hoy forma parte del Patrimonio Mundial de la UNESCO. Sobre el centro histórico se alza la catedral de Saint-Just-et-Saint-Pasteur, iniciada en 1272. El proyecto gótico quedó inacabado: el coro abierto y los arbotantes definen su silueta. Junto al palacio arzobispal, forma el corazón de una ciudad donde Roma se une al sur.",
    "back": "Volver a Occitanie"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Occitanie",
    "country": "France",
    "title": "Narbonne – des racines romaines sous une cathédrale gothique | Europe Explorer",
    "description": "Découvrez Narbonne : Narbo Martius, la Via Domitia, l’Horreum souterrain et sa cathédrale gothique inachevée.",
    "kicker": "Là où Rome rencontre le Midi",
    "lead": "Narbonne réunit l’héritage de Narbo Martius, une cathédrale gothique monumentale, le palais des archevêques et le canal de la Robine.",
    "support": "La carte mène à la Via Domitia, à la cathédrale Saint-Just-et-Saint-Pasteur, à l’Horreum et au pont des Marchands.",
    "cta": "Explorer Narbonne sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Narbo Martius fut fondée en 118 av. J.-C. comme première colonie romaine de Gaule.",
    "storyTitle": "Un carrefour romain sous une silhouette gothique",
    "imageAlt": "La cathédrale gothique Saint-Just-et-Saint-Pasteur à Narbonne",
    "story": "Narbonne s’est développée au croisement des routes méditerranéennes. En 118 av. J.-C., Rome y fonde Narbo Martius, sa première colonie en Gaule. Son port et la Via Domitia vers l’Hispanie en font un carrefour. Cette histoire se lit dans le tronçon romain devant l’hôtel de ville et dans l’Horreum, réseau souterrain d’anciennes galeries. La ville médiévale s’étend sur les deux rives de l’Aude ; le canal de la Robine a remplacé le cours urbain du fleuve et appartient au patrimoine mondial de l’UNESCO. Au-dessus du centre ancien se dresse la cathédrale Saint-Just-et-Saint-Pasteur, commencée en 1272. Le chantier gothique ne fut jamais achevé : le chœur ouvert et les arcs-boutants dessinent sa silhouette. Avec le palais voisin, elle compose le cœur monumental d’une ville où Rome côtoie le Midi.",
    "back": "Retour à Occitanie"
  },
  "it": {
    "locale": "it_IT",
    "region": "Occitanie",
    "country": "Francia",
    "title": "Narbonne – radici romane sotto una cattedrale gotica | Europe Explorer",
    "description": "Scopri Narbonne: la romana Narbo Martius, la Via Domitia, l’Horreum sotterraneo e la cattedrale gotica incompiuta.",
    "kicker": "Dove Roma incontra il sud della Francia",
    "lead": "Narbonne unisce l’eredità della prima colonia romana in Gallia a una cattedrale gotica, al palazzo degli arcivescovi e al Canal de la Robine.",
    "support": "La mappa conduce alla Via Domitia, alla cattedrale Saint-Just-et-Saint-Pasteur, all’Horreum e al Pont des Marchands.",
    "cta": "Esplora Narbonne sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Narbo Martius fu fondata nel 118 a.C. come prima colonia romana in Gallia.",
    "storyTitle": "Un crocevia romano sotto un profilo gotico",
    "imageAlt": "La cattedrale gotica Saint-Just-et-Saint-Pasteur a Narbonne",
    "story": "Narbonne nacque a un crocevia del Mediterraneo occidentale. Nel 118 a.C. Roma fondò qui Narbo Martius, la prima colonia romana in Gallia. Porto e Via Domitia verso la Spagna resero la città un nodo importante. Il passato romano è visibile nel tratto di strada davanti al municipio e nell’Horreum, gallerie sotterranee di deposito. La città medievale crebbe sulle due rive dell’Aude; il Canal de la Robine sostituì il corso urbano del fiume e oggi fa parte del patrimonio mondiale UNESCO. Sopra il centro storico si innalza la cattedrale Saint-Just-et-Saint-Pasteur, iniziata nel 1272. Il progetto gotico non fu completato: il coro aperto e gli archi rampanti ne definiscono il profilo. Con il palazzo degli arcivescovi, la cattedrale forma il cuore della città, dove Roma incontra il sud.",
    "back": "Torna a Occitanie"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Occitanie",
    "country": "Frankrijk",
    "title": "Narbonne – Romeinse wortels onder een gotische kathedraal | Europe Explorer",
    "description": "Ontdek Narbonne: het Romeinse Narbo Martius, de Via Domitia, het ondergrondse Horreum en de onvoltooide gotische kathedraal.",
    "kicker": "Waar Rome Zuid-Frankrijk ontmoet",
    "lead": "Narbonne verbindt het erfgoed van de eerste Romeinse kolonie in Gallië met de gotische kathedraal, het paleis en het Canal de la Robine.",
    "support": "De kaart leidt naar de Via Domitia, de kathedraal Saint-Just-et-Saint-Pasteur, het Horreum en de Pont des Marchands.",
    "cta": "Ontdek Narbonne op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "Narbo Martius werd in 118 v.Chr. gesticht als de eerste Romeinse kolonie in Gallië.",
    "storyTitle": "Een Romeins kruispunt onder een gotische skyline",
    "imageAlt": "De gotische kathedraal Saint-Just-et-Saint-Pasteur in Narbonne",
    "story": "Narbonne groeide op een kruispunt aan de westelijke Middellandse Zee. In 118 v.Chr. stichtten de Romeinen hier Narbo Martius, hun eerste kolonie in Gallië. De haven en Via Domitia richting Hispania maakten de stad tot een knooppunt. Het Romeinse verleden is zichtbaar in een stuk weg voor het stadhuis en in het Horreum, ondergrondse opslaggalerijen. Het middeleeuwse Narbonne ontwikkelde zich aan beide oevers van de Aude; later verving het Canal de la Robine de rivierloop door de stad en behoort het nu tot UNESCO-werelderfgoed. Boven het centrum staat de kathedraal Saint-Just-et-Saint-Pasteur, gebouwd vanaf 1272. Het gotische project werd nooit voltooid: het open koor en de hoge luchtbogen geven het gebouw een eigen silhouet. Met het voormalige paleis vormt de kathedraal het hart.",
    "back": "Terug naar Occitanie"
  }
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const style="\n@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');\n:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}\n@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}\n@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n"

export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const cityName='Narbonne';const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'image':PHOTO.src,'containedInPlace':{'@type':'AdministrativeArea','name':t.region+', '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':t.region,'addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}]};const breadcrumb='<div class="crumb"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> › <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> › '+esc(cityName)+'</div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} ↗</a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="license">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story"><article><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section><section>${discovery}</section></main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${REGION_PATH}">${esc(t.back)}</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
