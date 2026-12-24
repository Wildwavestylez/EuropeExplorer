import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/warendorf'
const DESTINATION_ID='de-warendorf'
const CENTER={lat:'51.9526',lon:'7.9878',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Warendorf-marktplatz.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Warendorf-marktplatz.jpg',author:'Michael Sch.',license:'GFDL 1.2 or later',licenseUrl:'https://www.gnu.org/licenses/fdl-1.2.html'}
const REGION_PATH='/places/germany/nordrhein-westfalen'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "country": "Německo",
    "region": "Severní Porýní-Vestfálsko",
    "title": "Warendorf – historické město hrázděných domů a jezdecké tradice | Europe Explorer",
    "description": "Poznejte Warendorf: historické náměstí, hrázděné domy, řeku Ems a slavné vestfálské hřebčínství.",
    "kicker": "Město koní, historických štítů a krajiny Münsterlandu",
    "lead": "Warendorf spojuje půvab historického města s tradicí jezdeckého sportu. Hrázděné a štítové domy kolem tržiště, řeka Ems i proslulý zemský hřebčín vytvářejí osobitou tvář této vestfálské Kreisstadt.",
    "support": "Objevte historické centrum, řeku Ems a místa spojená s koňmi na mapě Europe Exploreru.",
    "cta": "Prozkoumat Warendorf na mapě",
    "storyTitle": "Historické město, jehož příběh pokračuje v sedle",
    "factLabel": "Věděli jste?",
    "fact": "Warendorf má více než 1 200 let dlouhou historii a zemský hřebčín zde vznikl roku 1826.",
    "imageAlt": "Historické náměstí Warendorfu s charakteristickými štítovými domy",
    "story": "Warendorf leží v Münsterlandu na řece Ems a jeho více než dvanáct století dlouhá historie se čte v půdorysu starého města i na fasádách. Ve středověku se rozvíjelo jako obchodní a řemeslné centrum, spojené s dálkovými cestami a později také s hanzačním obchodem. Historické tržiště obklopují měšťanské domy s výraznými štíty a pestrými průčelími; přes 280 budov v historickém jádru je památkově chráněno. Promenáda sleduje někdejší linii opevnění a zeleným prstencem propojuje město s řekou. Warendorf je zároveň známý jako „město koní“: Severní Porýní-Vestfálský zemský hřebčín zde vznikl roku 1826 a město hostí významné instituce jezdeckého sportu i slavné přehlídky hřebců. Za historickými uličkami se otevírá parková krajina Münsterlandu, Emssee a cyklistické i jezdecké trasy. Warendorf tak přirozeně propojuje obchodní minulost, zachovalé městské dědictví a živou tradici koní.",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "country": "Deutschland",
    "region": "Nordrhein-Westfalen",
    "title": "Warendorf – historische Stadt mit Fachwerk und Pferdetradition | Europe Explorer",
    "description": "Entdecken Sie Warendorf: den historischen Marktplatz, Fachwerkhäuser, die Ems und die berühmte westfälische Pferdetradition.",
    "kicker": "Pferdestadt mit historischen Giebeln und Münsterländer Landschaft",
    "lead": "Warendorf verbindet den Charme einer historischen Stadt mit einer lebendigen Reitsporttradition. Fachwerk und prächtige Giebel am Marktplatz, die Ems und das bekannte Landgestüt prägen den Charakter dieser Kreisstadt.",
    "support": "Entdecken Sie Altstadt, Ems und Orte rund um das Pferd auf der Europe-Explorer-Karte.",
    "cta": "Warendorf auf der Karte entdecken",
    "storyTitle": "Eine historische Stadt, deren Geschichte bis heute im Sattel weiterlebt",
    "factLabel": "Schon gewusst?",
    "fact": "Warendorf blickt auf mehr als 1.200 Jahre Geschichte zurück; das Landgestüt wurde 1826 gegründet.",
    "imageAlt": "Historischer Marktplatz von Warendorf mit charakteristischen Giebelhäusern",
    "story": "Warendorf liegt im Münsterland an der Ems. Mehr als zwölf Jahrhunderte Geschichte lassen sich noch heute am Stadtgrundriss und an den Fassaden ablesen. Im Mittelalter entwickelte sich der Ort zu einem Handels- und Handwerkszentrum an wichtigen Fernwegen und später zu einer bedeutenden Hansestadt. Den historischen Marktplatz säumen Bürgerhäuser mit markanten Treppen- und Blendgiebeln; mehr als 280 Gebäude der Altstadt stehen unter Denkmalschutz. Die Promenade folgt dem Verlauf der früheren Befestigung und bildet einen grünen Ring zwischen Stadt und Fluss. Zugleich gilt Warendorf als „Stadt des Pferdes“: Das Nordrhein-Westfälische Landgestüt wurde 1826 gegründet, und wichtige Einrichtungen des Reitsports haben hier ihren Sitz. Veranstaltungen wie die Hengstparaden machen diese Tradition weithin sichtbar. Hinter den historischen Gassen öffnet sich die Parklandschaft des Münsterlands mit Emssee, Radwegen und Reitrouten. Warendorf vereint so seine Handelsgeschichte, ein außergewöhnlich geschlossenes Stadtbild und eine bis heute lebendige Pferdekultur.",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_GB",
    "country": "Germany",
    "region": "North Rhine-Westphalia",
    "title": "Warendorf – historic gabled town and home of equestrian tradition | Europe Explorer",
    "description": "Discover Warendorf: its historic market square, traditional gabled houses, the River Ems and renowned Westphalian horse culture.",
    "kicker": "A horse town of historic gables and Münsterland landscapes",
    "lead": "Warendorf blends the charm of a historic town with a strong equestrian heritage. Gabled houses around the market square, the River Ems and its celebrated state stud give this Münsterland district town a distinctive character.",
    "support": "Explore the old town, the Ems and places connected with horses on the Europe Explorer map.",
    "cta": "Explore Warendorf on the map",
    "storyTitle": "A historic town whose story still lives in the saddle",
    "factLabel": "Did you know?",
    "fact": "Warendorf has more than 1,200 years of history, and its state stud was founded in 1826.",
    "imageAlt": "Warendorf historic market square with distinctive gabled houses",
    "story": "Warendorf lies on the River Ems in Münsterland, and more than twelve centuries of history remain visible in its street plan and façades. In the Middle Ages it grew into a trading and craft centre on important long-distance routes, later becoming a notable Hanseatic town. The historic market square is framed by merchant houses with striking stepped and ornamental gables; more than 280 buildings in the old town are protected as heritage. A green promenade traces the line of the former fortifications, linking the town with the river. Warendorf is also known as the “City of Horses”: the North Rhine-Westphalian State Stud was founded here in 1826, and leading equestrian institutions are based in the town. Events such as the famous stallion parades keep this tradition in the public eye. Beyond the historic lanes, Münsterland’s parkland opens into cycling and riding routes around the Emssee. Warendorf brings together its trading past, a remarkably preserved townscape and a living horse culture.",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "country": "Alemania",
    "region": "Renania del Norte-Westfalia",
    "title": "Warendorf – ciudad histórica y tradición ecuestre | Europe Explorer",
    "description": "Descubre Warendorf: su plaza histórica, casas tradicionales, el río Ems y la célebre cultura ecuestre de Westfalia.",
    "kicker": "Una ciudad de caballos entre historia y paisajes de Münsterland",
    "lead": "Warendorf combina el encanto de una ciudad histórica con una arraigada tradición ecuestre. Las casas con frontones de la plaza, el río Ems y su famoso haras estatal definen esta localidad de Münsterland.",
    "support": "Explora el casco antiguo, el Ems y los lugares ligados al mundo del caballo en el mapa de Europe Explorer.",
    "cta": "Explorar Warendorf en el mapa",
    "storyTitle": "Una ciudad histórica cuya historia sigue viva a caballo",
    "factLabel": "¿Sabías que…?",
    "fact": "Warendorf cuenta con más de 1.200 años de historia y su haras estatal se fundó en 1826.",
    "imageAlt": "Plaza histórica de Warendorf con casas de frontones característicos",
    "story": "Warendorf se encuentra junto al río Ems, en Münsterland, y más de doce siglos de historia siguen visibles en su trazado urbano y sus fachadas. En la Edad Media creció como centro comercial y artesanal situado en importantes rutas de larga distancia, y más tarde fue una destacada ciudad hanseática. La plaza histórica está rodeada de casas burguesas con frontones escalonados y ornamentales; más de 280 edificios del casco antiguo están protegidos como patrimonio. El paseo verde sigue el trazado de las antiguas fortificaciones y conecta la ciudad con el río. Warendorf también es conocida como la «ciudad del caballo»: el haras estatal de Renania del Norte-Westfalia se fundó aquí en 1826 y varias instituciones destacadas de la equitación tienen su sede en la localidad. Las famosas exhibiciones de sementales mantienen viva esta tradición. Más allá de las callejuelas históricas se extiende el paisaje de Münsterland, con el lago Emssee y rutas para bicicletas y caballos. Warendorf une así su pasado comercial, un conjunto urbano bien conservado y una cultura ecuestre que sigue activa.",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "country": "Allemagne",
    "region": "Rhénanie-du-Nord-Westphalie",
    "title": "Warendorf – ville historique et tradition équestre | Europe Explorer",
    "description": "Découvrez Warendorf : sa place historique, ses maisons traditionnelles, l’Ems et la célèbre culture équestre westphalienne.",
    "kicker": "Une ville du cheval au cœur des paysages du Münsterland",
    "lead": "Warendorf associe le charme d’une ville historique à une tradition équestre vivante. Les maisons à pignons de la place, l’Ems et son célèbre haras d’État donnent à cette ville du Münsterland une identité singulière.",
    "support": "Explorez la vieille ville, l’Ems et les lieux liés au cheval sur la carte Europe Explorer.",
    "cta": "Explorer Warendorf sur la carte",
    "storyTitle": "Une ville historique dont l’histoire se poursuit en selle",
    "factLabel": "Le saviez-vous ?",
    "fact": "Warendorf possède plus de 1 200 ans d’histoire et son haras d’État fut fondé en 1826.",
    "imageAlt": "Place historique de Warendorf et maisons aux pignons caractéristiques",
    "story": "Warendorf se situe sur l’Ems, dans le Münsterland, et plus de douze siècles d’histoire restent visibles dans son plan urbain et ses façades. Au Moyen Âge, la ville devint un centre de commerce et d’artisanat situé sur d’importantes routes, puis une cité hanséatique réputée. La place historique est bordée de maisons bourgeoises aux pignons à gradins et décoratifs ; plus de 280 bâtiments de la vieille ville sont protégés au titre du patrimoine. La promenade verte suit le tracé des anciennes fortifications et relie la ville au fleuve. Warendorf est aussi surnommée la « ville du cheval » : le haras d’État de Rhénanie-du-Nord-Westphalie y fut fondé en 1826 et plusieurs institutions majeures de l’équitation y ont leur siège. Les célèbres présentations d’étalons perpétuent cette tradition. Au-delà des ruelles historiques s’étend le paysage du Münsterland, avec l’Emssee et ses itinéraires cyclables et équestres. Warendorf réunit ainsi son passé marchand, un patrimoine urbain remarquablement préservé et une culture du cheval toujours vivante.",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "country": "Germania",
    "region": "Renania Settentrionale-Vestfalia",
    "title": "Warendorf – città storica e tradizione equestre | Europe Explorer",
    "description": "Scopri Warendorf: la piazza storica, le case tradizionali, il fiume Ems e la rinomata cultura equestre della Vestfalia.",
    "kicker": "La città dei cavalli tra storia e paesaggi del Münsterland",
    "lead": "Warendorf unisce il fascino di una città storica a una vivace tradizione equestre. Le case dai frontoni della piazza, il fiume Ems e il celebre allevamento statale caratterizzano questa cittadina del Münsterland.",
    "support": "Esplora il centro storico, l’Ems e i luoghi legati al mondo del cavallo sulla mappa Europe Explorer.",
    "cta": "Esplora Warendorf sulla mappa",
    "storyTitle": "Una città storica la cui storia continua ancora in sella",
    "factLabel": "Lo sapevi?",
    "fact": "Warendorf vanta oltre 1.200 anni di storia e l’allevamento statale fu fondato nel 1826.",
    "imageAlt": "Piazza storica di Warendorf con case dai frontoni caratteristici",
    "story": "Warendorf sorge lungo l’Ems, nel Münsterland, e oltre dodici secoli di storia sono ancora leggibili nella struttura urbana e nelle facciate. Nel Medioevo divenne un centro commerciale e artigianale lungo importanti vie di comunicazione, per poi affermarsi come città anseatica. La piazza storica è circondata da case borghesi con caratteristici frontoni a gradoni e decorati; oltre 280 edifici del centro antico sono tutelati. La passeggiata verde segue il tracciato delle antiche fortificazioni e collega la città al fiume. Warendorf è anche nota come «città del cavallo»: l’allevamento statale della Renania Settentrionale-Vestfalia fu fondato qui nel 1826 e importanti istituzioni equestri hanno sede in città. Le celebri parate degli stalloni mantengono viva questa tradizione. Oltre i vicoli storici si apre il paesaggio del Münsterland, con l’Emssee e percorsi ciclabili ed equestri. Warendorf riunisce così il passato commerciale, un patrimonio urbano ben conservato e una cultura del cavallo ancora vivace.",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "country": "Duitsland",
    "region": "Noordrijn-Westfalen",
    "title": "Warendorf – historische stad en centrum van de paardensport | Europe Explorer",
    "description": "Ontdek Warendorf: het historische marktplein, traditionele gevelhuizen, de rivier de Eems en de beroemde Westfaalse paardencultuur.",
    "kicker": "Paardenstad met historische gevels in het groene Münsterland",
    "lead": "Warendorf combineert de charme van een historische stad met een levendige paardensporttraditie. Gevelhuizen rond het marktplein, de Eems en de beroemde staatsstoeterij geven deze stad in Münsterland haar eigen karakter.",
    "support": "Verken de oude binnenstad, de Eems en plekken rond paarden op de Europe Explorer-kaart.",
    "cta": "Ontdek Warendorf op de kaart",
    "storyTitle": "Een historische stad waar het verhaal nog altijd in het zadel verdergaat",
    "factLabel": "Wist je dat?",
    "fact": "Warendorf heeft meer dan 1.200 jaar geschiedenis en de staatsstoeterij werd hier in 1826 opgericht.",
    "imageAlt": "Historisch marktplein van Warendorf met karakteristieke gevelhuizen",
    "story": "Warendorf ligt aan de Eems in Münsterland. Meer dan twaalf eeuwen geschiedenis zijn nog zichtbaar in het stratenplan en de gevels. In de middeleeuwen groeide de plaats uit tot een handels- en ambachtscentrum aan belangrijke routes en later tot een bekende Hanzestad. Het historische marktplein wordt omringd door burgerhuizen met opvallende trap- en siergevels; meer dan 280 gebouwen in de oude binnenstad zijn beschermd erfgoed. De groene promenade volgt de lijn van de vroegere vestingwerken en verbindt de stad met de rivier. Warendorf staat ook bekend als de ‘paardenstad’: de staatsstoeterij van Noordrijn-Westfalen werd hier in 1826 opgericht en belangrijke paardensportorganisaties zijn in de stad gevestigd. De beroemde hengstenparades houden deze traditie levend. Buiten de historische straatjes strekt het parklandschap van Münsterland zich uit, met de Emssee en routes voor fietsers en ruiters. Warendorf verenigt zo zijn handelsverleden, een uitzonderlijk goed bewaard stadsbeeld en een nog altijd levendige paardencultuur.",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Warendorf','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'North Rhine-Westphalia, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Warendorf','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Warendorf</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b}*{box-sizing:border-box}body{margin:0;min-width:320px}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace}.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.foot{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><p class="kicker">${esc(t.kicker)}</p><h1>Warendorf</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${esc(t.imageAlt)}" width="1600" height="900" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Wikimedia Commons · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Original file</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html;charset=UTF-8','cache-control':'public,max-age=300,s-maxage=3600'}})}
