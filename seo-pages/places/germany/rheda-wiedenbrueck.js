import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE="https://europe-explorer.org"
const SLUG="/places/germany/rheda-wiedenbrueck"
const DESTINATION_ID="de-rheda-wiedenbrueck"
const CENTER={"lat":"51.8420","lon":"8.3210","zoom":"15"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/01_Schloss_Rheda.jpg","filePage":"https://commons.wikimedia.org/wiki/File:01_Schloss_Rheda.jpg","author":"Chris06","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"}
const REGION_PATH="/places/germany/nordrhein-westfalen"
const COUNTRY_PATH="/places/germany"
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "country": "Německo",
    "region": "Severní Porýní-Vestfálsko",
    "title": "Rheda-Wiedenbrück – dvě historická města, zámek a zelená krajina Ems | Europe Explorer",
    "description": "Objevte Rheda-Wiedenbrück: dvě historická jádra, vodní zámek Rheda, hrázděné domy ve Wiedenbrücku a park Flora Westfalica podél Ems.",
    "kicker": "Dvě stará města, která spojila řeka, park a společný příběh",
    "lead": "Rheda-Wiedenbrück je neobvyklá dvojměstská krajina: středověký zámek v Rhedě, malebné hrázděné uličky Wiedenbrücku a zelený pás Flora Westfalica, který obě historická centra propojuje podél řeky Ems.",
    "support": "Další zajímavosti z města i okolí postupně doplňujeme na mapu Europe Exploreru.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Dvě historická jádra a zelená spojnice podél Ems",
    "factLabel": "Věděli jste?",
    "fact": "Wiedenbrück získal tržní, mincovní a celní práva už v roce 952; dnešní město vzniklo spojením Rhedy a Wiedenbrücku v roce 1970.",
    "imageAlt": "Vodní zámek Schloss Rheda v Rheda-Wiedenbrücku",
    "story": "Rheda-Wiedenbrück je městem se dvěma historickými srdci. Wiedenbrück má kořeny sahající nejméně do 10. století, kdy mu císař Otto I. udělil tržní, mincovní a celní práva. Jeho staré uličky si dodnes uchovávají souvislé soubory hrázděných domů, někdejších obchodních a řemeslnických sídel. Rheda se rozvíjela ve stínu vodního hradu, jehož počátky se kladou přibližně do 12. století a který se později stal rezidencí rodu Bentheim-Tecklenburg. Obě města měla dlouho vlastní identitu; teprve roku 1970 byla spojena do dnešní obce. Jejich rozdílné příběhy dnes propojuje řeka Ems a Flora Westfalica, parkový areál vzniklý po zahradní výstavě v roce 1988. Přibližně tři kilometry cest vedou od zámeckého prostředí přes vodní plochy, květinové výsadby a klidná zákoutí až k Wiedenbrücku. Město tak nabízí ne jeden monumentální střed, ale příjemnou cestu mezi dvěma starými městy a zelenou krajinou.",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "country": "Deutschland",
    "region": "Nordrhein-Westfalen",
    "title": "Rheda-Wiedenbrück – zwei Altstädte, Schloss und grüne Emslandschaft | Europe Explorer",
    "description": "Entdecken Sie Rheda-Wiedenbrück mit zwei historischen Stadtkernen, Wasserschloss Rheda, Fachwerk in Wiedenbrück und dem Flora-Westfalica-Park an der Ems.",
    "kicker": "Zwei alte Städte, verbunden durch Fluss, Park und gemeinsame Geschichte",
    "lead": "Rheda-Wiedenbrück ist eine besondere Doppelstadt: die mittelalterliche Wasserburg in Rheda, verwinkelte Fachwerkgassen in Wiedenbrück und die grüne Flora Westfalica, die beide historischen Zentren entlang der Ems verbindet.",
    "support": "Weitere Sehenswürdigkeiten der Stadt und Umgebung ergänzen wir nach und nach auf der Europe-Explorer-Karte.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Zwei historische Kerne und ein grünes Band an der Ems",
    "factLabel": "Schon gewusst?",
    "fact": "Wiedenbrück erhielt Markt-, Münz- und Zollrechte bereits 952; die heutige Stadt entstand 1970 aus dem Zusammenschluss von Rheda und Wiedenbrück.",
    "imageAlt": "Wasserschloss Schloss Rheda in Rheda-Wiedenbrück",
    "story": "Rheda-Wiedenbrück besitzt zwei historische Herzen. Wiedenbrücks Geschichte reicht mindestens bis ins 10. Jahrhundert zurück, als Kaiser Otto I. dem Ort Markt-, Münz- und Zollrechte verlieh. In den alten Gassen sind bis heute zusammenhängende Fachwerkensembles erhalten, einst Wohn- und Geschäftshäuser von Händlern und Handwerkern. Rheda entwickelte sich im Schatten einer Wasserburg, deren Anfänge um das 12. Jahrhundert liegen und die später zur Residenz des Hauses Bentheim-Tecklenburg wurde. Lange bewahrten beide Orte ihre eigene Identität; erst 1970 wurden sie zur heutigen Stadt vereint. Ihre unterschiedlichen Geschichten verbindet heute die Ems mit der Flora Westfalica, einer Parklandschaft, die nach der Landesgartenschau 1988 entstand. Rund drei Kilometer Wege führen vom Schlossumfeld über Wasserflächen, Blumenbeete und ruhige Naturbereiche bis nach Wiedenbrück. So bietet die Stadt keinen einzigen monumentalen Mittelpunkt, sondern einen entspannten Weg zwischen zwei alten Stadtkernen und viel Grün.",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_GB",
    "country": "Germany",
    "region": "North Rhine-Westphalia",
    "title": "Rheda-Wiedenbrück – two historic centres, a castle and the green Ems valley | Europe Explorer",
    "description": "Discover Rheda-Wiedenbrück: two old town centres, Schloss Rheda, timber-framed streets in Wiedenbrück and the Flora Westfalica park along the Ems.",
    "kicker": "Two old towns joined by a river, a park and a shared story",
    "lead": "Rheda-Wiedenbrück is a distinctive twin town: the medieval water castle in Rheda, charming timber-framed lanes in Wiedenbrück and the green Flora Westfalica park linking both historic centres along the River Ems.",
    "support": "More places of interest in the town and surrounding area are gradually being added to the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "Two historic centres and a green corridor beside the Ems",
    "factLabel": "Did you know?",
    "fact": "Wiedenbrück received market, minting and toll rights as early as 952; today’s town was formed by merging Rheda and Wiedenbrück in 1970.",
    "imageAlt": "The water castle Schloss Rheda in Rheda-Wiedenbrück",
    "story": "Rheda-Wiedenbrück has two historic hearts. Wiedenbrück’s roots reach at least into the tenth century, when Emperor Otto I granted it market, minting and toll rights. Its old lanes still preserve stretches of timber-framed houses, once homes and workplaces of merchants and craftspeople. Rheda grew in the shadow of a moated castle whose origins date to around the twelfth century and which later became the residence of the Bentheim-Tecklenburg family. The two towns kept distinct identities for centuries; only in 1970 were they united as today’s municipality. Their different histories are now connected by the River Ems and Flora Westfalica, a parkland created after the 1988 State Garden Show. Around three kilometres of paths lead from the castle setting past water, flower beds and quiet green spaces towards Wiedenbrück. Rather than one monumental centre, the town offers a gentle route between two old towns and a landscape of parks and river scenery.",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "country": "Alemania",
    "region": "Renania del Norte-Westfalia",
    "title": "Rheda-Wiedenbrück – dos cascos históricos, un castillo y el paisaje verde del Ems | Europe Explorer",
    "description": "Descubre Rheda-Wiedenbrück: dos centros históricos, el castillo de Rheda, casas entramadas en Wiedenbrück y el parque Flora Westfalica junto al Ems.",
    "kicker": "Dos ciudades antiguas unidas por un río, un parque y una historia común",
    "lead": "Rheda-Wiedenbrück es una singular ciudad doble: el castillo medieval de Rheda, las callejuelas entramadas de Wiedenbrück y el espacio verde de Flora Westfalica, que enlaza ambos centros históricos junto al río Ems.",
    "support": "Estamos incorporando poco a poco al mapa de Europe Explorer más lugares de interés de la ciudad y sus alrededores.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Dos centros históricos y un corredor verde junto al Ems",
    "factLabel": "¿Sabías que…?",
    "fact": "Wiedenbrück recibió derechos de mercado, acuñación y peaje en 952; la ciudad actual nació en 1970 al unirse Rheda y Wiedenbrück.",
    "imageAlt": "El castillo con foso Schloss Rheda en Rheda-Wiedenbrück",
    "story": "Rheda-Wiedenbrück tiene dos corazones históricos. Los orígenes de Wiedenbrück se remontan al menos al siglo X, cuando el emperador Otón I le concedió derechos de mercado, acuñación y peaje. Sus calles antiguas conservan conjuntos de casas entramadas que fueron viviendas y talleres de comerciantes y artesanos. Rheda creció a la sombra de un castillo rodeado de agua, cuyos orígenes se sitúan hacia el siglo XII y que más tarde se convirtió en residencia de la familia Bentheim-Tecklenburg. Durante siglos, ambos lugares mantuvieron su identidad propia; solo en 1970 se unieron para formar el municipio actual. Hoy sus historias se conectan mediante el río Ems y Flora Westfalica, un parque creado tras la exposición regional de jardinería de 1988. Unos tres kilómetros de senderos conducen desde el entorno del castillo entre agua, parterres y rincones tranquilos hasta Wiedenbrück. En lugar de un único centro monumental, la ciudad ofrece un paseo entre dos cascos antiguos y un paisaje lleno de verde.",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "country": "Allemagne",
    "region": "Rhénanie-du-Nord-Westphalie",
    "title": "Rheda-Wiedenbrück – deux centres historiques, un château et la vallée verte de l’Ems | Europe Explorer",
    "description": "Découvrez Rheda-Wiedenbrück : deux centres anciens, le château de Rheda, les maisons à colombages de Wiedenbrück et le parc Flora Westfalica le long de l’Ems.",
    "kicker": "Deux villes anciennes réunies par une rivière, un parc et une histoire commune",
    "lead": "Rheda-Wiedenbrück est une ville double singulière : le château fort médiéval de Rheda, les ruelles à colombages de Wiedenbrück et la verdure de Flora Westfalica qui relie les deux centres historiques le long de l’Ems.",
    "support": "Nous ajoutons progressivement à la carte Europe Explorer d’autres lieux à découvrir dans la ville et ses environs.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Deux centres historiques et un corridor vert au bord de l’Ems",
    "factLabel": "Le saviez-vous ?",
    "fact": "Wiedenbrück obtint des droits de marché, de frappe de monnaie et de péage dès 952 ; la ville actuelle fut créée en 1970 par la réunion de Rheda et Wiedenbrück.",
    "imageAlt": "Le château d’eau Schloss Rheda à Rheda-Wiedenbrück",
    "story": "Rheda-Wiedenbrück possède deux cœurs historiques. Les origines de Wiedenbrück remontent au moins au Xe siècle, lorsque l’empereur Otton Ier lui accorda des droits de marché, de frappe de monnaie et de péage. Ses ruelles conservent encore des ensembles de maisons à colombages, autrefois demeures et ateliers de commerçants et d’artisans. Rheda s’est développée à l’ombre d’un château entouré d’eau, dont les origines remontent au XIIe siècle et qui devint plus tard la résidence de la famille Bentheim-Tecklenburg. Les deux villes gardèrent longtemps leur identité propre ; elles ne furent réunies qu’en 1970. Leurs histoires se rejoignent aujourd’hui grâce à l’Ems et à Flora Westfalica, un parc aménagé après l’exposition horticole régionale de 1988. Environ trois kilomètres de chemins relient le cadre du château aux plans d’eau, aux massifs fleuris et aux espaces paisibles jusqu’à Wiedenbrück. La ville propose ainsi non pas un centre monumental unique, mais une promenade entre deux vieux quartiers et un paysage verdoyant.",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "country": "Germania",
    "region": "Renania Settentrionale-Vestfalia",
    "title": "Rheda-Wiedenbrück – due centri storici, un castello e il verde della valle dell’Ems | Europe Explorer",
    "description": "Scopri Rheda-Wiedenbrück: due centri storici, il castello di Rheda, le case a graticcio di Wiedenbrück e il parco Flora Westfalica lungo l’Ems.",
    "kicker": "Due città antiche unite da un fiume, un parco e una storia condivisa",
    "lead": "Rheda-Wiedenbrück è una singolare città doppia: il castello medievale con fossato di Rheda, i vicoli con case a graticcio di Wiedenbrück e il verde di Flora Westfalica, che collega i due centri storici lungo il fiume Ems.",
    "support": "Stiamo aggiungendo gradualmente alla mappa Europe Explorer altri luoghi da scoprire in città e nei dintorni.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Due centri storici e un corridoio verde lungo l’Ems",
    "factLabel": "Lo sapevi?",
    "fact": "Wiedenbrück ottenne diritti di mercato, coniazione e pedaggio già nel 952; la città attuale nacque nel 1970 dall’unione di Rheda e Wiedenbrück.",
    "imageAlt": "Il castello con fossato Schloss Rheda a Rheda-Wiedenbrück",
    "story": "Rheda-Wiedenbrück ha due cuori storici. Le origini di Wiedenbrück risalgono almeno al X secolo, quando l’imperatore Ottone I le concesse diritti di mercato, coniazione e pedaggio. Le sue strade antiche conservano ancora gruppi di case a graticcio, un tempo abitazioni e botteghe di commercianti e artigiani. Rheda crebbe all’ombra di un castello circondato dall’acqua, le cui origini risalgono circa al XII secolo e che in seguito divenne residenza della famiglia Bentheim-Tecklenburg. Per secoli i due centri mantennero identità separate; solo nel 1970 furono riuniti nell’attuale città. Le loro storie sono oggi collegate dal fiume Ems e da Flora Westfalica, un parco realizzato dopo l’esposizione regionale di giardinaggio del 1988. Circa tre chilometri di percorsi conducono dal castello tra specchi d’acqua, aiuole e angoli tranquilli fino a Wiedenbrück. La città offre così un piacevole itinerario tra due nuclei antichi e un paesaggio verde, invece di un solo centro monumentale.",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "country": "Duitsland",
    "region": "Noordrijn-Westfalen",
    "title": "Rheda-Wiedenbrück – twee historische stadskernen, een kasteel en het groene Emsdal | Europe Explorer",
    "description": "Ontdek Rheda-Wiedenbrück: twee historische centra, Schloss Rheda, vakwerkstraten in Wiedenbrück en het Flora-Westfalica-park langs de Eems.",
    "kicker": "Twee oude steden verbonden door rivier, park en een gedeeld verhaal",
    "lead": "Rheda-Wiedenbrück is een bijzondere dubbelstad: het middeleeuwse waterkasteel in Rheda, sfeervolle vakwerkstraatjes in Wiedenbrück en het groene Flora Westfalica, dat beide historische centra langs de Eems met elkaar verbindt.",
    "support": "We voegen geleidelijk meer bezienswaardigheden van de stad en omgeving toe aan de Europe Explorer-kaart.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Twee historische kernen en een groene route langs de Eems",
    "factLabel": "Wist je dat?",
    "fact": "Wiedenbrück kreeg al in 952 markt-, munt- en tolrechten; de huidige stad ontstond in 1970 door de samenvoeging van Rheda en Wiedenbrück.",
    "imageAlt": "Het waterkasteel Schloss Rheda in Rheda-Wiedenbrück",
    "story": "Rheda-Wiedenbrück heeft twee historische harten. De geschiedenis van Wiedenbrück gaat minstens terug tot de tiende eeuw, toen keizer Otto I de plaats markt-, munt- en tolrechten verleende. In de oude straatjes zijn nog steeds aaneengesloten vakwerkhuizen te zien, ooit woningen en werkplaatsen van handelaren en ambachtslieden. Rheda groeide in de schaduw van een waterburcht waarvan de oorsprong rond de twaalfde eeuw ligt en die later de residentie werd van de familie Bentheim-Tecklenburg. Eeuwenlang behielden beide plaatsen hun eigen identiteit; pas in 1970 werden ze samengevoegd tot de huidige stad. Hun verschillende verhalen zijn nu verbonden door de Eems en Flora Westfalica, een parkgebied dat na de Landesgartenschau van 1988 werd aangelegd. Ongeveer drie kilometer aan paden voert vanaf het kasteel langs water, bloemenperken en rustige groene plekken naar Wiedenbrück. De stad biedt zo geen enkel monumentaal centrum, maar een ontspannen wandeling tussen twee oude stadskernen en veel groen.",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Rheda-Wiedenbrück','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'North Rhine-Westphalia, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Rheda-Wiedenbrück','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Rheda-Wiedenbrück</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b}*{box-sizing:border-box}body{margin:0;min-width:320px}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace}.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.foot{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><p class="kicker">${esc(t.kicker)}</p><h1>Rheda-Wiedenbrück</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${esc(t.imageAlt)}" width="2255" height="1883" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Wikimedia Commons · Chris06 · CC BY-SA 4.0 · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Original file and licence</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html;charset=UTF-8','cache-control':'public,max-age=300,s-maxage=3600'}})}
