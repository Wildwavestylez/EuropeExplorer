import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/gunzenhausen'
const DESTINATION_ID='de-gunzenhausen'
const CENTER={lat:'49.11491',lon:'10.75528',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Gunzenhausen%2C_Rathausstra%C3%9Fe_und_Blasturm_.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Gunzenhausen,_Rathausstra%C3%9Fe_und_Blasturm_.jpg',author:'Dguendel',license:'CC BY 3.0',licenseUrl:'https://creativecommons.org/licenses/by/3.0/'}
const COUNTRY_PATH='/places/germany'
const REGION_PATH='/places/germany/mittelfranken'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Střední Franky",
    "country": "Německo",
    "title": "Gunzenhausen – historické město na římském Limesu a u Altmühlsee | Europe Explorer",
    "description": "Objevte Gunzenhausen: Blasturm, hrázděné historické centrum, římské dědictví Limesu a krajinu Fränkisches Seenland.",
    "kicker": "Střední Franky · město na Limesu a brána k jezerům",
    "lead": "Gunzenhausen vypráví příběh od římské hranice přes markraběcí město až po dnešní rekreační centrum Fränkisches Seenland. Historické věže a hrázděné domy stojí jen kousek od Altmühlsee.",
    "support": "Prozkoumejte staré město, Blasturm i okolí Altmühlsee na mapě Europe Exploreru.",
    "cta": "Objevit Gunzenhausen na mapě",
    "storyTitle": "Od římské hranice k městu jezer",
    "story": "Gunzenhausen leží v krajině, kde se historie a odpočinek potkávají přirozeně. První písemná zmínka pochází z roku 823, ale strategické místo u Altmühl bylo důležité už v římské době: město leží u Rétického Limesu, jehož pozůstatky jsou součástí světového dědictví UNESCO. Ve starém centru se zachoval dlouhý historický Marktplatz, hrázděné domy, části městských hradeb i věže, které kdysi střežily vstupy do města. Nejvýraznější z nich je 33 metrů vysoký Blasturm, jehož horní část vznikla roku 1603 a jehož bývalý byt věžného připomíná každodenní službu městského hlídače. Dějiny doplňuje markraběcí Hofgarten a barokní městské domy. Za hranicí ulic začíná Fränkisches Seenland a nedaleké Altmühlsee, dnes místo koupání, plachtění i cyklistických výletů. Gunzenhausen tak nabízí dvě tváře: živé historické město a otevřenou vodní krajinu.",
    "factLabel": "Věděli jste?",
    "fact": "Gunzenhausen leží u Rétického Limesu a Blasturm z roku 1603 dosahuje výšky 33 metrů.",
    "alt": "Blasturm a historická ulice Gunzenhausenu",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "region": "Mittelfranken",
    "country": "Deutschland",
    "title": "Gunzenhausen – historische Limesstadt am Altmühlsee | Europe Explorer",
    "description": "Entdecke Gunzenhausen mit Blasturm, Fachwerkaltstadt, römischem Limes-Erbe und der Seenlandschaft des Fränkischen Seenlands.",
    "kicker": "Mittelfranken · Limesstadt und Tor zum Seenland",
    "lead": "Gunzenhausen erzählt von der römischen Grenze über die Markgrafenzeit bis zum heutigen Erholungszentrum im Fränkischen Seenland. Historische Türme und Fachwerk liegen nur wenige Schritte vom Altmühlsee entfernt.",
    "support": "Entdecke Altstadt, Blasturm und Altmühlsee auf der Europe-Explorer-Karte.",
    "cta": "Gunzenhausen auf der Karte entdecken",
    "storyTitle": "Von der römischen Grenze zur Stadt am See",
    "story": "Gunzenhausen liegt in einer Landschaft, in der Geschichte und Erholung eng zusammengehören. Erstmals urkundlich erwähnt wurde der Ort 823; strategisch wichtig war die Lage an der Altmühl jedoch schon in römischer Zeit. Die Stadt liegt am Raetischen Limes, dessen Überreste zum UNESCO-Welterbe gehören. In der Altstadt prägen der langgestreckte historische Marktplatz, Fachwerkhäuser, Teile der Stadtmauer und Türme das Bild. Besonders markant ist der 33 Meter hohe Blasturm: Sein oberer Teil entstand 1603, und die frühere Türmerwohnung erinnert an den Alltag des städtischen Wächters. Der markgräfliche Hofgarten und barocke Bürgerhäuser ergänzen das historische Ensemble. Jenseits der Straßen beginnt das Fränkische Seenland mit dem nahen Altmühlsee, heute ein Ziel zum Baden, Segeln und Radfahren. Gunzenhausen vereint damit eine lebendige Altstadt und eine weite Wasserlandschaft.",
    "factLabel": "Schon gewusst?",
    "fact": "Gunzenhausen liegt am Raetischen Limes; der Blasturm aus dem Jahr 1603 ist 33 Meter hoch.",
    "alt": "Blasturm und historische Straße in Gunzenhausen",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_US",
    "region": "Middle Franconia",
    "country": "Germany",
    "title": "Gunzenhausen – historic Limes town by Lake Altmühl | Europe Explorer",
    "description": "Discover Gunzenhausen: the Blasturm tower, half-timbered old town, Roman Limes heritage and the lakes of Franconian Lake District.",
    "kicker": "Middle Franconia · Limes town and gateway to the lakes",
    "lead": "Gunzenhausen traces a story from the Roman frontier and the margraves to today’s recreation hub in the Franconian Lake District. Historic towers and timber-framed streets sit close to Lake Altmühl.",
    "support": "Explore the old town, Blasturm and Lake Altmühl on the Europe Explorer map.",
    "cta": "Explore Gunzenhausen on the map",
    "storyTitle": "From Roman frontier to lakeside town",
    "story": "Gunzenhausen sits in a landscape where history and leisure meet naturally. First recorded in 823, the town’s strategic position on the River Altmühl mattered already in Roman times. It lies by the Raetian Limes, whose remains form part of the UNESCO World Heritage site. The old centre is shaped by its long historic market street, half-timbered houses, sections of the town wall and towers that once guarded the gates. The most striking is the 33-metre Blasturm: its upper section dates to 1603, while the former tower keeper’s quarters recall the daily duties of a town watchman. The margrave’s court garden and Baroque town houses add another layer to the story. Beyond the streets begins the Franconian Lake District, with nearby Lake Altmühl now inviting visitors to swim, sail and cycle. Gunzenhausen offers both a lively historic town and a broad waterside landscape.",
    "factLabel": "Did you know?",
    "fact": "Gunzenhausen lies by the Raetian Limes, and its 1603 Blasturm tower rises 33 metres.",
    "alt": "Blasturm tower and historic street in Gunzenhausen",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "region": "Franconia Media",
    "country": "Alemania",
    "title": "Gunzenhausen – ciudad histórica del Limes junto al Altmühlsee | Europe Explorer",
    "description": "Descubre Gunzenhausen: la torre Blasturm, el casco antiguo con entramado de madera, el legado romano del Limes y los lagos de Franconia.",
    "kicker": "Franconia Media · ciudad del Limes y puerta a los lagos",
    "lead": "Gunzenhausen cuenta una historia que va desde la frontera romana y los margraves hasta el actual centro recreativo de la región de los lagos de Franconia. Sus torres históricas y calles entramadas están cerca del Altmühlsee.",
    "support": "Explora el casco antiguo, la torre Blasturm y el Altmühlsee en el mapa de Europe Explorer.",
    "cta": "Explorar Gunzenhausen en el mapa",
    "storyTitle": "De la frontera romana a la ciudad junto al lago",
    "story": "Gunzenhausen se encuentra en un paisaje donde historia y descanso se unen con naturalidad. La primera mención documental data de 823, aunque su posición estratégica junto al Altmühl ya era importante en época romana. La ciudad está junto al Limes rético, cuyos restos forman parte del Patrimonio Mundial de la UNESCO. El centro histórico conserva una larga plaza-mercado, casas con entramado de madera, tramos de muralla y torres que antiguamente protegían las entradas. La más llamativa es la Blasturm, de 33 metros: su parte superior se construyó en 1603 y la antigua vivienda del vigilante recuerda sus tareas cotidianas. El jardín de la corte de los margraves y las casas barrocas completan el conjunto. Más allá de las calles comienza la región de los lagos de Franconia y el cercano Altmühlsee, ideal hoy para bañarse, navegar y recorrer en bicicleta. Gunzenhausen ofrece así una ciudad histórica viva y un paisaje abierto junto al agua.",
    "factLabel": "¿Sabías que…?",
    "fact": "Gunzenhausen está junto al Limes rético y su torre Blasturm, construida en 1603, mide 33 metros.",
    "alt": "Torre Blasturm y calle histórica de Gunzenhausen",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Franconie moyenne",
    "country": "Allemagne",
    "title": "Gunzenhausen – ville historique du limes au bord de l’Altmühlsee | Europe Explorer",
    "description": "Découvrez Gunzenhausen : la tour Blasturm, le centre ancien à colombages, l’héritage romain du limes et les lacs de Franconie.",
    "kicker": "Franconie moyenne · ville du limes et porte des lacs",
    "lead": "Gunzenhausen raconte une histoire qui va de la frontière romaine et des margraves au centre de loisirs actuel de la région des lacs de Franconie. Ses tours historiques et ses maisons à colombages sont proches de l’Altmühlsee.",
    "support": "Explorez la vieille ville, la tour Blasturm et l’Altmühlsee sur la carte Europe Explorer.",
    "cta": "Découvrir Gunzenhausen sur la carte",
    "storyTitle": "De la frontière romaine à la ville au bord du lac",
    "story": "Gunzenhausen se trouve dans un paysage où histoire et détente se rencontrent naturellement. La première mention écrite date de 823, mais sa position stratégique près de l’Altmühl était déjà importante à l’époque romaine. La ville jouxte le limes rhétique, dont les vestiges font partie du patrimoine mondial de l’UNESCO. Le centre ancien est marqué par sa longue place du marché, des maisons à colombages, des portions de remparts et des tours qui protégeaient autrefois les portes. La plus remarquable est la Blasturm, haute de 33 mètres : sa partie supérieure date de 1603 et l’ancien logement du veilleur évoque son quotidien. Le jardin de cour des margraves et les maisons baroques complètent le décor. Au-delà des rues s’étend la région des lacs de Franconie, avec l’Altmühlsee tout proche, propice aujourd’hui à la baignade, à la voile et au vélo. Gunzenhausen associe ainsi une vieille ville vivante à un vaste paysage d’eau.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Gunzenhausen se trouve près du limes rhétique et sa tour Blasturm de 1603 mesure 33 mètres.",
    "alt": "Tour Blasturm et rue historique de Gunzenhausen",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "region": "Franconia Centrale",
    "country": "Germania",
    "title": "Gunzenhausen – città storica sul Limes presso l’Altmühlsee | Europe Explorer",
    "description": "Scopri Gunzenhausen: la torre Blasturm, il centro storico a graticcio, l’eredità romana del Limes e i laghi della Franconia.",
    "kicker": "Franconia Centrale · città del Limes e porta ai laghi",
    "lead": "Gunzenhausen racconta una storia che va dalla frontiera romana e dai margravi all’attuale centro ricreativo della regione dei laghi della Franconia. Torri storiche e case a graticcio si trovano a pochi passi dall’Altmühlsee.",
    "support": "Esplora il centro storico, la torre Blasturm e l’Altmühlsee sulla mappa Europe Explorer.",
    "cta": "Scopri Gunzenhausen sulla mappa",
    "storyTitle": "Dalla frontiera romana alla città sul lago",
    "story": "Gunzenhausen sorge in un paesaggio dove storia e svago si incontrano naturalmente. La prima menzione documentaria risale all’823, ma la posizione strategica presso l’Altmühl era importante già in epoca romana. La città si trova lungo il Limes retico, i cui resti fanno parte del Patrimonio mondiale UNESCO. Il centro antico è caratterizzato dalla lunga piazza del mercato, case a graticcio, tratti delle mura e torri che un tempo proteggevano gli ingressi. La più notevole è la Blasturm, alta 33 metri: la parte superiore risale al 1603 e l’antico alloggio del guardiano ricorda il suo servizio quotidiano. Il giardino di corte dei margravi e le case barocche completano il quadro. Oltre le strade si apre la regione dei laghi della Franconia, con il vicino Altmühlsee, oggi ideale per nuotare, navigare e pedalare. Gunzenhausen offre così un centro storico vivace e un ampio paesaggio d’acqua.",
    "factLabel": "Lo sapevi?",
    "fact": "Gunzenhausen si trova presso il Limes retico e la torre Blasturm del 1603 è alta 33 metri.",
    "alt": "Torre Blasturm e strada storica di Gunzenhausen",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Midden-Franken",
    "country": "Duitsland",
    "title": "Gunzenhausen – historische Limesstad aan de Altmühlsee | Europe Explorer",
    "description": "Ontdek Gunzenhausen: de Blasturm-toren, vakwerk in de oude stad, Romeins Limes-erfgoed en de meren van het Frankische Merengebied.",
    "kicker": "Midden-Franken · Limesstad en toegangspoort tot de meren",
    "lead": "Gunzenhausen vertelt een verhaal van de Romeinse grens en markgraven tot het huidige recreatiecentrum van het Frankische Merengebied. Historische torens en vakwerkstraten liggen vlak bij de Altmühlsee.",
    "support": "Verken de oude binnenstad, de Blasturm en de Altmühlsee op de Europe Explorer-kaart.",
    "cta": "Ontdek Gunzenhausen op de kaart",
    "storyTitle": "Van Romeinse grens naar stad aan het meer",
    "story": "Gunzenhausen ligt in een landschap waar geschiedenis en ontspanning vanzelf samengaan. De eerste schriftelijke vermelding dateert uit 823, maar de strategische ligging aan de Altmühl was al in de Romeinse tijd belangrijk. De stad ligt bij de Raetische Limes, waarvan de resten deel uitmaken van het UNESCO-Werelderfgoed. De oude kern wordt gekenmerkt door de lange historische marktstraat, vakwerkhuizen, delen van de stadsmuur en torens die ooit de poorten bewaakten. De opvallendste is de 33 meter hoge Blasturm: het bovenste deel dateert uit 1603 en de voormalige woning van de torenwachter herinnert aan zijn dagelijkse taak. De markgrafelijke hoftuin en barokke huizen voegen een volgende laag toe. Buiten de straten begint het Frankische Merengebied, met de nabijgelegen Altmühlsee voor zwemmen, zeilen en fietsen. Gunzenhausen combineert zo een levendige historische stad met een uitgestrekt landschap aan het water.",
    "factLabel": "Wist je dat?",
    "fact": "Gunzenhausen ligt bij de Raetische Limes en de Blasturm uit 1603 is 33 meter hoog.",
    "alt": "Blasturm-toren en historische straat in Gunzenhausen",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequest({request}) {
 const url=new URL(request.url),lang=url.pathname.split('/')[1]
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404})
 const t=T[lang],canonical=SITE+'/'+lang+SLUG
 const alts=SUPPORTED.map(c=>'<link rel="alternate" hreflang="'+c+'" href="'+SITE+'/'+c+SLUG+'">').join('')+'<link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'
 const languages=SUPPORTED.map(c=>'<a href="/'+c+SLUG+'" lang="'+c+'"'+(c===lang?' aria-current="page" class="active"':'')+'>'+c.toUpperCase()+'</a>').join('')
 const ld=[{'@context':'https://schema.org','@type':'City',name:'Gunzenhausen',description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:CENTER.lat,longitude:CENTER.lon}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Gunzenhausen',item:canonical}]}]
 const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
 const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}">${alts}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">${JSON.stringify(ld).replace(/</g,'\\u003c')}</script><style>
