import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/czechia/novy-bydzov'
const NAME='Nový Bydžov'
const CENTER={lat:'50.24144',lon:'15.49089',zoom:'17'}
const DESTINATION={lat:50.24144,lon:15.49089}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Nov%C3%BD-Byd%C5%BEov-kostel-svat%C3%A9ho-Vav%C5%99ince2022.jpg?width=1600',filePage:'https://commons.wikimedia.org/wiki/File:Nov%C3%BD-Byd%C5%BEov-kostel-svat%C3%A9ho-Vav%C5%99ince2022.jpg',author:'Ben Skála',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
const COUNTRY={cs:'Česká republika',de:'Tschechien',en:'Czechia',es:'Chequia',fr:'Tchéquie',it:'Cechia',nl:'Tsjechië'}
const LANGS={
  "cs": {
    "locale": "cs_CZ",
    "title": "Nový Bydžov – královské město s gotickým kostelem sv. Vavřince | Europe Explorer",
    "description": "Objevte Nový Bydžov, královské město založené roku 1305. Poznejte středověký půdorys, kostel sv. Vavřince, novogotickou radnici i starý židovský hřbitov.",
    "kicker": "Královské město s neobvyklým středověkým půdorysem",
    "lead": "Nový Bydžov si uchoval pravidelnou síť ulic kolem Masarykova náměstí. Gotický kostel sv. Vavřince, novogotická radnice i starý židovský hřbitov vyprávějí příběh města založeného roku 1305.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické centrum, památky i další místa v okolí.",
    "cta": "Prozkoumat Nový Bydžov na mapě",
    "storyTitle": "Město s pravidelným středověkým půdorysem",
    "factLabel": "Věděli jste?",
    "fact": "Studentské merendy se v Novém Bydžově konají v tradici, která podle města začala už roku 1750.",
    "imageAlt": "Gotický kostel svatého Vavřince v Novém Bydžově",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Nový Bydžov – historische Königsstadt an der Cidlina | Europe Explorer",
    "description": "Entdecken Sie Nový Bydžov mit mittelalterlichem Stadtgrundriss, St.-Laurentius-Kirche, neugotischem Rathaus und einem alten jüdischen Friedhof.",
    "kicker": "Eine Königsstadt mit mittelalterlichem Stadtplan",
    "lead": "Nový Bydžov bewahrt ein regelmäßiges Straßennetz rund um den Masaryk-Platz. Die gotische St.-Laurentius-Kirche, das neugotische Rathaus und der alte jüdische Friedhof erzählen von einer Stadtgründung im Jahr 1305.",
    "support": "Entdecken Sie das historische Zentrum, seine Bauwerke und weitere Orte in der Umgebung auf der Europe-Explorer-Karte.",
    "cta": "Nový Bydžov auf der Karte entdecken",
    "storyTitle": "Eine Stadt mit mittelalterlichem Grundriss",
    "factLabel": "Schon gewusst?",
    "fact": "Die studentischen Merenden gehen auf eine Tradition zurück, die laut Stadt bereits 1750 begann.",
    "imageAlt": "Gotische St.-Laurentius-Kirche in Nový Bydžov",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_GB",
    "title": "Nový Bydžov – a royal town with a medieval street plan | Europe Explorer",
    "description": "Explore Nový Bydžov, founded as a royal town in 1305, with its Gothic St Lawrence Church, Neo-Gothic town hall and historic Jewish cemetery.",
    "kicker": "A royal town shaped by a medieval plan",
    "lead": "Nový Bydžov has preserved its regular network of streets around Masaryk Square. The Gothic Church of St Lawrence, Neo-Gothic town hall and old Jewish cemetery tell the story of a royal town founded in 1305.",
    "support": "Explore the historic centre, its landmarks and other nearby places on the Europe Explorer map.",
    "cta": "Explore Nový Bydžov on the map",
    "storyTitle": "A town shaped by a medieval plan",
    "factLabel": "Did you know?",
    "fact": "The town’s student merendas are part of a tradition that, according to local sources, began in 1750.",
    "imageAlt": "Gothic Church of Saint Lawrence in Nový Bydžov",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Nový Bydžov – ciudad real de trazado medieval | Europe Explorer",
    "description": "Descubre Nový Bydžov, fundada como ciudad real en 1305, con su iglesia gótica de San Lorenzo, el ayuntamiento neogótico y el antiguo cementerio judío.",
    "kicker": "Una ciudad real con un plano medieval singular",
    "lead": "Nový Bydžov conserva una red regular de calles alrededor de la plaza Masaryk. La iglesia gótica de San Lorenzo, el ayuntamiento neogótico y el antiguo cementerio judío cuentan la historia de una ciudad real fundada en 1305.",
    "support": "Explora el centro histórico, sus monumentos y otros lugares cercanos en el mapa de Europe Explorer.",
    "cta": "Explorar Nový Bydžov en el mapa",
    "storyTitle": "Una ciudad trazada en la Edad Media",
    "factLabel": "¿Sabías que…?",
    "fact": "Las merendas estudiantiles de Nový Bydžov mantienen una tradición que, según fuentes locales, comenzó en 1750.",
    "imageAlt": "Iglesia gótica de San Lorenzo en Nový Bydžov",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Nový Bydžov – cité royale au plan médiéval | Europe Explorer",
    "description": "Découvrez Nový Bydžov, fondée comme ville royale en 1305 : église gothique Saint-Laurent, hôtel de ville néogothique et ancien cimetière juif.",
    "kicker": "Une cité royale au plan médiéval remarquable",
    "lead": "Nový Bydžov a conservé son réseau régulier de rues autour de la place Masaryk. L’église gothique Saint-Laurent, l’hôtel de ville néogothique et l’ancien cimetière juif racontent l’histoire d’une cité royale fondée en 1305.",
    "support": "Explorez le centre historique, ses monuments et les lieux des environs sur la carte Europe Explorer.",
    "cta": "Explorer Nový Bydžov sur la carte",
    "storyTitle": "Une ville conçue au Moyen Âge",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les fêtes étudiantes appelées merendy perpétuent une tradition qui, selon les sources locales, remonte à 1750.",
    "imageAlt": "Église gothique Saint-Laurent à Nový Bydžov",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Nový Bydžov – città reale dall’impianto medievale | Europe Explorer",
    "description": "Scopri Nový Bydžov, fondata come città reale nel 1305: la chiesa gotica di San Lorenzo, il municipio neogotico e l’antico cimitero ebraico.",
    "kicker": "Una città reale dal singolare impianto medievale",
    "lead": "Nový Bydžov conserva una regolare rete di strade attorno a piazza Masaryk. La chiesa gotica di San Lorenzo, il municipio neogotico e l’antico cimitero ebraico raccontano la storia della città reale fondata nel 1305.",
    "support": "Esplora il centro storico, i suoi monumenti e altri luoghi nei dintorni sulla mappa di Europe Explorer.",
    "cta": "Esplora Nový Bydžov sulla mappa",
    "storyTitle": "Una città progettata nel Medioevo",
    "factLabel": "Lo sapevi?",
    "fact": "Le merende studentesche di Nový Bydžov mantengono una tradizione che, secondo le fonti locali, risale al 1750.",
    "imageAlt": "Chiesa gotica di San Lorenzo a Nový Bydžov",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Nový Bydžov – koningsstad met een middeleeuwse plattegrond | Europe Explorer",
    "description": "Ontdek Nový Bydžov, in 1305 gesticht als koningsstad, met de gotische Sint-Laurentiuskerk, het neogotische stadhuis en de oude Joodse begraafplaats.",
    "kicker": "Een koningsstad met een middeleeuws stratenplan",
    "lead": "Nový Bydžov heeft het regelmatige stratenpatroon rond het Masarykplein behouden. De gotische Sint-Laurentiuskerk, het neogotische stadhuis en de oude Joodse begraafplaats vertellen het verhaal van een koningsstad uit 1305.",
    "support": "Ontdek het historische centrum, de bezienswaardigheden en andere plekken in de omgeving op de Europe Explorer-kaart.",
    "cta": "Ontdek Nový Bydžov op de kaart",
    "storyTitle": "Een stad met een middeleeuwse plattegrond",
    "factLabel": "Wist je dat?",
    "fact": "De studentikoze merenda-feesten zetten een traditie voort die volgens lokale bronnen in 1750 begon.",
    "imageAlt": "Gotische Sint-Laurentiuskerk in Nový Bydžov",
    "back": "Terug naar Europe Explorer"
  }
}
const STORIES={
  "cs": "Nový Bydžov se v písemných pramenech objevuje roku 1305, kdy jej listina krále Václava II. připomíná jako nově založené královské město na Cidlině. Pravidelná geometrická osnova se dodnes čte v půdorysu historického centra: Masarykovo náměstí obklopuje síť ulic. Nejstarší dominantou je kostel sv. Vavřince, budovaný v letech 1305–1311; jeho věž ukrývá zvon Median, jenž přežil ničivý požár. Roku 1569 se město vykoupilo z poddanství a získalo postavení královského věnného města. Tvář náměstí dotváří novogotická radnice z let 1862–1865 a mariánský morový sloup dokončený roku 1716. Jižně od centra leží židovský hřbitov založený roku 1520, jeden z nejstarších v Čechách. Nový Bydžov tak spojuje středověký plán s pamětí několika komunit.",
  "de": "Nový Bydžov erscheint 1305 in einer Urkunde König Wenzels II. als neu gegründete Königsstadt an der Cidlina. Der regelmäßige Grundriss prägt das historische Zentrum: Ein geordnetes Straßennetz umgibt den Masaryk-Platz. Das älteste Wahrzeichen ist die St.-Laurentius-Kirche, errichtet zwischen 1305 und 1311. Ihr Turm beherbergt die Glocke Median, die einen verheerenden Brand überstand. 1569 kaufte sich die Stadt aus der Untertänigkeit frei und wurde königliche Leibgedingestadt. Den Platz prägen das neugotische Rathaus von 1862 bis 1865 und die 1716 vollendete Mariensäule. Südlich liegt der 1520 angelegte jüdische Friedhof, einer der ältesten in Böhmen. Die Stadt vereint mittelalterliche Planung und vielfältige Erinnerungen.",
  "en": "Nový Bydžov first appears in written records in 1305, when a charter of King Wenceslas II refers to it as a newly founded royal town on the Cidlina. Its regular layout remains visible in the historic centre, where planned streets surround Masaryk Square. The oldest landmark is the Church of St Lawrence, built between 1305 and 1311. Its tower houses the Median bell, which survived a devastating fire. In 1569 the town bought its freedom from subjection and became a royal dowry town. The square is framed by a Neo-Gothic town hall built between 1862 and 1865 and a Marian plague column completed in 1716. South of the centre stands the Jewish cemetery, founded in 1520 and among the oldest in Bohemia. The town unites medieval planning with the memory of several communities.",
  "es": "Nový Bydžov aparece en documentos en 1305, cuando una carta del rey Wenceslao II lo menciona como nueva ciudad real junto al río Cidlina. Su trazado regular aún se reconoce en el centro histórico, donde las calles rodean la plaza Masaryk. El monumento más antiguo es la iglesia gótica de San Lorenzo, construida entre 1305 y 1311. Su torre conserva la campana Median, que sobrevivió a un incendio devastador. En 1569 la ciudad compró su libertad de la dependencia señorial y pasó a ser una ciudad real de dote. La plaza reúne el ayuntamiento neogótico (1862–1865) y la columna mariana, terminada en 1716. Al sur se encuentra el cementerio judío fundado en 1520, uno de los más antiguos de Bohemia. La ciudad conserva su trazado medieval y la memoria de varias comunidades.",
  "fr": "Nový Bydžov apparaît dans les sources en 1305, lorsqu’un acte du roi Venceslas II le mentionne comme une nouvelle ville royale sur la Cidlina. Son plan géométrique reste lisible dans le centre historique, où des rues ordonnées entourent la place Masaryk. Le monument le plus ancien est l’église gothique Saint-Laurent, construite entre 1305 et 1311. Sa tour abrite la cloche Median, qui a survécu à un incendie dévastateur. En 1569, la ville racheta sa dépendance seigneuriale et devint une ville royale dotale. La place réunit l’hôtel de ville néogothique (1862–1865) et la colonne mariale achevée en 1716. Au sud se trouve le cimetière juif fondé en 1520, l’un des plus anciens de Bohême. La ville unit un plan médiéval à la mémoire de plusieurs communautés.",
  "it": "Nový Bydžov compare nelle fonti nel 1305, quando un atto del re Venceslao II lo cita come nuova città reale lungo il fiume Cidlina. La pianta regolare è ancora leggibile nel centro storico, dove strade ordinate circondano piazza Masaryk. Il monumento più antico è la chiesa gotica di San Lorenzo, costruita tra il 1305 e il 1311. La torre custodisce la campana Median, sopravvissuta a un incendio devastante. Nel 1569 la città si riscattò dalla soggezione signorile e divenne una città reale dotale. La piazza ospita il municipio neogotico (1862–1865) e la colonna mariana, completata nel 1716. A sud si trova il cimitero ebraico fondato nel 1520, uno dei più antichi della Boemia. La città unisce un piano medievale e la memoria di diverse comunità.",
  "nl": "Nový Bydžov wordt in 1305 genoemd in een oorkonde van koning Wenceslaus II als nieuw gestichte koningsstad aan de Cidlina. De regelmatige stadsplattegrond is nog herkenbaar in het centrum, waar straten het Masarykplein omringen. Het oudste herkenningspunt is de gotische Sint-Laurentiuskerk, gebouwd tussen 1305 en 1311. In de toren hangt de klok Median, die een verwoestende brand overleefde. In 1569 kocht de stad zich vrij van de heerlijke afhankelijkheid en werd zij een koninklijke bruidsschatstad. Het plein wordt gekenmerkt door het neogotische stadhuis uit 1862–1865 en de Mariakolom tegen de pest, voltooid in 1716. Ten zuiden ligt de Joodse begraafplaats uit 1520, een van de oudste in Bohemen. De stad verbindt een middeleeuws plan met herinneringen aan meerdere gemeenschappen."
}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'CZ',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const breadcrumbItems=[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/czechia'},{'@type':'ListItem',position:2,name:NAME,item:canonical}]
 const jsonLd=[{'@context':'https://schema.org','@type':'City',name:NAME,description:t.description,url:canonical,image:PHOTO.src,geo:{'@type':'GeoCoordinates',latitude:DESTINATION.lat,longitude:DESTINATION.lon}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:breadcrumbItems}]
 const discoveryHtml=await destinationDiscoveryHtml(lang,'cz-novy-bydzov')
 const html=[
 '<!doctype html>','<html lang="'+lang+'">','<head>',
 '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
 '<title>'+escapeHtml(t.title)+'</title><meta name="description" content="'+escapeHtml(t.description)+'">',
 '<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'+alternates,
 '<meta name="robots" content="index,follow,max-image-preview:large">',
 '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+escapeHtml(t.title)+'"><meta property="og:description" content="'+escapeHtml(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:secure_url" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+escapeHtml(t.imageAlt)+'">',
 '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+PHOTO.src+'"><meta name="twitter:image:alt" content="'+escapeHtml(t.imageAlt)+'">',
 '<script type="application/ld+json">'+JSON.stringify(jsonLd)+'</script>','<style>',
 '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
 ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
 '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
 '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}',
 '.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d}.hero-media{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}',
 '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
 '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
 '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
 '</style>','</head>','<body><div class="shell">',
 '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER / DISCOVER</span></a><nav class="languages" aria-label="Language">'+languageLinks+'</nav></header>',
 '<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/czechia">'+escapeHtml(COUNTRY[lang])+'</a><span aria-hidden="true">›</span><span aria-current="page">'+NAME+'</span></nav>',
 '<div class="hero-grid"><div class="copy"><div class="kicker">'+escapeHtml(t.kicker)+'</div><h1>'+NAME+'</h1><p class="lead">'+escapeHtml(t.lead)+'</p><p class="map-support">'+escapeHtml(t.support)+'</p><a class="cta" href="'+mapUrl(lang)+'">'+escapeHtml(t.cta)+' <span aria-hidden="true">↗</span></a></div>',
 '<figure class="hero-media"><img class="hero-photo" src="'+PHOTO.src+'" width="5568" height="3712" alt="'+escapeHtml(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></section>',
 '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+escapeHtml(t.storyTitle)+'</h2><p>'+escapeHtml(STORIES[lang])+'</p><div class="fact"><strong>'+escapeHtml(t.factLabel)+'</strong> '+escapeHtml(t.fact)+'</div></article></section>',
 discoveryHtml,'</main>','<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">'+escapeHtml(t.back)+' ↗</a></footer>','</div></body></html>'
 ].join('\n')
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
