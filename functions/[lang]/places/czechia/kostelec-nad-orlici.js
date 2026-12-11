import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/czechia/kostelec-nad-orlici'
const NAME='Kostelec nad Orlicí'
const CENTER={lat:'50.1226656',lon:'16.2131833',zoom:'16'}
const DESTINATION={lat:50.1226656,lon:16.2131833}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={
 src:'https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Kostelec_nad_Orlic%C3%AD%2C_Nov%C3%BD_z%C3%A1mek.jpg/1280px-Kostelec_nad_Orlic%C3%AD%2C_Nov%C3%BD_z%C3%A1mek.jpg',
 filePage:'https://commons.wikimedia.org/wiki/File:Kostelec_nad_Orlic%C3%AD,_Nov%C3%BD_z%C3%A1mek.jpg',
 author:'Stanislav Dusík',
 license:'CC BY-SA 4.0',
 licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'
}
const COUNTRY={cs:'Česká republika',de:'Tschechien',en:'Czechia',es:'Chequia',fr:'Tchéquie',it:'Cechia',nl:'Tsjechië'}
const REGION={cs:'Východní Čechy',de:'Ostböhmen',en:'East Bohemia',es:'Bohemia Oriental',fr:'Bohême orientale',it:'Boemia orientale',nl:'Oost-Bohemen'}
const LANGS={
  "cs": {
    "locale": "cs_CZ",
    "title": "Kostelec nad Orlicí – zámek Kinských a příběh Orlického podhůří | Europe Explorer",
    "description": "Objevte Kostelec nad Orlicí: empírový Nový zámek Kinských, anglický park, starobylé náměstí i příběh města nad Divokou Orlicí.",
    "kicker": "Zámecké město v údolí Divoké Orlice",
    "lead": "Kostelci nad Orlicí dominuje Nový zámek Kinských, klasicistní sídlo obklopené anglickým parkem. Město však ukrývá i středověké kořeny a barokní památky.",
    "support": "Prozkoumejte zámecký areál, historické náměstí i kostel sv. Jiří přímo na mapě Europe Exploreru.",
    "cta": "Prozkoumat Kostelec na mapě",
    "back": "Zpět na Europe Explorer",
    "storyTitle": "Od opevněného kostela k sídlu Kinských",
    "factLabel": "Věděli jste?",
    "fact": "Zámecký park Nového zámku má rozlohu přes 30 hektarů a je přírodní rezervací.",
    "imageAlt": "Empírový Nový zámek Kinských v Kostelci nad Orlicí"
  },
  "de": {
    "locale": "de_DE",
    "title": "Kostelec nad Orlicí – Schloss der Kinský und Geschichte des Adlergebirges | Europe Explorer",
    "description": "Entdecken Sie Kostelec nad Orlicí mit dem Empire-Schloss der Familie Kinský, dem englischen Landschaftspark und der historischen Altstadt.",
    "kicker": "Eine Schlossstadt im Tal der Wilden Adler",
    "lead": "Das Neue Schloss der Familie Kinský prägt Kostelec nad Orlicí. Das klassizistische Anwesen liegt in einem englischen Landschaftspark; die Stadt bewahrt zugleich mittelalterliche Wurzeln und barocke Bauwerke.",
    "support": "Entdecken Sie das Schlossensemble, den historischen Marktplatz und die Georgskirche auf der Europe-Explorer-Karte.",
    "cta": "Kostelec auf der Karte entdecken",
    "back": "Zurück zu Europe Explorer",
    "storyTitle": "Von der Kirchenfeste zum Sitz der Kinský",
    "factLabel": "Schon gewusst?",
    "fact": "Der Schlosspark des Neuen Schlosses ist über 30 Hektar groß und als Naturreservat geschützt.",
    "imageAlt": "Das Empire-Schloss der Familie Kinský in Kostelec nad Orlicí"
  },
  "en": {
    "locale": "en_GB",
    "title": "Kostelec nad Orlicí – the Kinský New Chateau and the Eagle Mountains | Europe Explorer",
    "description": "Explore Kostelec nad Orlicí, home to the Kinský New Chateau, its English landscape park, historic square and Baroque landmarks.",
    "kicker": "A chateau town in the Divoká Orlice valley",
    "lead": "The Kinský New Chateau gives Kostelec nad Orlicí its distinctive silhouette. This Empire-style residence sits in an English landscape park, while the town itself preserves medieval roots and Baroque landmarks.",
    "support": "Explore the chateau grounds, historic square and Church of St George on the Europe Explorer map.",
    "cta": "Explore Kostelec on the map",
    "back": "Back to Europe Explorer",
    "storyTitle": "From a fortified church to the Kinský estate",
    "factLabel": "Did you know?",
    "fact": "The New Chateau’s landscape park covers more than 30 hectares and is protected as a nature reserve.",
    "imageAlt": "The Empire-style Kinský New Chateau in Kostelec nad Orlicí"
  },
  "es": {
    "locale": "es_ES",
    "title": "Kostelec nad Orlicí – el palacio Kinský y el valle del Orlice | Europe Explorer",
    "description": "Descubre Kostelec nad Orlicí, el Nuevo Palacio Kinský, su parque inglés, la plaza histórica y los monumentos barrocos.",
    "kicker": "Una ciudad señorial en el valle del Divoká Orlice",
    "lead": "El Nuevo Palacio de los Kinský define el carácter de Kostelec nad Orlicí. La residencia de estilo Imperio se encuentra en un parque inglés, mientras la ciudad conserva raíces medievales y monumentos barrocos.",
    "support": "Explora el conjunto palaciego, la plaza histórica y la iglesia de San Jorge en el mapa de Europe Explorer.",
    "cta": "Explorar Kostelec en el mapa",
    "back": "Volver a Europe Explorer",
    "storyTitle": "De una iglesia fortificada a la residencia de los Kinský",
    "factLabel": "¿Sabías que…?",
    "fact": "El parque paisajístico del Nuevo Palacio supera las 30 hectáreas y está protegido como reserva natural.",
    "imageAlt": "Nuevo Palacio Kinský de estilo Imperio en Kostelec nad Orlicí"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Kostelec nad Orlicí – le Nouveau Château des Kinský | Europe Explorer",
    "description": "Découvrez Kostelec nad Orlicí, le Nouveau Château des Kinský, son parc à l’anglaise, sa place historique et ses monuments baroques.",
    "kicker": "Une ville de château dans la vallée de la Divoká Orlice",
    "lead": "Le Nouveau Château des Kinský donne à Kostelec nad Orlicí son caractère singulier. Cette résidence de style Empire se trouve dans un parc paysager à l’anglaise, au milieu d’une ville aux racines médiévales et aux monuments baroques.",
    "support": "Explorez le domaine du château, la place historique et l’église Saint-Georges sur la carte Europe Explorer.",
    "cta": "Explorer Kostelec sur la carte",
    "back": "Retour à Europe Explorer",
    "storyTitle": "De l’église fortifiée au domaine des Kinský",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le parc paysager du Nouveau Château couvre plus de 30 hectares et bénéficie du statut de réserve naturelle.",
    "imageAlt": "Le Nouveau Château des Kinský, de style Empire, à Kostelec nad Orlicí"
  },
  "it": {
    "locale": "it_IT",
    "title": "Kostelec nad Orlicí – il Nuovo Castello dei Kinský | Europe Explorer",
    "description": "Scopri Kostelec nad Orlicí, il Nuovo Castello dei Kinský, il parco all’inglese, la piazza storica e i monumenti barocchi.",
    "kicker": "Una città di castelli nella valle della Divoká Orlice",
    "lead": "Il Nuovo Castello dei Kinský caratterizza Kostelec nad Orlicí. La residenza in stile Impero sorge in un parco paesaggistico all’inglese, mentre la città conserva radici medievali e monumenti barocchi.",
    "support": "Esplora il complesso del castello, la piazza storica e la chiesa di San Giorgio sulla mappa di Europe Explorer.",
    "cta": "Esplora Kostelec sulla mappa",
    "back": "Torna a Europe Explorer",
    "storyTitle": "Dalla chiesa fortificata alla dimora dei Kinský",
    "factLabel": "Lo sapevi?",
    "fact": "Il parco paesaggistico del Nuovo Castello supera i 30 ettari ed è una riserva naturale protetta.",
    "imageAlt": "Il Nuovo Castello dei Kinský in stile Impero a Kostelec nad Orlicí"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Kostelec nad Orlicí – het Nieuwe Kasteel van de familie Kinský | Europe Explorer",
    "description": "Ontdek Kostelec nad Orlicí met het Nieuwe Kasteel van Kinský, het Engelse landschapspark, het historische plein en barokke monumenten.",
    "kicker": "Een kasteelstad in het dal van de Divoká Orlice",
    "lead": "Het Nieuwe Kasteel van de familie Kinský bepaalt het karakter van Kostelec nad Orlicí. De empire-residentie ligt in een Engels landschapspark; de stad bewaart ook middeleeuwse wortels en barokke monumenten.",
    "support": "Verken het kasteelterrein, het historische plein en de Sint-Joriskerk op de Europe Explorer-kaart.",
    "cta": "Ontdek Kostelec op de kaart",
    "back": "Terug naar Europe Explorer",
    "storyTitle": "Van versterkte kerk tot residentie van de Kinský’s",
    "factLabel": "Wist je dat?",
    "fact": "Het landschapspark van het Nieuwe Kasteel beslaat meer dan 30 hectare en is een beschermd natuurgebied.",
    "imageAlt": "Het empire-Nieuwe Kasteel van de familie Kinský in Kostelec nad Orlicí"
  }
}
const STORIES={
  "cs": "Kostelec nad Orlicí vyrostl na návrší nad údolím Divoké Orlice kolem opevněného kostela. Zbraslavská kronika připomíná událost z 5. ledna 1316, kdy při dobývání zdejší kostelní tvrze zahynul Jan z Vartenberka. Městečkem byl Kostelec označován už roku 1341 a přívlastek „nad Orlicí“ se v písemnostech objevil roku 1568. Po staletí patřil k potštejnskému panství; roku 1454 je koupil Jiří z Poděbrad, jehož doba se pojí také s původem městského znaku. Výraznou stopu zde zanechal rod Kinských: kníže Josef Kinský získal Kostelec roku 1796 a nechal zde vybudovat Nový zámek. Empírové sídlo podle návrhu Heinricha Kocha obklopuje rozlehlý anglický park. Spolu se starším zámkem, barokním kostelem sv. Jiří a historickým náměstím vytváří město nečekaně vrstevnatý obraz podhůří Orlických hor.",
  "de": "Kostelec nad Orlicí entstand auf einer Anhöhe über dem Tal der Wilden Adler rund um eine befestigte Kirche. Die Königsaaler Chronik berichtet, dass Jan von Wartenberg am 5. Januar 1316 bei der Belagerung der Kirchenburg starb. Als Städtchen ist Kostelec seit 1341 belegt; der Zusatz „nad Orlicí“ erscheint erstmals 1568. Über Jahrhunderte gehörte der Ort zur Herrschaft Potštejn. 1454 erwarb Georg von Podiebrad das Gut; seine Zeit ist auch mit dem Stadtwappen verbunden. Später prägte die Familie Kinský den Ort: Fürst Josef Kinský kaufte Kostelec 1796 und ließ das Neue Schloss errichten. Der Empirebau nach Plänen von Heinrich Koch liegt in einem englischen Landschaftspark. Mit dem Alten Schloss und der barocken Georgskirche erzählt er von der Geschichte am Fuß des Adlergebirges.",
  "en": "Kostelec nad Orlicí grew on a rise above the Divoká Orlice valley, around a fortified church. The Zbraslav Chronicle records that Jan of Vartenberk died here on 5 January 1316 during its siege. Kostelec was called a small town in 1341; the name “nad Orlicí” first appeared in written records in 1568. For centuries it belonged to the Potštejn estate. George of Poděbrady acquired it in 1454, and the town’s coat of arms is linked with his time. The Kinský family later left a lasting mark: Prince Josef Kinský bought Kostelec in 1796 and commissioned the New Chateau. Designed by Heinrich Koch in the Empire style, it stands in an English landscape park. With the Old Chateau and Baroque Church of St George, it gives this town in the Eagle Mountain foothills a distinctive historic character.",
  "es": "Kostelec nad Orlicí creció sobre una elevación junto al valle del río Divoká Orlice, alrededor de una iglesia fortificada. La Crónica de Zbraslav cuenta que Jan de Vartenberk murió aquí el 5 de enero de 1316 durante el asedio. En 1341 Kostelec ya era citado como pequeña ciudad; el añadido «nad Orlicí» apareció en documentos en 1568. Durante siglos perteneció al señorío de Potštejn. Jorge de Poděbrady adquirió la propiedad en 1454 y su época se relaciona con el escudo municipal. La familia Kinský dejó una huella decisiva: el príncipe Josef Kinský compró Kostelec en 1796 y encargó el Nuevo Palacio. Diseñado por Heinrich Koch en estilo Imperio, se alza en un parque inglés. Junto al Palacio Viejo y la iglesia barroca de San Jorge, revela la historia del piedemonte de los montes Orlické.",
  "fr": "Kostelec nad Orlicí s’est développé sur une hauteur dominant la vallée de la Divoká Orlice, autour d’une église fortifiée. La Chronique de Zbraslav rapporte que Jan de Vartenberk mourut ici le 5 janvier 1316 pendant le siège. Kostelec est attesté comme petite ville dès 1341 ; le complément « nad Orlicí » apparaît en 1568. La localité fit longtemps partie du domaine de Potštejn. Georges de Poděbrady l’acquit en 1454, époque associée aux armoiries municipales. La famille Kinský marqua la ville : le prince Josef Kinský acheta Kostelec en 1796 et fit construire le Nouveau Château. Conçu par Heinrich Koch dans le style Empire, il se dresse dans un parc paysager à l’anglaise. Avec le Vieux Château et l’église baroque Saint-Georges, il raconte l’histoire de la ville au pied des monts des Aigles.",
  "it": "Kostelec nad Orlicí sorse su un’altura sopra la valle della Divoká Orlice, attorno a una chiesa fortificata. La Cronaca di Zbraslav ricorda che Jan di Vartenberk morì qui il 5 gennaio 1316 durante l’assedio. Nel 1341 Kostelec era già definita una piccola città; l’aggiunta «nad Orlicí» compare nei documenti dal 1568. Per secoli appartenne alla signoria di Potštejn. Giorgio di Poděbrady acquistò il territorio nel 1454, epoca legata allo stemma cittadino. La famiglia Kinský lasciò poi un segno: il principe Josef Kinský comprò Kostelec nel 1796 e commissionò il Nuovo Castello. Progettato da Heinrich Koch in stile Impero, sorge in un parco paesaggistico all’inglese. Con il Castello Vecchio e la chiesa barocca di San Giorgio, racconta la storia della cittadina ai piedi dei Monti dell’Aquila.",
  "nl": "Kostelec nad Orlicí ontstond op een heuvel boven het dal van de Divoká Orlice, rond een versterkte kerk. De Zbraslav-kroniek vertelt dat Jan van Vartenberk hier op 5 januari 1316 omkwam tijdens de belegering. In 1341 werd Kostelec al een kleine stad genoemd; de toevoeging ‘nad Orlicí’ verscheen in geschreven bronnen in 1568. Eeuwenlang hoorde de plaats bij het domein Potštejn. George van Poděbrady verwierf het landgoed in 1454; ook het stadswapen wordt met zijn tijd verbonden. De familie Kinský drukte een stempel: prins Josef Kinský kocht Kostelec in 1796 en liet het Nieuwe Kasteel bouwen. Het door Heinrich Koch ontworpen empiregebouw ligt in een Engels landschapspark. Samen met het Oude Kasteel en de barokke Sint-Joriskerk vertelt het over dit stadje aan de voet van het Adelaarsgebergte."
}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'CZ',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const region=regionRegistry.regions.find(item=>item.id==='cz-east-bohemia')
 if(!region||region.record_status!=='active'||!['source_implemented','published'].includes(region.publication_status)||!region.supported_languages.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG,regionUrl=SITE+'/'+lang+region.route
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const jsonLd=[
  {'@context':'https://schema.org','@type':'City',name:NAME,alternateName:['Adlerkosteletz'],containedInPlace:{'@type':'AdministrativeArea',name:'Královéhradecký kraj'},description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:DESTINATION.lat,longitude:DESTINATION.lon}},
  {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[
   {'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/czechia'},
   {'@type':'ListItem',position:2,name:REGION[lang],item:regionUrl},
   {'@type':'ListItem',position:3,name:NAME,item:canonical}
  ]}
 ]
 const discoveryHtml=await destinationDiscoveryHtml(lang,'cz-kostelec-nad-orlici')
 const html=[
 '<!doctype html>','<html lang="'+lang+'">','<head>',
 '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
 '<title>'+escapeHtml(t.title)+'</title><meta name="description" content="'+escapeHtml(t.description)+'">',
 '<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'+alternates,
 '<meta name="robots" content="index,follow,max-image-preview:large">',
 '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+escapeHtml(t.title)+'"><meta property="og:description" content="'+escapeHtml(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+escapeHtml(t.imageAlt)+'">',
 '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+PHOTO.src+'"><meta name="twitter:image:alt" content="'+escapeHtml(t.imageAlt)+'">',
 '<script type="application/ld+json">'+JSON.stringify(jsonLd).replace(/</g,'\\u003c')+'</script>',
 '<style>',
 '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
 ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
 '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
 '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb [aria-current=page]{color:#aab7c0}',
 '.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}',
 '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
 '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
 '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
 '</style>','</head>','<body><div class="shell">',
 '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER / DISCOVER</span></a><nav class="languages" aria-label="Language">'+languageLinks+'</nav></header>',
 '<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/czechia">'+escapeHtml(COUNTRY[lang])+'</a><span aria-hidden="true">›</span><a href="/'+lang+region.route+'">'+escapeHtml(REGION[lang])+'</a><span aria-hidden="true">›</span><span aria-current="page">'+NAME+'</span></nav>',
 '<div class="hero-grid"><div class="copy"><div class="kicker">'+escapeHtml(t.kicker)+'</div><h1>'+NAME+'</h1><p class="lead">'+escapeHtml(t.lead)+'</p><p class="map-support">'+escapeHtml(t.support)+'</p><a class="cta" href="'+mapUrl(lang)+'">'+escapeHtml(t.cta)+' <span aria-hidden="true">↗</span></a></div>',
 '<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="2717" height="1601" alt="'+escapeHtml(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></section>',
 '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+escapeHtml(t.storyTitle)+'</h2><p>'+escapeHtml(STORIES[lang])+'</p><div class="fact"><strong>'+escapeHtml(t.factLabel)+'</strong> '+escapeHtml(t.fact)+'</div></article></section>',
 discoveryHtml,'</main>','<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/czechia">'+escapeHtml(t.back)+' ↗</a></footer>','</div></body></html>'
 ].join('\n')
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