:root{color-scheme:dark}*{box-sizing:border-box}body{margin:0;background:#101c2b;color:#e9edf0;font:16px/1.6 system-ui,sans-serif}.shell{max-width:1500px;margin:auto}.topbar{padding:20px 5%;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #293b4c}.brand{color:#f4f1e9;text-decoration:none;font-weight:800;letter-spacing:2px}.languages{display:flex;gap:8px;flex-wrap:wrap}.languages a{color:#9aabb7;text-decoration:none;font:11px monospace;padding:6px}.languages .active{color:#f2a65a}.hero{padding:44px 7%;background:linear-gradient(120deg,#142334,#20394d)}.crumb{color:#f2a65a;font:11px monospace;margin-bottom:20px}.crumb a{color:inherit}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:38px;align-items:center}.kicker{color:#9aabb7;font:11px monospace;text-transform:uppercase;letter-spacing:1px}.hero h1{font-size:clamp(42px,6vw,74px);line-height:1.05;margin:18px 0;color:#f4f1e9}.lead{font-size:20px;line-height:1.65}.map-support{color:#e3ad72;line-height:1.6}.cta{display:inline-block;margin-top:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font-weight:700;min-height:52px}.photo{display:block;width:100%;height:auto;max-height:none;object-fit:contain}.photo-credit{font-size:12px;color:#aab8c2;margin-top:8px}.photo-credit a{color:#e3ad72}.story{max-width:1000px;margin:auto;padding:55px 25px}.story h2{font-size:30px;color:#f4f1e9}.story p{line-height:1.9;color:#b9c6cf}.fact{margin-top:24px;padding:20px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f}.discovery{padding:35px 5%}.foot{padding:25px 5%;border-top:1px solid #293b4c;color:#81919d}.foot a{color:#c4d0d7}@media(max-width:800px){.hero{padding:32px 22px}.hero-grid{grid-template-columns:1fr;gap:22px}.cta{display:block;text-align:center}.story{padding:35px 22px}.topbar{flex-direction:column;gap:18px}.photo{width:100%}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languages}</nav></header><main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}${COUNTRY_PATH}">${esc(t.country)}</a> · <a href="/${lang}${REGION_PATH}">${esc(t.region)}</a> · <span aria-current="page">Gunzenhausen</span></nav><div class="hero-grid"><div><div class="kicker">${esc(t.kicker)}</div><h1>Gunzenhausen</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} ↗</a></div><div><img class="hero-photo photo" src="${PHOTO.src}" alt="${esc(t.alt)}" width="2551" height="1691" fetchpriority="high"><p class="photo-credit">© ${PHOTO.author} · <a href="${PHOTO.filePage}">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}">${PHOTO.license}</a></p></div></div></section><section class="story"><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></section><section class="discovery">${discovery}</section></main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${COUNTRY_PATH}">${esc(t.back)}</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}

export async function onRequestGet({params}) { return onRequest({request:new Request('https://europe-explorer.org/'+params.lang+SLUG)}) }
