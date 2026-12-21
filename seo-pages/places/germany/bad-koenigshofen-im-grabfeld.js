import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/bad-koenigshofen-im-grabfeld'
const DESTINATION_ID='de-bad-koenigshofen-im-grabfeld'
const CENTER={lat:'50.3000',lon:'10.4680',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Bad_K%C3%B6nigshofen_im_Grabfeld%2C_Marktplatz%2C_Rathaus-001.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Bad_K%C3%B6nigshofen_im_Grabfeld%2C_Marktplatz%2C_Rathaus-001.jpg","author":"Tilman2007","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"}
const COUNTRY_PATH='/places/germany'
const REGION_PATH='/places/germany/unterfranken'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom+'&lang='+lang}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Dolní Franky",
    "country": "Německo",
    "title": "Bad Königshofen im Grabfeld – historické lázeňské město | Europe Explorer",
    "description": "Poznejte Bad Königshofen im Grabfeld: historické tržiště, radnici, pozdně gotickou kostelní věž, zbytky městského opevnění a lázně FrankenTherme.",
    "kicker": "Dolní Franky · historické město a lázně v Grabfeldu",
    "lead": "Bad Königshofen spojuje pravidelně vystavěné středověké centrum s franskou lázeňskou tradicí. Na tržišti se potkává radnice, kostelní věž a stopy někdejší pevnosti; nedaleko čekají minerální prameny a lázeňský park.",
    "support": "Prozkoumejte historické tržiště, památky i lázeňské okolí v interaktivní mapě Europe Exploreru.",
    "cta": "Objevit Bad Königshofen na mapě",
    "storyTitle": "Středověká pevnost, která se proměnila v lázně",
    "factLabel": "Věděli jste?",
    "fact": "Bad Königshofen je písemně doložen už roku 741; jeho starý královský dvorec dal městu jméno, ale přesné místo ani rok vzniku nejsou známy.",
    "alt": "Historické tržiště v Bad Königshofen im Grabfeld s radnicí a okolními měšťanskými domy",
    "back": "Zpět na Německo",
    "story": "Bad Königshofen leží uprostřed historické krajiny Grabfeldu v Dolních Frankách. První písemná zmínka o městě pochází z roku 741; starší královský dvorec, po němž získalo jméno, stál patrně západně od dnešního centra. Středověké město bylo opevněnou biskupskou pevností a jeho pravidelný, téměř šachovnicový půdorys dodnes obklopuje rozlehlé tržiště. Na něm stojí radnice, Schlundhaus a kostel Nanebevzetí Panny Marie, jehož pozdně gotická věž je výraznou dominantou. Z někdejší obrany zůstaly úseky hradeb, zbytky prachové věže i kasematy. Dnešní Bad Königshofen je zároveň lázeňským městem: FrankenTherme využívá místní minerální prameny a nabízí přírodní léčivý jezero, zatímco Kurpark, gradierwerk a Kneippovy prvky zvou k odpočinku. Historické město a klidná lázeňská krajina tu tvoří jeden celek."
  },
  "de": {
    "locale": "de_DE",
    "region": "Unterfranken",
    "country": "Deutschland",
    "title": "Bad Königshofen im Grabfeld – historische Kurstadt im Grabfeld | Europe Explorer",
    "description": "Entdecke Bad Königshofen im Grabfeld mit historischem Marktplatz, Rathaus, spätgotischem Kirchturm, Resten der Stadtbefestigung und FrankenTherme.",
    "kicker": "Unterfranken · historische Stadt und Heilbad im Grabfeld",
    "lead": "Bad Königshofen verbindet einen regelmäßig angelegten mittelalterlichen Stadtkern mit fränkischer Kurtradition. Am Marktplatz treffen Rathaus, Kirchturm und Spuren der einstigen Festung aufeinander; Mineralquellen und Kurpark liegen gleich in der Nähe.",
    "support": "Erkunde Marktplatz, historische Sehenswürdigkeiten und Kurviertel auf der interaktiven Europe-Explorer-Karte.",
    "cta": "Bad Königshofen auf der Karte entdecken",
    "storyTitle": "Aus der mittelalterlichen Festung wurde ein Heilbad",
    "factLabel": "Schon gewusst?",
    "fact": "Bad Königshofen ist bereits 741 urkundlich erwähnt; der namensgebende alte Königshof ist in seiner genauen Lage und Entstehungszeit nicht bekannt.",
    "alt": "Historischer Marktplatz von Bad Königshofen im Grabfeld mit Rathaus und Bürgerhäusern",
    "back": "Zurück nach Deutschland",
    "story": "Bad Königshofen liegt im Herzen der historischen Landschaft Grabfeld in Unterfranken. Die Stadt wurde erstmals 741 schriftlich erwähnt; der ältere Königshof, von dem sich der Name ableitet, lag vermutlich westlich des heutigen Zentrums. Im Mittelalter war Königshofen eine befestigte fürstbischöfliche Stadt. Der auffallend regelmäßige, fast schachbrettartige Grundriss gruppiert sich bis heute um den großzügigen Marktplatz. Dort stehen Rathaus, Schlundhaus und die Stadtpfarrkirche Mariä Himmelfahrt, deren spätgotischer Turm das Stadtbild prägt. Von der einstigen Befestigung sind Mauerreste, ein Pulverturm und Kasematten erhalten. Heute ist Bad Königshofen zugleich ein Heilbad: Die FrankenTherme nutzt natürliche Mineralquellen und bietet einen Natur-Heilwassersee. Kurpark, Gradierpavillon und Kneippanlagen ergänzen das Erholungsangebot. So verbinden sich in der kleinen Stadt fränkische Geschichte, ein markanter historischer Ortskern und entspannte Kuratmosphäre."
  },
  "en": {
    "locale": "en_US",
    "region": "Lower Franconia",
    "country": "Germany",
    "title": "Bad Königshofen im Grabfeld – historic Franconian spa town | Europe Explorer",
    "description": "Discover Bad Königshofen im Grabfeld: its historic market square, town hall, late Gothic church tower, old fortifications and FrankenTherme spa.",
    "kicker": "Lower Franconia · historic town and spa in the Grabfeld",
    "lead": "Bad Königshofen combines a carefully planned medieval centre with Franconian spa traditions. The market square brings together the town hall, church tower and traces of its former fortress, while mineral springs and a spa park lie close by.",
    "support": "Explore the historic market square, landmarks and spa district on the Europe Explorer interactive map.",
    "cta": "Explore Bad Königshofen on the map",
    "storyTitle": "A medieval fortress town turned spa retreat",
    "factLabel": "Did you know?",
    "fact": "Bad Königshofen is documented as early as 741; the old royal manor behind its name has no confirmed founding date or precise location.",
    "alt": "Historic market square in Bad Königshofen im Grabfeld with the town hall and old town houses",
    "back": "Back to Germany",
    "story": "Bad Königshofen lies in the heart of the historic Grabfeld region in Lower Franconia. It was first mentioned in writing in 741; the earlier royal manor that gave the town its name probably stood west of today’s centre. In the Middle Ages, Königshofen was a fortified town under the prince-bishops. Its unusually regular, almost chessboard-like street plan still centres on a broad market square. Here stand the town hall, the Schlundhaus and the parish church of the Assumption, whose late Gothic tower is a defining landmark. Remnants of the old defences include sections of wall, a former powder tower and casemates. Bad Königshofen is also a spa town today: the FrankenTherme draws on local mineral springs and features a natural healing-water lake. The spa park, brine pavilion and Kneipp facilities invite visitors to slow down. History, a distinctive old town and a restorative landscape come together in this Franconian town."
  },
  "es": {
    "locale": "es_ES",
    "region": "Baja Franconia",
    "country": "Alemania",
    "title": "Bad Königshofen im Grabfeld – histórica ciudad termal francona | Europe Explorer",
    "description": "Descubre Bad Königshofen im Grabfeld: plaza histórica, ayuntamiento, torre gótica tardía, restos de fortificaciones y balneario FrankenTherme.",
    "kicker": "Baja Franconia · ciudad histórica y balneario en Grabfeld",
    "lead": "Bad Königshofen combina un centro medieval de trazado regular con la tradición termal francona. En la plaza del mercado se reúnen el ayuntamiento, la torre de la iglesia y vestigios de la antigua fortaleza; cerca están los manantiales minerales y el parque termal.",
    "support": "Explora la plaza histórica, los monumentos y el barrio termal en el mapa interactivo de Europe Explorer.",
    "cta": "Descubrir Bad Königshofen en el mapa",
    "storyTitle": "De fortaleza medieval a ciudad balnearia",
    "factLabel": "¿Sabías que…?",
    "fact": "Bad Königshofen aparece documentada ya en 741; no se conocen con certeza la fecha ni el lugar exacto de la antigua hacienda real que dio nombre a la ciudad.",
    "alt": "Plaza histórica de Bad Königshofen im Grabfeld con el ayuntamiento y casas antiguas",
    "back": "Volver a Alemania",
    "story": "Bad Königshofen se encuentra en el corazón de la histórica región de Grabfeld, en Baja Franconia. La ciudad aparece mencionada por primera vez en documentos en 741; la antigua hacienda real que dio origen a su nombre probablemente se encontraba al oeste del centro actual. En la Edad Media fue una ciudad fortificada bajo los príncipes-obispos. Su trazado sorprendentemente regular, casi como un tablero de ajedrez, sigue organizado alrededor de una amplia plaza del mercado. Allí se encuentran el ayuntamiento, el Schlundhaus y la iglesia parroquial de la Asunción, cuya torre gótica tardía domina el perfil urbano. De las antiguas defensas quedan tramos de muralla, una torre de pólvora y casamatas. Hoy Bad Königshofen también es una ciudad balnearia: FrankenTherme aprovecha sus manantiales minerales y cuenta con un lago natural de aguas curativas. El parque termal, el pabellón de salmuera y las instalaciones Kneipp completan la experiencia de descanso."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Basse-Franconie",
    "country": "Allemagne",
    "title": "Bad Königshofen im Grabfeld – ville thermale historique de Franconie | Europe Explorer",
    "description": "Découvrez Bad Königshofen im Grabfeld : place historique, hôtel de ville, tour gothique tardive, vestiges des fortifications et thermes FrankenTherme.",
    "kicker": "Basse-Franconie · ville historique et station thermale du Grabfeld",
    "lead": "Bad Königshofen associe un centre médiéval au plan régulier à la tradition thermale franconienne. La place du marché réunit hôtel de ville, clocher et traces de l’ancienne forteresse ; sources minérales et parc thermal se trouvent à proximité.",
    "support": "Explorez la place historique, les monuments et le quartier thermal sur la carte interactive Europe Explorer.",
    "cta": "Découvrir Bad Königshofen sur la carte",
    "storyTitle": "De la forteresse médiévale à la station thermale",
    "factLabel": "Le saviez-vous ?",
    "fact": "Bad Königshofen est attestée dès 741 ; la date et l’emplacement précis de l’ancien domaine royal à l’origine de son nom restent inconnus.",
    "alt": "Place historique de Bad Königshofen im Grabfeld avec l’hôtel de ville et les maisons anciennes",
    "back": "Retour en Allemagne",
    "story": "Bad Königshofen se trouve au cœur du Grabfeld, région historique de Basse-Franconie. La ville est mentionnée pour la première fois dans un document en 741 ; l’ancien domaine royal à l’origine de son nom se situait probablement à l’ouest du centre actuel. Au Moyen Âge, Königshofen était une ville fortifiée sous l’autorité des princes-évêques. Son plan remarquablement régulier, presque en damier, s’organise encore autour d’une vaste place du marché. On y trouve l’hôtel de ville, le Schlundhaus et l’église paroissiale de l’Assomption, dont la tour gothique tardive marque le paysage urbain. Les vestiges des anciennes défenses comprennent des fragments de remparts, une tour à poudre et des casemates. Bad Königshofen est aussi une station thermale : la FrankenTherme exploite les sources minérales locales et possède un lac naturel d’eau thermale. Parc thermal, pavillon de saumure et installations Kneipp invitent à la détente."
  },
  "it": {
    "locale": "it_IT",
    "region": "Bassa Franconia",
    "country": "Germania",
    "title": "Bad Königshofen im Grabfeld – storica città termale francone | Europe Explorer",
    "description": "Scopri Bad Königshofen im Grabfeld: piazza storica, municipio, torre tardogotica, resti delle fortificazioni e terme FrankenTherme.",
    "kicker": "Bassa Franconia · città storica e località termale nel Grabfeld",
    "lead": "Bad Königshofen unisce un centro medievale dalla struttura regolare alla tradizione termale francone. La piazza del mercato raccoglie municipio, torre della chiesa e tracce dell’antica fortezza; poco lontano si trovano sorgenti minerali e parco termale.",
    "support": "Esplora la piazza storica, i monumenti e il quartiere termale sulla mappa interattiva di Europe Explorer.",
    "cta": "Scopri Bad Königshofen sulla mappa",
    "storyTitle": "Da fortezza medievale a città termale",
    "factLabel": "Lo sapevi?",
    "fact": "Bad Königshofen è documentata già nel 741; non sono noti con certezza la data né il luogo preciso dell’antica corte reale da cui deriva il nome.",
    "alt": "Piazza storica di Bad Königshofen im Grabfeld con il municipio e le case antiche",
    "back": "Torna in Germania",
    "story": "Bad Königshofen si trova nel cuore della regione storica del Grabfeld, nella Bassa Franconia. La città è citata per la prima volta in un documento del 741; l’antica corte reale da cui deriva il nome probabilmente sorgeva a ovest dell’attuale centro. Nel Medioevo Königshofen era una città fortificata sotto i principi-vescovi. La pianta urbana, sorprendentemente regolare e quasi a scacchiera, si sviluppa ancora attorno a un’ampia piazza del mercato. Qui si trovano il municipio, lo Schlundhaus e la chiesa parrocchiale dell’Assunzione, la cui torre tardogotica caratterizza il profilo cittadino. Delle antiche difese restano tratti di mura, una torre della polvere e casematte. Oggi Bad Königshofen è anche una località termale: la FrankenTherme sfrutta le sorgenti minerali locali e offre un lago naturale di acqua curativa. Parco termale, padiglione salino e strutture Kneipp invitano al relax."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Neder-Franken",
    "country": "Duitsland",
    "title": "Bad Königshofen im Grabfeld – historische Frankische kuurstad | Europe Explorer",
    "description": "Ontdek Bad Königshofen im Grabfeld met het historische marktplein, stadhuis, laatgotische kerktoren, oude vestingresten en FrankenTherme.",
    "kicker": "Neder-Franken · historische stad en kuuroord in het Grabfeld",
    "lead": "Bad Königshofen combineert een regelmatig aangelegd middeleeuws centrum met Frankische kuurtraditie. Op het marktplein staan het stadhuis, de kerktoren en sporen van de vroegere vesting; mineraalbronnen en een kuurpark liggen vlakbij.",
    "support": "Verken het historische marktplein, bezienswaardigheden en kuurgebied op de interactieve Europe Explorer-kaart.",
    "cta": "Ontdek Bad Königshofen op de kaart",
    "storyTitle": "Van middeleeuwse vestingstad tot kuuroord",
    "factLabel": "Wist je dat?",
    "fact": "Bad Königshofen wordt al in 741 genoemd; de exacte datum en locatie van de oude koninklijke hofstede waaraan de naam is ontleend, zijn onbekend.",
    "alt": "Historisch marktplein van Bad Königshofen im Grabfeld met het stadhuis en oude huizen",
    "back": "Terug naar Duitsland",
    "story": "Bad Königshofen ligt midden in het historische Grabfeld in Neder-Franken. De plaats wordt voor het eerst schriftelijk vermeld in 741; de oude koninklijke hofstede waaraan de naam is ontleend, lag vermoedelijk ten westen van het huidige centrum. In de middeleeuwen was Königshofen een versterkte stad onder de prins-bisschoppen. De opvallend regelmatige, bijna schaakbordvormige plattegrond is nog altijd gericht op het ruime marktplein. Daar staan het stadhuis, het Schlundhaus en de parochiekerk Maria-Tenhemelopneming, waarvan de laatgotische toren de skyline bepaalt. Van de vroegere verdedigingswerken zijn muurresten, een kruittoren en kazematten bewaard. Bad Königshofen is tegenwoordig ook een kuuroord: FrankenTherme benut lokale mineraalbronnen en beschikt over een natuurlijk heilwatermeer. Het kuurpark, de pekelpaviljoen en Kneippvoorzieningen maken het aanbod compleet. Franconische geschiedenis, een karakteristiek oud centrum en ontspanning komen hier samen."
  }
}
export async function onRequest({request}) {
 const url=new URL(request.url),lang=url.pathname.split('/')[1]
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404})
 const t=T[lang],canonical=SITE+'/'+lang+SLUG
 const alts=SUPPORTED.map(c=>'<link rel="alternate" hreflang="'+c+'" href="'+SITE+'/'+c+SLUG+'">').join('')+'<link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'
 const languages=SUPPORTED.map(c=>'<a href="/'+c+SLUG+'" lang="'+c+'"'+(c===lang?' aria-current="page" class="active"':'')+'>'+c.toUpperCase()+'</a>').join('')
 const ld=[{'@context':'https://schema.org','@type':'City',name:'Bad Königshofen im Grabfeld',description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:CENTER.lat,longitude:CENTER.lon}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Bad Königshofen im Grabfeld',item:canonical}]}]
 const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
 const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}">${alts}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">${JSON.stringify(ld).replace(/</g,'\\u003c')}</script><style>
