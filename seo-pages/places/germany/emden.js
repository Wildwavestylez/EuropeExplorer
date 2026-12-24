import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org', SLUG='/places/germany/emden', DESTINATION_ID='de-emden'
const CENTER={lat:'53.3667',lon:'7.2059',zoom:'16'}, SUPPORTED=['cs','de','en','es','fr','it','nl']
const REGION_PATH='/places/germany/niedersachsen', COUNTRY_PATH='/places/germany'
const IMAGE='https://commons.wikimedia.org/wiki/Special:FilePath/Ratsdelft%2C%20Rathaus%20und%20Museumskreuzer%20%22Georg%20Breusing%22%20%28Emden%2C%202023%29.jpg'
const PHOTO={src:IMAGE,filePage:'https://commons.wikimedia.org/wiki/File:Ratsdelft,_Rathaus_und_Museumskreuzer_%22Georg_Breusing%22_(Emden,_2023).jpg',author:'JoachimKohler-HB',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Dolní Sasko",
    "country": "Německo",
    "title": "Emden – přístavní město Východního Fríska, Ratsdelft a muzea | Europe Explorer",
    "description": "Objevte Emden na severu Německa: historický přístav Ratsdelft, radnici s Východofríským zemským muzeem, Kunsthalle, kanály a námořní dědictví.",
    "kicker": "Dolní Sasko · historické přístavní město Východního Fríska",
    "lead": "Emden propojuje více než tisíciletou frískou historii s živým přístavem, kanály a výraznou kulturní scénou. U vody se potkává stará radnice, muzejní lodě i umění.",
    "support": "Prozkoumejte přístav Ratsdelft, historické centrum, muzea a městské kanály na interaktivní mapě Europe Exploreru.",
    "cta": "Objevit Emden na mapě",
    "storyTitle": "Město, jehož příběh plyne s přístavem",
    "story": "Emden leží na severozápadě Německa u ústí řeky Ems a jeho dějiny jsou úzce spojeny s mořem a obchodem. Přístav a vodní kanály utvářely město po staletí; u Ratsdelftu dnes tuto námořní minulost připomínají historické lodě, mezi nimi záchranný křižník Georg Breusing a majáková loď Amrumbank. Nad přístavem stojí radnice, v níž sídlí Východofríském zemském muzeu s regionálními dějinami, uměním a známou městskou zbrojnicí. Emden ale není jen městem lodí a starých obchodních cest. Kunsthalle, založená z iniciativy Henriho Nannena, přináší moderní a současné umění, zatímco Johannes a Lasco Bibliothek uchovává významné knihovní sbírky v historickém prostředí Velkého kostela. A pro hravější stránku města je tu Otto Huus, muzeum komika Otto Waalkese. Emden tak spojuje frískou identitu, přístavní atmosféru a překvapivě bohatý kulturní život.",
    "factLabel": "Věděli jste?",
    "fact": "V Emdenu kotví v Ratsdelftu muzejní lodě a přímo v historické radnici sídlí Východofríském zemském muzeu.",
    "imageAlt": "Radnice v Emdenu, přístav Ratsdelft a muzejní záchranný křižník",
    "back": "Zpět do Dolního Saska"
  },
  "de": {
    "locale": "de_DE",
    "region": "Niedersachsen",
    "country": "Deutschland",
    "title": "Emden – Seehafenstadt in Ostfriesland, Ratsdelft und Museen | Europe Explorer",
    "description": "Entdecke Emden im Nordwesten Deutschlands: den historischen Ratsdelft, das Rathaus mit Ostfriesischem Landesmuseum, die Kunsthalle, Kanäle und maritime Geschichte.",
    "kicker": "Niedersachsen · historische Seehafenstadt in Ostfriesland",
    "lead": "Emden verbindet über tausend Jahre friesische Geschichte mit einem lebendigen Hafen, Kanälen und einer vielseitigen Kulturszene. Am Wasser treffen Rathaus, Museumsschiffe und Kunst aufeinander.",
    "support": "Erkunde Ratsdelft, Altstadt, Museen und die Kanäle auf der interaktiven Europe-Explorer-Karte.",
    "cta": "Emden auf der Karte entdecken",
    "storyTitle": "Eine Stadt, deren Geschichte mit dem Hafen fließt",
    "story": "Emden liegt im Nordwesten Deutschlands an der Emsmündung. Seine Geschichte ist eng mit dem Meer und dem Handel verbunden. Hafen und Kanäle prägten die Stadt über Jahrhunderte; am Ratsdelft erinnern heute Museumsschiffe an diese maritime Vergangenheit, darunter der Seenotrettungskreuzer Georg Breusing und das Feuerschiff Amrumbank. Über dem Hafen steht das Rathaus, in dem das Ostfriesische Landesmuseum regionale Geschichte, Kunst und die bekannte Emder Rüstkammer präsentiert. Emden ist jedoch mehr als eine Stadt der Schiffe und alten Handelswege. Die Kunsthalle, auf Initiative von Henri Nannen gegründet, zeigt moderne und zeitgenössische Kunst. Die Johannes-a-Lasco-Bibliothek bewahrt bedeutende Buchbestände in der historischen Großen Kirche. Eine heitere Seite der Stadt bietet das Otto Huus, das dem Komiker Otto Waalkes gewidmet ist. So vereint Emden ostfriesische Identität, Hafenatmosphäre und ein überraschend reiches Kulturleben.",
    "factLabel": "Schon gewusst?",
    "fact": "Am Ratsdelft liegen Museumsschiffe vor Anker; im historischen Rathaus befindet sich das Ostfriesische Landesmuseum.",
    "imageAlt": "Rathaus in Emden, Ratsdelft und Museumskreuzer",
    "back": "Zurück nach Niedersachsen"
  },
  "en": {
    "locale": "en_US",
    "region": "Lower Saxony",
    "country": "Germany",
    "title": "Emden – East Frisian port, Ratsdelft harbour and museums | Europe Explorer",
    "description": "Explore Emden in north-west Germany: historic Ratsdelft harbour, the town hall and East Frisian State Museum, Kunsthalle, canals and maritime heritage.",
    "kicker": "Lower Saxony · historic seaport in East Frisia",
    "lead": "Emden blends more than a thousand years of Frisian history with an active harbour, canals and a lively cultural scene. Historic town hall, museum ships and art meet along the waterfront.",
    "support": "Explore Ratsdelft harbour, the historic centre, museums and city canals on the Europe Explorer interactive map.",
    "cta": "Explore Emden on the map",
    "storyTitle": "A town shaped by the tide of its harbour",
    "story": "Emden lies in north-west Germany near the mouth of the Ems, and its history is closely tied to the sea and trade. The harbour and canals shaped the town for centuries; today, museum vessels at Ratsdelft recall that maritime past, including the rescue cruiser Georg Breusing and the lightship Amrumbank. Overlooking the water is the town hall, home to the East Frisian State Museum, with regional history, art and a celebrated municipal armoury. Yet Emden is more than ships and old trading routes. The Kunsthalle, established through the initiative of Henri Nannen, presents modern and contemporary art, while the Johannes a Lasco Library preserves important collections in the historic Great Church. A more playful side of the city awaits at Otto Huus, a museum dedicated to comedian Otto Waalkes. Emden brings together Frisian identity, a distinctive harbour atmosphere and a surprisingly rich cultural life.",
    "factLabel": "Did you know?",
    "fact": "Museum vessels are moored at Ratsdelft, while the historic town hall houses the East Frisian State Museum.",
    "imageAlt": "Emden town hall, Ratsdelft harbour and museum rescue cruiser",
    "back": "Back to Lower Saxony"
  },
  "es": {
    "locale": "es_ES",
    "region": "Baja Sajonia",
    "country": "Alemania",
    "title": "Emden – puerto frisón, Ratsdelft y museos marítimos | Europe Explorer",
    "description": "Descubre Emden, en el noroeste de Alemania: el puerto histórico Ratsdelft, el ayuntamiento y el Museo Regional de Frisia Oriental, la Kunsthalle y sus canales.",
    "kicker": "Baja Sajonia · histórica ciudad portuaria de Frisia Oriental",
    "lead": "Emden une más de mil años de historia frisona con un puerto activo, canales y una animada vida cultural. Junto al agua conviven el ayuntamiento histórico, barcos museo y arte.",
    "support": "Explora Ratsdelft, el centro histórico, los museos y los canales en el mapa interactivo de Europe Explorer.",
    "cta": "Descubrir Emden en el mapa",
    "storyTitle": "Una ciudad cuya historia navega con su puerto",
    "story": "Emden se encuentra en el noroeste de Alemania, cerca de la desembocadura del Ems, y su historia está estrechamente ligada al mar y al comercio. El puerto y los canales marcaron la ciudad durante siglos; hoy, los barcos museo de Ratsdelft recuerdan ese pasado marítimo, entre ellos el crucero de salvamento Georg Breusing y el buque faro Amrumbank. Sobre el agua se alza el ayuntamiento, sede del Museo Regional de Frisia Oriental, con historia local, arte y una célebre armería municipal. Pero Emden es mucho más que barcos y antiguas rutas comerciales. La Kunsthalle, impulsada por Henri Nannen, presenta arte moderno y contemporáneo, mientras que la Biblioteca Johannes a Lasco conserva importantes colecciones en la histórica Gran Iglesia. Para un lado más divertido de la ciudad está Otto Huus, dedicado al humorista Otto Waalkes. Emden reúne así identidad frisona, ambiente portuario y una vida cultural sorprendentemente rica.",
    "factLabel": "¿Sabías que…?",
    "fact": "En Ratsdelft están amarrados varios barcos museo y el ayuntamiento histórico alberga el Museo Regional de Frisia Oriental.",
    "imageAlt": "Ayuntamiento de Emden, puerto Ratsdelft y barco museo de salvamento",
    "back": "Volver a Baja Sajonia"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Basse-Saxe",
    "country": "Allemagne",
    "title": "Emden – port frison, Ratsdelft et musées maritimes | Europe Explorer",
    "description": "Découvrez Emden, au nord-ouest de l’Allemagne : le port historique Ratsdelft, l’hôtel de ville et le musée régional de Frise orientale, la Kunsthalle et les canaux.",
    "kicker": "Basse-Saxe · ville portuaire historique de Frise orientale",
    "lead": "Emden associe plus de mille ans d’histoire frisonne à un port vivant, des canaux et une scène culturelle dynamique. Au bord de l’eau se côtoient hôtel de ville historique, navires-musées et art.",
    "support": "Explorez Ratsdelft, le centre historique, les musées et les canaux sur la carte interactive Europe Explorer.",
    "cta": "Découvrir Emden sur la carte",
    "storyTitle": "Une ville dont l’histoire suit le rythme du port",
    "story": "Emden se situe au nord-ouest de l’Allemagne, près de l’embouchure de l’Ems, et son histoire est intimement liée à la mer et au commerce. Le port et les canaux ont façonné la ville pendant des siècles ; aujourd’hui, les navires-musées de Ratsdelft rappellent ce passé maritime, notamment le croiseur de sauvetage Georg Breusing et le bateau-phare Amrumbank. Au-dessus de l’eau se dresse l’hôtel de ville, qui abrite le musée régional de Frise orientale, consacré à l’histoire locale, à l’art et à une célèbre armurerie municipale. Emden ne se résume pourtant pas aux navires et aux anciennes routes commerciales. La Kunsthalle, créée à l’initiative de Henri Nannen, présente l’art moderne et contemporain. La bibliothèque Johannes a Lasco conserve des collections remarquables dans la Grande Église historique. Pour une note plus légère, Otto Huus rend hommage à l’humoriste Otto Waalkes. Emden réunit ainsi identité frisonne, atmosphère portuaire et vie culturelle étonnamment riche.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Des navires-musées sont amarrés à Ratsdelft et l’hôtel de ville historique accueille le musée régional de Frise orientale.",
    "imageAlt": "Hôtel de ville d’Emden, port Ratsdelft et navire-musée de sauvetage",
    "back": "Retour en Basse-Saxe"
  },
  "it": {
    "locale": "it_IT",
    "region": "Bassa Sassonia",
    "country": "Germania",
    "title": "Emden – porto frisone, Ratsdelft e musei marittimi | Europe Explorer",
    "description": "Scopri Emden, nel nord-ovest della Germania: il porto storico Ratsdelft, il municipio con il Museo regionale della Frisia orientale, la Kunsthalle e i canali.",
    "kicker": "Bassa Sassonia · storica città portuale della Frisia orientale",
    "lead": "Emden unisce oltre mille anni di storia frisone a un porto vivace, canali e una scena culturale dinamica. Sul lungofiume si incontrano municipio storico, navi museo e arte.",
    "support": "Esplora Ratsdelft, il centro storico, i musei e i canali sulla mappa interattiva di Europe Explorer.",
    "cta": "Scopri Emden sulla mappa",
    "storyTitle": "Una città la cui storia segue il porto",
    "story": "Emden si trova nel nord-ovest della Germania, vicino alla foce dell’Ems, e la sua storia è strettamente legata al mare e al commercio. Il porto e i canali hanno modellato la città per secoli; oggi le navi museo di Ratsdelft ricordano quel passato marittimo, tra cui il cruiser di soccorso Georg Breusing e la nave-faro Amrumbank. Sopra l’acqua si affaccia il municipio, sede del Museo regionale della Frisia orientale, con storia locale, arte e una celebre armeria civica. Emden però non è soltanto una città di navi e antiche rotte commerciali. La Kunsthalle, nata su iniziativa di Henri Nannen, presenta arte moderna e contemporanea; la biblioteca Johannes a Lasco custodisce importanti collezioni nella storica Grande Chiesa. Un lato più giocoso si scopre all’Otto Huus, dedicato al comico Otto Waalkes. Emden unisce così identità frisone, atmosfera portuale e una vita culturale sorprendentemente ricca.",
    "factLabel": "Lo sapevi?",
    "fact": "A Ratsdelft sono ormeggiate navi museo e il municipio storico ospita il Museo regionale della Frisia orientale.",
    "imageAlt": "Municipio di Emden, porto Ratsdelft e nave museo di soccorso",
    "back": "Torna in Bassa Sassonia"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Nedersaksen",
    "country": "Duitsland",
    "title": "Emden – Oost-Friese havenstad, Ratsdelft en maritieme musea | Europe Explorer",
    "description": "Ontdek Emden in Noordwest-Duitsland: de historische haven Ratsdelft, het stadhuis met het Oost-Fries Museum, de Kunsthalle en de stadskanalen.",
    "kicker": "Nedersaksen · historische havenstad in Oost-Friesland",
    "lead": "Emden verbindt meer dan duizend jaar Friese geschiedenis met een levendige haven, kanalen en een bruisend cultureel aanbod. Aan het water ontmoeten het historische stadhuis, museumschepen en kunst elkaar.",
    "support": "Verken Ratsdelft, de historische binnenstad, musea en stadskanalen op de interactieve kaart van Europe Explorer.",
    "cta": "Ontdek Emden op de kaart",
    "storyTitle": "Een stad waarvan de geschiedenis met de haven meebeweegt",
    "story": "Emden ligt in Noordwest-Duitsland bij de monding van de Eems en zijn geschiedenis is nauw verbonden met de zee en handel. De haven en kanalen vormden de stad eeuwenlang; museumschepen bij Ratsdelft herinneren vandaag aan dat maritieme verleden, waaronder de reddingskruiser Georg Breusing en het lichtschip Amrumbank. Boven het water staat het stadhuis, waar het Oost-Fries Museum regionale geschiedenis, kunst en een beroemde stedelijke wapenkamer presenteert. Emden is echter meer dan schepen en oude handelsroutes. De Kunsthalle, opgericht op initiatief van Henri Nannen, toont moderne en hedendaagse kunst. De Johannes a Lasco-bibliotheek bewaart belangrijke collecties in de historische Grote Kerk. Een luchtiger kant van de stad vind je in Otto Huus, gewijd aan komiek Otto Waalkes. Zo combineert Emden Friese identiteit, een uitgesproken havensfeer en een verrassend rijk cultureel leven.",
    "factLabel": "Wist je dat?",
    "fact": "Bij Ratsdelft liggen museumschepen voor anker en in het historische stadhuis is het Oost-Fries Museum gevestigd.",
    "imageAlt": "Stadhuis van Emden, haven Ratsdelft en museumschip voor redding",
    "back": "Terug naar Nedersaksen"
  }
}
function html(lang){const t=T[lang],canonical=SITE+'/'+lang+SLUG,alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join(''),related=destinationDiscoveryHtml({destinationId:DESTINATION_ID,lang}),jsonLd={'@context':'https://schema.org','@type':'Place','name':'Emden','url':canonical,'description':t.description,'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}};return '<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(t.title)+'</title><meta name="description" content="'+esc(t.description)+'"><link rel="canonical" href="'+canonical+'">'+alternates+'<link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'"><meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+IMAGE+'"><script type="application/ld+json">'+JSON.stringify(jsonLd)+'</script><style>body{margin:0;background:#101c2b;color:#e9edf0;font:16px Arial,sans-serif}.shell{max-width:1400px;margin:auto}.topbar,.foot{padding:22px 6%;border-bottom:1px solid #293b4c;display:flex;justify-content:space-between;gap:18px}.brand{color:#f2a65a;text-decoration:none;font-weight:bold}.languages a{color:#aab8c3;padding:6px;text-decoration:none}.hero{padding:50px 7%;background:#172b3e}.crumb,.kicker{color:#f2a65a;font-size:12px;letter-spacing:1px;text-transform:uppercase}.crumb a{color:#f2a65a}.hero-grid{display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:center;margin-top:24px}.hero h1{font-size:clamp(38px,6vw,72px);margin:18px 0}.lead{font-size:20px;line-height:1.6}.map-support{color:#e3ad72;line-height:1.6}.cta{display:inline-block;background:#f2a65a;color:#172536;text-decoration:none;padding:16px 22px;margin-top:20px;font-weight:bold}.hero-photo{width:100%;height:auto;display:block;border-radius:10px}.story{max-width:1000px;margin:50px auto;padding:0 24px}.story h2{font-size:30px}.story p{line-height:1.8;color:#bdc9d2}.fact{padding:20px;border-left:3px solid #f2a65a;background:#172b3e;margin-top:25px}@media(max-width:800px){.topbar{flex-wrap:wrap}.hero-grid{grid-template-columns:1fr}.hero-photo{margin-top:8px}.cta{width:auto;max-width:100%}}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">'+SUPPORTED.map(l=>'<a href="/'+l+SLUG+'">'+l.toUpperCase()+'</a>').join('')+'</nav></header><main><section class="hero"><div class="crumb"><a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> / <a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> / Emden</div><div class="hero-grid"><div><div class="kicker">'+esc(t.kicker)+'</div><h1>Emden</h1><p class="lead">'+esc(t.lead)+'</p><p class="map-support">'+esc(t.support)+'</p><a class="cta" href="'+mapUrl(lang)+'">'+esc(t.cta)+' ↗</a></div><img class="hero-photo" src="'+IMAGE+'" alt="'+esc(t.imageAlt)+'" loading="eager" width="1280" height="960"></div></section><section class="story"><h2>'+esc(t.storyTitle)+'</h2><p>'+esc(t.story)+'</p><div class="fact"><strong>'+esc(t.factLabel)+'</strong> '+esc(t.fact)+'</div><p><small>Bild: JoachimKohler-HB, Wikimedia Commons, CC0 1.0 · <a href="'+PHOTO.filePage+'">Quelle und Lizenz</a>. Historische Angaben: <a href="https://www.emden-ludgeri.de/Ludgerikirche">Kirchengemeinde Emden</a> und <a href="https://www.ostfriesland.travel/sehenswuerdigkeiten/sehenswuerdigkeit/sehenswuerdigkeit/100034416--ludgeri-kirche-mit-arp-schnitger-orgel">Ostfriesland Tourismus</a>.</small></p></section>'+related+'</main><footer class="foot">EUROPE EXPLORER · BUILT FOR THE CURIOUS <a href="/'+lang+COUNTRY_PATH+'">'+esc(t.back)+'</a></footer></div></body></html>'}
export async function onRequest({request}){const lang=new URL(request.url).pathname.split('/')[1];if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404});return new Response(html(lang),{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
