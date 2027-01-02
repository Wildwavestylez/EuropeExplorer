import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/ales'
const DESTINATION_ID='fr-ales'
const CENTER={lat:'44.125405',lon:'4.074182',zoom:'16'}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Fort_vauban_ales.JPG?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Fort_vauban_ales.JPG","author":"Vpe","license":"Public domain","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/","width":3264,"height":2448}
const REGION_PATH='/places/france/occitanie'
const COUNTRY_PATH='/places/france'
const ALIASES=["Alès","Ales","Alès, Gard","Alès, Occitanie","Alès, France","Fort Vauban"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Occitanie",
    "country": "Francie",
    "title": "Alès – pevnost Vauban v krajině Cévennes | Europe Explorer",
    "description": "Poznejte Alès: pevnost Vauban, katedrálu Saint-Jean-Baptiste a vyhlídku Hermitage.",
    "kicker": "Město na prahu Cévennes",
    "lead": "Alès spojuje příběh pevnosti z dob náboženských konfliktů s krajinou řeky Gardon a zelenými svahy Cévennes.",
    "support": "Mapa vás zavede k Fort Vauban, katedrále Saint-Jean-Baptiste i ke kapli Hermitage.",
    "cta": "Prozkoumat Alès na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Fort Vauban byl postaven v letech 1687–1688 a jako věznice sloužil až do roku 1990.",
    "storyTitle": "Pevnost, víra a brána do Cévennes",
    "imageAlt": "Kamenné hradby pevnosti Fort Vauban v Alès",
    "story": "Alès leží na řece Gardon mezi nížinami Gardu a podhůřím Cévennes. Jeho poloha na cestách mezi Středomořím a Centrálním masivem přinesla obchodu význam, ale také jej vtáhla do náboženských konfliktů jižní Francie. Nejvýraznější stavbou je Fort Vauban, citadela postavená v letech 1687–1688 po odvolání Ediktu nantského. Hradby, bastiony a dělové střílny měly kontrolovat město i protestantské obyvatelstvo. Po revoluci sloužila pevnost jako vězení až do roku 1990. V centru stojí katedrála Saint-Jean-Baptiste, navazující na karolinskou svatyni a starší gallo-římské kultovní místo. Nad městem se zvedá kaple Hermitage s vyhlídkou na střechy Alès a zelené svahy Cévennes. Město propojuje historii pevnosti, víry a průmyslové krajiny, která se znovu obrací ke svému okolí.",
    "back": "Zpět do Occitanie"
  },
  "de": {
    "locale": "de_DE",
    "region": "Occitanie",
    "country": "Frankreich",
    "title": "Alès – das Vauban-Fort am Rand der Cévennen | Europe Explorer",
    "description": "Entdecken Sie Alès mit dem Fort Vauban, der Kathedrale Saint-Jean-Baptiste und dem Hermitage-Blick.",
    "kicker": "Eine Stadt am Tor zu den Cévennen",
    "lead": "Alès verbindet die Geschichte einer Festung aus Zeiten religiöser Konflikte mit dem Tal des Gardon und den grünen Hängen der Cévennen.",
    "support": "Die Karte führt zum Fort Vauban, zur Kathedrale Saint-Jean-Baptiste und zur Kapelle Hermitage.",
    "cta": "Alès auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Das Fort Vauban entstand 1687–1688 und diente bis 1990 als Gefängnis.",
    "storyTitle": "Festung, Glaube und das Tor zu den Cévennen",
    "imageAlt": "Die steinernen Mauern des Fort Vauban in Alès",
    "story": "Alès liegt am Gardon am Übergang von der Ebene des Gard zu den Cévennes. Die Lage zwischen Mittelmeer und Zentralmassiv brachte Handel und religiöse Konflikte. Das markanteste Bauwerk ist das Fort Vauban, eine Zitadelle von 1687–1688 nach dem Widerruf des Edikts von Nantes. Mauern, Bastionen und Geschützscharten sollten die Stadt und ihre protestantische Bevölkerung kontrollieren. Nach der Revolution diente die Anlage bis 1990 als Gefängnis. Im Zentrum steht die Kathedrale Saint-Jean-Baptiste. Sie geht auf eine karolingische Kirche zurück, die an einem gallorömischen Kultort stand. Oberhalb liegt die Kapelle Hermitage; ihr Aussichtspunkt blickt über Alès und die grünen Hänge der Cévennen. So erzählt die Stadt von Festung, Glauben und einer Industrielandschaft im Wandel.",
    "back": "Zurück nach Occitanie"
  },
  "en": {
    "locale": "en_US",
    "region": "Occitanie",
    "country": "France",
    "title": "Alès – Fort Vauban at the gateway to the Cévennes | Europe Explorer",
    "description": "Discover Alès through Fort Vauban, Saint-Jean-Baptiste Cathedral and the Hermitage viewpoint.",
    "kicker": "A town at the edge of the Cévennes",
    "lead": "Alès brings together a fortress shaped by religious conflict, the Gardon valley and the green slopes of the Cévennes.",
    "support": "The map guides you to Fort Vauban, Saint-Jean-Baptiste Cathedral and the Hermitage chapel.",
    "cta": "Explore Alès on the map",
    "factLabel": "Did you know?",
    "fact": "Fort Vauban was built in 1687–1688 and remained a prison until 1990.",
    "storyTitle": "Fortress, faith and the gateway to the Cévennes",
    "imageAlt": "Stone ramparts of Fort Vauban in Alès",
    "story": "Alès stands on the Gardon, where the lowlands of Gard meet the Cévennes foothills. Its position between the Mediterranean and the Massif Central shaped trade and exposed the town to religious conflict in southern France. Its landmark is Fort Vauban, a citadel built in 1687–1688 after the revocation of the Edict of Nantes. Its walls, bastions and gun ports watched over the town and its Protestant population. After the Revolution, the fort served as a prison until 1990. In the historic centre, Saint-Jean-Baptiste Cathedral stands on a Carolingian church, itself built over a Gallo-Roman place of worship. Above the town, the Hermitage chapel looks across Alès to the green slopes of the Cévennes. The city brings together fortification, faith and industrial heritage.",
    "back": "Back to Occitanie"
  },
  "es": {
    "locale": "es_ES",
    "region": "Occitanie",
    "country": "Francia",
    "title": "Alès – el fuerte Vauban a las puertas de las Cévennes | Europe Explorer",
    "description": "Descubre Alès: el fuerte Vauban, la catedral de Saint-Jean-Baptiste y el mirador del Hermitage.",
    "kicker": "Una ciudad junto a las Cévennes",
    "lead": "Alès reúne la historia de una fortaleza marcada por conflictos religiosos, el valle del Gardon y las laderas verdes de las Cévennes.",
    "support": "El mapa te guía al Fort Vauban, la catedral de Saint-Jean-Baptiste y la capilla del Hermitage.",
    "cta": "Explorar Alès en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "El Fort Vauban se construyó entre 1687 y 1688 y fue prisión hasta 1990.",
    "storyTitle": "Fortaleza, fe y puerta de las Cévennes",
    "imageAlt": "Murallas de piedra del Fort Vauban en Alès",
    "story": "Alès se encuentra junto al Gardon, donde las tierras bajas del Gard dan paso a las Cévennes. Su posición entre el Mediterráneo y el Macizo Central impulsó el comercio y acercó la ciudad a los conflictos religiosos del sur de Francia. Su edificio más característico es el Fort Vauban, una ciudadela construida entre 1687 y 1688 tras la revocación del Edicto de Nantes. Sus murallas, bastiones y troneras vigilaban la ciudad y a la población protestante. Tras la Revolución, el fuerte fue prisión hasta 1990. En el centro se alza la catedral de Saint-Jean-Baptiste, sobre una iglesia carolingia que ocupó un antiguo lugar de culto galorromano. La capilla del Hermitage ofrece vistas de Alès y las laderas verdes de las Cévennes. Así se unen fortaleza, memoria religiosa y pasado industrial.",
    "back": "Volver a Occitanie"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Occitanie",
    "country": "France",
    "title": "Alès – le fort Vauban aux portes des Cévennes | Europe Explorer",
    "description": "Découvrez Alès : le fort Vauban, la cathédrale Saint-Jean-Baptiste et le belvédère de l’Hermitage.",
    "kicker": "Une ville au seuil des Cévennes",
    "lead": "Alès relie l’histoire d’une citadelle née des conflits religieux, la vallée du Gardon et les versants verts des Cévennes.",
    "support": "La carte mène au fort Vauban, à la cathédrale Saint-Jean-Baptiste et à la chapelle de l’Hermitage.",
    "cta": "Explorer Alès sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le fort Vauban fut construit en 1687–1688 et servit de prison jusqu’en 1990.",
    "storyTitle": "Forteresse, foi et porte des Cévennes",
    "imageAlt": "Les remparts de pierre du fort Vauban à Alès",
    "story": "Alès se trouve sur le Gardon, entre la plaine du Gard et les Cévennes. Sa position entre Méditerranée et Massif central a favorisé les échanges, mais aussi les conflits religieux du sud de la France. Son monument majeur est le fort Vauban, citadelle construite en 1687–1688 après la révocation de l’édit de Nantes. Remparts, bastions et embrasures de canon devaient surveiller la ville et sa population protestante. Après la Révolution, le fort devient une prison jusqu’en 1990. Dans le centre, la cathédrale Saint-Jean-Baptiste s’élève sur une église carolingienne, elle-même installée sur un lieu de culte gallo-romain. La chapelle de l’Hermitage offre un panorama sur Alès et les pentes des Cévennes. La ville relie fortification, histoire religieuse et mémoire industrielle.",
    "back": "Retour à Occitanie"
  },
  "it": {
    "locale": "it_IT",
    "region": "Occitanie",
    "country": "Francia",
    "title": "Alès – il forte Vauban alle porte delle Cévennes | Europe Explorer",
    "description": "Scopri Alès: il Fort Vauban, la cattedrale di Saint-Jean-Baptiste e il belvedere dell’Hermitage.",
    "kicker": "Una città ai margini delle Cévennes",
    "lead": "Alès unisce la storia di una fortezza nata dai conflitti religiosi, la valle del Gardon e i pendii verdi delle Cévennes.",
    "support": "La mappa conduce al Fort Vauban, alla cattedrale di Saint-Jean-Baptiste e alla cappella dell’Hermitage.",
    "cta": "Esplora Alès sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Il Fort Vauban fu costruito tra il 1687 e il 1688 e rimase prigione fino al 1990.",
    "storyTitle": "Fortezza, fede e porta delle Cévennes",
    "imageAlt": "Le mura in pietra del Fort Vauban ad Alès",
    "story": "Alès sorge sul Gardon, dove la pianura del Gard incontra le Cévennes. La sua posizione tra Mediterraneo e Massiccio Centrale favorì gli scambi, ma coinvolse la città nei conflitti religiosi del sud della Francia. Il monumento più noto è il Fort Vauban, cittadella costruita tra il 1687 e il 1688 dopo la revoca dell’Editto di Nantes. Mura, bastioni e feritoie sorvegliavano la città e la popolazione protestante. Dopo la Rivoluzione il forte divenne una prigione fino al 1990. Nel centro sorge la cattedrale di Saint-Jean-Baptiste, su una chiesa carolingia costruita sopra un luogo di culto gallo-romano. La cappella dell’Hermitage offre una vista sui tetti di Alès e sulle pendici delle Cévennes. Qui si incontrano memoria militare, religiosa e industriale.",
    "back": "Torna a Occitanie"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Occitanie",
    "country": "Frankrijk",
    "title": "Alès – Fort Vauban aan de poort van de Cévennes | Europe Explorer",
    "description": "Ontdek Alès: Fort Vauban, de kathedraal Saint-Jean-Baptiste en het uitzichtpunt Hermitage.",
    "kicker": "Een stad aan de rand van de Cévennes",
    "lead": "Alès verbindt de geschiedenis van een vesting uit tijden van godsdienststrijd met de Gardonvallei en de groene hellingen van de Cévennes.",
    "support": "De kaart leidt naar Fort Vauban, de kathedraal Saint-Jean-Baptiste en de kapel van Hermitage.",
    "cta": "Ontdek Alès op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "Fort Vauban werd in 1687–1688 gebouwd en bleef tot 1990 een gevangenis.",
    "storyTitle": "Vesting, geloof en toegang tot de Cévennes",
    "imageAlt": "De stenen muren van Fort Vauban in Alès",
    "story": "Alès ligt aan de Gardon, waar het laagland van de Gard overgaat in de Cévennes. De ligging tussen de Middellandse Zee en het Centraal Massief stimuleerde handel, maar bracht de stad ook in aanraking met godsdienstconflicten in Zuid-Frankrijk. Het opvallendste monument is Fort Vauban, een citadel die in 1687–1688 werd gebouwd na de herroeping van het Edict van Nantes. Muren, bastions en schietgaten hielden toezicht op de stad en haar protestantse bevolking. Na de Franse Revolutie werd het fort tot 1990 een gevangenis. In het centrum staat de kathedraal Saint-Jean-Baptiste, gebouwd op een Karolingische kerk boven een Gallo-Romeinse cultusplaats. De kapel Hermitage biedt uitzicht over Alès en de groene hellingen van de Cévennes. Zo komen vestinggeschiedenis, geloof en industrie samen.",
    "back": "Terug naar Occitanie"
  }
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const style="\n@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');\n:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}\n@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}\n@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n"

export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const cityName='Alès';const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'image':PHOTO.src,'containedInPlace':{'@type':'AdministrativeArea','name':t.region+', '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':t.region,'addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}]};const breadcrumb='<div class="crumb"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> › <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> › '+esc(cityName)+'</div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} ↗</a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="license">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story"><article><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section><section>${discovery}</section></main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${REGION_PATH}">${esc(t.back)}</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
