import {localLandmarkDiscoveryHtml} from '../../../../_lib/local-cluster-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/czechia/prague/klementinum'
const ID='cz-prague-klementinum'
const CENTER={lat:'50.086590',lon:'14.416713',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY={cs:'Česko',de:'Tschechien',en:'Czechia',es:'Chequia',fr:'Tchéquie',it:'Cechia',nl:'Tsjechië'}
const CITY={cs:'Praha',de:'Prag',en:'Prague',es:'Praga',fr:'Prague',it:'Praga',nl:'Praag'}
const NAME={"cs":"Klementinum","de":"Klementinum","en":"Clementinum","es":"Clementinum","fr":"Clementinum","it":"Clementinum","nl":"Clementinum"}
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Klementinum%2C_Barokn%C3%AD_knihovn%C3%AD_s%C3%A1l_01.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Klementinum,_Barokn%C3%AD_knihovn%C3%AD_s%C3%A1l_01.jpg","author":"Zuzana Homolka Fedorová","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"}
const T={
  "cs": {
    "locale": "cs_CZ",
    "title": "Klementinum v Praze – barokní knihovna, astronomie a historie vědy | Europe Explorer",
    "description": "Objevte pražské Klementinum: jezuitskou kolej z roku 1556, Barokní knihovní sál, 68metrovou Astronomickou věž a meteorologická měření od roku 1775.",
    "kicker": "Kde se potkává barokní krása s dějinami vědy",
    "lead": "Mezi Karlovým mostem a Staroměstským náměstím se rozkládá Klementinum, někdejší jezuitská kolej a dnešní sídlo Národní knihovny. Barokní knihovní sál, Astronomická věž i staletá tradice pozorování počasí dávají tomuto areálu mimořádný charakter.",
    "support": "Najděte Klementinum na mapě a objevte další pražské památky v jeho okolí.",
    "cta": "Prozkoumat Klementinum na mapě",
    "storyTitle": "Jezuitská kolej, knihovna a observatoř",
    "story": "Klementinum patří k nejrozsáhlejším historickým areálům Prahy. Jezuité přišli do města roku 1556 a usadili se v někdejším dominikánském klášteře sv. Klimenta, podle něhož získal areál jméno. Postupně zde vyrostla kolej s kostely, školami, tiskárnou, knihovnou i observatoří. Výstavba trvala téměř 170 let a komplex získal dnešní podobu roku 1726. K nejpůsobivějším prostorám patří Barokní knihovní sál s freskami Jana Hiebla a historickými glóby. Astronomická věž měří 68 metrů a připomíná zdejší tradici vědeckého pozorování. Pravidelná meteorologická měření se zde systematicky zaznamenávají od roku 1775. Dnes je Klementinum sídlem Národní knihovny České republiky a část historických prostor lze poznat při komentované prohlídce.",
    "factLabel": "Věděli jste?",
    "fact": "Systematická meteorologická měření se v Klementinu zaznamenávají od roku 1775.",
    "imageAlt": "Barokní knihovní sál Klementina s historickými glóby a freskami Jana Hiebla",
    "back": "Zpět na Prahu"
  },
  "de": {
    "locale": "de_DE",
    "title": "Klementinum Prag – Barockbibliothek, Astronomie und Wissenschaftsgeschichte | Europe Explorer",
    "description": "Entdecken Sie das Prager Klementinum: Jesuitenkolleg ab 1556, Barocker Bibliothekssaal, 68 Meter hoher Astronomischer Turm und Wetteraufzeichnungen seit 1775.",
    "kicker": "Wo barocke Pracht auf Wissenschaftsgeschichte trifft",
    "lead": "Zwischen Karlsbrücke und Altstädter Ring liegt das Klementinum, das ehemalige Jesuitenkolleg und heutige Sitz der Tschechischen Nationalbibliothek. Der Barocke Bibliothekssaal, der Astronomische Turm und die jahrhundertealte Beobachtung des Wetters prägen diesen besonderen Ort.",
    "support": "Finden Sie das Klementinum auf der Karte und entdecken Sie weitere Prager Sehenswürdigkeiten in der Nähe.",
    "cta": "Klementinum auf der Karte entdecken",
    "storyTitle": "Jesuitenkolleg, Bibliothek und Sternwarte",
    "story": "Das Klementinum zählt zu den größten historischen Anlagen Prags. Die Jesuiten kamen 1556 in die Stadt und ließen sich im ehemaligen Dominikanerkloster St. Clemens nieder, nach dem die Anlage benannt ist. Hier entstand ein Kolleg mit Kirchen, Schulen, Druckerei, Bibliothek und Sternwarte. Nach fast 170 Jahren war der Komplex 1726 vollendet. Besonders eindrucksvoll ist der Barocke Bibliothekssaal mit Fresken von Jan Hiebel und historischen Globen. Der 68 Meter hohe Astronomische Turm steht für die lange Tradition wissenschaftlicher Beobachtungen an diesem Ort. Systematische meteorologische Messungen werden hier seit 1775 aufgezeichnet. Heute ist das Klementinum Sitz der Tschechischen Nationalbibliothek. Teile der historischen Räume lassen sich im Rahmen einer Führung besichtigen.",
    "factLabel": "Schon gewusst?",
    "fact": "Systematische meteorologische Messungen werden im Klementinum seit 1775 aufgezeichnet.",
    "imageAlt": "Barocker Bibliothekssaal des Klementinums mit historischen Globen und Fresken von Jan Hiebel",
    "back": "Zurück nach Prag"
  },
  "en": {
    "locale": "en_US",
    "title": "Clementinum Prague – Baroque Library, astronomy and scientific history | Europe Explorer",
    "description": "Discover Prague’s Clementinum: its Jesuit college founded in 1556, Baroque Library Hall, 68-metre Astronomical Tower and weather records dating to 1775.",
    "kicker": "Where Baroque splendour meets the history of science",
    "lead": "Between Charles Bridge and Old Town Square stands the Clementinum, a former Jesuit college and today’s home of the National Library of the Czech Republic. Its Baroque Library Hall, Astronomical Tower and centuries of scientific observation give the complex a distinctive place in Prague’s story.",
    "support": "Find the Clementinum on the map and explore other Prague landmarks nearby.",
    "cta": "Explore the Clementinum on the map",
    "storyTitle": "A Jesuit college, library and observatory",
    "story": "The Clementinum is one of Prague’s largest historic complexes. The Jesuits arrived in 1556 and settled in the former Dominican monastery of St Clement, whose name the site still bears. A college gradually grew here, with churches, schools, a printing house, a library and an observatory. Construction took almost 170 years, and the complex reached its present form in 1726. Among its most remarkable interiors is the Baroque Library Hall, decorated with frescoes by Jan Hiebel and historic globes. The 68-metre Astronomical Tower reflects the site’s long tradition of scientific observation. Systematic meteorological records have been kept here since 1775. Today the Clementinum houses the National Library of the Czech Republic, and selected historic spaces can be explored on a guided tour.",
    "factLabel": "Did you know?",
    "fact": "Systematic meteorological records have been kept at the Clementinum since 1775.",
    "imageAlt": "Baroque Library Hall in Prague’s Clementinum, with historic globes and frescoes by Jan Hiebel",
    "back": "Back to Prague"
  },
  "es": {
    "locale": "es_ES",
    "title": "Clementinum de Praga – biblioteca barroca, astronomía e historia científica | Europe Explorer",
    "description": "Descubre el Clementinum de Praga: colegio jesuita desde 1556, Sala Barroca de la Biblioteca, Torre Astronómica de 68 metros y registros meteorológicos desde 1775.",
    "kicker": "Donde el esplendor barroco se une a la historia de la ciencia",
    "lead": "Entre el Puente de Carlos y la Plaza de la Ciudad Vieja se encuentra el Clementinum, antiguo colegio jesuita y actual sede de la Biblioteca Nacional checa. Su sala barroca, la Torre Astronómica y siglos de observación científica dan al conjunto un carácter singular.",
    "support": "Localiza el Clementinum en el mapa y descubre otros monumentos de Praga en sus alrededores.",
    "cta": "Explorar el Clementinum en el mapa",
    "storyTitle": "Colegio jesuita, biblioteca y observatorio",
    "story": "El Clementinum es uno de los grandes conjuntos históricos de Praga. Los jesuitas llegaron en 1556 y se instalaron en el antiguo monasterio dominico de San Clemente, cuyo nombre dio origen al del recinto. Poco a poco surgió aquí un colegio con iglesias, escuelas, imprenta, biblioteca y observatorio. La construcción duró casi 170 años y el conjunto alcanzó su forma actual en 1726. Entre sus espacios más destacados está la Sala Barroca de la Biblioteca, decorada con frescos de Jan Hiebel y globos históricos. La Torre Astronómica, de 68 metros, recuerda la tradición científica del lugar. Desde 1775 se registran aquí sistemáticamente mediciones meteorológicas. Hoy el recinto alberga la Biblioteca Nacional checa y ofrece visitas guiadas por algunos de sus espacios históricos.",
    "factLabel": "¿Sabías que…?",
    "fact": "En el Clementinum se registran sistemáticamente mediciones meteorológicas desde 1775.",
    "imageAlt": "Sala barroca de la biblioteca del Clementinum con globos históricos y frescos de Jan Hiebel",
    "back": "Volver a Praga"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Clementinum de Prague – bibliothèque baroque, astronomie et histoire des sciences | Europe Explorer",
    "description": "Découvrez le Clementinum de Prague : collège jésuite fondé en 1556, salle baroque de la bibliothèque, tour astronomique de 68 mètres et relevés météo depuis 1775.",
    "kicker": "Quand la splendeur baroque rencontre l’histoire des sciences",
    "lead": "Entre le pont Charles et la place de la Vieille-Ville se trouve le Clementinum, ancien collège jésuite et siège actuel de la Bibliothèque nationale tchèque. Sa salle baroque, sa tour astronomique et des siècles d’observations scientifiques lui donnent une place singulière dans l’histoire de Prague.",
    "support": "Repérez le Clementinum sur la carte et découvrez les autres monuments de Prague à proximité.",
    "cta": "Explorer le Clementinum sur la carte",
    "storyTitle": "Collège jésuite, bibliothèque et observatoire",
    "story": "Le Clementinum est l’un des grands ensembles historiques de Prague. Les jésuites arrivèrent en 1556 et s’installèrent dans l’ancien couvent dominicain Saint-Clément, dont le site tire son nom. Un collège s’y développa peu à peu, avec des églises, des écoles, une imprimerie, une bibliothèque et un observatoire. Les travaux durèrent près de 170 ans et l’ensemble prit sa forme actuelle en 1726. Parmi ses espaces remarquables figure la salle baroque de la bibliothèque, ornée de fresques de Jan Hiebel et de globes anciens. Haute de 68 mètres, la tour astronomique témoigne de la tradition scientifique du lieu. Des mesures météorologiques systématiques y sont consignées depuis 1775. Le complexe abrite aujourd’hui la Bibliothèque nationale tchèque et se découvre en partie lors de visites guidées.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Des mesures météorologiques systématiques sont consignées au Clementinum depuis 1775.",
    "imageAlt": "Salle baroque de la bibliothèque du Clementinum avec globes anciens et fresques de Jan Hiebel",
    "back": "Retour à Prague"
  },
  "it": {
    "locale": "it_IT",
    "title": "Clementinum di Praga – biblioteca barocca, astronomia e storia della scienza | Europe Explorer",
    "description": "Scopri il Clementinum di Praga: collegio gesuita dal 1556, Sala barocca della Biblioteca, Torre astronomica alta 68 metri e misurazioni meteorologiche dal 1775.",
    "kicker": "Dove lo splendore barocco incontra la storia della scienza",
    "lead": "Tra il Ponte Carlo e la Piazza della Città Vecchia si trova il Clementinum, antico collegio gesuita e oggi sede della Biblioteca nazionale ceca. La Sala barocca della Biblioteca, la Torre astronomica e secoli di osservazioni scientifiche rendono unico questo complesso.",
    "support": "Individua il Clementinum sulla mappa e scopri altri monumenti di Praga nelle vicinanze.",
    "cta": "Esplora il Clementinum sulla mappa",
    "storyTitle": "Collegio gesuita, biblioteca e osservatorio",
    "story": "Il Clementinum è uno dei più vasti complessi storici di Praga. I gesuiti arrivarono nel 1556 e si stabilirono nell’antico monastero domenicano di San Clemente, da cui il luogo prese il nome. Qui sorse gradualmente un collegio con chiese, scuole, una tipografia, una biblioteca e un osservatorio. I lavori durarono quasi 170 anni e il complesso raggiunse l’aspetto attuale nel 1726. Tra gli ambienti più suggestivi spicca la Sala barocca della Biblioteca, decorata con affreschi di Jan Hiebel e antichi globi. La Torre astronomica, alta 68 metri, testimonia la tradizione scientifica del luogo. Dal 1775 vi si registrano sistematicamente le misurazioni meteorologiche. Oggi il complesso ospita la Biblioteca nazionale ceca ed è visitabile in parte con visite guidate.",
    "factLabel": "Lo sapevi?",
    "fact": "Al Clementinum le misurazioni meteorologiche vengono registrate sistematicamente dal 1775.",
    "imageAlt": "Sala barocca della biblioteca del Clementinum con antichi globi e affreschi di Jan Hiebel",
    "back": "Torna a Praga"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Clementinum Praag – barokke bibliotheek, astronomie en wetenschapsgeschiedenis | Europe Explorer",
    "description": "Ontdek het Clementinum in Praag: jezuïetencollege vanaf 1556, barokke bibliotheekzaal, 68 meter hoge Astronomische Toren en weerwaarnemingen sinds 1775.",
    "kicker": "Waar barokke pracht en wetenschapsgeschiedenis samenkomen",
    "lead": "Tussen de Karelsbrug en het Oude Stadsplein ligt het Clementinum, het voormalige jezuïetencollege en tegenwoordig de zetel van de Nationale Bibliotheek van Tsjechië. De barokke bibliotheekzaal, de Astronomische Toren en eeuwen van wetenschappelijke waarnemingen geven het complex een bijzondere plaats in Praag.",
    "support": "Vind het Clementinum op de kaart en ontdek andere bezienswaardigheden van Praag in de buurt.",
    "cta": "Ontdek het Clementinum op de kaart",
    "storyTitle": "Jezuïetencollege, bibliotheek en sterrenwacht",
    "story": "Het Clementinum is een groot historisch complex in Praag. De jezuïeten kwamen in 1556 naar de stad en vestigden zich in het voormalige dominicanenklooster van Sint-Clemens, waaraan het terrein zijn naam dankt. Geleidelijk ontstond hier een college met kerken, scholen, een drukkerij, bibliotheek en sterrenwacht. De bouw duurde bijna 170 jaar; in 1726 kreeg het complex zijn huidige vorm. Een van de bijzonderste ruimtes is de barokke bibliotheekzaal, met fresco’s van Jan Hiebel en historische globes. De 68 meter hoge Astronomische Toren herinnert aan de wetenschappelijke traditie van deze plek. Sinds 1775 worden hier systematisch meteorologische metingen bijgehouden. Tegenwoordig huisvest het complex de Nationale Bibliotheek van Tsjechië en zijn delen met een rondleiding te bezoeken.",
    "factLabel": "Wist je dat?",
    "fact": "Sinds 1775 worden in het Clementinum systematisch meteorologische metingen bijgehouden.",
    "imageAlt": "Barokke bibliotheekzaal in het Clementinum met historische globes en fresco’s van Jan Hiebel",
    "back": "Terug naar Praag"
  }
}
function esc(value=''){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function mapUrl(lang){const p=new URLSearchParams({view:'map',country:'CZ',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return '/?'+p.toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=T[lang],name=NAME[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const breadcrumb=[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/czechia'},{'@type':'ListItem',position:2,name:CITY[lang],item:SITE+'/'+lang+'/places/czechia/prague'},{'@type':'ListItem',position:3,name,item:canonical}]
 const jsonLd=[{'@context':'https://schema.org','@type':'TouristAttraction',name,alternateName:['Klementinum','Clementinum','Jesuit College of Clementinum','Clementinum Baroque Library'],containedInPlace:{'@type':'City',name:'Prague'},description:t.description,url:canonical,image:PHOTO.src,geo:{'@type':'GeoCoordinates',latitude:CENTER.lat,longitude:CENTER.lon}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:breadcrumb}]
 const landmarkNavigation=await localLandmarkDiscoveryHtml(lang,ID)
 const html=`<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="article"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:42px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#29485e 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(280px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(38px,5.5vw,68px)/1.08 Manrope,sans-serif;letter-spacing:-2.6px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}
.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:35px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:30px 22px 36px}.hero h1{letter-spacing:-1.6px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${esc(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}/places/czechia/prague">${esc(CITY[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">${esc(name)}</span></nav><div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(name)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="853" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${landmarkNavigation}</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia/prague">${esc(t.back)} ↗</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
