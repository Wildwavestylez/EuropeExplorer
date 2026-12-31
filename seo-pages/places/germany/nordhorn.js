import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org', SLUG='/places/germany/nordhorn', DESTINATION_ID='de-nordhorn'
const CENTER={lat:'52.4319',lon:'7.0678',zoom:'16'}, SUPPORTED=['cs','de','en','es','fr','it','nl']
const REGION_PATH='/places/germany/niedersachsen', COUNTRY_PATH='/places/germany'
const IMAGE="https://upload.wikimedia.org/wikipedia/commons/6/67/Nordhorn_Ev.ref.Kirche_Am_Markt.jpg"
const PHOTO={src:"https://upload.wikimedia.org/wikipedia/commons/6/67/Nordhorn_Ev.ref.Kirche_Am_Markt.jpg",filePage:"https://commons.wikimedia.org/wiki/File:Nordhorn_Ev.ref.Kirche_Am_Markt.jpg",author:"Heribert Duling (Famduling)",license:"CC BY-SA 3.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/3.0/"}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Dolní Sasko",
    "country": "Německo",
    "title": "Nordhorn – vodní město na hranici Nizozemska | Europe Explorer",
    "description": "Objevte Nordhorn, vodní město na řece Vechte s textilní historií, kanály, Vechtesee a zelenou zoologickou zahradou.",
    "kicker": "Nordhorn – město, které objímá voda a spojuje dvě země",
    "lead": "Řeka Vechte a síť kanálů utvářejí Nordhorn jako neobvyklé vodní město na jihozápadě Dolního Saska. Historii textilního průmyslu tu doplňují plavby centrem, jezero Vechtesee, sochařská stezka i blízkost nizozemské hranice.",
    "support": "Na mapě Europe Exploreru objevte historické centrum, vodní cesty, muzea, park i zajímavá místa v okolí Nordhornu.",
    "cta": "Prozkoumat Nordhorn na mapě",
    "storyTitle": "Od obchodní řeky k městu kanálů a textilu",
    "story": "Nordhorn získal městská práva roku 1379 a po staletí prosperoval díky plavbě po řece Vechte, která spojovala místní obchodníky s nizozemskými vodními cestami a oblastí dnešního IJsselmeeru. Když se tato doprava na počátku 19. století změnila, město hledalo nový směr. Rozhodující obrat přinesly textilní továrny založené od roku 1839. Výroba látek a zástěrových tkanin proměnila Nordhorn v jedno z významných center německého textilního průmyslu; firmy NINO, Povel a Rawe ovlivňovaly zdejší život až do období strukturálních změn v druhé polovině 20. století. Jejich dědictví dnes připomínají muzea a přestavěné industriální areály. Voda mezitím zůstala součástí identity města: Vechte, kanály a jezero vytvářejí prostor pro lodní výlety i cyklistiku. Nordhorn tak propojuje industriální minulost, zelené okolí a živé přeshraniční vazby.",
    "factLabel": "Věděli jste?",
    "fact": "V 60. letech 20. století pracovalo v nordhornském textilním průmyslu přibližně 12 000 lidí.",
    "imageAlt": "Kanál v centru vodního města Nordhorn",
    "back": "Zpět do Dolního Saska"
  },
  "de": {
    "locale": "de_DE",
    "region": "Niedersachsen",
    "country": "Deutschland",
    "title": "Nordhorn – Wasserstadt an der niederländischen Grenze | Europe Explorer",
    "description": "Entdecke Nordhorn an der Vechte: Kanäle, Textilgeschichte, Vechtesee, Tierpark und eine lebendige Grenzstadt nahe den Niederlanden.",
    "kicker": "Nordhorn – eine Wasserstadt zwischen zwei Ländern",
    "lead": "Die Vechte und ein Netz von Kanälen prägen Nordhorn im Südwesten Niedersachsens als ungewöhnliche Wasserstadt. Zur Textilgeschichte kommen Bootstouren durch die Innenstadt, der Vechtesee, Kunst im öffentlichen Raum und die unmittelbare Nähe zu den Niederlanden.",
    "support": "Entdecke auf der Europe-Explorer-Karte die Altstadt, Wasserwege, Museen, den Tierpark und weitere Orte rund um Nordhorn.",
    "cta": "Nordhorn auf der Karte entdecken",
    "storyTitle": "Vom Handelsfluss zur Stadt der Kanäle und Textilien",
    "story": "Nordhorn erhielt 1379 Stadtrechte und lebte über Jahrhunderte von der Schifffahrt auf der Vechte. Der Fluss verband den örtlichen Handel mit niederländischen Wasserwegen und dem Gebiet des heutigen IJsselmeers. Als diese Verkehrsform zu Beginn des 19. Jahrhunderts an Bedeutung verlor, geriet die Stadt in eine Krise. Neue Textilfabriken ab 1839 leiteten den Wandel ein. Die Herstellung von Stoffen und Schürzengewebe machte Nordhorn zu einem bedeutenden Zentrum der deutschen Textilindustrie. Die Unternehmen NINO, Povel und Rawe prägten Arbeit, Stadtbild und Alltag bis zum Strukturwandel in der zweiten Hälfte des 20. Jahrhunderts. Heute erinnern Museen und umgenutzte Fabrikareale an dieses industrielle Erbe. Das Wasser blieb zugleich Teil der Stadtidentität: Vechte, Kanäle und Vechtesee bieten Raum für Bootstouren und Radausflüge. So verbindet Nordhorn Industriegeschichte, grüne Landschaft und lebendige grenzüberschreitende Beziehungen.",
    "factLabel": "Schon gewusst?",
    "fact": "In den 1960er-Jahren arbeiteten rund 12.000 Menschen in Nordhorns Textilindustrie.",
    "imageAlt": "Ein Kanal im Zentrum der Wasserstadt Nordhorn",
    "back": "Zurück nach Niedersachsen"
  },
  "en": {
    "locale": "en_US",
    "region": "Lower Saxony",
    "country": "Germany",
    "title": "Nordhorn – a canal city on the Dutch border | Europe Explorer",
    "description": "Explore Nordhorn on the Vechte: canals, textile heritage, Lake Vechtesee, a family zoo and a lively town beside the Netherlands.",
    "kicker": "Nordhorn – a water city connecting two countries",
    "lead": "The Vechte River and a network of canals shape Nordhorn in southwest Lower Saxony into a distinctive water town. Its textile past meets boat trips through the centre, Lake Vechtesee, public art and the close connection with the Netherlands.",
    "support": "Explore Nordhorn’s historic centre, waterways, museums, zoo and nearby places on the Europe Explorer map.",
    "cta": "Explore Nordhorn on the map",
    "storyTitle": "From trading river to a city of canals and textiles",
    "story": "Nordhorn received town rights in 1379 and prospered for centuries through shipping on the River Vechte. The river linked local merchants with Dutch waterways and the area of today’s IJsselmeer. When this trade declined in the early 19th century, the town faced a period of economic uncertainty. Textile factories established from 1839 brought a new direction. Fabric and apron-cloth production turned Nordhorn into one of Germany’s important textile centres. Companies such as NINO, Povel and Rawe shaped employment and urban life until industrial restructuring in the second half of the 20th century. Museums and converted factory sites now preserve traces of this legacy. Water remains central to Nordhorn’s identity: the Vechte, canals and Vechtesee invite boat trips and cycling along the banks. The town brings together industrial history, green surroundings and lively cross-border links in a quietly distinctive way.",
    "factLabel": "Did you know?",
    "fact": "Around 12,000 people worked in Nordhorn’s textile industry in the 1960s.",
    "imageAlt": "A canal in the centre of Nordhorn, the water city",
    "back": "Back to Lower Saxony"
  },
  "es": {
    "locale": "es_ES",
    "region": "Baja Sajonia",
    "country": "Alemania",
    "title": "Nordhorn – ciudad de canales junto a la frontera neerlandesa | Europe Explorer",
    "description": "Descubre Nordhorn junto al río Vechte: canales, historia textil, lago Vechtesee, zoológico y una ciudad fronteriza cerca de los Países Bajos.",
    "kicker": "Nordhorn – una ciudad de agua que une dos países",
    "lead": "El río Vechte y una red de canales convierten Nordhorn, en el suroeste de Baja Sajonia, en una singular ciudad acuática. Su pasado textil convive con paseos en barco, el lago Vechtesee, arte público y la cercanía de los Países Bajos.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, los canales, museos, el parque zoológico y los alrededores de Nordhorn.",
    "cta": "Explorar Nordhorn en el mapa",
    "storyTitle": "Del río comercial a la ciudad de canales y textiles",
    "story": "Nordhorn obtuvo sus derechos de ciudad en 1379 y durante siglos prosperó gracias a la navegación por el río Vechte. El río conectaba el comercio local con las vías fluviales neerlandesas y la zona del actual IJsselmeer. Cuando este tráfico perdió importancia a comienzos del siglo XIX, la ciudad tuvo que buscar otro rumbo. Las fábricas textiles fundadas desde 1839 impulsaron su transformación. La producción de tejidos y telas para delantales convirtió Nordhorn en uno de los centros textiles importantes de Alemania. Empresas como NINO, Povel y Rawe marcaron el trabajo y la vida urbana hasta la reestructuración industrial de la segunda mitad del siglo XX. Hoy, museos y antiguas fábricas reutilizadas conservan ese legado. El agua sigue definiendo la ciudad: la Vechte, los canales y el Vechtesee invitan a navegar y recorrer sus orillas en bicicleta. Nordhorn reúne así historia industrial, naturaleza y vínculos transfronterizos.",
    "factLabel": "¿Sabías que…?",
    "fact": "En la década de 1960, unas 12.000 personas trabajaban en la industria textil de Nordhorn.",
    "imageAlt": "Un canal en el centro de Nordhorn, la ciudad acuática",
    "back": "Volver a Baja Sajonia"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Basse-Saxe",
    "country": "Allemagne",
    "title": "Nordhorn – ville d’eau à la frontière néerlandaise | Europe Explorer",
    "description": "Découvrez Nordhorn sur la Vechte : canaux, patrimoine textile, lac Vechtesee, zoo familial et ville animée près des Pays-Bas.",
    "kicker": "Nordhorn – une ville d’eau entre deux pays",
    "lead": "La Vechte et un réseau de canaux donnent à Nordhorn, dans le sud-ouest de la Basse-Saxe, son caractère singulier de ville d’eau. Son passé textile se mêle aux promenades en bateau, au lac Vechtesee, à l’art public et à la proximité des Pays-Bas.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, les voies d’eau, les musées, le zoo et les environs de Nordhorn.",
    "cta": "Découvrir Nordhorn sur la carte",
    "storyTitle": "Du fleuve commerçant à la ville des canaux et du textile",
    "story": "Nordhorn obtint ses droits de ville en 1379 et prospéra pendant des siècles grâce à la navigation sur la Vechte. Le fleuve reliait le commerce local aux voies d’eau néerlandaises et à la région de l’actuel IJsselmeer. Lorsque ce trafic déclina au début du XIXe siècle, la ville dut trouver une nouvelle voie. Les premières usines textiles, fondées à partir de 1839, lancèrent sa transformation. La production de tissus et d’étoffes pour tabliers fit de Nordhorn l’un des centres textiles importants d’Allemagne. NINO, Povel et Rawe marquèrent l’emploi et la vie urbaine jusqu’aux mutations industrielles de la seconde moitié du XXe siècle. Des musées et d’anciens sites d’usine reconvertis en témoignent aujourd’hui. L’eau reste au cœur de l’identité locale : Vechte, canaux et Vechtesee invitent aux excursions en bateau et aux balades à vélo. Nordhorn associe ainsi héritage industriel, nature et liens transfrontaliers.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Dans les années 1960, environ 12 000 personnes travaillaient dans l’industrie textile de Nordhorn.",
    "imageAlt": "Un canal au centre de Nordhorn, la ville d’eau",
    "back": "Retour en Basse-Saxe"
  },
  "it": {
    "locale": "it_IT",
    "region": "Bassa Sassonia",
    "country": "Germania",
    "title": "Nordhorn – città d’acqua al confine con i Paesi Bassi | Europe Explorer",
    "description": "Scopri Nordhorn sulla Vechte: canali, storia tessile, lago Vechtesee, zoo per famiglie e una città vivace vicino ai Paesi Bassi.",
    "kicker": "Nordhorn – una città d’acqua tra due paesi",
    "lead": "Il fiume Vechte e una rete di canali rendono Nordhorn, nella Bassa Sassonia sud-occidentale, una città d’acqua particolare. Il passato tessile si intreccia con gite in barca, il lago Vechtesee, arte pubblica e vicinanza ai Paesi Bassi.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico, i canali, i musei, lo zoo e i dintorni di Nordhorn.",
    "cta": "Scopri Nordhorn sulla mappa",
    "storyTitle": "Dal fiume commerciale alla città dei canali e dei tessuti",
    "story": "Nordhorn ottenne i diritti di città nel 1379 e per secoli prosperò grazie alla navigazione sulla Vechte. Il fiume collegava il commercio locale alle vie d’acqua olandesi e alla zona dell’attuale IJsselmeer. Quando questo traffico diminuì all’inizio del XIX secolo, la città dovette trovare una nuova strada. Le fabbriche tessili avviate dal 1839 ne cambiarono il destino. La produzione di tessuti e stoffe per grembiuli trasformò Nordhorn in uno dei centri tessili più importanti della Germania. NINO, Povel e Rawe influenzarono lavoro e vita cittadina fino alla ristrutturazione industriale della seconda metà del Novecento. Musei e vecchi stabilimenti riconvertiti ne conservano oggi la memoria. L’acqua resta parte dell’identità locale: Vechte, canali e Vechtesee invitano a gite in barca e percorsi in bicicletta. Nordhorn unisce così storia industriale, paesaggio verde e relazioni transfrontaliere.",
    "factLabel": "Lo sapevi?",
    "fact": "Negli anni Sessanta circa 12.000 persone lavoravano nell’industria tessile di Nordhorn.",
    "imageAlt": "Un canale nel centro della città d’acqua di Nordhorn",
    "back": "Torna in Bassa Sassonia"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Nedersaksen",
    "country": "Duitsland",
    "title": "Nordhorn – waterstad aan de Nederlandse grens | Europe Explorer",
    "description": "Ontdek Nordhorn aan de Vechte: kanalen, textielgeschiedenis, de Vechtesee, een familiedierentuin en een levendige grensstad.",
    "kicker": "Nordhorn – een waterstad die twee landen verbindt",
    "lead": "De rivier de Vechte en een netwerk van kanalen maken Nordhorn in het zuidwesten van Nedersaksen tot een bijzondere waterstad. Het textielverleden gaat samen met boottochten, de Vechtesee, kunst in de openbare ruimte en de nabijheid van Nederland.",
    "support": "Ontdek op de Europe Explorer-kaart de historische binnenstad, waterwegen, musea, dierentuin en omgeving van Nordhorn.",
    "cta": "Nordhorn op de kaart ontdekken",
    "storyTitle": "Van handelsrivier tot stad van kanalen en textiel",
    "story": "Nordhorn kreeg in 1379 stadsrechten en leefde eeuwenlang van de scheepvaart op de Vechte. De rivier verbond de lokale handel met Nederlandse waterwegen en het gebied van het huidige IJsselmeer. Toen deze vervoersroute begin negentiende eeuw aan belang verloor, moest de stad een nieuwe richting zoeken. Textielfabrieken die vanaf 1839 werden opgericht, brachten verandering. De productie van stoffen en schortweefsels maakte Nordhorn tot een belangrijk centrum van de Duitse textielindustrie. NINO, Povel en Rawe bepaalden werk en stadsleven tot de industriële veranderingen in de tweede helft van de twintigste eeuw. Musea en herbestemde fabrieksterreinen bewaren nu deze geschiedenis. Water blijft deel van de identiteit: de Vechte, kanalen en Vechtesee nodigen uit tot boottochten en fietsen langs de oevers. Zo combineert Nordhorn industrieel erfgoed, groene omgeving en grensoverschrijdende contacten.",
    "factLabel": "Wist je dat?",
    "fact": "In de jaren zestig werkten ongeveer 12.000 mensen in de textielindustrie van Nordhorn.",
    "imageAlt": "Een kanaal in het centrum van waterstad Nordhorn",
    "back": "Terug naar Nedersaksen"
  }
}
function html(lang){const t=T[lang],canonical=SITE+'/'+lang+SLUG,alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join(''),related=destinationDiscoveryHtml({destinationId:DESTINATION_ID,lang}),jsonLd={'@context':'https://schema.org','@type':'City','name':'Nordhorn','url':canonical,'description':t.description,'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)},'image':IMAGE};return '<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(t.title)+'</title><meta name="description" content="'+esc(t.description)+'"><link rel="canonical" href="'+canonical+'">'+alternates+'<link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'"><meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+IMAGE+'"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+IMAGE+'"><script type="application/ld+json">'+JSON.stringify(jsonLd).replace(/</g,'\\u003c')+'</script><style>body{margin:0;background:#101c2b;color:#e9edf0;font:16px Arial,sans-serif}.shell{max-width:1400px;margin:auto}.topbar,.foot{padding:22px 6%;border-bottom:1px solid #293b4c;display:flex;justify-content:space-between;gap:18px}.brand{color:#f2a65a;text-decoration:none;font-weight:bold}.languages a{color:#aab8c3;padding:6px;text-decoration:none}.hero{padding:50px 7%;background:#172b3e}.crumb,.kicker{color:#f2a65a;font-size:12px;letter-spacing:1px;text-transform:uppercase}.crumb a{color:#f2a65a}.hero-grid{display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:center;margin-top:24px}.hero h1{font-size:clamp(38px,6vw,72px);margin:18px 0}.lead{font-size:20px;line-height:1.6}.map-support{color:#e3ad72;line-height:1.6}.cta{display:inline-block;background:#f2a65a;color:#172536;text-decoration:none;padding:16px 22px;margin-top:20px;font-weight:bold}.hero-photo{width:100%;height:auto;object-fit:contain}.photo-credit{font-size:11px;color:#aab8c3}.photo-credit a{color:#e3ad72}.story{max-width:1000px;margin:50px auto;padding:0 24px}.story h2{font-size:30px}.story p{line-height:1.8;color:#bdc9d2}.fact{padding:20px;border-left:3px solid #f2a65a;background:#172b3e;margin-top:25px}@media(max-width:800px){.hero-grid{grid-template-columns:1fr}.topbar{flex-wrap:wrap}}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">'+SUPPORTED.map(l=>'<a href="/'+l+SLUG+'"'+(l===lang?' class="active"':'')+'>'+l.toUpperCase()+'</a>').join('')+'</nav></header><main><section class="hero"><div class="crumb"><a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> / <a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> / Varel</div><div class="hero-grid"><div><div class="kicker">'+esc(t.kicker)+'</div><h1>Varel</h1><p class="lead">'+esc(t.lead)+'</p><p class="map-support">'+esc(t.support)+'</p><a class="cta" href="'+mapUrl(lang)+'">'+esc(t.cta)+' ↗</a></div><figure><img class="hero-photo" src="'+IMAGE+'" width="1200" height="800" alt="'+esc(t.imageAlt)+'" loading="eager" fetchpriority="high"><figcaption class="photo-credit">Photo: Wikimedia Commons contributors · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" rel="license">CC BY-SA 3.0</a></figcaption></figure></div></section><section class="story"><h2>'+esc(t.storyTitle)+'</h2><p>'+esc(t.story)+'</p><div class="fact"><strong>'+esc(t.factLabel)+'</strong> '+esc(t.fact)+'</div><p><small>Research: <a href="https://www.varel.de/">Stadt Varel</a>, <a href="https://www.friesland-touristik.de/urlaubsorte/varel">Friesland Touristik</a>, <a href="https://www.ostfriesland.travel/touren-1">Ostfriesland Tourismus</a>.</small></p></section>'+related+'</main><footer class="foot">EUROPE EXPLORER · BUILT FOR THE CURIOUS <a href="/'+lang+COUNTRY_PATH+'">'+esc(t.back)+'</a></footer></div></body></html>'}
export async function onRequest({request}){const lang=new URL(request.url).pathname.split('/')[1];if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404});return new Response(html(lang),{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
