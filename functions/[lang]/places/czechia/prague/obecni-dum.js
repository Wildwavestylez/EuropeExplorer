import {localLandmarkDiscoveryHtml} from '../../../../_lib/local-cluster-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/czechia/prague/obecni-dum'
const ID='cz-prague-obecni-dum'
const CENTER={lat:'50.087108',lon:'14.428775',zoom:'18'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY={cs:'Česko',de:'Tschechien',en:'Czechia',es:'Chequia',fr:'Tchéquie',it:'Cechia',nl:'Tsjechië'}
const CITY={cs:'Praha',de:'Prag',en:'Prague',es:'Praga',fr:'Prague',it:'Praga',nl:'Praag'}
const NAME={"cs":"Obecní dům","de":"Gemeindehaus","en":"Municipal House","es":"Casa Municipal","fr":"Maison municipale","it":"Casa Municipale","nl":"Gemeentehuis"}
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Municipal_House_Prague_2026.JPG?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Municipal_House_Prague_2026.JPG","author":"Mike is Michi","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"}
const T={
  "cs": {
    "locale": "cs_CZ",
    "title": "Obecní dům v Praze – secesní klenot a svědek českých dějin | Europe Explorer",
    "description": "Poznejte pražský Obecní dům, secesní stavbu architektů Balšánka a Polívky, Smetanovu síň i místo Tříkrálové deklarace z roku 1918.",
    "kicker": "Secesní srdce českého kulturního života",
    "lead": "Vedle Prašné brány stojí Obecní dům, mimořádná ukázka pražské secese. Jeho bohaté interiéry, Smetanova síň a příběh spojený se vznikem Československa z něj dělají mnohem víc než jen krásnou koncertní budovu.",
    "support": "Najděte Obecní dům na mapě a objevte další pražské památky v jeho okolí.",
    "cta": "Prozkoumat Obecní dům na mapě",
    "storyTitle": "Od Králova dvora k domu české kultury",
    "story": "Na místě dnešního Obecního domu stával Králův dvůr, pražské panovnické sídlo spojované s Václavem IV. Jeho příběh připomíná, že dnešní kulturní centrum vyrůstá z mnohem starší vrstvy města. Po zboření kasáren na počátku 20. století rozhodla Praha o stavbě reprezentativního domu, který měl podpořit český společenský a kulturní život. Projekt připravili architekti Antonín Balšánek a Osvald Polívka; stavět se začalo roku 1905. Budova se stala přehlídkou secese, uměleckého řemesla i moderních technologií své doby. Na výzdobě se podíleli přední umělci včetně Alfonse Muchy, Jana Preislera a Ladislava Šalouna. Srdcem domu je Smetanova síň, jejíž výzdoba propojuje hudbu, malířství a sochařství. Šestého ledna 1918 zde byla přijata Tříkrálová deklarace požadující samostatný československý stát.",
    "factLabel": "Věděli jste?",
    "fact": "Dne 6. ledna 1918 byla v Obecním domě přijata Tříkrálová deklarace požadující samostatný československý stát.",
    "imageAlt": "Secesní průčelí Obecního domu na náměstí Republiky v Praze",
    "back": "Zpět na Prahu"
  },
  "de": {
    "locale": "de_DE",
    "title": "Gemeindehaus Prag – Jugendstiljuwel und Zeuge tschechischer Geschichte | Europe Explorer",
    "description": "Entdecken Sie das Prager Gemeindehaus, den Jugendstilbau von Balšánek und Polívka, den Smetana-Saal und die Dreikönigserklärung von 1918.",
    "kicker": "Ein Jugendstilzentrum des tschechischen Kulturlebens",
    "lead": "Neben dem Pulverturm steht das Prager Gemeindehaus, ein herausragendes Beispiel des Jugendstils. Seine prachtvollen Innenräume, der Smetana-Saal und seine Rolle in der Geschichte der tschechoslowakischen Unabhängigkeit machen es zu weit mehr als einem Konzertgebäude.",
    "support": "Finden Sie das Gemeindehaus auf der Karte und entdecken Sie weitere Prager Sehenswürdigkeiten in der Nähe.",
    "cta": "Gemeindehaus auf der Karte entdecken",
    "storyTitle": "Vom Königshof zum Haus der tschechischen Kultur",
    "story": "Am Ort des heutigen Gemeindehauses stand einst der Königshof, eine Prager Residenz, die mit Wenzel IV. verbunden ist. Seine Geschichte erinnert daran, dass das heutige Kulturzentrum auf einer viel älteren Schicht der Stadt entstand. Nachdem die Kasernen zu Beginn des 20. Jahrhunderts abgerissen worden waren, beschloss Prag den Bau eines repräsentativen Hauses zur Förderung des tschechischen gesellschaftlichen und kulturellen Lebens. Den Entwurf schufen die Architekten Antonín Balšánek und Osvald Polívka; 1905 begannen die Bauarbeiten. Das Gebäude wurde zu einer Bühne des Jugendstils, des Kunsthandwerks und der modernen Technik seiner Zeit. An der Ausstattung wirkten führende Künstler mit, darunter Alfons Mucha, Jan Preisler und Ladislav Šaloun.",
    "factLabel": "Schon gewusst?",
    "fact": "Am 6. Januar 1918 wurde im Gemeindehaus die Dreikönigserklärung angenommen, die einen unabhängigen tschechoslowakischen Staat forderte.",
    "imageAlt": "Jugendstilfassade des Prager Gemeindehauses am Platz der Republik",
    "back": "Zurück nach Prag"
  },
  "en": {
    "locale": "en_US",
    "title": "Municipal House Prague – an Art Nouveau landmark of Czech history | Europe Explorer",
    "description": "Discover Prague’s Municipal House, the Art Nouveau masterpiece by Balšánek and Polívka, Smetana Hall and its role in the 1918 independence movement.",
    "kicker": "An Art Nouveau heart of Czech cultural life",
    "lead": "Beside the Powder Tower stands Prague’s Municipal House, one of the city’s defining Art Nouveau landmarks. Its richly decorated rooms, Smetana Hall and place in the story of Czechoslovak independence make it far more than a concert venue.",
    "support": "Find Municipal House on the map and explore other Prague landmarks nearby.",
    "cta": "Explore Municipal House on the map",
    "storyTitle": "From royal court to a home for Czech culture",
    "story": "The site of today’s Municipal House was once occupied by the King’s Court, a Prague royal residence associated with Wenceslas IV. Its history gives this cultural landmark a much older setting within the city. After the former barracks were demolished in the early twentieth century, Prague decided to build a representative centre for Czech public and cultural life. Architects Antonín Balšánek and Osvald Polívka designed the project, and construction began in 1905. The building became a showcase of Art Nouveau, fine craftsmanship and the modern technologies of its day. Leading artists contributed to its decoration, including Alfons Mucha, Jan Preisler and Ladislav Šaloun. At its heart is Smetana Hall, where painting, sculpture and music come together in an elaborate concert setting.",
    "factLabel": "Did you know?",
    "fact": "The Three Kings Declaration, calling for an independent Czechoslovak state, was adopted here on 6 January 1918.",
    "imageAlt": "Art Nouveau façade of Prague Municipal House on Republic Square",
    "back": "Back to Prague"
  },
  "es": {
    "locale": "es_ES",
    "title": "Casa Municipal de Praga – joya modernista e historia checa | Europe Explorer",
    "description": "Descubre la Casa Municipal de Praga, obra modernista de Balšánek y Polívka, la Sala Smetana y su papel en la declaración independentista de 1918.",
    "kicker": "Un corazón modernista de la cultura checa",
    "lead": "Junto a la Torre de la Pólvora se alza la Casa Municipal de Praga, uno de los grandes ejemplos del modernismo de la ciudad. Sus interiores decorados, la Sala Smetana y su vínculo con la independencia checoslovaca la convierten en mucho más que una sala de conciertos.",
    "support": "Localiza la Casa Municipal en el mapa y descubre otros monumentos de Praga en sus alrededores.",
    "cta": "Explorar la Casa Municipal en el mapa",
    "storyTitle": "De corte real a casa de la cultura checa",
    "story": "En el lugar que hoy ocupa la Casa Municipal se encontraba antiguamente la Corte Real, una residencia de los monarcas de Praga vinculada a Wenceslao IV. Su historia recuerda que este centro cultural se levanta sobre una capa mucho más antigua de la ciudad. Tras la demolición de los antiguos cuarteles a comienzos del siglo XX, Praga decidió construir un edificio representativo que impulsara la vida social y cultural checa. El proyecto fue obra de los arquitectos Antonín Balšánek y Osvald Polívka; las obras comenzaron en 1905. El edificio se convirtió en una muestra del modernismo, de la artesanía artística y de las tecnologías avanzadas de su época. En su decoración participaron destacados artistas, entre ellos Alfons Mucha, Jan Preisler y Ladislav Šaloun.",
    "factLabel": "¿Sabías que…?",
    "fact": "La Declaración de los Tres Reyes, que reclamaba un Estado checoslovaco independiente, fue aprobada aquí el 6 de enero de 1918.",
    "imageAlt": "Fachada modernista de la Casa Municipal de Praga en la plaza de la República",
    "back": "Volver a Praga"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Maison municipale de Prague – joyau Art nouveau et témoin de l’histoire tchèque | Europe Explorer",
    "description": "Découvrez la Maison municipale de Prague, chef-d’œuvre Art nouveau de Balšánek et Polívka, la salle Smetana et son rôle dans le mouvement indépendantiste de 1918.",
    "kicker": "Un cœur Art nouveau de la vie culturelle tchèque",
    "lead": "À côté de la tour Poudrière se dresse la Maison municipale de Prague, remarquable exemple de l’Art nouveau. Ses salons richement décorés, la salle Smetana et son rôle dans l’histoire de l’indépendance tchécoslovaque en font bien plus qu’une salle de concert.",
    "support": "Repérez la Maison municipale sur la carte et découvrez les autres monuments de Prague à proximité.",
    "cta": "Explorer la Maison municipale sur la carte",
    "storyTitle": "De la Cour royale à la maison de la culture tchèque",
    "story": "À l’emplacement de l’actuelle Maison municipale se trouvait autrefois la Cour royale, résidence princière de Prague associée à Venceslas IV. Cette histoire rappelle que le centre culturel actuel s’inscrit dans une couche bien plus ancienne de la ville. Après la démolition des anciennes casernes au début du XXe siècle, Prague décida de construire un édifice représentatif destiné à soutenir la vie sociale et culturelle tchèque. Le projet fut conçu par les architectes Antonín Balšánek et Osvald Polívka, et les travaux commencèrent en 1905. Le bâtiment devint une vitrine de l’Art nouveau, des arts décoratifs et des technologies modernes de son époque. Sa décoration réunit des artistes majeurs, parmi lesquels Alfons Mucha, Jan Preisler et Ladislav Šaloun.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La Déclaration des Trois Rois, qui réclamait un État tchécoslovaque indépendant, fut adoptée ici le 6 janvier 1918.",
    "imageAlt": "Façade Art nouveau de la Maison municipale de Prague sur la place de la République",
    "back": "Retour à Prague"
  },
  "it": {
    "locale": "it_IT",
    "title": "Casa Municipale di Praga – gioiello Art Nouveau e testimone della storia ceca | Europe Explorer",
    "description": "Scopri la Casa Municipale di Praga, capolavoro Art Nouveau di Balšánek e Polívka, la Sala Smetana e il suo ruolo nella dichiarazione indipendentista del 1918.",
    "kicker": "Il cuore Art Nouveau della cultura ceca",
    "lead": "Accanto alla Torre delle Polveri sorge la Casa Municipale di Praga, uno dei più importanti esempi di Art Nouveau della città. Gli interni decorati, la Sala Smetana e il suo ruolo nella storia dell’indipendenza cecoslovacca la rendono molto più di una sala da concerto.",
    "support": "Individua la Casa Municipale sulla mappa e scopri altri monumenti di Praga nelle vicinanze.",
    "cta": "Esplora la Casa Municipale sulla mappa",
    "storyTitle": "Da corte reale a casa della cultura ceca",
    "story": "Nel luogo dove oggi sorge la Casa Municipale si trovava un tempo la Corte Reale, residenza dei sovrani di Praga legata a Venceslao IV. La sua storia ricorda che questo centro culturale occupa uno strato molto più antico della città. Dopo la demolizione delle caserme all’inizio del Novecento, Praga decise di costruire un edificio rappresentativo destinato a sostenere la vita sociale e culturale ceca. Il progetto fu affidato agli architetti Antonín Balšánek e Osvald Polívka e i lavori iniziarono nel 1905. L’edificio divenne una vetrina dell’Art Nouveau, delle arti applicate e delle tecnologie moderne dell’epoca. Alla decorazione contribuirono importanti artisti, tra cui Alfons Mucha, Jan Preisler e Ladislav Šaloun.",
    "factLabel": "Lo sapevi?",
    "fact": "La Dichiarazione dei Tre Re, che chiedeva uno Stato cecoslovacco indipendente, fu approvata qui il 6 gennaio 1918.",
    "imageAlt": "Facciata Art Nouveau della Casa Municipale di Praga in piazza della Repubblica",
    "back": "Torna a Praga"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Gemeentehuis Praag – art-nouveauparel en getuige van de Tsjechische geschiedenis | Europe Explorer",
    "description": "Ontdek het Gemeentehuis van Praag, het art-nouveaugebouw van Balšánek en Polívka, de Smetanazaal en de rol bij de onafhankelijkheidsverklaring van 1918.",
    "kicker": "Een art-nouveauhart van het Tsjechische culturele leven",
    "lead": "Naast de Kruittoren staat het Gemeentehuis van Praag, een bijzonder voorbeeld van art nouveau. De rijk versierde interieurs, de Smetanazaal en de rol in de geschiedenis van de Tsjechoslowaakse onafhankelijkheid maken het veel meer dan alleen een concertgebouw.",
    "support": "Vind het Gemeentehuis op de kaart en ontdek andere bezienswaardigheden van Praag in de buurt.",
    "cta": "Ontdek het Gemeentehuis op de kaart",
    "storyTitle": "Van koninklijk hof tot huis van de Tsjechische cultuur",
    "story": "Op de plek van het huidige Gemeentehuis stond ooit het Koninklijk Hof, een koninklijke residentie in Praag die met Wenceslaus IV wordt verbonden. Die voorgeschiedenis laat zien hoe dit culturele centrum voortbouwt op een veel oudere laag van de stad. Nadat de voormalige kazernes aan het begin van de twintigste eeuw waren afgebroken, besloot Praag een representatief gebouw te laten bouwen dat het Tsjechische maatschappelijke en culturele leven zou ondersteunen. De architecten Antonín Balšánek en Osvald Polívka maakten het ontwerp; de bouw begon in 1905. Het gebouw werd een toonbeeld van art nouveau, verfijnd vakmanschap en moderne techniek uit die tijd. Toonaangevende kunstenaars werkten mee aan de decoratie, onder wie Alfons Mucha, Jan Preisler en Ladislav Šaloun.",
    "factLabel": "Wist je dat?",
    "fact": "De Driekoningenverklaring, waarin werd opgeroepen tot een onafhankelijke Tsjechoslowaakse staat, werd hier op 6 januari 1918 aangenomen.",
    "imageAlt": "Art-nouveaugevel van het Gemeentehuis van Praag aan het Plein van de Republiek",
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
 const jsonLd=[{'@context':'https://schema.org','@type':'TouristAttraction',name,alternateName:['Obecní dům','Municipal House Prague','Gemeindehaus Prag'],containedInPlace:{'@type':'City',name:'Prague'},description:t.description,url:canonical,image:PHOTO.src,geo:{'@type':'GeoCoordinates',latitude:CENTER.lat,longitude:CENTER.lon}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:breadcrumb}]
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
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="959" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${landmarkNavigation}</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia/prague">${esc(t.back)} ↗</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
