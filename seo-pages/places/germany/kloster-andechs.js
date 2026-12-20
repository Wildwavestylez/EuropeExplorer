import { localLandmarkDiscoveryHtml } from '../../_lib/local-cluster-discovery.js'

const SITE='https://europe-explorer.org', SLUG='/places/germany/kloster-andechs', ID='de-kloster-andechs';
const CENTER={lat:47.97433,lon:11.18253,zoom:16}, LANGS=['cs','de','en','es','fr','it','nl'], COUNTRY_PATH='/places/germany', PARENT_PATH='/places/germany/munich';
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Kloster_Andechs_Ammersee.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Kloster_Andechs_Ammersee.jpg","author":"Sebastian Grünwald","license":"CC BY 3.0","licenseUrl":"https://creativecommons.org/licenses/by/3.0/","width":1600,"height":899};
const T={
  "cs": {
    "locale": "cs_DE",
    "country": "Německo",
    "parent": "Mnichov",
    "title": "Kloster Andechs – bavorský poutní klášter na Svaté hoře | Europe Explorer",
    "description": "Objevte Kloster Andechs nad Ammersee: nejstarší bavorskou poutní tradici, barokní kostel s cibulovou kopulí a benediktinský klášter.",
    "kicker": "Horní Bavorsko · poutní místo a benediktinské dědictví",
    "lead": "Na Svaté hoře nad Ammersee se zvedá Kloster Andechs, místo staleté poutní tradice, barokní architektury a benediktinské pohostinnosti. Charakteristická cibulová kopule kostela je viditelná už z dálky.",
    "support": "Prozkoumejte klášterní areál, poutní kostel a okolí Ammersee na mapě Europe Exploreru.",
    "cta": "Objevit Kloster Andechs na mapě",
    "storyTitle": "Svatá hora, kam míří poutníci už téměř devět století",
    "factLabel": "Věděli jste?",
    "fact": "Poutní tradice v Andechs je doložena od 12. století; benediktini zde žijí od roku 1455.",
    "alt": "Kloster Andechs a jeho barokní kostel na Svaté hoře nad Ammersee",
    "back": "Zpět na průvodce Mnichovem",
    "story": "Andechs bývalo sídlem hrabat z rodu Andechs a jeho poutní příběh se opírá o relikvie, které podle tradice přinesl hrabě Rasso z cesty do Svaté země. Poutě jsou doloženy už ve 12. století a roku 1128 hrabě Berthold II. nařídil poddaným každoroční uctívání zdejší relikviářové sbírky. Hrad Andechs byl roku 1246 zničen, s výjimkou kaple; příběh místa pokračoval i po ztrátě relikvií, které měly být znovu nalezeny v roce 1388. Benediktini přišli z Tegernsee roku 1455 a postupně proměnili Svatou horu v živé duchovní a kulturní centrum. Poutní kostel zasvěcený svatému Mikuláši a svaté Alžbětě stojí na vrcholu nad 700 metrů nad mořem a jeho cibulová kopule tvoří výraznou siluetu krajiny. Klášter dodnes propojuje modlitbu, barokní dědictví, pohostinnost a vlastní pivovarskou tradici, která pomáhá financovat jeho činnost i sociální projekty."
  },
  "de": {
    "locale": "de_DE",
    "country": "Deutschland",
    "parent": "München",
    "title": "Kloster Andechs – Bayerischer Wallfahrtsort auf dem Heiligen Berg | Europe Explorer",
    "description": "Entdecken Sie Kloster Andechs über dem Ammersee: Bayerns älteste Wallfahrt, die barocke Kirche mit Zwiebelturm und benediktinische Gastfreundschaft.",
    "kicker": "Oberbayern · Wallfahrt und benediktinisches Erbe",
    "lead": "Auf dem Heiligen Berg über dem Ammersee liegt Kloster Andechs – ein Ort jahrhundertealter Wallfahrt, barocker Architektur und benediktinischer Gastfreundschaft. Der charakteristische Zwiebelturm der Kirche ist weithin sichtbar.",
    "support": "Entdecken Sie Klosteranlage, Wallfahrtskirche und die Umgebung des Ammersees auf der Europe-Explorer-Karte.",
    "cta": "Kloster Andechs auf der Karte entdecken",
    "storyTitle": "Der Heilige Berg als Ziel einer fast neunhundertjährigen Wallfahrt",
    "factLabel": "Schon gewusst?",
    "fact": "Die Wallfahrt nach Andechs ist seit dem 12. Jahrhundert belegt; Benediktiner leben hier seit 1455.",
    "alt": "Kloster Andechs mit seiner barocken Wallfahrtskirche auf dem Heiligen Berg über dem Ammersee",
    "back": "Zurück zum München-Reiseführer",
    "story": "Andechs war einst Sitz der Grafen von Andechs. Die Wallfahrtstradition verbindet sich mit Reliquien, die Graf Rasso der Überlieferung nach von einer Reise ins Heilige Land mitgebracht haben soll. Pilger sind seit dem 12. Jahrhundert bezeugt; 1128 verpflichtete Graf Berthold II. seine Untertanen, die Reliquiensammlung jährlich zu verehren. Die Burg Andechs wurde 1246 bis auf die Kapelle zerstört. Die Geschichte des Ortes ging weiter, auch nachdem die Reliquien als verloren galten und 1388 angeblich wiederentdeckt wurden. Benediktiner aus Tegernsee kamen 1455 und machten den Heiligen Berg nach und nach zu einem lebendigen geistlichen und kulturellen Zentrum. Die Wallfahrtskirche auf mehr als 700 Metern Höhe ist dem heiligen Nikolaus und der heiligen Elisabeth geweiht; ihr weithin sichtbarer Zwiebelturm prägt die Landschaft. Bis heute verbindet das Kloster Gebet, barockes Erbe, Gastfreundschaft und eine eigene Brautradition. Die Klosterbrauerei trägt zugleich zur Finanzierung der klösterlichen Arbeit und sozialer Initiativen bei."
  },
  "en": {
    "locale": "en_DE",
    "country": "Germany",
    "parent": "Munich",
    "title": "Kloster Andechs – Bavaria’s historic pilgrimage monastery on the Holy Mountain | Europe Explorer",
    "description": "Explore Kloster Andechs above Lake Ammersee: Bavaria’s oldest pilgrimage tradition, a Baroque church with an onion dome and Benedictine hospitality.",
    "kicker": "Upper Bavaria · pilgrimage and Benedictine heritage",
    "lead": "On the Holy Mountain above Lake Ammersee stands Kloster Andechs, a place of centuries-old pilgrimage, Baroque architecture and Benedictine hospitality. Its church’s distinctive onion dome can be seen from far away.",
    "support": "Explore the monastery grounds, pilgrimage church and Lake Ammersee surroundings on the Europe Explorer map.",
    "cta": "Explore Kloster Andechs on the map",
    "storyTitle": "A Holy Mountain welcoming pilgrims for nearly nine centuries",
    "factLabel": "Did you know?",
    "fact": "Pilgrimage to Andechs is documented from the 12th century; Benedictines have lived here since 1455.",
    "alt": "Kloster Andechs and its Baroque pilgrimage church on the Holy Mountain above Lake Ammersee",
    "back": "Back to the Munich guide",
    "story": "Andechs was once the seat of the Counts of Andechs, and its pilgrimage story centres on relics that Count Rasso was said to have brought back from a journey to the Holy Land. Pilgrims are documented here from the 12th century, and in 1128 Count Berthold II required his subjects to honour the local relic collection each year. Andechs Castle was razed in 1246 except for its chapel. The story of the sacred site continued after the relics were believed lost and supposedly rediscovered in 1388. Benedictines from Tegernsee arrived in 1455 and gradually shaped the Holy Mountain into a living spiritual and cultural centre. The pilgrimage church, dedicated to Saint Nicholas and Saint Elisabeth, stands more than 700 metres above sea level; its prominent onion dome forms a familiar landmark across the surrounding countryside. The monastery still brings together prayer, Baroque heritage, hospitality and its own brewing tradition. The brewery is not merely a visitor attraction: it also helps support the monks’ work and social projects, preserving a distinctive connection between the monastery’s daily life and the long history of welcoming pilgrims."
  },
  "es": {
    "locale": "es_DE",
    "country": "Alemania",
    "parent": "Múnich",
    "title": "Kloster Andechs – monasterio de peregrinación bávaro en la Montaña Santa | Europe Explorer",
    "description": "Descubre Kloster Andechs sobre el lago Ammersee: la peregrinación más antigua de Baviera, una iglesia barroca con cúpula bulbosa y tradición benedictina.",
    "kicker": "Alta Baviera · peregrinación y herencia benedictina",
    "lead": "En la Montaña Santa, sobre el lago Ammersee, se alza Kloster Andechs, lugar de peregrinación secular, arquitectura barroca y hospitalidad benedictina. La característica cúpula bulbosa de su iglesia se ve desde lejos.",
    "support": "Explora el recinto monástico, la iglesia de peregrinación y los alrededores del Ammersee en el mapa de Europe Explorer.",
    "cta": "Explorar Kloster Andechs en el mapa",
    "storyTitle": "La Montaña Santa, destino de peregrinos desde hace casi nueve siglos",
    "factLabel": "¿Sabías que…?",
    "fact": "La peregrinación a Andechs está documentada desde el siglo XII; los benedictinos viven aquí desde 1455.",
    "alt": "Kloster Andechs y su iglesia barroca de peregrinación en la Montaña Santa sobre el lago Ammersee",
    "back": "Volver a la guía de Múnich",
    "story": "Andechs fue antiguamente la sede de los condes de la casa de Andechs. La tradición de peregrinación se relaciona con reliquias que, según la leyenda, el conde Rasso trajo de un viaje a Tierra Santa. La presencia de peregrinos está documentada desde el siglo XII y, en 1128, el conde Berthold II ordenó a sus súbditos venerar cada año la colección de reliquias. El castillo de Andechs fue destruido en 1246, salvo la capilla; la historia del lugar continuó incluso después de que las reliquias se dieran por perdidas y supuestamente fueran redescubiertas en 1388. Los benedictinos llegaron desde Tegernsee en 1455 y transformaron poco a poco la Montaña Santa en un centro espiritual y cultural vivo. La iglesia de peregrinación, dedicada a san Nicolás y santa Isabel, se encuentra a más de 700 metros de altitud; su cúpula bulbosa destaca en el paisaje. Hoy el monasterio sigue uniendo oración, patrimonio barroco, hospitalidad y una tradición cervecera propia. La cervecería no es solo una visita popular: también contribuye a sostener la vida monástica y proyectos sociales, manteniendo el vínculo entre el trabajo cotidiano de los monjes y la antigua acogida a los peregrinos."
  },
  "fr": {
    "locale": "fr_DE",
    "country": "Allemagne",
    "parent": "Munich",
    "title": "Kloster Andechs – monastère de pèlerinage bavarois sur la Montagne sacrée | Europe Explorer",
    "description": "Découvrez Kloster Andechs au-dessus du lac Ammersee : le plus ancien pèlerinage de Bavière, une église baroque au dôme bulbeux et l’hospitalité bénédictine.",
    "kicker": "Haute-Bavière · pèlerinage et héritage bénédictin",
    "lead": "Sur la Montagne sacrée, au-dessus du lac Ammersee, Kloster Andechs réunit une tradition de pèlerinage séculaire, une architecture baroque et l’hospitalité bénédictine. Le dôme bulbeux de son église se voit de loin.",
    "support": "Explorez le monastère, l’église de pèlerinage et les environs de l’Ammersee sur la carte Europe Explorer.",
    "cta": "Explorer Kloster Andechs sur la carte",
    "storyTitle": "La Montagne sacrée accueille les pèlerins depuis près de neuf siècles",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le pèlerinage d’Andechs est attesté depuis le XIIe siècle ; les bénédictins y vivent depuis 1455.",
    "alt": "Kloster Andechs et son église baroque de pèlerinage sur la Montagne sacrée au-dessus du lac Ammersee",
    "back": "Retour au guide de Munich",
    "story": "Andechs fut autrefois le siège des comtes de la maison d’Andechs. La tradition du pèlerinage est liée aux reliques que le comte Rasso aurait rapportées d’un voyage en Terre sainte. La présence de pèlerins est attestée dès le XIIe siècle et, en 1128, le comte Berthold II imposa à ses sujets de vénérer chaque année la collection de reliques. Le château d’Andechs fut détruit en 1246, à l’exception de sa chapelle. L’histoire du sanctuaire se poursuivit même après la disparition supposée des reliques, redécouvertes selon la tradition en 1388. Des bénédictins venus de Tegernsee s’installèrent en 1455 et firent progressivement de la Montagne sacrée un centre spirituel et culturel vivant. L’église de pèlerinage, dédiée à saint Nicolas et à sainte Élisabeth, se dresse à plus de 700 mètres d’altitude ; son dôme bulbeux marque le paysage. Le monastère associe encore prière, patrimoine baroque, accueil et tradition brassicole propre. La brasserie ne constitue pas seulement une attraction pour les visiteurs : elle contribue aussi aux activités des moines et à leurs projets sociaux, prolongeant le lien entre vie monastique et hospitalité envers les pèlerins."
  },
  "it": {
    "locale": "it_DE",
    "country": "Germania",
    "parent": "Monaco di Baviera",
    "title": "Kloster Andechs – monastero bavarese di pellegrinaggio sul Monte Sacro | Europe Explorer",
    "description": "Scopri Kloster Andechs sopra il lago Ammersee: il più antico pellegrinaggio bavarese, una chiesa barocca con cupola a cipolla e ospitalità benedettina.",
    "kicker": "Alta Baviera · pellegrinaggio e patrimonio benedettino",
    "lead": "Sul Monte Sacro sopra il lago Ammersee sorge Kloster Andechs, luogo di pellegrinaggio secolare, architettura barocca e ospitalità benedettina. La caratteristica cupola a cipolla della chiesa è visibile da lontano.",
    "support": "Esplora il complesso monastico, la chiesa di pellegrinaggio e i dintorni dell’Ammersee sulla mappa Europe Explorer.",
    "cta": "Esplora Kloster Andechs sulla mappa",
    "storyTitle": "Il Monte Sacro accoglie pellegrini da quasi nove secoli",
    "factLabel": "Lo sapevi?",
    "fact": "Il pellegrinaggio ad Andechs è documentato dal XII secolo; i benedettini vi risiedono dal 1455.",
    "alt": "Kloster Andechs e la sua chiesa barocca di pellegrinaggio sul Monte Sacro sopra il lago Ammersee",
    "back": "Torna alla guida di Monaco",
    "story": "Andechs fu un tempo sede dei conti della casata omonima. La tradizione del pellegrinaggio è legata alle reliquie che, secondo il racconto, il conte Rasso avrebbe riportato da un viaggio in Terra Santa. I pellegrini sono documentati dal XII secolo e nel 1128 il conte Berthold II impose ai suoi sudditi di venerare ogni anno la raccolta di reliquie. Il castello di Andechs fu distrutto nel 1246, tranne la cappella; la storia del santuario continuò anche dopo che le reliquie furono credute perdute e, secondo la tradizione, ritrovate nel 1388. I benedettini giunsero da Tegernsee nel 1455 e trasformarono gradualmente il Monte Sacro in un centro spirituale e culturale vivo. La chiesa di pellegrinaggio, dedicata a san Nicola e santa Elisabetta, si trova oltre 700 metri sul livello del mare; la sua cupola a cipolla spicca nel paesaggio. Il monastero unisce ancora preghiera, eredità barocca, accoglienza e una propria tradizione birraria. Il birrificio non è soltanto una tappa per i visitatori: contribuisce anche alle attività monastiche e ai progetti sociali, mantenendo vivo il legame tra la vita quotidiana dei monaci e l’antica ospitalità ai pellegrini."
  },
  "nl": {
    "locale": "nl_DE",
    "country": "Duitsland",
    "parent": "München",
    "title": "Kloster Andechs – Beiers pelgrimsklooster op de Heilige Berg | Europe Explorer",
    "description": "Ontdek Kloster Andechs boven de Ammersee: Beiers oudste pelgrimstraditie, een barokke kerk met uivormige koepel en benedictijnse gastvrijheid.",
    "kicker": "Opper-Beieren · bedevaart en benedictijns erfgoed",
    "lead": "Op de Heilige Berg boven de Ammersee ligt Kloster Andechs, een plek met eeuwenoude pelgrimstraditie, barokke architectuur en benedictijnse gastvrijheid. De karakteristieke uivormige koepel van de kerk is van ver zichtbaar.",
    "support": "Verken het kloosterterrein, de bedevaartskerk en de omgeving van de Ammersee op de Europe Explorer-kaart.",
    "cta": "Kloster Andechs op de kaart ontdekken",
    "storyTitle": "De Heilige Berg ontvangt al bijna negen eeuwen pelgrims",
    "factLabel": "Wist je dat?",
    "fact": "De bedevaart naar Andechs is sinds de 12e eeuw gedocumenteerd; benedictijnen wonen er sinds 1455.",
    "alt": "Kloster Andechs met de barokke bedevaartskerk op de Heilige Berg boven de Ammersee",
    "back": "Terug naar de gids van München",
    "story": "Andechs was ooit de zetel van de graven van het huis Andechs. De pelgrimstraditie is verbonden met relieken die graaf Rasso volgens de overlevering meenam van een reis naar het Heilige Land. Pelgrims worden al sinds de 12e eeuw vermeld en in 1128 verplichtte graaf Berthold II zijn onderdanen om de reliekencollectie jaarlijks te vereren. Het kasteel van Andechs werd in 1246 verwoest, behalve de kapel. Het verhaal van de heilige plaats ging verder, ook nadat de relieken verloren werden geacht en volgens de traditie in 1388 opnieuw werden gevonden. Benedictijnen uit Tegernsee vestigden zich hier in 1455 en maakten van de Heilige Berg geleidelijk een levendig geestelijk en cultureel centrum. De bedevaartskerk, gewijd aan Sint-Nicolaas en Sint-Elisabeth, staat op meer dan 700 meter hoogte; de opvallende uivormige koepel tekent de horizon. Het klooster verbindt nog altijd gebed, barok erfgoed, gastvrijheid en een eigen brouwtraditie. De brouwerij is niet alleen een bezoekattractie, maar helpt ook het kloosterwerk en sociale projecten te financieren, waardoor de eeuwenoude ontvangst van pelgrims onderdeel blijft van het dagelijkse monastieke leven."
  }
};
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'DE',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase();if(!LANGS.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}});
 const t=T[lang],canonical=SITE+'/'+lang+SLUG;
 const alternates=LANGS.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n');
 const languageLinks=LANGS.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('');
 const breadcrumb='<nav aria-label="Breadcrumb" class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a><span aria-hidden="true">›</span><a href="/'+lang+PARENT_PATH+'">'+esc(t.parent)+'</a><span aria-hidden="true">›</span><span aria-current="page">Kloster Andechs</span></nav>';
 const jsonLd=[{'@context':'https://schema.org','@type':'TouristAttraction','name':'Kloster Andechs','containedInPlace':{'@type':'AdministrativeArea','name':'Andechs, Upper Bavaria'},'description':t.description,'url':canonical,'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon}},{'@context':'https://schema.org','@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.parent,'item':SITE+'/'+lang+PARENT_PATH},{'@type':'ListItem','position':3,'name':'Kloster Andechs','item':canonical}]}];
 const landmarkNavigation=await localLandmarkDiscoveryHtml(lang,ID);
 const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.alt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${esc(t.alt)}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script>
<style>@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap;margin-bottom:26px}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER <span style="font-weight:500;color:#9aabb7">/ DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><p class="kicker">${esc(t.kicker)}</p><h1>Kloster Andechs</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} ↗</a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${esc(t.alt)}" width="${PHOTO.width}" height="${PHOTO.height}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">${PHOTO.author} / Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></section>${landmarkNavigation}</main><footer class="foot"><span>EUROPE EXPLORER · DISCOVER</span><a href="/${lang}${PARENT_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}});
}