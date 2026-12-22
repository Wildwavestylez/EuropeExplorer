import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org',SLUG='/places/germany/eschborn',ID='de-eschborn'
const CENTER={lat:'50.1437',lon:'8.5688',zoom:'17'},LANGS=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Eschborn,_Eschenplatz_1,_Museum.JPG?width=1800',filePage:'https://commons.wikimedia.org/wiki/File:Eschborn,_Eschenplatz_1,_Museum.JPG',author:'Karsten Ratzke',license:'CC0 1.0',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/'}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const T={
  "cs": {
    "locale": "cs_CZ",
    "country": "Německo",
    "region": "Hesensko",
    "title": "Eschborn – historická vesnice a moderní centrum regionu Frankfurt | Europe Explorer",
    "description": "Poznejte Eschborn u Frankfurtu: historický Eschenplatz, muzeum v hrázděném domě, sochy, zelené stezky a výraznou moderní obchodní čtvrť.",
    "kicker": "Hesensko · tradice vedle moderní metropole",
    "lead": "Eschborn je město kontrastů: kolem historického Eschenplatzu přežívá vesnická atmosféra, zatímco na jihu vyrůstá moderní obchodní čtvrť regionu Frankfurtu.",
    "support": "Prozkoumejte staré centrum, kulturní místa i zelené okolí Eschbornu na mapě Europe Exploreru.",
    "cta": "Objevit Eschborn na mapě",
    "storyTitle": "Od vesnice z roku 770 k dynamickému městu",
    "story": "Eschborn leží na východním okraji okresu Main-Taunus, těsně u Frankfurtu, ale jeho příběh nezačíná v kancelářských věžích. Archeologické nálezy podél potoka Westerbach ukazují osídlení už před 3 500 lety. První písemná zmínka o místě zvaném Aschebrunne pochází z 12. června 770, kdy bylo v listině kláštera Lorsch uvedeno darování půdy a vinice. Vesnice prošla ničivými událostmi, včetně bouře roku 875 a válečných zkázu v 17. století, přesto si staré centrum uchovalo původní strukturu. Železnice z Frankfurtu do Kronbergu, otevřená roku 1874, nastartovala proměnu a městská práva Eschborn získal v roce 1970. O dva roky později se spojil s Niederhöchstadtem. Dnes se zde potkává mezinárodní ekonomika s hrázděnými domy, muzeem, sochařskými trasami a zelenými cestami podél Westerbachu.",
    "factLabel": "Věděli jste?",
    "fact": "Eschborn je písemně doložen už v roce 770; Niederhöchstadt se v listinách objevuje o 12 let později.",
    "imageAlt": "Historický Eschenplatz v Eschbornu s hrázděným domem a moderní budovou muzea",
    "back": "Zpět do Německa"
  },
  "de": {
    "locale": "de_DE",
    "country": "Deutschland",
    "region": "Hessen",
    "title": "Eschborn – historische Dorfmitte und modernes Wirtschaftsleben | Europe Explorer",
    "description": "Entdecke Eschborn bei Frankfurt: den historischen Eschenplatz, das Museum im Fachwerkhaus, Kunstwege, Grünflächen und die moderne Bürostadt.",
    "kicker": "Hessen · Tradition trifft Metropolregion",
    "lead": "Eschborn ist eine Stadt der Kontraste: Rund um den historischen Eschenplatz lebt der alte Dorfcharakter weiter, während im Süden ein modernes Wirtschaftszentrum gewachsen ist.",
    "support": "Entdecke Eschborns alten Ortskern, Kulturorte und grüne Wege auf der Europe-Explorer-Karte.",
    "cta": "Eschborn auf der Karte entdecken",
    "storyTitle": "Vom Dorf des Jahres 770 zum dynamischen Standort",
    "story": "Eschborn liegt am östlichen Rand des Main-Taunus-Kreises, direkt neben Frankfurt, doch seine Geschichte beginnt lange vor den Bürotürmen. Archäologische Funde entlang des Westerbachs belegen Siedlungsspuren vor rund 3.500 Jahren. Erstmals schriftlich erscheint der Ort als Aschebrunne am 12. Juni 770 in einer Schenkungsurkunde an das Kloster Lorsch, die Land und einen Weinberg erwähnt. Das Dorf erlebte schwere Einschnitte, darunter ein Unwetter im Jahr 875 und die fast vollständige Zerstörung im Dreißigjährigen Krieg, bewahrte aber Teile seiner alten Ortsstruktur. Die 1874 eröffnete Bahnstrecke von Frankfurt nach Kronberg leitete den Wandel ein. 1970 erhielt Eschborn Stadtrechte; zwei Jahre später schlossen sich Eschborn und Niederhöchstadt zusammen. Heute prägen internationale Unternehmen die Stadt, doch am Eschenplatz stehen weiterhin Fachwerk und Stadtmuseum. Kunst im öffentlichen Raum, Wege am Westerbach und das nahe Arboretum verbinden urbane Dynamik mit Natur und Geschichte.",
    "factLabel": "Schon gewusst?",
    "fact": "Eschborn wurde 770 erstmals schriftlich erwähnt; Niederhöchstadt erscheint zwölf Jahre später in den Urkunden.",
    "imageAlt": "Historischer Eschenplatz mit Fachwerkhaus und moderner Museumsarchitektur",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_GB",
    "country": "Germany",
    "region": "Hesse",
    "title": "Eschborn – historic village roots and modern Rhine-Main city | Europe Explorer",
    "description": "Explore Eschborn near Frankfurt: historic Eschenplatz, a museum beside half-timbered buildings, public art, green paths and a thriving business district.",
    "kicker": "Hesse · tradition beside a metropolitan hub",
    "lead": "Eschborn is a city of contrasts: village character survives around historic Eschenplatz, while a modern business district has grown on its southern edge.",
    "support": "Explore Eschborn’s old centre, cultural sights and green surroundings on the Europe Explorer map.",
    "cta": "Discover Eschborn on the map",
    "storyTitle": "From a village recorded in 770 to a modern city",
    "story": "Eschborn lies on the eastern edge of the Main-Taunus district, right beside Frankfurt, but its story began long before office towers appeared. Archaeological finds along the Westerbach stream point to settlement around 3,500 years ago. The place was first recorded in writing as Aschebrunne on 12 June 770, in a deed giving land and a vineyard to Lorsch Abbey. The village endured major upheavals, including a devastating storm in 875 and near destruction during the Thirty Years’ War, yet traces of its historic layout remain. The railway from Frankfurt to Kronberg, opened in 1874, helped set a new course. Eschborn received town rights in 1970, and Niederhöchstadt joined it in 1972. Today international businesses shape the skyline, but historic Eschenplatz still brings together half-timbered architecture and the city museum. Public sculptures, paths along the Westerbach and the nearby Arboretum Main-Taunus offer a greener, cultural side to this fast-moving Rhine-Main town.",
    "factLabel": "Did you know?",
    "fact": "Eschborn was first documented in 770; Niederhöchstadt appears in records twelve years later.",
    "imageAlt": "Historic Eschenplatz in Eschborn with half-timbered house and modern museum",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "country": "Alemania",
    "region": "Hesse",
    "title": "Eschborn – raíces históricas y moderna ciudad del Rin-Meno | Europe Explorer",
    "description": "Descubre Eschborn, junto a Fráncfort: la histórica plaza Eschenplatz, el museo junto a casas entramadas, arte público y zonas verdes.",
    "kicker": "Hesse · tradición junto a una región metropolitana",
    "lead": "Eschborn es una ciudad de contrastes: conserva el ambiente de pueblo alrededor de Eschenplatz, mientras al sur se extiende un moderno centro empresarial.",
    "support": "Explora el casco antiguo, los espacios culturales y los caminos verdes de Eschborn en el mapa de Europe Explorer.",
    "cta": "Descubrir Eschborn en el mapa",
    "storyTitle": "De pueblo documentado en 770 a ciudad dinámica",
    "story": "Eschborn se encuentra en el borde oriental del distrito de Main-Taunus, junto a Fráncfort, pero su historia comenzó mucho antes de los edificios de oficinas. Los hallazgos arqueológicos a lo largo del arroyo Westerbach indican asentamientos hace unos 3.500 años. El lugar aparece por primera vez por escrito como Aschebrunne el 12 de junio de 770, en una escritura que donaba tierras y un viñedo al monasterio de Lorsch. La localidad sufrió graves episodios, incluida una tormenta devastadora en 875 y casi su destrucción durante la Guerra de los Treinta Años, aunque conserva parte de su trazado antiguo. El ferrocarril de Fráncfort a Kronberg, inaugurado en 1874, impulsó su transformación. Eschborn obtuvo el título de ciudad en 1970 y Niederhöchstadt se incorporó en 1972. Hoy las empresas internacionales marcan su perfil, pero Eschenplatz mantiene casas entramadas y el museo municipal. Esculturas públicas, senderos junto al Westerbach y el cercano Arboretum Main-Taunus muestran una faceta cultural y verde de esta ciudad moderna.",
    "factLabel": "¿Sabías que…?",
    "fact": "Eschborn aparece documentado por primera vez en 770; Niederhöchstadt figura en los archivos doce años después.",
    "imageAlt": "Eschenplatz histórico con casa entramada y arquitectura moderna del museo",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "country": "Allemagne",
    "region": "Hesse",
    "title": "Eschborn – héritage villageois et ville moderne du Rhin-Main | Europe Explorer",
    "description": "Découvrez Eschborn près de Francfort : la place historique Eschenplatz, le musée et ses maisons à colombages, l’art public et les espaces verts.",
    "kicker": "Hesse · tradition au cœur d’une métropole",
    "lead": "Eschborn est une ville de contrastes : l’atmosphère villageoise demeure autour d’Eschenplatz, tandis qu’un quartier d’affaires moderne s’est développé au sud.",
    "support": "Explorez le vieux centre, les lieux culturels et les chemins verts d’Eschborn sur la carte Europe Explorer.",
    "cta": "Découvrir Eschborn sur la carte",
    "storyTitle": "Du village mentionné en 770 à une ville dynamique",
    "story": "Eschborn se situe à l’est du Main-Taunus-Kreis, juste à côté de Francfort, mais son histoire précède largement les tours de bureaux. Des découvertes archéologiques le long du Westerbach témoignent d’une présence humaine il y a environ 3 500 ans. Le lieu apparaît pour la première fois sous le nom d’Aschebrunne le 12 juin 770, dans un acte de donation de terres et d’un vignoble à l’abbaye de Lorsch. Le village a connu de graves épreuves, notamment une tempête dévastatrice en 875 et une destruction presque totale pendant la guerre de Trente Ans, tout en conservant des traces de son ancien plan. L’ouverture en 1874 de la ligne ferroviaire Francfort–Kronberg amorça sa transformation. Eschborn obtint le statut de ville en 1970, puis Niederhöchstadt la rejoignit en 1972. Aujourd’hui, les entreprises internationales façonnent son paysage, mais Eschenplatz conserve ses maisons à colombages et son musée. Sculptures, chemins le long du Westerbach et Arboretum Main-Taunus révèlent une facette culturelle et verdoyante de cette ville du Rhin-Main.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Eschborn est mentionnée pour la première fois en 770 ; Niederhöchstadt apparaît dans les archives douze ans plus tard.",
    "imageAlt": "Eschenplatz historique avec maison à colombages et bâtiment moderne du musée",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "country": "Germania",
    "region": "Assia",
    "title": "Eschborn – origini storiche e moderna città della regione Reno-Meno | Europe Explorer",
    "description": "Scopri Eschborn vicino a Francoforte: la storica Eschenplatz, il museo accanto alle case a graticcio, arte pubblica e spazi verdi.",
    "kicker": "Assia · tradizione accanto alla metropoli",
    "lead": "Eschborn è una città di contrasti: intorno alla storica Eschenplatz sopravvive l’atmosfera del villaggio, mentre a sud è cresciuto un moderno polo economico.",
    "support": "Esplora il centro storico, i luoghi culturali e i percorsi verdi di Eschborn sulla mappa Europe Explorer.",
    "cta": "Scopri Eschborn sulla mappa",
    "storyTitle": "Da villaggio citato nel 770 a città dinamica",
    "story": "Eschborn si trova sul margine orientale del Main-Taunus-Kreis, accanto a Francoforte, ma la sua storia precede di molto i grattacieli degli uffici. I reperti archeologici lungo il torrente Westerbach indicano insediamenti risalenti a circa 3.500 anni fa. Il luogo compare per la prima volta nei documenti come Aschebrunne il 12 giugno 770, in un atto che donava terre e un vigneto all’abbazia di Lorsch. Il villaggio attraversò gravi sconvolgimenti, tra cui una tempesta devastante nell’875 e la quasi completa distruzione durante la Guerra dei Trent’anni, conservando però tracce della struttura antica. La ferrovia Francoforte-Kronberg, aperta nel 1874, avviò la trasformazione. Eschborn ottenne lo status di città nel 1970 e Niederhöchstadt si unì nel 1972. Oggi le imprese internazionali definiscono il profilo urbano, ma Eschenplatz conserva case a graticcio e museo cittadino. Sculture pubbliche, sentieri lungo il Westerbach e il vicino Arboretum Main-Taunus mostrano il volto culturale e verde della città.",
    "factLabel": "Lo sapevi?",
    "fact": "Eschborn è documentata per la prima volta nel 770; Niederhöchstadt compare negli archivi dodici anni dopo.",
    "imageAlt": "Eschenplatz storico con casa a graticcio e moderna architettura del museo",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "country": "Duitsland",
    "region": "Hessen",
    "title": "Eschborn – historische dorpskern en moderne stad in het Rijn-Maingebied | Europe Explorer",
    "description": "Ontdek Eschborn bij Frankfurt: het historische Eschenplatz, museum en vakwerkhuizen, openbare kunst en groene wandelroutes.",
    "kicker": "Hessen · traditie naast de metropoolregio",
    "lead": "Eschborn is een stad vol contrasten: rond het historische Eschenplatz leeft de oude dorpssfeer voort, terwijl in het zuiden een modern zakencentrum is ontstaan.",
    "support": "Verken de oude kern, culturele plekken en groene omgeving van Eschborn op de Europe Explorer-kaart.",
    "cta": "Eschborn op de kaart ontdekken",
    "storyTitle": "Van dorp dat in 770 werd genoemd tot moderne stad",
    "story": "Eschborn ligt aan de oostrand van het Main-Taunus-Kreis, direct naast Frankfurt, maar de geschiedenis begon lang vóór de kantoortorens. Archeologische vondsten langs de Westerbach wijzen op bewoning zo’n 3.500 jaar geleden. De plaats wordt op 12 juni 770 voor het eerst schriftelijk genoemd als Aschebrunne, in een schenking van land en een wijngaard aan de abdij van Lorsch. Het dorp kende zware tijden, waaronder een verwoestende storm in 875 en bijna volledige verwoesting tijdens de Dertigjarige Oorlog, maar delen van de oude dorpsstructuur bleven herkenbaar. De spoorlijn Frankfurt–Kronberg, geopend in 1874, zette de verandering in gang. Eschborn kreeg stadsrechten in 1970 en Niederhöchstadt werd in 1972 toegevoegd. Tegenwoordig bepalen internationale bedrijven het stadsbeeld, maar op Eschenplatz staan nog vakwerkhuizen en het stadsmuseum. Kunstwerken in de openbare ruimte, wandelpaden langs de Westerbach en het nabijgelegen Arboretum Main-Taunus laten de groene en culturele kant van deze moderne Rijn-Mainstad zien.",
    "factLabel": "Wist je dat?",
    "fact": "Eschborn werd in 770 voor het eerst schriftelijk genoemd; Niederhöchstadt verschijnt twaalf jaar later in documenten.",
    "imageAlt": "Historisch Eschenplatz met vakwerkhuis en moderne museumarchitectuur",
    "back": "Terug naar Duitsland"
  }
}
function breadcrumb(lang,t){return '<nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places">Europe</a> <span aria-hidden="true">/</span> <a href="/'+lang+'/places/germany">'+esc(t.country)+'</a> <span aria-hidden="true">/</span> <a href="/'+lang+'/places/germany/hessen">'+esc(t.region)+'</a> <span aria-hidden="true">/</span> <span aria-current="page">Eschborn</span></nav>'}
export async function onRequestGet({params}){const lang=LANGS.includes(params?.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const languageLinks=LANGS.map(l=>'<a href="/'+l+SLUG+'"'+(l===lang?' class="active" aria-current="page"':'')+'>'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@type':'City','name':'Eschborn','containedInPlace':{'@type':'AdministrativeArea','name':'Hesse, Germany'},'url':canonical,'description':t.description,'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon}};const breadcrumbLd={'@context':'https://schema.org','@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':'Europe','item':SITE+'/'+lang+'/places'},{'@type':'ListItem','position':2,'name':t.country,'item':SITE+'/'+lang+'/places/germany'},{'@type':'ListItem','position':3,'name':t.region,'item':SITE+'/'+lang+'/places/germany/hessen'},{'@type':'ListItem','position':4,'name':'Eschborn','item':canonical}]};const discovery=await destinationDiscoveryHtml(lang,ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}">${LANGS.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('')}<link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}"><meta property="og:type" content="website"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd)}</script><script type="application/ld+json">${JSON.stringify(breadcrumbLd)}</script><style>*{box-sizing:border-box}body{margin:0;background:#0d1b2a;color:#f3f0e8;font-family:Inter,Arial,sans-serif}.shell{max-width:1440px;margin:auto}.topbar{padding:22px clamp(22px,5vw,78px);display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #293b4c}.brand{color:#f2a65a;text-decoration:none;font-weight:800;letter-spacing:1.5px}.brand-light{color:#aab8c3;font-weight:400}.languages{display:flex;gap:12px}.languages a{color:#aab8c3;text-decoration:none;font:12px monospace}.languages a.active{color:#f2a65a}.hero{padding:48px clamp(22px,5vw,78px) 36px}.crumb{font-size:12px;color:#90a2b1;margin-bottom:26px}.crumb a{color:#c3d0d8;text-decoration:none}.hero-grid{display:grid;grid-template-columns:1fr 1fr;gap:42px;align-items:center}.kicker{color:#e4b47d;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:16px}.copy h1{font-size:clamp(38px,5vw,66px);letter-spacing:-2px;margin:0 0 20px}.lead{font-size:clamp(17px,2vw,21px);line-height:1.65;color:#d4dde2;margin:0 0 18px}.map-support{font-size:14px;line-height:1.7;color:#9eb0bd;margin:0 0 22px}.cta{display:inline-flex;align-items:center;gap:12px;padding:15px 22px;border-radius:8px;background:#e8a65d;color:#172332;text-decoration:none;font-weight:750;min-height:50px}.photo-wrap{margin:0}.hero-photo{display:block;width:100%;height:auto;max-height:none;object-fit:contain;border-radius:12px}.photo-credit{margin-top:10px;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:52px 28px}.story h2{font-size:clamp(23px,3vw,34px);line-height:1.25;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,78px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:36px}.story{padding:42px 24px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column;gap:18px}.languages{justify-content:flex-start}.hero{padding:30px 22px}.copy h1{letter-spacing:-1.5px}.lead{font-size:16px}.cta{width:100%;justify-content:center}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER <span class="brand-light">/ DISCOVER</span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb(lang,t)}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Eschborn</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="/?view=map&country=DE&lang=${lang}&lat=${CENTER.lat}&lon=${CENTER.lon}&zoom=${CENTER.zoom}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="853" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons · ${PHOTO.author}</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/germany">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
