import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/czechia/jilemnice'
const NAME='Jilemnice'
const CENTER={lat:'50.60901',lon:'15.50669',zoom:'17'}
const DESTINATION={lat:50.60901,lon:15.50669}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Kostel_sv_Vavrince_Jilemnice_celkovy_pohled.jpg?width=1600',filePage:'https://commons.wikimedia.org/wiki/File:Kostel_sv_Vavrince_Jilemnice_celkovy_pohled.jpg',author:'Vít Luštinec, Wikipedia (Frydolin)',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
const COUNTRY={cs:'Česká republika',de:'Tschechien',en:'Czechia',es:'Chequia',fr:'Tchéquie',it:'Cechia',nl:'Tsjechië'}
const region=regionRegistry.regions.find(item=>item.id==='cz-north-bohemia')
const LANGS={
  "cs": {
    "locale": "cs_CZ",
    "title": "Jilemnice – kolébka českého lyžování v podhůří Krkonoš | Europe Explorer",
    "description": "Poznejte Jilemnici, historické město v podhůří Krkonoš. Objevte Zvědavou uličku, Harrachovský zámek, unikátní radniční hodiny i počátky českého lyžování.",
    "kicker": "Kolébka českého lyžování v podhůří Krkonoš",
    "lead": "Jilemnice spojuje podkrkonošské roubené domy, zámek Harrachů a neobvyklé radniční hodiny. Právě odsud se do českých zemí šířila moderní lyžařská tradice.",
    "support": "Prozkoumejte historické centrum, příběhy lyžování i místa na úpatí Krkonoš na mapě Europe Exploreru.",
    "cta": "Prozkoumat Jilemnici na mapě",
    "storyTitle": "Město, kde začal příběh českého lyžování",
    "factLabel": "Věděli jste?",
    "fact": "Metelkův mechanický betlém v Krkonošském muzeu oživuje 142 figurek v přibližně 350 druzích pohybu.",
    "imageAlt": "Kostel svatého Vavřince a historické centrum Jilemnice z nadhledu",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Jilemnice – Wiege des tschechischen Skisports im Riesengebirge | Europe Explorer",
    "description": "Entdecken Sie Jilemnice im Vorland des Riesengebirges: die Zvědavá-Gasse, das Harrach-Schloss, die besondere Rathausuhr und die Anfänge des tschechischen Skisports.",
    "kicker": "Wiege des tschechischen Skisports am Riesengebirge",
    "lead": "Jilemnice verbindet traditionelle Holzhäuser, das Schloss der Grafen Harrach und eine außergewöhnliche Rathausuhr. Hier nahm der tschechische Skisport seinen Anfang.",
    "support": "Entdecken Sie die Altstadt, die Geschichte des Skisports und die Orte am Fuß des Riesengebirges auf der Europe-Explorer-Karte.",
    "cta": "Jilemnice auf der Karte entdecken",
    "storyTitle": "Eine Stadt am Anfang des tschechischen Skisports",
    "factLabel": "Schon gewusst?",
    "fact": "Metelkas mechanische Weihnachtskrippe im Riesengebirgsmuseum bewegt 142 Figuren in rund 350 verschiedenen Bewegungsabläufen.",
    "imageAlt": "Die St.-Laurentius-Kirche und das historische Zentrum von Jilemnice aus der Vogelperspektive",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_GB",
    "title": "Jilemnice – a cradle of Czech skiing in the Krkonoše foothills | Europe Explorer",
    "description": "Discover Jilemnice in the Krkonoše foothills: Curious Lane, the Harrach chateau, its remarkable town-hall clock and the origins of Czech skiing.",
    "kicker": "A cradle of Czech skiing beneath the Krkonoše",
    "lead": "Jilemnice brings together traditional timber houses, the Harrach chateau and an unusual town-hall clock. It was here that Czech skiing began to take shape.",
    "support": "Explore the historic centre, stories of skiing and places at the foot of the Krkonoše on the Europe Explorer map.",
    "cta": "Explore Jilemnice on the map",
    "storyTitle": "The town where Czech skiing took root",
    "factLabel": "Did you know?",
    "fact": "Metelka’s mechanical nativity scene at the Krkonoše Museum brings 142 figures to life through around 350 types of movement.",
    "imageAlt": "Church of Saint Lawrence and the historic centre of Jilemnice seen from above",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Jilemnice – cuna del esquí checo en las estribaciones de los Krkonoše | Europe Explorer",
    "description": "Descubre Jilemnice, en las estribaciones de los Krkonoše: la calle Zvědavá, el castillo Harrach, el singular reloj del ayuntamiento y los orígenes del esquí checo.",
    "kicker": "Cuna del esquí checo a los pies de los Krkonoše",
    "lead": "Jilemnice reúne casas tradicionales de madera, el castillo de los Harrach y un reloj municipal muy especial. Aquí comenzó a tomar forma la tradición del esquí checo.",
    "support": "Explora el centro histórico, la historia del esquí y los lugares al pie de los Krkonoše en el mapa de Europe Explorer.",
    "cta": "Explorar Jilemnice en el mapa",
    "storyTitle": "La ciudad donde arraigó el esquí checo",
    "factLabel": "¿Sabías que…?",
    "fact": "El belén mecánico de Metelka, en el Museo de los Krkonoše, da vida a 142 figuras con unos 350 tipos de movimiento.",
    "imageAlt": "Iglesia de San Lorenzo y centro histórico de Jilemnice vistos desde arriba",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Jilemnice – berceau du ski tchèque au pied des monts des Géants | Europe Explorer",
    "description": "Découvrez Jilemnice, au pied des monts des Géants : la ruelle Zvědavá, le château des Harrach, son horloge municipale singulière et les débuts du ski tchèque.",
    "kicker": "Le berceau du ski tchèque au pied des monts des Géants",
    "lead": "Jilemnice réunit maisons traditionnelles en bois, château des Harrach et horloge municipale insolite. C’est ici que la tradition du ski tchèque a pris son essor.",
    "support": "Explorez le centre historique, l’histoire du ski et les lieux au pied des monts des Géants sur la carte Europe Explorer.",
    "cta": "Explorer Jilemnice sur la carte",
    "storyTitle": "La ville où le ski tchèque a pris racine",
    "factLabel": "Le saviez-vous ?",
    "fact": "La crèche mécanique de Metelka, au musée des monts des Géants, anime 142 personnages selon environ 350 types de mouvements.",
    "imageAlt": "Église Saint-Laurent et centre historique de Jilemnice vus du ciel",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Jilemnice – culla dello sci ceco ai piedi dei Monti dei Giganti | Europe Explorer",
    "description": "Scopri Jilemnice, ai piedi dei Monti dei Giganti: la via Zvědavá, il castello degli Harrach, l’orologio municipale e le origini dello sci ceco.",
    "kicker": "La culla dello sci ceco ai piedi dei Monti dei Giganti",
    "lead": "Jilemnice unisce case tradizionali in legno, il castello degli Harrach e un insolito orologio municipale. Qui ha preso forma la tradizione dello sci ceco.",
    "support": "Esplora il centro storico, le storie dello sci e i luoghi ai piedi dei Monti dei Giganti sulla mappa di Europe Explorer.",
    "cta": "Esplora Jilemnice sulla mappa",
    "storyTitle": "La città dove nacque la tradizione dello sci ceco",
    "factLabel": "Lo sapevi?",
    "fact": "Il presepe meccanico di Metelka, nel Museo dei Monti dei Giganti, anima 142 figure con circa 350 tipi di movimento.",
    "imageAlt": "La chiesa di San Lorenzo e il centro storico di Jilemnice visti dall’alto",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Jilemnice – bakermat van het Tsjechische skiën in het Reuzengebergte | Europe Explorer",
    "description": "Ontdek Jilemnice aan de voet van het Reuzengebergte: de Zvědavá-steeg, het Harrachslot, de bijzondere stadhuisklok en het begin van het Tsjechische skiën.",
    "kicker": "Bakermat van het Tsjechische skiën aan het Reuzengebergte",
    "lead": "Jilemnice verbindt traditionele houten huizen, het kasteel van de Harrachs en een bijzondere stadhuisklok. Hier kreeg het Tsjechische skiën zijn eerste impuls.",
    "support": "Ontdek het historische centrum, de skigeschiedenis en plekken aan de voet van het Reuzengebergte op de Europe Explorer-kaart.",
    "cta": "Ontdek Jilemnice op de kaart",
    "storyTitle": "De stad waar het Tsjechische skiën wortel schoot",
    "factLabel": "Wist je dat?",
    "fact": "Metelka’s mechanische kerststal in het Reuzengebergtemuseum brengt 142 figuren tot leven met ongeveer 350 soorten beweging.",
    "imageAlt": "De Sint-Laurentiuskerk en het historische centrum van Jilemnice van bovenaf gezien",
    "back": "Terug naar Europe Explorer"
  }
}
const STORIES={
  "cs": "Jilemnice vznikla na počátku 14. století jako hospodářské centrum štěpanického panství Valdštejnů. Pravidelné náměstí dodnes připomíná promyšlené založení, přestože řadu nejstarších pramenů zničily požáry. Roku 1634 město vypálila švédská vojska a nový rozmach přišel až s Harrachy na počátku 18. století. Právě zde se začal psát příběh českého lyžování: hrabě Jan Harrach přivezl roku 1892 první lyže pro lesní dělníky a v roce 1894 se sešlo šestnáct místních lyžařů, aby založili spolek. V centru zaujme klasicistní radnice s mechanickými opakovacími hodinami, které každou čtvrthodinu oznamují čas zvukem. Nedaleko stojí renesanční zámek s Krkonošským muzeem a Metelkovým mechanickým betlémem; Zvědavá ulička ukazuje roubené domy, jejichž štíty jako by nakukovaly do ulice.",
  "de": "Jilemnice entstand zu Beginn des 14. Jahrhunderts als wirtschaftliches Zentrum der Herrschaft Štěpanice der Waldsteiner. 1634 brannten schwedische Truppen die Stadt nieder; neuen Aufschwung brachten die Harrach im frühen 18. Jahrhundert. Jilemnice wurde zur Wiege des tschechischen Skisports: Graf Jan Harrach ließ 1892 Skier für Waldarbeiter bringen, und 1894 gründeten sechzehn örtliche Skiläufer einen Verein. Das klassizistische Rathaus besitzt eine mechanische Repetitionsuhr, die jede Viertelstunde die Zeit verkündet. Im nahen Renaissanceschloss befindet sich das Riesengebirgsmuseum mit Metelkas mechanischer Weihnachtskrippe. Die Zvědavá ulička bewahrt traditionelle Holzhäuser, deren versetzte Fassaden wirken, als blickten sie neugierig auf die Straße.",
  "en": "Jilemnice emerged in the early 14th century as the economic centre of the Štěpanice estate held by the Waldstein family. Its regular market square hints at a planned foundation, although fires destroyed many early records. Swedish troops burned the town in 1634; recovery came under the Harrach family in the early 18th century. Jilemnice became a cradle of Czech skiing: Count Jan Harrach brought skis for forestry workers in 1892, and sixteen local skiers founded a club in 1894. The Neoclassical town hall is known for its mechanical repeating clock, which chimes every quarter-hour. The nearby Renaissance chateau houses the Krkonoše Museum and Metelka’s mechanical nativity scene. Zvědavá ulička, or Curious Lane, preserves timber houses whose staggered façades seem to peer into the street.",
  "es": "Jilemnice nació a comienzos del siglo XIV como centro económico del señorío de Štěpanice, de los Waldstein. En 1634 las tropas suecas incendiaron la ciudad; su recuperación llegó con los Harrach a comienzos del siglo XVIII. Jilemnice se convirtió en cuna del esquí checo: el conde Jan Harrach trajo esquís para los trabajadores forestales en 1892 y, en 1894, dieciséis esquiadores locales fundaron una asociación. El ayuntamiento neoclásico destaca por su reloj mecánico, que anuncia la hora cada cuarto de hora. Cerca, el castillo renacentista alberga el Museo de los Montes Krkonoše y el belén mecánico de Metelka. La calle Zvědavá ulička conserva casas de madera cuyas fachadas escalonadas parecen asomarse con curiosidad.",
  "fr": "Jilemnice est née au début du XIVe siècle comme centre économique du domaine de Štěpanice, détenu par les Waldstein. En 1634, les troupes suédoises incendièrent la ville ; son renouveau vint avec les Harrach au début du XVIIIe siècle. Jilemnice devint un berceau du ski tchèque : le comte Jan Harrach fit venir des skis pour les ouvriers forestiers en 1892 et, en 1894, seize skieurs locaux fondèrent une association. L’hôtel de ville néoclassique est célèbre pour son horloge mécanique, qui sonne chaque quart d’heure. Le château Renaissance abrite le musée des monts des Géants et la crèche mécanique de Metelka. La ruelle Zvědavá ulička conserve des maisons en bois dont les façades décalées semblent regarder la rue.",
  "it": "Jilemnice nacque all’inizio del XIV secolo come centro economico del dominio di Štěpanice dei Waldstein. Nel 1634 le truppe svedesi incendiarono la città; la ripresa arrivò con gli Harrach all’inizio del XVIII secolo. Jilemnice divenne una culla dello sci ceco: nel 1892 il conte Jan Harrach fece arrivare gli sci per i lavoratori forestali e nel 1894 sedici sciatori locali fondarono un’associazione. Il municipio neoclassico è famoso per l’orologio meccanico, che suona ogni quarto d’ora. Il vicino castello rinascimentale ospita il Museo dei Monti dei Giganti e il presepe meccanico di Metelka. La Zvědavá ulička conserva case in legno, con facciate sfalsate che sembrano affacciarsi incuriosite sulla strada.",
  "nl": "Jilemnice ontstond aan het begin van de 14e eeuw als economisch centrum van het landgoed Štěpanice van de familie Waldstein. In 1634 staken Zweedse troepen de stad in brand; herstel kwam met de Harrachs aan het begin van de 18e eeuw. Jilemnice werd een bakermat van het Tsjechische skiën: graaf Jan Harrach liet in 1892 ski’s voor bosarbeiders komen en in 1894 richtten zestien plaatselijke skiërs een vereniging op. Het neoclassicistische stadhuis heeft een mechanische repetitieklok die elk kwartier de tijd aangeeft. Het renaissanceslot herbergt het Reuzengebergtemuseum en de mechanische kerststal van Metelka. De Zvědavá ulička bewaart houten huizen waarvan de verspringende gevels nieuwsgierig de straat in lijken te kijken."
}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'CZ',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 if(!region||region.record_status!=='active'||!['source_implemented','published'].includes(region.publication_status))return new Response('Not found',{status:404})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG,regionUrl=SITE+'/'+lang+region.route,regionName=region.localized_names?.[lang]||region.name
 const breadcrumbItems=[
  {'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/czechia'},
  {'@type':'ListItem',position:2,name:regionName,item:regionUrl},
  {'@type':'ListItem',position:3,name:NAME,item:canonical}
 ]
 const jsonLd=[
  {'@context':'https://schema.org','@type':'City',name:NAME,alternateName:['Starkenbach','Jilemnitz'],description:t.description,url:canonical,image:PHOTO.src,geo:{'@type':'GeoCoordinates',latitude:DESTINATION.lat,longitude:DESTINATION.lon}},
  {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:breadcrumbItems}
 ]
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const discoveryHtml=await destinationDiscoveryHtml(lang,'cz-jilemnice')
 const html=[
 '<!doctype html>','<html lang="'+lang+'">','<head>',
 '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
 '<title>'+escapeHtml(t.title)+'</title><meta name="description" content="'+escapeHtml(t.description)+'">',
 '<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'+alternates,
 '<meta name="robots" content="index,follow,max-image-preview:large">',
 '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+escapeHtml(t.title)+'"><meta property="og:description" content="'+escapeHtml(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:secure_url" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+escapeHtml(t.imageAlt)+'">',
 '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+PHOTO.src+'"><meta name="twitter:image:alt" content="'+escapeHtml(t.imageAlt)+'">',
 '<script type="application/ld+json">'+JSON.stringify(jsonLd).replace(/</g,'\\u003c')+'</script>',
 '<style>',
 '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
 ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
 '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
 '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}',
 '.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}',
 '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
 '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
 '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
 '</style>','</head>','<body><div class="shell">',
 '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER / DISCOVER</span></a><nav class="languages" aria-label="Language">'+languageLinks+'</nav></header>',
 '<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/czechia">'+escapeHtml(COUNTRY[lang])+'</a><span aria-hidden="true">›</span><a href="/'+lang+region.route+'">'+escapeHtml(regionName)+'</a><span aria-hidden="true">›</span><span aria-current="page">'+NAME+'</span></nav>',
 '<div class="hero-grid"><div class="copy"><div class="kicker">'+escapeHtml(t.kicker)+'</div><h1>'+NAME+'</h1><p class="lead">'+escapeHtml(t.lead)+'</p><p class="map-support">'+escapeHtml(t.support)+'</p><a class="cta" href="'+mapUrl(lang)+'">'+escapeHtml(t.cta)+' <span aria-hidden="true">↗</span></a></div>',
 '<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="8184" height="6138" alt="'+escapeHtml(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></section>',
 '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+escapeHtml(t.storyTitle)+'</h2><p>'+escapeHtml(STORIES[lang])+'</p><div class="fact"><strong>'+escapeHtml(t.factLabel)+'</strong> '+escapeHtml(t.fact)+'</div></article></section>',
 discoveryHtml,'</main>','<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/czechia">'+escapeHtml(t.back)+' ↗</a></footer>','</div></body></html>'
 ].join('\n')
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
