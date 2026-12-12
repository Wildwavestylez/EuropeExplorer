import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/czechia/valasske-klobouky'
const CENTER={lat:'49.140181',lon:'18.007964',zoom:'16'}
const PHOTO={
 src:'https://commons.wikimedia.org/wiki/Special:FilePath/Vala%C5%A1sk%C3%A9_Klobouky%2C_sloup_a_radnice.jpg?width=1280',
 filePage:'https://commons.wikimedia.org/wiki/File:Vala%C5%A1sk%C3%A9_Klobouky%2C_sloup_a_radnice.jpg',
 author:'Palickap',
 license:'CC BY-SA 3.0',
 licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/'
}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY={cs:'Česká republika',de:'Tschechien',en:'Czechia',es:'Chequia',fr:'Tchéquie',it:'Cechia',nl:'Tsjechië'}
const REGION={cs:'Střední Morava',de:'Mittelmähren',en:'Central Moravia',es:'Moravia Central',fr:'Moravie centrale',it:'Moravia centrale',nl:'Centraal-Moravië'}
const LABELS={cs:{breadcrumb:'Drobečková navigace',language:'Jazyk'},de:{breadcrumb:'Brotkrumennavigation',language:'Sprache'},en:{breadcrumb:'Breadcrumb',language:'Language'},es:{breadcrumb:'Ruta de navegación',language:'Idioma'},fr:{breadcrumb:'Fil d’Ariane',language:'Langue'},it:{breadcrumb:'Percorso di navigazione',language:'Lingua'},nl:{breadcrumb:'Kruimelpad',language:'Taal'}}
const LANGS={
  "cs": {
    "locale": "cs_CZ",
    "title": "Valašské Klobouky – secesní architektura, řemesla a srdce jižního Valašska | Europe Explorer",
    "description": "Objevte Valašské Klobouky v Bílých Karpatech: historické náměstí, Starou radnici, Červený dům, roubené dřevěnice i odkaz architekta Huberta Gessnera.",
    "kicker": "Město, kde se valašská tradice potkává se secesní elegancí",
    "lead": "V kotlině severních Bílých Karpat se zachovalo město, jehož tvář utvářela soukenická řemesla, ničivý požár i odvážná secese. Masarykovo náměstí, Stará radnice a roubené domy vyprávějí příběh jižního Valašska v několika architektonických vrstvách.",
    "support": "Na mapě Europe Exploreru prozkoumejte historické náměstí, muzejní expozice i místa v krajině Bílých Karpat.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Město, které znovu vstalo z ohně",
    "story": "Valašské Klobouky jsou doloženy už roku 1341 a o patnáct let později získaly městská privilegia. Díky poloze na cestách jižního Valašska se staly hospodářským střediskem brumovského panství; živily je především soukenictví, plátenictví a barvířství. Jejich podobu však zásadně změnil požár 29. července 1896, který zničil téměř polovinu města. Vedle novější zástavby se dochovaly roubené domy z konce 18. a počátku 19. století, vzácné připomínky staršího života. Na náměstí stojí Stará radnice s městským muzeem a kamenným pranýřem ze 16. století; nedaleko Červený dům z roku 1781 připomíná tradiční soukenickou výrobu. Secesní podobu města pomáhal utvářet rodák Hubert Gessner, autor Hornova domu a později významný architekt ve Vídni.",
    "imageAlt": "Masarykovo náměstí ve Valašských Kloboukách se Starou radnicí a Mariánským sloupem",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Valašské Klobouky – Jugendstil, Handwerk und das Herz der südlichen Walachei | Europe Explorer",
    "description": "Entdecken Sie Valašské Klobouky in den Weißen Karpaten: den historischen Marktplatz, das Alte Rathaus, das Rote Haus, Holzhäuser und das Werk von Hubert Gessner.",
    "kicker": "Eine Stadt, in der walachische Tradition auf Jugendstil trifft",
    "lead": "In einem Tal am Nordrand der Weißen Karpaten liegt eine Stadt, deren Gesicht von Tuchmachern, einem verheerenden Brand und kühner Jugendstilarchitektur geprägt wurde. Der Marktplatz, das Alte Rathaus und historische Holzhäuser erzählen von der Geschichte der südlichen Walachei.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte den historischen Marktplatz, Museen und Orte in der Landschaft der Weißen Karpaten.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Eine Stadt, die aus den Flammen neu entstand",
    "story": "Valašské Klobouky ist bereits 1341 urkundlich belegt und erhielt fünfzehn Jahre später städtische Privilegien. Dank seiner Lage an den Handelswegen der südlichen Walachei entwickelte sich der Ort zum wirtschaftlichen Mittelpunkt der Herrschaft Brumov. Tuchmacherei, Leinenweberei und Färberei prägten das lokale Leben. Das Stadtbild veränderte sich grundlegend durch den Brand vom 29. Juli 1896, der fast die Hälfte der Häuser zerstörte. Neben jüngeren Gebäuden blieben einige Blockhäuser aus dem späten 18. und frühen 19. Jahrhundert erhalten. Am Marktplatz stehen das Alte Rathaus mit dem Stadtmuseum und ein steinerner Pranger aus dem 16. Jahrhundert; das Rote Haus von 1781 erinnert an die bedeutende Tuchmachertradition.",
    "imageAlt": "Masaryk-Platz in Valašské Klobouky mit dem Alten Rathaus und der Mariensäule",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Valašské Klobouky – Wallachian crafts, Art Nouveau and the White Carpathians | Europe Explorer",
    "description": "Explore Valašské Klobouky in the White Carpathians, with its historic square, Old Town Hall, Red House, timber cottages and architecture by Hubert Gessner.",
    "kicker": "Where Wallachian traditions meet the elegance of Art Nouveau",
    "lead": "In a valley on the northern edge of the White Carpathians, Valašské Klobouky preserves a town shaped by textile crafts, a devastating fire and the arrival of Art Nouveau. Its main square, Old Town Hall and timber houses reveal the layered story of southern Wallachia.",
    "support": "Explore the historic square, museum collections and places in the White Carpathian landscape on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "A town rebuilt after the flames",
    "story": "Valašské Klobouky is recorded in written sources in 1341 and received town privileges fifteen years later. Its position on routes through southern Wallachia helped it become an economic centre of the Brumov estate, with cloth-making, linen weaving and dyeing among its characteristic trades. The town's appearance changed dramatically after a fire on 29 July 1896 destroyed almost half of its buildings. A handful of timber houses from the late eighteenth and early nineteenth centuries survived, preserving traces of an older rural way of life. The main square brings together the Old Town Hall, now home to the town museum, and a stone pillory dating from the sixteenth century. The Red House, built in 1781, recalls the importance of local cloth production.",
    "imageAlt": "Masaryk Square in Valašské Klobouky with the Old Town Hall and Marian Column",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Valašské Klobouky – artesanía valaca, modernismo y los Cárpatos Blancos | Europe Explorer",
    "description": "Descubre Valašské Klobouky, en los Cárpatos Blancos: su plaza histórica, el Antiguo Ayuntamiento, la Casa Roja, las casas de madera y la obra de Hubert Gessner.",
    "kicker": "Una ciudad donde la tradición valaca se encuentra con el modernismo",
    "lead": "En un valle del extremo norte de los Cárpatos Blancos se conserva una ciudad marcada por los oficios textiles, un incendio devastador y la arquitectura modernista. La plaza principal, el Antiguo Ayuntamiento y las casas de madera cuentan la historia de la región valaca meridional.",
    "support": "Explora en el mapa de Europe Explorer la plaza histórica, los museos y los lugares del paisaje de los Cárpatos Blancos.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Una ciudad renacida después del incendio",
    "story": "Valašské Klobouky aparece en documentos de 1341 y recibió privilegios urbanos quince años después. Su posición en las rutas del sur de Valaquia favoreció su desarrollo como centro económico del señorío de Brumov. La pañería, el tejido de lino y el teñido dieron forma durante siglos a la vida local. El aspecto de la ciudad cambió radicalmente tras el incendio del 29 de julio de 1896, que destruyó casi la mitad de sus edificios. Sobrevivieron algunas casas de madera de finales del siglo XVIII y comienzos del XIX, testigos de una forma de vida rural anterior. En la plaza se encuentran el Antiguo Ayuntamiento, sede del museo municipal, y una picota de piedra del siglo XVI. La Casa Roja, construida en 1781, recuerda la importancia de la producción textil.",
    "imageAlt": "Plaza Masaryk en Valašské Klobouky con el Antiguo Ayuntamiento y la columna mariana",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Valašské Klobouky – artisanat valaques, Art nouveau et Carpates blanches | Europe Explorer",
    "description": "Découvrez Valašské Klobouky dans les Carpates blanches : sa place historique, l'ancien hôtel de ville, la Maison rouge, les maisons en bois et Hubert Gessner.",
    "kicker": "Une ville où la tradition valaque rencontre l'élégance de l'Art nouveau",
    "lead": "Dans une vallée au nord des Carpates blanches, Valašské Klobouky conserve le souvenir des métiers du textile, d'un incendie dévastateur et de l'essor de l'Art nouveau. Sa place centrale, son ancien hôtel de ville et ses maisons en bois racontent l'histoire du sud de la Valachie.",
    "support": "Explorez sur la carte Europe Explorer la place historique, les musées et les paysages des Carpates blanches.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Une ville reconstruite après les flammes",
    "story": "Valašské Klobouky est mentionnée dans les sources écrites dès 1341 et reçoit des privilèges urbains quinze ans plus tard. Située sur les routes du sud de la Valachie, la ville devient un centre économique du domaine de Brumov. Le drap, le tissage du lin et la teinture occupent longtemps une place essentielle dans la vie locale. Son visage change profondément après l'incendie du 29 juillet 1896, qui détruit près de la moitié des bâtiments. Quelques maisons à colombages de la fin du XVIIIe et du début du XIXe siècle échappent au sinistre et conservent la mémoire de l'habitat ancien. Sur la place se trouvent l'ancien hôtel de ville, qui abrite le musée municipal, et un pilori de pierre du XVIe siècle. La Maison rouge, construite en 1781, rappelle l'importance du travail du drap.",
    "imageAlt": "Place Masaryk à Valašské Klobouky avec l'ancien hôtel de ville et la colonne mariale",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Valašské Klobouky – artigianato valacco, Art Nouveau e Carpazi Bianchi | Europe Explorer",
    "description": "Scopri Valašské Klobouky nei Carpazi Bianchi: la piazza storica, il Municipio Vecchio, la Casa Rossa, le case in legno e l'architettura di Hubert Gessner.",
    "kicker": "Dove la tradizione valacca incontra l'eleganza dell'Art Nouveau",
    "lead": "In una valle sul margine settentrionale dei Carpazi Bianchi si conserva una città plasmata dai mestieri tessili, da un incendio devastante e dall'arrivo dell'Art Nouveau. La piazza principale, il Municipio Vecchio e le case in legno raccontano la storia stratificata della Valacchia meridionale.",
    "support": "Esplora sulla mappa di Europe Explorer la piazza storica, i musei e i luoghi del paesaggio dei Carpazi Bianchi.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Una città rinata dopo le fiamme",
    "story": "Valašské Klobouky è documentata per la prima volta nel 1341 e riceve privilegi cittadini quindici anni più tardi. La posizione lungo le vie del sud della Valacchia favorì il suo sviluppo come centro economico del dominio di Brumov. La produzione di panni, la tessitura del lino e la tintura furono a lungo mestieri fondamentali. L'aspetto della città cambiò profondamente dopo l'incendio del 29 luglio 1896, che distrusse quasi metà degli edifici. Sopravvissero alcune case in legno della fine del Settecento e dell'inizio dell'Ottocento, preziose testimonianze dell'abitare tradizionale. Sulla piazza si trovano il Municipio Vecchio, oggi sede del museo cittadino, e una gogna in pietra del XVI secolo. La Casa Rossa, costruita nel 1781, ricorda la tradizione tessile locale.",
    "imageAlt": "Piazza Masaryk a Valašské Klobouky con il Municipio Vecchio e la colonna mariana",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Valašské Klobouky – Walachijse ambachten, art nouveau en de Witte Karpaten | Europe Explorer",
    "description": "Ontdek Valašské Klobouky in de Witte Karpaten: het historische plein, het oude stadhuis, het Rode Huis, houten huizen en het werk van Hubert Gessner.",
    "kicker": "Waar Walachijse tradities en de elegantie van art nouveau samenkomen",
    "lead": "In een vallei aan de noordrand van de Witte Karpaten ligt een stad die gevormd werd door textielambachten, een verwoestende brand en de opkomst van art nouveau. Het centrale plein, het oude stadhuis en de houten huizen vertellen het gelaagde verhaal van Zuid-Walachije.",
    "support": "Verken op de Europe Explorer-kaart het historische plein, de musea en plekken in het landschap van de Witte Karpaten.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Een stad die na de brand herrees",
    "story": "Valašské Klobouky wordt al in 1341 schriftelijk vermeld en kreeg vijftien jaar later stadsprivileges. Door de ligging aan routes door Zuid-Walachije groeide de plaats uit tot een economisch centrum van het landgoed Brumov. Lakenproductie, linnenweverij en verven waren eeuwenlang belangrijke ambachten. Het stadsbeeld veranderde ingrijpend door de brand van 29 juli 1896, waarbij bijna de helft van de bebouwing verloren ging. Enkele houten huizen uit het einde van de achttiende en het begin van de negentiende eeuw bleven behouden en bewaren de herinnering aan oudere woontradities. Aan het plein staan het oude stadhuis, nu het stadsmuseum, en een stenen schandpaal uit de zestiende eeuw. Het Rode Huis uit 1781 herinnert aan de plaatselijke textielnijverheid.",
    "imageAlt": "Masarykplein in Valašské Klobouky met het oude stadhuis en de Mariakolom",
    "back": "Terug naar Europe Explorer"
  }
}

