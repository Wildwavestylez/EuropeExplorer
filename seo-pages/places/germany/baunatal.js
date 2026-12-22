import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/baunatal'
const CENTER={lat:'51.2518',lon:'9.4154',zoom:'15'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Volkswagenwerk_Baunatal%2C_1%2C_Baunatal%2C_Landkreis_Kassel.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Volkswagenwerk_Baunatal,_1,_Baunatal,_Landkreis_Kassel.jpg","author":"GeorgDerReisende","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"}
const REGION={"cs":"Hesensko","de":"Hessen","en":"Hesse","es":"Hesse","fr":"Hesse","it":"Assia","nl":"Hessen"}
const LANGS={
  cs:{
    locale:'cs_CZ',title:'Baunatal – město Volkswagenu, zelených parků a starých vesnic | Europe Explorer',
    description:'Poznejte Baunatal u Kasselu: mladé město vzniklé ze sedmi obcí, automobilový závod Volkswagen, 50hektarový Stadtpark a prehistorický menhir Hünstein.',
    kicker:'Mladé město, kde průmyslová současnost vyrůstá ze starých vesnic',
    lead:'Baunatal vznikl teprve v roce 1966, ale jeho příběh sahá hluboko do minulosti. Sedm původních vesnic, obří závod Volkswagen, zelený městský park a staré kamenné památky tu vytvářejí nečekaně pestrý celek.',
    support:'Prozkoumejte Baunatal, jeho historické čtvrti, městský park i zajímavosti v okolí na mapě Europe Exploreru.',
    cta:'Prozkoumat Baunatal',storyTitle:'Sedm vesnic, jeden automobilový příběh a krajina s dávnou pamětí',
    story:'Baunatal je dnes moderním městem na jižním okraji Kasselu, jeho kořeny však leží v sedmi samostatných vesnicích s vlastní historií. Zlom nastal roku 1957, kdy Volkswagen převzal areál bývalých leteckých závodů Henschel a začal zde budovat velký průmyslový provoz. Obec Baunatal vznikla v roce 1964 a městem se stala roku 1966. Závod dodnes patří k nejvýznamnějším průmyslovým a logistickým centrům regionu. Mezi novými čtvrtěmi ale zůstávají hrázděné domy, staré návsi a úzké uličky někdejších obcí. V Großenritte připomíná dávné osídlení Hünstein, asi dvoumetrový menhir z křemence a nejstarší kulturní památka Baunatalu. Město má i zelenou tvář: padesátihektarový Stadtpark nabízí sport, odpočinek a sochařskou stezku podél řeky Bauna. Baunatal tak spojuje průmyslovou současnost, místní tradice a každodenní život v zeleni.',
    factLabel:'Věděli jste?',fact:'Hünstein v Großenritte je asi dva metry vysoký menhir z křemence a město jej označuje za nejstarší kulturní památku Baunatalu.',
    imageAlt:'Osvětlený závod Volkswagen v Baunatalu při večerním pohledu z Kasselu',back:'Zpět na Europe Explorer'
  },
  de:{
    locale:'de_DE',title:'Baunatal – Volkswagenstadt, grüne Parks und alte Dorfkerne | Europe Explorer',
    description:'Entdecken Sie Baunatal bei Kassel: die 1966 aus sieben Gemeinden entstandene Stadt, das Volkswagenwerk, den 50 Hektar großen Stadtpark und den Menhir Hünstein.',
    kicker:'Eine junge Stadt, deren industrielle Gegenwart auf alten Dörfern aufbaut',
    lead:'Baunatal wurde erst 1966 zur Stadt, doch seine Geschichte reicht viel weiter zurück. Sieben historische Dörfer, das große Volkswagenwerk, ein weitläufiger Stadtpark und uralte steinerne Zeugnisse prägen einen ungewöhnlichen Mix.',
    support:'Entdecken Sie Baunatal, seine historischen Ortsteile, den Stadtpark und besondere Plätze in der Umgebung auf der Europe-Explorer-Karte.',
    cta:'Baunatal entdecken',storyTitle:'Sieben Dörfer, eine Automobilgeschichte und eine Landschaft mit tiefen Wurzeln',
    story:'Baunatal wirkt heute wie eine moderne Stadt am südlichen Rand Kassels, seine Wurzeln liegen jedoch in sieben eigenständigen Dörfern mit langer Geschichte. Der Wandel begann 1957, als Volkswagen das Gelände der ehemaligen Henschel-Flugmotorenwerke übernahm und hier einen großen Industriestandort aufbaute. Die Gemeinde Baunatal entstand 1964, Stadtrecht erhielt sie 1966. Das Werk zählt bis heute zu den bedeutenden Industrie- und Logistikstandorten der Region. Zwischen neueren Wohnvierteln sind alte Fachwerkhäuser, Dorfplätze und schmale Gassen erhalten geblieben. In Großenritte erinnert der Hünstein an eine viel frühere Besiedlung: Der etwa zwei Meter hohe Quarzit-Menhir gilt als ältestes Kulturdenkmal Baunatals. Auch die grüne Seite überrascht. Der rund 50 Hektar große Stadtpark bietet Sport, Erholung und einen Skulpturenpfad entlang der Bauna. So verbindet Baunatal Industrie, lokale Tradition und ein Leben im Grünen.',
    factLabel:'Schon gewusst?',fact:'Der Hünstein in Großenritte ist ein etwa zwei Meter hoher Quarzit-Menhir und gilt als ältestes Kulturdenkmal Baunatals.',
    imageAlt:'Das beleuchtete Volkswagenwerk in Baunatal am Abend, vom Kasseler documenta urbana Gebiet aus gesehen',back:'Zurück zu Europe Explorer'
  },
  en:{
    locale:'en_US',title:'Baunatal – Volkswagen town, green parks and historic village roots | Europe Explorer',
    description:'Explore Baunatal near Kassel: a young city formed from seven villages, the Volkswagen plant, a 50-hectare city park and the prehistoric Hünstein menhir.',
    kicker:'A young city built around industry, old villages and green spaces',
    lead:'Baunatal became a city only in 1966, yet its story reaches much further back. Seven historic villages, a major Volkswagen factory, a spacious city park and ancient stone heritage make for a distinctive mix.',
    support:'Explore Baunatal, its historic districts, city park and local points of interest on the Europe Explorer map.',
    cta:'Explore Baunatal',storyTitle:'Seven villages, an automotive story and a landscape with ancient roots',
    story:'Baunatal looks like a modern town on the southern edge of Kassel, yet its roots lie in seven independent villages with long histories. The turning point came in 1957, when Volkswagen acquired the site of the former Henschel aircraft-engine works and began building a major industrial plant. The municipality formed in 1964 and became a city in 1966. Today the factory remains one of the region’s important industrial and logistics centres. Old half-timbered houses, village squares and quiet lanes still survive among newer neighbourhoods. In Großenritte, the Hünstein recalls a much earlier past: this roughly two-metre quartzite menhir is considered Baunatal’s oldest cultural monument. The town also has a green side. Its 50-hectare Stadtpark offers sports, recreation and a sculpture trail along the Bauna River. Baunatal brings together industrial energy, local heritage and everyday life close to nature.',
    factLabel:'Did you know?',fact:'The Hünstein in Großenritte is a roughly two-metre quartzite menhir and is regarded as Baunatal’s oldest cultural monument.',
    imageAlt:'The illuminated Volkswagen factory in Baunatal at dusk, seen from Kassel',back:'Back to Europe Explorer'
  },
  es:{
    locale:'es_ES',title:'Baunatal – ciudad de Volkswagen, parques verdes y raíces rurales | Europe Explorer',
    description:'Descubre Baunatal, cerca de Kassel: una ciudad creada en 1966 a partir de siete pueblos, la fábrica Volkswagen, un parque de 50 hectáreas y el menhir Hünstein.',
    kicker:'Una ciudad joven entre la industria moderna, pueblos históricos y espacios verdes',
    lead:'Baunatal obtuvo el título de ciudad en 1966, aunque su historia es mucho más antigua. Siete pueblos tradicionales, una gran fábrica Volkswagen, un parque urbano y vestigios de piedra milenarios forman un conjunto singular.',
    support:'Explora Baunatal, sus barrios históricos, el parque urbano y los lugares de interés cercanos en el mapa de Europe Explorer.',
    cta:'Explorar Baunatal',storyTitle:'Siete pueblos, una historia automovilística y un paisaje de raíces antiguas',
    story:'Baunatal parece una ciudad moderna al sur de Kassel, pero sus raíces se encuentran en siete pueblos independientes con una larga historia. El cambio decisivo llegó en 1957, cuando Volkswagen adquirió los terrenos de la antigua fábrica de motores aeronáuticos Henschel y comenzó a crear allí un gran centro industrial. El municipio se formó en 1964 y obtuvo el título de ciudad en 1966. La fábrica sigue siendo uno de los principales centros industriales y logísticos de la región. Entre los barrios nuevos aún sobreviven casas entramadas, plazas y callejuelas de los antiguos pueblos. En Großenritte, el Hünstein recuerda un pasado remoto: este menhir de cuarcita de unos dos metros se considera el monumento cultural más antiguo de Baunatal. La ciudad también tiene un lado verde. El Stadtpark, de 50 hectáreas, reúne deporte, descanso y un sendero de esculturas junto al río Bauna. Baunatal combina industria, tradición local y vida cotidiana cerca de la naturaleza.',
    factLabel:'¿Sabías que…?',fact:'El Hünstein de Großenritte es un menhir de cuarcita de unos dos metros y se considera el monumento cultural más antiguo de Baunatal.',
    imageAlt:'La fábrica Volkswagen iluminada al anochecer en Baunatal, vista desde Kassel',back:'Volver a Europe Explorer'
  },
  fr:{
    locale:'fr_FR',title:'Baunatal – ville Volkswagen, parcs verdoyants et villages anciens | Europe Explorer',
    description:'Découvrez Baunatal près de Kassel : une ville créée en 1966 à partir de sept villages, l’usine Volkswagen, un parc de 50 hectares et le menhir Hünstein.',
    kicker:'Une jeune ville entre industrie moderne, villages historiques et espaces verts',
    lead:'Baunatal n’est devenue une ville qu’en 1966, mais son histoire est bien plus ancienne. Sept villages, une grande usine Volkswagen, un vaste parc urbain et des vestiges de pierre très anciens composent un paysage étonnant.',
    support:'Explorez Baunatal, ses quartiers historiques, son parc urbain et les lieux intéressants des environs sur la carte Europe Explorer.',
    cta:'Découvrir Baunatal',storyTitle:'Sept villages, une histoire automobile et un paysage aux racines anciennes',
    story:'Baunatal semble être une ville moderne au sud de Kassel, mais ses origines remontent à sept villages indépendants, chacun doté d’une longue histoire. Le tournant survient en 1957, lorsque Volkswagen acquiert le site des anciennes usines de moteurs d’avion Henschel pour y développer un grand établissement industriel. La commune est créée en 1964 et devient une ville en 1966. Aujourd’hui, l’usine reste l’un des principaux pôles industriels et logistiques de la région. Des maisons à colombages, des places de village et des ruelles anciennes subsistent au milieu des quartiers récents. À Großenritte, le Hünstein rappelle un passé bien plus lointain : ce menhir de quartzite d’environ deux mètres est considéré comme le plus ancien monument culturel de Baunatal. La ville possède aussi un visage vert. Son Stadtpark de 50 hectares accueille sport, détente et parcours de sculptures le long de la Bauna. Baunatal réunit industrie, traditions locales et vie quotidienne proche de la nature.',
    factLabel:'Le saviez-vous ?',fact:'Le Hünstein de Großenritte est un menhir de quartzite d’environ deux mètres, considéré comme le plus ancien monument culturel de Baunatal.',
    imageAlt:'L’usine Volkswagen illuminée au crépuscule à Baunatal, vue depuis Kassel',back:'Retour à Europe Explorer'
  },
  it:{
    locale:'it_IT',title:'Baunatal – città Volkswagen, parchi verdi e antichi villaggi | Europe Explorer',
    description:'Scopri Baunatal vicino a Kassel: città nata nel 1966 da sette comuni, lo stabilimento Volkswagen, un parco urbano di 50 ettari e il menhir Hünstein.',
    kicker:'Una città giovane tra industria moderna, villaggi storici e verde',
    lead:'Baunatal è diventata città solo nel 1966, ma la sua storia è molto più antica. Sette villaggi, un grande stabilimento Volkswagen, un parco urbano e antiche testimonianze di pietra creano un insieme sorprendente.',
    support:'Esplora Baunatal, i quartieri storici, il parco cittadino e i luoghi interessanti nei dintorni sulla mappa Europe Explorer.',
    cta:'Esplora Baunatal',storyTitle:'Sette villaggi, una storia automobilistica e un paesaggio dalle radici antiche',
    story:'Baunatal sembra una città moderna a sud di Kassel, ma le sue origini risalgono a sette villaggi indipendenti, ciascuno con una lunga storia. La svolta arrivò nel 1957, quando Volkswagen acquistò l’area delle ex fabbriche di motori aeronautici Henschel per svilupparvi un grande stabilimento. Il comune nacque nel 1964 e ottenne il titolo di città nel 1966. Oggi la fabbrica è uno dei principali centri industriali e logistici della regione. Tra i quartieri recenti sopravvivono case a graticcio, piazze e vicoli degli antichi borghi. A Großenritte, l’Hünstein ricorda un passato remoto: questo menhir di quarzite alto circa due metri è considerato il più antico monumento culturale di Baunatal. La città ha anche un volto verde. Lo Stadtpark di 50 ettari offre sport, relax e un percorso di sculture lungo la Bauna. Baunatal unisce industria, tradizioni locali e vita quotidiana a contatto con la natura.',
    factLabel:'Lo sapevi?',fact:'L’Hünstein di Großenritte è un menhir di quarzite alto circa due metri, considerato il più antico monumento culturale di Baunatal.',
    imageAlt:'Lo stabilimento Volkswagen illuminato al crepuscolo a Baunatal, visto da Kassel',back:'Torna a Europe Explorer'
  },
  nl:{
    locale:'nl_NL',title:'Baunatal – Volkswagenstad, groene parken en oude dorpskernen | Europe Explorer',
    description:'Ontdek Baunatal bij Kassel: een stad die in 1966 uit zeven dorpen ontstond, de Volkswagenfabriek, een stadspark van 50 hectare en de menhir Hünstein.',
    kicker:'Een jonge stad tussen moderne industrie, historische dorpen en groen',
    lead:'Baunatal kreeg pas in 1966 stadsrechten, maar de geschiedenis gaat veel verder terug. Zeven oude dorpen, een grote Volkswagenfabriek, een ruim stadspark en eeuwenoude stenen sporen vormen een bijzondere combinatie.',
    support:'Verken Baunatal, de historische wijken, het stadspark en interessante plekken in de omgeving op de Europe Explorer-kaart.',
    cta:'Ontdek Baunatal',storyTitle:'Zeven dorpen, een autogeschiedenis en een landschap met oude wortels',
    story:'Baunatal lijkt een moderne stad ten zuiden van Kassel, maar de wortels liggen in zeven zelfstandige dorpen met elk een lange geschiedenis. De grote verandering begon in 1957, toen Volkswagen het terrein van de voormalige Henschel-vliegtuigmotorenfabriek overnam en hier een omvangrijke productielocatie ontwikkelde. De gemeente ontstond in 1964 en kreeg in 1966 stadsrechten. De fabriek is nog altijd een belangrijk industrie- en logistiek centrum in de regio. Tussen nieuwere wijken zijn oude vakwerkhuizen, dorpspleinen en smalle straatjes bewaard gebleven. In Großenritte herinnert de Hünstein aan een veel ouder verleden: deze ongeveer twee meter hoge kwartsietmenhir geldt als het oudste cultuurmonument van Baunatal. De stad heeft ook een groene kant. Het 50 hectare grote Stadtpark biedt sport, ontspanning en een beeldenroute langs de Bauna. Baunatal brengt industrie, lokale tradities en leven dicht bij de natuur samen.',
    factLabel:'Wist je dat?',fact:'De Hünstein in Großenritte is een ongeveer twee meter hoge kwartsietmenhir en geldt als het oudste cultuurmonument van Baunatal.',
    imageAlt:'De verlichte Volkswagenfabriek in Baunatal bij schemering, gezien vanuit Kassel',back:'Terug naar Europe Explorer'
  }
}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'DE',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){
 const lang=SUPPORTED.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():null
 if(!lang)return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const countryName={cs:'Německo',de:'Deutschland',en:'Germany',es:'Alemania',fr:'Allemagne',it:'Germania',nl:'Duitsland'}[lang]
 const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Baunatal',containedInPlace:{'@type':'AdministrativeArea',name:'Hesse, Germany'},description:t.description,url:canonical},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:countryName,item:SITE+'/'+lang+'/places/germany'},{'@type':'ListItem',position:2,name:REGION[lang],item:SITE+'/'+lang+'/places/germany/hessen'},{'@type':'ListItem',position:3,name:'Baunatal',item:canonical}]}]
 const relatedHtml=await destinationDiscoveryHtml(lang,'de-baunatal')
 const html=\`<!doctype html><html lang="\${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>\${escapeHtml(t.title)}</title><meta name="description" content="\${escapeHtml(t.description)}"><link rel="canonical" href="\${canonical}"><link rel="alternate" hreflang="x-default" href="\${SITE}/en\${SLUG}">\${alternates}<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="\${t.locale}"><meta property="og:title" content="\${escapeHtml(t.title)}"><meta property="og:description" content="\${escapeHtml(t.description)}"><meta property="og:url" content="\${canonical}"><meta property="og:image" content="\${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="\${PHOTO.src}">
<script type="application/ld+json">\${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1500px;margin:auto;padding:0 24px}.topbar{display:flex;align-items:center;justify-content:space-between;padding:22px 0;border-bottom:1px solid #293849}.brand{font:800 22px Manrope,sans-serif;color:#f2b544;text-decoration:none;letter-spacing:-.04em}.nav{display:flex;gap:8px;flex-wrap:wrap}.nav a{color:#b8c5d2;text-decoration:none;padding:7px 9px;font:500 12px 'DM Mono',monospace}.nav a.active{color:#f2b544}.crumb{font:12px 'DM Mono',monospace;color:#93a5b8;margin:26px 0 18px}.crumb a{color:#f2b544;text-decoration:none}.hero{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:40px;align-items:center;padding:16px 0 36px}.eyebrow{font:12px 'DM Mono',monospace;color:#f2b544;text-transform:uppercase;letter-spacing:.1em}.kicker{font:600 16px Manrope,sans-serif;color:#b8c5d2;margin:14px 0}.hero h1{font:800 clamp(38px,6vw,72px)/1.02 Manrope,sans-serif;letter-spacing:-.055em;margin:10px 0 18px}.lead{font-size:18px;line-height:1.6;color:#d4dde6;max-width:680px}.support{font-size:14px;line-height:1.6;color:#9eafc0;margin:20px 0}.cta{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:14px 22px;border-radius:8px;background:#f2b544;color:#172434;font-weight:700;text-decoration:none}.photo{width:100%;height:auto;display:block;border-radius:12px;border:1px solid #344456}.story{max-width:850px;padding:34px 0 48px;border-top:1px solid #293849}.story h2,.related h2{font:700 28px Manrope,sans-serif;color:#f2b544}.story p{font-size:17px;line-height:1.8;color:#d4dde6}.fact{margin:24px 0;padding:20px 24px;border-left:3px solid #f2b544;background:#17283a}.fact h3{margin:0 0 8px;color:#f2b544;font:600 14px 'DM Mono',monospace}.fact p{margin:0;color:#d4dde6;line-height:1.65}.footer{border-top:1px solid #293849;padding:24px 0;color:#8294a8;font-size:12px}.footer a{color:#f2b544}@media(max-width:800px){.hero{grid-template-columns:1fr;gap:24px;padding-top:0}.hero h1{font-size:42px}.lead{font-size:16px}.photo{order:2}.topbar{align-items:flex-start;gap:12px;flex-direction:column}.shell{padding:0 18px}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">EUROPE EXPLORER</a><nav class="nav" aria-label="Language">\${languageLinks}</nav></header>
<nav class="crumb" aria-label="Breadcrumb"><a href="/\${lang}/places/germany">\${escapeHtml(countryName)}</a> / <a href="/\${lang}/places/germany/hessen">\${escapeHtml(REGION[lang])}</a> / Baunatal</nav>
<main><section class="hero"><div><div class="eyebrow">\${escapeHtml(countryName)} · \${escapeHtml(REGION[lang])}</div><p class="kicker">\${escapeHtml(t.kicker)}</p><h1>Baunatal</h1><p class="lead">\${escapeHtml(t.lead)}</p><p class="support">\${escapeHtml(t.support)}</p><a class="cta" href="\${mapUrl(lang)}">\${escapeHtml(t.cta)} ↗</a></div><img class="photo" src="\${PHOTO.src}" alt="\${escapeHtml(t.imageAlt)}" width="3264" height="2448" fetchpriority="high"></section>
<section class="story"><h2>\${escapeHtml(t.storyTitle)}</h2><p>\${escapeHtml(t.story)}</p><aside class="fact"><h3>\${escapeHtml(t.factLabel)}</h3><p>\${escapeHtml(t.fact)}</p></aside></section>\${relatedHtml}</main>
<footer class="footer">Europe Explorer · <a href="/">\${escapeHtml(t.back)}</a> · <a href="\${PHOTO.filePage}">Photo: \${escapeHtml(PHOTO.author)}</a> · <a href="\${PHOTO.licenseUrl}">\${escapeHtml(PHOTO.license)}</a></footer></div></body></html>\`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300'}})
}
