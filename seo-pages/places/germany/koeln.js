import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/koeln'
const DESTINATION_ID='de-koeln'
const CENTER={lat:'50.9407',lon:'6.9599',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/K%C3%B6ln_cathedral.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Bonner_M%C3%BCnster.jpg',author:'Bheemarasetty',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/de/deed.en'}
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "country": "Německo",
    "title": "Kolín nad Rýnem – gotická katedrála, římské dědictví a život na Rýnu | Europe Explorer",
    "description": "Objevte Kolín nad Rýnem: katedrálu UNESCO, římské památky, historické centrum, muzea, most Hohenzollernbrücke a nábřeží Rýna.",
    "kicker": "Dvě tisíciletí dějin pod věžemi katedrály",
    "lead": "Kolín nad Rýnem spojuje římské kořeny, gotickou katedrálu UNESCO, živé historické centrum a současnou kulturní metropoli na Rýnu.",
    "support": "Prozkoumejte katedrálu, Staré Město, muzea i okolní cíle přímo na mapě Europe Exploreru.",
    "cta": "Objevte Kolín nad Rýnem na mapě",
    "storyTitle": "Římské město, gotická katedrála a živý Rýn",
    "story": "Kolín nad Rýnem patří k nejstarším velkým městům Německa a jeho příběh začíná v římské době, kdy se z osady na Rýnu stalo významné správní a obchodní centrum. Dnešní historické jádro připomíná tuto dlouhou kontinuitu archeologickými nálezy, starými náměstími a dvanácti románskými kostely. Nad městem se tyčí katedrála, jejíž stavba začala roku 1248 a dokončena byla až v roce 1880; její věže i svatyně Tří králů z ní učinily evropskou poutní a kulturní dominantu. V okolí Domu se otevírá Staré Město s radnicí, tradičními uličkami a nábřežím. Muzeum Ludwig, Wallraf-Richartz i římsko-germánské muzeum ukazují, jak se zde antika, středověk a moderní umění potkávají. Přes Rýn vede Hohenzollernský most, odkud se vrací výhled na panorama katedrály.",
    "factLabel": "Věděli jste?",
    "fact": "Bonn byl hlavním městem Spolkové republiky Německo od jejího založení v roce 1949 až do přesunu parlamentu a vlády do Berlína.",
    "imageAlt": "Gotická kolínská katedrála se dvěma věžemi v historickém centru",
    "back": "Zpět do Německa"
  },
  "de": {
    "locale": "de_DE",
    "country": "Deutschland",
    "title": "Köln – Dom, römisches Erbe und Leben am Rhein | Europe Explorer",
    "description": "Entdecken Sie Köln mit UNESCO-Dom, römischen Spuren, Altstadt, Museen, Hohenzollernbrücke und Rheinpromenade.",
    "kicker": "Zwei Jahrtausende Geschichte im Schatten des Doms",
    "lead": "Köln verbindet römische Wurzeln, den gotischen UNESCO-Dom, eine lebendige Altstadt und die Kultur einer modernen Rheinmetropole.",
    "support": "Entdecken Sie Dom, Altstadt, Museen und Ziele der Umgebung direkt auf der Europe-Explorer-Karte.",
    "cta": "Köln auf der Karte entdecken",
    "storyTitle": "Römische Stadt, gotischer Dom und lebendiger Rhein",
    "story": "Köln gehört zu Deutschlands ältesten Großstädten. Seine Geschichte beginnt in römischer Zeit, als eine Siedlung am Rhein zu einem bedeutenden Verwaltungs- und Handelszentrum wurde. Das historische Zentrum bewahrt diese Kontinuität mit archäologischen Funden, alten Plätzen und zwölf romanischen Kirchen. Der Dom prägt die Stadt: Sein Bau begann 1248 und wurde erst 1880 vollendet. Die Türme und der Schrein der Heiligen Drei Könige machten ihn zu einem europäischen Wahrzeichen und Pilgerziel. Rundherum liegt die Altstadt mit Rathaus, Gassen und Rheinufer. Museum Ludwig, Wallraf-Richartz und das Römisch-Germanische Museum zeigen, wie Antike, Mittelalter und moderne Kunst zusammentreffen. Die Hohenzollernbrücke führt über den Rhein und bietet einen eindrucksvollen Blick auf die Dom-Silhouette.",
    "factLabel": "Schon gewusst?",
    "fact": "Bonn war von 1949 bis zum Regierungsumzug nach Berlin Hauptstadt der Bundesrepublik Deutschland.",
    "imageAlt": "Gotischer Kölner Dom mit seinen zwei Türmen in der historischen Innenstadt",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_GB",
    "country": "Germany",
    "title": "Cologne – cathedral, Roman heritage and life on the Rhine | Europe Explorer",
    "description": "Explore Cologne’s UNESCO cathedral, Roman remains, Old Town, museums, Hohenzollern Bridge and Rhine waterfront.",
    "kicker": "Two millennia of history beneath the cathedral towers",
    "lead": "Cologne brings together Roman roots, a Gothic UNESCO cathedral, a lively historic centre and the culture of a modern Rhine metropolis.",
    "support": "Explore the cathedral, Old Town, museums and nearby destinations on the Europe Explorer map.",
    "cta": "Explore Cologne on the map",
    "storyTitle": "Roman city, Gothic cathedral and the lively Rhine",
    "story": "Cologne is among Germany’s oldest major cities. Its story begins in Roman times, when a riverside settlement grew into an important administrative and trading centre. The historic core preserves that continuity through archaeological discoveries, old squares and twelve Romanesque churches. The cathedral dominates the skyline: construction began in 1248 and finished only in 1880. Its towers and the Shrine of the Three Kings made it a European landmark and pilgrimage destination. Around it, the Old Town unfolds with City Hall, narrow lanes and riverside walks. Museum Ludwig, Wallraf-Richartz and the Roman-Germanic Museum show how antiquity, the Middle Ages and modern art meet. The Hohenzollern Bridge crosses the Rhine, offering a celebrated view of the cathedral towers.",
    "factLabel": "Did you know?",
    "fact": "Bonn served as the capital of the Federal Republic of Germany from its founding in 1949 until the move to Berlin.",
    "imageAlt": "Gothic Cologne Cathedral and its twin towers in the historic city centre",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "country": "Alemania",
    "title": "Colonia – catedral, legado romano y vida junto al Rin | Europe Explorer",
    "description": "Descubre Colonia: catedral UNESCO, vestigios romanos, casco antiguo, museos, puente Hohenzollern y paseo del Rin.",
    "kicker": "Dos milenios de historia bajo las torres de la catedral",
    "lead": "Colonia reúne raíces romanas, una catedral gótica UNESCO, un casco histórico animado y la cultura de una metrópolis moderna junto al Rin.",
    "support": "Explora la catedral, el casco antiguo, los museos y destinos cercanos en el mapa de Europe Explorer.",
    "cta": "Explorar Colonia en el mapa",
    "storyTitle": "Ciudad romana, catedral gótica y un Rin lleno de vida",
    "story": "Colonia es una de las grandes ciudades más antiguas de Alemania. Su historia comienza en época romana, cuando un asentamiento junto al Rin se convirtió en centro administrativo y comercial. El núcleo histórico conserva esa continuidad con hallazgos arqueológicos, plazas y doce iglesias románicas. La catedral domina el horizonte: su construcción comenzó en 1248 y concluyó en 1880. Sus torres y el relicario de los Reyes Magos la hicieron símbolo europeo y lugar de peregrinación. A su alrededor se extiende el casco antiguo, con el Ayuntamiento, callejuelas y paseos junto al río. El Museo Ludwig, el Wallraf-Richartz y el Museo Romano-Germánico muestran el encuentro entre Antigüedad, Edad Media y arte moderno. El puente Hohenzollern cruza el Rin y ofrece una vista de la catedral y la ciudad.",
    "factLabel": "¿Sabías que…?",
    "fact": "Bonn fue capital de la República Federal de Alemania desde su fundación en 1949 hasta el traslado del gobierno a Berlín.",
    "imageAlt": "Catedral gótica de Colonia y sus dos torres en el centro histórico",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "country": "Allemagne",
    "title": "Cologne – cathédrale, héritage romain et vie sur le Rhin | Europe Explorer",
    "description": "Découvrez la cathédrale UNESCO de Cologne, les vestiges romains, la vieille ville, les musées et les quais du Rhin.",
    "kicker": "Deux millénaires d’histoire au pied des tours de la cathédrale",
    "lead": "Cologne associe des racines romaines, une cathédrale gothique UNESCO, un centre historique animé et la culture d’une métropole moderne du Rhin.",
    "support": "Explorez la cathédrale, la vieille ville, les musées et les destinations voisines sur la carte Europe Explorer.",
    "cta": "Explorer Cologne sur la carte",
    "storyTitle": "Ville romaine, cathédrale gothique et Rhin vivant",
    "story": "Cologne compte parmi les villes les plus anciennes d’Allemagne. Son histoire commence à l’époque romaine, lorsqu’un établissement sur le Rhin devient un centre administratif et commercial. Le cœur historique témoigne de cette continuité par ses découvertes archéologiques, ses places et ses douze églises romanes. La cathédrale domine la ville : sa construction débute en 1248 et s’achève en 1880. Ses tours et le reliquaire des Rois mages en font un emblème européen et un lieu de pèlerinage. Autour s’étend la vieille ville, avec son hôtel de ville, ses ruelles et ses promenades fluviales. Le musée Ludwig, le Wallraf-Richartz et le musée romano-germanique racontent la rencontre de l’Antiquité, du Moyen Âge et de l’art moderne. Le pont Hohenzollern offre une vue célèbre sur la cathédrale.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Bonn fut la capitale de la République fédérale d’Allemagne de sa fondation en 1949 jusqu’au transfert du gouvernement à Berlin.",
    "imageAlt": "Cathédrale gothique de Cologne et ses deux tours dans le centre historique",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "country": "Germania",
    "title": "Colonia – cattedrale, eredità romana e vita sul Reno | Europe Explorer",
    "description": "Scopri Colonia: cattedrale UNESCO, testimonianze romane, centro storico, musei, ponte Hohenzollern e lungofiume.",
    "kicker": "Due millenni di storia all’ombra delle torri della cattedrale",
    "lead": "Colonia unisce radici romane, una cattedrale gotica UNESCO, un vivace centro storico e la cultura di una moderna metropoli sul Reno.",
    "support": "Esplora la cattedrale, il centro storico, i musei e le destinazioni vicine sulla mappa Europe Explorer.",
    "cta": "Esplora Colonia sulla mappa",
    "storyTitle": "Città romana, cattedrale gotica e un Reno vivace",
    "story": "Colonia è una delle grandi città più antiche della Germania. La sua storia inizia in epoca romana, quando un insediamento sul Reno diventa un importante centro amministrativo e commerciale. Il nucleo storico conserva questa continuità con reperti archeologici, piazze antiche e dodici chiese romaniche. La cattedrale domina lo skyline: i lavori iniziarono nel 1248 e terminarono nel 1880. Le torri e il reliquiario dei Re Magi ne fecero un simbolo europeo e una meta di pellegrinaggio. Intorno al Duomo si apre il centro storico con municipio, vicoli e passeggiate lungo il fiume. Museum Ludwig, Wallraf-Richartz e Museo Romano-Germanico raccontano l’incontro tra antichità, Medioevo e arte moderna. Il ponte Hohenzollern attraversa il Reno e regala una vista sulla cattedrale.",
    "factLabel": "Lo sapevi?",
    "fact": "Bonn fu capitale della Repubblica Federale Tedesca dal 1949 fino al trasferimento del governo a Berlino.",
    "imageAlt": "Cattedrale gotica di Colonia con le sue due torri nel centro storico",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "country": "Duitsland",
    "title": "Keulen – kathedraal, Romeins erfgoed en leven aan de Rijn | Europe Explorer",
    "description": "Ontdek de UNESCO-kathedraal van Keulen, Romeinse sporen, de oude binnenstad, musea, Hohenzollernbrug en Rijnpromenade.",
    "kicker": "Twee millennia geschiedenis onder de kathedraaltorens",
    "lead": "Keulen verbindt Romeinse wortels, een gotische UNESCO-kathedraal, een levendige historische binnenstad en moderne Rijnlandse cultuur.",
    "support": "Verken de kathedraal, binnenstad, musea en bestemmingen in de buurt op de Europe Explorer-kaart.",
    "cta": "Keulen op de kaart ontdekken",
    "storyTitle": "Romeinse stad, gotische kathedraal en een levendige Rijn",
    "story": "Keulen is een van de oudste grote steden van Duitsland. De geschiedenis begint in de Romeinse tijd, toen een nederzetting aan de Rijn uitgroeide tot een belangrijk bestuurlijk en handelscentrum. De historische kern bewaart die continuïteit met archeologische vondsten, oude pleinen en twaalf romaanse kerken. De kathedraal beheerst de skyline: de bouw begon in 1248 en werd in 1880 voltooid. De torens en de schrijn van de Drie Koningen maakten haar tot Europees herkenningspunt en bedevaartsoord. Rond de Dom ligt de oude binnenstad met het stadhuis, straatjes en wandelroutes langs het water. Museum Ludwig, Wallraf-Richartz en het Romeins-Germaans Museum tonen hoe oudheid, middeleeuwen en moderne kunst samenkomen. De Hohenzollernbrug overspant de Rijn en biedt uitzicht op de kathedraal.",
    "factLabel": "Wist je dat?",
    "fact": "Bonn was van 1949 tot de verhuizing van de regering naar Berlijn de hoofdstad van de Bondsrepubliek Duitsland.",
    "imageAlt": "Gotische Dom van Keulen met zijn twee torens in de historische binnenstad",
    "back": "Terug naar Duitsland"
  }
}

export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Köln','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'North Rhine-Westphalia, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':'Köln','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <span aria-current="page">Köln</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Köln</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1600" height="900" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · Image rights: <a href="${PHOTO.licenseUrl}" target="_blank" rel="noopener noreferrer">file details</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
