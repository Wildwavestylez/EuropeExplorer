import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/znojmo'
const CENTER = { lat: '48.8555', lon: '16.0488', zoom: '16' }
const SUPPORTED = ["cs","de","en","es","fr","it","nl"]
const COUNTRY = { cs:'Česká republika',de:'Tschechien',en:'Czechia',es:'Chequia',fr:'Tchéquie',it:'Cechia',nl:'Tsjechië' }
const REGION = { cs:'Jižní Morava',de:'Südmähren',en:'South Moravia',es:'Moravia del Sur',fr:'Moravie du Sud',it:'Moravia meridionale',nl:'Zuid-Moravië' }
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/7/7e/Znojmo_castle.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Znojmo_castle.jpg',
  author: 'Michal Maňas',
  license: 'CC BY 2.5',
  licenseUrl: 'https://creativecommons.org/licenses/by/2.5/'
}
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Znojmo – královské město nad Dyjí, rotunda a podzemí | Europe Explorer",
    "description": "Objevte Znojmo: přemyslovský hrad, románskou rotundu svaté Kateřiny, gotický kostel sv. Mikuláše, středověké hradby a rozsáhlé podzemí.",
    "kicker": "Královské město na skalním ostrohu nad Dyjí",
    "lead": "Znojmo vyrůstá nad hlubokým údolím Dyje jako město věží, hradeb a úzkých uliček. Přemyslovský hrad s románskou rotundou, kostel sv. Mikuláše i spletité podzemí připomínají jeho výjimečné postavení na jižní hranici Moravy.",
    "support": "Na mapě Europe Exploreru můžete prozkoumat historické centrum Znojma, jeho památky i místa v okolní krajině.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Město, které střežilo jižní bránu Moravy",
    "story": "Příběh Znojma začal dávno před vznikem dnešního města. Na Hradišti svatého Hypolita stálo významné velkomoravské opevněné sídlo a v 11. století vznikl na skalním ostrohu nad Dyjí přemyslovský hrad. Jeho součástí je rotunda svaté Kateřiny, jejíž románské malby patří k mimořádným památkám českého středověku. Za markraběte Vladislava Jindřicha a jeho bratra, krále Přemysla Otakara I., se Znojmo v letech 1222 až 1226 proměnilo ve velké hrazené královské město. Poloha na obchodních cestách mezi českými zeměmi a Podunajím mu přinesla význam i bohatství. Středověké hradby, kostel svatého Mikuláše a radniční věž dodnes utvářejí jeho siluetu. Pod historickými ulicemi se navíc skrývá rozsáhlý systém sklepů a chodeb, který vznikal po staletí. Znojmo tak není jen městem vína a výhledů na Dyji, ale místem, kde se na malém prostoru potkává velkomoravské dědictví, přemyslovská moc a živá historie.",
    "factLabel": "Věděli jste?",
    "fact": "Znojemské podzemí tvoří přibližně 30 kilometrů chodeb pod historickým centrem. Jeho sklepy a propojené prostory vznikaly postupně po několik staletí.",
    "imageAlt": "Panorama Znojma se znojemským hradem a rotundou svaté Kateřiny",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Znaim – Königsstadt über der Thaya, Rotunde und Unterwelt | Europe Explorer",
    "description": "Entdecken Sie Znaim mit Přemyslidenburg, romanischer St.-Katharinen-Rotunde, mittelalterlichen Mauern und weitläufigem Untergrund.",
    "kicker": "Eine Königsstadt auf dem Fels über der Thaya",
    "lead": "Znaim erhebt sich über dem tief eingeschnittenen Thayatal – mit Türmen, Mauern und verwinkelten Gassen. Die Přemyslidenburg, die romanische Rotunde und das weitläufige unterirdische Gangsystem erzählen von der einstigen Bedeutung der Stadt.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, ihre Sehenswürdigkeiten und Orte in der umliegenden Landschaft.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Die Stadt am südlichen Tor Mährens",
    "story": "Die Geschichte von Znaim reicht weit vor die Entstehung der heutigen Stadt zurück. Auf dem Hradiště des heiligen Hippolyt befand sich eine bedeutende befestigte Siedlung aus großmährischer Zeit. Im 11. Jahrhundert entstand auf dem Felsvorsprung über der Thaya eine Přemyslidenburg. Zu ihr gehört die Rotunde der heiligen Katharina, deren romanische Wandmalereien zu den außergewöhnlichen Zeugnissen des böhmischen Mittelalters zählen. Unter Markgraf Vladislav Heinrich und seinem Bruder, König Přemysl Otakar I., entwickelte sich Znaim zwischen 1222 und 1226 zu einer großen befestigten Königsstadt. Die Lage an Handelswegen zwischen Böhmen und dem Donauraum brachte Einfluss und Wohlstand. Stadtmauern, die Nikolauskirche und der Rathausturm prägen noch heute das historische Stadtbild. Unter den Gassen verbirgt sich außerdem ein weit verzweigtes Netz aus Kellern und Gängen, das über Jahrhunderte entstand. Znaim ist deshalb weit mehr als eine Wein- und Aussichtsstadt: Hier begegnen sich großmährisches Erbe, Přemyslidenmacht und lebendige Geschichte.",
    "factLabel": "Schon gewusst?",
    "fact": "Das Znaimer unterirdische Gangsystem umfasst rund 30 Kilometer Gänge unter der historischen Altstadt. Keller und Verbindungen entstanden nach und nach über mehrere Jahrhunderte.",
    "imageAlt": "Panorama von Znaim mit der Burg und der Rotunde der heiligen Katharina",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Znojmo – a royal town above the Dyje, its rotunda and underground | Europe Explorer",
    "description": "Explore Znojmo: the Přemyslid castle, Romanesque Rotunda of St Catherine, medieval walls, St Nicholas Church and extensive underground passages.",
    "kicker": "A royal town on the rocky heights above the Dyje",
    "lead": "Znojmo rises above the deep valley of the Dyje, a town of towers, medieval walls and winding lanes. Its Přemyslid castle, Romanesque rotunda and maze of underground passages reveal a place once vital to Moravia’s southern frontier.",
    "support": "Explore Znojmo’s historic centre, landmarks and surrounding landscape on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "A town guarding Moravia’s southern gateway",
    "story": "Znojmo’s story began long before the present town took shape. Hradiště of St Hippolytus was an important fortified centre in Great Moravian times, while a Přemyslid castle rose on the rocky promontory above the Dyje in the eleventh century. Its grounds contain the Rotunda of St Catherine, whose Romanesque paintings are among the remarkable monuments of the Czech Middle Ages. Under Margrave Vladislav Henry and his brother, King Ottokar I of Bohemia, Znojmo developed into a large walled royal town between 1222 and 1226. Its position on trade routes linking the Czech lands with the Danube region brought influence and prosperity. Medieval walls, St Nicholas Church and the town hall tower still define the skyline. Beneath the historic streets lies an extensive network of cellars and passages, built gradually over many centuries. Znojmo is therefore more than a wine town with fine views over the river: it is a place where Great Moravian heritage, Přemyslid power and living history meet.",
    "factLabel": "Did you know?",
    "fact": "Znojmo’s underground passage system extends for about 30 kilometres beneath the historic centre. Its cellars and connected spaces developed gradually over several centuries.",
    "imageAlt": "Panorama of Znojmo with the castle and Rotunda of St Catherine",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Znojmo – ciudad real sobre el Dyje, rotonda y pasadizos subterráneos | Europe Explorer",
    "description": "Descubre Znojmo: el castillo de los Přemyslidas, la rotonda románica de Santa Catalina, las murallas medievales y sus extensos pasadizos subterráneos.",
    "kicker": "Una ciudad real sobre el promontorio del río Dyje",
    "lead": "Znojmo se alza sobre el profundo valle del Dyje, entre torres, murallas y callejuelas sinuosas. El castillo de los Přemyslidas, la rotonda románica y el laberinto subterráneo revelan la importancia histórica de esta ciudad fronteriza de Moravia.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico de Znojmo, sus monumentos y el paisaje de los alrededores.",
    "cta": "Explorar en el mapa",
    "storyTitle": "La ciudad que guardaba la puerta sur de Moravia",
    "story": "La historia de Znojmo comenzó mucho antes de que surgiera la ciudad actual. En Hradiště de San Hipólito existió un importante asentamiento fortificado de la época de la Gran Moravia, y en el siglo XI se levantó un castillo de los Přemyslidas sobre el promontorio rocoso que domina el Dyje. En sus terrenos se encuentra la rotonda de Santa Catalina, cuyos frescos románicos figuran entre los monumentos más singulares de la Edad Media checa. Bajo el margrave Vladislav Enrique y su hermano, el rey Přemysl Otakar I, Znojmo se convirtió entre 1222 y 1226 en una gran ciudad real amurallada. Su posición en las rutas comerciales entre las tierras checas y la región del Danubio le dio riqueza e influencia. Las murallas medievales, la iglesia de San Nicolás y la torre del ayuntamiento siguen definiendo su silueta. Bajo las calles históricas se extiende además una red de bodegas y galerías excavadas a lo largo de varios siglos. Znojmo es mucho más que una ciudad vinícola con vistas al río: aquí se encuentran el legado de la Gran Moravia, el poder de los Přemyslidas y una historia que sigue viva.",
    "factLabel": "¿Sabías que…?",
    "fact": "El sistema subterráneo de Znojmo suma unos 30 kilómetros de galerías bajo el centro histórico. Sus bodegas y conexiones se formaron gradualmente durante varios siglos.",
    "imageAlt": "Panorama de Znojmo con el castillo y la rotonda de Santa Catalina",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Znojmo – cité royale au-dessus de la Dyje, rotonde et souterrains | Europe Explorer",
    "description": "Découvrez Znojmo : le château des Přemyslides, la rotonde romane Sainte-Catherine, les remparts médiévaux et un vaste réseau souterrain.",
    "kicker": "Une cité royale sur les hauteurs rocheuses de la Dyje",
    "lead": "Znojmo domine la profonde vallée de la Dyje, avec ses tours, ses remparts et ses ruelles sinueuses. Son château des Přemyslides, sa rotonde romane et son labyrinthe souterrain témoignent de son rôle historique sur la frontière méridionale de la Moravie.",
    "support": "Explorez le centre historique de Znojmo, ses monuments et les paysages alentour sur la carte Europe Explorer.",
    "cta": "Explorer sur la carte",
    "storyTitle": "La ville qui gardait la porte sud de la Moravie",
    "story": "L’histoire de Znojmo commence bien avant la naissance de la ville actuelle. Le Hradiště de Saint-Hippolyte fut un important site fortifié à l’époque de la Grande-Moravie. Au XIe siècle, un château des Přemyslides s’éleva sur le promontoire rocheux dominant la Dyje. Il abrite la rotonde Sainte-Catherine, dont les peintures romanes comptent parmi les monuments remarquables du Moyen Âge tchèque. Sous le margrave Vladislav Henri et son frère, le roi Přemysl Otakar Ier, Znojmo devint entre 1222 et 1226 une grande ville royale fortifiée. Sa position sur les routes commerciales reliant les terres tchèques au bassin du Danube lui apporta richesse et influence. Les remparts médiévaux, l’église Saint-Nicolas et la tour de l’hôtel de ville dessinent encore son horizon. Sous les rues historiques s’étend un vaste réseau de caves et de galeries creusées au fil des siècles. Znojmo est donc bien plus qu’une ville viticole offrant de belles vues sur la rivière : c’est un lieu où se rencontrent héritage de la Grande-Moravie, pouvoir des Přemyslides et histoire vivante.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le réseau souterrain de Znojmo compte environ 30 kilomètres de galeries sous le centre historique. Ses caves et passages se sont développés progressivement pendant plusieurs siècles.",
    "imageAlt": "Panorama de Znojmo avec le château et la rotonde Sainte-Catherine",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Znojmo – città reale sopra la Dyje, rotonda e percorsi sotterranei | Europe Explorer",
    "description": "Scopri Znojmo: il castello dei Přemyslidi, la rotonda romanica di Santa Caterina, le mura medievali e la vasta rete sotterranea.",
    "kicker": "Una città reale sulle rocce sopra il fiume Dyje",
    "lead": "Znojmo domina la profonda valle della Dyje con torri, mura medievali e vicoli tortuosi. Il castello dei Přemyslidi, la rotonda romanica e il labirinto sotterraneo raccontano l’importanza storica della città sul confine meridionale della Moravia.",
    "support": "Esplora sulla mappa di Europe Explorer il centro storico di Znojmo, i suoi monumenti e il paesaggio circostante.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "La città che custodiva la porta meridionale della Moravia",
    "story": "La storia di Znojmo iniziò molto prima della nascita della città attuale. A Hradiště di San Ippolito sorgeva un importante insediamento fortificato della Grande Moravia; nell’XI secolo, sul promontorio roccioso sopra la Dyje, fu costruito un castello dei Přemyslidi. Nel complesso si trova la rotonda di Santa Caterina, con affreschi romanici tra i monumenti più straordinari del Medioevo ceco. Sotto il margravio Vladislav Enrico e suo fratello, il re Přemysl Otakar I, tra il 1222 e il 1226 Znojmo divenne una grande città reale fortificata. La posizione sulle vie commerciali tra le terre ceche e la regione danubiana le portò ricchezza e influenza. Le mura medievali, la chiesa di San Nicola e la torre del municipio definiscono ancora il profilo urbano. Sotto le strade storiche si nasconde inoltre una vasta rete di cantine e passaggi, sviluppata nel corso di molti secoli. Znojmo è quindi molto più di una città del vino affacciata sul fiume: qui si incontrano l’eredità della Grande Moravia, il potere dei Přemyslidi e una storia ancora viva.",
    "factLabel": "Lo sapevi?",
    "fact": "Il sistema sotterraneo di Znojmo comprende circa 30 chilometri di gallerie sotto il centro storico. Cantine e collegamenti si sono sviluppati gradualmente nel corso di diversi secoli.",
    "imageAlt": "Panorama di Znojmo con il castello e la rotonda di Santa Caterina",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Znojmo – koningsstad boven de Dyje, rotonde en ondergrondse gangen | Europe Explorer",
    "description": "Ontdek Znojmo: het Přemyslidenkasteel, de romaanse Sint-Catharin rotonde, middeleeuwse stadsmuren en een uitgebreid ondergronds gangenstelsel.",
    "kicker": "Een koningsstad op de rotsen boven de Dyje",
    "lead": "Znojmo ligt hoog boven het diepe dal van de Dyje, tussen torens, stadsmuren en kronkelende straatjes. Het Přemyslidenkasteel, de romaanse rotonde en het ondergrondse gangenstelsel vertellen over het historische belang van deze stad aan de zuidgrens van Moravië.",
    "support": "Verken het historische centrum van Znojmo, de bezienswaardigheden en het omliggende landschap op de Europe Explorer-kaart.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "De stad die de zuidelijke poort van Moravië bewaakte",
    "story": "De geschiedenis van Znojmo begon lang voordat de huidige stad ontstond. Op Hradiště van Sint-Hippolytus lag een belangrijke versterkte nederzetting uit de tijd van Groot-Moravië. In de elfde eeuw verrees op de rotsachtige uitloper boven de Dyje een Přemyslidenkasteel. Daar staat de rotonde van Sint-Catharina, waarvan de romaanse muurschilderingen tot de bijzondere monumenten van de Tsjechische middeleeuwen behoren. Onder markgraaf Vladislav Hendrik en zijn broer, koning Přemysl Otakar I, groeide Znojmo tussen 1222 en 1226 uit tot een grote ommuurde koningsstad. De ligging aan handelsroutes tussen de Tsjechische landen en het Dona gebied bracht invloed en welvaart. Middeleeuwse muren, de Sint-Nicolaaskerk en de stadhuistoren bepalen nog altijd de skyline. Onder de historische straten ligt bovendien een uitgebreid netwerk van kelders en gangen dat in vele eeuwen ontstond. Znojmo is daarom meer dan een wijnstad met uitzicht over de rivier: hier komen Groot-Moravisch erfgoed, Přemyslidenmacht en levende geschiedenis samen.",
    "factLabel": "Wist je dat?",
    "fact": "Het ondergrondse gangenstelsel van Znojmo omvat ongeveer 30 kilometer aan gangen onder het historische centrum. De kelders en verbindingen ontstonden geleidelijk in de loop van meerdere eeuwen.",
    "imageAlt": "Panorama van Znojmo met het kasteel en de rotonde van Sint-Catharina",
    "back": "Terug naar Europe Explorer"
  }
}

