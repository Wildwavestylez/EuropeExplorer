import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org',SLUG='/places/germany/neunkirchen',ID='de-neunkirchen'
const CENTER={lat:'49.346154',lon:'7.170620',zoom:'16'},LANGS=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Neunkirchen_%28Saar%29_Altes_H%C3%BCttenareal_Gebl%C3%A4sehalle.JPG?width=1800',filePage:'https://commons.wikimedia.org/wiki/File:Neunkirchen_(Saar)_Altes_H%C3%BCttenareal_Gebl%C3%A4sehalle.JPG',author:'atreyu',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/',width:4861,height:3456}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const T={
  "cs": {
    "locale": "cs_DE",
    "country": "Německo",
    "region": "Saarland",
    "title": "Neunkirchen – průmyslové dědictví, vysoké pece a nový život železáren | Europe Explorer",
    "description": "Objevte Neunkirchen v Saarlandu: areál AHA s vysokými pecemi, dmychárnou, vodárenskou věží a proměnou železáren v kulturní park.",
    "kicker": "Saarland · město, které proměnilo železo v kulturu",
    "lead": "Neunkirchen vyrostlo kolem železáren, které po staletí určovaly jeho rytmus. Dnes jejich vysoké pece, dmychárna a vodárenská věž tvoří neobvyklé centrum kultury, procházek a městského života.",
    "support": "Na mapě Europe Exploreru prozkoumáte historický areál AHA, jeho průmyslové památky i další místa v Neunkirchenu a okolí.",
    "cta": "Prozkoumat Neunkirchen na mapě",
    "storyTitle": "Když se průmyslové srdce města proměnilo v park",
    "story": "Neunkirchen leží na řece Blies v severovýchodní části Saarlandu. První písemná zmínka o sídle pochází z roku 1281, ale zásadní proměnu přineslo železářství: první železárna zde vznikla roku 1593. V následujících staletích se hutní výroba stala hlavním motorem města a s rodinou průmyslníků Stummů je spojena rozsáhlá etapa jeho růstu. Vysoké pece, dmychárna, vodárenská věž a další provozní stavby dodnes připomínají dobu, kdy kouř a hluk určovaly každodenní život. Poslední vysoká pec vyhasla v roce 1982. Namísto demolice se areál postupně proměnil v AHA – Altes Hüttenareal, přibližně čtyřicetihektarový prostor, kde se industriální architektura potkává se zelení, koncerty, divadlem i odpočinkem. Procházka mezi starými stroji a monumentálními konstrukcemi tak není jen výletem do minulosti: ukazuje, jak může průmyslové dědictví získat novou roli v současném městě.",
    "factLabel": "Věděli jste?",
    "fact": "Poslední vysoká pec Neunkirchenu vyhasla v roce 1982. Dnes je bývalý hutní areál AHA volně přístupným kulturním a rekreačním prostorem.",
    "alt": "Historická dmychárna v areálu bývalých železáren Altes Hüttenareal v Neunkirchenu",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "country": "Deutschland",
    "region": "Saarland",
    "title": "Neunkirchen – Industriekultur, Hochöfen und neues Leben im Hüttenareal | Europe Explorer",
    "description": "Entdecken Sie Neunkirchen im Saarland: das AHA mit Hochöfen, Gebläsehalle, Wasserturm und dem Wandel des ehemaligen Eisenwerks zum Kulturpark.",
    "kicker": "Saarland · eine Stadt, die Eisen in Kultur verwandelt hat",
    "lead": "Neunkirchen wurde von der Eisenindustrie geprägt, die über Jahrhunderte den Takt der Stadt bestimmte. Heute bilden Hochöfen, Gebläsehalle und Wasserturm ein ungewöhnliches Zentrum für Kultur, Spaziergänge und urbanes Leben.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte das historische AHA-Gelände, seine Industriedenkmäler und weitere Orte in Neunkirchen und Umgebung.",
    "cta": "Neunkirchen auf der Karte entdecken",
    "storyTitle": "Wie aus dem industriellen Herzen ein Park wurde",
    "story": "Neunkirchen liegt an der Blies im Nordosten des Saarlands. Die erste urkundliche Erwähnung des Ortes stammt aus dem Jahr 1281; den entscheidenden Wandel brachte jedoch die Eisenindustrie: 1593 entstand hier das erste Eisenwerk. In den folgenden Jahrhunderten wurde die Hütte zum Motor der Stadtentwicklung. Mit der Unternehmerfamilie Stumm ist eine lange Phase industriellen Wachstums verbunden. Hochöfen, Gebläsehalle, Wasserturm und weitere Betriebsbauten erinnern bis heute an eine Zeit, in der Rauch und Lärm den Alltag bestimmten. 1982 wurde der letzte Hochofen ausgeblasen. Statt das Gelände abzureißen, verwandelte man es Schritt für Schritt in das AHA – Altes Hüttenareal: rund vierzig Hektar, auf denen Industriekultur auf Grünflächen, Konzerte, Kleinkunst und Erholung trifft. Ein Spaziergang zwischen Maschinenresten und monumentalen Stahlkonstruktionen ist deshalb mehr als ein Blick zurück. Er zeigt, wie ein ehemaliges Werk eine neue Aufgabe im heutigen Stadtleben finden kann.",
    "factLabel": "Schon gewusst?",
    "fact": "Der letzte Hochofen in Neunkirchen wurde 1982 ausgeblasen. Heute ist das ehemalige Hüttengelände AHA ein frei zugänglicher Kultur- und Erholungsort.",
    "alt": "Historische Gebläsehalle auf dem ehemaligen Eisenwerksgelände Altes Hüttenareal in Neunkirchen",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_DE",
    "country": "Germany",
    "region": "Saarland",
    "title": "Neunkirchen – industrial heritage, blast furnaces and a new life for the steelworks | Europe Explorer",
    "description": "Explore Neunkirchen in Saarland: the AHA industrial site, blast furnaces, blower hall, water tower and the transformation of a former steelworks.",
    "kicker": "Saarland · a town that turned iron into culture",
    "lead": "Neunkirchen grew around an ironworks that shaped the town for centuries. Today, its blast furnaces, blower hall and water tower form an unusual setting for culture, walks and everyday city life.",
    "support": "Explore the AHA industrial heritage site, its landmark structures and other places in Neunkirchen and the surrounding area on the Europe Explorer map.",
    "cta": "Explore Neunkirchen on the map",
    "storyTitle": "When the industrial heart of town became a park",
    "story": "Neunkirchen lies on the Blies in the north-east of Saarland. The settlement was first recorded in 1281, but ironmaking brought its defining transformation: the first ironworks was established here in 1593. Over the following centuries, the works became the driving force of the town, with the industrial Stumm family closely linked to a long period of growth. Blast furnaces, the blower hall, water tower and other factory buildings still recall an era when smoke and noise shaped daily life. The last blast furnace was extinguished in 1982. Instead of demolishing the site, the town gradually turned it into the AHA – Altes Hüttenareal, a roughly 40-hectare landscape where industrial architecture meets lawns, concerts, theatre and places to relax. Walking among old machinery and monumental steel structures is therefore more than a journey into the past. It shows how industrial heritage can find a new purpose in a living modern town.",
    "factLabel": "Did you know?",
    "fact": "Neunkirchen’s last blast furnace was extinguished in 1982. The former works are now the freely accessible AHA cultural and recreation area.",
    "alt": "Historic blower hall at the former Altes Hüttenareal ironworks site in Neunkirchen",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_DE",
    "country": "Alemania",
    "region": "Saarland",
    "title": "Neunkirchen – patrimonio industrial, altos hornos y una nueva vida para la siderurgia | Europe Explorer",
    "description": "Descubre Neunkirchen en Saarland: el recinto AHA, sus altos hornos, la nave de soplantes, la torre de agua y la transformación de la antigua siderurgia.",
    "kicker": "Saarland · una ciudad que convirtió el hierro en cultura",
    "lead": "Neunkirchen creció alrededor de una industria siderúrgica que marcó la vida local durante siglos. Hoy, sus altos hornos, la nave de soplantes y la torre de agua forman un espacio singular de cultura, paseos y vida urbana.",
    "support": "Explora en el mapa de Europe Explorer el recinto industrial AHA, sus monumentos y otros lugares de Neunkirchen y sus alrededores.",
    "cta": "Explorar Neunkirchen en el mapa",
    "storyTitle": "Cuando el corazón industrial se convirtió en parque",
    "story": "Neunkirchen se encuentra junto al río Blies, en el noreste de Saarland. La primera mención escrita del asentamiento data de 1281, pero la siderurgia fue el motor de su transformación: la primera fábrica de hierro se fundó aquí en 1593. Durante los siglos siguientes, la industria metalúrgica impulsó el crecimiento de la ciudad y la familia empresarial Stumm quedó ligada a una larga etapa de expansión. Los altos hornos, la nave de soplantes, la torre de agua y otros edificios fabriles recuerdan una época en la que el humo y el ruido marcaban la vida cotidiana. El último alto horno se apagó en 1982. En lugar de demoler el recinto, se transformó poco a poco en el AHA – Altes Hüttenareal, unas cuarenta hectáreas donde la arquitectura industrial convive con zonas verdes, conciertos, teatro y espacios de descanso. Pasear entre máquinas antiguas y estructuras monumentales de acero es mucho más que mirar al pasado: muestra cómo el patrimonio industrial puede encontrar una nueva función dentro de una ciudad actual.",
    "factLabel": "¿Sabías que…?",
    "fact": "El último alto horno de Neunkirchen se apagó en 1982. Hoy, la antigua siderurgia es el espacio cultural y recreativo AHA, de acceso libre.",
    "alt": "Nave histórica de soplantes en el antiguo recinto siderúrgico Altes Hüttenareal de Neunkirchen",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_DE",
    "country": "Allemagne",
    "region": "Saarland",
    "title": "Neunkirchen – patrimoine industriel, hauts fourneaux et nouvelle vie des anciennes aciéries | Europe Explorer",
    "description": "Découvrez Neunkirchen dans le Saarland : le site AHA, ses hauts fourneaux, la halle des soufflantes, le château d’eau et la reconversion de l’ancienne usine.",
    "kicker": "Saarland · une ville qui a transformé le fer en culture",
    "lead": "Neunkirchen s’est développée autour d’une usine sidérurgique qui a rythmé la ville pendant des siècles. Aujourd’hui, ses hauts fourneaux, sa halle des soufflantes et son château d’eau composent un lieu singulier dédié à la culture, aux promenades et à la vie urbaine.",
    "support": "Explorez sur la carte Europe Explorer le site industriel AHA, ses monuments et d’autres lieux de Neunkirchen et de ses environs.",
    "cta": "Découvrir Neunkirchen sur la carte",
    "storyTitle": "Quand le cœur industriel est devenu un parc",
    "story": "Neunkirchen se situe sur la Blies, dans le nord-est du Saarland. La localité est mentionnée pour la première fois par écrit en 1281, mais la sidérurgie a profondément transformé son destin : la première usine de fer y fut fondée en 1593. Au cours des siècles suivants, les hauts fourneaux devinrent le moteur de la ville. La famille industrielle Stumm est associée à une longue période de croissance. Les hauts fourneaux, la halle des soufflantes, le château d’eau et les autres bâtiments rappellent une époque où fumée et bruit rythmaient la vie quotidienne. Le dernier haut fourneau s’est éteint en 1982. Plutôt que de démolir le site, la ville l’a peu à peu transformé en AHA – Altes Hüttenareal : environ quarante hectares où l’architecture industrielle côtoie les espaces verts, les concerts, le théâtre et les lieux de détente. Se promener parmi les anciennes machines et les structures métalliques monumentales, c’est donc plus qu’un voyage dans le passé. C’est découvrir comment un patrimoine industriel peut trouver une nouvelle place dans la ville contemporaine.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le dernier haut fourneau de Neunkirchen s’est éteint en 1982. L’ancien site sidérurgique est devenu l’espace culturel et de loisirs AHA, libre d’accès.",
    "alt": "Halle historique des soufflantes sur l’ancien site sidérurgique Altes Hüttenareal à Neunkirchen",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_DE",
    "country": "Germania",
    "region": "Saarland",
    "title": "Neunkirchen – patrimonio industriale, altiforni e una nuova vita per le acciaierie | Europe Explorer",
    "description": "Scopri Neunkirchen nel Saarland: il sito AHA, gli altiforni, la sala delle soffierie, la torre dell’acqua e la riconversione dell’antico impianto siderurgico.",
    "kicker": "Saarland · la città che ha trasformato il ferro in cultura",
    "lead": "Neunkirchen è cresciuta attorno a un impianto siderurgico che per secoli ha dettato il ritmo della città. Oggi altiforni, sala delle soffierie e torre dell’acqua formano uno scenario insolito dedicato alla cultura, alle passeggiate e alla vita urbana.",
    "support": "Esplora sulla mappa Europe Explorer il complesso industriale AHA, i suoi monumenti e altri luoghi di Neunkirchen e dintorni.",
    "cta": "Scopri Neunkirchen sulla mappa",
    "storyTitle": "Quando il cuore industriale è diventato un parco",
    "story": "Neunkirchen sorge lungo il fiume Blies, nel nord-est del Saarland. Il primo documento scritto che menziona l’insediamento risale al 1281, ma fu la siderurgia a cambiarne il volto: la prima ferriera venne fondata qui nel 1593. Nei secoli successivi l’impianto divenne il motore della città e la famiglia industriale Stumm fu legata a una lunga fase di espansione. Altiforni, sala delle soffierie, torre dell’acqua e altri edifici produttivi ricordano un’epoca in cui fumo e rumore scandivano la vita quotidiana. L’ultimo altoforno fu spento nel 1982. Invece di demolire l’area, la città la trasformò gradualmente nell’AHA – Altes Hüttenareal: circa quaranta ettari in cui l’architettura industriale incontra prati, concerti, teatro e spazi di relax. Camminare tra vecchi macchinari e imponenti strutture d’acciaio è quindi molto più che guardare al passato. È un esempio di come il patrimonio industriale possa trovare una nuova funzione nella città contemporanea.",
    "factLabel": "Lo sapevi?",
    "fact": "L’ultimo altoforno di Neunkirchen si spense nel 1982. Oggi l’ex complesso siderurgico è l’area culturale e ricreativa AHA, liberamente accessibile.",
    "alt": "Storica sala delle soffierie nell’ex area siderurgica Altes Hüttenareal a Neunkirchen",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_DE",
    "country": "Duitsland",
    "region": "Saarland",
    "title": "Neunkirchen – industrieel erfgoed, hoogovens en een nieuw leven voor de staalfabriek | Europe Explorer",
    "description": "Ontdek Neunkirchen in Saarland: het AHA-terrein met hoogovens, blaasgebouw, watertoren en de transformatie van de voormalige ijzerfabriek.",
    "kicker": "Saarland · een stad die ijzer in cultuur veranderde",
    "lead": "Neunkirchen groeide rond een ijzerfabriek die eeuwenlang het ritme van de stad bepaalde. Tegenwoordig vormen de hoogovens, het blaasgebouw en de watertoren een bijzondere plek voor cultuur, wandelingen en stedelijk leven.",
    "support": "Verken op de Europe Explorer-kaart het industriële AHA-terrein, de monumentale gebouwen en andere plekken in Neunkirchen en omgeving.",
    "cta": "Neunkirchen op de kaart ontdekken",
    "storyTitle": "Toen het industriële hart een park werd",
    "story": "Neunkirchen ligt aan de Blies in het noordoosten van Saarland. De plaats wordt voor het eerst schriftelijk genoemd in 1281, maar de ijzerindustrie veranderde haar toekomst: in 1593 werd hier de eerste ijzerfabriek gesticht. In de eeuwen daarna werd de hoogovenindustrie de motor van de stad. De industriële familie Stumm is verbonden met een lange periode van groei. Hoogovens, het blaasgebouw, de watertoren en andere fabrieksgebouwen herinneren aan een tijd waarin rook en lawaai het dagelijks leven bepaalden. In 1982 werd de laatste hoogoven stilgelegd. In plaats van het terrein te slopen, veranderde de stad het geleidelijk in AHA – Altes Hüttenareal: ongeveer veertig hectare waar industriële architectuur samengaat met groen, concerten, theater en plekken om uit te rusten. Een wandeling tussen oude machines en monumentale staalconstructies is daarom meer dan een blik op het verleden. Ze laat zien hoe industrieel erfgoed een nieuwe functie kan krijgen in een levende hedendaagse stad.",
    "factLabel": "Wist je dat?",
    "fact": "De laatste hoogoven van Neunkirchen werd in 1982 stilgelegd. Het voormalige fabrieksterrein is nu het vrij toegankelijke cultuur- en recreatiegebied AHA.",
    "alt": "Historisch blaasgebouw op het voormalige ijzerfabrieksterrein Altes Hüttenareal in Neunkirchen",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequestGet({params}){const lang=LANGS.includes(params.lang)?params.lang:'en',t=T[lang],canonical=SITE+'/'+lang+SLUG;const alternates=LANGS.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join(''),languageLinks=LANGS.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Neunkirchen','url':canonical,'description':t.description,'containedInPlace':{'@type':'AdministrativeArea','name':'Saarland'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+'/places/germany'},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+'/places/germany/saarland'},{'@type':'ListItem','position':3,'name':'Neunkirchen','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+'/places/germany">'+esc(t.country)+'</a> · <a href="/'+lang+'/places/germany/saarland">'+esc(t.region)+'</a> · <span aria-current="page">Neunkirchen</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border-radius:4px;border:1px solid #33495b}.credit{margin:10px 0 0;color:#9aabb7;font-size:11px;line-height:1.6}.credit a{color:#d4a36f}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Neunkirchen</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="/?view=map&country=DE&lang=${lang}&lat=${CENTER.lat}&lon=${CENTER.lon}&zoom=${CENTER.zoom}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><div class="hero-photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${esc(t.alt)}" width="${PHOTO.width}" height="${PHOTO.height}" loading="eager" decoding="async"><p class="credit">Photo: <a href="${PHOTO.filePage}" rel="noopener noreferrer">Dguendel / Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="noopener noreferrer">CC BY 3.0</a></p></div></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/germany">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
