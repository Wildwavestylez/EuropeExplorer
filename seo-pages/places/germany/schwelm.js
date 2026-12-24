import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE="https://europe-explorer.org"
const SLUG="/places/germany/schwelm"
const DESTINATION_ID="de-schwelm"
const CENTER={"lat":"51.2836","lon":"7.2937","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Schwelm-Haus_Martfeld_01.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Schwelm-Haus_Martfeld_01.jpg","author":"Dat doris","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"}
const REGION_PATH="/places/germany/nordrhein-westfalen"
const COUNTRY_PATH="/places/germany"
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "country": "Německo",
    "region": "Severní Porýní-Vestfálsko",
    "title": "Schwelm – staré hrázděné uličky, Christuskirche a Haus Martfeld | Europe Explorer",
    "description": "Objevte Schwelm: zachovalou historickou čtvrť, dvojvěžovou Christuskirche, středověké Haus Martfeld a město na staré obchodní cestě i Jakobsweg.",
    "kicker": "Vestfálské město s dvojím datem založení a živou starou čtvrtí",
    "lead": "Schwelm ukrývá v kompaktním centru uličky s hrázděnými a břidlicovými domy, výraznou dvojvěžovou Christuskirche a stopy dávné obchodní cesty. Na okraji města čeká Haus Martfeld – bývalá vodní tvrz, dnes kulturní a muzejní místo.",
    "support": "Historické centrum, Christuskirche, Haus Martfeld i okolní krajinu objevujte na mapě Europe Exploreru.",
    "cta": "Prozkoumat Schwelm na mapě",
    "storyTitle": "Město, které získalo městská práva dvakrát",
    "factLabel": "Věděli jste?",
    "fact": "Schwelm získal městská práva v roce 1496, o pět let později je ztratil a znovu je obdržel roku 1590.",
    "imageAlt": "Haus Martfeld, někdejší vodní tvrz a dnešní kulturní centrum Schwelmu",
    "story": "Schwelm se rozvíjel kolem fronského dvora a kostela, jejichž kořeny sahají do raného středověku. Jeho poloha na staré dálkové cestě z Kolína k Hellwegu a Dortmundu přinášela obchodu i osídlení výhodu. Roku 1496 získal Schwelm městská práva, ale po sporu o pět let později o ně přišel; teprve roku 1590 se městská privilegia vrátila. Velký požár roku 1722 zničil značnou část tehdejší zástavby, přesto si dnešní staré město uchovalo půvabné hrázděné a břidlicové domy z 18. a 19. století. Nad Kirchplatzem se tyčí Christuskirche, jejíž základní kámen položil pruský král Fridrich Vilém IV. roku 1842 a která byla vysvěcena v roce 1849. Na východním okraji města stojí Haus Martfeld, původně středověká vodní tvrz, dnes muzeum, archiv a kulturní prostor obklopený parkem. Schwelm tak propojuje historii obchodních cest, městských požárů a industriálního růstu s kompaktním centrem, kterým prochází i část Jakobsweg.",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "country": "Deutschland",
    "region": "Nordrhein-Westfalen",
    "title": "Schwelm – Fachwerkgassen, Christuskirche und das historische Haus Martfeld | Europe Explorer",
    "description": "Entdecken Sie Schwelm: die erhaltene Altstadt, die markante Christuskirche mit Doppeltürmen, das mittelalterliche Haus Martfeld und Spuren alter Handelswege und des Jakobswegs.",
    "kicker": "Westfälische Stadt mit doppelter Stadtrechtsgeschichte und lebendiger Altstadt",
    "lead": "Schwelm überrascht mit schmalen Gassen, Fachwerk- und Schieferhäusern, der markanten Christuskirche mit ihren Doppeltürmen und Spuren einer alten Handelsroute. Am östlichen Stadtrand liegt Haus Martfeld – einst eine Wasserburg, heute Museum und Kulturort.",
    "support": "Entdecken Sie Altstadt, Christuskirche, Haus Martfeld und die Umgebung auf der Europe-Explorer-Karte.",
    "cta": "Schwelm auf der Karte entdecken",
    "storyTitle": "Eine Stadt, die zweimal Stadtrechte erhielt",
    "factLabel": "Schon gewusst?",
    "fact": "Schwelm erhielt 1496 Stadtrechte, verlor sie fünf Jahre später und bekam sie 1590 erneut verliehen.",
    "imageAlt": "Haus Martfeld, einstige Wasserburg und heutiger Kulturort in Schwelm",
    "story": "Schwelm entwickelte sich rund um einen Fronhof und eine Kirche, deren Wurzeln bis ins frühe Mittelalter reichen. Die Lage an der alten Fernhandelsstraße von Köln zum Hellweg und nach Dortmund begünstigte Handel und Siedlung. 1496 erhielt Schwelm Stadtrechte, verlor sie nach einem Konflikt bereits fünf Jahre später und bekam die Privilegien erst 1590 zurück. Der große Stadtbrand von 1722 zerstörte einen beträchtlichen Teil der damaligen Bebauung. Dennoch bewahrt die Altstadt heute reizvolle Fachwerk- und Schieferhäuser aus dem 18. und 19. Jahrhundert. Über dem Kirchplatz erhebt sich die Christuskirche: Der preußische König Friedrich Wilhelm IV. legte 1842 den Grundstein, 1849 wurde das Gotteshaus eingeweiht. Am östlichen Stadtrand liegt Haus Martfeld, ursprünglich eine mittelalterliche Wasserburg und heute Museum, Stadtarchiv und Kulturstätte in einem weitläufigen Park. So verbindet Schwelm die Geschichte von Handelswegen, Stadtbränden und industriellem Wachstum mit einem kompakten historischen Zentrum, durch das auch ein Abschnitt des Jakobswegs führt.",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_GB",
    "country": "Germany",
    "region": "North Rhine-Westphalia",
    "title": "Schwelm – historic lanes, the twin-towered Christuskirche and Haus Martfeld | Europe Explorer",
    "description": "Explore Schwelm’s preserved old town, landmark Christuskirche, medieval Haus Martfeld and traces of historic trade routes and the Camino de Santiago.",
    "kicker": "A Westphalian town with a double story of civic rights and a lively old quarter",
    "lead": "Schwelm reveals narrow lanes lined with half-timbered and slate-clad houses, the striking twin-towered Christuskirche and traces of an old trading route. On the eastern edge stands Haus Martfeld, once a moated stronghold and now a museum and cultural venue.",
    "support": "Explore the old town, Christuskirche, Haus Martfeld and surrounding landscape on the Europe Explorer map.",
    "cta": "Explore Schwelm on the map",
    "storyTitle": "A town that received its civic rights twice",
    "factLabel": "Did you know?",
    "fact": "Schwelm received town rights in 1496, lost them five years later and regained them in 1590.",
    "imageAlt": "Haus Martfeld, a former moated stronghold and present-day cultural centre in Schwelm",
    "story": "Schwelm grew around a manor farm and church whose roots reach back to the early Middle Ages. Its position on the old long-distance route from Cologne towards the Hellweg and Dortmund helped trade and settlement flourish. In 1496 Schwelm was granted town rights, but lost them after a dispute just five years later; the privileges returned only in 1590. The great fire of 1722 destroyed much of the town’s buildings, yet today the old quarter still preserves charming half-timbered and slate houses from the eighteenth and nineteenth centuries. Christuskirche rises above Kirchplatz: King Frederick William IV of Prussia laid its foundation stone in 1842, and it was consecrated in 1849. At the eastern edge of town, Haus Martfeld began as a medieval moated stronghold and now houses a museum, town archive and cultural events amid a spacious park. Schwelm brings together the history of trading routes, urban fires and industrial growth in a compact historic centre, crossed by a section of the Camino de Santiago.",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "country": "Alemania",
    "region": "Renania del Norte-Westfalia",
    "title": "Schwelm – callejuelas históricas, Christuskirche y Haus Martfeld | Europe Explorer",
    "description": "Descubre el casco antiguo de Schwelm, la Christuskirche de dos torres, la medieval Haus Martfeld y las huellas de antiguas rutas comerciales y del Camino de Santiago.",
    "kicker": "Ciudad westfaliana con dos concesiones de derechos urbanos y un casco antiguo vivo",
    "lead": "Schwelm sorprende con callejuelas de casas entramadas y revestidas de pizarra, la llamativa Christuskirche de dos torres y vestigios de una antigua ruta comercial. En el borde oriental se encuentra Haus Martfeld, una antigua fortaleza rodeada de agua convertida hoy en museo y centro cultural.",
    "support": "Explora el casco antiguo, la Christuskirche, Haus Martfeld y el paisaje cercano en el mapa de Europe Explorer.",
    "cta": "Explorar Schwelm en el mapa",
    "storyTitle": "Una ciudad que recibió derechos urbanos dos veces",
    "factLabel": "¿Sabías que…?",
    "fact": "Schwelm obtuvo derechos de ciudad en 1496, los perdió cinco años después y los recuperó en 1590.",
    "imageAlt": "Haus Martfeld, antigua fortaleza rodeada de agua y actual centro cultural de Schwelm",
    "story": "Schwelm creció alrededor de una hacienda señorial y una iglesia cuyos orígenes se remontan a la Alta Edad Media. Su ubicación en la antigua ruta comercial de Colonia hacia Hellweg y Dortmund favoreció el comercio y el asentamiento. En 1496 recibió derechos urbanos, pero los perdió tras un conflicto apenas cinco años después; no los recuperó hasta 1590. El gran incendio de 1722 destruyó buena parte de las construcciones de entonces, aunque el casco antiguo conserva hoy encantadoras casas entramadas y revestidas de pizarra de los siglos XVIII y XIX. La Christuskirche domina la plaza Kirchplatz: el rey prusiano Federico Guillermo IV colocó la primera piedra en 1842 y el templo fue consagrado en 1849. En el extremo oriental, Haus Martfeld nació como una fortaleza medieval rodeada de agua y hoy alberga museo, archivo municipal y actividades culturales en un amplio parque. Schwelm reúne así la historia de las rutas comerciales, los incendios urbanos y el crecimiento industrial en un centro histórico compacto por el que también pasa un tramo del Camino de Santiago.",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "country": "Allemagne",
    "region": "Rhénanie-du-Nord-Westphalie",
    "title": "Schwelm – ruelles historiques, Christuskirche et Haus Martfeld | Europe Explorer",
    "description": "Découvrez la vieille ville préservée de Schwelm, la Christuskirche à deux tours, le Haus Martfeld médiéval et les traces des anciennes routes commerciales et du chemin de Saint-Jacques.",
    "kicker": "Ville westphalienne aux droits urbains accordés deux fois et au vieux centre vivant",
    "lead": "Schwelm dévoile des ruelles bordées de maisons à colombages et couvertes d’ardoise, la remarquable Christuskirche à deux tours et les traces d’une ancienne route commerciale. À l’est se trouve Haus Martfeld, autrefois une forteresse entourée d’eau et aujourd’hui musée et lieu culturel.",
    "support": "Explorez la vieille ville, la Christuskirche, Haus Martfeld et les paysages environnants sur la carte Europe Explorer.",
    "cta": "Explorer Schwelm sur la carte",
    "storyTitle": "Une ville qui reçut deux fois ses droits municipaux",
    "factLabel": "Le saviez-vous ?",
    "fact": "Schwelm obtint ses droits de ville en 1496, les perdit cinq ans plus tard et les retrouva en 1590.",
    "imageAlt": "Haus Martfeld, ancienne forteresse entourée d’eau et centre culturel actuel de Schwelm",
    "story": "Schwelm s’est développée autour d’un domaine seigneurial et d’une église dont les origines remontent au haut Moyen Âge. Sa situation sur l’ancienne route commerciale reliant Cologne au Hellweg et à Dortmund favorisa les échanges et l’habitat. En 1496, Schwelm reçut des droits municipaux, mais les perdit à la suite d’un conflit cinq ans plus tard ; ils ne furent rétablis qu’en 1590. Le grand incendie de 1722 détruisit une grande partie des bâtiments de l’époque, mais la vieille ville conserve aujourd’hui de charmantes maisons à colombages et couvertes d’ardoise des XVIIIe et XIXe siècles. La Christuskirche domine la Kirchplatz : le roi prussien Frédéric-Guillaume IV posa la première pierre en 1842 et l’église fut consacrée en 1849. À l’est de la ville, Haus Martfeld était à l’origine une forteresse médiévale entourée d’eau ; elle abrite aujourd’hui un musée, les archives municipales et des activités culturelles dans un vaste parc. Schwelm réunit ainsi l’histoire des routes commerciales, des incendies urbains et de l’essor industriel dans un centre historique compact traversé par une étape du chemin de Saint-Jacques.",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "country": "Germania",
    "region": "Renania Settentrionale-Vestfalia",
    "title": "Schwelm – vicoli storici, Christuskirche e Haus Martfeld | Europe Explorer",
    "description": "Scopri il centro storico di Schwelm, la Christuskirche con le sue due torri, la medievale Haus Martfeld e le tracce delle antiche vie commerciali e del Cammino di Santiago.",
    "kicker": "Città vestfaliana con una doppia storia di diritti civici e un centro antico vivace",
    "lead": "Schwelm svela vicoli stretti tra case a graticcio e rivestite in ardesia, la notevole Christuskirche a doppia torre e le tracce di un’antica via commerciale. Sul margine orientale sorge Haus Martfeld, un tempo fortezza circondata dall’acqua e oggi museo e centro culturale.",
    "support": "Esplora il centro storico, la Christuskirche, Haus Martfeld e il paesaggio circostante sulla mappa Europe Explorer.",
    "cta": "Esplora Schwelm sulla mappa",
    "storyTitle": "Una città che ricevette due volte i diritti civici",
    "factLabel": "Lo sapevi?",
    "fact": "Schwelm ottenne i diritti di città nel 1496, li perse cinque anni dopo e li riacquistò nel 1590.",
    "imageAlt": "Haus Martfeld, antica fortezza circondata dall’acqua e oggi centro culturale di Schwelm",
    "story": "Schwelm si sviluppò intorno a una corte signorile e a una chiesa le cui origini risalgono all’alto Medioevo. La posizione lungo l’antica via commerciale da Colonia verso Hellweg e Dortmund favorì gli scambi e l’insediamento. Nel 1496 Schwelm ottenne i diritti cittadini, ma li perse dopo una disputa appena cinque anni più tardi; furono restituiti soltanto nel 1590. Il grande incendio del 1722 distrusse gran parte degli edifici dell’epoca, eppure il centro storico conserva ancora graziose case a graticcio e rivestite in ardesia del XVIII e XIX secolo. La Christuskirche domina Kirchplatz: il re prussiano Federico Guglielmo IV pose la prima pietra nel 1842 e la chiesa fu consacrata nel 1849. Sul margine orientale, Haus Martfeld nacque come fortezza medievale circondata dall’acqua e oggi ospita museo, archivio cittadino e iniziative culturali in un vasto parco. Schwelm unisce così la storia delle vie commerciali, degli incendi urbani e dello sviluppo industriale in un centro compatto, attraversato anche da un tratto del Cammino di Santiago.",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "country": "Duitsland",
    "region": "Noordrijn-Westfalen",
    "title": "Schwelm – historische straatjes, Christuskirche en Haus Martfeld | Europe Explorer",
    "description": "Ontdek de bewaarde oude binnenstad van Schwelm, de Christuskirche met twee torens, het middeleeuwse Haus Martfeld en sporen van oude handelsroutes en de Jacobsweg.",
    "kicker": "Westfaalse stad met tweemaal stadsrechten en een levendige oude kern",
    "lead": "Schwelm verrast met smalle straatjes, vakwerkhuizen en leien gevels, de markante Christuskirche met twee torens en sporen van een oude handelsroute. Aan de oostrand ligt Haus Martfeld, ooit een waterburcht en nu een museum en culturele plek.",
    "support": "Verken de oude binnenstad, Christuskirche, Haus Martfeld en het omliggende landschap op de Europe Explorer-kaart.",
    "cta": "Ontdek Schwelm op de kaart",
    "storyTitle": "Een stad die tweemaal stadsrechten kreeg",
    "factLabel": "Wist je dat?",
    "fact": "Schwelm kreeg stadsrechten in 1496, verloor ze vijf jaar later en kreeg ze in 1590 opnieuw.",
    "imageAlt": "Haus Martfeld, voormalige waterburcht en huidig cultureel centrum van Schwelm",
    "story": "Schwelm groeide rond een herenhof en een kerk waarvan de wortels teruggaan tot de vroege middeleeuwen. De ligging aan de oude handelsroute van Keulen richting Hellweg en Dortmund bevorderde handel en bewoning. In 1496 kreeg Schwelm stadsrechten, maar na een conflict verloor het die vijf jaar later; pas in 1590 keerden de privileges terug. De grote stadsbrand van 1722 verwoestte een aanzienlijk deel van de bebouwing, maar de oude binnenstad bewaart nog steeds charmante vakwerkhuizen en leien gevels uit de achttiende en negentiende eeuw. Boven het Kirchplatz staat de Christuskirche: de Pruisische koning Frederik Willem IV legde in 1842 de eerste steen en in 1849 werd de kerk ingewijd. Aan de oostkant van de stad ontstond Haus Martfeld als middeleeuwse waterburcht; tegenwoordig zijn er een museum, stadsarchief en culturele activiteiten in een ruim park. Zo verbindt Schwelm de geschiedenis van handelswegen, stadsbranden en industriële groei met een compacte historische kern waar ook een deel van de Jacobsweg doorheen loopt.",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Schwelm','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'North Rhine-Westphalia, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Schwelm','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Schwelm</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b}*{box-sizing:border-box}body{margin:0;min-width:320px}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace}.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.foot{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><p class="kicker">${esc(t.kicker)}</p><h1>Schwelm</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${esc(t.imageAlt)}" width="1280" height="960" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Wikimedia Commons · Wittekind · CC BY-SA 3.0 · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Original file and licence</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html;charset=UTF-8','cache-control':'public,max-age=300,s-maxage=3600'}})}