function esc(value = '') {
  return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
}
function mapUrl(lang) {
  return '/?' + new URLSearchParams({view:'map',country:'CZ',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()
}
function breadcrumb(lang) {
  return '<a href="/'+lang+'/places/czechia">'+esc(COUNTRY[lang])+'</a><span aria-hidden="true">›</span><a href="/'+lang+'/places/czechia/south-moravia">'+esc(REGION[lang])+'</a><span aria-hidden="true">›</span><span aria-current="page">Znojmo</span>'
}
export async function onRequestGet({params}) {
  const lang=String(params.lang||'').toLowerCase()
  if(!SUPPORTED.includes(lang)) return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
  const t=LANGS[lang], canonical=SITE+'/'+lang+SLUG
  const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
  const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
  const jsonLd=[
    {'@context':'https://schema.org','@type':'City',name:'Znojmo',alternateName:['Znaim'],containedInPlace:{'@type':'AdministrativeArea',name:'South Moravia'},geo:{'@type':'GeoCoordinates',latitude:48.8555,longitude:16.0488},description:t.description,url:canonical,image:PHOTO.src},
    {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[
      {'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/czechia'},
      {'@type':'ListItem',position:2,name:REGION[lang],item:SITE+'/'+lang+'/places/czechia/south-moravia'},
      {'@type':'ListItem',position:3,name:'Znojmo',item:canonical}
    ]}
  ]
  const discovery=await destinationDiscoveryHtml(lang,'cz-znojmo')
  const html=[
    '<!doctype html>','<html lang="'+lang+'">','<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>'+esc(t.title)+'</title><meta name="description" content="'+esc(t.description)+'">',
    '<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'+alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+esc(t.imageAlt)+'">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+PHOTO.src+'">',
    '<script type="application/ld+json">'+JSON.stringify(jsonLd).replace(/</g,'\\u003c')+'</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:34px clamp(23px,7vw,100px) 48px;background:radial-gradient(ellipse at 78% 30%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-inner{max-width:1320px;margin:0 auto}.breadcrumb{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:0 0 30px;color:#91a2ae;font:11px DM Mono,monospace;letter-spacing:.3px}.breadcrumb a{color:#d7a36d;text-decoration:none}.breadcrumb a:hover{text-decoration:underline}.breadcrumb [aria-current=page]{color:#e9edf0}',
    '.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(340px,.92fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{min-width:0}.kicker{margin:0 0 17px;color:#e5a45f;font:11px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:700 clamp(46px,6vw,78px)/1.04 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{max-width:720px;color:#c3cdd3;font-size:clamp(16px,1.55vw,19px);line-height:1.75;margin:0}.map-support{max-width:650px;color:#aab8c2;font-size:14px;line-height:1.7;margin:17px 0 0}.hero-action{margin-top:22px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:4px;min-width:220px;min-height:52px}.cta:hover{background:#ffc17d}.cta span{font-size:19px}',
    '.photo-wrap{margin:0;min-width:0;padding:0;background:#142437;border:1px solid #34495b;border-radius:10px;overflow:hidden}.hero-photo{display:block;width:100%;height:auto;max-width:100%;object-fit:contain}.photo-credit{padding:11px 14px;color:#aab8c2;font-size:11px;line-height:1.6;border-top:1px solid #34495b}.photo-credit a{color:#e5a45f;text-decoration:none}',
    '.story{padding:54px clamp(23px,7vw,100px) 58px;background:#101c2b}.story article{max-width:920px;margin:0 auto}.story h2{font:700 clamp(24px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 18px}.story p{font-size:16px;line-height:1.9;color:#c3cdd3;margin:0}.fact{margin-top:25px;padding:17px 20px;border-left:2px solid #e5a45f;background:#142437;color:#c3cdd3;line-height:1.7}.fact strong{color:#f2b36e;margin-right:5px}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:25px}.hero{padding-top:28px}.photo-wrap{max-width:760px}.story{padding-top:40px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:24px 20px 34px}.breadcrumb{font-size:10px;gap:7px;margin-bottom:24px}.hero-grid{gap:22px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 20px 42px}.story p{font-size:15px;line-height:1.8}.foot{align-items:flex-start;flex-direction:column}}',
    '</style></head><body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">'+languageLinks+'</nav></header>',
    '<main><section class="hero"><div class="hero-inner"><nav class="breadcrumb" aria-label="Breadcrumb">'+breadcrumb(lang)+'</nav><div class="hero-grid">',
    '<div class="copy"><p class="kicker">'+esc(t.kicker)+'</p><h1>Znojmo</h1><p class="lead">'+esc(t.lead)+'</p><p class="map-support">'+esc(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang)+'">'+esc(t.cta)+' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="4068" height="1465" alt="'+esc(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure>',
    '</div></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+esc(t.storyTitle)+'</h2><p>'+esc(t.story)+'</p><div class="fact"><strong>'+esc(t.factLabel)+'</strong> '+esc(t.fact)+'</div></article></section>',
    discovery,'</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">'+esc(t.back)+' ↗</a></footer></div></body></html>'
  ].join('\n')
  return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
