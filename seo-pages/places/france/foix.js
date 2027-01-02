import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/foix'
const DESTINATION_ID='fr-foix'
const CENTER={lat:'42.965747',lon:'1.605181',zoom:'16'}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/France_Occitanie_09_Foix_01.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:France_Occitanie_09_Foix_01.jpg","author":"Calips","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/","width":6016,"height":4016}
const REGION_PATH='/places/france/occitanie'
const COUNTRY_PATH='/places/france'
const ALIASES=["Foix","Fois","Foix, Ariège","Foix, Occitanie","Foix, France"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Occitanie",
    "country": "Francie",
    "title": "Foix – středověký hrad nad soutokem pyrenejských řek | Europe Explorer",
    "description": "Foix zve k hradu hrabat, hrázděným uličkám a příběhu někdejšího hrabství v podhůří Pyrenejí.",
    "kicker": "Tři věže nad řekami Ariège a Arget",
    "lead": "Foix je malé historické město, jehož siluetu určuje hrad hrabat se třemi věžemi na skalním ostrohu nad soutokem řek.",
    "support": "Mapa vás zavede k hradu, opatství Saint-Volusien i do středověkých ulic starého Foix.",
    "cta": "Prozkoumat Foix na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Hrad Foix je chráněnou francouzskou historickou památkou od roku 1840.",
    "storyTitle": "Hraběcí hrad a město pod jeho skalou",
    "imageAlt": "Středověký hrad hrabat z Foix se třemi věžemi nad městem",
    "story": "Foix se rozvíjelo pod skalním ostrohem s hradem hrabat z Foix. Římané využili polohu nad soutokem Ariège a Arget, ale městský život se rozvinul ve středověku kolem opatství Saint-Volusien, jehož počátky sahají do 9. století. Hrad, doložený před rokem 1000, se stal sídlem mocného hrabství a politickým centrem podhůří Pyrenejí. Jeho tři věže připomínají Gastona Féba, hraběte, vojevůdce a autora loveckého traktátu. Ve starém městě se dochovaly hrázděné domy, úzké průchody a náměstí spojená s někdejším obchodním životem. Roku 1790 se Foix stalo správním střediskem nového departementu Ariège. Dnes historické jádro propojuje středověké dědictví s říční krajinou, Pyrenejemi a horskou krajinou v kraji.",
    "back": "Zpět do Occitanie"
  },
  "de": {
    "locale": "de_DE",
    "region": "Occitanie",
    "country": "Frankreich",
    "title": "Foix – Grafenburg und mittelalterliche Gassen am Pyrenäenrand | Europe Explorer",
    "description": "Foix verbindet die Burg der Grafen, historische Fachwerkgassen und die Landschaft am Fuß der Pyrenäen.",
    "kicker": "Drei Türme über Ariège und Arget",
    "lead": "Foix ist eine kleine historische Stadt, deren Silhouette von der dreitürmigen Grafenburg auf einem Felsvorsprung geprägt wird.",
    "support": "Die Karte führt zur Burg, zur Abtei Saint-Volusien und durch die mittelalterlichen Gassen der Altstadt.",
    "cta": "Foix auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Die Burg von Foix steht seit 1840 unter französischem Denkmalschutz.",
    "storyTitle": "Die Grafenburg und die Stadt zu ihren Füßen",
    "imageAlt": "Die mittelalterliche Burg der Grafen von Foix mit ihren drei Türmen über der Stadt",
    "story": "Foix entwickelte sich unterhalb des Felsvorsprungs mit der Burg der Grafen von Foix. Die Römer nutzten die Lage über dem Zusammenfluss von Ariège und Arget; das mittelalterliche Stadtleben entfaltete sich rund um die Abtei Saint-Volusien, deren Ursprünge ins 9. Jahrhundert zurückreichen. Die vor dem Jahr 1000 erwähnte Burg wurde Sitz einer mächtigen Grafschaft am Rand der Pyrenäen. Ihre drei Türme erinnern an Gaston Fébus, Graf, Heerführer und Verfasser eines berühmten Jagdtraktats. In der Altstadt sind Fachwerkhäuser, enge Gassen, Durchgänge und Plätze erhalten, die vom früheren Handelsleben erzählen. 1790 wurde Foix Verwaltungssitz des neuen Départements Ariège. Heute verbindet das historische Zentrum mittelalterliches Erbe mit Flusslandschaften und den nahen Pyrenäen.",
    "back": "Zurück nach Occitanie"
  },
  "en": {
    "locale": "en_US",
    "region": "Occitanie",
    "country": "France",
    "title": "Foix – the Counts’ castle above the Ariège valley | Europe Explorer",
    "description": "Discover Foix through its medieval castle, timber-framed lanes and the historic county at the foot of the Pyrenees.",
    "kicker": "Three towers above two rivers",
    "lead": "Foix is a compact historic town defined by the castle of the Counts of Foix, rising on a rocky spur above two rivers.",
    "support": "The map leads from the castle to Saint-Volusien Abbey and the lanes of the medieval centre.",
    "cta": "Explore Foix on the map",
    "factLabel": "Did you know?",
    "fact": "The Château de Foix has been protected as a French historic monument since 1840.",
    "storyTitle": "A counts’ fortress above a medieval town",
    "imageAlt": "The three towers of the medieval Château de Foix rising above the town",
    "story": "Foix grew beneath the rocky spur crowned by the castle of the Counts of Foix. The Romans valued its position above the meeting of the Ariège and Arget rivers; the medieval town later developed around Saint-Volusien Abbey, founded in the ninth century. Recorded before the year 1000, the castle became the seat of a powerful county on the edge of the Pyrenees. Its three towers recall Gaston Fébus, the count and military leader who wrote a celebrated hunting treatise. In the old town, half-timbered houses, narrow lanes, covered passages and small squares preserve traces of former commercial life. In 1790 Foix became the administrative capital of the new Ariège department. Today, its historic heart links medieval architecture with riverside streets and nearby mountains.",
    "back": "Back to Occitanie"
  },
  "es": {
    "locale": "es_ES",
    "region": "Occitanie",
    "country": "Francia",
    "title": "Foix – el castillo de los condes al pie de los Pirineos | Europe Explorer",
    "description": "Descubre Foix, su castillo medieval, las calles con entramado de madera y la historia del antiguo condado.",
    "kicker": "Tres torres sobre dos ríos",
    "lead": "Foix es una pequeña ciudad histórica dominada por el castillo de los condes, levantado sobre un espolón rocoso.",
    "support": "El mapa conecta el castillo, la abadía de Saint-Volusien y las calles medievales del casco antiguo.",
    "cta": "Explorar Foix en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "El castillo de Foix está protegido como monumento histórico francés desde 1840.",
    "storyTitle": "La fortaleza condal y la ciudad a sus pies",
    "imageAlt": "Las tres torres del castillo medieval de los condes de Foix sobre la ciudad",
    "story": "Foix creció al pie del espolón rocoso coronado por el castillo de los condes de Foix. Los romanos aprovecharon su posición sobre la confluencia de los ríos Ariège y Arget; la ciudad medieval se desarrolló después alrededor de la abadía de Saint-Volusien, cuyos orígenes se remontan al siglo IX. El castillo, documentado antes del año 1000, fue sede de un poderoso condado al pie de los Pirineos. Sus tres torres evocan a Gaston Fébus, conde y jefe militar, autor de un célebre tratado de caza. En el casco antiguo se conservan casas con entramado de madera, callejuelas, pasajes y plazas que recuerdan la antigua actividad comercial. En 1790 Foix fue elegida capital del nuevo departamento de Ariège. Hoy, su centro histórico une el legado medieval con los ríos y las montañas cercanas.",
    "back": "Volver a Occitanie"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Occitanie",
    "country": "France",
    "title": "Foix – château des comtes et ruelles médiévales en Ariège | Europe Explorer",
    "description": "Découvrez Foix, son château médiéval, ses maisons à colombages et l’histoire du comté au pied des Pyrénées.",
    "kicker": "Trois tours au-dessus de deux rivières",
    "lead": "Foix est une petite ville historique dominée par le château des comtes, dressé sur un éperon rocheux.",
    "support": "La carte relie le château, l’abbatiale Saint-Volusien et les ruelles du centre médiéval.",
    "cta": "Explorer Foix sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le château de Foix est classé monument historique depuis 1840.",
    "storyTitle": "Le château comtal et la ville à ses pieds",
    "imageAlt": "Les trois tours du château médiéval des comtes de Foix dominant la ville",
    "story": "Foix s’est développée au pied de l’éperon rocheux dominé par le château des comtes de Foix. Les Romains avaient exploité cette position au-dessus du confluent de l’Ariège et de l’Arget ; la ville médiévale prit forme autour de l’abbatiale Saint-Volusien, dont les origines remontent au IXe siècle. Attesté avant l’an mil, le château devint le siège d’un puissant comté au pied des Pyrénées. Ses trois tours évoquent Gaston Fébus, comte et chef militaire, connu aussi pour son traité de chasse. Dans le vieux centre, maisons à colombages, ruelles, passages et places gardent la mémoire de l’activité marchande. En 1790, Foix devint le chef-lieu du nouveau département de l’Ariège. Aujourd’hui, son cœur historique associe patrimoine médiéval, paysages de rivière et montagnes pyrénéennes.",
    "back": "Retour à Occitanie"
  },
  "it": {
    "locale": "it_IT",
    "region": "Occitanie",
    "country": "Francia",
    "title": "Foix – il castello dei conti tra le valli dei Pirenei | Europe Explorer",
    "description": "Scopri Foix attraverso il castello medievale, i vicoli a graticcio e la storia dell’antica contea.",
    "kicker": "Tre torri sopra due fiumi",
    "lead": "Foix è una piccola città storica dominata dal castello dei conti, costruito su uno sperone roccioso.",
    "support": "La mappa conduce al castello, all’abbazia di Saint-Volusien e alle vie medievali del centro.",
    "cta": "Esplora Foix sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Il castello di Foix è monumento storico protetto in Francia dal 1840.",
    "storyTitle": "Il castello comitale e la città ai suoi piedi",
    "imageAlt": "Le tre torri del castello medievale dei conti di Foix sopra la città",
    "story": "Foix si sviluppò ai piedi dello sperone roccioso dominato dal castello dei conti di Foix. I Romani avevano riconosciuto il valore della posizione sopra la confluenza dei fiumi Ariège e Arget; la città medievale crebbe attorno all’abbazia di Saint-Volusien, le cui origini risalgono al IX secolo. Il castello, attestato prima dell’anno Mille, divenne sede di una potente contea ai margini dei Pirenei. Le tre torri ricordano Gaston Fébus, conte e comandante militare, autore di un celebre trattato sulla caccia. Nel centro antico si conservano case a graticcio, vicoli, passaggi coperti e piazzette legate alla vita commerciale. Nel 1790 Foix divenne capoluogo del nuovo dipartimento dell’Ariège. Oggi il nucleo storico unisce testimonianze medievali, rive fluviali e paesaggi montani.",
    "back": "Torna a Occitanie"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Occitanie",
    "country": "Frankrijk",
    "title": "Foix – het kasteel van de graven aan de voet van de Pyreneeën | Europe Explorer",
    "description": "Ontdek Foix met het middeleeuwse kasteel, vakwerkstraatjes en de geschiedenis van het oude graafschap.",
    "kicker": "Drie torens boven twee rivieren",
    "lead": "Foix is een historische stad met het kasteel van de graven op een rots boven de samenvloeiing van twee rivieren.",
    "support": "De kaart voert langs het kasteel, de abdijkerk Saint-Volusien en de middeleeuwse straten.",
    "cta": "Ontdek Foix op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "Het kasteel van Foix is sinds 1840 beschermd als Frans historisch monument.",
    "storyTitle": "Het grafelijke kasteel en de stad aan zijn voet",
    "imageAlt": "De drie torens van het middeleeuwse kasteel van de graven van Foix boven de stad",
    "story": "Foix groeide aan de voet van de rots met het kasteel van de graven van Foix. De Romeinen benutten de ligging boven de samenvloeiing van de Ariège en de Arget; de middeleeuwse stad ontwikkelde zich rond de abdijkerk Saint-Volusien, waarvan de oorsprong teruggaat tot de negende eeuw. Het kasteel, al vóór het jaar 1000 vermeld, werd de zetel van een machtig graafschap aan de rand van de Pyreneeën. De drie torens herinneren aan Gaston Fébus, graaf en legeraanvoerder, die ook een beroemd jachthandboek schreef. In de oude stad zijn vakwerkhuizen, smalle stegen, doorgangen en pleinen bewaard als sporen van het vroegere handelsleven. In 1790 werd Foix de hoofdstad van het nieuwe departement Ariège. Vandaag verbindt het historische centrum middeleeuws erfgoed met rivieroevers en de Pyreneeën.",
    "back": "Terug naar Occitanie"
  }
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const style="\n@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');\n:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}\n@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}\n@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n"

export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const cityName='Foix';const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'image':PHOTO.src,'containedInPlace':{'@type':'AdministrativeArea','name':t.region+', '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':t.region,'addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}]};const breadcrumb='<div class="crumb"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> › <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> › '+esc(cityName)+'</div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} ↗</a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="license">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story"><article><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section><section>${discovery}</section></main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${REGION_PATH}">${esc(t.back)}</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
