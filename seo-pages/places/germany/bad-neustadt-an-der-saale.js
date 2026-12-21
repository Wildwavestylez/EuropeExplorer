import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/bad-neustadt-an-der-saale'
const DESTINATION_ID='de-bad-neustadt-an-der-saale'
const CENTER={lat:'50.3224',lon:'10.2166',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Marktplatz_mit_Stadtpfarrkirche_in_Bad_Neustadt_an_der_Saale.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Marktplatz_mit_Stadtpfarrkirche_in_Bad_Neustadt_an_der_Saale.jpg","author":"MarcelBuehner","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"}
const COUNTRY_PATH='/places/germany'
const REGION_PATH='/places/germany/unterfranken'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom+'&lang='+lang}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Dolní Franky",
    "country": "Německo",
    "title": "Bad Neustadt an der Saale – město srdce, středověké hradby a Rhön | Europe Explorer",
    "description": "Objevte Bad Neustadt an der Saale: srdcovitý okruh středověkých hradeb, Hohntor, historické náměstí, hrad Salzburg a lázeňskou čtvrť Neuhaus.",
    "kicker": "Dolní Franky · historické město na okraji pohoří Rhön",
    "lead": "Bad Neustadt an der Saale ukrývá staré město obepnuté téměř úplným okruhem hradeb ve tvaru srdce. Nad střechami se zvedá Hohntor a na kopci za městem čeká rozsáhlý hradní komplex Salzburg.",
    "support": "Prozkoumejte historické centrum, hradní vrch i okolí Rhön v interaktivní mapě Europe Exploreru.",
    "cta": "Objevit Bad Neustadt na mapě",
    "storyTitle": "Město obehnané srdcem z kamene",
    "factLabel": "Věděli jste?",
    "fact": "Středověká městská hradba má přibližně 1,5 kilometru a její srdcovitý tvar je dodnes téměř celý zachován.",
    "alt": "Tržiště Bad Neustadt an der Saale s kostelem Mariä Himmelfahrt a historickými domy",
    "back": "Zpět na Německo",
    "story": "Bad Neustadt an der Saale je okresním městem Rhön-Grabfeld v Dolních Frankách, na severním okraji Bavorska a v krajině přecházející k pohoří Rhön. Město vzniklo roku 1232 jako würzburská biskupská zakládací osada u staršího hradu Salzburg. Jeho nejvýraznější zvláštností je středověké opevnění: zhruba 1,5 kilometru dlouhá městská zeď obkružuje staré centrum v téměř úplném tvaru srdce. Na jeho špičce stojí 34 metrů vysoká brána Hohntor, přestavěná v letech 1578–1580 a dnes nejznámější symbol města. Na náměstí se potkává každodenní život s historickou architekturou; nad střechami se zvedá klasicistní kostel Mariä Himmelfahrt, jehož stavba trvala více než čtyři desetiletí a interiér zdobí 28 korintských sloupů. Jen kousek od města leží Salzburg, rozsáhlá středověká ganerbní pevnost, v jejímž společném okruhu hradeb stojí sedm samostatných malých hradů. Z městské historie a památek se dá snadno pokračovat do lázeňské čtvrti Neuhaus se zámeckým a kurparkem nebo do přírody Rhön. Bad Neustadt tak spojuje kompaktní franské staré město, pozoruhodné opevnění a klidnou krajinu severního Bavorska."
  },
  "de": {
    "locale": "de_DE",
    "region": "Unterfranken",
    "country": "Deutschland",
    "title": "Bad Neustadt an der Saale – Herzstadt, Stadtmauer und Rhön | Europe Explorer",
    "description": "Entdecke Bad Neustadt an der Saale mit herzförmiger mittelalterlicher Stadtmauer, Hohntor, historischem Marktplatz, der Salzburg und dem Kurviertel Neuhaus.",
    "kicker": "Unterfranken · historische Stadt am Rand der Rhön",
    "lead": "Bad Neustadt an der Saale besitzt eine Altstadt, die von einem fast vollständig erhaltenen mittelalterlichen Mauerring in Herzform umschlossen wird. Über den Dächern erhebt sich das Hohntor; auf dem Burgberg wartet die weitläufige Salzburg.",
    "support": "Erkunde Altstadt, Burgberg und die Landschaft der Rhön auf der interaktiven Europe-Explorer-Karte.",
    "cta": "Bad Neustadt auf der Karte entdecken",
    "storyTitle": "Eine Stadt mit steinernem Herz",
    "factLabel": "Schon gewusst?",
    "fact": "Die mittelalterliche Stadtmauer ist rund 1,5 Kilometer lang und in ihrer herzförmigen Gestalt bis heute fast vollständig erhalten.",
    "alt": "Marktplatz von Bad Neustadt an der Saale mit der Stadtpfarrkirche Mariä Himmelfahrt und historischen Häusern",
    "back": "Zurück nach Deutschland",
    "story": "Bad Neustadt an der Saale ist Kreisstadt des Landkreises Rhön-Grabfeld in Unterfranken, am nördlichen Rand Bayerns und nahe der Rhön. Die Stadt wurde 1232 als würzburgisch-bischöfliche Gründungsstadt am Fuß der älteren Burg Salzburg angelegt. Ihre auffälligste Besonderheit ist die mittelalterliche Befestigung: Eine etwa 1,5 Kilometer lange Stadtmauer umschließt die Altstadt in einer nahezu vollständig erhaltenen Herzform. An der Spitze dieses Herzens steht das 34 Meter hohe Hohntor, das 1578–1580 neu errichtet wurde und heute als Wahrzeichen gilt. Auf dem Marktplatz treffen das alltägliche Stadtleben und historische Architektur zusammen; über den Dächern erhebt sich die klassizistische Stadtpfarrkirche Mariä Himmelfahrt, deren Bau mehr als vier Jahrzehnte dauerte und deren Innenraum von 28 korinthischen Säulen geprägt wird. Oberhalb der Stadt liegt die Salzburg, eine weitläufige mittelalterliche Ganerbenburg mit sieben eigenständigen kleinen Burganlagen innerhalb eines gemeinsamen Mauerrings. Von der Altstadt aus lässt sich der Spaziergang leicht in das Kurviertel Neuhaus mit Schloss- und Kurpark oder in die Natur der Rhön verlängern. Bad Neustadt verbindet so eine kompakte fränkische Altstadt, eine ungewöhnliche Stadtbefestigung und die ruhige Landschaft Nordbayerns."
  },
  "en": {
    "locale": "en_US",
    "region": "Lower Franconia",
    "country": "Germany",
    "title": "Bad Neustadt an der Saale – a heart-shaped old town and the Rhön | Europe Explorer",
    "description": "Explore Bad Neustadt an der Saale, its heart-shaped medieval walls, Hohntor gate, historic market square, Salzburg castle complex and Neuhaus spa district.",
    "kicker": "Lower Franconia · historic town on the edge of the Rhön",
    "lead": "Bad Neustadt an der Saale has an old town enclosed by an almost intact medieval wall shaped like a heart. Hohntor rises above the rooftops, while the hill beyond town holds the sprawling Salzburg castle complex.",
    "support": "Explore the historic centre, castle hill and surrounding Rhön landscape on the Europe Explorer interactive map.",
    "cta": "Explore Bad Neustadt on the map",
    "storyTitle": "A town enclosed by a stone heart",
    "factLabel": "Did you know?",
    "fact": "The medieval town wall is about 1.5 kilometres long and its heart-shaped outline remains almost entirely intact.",
    "alt": "Bad Neustadt an der Saale market square with the Church of the Assumption and historic buildings",
    "back": "Back to Germany",
    "story": "Bad Neustadt an der Saale is the district capital of Rhön-Grabfeld in Lower Franconia, at Bavaria’s northern edge and close to the Rhön hills. The town was founded in 1232 as a Würzburg ecclesiastical settlement beneath the older Salzburg castle. Its most distinctive feature is the medieval fortification: a wall roughly 1.5 kilometres long encloses the old centre in an almost complete heart shape. At the point of this heart stands the 34-metre Hohntor, rebuilt in 1578–1580 and now the town’s best-known landmark. The market square brings everyday town life together with historic architecture; above the rooftops rises the classical parish church of the Assumption, whose construction took more than four decades and whose interior is framed by 28 Corinthian columns. Above the town lies Salzburg, a vast medieval co-ownership castle with seven separate small castle units inside one shared ring wall. From the old centre, a walk can easily continue to the Neuhaus spa district with its palace and spa parks, or out into the Rhön countryside. Bad Neustadt combines a compact Franconian old town, remarkable fortifications and the peaceful landscapes of northern Bavaria."
  },
  "es": {
    "locale": "es_ES",
    "region": "Baja Franconia",
    "country": "Alemania",
    "title": "Bad Neustadt an der Saale – casco antiguo en forma de corazón y la Rhön | Europe Explorer",
    "description": "Descubre Bad Neustadt an der Saale, sus murallas medievales en forma de corazón, la puerta Hohntor, la plaza histórica, el castillo de Salzburg y el barrio termal de Neuhaus.",
    "kicker": "Baja Franconia · ciudad histórica al borde de la Rhön",
    "lead": "Bad Neustadt an der Saale conserva un casco antiguo rodeado por un recinto medieval casi intacto con forma de corazón. La puerta Hohntor sobresale sobre los tejados y, en la colina cercana, se extiende el complejo del castillo de Salzburg.",
    "support": "Explora el centro histórico, la colina del castillo y el paisaje de la Rhön en el mapa interactivo de Europe Explorer.",
    "cta": "Descubrir Bad Neustadt en el mapa",
    "storyTitle": "Una ciudad rodeada por un corazón de piedra",
    "factLabel": "¿Sabías que…?",
    "fact": "La muralla medieval mide unos 1,5 kilómetros y conserva casi por completo su trazado con forma de corazón.",
    "alt": "Plaza del mercado de Bad Neustadt an der Saale con la iglesia de la Asunción y edificios históricos",
    "back": "Volver a Alemania",
    "story": "Bad Neustadt an der Saale es la capital del distrito de Rhön-Grabfeld, en Baja Franconia, en el extremo norte de Baviera y cerca de las montañas de la Rhön. La ciudad fue fundada en 1232 como población episcopal de Würzburg al pie del antiguo castillo de Salzburg. Su rasgo más singular es la fortificación medieval: una muralla de unos 1,5 kilómetros rodea el casco antiguo formando un corazón casi completo que aún se conserva. En la punta de ese corazón se alza Hohntor, una puerta de 34 metros reconstruida entre 1578 y 1580 y hoy símbolo de la ciudad. En la plaza del mercado se mezclan la vida cotidiana y la arquitectura histórica; sobre los tejados destaca la iglesia clasicista de la Asunción, cuya construcción duró más de cuatro décadas y cuyo interior está marcado por 28 columnas corintias. Sobre la ciudad se encuentra Salzburg, un extenso castillo medieval compartido por varias familias, con siete pequeñas fortalezas independientes dentro de un único recinto amurallado. Desde el centro histórico se puede continuar fácilmente hacia el barrio termal de Neuhaus, con su parque del palacio y el Kurpark, o hacia la naturaleza de la Rhön. Bad Neustadt reúne así un compacto casco antiguo franconio, una defensa urbana excepcional y los paisajes tranquilos del norte de Baviera."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Basse-Franconie",
    "country": "Allemagne",
    "title": "Bad Neustadt an der Saale – vieille ville en cœur et paysages de la Rhön | Europe Explorer",
    "description": "Découvrez Bad Neustadt an der Saale, ses remparts médiévaux en forme de cœur, la porte Hohntor, la place historique, le château de Salzburg et le quartier thermal de Neuhaus.",
    "kicker": "Basse-Franconie · ville historique aux portes de la Rhön",
    "lead": "Bad Neustadt an der Saale possède une vieille ville entourée d’une enceinte médiévale presque intacte en forme de cœur. La porte Hohntor domine les toits et, sur la colline voisine, s’étend le vaste ensemble castral de Salzburg.",
    "support": "Explorez le centre historique, la colline du château et les paysages de la Rhön sur la carte interactive Europe Explorer.",
    "cta": "Découvrir Bad Neustadt sur la carte",
    "storyTitle": "Une ville entourée d’un cœur de pierre",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les remparts médiévaux mesurent environ 1,5 kilomètre et leur tracé en forme de cœur est presque entièrement conservé.",
    "alt": "Place du marché de Bad Neustadt an der Saale avec l’église de l’Assomption et des maisons historiques",
    "back": "Retour en Allemagne",
    "story": "Bad Neustadt an der Saale est le chef-lieu du Landkreis Rhön-Grabfeld, en Basse-Franconie, à l’extrémité nord de la Bavière et près des reliefs de la Rhön. La ville fut fondée en 1232 comme cité épiscopale de Wurtzbourg au pied de l’ancien château de Salzburg. Sa particularité la plus remarquable est son enceinte médiévale : une muraille d’environ 1,5 kilomètre entoure la vieille ville en dessinant un cœur presque complet, toujours visible aujourd’hui. À la pointe de ce cœur se dresse le Hohntor, une porte de 34 mètres reconstruite en 1578–1580 et devenue l’emblème de la ville. La place du marché mêle vie quotidienne et architecture ancienne ; au-dessus des toits se distingue l’église classique de l’Assomption, dont la construction dura plus de quatre décennies et dont l’intérieur est rythmé par 28 colonnes corinthiennes. Au-dessus de la ville se trouve Salzburg, un vaste château médiéval partagé entre plusieurs familles, avec sept petites forteresses distinctes à l’intérieur d’une enceinte commune. Depuis le centre ancien, la promenade peut facilement se poursuivre vers le quartier thermal de Neuhaus et ses parcs, ou vers la nature de la Rhön. Bad Neustadt associe ainsi une vieille ville franconienne compacte, des fortifications singulières et les paysages paisibles du nord de la Bavière."
  },
  "it": {
    "locale": "it_IT",
    "region": "Bassa Franconia",
    "country": "Germania",
    "title": "Bad Neustadt an der Saale – centro storico a cuore e paesaggi della Rhön | Europe Explorer",
    "description": "Scopri Bad Neustadt an der Saale, le mura medievali a forma di cuore, la porta Hohntor, la piazza storica, il castello di Salzburg e il quartiere termale di Neuhaus.",
    "kicker": "Bassa Franconia · città storica ai margini della Rhön",
    "lead": "Bad Neustadt an der Saale custodisce un centro storico racchiuso da una cinta medievale quasi intatta a forma di cuore. La porta Hohntor svetta sui tetti e, sulla collina vicina, si estende il complesso del castello di Salzburg.",
    "support": "Esplora il centro storico, la collina del castello e il paesaggio della Rhön sulla mappa interattiva di Europe Explorer.",
    "cta": "Scopri Bad Neustadt sulla mappa",
    "storyTitle": "Una città racchiusa in un cuore di pietra",
    "factLabel": "Lo sapevi?",
    "fact": "Le mura medievali sono lunghe circa 1,5 chilometri e conservano quasi integralmente il loro tracciato a forma di cuore.",
    "alt": "Piazza del mercato di Bad Neustadt an der Saale con la chiesa dell’Assunzione e gli edifici storici",
    "back": "Torna in Germania",
    "story": "Bad Neustadt an der Saale è il capoluogo del Landkreis Rhön-Grabfeld, nella Bassa Franconia, all’estremità settentrionale della Baviera e vicino ai rilievi della Rhön. La città fu fondata nel 1232 come insediamento episcopale di Würzburg ai piedi dell’antico castello di Salzburg. La sua caratteristica più singolare è la fortificazione medievale: una cinta muraria di circa 1,5 chilometri avvolge il centro storico formando un cuore quasi completo, ancora ben conservato. Sulla punta di questo cuore si innalza Hohntor, una porta alta 34 metri ricostruita nel 1578–1580 e oggi simbolo della città. La piazza del mercato unisce la vita quotidiana all’architettura storica; sopra i tetti spicca la chiesa neoclassica dell’Assunzione, costruita in oltre quattro decenni e caratterizzata all’interno da 28 colonne corinzie. Sopra la città sorge Salzburg, un vasto castello medievale condiviso da più famiglie, con sette piccole fortificazioni indipendenti all’interno di un unico anello murario. Dal centro si può proseguire facilmente verso il quartiere termale di Neuhaus con i suoi parchi oppure nella natura della Rhön. Bad Neustadt unisce così un centro storico francone raccolto, fortificazioni insolite e i paesaggi tranquilli della Baviera settentrionale."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Neder-Franken",
    "country": "Duitsland",
    "title": "Bad Neustadt an der Saale – hartvormige oude stad en het Rhön-landschap | Europe Explorer",
    "description": "Ontdek Bad Neustadt an der Saale met de hartvormige middeleeuwse stadsmuur, Hohntor, het historische marktplein, kasteel Salzburg en het kuurgebied Neuhaus.",
    "kicker": "Neder-Franken · historische stad aan de rand van de Rhön",
    "lead": "Bad Neustadt an der Saale heeft een oude binnenstad die wordt omsloten door een vrijwel intacte middeleeuwse muur in de vorm van een hart. Hohntor steekt boven de daken uit en op de heuvel daarachter ligt het uitgestrekte kasteelcomplex Salzburg.",
    "support": "Verken de historische binnenstad, de kasteelheuvel en het Rhön-landschap op de interactieve Europe Explorer-kaart.",
    "cta": "Ontdek Bad Neustadt op de kaart",
    "storyTitle": "Een stad omsloten door een stenen hart",
    "factLabel": "Wist je dat?",
    "fact": "De middeleeuwse stadsmuur is ongeveer 1,5 kilometer lang en de hartvormige omtrek is bijna volledig bewaard gebleven.",
    "alt": "Marktplein van Bad Neustadt an der Saale met de kerk Maria-Tenhemelopneming en historische huizen",
    "back": "Terug naar Duitsland",
    "story": "Bad Neustadt an der Saale is de districtshoofdstad van Rhön-Grabfeld in Neder-Franken, aan de noordrand van Beieren en dicht bij de Rhön. De stad werd in 1232 gesticht als bisschoppelijke plaats van Würzburg aan de voet van het oudere kasteel Salzburg. Het opvallendste kenmerk is de middeleeuwse verdedigingsmuur: een ongeveer 1,5 kilometer lange muur omsluit de oude stad in een bijna volledig bewaard gebleven hartvorm. Op de punt van dat hart staat de 34 meter hoge Hohntor, herbouwd in 1578–1580 en tegenwoordig het bekendste symbool van de stad. Op het marktplein komen het dagelijkse stadsleven en historische architectuur samen; boven de daken verrijst de classicistische parochiekerk Maria-Tenhemelopneming, waarvan de bouw meer dan vier decennia duurde en het interieur wordt gekenmerkt door 28 Korinthische zuilen. Boven de stad ligt Salzburg, een omvangrijk middeleeuws gemeenschappelijk kasteel met zeven afzonderlijke kleine burchten binnen één ringmuur. Vanuit het oude centrum wandel je gemakkelijk verder naar het kuurgebied Neuhaus met paleis- en kuurpark, of de natuur van de Rhön in. Bad Neustadt combineert zo een compacte Frankische oude stad, bijzondere vestingwerken en het rustige landschap van Noord-Beieren."
  }
}
export async function onRequest({request}) {
 const url=new URL(request.url),lang=url.pathname.split('/')[1]
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404})
 const t=T[lang],canonical=SITE+'/'+lang+SLUG
 const alts=SUPPORTED.map(c=>'<link rel="alternate" hreflang="'+c+'" href="'+SITE+'/'+c+SLUG+'">').join('')+'<link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'
 const languages=SUPPORTED.map(c=>'<a href="/'+c+SLUG+'" lang="'+c+'"'+(c===lang?' aria-current="page" class="active"':'')+'>'+c.toUpperCase()+'</a>').join('')
 const ld=[{'@context':'https://schema.org','@type':'City',name:'Bad Neustadt an der Saale',description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:CENTER.lat,longitude:CENTER.lon}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Bad Neustadt an der Saale',item:canonical}]}]
 const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
 const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}">${alts}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">${JSON.stringify(ld).replace(/</g,'\\u003c')}</script><style>
