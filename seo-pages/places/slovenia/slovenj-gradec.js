import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'
const SITE='https://europe-explorer.org', SLUG='/places/slovenia/slovenj-gradec', ID='si-slovenj-gradec'
const CENTER={lat:'46.5091',lon:'15.0792',zoom:'16'}, LANGS=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Slovenj_Gradec%2C_Trg_svobode_and_St._Elizabeth_church.jpg?width=1800',filePage:'https://commons.wikimedia.org/wiki/File:Slovenj_Gradec,_Trg_svobode_and_St._Elizabeth_church.jpg',author:'Ajznponar',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
const REGION='/places/slovenia/koroska', COUNTRY='/places/slovenia'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const mapUrl=l=> '/?view=map&country=SI&lang='+l+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom
const T={
  "cs": {
    "locale": "cs_SI",
    "country": "Slovinsko",
    "region": "Koroška",
    "title": "Slovenj Gradec – historické srdce Korošky, umění a Hugo Wolf | Europe Explorer",
    "description": "Poznejte Slovenj Gradec, historické město Korošky s kostelem sv. Alžběty, středověkým jádrem, muzei a rodným domem skladatele Huga Wolfa.",
    "kicker": "Korošské město s gotickými kostely, uměním a hudebním příběhem",
    "lead": "Slovenj Gradec uchovává středověké městské jádro a spojuje příběh Korošky s výtvarným uměním, muzei i skladatelem Hugem Wolfem.",
    "storyTitle": "Středověké náměstí, kostely a hudební paměť Korošky",
    "story": "Slovenj Gradec se rozvíjel v údolí Mislinji mezi Pohorjem a horou Uršlja gora. První písemná zmínka pochází z roku 1091 a městská práva získal roku 1267. Historické centrum si zachovalo původní půdorys někdejšího opevněného města. Nejstarší stavbou je kostel sv. Alžběty, vysvěcený roku 1251; nedaleký kostel sv. Ducha uchovává významné pozdně středověké fresky. Bývalá radnice dnes hostí Korošské regionální muzeum a galerii výtvarného umění, další kulturní stopou je zámek Rotenturn. Ve městě se roku 1860 narodil skladatel Hugo Wolf, jehož rodný dům slouží jako pamětní muzeum. Roku 1989 získal Slovenj Gradec čestný titul Město posel míru OSN. Za historickými ulicemi se otevírá krajina lesů a horských cest.",
    "factLabel": "Věděli jste?",
    "fact": "Slovenj Gradec získal v roce 1989 čestný titul Město posel míru OSN.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické centrum, kulturní památky i okolní krajinu podle dostupného pokrytí.",
    "cta": "Prozkoumat Slovenj Gradec na mapě",
    "back": "Zpět na Slovinsko",
    "imageAlt": "Náměstí Trg svobode a kostel sv. Alžběty ve Slovenj Gradci"
  },
  "de": {
    "locale": "de_SI",
    "country": "Slowenien",
    "region": "Koroška",
    "title": "Slovenj Gradec – historisches Herz der Koroška, Kunst und Hugo Wolf | Europe Explorer",
    "description": "Entdecken Sie Slovenj Gradec mit mittelalterlichem Stadtkern, Elisabethkirche, Museen und dem Geburtshaus von Hugo Wolf.",
    "kicker": "Koroška-Stadt mit gotischen Kirchen, Kunst und Musikgeschichte",
    "lead": "Slovenj Gradec bewahrt seinen mittelalterlichen Stadtkern und verbindet die Geschichte der Koroška mit Kunst, Museen und Hugo Wolf.",
    "storyTitle": "Mittelalterlicher Stadtkern, Kirchen und musikalisches Erbe",
    "story": "Slovenj Gradec entwickelte sich im Mislinja-Tal zwischen Pohorje und Uršlja Gora. Erstmals erwähnt wurde der Ort 1091, Stadtrechte erhielt er 1267. Die Altstadt bewahrt den Grundriss der einst befestigten Siedlung. Das älteste Gebäude ist die 1251 geweihte Elisabethkirche; die nahe Heiliggeistkirche besitzt bedeutende spätmittelalterliche Fresken. Im ehemaligen Rathaus befinden sich heute das Regionalmuseum der Koroška und eine Kunstgalerie, auch das Herrenhaus Rotenturn prägt das kulturelle Erbe. 1860 wurde hier der Komponist Hugo Wolf geboren; sein Geburtshaus ist heute ein Gedenkmuseum. 1989 erhielt Slovenj Gradec den Ehrentitel UN-Friedensbotschafterstadt. Hinter den historischen Gassen beginnen Waldlandschaften und Bergwege.",
    "factLabel": "Schon gewusst?",
    "fact": "Slovenj Gradec erhielt 1989 den Ehrentitel UN-Friedensbotschafterstadt.",
    "support": "Entdecken Sie Altstadt, kulturelle Sehenswürdigkeiten und Umgebung auf der Europe-Explorer-Karte entsprechend der Kartenabdeckung.",
    "cta": "Slovenj Gradec auf der Karte entdecken",
    "back": "Zurück zu Slowenien",
    "imageAlt": "Trg svobode und die Elisabethkirche in Slovenj Gradec"
  },
  "en": {
    "locale": "en_SI",
    "country": "Slovenia",
    "region": "Koroška",
    "title": "Slovenj Gradec – historic heart of Koroška, art and Hugo Wolf | Europe Explorer",
    "description": "Explore Slovenj Gradec, with its medieval centre, St Elizabeth’s Church, museums and composer Hugo Wolf’s birthplace.",
    "kicker": "A Koroška town of Gothic churches, art and musical heritage",
    "lead": "Slovenj Gradec preserves its medieval centre and brings Koroška’s history together with art, museums and composer Hugo Wolf.",
    "storyTitle": "Medieval streets, historic churches and Koroška’s cultural memory",
    "story": "Slovenj Gradec grew in the Mislinja Valley between Pohorje and Mount Uršlja Gora. First recorded in 1091, it received town rights in 1267. Its old centre retains the plan of a once-walled settlement. The oldest building is St Elizabeth’s Church, consecrated in 1251; nearby, the Church of the Holy Spirit preserves important late-medieval frescoes. The former town hall now houses the Koroška Regional Museum and a fine-art gallery, while Rotenturn Manor adds another layer to the town’s heritage. Composer Hugo Wolf was born here in 1860, and his birthplace is now a memorial museum. In 1989 Slovenj Gradec received the honorary title UN Messenger of Peace. Beyond its historic streets lie forested hills, mountain trails and the wider landscapes of Koroška.",
    "factLabel": "Did you know?",
    "fact": "In 1989 Slovenj Gradec received the honorary title UN Messenger of Peace.",
    "support": "Explore the historic centre, cultural landmarks and surrounding landscape on the Europe Explorer map, according to current coverage.",
    "cta": "Explore Slovenj Gradec on the map",
    "back": "Back to Slovenia",
    "imageAlt": "Trg svobode square and St Elizabeth’s Church in Slovenj Gradec"
  },
  "es": {
    "locale": "es_SI",
    "country": "Eslovenia",
    "region": "Koroška",
    "title": "Slovenj Gradec – corazón histórico de Koroška, arte y Hugo Wolf | Europe Explorer",
    "description": "Descubre Slovenj Gradec, con su centro medieval, iglesia de Santa Isabel, museos y casa natal de Hugo Wolf.",
    "kicker": "Ciudad de Koroška con iglesias góticas, arte y legado musical",
    "lead": "Slovenj Gradec conserva su centro medieval y reúne la historia de Koroška con el arte, los museos y Hugo Wolf.",
    "storyTitle": "Calles medievales, iglesias históricas y memoria cultural",
    "story": "Slovenj Gradec creció en el valle de Mislinja, entre Pohorje y el monte Uršlja Gora. Se menciona por primera vez en 1091 y obtuvo derechos de ciudad en 1267. El casco antiguo conserva el trazado de la antigua población amurallada. Su edificio más antiguo es la iglesia de Santa Isabel, consagrada en 1251; la cercana iglesia del Espíritu Santo guarda frescos tardomedievales. El antiguo ayuntamiento alberga el Museo Regional de Koroška y una galería de arte, mientras que la mansión Rotenturn completa el patrimonio local. Hugo Wolf nació aquí en 1860 y su casa natal funciona como museo memorial. En 1989, Slovenj Gradec recibió el título honorífico de Ciudad Mensajera de la Paz de la ONU. Más allá de sus calles se extienden bosques y rutas de montaña.",
    "factLabel": "¿Sabías que…?",
    "fact": "En 1989 Slovenj Gradec recibió el título de Ciudad Mensajera de la Paz de la ONU.",
    "support": "Explora el centro histórico, sus lugares culturales y el paisaje cercano en el mapa de Europe Explorer, según su cobertura.",
    "cta": "Explorar Slovenj Gradec en el mapa",
    "back": "Volver a Eslovenia",
    "imageAlt": "La plaza Trg svobode y la iglesia de Santa Isabel"
  },
  "fr": {
    "locale": "fr_SI",
    "country": "Slovénie",
    "region": "Koroška",
    "title": "Slovenj Gradec – cœur historique de la Koroška, art et Hugo Wolf | Europe Explorer",
    "description": "Découvrez Slovenj Gradec, son centre médiéval, l’église Sainte-Élisabeth, ses musées et la maison natale de Hugo Wolf.",
    "kicker": "Ville de Koroška aux églises gothiques, à l’art et à l’héritage musical",
    "lead": "Slovenj Gradec préserve son centre médiéval et relie l’histoire de la Koroška à l’art, aux musées et à Hugo Wolf.",
    "storyTitle": "Ruelles médiévales, églises anciennes et mémoire culturelle",
    "story": "Slovenj Gradec s’est développé dans la vallée de la Mislinja, entre le Pohorje et le mont Uršlja Gora. Mentionnée en 1091, la ville obtient ses droits urbains en 1267. Son centre ancien conserve le plan de l’ancienne cité fortifiée. Le plus vieux bâtiment est l’église Sainte-Élisabeth, consacrée en 1251 ; l’église du Saint-Esprit abrite d’importantes fresques médiévales. L’ancien hôtel de ville accueille le musée régional de Koroška et une galerie d’art, tandis que le manoir Rotenturn témoigne du passé local. Hugo Wolf est né ici en 1860 ; sa maison natale est devenue un musée. En 1989, Slovenj Gradec a reçu le titre honorifique de Ville messagère de la paix de l’ONU. Au-delà des ruelles historiques s’étendent forêts et sentiers de montagne.",
    "factLabel": "Le saviez-vous ?",
    "fact": "En 1989, Slovenj Gradec a reçu le titre honorifique de Ville messagère de la paix de l’ONU.",
    "support": "Explorez le centre historique, les sites culturels et les paysages voisins sur la carte Europe Explorer selon la couverture actuelle.",
    "cta": "Explorer Slovenj Gradec sur la carte",
    "back": "Retour à la Slovénie",
    "imageAlt": "La place Trg svobode et l’église Sainte-Élisabeth"
  },
  "it": {
    "locale": "it_SI",
    "country": "Slovenia",
    "region": "Koroška",
    "title": "Slovenj Gradec – cuore storico della Koroška, arte e Hugo Wolf | Europe Explorer",
    "description": "Scopri Slovenj Gradec con il centro medievale, la chiesa di Santa Elisabetta, i musei e la casa natale di Hugo Wolf.",
    "kicker": "Città della Koroška tra chiese gotiche, arte e storia musicale",
    "lead": "Slovenj Gradec conserva il centro medievale e unisce la storia della Koroška all’arte, ai musei e a Hugo Wolf.",
    "storyTitle": "Strade medievali, chiese storiche e memoria culturale",
    "story": "Slovenj Gradec si sviluppò nella valle della Mislinja, tra Pohorje e l’Uršlja Gora. Citata per la prima volta nel 1091, ottenne i diritti cittadini nel 1267. Il centro storico conserva la pianta dell’antico insediamento fortificato. L’edificio più antico è la chiesa di Santa Elisabetta, consacrata nel 1251; la chiesa dello Spirito Santo custodisce affreschi tardomedievali. L’antico municipio ospita il Museo regionale della Koroška e una galleria d’arte, mentre il palazzo Rotenturn arricchisce il patrimonio cittadino. Hugo Wolf nacque qui nel 1860 e la sua casa natale è oggi un museo. Nel 1989 Slovenj Gradec ricevette il titolo onorario di Città messaggera di pace dell’ONU. Oltre le vie storiche si aprono boschi e sentieri montani.",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 1989 Slovenj Gradec ricevette il titolo di Città messaggera di pace dell’ONU.",
    "support": "Esplora il centro storico, i luoghi culturali e i paesaggi vicini sulla mappa Europe Explorer secondo la copertura disponibile.",
    "cta": "Esplora Slovenj Gradec sulla mappa",
    "back": "Torna alla Slovenia",
    "imageAlt": "Piazza Trg svobode e chiesa di Santa Elisabetta"
  },
  "nl": {
    "locale": "nl_SI",
    "country": "Slovenië",
    "region": "Koroška",
    "title": "Slovenj Gradec – historisch hart van Koroška, kunst en Hugo Wolf | Europe Explorer",
    "description": "Ontdek Slovenj Gradec met zijn middeleeuwse centrum, Sint-Elisabethkerk, musea en geboortehuis van Hugo Wolf.",
    "kicker": "Koroška-stad met gotische kerken, kunst en muzikaal erfgoed",
    "lead": "Slovenj Gradec bewaart zijn middeleeuwse centrum en verbindt de geschiedenis van Koroška met kunst, musea en Hugo Wolf.",
    "storyTitle": "Middeleeuwse straten, historische kerken en culturele herinnering",
    "story": "Slovenj Gradec ontwikkelde zich in het Mislinja-dal tussen Pohorje en de berg Uršlja Gora. De plaats wordt voor het eerst genoemd in 1091 en kreeg stadsrechten in 1267. Het oude centrum heeft de plattegrond van de vroegere ommuurde stad behouden. Het oudste gebouw is de Sint-Elisabethkerk, ingewijd in 1251; de Heilige-Geestkerk bewaart belangrijke laatmiddeleeuwse fresco’s. Het voormalige stadhuis huisvest nu het regionale museum van Koroška en een kunstgalerie, terwijl Rotenturn ook deel uitmaakt van het erfgoed. Hugo Wolf werd hier in 1860 geboren; zijn geboortehuis is tegenwoordig een herdenkingsmuseum. In 1989 kreeg Slovenj Gradec de eretitel VN-Vredesboodschapperstad. Buiten de historische straten liggen bossen en bergpaden.",
    "factLabel": "Wist je dat?",
    "fact": "In 1989 kreeg Slovenj Gradec de eretitel VN-Vredesboodschapperstad.",
    "support": "Ontdek het historische centrum, culturele bezienswaardigheden en landschap op de Europe Explorer-kaart volgens de beschikbare dekking.",
    "cta": "Ontdek Slovenj Gradec op de kaart",
    "back": "Terug naar Slovenië",
    "imageAlt": "Trg svobode en de Sint-Elisabethkerk in Slovenj Gradec"
  }
};
export async function onRequestGet({params}){const lang=LANGS.includes(params.lang)?params.lang:'en',t=T[lang],canonical=SITE+'/'+lang+SLUG;const alternates=LANGS.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join(''),languageLinks=LANGS.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Slovenj Gradec','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'Koroška, Slovenia'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION},{'@type':'ListItem','position':3,'name':'Slovenj Gradec','item':canonical}]}]};const crumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION+'">'+esc(t.region)+'</a> · <span aria-current="page">Slovenj Gradec</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.languages{display:flex;gap:3px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace}.languages a.active{color:#f2a65a;background:#263647}.hero{padding:50px clamp(24px,8vw,130px);background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.foot{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin-top:18px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0;color:#91a2ae;font-size:11px}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9}.story p{font-size:15px;line-height:1.9;color:#b9c6cf}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;color:#81919d}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:38px}.story{padding:42px 24px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:32px 22px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px}.foot{flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span>EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${crumb}<div class="hero-grid"><div><div class="kicker">${esc(t.kicker)}</div><h1>Slovenj Gradec</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="2448" height="3264" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
