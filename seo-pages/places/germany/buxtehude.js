import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org', SLUG='/places/germany/buxtehude', DESTINATION_ID='de-buxtehude'
const CENTER={lat:'53.47673',lon:'9.700394',zoom:'16'}, SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Sankt_Petri_Platz_Buxtehude.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Sankt_Petri_Platz_Buxtehude.jpg',author:'HøjbjergResident39',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
const REGION_PATH='/places/germany/niedersachsen', COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Dolní Sasko",
    "country": "Německo",
    "title": "Buxtehude – hanzovní město Flethu, cihlové gotiky a pohádky | Europe Explorer",
    "description": "Objevte Buxtehude: historický přístav Fleth, kostel sv. Petra, hrázděné uličky a město známé příběhem o zajíci a ježkovi.",
    "kicker": "Dolní Sasko · hanzovní město mezi Labem a Starou zemí",
    "lead": "Buxtehude spojuje středověký přístav uprostřed města, cihlovou gotiku a pohádkovou tradici v klidném historickém centru nedaleko Hamburku.",
    "support": "Prozkoumejte Fleth, kostel sv. Petra, staré uličky i krajinu kolem řeky Este na mapě Europe Exploreru.",
    "cta": "Objevit Buxtehude na mapě",
    "storyTitle": "Město vystavěné kolem přístavu",
    "story": "Buxtehude má kořeny v osadě doložené roku 959, ale dnešní historické město vzniklo až ve 13. století. Brémský arcibiskup Giselbert nechal kolem roku 1285 vybudovat nové sídlo v mokřadním pásu mezi geestem a marší. Jeho plán byl neobvyklý: město se od počátku rozvíjelo kolem vnitřního přístavního bazénu Fleth, napojeného na řeku Este. Tato vodní osa přiváděla zboží přímo do ulic a po staletí formovala obchodní život. Fleth dodnes patří k nejvýznamnějším historickým památkám Buxtehude a jeho atmosféru doplňuje gotická cihlová bazilika sv. Petra, poprvé písemně zmíněná roku 1296. Město je zároveň spojeno s německou pohádkovou tradicí: právě zde se v příběhu Wilhelma Schrödera odehrává závod zajíce a ježka. Mezi vodními kanály, starými domy a branami se tak potkává obchodní historie se světem vyprávění.",
    "factLabel": "Věděli jste?",
    "fact": "Buxtehude bylo plánováno jako město kolem přístavní nádrže Fleth už ve 13. století.",
    "imageAlt": "Náměstí Sankt Petri Platz a historické centrum Buxtehude",
    "back": "Zpět do Dolního Saska"
  },
  "de": {
    "locale": "de_DE",
    "region": "Niedersachsen",
    "country": "Deutschland",
    "title": "Buxtehude – Hansestadt am Fleth, Backsteingotik und Märchen | Europe Explorer",
    "description": "Entdecke Buxtehude mit dem historischen Fleth-Hafen, der St.-Petri-Kirche, Fachwerk und der berühmten Geschichte von Hase und Igel.",
    "kicker": "Niedersachsen · Hansestadt zwischen Elbe und Altem Land",
    "lead": "Buxtehude verbindet einen mittelalterlichen Hafen mitten in der Stadt, Backsteingotik und Märchentradition in einer charmanten Altstadt unweit von Hamburg.",
    "support": "Entdecke Fleth, St.-Petri-Kirche, historische Gassen und die Landschaft an der Este auf der Europe-Explorer-Karte.",
    "cta": "Buxtehude auf der Karte entdecken",
    "storyTitle": "Eine Stadt, die um ihren Hafen entstand",
    "story": "Buxtehudes Wurzeln liegen in einer Siedlung, die bereits 959 erwähnt wurde; die heutige historische Stadt entstand jedoch erst im 13. Jahrhundert. Der Bremer Erzbischof Giselbert ließ um 1285 eine neue Stadt im Moorstreifen zwischen Geest und Marsch anlegen. Ihr Konzept war ungewöhnlich: Buxtehude wurde von Anfang an um ein innerstädtisches Hafenbecken, das Fleth, geplant und über die Este mit den Wasserwegen verbunden. Waren konnten so direkt in die Stadt gelangen, und der Hafen prägte über Jahrhunderte den Handel. Das Fleth gehört bis heute zu den bedeutendsten historischen Bauwerken Buxtehudes. Daneben erhebt sich die gotische Backsteinbasilika St. Petri, erstmals 1296 urkundlich erwähnt. Die Stadt ist außerdem Teil der deutschen Märchenwelt: In Wilhelm Schröders Erzählung findet hier der Wettlauf zwischen Hase und Igel statt. Zwischen Wasserläufen, alten Häusern und Toranlagen begegnen sich in Buxtehude Handelsgeschichte und Erzähltradition.",
    "factLabel": "Schon gewusst?",
    "fact": "Buxtehude wurde im 13. Jahrhundert gezielt um das innerstädtische Hafenbecken Fleth herum geplant.",
    "imageAlt": "Sankt-Petri-Platz und historische Altstadt von Buxtehude",
    "back": "Zurück nach Niedersachsen"
  },
  "en": {
    "locale": "en_US",
    "region": "Lower Saxony",
    "country": "Germany",
    "title": "Buxtehude – Hanseatic harbour, brick Gothic and the hare-and-hedgehog tale | Europe Explorer",
    "description": "Explore Buxtehude, with its historic Fleth harbour, St Peter’s Church, old-town lanes and the famous tale of the hare and hedgehog.",
    "kicker": "Lower Saxony · Hanseatic town between the Elbe and Altes Land",
    "lead": "Buxtehude brings together a medieval harbour woven into the town, brick Gothic architecture and a beloved fairy-tale tradition in a relaxed old centre near Hamburg.",
    "support": "Explore the Fleth, St Peter’s Church, historic lanes and the landscape along the Este on the Europe Explorer map.",
    "cta": "Explore Buxtehude on the map",
    "storyTitle": "A town shaped around its harbour",
    "story": "Buxtehude began as a settlement mentioned in 959, but the historic town visitors see today took shape in the thirteenth century. Around 1285, Bremen’s Archbishop Giselbert founded a new town in the wetland belt between geest and marsh. Its layout was distinctive: Buxtehude was planned around an inner harbour basin known as the Fleth, linked to the river Este and the wider waterways. Goods could be brought directly into the town, and the harbour shaped local trade for centuries. The Fleth remains one of Buxtehude’s most important historic monuments, beside the Gothic brick basilica of St Peter, first documented in 1296. The town also occupies a special place in German storytelling: Wilhelm Schröder’s famous tale of the race between the hare and the hedgehog is set here. Waterways, old buildings and historic gates give Buxtehude a character where commercial history meets a playful literary legacy.",
    "factLabel": "Did you know?",
    "fact": "Buxtehude was deliberately planned around its central Fleth harbour basin in the thirteenth century.",
    "imageAlt": "Sankt Petri Square and historic centre of Buxtehude",
    "back": "Back to Lower Saxony"
  },
  "es": {
    "locale": "es_ES",
    "region": "Baja Sajonia",
    "country": "Alemania",
    "title": "Buxtehude – puerto hanseático, gótico de ladrillo y cuento del erizo y la liebre | Europe Explorer",
    "description": "Descubre Buxtehude, su puerto histórico Fleth, la iglesia de San Pedro, las calles antiguas y el cuento de la liebre y el erizo.",
    "kicker": "Baja Sajonia · ciudad hanseática entre el Elba y Altes Land",
    "lead": "Buxtehude reúne un puerto medieval integrado en la ciudad, arquitectura gótica de ladrillo y tradición de cuentos en un centro histórico tranquilo cerca de Hamburgo.",
    "support": "Explora el Fleth, la iglesia de San Pedro, las calles históricas y el paisaje del río Este en el mapa de Europe Explorer.",
    "cta": "Descubrir Buxtehude en el mapa",
    "storyTitle": "Una ciudad diseñada alrededor de su puerto",
    "story": "Buxtehude tiene sus raíces en un asentamiento mencionado en 959, aunque la ciudad histórica actual surgió en el siglo XIII. Hacia 1285, el arzobispo de Bremen Giselbert fundó una nueva población en la franja pantanosa entre las tierras altas y las marismas. Su trazado fue singular: desde el principio se organizó alrededor del puerto interior Fleth, conectado con el río Este y las vías fluviales de la región. Las mercancías podían llegar directamente al corazón urbano y el puerto marcó el comercio durante siglos. El Fleth sigue siendo uno de los monumentos históricos más importantes de Buxtehude, junto a la basílica gótica de ladrillo de San Pedro, documentada por primera vez en 1296. La ciudad también forma parte de la tradición de los cuentos alemanes: aquí transcurre la famosa carrera entre la liebre y el erizo narrada por Wilhelm Schröder. Canales, casas antiguas y puertas históricas mezclan en Buxtehude la memoria comercial con el mundo de la literatura popular.",
    "factLabel": "¿Sabías que…?",
    "fact": "Buxtehude se planificó en el siglo XIII alrededor del puerto central Fleth.",
    "imageAlt": "Plaza de Sankt Petri y centro histórico de Buxtehude",
    "back": "Volver a Baja Sajonia"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Basse-Saxe",
    "country": "Allemagne",
    "title": "Buxtehude – port hanséatique, gothique de brique et conte du lièvre et du hérisson | Europe Explorer",
    "description": "Découvrez Buxtehude, son port historique du Fleth, l’église Saint-Pierre, ses ruelles anciennes et le célèbre conte du lièvre et du hérisson.",
    "kicker": "Basse-Saxe · ville hanséatique entre l’Elbe et l’Altes Land",
    "lead": "Buxtehude associe un port médiéval au cœur de la ville, le gothique de brique et une tradition de contes dans un centre historique paisible près de Hambourg.",
    "support": "Explorez le Fleth, l’église Saint-Pierre, les ruelles anciennes et les paysages de l’Este sur la carte Europe Explorer.",
    "cta": "Découvrir Buxtehude sur la carte",
    "storyTitle": "Une ville organisée autour de son port",
    "story": "Buxtehude trouve ses origines dans un établissement mentionné dès 959, mais la ville historique actuelle ne prit forme qu’au XIIIe siècle. Vers 1285, l’archevêque de Brême Giselbert fonda une nouvelle ville dans la zone marécageuse entre la geest et les terres basses. Son plan était remarquable : Buxtehude fut conçu autour du bassin portuaire intérieur appelé Fleth, relié à l’Este et aux voies navigables régionales. Les marchandises pouvaient ainsi parvenir directement au centre urbain, et le port façonna le commerce pendant des siècles. Le Fleth demeure l’un des principaux monuments historiques de la ville, à côté de la basilique gothique en brique Saint-Pierre, mentionnée pour la première fois en 1296. Buxtehude est aussi liée aux contes allemands : la célèbre course du lièvre et du hérisson racontée par Wilhelm Schröder se déroule ici. Entre canaux, maisons anciennes et portes historiques, l’histoire marchande rencontre l’imaginaire populaire.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Buxtehude fut planifiée au XIIIe siècle autour de son bassin portuaire central, le Fleth.",
    "imageAlt": "Place Sankt Petri et centre historique de Buxtehude",
    "back": "Retour en Basse-Saxe"
  },
  "it": {
    "locale": "it_IT",
    "region": "Bassa Sassonia",
    "country": "Germania",
    "title": "Buxtehude – porto anseatico, gotico in mattoni e la fiaba della lepre e del riccio | Europe Explorer",
    "description": "Scopri Buxtehude, il porto storico Fleth, la chiesa di San Pietro, le vie antiche e la celebre storia della lepre e del riccio.",
    "kicker": "Bassa Sassonia · città anseatica tra l’Elba e l’Altes Land",
    "lead": "Buxtehude unisce un porto medievale nel cuore della città, il gotico in mattoni e una tradizione fiabesca in un centro storico tranquillo vicino ad Amburgo.",
    "support": "Esplora il Fleth, la chiesa di San Pietro, le vie storiche e il paesaggio lungo l’Este sulla mappa Europe Explorer.",
    "cta": "Scopri Buxtehude sulla mappa",
    "storyTitle": "Una città nata intorno al porto",
    "story": "Buxtehude affonda le proprie radici in un insediamento citato già nel 959, ma la città storica attuale prese forma nel XIII secolo. Intorno al 1285 l’arcivescovo di Brema Giselbert fondò una nuova città nella fascia paludosa tra la geest e le terre basse. Il progetto era particolare: Buxtehude venne pianificata attorno al bacino portuale interno chiamato Fleth, collegato al fiume Este e alle vie d’acqua regionali. Le merci potevano arrivare direttamente nel centro e il porto influenzò il commercio per secoli. Il Fleth è ancora oggi uno dei monumenti storici più importanti, accanto alla basilica gotica in mattoni di San Pietro, documentata per la prima volta nel 1296. La città è legata anche alla tradizione fiabesca tedesca: qui si svolge la celebre gara tra la lepre e il riccio raccontata da Wilhelm Schröder. Tra canali, edifici antichi e porte storiche, Buxtehude intreccia storia commerciale e immaginario popolare.",
    "factLabel": "Lo sapevi?",
    "fact": "Buxtehude fu progettata nel XIII secolo intorno al bacino portuale centrale del Fleth.",
    "imageAlt": "Piazza Sankt Petri e centro storico di Buxtehude",
    "back": "Torna in Bassa Sassonia"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Nedersaksen",
    "country": "Duitsland",
    "title": "Buxtehude – Hanzestad, baksteengotiek en het verhaal van haas en egel | Europe Explorer",
    "description": "Ontdek Buxtehude met de historische Fleth-haven, de Sint-Petruskerk, oude straatjes en het bekende verhaal van haas en egel.",
    "kicker": "Nedersaksen · Hanzestad tussen de Elbe en het Altes Land",
    "lead": "Buxtehude combineert een middeleeuwse haven midden in de stad, baksteengotiek en een sprookjestraditie in een sfeervolle historische kern bij Hamburg.",
    "support": "Verken de Fleth, de Sint-Petruskerk, historische straatjes en het landschap langs de Este op de kaart van Europe Explorer.",
    "cta": "Ontdek Buxtehude op de kaart",
    "storyTitle": "Een stad die rond haar haven werd gebouwd",
    "story": "Buxtehude vindt zijn oorsprong in een nederzetting die al in 959 wordt genoemd, maar de historische stad van nu ontstond pas in de dertiende eeuw. Rond 1285 stichtte de aartsbisschop van Bremen, Giselbert, een nieuwe stad in de moeraszone tussen de geestgronden en de lage marsgebieden. Het ontwerp was bijzonder: Buxtehude werd vanaf het begin rond een binnenhaven, de Fleth, gepland, verbonden met de rivier Este en de regionale waterwegen. Goederen konden zo rechtstreeks de stad in worden gebracht en de haven bepaalde eeuwenlang het handelsleven. De Fleth is nog steeds een van de belangrijkste historische monumenten, naast de gotische bakstenen basiliek van Sint-Petrus, voor het eerst vermeld in 1296. Buxtehude hoort ook bij de Duitse sprookjestraditie: het beroemde verhaal van de race tussen haas en egel van Wilhelm Schröder speelt hier. Tussen waterwegen, oude huizen en historische poorten komen handelsgeschiedenis en volksverhalen samen.",
    "factLabel": "Wist je dat?",
    "fact": "Buxtehude werd in de dertiende eeuw ontworpen rond de centrale havenkom Fleth.",
    "imageAlt": "Sankt Petri Platz en historische binnenstad van Buxtehude",
    "back": "Terug naar Nedersaksen"
  }
}
function html(lang){const t=T[lang],canonical=SITE+'/'+lang+SLUG,alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join(''),langLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join(''),related=destinationDiscoveryHtml(DESTINATION_ID,lang);const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Buxtehude','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'Lower Saxony, Germany'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)},'image':PHOTO.src},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Buxtehude','item':canonical}]}]};return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;color:#f2a65a}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${langLinks}</nav></header><main><section class="hero"><div class="crumb"><a href="/${lang}${REGION_PATH}">${esc(t.region)}</a> / <a href="/${lang}${COUNTRY_PATH}">${esc(t.country)}</a> / Buxtehude</div><div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Buxtehude</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure><img class="hero-photo" src="${PHOTO.src}" width="1920" height="1280" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${related}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`}
export async function onRequest({request}){const url=new URL(request.url);const lang=url.pathname.split('/')[1];if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404});return new Response(html(lang),{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
