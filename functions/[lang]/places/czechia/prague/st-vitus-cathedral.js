import {localLandmarkDiscoveryHtml} from '../../../../_lib/local-cluster-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/czechia/prague/st-vitus-cathedral'
const ID='cz-prague-st-vitus-cathedral'
const CENTER={lat:'50.0906',lon:'14.3997',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY={cs:'Česko',de:'Tschechien',en:'Czechia',es:'Chequia',fr:'Tchéquie',it:'Cechia',nl:'Tsjechië'}
const CITY={cs:'Praha',de:'Prag',en:'Prague',es:'Praga',fr:'Prague',it:'Praga',nl:'Praag'}
const NAME={"cs":"Katedrála sv. Víta, Václava a Vojtěcha","de":"Veitsdom","en":"St. Vitus Cathedral","es":"Catedral de San Vito","fr":"Cathédrale Saint-Guy","it":"Cattedrale di San Vito","nl":"Sint-Vituskathedraal"}
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/West_facade_of_St._Vitus_Cathedral%2C_Prague%2C_Czechia%2C_January_2026.jpg?width=1600',filePage:'https://commons.wikimedia.org/wiki/File:West_facade_of_St._Vitus_Cathedral,_Prague,_Czechia,_January_2026.jpg',author:'Nurken',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
const T={
  "cs": {
    "locale": "cs_CZ",
    "title": "Katedrála sv. Víta – šest století stavby a českých dějin | Europe Explorer",
    "description": "Poznejte katedrálu sv. Víta na Pražském hradě: gotické začátky za Karla IV., svatováclavskou kapli, královskou hrobku i korunovační klenoty.",
    "kicker": "Chrám, jehož stavba spojila šest století českých dějin",
    "lead": "Na Pražském hradě se nad třetím nádvořím zvedá katedrála, jejíž gotická stavba začala za Karla IV. a dokončení se protáhlo až do 20. století. Její silueta patří k obrazu Prahy, uvnitř se však ukrývá mnohem víc než monumentální architektura: svatováclavská kaple, královská hrobka i místo uchování korunovačních klenotů.",
    "support": "Další zajímavosti Pražského hradu a jeho okolí postupně doplňujeme na mapu Europe Exploreru.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Gotický chrám, který rostl po 585 let",
    "story": "Kolem roku 925 stála na tomto místě rotunda, kterou nechal vybudovat kníže Václav pro relikvii svatého Víta. Roku 1060 ji nahradila románská bazilika. Základní kámen dnešní gotické katedrály položil 21. listopadu 1344 Jan Lucemburský za přítomnosti svého syna Karla, pozdějšího císaře Karla IV. Stavbu vedl Matyáš z Arrasu a po něm Petr Parléř, jehož dílna vytvořila svatováclavskou kapli. Práce přerušily husitské války a chrám zůstal po staletí nedokončený. V 19. století se dostavby ujala Jednota pro dostavění chrámu sv. Víta; na novogotické části pracovali Josef Mocker a Kamil Hilbert. Slavnostní vysvěcení se konalo 28. září 1929, 585 let po založení stavby. Katedrála je místem posledního odpočinku svatého Václava i českých panovníků a uchovává české korunovační klenoty.",
    "factLabel": "Věděli jste?",
    "fact": "Katedrála byla slavnostně vysvěcena 28. září 1929 – přesně 585 let po položení základního kamene.",
    "imageAlt": "Západní průčelí katedrály sv. Víta na Pražském hradě",
    "back": "Zpět na Prahu"
  },
  "de": {
    "locale": "de_DE",
    "title": "Veitsdom in Prag – 585 Jahre Baugeschichte | Europe Explorer",
    "description": "Entdecken Sie den Veitsdom auf der Prager Burg: gotische Anfänge unter Karl IV., Wenzelskapelle, Königsgräber und böhmische Kronjuwelen.",
    "kicker": "Ein Dom, dessen Bau sechs Jahrhunderte böhmischer Geschichte verbindet",
    "lead": "Über dem dritten Burghof erhebt sich der Veitsdom, dessen gotischer Bau unter Karl IV. begann und erst im 20. Jahrhundert vollendet wurde. Seine Silhouette prägt Prag; im Inneren erzählen die Wenzelskapelle, die königliche Gruft und die Kronkammer von der geistlichen und staatlichen Geschichte Böhmens.",
    "support": "Weitere Sehenswürdigkeiten der Prager Burg und ihrer Umgebung ergänzen wir nach und nach auf der Europe-Explorer-Karte.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Ein gotischer Dom mit 585 Jahren Baugeschichte",
    "story": "Um 925 stand hier eine Rotunde, die Fürst Wenzel für eine Veit-Reliquie errichten ließ. 1060 wurde sie durch eine romanische Basilika ersetzt. Den Grundstein der heutigen gotischen Kathedrale legte Johann von Luxemburg am 21. November 1344 im Beisein seines Sohnes Karl. Zunächst leitete Matthias von Arras den Bau, danach Peter Parler, dessen Werkstatt auch die Wenzelskapelle schuf. Die Hussitenkriege unterbrachen die Arbeiten; der Dom blieb jahrhundertelang unvollendet. Im 19. Jahrhundert nahm sich ein Verein der Vollendung an. Josef Mocker und Kamil Hilbert gestalteten die neugotischen Teile. Die Weihe fand am 28. September 1929 statt, 585 Jahre nach der Grundsteinlegung. Im Dom ruhen der heilige Wenzel und Herrscher; hier werden die Krönungsinsignien aufbewahrt.",
    "factLabel": "Schon gewusst?",
    "fact": "Der Dom wurde am 28. September 1929 geweiht – genau 585 Jahre nach der Grundsteinlegung.",
    "imageAlt": "Westfassade des Veitsdoms auf der Prager Burg",
    "back": "Zurück nach Prag"
  },
  "en": {
    "locale": "en_US",
    "title": "St Vitus Cathedral, Prague – 585 years in the making | Europe Explorer",
    "description": "Explore St Vitus Cathedral at Prague Castle: its Gothic beginnings under Charles IV, St Wenceslas Chapel, royal tombs and the Bohemian Crown Jewels.",
    "kicker": "A cathedral shaped across six centuries of Czech history",
    "lead": "Rising above Prague Castle’s Third Courtyard, St Vitus Cathedral began as a Gothic project under Charles IV and was not completed until the twentieth century. Its skyline is unmistakable, but the interior holds more than monumental architecture: St Wenceslas Chapel, the royal tomb and the chamber of the Bohemian Crown Jewels.",
    "support": "We are continuing to add places of interest around Prague Castle to the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "A Gothic cathedral built over 585 years",
    "story": "A rotunda stood here around 925, built by Prince Wenceslas to house a relic of St Vitus. In 1060 it was replaced by a Romanesque basilica. John of Luxembourg laid the foundation stone of today’s Gothic cathedral on 21 November 1344, in the presence of his son Charles. Matthias of Arras led the first phase; Peter Parler succeeded him and his workshop created St Wenceslas Chapel. The Hussite Wars halted construction, leaving the church unfinished for centuries. In the nineteenth century, an association revived the completion project. Josef Mocker and Kamil Hilbert shaped its Neo-Gothic sections. The cathedral was consecrated on 28 September 1929, 585 years after its foundation. It became the resting place of St Wenceslas and Bohemian rulers, and houses the Crown Jewels.",
    "factLabel": "Did you know?",
    "fact": "The cathedral was consecrated on 28 September 1929, exactly 585 years after its foundation stone was laid.",
    "imageAlt": "West façade of St Vitus Cathedral at Prague Castle",
    "back": "Back to Prague"
  },
  "es": {
    "locale": "es_ES",
    "title": "Catedral de San Vito de Praga – 585 años de construcción | Europe Explorer",
    "description": "Descubre la catedral de San Vito en el Castillo de Praga: sus orígenes góticos, la capilla de San Wenceslao, las tumbas reales y las joyas de la Corona.",
    "kicker": "Una catedral que reúne seis siglos de historia checa",
    "lead": "Sobre el tercer patio del Castillo de Praga se alza la catedral de San Vito, cuya construcción gótica comenzó bajo Carlos IV y no concluyó hasta el siglo XX. Su silueta define el perfil de la ciudad, pero el interior guarda mucho más que arquitectura monumental: la capilla de San Wenceslao, la cripta real y la cámara de las joyas de la Corona.",
    "support": "Seguimos incorporando al mapa de Europe Explorer lugares de interés del Castillo de Praga y sus alrededores.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Una catedral gótica construida durante 585 años",
    "story": "Hacia 925 existía aquí una rotonda construida por el príncipe Wenceslao para custodiar una reliquia de san Vito. En 1060 fue sustituida por una basílica románica. Juan de Luxemburgo colocó la primera piedra de la catedral gótica el 21 de noviembre de 1344, en presencia de su hijo Carlos. Matías de Arrás dirigió la primera etapa y después Pedro Parler, cuyo taller realizó la capilla de San Wenceslao. Las guerras husitas interrumpieron la construcción y el templo quedó inacabado durante siglos. En el XIX, una asociación reanudó el proyecto. Josef Mocker y Kamil Hilbert participaron en las partes neogóticas. La consagración tuvo lugar el 28 de septiembre de 1929, 585 años después de la fundación. Aquí reposan san Wenceslao y reyes bohemios, y se guardan las joyas reales.",
    "factLabel": "¿Sabías que…?",
    "fact": "La catedral fue consagrada el 28 de septiembre de 1929, exactamente 585 años después de colocarse su primera piedra.",
    "imageAlt": "Fachada oeste de la catedral de San Vito en el Castillo de Praga",
    "back": "Volver a Praga"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Cathédrale Saint-Guy de Prague – 585 ans de construction | Europe Explorer",
    "description": "Découvrez la cathédrale Saint-Guy au château de Prague : ses origines gothiques, la chapelle Saint-Venceslas, les tombeaux royaux et les joyaux de la Couronne.",
    "kicker": "Une cathédrale au cœur de six siècles d’histoire tchèque",
    "lead": "Au-dessus de la troisième cour du château de Prague s’élève la cathédrale Saint-Guy. Sa construction gothique commença sous Charles IV et ne s’acheva qu’au XXe siècle. Sa silhouette marque le panorama de la ville, tandis que son intérieur abrite la chapelle Saint-Venceslas, le tombeau royal et la chambre des joyaux de la Couronne de Bohême.",
    "support": "Nous ajoutons progressivement à la carte Europe Explorer les lieux d’intérêt du château de Prague et de ses environs.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Un édifice gothique construit en 585 ans",
    "story": "Vers 925, une rotonde se trouvait ici, construite par le prince Venceslas pour abriter une relique de saint Guy. Elle fut remplacée en 1060 par une basilique romane. Jean de Luxembourg posa la première pierre de la cathédrale gothique le 21 novembre 1344, en présence de son fils Charles. Matthias d’Arras dirigea le chantier, puis Pierre Parler, dont l’atelier réalisa la chapelle Saint-Venceslas. Les guerres hussites interrompirent le chantier, laissant l’édifice inachevé pendant des siècles. Au XIXe siècle, le projet reprit. Josef Mocker et Kamil Hilbert contribuèrent aux parties néogothiques. La consécration eut lieu le 28 septembre 1929, 585 ans après la fondation. La cathédrale abrite le tombeau de saint Venceslas, ceux de souverains de Bohême et les joyaux de la couronne.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La cathédrale fut consacrée le 28 septembre 1929, exactement 585 ans après la pose de sa première pierre.",
    "imageAlt": "Façade ouest de la cathédrale Saint-Guy au château de Prague",
    "back": "Retour à Prague"
  },
  "it": {
    "locale": "it_IT",
    "title": "Cattedrale di San Vito a Praga – 585 anni di costruzione | Europe Explorer",
    "description": "Scopri la cattedrale di San Vito al Castello di Praga: origini gotiche, cappella di san Venceslao, tombe reali e gioielli della Corona boema.",
    "kicker": "Una cattedrale che attraversa sei secoli di storia ceca",
    "lead": "Sopra il terzo cortile del Castello di Praga si innalza la cattedrale di San Vito, la cui costruzione gotica iniziò sotto Carlo IV e terminò soltanto nel XX secolo. La sua sagoma caratterizza il panorama della città; all’interno si trovano la cappella di san Venceslao, la tomba reale e la camera dei gioielli della Corona boema.",
    "support": "Stiamo aggiungendo gradualmente alla mappa Europe Explorer altri luoghi d’interesse del Castello di Praga e dei dintorni.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Una cattedrale gotica costruita in 585 anni",
    "story": "Intorno al 925 sorgeva qui una rotonda fatta costruire dal principe Venceslao per custodire una reliquia di san Vito. Nel 1060 fu sostituita da una basilica romanica. Giovanni di Lussemburgo pose la prima pietra della cattedrale gotica il 21 novembre 1344, alla presenza del figlio Carlo. La prima fase fu diretta da Mattia d’Arras; poi subentrò Peter Parler, la cui bottega realizzò la cappella di san Venceslao. Le guerre hussite interruppero i lavori e il tempio rimase incompiuto per secoli. Nel XIX secolo un’associazione rilanciò il progetto. Josef Mocker e Kamil Hilbert contribuirono alle parti neogotiche. La consacrazione avvenne il 28 settembre 1929, 585 anni dopo la fondazione. Qui riposano san Venceslao e sovrani boemi; sono custoditi anche i gioielli della Corona.",
    "factLabel": "Lo sapevi?",
    "fact": "La cattedrale fu consacrata il 28 settembre 1929, esattamente 585 anni dopo la posa della prima pietra.",
    "imageAlt": "Facciata occidentale della cattedrale di San Vito al Castello di Praga",
    "back": "Torna a Praga"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Sint-Vituskathedraal in Praag – 585 jaar in aanbouw | Europe Explorer",
    "description": "Ontdek de Sint-Vituskathedraal op de Praagse Burcht: de gotische oorsprong onder Karel IV, de Wenceslaskapel, koningsgraven en kroonjuwelen.",
    "kicker": "Een kathedraal gevormd door zes eeuwen Tsjechische geschiedenis",
    "lead": "Boven de derde binnenplaats van de Praagse Burcht verheft zich de Sint-Vituskathedraal. De gotische bouw begon onder Karel IV en werd pas in de twintigste eeuw voltooid. De torens bepalen de skyline, maar binnen vertellen de Wenceslaskapel, de koninklijke grafkelder en de kroonkamer het verhaal van de Boheemse geschiedenis.",
    "support": "We voegen geleidelijk meer bezienswaardigheden van de Praagse Burcht en omgeving toe aan de Europe Explorer-kaart.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Een gotische kathedraal gebouwd in 585 jaar",
    "story": "Rond 925 stond hier een rotonde die prins Wenceslaus liet bouwen voor een reliek van Sint-Vitus. In 1060 werd deze vervangen door een romaanse basiliek. Jan van Luxemburg legde op 21 november 1344 de eerste steen van de gotische kathedraal, in aanwezigheid van zijn zoon Karel. Eerst leidde Matthias van Arras de bouw; daarna nam Peter Parler het werk over. Zijn werkplaats maakte de Wenceslaskapel. De Hussietenoorlogen legden de bouw stil en eeuwenlang bleef de kerk onvoltooid. In de negentiende eeuw hervatte een vereniging het voltooiingsproject. Josef Mocker en Kamil Hilbert werkten aan de neogotische delen. De inwijding vond plaats op 28 september 1929, 585 jaar na de eerste steen. De kathedraal herbergt het graf van Sint-Wenceslaus en Boheemse vorsten, plus de Boheemse kroonjuwelen.",
    "factLabel": "Wist je dat?",
    "fact": "De kathedraal werd op 28 september 1929 ingewijd, precies 585 jaar nadat de eerste steen was gelegd.",
    "imageAlt": "Westgevel van de Sint-Vituskathedraal op de Praagse Burcht",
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
 const jsonLd=[{'@context':'https://schema.org','@type':'TouristAttraction',name,alternateName:['Cathedral of St Vitus, Wenceslas and Adalbert','St Vitus Cathedral','Veitsdom'],containedInPlace:{'@type':'City',name:'Prague'},description:t.description,url:canonical,image:PHOTO.src,geo:{'@type':'GeoCoordinates',latitude:CENTER.lat,longitude:CENTER.lon}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:breadcrumb}]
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
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1600" height="1200" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${landmarkNavigation}</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia/prague">${esc(t.back)} ↗</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
