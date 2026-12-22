import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/bamberg'
const DESTINATION_ID='de-bamberg'
const CENTER={lat:'49.8917',lon:'10.8863',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Altes%20Rathaus%2C%20Bamberg.jpg?width=1800","filePage":"https://commons.wikimedia.org/wiki/File:Altes_Rathaus%2C_Bamberg.jpg","author":"Chhelp","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"}
const REGION_PATH='/places/germany/oberfranken'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_DE",
    "region": "Horní Franky",
    "country": "Německo",
    "title": "Bamberg – město UNESCO, císařský dóm a radnice na řece | Europe Explorer",
    "description": "Objevte Bamberg, město UNESCO se čtyřvěžovým dómem, radnicí na ostrově řeky Regnitz, romantickou Malou Benátkou a živou franckou tradicí.",
    "kicker": "Horní Franky · město UNESCO, řeka a středověké dědictví",
    "lead": "Bamberg vypráví příběh středověkého města, které se rozvíjelo na pahorcích, ostrově i mezi zahradami. Nad řekou Regnitz se zvedá císařský dóm, zatímco slavná stará radnice stojí přímo na umělém ostrově.",
    "support": "Prozkoumejte historické čtvrti, památky, nábřeží i zahradnickou tradici Bambergu na interaktivní mapě Europe Exploreru.",
    "cta": "Objevit Bamberg na mapě",
    "storyTitle": "Tři historické čtvrti, které společně tvoří jedinečné město",
    "story": "Bamberg v severním Bavorsku patří k nejlépe zachovaným středověkým městům střední Evropy. Roku 1007 zde císař Jindřich II. založil biskupství a zamýšlel vytvořit francký „druhý Řím“. Dnešní historické centrum, zapsané na seznam UNESCO v roce 1993, stále odhaluje tři původní části: duchovní Bergstadt s císařským dómem, obchodní Inselstadt na ostrově řeky Regnitz a Gärtnerstadt, kde se městské zahradničení udrželo po staletí. Radnice s bohatě malovanou fasádou stojí na umělém ostrově mezi mosty, zatímco čtvrť Malé Benátky připomíná někdejší rybářské domky u vody. Bamberg je také městem E. T. A. Hoffmanna, barokních paláců, růžové zahrady a tradičních pivovarů. Jeho kouzlo nespočívá v jediné dominantě, ale v tom, jak se historie, řeka a každodenní život stále prolínají.",
    "factLabel": "Věděli jste?",
    "fact": "Historické centrum Bambergu je na seznamu UNESCO od roku 1993 a zahrnuje tři odlišné historické čtvrti.",
    "imageAlt": "Stará radnice Bambergu uprostřed řeky Regnitz",
    "back": "Zpět do průvodce Horními Franky"
  },
  "de": {
    "locale": "de_DE",
    "region": "Oberfranken",
    "country": "Deutschland",
    "title": "Bamberg – UNESCO-Altstadt, Kaiserdom und Rathaus auf der Regnitz | Europe Explorer",
    "description": "Entdecke Bamberg mit UNESCO-Altstadt, viertürmigem Kaiserdom, dem Alten Rathaus auf einer Regnitzinsel, Klein Venedig und fränkischer Bierkultur.",
    "kicker": "Oberfranken · Welterbe, Fluss und mittelalterliche Stadt",
    "lead": "Bamberg erzählt die Geschichte einer mittelalterlichen Stadt, die auf Hügeln, einer Flussinsel und zwischen Gärten gewachsen ist. Über der Regnitz erhebt sich der Kaiserdom, während das berühmte Alte Rathaus mitten auf einer künstlichen Insel steht.",
    "support": "Erkunde Bambergs historische Viertel, Sehenswürdigkeiten, Flussufer und Gärtnertradition auf der interaktiven Europe-Explorer-Karte.",
    "cta": "Bamberg auf der Karte entdecken",
    "storyTitle": "Drei historische Viertel formen eine außergewöhnliche Stadt",
    "story": "Bamberg im Norden Bayerns zählt zu den am besten erhaltenen mittelalterlichen Städten Mitteleuropas. 1007 gründete Kaiser Heinrich II. hier ein Bistum und wollte ein fränkisches „zweites Rom“ schaffen. Die Altstadt, seit 1993 UNESCO-Welterbe, bewahrt bis heute drei historische Bereiche: die geistliche Bergstadt mit dem Kaiserdom, die Handels- und Inselstadt an der Regnitz sowie die Gärtnerstadt, in der innerstädtischer Gemüsebau über Jahrhunderte lebendig blieb. Das Alte Rathaus mit seiner reich bemalten Fassade steht auf einer künstlichen Insel zwischen zwei Brücken; Klein Venedig erinnert mit seinen Fischerhäusern am Wasser an das frühere Leben am Fluss. Bamberg ist außerdem mit E. T. A. Hoffmann verbunden und besitzt barocke Residenzen, einen Rosengarten und eine traditionsreiche Braukultur. Sein Reiz liegt nicht in einem einzelnen Monument, sondern im Zusammenspiel von Geschichte, Flusslandschaft und lebendigem Alltag.",
    "factLabel": "Schon gewusst?",
    "fact": "Bambergs historische Altstadt gehört seit 1993 zum UNESCO-Welterbe und umfasst drei eigenständige historische Stadtviertel.",
    "imageAlt": "Altes Rathaus von Bamberg auf einer Insel in der Regnitz",
    "back": "Zurück zum Oberfranken-Guide"
  },
  "en": {
    "locale": "en_DE",
    "region": "Upper Franconia",
    "country": "Germany",
    "title": "Bamberg – UNESCO Old Town, Imperial Cathedral and River Hall | Europe Explorer",
    "description": "Explore Bamberg’s UNESCO-listed old town, four-towered cathedral, island Old Town Hall, Little Venice and enduring Franconian brewing culture.",
    "kicker": "Upper Franconia · world heritage, river and medieval city",
    "lead": "Bamberg tells the story of a medieval town shaped by hills, a river island and gardens. The Imperial Cathedral rises above the Regnitz, while its celebrated Old Town Hall stands on an artificial island in the river itself.",
    "support": "Explore Bamberg’s historic districts, landmarks, riverfront and gardening heritage on the interactive Europe Explorer map.",
    "cta": "Discover Bamberg on the map",
    "storyTitle": "Three historic districts make one remarkable city",
    "story": "Bamberg in northern Bavaria is among Central Europe’s best-preserved medieval towns. In 1007, Emperor Henry II founded a bishopric here and envisioned a Franconian “second Rome”. The historic centre, inscribed on the UNESCO World Heritage List in 1993, still reveals three distinct districts: the ecclesiastical Hill Town with its Imperial Cathedral, the commercial Island Town along the Regnitz, and the Gardeners’ District, where urban horticulture has continued for centuries. The richly painted Old Town Hall occupies an artificial island between bridges, while Little Venice preserves the memory of fishing families in houses along the water. Bamberg is also associated with writer E. T. A. Hoffmann and offers Baroque residences, a rose garden and a distinctive brewing tradition. Its appeal comes not from a single monument but from the way history, river landscape and everyday life remain intertwined.",
    "factLabel": "Did you know?",
    "fact": "Bamberg’s historic centre became a UNESCO World Heritage Site in 1993 and preserves three historic districts.",
    "imageAlt": "Bamberg Old Town Hall standing on an island in the River Regnitz",
    "back": "Back to the Upper Franconia guide"
  },
  "es": {
    "locale": "es_DE",
    "region": "Alta Franconia",
    "country": "Alemania",
    "title": "Bamberg – casco antiguo UNESCO, catedral imperial y ayuntamiento sobre el río | Europe Explorer",
    "description": "Descubre Bamberg y su casco antiguo UNESCO, la catedral de cuatro torres, el ayuntamiento insular, la Pequeña Venecia y la tradición cervecera francona.",
    "kicker": "Alta Franconia · patrimonio, río y ciudad medieval",
    "lead": "Bamberg cuenta la historia de una ciudad medieval desarrollada entre colinas, una isla fluvial y jardines. La catedral imperial domina el Regnitz, mientras que el célebre ayuntamiento antiguo se alza sobre una isla artificial en el propio río.",
    "support": "Explora los barrios históricos, monumentos, orillas y tradición hortícola de Bamberg en el mapa interactivo de Europe Explorer.",
    "cta": "Descubrir Bamberg en el mapa",
    "storyTitle": "Tres barrios históricos forman una ciudad extraordinaria",
    "story": "Bamberg, en el norte de Baviera, es una de las ciudades medievales mejor conservadas de Europa central. En 1007, el emperador Enrique II fundó aquí un obispado con la idea de crear una «segunda Roma» francona. El casco antiguo, inscrito en la lista del Patrimonio Mundial de la UNESCO en 1993, conserva tres zonas históricas: la ciudad alta eclesiástica con su catedral imperial, la ciudad insular comercial junto al Regnitz y el barrio de los horticultores, donde el cultivo urbano se mantiene desde hace siglos. El antiguo ayuntamiento, con su fachada pintada, ocupa una isla artificial entre puentes; la Pequeña Venecia recuerda a las familias de pescadores que vivían junto al agua. Bamberg también está vinculada al escritor E. T. A. Hoffmann y reúne palacios barrocos, un jardín de rosas y una tradición cervecera singular. Su encanto surge del diálogo entre historia, río y vida cotidiana.",
    "factLabel": "¿Sabías que…?",
    "fact": "El casco antiguo de Bamberg es Patrimonio Mundial de la UNESCO desde 1993 y conserva tres barrios históricos.",
    "imageAlt": "Antiguo ayuntamiento de Bamberg en una isla del río Regnitz",
    "back": "Volver a la guía de Alta Franconia"
  },
  "fr": {
    "locale": "fr_DE",
    "region": "Haute-Franconie",
    "country": "Allemagne",
    "title": "Bamberg – vieille ville UNESCO, cathédrale impériale et hôtel de ville sur la Regnitz | Europe Explorer",
    "description": "Découvrez Bamberg, sa vieille ville UNESCO, sa cathédrale à quatre tours, son hôtel de ville insulaire, la Petite Venise et sa tradition brassicole franconienne.",
    "kicker": "Haute-Franconie · patrimoine, rivière et cité médiévale",
    "lead": "Bamberg raconte l’histoire d’une ville médiévale développée sur des collines, une île fluviale et au milieu de jardins. La cathédrale impériale domine la Regnitz, tandis que le célèbre ancien hôtel de ville se dresse sur une île artificielle au cœur de la rivière.",
    "support": "Explorez les quartiers historiques, monuments, berges et traditions maraîchères de Bamberg sur la carte interactive Europe Explorer.",
    "cta": "Découvrir Bamberg sur la carte",
    "storyTitle": "Trois quartiers historiques composent une ville singulière",
    "story": "Bamberg, dans le nord de la Bavière, compte parmi les villes médiévales les mieux préservées d’Europe centrale. En 1007, l’empereur Henri II y fonda un évêché et rêvait d’une « seconde Rome » franconienne. La vieille ville, inscrite au patrimoine mondial de l’UNESCO en 1993, conserve trois quartiers distincts : la ville haute ecclésiastique et sa cathédrale impériale, la ville insulaire commerçante le long de la Regnitz et le quartier des maraîchers, où l’horticulture urbaine se perpétue depuis des siècles. L’ancien hôtel de ville, richement peint, occupe une île artificielle entre deux ponts ; la Petite Venise évoque les maisons de pêcheurs installées au bord de l’eau. Bamberg est aussi liée à l’écrivain E. T. A. Hoffmann et abrite des palais baroques, une roseraie et une culture brassicole réputée. Son charme tient à l’équilibre entre histoire, rivière et vie quotidienne.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La vieille ville de Bamberg est inscrite au patrimoine mondial de l’UNESCO depuis 1993 et conserve trois quartiers historiques.",
    "imageAlt": "Ancien hôtel de ville de Bamberg sur une île de la Regnitz",
    "back": "Retour au guide de Haute-Franconie"
  },
  "it": {
    "locale": "it_DE",
    "region": "Alta Franconia",
    "country": "Germania",
    "title": "Bamberg – centro storico UNESCO, cattedrale imperiale e municipio sul fiume | Europe Explorer",
    "description": "Scopri Bamberg, il centro storico UNESCO, la cattedrale a quattro torri, il municipio sull’isola, la Piccola Venezia e la tradizione birraria francone.",
    "kicker": "Alta Franconia · patrimonio, fiume e città medievale",
    "lead": "Bamberg racconta una città medievale cresciuta tra colline, un’isola fluviale e giardini. La cattedrale imperiale domina la Regnitz, mentre il celebre vecchio municipio sorge su un’isola artificiale nel mezzo del fiume.",
    "support": "Esplora i quartieri storici, i monumenti, le rive e la tradizione orticola di Bamberg sulla mappa interattiva Europe Explorer.",
    "cta": "Scopri Bamberg sulla mappa",
    "storyTitle": "Tre quartieri storici danno forma a una città speciale",
    "story": "Bamberg, nel nord della Baviera, è una delle città medievali meglio conservate dell’Europa centrale. Nel 1007 l’imperatore Enrico II fondò qui una diocesi, immaginando una «seconda Roma» francone. Il centro storico, inserito nella lista UNESCO nel 1993, conserva tre aree distinte: la città alta ecclesiastica con la cattedrale imperiale, la città insulare commerciale lungo la Regnitz e il quartiere dei giardinieri, dove l’orticoltura urbana continua da secoli. Il vecchio municipio, con la facciata riccamente dipinta, occupa un’isola artificiale tra due ponti; la Piccola Venezia ricorda le case dei pescatori lungo l’acqua. Bamberg è anche legata allo scrittore E. T. A. Hoffmann e offre palazzi barocchi, un roseto e una vivace tradizione birraria. Il suo fascino nasce dall’incontro tra storia, paesaggio fluviale e vita quotidiana.",
    "factLabel": "Lo sapevi?",
    "fact": "Il centro storico di Bamberg è patrimonio UNESCO dal 1993 e conserva tre quartieri storici distinti.",
    "imageAlt": "Vecchio municipio di Bamberg su un’isola della Regnitz",
    "back": "Torna alla guida dell’Alta Franconia"
  },
  "nl": {
    "locale": "nl_DE",
    "region": "Opper-Franken",
    "country": "Duitsland",
    "title": "Bamberg – UNESCO-binnenstad, keizersdom en stadhuis op de Regnitz | Europe Explorer",
    "description": "Ontdek Bamberg met UNESCO-binnenstad, vier torens van de dom, het stadhuis op een riviereiland, Klein Venetië en de Frankische biertraditie.",
    "kicker": "Opper-Franken · werelderfgoed, rivier en middeleeuwse stad",
    "lead": "Bamberg vertelt het verhaal van een middeleeuwse stad die groeide op heuvels, een riviereiland en tussen tuinen. De keizersdom torent boven de Regnitz uit, terwijl het beroemde oude stadhuis op een kunstmatig eiland midden in de rivier staat.",
    "support": "Verken de historische wijken, monumenten, rivieroevers en tuinderstraditie van Bamberg op de interactieve Europe Explorer-kaart.",
    "cta": "Ontdek Bamberg op de kaart",
    "storyTitle": "Drie historische wijken vormen samen een bijzondere stad",
    "story": "Bamberg in het noorden van Beieren behoort tot de best bewaarde middeleeuwse steden van Midden-Europa. In 1007 stichtte keizer Hendrik II hier een bisdom en wilde hij een Frankisch ‘tweede Rome’ bouwen. De oude binnenstad, sinds 1993 UNESCO-werelderfgoed, laat nog steeds drie historische gebieden zien: de kerkelijke Bergstadt met de keizersdom, de handelsgerichte Inselstadt langs de Regnitz en de Gärtnerstadt, waar stedelijke tuinbouw al eeuwen voortleeft. Het rijk beschilderde oude stadhuis staat op een kunstmatig eiland tussen twee bruggen; Klein Venetië herinnert aan vissershuizen langs het water. Bamberg is ook verbonden met schrijver E. T. A. Hoffmann en biedt barokke paleizen, een rozentuin en een eigen biercultuur. De charme ligt niet in één monument, maar in de samenhang van geschiedenis, rivierlandschap en dagelijks leven.",
    "factLabel": "Wist je dat?",
    "fact": "De historische binnenstad van Bamberg staat sinds 1993 op de UNESCO-Werelderfgoedlijst en omvat drie historische wijken.",
    "imageAlt": "Oude stadhuis van Bamberg op een eiland in de Regnitz",
    "back": "Terug naar de gids Opper-Franken"
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@type':'City','name':'Bamberg','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'Bavaria, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Bamberg</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Bamberg</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="2460" height="1844" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
