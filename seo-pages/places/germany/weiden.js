import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/weiden'
const DESTINATION_ID='de-weiden'
const CENTER={lat:'49.67528',lon:'12.16316',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Oberer%20Markt%20Weiden%20in%20der%20Oberpfalz%202021.jpg?width=1800","filePage":"https://commons.wikimedia.org/wiki/File:Oberer_Markt_Weiden_in_der_Oberpfalz_2021.jpg","author":"HaSt","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"}
const REGION_PATH='/places/germany/oberpfalz'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_DE",
    "region": "Horní Falc",
    "country": "Německo",
    "title": "Weiden in der Oberpfalz – renesanční radnice, hudba Maxe Regera a porcelán | Europe Explorer",
    "description": "Poznejte Weiden in der Oberpfalz: barevné renesanční náměstí, historickou radnici s zvonkohrou, kostel sv. Josefa v secesním stylu a hudební odkaz Maxe Regera.",
    "kicker": "Horní Falc · renesanční náměstí, hudba a porcelán",
    "lead": "Weiden spojuje pestré historické tržiště s hudebním dědictvím Maxe Regera a tradicí výroby skla i porcelánu. V srdci města stojí samostatná renesanční radnice obklopená štíty starých měšťanských domů.",
    "support": "Prozkoumejte historické tržiště, kostely, muzea i zelené okolí Weidenu na interaktivní mapě Europe Exploreru.",
    "cta": "Objevit Weiden na mapě",
    "storyTitle": "Město na Zlaté cestě s hudebním a řemeslným dědictvím",
    "story": "Weiden in der Oberpfalz leží v severní Horní Falci na řece Waldnaab, v krajině mezi pahorkatinami a lesy Oberpfälzer Wald. První písemná zmínka o městě pochází z roku 1241; jeho poloha na křižovatce obchodních cest, včetně Zlaté cesty spojující Prahu a Norimberk, podpořila rozvoj tržiště a řemesel. Dlouhé náměstí tvoří Oberer a Unterer Markt, propojené městskými branami a lemované barevnými renesančními domy. Uprostřed stojí Altes Rathaus z let 1539–1545, jehož zvonkohra dodnes patří k charakteristickým zvukům centra. Weiden je také městem hudebního skladatele Maxe Regera, který zde prožil část dětství a vrátil se sem v důležitém období svého života. Muzeum uchovává jeho památku vedle příběhů místní historie. Kostel sv. Josefa překvapí secesním interiérem a dlouhá tradice skla a porcelánu připomíná průmyslovou proměnu města. Dnes historické ulice, kavárny a kulturní místa tvoří příjemnou základnu pro objevování severovýchodního Bavorska.",
    "factLabel": "Věděli jste?",
    "fact": "Weiden byl poprvé písemně zmíněn roku 1241 a jeho stará radnice vznikla v letech 1539–1545.",
    "imageAlt": "Renesanční Altes Rathaus na Oberer Markt ve Weidenu",
    "back": "Zpět do průvodce Horní Falci"
  },
  "de": {
    "locale": "de_DE",
    "region": "Oberpfalz",
    "country": "Deutschland",
    "title": "Weiden in der Oberpfalz – Renaissance-Rathaus, Max Reger und Porzellan | Europe Explorer",
    "description": "Entdecke Weiden in der Oberpfalz mit dem farbenfrohen Renaissance-Marktplatz, dem Alten Rathaus mit Glockenspiel, der Jugendstilkirche St. Josef und Max Regers musikalischem Erbe.",
    "kicker": "Oberpfalz · Marktplatz, Musik und Porzellan",
    "lead": "Weiden verbindet einen farbenfrohen historischen Marktplatz mit dem musikalischen Erbe Max Regers und der Tradition der Glas- und Porzellanherstellung. Im Zentrum steht das freistehende Renaissance-Rathaus, umgeben von giebelständigen Bürgerhäusern.",
    "support": "Entdecke den historischen Markt, Kirchen, Museen und grüne Stadträume auf der interaktiven Europe-Explorer-Karte.",
    "cta": "Weiden auf der Karte entdecken",
    "storyTitle": "An der Goldenen Straße: Handel, Musik und Handwerk",
    "story": "Weiden in der Oberpfalz liegt im Norden der Oberpfalz an der Waldnaab, zwischen dem Oberpfälzer Hügelland und den Wäldern des Oberpfälzer Walds. Die Stadt wurde 1241 erstmals urkundlich erwähnt. Ihre Lage an wichtigen Handelswegen, darunter der Goldenen Straße zwischen Prag und Nürnberg, förderte den Markt und das städtische Handwerk. Der langgestreckte Platz gliedert sich in Oberen und Unteren Markt, verbunden durch historische Stadttore und gesäumt von farbigen Renaissancehäusern. In seiner Mitte steht das Alte Rathaus, 1539 bis 1545 errichtet; sein Glockenspiel gehört bis heute zum vertrauten Klang des Zentrums. Weiden ist außerdem eng mit dem Komponisten Max Reger verbunden, der hier seine Kindheit verbrachte und später in einer wichtigen Lebensphase in die Stadt zurückkehrte. Das Stadtmuseum bewahrt Erinnerungen an ihn und erzählt zugleich die lokale Geschichte. Die Stadtpfarrkirche St. Josef überrascht mit einer prachtvollen Jugendstilausstattung, während die lange Glas- und Porzellantradition an Weidens industrielle Entwicklung erinnert. Heute verbinden sich historische Gassen, Cafés und Kulturorte zu einem entspannten Ausgangspunkt für Entdeckungen im nordöstlichen Bayern.",
    "factLabel": "Schon gewusst?",
    "fact": "Weiden wurde 1241 erstmals urkundlich erwähnt. Das Alte Rathaus entstand zwischen 1539 und 1545.",
    "imageAlt": "Renaissance-Altes Rathaus am Oberen Markt in Weiden",
    "back": "Zurück zum Oberpfalz-Guide"
  },
  "en": {
    "locale": "en_DE",
    "region": "Upper Palatinate",
    "country": "Germany",
    "title": "Weiden in der Oberpfalz – Renaissance Town Hall, Max Reger and porcelain | Europe Explorer",
    "description": "Explore Weiden in the Upper Palatinate: its colourful Renaissance market square, Old Town Hall carillon, Art Nouveau St Joseph’s Church and the musical legacy of Max Reger.",
    "kicker": "Upper Palatinate · market square, music and porcelain",
    "lead": "Weiden brings together a colourful historic market square, the musical legacy of Max Reger and a long tradition of glass and porcelain making. At its heart stands a freestanding Renaissance town hall surrounded by gabled historic houses.",
    "support": "Explore the old market, churches, museums and green spaces on the interactive Europe Explorer map.",
    "cta": "Discover Weiden on the map",
    "storyTitle": "A town on the Golden Road shaped by trade, music and craft",
    "story": "Weiden in der Oberpfalz lies in the northern Upper Palatinate on the River Waldnaab, between rolling uplands and the forests of the Upper Palatinate. It was first mentioned in a document in 1241. Its position on historic trade routes, including the Golden Road linking Prague and Nuremberg, helped its market and crafts flourish. The long central square is divided into the Upper and Lower Markets, joined by old town gates and lined with colourful Renaissance houses. In the middle stands the Old Town Hall, built between 1539 and 1545; its carillon remains one of the familiar sounds of the city centre. Weiden is also closely associated with composer Max Reger, who spent part of his childhood here and later returned during a pivotal period of his life. The city museum preserves his memory alongside stories of local history. St Joseph’s parish church surprises visitors with its richly decorated Art Nouveau interior, while the city’s glass and porcelain heritage recalls its industrial transformation. Today historic streets, cafés and cultural venues make Weiden a relaxed base for exploring northeastern Bavaria.",
    "factLabel": "Did you know?",
    "fact": "Weiden was first mentioned in writing in 1241, while its Old Town Hall was built between 1539 and 1545.",
    "imageAlt": "Renaissance Old Town Hall on the Upper Market in Weiden",
    "back": "Back to the Upper Palatinate guide"
  },
  "es": {
    "locale": "es_DE",
    "region": "Alto Palatinado",
    "country": "Alemania",
    "title": "Weiden in der Oberpfalz – ayuntamiento renacentista, Max Reger y porcelana | Europe Explorer",
    "description": "Descubre Weiden en el Alto Palatinado: su colorida plaza renacentista, el antiguo ayuntamiento con carillón, la iglesia modernista de San José y el legado musical de Max Reger.",
    "kicker": "Alto Palatinado · plaza, música y porcelana",
    "lead": "Weiden combina una plaza histórica llena de color con el legado musical de Max Reger y la tradición de fabricar vidrio y porcelana. En el centro se alza el antiguo ayuntamiento renacentista, rodeado de casas históricas con frontones.",
    "support": "Explora la plaza histórica, las iglesias, los museos y los espacios verdes en el mapa interactivo de Europe Explorer.",
    "cta": "Descubrir Weiden en el mapa",
    "storyTitle": "Una ciudad en la Ruta Dorada, entre comercio, música y artesanía",
    "story": "Weiden in der Oberpfalz se encuentra en el norte del Alto Palatinado, junto al río Waldnaab, entre colinas y los bosques del Oberpfälzer Wald. La ciudad aparece mencionada por primera vez en un documento de 1241. Su ubicación en antiguas rutas comerciales, incluida la Ruta Dorada entre Praga y Núremberg, impulsó el mercado y los oficios. La larga plaza central se divide en Oberer y Unterer Markt, conectados por antiguas puertas y rodeados de coloridas casas renacentistas. En el centro se encuentra el antiguo ayuntamiento, construido entre 1539 y 1545; su carillón sigue siendo uno de los sonidos característicos del casco antiguo. Weiden también está vinculada al compositor Max Reger, que pasó aquí parte de su infancia y regresó en una etapa importante de su vida. El museo municipal conserva su memoria y relata la historia local. La iglesia de San José sorprende por su interior modernista, mientras que la tradición del vidrio y la porcelana recuerda la transformación industrial de la ciudad. Hoy, calles históricas, cafés y espacios culturales convierten Weiden en un punto tranquilo desde el que descubrir el noreste de Baviera.",
    "factLabel": "¿Sabías que…?",
    "fact": "Weiden fue mencionada por primera vez en un documento en 1241 y su antiguo ayuntamiento se construyó entre 1539 y 1545.",
    "imageAlt": "Antiguo ayuntamiento renacentista en el Oberer Markt de Weiden",
    "back": "Volver a la guía del Alto Palatinado"
  },
  "fr": {
    "locale": "fr_DE",
    "region": "Haut-Palatinat",
    "country": "Allemagne",
    "title": "Weiden in der Oberpfalz – hôtel de ville Renaissance, Max Reger et porcelaine | Europe Explorer",
    "description": "Découvrez Weiden dans le Haut-Palatinat : sa place Renaissance colorée, l’ancien hôtel de ville et son carillon, l’église Art nouveau Saint-Joseph et l’héritage musical de Max Reger.",
    "kicker": "Haut-Palatinat · place, musique et porcelaine",
    "lead": "Weiden associe une place historique colorée à l’héritage musical de Max Reger et à une longue tradition du verre et de la porcelaine. Au cœur de la ville se dresse l’ancien hôtel de ville Renaissance, entouré de maisons anciennes à pignons.",
    "support": "Explorez la place historique, les églises, les musées et les espaces verts sur la carte interactive Europe Explorer.",
    "cta": "Découvrir Weiden sur la carte",
    "storyTitle": "Sur la Route d’Or, entre commerce, musique et artisanat",
    "story": "Weiden in der Oberpfalz se situe au nord du Haut-Palatinat, sur la Waldnaab, entre les collines et les forêts de l’Oberpfälzer Wald. La ville est mentionnée pour la première fois dans un document en 1241. Sa position sur d’anciennes routes commerciales, notamment la Route d’Or reliant Prague à Nuremberg, a favorisé le marché et les métiers urbains. La longue place centrale se divise en Oberer et Unterer Markt, reliés par d’anciennes portes et bordés de maisons Renaissance aux façades colorées. Au milieu se trouve l’ancien hôtel de ville, construit entre 1539 et 1545 ; son carillon reste l’un des sons familiers du centre. Weiden est aussi liée au compositeur Max Reger, qui y passa une partie de son enfance avant d’y revenir à une étape importante de sa vie. Le musée municipal conserve sa mémoire et retrace l’histoire locale. L’église Saint-Joseph étonne par son intérieur Art nouveau richement décoré, tandis que la tradition du verre et de la porcelaine rappelle la transformation industrielle de la ville. Aujourd’hui, ruelles historiques, cafés et lieux culturels offrent un point de départ paisible pour découvrir le nord-est de la Bavière.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Weiden est mentionnée pour la première fois en 1241 ; son ancien hôtel de ville date de 1539–1545.",
    "imageAlt": "Ancien hôtel de ville Renaissance sur l’Oberer Markt à Weiden",
    "back": "Retour au guide du Haut-Palatinat"
  },
  "it": {
    "locale": "it_DE",
    "region": "Alto Palatinato",
    "country": "Germania",
    "title": "Weiden in der Oberpfalz – municipio rinascimentale, Max Reger e porcellana | Europe Explorer",
    "description": "Scopri Weiden nell’Alto Palatinato: la piazza rinascimentale colorata, il vecchio municipio con carillon, la chiesa di San Giuseppe in stile Art Nouveau e l’eredità musicale di Max Reger.",
    "kicker": "Alto Palatinato · piazza, musica e porcellana",
    "lead": "Weiden unisce una piazza storica ricca di colori, l’eredità musicale di Max Reger e una lunga tradizione nella produzione di vetro e porcellana. Nel centro si trova il municipio rinascimentale, circondato da antiche case dai frontoni caratteristici.",
    "support": "Esplora la piazza storica, le chiese, i musei e gli spazi verdi sulla mappa interattiva di Europe Explorer.",
    "cta": "Scopri Weiden sulla mappa",
    "storyTitle": "Sulla Strada d’Oro, tra commercio, musica e artigianato",
    "story": "Weiden in der Oberpfalz si trova nel nord dell’Alto Palatinato, lungo il fiume Waldnaab, tra colline e foreste dell’Oberpfälzer Wald. La città è citata per la prima volta in un documento del 1241. La posizione lungo antiche vie commerciali, tra cui la Strada d’Oro che collegava Praga e Norimberga, favorì il mercato e le attività artigiane. La lunga piazza centrale è divisa in Oberer e Unterer Markt, collegati da antiche porte e fiancheggiati da case rinascimentali dai colori vivaci. Al centro sorge il vecchio municipio, costruito tra il 1539 e il 1545; il suo carillon è ancora uno dei suoni familiari del centro. Weiden è inoltre legata al compositore Max Reger, che trascorse qui parte dell’infanzia e vi tornò in un momento importante della sua vita. Il museo cittadino ne conserva la memoria e racconta la storia locale. La chiesa di San Giuseppe sorprende con un ricco interno Art Nouveau, mentre la tradizione del vetro e della porcellana ricorda la trasformazione industriale della città. Oggi strade storiche, caffè e luoghi culturali fanno di Weiden una base tranquilla per scoprire la Baviera nord-orientale.",
    "factLabel": "Lo sapevi?",
    "fact": "Weiden è citata per la prima volta nel 1241; il vecchio municipio fu costruito tra il 1539 e il 1545.",
    "imageAlt": "Vecchio municipio rinascimentale sull’Oberer Markt a Weiden",
    "back": "Torna alla guida dell’Alto Palatinato"
  },
  "nl": {
    "locale": "nl_DE",
    "region": "Opper-Palts",
    "country": "Duitsland",
    "title": "Weiden in der Oberpfalz – renaissance-stadhuis, Max Reger en porselein | Europe Explorer",
    "description": "Ontdek Weiden in Opper-Palts: het kleurrijke renaissance-marktplein, het oude stadhuis met carillon, de art-nouveaukerk St. Josef en het muzikale erfgoed van Max Reger.",
    "kicker": "Opper-Palts · marktplein, muziek en porselein",
    "lead": "Weiden verenigt een kleurrijk historisch marktplein met het muzikale erfgoed van Max Reger en een lange traditie in glas- en porseleinproductie. In het centrum staat het vrijstaande renaissance-stadhuis, omringd door historische huizen met hoge geveltoppen.",
    "support": "Verken het historische plein, kerken, musea en groene plekken op de interactieve Europe Explorer-kaart.",
    "cta": "Ontdek Weiden op de kaart",
    "storyTitle": "Aan de Gouden Weg: handel, muziek en ambacht",
    "story": "Weiden in der Oberpfalz ligt in het noorden van Opper-Palts aan de Waldnaab, tussen glooiende heuvels en de bossen van de Oberpfälzer Wald. De stad werd voor het eerst schriftelijk vermeld in 1241. De ligging aan oude handelsroutes, waaronder de Gouden Weg tussen Praag en Neurenberg, stimuleerde de markt en het stedelijke ambacht. Het lange centrale plein bestaat uit de Oberer en Unterer Markt, verbonden door historische stadspoorten en omringd door kleurrijke renaissancehuizen. Midden op het plein staat het oude stadhuis, gebouwd tussen 1539 en 1545; het carillon behoort nog altijd tot de herkenbare geluiden van het centrum. Weiden is ook nauw verbonden met componist Max Reger, die een deel van zijn jeugd hier doorbracht en later in een belangrijke levensfase terugkeerde. Het stadsmuseum bewaart zijn herinnering en vertelt tegelijk de lokale geschiedenis. De parochiekerk St. Josef verrast met een rijk art-nouveau-interieur, terwijl de lange traditie van glas en porselein herinnert aan de industriële ontwikkeling van de stad. Tegenwoordig vormen historische straatjes, cafés en culturele plekken een ontspannen uitvalsbasis om noordoostelijk Beieren te ontdekken.",
    "factLabel": "Wist je dat?",
    "fact": "Weiden werd voor het eerst schriftelijk genoemd in 1241. Het oude stadhuis werd tussen 1539 en 1545 gebouwd.",
    "imageAlt": "Renaissance-stadhuis aan de Oberer Markt in Weiden",
    "back": "Terug naar de gids Opper-Palts"
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@type':'City','name':'Weiden in der Oberpfalz','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'Bavaria, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Weiden in der Oberpfalz</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Weiden in der Oberpfalz</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="2460" height="1844" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
