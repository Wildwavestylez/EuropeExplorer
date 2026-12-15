import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'
const SITE='https://europe-explorer.org'
const SLUG='/places/austria/gross-sankt-florian'
const DESTINATION_ID='at-gross-sankt-florian'
const CENTER={lat:'46.823282',lon:'15.315920',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY_PATH='/places/austria'
const REGION_PATH='/places/austria/steiermark'
const PHOTO={src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Gro%C3%9F_St_Florian_Kirche_gro%C3%9F.jpg/960px-Gro%C3%9F_St_Florian_Kirche_gro%C3%9F.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Gro%C3%9F_St_Florian_Kirche_gro%C3%9F.jpg',author:'Josef Moser',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/',width:960,height:1430}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
const LANGS={
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Štýrsko",
    "title": "Groß Sankt Florian – středověký trh a římské dědictví | Europe Explorer",
    "description": "Objevte Groß Sankt Florian v západním Štýrsku: historický farní kostel, římskou vilu v Grünau a Štýrské hasičské muzeum.",
    "kicker": "Městečko, kde se středověká historie potkává s římskou minulostí",
    "lead": "Groß Sankt Florian vyrostl jako tržní sídlo v údolí Laßnitz. Jeho farní kostel uchovává stopy staletých přestaveb a nedaleká Grünau připomíná římské osídlení.",
    "support": "Prozkoumejte farní kostel, muzeum i další místa západního Štýrska na mapě Europe Exploreru.",
    "cta": "Prozkoumat Groß Sankt Florian na mapě",
    "storyTitle": "Od středověkého trhu k římské vile",
    "factLabel": "Věděli jste?",
    "fact": "V Grünau byla odkryta římská vila a mezi jejími nálezy vyniká stříbrný pohár s reliéfem závodu vozů.",
    "imageAlt": "Farní kostel svatého Floriána v Groß Sankt Florian, výrazná historická stavba s vysokou věží.",
    "story": "Groß Sankt Florian leží v západním Štýrsku v údolí řeky Laßnitz. Roku 1056 se zdejší území uvádí jako Gumprechtstätten, kostel a kněz jsou doloženi roku 1136 a roku 1380 se Sankt Florian připomíná jako trh. Farní kostel uchovává několik stavebních epoch: gotické rozšíření kolem roku 1350, síťovou klenbu z roku 1522 a barokní přestavbu zahájenou roku 1711; dnešní vnější podobu získal v 19. století. Ještě starší minulost odhaluje nedaleká Grünau, kde archeologové odkryli římskou vilu. Mezi nálezy vynikl stříbrný pohár s reliéfy závodů římských vozů. Vystavuje jej Štýrské hasičské muzeum v někdejším Markushofu ze 16. století, původně církevní správní budově. Groß Sankt Florian tak spojuje středověký trh, vrstevnatou sakrální architekturu a římské dědictví."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Steiermark",
    "title": "Groß Sankt Florian – Marktgeschichte und römisches Erbe | Europe Explorer",
    "description": "Entdecken Sie Groß Sankt Florian in der Weststeiermark: die historische Pfarrkirche, die römische Villa in Grünau und das Steirische Feuerwehrmuseum.",
    "kicker": "Ein Marktort zwischen Mittelalter und Römerzeit",
    "lead": "Groß Sankt Florian entwickelte sich als Markt im Tal der Laßnitz. Die Pfarrkirche bewahrt Spuren mehrerer Jahrhunderte, während der Ortsteil Grünau von römischer Besiedlung erzählt.",
    "support": "Entdecken Sie die Pfarrkirche, das Museum und weitere Orte der Weststeiermark auf der Europe-Explorer-Karte.",
    "cta": "Groß Sankt Florian auf der Karte entdecken",
    "storyTitle": "Vom mittelalterlichen Markt zur römischen Villa",
    "factLabel": "Schon gewusst?",
    "fact": "In Grünau wurde eine römische Villa ausgegraben; zu ihren Funden zählt ein Silberbecher mit dem Relief eines Wagenrennens.",
    "imageAlt": "Die Pfarrkirche des heiligen Florian in Groß Sankt Florian mit ihrem markanten Kirchturm.",
    "story": "Groß Sankt Florian liegt in der Weststeiermark im Tal der Laßnitz. 1056 ist das Gebiet als Gumprechtstätten belegt, 1136 werden Kirche und Pfarrer erwähnt, und 1380 erscheint Sankt Florian erstmals als Markt. Die Pfarrkirche bewahrt mehrere Bauphasen: den gotischen Ausbau um 1350, das Netzrippengewölbe von 1522 und die barocke Umgestaltung ab 1711; ihr heutiges Äußeres entstand im 19. Jahrhundert. Im nahen Ortsteil Grünau legten Archäologen eine römische Villa frei. Zu den Funden zählt ein Silberbecher mit Reliefs eines Wagenrennens. Er wird im Steirischen Feuerwehrmuseum gezeigt, das im ehemaligen Markushof aus dem 16. Jahrhundert untergebracht ist, einst ein kirchliches Verwaltungsgebäude. So verbindet der Markt mittelalterliche Geschichte, Kirchenarchitektur und römisches Erbe."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Styria",
    "title": "Groß Sankt Florian – medieval market town and Roman heritage | Europe Explorer",
    "description": "Discover Groß Sankt Florian in western Styria, from its historic parish church to the Roman villa at Grünau and the Styrian Fire Brigade Museum.",
    "kicker": "A small market town with layers of history",
    "lead": "Groß Sankt Florian grew as a market settlement in the Laßnitz valley. Its parish church preserves centuries of architectural change, while nearby Grünau reveals the area’s Roman past.",
    "support": "Explore the parish church, museum and other places in western Styria on the Europe Explorer map.",
    "cta": "Explore Groß Sankt Florian on the map",
    "storyTitle": "From medieval market to Roman villa",
    "factLabel": "Did you know?",
    "fact": "A Roman villa was excavated at Grünau, where finds included a silver cup decorated with a chariot-race scene.",
    "imageAlt": "The parish church of Saint Florian in Groß Sankt Florian, with its distinctive tower and historic façade.",
    "story": "Groß Sankt Florian lies in western Styria. The area is recorded as Gumprechtstätten in 1056; a church and priest appear in documents in 1136, and by 1380 Sankt Florian is described as a market. The parish church preserves several building phases: a Gothic extension around 1350, a net-rib vault from 1522 and Baroque rebuilding begun in 1711; its present exterior dates from the nineteenth century. In nearby Grünau, archaeologists uncovered a Roman villa. Among the finds is a silver cup decorated with reliefs of a chariot race. It is displayed in the Styrian Fire Brigade Museum, housed in the former Markushof, a sixteenth-century building once used for church administration. The town brings together medieval market history, layered church architecture and Roman heritage."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Estiria",
    "title": "Groß Sankt Florian – mercado medieval y legado romano | Europe Explorer",
    "description": "Descubre Groß Sankt Florian, en Estiria occidental: su iglesia parroquial histórica, la villa romana de Grünau y el Museo Estirio de Bomberos.",
    "kicker": "Un pueblo de mercado entre la Edad Media y Roma",
    "lead": "Groß Sankt Florian creció como mercado en el valle del Laßnitz. Su iglesia parroquial conserva huellas de distintas épocas y la cercana Grünau revela el pasado romano de la zona.",
    "support": "Explora la iglesia parroquial, el museo y otros lugares de Estiria occidental en el mapa de Europe Explorer.",
    "cta": "Explorar Groß Sankt Florian en el mapa",
    "storyTitle": "Del mercado medieval a la villa romana",
    "factLabel": "¿Sabías que…?",
    "fact": "En Grünau se excavó una villa romana y entre sus hallazgos destaca una copa de plata con una escena de carreras de carros.",
    "imageAlt": "La iglesia parroquial de san Florián en Groß Sankt Florian, con su característica torre y fachada histórica.",
    "story": "Groß Sankt Florian se encuentra en Estiria occidental. En 1056 el territorio aparece como Gumprechtstätten; en 1136 se mencionan una iglesia y su sacerdote, y en 1380 Sankt Florian ya figura como mercado. La iglesia parroquial conserva varias etapas: una ampliación gótica hacia 1350, la bóveda de nervios de 1522 y una reforma barroca iniciada en 1711; su aspecto exterior actual data del siglo XIX. En la cercana Grünau, los arqueólogos descubrieron una villa romana. Entre los hallazgos destaca una copa de plata con relieves de una carrera de carros. Hoy se expone en el Museo Estirio de Bomberos, instalado en el antiguo Markushof, edificio del siglo XVI vinculado a la administración eclesiástica. El pueblo reúne memoria medieval, arquitectura religiosa y herencia romana."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Styrie",
    "title": "Groß Sankt Florian – bourg médiéval et héritage romain | Europe Explorer",
    "description": "Découvrez Groß Sankt Florian, en Styrie occidentale : son église paroissiale historique, la villa romaine de Grünau et le musée des pompiers de Styrie.",
    "kicker": "Un bourg entre Moyen Âge et époque romaine",
    "lead": "Groß Sankt Florian s’est développé comme marché dans la vallée de la Laßnitz. Son église paroissiale conserve les traces de plusieurs siècles, tandis que Grünau révèle le passé romain des environs.",
    "support": "Explorez l’église paroissiale, le musée et d’autres lieux de Styrie occidentale sur la carte Europe Explorer.",
    "cta": "Explorer Groß Sankt Florian sur la carte",
    "storyTitle": "Du marché médiéval à la villa romaine",
    "factLabel": "Le saviez-vous ?",
    "fact": "Une villa romaine a été fouillée à Grünau ; parmi les découvertes figure une coupe en argent ornée d’une scène de course de chars.",
    "imageAlt": "L’église paroissiale Saint-Florian de Groß Sankt Florian, avec son clocher caractéristique.",
    "story": "Groß Sankt Florian se trouve en Styrie occidentale. En 1056, le territoire est mentionné sous le nom de Gumprechtstätten ; en 1136 apparaissent une église et son prêtre, puis, en 1380, Sankt Florian est attesté comme bourg. L’église paroissiale conserve plusieurs étapes : un agrandissement gothique vers 1350, une voûte à nervures en 1522 et une transformation baroque à partir de 1711. À Grünau, des archéologues ont mis au jour une villa romaine. Parmi les découvertes figure une coupe en argent ornée de reliefs représentant une course de chars. Elle est exposée au musée styrien des pompiers, installé dans l’ancien Markushof, bâtiment du XVIe siècle lié autrefois à l’administration ecclésiastique. Le bourg mêle histoire médiévale, architecture religieuse et héritage romain."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Stiria",
    "title": "Groß Sankt Florian – mercato medievale ed eredità romana | Europe Explorer",
    "description": "Scopri Groß Sankt Florian, nella Stiria occidentale: la chiesa parrocchiale storica, la villa romana di Grünau e il Museo dei Vigili del Fuoco della Stiria.",
    "kicker": "Un borgo di mercato tra Medioevo e Roma",
    "lead": "Groß Sankt Florian si sviluppò come mercato nella valle della Laßnitz. La chiesa parrocchiale conserva tracce di secoli di trasformazioni, mentre la vicina Grünau racconta il passato romano della zona.",
    "support": "Esplora la chiesa parrocchiale, il museo e altri luoghi della Stiria occidentale sulla mappa di Europe Explorer.",
    "cta": "Esplora Groß Sankt Florian sulla mappa",
    "storyTitle": "Dal mercato medievale alla villa romana",
    "factLabel": "Lo sapevi?",
    "fact": "A Grünau è stata scavata una villa romana; tra i reperti spicca una coppa d’argento con una scena di corsa dei carri.",
    "imageAlt": "La chiesa parrocchiale di San Floriano a Groß Sankt Florian, con il suo caratteristico campanile.",
    "story": "Groß Sankt Florian si trova nella Stiria occidentale, nella valle della Laßnitz. Nel 1056 il territorio compare come Gumprechtstätten; nel 1136 sono attestati una chiesa e il suo sacerdote, mentre nel 1380 Sankt Florian viene citato come mercato. La chiesa parrocchiale conserva varie fasi: un ampliamento gotico intorno al 1350, la volta a costoloni del 1522 e una trasformazione barocca iniziata nel 1711; l’aspetto esterno attuale risale al XIX secolo. Nella vicina Grünau gli archeologi hanno scoperto una villa romana. Tra i reperti spicca una coppa d’argento con rilievi di una corsa di carri. Oggi è esposta nel Museo dei Vigili del Fuoco della Stiria, ospitato nell’antico Markushof, edificio del XVI secolo. Il borgo unisce memoria medievale, architettura sacra ed eredità romana."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Stiermarken",
    "title": "Groß Sankt Florian – middeleeuwse markt en Romeins erfgoed | Europe Explorer",
    "description": "Ontdek Groß Sankt Florian in West-Stiermarken: de historische parochiekerk, de Romeinse villa in Grünau en het Stiermarkse Brandweermuseum.",
    "kicker": "Een marktstadje met middeleeuwse en Romeinse lagen",
    "lead": "Groß Sankt Florian groeide als marktplaats in het dal van de Laßnitz. De parochiekerk bewaart sporen van eeuwen bouwgeschiedenis en het nabijgelegen Grünau onthult het Romeinse verleden.",
    "support": "Ontdek de parochiekerk, het museum en andere plekken in West-Stiermarken op de Europe Explorer-kaart.",
    "cta": "Ontdek Groß Sankt Florian op de kaart",
    "storyTitle": "Van middeleeuwse markt tot Romeinse villa",
    "factLabel": "Wist je dat?",
    "fact": "In Grünau werd een Romeinse villa opgegraven; een zilveren beker met een reliëf van een wagenrace is een opvallende vondst.",
    "imageAlt": "De parochiekerk van Sint-Florianus in Groß Sankt Florian, met haar markante toren en historische gevel.",
    "story": "Groß Sankt Florian ligt in West-Stiermarken. In 1056 wordt het gebied vermeld als Gumprechtstätten; in 1136 worden een kerk en priester genoemd, en in 1380 staat Sankt Florian als marktplaats in de bronnen. De parochiekerk bewaart verschillende bouwfasen: een gotische uitbreiding rond 1350, het netribgewelf uit 1522 en een barokke verbouwing vanaf 1711; het huidige uiterlijk dateert uit de negentiende eeuw. In Grünau ontdekten archeologen een Romeinse villa. Een zilveren beker met wagenrace-reliëf is een opvallende vondst. Die wordt getoond in het Stiermarkse Brandweermuseum, gevestigd in het voormalige Markushof, een gebouw uit de zestiende eeuw dat ooit voor kerkelijk bestuur diende. Het dorp verbindt middeleeuwse marktgeschiedenis met kerkarchitectuur en Romeins erfgoed."
  }
}

function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'AT',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const breadcrumb='<nav aria-label="Breadcrumb" class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+escapeHtml(t.country)+'</a><span aria-hidden="true">›</span><a href="/'+lang+REGION_PATH+'">'+escapeHtml(t.region)+'</a><span aria-hidden="true">›</span><span aria-current="page">Groß Sankt Florian</span></nav>'
 const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Groß Sankt Florian',containedInPlace:{'@type':'AdministrativeArea',name:t.region},description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:46.822650,longitude:15.317350}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Groß Sankt Florian',item:canonical}]}]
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
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Groß Sankt Florian</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>${discovery}</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang==='cs'?'Zpět na Europe Explorer':lang==='de'?'Zurück zu Europe Explorer':lang==='en'?'Back to Europe Explorer':lang==='es'?'Volver a Europe Explorer':lang==='fr'?'Retour à Europe Explorer':lang==='it'?'Torna a Europe Explorer':'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
