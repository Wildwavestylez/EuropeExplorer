import regionRegistry from "../../../../data/geography/regions.json" assert { type: "json" };
import { destinationDiscoveryHtml } from "../../../_lib/destination-discovery.js";

const SITE = "https://europe-explorer.org";
const SLUG = "/places/slovakia/kosice";
const CENTER = { lat: "48.7209", lon: "21.2577", zoom: "16" };
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/St_Elisabeth_Cathedral_Kosice.jpeg/1280px-St_Elisabeth_Cathedral_Kosice.jpeg",
  "filePage": "https://commons.wikimedia.org/wiki/File:St_Elisabeth_Cathedral_Kosice.jpeg",
  "author": "Ingo Mehling",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
};
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];
const COUNTRY = { cs:"Slovensko",de:"Slowakei",en:"Slovakia",es:"Eslovaquia",fr:"Slovaquie",it:"Slovacchia",nl:"Slowakije" };
const REGION = {
  "cs": "Košický kraj",
  "de": "Region Košice",
  "en": "Košice Region",
  "es": "Región de Košice",
  "fr": "Région de Košice",
  "it": "Regione di Košice",
  "nl": "Regio Košice"
};
const LANGS = {
  "cs": {
    "locale": "cs_SK",
    "title": "Košice – gotické srdce východního Slovenska | Europe Explorer",
    "description": "Poznejte Košice: město s mimořádnou středověkou minulostí, Dómem svaté Alžběty a živou Hlavnou ulicí.",
    "kicker": "Gotické srdce východního Slovenska",
    "lead": "Kolem Hlavné ulice vyrostlo město, jehož středověké bohatství připomíná monumentální Dóm svaté Alžběty, kaple sv. Michala i někdejší královská privilegia.",
    "support": "Košice a jejich okolí můžete prozkoumat na mapě Europe Exploreru; zobrazená místa závisejí na aktuálním mapovém pokrytí.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Od obchodních cest ke gotickému srdci východu",
    "story": "Košice se z osady na obchodních cestách proměnily v jedno z nejvýznamnějších měst středověkého Uherska. První písemná zmínka o Villa Cassa pochází z roku 1230; po příchodu německých kolonistů a udělení městských privilegií se zde rychle rozvíjela řemesla i dálkový obchod. Ve 14. století město získalo postavení svobodného královského města a jeho význam potvrdila listina Ludvíka I. z roku 1369, která mu jako prvnímu městu v Evropě udělila erb na základě královského privilegia. Bohatství tehdejších Košic se otisklo do podoby dlouhého náměstí i do stavby Dómu svaté Alžběty, zahájené kolem roku 1380 a dokončené po více než století. Vedle katedrály dodnes stojí kaple sv. Michala a Urbanova věž. Hlavná ulica tak není jen pěší tepnou města, ale čitelnou kronikou jeho středověkého vzestupu.",
    "factLabel": "Věděli jste?",
    "fact": "Košický Mezinárodní maraton míru se běhá každoročně od roku 1924 a patří k nejstarším maratonům na světě.",
    "imageAlt": "Gotický Dóm svaté Alžběty na Hlavné ulici v Košicích",
    "back": "Zpět na Slovensko"
  },
  "de": {
    "locale": "de_SK",
    "title": "Košice – gotisches Herz der Ostslowakei | Europe Explorer",
    "description": "Entdecken Sie Košice mit seiner mittelalterlichen Geschichte, dem Elisabethdom und der lebendigen Hlavná ulica.",
    "kicker": "Das gotische Herz der Ostslowakei",
    "lead": "Rund um die Hlavná ulica entstand eine Stadt, deren mittelalterlicher Reichtum im monumentalen Elisabethdom, in der Michaeliskapelle und in alten königlichen Privilegien sichtbar wird.",
    "support": "Entdecken Sie Košice und Umgebung auf der Europe-Explorer-Karte; die angezeigten Orte richten sich nach der aktuellen Kartenabdeckung.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Von Handelswegen zum gotischen Herzen des Ostens",
    "story": "Aus einer Siedlung an wichtigen Handelswegen entwickelte sich Košice zu einer bedeutenden Stadt des mittelalterlichen Königreichs Ungarn. Eine Urkunde von 1230 erwähnt erstmals Villa Cassa; nach der Ansiedlung deutscher Kolonisten blühten Handwerk und Fernhandel auf. Im 14. Jahrhundert wurde Košice zur freien königlichen Stadt. 1369 bestätigte König Ludwig I. ihre Stellung mit einer Wappenurkunde – als erste Stadt Europas erhielt Košice ein Wappen aufgrund eines königlichen Privilegs. Der damalige Wohlstand prägte den langen Hauptplatz und den Bau des Elisabethdoms, der um 1380 begann und mehr als ein Jahrhundert dauerte. Neben der Kathedrale blieben die Michaeliskapelle und der Urban-Turm erhalten. Die Hlavná ulica erzählt noch heute vom Aufstieg einer mittelalterlichen Handelsstadt.",
    "factLabel": "Schon gewusst?",
    "fact": "Der Internationale Friedensmarathon von Košice findet seit 1924 jedes Jahr statt und zählt zu den ältesten Marathons der Welt.",
    "imageAlt": "Der gotische Elisabethdom an der Hlavná ulica in Košice",
    "back": "Zurück zur Slowakei"
  },
  "en": {
    "locale": "en_SK",
    "title": "Košice – the Gothic heart of eastern Slovakia | Europe Explorer",
    "description": "Discover Košice, a city of medieval heritage, St Elizabeth’s Cathedral and the lively Hlavná Street.",
    "kicker": "The Gothic heart of eastern Slovakia",
    "lead": "Košice grew around Hlavná Street into a city whose medieval wealth is still visible in the monumental Cathedral of St Elizabeth, the Chapel of St Michael and its royal past.",
    "support": "Explore Košice and its surroundings on the Europe Explorer map; the places shown depend on current map coverage.",
    "cta": "Explore on the map",
    "storyTitle": "From trading routes to the Gothic heart of the east",
    "story": "Košice grew from a settlement on major trading routes into an important town of the medieval Kingdom of Hungary. A document from 1230 records the name Villa Cassa; after German settlers arrived, crafts and long-distance trade flourished. In the 14th century Košice became a free royal town. In 1369, King Louis I confirmed its standing with a coat-of-arms charter. It was the first city in Europe to receive its arms through a royal warrant. The prosperity of that era shaped the main square and the construction of St Elizabeth’s Cathedral, begun around 1380 and completed more than a century later. The nearby Chapel of St Michael and Urban’s Tower complete the historic ensemble. Today, Hlavná Street is a living record of Košice’s medieval rise as a centre of trade and royal privilege.",
    "factLabel": "Did you know?",
    "fact": "Košice has hosted the International Peace Marathon every year since 1924, making it one of the oldest marathons in the world.",
    "imageAlt": "The Gothic Cathedral of St Elizabeth on Hlavná Street in Košice",
    "back": "Back to Slovakia"
  },
  "es": {
    "locale": "es_SK",
    "title": "Košice – corazón gótico del este de Eslovaquia | Europe Explorer",
    "description": "Descubre Košice, su historia medieval, la catedral de Santa Isabel y la animada calle Hlavná.",
    "kicker": "El corazón gótico del este de Eslovaquia",
    "lead": "Alrededor de la calle Hlavná creció una ciudad cuyo esplendor medieval aún se reconoce en la catedral de Santa Isabel, la capilla de San Miguel y sus antiguos privilegios reales.",
    "support": "Explora Košice y sus alrededores en el mapa de Europe Explorer; los lugares visibles dependen de la cobertura cartográfica actual.",
    "cta": "Explorar en el mapa",
    "storyTitle": "De las rutas comerciales al corazón gótico del este",
    "story": "Košice pasó de ser un asentamiento junto a rutas comerciales a convertirse en una ciudad destacada del Reino de Hungría medieval. Un documento de 1230 menciona Villa Cassa; tras la llegada de colonos alemanes prosperaron los oficios y el comercio. En el siglo XIV obtuvo el rango de ciudad real libre. Su posición quedó confirmada en 1369, cuando el rey Luis I le concedió un privilegio heráldico: fue la primera ciudad de Europa en recibir un escudo mediante una carta real. La riqueza de aquella época dio forma a la plaza principal y a la catedral de Santa Isabel, cuya construcción comenzó hacia 1380 y concluyó más de un siglo después. Junto a ella permanecen la capilla de San Miguel y la torre de San Urbano. La calle Hlavná conserva la memoria del auge medieval de Košice.",
    "factLabel": "¿Sabías que…?",
    "fact": "Košice celebra cada año el Maratón Internacional de la Paz desde 1924; es uno de los maratones más antiguos del mundo.",
    "imageAlt": "La catedral gótica de Santa Isabel en la calle Hlavná de Košice",
    "back": "Volver a Eslovaquia"
  },
  "fr": {
    "locale": "fr_SK",
    "title": "Košice – le cœur gothique de l’est de la Slovaquie | Europe Explorer",
    "description": "Découvrez Košice, son héritage médiéval, la cathédrale Sainte-Élisabeth et la rue Hlavná.",
    "kicker": "Le cœur gothique de l’est de la Slovaquie",
    "lead": "Autour de la rue Hlavná s’est développée une ville dont la richesse médiévale se lit encore dans la cathédrale Sainte-Élisabeth, la chapelle Saint-Michel et ses anciens privilèges royaux.",
    "support": "Explorez Košice et ses environs sur la carte Europe Explorer ; les lieux affichés dépendent de la couverture cartographique actuelle.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Des routes commerciales au cœur gothique de l’Est",
    "story": "D’un établissement situé sur d’importantes routes commerciales, Košice devint une ville majeure du royaume médiéval de Hongrie. Un document de 1230 mentionne Villa Cassa ; après l’arrivée de colons allemands, l’artisanat et le commerce se développèrent. Au XIVe siècle, Košice obtint le statut de ville royale libre. En 1369, le roi Louis Ier lui accorda une charte héraldique : elle fut la première ville d’Europe à recevoir ses armoiries par un acte royal. Cette prospérité façonna la place principale et la construction de la cathédrale Sainte-Élisabeth, commencée vers 1380 et achevée plus d’un siècle plus tard. La chapelle Saint-Michel et la tour Saint-Urbain complètent encore cet ensemble. La rue Hlavná garde la mémoire de l’essor médiéval de Košice.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le Marathon international de la Paix de Košice est organisé chaque année depuis 1924 et compte parmi les plus anciens marathons du monde.",
    "imageAlt": "La cathédrale gothique Sainte-Élisabeth dans la rue Hlavná à Košice",
    "back": "Retour en Slovaquie"
  },
  "it": {
    "locale": "it_SK",
    "title": "Košice – il cuore gotico della Slovacchia orientale | Europe Explorer",
    "description": "Scopri Košice, la sua storia medievale, il Duomo di Sant’Elisabetta e la vivace Hlavná ulica.",
    "kicker": "Il cuore gotico della Slovacchia orientale",
    "lead": "Intorno a Hlavná ulica è cresciuta una città il cui passato medievale rivive nel Duomo di Sant’Elisabetta, nella cappella di San Michele e negli antichi privilegi reali.",
    "support": "Esplora Košice e i dintorni sulla mappa di Europe Explorer; i luoghi mostrati dipendono dalla copertura cartografica attuale.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Dalle rotte commerciali al cuore gotico dell’Est",
    "story": "Da insediamento lungo importanti rotte commerciali, Košice divenne una città rilevante del Regno d’Ungheria medievale. Un documento del 1230 cita Villa Cassa; con l’arrivo dei coloni tedeschi si svilupparono artigianato e commerci. Nel XIV secolo ottenne lo status di città libera reale. Nel 1369 re Luigi I le concesse un diploma araldico: Košice fu la prima città d’Europa a ricevere uno stemma con un atto reale. La prosperità di quell’epoca si riflette nella piazza principale e nel Duomo di Sant’Elisabetta, iniziato intorno al 1380 e completato oltre un secolo dopo. Accanto alla cattedrale si conservano la cappella di San Michele e la torre di Sant’Urbano. Hlavná ulica racconta ancora oggi l’ascesa medievale della città.",
    "factLabel": "Lo sapevi?",
    "fact": "La Maratona internazionale della Pace di Košice si svolge ogni anno dal 1924 ed è una delle maratone più antiche del mondo.",
    "imageAlt": "Il gotico Duomo di Sant’Elisabetta su Hlavná ulica a Košice",
    "back": "Torna alla Slovacchia"
  },
  "nl": {
    "locale": "nl_SK",
    "title": "Košice – het gotische hart van Oost-Slowakije | Europe Explorer",
    "description": "Ontdek Košice met zijn middeleeuwse erfgoed, de Sint-Elisabethkathedraal en de levendige Hlavná-straat.",
    "kicker": "Het gotische hart van Oost-Slowakije",
    "lead": "Rond de Hlavná-straat groeide een stad waarvan de middeleeuwse rijkdom nog zichtbaar is in de monumentale Sint-Elisabethkathedraal, de Sint-Michielskapel en oude koninklijke privileges.",
    "support": "Ontdek Košice en omgeving op de kaart van Europe Explorer; de getoonde plaatsen hangen af van de huidige kaartdekking.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Van handelsroutes naar het gotische hart van het oosten",
    "story": "Košice groeide van een nederzetting aan belangrijke handelsroutes uit tot een voorname stad van het middeleeuwse Koninkrijk Hongarije. Een oorkonde uit 1230 vermeldt Villa Cassa voor het eerst; na de komst van Duitse kolonisten bloeiden ambachten en handel op. In de veertiende eeuw werd Košice een vrije koninklijke stad. In 1369 bevestigde koning Lodewijk I haar positie met een heraldische oorkonde. Košice was daarmee de eerste stad in Europa die haar wapenschild bij koninklijk besluit kreeg. De welvaart uit die tijd bepaalde het hoofdplein en de bouw van de Sint-Elisabethkathedraal, die rond 1380 begon en ruim een eeuw duurde. Ook de Sint-Michielskapel en de Urbanustoren zijn bewaard gebleven. De Hlavná-straat vertelt nog altijd het verhaal van de middeleeuwse bloeitijd van Košice.",
    "factLabel": "Wist je dat?",
    "fact": "De Internationale Vredesmarathon van Košice wordt sinds 1924 elk jaar gehouden en behoort tot de oudste marathons ter wereld.",
    "imageAlt": "De gotische Sint-Elisabethkathedraal aan de Hlavná-straat in Košice",
    "back": "Terug naar Slowakije"
  }
};

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" })[char]);
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view:"map",country:"SK",lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang });
  return "/?" + params.toString();
}
export async function onRequestGet({ params }) {
  const lang = String(params?.lang || "en").toLowerCase();
  if (!SUPPORTED.includes(lang)) return new Response("Not found",{status:404,headers:{"content-type":"text/plain; charset=utf-8"}});
  const region = regionRegistry.regions.find(item => item.id === "sk-kosice-region");
  if (!region || region.record_status !== "active" || !["source_implemented","published"].includes(region.publication_status) || !region.route) return new Response("Not found",{status:404});
  const t=LANGS[lang], canonical=SITE+"/"+lang+SLUG, regionUrl=SITE+"/"+lang+region.route;
  const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+"/"+code+SLUG+'">').join("\\n");
  const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join("");
  const breadcrumbItems=[
    {"@type":"ListItem",position:1,name:COUNTRY[lang],item:SITE+"/"+lang+"/places/slovakia"},
    {"@type":"ListItem",position:2,name:REGION[lang],item:regionUrl},
    {"@type":"ListItem",position:3,name:"Košice",item:canonical}
  ];
  const jsonLd=[
    {"@context":"https://schema.org","@type":"City",name:"Košice",alternateName:["Cassovia","Kassa"],description:t.description,url:canonical,geo:{"@type":"GeoCoordinates",latitude:48.7209,longitude:21.2577},image:PHOTO.src},
    {"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:breadcrumbItems}
  ];
  const discovery=await destinationDiscoveryHtml(lang,"sk-kosice");
  const html=`<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,"\\\\u003c")}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-inner{max-width:1320px;margin:0 auto}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb span{color:#9aabb7}
.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(340px,.92fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{min-width:0}.kicker{margin:0 0 17px;color:#e5a45f;font:11px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:700 clamp(46px,6vw,78px)/1.04 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{max-width:720px;color:#c3cdd3;font-size:clamp(16px,1.55vw,19px);line-height:1.75;margin:0}.map-support{max-width:650px;color:#aab8c2;font-size:14px;line-height:1.7;margin:17px 0 0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px}.cta:hover{background:#ffc17d}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}
.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{font-size:clamp(42px,11vw,58px);letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="hero-inner"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/slovakia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}${region.route}">${escapeHtml(REGION[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">Košice</span></nav>
<div class="hero-grid"><div class="copy"><p class="kicker">${escapeHtml(t.kicker)}</p><h1>Košice</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="971" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">${PHOTO.author} / Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/slovakia">${escapeHtml(t.back)} ↗</a></footer></div></body></html>`;
  return new Response(html,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=300, s-maxage=1800","x-content-type-options":"nosniff"}});
}
