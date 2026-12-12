import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/czechia/hlucin'
const CENTER={lat:'49.8965',lon:'18.18747',zoom:'16'}
const PHOTO={
  "src": "https://upload.wikimedia.org/wikipedia/commons/2/2b/Hlu%C4%8D%C3%ADn_radnice.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Hlu%C4%8D%C3%ADn_radnice.jpg",
  "author": "Petr Štefek",
  "license": "CC BY-SA 3.0 CZ",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/cz/deed.en"
}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY={cs:'Česká republika',de:'Tschechien',en:'Czechia',es:'Chequia',fr:'Tchéquie',it:'Cechia',nl:'Tsjechië'}
const REGION={cs:'Severní Morava a Slezsko',de:'Nordmähren und Schlesien',en:'North Moravia and Silesia',es:'Moravia del Norte y Silesia',fr:'Moravie du Nord et Silésie',it:'Moravia settentrionale e Slesia',nl:'Noord-Moravië en Silezië'}
const LABELS={cs:{breadcrumb:'Drobečková navigace',language:'Jazyk'},de:{breadcrumb:'Brotkrumennavigation',language:'Sprache'},en:{breadcrumb:'Breadcrumb',language:'Language'},es:{breadcrumb:'Ruta de navegación',language:'Idioma'},fr:{breadcrumb:'Fil d’Ariane',language:'Langue'},it:{breadcrumb:'Percorso di navigazione',language:'Lingua'},nl:{breadcrumb:'Kruimelpad',language:'Taal'}}
const LANGS={
  "cs": {
    "locale": "cs_CZ",
    "title": "Hlučín – slezské město s příběhem proměnlivých hranic | Europe Explorer",
    "description": "Objevte Hlučín: renesanční zámek s Muzeem Hlučínska, zbytky městského opevnění, kostel sv. Jana Křtitele i příběh svébytného pohraničního regionu.",
    "kicker": "Slezské město, kde se potkávají hranice i příběhy",
    "lead": "Hlučín si uchoval klidné historické jádro a jedinečnou identitu kraje, který po staletí ležel na rozhraní českých, slezských a pruských dějin.",
    "support": "Na mapě Europe Exploreru prozkoumejte zámek, historické centrum, zbytky hradeb i Hlučínské jezero a další místa v okolí.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Město na křižovatce slezských dějin",
    "story": "Tradice klade založení Hlučína do roku 1256 a spojuje je s Přemyslem Otakarem II.; písemné doklady potvrzují město nejpozději roku 1303. Leží na cestě mezi Opavou a Ostravou, v krajině, jejíž dějiny opakovaně měnily slezské hranice. V letech 1525–1535 získalo opevnění s branami; jeho zbytky jsou dodnes patrné v ulicích Na Valech, U Bašty a Hrnčířské. Z někdejšího hradu vznikl zámek, přestavěný v 16. století na renesanční sídlo, v němž dnes sídlí Muzeum Hlučínska. Nad centrem stojí kostel sv. Jana Křtitele. Roku 1742 připadlo Hlučínsko Prusku a v roce 1920 se stalo součástí Československa. Pohraniční zkušenost se promítla do místní řeči, zvyků i identity. Historické jádro si zachovalo měřítko menšího slezského města a roku 1992 bylo vyhlášeno městskou památkovou zónou.",
    "imageAlt": "Radnice na historickém náměstí v Hlučíně",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Hlučín (Hultschin) – schlesische Stadt im Wandel der Grenzen | Europe Explorer",
    "description": "Entdecken Sie Hlučín mit Schloss und Museum der Hultschiner Region, Resten der Stadtbefestigung, der Johanneskirche und seiner besonderen Grenzgeschichte.",
    "kicker": "Eine schlesische Stadt zwischen wechselnden Grenzen",
    "lead": "Hlučín bewahrt eine ruhige historische Altstadt und die besondere Identität einer Region, die über Jahrhunderte an der Schnittstelle böhmischer, schlesischer und preußischer Geschichte lag.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte das Schloss, die Altstadt, Reste der Befestigung, den Hlučín-See und weitere Orte der Umgebung.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Eine Stadt am Schnittpunkt schlesischer Geschichte",
    "story": "Die Gründung von Hlučín wird traditionell auf 1256 und König Přemysl Otakar II. zurückgeführt; schriftlich ist die Stadt spätestens 1303 belegt. Sie liegt an der Verbindung zwischen Opava und Ostrava, in einer Landschaft, deren Geschichte von wechselnden schlesischen Grenzen geprägt wurde. Zwischen 1525 und 1535 erhielt die Stadt eine Befestigung mit Toren. Reste davon sind noch heute in den Straßen Na Valech, U Bašty und Hrnčířská zu sehen. Aus einer älteren Burg entwickelte sich das Schloss, das im 16. Jahrhundert zu einem Renaissancebau umgestaltet wurde. Heute beherbergt es das Museum der Hultschiner Region. Über dem Zentrum erhebt sich die Kirche Johannes des Täufers. 1742 kam das Hultschiner Ländchen zu Preußen, 1920 wurde es Teil der Tschechoslowakei.",
    "imageAlt": "Rathaus am historischen Platz in Hlučín",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Hlučín – a Silesian town shaped by changing borders | Europe Explorer",
    "description": "Discover Hlučín’s château and regional museum, surviving town fortifications, St John the Baptist Church and the distinctive history of its borderland.",
    "kicker": "A Silesian town between changing frontiers",
    "lead": "Hlučín preserves a quiet historic centre and the distinctive identity of a borderland shaped for centuries by Czech, Silesian and Prussian history.",
    "support": "Explore the château, historic centre, surviving fortifications, Hlučín Lake and other nearby places on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "A town at the crossroads of Silesian history",
    "story": "Hlučín’s foundation is traditionally dated to 1256 and associated with King Přemysl Otakar II, although documentary evidence confirms the town by 1303. It lies on the route between Opava and Ostrava, in a borderland shaped by changing frontiers in Silesia. Between 1525 and 1535, the town gained fortifications with gates; remains can still be seen along Na Valech, U Bašty and Hrnčířská streets. An earlier castle developed into a château, remodelled as a Renaissance residence in the sixteenth century. Today it houses the Museum of the Hlučín Region. The Church of St John the Baptist rises above the centre. In 1742 the region became part of Prussia, and in 1920 it joined Czechoslovakia. This distinctive borderland experience continues to shape local speech, customs and identity.",
    "imageAlt": "Town hall on the historic square in Hlučín",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Hlučín – ciudad silesiana marcada por las fronteras | Europe Explorer",
    "description": "Descubre el palacio y el museo regional de Hlučín, los restos de las murallas, la iglesia de San Juan Bautista y la singular historia fronteriza de la ciudad.",
    "kicker": "Una ciudad silesiana entre fronteras cambiantes",
    "lead": "Hlučín conserva un tranquilo centro histórico y la identidad singular de una región marcada durante siglos por la historia checa, silesiana y prusiana.",
    "support": "Explora en el mapa de Europe Explorer el palacio, el casco histórico, los restos de las fortificaciones, el lago de Hlučín y sus alrededores.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Una ciudad en la encrucijada de la historia silesiana",
    "story": "La fundación de Hlučín se sitúa tradicionalmente en 1256 y se relaciona con el rey Přemysl Otakar II, aunque los documentos confirman la ciudad a más tardar en 1303. Se encuentra en la ruta entre Opava y Ostrava, en una zona fronteriza marcada por los cambios de las fronteras de Silesia. Entre 1525 y 1535 la ciudad obtuvo fortificaciones con puertas; aún se conservan restos en las calles Na Valech, U Bašty y Hrnčířská. De un antiguo castillo surgió el palacio, transformado en residencia renacentista durante el siglo XVI. Hoy alberga el Museo de la Región de Hlučín. Sobre el centro se alza la iglesia de San Juan Bautista. En 1742 la región pasó a Prusia y en 1920 se incorporó a Checoslovaquia. Esta experiencia fronteriza sigue presente en el habla, las costumbres y la identidad local.",
    "imageAlt": "Ayuntamiento en la plaza histórica de Hlučín",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Hlučín – une ville silésienne au gré des frontières | Europe Explorer",
    "description": "Découvrez le château et le musée régional de Hlučín, les vestiges des fortifications, l’église Saint-Jean-Baptiste et l’histoire singulière de cette région frontalière.",
    "kicker": "Une ville silésienne entre frontières mouvantes",
    "lead": "Hlučín a conservé un centre historique paisible et l’identité singulière d’une région façonnée pendant des siècles par les histoires tchèque, silésienne et prussienne.",
    "support": "Explorez sur la carte Europe Explorer le château, le centre historique, les vestiges des remparts, le lac de Hlučín et les environs.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Une ville au carrefour de l’histoire silésienne",
    "story": "La fondation de Hlučín est traditionnellement située en 1256 et associée au roi Přemysl Otakar II, même si les documents attestent la ville au plus tard en 1303. Elle se trouve sur la route entre Opava et Ostrava, dans une région frontalière marquée par les changements de frontières en Silésie. Entre 1525 et 1535, la ville reçut des fortifications percées de portes ; des vestiges sont encore visibles dans les rues Na Valech, U Bašty et Hrnčířská. Un ancien château évolua en résidence seigneuriale, transformée en château Renaissance au XVIe siècle. Il accueille aujourd’hui le Musée de la région de Hlučín. L’église Saint-Jean-Baptiste domine le centre. En 1742, la région passa sous domination prussienne, avant de rejoindre la Tchécoslovaquie en 1920.",
    "imageAlt": "Hôtel de ville sur la place historique de Hlučín",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Hlučín – città slesiana tra confini mutevoli | Europe Explorer",
    "description": "Scopri il castello e il museo regionale di Hlučín, i resti delle fortificazioni, la chiesa di San Giovanni Battista e la singolare storia di questa terra di confine.",
    "kicker": "Una città slesiana tra confini in trasformazione",
    "lead": "Hlučín conserva un tranquillo centro storico e l’identità particolare di una regione segnata per secoli dalla storia boema, slesiana e prussiana.",
    "support": "Esplora sulla mappa di Europe Explorer il castello, il centro storico, i resti delle mura, il lago di Hlučín e i luoghi vicini.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Una città al crocevia della storia slesiana",
    "story": "La fondazione di Hlučín viene tradizionalmente collocata nel 1256 e collegata al re Přemysl Otakar II, anche se i documenti attestano la città entro il 1303. Si trova sulla via tra Opava e Ostrava, in una terra di confine segnata dai mutamenti delle frontiere della Slesia. Tra il 1525 e il 1535 la città fu cinta da fortificazioni con porte; alcuni resti sono ancora visibili nelle vie Na Valech, U Bašty e Hrnčířská. Da un antico castello si sviluppò una residenza signorile, trasformata in castello rinascimentale nel XVI secolo. Oggi ospita il Museo della regione di Hlučín. Sopra il centro si innalza la chiesa di San Giovanni Battista. Nel 1742 la regione passò alla Prussia e nel 1920 entrò a far parte della Cecoslovacchia.",
    "imageAlt": "Municipio sulla piazza storica di Hlučín",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Hlučín – een Silezische stad met een grensverhaal | Europe Explorer",
    "description": "Ontdek het kasteel en regiomuseum van Hlučín, de overblijfselen van de stadsmuren, de Sint-Johannes-de-Doperkerk en de bijzondere grensgeschiedenis.",
    "kicker": "Een Silezische stad tussen veranderende grenzen",
    "lead": "Hlučín heeft een rustige historische kern en een eigen regionale identiteit behouden, gevormd door eeuwen Tsjechische, Silezische en Pruisische geschiedenis.",
    "support": "Verken op de Europe Explorer-kaart het kasteel, het historische centrum, resten van de vestingwerken, het Hlučínmeer en de omgeving.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Een stad op het kruispunt van de Silezische geschiedenis",
    "story": "De stichting van Hlučín wordt traditioneel in 1256 geplaatst en verbonden met koning Přemysl Otakar II, al bevestigen bronnen het bestaan van de stad uiterlijk in 1303. De plaats ligt aan de route tussen Opava en Ostrava, in een grensgebied waarvan de geschiedenis veranderde door verschuivende grenzen in Silezië. Tussen 1525 en 1535 kreeg de stad verdedigingsmuren met poorten; resten zijn nog te zien in de straten Na Valech, U Bašty en Hrnčířská. Uit een ouder kasteel ontwikkelde zich een residentie die in de zestiende eeuw tot renaissancekasteel werd verbouwd. Tegenwoordig huisvest het het Museum van de regio Hlučín. Boven het centrum staat de Sint-Johannes-de-Doperkerk. In 1742 kwam de regio bij Pruisen en in 1920 werd zij onderdeel van Tsjecho-Slowakije.",
    "imageAlt": "Stadhuis aan het historische plein in Hlučín",
    "back": "Terug naar Europe Explorer"
  }
}

