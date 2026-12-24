import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org', SLUG='/places/germany/soest', ID='de-soest', CENTER={lat:'51.5717',lon:'8.1070',zoom:'16'}, LANGS=['cs','de','en','es','fr','it','nl'], PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Kirche_St._Patrokli_Soest_20220612_0224.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Kirche_St._Patrokli_Soest_20220612_0224.jpg',author:'Tilman2007',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}, REGION='/places/germany/nordrhein-westfalen', COUNTRY='/places/germany';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mapUrl=l=> '/?view=map&country=DE&lang='+l+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom;
const T={
  "cs": {
    "locale": "cs_CZ",
    "country": "Německo",
    "region": "Severní Porýní-Vestfálsko",
    "title": "Soest – hanzovní město, románské kostely a zelený pískovec | Europe Explorer",
    "description": "Objevte Soest: hanzovní historické centrum, románský chrám sv. Patrokla, městské hradby, hrázděné domy a zelený pískovec.",
    "kicker": "Středověké hanzovní město s jedinečnou siluetou kostelních věží",
    "lead": "Soest okouzluje starým městem z typického zeleného pískovce, úzkými uličkami a výraznými románskými kostely. Téměř zachované hradby a příkopy obepínají centrum, které kdysi patřilo k významným obchodním městům Vestfálska.",
    "support": "Prozkoumejte chrám sv. Patrokla, kostel sv. Marie na louce, historické tržiště a městské hradby na mapě Europe Exploreru.",
    "cta": "Prozkoumat Soest na mapě",
    "storyTitle": "Hanzovní síla vytesaná do zeleného pískovce",
    "factLabel": "Věděli jste?",
    "fact": "Soest má téměř zachovaný středověký městský okruh a z původních deseti bran se dochovala východní Osthofentor.",
    "imageAlt": "Románský chrám svatého Patrokla v Soestu, dominanta historického města z typického zeleného pískovce",
    "story": "Soest se na Hellwegu, staré obchodní cestě napříč Vestfálskem, rozvíjel už v raném středověku. První písemná zmínka o sídle zvaném villa sosat pochází z roku 836; v následujících staletích se město stalo významným obchodním centrem a jedním z důležitých členů Hanzy. Bohatství kupců se promítlo do výrazné církevní architektury: románský chrám sv. Patrokla s mohutnou věží, kostel sv. Petra a pozdně gotická Wiesenkirche dodnes vytvářejí charakteristickou siluetu. Staré město spojuje hrázděné domy, úzké uličky a stavby z místního zeleného pískovce, jehož souvislý soubor je pro Soest mimořádně typický. Středověké opevnění kdysi měřilo asi 3,8 kilometru a mělo deset bran; přibližně dvě třetiny hradeb i příkopů se zachovaly. Po jejich trase vede příjemná pěší cesta a Osthofentor připomíná původní vstupní systém. Soest tak nabízí historii, kterou lze číst přímo v ulicích i kameni.",
    "back": "Zpět do Německa"
  },
  "de": {
    "locale": "de_DE",
    "country": "Deutschland",
    "region": "Nordrhein-Westfalen",
    "title": "Soest – Hansestadt, romanische Kirchen und grüner Sandstein | Europe Explorer",
    "description": "Entdecken Sie Soest mit hansischer Altstadt, romanischem St.-Patrokli-Dom, Stadtwall, Fachwerkhäusern und typischem Grünsandstein.",
    "kicker": "Mittelalterliche Hansestadt mit unverwechselbarer Kirchturmsilhouette",
    "lead": "Soest begeistert mit einer Altstadt aus charakteristischem Grünsandstein, verwinkelten Gassen und eindrucksvollen romanischen Kirchen. Der fast erhaltene Stadtwall mit seinen Gräften umschließt ein Zentrum, das einst zu den bedeutenden Handelsstädten Westfalens gehörte.",
    "support": "Entdecken Sie St. Patrokli, die Wiesenkirche, den historischen Markt und den Stadtwall auf der Europe-Explorer-Karte.",
    "cta": "Soest auf der Karte entdecken",
    "storyTitle": "Hansische Macht, in grünen Sandstein gemeißelt",
    "factLabel": "Schon gewusst?",
    "fact": "Soest besitzt einen weitgehend erhaltenen mittelalterlichen Stadtwall; vom einstigen System aus zehn Toren blieb das Osthofentor erhalten.",
    "imageAlt": "Der romanische St.-Patrokli-Dom in Soest, Wahrzeichen der historischen Stadt aus charakteristischem Grünsandstein",
    "story": "Am Hellweg, einer alten Handelsstraße durch Westfalen, entwickelte sich Soest schon im frühen Mittelalter. Eine erste schriftliche Erwähnung der villa sosat stammt aus dem Jahr 836; in den folgenden Jahrhunderten wurde die Stadt zu einem bedeutenden Handelsplatz und zu einem wichtigen Mitglied der Hanse. Der Wohlstand der Kaufleute prägte die eindrucksvolle Kirchenlandschaft: Der romanische St.-Patrokli-Dom mit seinem mächtigen Turm, St. Petri und die spätgotische Wiesenkirche bestimmen bis heute die Silhouette. Fachwerkhäuser, enge Gassen und Bauten aus lokalem Grünsandstein bilden ein Altstadtensemble, das für Soest besonders charakteristisch ist. Die mittelalterliche Befestigung war einst etwa 3,8 Kilometer lang und besaß zehn Tore; rund zwei Drittel der Mauer und Gräben sind erhalten. Entlang des Walls führt heute ein schöner Spazierweg, während das Osthofentor an das frühere Stadttorsystem erinnert. Soest macht Geschichte unmittelbar in Straßen und Stein erlebbar.",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_GB",
    "country": "Germany",
    "region": "North Rhine-Westphalia",
    "title": "Soest – Hanseatic town, Romanesque churches and green sandstone | Europe Explorer",
    "description": "Explore Soest’s Hanseatic old town, Romanesque St Patrokli Cathedral, medieval walls, half-timbered houses and distinctive green sandstone.",
    "kicker": "A medieval Hanseatic town with a striking skyline of church towers",
    "lead": "Soest charms visitors with an old town built in distinctive green sandstone, winding lanes and remarkable Romanesque churches. Its largely preserved ramparts and moats encircle a centre that once ranked among Westphalia’s important trading towns.",
    "support": "Explore St Patrokli, the Wiesenkirche, the historic market square and the town walls on the Europe Explorer map.",
    "cta": "Explore Soest on the map",
    "storyTitle": "Hanseatic influence carved in green sandstone",
    "factLabel": "Did you know?",
    "fact": "Soest retains much of its medieval town wall, while the Osthofentor survives as the last of the town’s original ten gates.",
    "imageAlt": "Romanesque St Patrokli Cathedral in Soest, a landmark of the historic town built in distinctive green sandstone",
    "story": "Soest grew along the Hellweg, an ancient trade route crossing Westphalia, from the early Middle Ages. The settlement called villa sosat was first recorded in 836; over the following centuries the town became a major trading centre and an influential member of the Hanseatic League. Merchant wealth left a remarkable churchscape: Romanesque St Patrokli with its mighty tower, St Peter’s and the late Gothic Wiesenkirche still shape the skyline. Half-timbered houses, narrow lanes and buildings made from local green sandstone form an old-town ensemble especially associated with Soest. Its medieval fortifications once stretched about 3.8 kilometres and had ten gates; roughly two thirds of the wall and moat system survive. A pleasant walking route follows the ramparts, while the Osthofentor recalls the former entrances to the city. Soest offers history that can be read directly in its streets, architecture and stone.",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "country": "Alemania",
    "region": "Renania del Norte-Westfalia",
    "title": "Soest – ciudad hanseática, iglesias románicas y piedra arenisca verde | Europe Explorer",
    "description": "Descubre el casco histórico hanseático de Soest, la catedral románica de San Patroclo, las murallas medievales y su característica piedra verde.",
    "kicker": "Una ciudad hanseática medieval con un perfil inconfundible de torres",
    "lead": "Soest cautiva con un casco antiguo construido en la característica arenisca verde, callejuelas sinuosas e impresionantes iglesias románicas. Sus murallas y fosos, conservados en gran parte, rodean un centro que fue uno de los importantes núcleos comerciales de Westfalia.",
    "support": "Explora San Patroclo, la Wiesenkirche, la plaza histórica y las murallas en el mapa de Europe Explorer.",
    "cta": "Explorar Soest en el mapa",
    "storyTitle": "La influencia hanseática esculpida en arenisca verde",
    "factLabel": "¿Sabías que…?",
    "fact": "Soest conserva gran parte de su muralla medieval; la Osthofentor es la última de las diez puertas originales de la ciudad.",
    "imageAlt": "La catedral románica de San Patroclo en Soest, emblema del casco histórico construido en arenisca verde",
    "story": "Soest creció junto al Hellweg, una antigua ruta comercial que atravesaba Westfalia, desde la Alta Edad Media. El asentamiento llamado villa sosat aparece por primera vez en un documento de 836; durante los siglos siguientes se convirtió en un importante centro mercantil y miembro influyente de la Liga Hanseática. La riqueza de sus comerciantes dejó un notable conjunto de iglesias: San Patroclo, con su poderosa torre románica, San Pedro y la Wiesenkirche, de estilo gótico tardío, siguen definiendo el perfil urbano. Casas con entramado de madera, callejuelas y edificios de arenisca verde local forman un conjunto histórico especialmente característico de Soest. Sus fortificaciones medievales medían unos 3,8 kilómetros y contaban con diez puertas; se conserva aproximadamente dos tercios de las murallas y fosos. Un agradable paseo recorre el perímetro, mientras la Osthofentor recuerda las antiguas entradas de la ciudad. Soest permite descubrir la historia directamente en sus calles, edificios y piedra.",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "country": "Allemagne",
    "region": "Rhénanie-du-Nord-Westphalie",
    "title": "Soest – ville hanséatique, églises romanes et grès vert | Europe Explorer",
    "description": "Découvrez la vieille ville hanséatique de Soest, la cathédrale romane Saint-Patrocle, les remparts médiévaux et son grès vert caractéristique.",
    "kicker": "Une ville hanséatique médiévale au profil marqué par ses tours d’église",
    "lead": "Soest séduit par une vieille ville bâtie dans un grès vert caractéristique, ses ruelles sinueuses et ses remarquables églises romanes. Les remparts et fossés presque préservés entourent un centre qui fut jadis l’une des grandes villes commerçantes de Westphalie.",
    "support": "Explorez Saint-Patrocle, la Wiesenkirche, la place historique et les remparts sur la carte Europe Explorer.",
    "cta": "Explorer Soest sur la carte",
    "storyTitle": "L’influence hanséatique gravée dans le grès vert",
    "factLabel": "Le saviez-vous ?",
    "fact": "Soest conserve une grande partie de ses remparts médiévaux ; l’Osthofentor est la dernière des dix portes d’origine.",
    "imageAlt": "La cathédrale romane Saint-Patrocle à Soest, emblème de la vieille ville en grès vert caractéristique",
    "story": "Soest s’est développée dès le haut Moyen Âge le long du Hellweg, ancienne route commerciale traversant la Westphalie. Le village appelé villa sosat est mentionné pour la première fois en 836 ; au fil des siècles, la ville devient un centre marchand majeur et un membre influent de la Hanse. La richesse des négociants a façonné un remarquable paysage religieux : Saint-Patrocle et sa puissante tour romane, Saint-Pierre et la Wiesenkirche gothique tardive dessinent encore la silhouette urbaine. Maisons à colombages, ruelles étroites et bâtiments en grès vert local composent un ensemble ancien particulièrement emblématique de Soest. Les fortifications médiévales s’étendaient autrefois sur environ 3,8 kilomètres et comptaient dix portes ; près des deux tiers des murs et fossés sont conservés. Une agréable promenade suit les remparts, tandis que l’Osthofentor rappelle les anciennes entrées de la ville. À Soest, l’histoire se lit directement dans les rues, l’architecture et la pierre.",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "country": "Germania",
    "region": "Renania Settentrionale-Vestfalia",
    "title": "Soest – città anseatica, chiese romaniche e arenaria verde | Europe Explorer",
    "description": "Scopri il centro storico anseatico di Soest, la cattedrale romanica di San Patroclo, le mura medievali e la caratteristica arenaria verde.",
    "kicker": "Una città anseatica medievale con un profilo inconfondibile di torri",
    "lead": "Soest affascina con il centro storico costruito nella caratteristica arenaria verde, vicoli tortuosi e notevoli chiese romaniche. Le mura e i fossati in gran parte conservati circondano un nucleo che un tempo era tra le importanti città commerciali della Vestfalia.",
    "support": "Esplora San Patroclo, la Wiesenkirche, la piazza storica e le mura sulla mappa Europe Explorer.",
    "cta": "Esplora Soest sulla mappa",
    "storyTitle": "L’influenza anseatica scolpita nell’arenaria verde",
    "factLabel": "Lo sapevi?",
    "fact": "Soest conserva gran parte delle mura medievali; l’Osthofentor è l’ultima delle dieci porte originarie della città.",
    "imageAlt": "La cattedrale romanica di San Patroclo a Soest, simbolo del centro storico nella caratteristica arenaria verde",
    "story": "Soest si sviluppò fin dall’alto Medioevo lungo l’Hellweg, un’antica via commerciale che attraversava la Vestfalia. L’insediamento chiamato villa sosat è citato per la prima volta nel 836; nei secoli successivi la città divenne un importante centro mercantile e un membro influente della Lega Anseatica. La ricchezza dei commercianti lasciò un notevole insieme di chiese: San Patroclo con la sua possente torre romanica, San Pietro e la Wiesenkirche tardogotica definiscono ancora il profilo urbano. Case a graticcio, vicoli stretti ed edifici in arenaria verde locale formano un centro storico particolarmente caratteristico di Soest. Le fortificazioni medievali erano lunghe circa 3,8 chilometri e comprendevano dieci porte; si conserva circa due terzi delle mura e dei fossati. Una piacevole passeggiata segue il perimetro, mentre l’Osthofentor ricorda gli antichi accessi alla città. A Soest la storia si legge direttamente nelle strade, nell’architettura e nella pietra.",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "country": "Duitsland",
    "region": "Noordrijn-Westfalen",
    "title": "Soest – Hanzestad, romaanse kerken en groene zandsteen | Europe Explorer",
    "description": "Ontdek de Hanzestad Soest met de romaanse Sint-Patrokli, middeleeuwse stadsmuren, vakwerkhuizen en kenmerkende groene zandsteen.",
    "kicker": "Een middeleeuwse Hanzestad met een opvallende skyline van kerktorens",
    "lead": "Soest betovert met een historische binnenstad van karakteristieke groene zandsteen, kronkelende straatjes en indrukwekkende romaanse kerken. De grotendeels bewaard gebleven wallen en grachten omsluiten een centrum dat ooit tot de belangrijke handelssteden van Westfalen behoorde.",
    "support": "Verken Sint-Patrokli, de Wiesenkirche, het historische marktplein en de stadsmuren op de Europe Explorer-kaart.",
    "cta": "Soest op de kaart ontdekken",
    "storyTitle": "Hanzegeschiedenis uitgehouwen in groene zandsteen",
    "factLabel": "Wist je dat?",
    "fact": "Soest heeft een groot deel van de middeleeuwse stadsmuur behouden; de Osthofentor is de laatste van de oorspronkelijke tien stadspoorten.",
    "imageAlt": "De romaanse Sint-Patrokli in Soest, herkenningspunt van de historische stad in karakteristieke groene zandsteen",
    "story": "Soest ontwikkelde zich vanaf de vroege middeleeuwen langs de Hellweg, een oude handelsroute door Westfalen. De nederzetting villa sosat wordt voor het eerst vermeld in 836; in de eeuwen daarna groeide de stad uit tot een belangrijk handelscentrum en invloedrijk lid van de Hanze. De rijkdom van kooplieden liet een indrukwekkend kerkelijk erfgoed achter: de romaanse Sint-Patrokli met zijn machtige toren, St. Petri en de laatgotische Wiesenkirche bepalen nog altijd de skyline. Vakwerkhuizen, smalle stegen en gebouwen van lokale groene zandsteen vormen een historisch ensemble dat sterk bij Soest hoort. De middeleeuwse verdedigingswerken waren ooit ongeveer 3,8 kilometer lang en telden tien poorten; circa twee derde van muren en grachten is bewaard. Een fijne wandelroute volgt de wallen, terwijl de Osthofentor herinneren aan de vroegere toegangspoorten. In Soest lees je de geschiedenis direct af aan straten, architectuur en steen.",
    "back": "Terug naar Duitsland"
  }
};
export async function onRequestGet({params}){const lang=LANGS.includes(params.lang)?params.lang:'en',t=T[lang],canonical=SITE+'/'+lang+SLUG,alts=LANGS.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join(''),links=LANGS.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join(''),jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Soest','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'North Rhine-Westphalia, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION},{'@type':'ListItem','position':3,'name':'Soest','item':canonical}]}]},breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION+'">'+esc(t.region)+'</a> · <span aria-current="page">Soest</span></div></div>',discovery=await destinationDiscoveryHtml(lang,ID),html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alts}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b}*{box-sizing:border-box}body{margin:0;min-width:320px}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace}.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.foot{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${links}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><p class="kicker">${esc(t.kicker)}</p><h1>Soest</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${esc(t.imageAlt)}" width="1200" height="1600" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Wikimedia Commons · Stadt Soest als Untere Denkmalbehörde · Public domain · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Original file and licence</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html;charset=UTF-8','cache-control':'public,max-age=300,s-maxage=3600'}})}
