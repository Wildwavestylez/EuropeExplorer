import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/czechia/sternberk'
const CENTER={lat:'49.7315025',lon:'17.2998256',zoom:'16'}
const PHOTO={
 src:'https://commons.wikimedia.org/wiki/Special:FilePath/St%C3%A1tn%C3%AD_hrad_%C5%A0ternberk.jpg?width=1280',
 filePage:'https://commons.wikimedia.org/wiki/File:St%C3%A1tn%C3%AD_hrad_%C5%A0ternberk.jpg',
 author:'Tomáš Loun',
 license:'CC BY-SA 4.0',
 licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'
}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY={cs:'Česká republika',de:'Tschechien',en:'Czechia',es:'Chequia',fr:'Tchéquie',it:'Cechia',nl:'Tsjechië'}
const REGION={cs:'Střední Morava',de:'Mittelmähren',en:'Central Moravia',es:'Moravia Central',fr:'Moravie centrale',it:'Moravia centrale',nl:'Centraal-Moravië'}
const LABELS={cs:{breadcrumb:'Drobečková navigace',language:'Jazyk'},de:{breadcrumb:'Brotkrumennavigation',language:'Sprache'},en:{breadcrumb:'Breadcrumb',language:'Language'},es:{breadcrumb:'Ruta de navegación',language:'Idioma'},fr:{breadcrumb:'Fil d’Ariane',language:'Langue'},it:{breadcrumb:'Percorso di navigazione',language:'Lingua'},nl:{breadcrumb:'Kruimelpad',language:'Taal'}}
const LANGS={
  "cs": {
    "locale": "cs_CZ",
    "title": "Šternberk – hrad, augustiniánský klášter a historické město | Europe Explorer",
    "description": "Objevte Šternberk: středověký hrad, klášter s chrámem Zvěstování Panny Marie, městské hradby i příběh závodů Ecce Homo.",
    "kicker": "Hrad nad městem, příběh pod ním",
    "lead": "Nad historickým Šternberkem se zvedá hrad založený ve 13. století. Pod ním se rozvinulo město s dochovanou stopou středověkého opevnění a monumentálním augustiniánským klášterem.",
    "support": "Mapové zajímavosti ze Šternberka a okolí postupně doplňujeme.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Město, které vyrostlo pod hradem",
    "story": "Šternberk vyrostl pod hradem, který Zdeslav z Chlumce pravděpodobně založil v polovině 13. století. Hrad je doložen roku 1269, město roku 1296. Podhradní osada ležela na cestách mezi Olomoucí a severní Moravou a stala se centrem trhu i řemesel. Roku 1376 nechal Albert II. ze Šternberka město opevnit hradbami podél údolí říčky Sitky. Už roku 1371 založil augustiniánský klášter s kostelem Zvěstování Panny Marie. Jeho dnešní podoba připomíná barokní přestavbu a malíře Jana Kryštofa Handkeho. Hrad prošel renesančními úpravami za Berků z Dubé a na konci 19. století romantickou obnovou, kterou iniciovali Lichtenštejnové. V letech 1907–1909 vznikl zámecký lesopark. Město tak spojuje středověké podhradí, církevní architekturu a aristokratickou podobu hradu.",
    "imageAlt": "Státní hrad Šternberk nad historickým městem",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Šternberk – Burg, Augustinerkloster und historische Stadt | Europe Explorer",
    "description": "Entdecken Sie Šternberk mit seiner mittelalterlichen Burg, dem Augustinerkloster, historischen Stadtmauern und der Geschichte des Bergrennens Ecce Homo.",
    "kicker": "Eine Burg über der Stadt, Geschichte in ihren Gassen",
    "lead": "Über der historischen Stadt Šternberk erhebt sich eine Burg aus dem 13. Jahrhundert. Darunter entwickelte sich eine Stadt mit Spuren mittelalterlicher Befestigung und einem monumentalen Augustinerkloster.",
    "support": "Wir ergänzen nach und nach Kartenorte und Sehenswürdigkeiten aus Šternberk und Umgebung.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Eine Stadt am Fuß ihrer Burg",
    "story": "Šternberk entstand unterhalb einer Burg, die Zdeslav von Chlumec vermutlich Mitte des 13. Jahrhunderts gründete. Die Burg ist 1269 belegt, die Stadt 1296. Die Siedlung lag an Handelswegen zwischen Olmütz und Nordmähren und wurde zu einem Zentrum von Märkten und Handwerk. 1376 ließ Albert II. von Sternberg die Stadtmauer entlang des Sitkatals errichten. Bereits 1371 gründete er das Augustinerkloster mit der Kirche Mariä Verkündigung. Die Burg wurde unter den Berka von Duba im Renaissancestil umgebaut und Ende des 19. Jahrhunderts von den Liechtensteinern romantisch erneuert. 1907 bis 1909 entstand auch der Schlosspark. Šternberk verbindet mittelalterliche Geschichte, sakrale Architektur und eine Adelsresidenz.",
    "imageAlt": "Die Staatsburg Šternberk über der historischen Stadt",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Šternberk – medieval castle, monastery and historic Moravian town | Europe Explorer",
    "description": "Explore Šternberk, its 13th-century castle, Augustinian monastery, medieval fortifications and the town’s famous Ecce Homo hill-climb heritage.",
    "kicker": "A castle above the town, centuries of stories below",
    "lead": "A 13th-century castle crowns historic Šternberk. Below it, a town grew around medieval fortifications and a monumental Augustinian monastery, creating one of northern Moravia’s distinctive historic centres.",
    "support": "We are gradually adding mapped places and points of interest from Šternberk and its surroundings.",
    "cta": "Explore on the map",
    "storyTitle": "A town shaped beneath its castle",
    "story": "Šternberk grew beneath a castle probably founded by Zdeslav of Chlumec in the mid-13th century. The castle is documented in 1269 and the town in 1296. The settlement stood on trade routes linking Olomouc and northern Moravia, becoming a centre for markets and crafts. In 1376 Albert II of Šternberk ordered town walls to be built along the Sitka valley. In 1371 he had founded an Augustinian monastery with the Church of the Annunciation. The castle was remodelled in the Renaissance under the Berka family and romantically restored by the Liechtensteins at the end of the 19th century. A landscaped castle park followed in 1907–1909. Šternberk unites medieval streets, religious architecture and an aristocratic residence.",
    "imageAlt": "Šternberk State Castle rising above the historic town",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Šternberk – castillo medieval, monasterio y ciudad histórica de Moravia | Europe Explorer",
    "description": "Descubre Šternberk: su castillo del siglo XIII, el monasterio agustino, las antiguas murallas y la tradición de la carrera Ecce Homo.",
    "kicker": "Un castillo sobre la ciudad y siglos de historia",
    "lead": "El castillo del siglo XIII domina la ciudad histórica de Šternberk. A sus pies creció un núcleo urbano con huellas de las antiguas murallas y un monumental monasterio agustino.",
    "support": "Estamos incorporando progresivamente al mapa lugares de interés de Šternberk y sus alrededores.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Una ciudad nacida a los pies del castillo",
    "story": "Šternberk creció a los pies de un castillo que Zdeslav de Chlumec probablemente fundó a mediados del siglo XIII. La fortaleza está documentada en 1269 y la ciudad en 1296. El asentamiento se encontraba en las rutas comerciales entre Olomouc y el norte de Moravia, y se convirtió en centro de mercados y oficios. En 1376, Alberto II de Šternberk mandó construir murallas junto al valle del río Sitka. En 1371 había fundado el monasterio agustino con la iglesia de la Anunciación de la Virgen María. El castillo fue reformado en estilo renacentista bajo los Berka de Dubá y restaurado por los Liechtenstein a finales del siglo XIX. Entre 1907 y 1909 se creó el parque paisajístico. Šternberk reúne historia medieval, arquitectura religiosa y una residencia aristocrática.",
    "imageAlt": "El castillo estatal de Šternberk sobre el casco histórico",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Šternberk – château médiéval, monastère et ville historique de Moravie | Europe Explorer",
    "description": "Découvrez Šternberk et son château du XIIIe siècle, son monastère des Augustins, ses anciennes fortifications et la course Ecce Homo.",
    "kicker": "Un château au-dessus de la ville, des siècles d’histoire",
    "lead": "Un château du XIIIe siècle domine la ville historique de Šternberk. À ses pieds s’est développé un centre ancien marqué par les fortifications médiévales et un vaste monastère des Augustins.",
    "support": "Nous enrichissons progressivement la carte avec les lieux à découvrir à Šternberk et dans ses environs.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Une ville née au pied de son château",
    "story": "Šternberk s’est développé au pied d’un château probablement fondé par Zdeslav de Chlumec au milieu du XIIIe siècle. La forteresse est attestée en 1269 et la ville en 1296. Le bourg se trouvait sur les routes commerciales entre Olomouc et le nord de la Moravie ; il devint un centre de marchés et d’artisanat. En 1376, Albert II de Šternberk fit construire des remparts le long de la vallée de la Sitka. Dès 1371, il avait fondé le monastère des Augustins et l’église de l’Annonciation. Le château fut remanié à la Renaissance sous les Berka de Dubá, puis restauré par les Liechtenstein à la fin du XIXe siècle. Un parc paysager fut aménagé de 1907 à 1909. Šternberk associe héritage médiéval, architecture religieuse et résidence aristocratique.",
    "imageAlt": "Le château d’État de Šternberk dominant la ville historique",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Šternberk – castello medievale, monastero e città storica della Moravia | Europe Explorer",
    "description": "Scopri Šternberk, il castello del XIII secolo, il monastero agostiniano, le antiche mura e la tradizione della corsa Ecce Homo.",
    "kicker": "Un castello sopra la città, secoli di storia",
    "lead": "Un castello del XIII secolo domina il centro storico di Šternberk. Ai suoi piedi si è sviluppata una città con tracce delle fortificazioni medievali e un imponente monastero agostiniano.",
    "support": "Stiamo arricchendo gradualmente la mappa con luoghi da scoprire a Šternberk e nei dintorni.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Una città cresciuta ai piedi del castello",
    "story": "Šternberk si sviluppò ai piedi di un castello fondato probabilmente da Zdeslav di Chlumec a metà del XIII secolo. La fortezza è attestata nel 1269 e la città nel 1296. L’abitato si trovava sulle vie commerciali tra Olomouc e la Moravia settentrionale e divenne un centro di mercati e artigianato. Nel 1376 Alberto II di Šternberk fece costruire mura lungo la valle del torrente Sitka. Nel 1371 fondò il monastero agostiniano con la chiesa dell’Annunciazione. Il castello fu trasformato in epoca rinascimentale sotto i Berka di Dubá e restaurato dai Liechtenstein alla fine dell’Ottocento. Tra il 1907 e il 1909 fu creato anche il parco. Šternberk unisce storia medievale, architettura religiosa e una residenza aristocratica.",
    "imageAlt": "Il castello statale di Šternberk sopra il centro storico",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Šternberk – middeleeuwse burcht, klooster en historische Moravische stad | Europe Explorer",
    "description": "Ontdek Šternberk met de 13e-eeuwse burcht, het augustijnenklooster, oude stadsmuren en de beroemde heuvelklim Ecce Homo.",
    "kicker": "Een burcht boven de stad, eeuwen geschiedenis eronder",
    "lead": "Een burcht uit de dertiende eeuw torent boven het historische Šternberk uit. Daaronder groeide een stad met sporen van middeleeuwse verdedigingswerken en een monumentaal augustijnenklooster.",
    "support": "We voegen geleidelijk kaartlocaties en bezienswaardigheden uit Šternberk en omgeving toe.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Een stad ontstaan aan de voet van de burcht",
    "story": "Šternberk groeide aan de voet van een burcht die Zdeslav van Chlumec vermoedelijk halverwege de dertiende eeuw liet bouwen. De burcht wordt vermeld in 1269 en de stad in 1296. De nederzetting lag aan handelsroutes tussen Olomouc en Noord-Moravië en ontwikkelde zich tot een centrum van markten en ambachten. In 1376 liet Albert II van Šternberk stadsmuren bouwen langs het dal van de beek Sitka. In 1371 stichtte hij het augustijnenklooster met de kerk van de Aankondiging van Maria. De burcht kreeg onder de familie Berka een renaissance-uitbreiding en werd aan het einde van de negentiende eeuw door de Liechtensteins romantisch gerestaureerd. Van 1907 tot 1909 werd het landschapspark aangelegd. Šternberk verenigt middeleeuwse geschiedenis, religieuze architectuur en een adellijke residentie.",
    "imageAlt": "De staatsburcht Šternberk boven de historische stad",
    "back": "Terug naar Europe Explorer"
  }
}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function mapUrl(lang){const p=new URLSearchParams({view:'map',country:'CZ',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return '/?'+p.toString()}
function breadcrumbHtml(lang){return '<nav class="eyebrow breadcrumb" aria-label="'+escapeHtml(LABELS[lang].breadcrumb)+'"><a href="/'+lang+'/places/czechia">'+escapeHtml(COUNTRY[lang])+'</a><span aria-hidden="true">›</span><a href="/'+lang+'/places/czechia/central-moravia">'+escapeHtml(REGION[lang])+'</a><span aria-hidden="true">›</span><span aria-current="page">Šternberk</span></nav>'}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const jsonLd=[
  {'@context':'https://schema.org','@type':'City',name:'Šternberk',alternateName:['Sternberg'],geo:{'@type':'GeoCoordinates',latitude:Number(CENTER.lat),longitude:Number(CENTER.lon)},description:t.description,url:canonical,image:PHOTO.src},
  {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[
   {'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/czechia'},
   {'@type':'ListItem',position:2,name:REGION[lang],item:SITE+'/'+lang+'/places/czechia/central-moravia'},
   {'@type':'ListItem',position:3,name:'Šternberk',item:canonical}
  ]}
 ]
 const discovery=await destinationDiscoveryHtml(lang,'cz-sternberk')
 const html=[
 '<!doctype html>','<html lang="'+lang+'">','<head>',
 '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
 '<title>'+escapeHtml(t.title)+'</title><meta name="description" content="'+escapeHtml(t.description)+'">',
 '<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'+alternates,
 '<meta name="robots" content="index,follow,max-image-preview:large">',
 '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+escapeHtml(t.title)+'"><meta property="og:description" content="'+escapeHtml(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+escapeHtml(t.imageAlt)+'">',
 '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+PHOTO.src+'">',
 '<script type="application/ld+json">'+JSON.stringify(jsonLd).replace(/</g,'\\u003c')+'</script>',
 '<style>',
 '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
 ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
 '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
 '.hero{padding:48px clamp(24px,8vw,130px) 46px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.breadcrumb{margin-bottom:28px}.eyebrow,.kicker{font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
 '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
 '.story{max-width:1180px;margin:0 auto;padding:54px 28px 62px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}',
 '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
 '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:34px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:30px 22px 34px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
 '</style>','</head>','<body><div class="shell">',
 '<header class="topbar"><a class="brand" href="/"><span class="mark" aria-hidden="true">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="'+escapeHtml(LABELS[lang].language)+'">'+languageLinks+'</nav></header>',
 '<main>','<section class="hero"><div class="crumb">'+breadcrumbHtml(lang)+'</div><div class="hero-grid">',
 '<div class="copy"><p class="kicker">'+escapeHtml(t.kicker)+'</p><h1>Šternberk</h1><p class="lead">'+escapeHtml(t.lead)+'</p><p class="map-support">'+escapeHtml(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang)+'">'+escapeHtml(t.cta)+' <span aria-hidden="true">↗</span></a></div></div>',
 '<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="1280" height="1920" alt="'+escapeHtml(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure>',
 '</div></section>','<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+escapeHtml(t.storyTitle)+'</h2><p>'+escapeHtml(t.story)+'</p></article></section>',
 discovery,'</main>','<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">'+escapeHtml(t.back)+' ↗</a></footer>','</div></body></html>'
 ].join('\n')
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
