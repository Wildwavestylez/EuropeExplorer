const SITE='https://europe-explorer.org'
const SLUG='/places/germany/veste-coburg'
const CENTER={lat:'50.263889',lon:'10.981389',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY={cs:'Německo',de:'Deutschland',en:'Germany',es:'Alemania',fr:'Allemagne',it:'Germania',nl:'Duitsland'}
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Coburg-Veste-20-2018-gje.jpg?width=1800',filePage:'https://commons.wikimedia.org/wiki/File:Coburg-Veste-20-2018-gje.jpg',author:'Gerd Eichmann',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
const LANGS={
  "cs": {
    "locale": "cs_DE",
    "name": "Veste Coburg",
    "title": "Veste Coburg – pevnost zvaná Francká koruna | Europe Explorer",
    "description": "Objevte Veste Coburg, mohutnou pevnost nad městem Coburg. Lutherův pobyt roku 1530, vévodské sbírky, bastiony a výhledy na Horní Franky.",
    "kicker": "Francká koruna nad vévodským městem",
    "lead": "Veste Coburg se zvedá nad městem jako mohutná kamenná koruna. Rozsáhlá pevnost, poprvé písemně doložená roku 1056, chránila strategický bod a později se stala významnou zastávkou dějin reformace i sídlem mimořádných vévodských uměleckých sbírek.",
    "support": "Otevřete mapu Europe Exploreru přímo u Veste Coburg a prozkoumejte pevnost, její nádvoří i historické město pod ní.",
    "cta": "Prozkoumat Veste Coburg na mapě",
    "storyTitle": "Pevnost, kde Luther pracoval na překladu Bible",
    "factLabel": "Věděli jste?",
    "fact": "Martin Luther pobýval na Veste Coburg v roce 1530 a pracoval zde na překladu Bible.",
    "imageAlt": "Rozsáhlá historická pevnost Veste Coburg s věžemi a hradbami nad městem",
    "back": "Zpět na průvodce Coburgem",
    "story": "Veste Coburg je poprvé písemně doložena roku 1056. Roku 1353 přešla do držení rodu Wettinů a její strategická poloha vedla k rozsáhlému opevňování. Vznikl jeden z největších hradních komplexů Německa, jehož hradby a bašty dodnes dominují krajině. Roku 1530 zde Martin Luther pobýval během říšského sněmu v Augsburgu a pracoval na překladu Bible. V 19. století vévoda Ernst I. podpořil obnovu pevnosti a architekt Karl Alexander von Heideloff ji proměnil v duchu romantické novogotiky. Od roku 1906 pokračoval v úpravách hradní historik Bodo Ebhardt. Dnes Veste uchovává umělecké a kulturněhistorické sbírky coburských vévodů: grafiku, zbraně, sklo, kočáry i díla starých německých mistrů. Pevnost tak spojuje vojenskou architekturu, reformaci a někdejší vévodskou reprezentaci."
  },
  "de": {
    "locale": "de_DE",
    "name": "Veste Coburg",
    "title": "Veste Coburg – die Fränkische Krone | Europe Explorer",
    "description": "Entdecken Sie die mächtige Veste Coburg: ihre Geschichte seit 1056, Luthers Aufenthalt 1530, herzogliche Kunstsammlungen und weite Ausblicke.",
    "kicker": "Die Fränkische Krone über der Residenzstadt",
    "lead": "Die Veste Coburg erhebt sich wie eine steinerne Krone über der Stadt. Die weitläufige Festung wurde 1056 erstmals urkundlich erwähnt und prägte einen strategischen Ort. Später wurde sie zu einem bedeutenden Schauplatz der Reformationsgeschichte und beherbergt heute außergewöhnliche herzogliche Kunstsammlungen.",
    "support": "Öffnen Sie die Europe-Explorer-Karte direkt an der Veste Coburg und entdecken Sie Festung, Höfe und die historische Stadt darunter.",
    "cta": "Veste Coburg auf der Karte entdecken",
    "storyTitle": "Eine Festung, in der Luther an der Bibelübersetzung arbeitete",
    "factLabel": "Schon gewusst?",
    "fact": "Martin Luther hielt sich 1530 auf der Veste Coburg auf und arbeitete dort an seiner Bibelübersetzung.",
    "imageAlt": "Die mächtige historische Festungsanlage Veste Coburg mit Türmen und Wehrmauern über der Stadt",
    "back": "Zurück zum Coburg-Stadtführer",
    "story": "Die Veste Coburg wird 1056 erstmals urkundlich erwähnt. 1353 kam sie an das Haus Wettin; ihre strategische Lage führte zu einem umfassenden Ausbau. Es entstand eine der größten Burganlagen Deutschlands, deren Mauern und Bastionen bis heute die Landschaft beherrschen. 1530 wohnte Martin Luther während des Augsburger Reichstags längere Zeit hier und arbeitete an seiner Bibelübersetzung. Im 19. Jahrhundert förderte Herzog Ernst I. die Erneuerung; Karl Alexander von Heideloff gestaltete die Veste im Geist der Burgenromantik neugotisch um. Ab 1906 führte Burgenhistoriker Bodo Ebhardt weitere Veränderungen durch. Heute beherbergt die Anlage die Kunst- und kulturhistorischen Sammlungen der Coburger Herzöge: Grafik, Jagdwaffen, Glas, Kutschen und Werke bedeutender altdeutscher Meister. So verbindet die Festung Wehrgeschichte, Reformation und höfische Kultur."
  },
  "en": {
    "locale": "en_DE",
    "name": "Veste Coburg",
    "title": "Veste Coburg – the Franconian Crown fortress | Europe Explorer",
    "description": "Explore Veste Coburg, the vast fortress above Coburg: its history since 1056, Martin Luther’s 1530 stay, ducal art collections and sweeping views.",
    "kicker": "The Franconian Crown above the ducal town",
    "lead": "Veste Coburg rises above the town like a crown of stone. First recorded in 1056, this extensive fortress guarded a strategic position and later became an important setting in Reformation history. Today it also preserves remarkable art and cultural collections assembled by the Coburg dukes.",
    "support": "Open the Europe Explorer map at Veste Coburg and explore the fortress, its courtyards and the historic town below.",
    "cta": "Explore Veste Coburg on the map",
    "storyTitle": "The fortress where Luther worked on his Bible translation",
    "factLabel": "Did you know?",
    "fact": "Martin Luther stayed at Veste Coburg in 1530 and worked there on his Bible translation.",
    "imageAlt": "The extensive historic Veste Coburg fortress with towers and defensive walls above the town",
    "back": "Back to the Coburg guide",
    "story": "Veste Coburg was first recorded in 1056. In 1353 it passed to the House of Wettin, and its strategic position prompted major fortification. The result was one of Germany’s largest castle complexes, with walls and bastions that still dominate the landscape. In 1530 Martin Luther stayed here during the Diet of Augsburg and worked on his Bible translation. In the nineteenth century Duke Ernst I supported renewed building work, while architect Karl Alexander von Heideloff reshaped the fortress in a romantic Neo-Gothic style. From 1906, castle historian Bodo Ebhardt carried out further alterations. Today the Veste houses the Coburg dukes’ art and cultural-history collections, including prints, hunting weapons, glass, carriages and works by major Old German masters. The fortress brings military architecture, Reformation history and ducal culture together in one commanding landmark."
  },
  "es": {
    "locale": "es_DE",
    "name": "Veste Coburg",
    "title": "Veste Coburg – la fortaleza de la Corona de Franconia | Europe Explorer",
    "description": "Descubre Veste Coburg, la gran fortaleza sobre Coburg: su historia desde 1056, la estancia de Lutero en 1530 y las colecciones ducales.",
    "kicker": "La Corona de Franconia sobre la ciudad ducal",
    "lead": "Veste Coburg se alza sobre la ciudad como una corona de piedra. La extensa fortaleza, documentada por primera vez en 1056, protegía una posición estratégica y más tarde fue escenario de episodios clave de la Reforma. Hoy conserva también extraordinarias colecciones artísticas e históricas de los duques de Coburg.",
    "support": "Abre el mapa de Europe Explorer junto a Veste Coburg y explora la fortaleza, sus patios y la ciudad histórica a sus pies.",
    "cta": "Explorar Veste Coburg en el mapa",
    "storyTitle": "La fortaleza donde Lutero trabajó en su traducción de la Biblia",
    "factLabel": "¿Sabías que…?",
    "fact": "Martín Lutero residió en Veste Coburg en 1530 y allí trabajó en su traducción de la Biblia.",
    "imageAlt": "La extensa fortaleza histórica Veste Coburg con torres y murallas sobre la ciudad",
    "back": "Volver a la guía de Coburg",
    "story": "Veste Coburg aparece documentada por primera vez en 1056. En 1353 pasó a la casa de Wettin y su posición estratégica impulsó grandes ampliaciones defensivas. Surgió uno de los mayores conjuntos fortificados de Alemania, con murallas y bastiones que todavía dominan el paisaje. En 1530 Martín Lutero residió aquí durante la Dieta de Augsburgo y trabajó en su traducción de la Biblia. En el siglo XIX, el duque Ernesto I promovió nuevas obras y Karl Alexander von Heideloff remodeló la fortaleza con un estilo neogótico romántico. Desde 1906, el historiador Bodo Ebhardt realizó nuevas modificaciones. Hoy alberga las colecciones artísticas e histórico-culturales de los duques de Coburg: grabados, armas de caza, vidrio, carruajes y obras de maestros alemanes antiguos. La fortaleza reúne arquitectura militar, Reforma y cultura ducal en un lugar que domina la región."
  },
  "fr": {
    "locale": "fr_DE",
    "name": "Veste Coburg",
    "title": "Veste Coburg – la forteresse de la Couronne franconienne | Europe Explorer",
    "description": "Découvrez la vaste forteresse Veste Coburg : son histoire depuis 1056, le séjour de Luther en 1530, les collections ducales et ses panoramas.",
    "kicker": "La Couronne franconienne au-dessus de la ville ducale",
    "lead": "La Veste Coburg s’élève au-dessus de la ville comme une couronne de pierre. Attestée dès 1056, cette vaste forteresse protégeait un point stratégique et devint ensuite un lieu important de l’histoire de la Réforme. Elle abrite aujourd’hui de remarquables collections artistiques et historiques des ducs de Cobourg.",
    "support": "Ouvrez la carte Europe Explorer au pied de la Veste Coburg et explorez la forteresse, ses cours et la ville historique en contrebas.",
    "cta": "Explorer la Veste Coburg sur la carte",
    "storyTitle": "La forteresse où Luther travailla à sa traduction de la Bible",
    "factLabel": "Le saviez-vous ?",
    "fact": "Martin Luther séjourna à la Veste Coburg en 1530 et y travailla à sa traduction de la Bible.",
    "imageAlt": "La vaste forteresse historique Veste Coburg avec ses tours et remparts au-dessus de la ville",
    "back": "Retour au guide de Coburg",
    "story": "La Veste Coburg est mentionnée pour la première fois en 1056. En 1353, elle passa à la maison de Wettin et sa position stratégique entraîna d’importants travaux de fortification. Elle devint l’un des plus vastes ensembles fortifiés d’Allemagne, avec des remparts et bastions qui dominent encore le paysage. En 1530, Martin Luther y séjourna pendant la Diète d’Augsbourg et travailla à sa traduction de la Bible. Au XIXe siècle, le duc Ernst Ier relança les travaux et Karl Alexander von Heideloff transforma la forteresse dans un style néogothique romantique. À partir de 1906, l’historien Bodo Ebhardt poursuivit les modifications. La Veste abrite aujourd’hui les collections d’art et d’histoire culturelle des ducs de Cobourg : estampes, armes de chasse, verrerie, carrosses et œuvres de grands maîtres allemands anciens. Elle réunit ainsi architecture militaire, Réforme et culture de cour dans un site dominant la région."
  },
  "it": {
    "locale": "it_DE",
    "name": "Veste Coburg",
    "title": "Veste Coburg – la fortezza della Corona di Franconia | Europe Explorer",
    "description": "Scopri Veste Coburg, la grande fortezza sopra Coburgo: storia dal 1056, soggiorno di Lutero nel 1530 e collezioni ducali.",
    "kicker": "La Corona di Franconia sopra la città ducale",
    "lead": "Veste Coburg domina la città come una corona di pietra. La vasta fortezza, citata per la prima volta nel 1056, proteggeva una posizione strategica e divenne in seguito un luogo importante nella storia della Riforma. Oggi conserva anche straordinarie collezioni artistiche e storico-culturali dei duchi di Coburgo.",
    "support": "Apri la mappa Europe Explorer direttamente presso Veste Coburg ed esplora la fortezza, i cortili e la città storica sottostante.",
    "cta": "Esplora Veste Coburg sulla mappa",
    "storyTitle": "La fortezza in cui Lutero lavorò alla traduzione della Bibbia",
    "factLabel": "Lo sapevi?",
    "fact": "Martin Lutero soggiornò a Veste Coburg nel 1530 e vi lavorò alla traduzione della Bibbia.",
    "imageAlt": "La vasta fortezza storica Veste Coburg con torri e mura difensive sopra la città",
    "back": "Torna alla guida di Coburg",
    "story": "Veste Coburg è menzionata per la prima volta nel 1056. Nel 1353 passò alla casa di Wettin e la sua posizione strategica portò a importanti ampliamenti difensivi. Nacque uno dei più grandi complessi fortificati della Germania, con mura e bastioni che dominano ancora il paesaggio. Nel 1530 Martin Lutero vi soggiornò durante la Dieta di Augusta e lavorò alla traduzione della Bibbia. Nel XIX secolo il duca Ernst I promosse nuovi lavori e Karl Alexander von Heideloff rinnovò la fortezza in stile neogotico romantico. Dal 1906 lo storico Bodo Ebhardt realizzò ulteriori modifiche. Oggi la Veste ospita le collezioni artistiche e storico-culturali dei duchi, con stampe, armi da caccia, vetri, carrozze e opere di importanti maestri tedeschi antichi. La fortezza unisce così architettura militare, storia della Riforma e cultura ducale in un luogo che domina la regione."
  },
  "nl": {
    "locale": "nl_DE",
    "name": "Veste Coburg",
    "title": "Veste Coburg – de vesting van de Frankische Kroon | Europe Explorer",
    "description": "Ontdek Veste Coburg, de grote vesting boven Coburg: geschiedenis sinds 1056, Luthers verblijf in 1530 en de hertogelijke kunstcollecties.",
    "kicker": "De Frankische Kroon boven de hertogelijke stad",
    "lead": "Veste Coburg verheft zich boven de stad als een stenen kroon. De uitgestrekte vesting werd voor het eerst vermeld in 1056, bewaakte een strategische plek en werd later een belangrijk decor in de geschiedenis van de Reformatie. Tegenwoordig bewaart zij ook bijzondere kunst- en cultuurhistorische collecties van de hertogen van Coburg.",
    "support": "Open de Europe Explorer-kaart direct bij Veste Coburg en ontdek de vesting, binnenplaatsen en de historische stad eronder.",
    "cta": "Veste Coburg op de kaart ontdekken",
    "storyTitle": "De vesting waar Luther aan zijn Bijbelvertaling werkte",
    "factLabel": "Wist je dat?",
    "fact": "Martin Luther verbleef in 1530 op Veste Coburg en werkte daar aan zijn Bijbelvertaling.",
    "imageAlt": "De uitgestrekte historische vesting Veste Coburg met torens en verdedigingsmuren boven de stad",
    "back": "Terug naar de Coburg-gids",
    "story": "Veste Coburg wordt voor het eerst schriftelijk vermeld in 1056. In 1353 kwam zij in handen van het huis Wettin; haar strategische ligging leidde tot omvangrijke uitbreidingen. Zo ontstond een van de grootste burchtcomplexen van Duitsland, met muren en bastions die nog altijd het landschap beheersen. In 1530 verbleef Martin Luther er tijdens de Rijksdag van Augsburg en werkte hij aan zijn Bijbelvertaling. In de negentiende eeuw stimuleerde hertog Ernst I nieuwe bouwactiviteiten en gaf Karl Alexander von Heideloff de vesting een romantisch neogotisch karakter. Vanaf 1906 voerde kasteelhistoricus Bodo Ebhardt verdere aanpassingen uit. Tegenwoordig herbergt de Veste de kunst- en cultuurhistorische collecties van de hertogen van Coburg, waaronder prenten, jachtwapens, glas, koetsen en werken van oude Duitse meesters. De vesting brengt militaire architectuur, Reformatiegeschiedenis en hertogelijke cultuur samen."
  }
}
function esc(v=''){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'DE',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase();if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG,alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n'),languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const jsonLd=[{'@context':'https://schema.org','@type':'TouristAttraction',name:t.name,alternateName:['Festung Coburg','Coburg Fortress','Fränkische Krone'],description:t.description,url:canonical,image:PHOTO.src,geo:{'@type':'GeoCoordinates',latitude:50.263889,longitude:10.981389},containedInPlace:{'@type':'City',name:'Coburg'},address:{'@type':'PostalAddress',addressLocality:'Coburg',addressRegion:'Bavaria',addressCountry:'DE'}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/germany'},{'@type':'ListItem',position:2,name:lang==='fr'?'Cobourg':lang==='it'?'Coburgo':'Coburg',item:SITE+'/'+lang+'/places/germany/coburg'},{'@type':'ListItem',position:3,name:t.name,item:canonical}]}]
 const html='<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(t.title)+'</title><meta name="description" content="'+esc(t.description)+'"><link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'+alternates+'<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+esc(t.imageAlt)+'"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+PHOTO.src+'"><script type="application/ld+json">'+JSON.stringify(jsonLd).replace(/</g,'\\u003c')+'</script><style>@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);:root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:30px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;gap:9px;align-items:center;flex-wrap:wrap;color:#8093a1;font:11px DM Mono,monospace;margin:0 0 28px}.crumb a{color:#c3d0d8;text-decoration:none}.crumb a:hover{color:#f2a65a}.hero-grid{display:grid;grid-template-columns:minmax(0,.92fr) minmax(0,1.08fr);align-items:center;gap:clamp(28px,5vw,72px);max-width:1440px;margin:auto}.copy{max-width:720px}.kicker{color:#f2a65a;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:700 clamp(42px,5.6vw,76px)/1.04 Manrope,sans-serif;letter-spacing:-2.5px;color:#f4f1e9;margin:0 0 22px}.lead{max-width:720px;color:#c3cdd3;font-size:clamp(16px,1.55vw,19px);line-height:1.7;margin:0}.map-support{max-width:650px;color:#9fb0bb;font-size:14px;line-height:1.7;margin:17px 0 0}.hero-action{margin-top:22px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:245px;min-height:54px}.cta:hover{background:#ffc17e}.photo-wrap{margin:0;min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border-radius:4px}.photo-credit{margin-top:10px;color:#8fa1ad;font-size:11px;line-height:1.6}.photo-credit a{color:#c5d2d9}.story{padding:58px clamp(24px,12vw,190px) 48px;background:#101c2b}.story article{max-width:900px;margin:auto}.story h2{font:700 clamp(24px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 20px}.story p{font-size:16px;line-height:1.9;color:#c1ccd3;margin:0}.fact{margin-top:25px;padding:19px 22px;border-left:3px solid #f2a65a;background:#172b3d;color:#d4dde2;line-height:1.7}.fact strong{color:#f2a65a}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding:27px 22px 36px}.hero h1{font-size:clamp(40px,10vw,62px);letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.map-support{font-size:13px}.hero-action{margin-top:18px}.cta{width:100%}.photo-wrap{margin-top:0}.story{padding:38px 23px}.story p{font-size:15px;line-height:1.8}.topbar{align-items:flex-start;flex-direction:column;padding:12px 18px}.languages{justify-content:flex-start}.foot{align-items:flex-start;flex-direction:column}}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">'+languageLinks+'</nav></header><main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/switzerland">'+esc(COUNTRY[lang])+'</a><span aria-hidden="true">›</span><a href="/'+lang+'/places/switzerland/schaffhausen">'+esc(lang==='fr'?'Cobourg':lang==='it'?'Coburgo':'Coburg')+'</a><span aria-hidden="true">›</span><span aria-current="page">Veste Coburg</span></nav><div class="hero-grid"><div class="copy"><p class="kicker">'+esc(t.kicker)+'</p><h1>Veste Coburg</h1><p class="lead">'+esc(t.lead)+'</p><p class="map-support">'+esc(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang).replace(/&/g,'&amp;')+'">'+esc(t.cta)+' <span aria-hidden="true">↗</span></a></div></div><figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="5184" height="3134" alt="'+esc(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+esc(t.storyTitle)+'</h2><p>'+esc(t.story)+'</p><div class="fact"><strong>'+esc(t.factLabel)+'</strong> '+esc(t.fact)+'</div></article></section></main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/switzerland/schaffhausen">'+esc(t.back)+' ↗</a></footer></div></body></html>'
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
