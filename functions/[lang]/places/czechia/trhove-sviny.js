import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/trhove-sviny'
const NAME = 'Trhové Sviny'
const DESTINATION = { lat: '48.84185', lon: '14.63912', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Trhov%C3%A9_Sviny_-_v%C3%BDchodn%C3%AD_konec_Komensk%C3%A9ho_ulice%2C_v_pozad%C3%AD_kostel_Nanebevzet%C3%AD_Panny_Marie_%28stav_prosinec_2024%29.jpg?width=1280',
  filePage: 'https://commons.wikimedia.org/wiki/File:Trhov%C3%A9_Sviny_-_v%C3%BDchodn%C3%AD_konec_Komensk%C3%A9ho_ulice%2C_v_pozad%C3%AD_kostel_Nanebevzet%C3%AD_Panny_Marie_%28stav_prosinec_2024%29.jpg',
  author: 'MartinVeselka / Wikimedia Commons',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const COUNTRY = { cs:'Česká republika', de:'Tschechien', en:'Czechia', es:'Chequia', fr:'Tchéquie', it:'Cechia', nl:'Tsjechië' }
const REGION = { cs:'Jižní Čechy', de:'Südböhmen', en:'South Bohemia', es:'Bohemia del Sur', fr:'Bohême du Sud', it:'Boemia meridionale', nl:'Zuid-Bohemen' }
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Trhové Sviny – město trhů a poutní barokní architektury | Europe Explorer",
    "description": "Objevte Trhové Sviny: historické Žižkovo náměstí, gotický kostel Nanebevzetí Panny Marie a poutní kostel Nejsvětější Trojice.",
    "kicker": "Město, kde se po staletí potkávali obchodníci",
    "lead": "Trhové Sviny vyrostly na staré obchodní cestě mezi Vitorazskem a Čechami. Jejich svažité náměstí s podloubím, historickou radnicí a kamennou kašnou vypráví příběh jihočeského města, které proslavily trhy i poutní místa v okolní krajině.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické náměstí, kostely i další zajímavá místa v okolí.",
    "cta": "Prozkoumat Trhové Sviny na mapě",
    "storyTitle": "Trhy, stará cesta a tajemství čísla tři",
    "story": "Trhové Sviny se utvářely od poloviny 13. století na cestě, která spojovala Vitorazsko s Čechami. Poloha u soutoku Svinenského a Farského potoka z nich postupně učinila obchodní středisko jižních Čech. Jméno města připomíná trhy, jejichž význam potvrdil roku 1481 král Vladislav Jagellonský udělením tržního práva. Obchodovalo se také se solí: Karel IV. povolil roku 1378 dovoz jednoho vozu týdně z Freistadtu, později Jiří z Poděbrad výsadu rozšířil. Dnešní Žižkovo náměstí je nezvyklé svým sklonem. Na jižní straně stojí radnice s bohatě zdobeným štítem a domy s podloubím, severní část převyšuje kamenná šestiúhelníková kašna z roku 1864. Nad náměstím se zvedá gotický kostel Nanebevzetí Panny Marie s pozdně gotickou Madonou z roku 1520.",
    "factLabel": "Věděli jste?",
    "fact": "Tržní právo z roku 1481 dalo městu přívlastek „Trhové“ a připomíná jeho někdejší významné trhy.",
    "imageAlt": "Gotický kostel Nanebevzetí Panny Marie v Trhových Svinech",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Trhové Sviny – Marktstadt mit Arkaden und barocker Wallfahrtskirche | Europe Explorer",
    "description": "Entdecken Sie Trhové Sviny in Südböhmen: den historischen Marktplatz, die gotische Marienkirche und die Wallfahrtskirche zur Heiligen Dreifaltigkeit.",
    "kicker": "Eine Stadt, in der sich seit Jahrhunderten Händler begegnen",
    "lead": "Trhové Sviny entstand an einer alten Handelsstraße zwischen dem Gebiet von Vitoraz und Böhmen. Der abschüssige Marktplatz mit Arkaden, historischem Rathaus und Steinbrunnen erzählt von einer südböhmischen Marktstadt und ihren Wallfahrtsorten.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte den historischen Marktplatz, Kirchen und weitere Orte der Umgebung.",
    "cta": "Trhové Sviny auf der Karte entdecken",
    "storyTitle": "Märkte, Handelswege und das Geheimnis der Drei",
    "story": "Trhové Sviny entwickelte sich seit der Mitte des 13. Jahrhunderts an einer Straße, die das Gebiet von Vitoraz mit Böhmen verband. Die Lage am Zusammenfluss des Svinenský- und des Farský-Bachs machte den Ort allmählich zu einem Handelszentrum Südböhmens. Der Stadtname erinnert an die Märkte, deren Bedeutung König Vladislav Jagiellonský 1481 mit der Verleihung des Marktrechts bestätigte. Auch Salz wurde gehandelt: Karl IV. erlaubte 1378 die Einfuhr eines Salzfuhrwerks pro Woche aus Freistadt; später erweiterte Georg von Podiebrad dieses Privileg. Der heutige Žižka-Platz fällt durch seine Hanglage auf. An der tiefer gelegenen Südseite stehen das reich verzierte Rathaus und Bürgerhäuser mit Arkaden; nahe der Mitte befindet sich ein sechseckiger Steinbrunnen von 1864.",
    "factLabel": "Schon gewusst?",
    "fact": "Das Marktrecht von 1481 prägte den Namenszusatz „Trhové“ – auf die Märkte der Stadt geht also ihr heutiger Name zurück.",
    "imageAlt": "Gotische Marienkirche in Trhové Sviny",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Trhové Sviny – a market town of arcades and Baroque pilgrimage heritage | Europe Explorer",
    "description": "Explore Trhové Sviny in South Bohemia: its sloping historic square, arcaded houses, Gothic Church of the Assumption and Holy Trinity pilgrimage church.",
    "kicker": "A town shaped by centuries of trade",
    "lead": "Trhové Sviny grew along an old trade route between the Vitoraz region and Bohemia. Its sloping square, arcaded houses, historic town hall and stone fountain reveal the story of a South Bohemian market town with a remarkable sacred heritage.",
    "support": "Explore the historic square, churches and other nearby places on the Europe Explorer map.",
    "cta": "Explore Trhové Sviny on the map",
    "storyTitle": "Markets, an old trade road and the symbolism of three",
    "story": "Trhové Sviny took shape from the mid-thirteenth century on a route linking the Vitoraz region with Bohemia. Its position where the Svinenský and Farský streams meet gradually made it a trading centre for southern Bohemia. The town’s name recalls its markets: in 1481 King Vladislaus II granted market rights, giving the settlement the distinguishing name Trhové, meaning market. Salt was another important commodity. In 1378, Charles IV allowed the town to import one wagon of salt each week from Freistadt; George of Poděbrady later extended the privilege. Today, Žižkovo Square is striking for its slope. Arcaded burgher houses and the richly decorated town hall line its lower southern side, while a hexagonal stone fountain dating from 1864 stands near the centre.",
    "factLabel": "Did you know?",
    "fact": "The word Trhové, meaning “market”, was added to the town’s name after it received market rights in 1481.",
    "imageAlt": "Gothic Church of the Assumption in Trhové Sviny",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Trhové Sviny – ciudad de mercados y patrimonio barroco | Europe Explorer",
    "description": "Descubre Trhové Sviny, en Bohemia del Sur: su plaza histórica, la iglesia gótica de la Asunción y el santuario barroco de la Santísima Trinidad.",
    "kicker": "Una ciudad marcada por siglos de comercio",
    "lead": "Trhové Sviny nació junto a una antigua ruta comercial entre la región de Vitoraz y Bohemia. Su plaza inclinada, las casas porticadas, el ayuntamiento histórico y la fuente de piedra cuentan la historia de una ciudad mercantil del sur de Bohemia.",
    "support": "Explora en el mapa de Europe Explorer la plaza histórica, las iglesias y otros lugares cercanos.",
    "cta": "Explorar Trhové Sviny en el mapa",
    "storyTitle": "Mercados, caminos comerciales y el simbolismo del tres",
    "story": "Trhové Sviny tomó forma desde mediados del siglo XIII junto a una ruta que unía la región de Vitoraz con Bohemia. Su ubicación en la confluencia de los arroyos Svinenský y Farský la convirtió poco a poco en un centro comercial del sur de Bohemia. El nombre recuerda sus mercados: en 1481 el rey Vladislao Jagellón concedió el derecho a celebrarlos y añadió el calificativo Trhové, relacionado con el mercado. La sal también tuvo importancia. En 1378, Carlos IV permitió importar cada semana un carro de sal desde Freistadt; más tarde, Jorge de Poděbrady amplió el privilegio. Hoy, la plaza Žižkovo destaca por su pendiente. El conjunto conserva la memoria de una ciudad cuyo comercio conectaba regiones vecinas.",
    "factLabel": "¿Sabías que…?",
    "fact": "El añadido Trhové, relacionado con los mercados, se incorporó al nombre después de que la localidad obtuviera ese derecho en 1481.",
    "imageAlt": "Iglesia gótica de la Asunción en Trhové Sviny",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Trhové Sviny – ville de marchés et de patrimoine baroque | Europe Explorer",
    "description": "Découvrez Trhové Sviny en Bohême du Sud : sa place historique, son église gothique de l’Assomption et le sanctuaire baroque de la Sainte-Trinité.",
    "kicker": "Une ville façonnée par des siècles de commerce",
    "lead": "Trhové Sviny s’est développée sur une ancienne route commerciale entre la région de Vitoraz et la Bohême. Sa place en pente, ses maisons à arcades, son hôtel de ville historique et sa fontaine racontent l’histoire d’une ville marchande du sud de la Bohême.",
    "support": "Explorez sur la carte Europe Explorer la place historique, les églises et les lieux des environs.",
    "cta": "Explorer Trhové Sviny sur la carte",
    "storyTitle": "Marchés, routes anciennes et symbolique du trois",
    "story": "Trhové Sviny prit forme à partir du milieu du XIIIe siècle sur une route reliant la région de Vitoraz à la Bohême. Sa situation au confluent des ruisseaux Svinenský et Farský en fit peu à peu un centre commercial du sud de la Bohême. Son nom rappelle ses marchés : en 1481, le roi Vladislav Jagellon accorda le droit de tenir des marchés et le qualificatif Trhové, lié au commerce, distingua la localité. Le sel comptait également parmi les marchandises importantes. En 1378, Charles IV autorisa l’importation hebdomadaire d’un chariot de sel depuis Freistadt ; Georges de Poděbrady élargit ensuite ce privilège. Aujourd’hui, la place Žižkovo étonne par sa pente. L’ensemble témoigne encore d’une ville dont le commerce reliait plusieurs régions voisines.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le qualificatif Trhové, lié aux marchés, a été ajouté au nom après l’octroi du droit de marché en 1481.",
    "imageAlt": "Église gothique de l’Assomption à Trhové Sviny",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Trhové Sviny – città di mercati e patrimonio barocco | Europe Explorer",
    "description": "Scopri Trhové Sviny, nella Boemia meridionale: la piazza storica, la chiesa gotica dell’Assunzione e il santuario barocco della Santissima Trinità.",
    "kicker": "Una città plasmata da secoli di commercio",
    "lead": "Trhové Sviny nacque lungo un’antica via commerciale tra la regione di Vitoraz e la Boemia. La piazza in pendenza, le case porticate, il municipio storico e la fontana in pietra raccontano la storia di una città mercantile della Boemia meridionale.",
    "support": "Esplora sulla mappa Europe Explorer la piazza storica, le chiese e altri luoghi vicini.",
    "cta": "Esplora Trhové Sviny sulla mappa",
    "storyTitle": "Mercati, antiche vie commerciali e il simbolismo del tre",
    "story": "Trhové Sviny si sviluppò dalla metà del XIII secolo lungo una strada che collegava la regione di Vitoraz alla Boemia. La posizione alla confluenza dei torrenti Svinenský e Farský la trasformò gradualmente in un centro commerciale della Boemia meridionale. Il nome ricorda i suoi mercati: nel 1481 il re Vladislao Jagellone concesse il diritto di organizzarli e il termine Trhové, legato al mercato, entrò nel nome della città. Anche il sale era una merce importante. Nel 1378 Carlo IV autorizzò l’importazione settimanale di un carro di sale da Freistadt; in seguito Giorgio di Poděbrady ampliò il privilegio. Oggi la piazza Žižkovo colpisce per la sua pendenza. L’insieme conserva la memoria di una città i cui commerci collegavano regioni vicine.",
    "factLabel": "Lo sapevi?",
    "fact": "Il termine Trhové, legato ai mercati, fu aggiunto al nome dopo la concessione del diritto di mercato nel 1481.",
    "imageAlt": "Chiesa gotica dell’Assunzione a Trhové Sviny",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Trhové Sviny – marktstad met arcaden en barok erfgoed | Europe Explorer",
    "description": "Ontdek Trhové Sviny in Zuid-Bohemen: het historische plein, de gotische Maria-Hemelvaartkerk en de barokke bedevaartskerk van de Heilige Drie-eenheid.",
    "kicker": "Een stad gevormd door eeuwen handel",
    "lead": "Trhové Sviny ontstond aan een oude handelsroute tussen de streek Vitoraz en Bohemen. Het hellende plein met arcaden, het historische stadhuis en de stenen fontein vertellen het verhaal van een Zuid-Boheemse marktstad met bijzondere religieuze monumenten.",
    "support": "Ontdek op de Europe Explorer-kaart het historische plein, de kerken en andere plekken in de omgeving.",
    "cta": "Ontdek Trhové Sviny op de kaart",
    "storyTitle": "Markten, oude handelswegen en de symboliek van drie",
    "story": "Trhové Sviny ontwikkelde zich vanaf het midden van de dertiende eeuw aan een route die de streek Vitoraz met Bohemen verbond. De ligging bij de samenvloeiing van de beken Svinenský en Farský maakte de plaats geleidelijk tot een handelscentrum van Zuid-Bohemen. De naam verwijst naar de markten: in 1481 verleende koning Vladislav Jagiellon marktrecht en kreeg de plaats de toevoeging Trhové, die naar handel en markten verwijst. Ook zout was een belangrijk handelsgoed. In 1378 stond Karel IV toe dat wekelijks één wagen zout uit Freistadt werd ingevoerd; later breidde George van Poděbrady dit privilege uit. Het huidige Žižkovo-plein valt op door zijn helling. Het geheel herinnert aan een stad waarvan de handel verschillende regio’s met elkaar verbond.",
    "factLabel": "Wist je dat?",
    "fact": "De toevoeging Trhové, die naar markten verwijst, kwam na de toekenning van marktrecht in 1481 in de plaatsnaam terecht.",
    "imageAlt": "Gotische Maria-Hemelvaartkerk in Trhové Sviny",
    "back": "Terug naar Europe Explorer"
  }
}
function esc(s=''){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function mapUrl(lang){const p=new URLSearchParams({view:'map',country:'CZ',lat:DESTINATION.lat,lon:DESTINATION.lon,zoom:DESTINATION.zoom,lang});return '/?'+p.toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang], canonical=SITE+'/'+lang+SLUG
 const region=regionRegistry.regions.find(x=>x.id==='cz-south-bohemia')
 const regionUrl=SITE+'/'+lang+(region?.route||'/places/czechia/south-bohemia')
 const alternates=SUPPORTED.map(x=>'<link rel="alternate" hreflang="'+x+'" href="'+SITE+'/'+x+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(x=>'<a href="/'+x+SLUG+'" hreflang="'+x+'" lang="'+x+'"'+(x===lang?' aria-current="page" class="active"':'')+'>'+x.toUpperCase()+'</a>').join('')
 const jsonLd=[
  {'@context':'https://schema.org','@type':'City',name:NAME,alternateName:['Trhové Sviny','Trhové Sviny','Trhové Sviny'],description:t.description,url:canonical,image:PHOTO.src,geo:{'@type':'GeoCoordinates',latitude:Number(DESTINATION.lat),longitude:Number(DESTINATION.lon)}},
  {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[
   {'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/czechia'},
   {'@type':'ListItem',position:2,name:REGION[lang],item:regionUrl},
   {'@type':'ListItem',position:3,name:NAME,item:canonical}
  ]}
 ]
 const discovery=await destinationDiscoveryHtml(lang,'cz-trhove-sviny')
 const html=[
 '<!doctype html>','<html lang="'+lang+'">','<head>',
 '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
 '<title>'+esc(t.title)+'</title><meta name="description" content="'+esc(t.description)+'">',
 '<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'+alternates,
 '<meta name="robots" content="index,follow,max-image-preview:large">',
 '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:secure_url" content="'+PHOTO.src+'"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="'+esc(t.imageAlt)+'">',
 '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+PHOTO.src+'"><meta name="twitter:image:alt" content="'+esc(t.imageAlt)+'">',
 '<script type="application/ld+json">'+JSON.stringify(jsonLd).replace(/</g,'\\u003c')+'</script>',
 '<style>',
 '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
 ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
 '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
 '.hero{padding:48px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
 '</style>','</head>','<body><div class="shell">',
 '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER / DISCOVER</span></a><nav class="languages" aria-label="Language">'+languageLinks+'</nav></header>',
 '<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/czechia">'+esc(COUNTRY[lang])+'</a><span aria-hidden="true">›</span><a href="/'+lang+'/places/czechia/south-bohemia">'+esc(REGION[lang])+'</a><span aria-hidden="true">›</span><span aria-current="page">'+NAME+'</span></nav>',
 '<div class="hero-grid"><div class="copy"><div class="kicker">'+esc(t.kicker)+'</div><h1>'+NAME+'</h1><p class="lead">'+esc(t.lead)+'</p><p class="map-support">'+esc(t.support)+'</p><a class="cta" href="'+mapUrl(lang)+'">'+esc(t.cta)+' <span aria-hidden="true">↗</span></a></div>',
 '<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="1280" alt="'+esc(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></section>',
 '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+esc(t.storyTitle)+'</h2><p>'+esc(t.story)+'</p><div class="fact"><strong>'+esc(t.factLabel)+'</strong> '+esc(t.fact)+'</div></article></section>',
 discovery,'</main>','<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/czechia">'+esc(t.back)+' ↗</a></footer>','</div></body></html>'
 ].join('\n')
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
