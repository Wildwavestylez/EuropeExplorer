import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/switzerland/bellinzona'
const DESTINATION_ID='ch-bellinzona'
const CENTER={lat:'46.1946',lon:'9.0244',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY_PATH='/places/switzerland'
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Bellinzona_Castelgrande.JPG?width=1600',filePage:'https://commons.wikimedia.org/wiki/File:Bellinzona_Castelgrande.JPG',author:'Nitrato',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/',width:2848,height:2136}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
const LANGS={
  "cs": {
    "locale": "cs_CH",
    "country": "Švýcarsko",
    "title": "Bellinzona – švýcarská brána k Alpám a hrady UNESCO | Europe Explorer",
    "description": "Objevte Bellinzona, hlavní město Ticina s hrady Castelgrande, Montebello a Sasso Corbaro, středověkými hradbami a živým historickým centrem.",
    "kicker": "Město tří hradů a alpských cest",
    "lead": "Bellinzona, hlavní město kantonu Ticino, střeží údolní cestu k alpským průsmykům. Její tři hrady UNESCO se tyčí nad historickým centrem plným podloubí, náměstí a italské atmosféry.",
    "support": "Prozkoumejte hrady, historické centrum, Piazza Collegiata i okolní údolí na mapě Europe Exploreru.",
    "cta": "Prozkoumat Bellinzona na mapě",
    "storyTitle": "Pevnost, která střežila cestu přes Alpy",
    "factLabel": "Věděli jste?",
    "fact": "Tři hrady Bellinzony, obranná zeď a městské hradby byly zapsány na seznam UNESCO v roce 2000.",
    "imageAlt": "Hrad Castelgrande nad historickým centrem Bellinzony",
    "back": "Zpět na Švýcarsko",
    "story": "Bellinzona leží v místě, kde se údolí řeky Ticino otevírá směrem k alpským průsmykům. Její poloha po staletí přitahovala obchodníky i vojska a proměnila město v klíčovou bránu mezi severem a Lombardií. Nad historickým centrem se zvedá trojice hradů Castelgrande, Montebello a Sasso Corbaro, propojená obrannými zdmi, které kdysi uzavíraly průchod údolím. Tento výjimečný pozdně středověký systém je od roku 2000 zapsán na seznamu UNESCO. Samotné město však není jen kulisou pevnosti: jeho uličky, podloubí, náměstí Piazza Collegiata a tradiční sobotní trh připomínají živé italsky mluvící Ticino. Bellinzona spojuje strategickou historii s každodenním životem, kavárnami, místními chutěmi a slavnostmi, jako je karneval Rabadan."
  },
  "de": {
    "locale": "de_CH",
    "country": "Schweiz",
    "title": "Bellinzona – Burgenstadt am Alpenweg und UNESCO-Festung | Europe Explorer",
    "description": "Entdecken Sie Bellinzona, die Hauptstadt des Tessins mit den Burgen Castelgrande, Montebello und Sasso Corbaro, mittelalterlichen Mauern und lebendiger Altstadt.",
    "kicker": "Stadt der drei Burgen und Alpenwege",
    "lead": "Bellinzona, die Hauptstadt des Tessins, bewacht den Talweg zu den Alpenpässen. Ihre drei UNESCO-Burgen thronen über einer Altstadt voller Lauben, Plätze und italienischem Lebensgefühl.",
    "support": "Entdecken Sie Burgen, Altstadt, Piazza Collegiata und die umliegenden Täler auf der Europe-Explorer-Karte.",
    "cta": "Bellinzona auf der Karte entdecken",
    "storyTitle": "Die Festung, die den Alpenweg bewachte",
    "factLabel": "Schon gewusst?",
    "fact": "Die drei Burgen, die Wehrmauer und die Stadtbefestigung Bellinzonas wurden 2000 in die UNESCO-Welterbeliste aufgenommen.",
    "imageAlt": "Burg Castelgrande über der historischen Altstadt von Bellinzona",
    "back": "Zurück zur Schweiz",
    "story": "Bellinzona liegt dort, wo sich das Tal des Ticino zu den Alpenpässen öffnet. Diese Lage zog über Jahrhunderte Händler und Heere an und machte die Stadt zu einem wichtigen Tor zwischen dem Norden und der Lombardei. Über der Altstadt erhebt sich die Dreiergruppe der Burgen Castelgrande, Montebello und Sasso Corbaro, verbunden durch Wehrmauern, die einst den Talweg sperrten. Dieses außergewöhnliche spätmittelalterliche Verteidigungssystem gehört seit 2000 zum UNESCO-Welterbe. Die Stadt selbst ist jedoch mehr als die Kulisse einer Festung: Gassen, Lauben, die Piazza Collegiata und der traditionelle Samstagsmarkt zeigen das lebendige italienischsprachige Tessin. Bellinzona verbindet strategische Geschichte mit Alltag, Cafés, regionalen Spezialitäten und Festen wie dem Rabadan-Karneval."
  },
  "en": {
    "locale": "en_CH",
    "country": "Switzerland",
    "title": "Bellinzona – gateway to the Alps and UNESCO castle town | Europe Explorer",
    "description": "Discover Bellinzona, Ticino’s capital, with the castles of Castelgrande, Montebello and Sasso Corbaro, medieval walls and a lively historic centre.",
    "kicker": "A town of three castles and Alpine routes",
    "lead": "Bellinzona, capital of Ticino, guards the valley route towards the Alpine passes. Its three UNESCO castles rise above a historic centre of arcades, piazzas and Italian-speaking culture.",
    "support": "Explore the castles, old town, Piazza Collegiata and surrounding valleys on the Europe Explorer map.",
    "cta": "Explore Bellinzona on the map",
    "storyTitle": "The fortress guarding the Alpine route",
    "factLabel": "Did you know?",
    "fact": "Bellinzona’s three castles, defensive wall and town ramparts were inscribed on the UNESCO World Heritage List in 2000.",
    "imageAlt": "Castelgrande castle rising above Bellinzona’s historic centre",
    "back": "Back to Switzerland",
    "story": "Bellinzona stands where the Ticino valley opens towards the Alpine passes. For centuries, this strategic position drew merchants and armies, turning the town into a gateway between northern Europe and Lombardy. Above the historic centre rises a trio of castles—Castelgrande, Montebello and Sasso Corbaro—linked by defensive walls that once blocked the route through the valley. This remarkable late-medieval fortress system has been a UNESCO World Heritage Site since 2000. Yet the town is more than a setting for its ramparts: narrow streets, arcades, Piazza Collegiata and the traditional Saturday market reveal the lively, Italian-speaking culture of Ticino. Bellinzona brings strategic history together with everyday life, cafés, local flavours and celebrations such as the Rabadan carnival."
  },
  "es": {
    "locale": "es_CH",
    "country": "Suiza",
    "title": "Bellinzona – puerta de los Alpes y ciudad de castillos UNESCO | Europe Explorer",
    "description": "Descubre Bellinzona, capital del Tesino, con los castillos Castelgrande, Montebello y Sasso Corbaro, murallas medievales y un centro histórico animado.",
    "kicker": "Una ciudad de tres castillos y rutas alpinas",
    "lead": "Bellinzona, capital del Tesino, protege la ruta del valle hacia los pasos alpinos. Sus tres castillos UNESCO dominan un centro histórico de soportales, plazas y cultura italófona.",
    "support": "Explora los castillos, el casco antiguo, Piazza Collegiata y los valles cercanos en el mapa de Europe Explorer.",
    "cta": "Explorar Bellinzona en el mapa",
    "storyTitle": "La fortaleza que protegía la ruta alpina",
    "factLabel": "¿Sabías que…?",
    "fact": "Los tres castillos de Bellinzona, la muralla defensiva y las fortificaciones de la ciudad ingresaron en la lista UNESCO en 2000.",
    "imageAlt": "Castelgrande sobre el centro histórico de Bellinzona",
    "back": "Volver a Suiza",
    "story": "Bellinzona se encuentra donde el valle del Ticino se abre hacia los pasos alpinos. Durante siglos, esta posición estratégica atrajo a comerciantes y ejércitos y convirtió la ciudad en una puerta entre el norte de Europa y Lombardía. Sobre el centro histórico se alza un conjunto de tres castillos —Castelgrande, Montebello y Sasso Corbaro— unidos por murallas que antiguamente cerraban el paso por el valle. Este extraordinario sistema defensivo medieval tardío forma parte del Patrimonio Mundial de la UNESCO desde 2000. Pero la ciudad es mucho más que el escenario de sus fortificaciones: calles estrechas, soportales, la Piazza Collegiata y el tradicional mercado de los sábados muestran el carácter vivo del Tesino italófono."
  },
  "fr": {
    "locale": "fr_CH",
    "country": "Suisse",
    "title": "Bellinzone – porte des Alpes et forteresse UNESCO | Europe Explorer",
    "description": "Découvrez Bellinzone, capitale du Tessin, avec les châteaux de Castelgrande, Montebello et Sasso Corbaro, ses remparts médiévaux et son centre animé.",
    "kicker": "Une ville de trois châteaux et de routes alpines",
    "lead": "Bellinzone, capitale du Tessin, garde la route de la vallée vers les cols alpins. Ses trois châteaux UNESCO dominent un centre historique aux arcades, places et accents italophones.",
    "support": "Explorez les châteaux, la vieille ville, la Piazza Collegiata et les vallées voisines sur la carte Europe Explorer.",
    "cta": "Explorer Bellinzone sur la carte",
    "storyTitle": "La forteresse qui gardait la route des Alpes",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les trois châteaux, le mur défensif et les remparts de Bellinzone ont été inscrits au patrimoine mondial de l’UNESCO en 2000.",
    "imageAlt": "Le château de Castelgrande au-dessus du centre historique de Bellinzone",
    "back": "Retour en Suisse",
    "story": "Bellinzone se trouve à l’endroit où la vallée du Tessin s’ouvre vers les cols alpins. Pendant des siècles, cette position stratégique a attiré marchands et armées, faisant de la ville une porte entre l’Europe du Nord et la Lombardie. Au-dessus du centre historique se dresse un ensemble de trois châteaux — Castelgrande, Montebello et Sasso Corbaro — reliés par des remparts qui barraient autrefois le passage dans la vallée. Ce remarquable système défensif de la fin du Moyen Âge est inscrit au patrimoine mondial de l’UNESCO depuis 2000. Pourtant, la ville ne se réduit pas à ses fortifications : ruelles, arcades, Piazza Collegiata et marché traditionnel du samedi témoignent du Tessin italophone vivant."
  },
  "it": {
    "locale": "it_CH",
    "country": "Svizzera",
    "title": "Bellinzona – porta delle Alpi e fortezza UNESCO | Europe Explorer",
    "description": "Scopri Bellinzona, capitale del Ticino, con i castelli di Castelgrande, Montebello e Sasso Corbaro, le mura medievali e un centro storico vivace.",
    "kicker": "Una città di tre castelli e vie alpine",
    "lead": "Bellinzona, capitale del Ticino, custodisce la via della valle verso i passi alpini. I suoi tre castelli UNESCO dominano un centro storico di portici, piazze e cultura italofona.",
    "support": "Esplora i castelli, il centro storico, Piazza Collegiata e le valli vicine sulla mappa Europe Explorer.",
    "cta": "Esplora Bellinzona sulla mappa",
    "storyTitle": "La fortezza che sorvegliava la via alpina",
    "factLabel": "Lo sapevi?",
    "fact": "I tre castelli di Bellinzona, la muraglia difensiva e le fortificazioni cittadine sono stati iscritti nella lista UNESCO nel 2000.",
    "imageAlt": "Il castello di Castelgrande sopra il centro storico di Bellinzona",
    "back": "Torna in Svizzera",
    "story": "Bellinzona sorge nel punto in cui la valle del Ticino si apre verso i passi alpini. Per secoli questa posizione strategica attirò mercanti ed eserciti, trasformando la città in una porta tra l’Europa settentrionale e la Lombardia. Sopra il centro storico si innalza un gruppo di tre castelli — Castelgrande, Montebello e Sasso Corbaro — collegati da mura difensive che un tempo chiudevano il passaggio nella valle. Questo straordinario sistema fortificato tardomedievale è Patrimonio mondiale UNESCO dal 2000. La città, però, non è soltanto lo scenario delle fortificazioni: vicoli, portici, Piazza Collegiata e il tradizionale mercato del sabato raccontano il Ticino italofono e vivace. Bellinzona unisce storia strategica, vita quotidiana, caffè, sapori locali e feste come il carnevale Rabadan."
  },
  "nl": {
    "locale": "nl_CH",
    "country": "Zwitserland",
    "title": "Bellinzona – Alpenpoort en UNESCO-kastelenstad | Europe Explorer",
    "description": "Ontdek Bellinzona, de hoofdstad van Ticino met Castelgrande, Montebello en Sasso Corbaro, middeleeuwse muren en een levendige historische binnenstad.",
    "kicker": "Een stad van drie kastelen en Alpenroutes",
    "lead": "Bellinzona, hoofdstad van Ticino, bewaakt de dalroute naar de Alpenpassen. De drie UNESCO-kastelen torenen boven een historische binnenstad met arcades, pleinen en Italiaanse cultuur.",
    "support": "Verken de kastelen, oude binnenstad, Piazza Collegiata en omliggende dalen op de Europe Explorer-kaart.",
    "cta": "Ontdek Bellinzona op de kaart",
    "storyTitle": "De vesting die de Alpenroute bewaakte",
    "factLabel": "Wist je dat?",
    "fact": "De drie kastelen, verdedigingsmuur en stadswallen van Bellinzona werden in 2000 opgenomen op de UNESCO-Werelderfgoedlijst.",
    "imageAlt": "Castelgrande-kasteel boven de historische binnenstad van Bellinzona",
    "back": "Terug naar Zwitserland",
    "story": "Bellinzona ligt waar het dal van de Ticino zich opent naar de Alpenpassen. Deze strategische ligging trok eeuwenlang handelaren en legers aan en maakte de stad tot een poort tussen Noord-Europa en Lombardije. Boven het historische centrum ligt een drietal kastelen—Castelgrande, Montebello en Sasso Corbaro—verbonden door verdedigingsmuren die vroeger de doorgang door het dal afsloten. Dit bijzondere laatmiddeleeuwse verdedigingssysteem staat sinds 2000 op de UNESCO-Werelderfgoedlijst. De stad is echter meer dan het decor van haar vestingwerken: smalle straten, arcades, Piazza Collegiata en de traditionele zaterdagmarkt tonen het levendige Italiaanstalige Ticino. Bellinzona combineert strategische geschiedenis met het dagelijks leven, cafés, lokale smaken en feesten zoals het Rabadan-carna"
  }
}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'CH',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){const lang=String(params.lang||'').toLowerCase();if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}});const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG,alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n'),languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join(''),breadcrumb='<nav aria-label="Breadcrumb" class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+escapeHtml(t.country)+'</a><span aria-hidden="true">›</span><span aria-current="page">Bellinzona</span></nav>',jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Bellinzona',containedInPlace:{'@type':'AdministrativeArea',name:'Canton of Ticino'},description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:46.1946,longitude:9.0244}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:'Bellinzona',item:canonical}]}],discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID),html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script><style>@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap;margin-bottom:26px}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding:35px 22px}.hero h1{letter-spacing:-1.7px}.cta{width:100%}.story{padding:35px 22px}}@media(max-width:540px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero h1{font-size:42px}}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER <span style="font-weight:500;color:#9aabb7">/ DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><p class="kicker">${escapeHtml(t.kicker)}</p><h1>Bellinzona</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${escapeHtml(t.imageAlt)}" width="${PHOTO.width}" height="${PHOTO.height}" fetchpriority="high"><figcaption class="photo-credit">Photo: <a href="${PHOTO.filePage}" rel="noopener noreferrer">${PHOTO.author} / Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section><section class="story"><h2>${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · DISCOVER</span><a href="/${lang}${COUNTRY_PATH}">${escapeHtml(t.back)}</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
