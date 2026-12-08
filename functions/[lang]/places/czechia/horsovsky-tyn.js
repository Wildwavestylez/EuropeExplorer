import {destinationDiscoveryHtml} from '../../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/czechia/horsovsky-tyn'
const CENTER={lat:'49.5294417',lon:'12.9443',zoom:'17'}
const COORDINATES={lat:49.5294417,lon:12.9443}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={
  "src": "https://upload.wikimedia.org/wikipedia/commons/f/f3/Hor%C5%A1ovsk%C3%BD_T%C3%BDn_2012-08-05_Z%C3%A1mek_-_pr%C5%AF%C4%8Del%C3%AD.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Hor%C5%A1ovsk%C3%BD_T%C3%BDn_2012-08-05_Z%C3%A1mek_-_pr%C5%AF%C4%8Del%C3%AD.jpg",
  "author": "Petr Kinšt",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
}
const COUNTRY={cs:'Česko',de:'Tschechien',en:'Czechia',es:'Chequia',fr:'Tchéquie',it:'Cechia',nl:'Tsjechië'}
const REGION={cs:'Západní Čechy',de:'Westböhmen',en:'West Bohemia',es:'Bohemia Occidental',fr:'Bohême occidentale',it:'Boemia occidentale',nl:'West-Bohemen'}
const LANGS={
  "cs": {
    "locale": "cs_CZ",
    "title": "Horšovský Týn – renesanční zámek, biskupský hrad a zámecký park | Europe Explorer",
    "description": "Objevte Horšovský Týn: bývalý biskupský hrad, renesanční zámek s bohatými sgrafity, historické náměstí a rozlehlý zámecký park.",
    "kicker": "Renesanční zámek nad údolím Radbuzy",
    "lead": "Nad historickým jádrem Horšovského Týna se zvedá bývalý biskupský hrad, který po požáru roku 1547 získal podobu mimořádného renesančního zámku. Jeho zdobená průčelí, věže a rozlehlý park tvoří nezaměnitelnou siluetu města.",
    "support": "Prozkoumejte zámek, historické náměstí i další místa v okolí na mapě Europe Exploreru.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Od biskupského hradu k renesančnímu sídlu",
    "factLabel": "Věděli jste?",
    "fact": "Po požáru roku 1547 začala už roku 1550 přestavba hradu na renesanční zámek.",
    "imageAlt": "Renesanční průčelí státního hradu a zámku Horšovský Týn s bohatou sgrafitovou výzdobou",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Horšovský Týn (Bischofteinitz) – Renaissanceschloss und ehemaliger Bischofssitz | Europe Explorer",
    "description": "Entdecken Sie Horšovský Týn mit seiner ehemaligen Bischofsburg, dem Renaissance-Schloss mit Sgraffitofassaden und dem weitläufigen Schlosspark.",
    "kicker": "Ein Renaissanceschloss über dem Tal der Radbuza",
    "lead": "Über der Altstadt von Horšovský Týn erhebt sich eine ehemalige Bischofsburg, die nach dem Brand von 1547 in ein außergewöhnliches Renaissanceschloss umgebaut wurde. Die verzierten Fassaden, Türme und der weitläufige Park prägen das Stadtbild.",
    "support": "Entdecken Sie das Schloss, den historischen Marktplatz und weitere Orte der Umgebung auf der Europe-Explorer-Karte.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Von der Bischofsburg zum Renaissance-Schloss",
    "factLabel": "Wussten Sie schon?",
    "fact": "Nach dem Brand von 1547 begann bereits 1550 der Umbau der Burg zum Renaissanceschloss.",
    "imageAlt": "Renaissancefassade des staatlichen Schlosses Horšovský Týn mit reichem Sgraffitoschmuck",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Horšovský Týn – Renaissance castle and former episcopal seat | Europe Explorer",
    "description": "Explore Horšovský Týn, its former bishops’ castle, richly decorated Renaissance residence, historic square and extensive castle park.",
    "kicker": "A Renaissance castle above the Radbuza valley",
    "lead": "Above the historic centre of Horšovský Týn rises a former bishops’ castle, transformed after a fire in 1547 into a remarkable Renaissance residence. Its decorated façades, towers and extensive park give the town its distinctive profile.",
    "support": "Explore the castle, historic square and other nearby places on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "From an episcopal castle to a Renaissance residence",
    "factLabel": "Did you know?",
    "fact": "After the 1547 fire, the castle’s transformation into a Renaissance residence began in 1550.",
    "imageAlt": "Renaissance façade of Horšovský Týn State Castle with richly decorated sgraffito details",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Horšovský Týn – castillo renacentista y antigua sede episcopal | Europe Explorer",
    "description": "Descubre Horšovský Týn, su antiguo castillo episcopal, la residencia renacentista con esgrafiados, la plaza histórica y el parque del castillo.",
    "kicker": "Un castillo renacentista sobre el valle del Radbuza",
    "lead": "Sobre el centro histórico de Horšovský Týn se alza un antiguo castillo episcopal que, tras el incendio de 1547, se transformó en una notable residencia renacentista. Sus fachadas decoradas, torres y amplio parque definen el perfil de la ciudad.",
    "support": "Explora el castillo, la plaza histórica y otros lugares cercanos en el mapa de Europe Explorer.",
    "cta": "Explorar en el mapa",
    "storyTitle": "De castillo episcopal a residencia renacentista",
    "factLabel": "¿Sabías que…?",
    "fact": "Tras el incendio de 1547, la reconstrucción del castillo como residencia renacentista comenzó en 1550.",
    "imageAlt": "Fachada renacentista del castillo estatal de Horšovský Týn con abundantes esgrafiados",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Horšovský Týn – château Renaissance et ancien siège épiscopal | Europe Explorer",
    "description": "Découvrez Horšovský Týn, son ancien château épiscopal, sa résidence Renaissance ornée de sgraffites et son vaste parc historique.",
    "kicker": "Un château Renaissance au-dessus de la vallée de la Radbuza",
    "lead": "Au-dessus du centre historique de Horšovský Týn se dresse un ancien château épiscopal, transformé après l’incendie de 1547 en remarquable résidence Renaissance. Ses façades décorées, ses tours et son vaste parc dessinent le profil singulier de la ville.",
    "support": "Explorez le château, la place historique et les lieux voisins sur la carte Europe Explorer.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Du château épiscopal à la résidence Renaissance",
    "factLabel": "Le saviez-vous ?",
    "fact": "Après l’incendie de 1547, la transformation du château en résidence Renaissance commença dès 1550.",
    "imageAlt": "Façade Renaissance du château d’État de Horšovský Týn ornée de riches sgraffites",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Horšovský Týn – castello rinascimentale ed ex sede episcopale | Europe Explorer",
    "description": "Scopri Horšovský Týn, l’antico castello vescovile, la residenza rinascimentale decorata a sgraffito e il grande parco storico.",
    "kicker": "Un castello rinascimentale sopra la valle della Radbuza",
    "lead": "Sopra il centro storico di Horšovský Týn sorge un antico castello vescovile, trasformato dopo l’incendio del 1547 in una straordinaria residenza rinascimentale. Le facciate decorate, le torri e il vasto parco caratterizzano il profilo della città.",
    "support": "Esplora il castello, la piazza storica e gli altri luoghi vicini sulla mappa Europe Explorer.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Da castello vescovile a residenza rinascimentale",
    "factLabel": "Lo sapevi?",
    "fact": "Dopo l’incendio del 1547, la trasformazione del castello in residenza rinascimentale iniziò nel 1550.",
    "imageAlt": "Facciata rinascimentale del castello statale di Horšovský Týn con ricche decorazioni a sgraffito",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Horšovský Týn – renaissancekasteel en voormalige bisschopszetel | Europe Explorer",
    "description": "Ontdek Horšovský Týn met de voormalige bisschoppelijke burcht, het renaissancekasteel met sgrafitto-gevels en het uitgestrekte kasteelpark.",
    "kicker": "Een renaissancekasteel boven het dal van de Radbuza",
    "lead": "Boven het historische centrum van Horšovský Týn staat een voormalige bisschoppelijke burcht, die na de brand van 1547 werd verbouwd tot een bijzonder renaissancekasteel. De versierde gevels, torens en het grote park bepalen het karakteristieke stadsbeeld.",
    "support": "Verken het kasteel, het historische plein en andere plekken in de omgeving op de Europe Explorer-kaart.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Van bisschoppelijke burcht tot renaissancekasteel",
    "factLabel": "Wist je dat?",
    "fact": "Na de brand van 1547 begon in 1550 de verbouwing van de burcht tot renaissancekasteel.",
    "imageAlt": "Renaissancegevel van het staatskasteel Horšovský Týn met rijk sgrafittowerk",
    "back": "Terug naar Europe Explorer"
  }
}
const STORIES={
  "cs": "Horšovský Týn leží na staré obchodní cestě z Prahy do Řezna, v údolí Radbuzy. Ve 12. století sídlila biskupská správa v nedalekém Horšově; kolem poloviny 13. století přenesl biskup Jan III. z Dražic své sídlo na skalnatý ostroh nad Týnem a založil zde raně gotický hrad. Město získalo písemná privilegia roku 1406 a jeho hradby odolaly husitským obléháním. Po požáru roku 1547 nechal Jan mladší Popel z Lobkovicz poškozený hrad přestavět na renesanční zámek. Jeho sgrafitová průčelí, věže a nádvoří dodnes určují podobu města. Od roku 1623 patřilo panství Trauttmansdorffům, až do převzetí státem v roce 1945. Historické jádro je městskou památkovou rezervací od roku 1953. Zámecký areál s téměř čtyřicetihektarovým parkem byl roku 1996 prohlášen národní kulturní památkou.",
  "de": "Horšovský Týn liegt an der alten Handelsstraße von Prag nach Regensburg im Tal der Radbuza. Im 12. Jahrhundert befand sich der bischöfliche Verwaltungssitz im nahen Horšov; um die Mitte des 13. Jahrhunderts verlegte Bischof Jan III. von Dražice seinen Sitz auf einen Felsvorsprung über Týn und ließ dort eine frühgotische Burg errichten. Nach einem verheerenden Brand 1547 ließ Jan der Jüngere Popel von Lobkowicz die Burg zu einem Renaissance-Schloss umbauen. Seine Sgraffitofassaden, Türme und Höfe prägen das Stadtbild bis heute. Ab 1623 gehörte die Herrschaft den Trauttmansdorff, bis der Staat sie 1945 übernahm. Die Altstadt ist seit 1953 ein städtisches Denkmalschutzgebiet. Zum Schloss gehört ein fast vierzig Hektar großer Park; 1996 wurde der Komplex zum nationalen Kulturdenkmal erklärt.",
  "en": "Horšovský Týn stands on the old trade route from Prague to Regensburg, in the valley of the Radbuza. In the twelfth century, nearby Horšov was an episcopal centre; around the mid-thirteenth century, Bishop Jan III of Dražice moved his seat to a rocky spur above Týn and built an early Gothic castle. After a devastating fire in 1547, Jan the Younger Popel of Lobkowicz rebuilt it as a Renaissance residence. Its sgraffito façades, towers and courtyards still define the town’s character. From 1623 the estate belonged to the Trauttmansdorff family until it passed to the state in 1945. The historic centre has been a protected urban conservation area since 1953. The castle grounds include a park of almost forty hectares, and the complex became a national cultural monument in 1996.",
  "es": "Horšovský Týn se encuentra en la antigua ruta comercial de Praga a Ratisbona, en el valle del río Radbuza. En el siglo XII, la cercana Horšov era sede de la administración episcopal; hacia mediados del XIII, el obispo Jan III de Dražice trasladó su residencia a un promontorio rocoso sobre Týn y construyó un castillo gótico temprano. Tras el incendio de 1547, Jan el Joven Popel de Lobkowicz reconstruyó el castillo como residencia renacentista. Sus fachadas de esgrafiado, torres y patios siguen definiendo la ciudad. Desde 1623 el señorío perteneció a los Trauttmansdorff hasta que pasó al Estado en 1945. El centro histórico es reserva monumental urbana desde 1953. El conjunto incluye un parque de casi cuarenta hectáreas y fue declarado monumento cultural nacional en 1996.",
  "fr": "Horšovský Týn se trouve sur l’ancienne route commerciale de Prague à Ratisbonne, dans la vallée de la Radbuza. Au XIIe siècle, Horšov accueillait l’administration épiscopale ; vers le milieu du XIIIe siècle, l’évêque Jan III de Dražice transféra sa résidence sur un promontoire rocheux dominant Týn et y fit bâtir un château gothique primitif. Après le grand incendie de 1547, Jan le Jeune Popel de Lobkowicz transforma le château en résidence Renaissance. Ses façades ornées de sgraffites marquent encore la ville. Dès 1623, le domaine appartint aux Trauttmansdorff jusqu’à sa prise en charge par l’État en 1945. Le centre ancien est une réserve patrimoniale urbaine depuis 1953. Le domaine comprend un parc de près de quarante hectares ; l’ensemble est monument culturel national depuis 1996.",
  "it": "Horšovský Týn sorge lungo l’antica via commerciale da Praga a Ratisbona, nella valle della Radbuza. Nel XII secolo la vicina Horšov era sede dell’amministrazione episcopale; verso la metà del XIII secolo il vescovo Jan III di Dražice trasferì la propria residenza su uno sperone roccioso sopra Týn e vi fece costruire un castello protogotico. Dopo l’incendio del 1547, Jan il Giovane Popel di Lobkowicz ricostruì il castello come residenza rinascimentale. Le facciate a sgraffito, le torri e i cortili ne definiscono ancora il carattere. Dal 1623 la tenuta appartenne ai Trauttmansdorff, fino al passaggio allo Stato nel 1945. Il centro storico è riserva monumentale urbana dal 1953. Il complesso comprende un parco di quasi quaranta ettari ed è monumento culturale nazionale dal 1996.",
  "nl": "Horšovský Týn ligt aan de oude handelsroute van Praag naar Regensburg, in het dal van de Radbuza. In de twaalfde eeuw was het nabijgelegen Horšov een bisschoppelijk bestuurscentrum; rond het midden van de dertiende eeuw verplaatste bisschop Jan III van Dražice zijn zetel naar een rotsachtige hoogte boven Týn en liet er een vroeggotische burcht bouwen. Na de brand van 1547 liet Jan de Jongere Popel van Lobkowicz de burcht herbouwen als renaissancekasteel. De sgrafitto-gevels, torens en binnenplaatsen bepalen nog altijd het stadsbeeld. Vanaf 1623 was het landgoed in handen van de familie Trauttmansdorff, tot de staat het in 1945 overnam. Het kasteelcomplex omvat een park van bijna veertig hectare en werd in 1996 uitgeroepen tot nationaal cultureel monument."
}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'CZ',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const breadcrumb='<nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/czechia">'+escapeHtml(COUNTRY[lang])+'</a><span aria-hidden="true">›</span><a href="/'+lang+'/places/czechia/west-bohemia">'+escapeHtml(REGION[lang])+'</a><span aria-hidden="true">›</span><span aria-current="page">Horšovský Týn</span></nav>'
 const jsonLd=[
 {'@context':'https://schema.org','@type':'City',name:'Horšovský Týn',containedInPlace:{'@type':'AdministrativeArea',name:'Plzeň Region'},geo:{'@type':'GeoCoordinates',latitude:COORDINATES.lat,longitude:COORDINATES.lon},description:t.description,url:canonical},
 {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[
 {'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/czechia'},
 {'@type':'ListItem',position:2,name:REGION[lang],item:SITE+'/'+lang+'/places/czechia/west-bohemia'},
 {'@type':'ListItem',position:3,name:'Horšovský Týn',item:canonical}
 ]}
 ]
 const discovery=await destinationDiscoveryHtml(lang,'cz-horsovsky-tyn')
 const html=`<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="4350"><meta property="og:image:height" content="2900">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escapeHtml(t.title)}"><meta name="twitter:description" content="${escapeHtml(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(320px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:30px 22px 34px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Horšovský Týn</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4350" height="2900" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(STORIES[lang])}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
