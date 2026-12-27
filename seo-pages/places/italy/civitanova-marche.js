import { destinationDiscoveryHtml } from "../../_lib/destination-discovery.js";

const SITE="https://europe-explorer.org",SLUG="/places/italy/civitanova-marche",ID="it-civitanova-marche",LOCALES=["cs","de","en","es","fr","it","nl"],CENTER={lat:"43.3124",lon:"13.7297",zoom:"13"};
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Porto_Civitanova_Marche.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Porto_Civitanova_Marche.jpg","author":"Claudia profeta","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"};
const N={"cs":"Civitanova Marche","de":"Civitanova Marche","en":"Civitanova Marche","es":"Civitanova Marche","fr":"Civitanova Marche","it":"Civitanova Marche","nl":"Civitanova Marche"},REGION={"cs":"Marche","de":"Marken","en":"Marche","es":"Marcas","fr":"Marches","it":"Marche","nl":"De Marken"},COUNTRY={"cs":"Itálie","de":"Italien","en":"Italy","es":"Italia","fr":"Italie","it":"Italia","nl":"Italië"};
const T={
  "cs": {
    "title": "Civitanova Marche – přístav, pláže a dvě tváře Jadranu | Europe Explorer",
    "desc": "Poznejte Civitanova Marche v regionu Marche: rybářský přístav, pláže, promenádu, historické Civitanova Alta, maják Cristo Re a kulturní památky.",
    "kicker": "CIVITANOVA MARCHE · MARCHE",
    "lead": "Civitanova Marche spojuje živý jadranský přístav, dlouhé pláže a promenádu s opevněným historickým městečkem na kopci.",
    "support": "Prozkoumejte přístav, pobřeží, Piazza XX Settembre, maják Cristo Re i historické Civitanova Alta na mapě Europe Exploreru.",
    "cta": "Prozkoumat Civitanova Marche na mapě",
    "h2": "Mezi rybářským přístavem a středověkým městečkem na kopci",
    "story": "Civitanova Marche žije mezi mořem a kopci: přístavní čtvrť Porto se rozrostla podél Jadranu, zatímco Civitanova Alta uchovává středověké hradby a staré městské jádro šest kilometrů ve vnitrozemí. Pobřežní čtvrť Shanghai připomíná někdejší rybářskou vesnici s nízkými domy a přístavními uličkami. Příběh místa sahá k římské Cluaně u ústí řeky Chienti a k někdejšímu Cluentensis Vicus na návrší. Dnešní pobřežní centrum utváří rybářský přístav, dlouhé pláže, promenáda a Piazza XX Settembre, městské srdce doložené už v 15. století. Nad mořem se zvedá věž kostela Cristo Re, v níž sídlí maják vysoký 46 metrů. Kulturní tvář doplňuje divadlo Annibala Cara, galerie Marca Morettiho a secesní Villa Conti. Každé léto město připomíná své námořnické kořeny slavností Fiera del Mare.",
    "alt": "Přístav Porto Civitanova Marche na pobřeží Jaderského moře"
  },
  "de": {
    "title": "Civitanova Marche – Hafen, Strände und zwei Gesichter der Adriaküste | Europe Explorer",
    "desc": "Entdecken Sie Civitanova Marche in den Marken mit Fischereihafen, Stränden, Promenade, historischem Civitanova Alta, Cristo-Re-Leuchtturm und Kulturorten.",
    "kicker": "CIVITANOVA MARCHE · MARKEN",
    "lead": "Civitanova Marche verbindet einen lebendigen Adriaküstenhafen, lange Strände und Promenade mit einem befestigten historischen Hügelort.",
    "support": "Entdecken Sie Hafen, Küste, Piazza XX Settembre, Leuchtturm Cristo Re und das historische Civitanova Alta auf der Europe-Explorer-Karte.",
    "cta": "Civitanova Marche auf der Karte entdecken",
    "h2": "Zwischen Fischereihafen und mittelalterlichem Hügelort",
    "story": "Civitanova Marche lebt zwischen Meer und Hügeln: Der Hafenort Porto wuchs entlang der Adria, während Civitanova Alta sechs Kilometer landeinwärts mittelalterliche Mauern und einen historischen Ortskern bewahrt. Die Geschichte reicht bis zur römischen Cluana an der Chienti-Mündung und zum einstigen Cluentensis Vicus auf dem Hügel. Das heutige Küstenzentrum prägen Fischereihafen, lange Strände, Promenade und die Piazza XX Settembre, seit dem 15. Jahrhundert das Herz der Stadt. Über dem Meer erhebt sich der Turm der Cristo-Re-Kirche, in dem ein 46 Meter hoher Leuchtturm untergebracht ist. Theater Annibal Caro, die Moretti-Kunstgalerie und die Jugendstilvilla Conti geben dem Ort kulturelle Tiefe. Mit der Fiera del Mare feiert Civitanova jeden Sommer seine maritime Tradition.",
    "alt": "Der Hafen von Porto Civitanova Marche an der Adriaküste"
  },
  "en": {
    "title": "Civitanova Marche – harbour, beaches and two sides of the Adriatic | Europe Explorer",
    "desc": "Explore Civitanova Marche in Italy's Marche region: fishing harbour, beaches, seafront promenade, hilltop Civitanova Alta, Cristo Re lighthouse and culture.",
    "kicker": "CIVITANOVA MARCHE · MARCHE",
    "lead": "Civitanova Marche pairs a lively Adriatic harbour, long beaches and a seafront promenade with a fortified historic town on the hill.",
    "support": "Explore the harbour, coast, Piazza XX Settembre, Cristo Re lighthouse and historic Civitanova Alta on the Europe Explorer map.",
    "cta": "Explore Civitanova Marche on the map",
    "h2": "Between a working harbour and a medieval hilltop town",
    "story": "Civitanova Marche stretches between the Adriatic and the hills: Porto grew along the shore, while Civitanova Alta, six kilometres inland, preserves medieval walls and an old hilltop centre. Its story reaches back to Roman Cluana near the mouth of the Chienti and Cluentensis Vicus on the heights. Today the coastal town is shaped by its fishing and marina port, broad beaches, promenade and Piazza XX Settembre, the civic heart since the fifteenth century. Above the waterfront, the tower of Cristo Re church houses a 46-metre lighthouse. The Annibal Caro Theatre, Moretti Municipal Art Gallery and Liberty-style Villa Conti add a cultural layer to the seaside rhythm. Each summer, the Fiera del Mare celebrates the city's enduring maritime identity and local flavours.",
    "alt": "Port of Civitanova Marche on the Adriatic coast"
  },
  "es": {
    "title": "Civitanova Marche – puerto, playas y dos caras del Adriático | Europe Explorer",
    "desc": "Descubre Civitanova Marche, en Marcas: puerto pesquero, playas, paseo marítimo, Civitanova Alta, faro de Cristo Rey y lugares culturales.",
    "kicker": "CIVITANOVA MARCHE · MARCAS",
    "lead": "Civitanova Marche une un animado puerto adriático, largas playas y paseo marítimo con un núcleo histórico amurallado en la colina.",
    "support": "Explora el puerto, la costa, Piazza XX Settembre, el faro de Cristo Rey y la histórica Civitanova Alta en el mapa de Europe Explorer.",
    "cta": "Explorar Civitanova Marche en el mapa",
    "h2": "Entre el puerto pesquero y el pueblo medieval de la colina",
    "story": "Civitanova Marche vive entre el Adriático y las colinas: Porto creció junto a la costa, mientras Civitanova Alta, seis kilómetros tierra adentro, conserva murallas medievales y un antiguo centro elevado. Su historia se remonta a la Cluana romana, cerca de la desembocadura del Chienti, y al antiguo Cluentensis Vicus en la colina. Hoy el núcleo litoral se define por el puerto pesquero y deportivo, las playas, el paseo marítimo y Piazza XX Settembre, corazón urbano desde el siglo XV. Sobre el mar se alza la torre de la iglesia de Cristo Rey, que alberga un faro de 46 metros. El teatro Annibal Caro, la galería municipal Moretti y la villa modernista Conti aportan cultura al ambiente costero. Cada verano, la Fiera del Mare celebra la identidad marinera y los sabores locales.",
    "alt": "Puerto de Civitanova Marche en la costa del Adriático"
  },
  "fr": {
    "title": "Civitanova Marche – port, plages et deux visages de l’Adriatique | Europe Explorer",
    "desc": "Découvrez Civitanova Marche dans les Marches : port de pêche, plages, promenade, Civitanova Alta, phare de Cristo Re et patrimoine culturel.",
    "kicker": "CIVITANOVA MARCHE · MARCHES",
    "lead": "Civitanova Marche associe un port adriatique animé, de longues plages et une promenade maritime à un ancien bourg fortifié sur la colline.",
    "support": "Explorez le port, le littoral, la Piazza XX Settembre, le phare de Cristo Re et Civitanova Alta sur la carte Europe Explorer.",
    "cta": "Explorer Civitanova Marche sur la carte",
    "h2": "Entre port de pêche et bourg médiéval perché",
    "story": "Civitanova Marche vit entre l’Adriatique et les collines : Porto s’est développé le long du rivage, tandis que Civitanova Alta, à six kilomètres dans les terres, conserve ses remparts médiévaux et son ancien centre perché. Son histoire remonte à la Cluana romaine, près de l’embouchure du Chienti, et à l’ancien Cluentensis Vicus sur la colline. Aujourd’hui, la ville côtière s’organise autour du port de pêche, des plages, de la promenade et de la Piazza XX Settembre, cœur urbain depuis le XVe siècle. Au-dessus du front de mer, le clocher de l’église Cristo Re abrite un phare de 46 mètres. Le théâtre Annibal Caro, la galerie municipale Moretti et la villa Conti de style Liberty ajoutent une dimension culturelle. Chaque été, la Fiera del Mare célèbre l’identité maritime et les traditions locales.",
    "alt": "Port de Civitanova Marche sur la côte adriatique"
  },
  "it": {
    "title": "Civitanova Marche – porto, spiagge e due volti dell’Adriatico | Europe Explorer",
    "desc": "Scopri Civitanova Marche: porto peschereccio, spiagge, lungomare, Civitanova Alta, faro di Cristo Re e luoghi di cultura.",
    "kicker": "CIVITANOVA MARCHE · MARCHE",
    "lead": "Civitanova Marche unisce un vivace porto adriatico, lunghe spiagge e lungomare a un borgo storico fortificato sulla collina.",
    "support": "Esplora porto, costa, Piazza XX Settembre, faro di Cristo Re e Civitanova Alta sulla mappa Europe Explorer.",
    "cta": "Esplora Civitanova Marche sulla mappa",
    "h2": "Tra il porto peschereccio e il borgo medievale in collina",
    "story": "Civitanova Marche vive tra Adriatico e colline: Porto si è sviluppata lungo la costa, mentre Civitanova Alta, a sei chilometri dal mare, conserva mura medievali e un antico centro arroccato. La storia risale alla romana Cluana, presso la foce del Chienti, e all’antico Cluentensis Vicus sul colle. Oggi la città costiera è scandita dal porto peschereccio e turistico, dalle spiagge, dal lungomare e da Piazza XX Settembre, cuore cittadino fin dal Quattrocento. Sul mare si alza il campanile della chiesa di Cristo Re, che ospita un faro alto 46 metri. Il Teatro Annibal Caro, la Pinacoteca comunale Moretti e la villa liberty Conti aggiungono una dimensione culturale al ritmo balneare. Ogni estate la Fiera del Mare celebra l’identità marinara e i sapori locali.",
    "alt": "Il porto di Civitanova Marche sulla costa adriatica"
  },
  "nl": {
    "title": "Civitanova Marche – haven, stranden en twee kanten van de Adriatische kust | Europe Explorer",
    "desc": "Ontdek Civitanova Marche in De Marken: vissershaven, stranden, boulevard, historisch Civitanova Alta, Cristo Re-vuurtoren en cultuur.",
    "kicker": "CIVITANOVA MARCHE · DE MARKEN",
    "lead": "Civitanova Marche combineert een levendige Adriatische haven, lange stranden en boulevard met een ommuurd historisch stadje op de heuvel.",
    "support": "Verken de haven, kust, Piazza XX Settembre, Cristo Re-vuurtoren en het historische Civitanova Alta op de Europe Explorer-kaart.",
    "cta": "Ontdek Civitanova Marche op de kaart",
    "h2": "Tussen vissershaven en middeleeuws heuvelstadje",
    "story": "Civitanova Marche ligt tussen de Adriatische Zee en de heuvels: Porto groeide langs de kust, terwijl Civitanova Alta, zes kilometer landinwaarts, middeleeuwse muren en een oud heuvelcentrum bewaart. De geschiedenis gaat terug tot het Romeinse Cluana bij de monding van de Chienti en het vroegere Cluentensis Vicus op de heuvel. Het kustgedeelte wordt nu gevormd door de vissers- en jachthaven, lange stranden, de boulevard en Piazza XX Settembre, sinds de vijftiende eeuw het stadshart. Boven de zee staat de toren van de Cristo Re-kerk, waarin een 46 meter hoge vuurtoren is gevestigd. Het Annibal Caro-theater, de Moretti-galerie en de Liberty-villa Conti geven de badplaats een culturele kant. Elke zomer viert de Fiera del Mare de maritieme identiteit en lokale smaken.",
    "alt": "De haven van Civitanova Marche aan de Adriatische kust"
  }
};
const path=l=>"/"+l+SLUG,hreflang=()=>LOCALES.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+path(l)+'">').join("");
function esc(v=""){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c])}
function mapUrl(l){return "/?view=map&country=IT&lang="+l+"&lat="+CENTER.lat+"&lon="+CENTER.lon+"&zoom="+CENTER.zoom}
function langLinks(l){return LOCALES.map(x=>'<a href="'+path(x)+'"'+(x===l?' class="active"':'')+'>'+x.toUpperCase()+'</a>').join("")}
export async function onRequestGet({request,params}){const url=request?.url?new URL(request.url):null,requested=url?.searchParams.get("lang")||params?.lang||"en",lang=LOCALES.includes(requested)?requested:"en",t=T[lang],canonical=SITE+path(lang),related=await destinationDiscoveryHtml({destinationId:ID,locale:lang,siteUrl:SITE});const html='<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(t.title)+'</title><meta name="description" content="'+esc(t.desc)+'"><link rel="canonical" href="'+canonical+'">'+hreflang()+'<meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.desc)+'"><meta property="og:type" content="website"><meta property="og:url" content="'+canonical+'"><meta name="robots" content="index,follow"><script type="application/ld+json">'+JSON.stringify({"@context":"https://schema.org","@type":"City",name:N[lang],url:canonical,containedInPlace:{"@type":"AdministrativeArea",name:REGION[lang]+", "+COUNTRY[lang]},geo:{"@type":"GeoCoordinates",latitude:CENTER.lat,longitude:CENTER.lon}}).replace(/</g,"\\u003c")+'</script><style>*{box-sizing:border-box}body{margin:0;background:#101c2b;color:#f4f1e9;font:16px/1.7 system-ui,sans-serif}.shell{max-width:1440px;margin:auto}.topbar{padding:22px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{color:#f4f1e9;text-decoration:none;font-weight:800;letter-spacing:2px}.languages{display:flex;gap:5px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font-size:10px}.languages a.active,.languages a:hover{color:#f2a65a;background:#263647}.hero{padding:50px clamp(24px,7vw,110px) 42px;background:linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{font-size:11px;letter-spacing:1.3px;text-transform:uppercase;color:#9aabb7}.crumb a{color:inherit}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:clamp(28px,4vw,60px);align-items:center;margin-top:18px}.kicker{font-size:11px;letter-spacing:1.3px;text-transform:uppercase;color:#e3ad72;margin:8px 0 15px}.hero h1{font:600 clamp(38px,5vw,68px)/1.08 system-ui,sans-serif;letter-spacing:-2px;margin:0 0 20px}.lead{font-size:clamp(17px,1.8vw,20px);color:#e6edf0}.map-support{color:#e3ad72;font-size:14px}.cta{display:inline-block;padding:15px 22px;background:#f2a65a;color:#172536;text-decoration:none;font-weight:700;margin-top:22px;min-height:50px}.hero-photo{width:100%;height:auto;display:block;border-radius:4px}.credit{font-size:10px;color:#8e9da8;margin-top:7px}.credit a{color:#b6c4ce}.story{max-width:1180px;margin:auto;padding:45px 28px 66px}.story h2{font-size:clamp(23px,3vw,34px);line-height:1.2}.story p{font-size:15px;line-height:1.9;color:#b9c6cf}.foot{padding:20px 5.5vw;border-top:1px solid #293b4c;display:flex;justify-content:space-between;color:#81919d;font-size:10px}.foot a{color:#c4d0d7}@media(max-width:850px){.hero-grid{grid-template-columns:1fr}.hero-photo{margin-top:0}.hero{padding-top:38px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:35px 22px}.hero h1{letter-spacing:-1px}.cta{width:100%;text-align:center}.story{padding:34px 22px}}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">'+langLinks(lang)+'</nav></header><main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/italy">'+esc(COUNTRY[lang])+'</a> · <a href="/'+lang+'/places/italy/marche">'+esc(REGION[lang])+'</a> · <span aria-current="page">'+esc(N[lang])+'</span></nav><div class="hero-grid"><div><div class="kicker">'+esc(t.kicker)+'</div><h1>'+esc(N[lang])+'</h1><p class="lead">'+esc(t.lead)+'</p><p class="map-support">'+esc(t.support)+'</p><a class="cta" href="'+mapUrl(lang)+'">'+esc(t.cta)+' ↗</a></div><div><img class="hero-photo" src="'+PHOTO.src+'" alt="'+esc(t.alt)+'" width="1600" height="1067" loading="eager" decoding="async"><p class="credit">Photo: Claudia profeta · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a> · <a href="https://commons.wikimedia.org/wiki/File:Porto_Civitanova_Marche.jpg" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a></p></div></div></section><section class="story"><article><h2>'+esc(t.h2)+'</h2><p>'+esc(t.story)+'</p></article></section>'+related+'</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">Europe Explorer ↗</a></footer></div></body></html>';return new Response(html,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=300, s-maxage=1800","x-content-type-options":"nosniff"}})}
