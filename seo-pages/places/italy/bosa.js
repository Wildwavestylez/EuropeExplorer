import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'
const SITE='https://europe-explorer.org',SLUG='/places/italy/bosa',ID='it-bosa',CENTER={lat:'40.2963',lon:'8.5030',zoom:'16'},LOCALES=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/14_662_Bosa%2C_Temo%2C_Castello_Malaspina.jpg?width=1200',filePage:'https://commons.wikimedia.org/wiki/File:14_662_Bosa,_Temo,_Castello_Malaspina.jpg',author:'Falk2',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
const COUNTRY={cs:'Itálie',de:'Italien',en:'Italy',es:'Italia',fr:'Italie',it:'Italia',nl:'Italië'}
function escapeHtml(v=''){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c])}
const T={
  "cs": {
    "locale": "cs_IT",
    "name": "Bosa",
    "title": "Bosa – barevné historické město u řeky Temo a hrad Malaspina | Europe Explorer",
    "description": "Objevte Bosu na západě Sardinie: barevné domy u řeky Temo, hrad Malaspina, staré koželužny i pobřeží Bosa Marina.",
    "kicker": "BOSA · BAREVNÉ MĚSTO ŘEKY TEMO",
    "lead": "Bosa se vine pod hradem Malaspina od pastelových domů na svahu až k nábřeží řeky Temo. Její historické uličky, staré koželužny a blízké západní pobřeží dávají Sardinii nečekaně říční a živou tvář.",
    "support": "Na mapě prozkoumáte hrad Malaspina, čtvrť Sa Costa, Ponte Vecchio, nábřeží Temo, historické centrum i cestu k Bosa Marina.",
    "cta": "Prozkoumat Bosu na mapě",
    "storyTitle": "Město pastelových domů, řeky a hradu nad Planargií",
    "story": "Bosa patří k nejvýraznějším městům západní Sardinie: její barevné domy se šplhají po svahu Serravalle a odrážejí se v řece Temo, která je jako jediná na ostrově splavná několik kilometrů do vnitrozemí. Nad čtvrtí Sa Costa se zvedá hrad Serravalle, známý jako Castello Malaspina. Jeho opevnění a kaple Nostra Signora de Sos Regnos Altos uchovávají středověké vrstvy města i pozoruhodný cyklus fresek. Dole podél řeky připomínají bývalé koželužny Sas Conzas dobu, kdy Bosa proslula zpracováním kůží; jejich průmyslové stavby dnes patří k charakteristickým památkám. Corso Vittorio Emanuele, katedrála Neposkvrněného početí a starý kamenný most vytvářejí kompaktní centrum, které se nejlépe poznává pěšky. Jen kousek od města se řeka otevírá směrem k moři, pláži Bosa Marina a skalnatému pobřeží s malými zátokami. Bosa spojuje historii Planargie, řemesla a přírodní scenérii bez velkoměstského ruchu.",
    "factLabel": "Věděli jste?",
    "fact": "Temo je jediná sardinská řeka splavná přibližně šest kilometrů od ústí do vnitrozemí.",
    "imageAlt": "Historické centrum Bosy, řeka Temo a hrad Malaspina na kopci Serravalle",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_IT",
    "name": "Bosa",
    "title": "Bosa – bunte Altstadt am Temo und Burg Malaspina | Europe Explorer",
    "description": "Entdecken Sie Bosa im Westen Sardiniens: farbige Häuser am Temo, die Burg Malaspina, historische Gerbereien und die Küste von Bosa Marina.",
    "kicker": "BOSA · FARBENFROHE STADT AM TEMO",
    "lead": "Bosa zieht sich unterhalb der Burg Malaspina von pastellfarbenen Häusern am Hang bis zum Ufer des Temo. Historische Gassen, alte Gerbereien und die nahe Westküste zeigen Sardinien von einer ungewöhnlich lebendigen Flussseite.",
    "support": "Auf der Karte entdecken Sie die Burg Malaspina, das Viertel Sa Costa, die Ponte Vecchio, die Uferpromenade am Temo, die Altstadt und den Weg nach Bosa Marina.",
    "cta": "Bosa auf der Karte entdecken",
    "storyTitle": "Pastellhäuser, Fluss und Burg über der Planargia",
    "story": "Bosa zählt zu den markantesten Orten im Westen Sardiniens: Farbige Häuser steigen am Hang von Serravalle hinauf und spiegeln sich im Temo, dem einzigen Fluss der Insel, der mehrere Kilometer landeinwärts schiffbar ist. Über dem Viertel Sa Costa erhebt sich die Burg Serravalle, bekannt als Castello Malaspina. Ihre Befestigungen und die Kapelle Nostra Signora de Sos Regnos Altos bewahren mittelalterliche Spuren und einen bemerkenswerten Freskenzyklus. Am Fluss erinnern die ehemaligen Gerbereien Sas Conzas an die Zeit, in der Bosa für die Lederverarbeitung bekannt war; ihre Industriegebäude gehören heute zum charakteristischen historischen Erbe. Der Corso Vittorio Emanuele, die Kathedrale der Unbefleckten Empfängnis und die alte Steinbrücke bilden ein kompaktes Zentrum, das sich am besten zu Fuß erkunden lässt. Nur wenige Kilometer entfernt öffnet sich der Fluss zum Meer, zum Strand von Bosa Marina und zu einer felsigen Küste mit kleinen Buchten. Bosa verbindet die Geschichte der Planargia, Handwerk und Landschaft ohne Großstadthektik.",
    "factLabel": "Schon gewusst?",
    "fact": "Der Temo ist der einzige sardische Fluss, der etwa sechs Kilometer vom Meer landeinwärts schiffbar ist.",
    "imageAlt": "Historische Altstadt von Bosa, der Fluss Temo und die Burg Malaspina auf dem Serravalle-Hügel",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_IT",
    "name": "Bosa",
    "title": "Bosa – colourful riverside town, Temo River and Malaspina Castle | Europe Explorer",
    "description": "Explore Bosa in western Sardinia: pastel houses along the Temo, Malaspina Castle, historic tanneries and the coast around Bosa Marina.",
    "kicker": "BOSA · COLOURFUL TOWN ON THE TEMO",
    "lead": "Bosa unfolds beneath Malaspina Castle, from pastel houses climbing the hillside to the banks of the Temo River. Its historic lanes, old tanneries and nearby western coast give Sardinia a distinctive riverside character.",
    "support": "Explore Malaspina Castle, the Sa Costa quarter, Ponte Vecchio, the Temo waterfront, the historic centre and the route towards Bosa Marina on the map.",
    "cta": "Explore Bosa on the map",
    "storyTitle": "Pastel houses, a river and a castle above Planargia",
    "story": "Bosa is one of western Sardinia’s most distinctive towns. Colourful houses climb the slopes of Serravalle and reflect in the Temo, the island’s only river navigable for several kilometres inland. Above the Sa Costa quarter stands Serravalle Castle, better known as Castello Malaspina. Its fortifications and the chapel of Nostra Signora de Sos Regnos Altos preserve medieval layers of the town and a remarkable fresco cycle. Along the river, the former Sas Conzas tanneries recall the period when Bosa was known for leather processing; their industrial buildings are now part of its characteristic heritage. Corso Vittorio Emanuele, the Cathedral of the Immaculate Conception and the old stone bridge form a compact centre best explored on foot. Just beyond town, the river opens towards the sea, Bosa Marina beach and a rugged coastline dotted with small coves. Bosa brings together Planargia’s history, crafts and scenery without the bustle of a large city.",
    "factLabel": "Did you know?",
    "fact": "The Temo is Sardinia’s only river navigable for roughly six kilometres inland from its mouth.",
    "imageAlt": "Bosa’s historic centre, the Temo River and Malaspina Castle on Serravalle hill",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_IT",
    "name": "Bosa",
    "title": "Bosa – ciudad colorida junto al río Temo y el castillo Malaspina | Europe Explorer",
    "description": "Descubre Bosa, en el oeste de Cerdeña: casas de colores junto al Temo, el castillo Malaspina, antiguas tenerías y la costa de Bosa Marina.",
    "kicker": "BOSA · CIUDAD COLORIDA JUNTO AL TEMO",
    "lead": "Bosa se extiende bajo el castillo Malaspina, desde las casas pastel que trepan por la ladera hasta la orilla del río Temo. Sus callejuelas históricas, antiguas tenerías y la cercana costa occidental muestran una Cerdeña de carácter fluvial y vibrante.",
    "support": "Explora en el mapa el castillo Malaspina, el barrio de Sa Costa, el Ponte Vecchio, la ribera del Temo, el centro histórico y el camino hacia Bosa Marina.",
    "cta": "Explorar Bosa en el mapa",
    "storyTitle": "Casas pastel, un río y un castillo sobre Planargia",
    "story": "Bosa es uno de los lugares más singulares del oeste de Cerdeña. Las casas de colores ascienden por la colina de Serravalle y se reflejan en el Temo, el único río de la isla navegable varios kilómetros tierra adentro. Sobre el barrio de Sa Costa se alza el castillo de Serravalle, conocido como Castello Malaspina. Sus fortificaciones y la capilla de Nostra Signora de Sos Regnos Altos conservan huellas medievales y un notable ciclo de frescos. Junto al río, las antiguas tenerías Sas Conzas recuerdan la época en que Bosa destacó por el trabajo del cuero; sus edificios industriales forman hoy parte de su patrimonio característico. Corso Vittorio Emanuele, la catedral de la Inmaculada Concepción y el viejo puente de piedra componen un centro compacto que invita a recorrerlo a pie. A pocos kilómetros, el río se abre al mar, a la playa de Bosa Marina y a una costa rocosa salpicada de pequeñas calas. Bosa reúne historia de Planargia, artesanía y paisaje sin el bullicio de una gran ciudad.",
    "factLabel": "¿Sabías que…?",
    "fact": "El Temo es el único río de Cerdeña navegable unos seis kilómetros desde su desembocadura hacia el interior.",
    "imageAlt": "Centro histórico de Bosa, río Temo y castillo Malaspina en la colina de Serravalle",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_IT",
    "name": "Bosa",
    "title": "Bosa – ville colorée au bord du Temo et château Malaspina | Europe Explorer",
    "description": "Découvrez Bosa, dans l’ouest de la Sardaigne : maisons pastel le long du Temo, château Malaspina, anciennes tanneries et côte de Bosa Marina.",
    "kicker": "BOSA · VILLE COLORÉE AU BORD DU TEMO",
    "lead": "Bosa s’étire sous le château Malaspina, des maisons pastel accrochées à la colline jusqu’aux rives du Temo. Ses ruelles historiques, ses anciennes tanneries et la côte occidentale toute proche donnent à la Sardaigne un visage fluvial et vivant.",
    "support": "Explorez sur la carte le château Malaspina, le quartier Sa Costa, le Ponte Vecchio, les berges du Temo, le centre historique et la route vers Bosa Marina.",
    "cta": "Explorer Bosa sur la carte",
    "storyTitle": "Maisons pastel, rivière et château au-dessus de la Planargia",
    "story": "Bosa est l’une des villes les plus singulières de l’ouest de la Sardaigne. Ses maisons colorées grimpent sur les pentes de Serravalle et se reflètent dans le Temo, seul fleuve de l’île navigable sur plusieurs kilomètres vers l’intérieur. Au-dessus du quartier Sa Costa se dresse le château de Serravalle, connu sous le nom de Castello Malaspina. Ses fortifications et la chapelle Nostra Signora de Sos Regnos Altos conservent des traces médiévales et un remarquable cycle de fresques. Le long du fleuve, les anciennes tanneries Sas Conzas rappellent l’époque où Bosa était réputée pour le travail du cuir ; leurs bâtiments industriels font aujourd’hui partie de son patrimoine caractéristique. Le Corso Vittorio Emanuele, la cathédrale de l’Immaculée Conception et le vieux pont de pierre forment un centre compact à découvrir à pied. À quelques kilomètres, le fleuve rejoint la mer, la plage de Bosa Marina et une côte rocheuse ponctuée de petites criques. Bosa réunit histoire de la Planargia, artisanat et paysages sans l’agitation d’une grande ville.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le Temo est le seul fleuve sarde navigable sur environ six kilomètres depuis son embouchure vers l’intérieur.",
    "imageAlt": "Centre historique de Bosa, fleuve Temo et château Malaspina sur la colline de Serravalle",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "name": "Bosa",
    "title": "Bosa – borgo colorato sul Temo e castello Malaspina | Europe Explorer",
    "description": "Scopri Bosa nella Sardegna occidentale: case colorate lungo il Temo, castello Malaspina, antiche concerie e costa di Bosa Marina.",
    "kicker": "BOSA · BORGO COLORATO SUL TEMO",
    "lead": "Bosa si distende sotto il castello Malaspina, dalle case pastello che salgono sul pendio fino alle rive del fiume Temo. Vicoli storici, antiche concerie e la vicina costa occidentale regalano alla Sardegna un volto fluviale e vivace.",
    "support": "Esplora sulla mappa il castello Malaspina, il quartiere Sa Costa, il Ponte Vecchio, il lungofiume del Temo, il centro storico e la strada verso Bosa Marina.",
    "cta": "Esplora Bosa sulla mappa",
    "storyTitle": "Case pastello, un fiume e un castello sopra la Planargia",
    "story": "Bosa è uno dei centri più caratteristici della Sardegna occidentale. Le case colorate salgono sulle pendici di Serravalle e si riflettono nel Temo, l’unico fiume dell’isola navigabile per alcuni chilometri verso l’interno. Sopra il quartiere Sa Costa sorge il castello di Serravalle, noto come Castello Malaspina. Le fortificazioni e la cappella di Nostra Signora de Sos Regnos Altos conservano tracce medievali e un notevole ciclo di affreschi. Lungo il fiume, le antiche concerie Sas Conzas ricordano il periodo in cui Bosa era famosa per la lavorazione delle pelli; i loro edifici industriali fanno oggi parte del patrimonio cittadino. Corso Vittorio Emanuele, la cattedrale dell’Immacolata Concezione e il vecchio ponte in pietra formano un centro compatto da esplorare a piedi. Poco fuori, il fiume si apre verso il mare, la spiaggia di Bosa Marina e una costa rocciosa punteggiata di piccole cale. Bosa unisce storia della Planargia, artigianato e paesaggi senza il ritmo di una grande città.",
    "factLabel": "Lo sapevi?",
    "fact": "Il Temo è l’unico fiume sardo navigabile per circa sei chilometri dalla foce verso l’interno.",
    "imageAlt": "Centro storico di Bosa, fiume Temo e castello Malaspina sulla collina di Serravalle",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_IT",
    "name": "Bosa",
    "title": "Bosa – kleurrijk stadje aan de Temo en kasteel Malaspina | Europe Explorer",
    "description": "Ontdek Bosa in westelijk Sardinië: pastelkleurige huizen langs de Temo, kasteel Malaspina, oude leerlooierijen en de kust bij Bosa Marina.",
    "kicker": "BOSA · KLEURRIJKE STAD AAN DE TEMO",
    "lead": "Bosa strekt zich onder kasteel Malaspina uit, van pastelkleurige huizen op de helling tot de oevers van de rivier Temo. Historische steegjes, oude leerlooierijen en de nabijgelegen westkust geven Sardinië een levendig rivierkarakter.",
    "support": "Bekijk op de kaart kasteel Malaspina, de wijk Sa Costa, de Ponte Vecchio, de Temo-oever, het historische centrum en de route naar Bosa Marina.",
    "cta": "Ontdek Bosa op de kaart",
    "storyTitle": "Pastelhuizen, een rivier en een kasteel boven Planargia",
    "story": "Bosa is een van de meest karakteristieke plaatsen in westelijk Sardinië. Kleurrijke huizen klimmen tegen de hellingen van Serravalle op en weerspiegelen in de Temo, de enige rivier op het eiland die enkele kilometers landinwaarts bevaarbaar is. Boven de wijk Sa Costa staat het kasteel Serravalle, beter bekend als Castello Malaspina. De vestingwerken en de kapel Nostra Signora de Sos Regnos Altos bewaren middeleeuwse sporen en een bijzondere fresco-cyclus. Langs de rivier herinneren de voormalige leerlooierijen Sas Conzas aan de tijd waarin Bosa bekendstond om leerbewerking; hun industriële gebouwen zijn nu onderdeel van het karakteristieke erfgoed. Corso Vittorio Emanuele, de kathedraal van de Onbevlekte Ontvangenis en de oude stenen brug vormen een compact centrum dat je het best te voet ontdekt. Even buiten de stad stroomt de rivier richting zee, het strand van Bosa Marina en een rotsachtige kust met kleine baaien. Bosa brengt de geschiedenis van Planargia, ambacht en landschap samen zonder de drukte van een grote stad.",
    "factLabel": "Wist je dat?",
    "fact": "De Temo is de enige Sardijnse rivier die vanaf de monding ongeveer zes kilometer landinwaarts bevaarbaar is.",
    "imageAlt": "Historisch centrum van Bosa, de rivier Temo en kasteel Malaspina op de heuvel Serravalle",
    "back": "Terug naar Europe Explorer"
  }
}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'IT',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){const lang=LOCALES.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():null;if(!lang)return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}});const t=T[lang],canonical=SITE+'/'+lang+SLUG,alternates=LOCALES.map(c=>'<link rel="alternate" hreflang="'+c+'" href="'+SITE+'/'+c+SLUG+'">').join('\\n'),languageLinks=LOCALES.map(c=>'<a href="/'+c+SLUG+'" hreflang="'+c+'" lang="'+c+'"'+(c===lang?' aria-current="page" class="active"':'')+'>'+c.toUpperCase()+'</a>').join('');const jsonLd=[{'@context':'https://schema.org','@type':'City',name:t.name,alternateName:[t.name+', Sardinia',t.name+', Italy'],containedInPlace:{'@type':'AdministrativeArea',name:'Sardegna'},description:t.description,url:canonical},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/italy'},{'@type':'ListItem',position:2,name:lang==='cs'?'Sardinie':lang==='de'?'Sardinien':lang==='en'?'Sardinia':lang==='es'?'Cerdeña':lang==='fr'?'Sardaigne':lang==='it'?'Sardegna':'Sardinië',item:SITE+'/'+lang+'/places/italy/sardegna'},{'@type':'ListItem',position:3,name:t.name,item:canonical}]}];const relatedHtml=await destinationDiscoveryHtml(lang,ID);const breadcrumb='<nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/italy">'+escapeHtml(COUNTRY[lang])+'</a> / <a href="/'+lang+'/places/italy/sardegna">'+escapeHtml(lang==='cs'?'Sardinie':lang==='de'?'Sardinien':lang==='en'?'Sardinia':lang==='es'?'Cerdeña':lang==='fr'?'Sardaigne':lang==='it'?'Sardegna':'Sardinië')+'</a> / <span aria-current="page">'+escapeHtml(t.name)+'</span></nav>';const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.kicker{color:#9aabb7;margin:0 0 18px}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><p class="kicker">${escapeHtml(t.kicker)}</p><h1>${escapeHtml(t.name)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>${relatedHtml}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
