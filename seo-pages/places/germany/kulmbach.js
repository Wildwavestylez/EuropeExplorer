import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/hof'
const DESTINATION_ID='de-hof'
const CENTER={lat:'50.3218',lon:'11.9184',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Plassenburg_Kulmbach_02.jpg?width=1800","filePage":"https://commons.wikimedia.org/wiki/File:Plassenburg_Kulmbach_02.jpg","author":"H.Helmlechner","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"}
const REGION_PATH='/places/germany/oberfranken'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Horní Franky",
    "country": "Německo",
    "title": "Kulmbach – markraběcí město pod renesanční pevností Plassenburg | Europe Explorer",
    "description": "Objevte Kulmbach v Horních Frankách: Plassenburg, hrázděné historické centrum, rokokovou radnici a tradici pivovarnictví i muzeí.",
    "kicker": "Horní Franky · město Hohenzollernů, pevnosti a pivní kultury",
    "lead": "Kulmbach spojuje malebné historické centrum s mohutnou Plassenburg, renesanční pevností nad soutokem Červeného a Bílého Mohanu.",
    "support": "Prozkoumejte Plassenburg, staré město, Marktplatz, muzea i další zajímavá místa Kulmbachu na interaktivní mapě Europe Exploreru.",
    "cta": "Objevit Kulmbach na mapě",
    "storyTitle": "Markraběcí město pod pevností Hohenzollernů",
    "story": "Kulmbach se rozrostl pod Plassenburgem, mohutnou pevností, která dodnes určuje siluetu města. První zmínka o Kulmbachu pochází z let 1027–1040, Plassenburg je písemně doložena roku 1135. Po staletí byla sídlem franckých Hohenzollernů a kontrolovala krajinu na soutoku Červeného a Bílého Mohanu. Během druhé markraběcí války bylo město 26. listopadu 1553 vypáleno a následující rok kapitulovala i pevnost. Markrabě Georg Friedrich nechal od roku 1557 areál přestavět podle návrhu Caspara Vischera v reprezentativní renesanční sídlo s mohutným opevněním. Jeho arkádový Schöner Hof patří k pozoruhodným renesančním nádvořím v Německu. Pod hradem se zachovalo historické jádro s hrázděnými domy, rokokovou radnicí a Luitpoldovou kašnou. Kulmbach si vybudoval také pověst pivovarnického města. V Mönchshofu dnes najdete Bavorský pivovarský a pekařský muzeum i Německé muzeum koření. Plassenburg hostí několik muzeí včetně světově proslulého muzea cínových figurek a z vyhlídek otevírá pohled na město i hornofranskou krajinu.",
    "factLabel": "Věděli jste?",
    "fact": "Plassenburg hostí Německé muzeum cínových figurek, které město označuje za největší svého druhu na světě.",
    "imageAlt": "Plassenburg, renesanční pevnost nad historickým městem Kulmbach",
    "back": "Zpět na průvodce Horními Frankami"
  },
  "de": {
    "locale": "de_DE",
    "region": "Oberfranken",
    "country": "Deutschland",
    "title": "Kulmbach – Markgrafenstadt unter der Renaissancefestung Plassenburg | Europe Explorer",
    "description": "Entdecke Kulmbach in Oberfranken: die Plassenburg, Fachwerk-Altstadt, das Rokoko-Rathaus und die lange Brauerei- und Museumstradition.",
    "kicker": "Oberfranken · Hohenzollernstadt, Festung und Bierkultur",
    "lead": "Kulmbach verbindet eine malerische Altstadt mit der mächtigen Plassenburg, einer Renaissancefestung über dem Zusammenfluss von Rotem und Weißem Main.",
    "support": "Erkunde Plassenburg, Altstadt, Marktplatz, Museen und weitere Orte in Kulmbach auf der interaktiven Europe-Explorer-Karte.",
    "cta": "Kulmbach auf der Karte entdecken",
    "storyTitle": "Die Markgrafenstadt im Schatten der Hohenzollernfestung",
    "story": "Kulmbach wuchs am Fuß der Plassenburg, jener mächtigen Festung, die bis heute die Silhouette der Stadt prägt. Die Stadt wird erstmals 1027–1040 erwähnt, die Plassenburg urkundlich 1135. Über Jahrhunderte war sie Sitz der fränkischen Hohenzollern und beherrschte die Landschaft am Zusammenfluss von Rotem und Weißem Main. Im Zweiten Markgrafenkrieg wurde Kulmbach am 26. November 1553 niedergebrannt; im folgenden Jahr kapitulierte auch die Burg. Markgraf Georg Friedrich ließ die Anlage ab 1557 nach Plänen Caspar Vischers zu einer repräsentativen Renaissance-Residenz mit mächtigen Befestigungen ausbauen. Der arkadengeschmückte Schöne Hof zählt zu den eindrucksvollen Renaissancehöfen Deutschlands. Unterhalb der Burg blieb eine historische Altstadt mit Fachwerkhäusern, Rokoko-Rathaus und Luitpoldbrunnen erhalten. Kulmbach ist außerdem für seine Brautradition bekannt. Im Mönchshof befinden sich heute das Bayerische Brauerei- und Bäckereimuseum sowie das Deutsche Gewürzmuseum. Die Plassenburg beherbergt mehrere Museen, darunter das weltberühmte Zinnfigurenmuseum, und bietet Ausblicke auf die Stadt und Oberfrankens Landschaft.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Plassenburg beherbergt das Deutsche Zinnfigurenmuseum, das die Stadt als weltweit größtes seiner Art bezeichnet.",
    "imageAlt": "Plassenburg, die Renaissancefestung über der historischen Stadt Kulmbach",
    "back": "Zurück zum Oberfranken-Guide"
  },
  "en": {
    "locale": "en_US",
    "region": "Upper Franconia",
    "country": "Germany",
    "title": "Kulmbach – a margravial town beneath Plassenburg Renaissance fortress | Europe Explorer",
    "description": "Discover Kulmbach in Upper Franconia: Plassenburg fortress, half-timbered old town, Rococo town hall and its brewing and museum heritage.",
    "kicker": "Upper Franconia · Hohenzollern heritage, fortress and beer culture",
    "lead": "Kulmbach pairs a charming historic centre with mighty Plassenburg, a Renaissance fortress above the confluence of the Red and White Main.",
    "support": "Explore Plassenburg, the old town, market square, museums and more in Kulmbach on the interactive Europe Explorer map.",
    "cta": "Discover Kulmbach on the map",
    "storyTitle": "A margravial town beneath a Hohenzollern fortress",
    "story": "Kulmbach grew beneath the Plassenburg, the imposing fortress that still defines the town’s skyline. Kulmbach is first recorded between 1027 and 1040, while the castle appears in documents in 1135. For centuries Plassenburg served as a seat of the Franconian Hohenzollerns, overlooking the countryside where the Red and White Main meet. During the Second Margrave War, Kulmbach was burned on 26 November 1553; the fortress surrendered the following year. From 1557, Margrave Georg Friedrich commissioned architect Caspar Vischer to rebuild it as a prestigious Renaissance residence with formidable defences. Its arcaded Schöner Hof is among Germany’s notable Renaissance courtyards. Below the castle, the old town retains half-timbered houses, a Rococo town hall and the Luitpold Fountain. Kulmbach also developed a lasting brewing tradition. The historic Mönchshof complex now houses the Bavarian Brewery and Bakery Museum and the German Spice Museum. Plassenburg itself contains several museums, including the celebrated world’s largest tin-figure museum, while its terraces offer sweeping views over the town and Upper Franconian landscape.",
    "factLabel": "Did you know?",
    "fact": "Plassenburg houses the German Tin Figure Museum, described by the town as the largest of its kind in the world.",
    "imageAlt": "Plassenburg Renaissance fortress above the historic town of Kulmbach",
    "back": "Back to the Upper Franconia guide"
  },
  "es": {
    "locale": "es_ES",
    "region": "Alta Franconia",
    "country": "Alemania",
    "title": "Kulmbach – ciudad de los margraves bajo la fortaleza renacentista Plassenburg | Europe Explorer",
    "description": "Descubre Kulmbach, en Alta Franconia: Plassenburg, el casco antiguo de entramado, el ayuntamiento rococó y su cultura cervecera y museística.",
    "kicker": "Alta Franconia · herencia Hohenzollern, fortaleza y cerveza",
    "lead": "Kulmbach combina un encantador centro histórico con la imponente Plassenburg, fortaleza renacentista sobre la confluencia de los ríos Meno Rojo y Blanco.",
    "support": "Explora Plassenburg, el casco antiguo, la plaza del mercado, los museos y otros lugares de Kulmbach en el mapa interactivo de Europe Explorer.",
    "cta": "Descubrir Kulmbach en el mapa",
    "storyTitle": "La ciudad de los margraves bajo la fortaleza Hohenzollern",
    "story": "Kulmbach creció al pie de Plassenburg, la imponente fortaleza que aún define el perfil de la ciudad. Kulmbach aparece por primera vez en documentos entre 1027 y 1040, mientras que Plassenburg se menciona en 1135. Durante siglos fue sede de los Hohenzollern de Franconia y dominó el paisaje donde confluyen los ríos Meno Rojo y Meno Blanco. En la Segunda Guerra de los Margraves, Kulmbach fue incendiada el 26 de noviembre de 1553 y la fortaleza capituló al año siguiente. Desde 1557, el margrave Georg Friedrich encargó al arquitecto Caspar Vischer reconstruirla como una residencia renacentista representativa, rodeada de poderosas defensas. Su patio porticado, el Schöner Hof, destaca entre los patios renacentistas alemanes. A los pies del castillo, el casco antiguo conserva casas entramadas, el ayuntamiento rococó y la fuente Luitpold. Kulmbach también mantiene una larga tradición cervecera. El histórico Mönchshof alberga hoy el Museo Bávaro de la Cerveza y la Panadería y el Museo Alemán de las Especias. Plassenburg reúne varios museos, incluido el célebre museo de figuras de estaño, y sus terrazas ofrecen vistas sobre la ciudad y la Alta Franconia.",
    "factLabel": "¿Sabías que…?",
    "fact": "Plassenburg alberga el Museo Alemán de Figuras de Estaño, que la ciudad presenta como el mayor del mundo en su especialidad.",
    "imageAlt": "Plassenburg, fortaleza renacentista sobre la histórica ciudad de Kulmbach",
    "back": "Volver a la guía de Alta Franconia"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Haute-Franconie",
    "country": "Allemagne",
    "title": "Kulmbach – ville des margraves sous la forteresse Renaissance de Plassenburg | Europe Explorer",
    "description": "Découvrez Kulmbach en Haute-Franconie : Plassenburg, vieille ville à colombages, hôtel de ville rococo et traditions brassicoles et muséales.",
    "kicker": "Haute-Franconie · héritage Hohenzollern, forteresse et culture de la bière",
    "lead": "Kulmbach associe un charmant centre historique à la puissante Plassenburg, forteresse Renaissance dominant la confluence du Main Rouge et du Main Blanc.",
    "support": "Explorez Plassenburg, la vieille ville, la place du marché, les musées et d’autres lieux de Kulmbach sur la carte interactive Europe Explorer.",
    "cta": "Découvrir Kulmbach sur la carte",
    "storyTitle": "La ville des margraves sous la forteresse des Hohenzollern",
    "story": "Kulmbach s’est développée au pied de la Plassenburg, l’imposante forteresse qui marque encore le paysage urbain. La ville est mentionnée pour la première fois entre 1027 et 1040, tandis que le château apparaît dans les sources en 1135. Pendant des siècles, la Plassenburg fut le siège des Hohenzollern franconiens et domina le territoire au confluent du Main Rouge et du Main Blanc. Lors de la seconde guerre des Margraves, Kulmbach fut incendiée le 26 novembre 1553 et la forteresse capitula l’année suivante. À partir de 1557, le margrave Georg Friedrich chargea l’architecte Caspar Vischer de reconstruire le site en résidence Renaissance prestigieuse, dotée de puissantes défenses. Sa cour à arcades, le Schöner Hof, compte parmi les cours Renaissance remarquables d’Allemagne. En contrebas, la vieille ville conserve maisons à colombages, hôtel de ville rococo et fontaine Luitpold. Kulmbach possède aussi une longue tradition brassicole. Le Mönchshof historique accueille aujourd’hui le musée bavarois de la bière et de la boulangerie ainsi que le musée allemand des épices. La Plassenburg abrite plusieurs musées, dont le célèbre musée des figurines en étain, et ses terrasses offrent des vues sur la ville et la Haute-Franconie.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La Plassenburg abrite le musée allemand des figurines en étain, présenté par la ville comme le plus grand au monde dans sa catégorie.",
    "imageAlt": "Plassenburg, forteresse Renaissance dominant la ville historique de Kulmbach",
    "back": "Retour au guide de Haute-Franconie"
  },
  "it": {
    "locale": "it_IT",
    "region": "Alta Franconia",
    "country": "Germania",
    "title": "Kulmbach – città dei margravi sotto la fortezza rinascimentale Plassenburg | Europe Explorer",
    "description": "Scopri Kulmbach in Alta Franconia: Plassenburg, centro storico a graticcio, municipio rococò e tradizioni birrarie e museali.",
    "kicker": "Alta Franconia · storia degli Hohenzollern, fortezza e cultura della birra",
    "lead": "Kulmbach unisce un grazioso centro storico alla possente Plassenburg, fortezza rinascimentale sopra la confluenza del Meno Rosso e del Meno Bianco.",
    "support": "Esplora Plassenburg, il centro storico, la piazza del mercato, i musei e altri luoghi di Kulmbach sulla mappa interattiva Europe Explorer.",
    "cta": "Scoprire Kulmbach sulla mappa",
    "storyTitle": "La città dei margravi ai piedi della fortezza degli Hohenzollern",
    "story": "Kulmbach si sviluppò ai piedi della Plassenburg, l’imponente fortezza che ancora oggi caratterizza il profilo della città. Kulmbach è citata per la prima volta tra il 1027 e il 1040, mentre il castello compare nei documenti nel 1135. Per secoli la Plassenburg fu sede degli Hohenzollern franconi e dominò il territorio alla confluenza del Meno Rosso e del Meno Bianco. Durante la seconda guerra dei Margravi, Kulmbach fu incendiata il 26 novembre 1553 e la fortezza capitolò l’anno seguente. Dal 1557 il margravio Georg Friedrich affidò all’architetto Caspar Vischer la ricostruzione in una prestigiosa residenza rinascimentale con poderose fortificazioni. Il cortile porticato Schöner Hof è tra i notevoli cortili rinascimentali tedeschi. Sotto il castello, il centro storico conserva case a graticcio, il municipio rococò e la fontana Luitpold. Kulmbach è famosa anche per la tradizione birraria. Nell’antico complesso Mönchshof si trovano oggi il Museo bavarese della birra e della panificazione e il Museo tedesco delle spezie. La Plassenburg ospita diversi musei, compreso il celebre museo delle figurine di stagno, e dalle terrazze si ammira la città e il paesaggio dell’Alta Franconia.",
    "factLabel": "Lo sapevi?",
    "fact": "La Plassenburg ospita il Museo tedesco delle figurine di stagno, definito dalla città il più grande al mondo nel suo genere.",
    "imageAlt": "Plassenburg, fortezza rinascimentale sopra la città storica di Kulmbach",
    "back": "Torna alla guida dell’Alta Franconia"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Opper-Franken",
    "country": "Duitsland",
    "title": "Kulmbach – markgravenstad onder de renaissancevesting Plassenburg | Europe Explorer",
    "description": "Ontdek Kulmbach in Opper-Franken: Plassenburg, de vakwerk-oude stad, het rococo-stadhuis en de traditie van bier en musea.",
    "kicker": "Opper-Franken · Hohenzollern-erfgoed, vesting en biercultuur",
    "lead": "Kulmbach combineert een sfeervolle historische binnenstad met de machtige Plassenburg, een renaissancevesting boven de samenvloeiing van de Rode en Witte Main.",
    "support": "Verken Plassenburg, de oude stad, het marktplein, musea en andere plekken in Kulmbach op de interactieve kaart van Europe Explorer.",
    "cta": "Kulmbach ontdekken op de kaart",
    "storyTitle": "De markgravenstad onder de Hohenzollernvesting",
    "story": "Kulmbach groeide aan de voet van de Plassenburg, de indrukwekkende vesting die nog altijd de skyline van de stad bepaalt. Kulmbach wordt voor het eerst vermeld tussen 1027 en 1040; de Plassenburg verschijnt in bronnen uit 1135. Eeuwenlang was het kasteel de zetel van de Frankische Hohenzollerns en beheerste het het landschap bij de samenvloeiing van de Rode en Witte Main. Tijdens de Tweede Markgravenoorlog werd Kulmbach op 26 november 1553 in brand gestoken; het fort capituleerde het jaar daarop. Vanaf 1557 liet markgraaf Georg Friedrich de vesting door architect Caspar Vischer herbouwen tot een prestigieuze renaissance-residentie met zware verdedigingswerken. De arcadenhof Schöner Hof behoort tot de bijzondere renaissancehoven van Duitsland. Beneden het kasteel bleef een historische binnenstad met vakwerkhuizen, het rococo-stadhuis en de Luitpoldfontein bewaard. Kulmbach heeft ook een lange biertraditie. In het historische Mönchshof bevinden zich tegenwoordig het Beierse Brouwerij- en Bakkerijmuseum en het Duitse Kruidenmuseum. De Plassenburg huisvest meerdere musea, waaronder het beroemde tinnenfigurenmuseum, en vanaf de terrassen kijk je uit over de stad en het landschap van Opper-Franken.",
    "factLabel": "Wist je dat?",
    "fact": "De Plassenburg huisvest het Duitse Tinnenfigurenmuseum, dat door de stad het grootste in zijn soort ter wereld wordt genoemd.",
    "imageAlt": "Plassenburg, renaissancevesting boven de historische stad Kulmbach",
    "back": "Terug naar de gids Opper-Franken"
  }
}

export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Kulmbach','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'Bavaria, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Kulmbach','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Kulmbach</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Kulmbach</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="2498" height="1666" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