function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function mapUrl(lang){const p=new URLSearchParams({view:'map',country:'CZ',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return '/?'+p.toString()}
function breadcrumbHtml(lang){return '<nav class="eyebrow breadcrumb" aria-label="'+escapeHtml(LABELS[lang].breadcrumb)+'"><a href="/'+lang+'/places/czechia">'+escapeHtml(COUNTRY[lang])+'</a><span aria-hidden="true">›</span><a href="/'+lang+'/places/czechia/north-moravia-silesia">'+escapeHtml(REGION[lang])+'</a><span aria-hidden="true">›</span><span aria-current="page">Hlučín</span></nav>'}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const jsonLd=[
  {'@context':'https://schema.org','@type':'City',name:'Hlučín',alternateName:['Hultschin'],geo:{'@type':'GeoCoordinates',latitude:Number(CENTER.lat),longitude:Number(CENTER.lon)},description:t.description,url:canonical,image:PHOTO.src},
  {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[
   {'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/czechia'},
   {'@type':'ListItem',position:2,name:REGION[lang],item:SITE+'/'+lang+'/places/czechia/north-moravia-silesia'},
   {'@type':'ListItem',position:3,name:'Hlučín',item:canonical}
  ]}
 ]
 const discovery=await destinationDiscoveryHtml(lang,'cz-hlucin')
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
 '<div class="copy"><p class="kicker">'+escapeHtml(t.kicker)+'</p><h1>Hlučín</h1><p class="lead">'+escapeHtml(t.lead)+'</p><p class="map-support">'+escapeHtml(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang)+'">'+escapeHtml(t.cta)+' <span aria-hidden="true">↗</span></a></div></div>',
 '<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="5318" height="3538" alt="'+escapeHtml(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure>',
 '</div></section>','<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+escapeHtml(t.storyTitle)+'</h2><p>'+escapeHtml(t.story)+'</p></article></section>',
 discovery,'</main>','<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">'+escapeHtml(t.back)+' ↗</a></footer>','</div></body></html>'
 ].join('\n')
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
