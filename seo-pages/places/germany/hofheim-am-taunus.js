import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org',SLUG='/places/germany/hofheim-am-taunus',ID='de-hofheim-am-taunus'
const CENTER={lat:'50.0906',lon:'8.4494',zoom:'17'},LANGS=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Hofheim_Taunus_Stadt_5857.jpg?width=1800',filePage:'https://commons.wikimedia.org/wiki/File:Hofheim_Taunus_Stadt_5857.jpg',author:'Jerry Fischer',license:'GFDL 1.2+',licenseUrl:'https://www.gnu.org/licenses/old-licenses/fdl-1.2.html'}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const T={
  "cs": {
    "locale": "cs_CZ",
    "country": "Německo",
    "region": "Hesensko",
    "title": "Hofheim am Taunus – hrázděné staré město a zelený Taunus | Europe Explorer",
    "description": "Objevte Hofheim am Taunus, historické město mezi Frankfurtem a Wiesbadenem s hrázděným centrem, radnicí z roku 1529 a vyhlídkovou věží Meisterturm.",
    "kicker": "Hesensko · historické město na zeleném úpatí Taunusu",
    "lead": "Hofheim spojuje půvab hrázděného starého města s lesy Taunusu a živým regionem Rýn–Mohan. Z jeho vyhlídek se otevírá pohled až na frankfurtské panorama.",
    "support": "Na mapě Europe Exploreru prozkoumejte historické centrum, Meisterturm i zelené okolí Hofheimu.",
    "cta": "Objevit Hofheim na mapě",
    "storyTitle": "Staré město mezi římskými stopami a lesy Taunusu",
    "story": "Hofheim leží na jižním svahu Taunusu, mezi Frankfurtem a Wiesbadenem, a jeho minulost sahá hluboko do pravěku. Nejstarší stopy osídlení v okolí Hochfeldu pocházejí podle městského muzea až z paleolitu; později zde zanechaly své stopy keltské kultury i Římané. Dnešní historické centrum připomíná dobu hrabat z Eppsteinu: stará radnice byla postavena roku 1529 a hrázděnou podobu získala při úpravách kolem roku 1900. Věž kostela sv. Petra a Pavla po staletí tvoří charakteristickou dominantu města, zatímco u Untertoru se dochovaly části někdejšího opevnění. Nad městem na Kapellenbergu stojí Meisterturm, ocelová rozhledna dokončená roku 1929, jejíž vyhlídková plošina je ve výšce 32 metrů. Hofheim však není jen historickou zastávkou: téměř dvě pětiny jeho území pokrývají lesy a příroda Hochtaunusu začíná prakticky za městskými domy.",
    "factLabel": "Věděli jste?",
    "fact": "Meisterturm byl dokončen v roce 1929; na vyhlídkovou plošinu ve výšce 32 metrů vede 173 schodů.",
    "imageAlt": "Historické centrum Hofheim am Taunus s kostelem svatého Petra a Pavla",
    "back": "Zpět do Německa"
  },
  "de": {
    "locale": "de_DE",
    "country": "Deutschland",
    "region": "Hessen",
    "title": "Hofheim am Taunus – Fachwerk-Altstadt und grüner Taunus | Europe Explorer",
    "description": "Entdecke Hofheim am Taunus zwischen Frankfurt und Wiesbaden: eine Fachwerk-Altstadt, das Rathaus von 1529 und den Aussichtsturm Meisterturm.",
    "kicker": "Hessen · historische Stadt am grünen Taunushang",
    "lead": "Hofheim verbindet eine charmante Fachwerk-Altstadt mit den Wäldern des Taunus und der lebendigen Rhein-Main-Region. Von seinen Aussichtspunkten reicht der Blick bis zur Frankfurter Skyline.",
    "support": "Entdecke auf der Europe-Explorer-Karte die Altstadt, den Meisterturm und Hofheims grüne Umgebung.",
    "cta": "Hofheim auf der Karte entdecken",
    "storyTitle": "Eine Altstadt zwischen frühen Siedlungsspuren und Taunuswäldern",
    "story": "Hofheim liegt am Südhang des Taunus zwischen Frankfurt und Wiesbaden; seine Geschichte reicht weit in die Vorgeschichte zurück. Die ältesten Siedlungsspuren im Bereich Hochfeld datieren laut Stadtmuseum in die Altsteinzeit, später prägten keltische Kulturen und die Römer die Umgebung. Die heutige Altstadt erinnert an die Zeit der Grafen von Eppstein: Das Alte Rathaus wurde 1529 errichtet und erhielt bei Umbauten um 1900 seinen Fachwerkvorbau. Der Turm der katholischen Kirche St. Peter und Paul prägt seit Jahrhunderten das Stadtbild, während am Untertor Reste der früheren Befestigung erhalten sind. Über der Stadt erhebt sich auf dem Kapellenberg der Meisterturm, ein stählerner Aussichtsturm, der 1929 fertiggestellt wurde. Seine Plattform liegt 32 Meter hoch. Hofheim ist jedoch nicht nur ein historischer Zwischenstopp: Fast 40 Prozent des Stadtgebiets sind bewaldet, und die Natur des Hochtaunus beginnt praktisch direkt hinter den Häusern.",
    "factLabel": "Schon gewusst?",
    "fact": "Der Meisterturm wurde 1929 fertiggestellt. 173 Stufen führen zur 32 Meter hohen Aussichtsplattform.",
    "imageAlt": "Historische Altstadt von Hofheim am Taunus mit der Kirche St. Peter und Paul",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_GB",
    "country": "Germany",
    "region": "Hesse",
    "title": "Hofheim am Taunus – half-timbered old town and green Taunus hills | Europe Explorer",
    "description": "Explore Hofheim am Taunus between Frankfurt and Wiesbaden, with its half-timbered old town, 1529 town hall and Meisterturm lookout.",
    "kicker": "Hesse · a historic town on the green Taunus slopes",
    "lead": "Hofheim pairs a characterful half-timbered old town with Taunus woodland and the lively Rhine-Main region. Its viewpoints look out towards Frankfurt’s skyline.",
    "support": "Explore Hofheim’s historic centre, Meisterturm tower and green surroundings on the Europe Explorer map.",
    "cta": "Discover Hofheim on the map",
    "storyTitle": "An old town between ancient traces and Taunus woodland",
    "story": "Hofheim sits on the southern slopes of the Taunus between Frankfurt and Wiesbaden, with a history reaching far into prehistory. According to the town museum, the oldest settlement traces around Hochfeld date to the Palaeolithic; Celtic cultures and the Romans later left their mark on the area. The present old town recalls the rule of the Counts of Eppstein: the Old Town Hall was built in 1529 and gained its half-timbered porch during renovation around 1900. The tower of St Peter and Paul Church has shaped the town’s skyline for centuries, while remnants of the former fortifications survive by the Untertor gate. Above town, the Meisterturm stands on Kapellenberg: a steel lookout tower completed in 1929, with a viewing platform 32 metres above ground. Hofheim is more than a historic stop, however. Forest covers almost 40 per cent of its municipal area, bringing the natural landscapes of the Hochtaunus close to everyday town life.",
    "factLabel": "Did you know?",
    "fact": "The Meisterturm was completed in 1929; 173 steps lead to its observation deck 32 metres above ground.",
    "imageAlt": "Hofheim am Taunus historic centre with St Peter and Paul Church",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "country": "Alemania",
    "region": "Hesse",
    "title": "Hofheim am Taunus – casco antiguo de entramado y bosques del Taunus | Europe Explorer",
    "description": "Descubre Hofheim am Taunus, entre Fráncfort y Wiesbaden, con su casco antiguo de entramado, ayuntamiento de 1529 y torre panorámica Meisterturm.",
    "kicker": "Hesse · ciudad histórica en las verdes laderas del Taunus",
    "lead": "Hofheim combina un encantador casco antiguo de entramado con los bosques del Taunus y la animada región Rin-Meno. Desde sus miradores se divisa el horizonte de Fráncfort.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, la torre Meisterturm y el entorno verde de Hofheim.",
    "cta": "Descubrir Hofheim en el mapa",
    "storyTitle": "Un casco antiguo entre huellas antiguas y bosques del Taunus",
    "story": "Hofheim se encuentra en la vertiente sur del Taunus, entre Fráncfort y Wiesbaden, y su historia se remonta a la prehistoria. Según el museo municipal, los vestigios de asentamiento más antiguos de Hochfeld pertenecen al Paleolítico; después, las culturas celtas y los romanos dejaron su huella en la zona. El casco antiguo actual recuerda el dominio de los condes de Eppstein: el antiguo ayuntamiento se construyó en 1529 y recibió su porche de entramado durante las reformas de alrededor de 1900. La torre de la iglesia de San Pedro y San Pablo lleva siglos marcando el perfil urbano, mientras que junto a Untertor se conservan restos de las antiguas fortificaciones. Sobre la ciudad, en Kapellenberg, se alza el Meisterturm, una torre metálica de observación terminada en 1929 cuya plataforma está a 32 metros de altura. Hofheim no es solo una parada histórica: casi el 40 % de su territorio está cubierto de bosques y la naturaleza del Hochtaunus comienza prácticamente al salir de las calles.",
    "factLabel": "¿Sabías que…?",
    "fact": "El Meisterturm se terminó en 1929; 173 escalones conducen a su plataforma panorámica, situada a 32 metros.",
    "imageAlt": "Centro histórico de Hofheim am Taunus con la iglesia de San Pedro y San Pablo",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "country": "Allemagne",
    "region": "Hesse",
    "title": "Hofheim am Taunus – vieille ville à colombages et forêts du Taunus | Europe Explorer",
    "description": "Découvrez Hofheim am Taunus entre Francfort et Wiesbaden, avec sa vieille ville à colombages, son hôtel de ville de 1529 et la tour panoramique Meisterturm.",
    "kicker": "Hesse · ville historique sur les pentes verdoyantes du Taunus",
    "lead": "Hofheim associe une vieille ville pleine de charme à colombages aux forêts du Taunus et à l’énergie de la région Rhin-Main. Ses belvédères offrent une vue jusqu’à la silhouette de Francfort.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, la tour Meisterturm et les environs verdoyants de Hofheim.",
    "cta": "Découvrir Hofheim sur la carte",
    "storyTitle": "Une vieille ville entre vestiges anciens et forêts du Taunus",
    "story": "Hofheim se trouve sur le versant sud du Taunus, entre Francfort et Wiesbaden, et son histoire remonte à la préhistoire. Selon le musée municipal, les plus anciennes traces d’habitat autour de Hochfeld datent du Paléolithique ; les cultures celtiques puis les Romains ont également marqué la région. La vieille ville actuelle rappelle l’époque des comtes d’Eppstein : l’ancien hôtel de ville fut construit en 1529 et reçut son porche à colombages lors de rénovations vers 1900. La tour de l’église Saint-Pierre-et-Saint-Paul façonne le paysage urbain depuis des siècles, tandis que des vestiges des anciennes fortifications subsistent près de l’Untertor. Au-dessus de la ville, sur le Kapellenberg, se dresse le Meisterturm, une tour métallique achevée en 1929 dont la plateforme d’observation culmine à 32 mètres. Hofheim n’est pas seulement une halte historique : près de 40 % de son territoire est couvert de forêts et la nature du Hochtaunus commence presque au seuil des maisons.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le Meisterturm fut achevé en 1929 ; 173 marches mènent à sa plateforme d’observation située à 32 mètres.",
    "imageAlt": "Centre historique de Hofheim am Taunus et église Saint-Pierre-et-Saint-Paul",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "country": "Germania",
    "region": "Assia",
    "title": "Hofheim am Taunus – centro storico a graticcio e boschi del Taunus | Europe Explorer",
    "description": "Scopri Hofheim am Taunus, tra Francoforte e Wiesbaden, con il centro storico a graticcio, il municipio del 1529 e la torre panoramica Meisterturm.",
    "kicker": "Assia · città storica sulle verdi pendici del Taunus",
    "lead": "Hofheim unisce un suggestivo centro storico a graticcio ai boschi del Taunus e alla vivace regione Reno-Meno. Dai suoi punti panoramici si vede lo skyline di Francoforte.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico, la torre Meisterturm e il verde intorno a Hofheim.",
    "cta": "Scopri Hofheim sulla mappa",
    "storyTitle": "Un centro storico tra antiche tracce e boschi del Taunus",
    "story": "Hofheim sorge sul versante meridionale del Taunus, tra Francoforte e Wiesbaden, e la sua storia risale alla preistoria. Secondo il museo cittadino, le tracce più antiche di insediamento nell’area di Hochfeld risalgono al Paleolitico; in seguito culture celtiche e Romani hanno lasciato segni nel territorio. Il centro storico attuale richiama l’epoca dei conti di Eppstein: il vecchio municipio fu costruito nel 1529 e ricevette il portico a graticcio durante i lavori intorno al 1900. La torre della chiesa di San Pietro e Paolo caratterizza da secoli il profilo della città, mentre presso l’Untertor restano parti delle antiche fortificazioni. Sopra l’abitato, sul Kapellenberg, si trova il Meisterturm, torre panoramica in acciaio completata nel 1929, con piattaforma a 32 metri d’altezza. Hofheim non è soltanto una tappa storica: quasi il 40 per cento del territorio comunale è coperto da boschi e la natura dell’Hochtaunus comincia praticamente appena fuori dalle case.",
    "factLabel": "Lo sapevi?",
    "fact": "Il Meisterturm fu completato nel 1929; 173 gradini conducono alla piattaforma panoramica alta 32 metri.",
    "imageAlt": "Centro storico di Hofheim am Taunus con la chiesa di San Pietro e Paolo",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "country": "Duitsland",
    "region": "Hessen",
    "title": "Hofheim am Taunus – vakwerkstad en groene Taunusbossen | Europe Explorer",
    "description": "Ontdek Hofheim am Taunus tussen Frankfurt en Wiesbaden, met een vakwerkrijke oude binnenstad, het stadhuis uit 1529 en uitzichttoren Meisterturm.",
    "kicker": "Hessen · historische stad aan de groene Taunushelling",
    "lead": "Hofheim combineert een sfeervolle vakwerk-binnenstad met Taunusbossen en de levendige Rijn-Mainregio. Vanaf uitzichtpunten kijk je richting de skyline van Frankfurt.",
    "support": "Verken op de Europe Explorer-kaart de historische binnenstad, de Meisterturm en het groene landschap rond Hofheim.",
    "cta": "Hofheim op de kaart ontdekken",
    "storyTitle": "Een oude stad tussen vroege sporen en Taunusbossen",
    "story": "Hofheim ligt op de zuidelijke helling van de Taunus, tussen Frankfurt en Wiesbaden, en heeft een geschiedenis die ver teruggaat in de prehistorie. Volgens het stadsmuseum dateren de oudste nederzettingssporen rond Hochfeld uit het Paleolithicum; later lieten Keltische culturen en de Romeinen hun sporen achter. De huidige oude binnenstad herinnert aan de graven van Eppstein: het oude stadhuis werd in 1529 gebouwd en kreeg rond 1900 bij een verbouwing zijn vakwerkportaal. De toren van de kerk St. Peter en Paul bepaalt al eeuwen het stadsbeeld, terwijl bij de Untertor resten van de vroegere stadsmuur bewaard zijn gebleven. Boven de stad staat op de Kapellenberg de Meisterturm, een stalen uitzichttoren die in 1929 werd voltooid. Het uitzichtplatform ligt 32 meter hoog. Hofheim is meer dan een historische tussenstop: bijna 40 procent van het gemeentelijke grondgebied bestaat uit bos en de natuur van de Hochtaunus begint vrijwel direct achter de huizen.",
    "factLabel": "Wist je dat?",
    "fact": "De Meisterturm werd in 1929 voltooid; 173 treden leiden naar het uitzichtplatform op 32 meter hoogte.",
    "imageAlt": "Historische binnenstad van Hofheim am Taunus met de kerk St. Peter en Paul",
    "back": "Terug naar Duitsland"
  }
}
function breadcrumb/(lang,t){return '<nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places">Europe</a> <span aria-hidden="true">/</span> <a href="/'+lang+'/places/germany">'+esc(t.country)+'</a> <span aria-hidden="true">/</span> <a href="/'+lang+'/places/germany/hessen">'+esc(t.region)+'</a> <span aria-hidden="true">/</span> <span aria-current="page">Hofheim am Taunus</span></nav>'}
export async function onRequestGet({params}){const lang=LANGS.includes(params?.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const languageLinks=LANGS.map(l=>'<a href="/'+l+SLUG+'"'+(l===lang?' class="active" aria-current="page"':'')+'>'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@type':'City','name':'Hofheim am Taunus','containedInPlace':{'@type':'AdministrativeArea','name':'Hesse, Germany'},'url':canonical,'description':t.description,'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon}};const breadcrumbLd={'@context':'https://schema.org','@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':'Europe','item':SITE+'/'+lang+'/places'},{'@type':'ListItem','position':2,'name':t.country,'item':SITE+'/'+lang+'/places/germany'},{'@type':'ListItem','position':3,'name':t.region,'item':SITE+'/'+lang+'/places/germany/hessen'},{'@type':'ListItem','position':4,'name':'Hofheim am Taunus','item':canonical}]};const discovery=await destinationDiscoveryHtml(lang,ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}">${LANGS.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('')}<link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}"><meta property="og:type" content="website"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd)}</script><script type="application/ld+json">${JSON.stringify(breadcrumbLd)}</script><style>*{box-sizing:border-box}body{margin:0;background:#0d1b2a;color:#f3f0e8;font-family:Inter,Arial,sans-serif}.shell{max-width:1440px;margin:auto}.topbar{padding:22px clamp(22px,5vw,78px);display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #293b4c}.brand{color:#f2a65a;text-decoration:none;font-weight:800;letter-spacing:1.5px}.brand-light{color:#aab8c3;font-weight:400}.languages{display:flex;gap:12px}.languages a{color:#aab8c3;text-decoration:none;font:12px monospace}.languages a.active{color:#f2a65a}.hero{padding:48px clamp(22px,5vw,78px) 36px}.crumb{font-size:12px;color:#90a2b1;margin-bottom:26px}.crumb a{color:#c3d0d8;text-decoration:none}.hero-grid{display:grid;grid-template-columns:1fr 1fr;gap:42px;align-items:center}.kicker{color:#e4b47d;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:16px}.copy h1{font-size:clamp(38px,5vw,66px);letter-spacing:-2px;margin:0 0 20px}.lead{font-size:clamp(17px,2vw,21px);line-height:1.65;color:#d4dde2;margin:0 0 18px}.map-support{font-size:14px;line-height:1.7;color:#9eb0bd;margin:0 0 22px}.cta{display:inline-flex;align-items:center;gap:12px;padding:15px 22px;border-radius:8px;background:#e8a65d;color:#172332;text-decoration:none;font-weight:750;min-height:50px}.photo-wrap{margin:0}.hero-photo{display:block;width:100%;height:auto;max-height:none;object-fit:contain;border-radius:12px}.photo-credit{margin-top:10px;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:52px 28px}.story h2{font-size:clamp(23px,3vw,34px);line-height:1.25;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,78px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:36px}.story{padding:42px 24px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column;gap:18px}.languages{justify-content:flex-start}.hero{padding:30px 22px}.copy h1{letter-spacing:-1.5px}.lead{font-size:16px}.cta{width:100%;justify-content:center}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER <span class="brand-light">/ DISCOVER</span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb(lang,t)}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Hofheim am Taunus</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="/?view=map&country=DE&lang=${lang}&lat=${CENTER.lat}&lon=${CENTER.lon}&zoom=${CENTER.zoom}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="853" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons · ${PHOTO.author}</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/germany">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
