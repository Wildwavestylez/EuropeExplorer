import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/biberach-an-der-riss'
const DESTINATION_ID='de-biberach-an-der-riss'
const CENTER={lat:'48.0992',lon:'9.7900',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Biberach-Riss.JPG?width=1800","filePage":"https://commons.wikimedia.org/wiki/File:Biberach-Riss.JPG","author":"Michael Kettel","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"}
const REGION_PATH='/places/germany/baden-wuerttemberg'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bádensko-Württembersko",
    "country": "Německo",
    "title": "Biberach an der Riß – staré říšské město s tržištěm a kostelem sv. Martina | Europe Explorer",
    "description": "Poznejte Biberach an der Riß: historické tržiště, kostel sv. Martina využívaný oběma konfesemi od roku 1548, hrázděný Weberberg a literární odkaz Wielanda.",
    "kicker": "Bádensko-Württembersko · Horní Švábsko",
    "lead": "Na řece Riß se zachovalo živé historické město s půvabným tržištěm, hrázděnými uličkami a kostelem, který po staletí sdílejí katolíci i protestanti.",
    "support": "Prozkoumejte tržiště, kostel sv. Martina, Weberberg i staré městské věže na mapě Europe Exploreru.",
    "cta": "Objevit Biberach na mapě",
    "storyTitle": "Město obchodu, řemesel a pozoruhodné náboženské soužití",
    "story": "Biberach an der Riß se poprvé připomíná roku 1083 a ve středověku vyrostl v prosperující svobodné říšské město. Jeho tržiště, založené patrně ve 12. století, dodnes obklopují výrazné měšťanské domy; mezi nimi vyniká Haus Kleeblatt z roku 1363. Bohatství města kdysi podporoval obchod s barchentem, směsí lnu a bavlny, a řemesla jako tkalcovství či koželužství. Nejvýraznější památkou je kostel sv. Martina, gotická stavba ze 14. století s barokním interiérem, který vytvořil Johannes Zick v polovině 18. století. Od roku 1548 jej společně užívají katolická a protestantská obec, což odráží dlouhou tradici konfesní parity v někdejší říšské republice. Na Weberbergu se dochovaly staré hrázděné domy bývalé tkalcovské čtvrti. Biberach je také rodištěm spisovatele Christopha Martina Wielanda a dodnes spojuje historii s živou kulturou.",
    "factLabel": "Věděli jste?",
    "fact": "Kostel sv. Martina slouží oběma křesťanským konfesím nepřetržitě od roku 1548.",
    "imageAlt": "Historické tržiště Biberach s kostelem sv. Martina a měšťanskými domy",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "region": "Baden-Württemberg",
    "country": "Deutschland",
    "title": "Biberach an der Riß – historische Reichsstadt mit Marktplatz und St. Martin | Europe Explorer",
    "description": "Entdecke Biberach an der Riß mit historischem Marktplatz, simultaner St.-Martins-Kirche, Fachwerk am Weberberg und Wielands literarischem Erbe.",
    "kicker": "Baden-Württemberg · Oberschwaben",
    "lead": "An der Riß liegt eine lebendige historische Stadt mit prächtigem Marktplatz, verwinkelten Fachwerkgassen und einer Kirche, die seit Jahrhunderten von Katholiken und Protestanten gemeinsam genutzt wird.",
    "support": "Erkunde Marktplatz, St.-Martins-Kirche, Weberberg und die alten Stadttürme auf der Europe-Explorer-Karte.",
    "cta": "Biberach auf der Karte entdecken",
    "storyTitle": "Handel, Handwerk und bemerkenswerte religiöse Gemeinsamkeit",
    "story": "Biberach an der Riß wurde 1083 erstmals urkundlich erwähnt und entwickelte sich im Mittelalter zu einer wohlhabenden freien Reichsstadt. Der vermutlich im 12. Jahrhundert entstandene Marktplatz wird bis heute von eindrucksvollen Bürgerhäusern gesäumt; besonders das Haus Kleeblatt von 1363 fällt ins Auge. Den früheren Wohlstand prägten der Handel mit Barchent, einem Mischgewebe aus Leinen und Baumwolle, sowie Weberei und Gerberei. Das wichtigste Wahrzeichen ist die St.-Martins-Kirche, ein gotischer Bau aus dem 14. Jahrhundert, dessen Innenraum Johannes Zick Mitte des 18. Jahrhunderts barock gestaltete. Seit 1548 wird die Kirche gemeinsam von katholischer und evangelischer Gemeinde genutzt – ein Ausdruck der konfessionellen Parität in der einstigen Reichsstadt. Am Weberberg sind alte Fachwerkhäuser des ehemaligen Weberviertels erhalten. Biberach ist zudem Geburtsstadt des Schriftstellers Christoph Martin Wieland und verbindet bis heute historische Atmosphäre mit einem lebendigen Kulturleben.",
    "factLabel": "Schon gewusst?",
    "fact": "Die St.-Martins-Kirche wird seit 1548 ununterbrochen von katholischer und evangelischer Gemeinde gemeinsam genutzt.",
    "imageAlt": "Historischer Marktplatz von Biberach mit St.-Martins-Kirche und Bürgerhäusern",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_US",
    "region": "Baden-Württemberg",
    "country": "Germany",
    "title": "Biberach an der Riß – a historic imperial town with a remarkable shared church | Europe Explorer",
    "description": "Explore Biberach an der Riß: its historic market square, St Martin’s Church shared by both denominations since 1548, timber-framed Weberberg and Wieland’s literary legacy.",
    "kicker": "Baden-Württemberg · Upper Swabia",
    "lead": "On the River Riß, Biberach preserves a lively historic centre of handsome market houses, timber-framed lanes and a church shared by Catholic and Protestant congregations for centuries.",
    "support": "Explore the market square, St Martin’s Church, Weberberg and historic town towers on the Europe Explorer map.",
    "cta": "Discover Biberach on the map",
    "storyTitle": "A town shaped by trade, crafts and religious coexistence",
    "story": "Biberach an der Riß was first recorded in 1083 and grew into a prosperous Free Imperial City during the Middle Ages. Its market square, probably laid out in the 12th century, is still framed by impressive town houses, including the striking Haus Kleeblatt, built in 1363. The town’s former wealth came partly from trading barchent, a linen-and-cotton fabric, alongside weaving and tanning. Its best-known landmark is St Martin’s Church, a Gothic building dating from the 14th century whose interior was transformed in Baroque style by Johannes Zick in the mid-1700s. Since 1548, Catholic and Protestant congregations have worshipped here together, reflecting the tradition of confessional parity in the former imperial city. The Weberberg quarter preserves old half-timbered houses from the historic weavers’ district. Biberach is also the birthplace of writer Christoph Martin Wieland, and its heritage remains woven into a lively cultural life today.",
    "factLabel": "Did you know?",
    "fact": "St Martin’s Church has been used jointly by Catholic and Protestant congregations continuously since 1548.",
    "imageAlt": "Biberach’s historic market square with St Martin’s Church and town houses",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "region": "Baden-Württemberg",
    "country": "Alemania",
    "title": "Biberach an der Riß – ciudad imperial histórica y una iglesia compartida | Europe Explorer",
    "description": "Descubre Biberach an der Riß: su plaza histórica, la iglesia de San Martín compartida desde 1548, las casas entramadas de Weberberg y el legado de Wieland.",
    "kicker": "Baden-Württemberg · Alta Suabia",
    "lead": "A orillas del río Riß, Biberach conserva un centro histórico lleno de vida, con casas señoriales, callejuelas entramadas y una iglesia que católicos y protestantes comparten desde hace siglos.",
    "support": "Explora la plaza del mercado, la iglesia de San Martín, Weberberg y las antiguas torres urbanas en el mapa de Europe Explorer.",
    "cta": "Descubrir Biberach en el mapa",
    "storyTitle": "Comercio, artesanía y una convivencia religiosa singular",
    "story": "Biberach an der Riß aparece documentada por primera vez en 1083 y durante la Edad Media prosperó como ciudad imperial libre. Su plaza del mercado, probablemente creada en el siglo XII, sigue rodeada de notables casas burguesas; destaca Haus Kleeblatt, de 1363. La antigua riqueza local se apoyó en el comercio del barchent, un tejido de lino y algodón, además de la actividad textil y la curtición. El monumento más emblemático es la iglesia de San Martín, un edificio gótico del siglo XIV cuyo interior fue transformado al barroco por Johannes Zick a mediados del siglo XVIII. Desde 1548 la comparten las comunidades católica y protestante, reflejo de la paridad confesional de la antigua ciudad imperial. En el barrio de Weberberg se conservan casas entramadas del antiguo distrito de tejedores. Biberach también es la ciudad natal del escritor Christoph Martin Wieland y mantiene hoy una intensa vida cultural junto a su patrimonio histórico.",
    "factLabel": "¿Sabías que…?",
    "fact": "La iglesia de San Martín se utiliza conjuntamente por católicos y protestantes de forma ininterrumpida desde 1548.",
    "imageAlt": "Plaza histórica de Biberach con la iglesia de San Martín y casas burguesas",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bade-Wurtemberg",
    "country": "Allemagne",
    "title": "Biberach an der Riß – ancienne ville impériale et église partagée | Europe Explorer",
    "description": "Découvrez Biberach an der Riß : sa place historique, l’église Saint-Martin partagée depuis 1548, les maisons à colombages de Weberberg et l’héritage de Wieland.",
    "kicker": "Bade-Wurtemberg · Haute-Souabe",
    "lead": "Sur la Riß, Biberach conserve un centre historique animé, avec de belles maisons de marché, des ruelles à colombages et une église utilisée depuis des siècles par catholiques et protestants.",
    "support": "Explorez la place du marché, l’église Saint-Martin, Weberberg et les anciennes tours de la ville sur la carte Europe Explorer.",
    "cta": "Découvrir Biberach sur la carte",
    "storyTitle": "Commerce, artisanat et coexistence religieuse remarquable",
    "story": "Biberach an der Riß est mentionnée pour la première fois en 1083 et devient au Moyen Âge une prospère ville libre d’Empire. Sa place du marché, probablement aménagée au XIIe siècle, reste bordée de belles maisons bourgeoises, dont la remarquable Haus Kleeblatt datant de 1363. La richesse ancienne de la ville reposait notamment sur le commerce du barchent, un tissu mêlant lin et coton, ainsi que sur le tissage et la tannerie. Son monument le plus connu est l’église Saint-Martin, édifice gothique du XIVe siècle dont Johannes Zick transforma l’intérieur dans le style baroque au milieu du XVIIIe siècle. Depuis 1548, les communautés catholique et protestante y célèbrent ensemble le culte, témoignage de la parité confessionnelle de l’ancienne ville impériale. Le quartier de Weberberg conserve des maisons à colombages de l’ancien quartier des tisserands. Biberach est aussi la ville natale de l’écrivain Christoph Martin Wieland et associe toujours son patrimoine à une vie culturelle dynamique.",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’église Saint-Martin est utilisée conjointement par les communautés catholique et protestante sans interruption depuis 1548.",
    "imageAlt": "Place historique de Biberach avec l’église Saint-Martin et les maisons bourgeoises",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "region": "Baden-Württemberg",
    "country": "Germania",
    "title": "Biberach an der Riß – antica città imperiale e chiesa condivisa | Europe Explorer",
    "description": "Scopri Biberach an der Riß: la piazza storica, la chiesa di San Martino condivisa dal 1548, le case a graticcio di Weberberg e l’eredità di Wieland.",
    "kicker": "Baden-Württemberg · Alta Svevia",
    "lead": "Lungo il fiume Riß, Biberach conserva un centro storico vivace, con eleganti case sulla piazza, vicoli a graticcio e una chiesa condivisa da cattolici e protestanti da secoli.",
    "support": "Esplora la piazza del mercato, la chiesa di San Martino, Weberberg e le antiche torri cittadine sulla mappa Europe Explorer.",
    "cta": "Scopri Biberach sulla mappa",
    "storyTitle": "Commercio, artigianato e una convivenza religiosa speciale",
    "story": "Biberach an der Riß è citata per la prima volta nel 1083 e nel Medioevo divenne una prospera città imperiale libera. La piazza del mercato, probabilmente nata nel XII secolo, è ancora circondata da importanti case borghesi; spicca Haus Kleeblatt, del 1363. L’antica ricchezza cittadina derivava anche dal commercio del barchent, un tessuto misto di lino e cotone, oltre che dalla tessitura e dalla concia. Il monumento più noto è la chiesa di San Martino, edificio gotico del XIV secolo il cui interno fu trasformato in stile barocco da Johannes Zick a metà del Settecento. Dal 1548 la chiesa è utilizzata insieme dalle comunità cattolica e protestante, testimonianza della parità confessionale dell’antica città imperiale. Nel quartiere Weberberg restano case a graticcio dell’antico rione dei tessitori. Biberach è inoltre la città natale dello scrittore Christoph Martin Wieland e oggi unisce il patrimonio storico a una vivace scena culturale.",
    "factLabel": "Lo sapevi?",
    "fact": "La chiesa di San Martino è utilizzata congiuntamente da cattolici e protestanti senza interruzioni dal 1548.",
    "imageAlt": "Piazza storica di Biberach con la chiesa di San Martino e case borghesi",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Baden-Württemberg",
    "country": "Duitsland",
    "title": "Biberach an der Riß – historische rijksstad met een bijzondere gedeelde kerk | Europe Explorer",
    "description": "Ontdek Biberach an der Riß: het historische marktplein, de sinds 1548 gedeelde Sint-Martinuskerk, vakwerkhuizen op de Weberberg en Wielands literaire erfgoed.",
    "kicker": "Baden-Württemberg · Opper-Zwaben",
    "lead": "Aan de rivier de Riß heeft Biberach een levendig historisch centrum behouden, met statige marktgebouwen, vakwerkstraatjes en een kerk die al eeuwen door katholieken en protestanten wordt gedeeld.",
    "support": "Verken het marktplein, de Sint-Martinuskerk, Weberberg en de oude stadstorens op de Europe Explorer-kaart.",
    "cta": "Ontdek Biberach op de kaart",
    "storyTitle": "Handel, ambachten en opmerkelijke religieuze verdraagzaamheid",
    "story": "Biberach an der Riß werd voor het eerst vermeld in 1083 en groeide in de middeleeuwen uit tot een welvarende vrije rijksstad. Het vermoedelijk in de twaalfde eeuw aangelegde marktplein wordt nog steeds omringd door fraaie burgerhuizen; Haus Kleeblatt uit 1363 springt eruit. De vroegere rijkdom kwam mede voort uit de handel in barchent, een linnen-katoenweefsel, en uit weverij en leerlooierij. Het bekendste monument is de Sint-Martinuskerk, een gotisch gebouw uit de veertiende eeuw waarvan Johannes Zick het interieur halverwege de achttiende eeuw in barokstijl vernieuwde. Sinds 1548 gebruiken katholieke en protestantse gemeenschappen de kerk gezamenlijk, een weerspiegeling van de religieuze gelijkwaardigheid in de voormalige rijksstad. In de wijk Weberberg staan nog vakwerkhuizen uit het oude weverskwartier. Biberach is bovendien de geboorteplaats van schrijver Christoph Martin Wieland en verbindt zijn historische erfgoed vandaag met een levendig cultureel leven.",
    "factLabel": "Wist je dat?",
    "fact": "De Sint-Martinuskerk wordt sinds 1548 onafgebroken gezamenlijk gebruikt door katholieke en protestantse gemeenschappen.",
    "imageAlt": "Historisch marktplein van Biberach met de Sint-Martinuskerk en burgerhuizen",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params?.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Ehingen (Donau)','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'Baden-Württemberg, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Ehingen (Donau)','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Ehingen (Donau)</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:36px}.hero h1{letter-spacing:-1.7px}.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.story{padding-top:42px}}@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}
</style></head><body><main class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✦</span><span>EUROPE EXPLORER<span class="brand-light">/ PLACES</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><p class="kicker">${esc(t.kicker)}</p><h1>${esc(t.title.match(/^(.+?)\s+[–—|:]\s+/)?.[1] || t.title)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${esc(t.imageAlt)}" width="1600" height="1200" fetchpriority="high"><figcaption class="photo-credit">Foto: <a href="${PHOTO.filePage}" rel="noopener noreferrer">Wikimedia Commons</a> · ${esc(PHOTO.author)} · <a href="${PHOTO.licenseUrl}" rel="noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story"><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></section>${discovery}<footer class="foot"><span>EUROPE EXPLORER · DESTINATION GUIDE</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)}</a></footer></main></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=3600'}})}
