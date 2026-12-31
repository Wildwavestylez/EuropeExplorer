import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'
const SITE='https://europe-explorer.org', SLUG='/places/germany/hannover', ID='de-hannover', CENTER={lat:'52.3676',lon:'9.7373',zoom:'16'}, LANGS=['cs','de','en','es','fr','it','nl']; const PHOTO={src:"https://upload.wikimedia.org/wikipedia/commons/b/bf/Hannover_Blick_Neues_Rathaus_01.jpg",filePage:"https://commons.wikimedia.org/wiki/File:Hannover_Blick_Neues_Rathaus_01.jpg",author:"H. Helmlechner",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0"}, REGION='/places/germany/niedersachsen', COUNTRY='/places/germany';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mapUrl=l=> '/?view=map&country=DE&lang='+l+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom;
const T={
  "cs": {
    "locale": "cs_CZ",
    "country": "Německo",
    "region": "Dolní Sasko",
    "title": "Hannover – zahrady Herrenhausen, Nová radnice a zelené srdce Dolního Saska | Europe Explorer",
    "description": "Objevte Hannover: historické Altstadt, monumentální Novou radnici, barokní zahrady Herrenhausen a jezero Maschsee.",
    "kicker": "Královská zahradní tradice a moderní město na řece Leine",
    "lead": "Hannover spojuje severoněmeckou historii s velkorysými parky, barokní zahradní architekturou a výraznou moderní siluetou. Od hrázděných uliček Altstadtu po kopuli Nové radnice a břehy Maschsee nabízí město překvapivě pestrý příběh.",
    "support": "Na mapě Europe Exploreru objevte památky, muzea, parky i další zajímavá místa Hannoveru.",
    "cta": "Prozkoumat Hannover na mapě",
    "storyTitle": "Město, kde se historie otevírá do zahrad a zelených prostor",
    "factLabel": "Věděli jste?",
    "fact": "Kopule Nové radnice dosahuje přibližně 97,7 metru a nahoru vede neobvyklý zakřivený výtah.",
    "imageAlt": "Nová radnice Hannoveru s odrazem v jezírku Maschteich",
    "back": "Zpět do Německa",
    "story": "Hannover vyrůstal na břehu řeky Leine jako středověké obchodní sídlo a jeho staré město dodnes připomíná Marktkirche, Starou radnici i několik hrázděných domů, které přežily rozsáhlé válečné zničení. Veřejný prostor tu ale vypráví také příběh proměny: od tradičního centra se město rozvíjelo jako průmyslová, správní a dopravní metropole Dolního Saska. Nejvýraznější monumentální obraz nabízí Nová radnice, dokončená roku 1913. Stojí na 6 026 bukových pilotách a její kopule ukrývá panoramatický výhled i modely zachycující proměny Hannoveru. Úplně jinou atmosféru mají zahrady Herrenhausen, jejichž Velká zahrada je jedním z nejvýznamnějších barokních zahradních celků Evropy. Geometrické aleje, vodní parter a fontána propojují dvorskou reprezentaci s botanickou kulturou. K tomu se přidává jezero Maschsee, les Eilenriede a živá kulturní scéna. Hannover je město, kde se historická stopa neztrácí v moderním provozu, ale střídá se s rozsáhlými zelenými útočišti."
  },
  "de": {
    "locale": "de_DE",
    "country": "Deutschland",
    "region": "Niedersachsen",
    "title": "Hannover – Herrenhäuser Gärten, Neues Rathaus und grüne Stadträume | Europe Explorer",
    "description": "Entdecken Sie Hannover: die Altstadt, das imposante Neue Rathaus, die barocken Herrenhäuser Gärten und den Maschsee.",
    "kicker": "Königliche Gartenkunst und moderne Stadt an der Leine",
    "lead": "Hannover verbindet norddeutsche Geschichte mit großzügigen Parks, barocker Gartenarchitektur und einer markanten modernen Silhouette. Zwischen Fachwerk in der Altstadt, der Kuppel des Neuen Rathauses und dem Maschsee entfaltet sich eine überraschend vielseitige Stadtgeschichte.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte Sehenswürdigkeiten, Museen, Parks und weitere Orte Hannovers.",
    "cta": "Hannover auf der Karte entdecken",
    "storyTitle": "Eine Stadt, in der Geschichte in Gärten und Grünräume übergeht",
    "factLabel": "Schon gewusst?",
    "fact": "Die Kuppel des Neuen Rathauses ist rund 97,7 Meter hoch; ein außergewöhnlicher Bogenaufzug führt hinauf zur Aussicht.",
    "imageAlt": "Das Neue Rathaus Hannover mit Spiegelung im Maschteich",
    "back": "Zurück nach Deutschland",
    "story": "Hannover entwickelte sich am Ufer der Leine aus einer mittelalterlichen Handelsstadt. Die Altstadt erinnert mit Marktkirche, Altem Rathaus und wenigen Fachwerkhäusern an die ältere Stadt, von der die Zerstörungen des Zweiten Weltkriegs nur kleine Teile übrig ließen. Zugleich erzählt der öffentliche Raum von einer Stadt im Wandel: Hannover wuchs zu einem industriellen, administrativen und verkehrlichen Zentrum Niedersachsens. Sein eindrucksvollstes Monument ist das Neue Rathaus, 1913 fertiggestellt. Es ruht auf 6.026 Buchenpfählen und bietet unter seiner Kuppel einen weiten Blick sowie Stadtmodelle, die Hannovers Entwicklung anschaulich machen. Eine ganz andere Atmosphäre herrscht in den Herrenhäuser Gärten. Der Große Garten zählt zu Europas bedeutenden Barockanlagen; geometrische Alleen, Wasserparterre und Fontäne verbinden höfische Repräsentation mit Gartenkunst. Dazu kommen der Maschsee, der Stadtwald Eilenriede und eine lebendige Kulturszene. Hannover ist eine Stadt, in der historische Spuren nicht im modernen Alltag verschwinden, sondern sich mit großzügigen grünen Rückzugsorten abwechseln."
  },
  "en": {
    "locale": "en_GB",
    "country": "Germany",
    "region": "Lower Saxony",
    "title": "Hannover – Herrenhausen Gardens, New Town Hall and green city spaces | Europe Explorer",
    "description": "Discover Hannover: its Old Town, monumental New Town Hall, Baroque Herrenhausen Gardens and Maschsee lake.",
    "kicker": "Royal garden heritage and a modern city on the River Leine",
    "lead": "Hannover blends northern German history with generous parks, Baroque garden design and a striking modern skyline. From half-timbered lanes in the Old Town to the dome of the New Town Hall and the shores of Maschsee, the city reveals a surprisingly varied story.",
    "support": "Explore Hannover’s landmarks, museums, parks and other places on the Europe Explorer map.",
    "cta": "Explore Hannover on the map",
    "storyTitle": "A city where history opens into gardens and green spaces",
    "factLabel": "Did you know?",
    "fact": "The New Town Hall dome rises about 97.7 metres, and a remarkable curved lift carries visitors to its viewing platform.",
    "imageAlt": "Hannover New Town Hall reflected in the Maschteich pond",
    "back": "Back to Germany",
    "story": "Hannover grew beside the River Leine as a medieval trading settlement. Its Old Town still recalls that past through the Marktkirche, Old Town Hall and a handful of half-timbered buildings that survived the widespread destruction of the Second World War. Yet the city’s public spaces also tell a story of transformation: Hannover developed into an industrial, administrative and transport centre for Lower Saxony. Its most imposing landmark is the New Town Hall, completed in 1913. Built on 6,026 beech piles, it offers a panoramic view beneath its dome and historic city models that trace Hannover’s changing shape. A different atmosphere awaits in the Herrenhausen Gardens, whose Great Garden is one of Europe’s most important Baroque ensembles. Geometric avenues, water parterres and fountains connect courtly display with botanical culture. Maschsee lake, the Eilenriede urban forest and a lively cultural scene add further layers. Hannover is a city where history does not disappear beneath modern life but alternates with generous green refuges."
  },
  "es": {
    "locale": "es_ES",
    "country": "Alemania",
    "region": "Baja Sajonia",
    "title": "Hannover – jardines de Herrenhausen, nuevo ayuntamiento y espacios verdes | Europe Explorer",
    "description": "Descubre Hannover: el casco antiguo, el monumental Nuevo Ayuntamiento, los jardines barrocos de Herrenhausen y el lago Maschsee.",
    "kicker": "Jardines reales y una ciudad moderna junto al Leine",
    "lead": "Hannover combina la historia del norte de Alemania con grandes parques, arquitectura barroca de jardines y una silueta moderna muy característica. Entre las casas entramadas del casco antiguo, la cúpula del Nuevo Ayuntamiento y el Maschsee, la ciudad revela una historia sorprendentemente diversa.",
    "support": "Explora monumentos, museos, parques y otros lugares de Hannover en el mapa de Europe Explorer.",
    "cta": "Explorar Hannover en el mapa",
    "storyTitle": "Una ciudad donde la historia se abre a jardines y espacios verdes",
    "factLabel": "¿Sabías que…?",
    "fact": "La cúpula del Nuevo Ayuntamiento alcanza unos 97,7 metros y un ascensor curvo lleva hasta su mirador.",
    "imageAlt": "El Nuevo Ayuntamiento de Hannover reflejado en el estanque Maschteich",
    "back": "Volver a Alemania",
    "story": "Hannover creció junto al río Leine como un asentamiento comercial medieval. El casco antiguo conserva recuerdos de aquel pasado en la Marktkirche, el antiguo ayuntamiento y algunas casas entramadas que sobrevivieron a la destrucción de la Segunda Guerra Mundial. Pero sus espacios públicos también cuentan una historia de transformación: Hannover se convirtió en un centro industrial, administrativo y de transporte de Baja Sajonia. Su monumento más imponente es el Nuevo Ayuntamiento, terminado en 1913. Construido sobre 6.026 pilotes de haya, ofrece vistas panorámicas bajo su cúpula y maquetas históricas que muestran la evolución urbana. Otra atmósfera se encuentra en los jardines de Herrenhausen, cuyo Gran Jardín es uno de los conjuntos barrocos más importantes de Europa. Avenidas geométricas, parterres acuáticos y fuentes enlazan la representación cortesana con la cultura botánica. El lago Maschsee, el bosque urbano Eilenriede y una animada vida cultural completan el panorama. Hannover es una ciudad donde la historia convive con la modernidad y amplios refugios verdes."
  },
  "fr": {
    "locale": "fr_FR",
    "country": "Allemagne",
    "region": "Basse-Saxe",
    "title": "Hanovre – jardins de Herrenhausen, nouvel hôtel de ville et espaces verts | Europe Explorer",
    "description": "Découvrez Hanovre : la vieille ville, le nouvel hôtel de ville monumental, les jardins baroques de Herrenhausen et le lac Maschsee.",
    "kicker": "Jardins royaux et ville moderne sur la Leine",
    "lead": "Hanovre associe l’histoire du nord de l’Allemagne à de vastes parcs, à l’art baroque des jardins et à une silhouette urbaine moderne. Des ruelles à colombages de la vieille ville au dôme du nouvel hôtel de ville et aux rives du Maschsee, la ville dévoile un récit étonnamment riche.",
    "support": "Explorez monuments, musées, parcs et autres lieux de Hanovre sur la carte Europe Explorer.",
    "cta": "Explorer Hanovre sur la carte",
    "storyTitle": "Une ville où l’histoire s’ouvre sur des jardins et des espaces verts",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le dôme du nouvel hôtel de ville culmine à environ 97,7 mètres et un ascenseur courbe mène à sa plateforme panoramique.",
    "imageAlt": "Le nouvel hôtel de ville de Hanovre se reflétant dans le bassin Maschteich",
    "back": "Retour en Allemagne",
    "story": "Hanovre s’est développée sur les rives de la Leine comme une ville marchande médiévale. La vieille ville rappelle encore ce passé avec la Marktkirche, l’ancien hôtel de ville et quelques maisons à colombages qui ont survécu aux destructions de la Seconde Guerre mondiale. Les espaces publics racontent aussi une transformation : Hanovre est devenue un centre industriel, administratif et de transport de Basse-Saxe. Son monument le plus imposant est le nouvel hôtel de ville, achevé en 1913. Édifié sur 6 026 pieux de hêtre, il offre sous son dôme une vue panoramique et des maquettes historiques retraçant l’évolution urbaine. Une autre ambiance règne dans les jardins de Herrenhausen, dont le Grand Jardin compte parmi les ensembles baroques majeurs d’Europe. Allées géométriques, parterres d’eau et fontaines unissent représentation princière et culture botanique. Le lac Maschsee, la forêt urbaine d’Eilenriede et une scène culturelle vivante complètent le tableau. Hanovre fait dialoguer histoire, vie moderne et vastes havres de verdure."
  },
  "it": {
    "locale": "it_IT",
    "country": "Germania",
    "region": "Bassa Sassonia",
    "title": "Hannover – giardini di Herrenhausen, municipio nuovo e spazi verdi | Europe Explorer",
    "description": "Scopri Hannover: il centro storico, il monumentale Nuovo Municipio, i giardini barocchi di Herrenhausen e il lago Maschsee.",
    "kicker": "Giardini reali e città moderna sul fiume Leine",
    "lead": "Hannover unisce la storia della Germania settentrionale a grandi parchi, giardini barocchi e un profilo urbano moderno. Tra le case a graticcio del centro storico, la cupola del Nuovo Municipio e le rive del Maschsee, la città racconta una storia sorprendentemente varia.",
    "support": "Esplora monumenti, musei, parchi e altri luoghi di Hannover sulla mappa Europe Explorer.",
    "cta": "Esplora Hannover sulla mappa",
    "storyTitle": "Una città in cui la storia si apre a giardini e spazi verdi",
    "factLabel": "Lo sapevi?",
    "fact": "La cupola del Nuovo Municipio raggiunge circa 97,7 metri; un singolare ascensore curvo porta alla terrazza panoramica.",
    "imageAlt": "Il Nuovo Municipio di Hannover riflesso nello stagno Maschteich",
    "back": "Torna in Germania",
    "story": "Hannover nacque sulle rive della Leine come insediamento commerciale medievale. Il centro storico conserva tracce di quel passato nella Marktkirche, nel Vecchio Municipio e in alcune case a graticcio sopravvissute alle distruzioni della Seconda guerra mondiale. Gli spazi pubblici raccontano però anche una trasformazione: Hannover divenne un centro industriale, amministrativo e dei trasporti della Bassa Sassonia. Il monumento più imponente è il Nuovo Municipio, completato nel 1913. Costruito su 6.026 pali di faggio, offre sotto la cupola una vista panoramica e modelli storici che illustrano l’evoluzione della città. Un’atmosfera diversa si trova nei giardini di Herrenhausen, il cui Grande Giardino è uno dei complessi barocchi più importanti d’Europa. Viali geometrici, parterre d’acqua e fontane uniscono rappresentazione di corte e cultura botanica. Il lago Maschsee, il bosco urbano Eilenriede e una vivace scena culturale completano il quadro. Hannover alterna storia, modernità e ampi spazi verdi."
  },
  "nl": {
    "locale": "nl_NL",
    "country": "Duitsland",
    "region": "Nedersaksen",
    "title": "Hannover – Herrenhausen-tuinen, nieuw stadhuis en groene stadsruimte | Europe Explorer",
    "description": "Ontdek Hannover: de oude binnenstad, het monumentale Nieuwe Stadhuis, de barokke Herrenhausen-tuinen en de Maschsee.",
    "kicker": "Koninklijke tuinkunst en een moderne stad aan de Leine",
    "lead": "Hannover verbindt Noord-Duitse geschiedenis met ruime parken, barokke tuinkunst en een opvallende moderne skyline. Van vakwerkstraatjes in de oude binnenstad tot de koepel van het Nieuwe Stadhuis en de oevers van de Maschsee: de stad heeft een verrassend veelzijdig verhaal.",
    "support": "Ontdek bezienswaardigheden, musea, parken en andere plekken in Hannover op de Europe Explorer-kaart.",
    "cta": "Ontdek Hannover op de kaart",
    "storyTitle": "Een stad waar geschiedenis overgaat in tuinen en groene ruimte",
    "factLabel": "Wist je dat?",
    "fact": "De koepel van het Nieuwe Stadhuis is ongeveer 97,7 meter hoog; een bijzondere gebogen lift brengt bezoekers naar het uitzichtplatform.",
    "imageAlt": "Het Nieuwe Stadhuis van Hannover weerspiegeld in de Maschteich-vijver",
    "back": "Terug naar Duitsland",
    "story": "Hannover groeide aan de rivier de Leine uit tot een middeleeuwse handelsplaats. De oude binnenstad herinnert met de Marktkirche, het Oude Stadhuis en enkele vakwerkhuizen aan dat verleden; deze gebouwen overleefden de grootschalige verwoesting van de Tweede Wereldoorlog. De openbare ruimte vertelt ook over verandering: Hannover werd een industrieel, bestuurlijk en vervoerscentrum van Nedersaksen. Het meest indrukwekkende monument is het Nieuwe Stadhuis, voltooid in 1913. Het staat op 6.026 beukenhouten palen en biedt onder de koepel een panoramisch uitzicht en historische stadsmodellen. Een heel andere sfeer heerst in de Herrenhausen-tuinen. De Grote Tuin behoort tot Europa’s belangrijkste barokke tuincomplexen; geometrische lanen, waterpartijen en fonteinen verbinden vorstelijke representatie met botanische cultuur. De Maschsee, het stadsbos Eilenriede en een levendige culturele scène voegen extra lagen toe. Hannover laat geschiedenis, modern stadsleven en ruime groene rustplekken naast elkaar bestaan."
  }
};
const mapLinks=LANGS.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');
export async function onRequestGet({params}){const lang=LANGS.includes(params.lang)?params.lang:'en',t=T[lang],canonical=SITE+'/'+lang+SLUG,languageLinks=LANGS.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join(''),jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Hannover','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'North Rhine-Westphalia, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION},{'@type':'ListItem','position':3,'name':'Hannover','item':canonical}]}]},discovery=await destinationDiscoveryHtml(lang,ID),html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${mapLinks}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto}.topbar{padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px}.languages{display:flex;gap:3px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace}.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb,.kicker{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;color:#f2a65a}.hero-grid{display:grid;grid-template-columns:1.05fr .95fr;gap:clamp(34px,5vw,76px);align-items:center}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;color:#f4f1e9;margin:18px 0 20px}.lead{font-size:clamp(17px,1.8vw,20px);line-height:1.7}.map-support{color:#e3ad72;font-size:14px;line-height:1.65}.cta{display:inline-flex;align-items:center;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;min-height:52px;margin-top:20px}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a}.photo-credit{color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080}.story{max-width:1180px;margin:auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9}.story p{font-size:15px;line-height:1.9;color:#b9c6cf}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px;border-top:1px solid #293b4c;color:#81919d;font:10px 'DM Mono',monospace}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:35px 22px}.cta{width:100%;justify-content:center}.story{padding:34px 22px}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}${COUNTRY}">${esc(t.country)}</a> · <a href="/${lang}${REGION}">${esc(t.region)}</a> · Hannover</nav><div class="hero-grid"><div><div class="kicker">${esc(t.kicker)}</div><h1>Hannover</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} ↗</a></div><figure><img class="hero-photo" src="${PHOTO.src}" width="3072" height="2304" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section><section class="story"><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></section>${discovery}</main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${COUNTRY}">${esc(t.back)}</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
