import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/bad-kissingen'
const DESTINATION_ID='de-bad-kissingen'
const CENTER={lat:'50.1986',lon:'10.0772',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Der_Regentenbau_in_Bad_Kissingen._05.jpg?width=1600',filePage:'https://commons.wikimedia.org/wiki/File:Der_Regentenbau_in_Bad_Kissingen._05.jpg',author:'Holger Uwe Schmitt',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
const COUNTRY_PATH='/places/germany'
const REGION_PATH='/places/germany/unterfranken'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Dolní Franky",
    "country": "Německo",
    "title": "Bad Kissingen – historické lázně a UNESCO | Europe Explorer",
    "description": "Poznejte Bad Kissingen: lázeňský Kurgarten, Regentenbau, Wandelhalle, léčivé prameny a památky UNESCO.",
    "kicker": "Dolní Franky · historické lázeňské město",
    "lead": "Bad Kissingen proměnily léčivé prameny v proslulé evropské lázně. Monumentální Wandelhalle, koncertní sál Regentenbau a historické zahrady připomínají dobu, kdy sem za odpočinkem přijížděli panovníci i významné osobnosti.",
    "support": "Prozkoumejte lázeňské centrum, historické památky i okolní promenády na mapě Europe Exploreru.",
    "cta": "Objevit Bad Kissingen na mapě",
    "storyTitle": "Lázeňská tradice zapsaná v UNESCO",
    "story": "Bad Kissingen vyrostlo jako lázeňské město u řeky Fränkische Saale díky léčivým pramenům. Už v 16. století sem hosté přijížděli za pitnými a koupelovými kúrami; v 18. a 19. století se lázně staly salonem panovníků, diplomatů i umělců. Srdcem areálu je Kurgarten založený roku 1738, kolem něhož vyrostly kolonády, divadlo, koncertní sál Regentenbau a monumentální Wandelhalle. Její dlouhý, bazilice podobný prostor dodnes slouží k podávání minerálních vod. Pobyty Otto von Bismarcka připomíná muzeum v Obere Saline. Historické solivary, parky a promenády podél Saale ukazují, že lázeňská kultura znamenala víc než léčbu: byla také krajinou, odpočinkem a společenským setkáváním. Roku 2021 se Bad Kissingen stalo součástí zápisu Great Spa Towns of Europe na seznam UNESCO.",
    "factLabel": "Věděli jste?",
    "fact": "Bad Kissingen je od roku 2021 součástí památky UNESCO Great Spa Towns of Europe.",
    "alt": "Regentenbau, ikonická koncertní budova historického lázeňského areálu Bad Kissingen",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "region": "Unterfranken",
    "country": "Deutschland",
    "title": "Bad Kissingen – historischer Kurort und UNESCO-Welterbe | Europe Explorer",
    "description": "Entdecke Bad Kissingen mit Kurgarten, Regentenbau, Wandelhalle, Heilquellen und UNESCO-Kurtradition.",
    "kicker": "Unterfranken · traditionsreicher Kurort",
    "lead": "Heilquellen machten Bad Kissingen zu einem berühmten europäischen Kurort. Wandelhalle, Regentenbau und historische Gartenanlagen erinnern an die Zeit, in der Fürsten und prominente Gäste hier Erholung suchten.",
    "support": "Entdecke das historische Kurviertel, bedeutende Bauwerke und die Saale-Promenaden auf der Europe-Explorer-Karte.",
    "cta": "Bad Kissingen auf der Karte entdecken",
    "storyTitle": "Kurtradition als UNESCO-Erbe",
    "story": "Bad Kissingen entwickelte sich an der Fränkischen Saale zum Kurort mit Heilquellen. Schon im 16. Jahrhundert kamen Gäste zu Trink- und Badekuren; im 18. und 19. Jahrhundert wurde das Bad zum Treffpunkt für Fürsten, Diplomaten und Künstler. Mittelpunkt ist der 1738 angelegte Kurgarten, um den sich Arkaden, Theater, Konzertbau Regentenbau und die monumentale Wandelhalle gruppieren. Ihr langer, basilikaartig gestalteter Raum dient bis heute dem Heilwasserausschank. Otto von Bismarcks Aufenthalte erinnert das Museum in der Oberen Saline. Historische Salinen, Parks und Promenaden an der Saale zeigen, dass Kurtradition Landschaft, Erholung und Begegnung verband. Seit 2021 gehört Bad Kissingen zum UNESCO-Welterbe Great Spa Towns of Europe, das bedeutende historische Kurorte gemeinsam würdigt.",
    "factLabel": "Schon gewusst?",
    "fact": "Seit 2021 gehört Bad Kissingen zum UNESCO-Welterbe Great Spa Towns of Europe.",
    "alt": "Regentenbau, das ikonische Konzertgebäude des historischen Kurviertels Bad Kissingen",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_US",
    "region": "Lower Franconia",
    "country": "Germany",
    "title": "Bad Kissingen – historic spa town and UNESCO heritage | Europe Explorer",
    "description": "Explore Bad Kissingen’s historic spa gardens, Regentenbau, Wandelhalle, mineral springs and UNESCO heritage.",
    "kicker": "Lower Franconia · historic European spa town",
    "lead": "Mineral springs made Bad Kissingen a celebrated European spa resort. Wandelhalle, Regentenbau concert hall and historic gardens evoke the era when royalty and distinguished visitors came here to take the waters and unwind.",
    "support": "Explore the historic spa quarter, landmark buildings and riverside promenades on the Europe Explorer map.",
    "cta": "Explore Bad Kissingen on the map",
    "storyTitle": "A spa tradition recognised by UNESCO",
    "story": "Bad Kissingen grew into a spa town beside the Franconian Saale, shaped by mineral springs. Visitors came for drinking and bathing cures as early as the sixteenth century; in the eighteenth and nineteenth centuries, the resort welcomed royalty, diplomats and artists. Its ensemble centres on the Kurgarten, laid out in 1738, with arcades, a theatre, the Regentenbau concert hall and the monumental Wandelhalle. This fountain hall still serves mineral water. The town is linked with Otto von Bismarck, whose stays are remembered at the museum in the Upper Saline. Historic saltworks, parks and Saale promenades show that spa culture brought together treatment, landscape, leisure and public life. In 2021, Bad Kissingen joined the UNESCO World Heritage listing of the Great Spa Towns of Europe.",
    "factLabel": "Did you know?",
    "fact": "Since 2021, Bad Kissingen has been part of the UNESCO World Heritage site Great Spa Towns of Europe.",
    "alt": "Regentenbau, the landmark concert building in Bad Kissingen’s historic spa district",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "region": "Franconia Baja",
    "country": "Alemania",
    "title": "Bad Kissingen – balneario histórico y patrimonio UNESCO | Europe Explorer",
    "description": "Descubre Bad Kissingen: jardines termales, Regentenbau, Wandelhalle, manantiales y patrimonio UNESCO.",
    "kicker": "Franconia Baja · histórica ciudad balnearia",
    "lead": "Sus manantiales minerales convirtieron Bad Kissingen en un célebre balneario europeo. La Wandelhalle, Regentenbau y los jardines históricos evocan la época en que monarcas y visitantes ilustres acudían a descansar y tomar las aguas.",
    "support": "Explora el barrio termal histórico, sus edificios emblemáticos y los paseos junto al río en el mapa de Europe Explorer.",
    "cta": "Explorar Bad Kissingen en el mapa",
    "storyTitle": "Una tradición termal reconocida por la UNESCO",
    "story": "Bad Kissingen creció como ciudad balnearia junto al río Saale de Franconia, marcada por sus manantiales. Ya en el siglo XVI llegaban visitantes para tomar aguas y baños; en los siglos XVIII y XIX, el balneario acogió a monarcas, diplomáticos y artistas. El conjunto histórico gira en torno al Kurgarten, creado en 1738, con galerías porticadas, teatro, sala de conciertos Regentenbau y la monumental Wandelhalle. Su sala sigue ofreciendo aguas minerales. La ciudad está vinculada a Otto von Bismarck, cuyas estancias recuerda el museo de la Salina Superior. Las antiguas salinas, los parques y los paseos junto al Saale muestran que la cultura balnearia unía tratamiento, paisaje, ocio y vida pública. En 2021, Bad Kissingen se incorporó al Patrimonio Mundial de la UNESCO Great Spa Towns of Europe.",
    "factLabel": "¿Sabías que…?",
    "fact": "Desde 2021, Bad Kissingen forma parte del Patrimonio Mundial UNESCO Great Spa Towns of Europe.",
    "alt": "Regentenbau, edificio emblemático de conciertos en el barrio termal histórico de Bad Kissingen",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Basse-Franconie",
    "country": "Allemagne",
    "title": "Bad Kissingen – ville thermale historique et patrimoine UNESCO | Europe Explorer",
    "description": "Découvrez Bad Kissingen, ses jardins thermaux, le Regentenbau, la Wandelhalle, ses sources et son héritage UNESCO.",
    "kicker": "Basse-Franconie · ville thermale historique",
    "lead": "Ses sources minérales ont fait de Bad Kissingen une station thermale européenne réputée. La Wandelhalle, le Regentenbau et les jardins historiques rappellent l’époque où souverains et visiteurs illustres venaient y prendre les eaux et se reposer.",
    "support": "Explorez le quartier thermal historique, ses monuments et les promenades au bord de la Saale sur la carte Europe Explorer.",
    "cta": "Découvrir Bad Kissingen sur la carte",
    "storyTitle": "Une tradition thermale reconnue par l’UNESCO",
    "story": "Bad Kissingen s’est développée comme ville thermale au bord de la Saale franconienne, autour de ses sources. Dès le XVIe siècle, des visiteurs venaient pour les cures de boisson et de bains ; aux XVIIIe et XIXe siècles, la station accueillit souverains, diplomates et artistes. Son ensemble s’organise autour du Kurgarten, créé en 1738, avec les arcades, le théâtre, le Regentenbau et la monumentale Wandelhalle. Cette salle accueille encore la distribution des eaux minérales. Bad Kissingen est liée à Otto von Bismarck, dont les séjours sont évoqués au musée de l’Obere Saline. Les anciennes salines, les parcs et les promenades le long de la Saale montrent que la culture thermale associait soins, paysage, loisirs et arts. En 2021, la ville rejoint l’inscription UNESCO Great Spa Towns of Europe.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Depuis 2021, Bad Kissingen fait partie du site UNESCO Great Spa Towns of Europe.",
    "alt": "Regentenbau, bâtiment de concert emblématique du quartier thermal historique de Bad Kissingen",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "region": "Bassa Franconia",
    "country": "Germania",
    "title": "Bad Kissingen – città termale storica e patrimonio UNESCO | Europe Explorer",
    "description": "Scopri Bad Kissingen: giardini termali, Regentenbau, Wandelhalle, sorgenti minerali e patrimonio UNESCO.",
    "kicker": "Bassa Franconia · storica città termale",
    "lead": "Le sorgenti minerali hanno reso Bad Kissingen una celebre località termale europea. Wandelhalle, sala concerti Regentenbau e giardini storici evocano l’epoca in cui sovrani e ospiti illustri venivano qui per curarsi e rilassarsi.",
    "support": "Esplora il quartiere termale storico, i suoi edifici emblematici e le passeggiate lungo il fiume sulla mappa Europe Explorer.",
    "cta": "Scopri Bad Kissingen sulla mappa",
    "storyTitle": "Una tradizione termale riconosciuta dall’UNESCO",
    "story": "Bad Kissingen si sviluppò come città termale sulle rive della Saale francone, grazie alle sorgenti minerali. Già nel XVI secolo arrivavano ospiti per cure idropiniche e bagni; tra XVIII e XIX secolo la località accolse sovrani, diplomatici e artisti. Il complesso storico ruota intorno al Kurgarten, creato nel 1738, con portici, teatro, sala concerti Regentenbau e la monumentale Wandelhalle. Il grande ambiente ospita ancora la distribuzione delle acque minerali. I soggiorni di Otto von Bismarck sono ricordati nel museo dell’Obere Saline. Le saline storiche, i parchi e le passeggiate lungo la Saale mostrano che la cultura termale univa cura, paesaggio, svago e incontro sociale. Nel 2021 Bad Kissingen è entrata nel sito UNESCO Great Spa Towns of Europe, che riunisce località termali d’Europa.",
    "factLabel": "Lo sapevi?",
    "fact": "Dal 2021 Bad Kissingen fa parte del sito UNESCO Great Spa Towns of Europe.",
    "alt": "Regentenbau, edificio concertistico simbolo del quartiere termale storico di Bad Kissingen",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Neder-Franken",
    "country": "Duitsland",
    "title": "Bad Kissingen – historisch kuuroord en UNESCO-erfgoed | Europe Explorer",
    "description": "Ontdek Bad Kissingen met de historische kuurtuinen, Regentenbau, Wandelhalle, mineraalbronnen en UNESCO-erfgoed.",
    "kicker": "Neder-Franken · historisch kuuroord",
    "lead": "Mineraalbronnen maakten Bad Kissingen tot een beroemd Europees kuuroord. Wandelhalle, concertgebouw Regentenbau en historische tuinen herinneren aan de tijd waarin vorsten en prominente gasten hier kwamen kuren en ontspannen.",
    "support": "Verken de historische kuurwijk, bijzondere gebouwen en wandelpromenades langs de rivier op de Europe Explorer-kaart.",
    "cta": "Ontdek Bad Kissingen op de kaart",
    "storyTitle": "Een kuurtraditie erkend door UNESCO",
    "story": "Bad Kissingen groeide uit tot kuuroord aan de Frankische Saale, dankzij mineraalbronnen. Al in de zestiende eeuw kwamen gasten voor drink- en badkuren; in de achttiende en negentiende eeuw ontving het kuuroord vorsten en kunstenaars. Het historische ensemble draait om de Kurgarten, aangelegd in 1738, met arcaden, theater, concertgebouw Regentenbau en de monumentale Wandelhalle. Deze hal wordt nog steeds gebruikt voor het schenken van mineraalwater. Bad Kissingen is verbonden met Otto von Bismarck; zijn verblijven worden herinnerd in het museum van de Obere Saline. Historische zoutwerken, parken en promenades langs de Saale laten zien dat kuurcultuur behandeling, landschap, rust en contact bood. In 2021 werd Bad Kissingen opgenomen in het UNESCO-werelderfgoed Great Spa Towns of Europe.",
    "factLabel": "Wist je dat?",
    "fact": "Sinds 2021 maakt Bad Kissingen deel uit van het UNESCO-werelderfgoed Great Spa Towns of Europe.",
    "alt": "Regentenbau, het iconische concertgebouw in de historische kuurwijk van Bad Kissingen",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequest({request}) {
 const url=new URL(request.url),lang=url.pathname.split('/')[1]
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404})
 const t=T[lang],canonical=SITE+'/'+lang+SLUG
 const alts=SUPPORTED.map(c=>'<link rel="alternate" hreflang="'+c+'" href="'+SITE+'/'+c+SLUG+'">').join('')+'<link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'
 const languages=SUPPORTED.map(c=>'<a href="/'+c+SLUG+'" lang="'+c+'"'+(c===lang?' aria-current="page" class="active"':'')+'>'+c.toUpperCase()+'</a>').join('')
 const ld=[{'@context':'https://schema.org','@type':'City',name:'Bad Kissingen',description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:CENTER.lat,longitude:CENTER.lon}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Bad Kissingen',item:canonical}]}]
 const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
 const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}">${alts}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">${JSON.stringify(ld).replace(/</g,'\\\\u003c')}</script><style>
