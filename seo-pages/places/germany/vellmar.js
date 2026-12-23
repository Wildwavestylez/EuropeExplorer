import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/vellmar'
const CENTER={lat:'51.3592',lon:'9.4631',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Eco_Pfad_%22Ahnepark%22.JPG","filePage":"https://commons.wikimedia.org/wiki/File:Eco_Pfad_%22Ahnepark%22.JPG","author":"Feuermond16","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"}
const REGION={"cs":"Hesensko","de":"Hessen","en":"Hesse","es":"Hesse","fr":"Hesse","it":"Assia","nl":"Hessen"}
const LANGS={
  "cs": {
    "locale": "cs_CZ",
    "title": "Vellmar – Ahnepark, staré vesnice a zelené cesty u Kasselu | Europe Explorer",
    "description": "Poznejte Vellmar u Kasselu: město s historií od roku 775, starou kostelní tradicí, parkem Ahnepark s jezery, sochami a miniaturní železnicí.",
    "kicker": "Mladé hesenské město, jehož srdcem je park mezi starými vesnicemi",
    "lead": "Vellmar leží těsně severně od Kasselu a spojuje městské pohodlí se stopami někdejších vesnic. Jeho zeleným středem je Ahnepark s jezery, sochami, stezkami i malou parní železnicí; okolní čtvrti si přitom uchovávají staleté příběhy.",
    "support": "Prozkoumejte Ahnepark, historické části Vellmaru a zajímavá místa v okolí na mapě Europe Exploreru.",
    "cta": "Prozkoumat Vellmar",
    "storyTitle": "Od dávného Filmare k městu propojenému zelení",
    "story": "První písemná zmínka o Vellmaru sahá do roku 775, kdy se v majetkovém soupisu kláštera Hersfeld objevuje název Filmare. Dnešní město ale vyrostlo z několika samostatných vesnic: Niedervellmar a Frommershausen se spojily roku 1967, Obervellmar se připojil v roce 1970 a městská práva Vellmar získal 30. srpna 1975. Starší vrstvy jsou stále patrné v místních částech. Frommershausenský kostel patří k nejstarším dochovaným stavbám a zvony kostela v Obervellmaru pocházejí z 15. století. Novým společným srdcem se stal Ahnepark, otevřený v roce 1986 na ploše přes devět hektarů. Jeho rybníky, staré stromy, sochy z mezinárodních sochařských sympozií a letní miniaturní železnice vytvářejí park, který spojuje jednotlivé čtvrti a zve k pomalému objevování. Vellmar tak nabízí klidné zelené zázemí Kasselu, ale také vlastní historii a kulturní život.",
    "factLabel": "Věděli jste?",
    "fact": "Vellmar získal městská práva až v roce 1975, přesto je jeho první písemná zmínka datována už do roku 775.",
    "imageAlt": "Jezero a zeleň v parku Ahnepark ve Vellmaru",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Vellmar – Ahnepark, alte Dorfkerne und grüne Wege bei Kassel | Europe Explorer",
    "description": "Entdecken Sie Vellmar bei Kassel: eine Stadt mit Geschichte seit 775, alten Kirchen, dem Ahnepark mit Teichen, Skulpturen und Miniaturbahn.",
    "kicker": "Junge nordhessische Stadt mit einem grünen Herzen zwischen alten Dörfern",
    "lead": "Vellmar liegt direkt nördlich von Kassel und verbindet städtischen Komfort mit Spuren früherer Dörfer. Der Ahnepark mit Teichen, Skulpturen, Wegen und einer kleinen Dampfbahn bildet das grüne Zentrum, während die Ortsteile ihre jahrhundertealte Geschichte bewahren.",
    "support": "Entdecken Sie den Ahnepark, die historischen Ortsteile Vellmars und interessante Ziele in der Umgebung auf der Europe-Explorer-Karte.",
    "cta": "Vellmar entdecken",
    "storyTitle": "Vom frühen Filmare zur Stadt, die durch Grün zusammenwächst",
    "story": "Die erste urkundliche Erwähnung Vellmars stammt aus dem Jahr 775: Im Güterverzeichnis des Klosters Hersfeld erscheint der Name Filmare. Die heutige Stadt entstand jedoch aus mehreren selbstständigen Dörfern. Niedervellmar und Frommershausen schlossen sich 1967 zusammen, Obervellmar kam 1970 hinzu; am 30. August 1975 erhielt Vellmar die Stadtrechte. Die älteren Ortskerne sind bis heute erkennbar. Die Kirche in Frommershausen zählt zu den ältesten erhaltenen Bauwerken, und die Glocken der Obervellmarer Kirche stammen aus dem 15. Jahrhundert. Ein neuer gemeinsamer Mittelpunkt wurde der Ahnepark, der 1986 auf mehr als neun Hektar eröffnet wurde. Teiche, alte Bäume, Skulpturen internationaler Bildhauersymposien und eine sommerliche Miniatur-Dampfbahn machen ihn zu einer grünen Verbindung zwischen den Stadtteilen. Vellmar bietet damit ruhiges Wohnen nahe Kassel, aber auch eigene Geschichte, Kultur und Ausflugsziele.",
    "factLabel": "Schon gewusst?",
    "fact": "Vellmar erhielt erst 1975 Stadtrechte, obwohl die erste urkundliche Erwähnung des Ortes auf das Jahr 775 zurückgeht.",
    "imageAlt": "Teich und Grünanlagen im Ahnepark in Vellmar",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Vellmar – Ahnepark, historic villages and green paths near Kassel | Europe Explorer",
    "description": "Explore Vellmar near Kassel: a town recorded since 775, historic churches and Ahnepark with ponds, sculptures and a miniature railway.",
    "kicker": "A young Hessian town whose green heart links its historic villages",
    "lead": "Just north of Kassel, Vellmar blends urban convenience with traces of its former villages. Ahnepark, with ponds, sculptures, paths and a miniature steam railway, forms its green centre, while the surrounding districts retain centuries of local history.",
    "support": "Explore Ahnepark, Vellmar’s historic districts and nearby points of interest on the Europe Explorer map.",
    "cta": "Explore Vellmar",
    "storyTitle": "From early Filmare to a town connected by green space",
    "story": "Vellmar’s earliest written mention dates to 775, when the name Filmare appeared in the property register of Hersfeld Abbey. Today’s town, however, grew from several independent villages. Niedervellmar and Frommershausen joined in 1967, Obervellmar followed in 1970, and Vellmar received town rights on 30 August 1975. The older village centres remain visible. The church in Frommershausen is among the oldest surviving buildings, while the bells of Obervellmar’s church date from the fifteenth century. A new shared centre emerged in Ahnepark, opened in 1986 across more than nine hectares. Its ponds, mature trees, sculptures created during international sculpture symposia and summer miniature steam railway make the park a green link between the districts. Vellmar offers a peaceful base beside Kassel, but also its own heritage, culture and places to explore.",
    "factLabel": "Did you know?",
    "fact": "Vellmar gained town rights only in 1975, although its first written mention dates back to 775.",
    "imageAlt": "Pond and green landscape in Ahnepark, Vellmar",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Vellmar – Ahnepark, antiguos pueblos y rutas verdes cerca de Kassel | Europe Explorer",
    "description": "Descubre Vellmar, junto a Kassel: una ciudad documentada desde 775, iglesias históricas y el parque Ahnepark con estanques, esculturas y tren en miniatura.",
    "kicker": "Una joven ciudad de Hesse cuyo corazón verde une antiguos pueblos",
    "lead": "Al norte de Kassel, Vellmar combina las comodidades urbanas con vestigios de sus antiguos pueblos. Ahnepark, con estanques, esculturas, senderos y un pequeño tren de vapor, es su centro verde; los barrios conservan una historia de siglos.",
    "support": "Explora Ahnepark, los barrios históricos de Vellmar y los lugares de interés cercanos en el mapa de Europe Explorer.",
    "cta": "Explorar Vellmar",
    "storyTitle": "De la antigua Filmare a una ciudad unida por espacios verdes",
    "story": "La primera mención escrita de Vellmar data de 775, cuando el nombre Filmare aparece en el inventario de bienes del monasterio de Hersfeld. La ciudad actual nació, sin embargo, de varios pueblos independientes. Niedervellmar y Frommershausen se unieron en 1967, Obervellmar se incorporó en 1970 y Vellmar obtuvo el título de ciudad el 30 de agosto de 1975. Los antiguos núcleos aún se reconocen. La iglesia de Frommershausen es uno de los edificios conservados más antiguos y las campanas de la iglesia de Obervellmar datan del siglo XV. Ahnepark se convirtió en un nuevo centro común: abrió en 1986 y ocupa más de nueve hectáreas. Sus estanques, árboles maduros, esculturas creadas en simposios internacionales y un tren de vapor en miniatura durante el verano conectan los barrios mediante un paisaje verde. Vellmar ofrece tranquilidad junto a Kassel, además de historia, cultura y lugares propios que descubrir.",
    "factLabel": "¿Sabías que…?",
    "fact": "Vellmar obtuvo el título de ciudad en 1975, aunque su primera mención escrita se remonta al año 775.",
    "imageAlt": "Estanque y zonas verdes del parque Ahnepark en Vellmar",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Vellmar – Ahnepark, anciens villages et chemins verts près de Kassel | Europe Explorer",
    "description": "Découvrez Vellmar près de Kassel : une ville mentionnée dès 775, des églises anciennes et l’Ahnepark avec étangs, sculptures et petit train.",
    "kicker": "Une jeune ville de Hesse dont le cœur vert relie les anciens villages",
    "lead": "Juste au nord de Kassel, Vellmar associe confort urbain et traces de ses anciens villages. L’Ahnepark, avec ses étangs, sculptures, sentiers et petit train à vapeur, forme son centre vert, tandis que les quartiers gardent une histoire séculaire.",
    "support": "Explorez l’Ahnepark, les quartiers historiques de Vellmar et les lieux intéressants des environs sur la carte Europe Explorer.",
    "cta": "Découvrir Vellmar",
    "storyTitle": "De l’ancienne Filmare à une ville reliée par la nature",
    "story": "La première mention écrite de Vellmar remonte à 775, lorsque le nom Filmare apparaît dans le registre foncier de l’abbaye de Hersfeld. La ville actuelle s’est pourtant formée à partir de plusieurs villages indépendants. Niedervellmar et Frommershausen se sont réunis en 1967, Obervellmar les a rejoints en 1970 et Vellmar a reçu le statut de ville le 30 août 1975. Les anciens centres restent visibles. L’église de Frommershausen compte parmi les plus vieux bâtiments conservés, et les cloches de celle d’Obervellmar datent du XVe siècle. L’Ahnepark, ouvert en 1986 sur plus de neuf hectares, est devenu un nouveau cœur commun. Ses étangs, arbres anciens, sculptures issues de symposiums internationaux et petit train à vapeur estival relient les quartiers par un paysage verdoyant. Vellmar offre ainsi le calme près de Kassel, mais aussi son propre patrimoine, sa culture et des lieux à découvrir.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Vellmar n’a reçu le statut de ville qu’en 1975, alors que sa première mention écrite date de 775.",
    "imageAlt": "Étang et espaces verts de l’Ahnepark à Vellmar",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Vellmar – Ahnepark, antichi villaggi e sentieri verdi vicino a Kassel | Europe Explorer",
    "description": "Scopri Vellmar vicino a Kassel: città documentata dal 775, chiese storiche e Ahnepark con stagni, sculture e una ferrovia in miniatura.",
    "kicker": "Una giovane città dell’Assia con un cuore verde tra antichi villaggi",
    "lead": "A nord di Kassel, Vellmar unisce comodità urbane e tracce degli antichi villaggi. Ahnepark, con stagni, sculture, sentieri e una piccola ferrovia a vapore, è il suo centro verde; i quartieri conservano una storia secolare.",
    "support": "Esplora Ahnepark, i quartieri storici di Vellmar e i luoghi interessanti nei dintorni sulla mappa Europe Explorer.",
    "cta": "Esplora Vellmar",
    "storyTitle": "Dall’antica Filmare a una città unita dal verde",
    "story": "La prima menzione scritta di Vellmar risale al 775, quando il nome Filmare compare nel registro dei possedimenti dell’abbazia di Hersfeld. La città odierna nacque però da diversi villaggi indipendenti. Niedervellmar e Frommershausen si unirono nel 1967, Obervellmar entrò nel comune nel 1970 e Vellmar ottenne il titolo di città il 30 agosto 1975. Gli antichi nuclei sono ancora riconoscibili. La chiesa di Frommershausen è tra gli edifici più antichi conservati, mentre le campane della chiesa di Obervellmar risalgono al XV secolo. Ahnepark, inaugurato nel 1986 su oltre nove ettari, divenne un nuovo centro comune. Stagni, alberi maturi, sculture realizzate durante simposi internazionali e una ferrovia a vapore in miniatura estiva collegano i quartieri in un paesaggio verde. Vellmar offre tranquillità vicino a Kassel, ma anche un patrimonio, una cultura e luoghi da scoprire propri.",
    "factLabel": "Lo sapevi?",
    "fact": "Vellmar ottenne il titolo di città solo nel 1975, anche se la prima menzione scritta risale al 775.",
    "imageAlt": "Stagno e paesaggio verde dell’Ahnepark a Vellmar",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Vellmar – Ahnepark, oude dorpen en groene routes bij Kassel | Europe Explorer",
    "description": "Ontdek Vellmar bij Kassel: een plaats die al in 775 wordt genoemd, historische kerken en Ahnepark met vijvers, beelden en een miniatuurspoorbaan.",
    "kicker": "Een jonge Hessische stad met een groen hart tussen oude dorpen",
    "lead": "Direct ten noorden van Kassel combineert Vellmar stedelijk gemak met sporen van vroegere dorpen. Ahnepark met vijvers, beelden, wandelpaden en een kleine stoomtrein vormt het groene centrum; de wijken bewaren een eeuwenoude geschiedenis.",
    "support": "Verken Ahnepark, de historische wijken van Vellmar en interessante plekken in de omgeving op de Europe Explorer-kaart.",
    "cta": "Ontdek Vellmar",
    "storyTitle": "Van het vroege Filmare naar een stad verbonden door groen",
    "story": "De eerste schriftelijke vermelding van Vellmar dateert uit 775, toen de naam Filmare voorkwam in het goederenregister van de abdij Hersfeld. De huidige stad groeide echter uit verschillende zelfstandige dorpen. Niedervellmar en Frommershausen fuseerden in 1967, Obervellmar sloot zich in 1970 aan en Vellmar kreeg op 30 augustus 1975 stadsrechten. De oude dorpskernen zijn nog herkenbaar. De kerk in Frommershausen behoort tot de oudste bewaard gebleven gebouwen en de klokken van de kerk in Obervellmar dateren uit de vijftiende eeuw. Ahnepark, geopend in 1986 op ruim negen hectare, werd een nieuw gezamenlijk hart. Vijvers, volwassen bomen, beelden uit internationale beeldhouwsymposia en een zomerse miniatuurstoomtrein verbinden de wijken via een groen landschap. Vellmar biedt rust vlak bij Kassel, maar ook een eigen geschiedenis, cultuur en plekken om te ontdekken.",
    "factLabel": "Wist je dat?",
    "fact": "Vellmar kreeg pas in 1975 stadsrechten, hoewel de eerste schriftelijke vermelding al uit 775 dateert.",
    "imageAlt": "Vijver en groen in het Ahnepark in Vellmar",
    "back": "Terug naar Europe Explorer"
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
 const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Vellmar',containedInPlace:{'@type':'AdministrativeArea',name:'Hesse, Germany'},description:t.description,url:canonical},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:countryName,item:SITE+'/'+lang+'/places/germany'},{'@type':'ListItem',position:2,name:REGION[lang],item:SITE+'/'+lang+'/places/germany/hessen'},{'@type':'ListItem',position:3,name:'Vellmar',item:canonical}]}]
 const relatedHtml=await destinationDiscoveryHtml(lang,'de-vellmar')
 const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1500px;margin:auto;padding:0 24px}.topbar{display:flex;align-items:center;justify-content:space-between;padding:22px 0;border-bottom:1px solid #293849}.brand{font:800 22px Manrope,sans-serif;color:#f2b544;text-decoration:none;letter-spacing:-.04em}.nav{display:flex;gap:8px;flex-wrap:wrap}.nav a{color:#b8c5d2;text-decoration:none;padding:7px 9px;font:500 12px 'DM Mono',monospace}.nav a.active{color:#f2b544}.crumb{font:12px 'DM Mono',monospace;color:#93a5b8;margin:26px 0 18px}.crumb a{color:#f2b544;text-decoration:none}.hero{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:40px;align-items:center;padding:16px 0 36px}.eyebrow{font:12px 'DM Mono',monospace;color:#f2b544;text-transform:uppercase;letter-spacing:.1em}.kicker{font:600 16px Manrope,sans-serif;color:#b8c5d2;margin:14px 0}.hero h1{font:800 clamp(38px,6vw,72px)/1.02 Manrope,sans-serif;letter-spacing:-.055em;margin:10px 0 18px}.lead{font-size:18px;line-height:1.6;color:#d4dde6;max-width:680px}.support{font-size:14px;line-height:1.6;color:#9eafc0;margin:20px 0}.cta{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:14px 22px;border-radius:8px;background:#f2b544;color:#172434;font-weight:700;text-decoration:none}.photo{width:100%;height:auto;display:block;border-radius:12px;border:1px solid #344456}.story{max-width:850px;padding:34px 0 48px;border-top:1px solid #293849}.story h2,.related h2{font:700 28px Manrope,sans-serif;color:#f2b544}.story p{font-size:17px;line-height:1.8;color:#d4dde6}.fact{margin:24px 0;padding:20px 24px;border-left:3px solid #f2b544;background:#17283a}.fact h3{margin:0 0 8px;color:#f2b544;font:600 14px 'DM Mono',monospace}.fact p{margin:0;color:#d4dde6;line-height:1.65}.footer{border-top:1px solid #293849;padding:24px 0;color:#8294a8;font-size:12px}.footer a{color:#f2b544}@media(max-width:800px){.hero{grid-template-columns:1fr;gap:24px;padding-top:0}.hero h1{font-size:42px}.lead{font-size:16px}.photo{order:2}.topbar{align-items:flex-start;gap:12px;flex-direction:column}.shell{padding:0 18px}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">EUROPE EXPLORER</a><nav class="nav" aria-label="Language">${languageLinks}</nav></header>
<nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/germany">${escapeHtml(countryName)}</a> / <a href="/${lang}/places/germany/hessen">${escapeHtml(REGION[lang])}</a> / Vellmar</nav>
<main><section class="hero"><div><div class="eyebrow">${escapeHtml(countryName)} · ${escapeHtml(REGION[lang])}</div><p class="kicker">${escapeHtml(t.kicker)}</p><h1>Vellmar</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} ↗</a></div><img class="photo" src="${PHOTO.src}" alt="${escapeHtml(t.imageAlt)}" width="3264" height="2448" fetchpriority="high"></section>
<section class="story"><h2>${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><aside class="fact"><h3>${escapeHtml(t.factLabel)}</h3><p>${escapeHtml(t.fact)}</p></aside></section>${relatedHtml}</main>
<footer class="footer">Europe Explorer · <a href="/">${escapeHtml(t.back)}</a> · <a href="${PHOTO.filePage}">Photo: ${escapeHtml(PHOTO.author)}</a> · <a href="${PHOTO.licenseUrl}">${escapeHtml(PHOTO.license)}</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300'}})
}
