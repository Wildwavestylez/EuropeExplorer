import {localLandmarkDiscoveryHtml} from '../../../../_lib/local-cluster-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/czechia/prague/orloj'
const ID='cz-prague-orloj'
const CENTER={lat:'50.0870',lon:'14.4209',zoom:'18'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY={cs:'Česko',de:'Tschechien',en:'Czechia',es:'Chequia',fr:'Tchéquie',it:'Cechia',nl:'Tsjechië'}
const CITY={cs:'Praha',de:'Prag',en:'Prague',es:'Praga',fr:'Prague',it:'Praga',nl:'Praag'}
const NAME={"cs":"Pražský orloj","de":"Prager astronomische Uhr","en":"Prague Astronomical Clock","es":"Reloj astronómico de Praga","fr":"Horloge astronomique de Prague","it":"Orologio astronomico di Praga","nl":"Astronomische klok van Praag"}
const PHOTO={src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Astronomical_clock_Prague.jpg/1280px-Astronomical_clock_Prague.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Astronomical_clock_Prague.jpg',author:'Prabhachatterji',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
const T={
  "cs": {
    "locale": "cs_CZ",
    "title": "Pražský orloj – středověký stroj, který čte oblohu | Europe Explorer",
    "description": "Objevte pražský orloj z roku 1410: astronomický ciferník, kalendářní desku, dvanáct apoštolů i příběhy spojené se Staroměstskou radnicí.",
    "kicker": "Šest století času a pohybu na fasádě radnice",
    "lead": "Na jižní stěně Staroměstské radnice se nachází jeden z nejznámějších středověkých orlojů světa. Nejde jen o hodiny: jeho ciferník propojuje čas, pohyb nebeských těles a symbolický obraz středověkého vesmíru.",
    "support": "Prohlédněte si orloj přímo na mapě a objevte další pražské památky v jeho okolí.",
    "cta": "Prozkoumat orloj na mapě",
    "storyTitle": "Stroj, který ukazuje víc než čas",
    "story": "Pražský orloj na jižní stěně Staroměstské radnice patří k nejvýznamnějším středověkým hodinovým dílům Evropy. Jeho nejstarší části, hodinový stroj a astronomický ciferník, vznikly roku 1410. Konstrukce se připisuje Mikuláši z Kadaně; na výpočtech se podílel univerzitní mistr Jan Šindel. Ciferník znázorňuje pohyb Slunce a Měsíce, znamení zvěrokruhu i různé způsoby měření času. Pod ním je kalendářní deska s alegoriemi měsíců podle návrhu Josefa Mánesa z 19. století; dnešní kus je kopií. Při hodinovém představení se v okénkách objevuje dvanáct apoštolů a rozhýbou se také postavy po stranách. Pověst připisuje orloj mistru Hanušovi, historické počátky však sahají k Mikuláši z Kadaně. Stroj těžce poškodil požár během Pražského povstání v květnu 1945. Po opravách se znovu rozběhl roku 1948.",
    "factLabel": "Věděli jste?",
    "fact": "Orloj zobrazuje také babylonský nestejný čas, při němž se délka hodin mění podle roční doby.",
    "imageAlt": "Pražský orloj na jižní fasádě věže Staroměstské radnice",
    "back": "Zpět na Prahu"
  },
  "de": {
    "locale": "de_DE",
    "title": "Prager astronomische Uhr – ein mittelalterliches Meisterwerk | Europe Explorer",
    "description": "Entdecken Sie die Prager astronomische Uhr von 1410 mit Himmelszifferblatt, Kalender, zwölf Aposteln und ihrer Geschichte am Altstädter Rathaus.",
    "kicker": "Sechs Jahrhunderte Zeit und Bewegung am Rathaus",
    "lead": "An der Südseite des Altstädter Rathauses befindet sich eine der berühmtesten astronomischen Uhren des Mittelalters. Sie zeigt nicht nur die Uhrzeit: Ihr Zifferblatt verbindet Zeitmessung, Himmelsbewegungen und das Weltbild einer vergangenen Epoche.",
    "support": "Entdecken Sie die Uhr auf der Karte und erkunden Sie weitere Prager Sehenswürdigkeiten in der Nähe.",
    "cta": "Astronomische Uhr auf der Karte entdecken",
    "storyTitle": "Ein Uhrwerk, das mehr als die Zeit zeigt",
    "story": "Die Prager astronomische Uhr an der Südseite des Altstädter Rathausturms zählt zu den bedeutendsten mittelalterlichen Uhrwerken Europas. Ihr ältester Teil entstand 1410; die Konstruktion wird Mikuláš aus Kadaň zugeschrieben, Jan Šindel wirkte an den Berechnungen mit. Das Zifferblatt zeigt Sonne, Mond, Tierkreiszeichen und Zeitangaben. Darunter liegt eine Kalenderplatte mit Allegorien der Monate nach einem Entwurf von Josef Mánes; das heutige Exemplar ist eine Kopie. Stündlich erscheinen die zwölf Apostel, während sich die Figuren an den Seiten bewegen. Eine Legende schreibt die Uhr Meister Hanuš zu, doch die historischen Anfänge reichen zu Mikuláš zurück. Im Mai 1945 wurde das Werk während des Prager Aufstands schwer beschädigt und lief nach der Reparatur 1948 wieder an.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Uhr zeigt auch babylonische ungleiche Stunden, deren Länge sich je nach Jahreszeit verändert.",
    "imageAlt": "Die Prager astronomische Uhr an der Südfassade des Altstädter Rathausturms",
    "back": "Zurück nach Prag"
  },
  "en": {
    "locale": "en_US",
    "title": "Prague Astronomical Clock – a medieval machine reading the sky | Europe Explorer",
    "description": "Discover Prague’s Astronomical Clock, dating from 1410: its celestial dial, calendar plate, twelve apostles and the story of the Old Town Hall.",
    "kicker": "Six centuries of time and motion on the town hall",
    "lead": "On the southern wall of the Old Town Hall stands one of the world’s best-known medieval astronomical clocks. It does more than tell the time: its dial brings together timekeeping, celestial movement and a medieval vision of the universe.",
    "support": "Find the clock on the map and explore other Prague landmarks nearby.",
    "cta": "Explore the clock on the map",
    "storyTitle": "A mechanism that tells more than the time",
    "story": "Prague’s Astronomical Clock on the southern wall of the Old Town Hall tower is one of Europe’s finest medieval timepieces. Its oldest mechanism and astronomical dial date to 1410 and are credited to clockmaker Mikuláš of Kadaň, with calculations linked to scholar Jan Šindel. The dial shows the Sun, Moon, zodiac signs and several ways of measuring time. Below it, a calendar dial depicts allegories of the months, based on a nineteenth-century design by Josef Mánes; today’s version is a copy. At the hourly show, the twelve apostles appear and figures on either side move. A famous legend credits the clock to Master Hanuš, but its historical origins reach back to Mikuláš. The mechanism was badly damaged during the Prague Uprising in May 1945 and returned to operation in 1948 after repairs.",
    "factLabel": "Did you know?",
    "fact": "The clock also displays Babylonian unequal hours, whose length changes with the seasons.",
    "imageAlt": "Prague Astronomical Clock on the southern façade of the Old Town Hall tower",
    "back": "Back to Prague"
  },
  "es": {
    "locale": "es_ES",
    "title": "Reloj astronómico de Praga – una máquina medieval que lee el cielo | Europe Explorer",
    "description": "Descubre el reloj astronómico de Praga, de 1410: su esfera celeste, el calendario, los doce apóstoles y la historia del Ayuntamiento Viejo.",
    "kicker": "Seis siglos de tiempo y movimiento en el ayuntamiento",
    "lead": "En el muro sur del Ayuntamiento Viejo se encuentra uno de los relojes astronómicos medievales más conocidos del mundo. No se limita a dar la hora: su esfera reúne el tiempo, los movimientos celestes y una antigua visión del universo.",
    "support": "Localiza el reloj en el mapa y descubre otros monumentos de Praga en sus alrededores.",
    "cta": "Explorar el reloj en el mapa",
    "storyTitle": "Un mecanismo que muestra mucho más que la hora",
    "story": "El reloj astronómico de Praga, en el muro sur de la torre del Ayuntamiento Viejo, es una notable obra medieval europea. Su mecanismo y esfera más antiguos datan de 1410 y se atribuyen al relojero Mikuláš de Kadaň, con cálculos vinculados al estudioso Jan Šindel. La esfera muestra el Sol, la Luna, los signos del zodiaco y distintas formas de medir el tiempo. Debajo se encuentra el calendario con alegorías de los meses, basado en un diseño de Josef Mánes del siglo XIX; la pieza actual es una copia. Cada hora aparecen los doce apóstoles y se mueven las figuras laterales. Una leyenda atribuye el reloj al maestro Hanuš, aunque su origen histórico se relaciona con Mikuláš. El mecanismo sufrió graves daños durante el Levantamiento de Praga de mayo de 1945 y volvió a funcionar en 1948 tras su reparación.",
    "factLabel": "¿Sabías que…?",
    "fact": "El reloj también muestra las horas babilónicas desiguales, cuya duración cambia según la estación.",
    "imageAlt": "Reloj astronómico de Praga en la fachada sur de la torre del Ayuntamiento Viejo",
    "back": "Volver a Praga"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Horloge astronomique de Prague – une machine médiévale tournée vers le ciel | Europe Explorer",
    "description": "Découvrez l’horloge astronomique de Prague, datée de 1410 : son cadran céleste, son calendrier, les douze apôtres et son histoire.",
    "kicker": "Six siècles de temps et de mouvement sur l’hôtel de ville",
    "lead": "Sur le mur sud de l’ancien hôtel de ville se trouve l’une des horloges astronomiques médiévales les plus célèbres au monde. Elle ne donne pas seulement l’heure : son cadran associe mesure du temps, mouvements célestes et vision médiévale de l’univers.",
    "support": "Repérez l’horloge sur la carte et découvrez les autres monuments de Prague à proximité.",
    "cta": "Explorer l’horloge sur la carte",
    "storyTitle": "Un mécanisme qui raconte plus que l’heure",
    "story": "L’horloge astronomique de Prague, sur le mur sud de la tour de l’ancien hôtel de ville, est un ouvrage médiéval remarquable. Son mécanisme et son cadran les plus anciens datent de 1410 et sont attribués à l’horloger Mikuláš de Kadaň, avec des calculs liés au savant Jan Šindel. Le cadran montre le Soleil, la Lune, les signes du zodiaque et plusieurs façons de mesurer le temps. En dessous, un calendrier présente des allégories des mois, d’après un dessin de Josef Mánes au XIXe siècle ; l’exemplaire actuel est une copie. À chaque heure, les douze apôtres apparaissent et les figures latérales s’animent. Une légende attribue l’horloge au maître Hanuš, mais ses origines remontent à Mikuláš. Gravement endommagé pendant l’insurrection de Prague en mai 1945, le mécanisme a repris son fonctionnement en 1948 après réparation.",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’horloge affiche aussi les heures babyloniennes inégales, dont la durée varie selon la saison.",
    "imageAlt": "Horloge astronomique de Prague sur la façade sud de la tour de l’ancien hôtel de ville",
    "back": "Retour à Prague"
  },
  "it": {
    "locale": "it_IT",
    "title": "Orologio astronomico di Praga – una macchina medievale che legge il cielo | Europe Explorer",
    "description": "Scopri l’orologio astronomico di Praga del 1410: quadrante celeste, calendario, dodici apostoli e storia del Municipio della Città Vecchia.",
    "kicker": "Sei secoli di tempo e movimento sulla facciata del municipio",
    "lead": "Sulla parete sud del Municipio della Città Vecchia si trova uno degli orologi astronomici medievali più famosi al mondo. Non indica soltanto l’ora: il quadrante unisce misurazione del tempo, movimenti celesti e visione medievale dell’universo.",
    "support": "Trova l’orologio sulla mappa e scopri altri monumenti di Praga nelle vicinanze.",
    "cta": "Esplora l’orologio sulla mappa",
    "storyTitle": "Un meccanismo che mostra molto più dell’ora",
    "story": "L’orologio astronomico di Praga, sulla parete sud della torre del Municipio della Città Vecchia, è una notevole opera medievale. Il meccanismo e il quadrante più antichi risalgono al 1410 e sono attribuiti all’orologiaio Mikuláš di Kadaň, con calcoli legati allo studioso Jan Šindel. Il quadrante mostra il Sole, la Luna, i segni zodiacali e diversi modi di misurare il tempo. Sotto si trova il calendario con le allegorie dei mesi, basato su un progetto di Josef Mánes del XIX secolo; l’esemplare attuale è una copia. Allo scoccare dell’ora compaiono i dodici apostoli e si muovono le figure laterali. Una leggenda attribuisce l’opera al maestro Hanuš, ma le origini storiche risalgono a Mikuláš. Danneggiato durante l’insurrezione di Praga del maggio 1945, il meccanismo tornò in funzione nel 1948 dopo le riparazioni.",
    "factLabel": "Lo sapevi?",
    "fact": "L’orologio mostra anche le ore babilonesi disuguali, la cui durata cambia secondo la stagione.",
    "imageAlt": "Orologio astronomico di Praga sulla facciata sud della torre del Municipio della Città Vecchia",
    "back": "Torna a Praga"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Astronomische klok van Praag – een middeleeuwse machine die de hemel leest | Europe Explorer",
    "description": "Ontdek de astronomische klok van Praag uit 1410: de hemelwijzerplaat, kalender, twaalf apostelen en de geschiedenis van het Oude Stadhuis.",
    "kicker": "Zes eeuwen tijd en beweging aan het stadhuis",
    "lead": "Aan de zuidmuur van het Oude Stadhuis hangt een van de bekendste middeleeuwse astronomische klokken ter wereld. Ze toont meer dan de tijd: de wijzerplaat verbindt tijdmeting, hemelbewegingen en een middeleeuws beeld van het heelal.",
    "support": "Vind de klok op de kaart en ontdek andere bezienswaardigheden van Praag in de buurt.",
    "cta": "Ontdek de klok op de kaart",
    "storyTitle": "Een uurwerk dat meer vertelt dan de tijd",
    "story": "De astronomische klok van Praag, aan de zuidmuur van de toren van het Oude Stadhuis, is een bijzonder middeleeuws uurwerk. Het oudste mechanisme en de wijzerplaat dateren uit 1410 en worden toegeschreven aan klokkenmaker Mikuláš uit Kadaň; geleerde Jan Šindel hielp bij de berekeningen. De wijzerplaat toont de zon, de maan, de tekens van de dierenriem en manieren om de tijd te meten. Daaronder staat een kalender met allegorieën van de maanden, gebaseerd op een ontwerp van Josef Mánes; de huidige plaat is een kopie. Elk uur verschijnen de twaalf apostelen en bewegen de figuren aan weerszijden. Een bekende legende schrijft de klok toe aan meester Hanuš, maar de oorsprong gaat terug op Mikuláš. Het mechanisme raakte zwaar beschadigd tijdens de Praagse Opstand in mei 1945 en werkte na herstel vanaf 1948 weer.",
    "factLabel": "Wist je dat?",
    "fact": "De klok toont ook ongelijke Babylonische uren, waarvan de lengte met de seizoenen verandert.",
    "imageAlt": "De astronomische klok van Praag aan de zuidelijke gevel van de toren van het Oude Stadhuis",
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
 const jsonLd=[{'@context':'https://schema.org','@type':'TouristAttraction',name,alternateName:['Prague Orloj','Old Town Astronomical Clock','Staroměstský orloj'],containedInPlace:{'@type':'City',name:'Prague'},description:t.description,url:canonical,image:PHOTO.src,geo:{'@type':'GeoCoordinates',latitude:CENTER.lat,longitude:CENTER.lon}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:breadcrumb}]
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
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="756" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${landmarkNavigation}</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia/prague">${esc(t.back)} ↗</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
