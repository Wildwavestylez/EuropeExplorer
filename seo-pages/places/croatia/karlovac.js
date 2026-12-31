import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/croatia/karlovac'
const DESTINATION_ID='hr-karlovac'
const CENTER={lat:'45.4929',lon:'15.5553',zoom:'15'}
const COUNTRY_PATH='/places/croatia/central-croatia-slavonia'
const REGION_PATH='/places/croatia/central-croatia-slavonia'
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Stari%20grad%20Dubovac%20-%20Karlovac.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Stari%20grad%20Dubovac%20-%20Karlovac.jpg","author":"Miroslav.vajdic","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":6000,"height":4000}
const T={
  "cs": {
    "locale": "cs_HR",
    "country": "Chorvatsko",
    "region": "Središnja Hrvatska a Slavonie",
    "title": "Karlovac – renesanční pevnost na čtyřech řekách | Europe Explorer",
    "description": "Objevte Karlovac, město čtyř řek s renesanční pevností ve tvaru hvězdy, hradem Dubovac, parky a historickým centrem.",
    "kicker": "Renesanční hvězda mezi čtyřmi řekami a zelenými parky",
    "lead": "Karlovac vznikl jako plánovaná pevnost ve tvaru šesticípé hvězdy a dnes zve k procházkám mezi historickými ulicemi, zelenými parky a břehy čtyř řek. Jeho pevnostní minulost se tu potkává s městským životem a okolní přírodou.",
    "support": "Prozkoumejte pevnostní centrum Karlovace, hrad Dubovac i čtyři řeky na interaktivní mapě Europe Explorer.",
    "cta": "Prozkoumat Karlovac na mapě",
    "storyTitle": "Město vystavěné podle tvaru renesanční hvězdy",
    "story": "Karlovac byl založen 13. července 1579 jako vojenská pevnost na strategickém místě mezi řekami Kupou a Koranou. Jeho půdorys šesticípé hvězdy, pravidelné ulice a centrální náměstí vycházejí z ideálu renesančního plánovaného města. Staré jádro, známé jako Hvězda, dodnes odhaluje tento geometrický koncept v ulicích, zbytcích hradeb i zelených pásech někdejších příkopů. Město se postupně proměnilo z vojenského sídla v obchodní a řemeslné centrum. Nad střechami stojí hrad Dubovac, středověká pevnost na kopci s věží a výhledem do krajiny, jejíž historie sahá nejméně do 13. století. Karlovac je také městem parků a čtyř řek – Kupa, Korana, Mrežnica a Dobra utvářejí jeho okolí, promenády i možnosti koupání a vodních aktivit. Historické centrum, muzea, akvárium Aquatika a zelené břehy spojují dějiny, architekturu a přírodu.",
    "factLabel": "Věděli jste?",
    "fact": "Karlovac slaví své narozeniny 13. července – právě v tento den roku 1579 začala stavba pevnosti ve tvaru šesticípé hvězdy.",
    "imageAlt": "Hrad Dubovac, středověká pevnost nad Karlovacem"
  },
  "de": {
    "locale": "de_HR",
    "country": "Kroatien",
    "region": "Zentralkroatien und Slawonien",
    "title": "Karlovac – Renaissancefestung an vier Flüssen | Europe Explorer",
    "description": "Entdecken Sie Karlovac, die Stadt der vier Flüsse mit sternförmiger Renaissancefestung, Burg Dubovac, Parks und Altstadt.",
    "kicker": "Ein Renaissance-Stern zwischen vier Flüssen und grünen Parks",
    "lead": "Karlovac entstand als geplante Festungsstadt in Form eines sechszackigen Sterns und lädt heute zu Spaziergängen durch historische Straßen, grüne Parks und entlang der vier Flüsse ein.",
    "support": "Entdecken Sie die sternförmige Altstadt, Burg Dubovac und die vier Flüsse auf der interaktiven Europe-Explorer-Karte.",
    "cta": "Karlovac auf der Karte entdecken",
    "storyTitle": "Eine Stadt nach dem Muster eines Renaissance-Sterns",
    "story": "Karlovac wurde am 13. Juli 1579 als Militärfestung zwischen Kupa und Korana gegründet. Der sechszackige Grundriss, die regelmäßigen Straßen und der zentrale Platz folgen dem Ideal einer geplanten Renaissance-Stadt. Die Altstadt, die Stern genannt wird, zeigt diese Geometrie noch heute im Straßenmuster, in Resten der Befestigung und in grünen ehemaligen Gräben. Aus dem Militärort entwickelte sich ein Handels- und Handwerkszentrum. Über den Dächern erhebt sich die Burg Dubovac, eine mittelalterliche Anlage auf einem Hügel mit hohem Turm und weitem Blick, deren Geschichte mindestens bis ins 13. Jahrhundert zurückreicht. Karlovac ist auch eine Stadt der Parks und vier Flüsse: Kupa, Korana, Mrežnica und Dobra prägen Umgebung, Promenaden und Möglichkeiten zum Baden und Wassersport. Historische Straßen, Museen, das Süßwasseraquarium Aquatika und grüne Flussufer verbinden Geschichte, Architektur und Natur.",
    "factLabel": "Schon gewusst?",
    "fact": "Karlovac feiert am 13. Juli Geburtstag – an diesem Tag im Jahr 1579 begann der Bau der sechszackigen Festung.",
    "imageAlt": "Burg Dubovac, eine mittelalterliche Festung über Karlovac"
  },
  "en": {
    "locale": "en_HR",
    "country": "Croatia",
    "region": "Central Croatia and Slavonia",
    "title": "Karlovac – Renaissance star fortress on four rivers | Europe Explorer",
    "description": "Discover Karlovac, a town of four rivers with a star-shaped Renaissance fortress, Dubovac Castle, parks and historic streets.",
    "kicker": "A Renaissance star between four rivers and leafy parks",
    "lead": "Karlovac began as a planned fortress shaped like a six-pointed star and today invites visitors to explore historic streets, green parks and the banks of four rivers.",
    "support": "Explore Karlovac’s star-shaped old town, Dubovac Castle and four rivers on the interactive Europe Explorer map.",
    "cta": "Explore Karlovac on the map",
    "storyTitle": "A town laid out as a Renaissance star",
    "story": "Karlovac was founded on 13 July 1579 as a military fortress between the Kupa and Korana rivers. Its six-pointed star plan, regular streets and central square reflect the Renaissance ideal of a planned town. The historic core, known as the Star, still reveals this geometry in its street pattern, surviving fortification traces and green strips that follow former moats. The garrison town gradually became a trading and crafts centre. Above the rooftops stands Dubovac Castle, a medieval stronghold on a hill with a tall tower and broad views, whose history reaches back at least to the 13th century. Karlovac is also a city of parks and four rivers: the Kupa, Korana, Mrežnica and Dobra shape its surroundings, promenades and opportunities for swimming and river activities. Historic streets, museums, the Aquatika freshwater aquarium and leafy riverbanks bring together history, architecture and nature.",
    "factLabel": "Did you know?",
    "fact": "Karlovac celebrates its birthday on 13 July, the date construction of its six-pointed fortress began in 1579.",
    "imageAlt": "Dubovac Castle, a medieval fortress above Karlovac"
  },
  "es": {
    "locale": "es_HR",
    "country": "Croacia",
    "region": "Croacia central y Eslavonia",
    "title": "Karlovac – fortaleza renacentista junto a cuatro ríos | Europe Explorer",
    "description": "Descubre Karlovac, la ciudad de cuatro ríos con una fortaleza renacentista en forma de estrella, el castillo Dubovac y parques.",
    "kicker": "Una estrella renacentista entre cuatro ríos y parques verdes",
    "lead": "Karlovac nació como fortaleza planificada con forma de estrella de seis puntas y hoy invita a recorrer calles históricas, parques verdes y las orillas de cuatro ríos.",
    "support": "Explora el casco antiguo estrellado de Karlovac, el castillo Dubovac y sus cuatro ríos en el mapa interactivo de Europe Explorer.",
    "cta": "Explorar Karlovac en el mapa",
    "storyTitle": "Una ciudad trazada como una estrella renacentista",
    "story": "Karlovac fue fundada el 13 de julio de 1579 como fortaleza militar entre los ríos Kupa y Korana. Su plano de seis puntas, las calles regulares y la plaza central responden al ideal renacentista de una ciudad planificada. El núcleo histórico, conocido como la Estrella, aún muestra esa geometría en el trazado urbano, los restos de las defensas y las franjas verdes de los antiguos fosos. La guarnición se convirtió poco a poco en un centro comercial y artesanal. Sobre los tejados se alza el castillo Dubovac, una fortaleza medieval en una colina con una torre alta y amplias vistas, cuya historia se remonta al menos al siglo XIII. Karlovac es también una ciudad de parques y cuatro ríos: Kupa, Korana, Mrežnica y Dobra definen el entorno, los paseos y las opciones de baño y actividades acuáticas. Sus calles históricas, museos, el acuario Aquatika y las riberas arboladas reúnen historia, arquitectura y naturaleza.",
    "factLabel": "¿Sabías que…?",
    "fact": "Karlovac celebra su aniversario el 13 de julio, fecha en que comenzó la construcción de la fortaleza estrellada en 1579.",
    "imageAlt": "El castillo Dubovac, una fortaleza medieval sobre Karlovac"
  },
  "fr": {
    "locale": "fr_HR",
    "country": "Croatie",
    "region": "Croatie centrale et Slavonie",
    "title": "Karlovac – forteresse Renaissance au bord de quatre rivières | Europe Explorer",
    "description": "Découvrez Karlovac, la ville des quatre rivières avec sa forteresse Renaissance en étoile, le château de Dubovac et ses parcs.",
    "kicker": "Une étoile Renaissance entre quatre rivières et des parcs verdoyants",
    "lead": "Karlovac est née comme forteresse planifiée en forme d’étoile à six branches et invite aujourd’hui à parcourir ses rues historiques, ses parcs et les rives de quatre rivières.",
    "support": "Explorez la vieille ville en étoile, le château de Dubovac et les quatre rivières sur la carte interactive Europe Explorer.",
    "cta": "Explorer Karlovac sur la carte",
    "storyTitle": "Une ville dessinée comme une étoile de la Renaissance",
    "story": "Karlovac fut fondée le 13 juillet 1579 comme forteresse militaire entre la Kupa et la Korana. Son plan à six branches, ses rues régulières et sa place centrale reflètent l’idéal Renaissance d’une ville planifiée. Le centre historique, appelé l’Étoile, révèle encore cette géométrie dans son réseau de rues, les vestiges des fortifications et les espaces verts des anciens fossés. La garnison est devenue peu à peu un centre commercial et artisanal. Au-dessus des toits se dresse le château de Dubovac, forteresse médiévale sur une colline, avec une haute tour et un vaste panorama ; son histoire remonte au moins au XIIIe siècle. Karlovac est aussi une ville de parcs et de quatre rivières : la Kupa, la Korana, la Mrežnica et la Dobra façonnent ses promenades et les possibilités de baignade et d’activités nautiques. Rues anciennes, musées, aquarium Aquatika et berges verdoyantes réunissent histoire, architecture et nature.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Karlovac fête sa fondation le 13 juillet, jour où la construction de sa forteresse à six branches commença en 1579.",
    "imageAlt": "Le château de Dubovac, forteresse médiévale dominant Karlovac"
  },
  "it": {
    "locale": "it_HR",
    "country": "Croazia",
    "region": "Croazia centrale e Slavonia",
    "title": "Karlovac – fortezza rinascimentale tra quattro fiumi | Europe Explorer",
    "description": "Scoprite Karlovac, la città dei quattro fiumi con la fortezza rinascimentale a stella, il castello di Dubovac e i parchi.",
    "kicker": "Una stella rinascimentale tra quattro fiumi e parchi verdi",
    "lead": "Karlovac nacque come fortezza pianificata a forma di stella a sei punte e oggi invita a passeggiare tra vie storiche, parchi verdi e rive di quattro fiumi.",
    "support": "Esplorate il centro storico a stella, il castello di Dubovac e i quattro fiumi sulla mappa interattiva Europe Explorer.",
    "cta": "Esplora Karlovac sulla mappa",
    "storyTitle": "Una città progettata come una stella rinascimentale",
    "story": "Karlovac fu fondata il 13 luglio 1579 come fortezza militare tra i fiumi Kupa e Korana. La pianta a sei punte, le strade regolari e la piazza centrale seguono l’ideale rinascimentale della città pianificata. Il nucleo storico, chiamato la Stella, conserva questa geometria nel reticolo urbano, nei resti delle fortificazioni e nelle fasce verdi degli antichi fossati. La guarnigione si trasformò gradualmente in un centro commerciale e artigianale. Sopra i tetti si erge il castello di Dubovac, fortezza medievale su una collina con torre alta e ampio panorama, la cui storia risale almeno al XIII secolo. Karlovac è anche una città di parchi e quattro fiumi: Kupa, Korana, Mrežnica e Dobra modellano i dintorni, le passeggiate e le possibilità di nuotare e praticare attività fluviali. Strade storiche, musei, acquario Aquatika e rive alberate uniscono storia, architettura e natura.",
    "factLabel": "Lo sapevate?",
    "fact": "Karlovac festeggia il proprio anniversario il 13 luglio, quando nel 1579 iniziò la costruzione della fortezza a sei punte.",
    "imageAlt": "Il castello di Dubovac, fortezza medievale sopra Karlovac"
  },
  "nl": {
    "locale": "nl_HR",
    "country": "Kroatië",
    "region": "Centraal-Kroatië en Slavonië",
    "title": "Karlovac – renaissancistische stervesting aan vier rivieren | Europe Explorer",
    "description": "Ontdek Karlovac, de stad van vier rivieren met een stervormige renaissancistische vesting, kasteel Dubovac en groene parken.",
    "kicker": "Een renaissancester tussen vier rivieren en groene parken",
    "lead": "Karlovac begon als geplande vesting in de vorm van een zespuntige ster en nodigt nu uit tot wandelingen door historische straten, groene parken en langs vier rivieren.",
    "support": "Verken de stervormige oude stad, kasteel Dubovac en de vier rivieren op de interactieve kaart van Europe Explorer.",
    "cta": "Ontdek Karlovac op de kaart",
    "storyTitle": "Een stad ontworpen als een renaissancester",
    "story": "Karlovac werd op 13 juli 1579 gesticht als militaire vesting tussen de rivieren Kupa en Korana. De zespuntige plattegrond, regelmatige straten en het centrale plein weerspiegelen het renaissance-ideaal van een geplande stad. De historische kern, bekend als de Ster, toont deze geometrie nog steeds in het stratenpatroon, resten van de verdedigingswerken en groene stroken langs voormalige grachten. De garnizoensstad groeide uit tot handels- en ambachtscentrum. Boven de daken staat kasteel Dubovac, een middeleeuwse burcht op een heuvel met een hoge toren en weids uitzicht, waarvan de geschiedenis minstens tot de 13e eeuw teruggaat. Karlovac is ook een stad van parken en vier rivieren: Kupa, Korana, Mrežnica en Dobra bepalen landschap, promenades en mogelijkheden om te zwemmen en op het water actief te zijn. Historische straten, musea, aquarium Aquatika en groene rivieroevers brengen geschiedenis, architectuur en natuur samen.",
    "factLabel": "Wist u dat?",
    "fact": "Karlovac viert zijn verjaardag op 13 juli, de dag waarop in 1579 de bouw van de zespuntige vesting begon.",
    "imageAlt": "Kasteel Dubovac, een middeleeuwse vesting boven Karlovac"
  }
}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function mapUrl(lang){return '/?view=map&country=HR&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():'en';const t=T[lang],canonical=SITE+'/'+lang+SLUG,alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join(''),languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join(''),discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Karlovac',containedInPlace:{'@type':'AdministrativeArea',name:'Karlovac-Zagorje County'},description:t.description,url:canonical},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Karlovac',item:canonical}]}];const breadcrumb='<nav class="crumb" aria-label="Breadcrumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Karlovac</span></div></nav>';const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta name="twitter:card" content="summary"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:1fr;gap:38px;align-items:center}.copy{max-width:900px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.hero-art{display:none}.hero-art:before{content:'';position:absolute;inset:0;background:repeating-linear-gradient(0deg,transparent 0 28px,#b1c1c51c 29px 30px),repeating-linear-gradient(90deg,transparent 0 28px,#b1c1c51c 29px 30px);transform:rotate(-8deg) scale(1.2)}.art-orbit{position:absolute;left:8%;top:30%;width:84%;height:42%;border:1px solid #e3a35c77;border-radius:50%;transform:rotate(-25deg)}.art-orbit.two{transform:rotate(35deg);border-color:#8fa9b755}.art-dot{position:absolute;left:48%;top:44%;width:12px;height:12px;background:#f2a65a;border-radius:50%;box-shadow:0 0 0 8px #f2a65a22}.art-caption{position:absolute;bottom:18px;left:18px;color:#e3ad72;font:10px 'DM Mono',monospace;letter-spacing:1px}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero{padding-top:42px}.hero-grid{grid-template-columns:1fr}.hero-art{min-height:220px;order:2}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
.hero-media{margin:0;min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Karlovac</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.country)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