:root{color-scheme:dark}*{box-sizing:border-box}body{margin:0;background:#101c2b;color:#e9edf0;font:16px/1.6 system-ui,sans-serif}.shell{max-width:1500px;margin:auto}.topbar{padding:20px 5%;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #293b4c}.brand{color:#f4f1e9;text-decoration:none;font-weight:800;letter-spacing:2px}.languages{display:flex;gap:8px;flex-wrap:wrap}.languages a{color:#9aabb7;text-decoration:none;font:11px monospace;padding:6px}.languages .active{color:#f2a65a}.hero{padding:44px 7%;background:linear-gradient(120deg,#142334,#20394d)}.crumb{color:#f2a65a;font:11px monospace;margin-bottom:20px}.crumb a{color:inherit}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:38px;align-items:center}.kicker{color:#9aabb7;font:11px monospace;text-transform:uppercase;letter-spacing:1px}.hero h1{font-size:clamp(42px,6vw,74px);line-height:1.05;margin:18px 0;color:#f4f1e9}.lead{font-size:20px;line-height:1.65}.map-support{color:#e3ad72;line-height:1.6}.cta{display:inline-block;margin-top:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font-weight:700;min-height:52px}.photo{display:block;width:100%;height:auto;max-height:none;object-fit:contain}.photo-credit{font-size:12px;color:#aab8c2;margin-top:8px}.photo-credit a{color:#e3ad72}.story{max-width:1000px;margin:auto;padding:55px 25px}.story h2{font-size:30px;color:#f4f1e9}.story p{line-height:1.9;color:#b9c6cf}.fact{margin-top:24px;padding:20px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f}.discovery{padding:35px 5%}.foot{padding:25px 5%;border-top:1px solid #293b4c;color:#81919d}.foot a{color:#c4d0d7}@media(max-width:800px){.hero{padding:32px 22px}.hero-grid{grid-template-columns:1fr;gap:22px}.cta{display:block;text-align:center}.story{padding:35px 22px}.topbar{flex-direction:column;gap:18px}.photo{width:100%}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languages}</nav></header><main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}${COUNTRY_PATH}">${esc(t.country)}</a> · <a href="/${lang}${REGION_PATH}">${esc(t.region)}</a> · <span aria-current="page">Bad Neustadt an der Saale</span></nav><div class="hero-grid"><div><div class="kicker">${esc(t.kicker)}</div><h1>Bad Neustadt an der Saale</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} ↗</a></div><div><img class="hero-photo photo" src="${PHOTO.src}" alt="${esc(t.alt)}" width="600" height="800" fetchpriority="high"><p class="photo-credit">© ${PHOTO.author} · <a href="${PHOTO.filePage}">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}">${PHOTO.license}</a></p></div></div></section><section class="story"><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></section><section class="discovery">${discovery}</section></main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${COUNTRY_PATH}">${esc(t.back)}</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
export async function onRequestGet({params}) { return onRequest({request:new Request('https://europe-explorer.org/'+params.lang+SLUG)}) }