:root{color-scheme:dark}*{box-sizing:border-box}body{margin:0;background:#101c2b;color:#e9edf0;font:16px/1.6 system-ui,sans-serif}.shell{max-width:1500px;margin:auto}.topbar{padding:20px 5%;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #293b4c}.brand{color:#f4f1e9;text-decoration:none;font-weight:800;letter-spacing:2px}.languages{display:flex;gap:8px;flex-wrap:wrap}.languages a{color:#9aabb7;text-decoration:none;font:11px monospace;padding:6px}.languages .active{color:#f2a65a}.hero{padding:44px 7%;background:linear-gradient(120deg,#142334,#20394d)}.crumb{color:#f2a65a;font:11px monospace;margin-bottom:20px}.crumb a{color:inherit}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:38px;align-items:center}.kicker{color:#9aabb7;font:11px monospace;text-transform:uppercase;letter-spacing:1px}.hero h1{font-size:clamp(42px,6vw,74px);line-height:1.05;margin:18px 0;color:#f4f1e9}.lead{font-size:20px;line-height:1.65}.map-support{color:#e3ad72;line-height:1.6}.cta{display:inline-block;margin-top:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font-weight:700;min-height:52px}.photo{display:block;width:100%;height:auto;max-height:none;object-fit:contain}.photo-credit{font-size:12px;color:#aab8c2;margin-top:8px}.photo-credit a{color:#e3ad72}.story{max-width:1000px;margin:auto;padding:55px 25px}.story h2{font-size:30px;color:#f4f1e9}.story p{line-height:1.9;color:#b9c6cf}.fact{margin-top:24px;padding:20px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f}.discovery{padding:35px 5%}.foot{padding:25px 5%;border-top:1px solid #293b4c;color:#81919d}.foot a{color:#c4d0d7}@media(max-width:800px){.hero{padding:32px 22px}.hero-grid{grid-template-columns:1fr;gap:22px}.cta{display:block;text-align:center}.story{padding:35px 22px}.topbar{flex-direction:column;gap:18px}.photo{width:100%}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languages}</nav></header><main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}${COUNTRY_PATH}">${esc(t.country)}</a> · <a href="/${lang}${REGION_PATH}">${esc(t.region)}</a> · <span aria-current="page">Bad Königshofen im Grabfeld</span></nav><div class="hero-grid"><div><div class="kicker">${esc(t.kicker)}</div><h1>Bad Königshofen im Grabfeld</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} ↗</a></div><div><img class="hero-photo photo" src="${PHOTO.src}" alt="${esc(t.alt)}" width="600" height="800" fetchpriority="high"><p class="photo-credit">© ${PHOTO.author} · <a href="${PHOTO.filePage}">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}">${PHOTO.license}</a></p></div></div></section><section class="story"><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></section><section class="discovery">${discovery}</section></main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${COUNTRY_PATH}">${esc(t.back)}</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
export async function onRequestGet({params}) { return onRequest({request:new Request('https://europe-explorer.org/'+params.lang+SLUG)}) }
