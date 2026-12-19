import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/switzerland/verenaschlucht-einsiedelei-st-verena'
const DESTINATION_ID='ch-verenaschlucht-einsiedelei-st-verena'
const CENTER={lat:'47.22435',lon:'7.533997',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY_PATH='/places/switzerland'
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/20170811_Weissenstein-100.jpg?width=1600',filePage:'https://commons.wikimedia.org/wiki/File:20170811_Weissenstein-100.jpg',author:'chrisaliv',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/',width:4592,height:3448}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
const LANGS={
  "cs": {
    "locale": "cs_CH",
    "country": "Švýcarsko",
    "title": "Verenaschlucht a Einsiedelei St. Verena – tichá soutěska a poustevna u Solothurnu | Europe Explorer",
    "description": "Objevte Verenaschlucht, lesní vápencovou soutěsku u Solothurnu s kaplemi, grottami a dodnes obývanou poustevnou sv. Vereny.",
    "kicker": "Tichá cesta pod skalami k místu rozjímání",
    "lead": "Na okraji Solothurnu se Verenabach zařezává do lesnaté vápencové soutěsky. Cesta podél vody končí u poustevny St. Verena, kde kaple, groty a malý eremitský dům vytvářejí pozoruhodné spojení přírody a duchovní historie.",
    "support": "Prozkoumejte soutěsku, kaple a okolní historická místa na mapě Europe Exploreru.",
    "cta": "Prozkoumat Verenaschlucht na mapě",
    "storyTitle": "Soutěska, která vede z města do ticha",
    "factLabel": "Věděli jste?",
    "fact": "Poustevna je písemně doložena nejpozději od roku 1442; kaple sv. Vereny získala dnešní podobu v letech 1631–1633.",
    "imageAlt": "Kaple sv. Martina a poustevna St. Verena v lesnaté Verenaschlucht u Solothurnu",
    "back": "Zpět na Švýcarsko",
    "story": "Jen kousek severně od Solothurnu se městská krajina promění v úzkou, zelenou soutěsku. Cesta sleduje Verenabach, míjí skalní stěny, malé mostky a pamětní kameny a postupně přivádí návštěvníka do prostoru, kde se zdá ruch města vzdálený. Na konci rokle se pod vápencovým převisem rozkládá poustevna St. Verena: kaple zasazená do skály, Martinskapelle stojící napříč potokem, skromný dům poustevníka a několik grott. Místní tradice spojuje jméno místa se svatou Verenou, která měla podle legendy žít v jeskyni. Poustevna je v pramenech připomínána od 15. století a její péči po staletí zajišťovali poustevníci i městská komunita. Kaple sv. Vereny dostala svou dnešní podobu v první polovině 17. století; okolí se později proměnilo v romantickou kulturní krajinu. Dnes je soutěska chráněným územím, které vybízí k pomalé procházce, ohleduplnosti a tichému pozorování."
  },
  "de": {
    "locale": "de_CH",
    "country": "Schweiz",
    "title": "Verenaschlucht und Einsiedelei St. Verena – stille Felsenschlucht bei Solothurn | Europe Explorer",
    "description": "Entdecken Sie die Verenaschlucht bei Solothurn mit Bachweg, Felskapellen, Grotten und der bis heute bewohnten Einsiedelei St. Verena.",
    "kicker": "Ein stiller Pfad unter Felsen zu einem Ort der Einkehr",
    "lead": "Am Rand von Solothurn schneidet der Verenabach eine bewaldete Kalksteinschlucht. Der Weg am Wasser führt zur Einsiedelei St. Verena, wo Kapellen, Grotten und das kleine Eremitenhaus Natur und spirituelle Geschichte verbinden.",
    "support": "Entdecken Sie Schlucht, Kapellen und historische Orte in der Umgebung auf der Europe-Explorer-Karte.",
    "cta": "Verenaschlucht auf der Karte entdecken",
    "storyTitle": "Ein Weg aus der Stadt in die Stille",
    "factLabel": "Schon gewusst?",
    "fact": "Die Einsiedelei ist spätestens seit 1442 schriftlich belegt; die Verenakapelle erhielt ihre heutige Form 1631–1633.",
    "imageAlt": "Martinskapelle und Einsiedelei St. Verena in der bewaldeten Verenaschlucht bei Solothurn",
    "back": "Zurück zur Schweiz",
    "story": "Nur wenig nördlich von Solothurn verwandelt sich die städtische Landschaft in eine schmale, grüne Schlucht. Der Weg folgt dem Verenabach, führt an Felswänden, kleinen Brücken und Gedenksteinen vorbei und bringt Besucher allmählich an einen Ort, an dem der Lärm der Stadt weit entfernt scheint. Am Ende der Schlucht liegt unter einem Kalksteinüberhang die Einsiedelei St. Verena: eine in den Fels gebaute Kapelle, die quer zum Bach stehende Martinskapelle, das bescheidene Haus des Einsiedlers und mehrere Grotten. Die örtliche Überlieferung verbindet den Namen mit der heiligen Verena, die der Legende nach in einer Höhle gelebt haben soll. Die Einsiedelei ist seit dem 15. Jahrhundert belegt und wurde über lange Zeit von Eremiten und der Solothurner Gemeinschaft betreut. Die Verenakapelle erhielt in der ersten Hälfte des 17. Jahrhunderts ihre heutige Gestalt; später entwickelte sich die Umgebung zu einer romantischen Kulturlandschaft. Heute steht die Schlucht unter Naturschutz und lädt zu einem langsamen Spaziergang, Rücksichtnahme und stiller Betrachtung ein."
  },
  "en": {
    "locale": "en_CH",
    "country": "Switzerland",
    "title": "Verena Gorge and St. Verena Hermitage – a quiet woodland ravine near Solothurn | Europe Explorer",
    "description": "Explore Verena Gorge near Solothurn: a woodland limestone ravine with chapels, grottoes and the historic, still-inhabited St. Verena hermitage.",
    "kicker": "A quiet trail beneath limestone cliffs to a place of reflection",
    "lead": "On the edge of Solothurn, the Verenabach cuts through a wooded limestone gorge. Its waterside path ends at St. Verena Hermitage, where chapels, grottoes and a modest hermit’s house unite nature with centuries of spiritual history.",
    "support": "Explore the gorge, chapels and nearby historic places on the Europe Explorer map.",
    "cta": "Explore Verena Gorge on the map",
    "storyTitle": "A path from the city into silence",
    "factLabel": "Did you know?",
    "fact": "The hermitage is documented in writing by 1442 at the latest; St. Verena Chapel took its present form in 1631–1633.",
    "imageAlt": "St. Martin Chapel and St. Verena Hermitage in the wooded Verena Gorge near Solothurn",
    "back": "Back to Switzerland",
    "story": "Just north of Solothurn, the urban landscape gives way to a narrow, green ravine. The path follows the Verenabach past limestone walls, small bridges and memorial stones, gradually leading visitors to a place where the city seems far away. At the end of the gorge, beneath an overhanging rock, stands St. Verena Hermitage: a chapel partly built into the cliff, St. Martin’s Chapel crossing the stream, the modest hermit’s dwelling and several grottoes. Local tradition links the name to Saint Verena, who is said in legend to have lived in a cave here. Written records mention the hermitage from the fifteenth century, and its care has long involved hermits and the civic community of Solothurn. St. Verena Chapel received its present shape in the first half of the seventeenth century; later, the surrounding landscape was developed into a Romantic cultural garden. Today the gorge is a protected nature area, inviting a slow walk, respectful behaviour and quiet observation. The short route offers a rare contrast to the nearby city: water, rock, woodland and living spiritual tradition share one small valley."
  },
  "es": {
    "locale": "es_CH",
    "country": "Suiza",
    "title": "Garganta de Verena y ermita de Santa Verena – un rincón de silencio cerca de Soleura | Europe Explorer",
    "description": "Descubre la garganta de Verena junto a Soleura: un desfiladero boscoso con capillas, grutas y la histórica ermita de Santa Verena, aún habitada.",
    "kicker": "Un sendero silencioso entre rocas hacia un lugar de recogimiento",
    "lead": "En las afueras de Soleura, el arroyo Verenabach atraviesa una garganta de caliza cubierta de bosque. El camino junto al agua termina en la ermita de Santa Verena, donde capillas, grutas y una pequeña casa de ermitaño reúnen naturaleza e historia espiritual.",
    "support": "Explora la garganta, las capillas y los lugares históricos cercanos en el mapa de Europe Explorer.",
    "cta": "Explorar la garganta de Verena en el mapa",
    "storyTitle": "Un camino que deja la ciudad y encuentra el silencio",
    "factLabel": "¿Sabías que…?",
    "fact": "La ermita aparece documentada por escrito desde 1442 como mínimo; la capilla de Santa Verena adquirió su forma actual entre 1631 y 1633.",
    "imageAlt": "Capilla de San Martín y ermita de Santa Verena en la garganta boscosa cerca de Soleura",
    "back": "Volver a Suiza",
    "story": "Al norte de Soleura, el paisaje urbano se transforma en un estrecho valle verde. El sendero sigue el Verenabach entre paredes de caliza, pequeños puentes y piedras conmemorativas, y conduce poco a poco a un lugar donde el ruido de la ciudad parece lejano. Al final de la garganta, bajo un saliente rocoso, se encuentra la ermita de Santa Verena: una capilla parcialmente excavada en la roca, la capilla de San Martín que se alza transversal al arroyo, la sencilla vivienda del ermitaño y varias grutas. La tradición local relaciona el nombre con santa Verena, que según la leyenda vivió aquí en una cueva. Los documentos mencionan la ermita desde el siglo XV y durante siglos su cuidado ha estado ligado a eremitas y a la comunidad de Soleura. La capilla de Santa Verena adquirió su forma actual en la primera mitad del siglo XVII; más tarde, el entorno se convirtió en un jardín paisajístico romántico. Hoy la garganta es un espacio natural protegido que invita a caminar despacio, respetar el lugar y observar en silencio. En este pequeño valle conviven agua, roca, bosque y una tradición espiritual viva."
  },
  "fr": {
    "locale": "fr_CH",
    "country": "Suisse",
    "title": "Gorge de Verena et ermitage Sainte-Verena – un vallon paisible près de Soleure | Europe Explorer",
    "description": "Découvrez la gorge de Verena près de Soleure, un ravin boisé avec chapelles, grottes et l’ermitage historique de Sainte-Verena, toujours habité.",
    "kicker": "Un sentier paisible sous les falaises, vers un lieu de recueillement",
    "lead": "Aux abords de Soleure, le Verenabach traverse une gorge calcaire boisée. Le chemin qui longe l’eau mène à l’ermitage Sainte-Verena, où chapelles, grottes et petite maison d’ermite réunissent nature et histoire spirituelle.",
    "support": "Explorez la gorge, les chapelles et les sites historiques voisins sur la carte Europe Explorer.",
    "cta": "Découvrir la gorge de Verena sur la carte",
    "storyTitle": "Un chemin qui quitte la ville pour rejoindre le silence",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’ermitage est attesté par écrit au plus tard en 1442 ; la chapelle Sainte-Verena prit sa forme actuelle entre 1631 et 1633.",
    "imageAlt": "Chapelle Saint-Martin et ermitage Sainte-Verena dans la gorge boisée près de Soleure",
    "back": "Retour en Suisse",
    "story": "Au nord de Soleure, le paysage urbain laisse place à un vallon étroit et verdoyant. Le sentier suit le Verenabach, passe près de parois calcaires, de petits ponts et de pierres commémoratives, puis conduit progressivement vers un endroit où le bruit de la ville semble lointain. Au fond de la gorge, sous un surplomb rocheux, se trouve l’ermitage Sainte-Verena : une chapelle en partie creusée dans la roche, la chapelle Saint-Martin dressée en travers du ruisseau, la modeste maison de l’ermite et plusieurs grottes. La tradition locale associe le nom à sainte Verena, qui aurait vécu ici dans une caverne selon la légende. Les documents mentionnent l’ermitage dès le XVe siècle ; son entretien a longtemps reposé sur des ermites et la communauté de Soleure. La chapelle Sainte-Verena a reçu sa forme actuelle dans la première moitié du XVIIe siècle, avant que le paysage ne devienne un jardin romantique. Aujourd’hui protégée, la gorge invite à marcher lentement, à respecter les lieux et à observer en silence. Ce petit vallon réunit eau, roche, forêt et tradition spirituelle vivante."
  },
  "it": {
    "locale": "it_CH",
    "country": "Svizzera",
    "title": "Gola di Verena ed eremo di Santa Verena – un luogo silenzioso vicino a Soletta | Europe Explorer",
    "description": "Scopri la gola di Verena presso Soletta: un canyon boscoso con cappelle, grotte e l’antico eremo di Santa Verena, ancora abitato.",
    "kicker": "Un sentiero silenzioso sotto le rocce, verso un luogo di raccoglimento",
    "lead": "Ai margini di Soletta, il Verenabach attraversa una gola calcarea ricoperta di boschi. Il sentiero lungo l’acqua conduce all’eremo di Santa Verena, dove cappelle, grotte e una piccola casa dell’eremita uniscono natura e storia spirituale.",
    "support": "Esplora la gola, le cappelle e i luoghi storici vicini sulla mappa Europe Explorer.",
    "cta": "Esplora la gola di Verena sulla mappa",
    "storyTitle": "Un cammino dalla città verso il silenzio",
    "factLabel": "Lo sapevi?",
    "fact": "L’eremo è documentato per iscritto almeno dal 1442; la cappella di Santa Verena assunse la forma attuale tra il 1631 e il 1633.",
    "imageAlt": "Cappella di San Martino ed eremo di Santa Verena nella gola boscosa vicino a Soletta",
    "back": "Torna in Svizzera",
    "story": "A nord di Soletta, il paesaggio urbano lascia spazio a una valletta stretta e verde. Il sentiero segue il Verenabach tra pareti calcaree, piccoli ponti e pietre commemorative, accompagnando lentamente verso un luogo in cui il rumore della città sembra lontano. Alla fine della gola, sotto una sporgenza rocciosa, si trova l’eremo di Santa Verena: una cappella in parte ricavata nella roccia, la cappella di San Martino disposta trasversalmente al torrente, la semplice casa dell’eremita e diverse grotte. La tradizione locale collega il nome a santa Verena, che secondo la leggenda avrebbe vissuto qui in una caverna. I documenti citano l’eremo dal XV secolo e la sua cura è stata affidata per lungo tempo a eremiti e alla comunità di Soletta. La cappella di Santa Verena assunse la forma attuale nella prima metà del Seicento; in seguito l’area divenne un romantico giardino paesaggistico. Oggi la gola è una zona naturale protetta che invita a camminare con calma, rispettare il luogo e osservare in silenzio. In questo piccolo spazio convivono acqua, roccia, bosco e una tradizione spirituale ancora viva."
  },
  "nl": {
    "locale": "nl_CH",
    "country": "Zwitserland",
    "title": "Verenakloof en kluizenarij St. Verena – een stille boskloof bij Solothurn | Europe Explorer",
    "description": "Ontdek de Verenakloof bij Solothurn: een beboste kalkstenen kloof met kapellen, grotten en de historische, nog bewoonde kluizenarij St. Verena.",
    "kicker": "Een stil pad onder rotsen naar een plek van bezinning",
    "lead": "Aan de rand van Solothurn snijdt de Verenabach door een beboste kalksteenkloof. Het pad langs het water eindigt bij de kluizenarij St. Verena, waar kapellen, grotten en een bescheiden kluizenaarswoning natuur en spirituele geschiedenis samenbrengen.",
    "support": "Ontdek de kloof, kapellen en historische plekken in de omgeving op de Europe Explorer-kaart.",
    "cta": "Ontdek de Verenakloof op de kaart",
    "storyTitle": "Een pad dat de stad achterlaat en stilte vindt",
    "factLabel": "Wist je dat?",
    "fact": "De kluizenarij is uiterlijk sinds 1442 schriftelijk bekend; de Verena-kapel kreeg haar huidige vorm tussen 1631 en 1633.",
    "imageAlt": "Martinuskapel en kluizenarij St. Verena in de beboste kloof bij Solothurn",
    "back": "Terug naar Zwitserland",
    "story": "Net ten noorden van Solothurn verandert het stedelijke landschap in een smalle, groene kloof. Het pad volgt de Verenabach langs kalkstenen wanden, kleine bruggen en gedenkstenen en voert langzaam naar een plek waar het stadsgeluid ver weg lijkt. Aan het einde van de kloof, onder een overhangende rots, ligt de kluizenarij St. Verena: een kapel die deels in de rots is gebouwd, de Martinuskapel dwars op de beek, het eenvoudige huis van de kluizenaar en verschillende grotten. De plaatselijke traditie verbindt de naam met Sint Verena, die volgens de legende hier in een grot zou hebben gewoond. Schriftelijke bronnen noemen de kluizenarij vanaf de vijftiende eeuw; het beheer lag lange tijd bij kluizenaars en de burgergemeenschap van Solothurn. De Verena-kapel kreeg in de eerste helft van de zeventiende eeuw haar huidige vorm, waarna het landschap zich ontwikkelde tot een romantische cultuurtuin. Tegenwoordig is de kloof beschermd natuurgebied en nodigt zij uit tot rustig wandelen, respectvol gedrag en stille aandacht. In dit kleine dal komen water, rots, bos en een levende spirituele traditie samen."
  }
}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'CH',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){const lang=String(params.lang||'').toLowerCase();if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}});const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG,alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n'),languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join(''),breadcrumb='<nav aria-label="Breadcrumb" class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+escapeHtml(t.country)+'</a><span aria-hidden="true">›</span><span aria-current="page">Verenaschlucht & Einsiedelei St. Verena</span></nav>',jsonLd=[{'@context':'https://schema.org','@type':'TouristAttraction',name:'Verenaschlucht & Einsiedelei St. Verena',containedInPlace:{'@type':'AdministrativeArea',name:'Canton of Verenaschlucht & Einsiedelei St. Verena'},description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:47.22435,longitude:7.533997}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:'Verenaschlucht & Einsiedelei St. Verena',item:canonical}]}],discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID),html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script><style>@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap;margin-bottom:26px}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding:35px 22px}.hero h1{letter-spacing:-1.7px}.cta{width:100%}.story{padding:35px 22px}}@media(max-width:540px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero h1{font-size:42px}}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER <span style="font-weight:500;color:#9aabb7">/ DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><p class="kicker">${escapeHtml(t.kicker)}</p><h1>Verenaschlucht & Einsiedelei St. Verena</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${escapeHtml(t.imageAlt)}" width="${PHOTO.width}" height="${PHOTO.height}" fetchpriority="high"><figcaption class="photo-credit">Photo: <a href="${PHOTO.filePage}" rel="noopener noreferrer">${PHOTO.author} / Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section><section class="story"><h2>${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · DISCOVER</span><a href="/${lang}${COUNTRY_PATH}">${escapeHtml(t.back)}</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
