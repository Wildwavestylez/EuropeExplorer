// Final static SEO cache refresh retry 2 for verified photo batch 588f0ca8.
import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'
const SITE='https://europe-explorer.org',SLUG='/places/italy/fiorenzuola-d-arda',ID='it-fiorenzuola-d-arda',CENTER={lat:'44.9214',lon:'9.9112',zoom:'16'},LOCALES=['cs','de','en','es','fr','it','nl']
const PHOTO={src:"https://upload.wikimedia.org/wikipedia/commons/7/71/Chiesa_di_San_Fiorenzo_%28Fiorenzuola_d%27Arda%29_-_facciata_e_campanile_2022-07-18.jpg",filePage:"https://commons.wikimedia.org/wiki/File:Chiesa_di_San_Fiorenzo_(Fiorenzuola_d'Arda)_-_facciata_e_campanile_2022-07-18.jpg",author:"Parma1983",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0"}
const COUNTRY={cs:'Itálie',de:'Italien',en:'Italy',es:'Italia',fr:'Italie',it:'Italia',nl:'Italië'}
function escapeHtml(v=''){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c])}
const T={
  "cs": {
    "locale": "cs_IT",
    "title": "Fiorenzuola d’Arda – San Fiorenzo a poutnická Via Francigena | Europe Explorer",
    "description": "Poznejte Fiorenzuola d’Arda, kolegiátu San Fiorenzo, historické centrum a její spojení s poutnickou Via Francigena.",
    "kicker": "FIORENZUOLA D’ARDA · EMILIA-ROMAGNA",
    "lead": "Fiorenzuola d’Arda vyrostla v údolí řeky Arda na historických cestách mezi emilijskými městy a dodnes si uchovává středověké jádro i poutnickou tradici.",
    "support": "Na mapě objevte kolegiátu San Fiorenzo, historické ulice a místa spojená s Via Francigena.",
    "cta": "Prozkoumat Fiorenzuola d’Arda na mapě",
    "storyTitle": "San Fiorenzo a město na cestě do Říma",
    "story": "Fiorenzuola d’Arda leží v rovině mezi Piacenzou a Parmou, v krajině, kterou po staletí protínaly obchodní i poutní cesty. Její historické centrum se soustředí kolem kolegiátního kostela San Fiorenzo, jehož původ sahá do středověku a který připomíná dlouhou duchovní i městskou historii. Město je spojeno s Via Francigena, významnou poutní trasou vedoucí z Canterbury přes Evropu do Říma; její putující návštěvníci přinášeli do místních sídel nejen náboženské tradice, ale také obchod, kontakty a kulturní výměnu. Fiorenzuola proto nabízí jiný zážitek než velká turistická centra: kompaktní městské prostředí, klidné náměstí, kostelní architekturu a každodenní emilijský život. Při procházce lze vnímat vrstvy středověkého města a jeho roli na cestách, které spojovaly sever Itálie s cílem poutníků.",
    "factLabel": "Věděli jste?",
    "fact": "San Fiorenzo připomíná středověké kořeny Fiorenzuoly a její historickou roli na poutnických cestách směrem k Římu.",
    "imageAlt": "Kolegiátní kostel San Fiorenzo ve Fiorenzuola d’Arda",
    "back": "Zpět do Europe Explorer"
  },
  "de": {
    "locale": "de_IT",
    "title": "Fiorenzuola d’Arda – San Fiorenzo und die Via Francigena | Europe Explorer",
    "description": "Entdecken Sie Fiorenzuola d’Arda mit der Stiftskirche San Fiorenzo, der historischen Altstadt und ihrer Pilgertradition an der Via Francigena.",
    "kicker": "FIORENZUOLA D’ARDA · EMILIA-ROMAGNA",
    "lead": "Fiorenzuola d’Arda entstand in der Ebene des Arda an historischen Wegen zwischen den emilianischen Städten und bewahrt bis heute einen mittelalterlichen Stadtkern und Pilgertraditionen.",
    "support": "Entdecken Sie auf der Karte die Stiftskirche San Fiorenzo, historische Straßen und Orte entlang der Via Francigena.",
    "cta": "Fiorenzuola d’Arda auf der Karte entdecken",
    "storyTitle": "San Fiorenzo und eine Stadt am Pilgerweg nach Rom",
    "story": "Fiorenzuola d’Arda liegt in der Ebene zwischen Piacenza und Parma, in einer Landschaft, die seit Jahrhunderten von Handels- und Pilgerwegen durchzogen wird. Das historische Zentrum gruppiert sich um die Stiftskirche San Fiorenzo, deren Ursprünge ins Mittelalter reichen und die von der langen geistlichen und städtischen Geschichte erzählt. Die Stadt ist mit der Via Francigena verbunden, einem bedeutenden Pilgerweg von Canterbury durch Europa nach Rom. Pilger brachten nicht nur religiöse Traditionen, sondern auch Handel, Kontakte und kulturellen Austausch in die Orte entlang der Route. Fiorenzuola bietet deshalb ein anderes Erlebnis als große Tourismuszentren: ein kompaktes Stadtbild, ruhige Plätze, Kirchenarchitektur und den Alltag der Emilia. Beim Spaziergang lassen sich die historischen Schichten der Stadt und ihre Rolle auf den Wegen zwischen Norditalien und Rom entdecken.",
    "factLabel": "Schon gewusst?",
    "fact": "San Fiorenzo erinnert an Fiorenzuolas mittelalterliche Wurzeln und ihre historische Rolle auf Pilgerwegen nach Rom.",
    "imageAlt": "Stiftskirche San Fiorenzo in Fiorenzuola d’Arda",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_IT",
    "title": "Fiorenzuola d’Arda – San Fiorenzo and the Via Francigena | Europe Explorer",
    "description": "Explore Fiorenzuola d’Arda, its collegiate church of San Fiorenzo, historic centre and heritage along the Via Francigena pilgrimage route.",
    "kicker": "FIORENZUOLA D’ARDA · EMILIA-ROMAGNA",
    "lead": "Fiorenzuola d’Arda grew in the Arda valley along historic routes between Emilia’s towns, preserving a medieval core and a long tradition of pilgrimage.",
    "support": "Find the collegiate church of San Fiorenzo, historic streets and places connected with the Via Francigena on the map.",
    "cta": "Explore Fiorenzuola d’Arda on the map",
    "storyTitle": "San Fiorenzo and a town on the road to Rome",
    "story": "Fiorenzuola d’Arda lies on the plain between Piacenza and Parma, in a landscape crossed for centuries by trading and pilgrimage routes. Its historic centre gathers around the collegiate church of San Fiorenzo, whose origins reach back to the Middle Ages and reflect the town’s long religious and civic history. Fiorenzuola is linked with the Via Francigena, the major pilgrimage route that leads from Canterbury across Europe to Rome. Travellers along it carried not only religious traditions but also commerce, connections and cultural exchange into the towns they passed. The result is a place with a different rhythm from Italy’s major tourist centres: a compact urban setting, peaceful squares, church architecture and everyday Emilian life. A walk through the centre reveals layers of medieval history and the town’s role on routes that connected northern Italy with the pilgrims’ destination in Rome.",
    "factLabel": "Did you know?",
    "fact": "San Fiorenzo reflects Fiorenzuola’s medieval roots and its historic place on pilgrimage routes towards Rome.",
    "imageAlt": "Collegiate church of San Fiorenzo in Fiorenzuola d’Arda",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_IT",
    "title": "Fiorenzuola d’Arda – San Fiorenzo y la Via Francigena | Europe Explorer",
    "description": "Descubre Fiorenzuola d’Arda, la colegiata de San Fiorenzo, su centro histórico y el legado de la ruta de peregrinación Via Francigena.",
    "kicker": "FIORENZUOLA D’ARDA · EMILIA-ROMAGNA",
    "lead": "Fiorenzuola d’Arda creció en el valle del Arda, junto a antiguas rutas entre las ciudades de Emilia, y conserva un núcleo medieval y una tradición peregrina.",
    "support": "Encuentra en el mapa la colegiata de San Fiorenzo, las calles históricas y los lugares vinculados a la Via Francigena.",
    "cta": "Explorar Fiorenzuola d’Arda en el mapa",
    "storyTitle": "San Fiorenzo y una ciudad en el camino hacia Roma",
    "story": "Fiorenzuola d’Arda se encuentra en la llanura entre Piacenza y Parma, en un paisaje atravesado durante siglos por rutas comerciales y de peregrinación. Su centro histórico se organiza alrededor de la colegiata de San Fiorenzo, cuyos orígenes medievales reflejan la larga historia religiosa y cívica de la localidad. Fiorenzuola está vinculada a la Via Francigena, una importante ruta de peregrinación que va desde Canterbury, atraviesa Europa y llega a Roma. Quienes viajaban por ella llevaron no solo tradiciones religiosas, sino también comercio, contactos e intercambio cultural a las poblaciones del camino. Por eso ofrece una experiencia distinta de los grandes destinos turísticos: un entorno urbano compacto, plazas tranquilas, arquitectura religiosa y vida cotidiana emiliana. Pasear por sus calles permite descubrir las capas de historia medieval y el papel de la ciudad en las rutas que unían el norte de Italia con Roma.",
    "factLabel": "¿Sabías que…?",
    "fact": "San Fiorenzo recuerda las raíces medievales de Fiorenzuola y su lugar histórico en las rutas de peregrinación hacia Roma.",
    "imageAlt": "Colegiata de San Fiorenzo en Fiorenzuola d’Arda",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_IT",
    "title": "Fiorenzuola d’Arda – San Fiorenzo et la Via Francigena | Europe Explorer",
    "description": "Découvrez Fiorenzuola d’Arda, la collégiale San Fiorenzo, son centre historique et son héritage sur la Via Francigena.",
    "kicker": "FIORENZUOLA D’ARDA · ÉMILIE-ROMAGNE",
    "lead": "Fiorenzuola d’Arda s’est développée dans la vallée de l’Arda, sur les routes historiques entre les villes d’Émilie, et conserve un cœur médiéval et une tradition de pèlerinage.",
    "support": "Repérez sur la carte la collégiale San Fiorenzo, les rues historiques et les lieux liés à la Via Francigena.",
    "cta": "Explorer Fiorenzuola d’Arda sur la carte",
    "storyTitle": "San Fiorenzo, une ville sur le chemin de Rome",
    "story": "Fiorenzuola d’Arda se trouve dans la plaine entre Plaisance et Parme, un paysage traversé depuis des siècles par des routes commerciales et des chemins de pèlerinage. Son centre historique s’organise autour de la collégiale San Fiorenzo, dont les origines médiévales témoignent de la longue histoire religieuse et civique de la ville. Fiorenzuola est liée à la Via Francigena, grand itinéraire de pèlerinage qui part de Canterbury, traverse l’Europe et rejoint Rome. Les voyageurs y apportaient non seulement des traditions religieuses, mais aussi du commerce, des contacts et des échanges culturels. La ville propose ainsi une expérience différente des grands centres touristiques : un cadre urbain compact, des places paisibles, une architecture d’église et la vie quotidienne de l’Émilie. Une promenade révèle les strates médiévales et le rôle de la ville sur les routes reliant le nord de l’Italie à Rome.",
    "factLabel": "Le saviez-vous ?",
    "fact": "San Fiorenzo rappelle les origines médiévales de Fiorenzuola et son rôle historique sur les chemins de pèlerinage vers Rome.",
    "imageAlt": "Collégiale San Fiorenzo à Fiorenzuola d’Arda",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Fiorenzuola d’Arda – San Fiorenzo e la Via Francigena | Europe Explorer",
    "description": "Scopri Fiorenzuola d’Arda, la collegiata di San Fiorenzo, il centro storico e la sua storia lungo la Via Francigena.",
    "kicker": "FIORENZUOLA D’ARDA · EMILIA-ROMAGNA",
    "lead": "Fiorenzuola d’Arda è cresciuta nella valle dell’Arda lungo antiche vie tra le città emiliane e conserva un nucleo medievale e una tradizione di pellegrinaggio.",
    "support": "Sulla mappa trova la collegiata di San Fiorenzo, le vie storiche e i luoghi legati alla Via Francigena.",
    "cta": "Esplora Fiorenzuola d’Arda sulla mappa",
    "storyTitle": "San Fiorenzo e una città sulla strada per Roma",
    "story": "Fiorenzuola d’Arda si trova nella pianura tra Piacenza e Parma, in un paesaggio attraversato per secoli da vie commerciali e itinerari di pellegrinaggio. Il centro storico si raccoglie attorno alla collegiata di San Fiorenzo, le cui origini medievali raccontano la lunga storia religiosa e civica della città. Fiorenzuola è legata alla Via Francigena, il grande percorso di pellegrinaggio che da Canterbury attraversa l’Europa e raggiunge Roma. I viaggiatori portavano lungo il cammino non solo tradizioni religiose, ma anche commercio, relazioni e scambi culturali. La città offre così un’esperienza diversa dai grandi centri turistici: un tessuto urbano raccolto, piazze tranquille, architettura ecclesiastica e vita emiliana quotidiana. Una passeggiata permette di leggere le stratificazioni medievali e il ruolo della città sulle vie che collegavano il nord Italia alla meta dei pellegrini.",
    "factLabel": "Lo sapevi?",
    "fact": "San Fiorenzo ricorda le radici medievali di Fiorenzuola e il suo ruolo storico sugli itinerari di pellegrinaggio verso Roma.",
    "imageAlt": "Collegiata di San Fiorenzo a Fiorenzuola d’Arda",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_IT",
    "title": "Fiorenzuola d’Arda – San Fiorenzo en de Via Francigena | Europe Explorer",
    "description": "Ontdek Fiorenzuola d’Arda, de collegiale kerk San Fiorenzo, de historische binnenstad en het pelgrimserfgoed van de Via Francigena.",
    "kicker": "FIORENZUOLA D’ARDA · EMILIA-ROMAGNA",
    "lead": "Fiorenzuola d’Arda groeide in de Arda-vallei langs historische routes tussen de steden van Emilia en heeft een middeleeuwse kern en een lange pelgrimstraditie behouden.",
    "support": "Vind op de kaart de collegiale kerk San Fiorenzo, historische straten en plekken die met de Via Francigena verbonden zijn.",
    "cta": "Ontdek Fiorenzuola d’Arda op de kaart",
    "storyTitle": "San Fiorenzo en een stad op de weg naar Rome",
    "story": "Fiorenzuola d’Arda ligt op de vlakte tussen Piacenza en Parma, in een landschap dat eeuwenlang werd doorkruist door handels- en pelgrimsroutes. Het historische centrum draait om de collegiale kerk San Fiorenzo, waarvan de oorsprong teruggaat tot de middeleeuwen en die de lange religieuze en stedelijke geschiedenis weerspiegelt. Fiorenzuola is verbonden met de Via Francigena, de grote pelgrimsroute die vanuit Canterbury door Europa naar Rome loopt. Reizigers brachten niet alleen religieuze tradities mee, maar ook handel, contacten en culturele uitwisseling. De stad biedt daardoor een ander ritme dan de grote toeristische centra: een compacte stedelijke omgeving, rustige pleinen, kerkelijke architectuur en het dagelijkse leven van Emilia. Een wandeling onthult middeleeuwse historische lagen en de rol van de stad op routes die Noord-Italië met Rome verbonden.",
    "factLabel": "Wist je dat?",
    "fact": "San Fiorenzo herinnert aan Fiorenzuola’s middeleeuwse wortels en haar historische plek op pelgrimsroutes naar Rome.",
    "imageAlt": "Collegiale kerk San Fiorenzo in Fiorenzuola d’Arda",
    "back": "Terug naar Europe Explorer"
  }
}
const SUPPORTED=Object.keys(T)
function mapUrl(lang){const p=new URLSearchParams({view:'map',country:'IT',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return '/?'+p.toString()}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():null;if(!lang)return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}});const t=T[lang],cityName=({cs:'Fiorenzuola d’Arda',de:'Fiorenzuola d’Arda',en:'Fiorenzuola d’Arda',es:'Fiorenzuola d’Arda',fr:'Fiorenzuola d’Arda',it:'Fiorenzuola d’Arda',nl:'Fiorenzuola d’Arda'})[lang],canonical=SITE+'/'+lang+SLUG,alternates=SUPPORTED.map(c=>'<link rel="alternate" hreflang="'+c+'" href="'+SITE+'/'+c+SLUG+'">').join('\n'),languageLinks=SUPPORTED.map(c=>'<a href="/'+c+SLUG+'" hreflang="'+c+'" lang="'+c+'"'+(c===lang?' aria-current="page" class="active"':'')+'>'+c.toUpperCase()+'</a>').join('');const jsonLd=[{'@context':'https://schema.org','@type':'City',name:cityName,containedInPlace:{'@type':'AdministrativeArea',name:'Province of Piacenza, Emilia-Romagna'},description:t.description,url:canonical},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/italy'},{'@type':'ListItem',position:2,name:cityName,item:canonical}]}];const relatedHtml=await destinationDiscoveryHtml(lang,ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.cta span{font-size:19px}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero"><div class="crumb"><div class="eyebrow"><a href="/${lang}/places/italy">${escapeHtml(COUNTRY[lang])}</a><span>·</span><span aria-current="page">${escapeHtml(cityName)}</span></div></div><div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(cityName)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="852" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>${relatedHtml}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
