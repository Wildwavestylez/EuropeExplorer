import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/ravensburg'
const DESTINATION_ID='de-ravensburg'
const CENTER={lat:'47.7811',lon:'9.6125',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Ravensburg_-_Aussicht_auf_Stadt%2C_Blaserturm_und_Mehlsack.jpg?width=1800","filePage":"https://commons.wikimedia.org/wiki/File:Ravensburg_-_Aussicht_auf_Stadt,_Blaserturm_und_Mehlsack.jpg","author":"Franzfoto","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"}
const REGION_PATH='/places/germany/baden-wuerttemberg'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bádensko-Württembersko",
    "country": "Německo",
    "title": "Ravensburg – město věží, bran a středověkého obchodu | Europe Explorer",
    "description": "Objevte Ravensburg, bývalé svobodné říšské město s věžemi Mehlsack a Blaserturm, historickým centrem a Humpis-Quartier.",
    "kicker": "Bádensko-Württembersko · Horní Švábsko",
    "lead": "Ravensburg, někdejší obchodní velmoc na křižovatce evropských cest, dodnes poznáte podle středověkých věží, bran a živého historického centra.",
    "support": "Prozkoumejte věže, staré město, Marienplatz i Humpis-Quartier na mapě Europe Exploreru.",
    "cta": "Objevit Ravensburg na mapě",
    "storyTitle": "Město, jehož věže vyprávějí příběh obchodu",
    "factLabel": "Věděli jste?",
    "fact": "Ravensburg se stal svobodným říšským městem roku 1276 a ve 14. a 15. století patřil k významným obchodním centrům Švábska.",
    "imageAlt": "Historické Ravensburg s věží Mehlsack a střechami starého města",
    "back": "Zpět na Německo",
    "story": "Ravensburg vyrůstal od 11. století pod hradem, který býval rodovým sídlem Welfů. Díky poloze na křižovatce dálkových obchodních cest získal brzy tržní práva a roku 1276 se stal svobodným říšským městem. Ve 14. a 15. století patřil k nejvýznamnějším obchodním místům Švábska: místní obchodníci vyváželi plátno, textil a papír a jejich kontakty sahaly napříč Evropou až do Španělska a Nizozemska. Bohatství tehdejších rodin se otisklo do měšťanských domů i reprezentativních veřejných staveb. Dnešní přezdívku „město věží a bran“ připomíná více než tucet obranných staveb, mezi nimi mohutný Mehlsack a centrální Blaserturm. V uličkách kolem Marienplatz se středověká struktura potkává s kavárnami, obchody a kulturním životem. Humpis-Quartier uchovává autentické pozdně středověké obytné domy a vypráví dějiny města prostřednictvím míst, kde lidé skutečně žili a pracovali."
  },
  "de": {
    "locale": "de_DE",
    "region": "Baden-Württemberg",
    "country": "Deutschland",
    "title": "Ravensburg – Stadt der Türme, Tore und mittelalterlichen Handels | Europe Explorer",
    "description": "Entdecke Ravensburg mit Mehlsack und Blaserturm, der historischen Altstadt und dem spätmittelalterlichen Humpis-Quartier.",
    "kicker": "Baden-Württemberg · Oberschwaben",
    "lead": "Die ehemalige Reichsstadt an europäischen Handelswegen ist bis heute an ihren mittelalterlichen Türmen, Toren und der lebendigen Altstadt zu erkennen.",
    "support": "Entdecke Türme, Altstadt, Marienplatz und Humpis-Quartier auf der Europe-Explorer-Karte.",
    "cta": "Ravensburg auf der Karte entdecken",
    "storyTitle": "Eine Stadt, deren Türme vom Handel erzählen",
    "factLabel": "Schon gewusst?",
    "fact": "Ravensburg wurde 1276 Freie Reichsstadt und zählte im 14. und 15. Jahrhundert zu den bedeutenden Handelszentren Schwabens.",
    "imageAlt": "Historisches Ravensburg mit dem Mehlsack und den Dächern der Altstadt",
    "back": "Zurück zu Deutschland",
    "story": "Ravensburg entwickelte sich seit dem 11. Jahrhundert am Fuß der Burg, die einst Stammsitz der Welfen war. An der Kreuzung wichtiger Fernhandelswege erhielt die Siedlung früh Marktrechte und wurde 1276 Freie Reichsstadt. Im 14. und 15. Jahrhundert gehörte Ravensburg zu den bedeutendsten Handelsorten Schwabens: Kaufleute handelten mit Leinen, Textilien und Papier und pflegten Verbindungen in ganz Europa, bis nach Spanien und in die Niederlande. Der Wohlstand dieser Zeit prägte Bürgerhäuser und öffentliche Bauten, die das Stadtbild bis heute bestimmen. Mehr als ein Dutzend Türme und Tore gaben Ravensburg seinen Beinamen „Stadt der Türme und Tore“. Besonders markant sind der runde Mehlsack und der Blaserturm am zentralen Marienplatz. In den Gassen der Altstadt verbinden sich historische Fassaden mit Geschäften, Cafés und kulturellem Leben. Das Humpis-Quartier bewahrt eines der besonders gut erhaltenen spätmittelalterlichen Wohnensembles Süddeutschlands und macht Stadtgeschichte in authentischen Räumen erlebbar."
  },
  "en": {
    "locale": "en_US",
    "region": "Baden-Württemberg",
    "country": "Germany",
    "title": "Ravensburg – city of towers, gates and medieval trade | Europe Explorer",
    "description": "Explore Ravensburg, the former Free Imperial City with its Mehlsack and Blaserturm towers, historic old town and Humpis Quarter.",
    "kicker": "Baden-Württemberg · Upper Swabia",
    "lead": "Once a prosperous trading city on major European routes, Ravensburg still reveals its medieval character through towers, gates and a lively old town.",
    "support": "Explore the towers, old town, Marienplatz and Humpis Quarter on the Europe Explorer map.",
    "cta": "Explore Ravensburg on the map",
    "storyTitle": "A city whose towers tell the story of trade",
    "factLabel": "Did you know?",
    "fact": "Ravensburg became a Free Imperial City in 1276 and was a major Swabian trading centre in the 14th and 15th centuries.",
    "imageAlt": "Historic Ravensburg with the Mehlsack tower above the old town rooftops",
    "back": "Back to Germany",
    "story": "Ravensburg grew from the eleventh century at the foot of a castle that had once been the ancestral seat of the Welf family. Its position at the crossroads of long-distance trade routes brought early market rights, and in 1276 it became a Free Imperial City. During the fourteenth and fifteenth centuries, Ravensburg ranked among Swabia’s leading trading towns. Merchants dealt in linen, textiles and paper, maintaining commercial connections across Europe as far as Spain and the Netherlands. Their prosperity shaped the townhouses and public buildings that still give the old town its distinctive character. More than a dozen towers and gates earned Ravensburg its nickname, the City of Towers and Gates. The round, whitewashed Mehlsack and the central Blaserturm remain its most recognisable landmarks. Around Marienplatz, medieval streets now mingle with shops, cafés and cultural venues. The Humpis Quarter preserves an unusually intact late-medieval residential ensemble, allowing visitors to discover urban history inside the buildings where generations once lived and worked."
  },
  "es": {
    "locale": "es_ES",
    "region": "Baden-Wurtemberg",
    "country": "Alemania",
    "title": "Ravensburg – ciudad de torres, puertas y comercio medieval | Europe Explorer",
    "description": "Descubre Ravensburg, antigua ciudad imperial con las torres Mehlsack y Blaserturm, su casco histórico y el barrio Humpis.",
    "kicker": "Baden-Wurtemberg · Alta Suabia",
    "lead": "Antigua ciudad comercial en las grandes rutas europeas, Ravensburg conserva su carácter medieval entre torres, puertas y un animado casco antiguo.",
    "support": "Explora las torres, el casco antiguo, Marienplatz y el barrio Humpis en el mapa de Europe Explorer.",
    "cta": "Explorar Ravensburg en el mapa",
    "storyTitle": "Una ciudad cuyas torres cuentan la historia del comercio",
    "factLabel": "¿Sabías que…?",
    "fact": "Ravensburg obtuvo el rango de ciudad imperial libre en 1276 y fue un importante centro comercial suabo en los siglos XIV y XV.",
    "imageAlt": "Ravensburg histórico con la torre Mehlsack sobre los tejados del casco antiguo",
    "back": "Volver a Alemania",
    "story": "Ravensburg creció desde el siglo XI al pie de un castillo que había sido la residencia ancestral de la familia Welf. Su ubicación en el cruce de rutas comerciales de larga distancia le otorgó pronto derechos de mercado y, en 1276, se convirtió en ciudad imperial libre. Durante los siglos XIV y XV fue uno de los centros mercantiles más importantes de Suabia. Sus comerciantes negociaban con lino, tejidos y papel y mantenían relaciones por toda Europa, incluso con España y los Países Bajos. La riqueza de aquella época quedó reflejada en las casas burguesas y los edificios públicos que aún caracterizan el centro. Más de una docena de torres y puertas dieron a Ravensburg el sobrenombre de ciudad de torres y puertas. Destacan la torre redonda Mehlsack y la Blaserturm junto a Marienplatz. En las callejuelas medievales conviven hoy tiendas, cafés y espacios culturales. El barrio Humpis conserva un conjunto residencial tardomedieval excepcional y permite descubrir la historia urbana dentro de los propios edificios históricos."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bade-Wurtemberg",
    "country": "Allemagne",
    "title": "Ravensburg – ville des tours, des portes et du commerce médiéval | Europe Explorer",
    "description": "Découvrez Ravensburg, ancienne ville libre d’Empire avec les tours Mehlsack et Blaserturm, son centre historique et le quartier Humpis.",
    "kicker": "Bade-Wurtemberg · Haute-Souabe",
    "lead": "Ancienne cité marchande située sur de grandes routes européennes, Ravensburg conserve son caractère médiéval entre tours, portes et vieille ville animée.",
    "support": "Explorez les tours, la vieille ville, Marienplatz et le quartier Humpis sur la carte Europe Explorer.",
    "cta": "Explorer Ravensburg sur la carte",
    "storyTitle": "Une ville dont les tours racontent le commerce",
    "factLabel": "Le saviez-vous ?",
    "fact": "Ravensburg devint ville libre d’Empire en 1276 et fut un centre commercial majeur de Souabe aux XIVe et XVe siècles.",
    "imageAlt": "Ravensburg historique et la tour Mehlsack dominant les toits de la vieille ville",
    "back": "Retour en Allemagne",
    "story": "Ravensburg se développa à partir du XIe siècle au pied d’un château qui fut le siège ancestral de la famille des Welfs. Située au carrefour de grandes routes commerciales, la localité obtint tôt le droit de marché et devint ville libre d’Empire en 1276. Aux XIVe et XVe siècles, elle comptait parmi les principaux centres marchands de Souabe. Les négociants vendaient du lin, des textiles et du papier, et entretenaient des relations dans toute l’Europe, jusqu’en Espagne et aux Pays-Bas. Cette prospérité se lit encore dans les maisons bourgeoises et les édifices publics du centre ancien. Plus d’une douzaine de tours et de portes lui ont valu le surnom de ville des tours et des portes. Le Mehlsack, tour ronde blanchie à la chaux, et la Blaserturm près de Marienplatz en sont les silhouettes emblématiques. Les ruelles médiévales accueillent aujourd’hui boutiques, cafés et lieux culturels. Le quartier Humpis conserve un ensemble résidentiel de la fin du Moyen Âge particulièrement bien préservé et raconte l’histoire urbaine dans ses espaces d’origine."
  },
  "it": {
    "locale": "it_IT",
    "region": "Baden-Württemberg",
    "country": "Germania",
    "title": "Ravensburg – città delle torri, delle porte e del commercio medievale | Europe Explorer",
    "description": "Scopri Ravensburg, antica città imperiale con le torri Mehlsack e Blaserturm, il centro storico e il quartiere Humpis.",
    "kicker": "Baden-Württemberg · Alta Svevia",
    "lead": "Un tempo prospera città commerciale sulle grandi rotte europee, Ravensburg conserva il suo carattere medievale tra torri, porte e un centro storico vivace.",
    "support": "Esplora torri, centro storico, Marienplatz e quartiere Humpis sulla mappa Europe Explorer.",
    "cta": "Esplora Ravensburg sulla mappa",
    "storyTitle": "Una città le cui torri raccontano il commercio",
    "factLabel": "Lo sapevi?",
    "fact": "Ravensburg divenne città libera dell’Impero nel 1276 e fu un importante centro commerciale svevo nei secoli XIV e XV.",
    "imageAlt": "Ravensburg storico con la torre Mehlsack sopra i tetti del centro antico",
    "back": "Torna in Germania",
    "story": "Ravensburg si sviluppò dall’XI secolo ai piedi di un castello che era stato la sede ancestrale della famiglia dei Welf. La posizione all’incrocio di importanti rotte commerciali le procurò presto il diritto di mercato e nel 1276 la città divenne libera dell’Impero. Nei secoli XIV e XV fu uno dei principali centri mercantili della Svevia. I commercianti trattavano lino, tessuti e carta e mantenevano rapporti in tutta Europa, fino alla Spagna e ai Paesi Bassi. La ricchezza di quell’epoca si riflette nelle case borghesi e negli edifici pubblici che ancora caratterizzano il centro storico. Oltre una dozzina di torri e porte le diedero il soprannome di città delle torri e delle porte. Spiccano il Mehlsack, torre rotonda e imbiancata, e la Blaserturm presso Marienplatz. Nei vicoli medievali oggi si alternano negozi, caffè e luoghi culturali. Il quartiere Humpis conserva un raro complesso residenziale tardomedievale e racconta la storia urbana all’interno degli edifici originali."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Baden-Württemberg",
    "country": "Duitsland",
    "title": "Ravensburg – stad van torens, poorten en middeleeuwse handel | Europe Explorer",
    "description": "Ontdek Ravensburg, de voormalige Vrije Rijksstad met de torens Mehlsack en Blaserturm, de historische binnenstad en het Humpis-kwartier.",
    "kicker": "Baden-Württemberg · Opper-Zwaben",
    "lead": "Als welvarende handelsstad aan Europese routes bewaart Ravensburg zijn middeleeuwse karakter met torens, stadspoorten en een levendige oude binnenstad.",
    "support": "Verken de torens, oude stad, Marienplatz en het Humpis-kwartier op de Europe Explorer-kaart.",
    "cta": "Ontdek Ravensburg op de kaart",
    "storyTitle": "Een stad waar de torens het handelsverhaal vertellen",
    "factLabel": "Wist je dat?",
    "fact": "Ravensburg werd in 1276 een Vrije Rijksstad en was in de veertiende en vijftiende eeuw een belangrijk handelscentrum in Zwaben.",
    "imageAlt": "Historisch Ravensburg met de Mehlsack-toren boven de daken van de oude stad",
    "back": "Terug naar Duitsland",
    "story": "Ravensburg ontwikkelde zich vanaf de elfde eeuw aan de voet van een burcht die ooit de voorouderlijke zetel van de familie Welf was. Door de ligging op het kruispunt van belangrijke handelsroutes kreeg de plaats vroeg marktrechten en werd ze in 1276 een Vrije Rijksstad. In de veertiende en vijftiende eeuw behoorde Ravensburg tot de belangrijkste handelsplaatsen van Zwaben. Kooplieden handelden in linnen, textiel en papier en onderhielden contacten door heel Europa, tot in Spanje en Nederland. De rijkdom uit die tijd is nog zichtbaar in burgerhuizen en openbare gebouwen die het historische centrum kenmerken. Meer dan twaalf torens en poorten bezorgden de stad haar bijnaam: stad van torens en poorten. De ronde, witgekalkte Mehlsack en de Blaserturm bij Marienplatz zijn de bekendste herkenningspunten. In de middeleeuwse straatjes liggen nu winkels, cafés en culturele plekken. Het Humpis-kwartier bewaart een uitzonderlijk goed behouden laatmiddeleeuws woonensemble en laat de stadsgeschiedenis beleven in authentieke ruimtes."
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params?.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Ravensburg','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'Baden-Württemberg, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Ravensburg','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Ravensburg</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:36px}.hero h1{letter-spacing:-1.7px}.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.story{padding-top:42px}}@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}
</style></head><body><main class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✦</span><span>EUROPE EXPLORER<span class="brand-light">/ PLACES</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><p class="kicker">${esc(t.kicker)}</p><h1>Ravensburg</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${esc(t.imageAlt)}" width="1600" height="1200" fetchpriority="high"><figcaption class="photo-credit">Foto: <a href="${PHOTO.filePage}" rel="noopener noreferrer">Wikimedia Commons</a> · ${esc(PHOTO.author)} · <a href="${PHOTO.licenseUrl}" rel="noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story"><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></section>${discovery}<footer class="foot"><span>EUROPE EXPLORER · DESTINATION GUIDE</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)}</a></footer></main></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=3600'}})}
