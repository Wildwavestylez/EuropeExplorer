import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/wuppertal'
const DESTINATION_ID='de-wuppertal'
const CENTER={lat:'51.256',lon:'7.150',zoom:'15'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Schwebebahn_Wuppertal.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Schwebebahn_Wuppertal.jpg',author:'Ramon J. Recinos T.',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
const REGION_PATH='/places/germany/nordrhein-westfalen'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "country": "Německo",
    "region": "Severní Porýní-Vestfálsko",
    "title": "Wuppertal – město čepelí, Schloss Burg a průmyslové dědictví | Europe Explorer",
    "description": "Objevte Wuppertal, slavné město nožů a příborů s Deutsches Klingenmuseum, hradem Schloss Burg a zeleným údolím Wupper.",
    "kicker": "Město ostrých čepelí, starých hradů a zelených údolí",
    "lead": "Wuppertal proslavila po celém světě výroba nožů, čepelí a kvalitních příborů. Za průmyslovým příběhem se však skrývají hrázděná městečka, středověký hrad Schloss Burg i působivá krajina řeky Wupper.",
    "support": "Prozkoumejte na mapě Europe Exploreru historické čtvrti, muzea, Schloss Burg, Müngstenský most a zelené okolí města.",
    "cta": "Prozkoumat Wuppertal na mapě",
    "storyTitle": "Ocel, řemeslo a středověký hrad nad Wupper",
    "factLabel": "Věděli jste?",
    "fact": "Schloss Burg bylo po staletí sídlem hrabat z Bergu a jeho počátky sahají přibližně do roku 1130.",
    "imageAlt": "Hrad Schloss Burg nad údolím Wupper v Wuppertalu",
    "story": "Wuppertal je po generace spojován s kvalitními čepelemi. Voda z místních potoků poháněla brusírny a kovárny, kde se zpracovávala ocel; řemeslná tradice postupně proměnila město v mezinárodně známé centrum nožířství a příborů. Její příběh přibližuje Deutsches Klingenmuseum v historickém Gräfrathu, jehož uličky a břidlicové domy připomínají starší podobu Bergisches Land. Nad údolím Wupper se zvedá Schloss Burg, někdejší rezidence hrabat z Bergu, která návštěvníka přenese do středověku. Nedaleko se klene Müngstenský most, nejvyšší železniční most Německa, obklopený lesy a parkem u řeky. Wuppertal tak spojuje technické dědictví s krajinou, v níž se dá objevovat pěšky, na kole i při klidném výletu podél Wupper.",
    "back": "Zpět do Německa"
  },
  "de": {
    "locale": "de_DE",
    "country": "Deutschland",
    "region": "Nordrhein-Westfalen",
    "title": "Wuppertal – Klingenstadt, Schloss Burg und Industriekultur | Europe Explorer",
    "description": "Entdecken Sie Wuppertal, die berühmte Klingenstadt mit Deutschem Klingenmuseum, Schloss Burg und dem grünen Wuppertal.",
    "kicker": "Klingen, mittelalterliche Mauern und grüne Flusstäler",
    "lead": "Wuppertal wurde durch Messer, Klingen und hochwertiges Besteck weltbekannt. Hinter der Industriegeschichte warten Fachwerkorte, Schloss Burg und die eindrucksvolle Landschaft des Wupper­tals.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte historische Viertel, Museen, Schloss Burg, die Müngstener Brücke und die grünen Stadtränder.",
    "cta": "Wuppertal auf der Karte entdecken",
    "storyTitle": "Stahl, Handwerk und die Burg über der Wupper",
    "factLabel": "Schon gewusst?",
    "fact": "Schloss Burg war jahrhundertelang Sitz der Grafen von Berg; seine Ursprünge reichen etwa bis ins Jahr 1130 zurück.",
    "imageAlt": "Schloss Burg über dem Wuppertal in Wuppertal",
    "story": "Wuppertal ist seit Generationen für hochwertige Klingen bekannt. Das Wasser der örtlichen Bäche trieb Schleifkotten und Schmieden an, in denen Stahl verarbeitet wurde; aus dieser Handwerkstradition entwickelte sich ein international bedeutendes Zentrum für Messer und Besteck. Das Deutsche Klingenmuseum im historischen Gräfrath erzählt davon. Die Gassen und Schieferhäuser des Stadtteils bewahren zugleich den Charakter des Bergischen Landes. Hoch über dem Wuppertal erhebt sich Schloss Burg, einst Residenz der Grafen von Berg und ein eindrucksvoller Ausflug ins Mittelalter. Nicht weit entfernt überspannt die Müngstener Brücke das Tal: Deutschlands höchste Eisenbahnbrücke, umgeben von Wald und dem Flusspark. Wuppertal verbindet so technisches Erbe mit einer Landschaft, die sich zu Fuß, mit dem Rad oder bei einem entspannten Ausflug entdecken lässt.",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_GB",
    "country": "Germany",
    "region": "North Rhine-Westphalia",
    "title": "Wuppertal – the City of Blades, Schloss Burg and industrial heritage | Europe Explorer",
    "description": "Explore Wuppertal, the renowned blade-making city with the German Blade Museum, Schloss Burg and the green Wupper valley.",
    "kicker": "Blades, medieval walls and green river valleys",
    "lead": "Wuppertal became famous worldwide for its knives, blades and fine cutlery. Beyond its industrial story lie half-timbered towns, Schloss Burg and the striking landscape of the Wupper valley.",
    "support": "Explore historic districts, museums, Schloss Burg, Müngsten Bridge and the city’s green surroundings on the Europe Explorer map.",
    "cta": "Explore Wuppertal on the map",
    "storyTitle": "Steel, craftsmanship and the castle above the Wupper",
    "factLabel": "Did you know?",
    "fact": "Schloss Burg served for centuries as the residence of the Counts of Berg, with origins dating to around 1130.",
    "imageAlt": "Schloss Burg overlooking the Wupper valley in Wuppertal",
    "story": "Wuppertal has been associated with fine blades for generations. Water from local streams powered grinding workshops and smithies where steel was shaped; this craft tradition gradually made the city an internationally renowned centre for knives and cutlery. The German Blade Museum in historic Gräfrath tells that story, while the district’s lanes and slate houses preserve the older character of the Bergisches Land. Above the Wupper valley stands Schloss Burg, once the residence of the Counts of Berg and an evocative journey into the Middle Ages. Nearby, Müngsten Bridge spans the valley as Germany’s highest railway bridge, surrounded by woodland and a riverside park. Wuppertal brings industrial heritage and landscape together, inviting visitors to explore on foot, by bike or on a relaxed riverside outing.",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "country": "Alemania",
    "region": "Renania del Norte-Westfalia",
    "title": "Wuppertal – ciudad de las hojas, Schloss Burg y patrimonio industrial | Europe Explorer",
    "description": "Descubre Wuppertal, famosa por sus cuchillos y cubiertos, con el Museo Alemán de las Hojas, Schloss Burg y el valle verde del Wupper.",
    "kicker": "Hojas de acero, murallas medievales y valles verdes",
    "lead": "Wuppertal alcanzó fama mundial por sus cuchillos, hojas y cubiertos de calidad. Más allá de su historia industrial, conserva barrios de casas entramadas, Schloss Burg y el paisaje del valle del Wupper.",
    "support": "Explora en el mapa de Europe Explorer los barrios históricos, museos, Schloss Burg, el puente de Müngsten y los espacios verdes.",
    "cta": "Explorar Wuppertal en el mapa",
    "storyTitle": "Acero, artesanía y el castillo sobre el Wupper",
    "factLabel": "¿Sabías que…?",
    "fact": "Schloss Burg fue durante siglos residencia de los condes de Berg y sus orígenes se remontan aproximadamente a 1130.",
    "imageAlt": "Schloss Burg sobre el valle del Wupper en Wuppertal",
    "story": "Wuppertal se asocia desde hace generaciones con las hojas de acero de gran calidad. El agua de los arroyos locales impulsaba talleres de afilado y forjas donde se trabajaba el metal; esta tradición convirtió poco a poco la ciudad en un centro internacional de cuchillos y cubiertos. El Museo Alemán de las Hojas, en la histórica Gräfrath, cuenta esa historia. Sus callejuelas y casas de pizarra conservan además el carácter tradicional del Bergisches Land. Sobre el valle del Wupper se alza Schloss Burg, antigua residencia de los condes de Berg y una evocación del mundo medieval. Cerca, el puente de Müngsten cruza el valle: es el puente ferroviario más alto de Alemania y está rodeado de bosques y un parque junto al río. Wuppertal une así el legado industrial con un paisaje ideal para caminar, pedalear o disfrutar de una excursión tranquila.",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "country": "Allemagne",
    "region": "Rhénanie-du-Nord-Westphalie",
    "title": "Wuppertal – ville des lames, Schloss Burg et patrimoine industriel | Europe Explorer",
    "description": "Découvrez Wuppertal, célèbre pour ses couteaux et couverts, avec le Musée allemand des lames, Schloss Burg et la vallée verdoyante de la Wupper.",
    "kicker": "Lames d’acier, remparts médiévaux et vallées verdoyantes",
    "lead": "Wuppertal est connue dans le monde entier pour ses couteaux, ses lames et ses couverts de qualité. Son histoire industrielle côtoie des quartiers à maisons à colombages, Schloss Burg et les paysages de la vallée de la Wupper.",
    "support": "Explorez sur la carte Europe Explorer les quartiers historiques, les musées, Schloss Burg, le pont de Müngsten et les espaces verts.",
    "cta": "Explorer Wuppertal sur la carte",
    "storyTitle": "Acier, savoir-faire et château au-dessus de la Wupper",
    "factLabel": "Le saviez-vous ?",
    "fact": "Schloss Burg fut pendant des siècles la résidence des comtes de Berg ; ses origines remontent aux environs de 1130.",
    "imageAlt": "Schloss Burg dominant la vallée de la Wupper à Wuppertal",
    "story": "Depuis des générations, Wuppertal est synonyme de lames de grande qualité. L’eau des ruisseaux locaux faisait fonctionner les ateliers d’affûtage et les forges où l’acier était travaillé ; cette tradition a progressivement fait de la ville un centre mondial du couteau et des couverts. Le Deutsches Klingenmuseum, dans le quartier historique de Gräfrath, en raconte l’histoire. Ses ruelles et maisons couvertes d’ardoise conservent aussi le charme ancien du Bergisches Land. Au-dessus de la vallée de la Wupper se dresse Schloss Burg, ancienne résidence des comtes de Berg et invitation à remonter au Moyen Âge. Non loin, le pont de Müngsten franchit la vallée : le plus haut pont ferroviaire d’Allemagne, entouré de bois et d’un parc au bord de l’eau. Wuppertal associe ainsi héritage industriel et nature, à découvrir à pied, à vélo ou lors d’une promenade paisible.",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "country": "Germania",
    "region": "Renania Settentrionale-Vestfalia",
    "title": "Wuppertal – città delle lame, Schloss Burg e patrimonio industriale | Europe Explorer",
    "description": "Scopri Wuppertal, celebre per coltelli e posate, con il Museo tedesco delle lame, Schloss Burg e la verde valle della Wupper.",
    "kicker": "Lame d’acciaio, mura medievali e vallate verdi",
    "lead": "Wuppertal è famosa nel mondo per coltelli, lame e posate di qualità. Oltre alla storia industriale offre borghi a graticcio, Schloss Burg e gli splendidi paesaggi della valle della Wupper.",
    "support": "Esplora sulla mappa Europe Explorer i quartieri storici, i musei, Schloss Burg, il ponte di Müngsten e i dintorni verdi.",
    "cta": "Esplora Wuppertal sulla mappa",
    "storyTitle": "Acciaio, artigianato e il castello sopra la Wupper",
    "factLabel": "Lo sapevi?",
    "fact": "Schloss Burg fu per secoli la residenza dei conti di Berg e le sue origini risalgono circa al 1130.",
    "imageAlt": "Schloss Burg sopra la valle della Wupper a Wuppertal",
    "story": "Da generazioni Wuppertal è sinonimo di lame di qualità. L’acqua dei torrenti locali alimentava le botteghe di affilatura e le fucine dove si lavorava l’acciaio; questa tradizione ha trasformato gradualmente la città in un centro internazionale di coltelli e posate. Il Museo tedesco delle lame, nella storica Gräfrath, ne racconta la vicenda. Le stradine e le case rivestite d’ardesia del quartiere conservano anche il carattere antico del Bergisches Land. Sopra la valle della Wupper si erge Schloss Burg, un tempo residenza dei conti di Berg e suggestivo viaggio nel Medioevo. Poco lontano, il ponte di Müngsten attraversa la valle: il ponte ferroviario più alto della Germania, circondato da boschi e da un parco fluviale. Wuppertal unisce così storia industriale e paesaggio, da esplorare a piedi, in bicicletta o con una passeggiata rilassante lungo il fiume.",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "country": "Duitsland",
    "region": "Noordrijn-Westfalen",
    "title": "Wuppertal – messenstad, Schloss Burg en industrieel erfgoed | Europe Explorer",
    "description": "Ontdek Wuppertal, beroemd om messen en bestek, met het Duitse Messenmuseum, Schloss Burg en het groene Wupperdal.",
    "kicker": "Stalen lemmeten, middeleeuwse muren en groene dalen",
    "lead": "Wuppertal werd wereldwijd bekend om zijn messen, lemmeten en fijn bestek. Achter het industriële verhaal liggen vakwerkstadjes, Schloss Burg en het indrukwekkende landschap van het Wupperdal.",
    "support": "Verken historische wijken, musea, Schloss Burg, de Müngstenbrug en groene omgeving op de Europe Explorer-kaart.",
    "cta": "Ontdek Wuppertal op de kaart",
    "storyTitle": "Staal, vakmanschap en het kasteel boven de Wupper",
    "factLabel": "Wist je dat?",
    "fact": "Schloss Burg was eeuwenlang de residentie van de graven van Berg en vindt zijn oorsprong rond 1130.",
    "imageAlt": "Schloss Burg boven het Wupperdal in Wuppertal",
    "story": "Wuppertal staat al generaties lang bekend om zijn hoogwaardige lemmeten. Het water van plaatselijke beken dreef slijpwerkplaatsen en smederijen aan waar staal werd bewerkt; deze ambachtelijke traditie maakte de stad geleidelijk tot een internationaal centrum voor messen en bestek. Het Duitse Messenmuseum in het historische Gräfrath vertelt dit verhaal. De straatjes en leien huizen van de wijk bewaren ook het oudere karakter van het Bergisches Land. Boven het Wupperdal ligt Schloss Burg, ooit de residentie van de graven van Berg en een indrukwekkende kennismaking met de middeleeuwen. Vlakbij overspant de Müngstenbrug het dal: de hoogste spoorbrug van Duitsland, omgeven door bos en een park langs de rivier. Wuppertal verbindt zo industrieel erfgoed met natuur, ideaal om te voet, op de fiets of tijdens een rustige wandeling langs het water te ontdekken.",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Wuppertal','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'North Rhine-Westphalia, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Wuppertal','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Wuppertal</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><p class="kicker">${esc(t.kicker)}</p><h1>Wuppertal</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${esc(t.imageAlt)}" width="4928" height="3264" fetchpriority="high"><figcaption class="photo-credit">© ${PHOTO.author} · <a href="${PHOTO.filePage}" rel="noopener">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="noopener">${PHOTO.license}</a></figcaption></figure></div></section><section class="story"><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><aside class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</aside></section>${discovery}</main><footer class="foot"><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)}</a><span>EUROPE EXPLORER · DISCOVER EUROPE</span></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html;charset=UTF-8','cache-control':'public,max-age=300,s-maxage=3600'}})}
