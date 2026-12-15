import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'
const SITE='https://europe-explorer.org'
const SLUG='/places/austria/eibiswald'
const DESTINATION_ID='at-eibiswald'
const CENTER={lat:'46.687975',lon:'15.248956',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY_PATH='/places/austria'
const REGION_PATH='/places/austria/steiermark'
const PHOTO={src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Eibiswald_Rathaus.jpeg/1280px-Eibiswald_Rathaus.jpeg',filePage:'https://commons.wikimedia.org/wiki/File:Eibiswald_Rathaus.jpeg',author:'Josef Moser',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/',width:1280,height:859}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
const LANGS={
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Štýrsko",
    "title": "Eibiswald – historické tržní městečko jižního Štýrska | Europe Explorer",
    "description": "Poznejte Eibiswald: historické náměstí, renesanční zámek, barokní kostel a průmyslové dědictví jižního Schilcherlandu.",
    "kicker": "Starý štýrský trh na cestě k Radlpassu",
    "lead": "Eibiswald spojuje protáhlé historické náměstí, renesanční zámek a kostel s románskými kořeny. Na jižním okraji západního Štýrska se tu potkává vinařská krajina s příběhem starého pohraničního trhu.",
    "support": "Objevte historické centrum Eibiswaldu a krajinu jižního Schilcherlandu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Eibiswald na mapě",
    "storyTitle": "Od středověkého trhu k průmyslovému dědictví",
    "factLabel": "Věděli jste?",
    "fact": "Název Eibiswald podle obecní kroniky neodkazuje na tis, ale na někdejší les patřící muži jménem Iwein.",
    "imageAlt": "Historická radnice Eibiswaldu na hlavním náměstí, tradiční štýrská budova s bílými okenicemi.",
    "story": "Eibiswald leží v jižním cípu západního Štýrska, v údolí Saggau mezi zalesněnými svahy Koralm a cestami k Radlpassu. Jeho příběh sahá hluboko do minulosti: kostel Panny Marie je doložen roku 1170, hrad Eibiswald roku 1265 a tržní osada roku 1290. Historické jádro vyrostlo podél cesty k průsmyku a dodnes si uchovává protáhlé hlavní náměstí s řadami domů chráněnými jako cenný celek. Farní kostel s románským jádrem získal po roce 1678 barokní podobu, zatímco renesanční zámek připomíná někdejší moc místní šlechty. V 19. století region formovala výroba železa, těžba uhlí a sklářství; jejich příběh přibližuje muzeum v Kloepferhausu. Krajinu jižního Schilcherlandu doplňují vinice a kaštanové háje dnes."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Steiermark",
    "title": "Eibiswald – historischer Marktort im südlichen Schilcherland | Europe Explorer",
    "description": "Entdecken Sie Eibiswald: den historischen Hauptplatz, das Renaissanceschloss, die Marienkirche und das industrielle Erbe der Südweststeiermark.",
    "kicker": "Ein historischer Markt am Weg zum Radlpass",
    "lead": "Eibiswald verbindet einen langen historischen Hauptplatz mit Renaissanceschloss und einer Kirche romanischen Ursprungs. Am südlichen Rand der Weststeiermark treffen Weinlandschaft und die Geschichte eines alten Grenzmarktes aufeinander.",
    "support": "Entdecken Sie den historischen Ortskern von Eibiswald und die Landschaft des südlichen Schilcherlands auf der Europe-Explorer-Karte.",
    "cta": "Eibiswald auf der Karte entdecken",
    "storyTitle": "Vom mittelalterlichen Markt zum industriellen Erbe",
    "factLabel": "Schon gewusst?",
    "fact": "Der Name Eibiswald geht laut Ortschronik nicht auf Eiben zurück, sondern auf einen einstigen Wald eines Mannes namens Iwein.",
    "imageAlt": "Das historische Rathaus von Eibiswald am Hauptplatz, ein traditionelles steirisches Gebäude mit weißen Fensterläden.",
    "story": "Eibiswald liegt im südlichen Teil der Weststeiermark, im Saggautal zwischen den bewaldeten Hängen der Koralpe und dem Radlpass. Seine Geschichte ist früh belegt: Die Marienkirche erscheint 1170 in einer Urkunde, die Burg 1265 und der Markt 1290. Der historische Ortskern entwickelte sich entlang der Straße zum Pass. Der Hauptplatz und die geschützten Häuserzeilen prägen das Bild. Die Pfarrkirche besitzt einen romanischen Kern und erhielt nach 1678 ihre barocke Erweiterung. Das Renaissanceschloss erinnert an die einstige Bedeutung der lokalen Herrschaft. Im 19. Jahrhundert prägten Eisenverarbeitung, Kohlebergbau und Glaserzeugung die Region; das Museum im Kloepferhaus bewahrt Zeugnisse dieser Arbeitswelt. Weinberge und Edelkastanienhaine prägen das südliche Schilcherland."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Styria",
    "title": "Eibiswald, Styria – a historic market town in the Schilcherland | Europe Explorer",
    "description": "Discover Eibiswald: its historic square, Renaissance castle, Baroque parish church and industrial heritage in southern West Styria.",
    "kicker": "A historic market town on the Radl Pass route",
    "lead": "Eibiswald brings together a long historic square, a Renaissance castle and a parish church with Romanesque roots. On the southern edge of West Styria, vineyard country meets the story of an old frontier market.",
    "support": "Explore Eibiswald’s historic centre and the southern Schilcherland landscape on the Europe Explorer map.",
    "cta": "Explore Eibiswald on the map",
    "storyTitle": "From medieval market to industrial heritage",
    "factLabel": "Did you know?",
    "fact": "According to the local chronicle, Eibiswald’s name refers not to yew trees but to a former woodland belonging to a man called Iwein.",
    "imageAlt": "Eibiswald’s historic town hall on the main square, a traditional Styrian building with white shutters.",
    "story": "Eibiswald lies in the southern West Styrian Saggau valley, between the wooded slopes of the Koralpe and the Radl Pass. Its history reaches back centuries: the church of St Mary appears in records in 1170, Eibiswald Castle in 1265, and the market settlement in 1290. The historic centre grew along the road to the pass. Its main square and historic buildings are protected. The parish church retains a Romanesque core and was enlarged in Baroque style after 1678, while the Renaissance castle recalls the influence of local noble families. In the nineteenth century, ironworking, coal mining and glassmaking shaped the local economy. The museum in the Kloepferhaus preserves objects and stories from that industrial past. Vineyards and sweet chestnut groves characterise the southern Schilcherland."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Estiria",
    "title": "Eibiswald – mercado histórico del sur de Estiria | Europe Explorer",
    "description": "Descubre Eibiswald: su plaza histórica, el castillo renacentista, la iglesia barroca y el patrimonio industrial del sur de Estiria.",
    "kicker": "Un mercado histórico junto al paso de Radl",
    "lead": "Eibiswald reúne una larga plaza histórica, un castillo renacentista y una iglesia parroquial de raíces románicas. En el extremo sur de Estiria occidental, los viñedos se mezclan con la historia de un antiguo mercado fronterizo.",
    "support": "Explora el centro histórico de Eibiswald y el paisaje del sur de Schilcherland en el mapa de Europe Explorer.",
    "cta": "Explorar Eibiswald en el mapa",
    "storyTitle": "Del mercado medieval al legado industrial",
    "factLabel": "¿Sabías que…?",
    "fact": "Según la crónica local, el nombre Eibiswald no alude a los tejos, sino a un antiguo bosque perteneciente a un hombre llamado Iwein.",
    "imageAlt": "El ayuntamiento histórico de Eibiswald en la plaza principal, un edificio tradicional de Estiria con contraventanas blancas.",
    "story": "Eibiswald se encuentra en el valle de Saggau, al sur de la Estiria occidental, entre las laderas boscosas de los Alpes de Koralpe y el paso de Radl. Su historia está documentada: la iglesia de Santa María aparece en 1170, el castillo en 1265 y el mercado en 1290. El núcleo histórico creció junto al camino del paso y conserva una plaza principal alargada con casas protegidas. La iglesia parroquial mantiene un núcleo románico y fue ampliada en estilo barroco después de 1678; el castillo renacentista recuerda a las antiguas familias señoriales. En el siglo XIX, la industria del hierro, la minería del carbón y la fabricación de vidrio marcaron la economía local. El museo de la Kloepferhaus conserva testimonios de ese pasado. Viñedos y castaños caracterizan el sur de Schilcherland."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Styrie",
    "title": "Eibiswald – ancien bourg de marché du sud de la Styrie | Europe Explorer",
    "description": "Découvrez Eibiswald : sa place historique, son château Renaissance, son église baroque et son patrimoine industriel en Styrie occidentale.",
    "kicker": "Un ancien marché sur la route du col du Radl",
    "lead": "Eibiswald associe une longue place historique, un château Renaissance et une église paroissiale aux origines romanes. Au sud de la Styrie occidentale, les vignobles côtoient l’histoire d’un ancien marché frontalier.",
    "support": "Explorez le centre historique d’Eibiswald et les paysages du sud du Schilcherland sur la carte Europe Explorer.",
    "cta": "Explorer Eibiswald sur la carte",
    "storyTitle": "Du marché médiéval à l’héritage industriel",
    "factLabel": "Le saviez-vous ?",
    "fact": "Selon la chronique locale, le nom Eibiswald ne vient pas de l’if, mais d’un ancien bois appartenant à un homme nommé Iwein.",
    "imageAlt": "L’hôtel de ville historique d’Eibiswald sur la place principale, bâtiment traditionnel styrien aux volets blancs.",
    "story": "Eibiswald se situe dans la vallée de la Saggau, au sud de la Styrie occidentale, entre les versants boisés de la Koralpe et le col du Radl. Son histoire est attestée depuis des siècles : l’église Sainte-Marie apparaît dans un document de 1170, le château en 1265 et le bourg en 1290. Le centre ancien s’est développé le long de la route du col et conserve une longue place principale bordée de maisons protégées. L’église paroissiale garde un noyau roman, agrandi dans le style baroque après 1678 ; le château Renaissance rappelle les anciennes familles seigneuriales. Au XIXe siècle, le travail du fer, l’extraction du charbon et la verrerie ont marqué l’économie locale. Le musée de la Kloepferhaus en conserve des témoignages. Vignobles et châtaigneraies dessinent le sud du Schilcherland."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Stiria",
    "title": "Eibiswald – borgo storico nel sud della Stiria | Europe Explorer",
    "description": "Scopri Eibiswald: la piazza storica, il castello rinascimentale, la chiesa barocca e il patrimonio industriale della Stiria occidentale.",
    "kicker": "Un antico mercato sulla strada del passo del Radl",
    "lead": "Eibiswald riunisce una lunga piazza storica, un castello rinascimentale e una chiesa parrocchiale dalle radici romaniche. Nel sud della Stiria occidentale, i vigneti incontrano la storia di un antico borgo di confine.",
    "support": "Esplora il centro storico di Eibiswald e il paesaggio del sud dello Schilcherland sulla mappa di Europe Explorer.",
    "cta": "Esplora Eibiswald sulla mappa",
    "storyTitle": "Dal mercato medievale all’eredità industriale",
    "factLabel": "Lo sapevi?",
    "fact": "Secondo la cronaca locale, il nome Eibiswald non deriva dai tassi, ma da un antico bosco appartenuto a un uomo chiamato Iwein.",
    "imageAlt": "Il municipio storico di Eibiswald sulla piazza principale, edificio tradizionale stiriano con persiane bianche.",
    "story": "Eibiswald si trova nella valle della Saggau, nel sud della Stiria occidentale, tra i pendii boscosi della Koralpe e il passo del Radl. La sua storia è documentata: la chiesa di Santa Maria compare in un atto del 1170, il castello nelle fonti del 1265 e il borgo di mercato nel 1290. Il centro storico si sviluppò lungo la strada del passo e conserva una piazza principale e case tutelate. La chiesa parrocchiale mantiene un nucleo romanico, ampliato in stile barocco dopo il 1678; il castello rinascimentale ricorda le antiche famiglie nobiliari. Nell’Ottocento la lavorazione del ferro, l’estrazione del carbone e la produzione del vetro segnarono l’economia locale. Il museo nella Kloepferhaus ne custodisce le testimonianze. Vigneti e castagneti caratterizzano il sud dello Schilcherland."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Stiermarken",
    "title": "Eibiswald – historisch marktstadje in Zuid-Stiermarken | Europe Explorer",
    "description": "Ontdek Eibiswald: het historische marktplein, het renaissancekasteel, de barokke kerk en het industriële erfgoed van West-Stiermarken.",
    "kicker": "Een historische markt aan de route naar de Radlpas",
    "lead": "Eibiswald brengt een lang historisch marktplein, een renaissancekasteel en een parochiekerk met romaanse wortels samen. In het zuiden van West-Stiermarken ontmoeten wijngaarden en de geschiedenis van een oude grensmarkt elkaar.",
    "support": "Ontdek het historische centrum van Eibiswald en het zuidelijke Schilcherland op de Europe Explorer-kaart.",
    "cta": "Ontdek Eibiswald op de kaart",
    "storyTitle": "Van middeleeuwse markt tot industrieel erfgoed",
    "factLabel": "Wist je dat?",
    "fact": "Volgens de plaatselijke kroniek verwijst de naam Eibiswald niet naar taxusbomen, maar naar een voormalig bos van een man die Iwein heette.",
    "imageAlt": "Het historische raadhuis van Eibiswald aan het marktplein, een traditioneel gebouw in Stiermarken met witte luiken.",
    "story": "Eibiswald ligt in het Saggau-dal in het zuiden van West-Stiermarken, tussen de beboste hellingen van de Koralpe en de Radlpas. De geschiedenis gaat eeuwen terug: de Mariakerk wordt al in 1170 genoemd, het kasteel in bronnen uit 1265 en de marktplaats in 1290. De historische kern groeide langs de weg naar de pas. Het langgerekte marktplein en de aaneengesloten huizenrijen zijn beschermd als waardevol dorpsgezicht. De parochiekerk heeft een romaanse kern en kreeg na 1678 een barokke uitbreiding; het renaissancekasteel herinnert aan vroegere adellijke families. In de negentiende eeuw bepaalden ijzerbewerking, steenkoolwinning en glasproductie de economie. Het museum in het Kloepferhaus bewaart verhalen uit die tijd. Wijngaarden en tamme kastanjebossen kenmerken het zuidelijke Schilcherland."
  }
}

function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'AT',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const breadcrumb='<nav aria-label="Breadcrumb" class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+escapeHtml(t.country)+'</a><span aria-hidden="true">›</span><a href="/'+lang+REGION_PATH+'">'+escapeHtml(t.region)+'</a><span aria-hidden="true">›</span><span aria-current="page">Eibiswald</span></nav>'
 const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Eibiswald',containedInPlace:{'@type':'AdministrativeArea',name:t.region},description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:46.68616,longitude:15.2435}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Eibiswald',item:canonical}]}]
 const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
 const html=`<!doctype html><html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Eibiswald</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>${discovery}</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang==='cs'?'Zpět na Europe Explorer':lang==='de'?'Zurück zu Europe Explorer':lang==='en'?'Back to Europe Explorer':lang==='es'?'Volver a Europe Explorer':lang==='fr'?'Retour à Europe Explorer':lang==='it'?'Torna a Europe Explorer':'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