:root{color-scheme:dark}*{box-sizing:border-box}body{margin:0;background:#101c2b;color:#e9edf0;font:16px/1.6 system-ui,sans-serif}.shell{max-width:1500px;margin:auto}.topbar{padding:20px 5%;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #293b4c}.brand{color:#f4f1e9;text-decoration:none;font-weight:800;letter-spacing:2px}.languages{display:flex;gap:8px;flex-wrap:wrap}.languages a{color:#9aabb7;text-decoration:none;font:11px monospace;padding:6px}.languages .active{color:#f2a65a}.hero{padding:44px 7%;background:linear-gradient(120deg,#142334,#20394d)}.crumb{color:#f2a65a;font:11px monospace;margin-bottom:20px}.crumb a{color:inherit}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:38px;align-items:center}.kicker{color:#9aabb7;font:11px monospace;text-transform:uppercase;letter-spacing:1px}.hero h1{font-size:clamp(42px,6vw,74px);line-height:1.05;margin:18px 0;color:#f4f1e9}.lead{font-size:20px;line-height:1.65}.map-support{color:#e3ad72;line-height:1.6}.cta{display:inline-block;margin-top:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font-weight:700;min-height:52px}.photo{display:block;width:100%;height:auto;max-height:none;object-fit:contain}.photo-credit{font-size:12px;color:#aab8c2;margin-top:8px}.photo-credit a{color:#e3ad72}.story{max-width:1000px;margin:auto;padding:55px 25px}.story h2{font-size:30px;color:#f4f1e9}.story p{line-height:1.9;color:#b9c6cf}.fact{margin-top:24px;padding:20px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f}.discovery{padding:35px 5%}.foot{padding:25px 5%;border-top:1px solid #293b4c;color:#81919d}.foot a{color:#c4d0d7}@media(max-width:800px){.hero{padding:32px 22px}.hero-grid{grid-template-columns:1fr;gap:22px}.cta{display:block;text-align:center}.story{padding:35px 22px}.topbar{flex-direction:column;gap:18px}.photo{width:100%}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languages}</nav></header><main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}${COUNTRY_PATH}">${esc(t.country)}</a> · <a href="/${lang}${REGION_PATH}">${esc(t.region)}</a> · <span aria-current="page">Bad Kissingen</span></nav><div class="hero-grid"><div><div class="kicker">${esc(t.kicker)}</div><h1>Bad Kissingen</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} ↗</a></div><div><img class="hero-photo photo" src="${PHOTO.src}" alt="${esc(t.alt)}" width="2551" height="1691" fetchpriority="high"><p class="photo-credit">© ${PHOTO.author} · <a href="${PHOTO.filePage}">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}">${PHOTO.license}</a></p></div></div></section><section class="story"><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></section><section class="discovery">${discovery}</section></main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${COUNTRY_PATH}">${esc(t.back)}</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
export async function onRequestGet({params}) { return onRequest({request:new Request('https://europe-explorer.org/'+params.lang+SLUG)}) }
