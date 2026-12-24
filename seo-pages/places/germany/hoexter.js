import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE="https://europe-explorer.org"
const SLUG="/places/germany/hoexter"
const DESTINATION_ID="de-hoexter"
const CENTER={"lat":"51.7750","lon":"9.3810","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Corvey_2.png","filePage":"https://commons.wikimedia.org/wiki/File:Corvey_2.png","author":"Spunky","license":"Public domain","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/"}
const REGION_PATH="/places/germany/nordrhein-westfalen"
const COUNTRY_PATH="/places/germany"
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "country": "Německo",
    "region": "Severní Porýní-Vestfálsko",
    "title": "Höxter – hrázděné město na Weseru a UNESCO Corvey | Europe Explorer",
    "description": "Objevte Höxter: hrázděné centrum Weserrenaissance, řeku Weser, park Huxarium a karolinské UNESCO Corvey.",
    "kicker": "Weser, hrázděné domy a tisícileté dědictví",
    "lead": "Höxter spojuje půvab historického města na Weseru s výjimečným příběhem kláštera Corvey. Zdobené domy Weserrenaissance, stará radnice a říční promenáda vytvářejí příjemné centrum, zatímco nedaleké karolinské Westwerk připomíná počátky evropské středověké kultury.",
    "support": "Historické centrum Höxteru, Weseru i světové dědictví Corvey najdete na mapě Europe Exploreru.",
    "cta": "Prozkoumat Höxter na mapě",
    "storyTitle": "Od tržiště u Weseru ke karolinskému světovému dědictví",
    "factLabel": "Věděli jste?",
    "fact": "V roce 823 daroval Ludvík Pobožný osadu Villa Huxori klášteru Corvey; jeho karolinské Westwerk je od roku 2014 na seznamu UNESCO.",
    "imageAlt": "Karolinské Westwerk bývalého kláštera Corvey u Höxteru",
    "story": "Höxter vyrostl na břehu Weseru v místě, kde se středověké obchodní cesty potkávaly s říčním přechodem. Roku 823 daroval císař Ludvík Pobožný osadu Villa Huxori nově založenému klášteru Corvey, který se stal významným duchovním a kulturním centrem severní Evropy. Tržní práva, most a opevnění postupně proměnily Höxter v živé obchodní město a jeho občané si ve středověku vybudovali stále větší samostatnost. Dnešní staré centrum vypráví další kapitolu: hrázděné fasády s vějířovými rozetami, historická radnice a šlechtické dvory ukazují bohatství i řemeslnou představivost doby Weserrenaissance. Jen několik kilometrů od města stojí Corvey, jehož karolinské Westwerk z 9. století přežilo v mimořádně zachovalé podobě a bylo roku 2014 zapsáno na seznam UNESCO. Barokní klášterní areál, knihovna a zahrady doplňují příběh místa, které po staletí ovlivňovalo vzdělání i víru. Höxter dnes propojuje památky, říční krajinu, cyklostezky a živé městské ulice do klidného vstupu do Weserberglandu.",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "country": "Deutschland",
    "region": "Nordrhein-Westfalen",
    "title": "Höxter – Fachwerkstadt an der Weser und UNESCO-Erbe Corvey | Europe Explorer",
    "description": "Entdecken Sie Höxter mit Fachwerk der Weserrenaissance, Weserufer, Huxarium-Gartenpark und dem karolingischen UNESCO-Welterbe Corvey.",
    "kicker": "Weser, Fachwerk und ein Erbe aus tausend Jahren",
    "lead": "Höxter verbindet den Charme einer historischen Weserstadt mit der außergewöhnlichen Geschichte von Corvey. Fachwerkhäuser der Weserrenaissance, das alte Rathaus und Uferwege prägen die Innenstadt; das nahe karolingische Westwerk erzählt von den Anfängen europäischer Kultur im Mittelalter.",
    "support": "Altstadt, Weser und das UNESCO-Welterbe Corvey entdecken Sie auf der Europe-Explorer-Karte.",
    "cta": "Höxter auf der Karte entdecken",
    "storyTitle": "Vom Wesermarkt zum karolingischen Welterbe",
    "factLabel": "Schon gewusst?",
    "fact": "823 schenkte Ludwig der Fromme die Villa Huxori der Abtei Corvey. Deren karolingisches Westwerk gehört seit 2014 zum UNESCO-Welterbe.",
    "imageAlt": "Das karolingische Westwerk der ehemaligen Abtei Corvey bei Höxter",
    "story": "Höxter entstand am Ufer der Weser, wo mittelalterliche Handelswege und ein Flussübergang zusammentrafen. 823 schenkte Kaiser Ludwig der Fromme die Siedlung Villa Huxori der neu gegründeten Abtei Corvey, die zu einem bedeutenden geistlichen und kulturellen Zentrum Nordeuropas wurde. Marktprivilegien, Brücke und Befestigung machten Höxter nach und nach zu einer lebendigen Handelsstadt; im Mittelalter erlangten die Bürger zunehmend eigene Rechte. Die heutige Altstadt erzählt eine weitere Geschichte: Fachwerkfassaden mit Fächerrosetten, das historische Rathaus und ehemalige Adelshöfe zeigen den Wohlstand und die handwerkliche Kreativität der Weserrenaissance. Nur wenige Kilometer entfernt liegt Corvey. Sein karolingisches Westwerk aus dem 9. Jahrhundert ist in außergewöhnlich wesentlichen Teilen erhalten und wurde 2014 in die UNESCO-Welterbeliste aufgenommen. Die barocke Klosteranlage, Bibliothek und Gärten ergänzen die Geschichte eines Ortes, der Bildung und Glauben über Jahrhunderte prägte. Heute verbindet Höxter Kulturdenkmäler, Flusslandschaft, Radwege und lebendige Straßen zu einem ruhigen Ausgangspunkt für das Weserbergland.",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_GB",
    "country": "Germany",
    "region": "North Rhine-Westphalia",
    "title": "Höxter – a timber-framed Weser town and UNESCO Corvey | Europe Explorer",
    "description": "Explore Höxter’s Weser Renaissance old town, riverfront, Huxarium garden park and the Carolingian UNESCO site of Corvey.",
    "kicker": "Weser riverside, timber frames and a thousand-year legacy",
    "lead": "Höxter pairs the charm of a historic Weser town with the remarkable story of Corvey Abbey. Ornate Weser Renaissance houses, the old town hall and riverside paths shape its centre, while the nearby Carolingian westwork recalls the beginnings of medieval European culture.",
    "support": "Find Höxter’s historic centre, the Weser and UNESCO-listed Corvey on the Europe Explorer map.",
    "cta": "Explore Höxter on the map",
    "storyTitle": "From a Weser market town to Carolingian World Heritage",
    "factLabel": "Did you know?",
    "fact": "In 823, Louis the Pious gave Villa Huxori to Corvey Abbey; its Carolingian westwork became UNESCO World Heritage in 2014.",
    "imageAlt": "The Carolingian westwork of the former Corvey Abbey near Höxter",
    "story": "Höxter grew beside the Weser where medieval trade routes met a river crossing. In 823, Emperor Louis the Pious granted Villa Huxori to the newly founded abbey of Corvey, an influential spiritual and cultural centre in northern Europe. Market privileges, a bridge and town fortifications gradually turned Höxter into a lively trading place, while its citizens gained increasing autonomy in the Middle Ages. The old town tells another chapter today: timber-framed façades decorated with fan-shaped rosettes, the historic town hall and former aristocratic courtyards reveal the wealth and craftsmanship of the Weser Renaissance. A few kilometres away stands Corvey, whose ninth-century Carolingian westwork survives in exceptional form and was inscribed on the UNESCO World Heritage List in 2014. The Baroque abbey complex, library and gardens add layers to a site that shaped education and faith for centuries. Modern Höxter brings together heritage, river scenery, cycling routes and everyday town life, making it a relaxed gateway to the Weser Uplands.",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "country": "Alemania",
    "region": "Renania del Norte-Westfalia",
    "title": "Höxter – ciudad de entramado junto al Weser y Corvey UNESCO | Europe Explorer",
    "description": "Descubra Höxter: casas de la Weserrenaissance, ribera del Weser, parque Huxarium y Corvey, Patrimonio UNESCO.",
    "kicker": "El Weser, casas entramadas y un legado milenario",
    "lead": "Höxter combina el encanto de una ciudad histórica junto al Weser con la extraordinaria historia de Corvey. Las casas ornamentadas de la Weserrenaissance, el antiguo ayuntamiento y los paseos fluviales dan carácter al centro, mientras el cercano Westwerk carolingio evoca los orígenes de la cultura medieval europea.",
    "support": "Explore el casco histórico, el Weser y Corvey en el mapa de Europe Explorer.",
    "cta": "Explorar Höxter en el mapa",
    "storyTitle": "De mercado junto al Weser a patrimonio carolingio",
    "factLabel": "¿Sabías que…?",
    "fact": "En 823, Luis el Piadoso donó Villa Huxori a Corvey; su Westwerk carolingio es Patrimonio Mundial UNESCO desde 2014.",
    "imageAlt": "El Westwerk carolingio de la antigua abadía de Corvey cerca de Höxter",
    "story": "Höxter nació a orillas del Weser, donde las rutas comerciales medievales coincidían con un paso sobre el río. En 823, el emperador Luis el Piadoso entregó Villa Huxori a la recién fundada abadía de Corvey, un importante centro espiritual y cultural del norte de Europa. Los privilegios de mercado, el puente y las fortificaciones transformaron Höxter en una activa localidad comercial, mientras sus habitantes ganaban autonomía durante la Edad Media. El casco antiguo cuenta otra historia: fachadas de entramado decoradas con rosetas en abanico, el ayuntamiento histórico y antiguos patios nobiliarios muestran la riqueza y la destreza artesanal de la Weserrenaissance. A pocos kilómetros se encuentra Corvey, cuyo Westwerk carolingio del siglo IX se conserva de forma excepcional y fue inscrito en la lista UNESCO en 2014. El conjunto monástico barroco, la biblioteca y los jardines completan la historia de un lugar que influyó durante siglos en la educación y la fe. Höxter reúne monumentos, paisaje fluvial, rutas ciclistas y vida urbana en una tranquila puerta de entrada al Weserbergland.",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "country": "Allemagne",
    "region": "Rhénanie-du-Nord-Westphalie",
    "title": "Höxter – ville à colombages sur la Weser et Corvey UNESCO | Europe Explorer",
    "description": "Découvrez Höxter : maisons de la Weserrenaissance, rives de la Weser, parc Huxarium et site carolingien de Corvey classé UNESCO.",
    "kicker": "La Weser, les colombages et un héritage millénaire",
    "lead": "Höxter associe le charme d’une ville historique sur la Weser à l’histoire remarquable de Corvey. Les maisons ornées de la Weserrenaissance, l’ancien hôtel de ville et les promenades composent son centre, tandis que le Westwerk carolingien rappelle les débuts de la culture médiévale européenne.",
    "support": "Retrouvez le centre historique, la Weser et Corvey sur la carte Europe Explorer.",
    "cta": "Explorer Höxter sur la carte",
    "storyTitle": "Du marché sur la Weser au patrimoine carolingien",
    "factLabel": "Le saviez-vous ?",
    "fact": "En 823, Louis le Pieux donna la Villa Huxori à Corvey ; son Westwerk carolingien est inscrit à l’UNESCO depuis 2014.",
    "imageAlt": "Le Westwerk carolingien de l’ancienne abbaye de Corvey près de Höxter",
    "story": "Höxter s’est développée sur les rives de la Weser, là où les routes commerciales médiévales croisaient un passage sur le fleuve. En 823, l’empereur Louis le Pieux fit don de la Villa Huxori à la nouvelle abbaye de Corvey, devenue un important centre spirituel et culturel du nord de l’Europe. Les privilèges de marché, le pont et les fortifications transformèrent Höxter en ville commerçante animée, tandis que ses habitants gagnèrent en autonomie au Moyen Âge. La vieille ville raconte aujourd’hui une autre histoire : les façades à colombages ornées de rosaces en éventail, l’hôtel de ville historique et les anciennes cours aristocratiques témoignent de la richesse et du savoir-faire de la Weserrenaissance. À quelques kilomètres se trouve Corvey, dont le Westwerk carolingien du IXe siècle est exceptionnellement conservé et fut inscrit au patrimoine mondial de l’UNESCO en 2014. L’ensemble monastique baroque, la bibliothèque et les jardins prolongent l’histoire d’un lieu qui a marqué l’éducation et la foi pendant des siècles. Höxter réunit patrimoine, paysages fluviaux, itinéraires cyclables et vie urbaine, offrant une porte d’entrée paisible vers le Weserbergland.",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "country": "Germania",
    "region": "Renania Settentrionale-Vestfalia",
    "title": "Höxter – città a graticcio sul Weser e Corvey UNESCO | Europe Explorer",
    "description": "Scoprite Höxter: case della Weserrenaissance, rive del Weser, parco Huxarium e Corvey, patrimonio UNESCO.",
    "kicker": "Il Weser, il graticcio e un’eredità millenaria",
    "lead": "Höxter unisce il fascino di una città storica sul Weser alla straordinaria vicenda di Corvey. Le case decorate della Weserrenaissance, il vecchio municipio e i percorsi fluviali caratterizzano il centro, mentre il vicino Westwerk carolingio racconta gli inizi della cultura medievale europea.",
    "support": "Scoprite il centro storico, il Weser e Corvey sulla mappa Europe Explorer.",
    "cta": "Esplora Höxter sulla mappa",
    "storyTitle": "Da mercato sul Weser a patrimonio carolingio",
    "factLabel": "Lo sapevate?",
    "fact": "Nell’823 Ludovico il Pio donò Villa Huxori a Corvey; il Westwerk carolingio è patrimonio UNESCO dal 2014.",
    "imageAlt": "Il Westwerk carolingio dell’antica abbazia di Corvey vicino a Höxter",
    "story": "Höxter nacque sulle rive del Weser, dove le rotte commerciali medievali incontravano un attraversamento del fiume. Nell’823 l’imperatore Ludovico il Pio donò Villa Huxori alla nuova abbazia di Corvey, un importante centro spirituale e culturale dell’Europa settentrionale. I privilegi di mercato, il ponte e le fortificazioni trasformarono Höxter in una vivace città commerciale, mentre nel Medioevo i cittadini conquistarono crescente autonomia. Il centro storico racconta un’altra fase: facciate a graticcio ornate da rosette a ventaglio, il municipio e gli antichi cortili nobiliari testimoniano la ricchezza e l’abilità artigiana della Weserrenaissance. A pochi chilometri si trova Corvey, il cui Westwerk carolingio del IX secolo si conserva in modo eccezionale e nel 2014 è stato inserito nella lista UNESCO. Il complesso abbaziale barocco, la biblioteca e i giardini completano la storia di un luogo che per secoli ha influenzato istruzione e fede. Höxter unisce monumenti, paesaggio fluviale, percorsi ciclabili e vita cittadina, offrendo un tranquillo accesso al Weserbergland.",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "country": "Duitsland",
    "region": "Noordrijn-Westfalen",
    "title": "Höxter – vakwerkstad aan de Weser en UNESCO-erfgoed Corvey | Europe Explorer",
    "description": "Ontdek Höxter: vakwerk uit de Weserrenaissance, Weseroevers, Huxarium-park en het Karolingische UNESCO-erfgoed Corvey.",
    "kicker": "De Weser, vakwerk en een eeuwenoud erfgoed",
    "lead": "Höxter combineert de charme van een historische Weserstad met het bijzondere verhaal van Corvey. Sierlijke huizen uit de Weserrenaissance, het oude raadhuis en wandelroutes langs de rivier geven het centrum karakter; het nabijgelegen westwerk vertelt over de vroege middeleeuwse Europese cultuur.",
    "support": "Ontdek Höxters historische binnenstad, de Weser en Corvey op de Europe Explorer-kaart.",
    "cta": "Ontdek Höxter op de kaart",
    "storyTitle": "Van Wesermarkt tot Karolingisch werelderfgoed",
    "factLabel": "Wist je dat?",
    "fact": "In 823 schonk Lodewijk de Vrome Villa Huxori aan Corvey; het Karolingische westwerk staat sinds 2014 op de UNESCO-lijst.",
    "imageAlt": "Het Karolingische westwerk van de voormalige abdij Corvey bij Höxter",
    "story": "Höxter groeide aan de Weser waar middeleeuwse handelsroutes samenkwamen met een oversteek van de rivier. In 823 schonk keizer Lodewijk de Vrome Villa Huxori aan de pas gestichte abdij Corvey, een belangrijk geestelijk en cultureel centrum van Noord-Europa. Marktprivileges, een brug en stadsversterkingen maakten Höxter geleidelijk tot een levendige handelsplaats; in de middeleeuwen kregen burgers steeds meer zelfstandigheid. De oude stad vertelt vandaag een nieuw hoofdstuk: vakwerkgevels met waaiervormige rozetten, het historische raadhuis en voormalige adellijke hofjes tonen de rijkdom en het vakmanschap van de Weserrenaissance. Op enkele kilometers ligt Corvey, waarvan het Karolingische westwerk uit de negende eeuw uitzonderlijk goed bewaard is gebleven en in 2014 op de UNESCO-werelderfgoedlijst werd geplaatst. Het barokke kloostercomplex, de bibliotheek en tuinen verdiepen het verhaal van een plek die eeuwenlang onderwijs en geloof beïnvloedde. Höxter brengt erfgoed, rivierlandschap, fietsroutes en het stadsleven samen en vormt een rustige toegangspoort tot het Weserbergland.",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Höxter','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'North Rhine-Westphalia, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Höxter','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Höxter</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b}*{box-sizing:border-box}body{margin:0;min-width:320px}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace}.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.foot{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><p class="kicker">${esc(t.kicker)}</p><h1>Höxter</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${esc(t.imageAlt)}" width="1280" height="960" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Wikimedia Commons · Wittekind · CC BY-SA 3.0 · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Original file and licence</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html;charset=UTF-8','cache-control':'public,max-age=300,s-maxage=3600'}})}
