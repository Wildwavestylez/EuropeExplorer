import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/bonn'
const DESTINATION_ID='de-bonn'
const CENTER={lat:'50.7342',lon:'7.0997',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Bonner_M%C3%BCnster.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Bonner_M%C3%BCnster.jpg',author:'Thomas Wolf (www.foto-tw.de)',license:'CC BY-SA 3.0 DE',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/de/deed.en'}
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "country": "Německo",
    "title": "Bonn – Beethoven, bývalé hlavní město a kultura na Rýnu | Europe Explorer",
    "description": "Objevte Bonn: Bonner Münster, Beethovenův rodný dům, barokní radnici, univerzitu, muzejní čtvrť a dědictví někdejší západoněmecké metropole.",
    "kicker": "Město hudby, demokracie a rýnské kultury",
    "lead": "Bonn spojuje historické centrum s Beethovenovým odkazem, barokní elegancí někdejší kurfiřtské rezidence a příběhem bývalého hlavního města Německa.",
    "support": "Prozkoumejte historické centrum, muzea, Rýn i další destinace v okolí na mapě Europe Explorer.",
    "cta": "Prozkoumat Bonn na mapě",
    "storyTitle": "Od římského tábora k městu hudby a demokracie",
    "story": "Bonn leží na Rýnu a jeho příběh sahá od římského vojenského tábora až k dnešnímu mezinárodnímu městu. V historickém centru se potkávají bazilika Bonner Münster, tržiště a barokní radnice; nedaleko stojí rodný dům Ludwiga van Beethovena, jehož hudba dodnes určuje kulturní identitu města. V době kurfiřtské rezidence vznikly reprezentativní paláce, z nichž bývalý zámek dnes slouží jako hlavní budova univerzity. Roku 1949 se Bonn stal hlavním městem Spolkové republiky Německo a po desetiletí hostil politické dění i diplomatické návštěvy. Po přesunu vlády do Berlína si zachoval federální instituce a získal výraznou roli jako sídlo OSN a centrum mezinárodní spolupráce. Muzejní čtvrť, promenády u řeky a parky ukazují, že Bonn je také otevřeným kulturním městem s příjemným rytmem života.",
    "factLabel": "Věděli jste?",
    "fact": "Bonn byl hlavním městem Spolkové republiky Německo od jejího založení v roce 1949 až do přesunu parlamentu a vlády do Berlína.",
    "imageAlt": "Románská bazilika Bonner Münster v historickém centru Bonnu",
    "back": "Zpět do Německa"
  },
  "de": {
    "locale": "de_DE",
    "country": "Deutschland",
    "title": "Bonn – Beethoven, ehemalige Hauptstadt und Kultur am Rhein | Europe Explorer",
    "description": "Entdecken Sie Bonn mit Münster, Beethovens Geburtshaus, barockem Rathaus, Universität, Museumsmeile und dem Erbe der früheren westdeutschen Hauptstadt.",
    "kicker": "Stadt der Musik, Demokratie und Rhein-Kultur",
    "lead": "Bonn verbindet eine historische Altstadt mit Beethovens Erbe, barocker Residenzarchitektur und der Geschichte der ehemaligen deutschen Hauptstadt.",
    "support": "Entdecken Sie Altstadt, Museen, Rhein und weitere Ziele der Umgebung auf der Europe-Explorer-Karte.",
    "cta": "Bonn auf der Karte entdecken",
    "storyTitle": "Vom römischen Lager zur Stadt der Musik und Demokratie",
    "story": "Bonn liegt am Rhein und erzählt eine Geschichte vom römischen Militärlager bis zur internationalen Stadt von heute. In der Innenstadt treffen das Bonner Münster, der Marktplatz und das barocke Alte Rathaus aufeinander; nahebei befindet sich Beethovens Geburtshaus, dessen Musik Bonns Identität prägt. Als kurfürstliche Residenz erhielt Bonn repräsentative Schlösser, darunter das ehemalige Residenzschloss, heute Hauptgebäude der Universität. 1949 wurde Bonn Hauptstadt der Bundesrepublik Deutschland und war jahrzehntelang Schauplatz politischer Entscheidungen und diplomatischer Besuche. Nach dem Regierungsumzug nach Berlin behielt die Stadt Bundesinstitutionen und entwickelte sich zum Standort der Vereinten Nationen und internationaler Zusammenarbeit. Museumsmeile, Rheinufer und Parks zeigen Bonn als lebendige Kulturstadt mit entspanntem Alltag.",
    "factLabel": "Schon gewusst?",
    "fact": "Bonn war von 1949 bis zum Regierungsumzug nach Berlin Hauptstadt der Bundesrepublik Deutschland.",
    "imageAlt": "Romanische Basilika Bonner Münster in der historischen Innenstadt",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_GB",
    "country": "Germany",
    "title": "Bonn – Beethoven, former capital and Rhine-side culture | Europe Explorer",
    "description": "Explore Bonn’s Minster, Beethoven’s birthplace, Baroque town hall, university, Museum Mile and legacy as former capital of West Germany.",
    "kicker": "A city of music, democracy and Rhine culture",
    "lead": "Bonn brings together a historic centre, Beethoven’s legacy, the elegance of its former Electoral residence and the story of Germany’s one-time capital.",
    "support": "Explore the historic centre, museums, the Rhine and nearby destinations on the Europe Explorer map.",
    "cta": "Explore Bonn on the map",
    "storyTitle": "From Roman camp to a city of music and democracy",
    "story": "Bonn stands on the Rhine and its story runs from a Roman military camp to today’s international city. In the historic centre, Bonn Minster, the market square and the Baroque Old Town Hall form a walkable ensemble; nearby, Beethoven’s birthplace recalls the composer central to the city’s identity. As an Electoral residence, Bonn gained grand palaces, including the former residence palace, now the university’s main building. In 1949 it became capital of the Federal Republic of Germany, hosting politics and diplomatic visits for decades. After the government moved to Berlin, Bonn retained federal institutions and grew into a centre for the United Nations and international cooperation. The Museum Mile, riverside promenades and parks reveal a city with cultural depth and a relaxed Rhine-side rhythm.",
    "factLabel": "Did you know?",
    "fact": "Bonn served as the capital of the Federal Republic of Germany from its founding in 1949 until the move to Berlin.",
    "imageAlt": "Romanesque Bonn Minster in the historic city centre",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "country": "Alemania",
    "title": "Bonn – Beethoven, antigua capital y cultura junto al Rin | Europe Explorer",
    "description": "Descubre Bonn: basílica, casa natal de Beethoven, Ayuntamiento barroco, universidad, Milla de los Museos y legado de la antigua capital alemana.",
    "kicker": "Una ciudad de música, democracia y cultura renana",
    "lead": "Bonn combina un centro histórico, el legado de Beethoven, la elegancia barroca de su antigua residencia electoral y la historia de la capital alemana de antaño.",
    "support": "Explora el centro histórico, los museos, el Rin y otros destinos cercanos en el mapa de Europe Explorer.",
    "cta": "Explorar Bonn en el mapa",
    "storyTitle": "De campamento romano a ciudad de música y democracia",
    "story": "Bonn se extiende junto al Rin y su historia va desde un campamento romano hasta la actual ciudad internacional. En el centro histórico se encuentran la basílica de Bonn, la plaza del mercado y el Ayuntamiento barroco; cerca está la casa natal de Beethoven, cuya música forma parte de la identidad local. Como residencia de los príncipes electores, la ciudad recibió palacios representativos, entre ellos el antiguo palacio que hoy alberga la universidad. En 1949 Bonn se convirtió en capital de la República Federal de Alemania y durante décadas fue escenario de política nacional y visitas diplomáticas. Tras el traslado del gobierno a Berlín, conservó instituciones federales y se consolidó como sede de la ONU y centro de cooperación internacional. La Milla de los Museos, los paseos junto al río y sus parques muestran una ciudad cultural abierta.",
    "factLabel": "¿Sabías que…?",
    "fact": "Bonn fue capital de la República Federal de Alemania desde su fundación en 1949 hasta el traslado del gobierno a Berlín.",
    "imageAlt": "Basílica románica de Bonn en el centro histórico",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "country": "Allemagne",
    "title": "Bonn – Beethoven, ancienne capitale et culture rhénane | Europe Explorer",
    "description": "Découvrez Bonn, sa basilique, la maison natale de Beethoven, l’hôtel de ville baroque, l’université, la Museumsmeile et son passé de capitale.",
    "kicker": "Une ville de musique, de démocratie et de culture rhénane",
    "lead": "Bonn réunit un centre historique, l’héritage de Beethoven, l’élégance baroque de l’ancienne résidence des princes-électeurs et l’histoire de l’ex-capitale allemande.",
    "support": "Explorez le centre historique, les musées, le Rhin et les destinations voisines sur la carte Europe Explorer.",
    "cta": "Explorer Bonn sur la carte",
    "storyTitle": "Du camp romain à une ville de musique et de démocratie",
    "story": "Bonn s’étend au bord du Rhin et son histoire va d’un camp militaire romain à une ville internationale contemporaine. Dans le centre historique se côtoient la basilique du Münster, la place du marché et l’ancien hôtel de ville baroque ; tout près, la maison natale de Beethoven rappelle le compositeur au cœur de l’identité locale. Résidence des princes-électeurs, Bonn s’est dotée de palais prestigieux, dont l’ancien château qui abrite aujourd’hui l’université. En 1949, elle devient capitale de la République fédérale d’Allemagne et accueille pendant des décennies la vie politique et les visites diplomatiques. Après le transfert du gouvernement à Berlin, elle conserve des institutions fédérales et devient un centre des Nations unies et de la coopération internationale. La Museumsmeile, les promenades sur le Rhin et les parcs font de Bonn une ville culturelle accueillante.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Bonn fut la capitale de la République fédérale d’Allemagne de sa fondation en 1949 jusqu’au transfert du gouvernement à Berlin.",
    "imageAlt": "Basilique romane du Münster dans le centre historique de Bonn",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "country": "Germania",
    "title": "Bonn – Beethoven, ex capitale e cultura sul Reno | Europe Explorer",
    "description": "Scopri Bonn: basilica del Münster, casa natale di Beethoven, Municipio barocco, università, Museumsmeile e storia di ex capitale tedesca.",
    "kicker": "Una città di musica, democrazia e cultura renana",
    "lead": "Bonn unisce un centro storico, l’eredità di Beethoven, l’eleganza barocca dell’antica residenza dei principi elettori e la storia della sua passata capitale.",
    "support": "Esplora il centro storico, i musei, il Reno e altre destinazioni vicine sulla mappa Europe Explorer.",
    "cta": "Esplora Bonn sulla mappa",
    "storyTitle": "Da campo romano a città di musica e democrazia",
    "story": "Bonn si affaccia sul Reno e la sua storia va dal campo militare romano fino all’attuale città internazionale. Nel centro storico si incontrano la basilica del Münster, la piazza del mercato e il Municipio barocco; poco distante si trova la casa natale di Beethoven, la cui musica segna l’identità della città. Durante il periodo dei principi elettori, Bonn si arricchì di palazzi monumentali, tra cui l’antica residenza che oggi ospita l’università. Nel 1949 diventò capitale della Repubblica Federale Tedesca e per decenni fu teatro della politica nazionale e di visite diplomatiche. Dopo il trasferimento del governo a Berlino, mantenne istituzioni federali e si affermò come sede delle Nazioni Unite e centro di cooperazione internazionale. La Museumsmeile, le passeggiate lungo il fiume e i parchi raccontano una città culturale e rilassata.",
    "factLabel": "Lo sapevi?",
    "fact": "Bonn fu capitale della Repubblica Federale Tedesca dal 1949 fino al trasferimento del governo a Berlino.",
    "imageAlt": "Basilica romanica del Münster nel centro storico di Bonn",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "country": "Duitsland",
    "title": "Bonn – Beethoven, voormalige hoofdstad en cultuur aan de Rijn | Europe Explorer",
    "description": "Ontdek Bonn met de Münster, Beethovens geboortehuis, het barokke stadhuis, de universiteit, Museum Mile en het verleden als Duitse hoofdstad.",
    "kicker": "Een stad van muziek, democratie en Rijnlandse cultuur",
    "lead": "Bonn verbindt een historische binnenstad met Beethovens erfenis, barokke residentiearchitectuur en het verhaal van de voormalige Duitse hoofdstad.",
    "support": "Verken de historische binnenstad, musea, de Rijn en bestemmingen in de buurt op de Europe Explorer-kaart.",
    "cta": "Bonn op de kaart ontdekken",
    "storyTitle": "Van Romeins kamp naar stad van muziek en democratie",
    "story": "Bonn ligt aan de Rijn en zijn geschiedenis loopt van een Romeins legerkamp tot de internationale stad van vandaag. In het historische centrum liggen de Bonner Münster, het marktplein en het barokke Oude Stadhuis dicht bij elkaar; verderop herinnert Beethovens geboortehuis aan de componist die Bonn cultureel vormde. Als keurvorstelijke residentie kreeg de stad paleizen, waaronder het voormalige slot dat nu het hoofdgebouw van de universiteit is. In 1949 werd Bonn hoofdstad van de Bondsrepubliek Duitsland en decennialang decor van politiek en diplomatieke bezoeken. Na de verhuizing van de regering naar Berlijn behield Bonn federale instellingen en groeide het uit tot VN-stad en centrum voor internationale samenwerking. De Museum Mile, wandelroutes langs de rivier en parken tonen Bonn als open culturele stad.",
    "factLabel": "Wist je dat?",
    "fact": "Bonn was van 1949 tot de verhuizing van de regering naar Berlijn de hoofdstad van de Bondsrepubliek Duitsland.",
    "imageAlt": "Romaanse Bonner Münster in de historische binnenstad",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Bonn','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'North Rhine-Westphalia, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':'Bonn','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <span aria-current="page">Bonn</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Bonn</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1600" height="900" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · Image rights: <a href="${PHOTO.licenseUrl}" target="_blank" rel="noopener noreferrer">file details</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
