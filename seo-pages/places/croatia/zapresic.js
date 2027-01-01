// Final static SEO cache refresh retry 2 for verified photo batch 588f0ca8.
import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/croatia/zapresic'
const DESTINATION_ID='hr-zapresic'
const CENTER={lat:'45.8564',lon:'15.8078',zoom:'15'}
const COUNTRY_PATH='/places/croatia/zagrebacka-zupanija'
const REGION_PATH='/places/croatia/zagrebacka-zupanija'
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={src:"https://upload.wikimedia.org/wikipedia/commons/3/3c/NOVI_DVORI_Zapre%C5%A1i%C4%87_2013_%2826%29.jpg",filePage:"https://commons.wikimedia.org/wiki/File:NOVI_DVORI_Zaprešić_2013_(26).jpg",author:"Miroslav.vajdic",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0"}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=HR&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_HR",
    "country": "Chorvatsko",
    "region": "Zagrebačka županija",
    "title": "Zaprešić – historická sídla a zelené parky západně od Záhřebu | Europe Explorer",
    "description": "Objevte Zaprešić: Nový dvůr Jelačićů, historické sídlo Lužnica, parky a příjemné městské okolí.",
    "kicker": "Město mezi záhřebskou metropolí a zeleným Zagorjem",
    "lead": "Zaprešić leží západně od Záhřebu a spojuje živé městské centrum s historickými sídly, parky a zelenou krajinou. Je známý zejména Novým dvorem Jelačićů, památkovým areálem spojeným s chorvatským báňem Josipem Jelačićem, i barokním komplexem Lužnica.",
    "support": "Prozkoumejte Zaprešić, jeho historické areály a okolní zajímavosti na mapě Europe Explorer podle dostupných mapových dat.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Historické dvory, parky a příběh chorvatského bána",
    "story": "Zaprešić se rozvíjel na západním okraji záhřebské oblasti, v krajině, která přechází k zeleným pahorkům Zagorje. Jeho nejvýraznější památkou je Novi dvori Jelačiće, historický statek a sídlo spojené s Josipem Jelačićem, významnou postavou chorvatských dějin 19. století. Areál tvoří soubor hospodářských a obytných budov, kaple svatého Josefa a parková krajina; připomíná život šlechtického statku i proměny regionu. Dalším pozoruhodným místem je Lužnica, barokní zámek s parkem, který je spojen s řeholní komunitou a duchovním životem. Zaprešić nabízí také každodenní městské služby, kulturní zázemí a snadné spojení do Záhřebu, přitom v jeho okolí nechybí zelené plochy a výletní cíle. Pro návštěvníka je dobrým výchozím bodem k poznávání západní části Zagrebačke županije, jejích historických sídel a klidnější krajiny za metropolí.",
    "factLabel": "Věděli jste?",
    "fact": "Nový dvůr Jelačićů je spojen s Josipem Jelačićem, chorvatským báňem a významnou osobností 19. století.",
    "imageAlt": "Nový dvůr Jelačićů v Zaprešići",
    "back": "Zpět na průvodce Chorvatskem"
  },
  "de": {
    "locale": "de_HR",
    "country": "Kroatien",
    "region": "Gespanschaft Zagreb",
    "title": "Zaprešić – historische Gutshöfe und grüne Parks westlich von Zagreb | Europe Explorer",
    "description": "Entdecken Sie Zaprešić: das Gut Novi Dvori Jelačić, das barocke Lužnica-Anwesen, Parks und eine grüne Umgebung.",
    "kicker": "Eine Stadt zwischen Zagreber Metropolraum und grünem Zagorje",
    "lead": "Zaprešić liegt westlich von Zagreb und verbindet ein lebendiges Stadtzentrum mit historischen Anwesen, Parks und grüner Landschaft. Besonders bekannt sind Novi Dvori Jelačić, ein historischer Gutskomplex, der mit dem kroatischen Ban Josip Jelačić verbunden ist, sowie das barocke Anwesen Lužnica.",
    "support": "Entdecken Sie Zaprešić, seine historischen Anlagen und die Umgebung auf der Europe-Explorer-Karte, soweit Kartendaten verfügbar sind.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Historische Gutshöfe, Parks und die Geschichte des kroatischen Banus",
    "story": "Zaprešić entwickelte sich am westlichen Rand des Zagreber Raums, dort wo die Landschaft in die grünen Hügel des Zagorje übergeht. Das bedeutendste Denkmal ist Novi Dvori Jelačić, ein historischer Gutshof und Wohnsitz, der mit Josip Jelačić, einer wichtigen Persönlichkeit der kroatischen Geschichte des 19. Jahrhunderts, verbunden ist. Der Komplex umfasst Wirtschafts- und Wohngebäude, die Josefskirche und eine Parklandschaft und erzählt von adeliger Gutswirtschaft und der Entwicklung der Region. Ein weiterer bemerkenswerter Ort ist Lužnica, ein barockes Schloss mit Park, das mit einer Ordensgemeinschaft und spirituellem Leben verbunden ist. Zaprešić bietet zugleich städtische Infrastruktur, Kultur und eine bequeme Verbindung nach Zagreb; in der Umgebung gibt es Grünflächen und Ausflugsziele. Für Besucher ist die Stadt ein guter Ausgangspunkt, um den westlichen Teil der Gespanschaft Zagreb, seine historischen Anwesen und die ruhigere Landschaft jenseits der Metropole kennenzulernen.",
    "factLabel": "Schon gewusst?",
    "fact": "Novi Dvori Jelačić ist mit Josip Jelačić verbunden, dem kroatischen Banus und einer wichtigen Persönlichkeit des 19. Jahrhunderts.",
    "imageAlt": "Novi Dvori Jelačić in Zaprešić",
    "back": "Zurück zum Kroatienführer"
  },
  "en": {
    "locale": "en_HR",
    "country": "Croatia",
    "region": "Zagreb County",
    "title": "Zaprešić – historic estates and green parks west of Zagreb | Europe Explorer",
    "description": "Discover Zaprešić: the Novi Dvori Jelačić estate, baroque Lužnica, parks and a leafy setting.",
    "kicker": "A town between Zagreb’s metropolitan edge and green Zagorje",
    "lead": "Zaprešić lies west of Zagreb, combining a lively town centre with historic estates, parks and green surroundings. It is best known for Novi Dvori Jelačić, a heritage estate associated with Croatian Ban Josip Jelačić, and the baroque Lužnica complex.",
    "support": "Explore Zaprešić, its historic sites and nearby highlights on the Europe Explorer map, according to available map data.",
    "cta": "Explore on the map",
    "storyTitle": "Historic estates, parks and the story of Croatia’s Ban",
    "story": "Zaprešić grew on the western edge of the Zagreb metropolitan area, where the landscape begins to rise toward the green hills of Zagorje. Its most distinctive heritage site is Novi Dvori Jelačić, a historic estate associated with Josip Jelačić, an important figure in 19th-century Croatian history. The complex includes residential and farm buildings, St Joseph’s chapel and parkland, offering a glimpse of aristocratic estate life and the region’s changing past. Another notable place is Lužnica, a baroque manor and park connected with a religious community and spiritual life. Alongside its historic sites, Zaprešić has a modern town centre, cultural facilities and easy rail and road links to Zagreb, while green spaces and excursion destinations lie nearby. It makes a useful base for exploring western Zagreb County, its historic properties and the quieter countryside beyond the capital.",
    "factLabel": "Did you know?",
    "fact": "Novi Dvori Jelačić is associated with Josip Jelačić, Croatia’s Ban and a prominent 19th-century historical figure.",
    "imageAlt": "Novi Dvori Jelačić estate in Zaprešić",
    "back": "Back to the Croatia guide"
  },
  "es": {
    "locale": "es_HR",
    "country": "Croacia",
    "region": "Condado de Zagreb",
    "title": "Zaprešić – fincas históricas y parques verdes al oeste de Zagreb | Europe Explorer",
    "description": "Descubre Zaprešić: la finca Novi Dvori Jelačić, el conjunto barroco de Lužnica, parques y paisajes verdes.",
    "kicker": "Una localidad entre el área metropolitana de Zagreb y el verde Zagorje",
    "lead": "Zaprešić se encuentra al oeste de Zagreb y combina un centro urbano activo con fincas históricas, parques y un entorno verde. Destaca por Novi Dvori Jelačić, un conjunto patrimonial vinculado al ban Josip Jelačić, y por el complejo barroco de Lužnica.",
    "support": "Explora Zaprešić, sus lugares históricos y los alrededores en el mapa Europe Explorer, según los datos disponibles.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Fincas históricas, parques y la historia del ban croata",
    "story": "Zaprešić se desarrolló en el borde occidental del área metropolitana de Zagreb, donde el paisaje comienza a elevarse hacia las verdes colinas de Zagorje. Su lugar patrimonial más destacado es Novi Dvori Jelačić, una finca histórica vinculada a Josip Jelačić, figura importante de la historia croata del siglo XIX. El conjunto incluye edificios residenciales y agrícolas, la capilla de San José y zonas ajardinadas, y evoca la vida de una propiedad aristocrática y los cambios de la región. Otro lugar notable es Lužnica, una mansión barroca con parque relacionada con una comunidad religiosa y la vida espiritual. Zaprešić también cuenta con servicios urbanos, oferta cultural y conexiones cómodas con Zagreb, mientras que cerca hay espacios verdes y destinos para excursiones. Es una buena base para descubrir la parte occidental del condado de Zagreb, sus propiedades históricas y el campo más tranquilo fuera de la capital.",
    "factLabel": "¿Sabías que…?",
    "fact": "Novi Dvori Jelačić está vinculado a Josip Jelačić, ban de Croacia y figura destacada del siglo XIX.",
    "imageAlt": "La finca Novi Dvori Jelačić en Zaprešić",
    "back": "Volver a la guía de Croacia"
  },
  "fr": {
    "locale": "fr_HR",
    "country": "Croatie",
    "region": "Comitat de Zagreb",
    "title": "Zaprešić – domaines historiques et parcs verdoyants à l’ouest de Zagreb | Europe Explorer",
    "description": "Découvrez Zaprešić : le domaine Novi Dvori Jelačić, le site baroque de Lužnica, des parcs et un cadre verdoyant.",
    "kicker": "Une ville entre la métropole de Zagreb et le Zagorje verdoyant",
    "lead": "Zaprešić se situe à l’ouest de Zagreb et associe un centre urbain animé à des domaines historiques, des parcs et un paysage verdoyant. La ville est notamment connue pour Novi Dvori Jelačić, un domaine patrimonial lié au ban croate Josip Jelačić, et pour le complexe baroque de Lužnica.",
    "support": "Explorez Zaprešić, ses sites historiques et les environs sur la carte Europe Explorer, selon les données disponibles.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Domaines historiques, parcs et histoire du ban croate",
    "story": "Zaprešić s’est développée à la limite occidentale de l’agglomération de Zagreb, là où le paysage s’élève vers les collines verdoyantes du Zagorje. Son site patrimonial le plus remarquable est Novi Dvori Jelačić, un domaine historique lié à Josip Jelačić, figure importante de l’histoire croate du XIXe siècle. L’ensemble comprend des bâtiments résidentiels et agricoles, la chapelle Saint-Joseph et un parc, témoignant de la vie d’un domaine aristocratique et de l’évolution de la région. Un autre lieu remarquable est Lužnica, un manoir baroque entouré d’un parc, lié à une communauté religieuse et à la vie spirituelle. Zaprešić dispose aussi d’équipements urbains, d’une vie culturelle et de liaisons pratiques avec Zagreb, tandis que des espaces verts et des lieux d’excursion se trouvent à proximité. C’est un bon point de départ pour découvrir l’ouest du comitat de Zagreb, ses domaines historiques et la campagne plus paisible au-delà de la capitale.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Novi Dvori Jelačić est associé à Josip Jelačić, ban de Croatie et personnalité marquante du XIXe siècle.",
    "imageAlt": "Le domaine Novi Dvori Jelačić à Zaprešić",
    "back": "Retour au guide de Croatie"
  },
  "it": {
    "locale": "it_HR",
    "country": "Croazia",
    "region": "Contea di Zagabria",
    "title": "Zaprešić – dimore storiche e parchi verdi a ovest di Zagabria | Europe Explorer",
    "description": "Scoprite Zaprešić: la tenuta Novi Dvori Jelačić, il complesso barocco di Lužnica, parchi e paesaggi verdi.",
    "kicker": "Una città tra l’area metropolitana di Zagabria e il verde dello Zagorje",
    "lead": "Zaprešić si trova a ovest di Zagabria e unisce un vivace centro urbano a dimore storiche, parchi e un paesaggio verde. È nota soprattutto per Novi Dvori Jelačić, una tenuta storica legata al ban croato Josip Jelačić, e per il complesso barocco di Lužnica.",
    "support": "Esplorate Zaprešić, i suoi siti storici e i dintorni sulla mappa Europe Explorer, secondo i dati disponibili.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Dimore storiche, parchi e la storia del ban croato",
    "story": "Zaprešić si è sviluppata sul margine occidentale dell’area metropolitana di Zagabria, dove il paesaggio sale verso le verdi colline dello Zagorje. Il sito storico più rappresentativo è Novi Dvori Jelačić, una tenuta legata a Josip Jelačić, figura importante della storia croata del XIX secolo. Il complesso comprende edifici residenziali e agricoli, la cappella di San Giuseppe e un parco, raccontando la vita di una proprietà aristocratica e le trasformazioni della regione. Un altro luogo notevole è Lužnica, una dimora barocca con parco legata a una comunità religiosa e alla vita spirituale. Zaprešić offre anche servizi urbani, attività culturali e collegamenti comodi con Zagabria, mentre nelle vicinanze non mancano aree verdi e mete per gite. È un buon punto di partenza per conoscere la parte occidentale della contea di Zagabria, le sue dimore storiche e la campagna più tranquilla oltre la capitale.",
    "factLabel": "Lo sapevate?",
    "fact": "Novi Dvori Jelačić è legata a Josip Jelačić, ban croato e figura di rilievo del XIX secolo.",
    "imageAlt": "La tenuta Novi Dvori Jelačić a Zaprešić",
    "back": "Torna alla guida della Croazia"
  },
  "nl": {
    "locale": "nl_HR",
    "country": "Kroatië",
    "region": "Zagreb County",
    "title": "Zaprešić – historische landgoederen en groene parken ten westen van Zagreb | Europe Explorer",
    "description": "Ontdek Zaprešić: landgoed Novi Dvori Jelačić, het barokke Lužnica, parken en een groene omgeving.",
    "kicker": "Een stad tussen de metropool Zagreb en het groene Zagorje",
    "lead": "Zaprešić ligt ten westen van Zagreb en combineert een levendig stadscentrum met historische landgoederen, parken en een groene omgeving. De plaats is vooral bekend om Novi Dvori Jelačić, een erfgoedlandgoed verbonden met de Kroatische ban Josip Jelačić, en het barokke complex Lužnica.",
    "support": "Ontdek Zaprešić, de historische locaties en de omgeving op de Europe Explorer-kaart, volgens de beschikbare kaartgegevens.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Historische landgoederen, parken en het verhaal van de Kroatische ban",
    "story": "Zaprešić ontwikkelde zich aan de westelijke rand van het stedelijke gebied van Zagreb, waar het landschap overgaat in de groene heuvels van Zagorje. De opvallendste erfgoedlocatie is Novi Dvori Jelačić, een historisch landgoed dat verbonden is met Josip Jelačić, een belangrijke figuur uit de Kroatische geschiedenis van de 19e eeuw. Het complex omvat woon- en bedrijfsgebouwen, de Sint-Jozefkapel en parklandschap en vertelt over het leven op een adellijk landgoed en de ontwikkeling van de streek. Een andere bijzondere plek is Lužnica, een barok landhuis met park dat verbonden is met een religieuze gemeenschap en spiritueel leven. Zaprešić heeft daarnaast stedelijke voorzieningen, culturele activiteiten en goede verbindingen met Zagreb; in de buurt liggen groene gebieden en uitstapbestemmingen. Het is een handige uitvalsbasis om het westelijke deel van Zagreb County, de historische landgoederen en het rustigere landschap buiten de hoofdstad te verkennen.",
    "factLabel": "Wist u dat?",
    "fact": "Novi Dvori Jelačić is verbonden met Josip Jelačić, de Kroatische ban en een prominente historische figuur uit de 19e eeuw.",
    "imageAlt": "Landgoed Novi Dvori Jelačić in Zaprešić",
    "back": "Terug naar de Kroatië-gids"
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():null;if(!lang)return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}});const t=T[lang],canonical=SITE+'/'+lang+SLUG,alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\\n'),languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('');const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Zaprešić',containedInPlace:{'@type':'AdministrativeArea',name:'Zagreb County'},description:t.description,url:canonical,image:PHOTO.src},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Zaprešić',item:canonical}]}];const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const breadcrumb='<nav class="crumb" aria-label="Breadcrumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Zaprešić</span></div></nav>';const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:1fr 1fr;gap:38px;align-items:center}.copy{max-width:900px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.hero-photo{width:100%;height:auto;display:block;border:1px solid #304658;border-radius:4px}.photo-credit{color:#81919d;font:10px 'DM Mono',monospace;margin-top:8px}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero{padding-top:42px}.hero-grid{grid-template-columns:1fr}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Zaprešić</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><div><img class="hero-photo" src="${PHOTO.src}" alt="${esc(t.imageAlt)}" loading="eager"><p class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></p></div></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