function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function mapUrl(lang){const p=new URLSearchParams({view:'map',country:'CZ',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return '/?'+p.toString()}
function breadcrumbHtml(lang){return '<nav class="eyebrow breadcrumb" aria-label="'+escapeHtml(LABELS[lang].breadcrumb)+'"><a href="/'+lang+'/places/czechia">'+escapeHtml(COUNTRY[lang])+'</a><span aria-hidden="true">›</span><a href="/'+lang+'/places/czechia/central-moravia">'+escapeHtml(REGION[lang])+'</a><span aria-hidden="true">›</span><span aria-current="page">Valašské Klobouky</span></nav>'}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const jsonLd=[
  {'@context':'https://schema.org','@type':'City',name:'Valašské Klobouky',alternateName:['Walachisch Klobouk','Walachisch Klobau'],geo:{'@type':'GeoCoordinates',latitude:Number(CENTER.lat),longitude:Number(CENTER.lon)},description:t.description,url:canonical,image:PHOTO.src},
  {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[
   {'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/czechia'},
   {'@type':'ListItem',position:2,name:REGION[lang],item:SITE+'/'+lang+'/places/czechia/central-moravia'},
   {'@type':'ListItem',position:3,name:'Valašské Klobouky',item:canonical}
  ]}
 ]
 const discovery=await destinationDiscoveryHtml(lang,'cz-valasske-klobouky')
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
 '<div class="copy"><p class="kicker">'+escapeHtml(t.kicker)+'</p><h1>Valašské Klobouky</h1><p class="lead">'+escapeHtml(t.lead)+'</p><p class="map-support">'+escapeHtml(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang)+'">'+escapeHtml(t.cta)+' <span aria-hidden="true">↗</span></a></div></div>',
 '<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="1280" height="960" alt="'+escapeHtml(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure>',
 '</div></section>','<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+escapeHtml(t.storyTitle)+'</h2><p>'+escapeHtml(t.story)+'</p></article></section>',
 discovery,'</main>','<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">'+escapeHtml(t.back)+' ↗</a></footer>','</div></body></html>'
 ].join('\n')
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
