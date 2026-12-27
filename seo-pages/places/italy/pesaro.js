import { destinationDiscoveryHtml } from "../../_lib/destination-discovery.js";

const SITE="https://europe-explorer.org",SLUG="/places/italy/pesaro",ID="it-pesaro",LOCALES=["cs","de","en","es","fr","it","nl"],CENTER={lat:"43.9097",lon:"12.9129",zoom:"16"};
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Piazza_del_Popolo%2C_Pesaro_-_Prefettura.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Piazza_del_Popolo,_Pesaro_-_Prefettura.jpg","author":"Giacomo Alessandroni","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":4000,"height":3000};
const N={"cs":"Pesaro","de":"Pesaro","en":"Pesaro","es":"Pesaro","fr":"Pesaro","it":"Pesaro","nl":"Pesaro"},REGION={"cs":"Marche","de":"Marken","en":"Marche","es":"Marcas","fr":"Marches","it":"Marche","nl":"De Marken"},COUNTRY={"cs":"Itálie","de":"Italien","en":"Italy","es":"Italia","fr":"Italie","it":"Italia","nl":"Italië"};
const T={
  "cs": {
    "title": "Pesaro – Rossini, renesanční paláce a Jadranské pláže | Europe Explorer",
    "desc": "Objevte Pesaro v Marche: Piazza del Popolo, Palazzo Ducale, Rossiniho rodný dům, operní festival, pevnost Rocca Costanza a pláže Jadranu.",
    "kicker": "PESARO · MARCHE",
    "lead": "Pesaro spojuje římské a renesanční historické centrum, hudební odkaz Rossiniho a dlouhé písečné pláže Jadranu.",
    "support": "Prozkoumejte Piazza del Popolo, Rossiniho místa, Rocca Costanza i pobřežní promenádu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Pesaro na mapě",
    "h2": "Mezi římským fórem, Rossiniho hudbou a Jadranem",
    "story": "Pesaro vyrostlo na místě římského Pisaura, založeného roku 184 př. n. l. na křížení cest, které se dodnes sbíhají na Piazza del Popolo. Náměstí s fontánou obklopují Palazzo Ducale a městské paláce; renesanční vévodské sídlo začal budovat Alessandro Sforza a později je rozšířili Della Rovere. V domě na Via Rossini se roku 1792 narodil skladatel Gioachino Rossini, jehož hudba město proslavila po celém světě. Každé léto se tu koná Rossini Opera Festival a Pesaro je od roku 2017 UNESCO Creative City of Music. Historické centrum doplňuje Rocca Costanza, muzea s Belliniho oltářním obrazem a pobřežní promenáda se Sfera Grande Arnalda Pomodora. Sedm kilometrů písečných pláží a zelené svahy San Bartolo propojují kulturu s mořem.",
    "alt": "Piazza del Popolo s historickými paláci v Pesaru"
  },
  "de": {
    "title": "Pesaro – Rossini, Renaissancepaläste und Adriastrände | Europe Explorer",
    "desc": "Entdecken Sie Pesaro in den Marken mit Piazza del Popolo, Palazzo Ducale, Rossinis Geburtshaus, Opernfestival, Rocca Costanza und Adriastränden.",
    "kicker": "PESARO · MARKEN",
    "lead": "Pesaro verbindet ein römisch geprägtes Renaissancezentrum, Rossinis musikalisches Erbe und lange Sandstrände an der Adria.",
    "support": "Entdecken Sie Piazza del Popolo, Rossinis Orte, Rocca Costanza und die Strandpromenade auf der Europe-Explorer-Karte.",
    "cta": "Pesaro auf der Karte entdecken",
    "h2": "Zwischen römischem Forum, Rossinis Musik und Adria",
    "story": "Pesaro entstand am Ort des römischen Pisaurum, das 184 v. Chr. an einer Kreuzung von Straßen gegründet wurde, die noch heute auf der Piazza del Popolo zusammentreffen. Der Platz mit seinem Brunnen wird vom Palazzo Ducale und weiteren Stadtpalästen gesäumt; den Renaissancepalast ließ Alessandro Sforza errichten, später erweiterten ihn die Della Rovere. In einem Haus der Via Rossini wurde 1792 der Komponist Gioachino Rossini geboren, dessen Musik die Stadt weltweit bekannt machte. Jeden Sommer findet hier das Rossini Opera Festival statt; seit 2017 ist Pesaro UNESCO Creative City of Music. Das historische Zentrum ergänzen Rocca Costanza, Museen mit Bellinis Altarbild und die Strandpromenade mit Arnaldo Pomodoros Sfera Grande. Sieben Kilometer Sandstrand und die grünen Hänge des San Bartolo verbinden Kultur und Meer.",
    "alt": "Piazza del Popolo mit historischen Palästen in Pesaro"
  },
  "en": {
    "title": "Pesaro – Rossini, Renaissance palaces and Adriatic beaches | Europe Explorer",
    "desc": "Explore Pesaro in Marche: Piazza del Popolo, Palazzo Ducale, Rossini’s birthplace, opera festival, Rocca Costanza and Adriatic beaches.",
    "kicker": "PESARO · MARCHE",
    "lead": "Pesaro brings together a Roman-rooted Renaissance centre, Rossini’s musical legacy and long sandy beaches on the Adriatic.",
    "support": "Explore Piazza del Popolo, Rossini landmarks, Rocca Costanza and the seafront promenade on the Europe Explorer map.",
    "cta": "Explore Pesaro on the map",
    "h2": "Between a Roman forum, Rossini’s music and the Adriatic",
    "story": "Pesaro grew around Roman Pisaurum, founded in 184 BC where routes met at the crossroads that still converge on Piazza del Popolo. The square and its fountain are framed by Palazzo Ducale and civic palaces; Alessandro Sforza began the Renaissance residence, later enlarged by the Della Rovere family. Gioachino Rossini was born in a house on Via Rossini in 1792, and his music made the city internationally renowned. Each summer Pesaro hosts the Rossini Opera Festival, and since 2017 it has been a UNESCO Creative City of Music. The historic centre also features Rocca Costanza, museums housing Bellini’s altarpiece, and a seafront promenade with Arnaldo Pomodoro’s Sfera Grande. Seven kilometres of sandy beaches and the green slopes of Monte San Bartolo bring art, music and coastal nature together.",
    "alt": "Piazza del Popolo and historic palaces in Pesaro"
  },
  "es": {
    "title": "Pesaro – Rossini, palacios renacentistas y playas del Adriático | Europe Explorer",
    "desc": "Descubre Pesaro, en Marcas: Piazza del Popolo, Palazzo Ducale, casa natal de Rossini, festival de ópera, Rocca Costanza y playas.",
    "kicker": "PESARO · MARCAS",
    "lead": "Pesaro reúne un centro renacentista de raíces romanas, el legado musical de Rossini y largas playas de arena del Adriático.",
    "support": "Explora Piazza del Popolo, los lugares de Rossini, Rocca Costanza y el paseo marítimo en el mapa de Europe Explorer.",
    "cta": "Explorar Pesaro en el mapa",
    "h2": "Entre el foro romano, la música de Rossini y el Adriático",
    "story": "Pesaro creció sobre la romana Pisaurum, fundada en 184 a. C. en un cruce de caminos que todavía convergen en Piazza del Popolo. La plaza y su fuente están rodeadas por el Palazzo Ducale y otros palacios; Alessandro Sforza inició la residencia renacentista, ampliada después por los Della Rovere. Gioachino Rossini nació en una casa de Via Rossini en 1792 y su música dio fama internacional a la ciudad. Cada verano Pesaro celebra el Rossini Opera Festival y desde 2017 es Ciudad Creativa de la Música de la UNESCO. El centro histórico también reúne la fortaleza Rocca Costanza, museos con el retablo de Bellini y un paseo marítimo con la Sfera Grande de Arnaldo Pomodoro. Siete kilómetros de playas de arena y las laderas verdes del Monte San Bartolo conectan arte, música y naturaleza costera.",
    "alt": "Piazza del Popolo y palacios históricos de Pesaro"
  },
  "fr": {
    "title": "Pesaro – Rossini, palais Renaissance et plages de l’Adriatique | Europe Explorer",
    "desc": "Découvrez Pesaro dans les Marches : Piazza del Popolo, Palazzo Ducale, maison natale de Rossini, festival d’opéra, Rocca Costanza et plages.",
    "kicker": "PESARO · MARCHES",
    "lead": "Pesaro réunit un centre Renaissance aux racines romaines, l’héritage musical de Rossini et de longues plages de sable sur l’Adriatique.",
    "support": "Explorez la Piazza del Popolo, les lieux de Rossini, la Rocca Costanza et la promenade maritime sur la carte Europe Explorer.",
    "cta": "Explorer Pesaro sur la carte",
    "h2": "Entre forum romain, musique de Rossini et Adriatique",
    "story": "Pesaro s’est développée sur le site de Pisaurum, cité romaine fondée en 184 av. J.-C. au croisement de voies qui convergent encore vers la Piazza del Popolo. La place et sa fontaine sont bordées par le Palazzo Ducale et d’autres palais ; Alessandro Sforza lança la résidence Renaissance, agrandie ensuite par les Della Rovere. Gioachino Rossini naquit en 1792 dans une maison de la via Rossini, et sa musique a rendu la ville célèbre dans le monde entier. Chaque été, Pesaro accueille le Rossini Opera Festival et, depuis 2017, elle est Ville créative de musique de l’UNESCO. Le centre historique abrite aussi la Rocca Costanza, des musées avec le retable de Bellini et une promenade en bord de mer ornée de la Sfera Grande d’Arnaldo Pomodoro. Sept kilomètres de plages et les pentes verdoyantes du Monte San Bartolo relient culture et littoral.",
    "alt": "Piazza del Popolo et palais historiques de Pesaro"
  },
  "it": {
    "title": "Pesaro – Rossini, palazzi rinascimentali e spiagge adriatiche | Europe Explorer",
    "desc": "Scopri Pesaro nelle Marche: Piazza del Popolo, Palazzo Ducale, casa natale di Rossini, festival lirico, Rocca Costanza e spiagge.",
    "kicker": "PESARO · MARCHE",
    "lead": "Pesaro unisce un centro rinascimentale dalle radici romane, l’eredità musicale di Rossini e lunghe spiagge sabbiose sull’Adriatico.",
    "support": "Esplora Piazza del Popolo, i luoghi di Rossini, Rocca Costanza e il lungomare sulla mappa Europe Explorer.",
    "cta": "Esplora Pesaro sulla mappa",
    "h2": "Tra il foro romano, la musica di Rossini e l’Adriatico",
    "story": "Pesaro sorse sull’antica Pisaurum romana, fondata nel 184 a.C. all’incrocio di vie che ancora oggi convergono in Piazza del Popolo. La piazza con la fontana è circondata da Palazzo Ducale e dagli edifici civici; Alessandro Sforza avviò la residenza rinascimentale, poi ampliata dai Della Rovere. Gioachino Rossini nacque nel 1792 in una casa di via Rossini e la sua musica rese la città celebre nel mondo. Ogni estate Pesaro ospita il Rossini Opera Festival e dal 2017 è Città Creativa della Musica UNESCO. Il centro storico custodisce anche Rocca Costanza, musei con la pala di Giovanni Bellini e il lungomare con la Sfera Grande di Arnaldo Pomodoro. Sette chilometri di spiagge sabbiose e i verdi pendii del Monte San Bartolo uniscono arte, musica e natura costiera.",
    "alt": "Piazza del Popolo e palazzi storici di Pesaro"
  },
  "nl": {
    "title": "Pesaro – Rossini, renaissancepaleizen en Adriatische stranden | Europe Explorer",
    "desc": "Ontdek Pesaro in De Marken: Piazza del Popolo, Palazzo Ducale, Rossini’s geboortehuis, operafestival, Rocca Costanza en stranden.",
    "kicker": "PESARO · DE MARKEN",
    "lead": "Pesaro verenigt een renaissancecentrum met Romeinse wortels, Rossini’s muzikale erfenis en lange zandstranden aan de Adriatische Zee.",
    "support": "Verken Piazza del Popolo, Rossini’s plekken, Rocca Costanza en de boulevard op de Europe Explorer-kaart.",
    "cta": "Ontdek Pesaro op de kaart",
    "h2": "Tussen het Romeinse forum, Rossini’s muziek en de Adriatische Zee",
    "story": "Pesaro groeide op de plek van het Romeinse Pisaurum, gesticht in 184 v.Chr. bij een kruising van wegen die nog steeds samenkomen op Piazza del Popolo. Het plein met fontein wordt omringd door Palazzo Ducale en stadspaleizen; Alessandro Sforza begon het renaissanceverblijf, later uitgebreid door de familie Della Rovere. Gioachino Rossini werd in 1792 geboren in een huis aan Via Rossini en zijn muziek maakte de stad internationaal beroemd. Elke zomer vindt hier het Rossini Opera Festival plaats; sinds 2017 is Pesaro UNESCO Creative City of Music. Het historische centrum omvat ook Rocca Costanza, musea met Bellini’s altaarstuk en de boulevard met Arnaldo Pomodoro’s Sfera Grande. Zeven kilometer zandstrand en de groene hellingen van Monte San Bartolo brengen cultuur, muziek en kustnatuur samen.",
    "alt": "Piazza del Popolo en historische paleizen in Pesaro"
  }
};
const path=l=>"/"+l+SLUG,hreflang=()=>LOCALES.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+path(l)+'">').join("");
function esc(v=""){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c])}
function mapUrl(l){return "/?view=map&country=IT&lang="+l+"&lat="+CENTER.lat+"&lon="+CENTER.lon+"&zoom="+CENTER.zoom}
function langLinks(l){return LOCALES.map(x=>'<a href="'+path(x)+'"'+(x===l?' class="active"':'')+'>'+x.toUpperCase()+'</a>').join("")}
export async function onRequestGet({request,params}){const url=request?.url?new URL(request.url):null,requested=url?.searchParams.get("lang")||params?.lang||"en",lang=LOCALES.includes(requested)?requested:"en",t=T[lang],canonical=SITE+path(lang),related=await destinationDiscoveryHtml({destinationId:ID,locale:lang,siteUrl:SITE});const html='<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(t.title)+'</title><meta name="description" content="'+esc(t.desc)+'"><link rel="canonical" href="'+canonical+'">'+hreflang()+'<meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.desc)+'"><meta property="og:type" content="website"><meta property="og:url" content="'+canonical+'"><meta name="robots" content="index,follow"><script type="application/ld+json">'+JSON.stringify({"@context":"https://schema.org","@type":"City",name:N[lang],url:canonical,containedInPlace:{"@type":"AdministrativeArea",name:REGION[lang]+", "+COUNTRY[lang]},geo:{"@type":"GeoCoordinates",latitude:CENTER.lat,longitude:CENTER.lon}}).replace(/</g,"\\u003c")+'</script><style>*{box-sizing:border-box}body{margin:0;background:#101c2b;color:#f4f1e9;font:16px/1.7 system-ui,sans-serif}.shell{max-width:1440px;margin:auto}.topbar{padding:22px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{color:#f4f1e9;text-decoration:none;font-weight:800;letter-spacing:2px}.languages{display:flex;gap:5px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font-size:10px}.languages a.active,.languages a:hover{color:#f2a65a;background:#263647}.hero{padding:50px clamp(24px,7vw,110px) 42px;background:linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{font-size:11px;letter-spacing:1.3px;text-transform:uppercase;color:#9aabb7}.crumb a{color:inherit}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:clamp(28px,4vw,60px);align-items:center;margin-top:18px}.kicker{font-size:11px;letter-spacing:1.3px;text-transform:uppercase;color:#e3ad72;margin:8px 0 15px}.hero h1{font:600 clamp(38px,5vw,68px)/1.08 system-ui,sans-serif;letter-spacing:-2px;margin:0 0 20px}.lead{font-size:clamp(17px,1.8vw,20px);color:#e6edf0}.map-support{color:#e3ad72;font-size:14px}.cta{display:inline-block;padding:15px 22px;background:#f2a65a;color:#172536;text-decoration:none;font-weight:700;margin-top:22px;min-height:50px}.hero-photo{width:100%;height:auto;display:block;border-radius:4px}.credit{font-size:10px;color:#8e9da8;margin-top:7px}.credit a{color:#b6c4ce}.story{max-width:1180px;margin:auto;padding:45px 28px 66px}.story h2{font-size:clamp(23px,3vw,34px);line-height:1.2}.story p{font-size:15px;line-height:1.9;color:#b9c6cf}.foot{padding:20px 5.5vw;border-top:1px solid #293b4c;display:flex;justify-content:space-between;color:#81919d;font-size:10px}.foot a{color:#c4d0d7}@media(max-width:850px){.hero-grid{grid-template-columns:1fr}.hero-photo{margin-top:0}.hero{padding-top:38px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:35px 22px}.hero h1{letter-spacing:-1px}.cta{width:100%;text-align:center}.story{padding:34px 22px}}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">'+langLinks(lang)+'</nav></header><main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/italy">'+esc(COUNTRY[lang])+'</a> · <a href="/'+lang+'/places/italy/marche">'+esc(REGION[lang])+'</a> · <span aria-current="page">'+esc(N[lang])+'</span></nav><div class="hero-grid"><div><div class="kicker">'+esc(t.kicker)+'</div><h1>'+esc(N[lang])+'</h1><p class="lead">'+esc(t.lead)+'</p><p class="map-support">'+esc(t.support)+'</p><a class="cta" href="'+mapUrl(lang)+'">'+esc(t.cta)+' ↗</a></div><div><img class="hero-photo" src="'+PHOTO.src+'" alt="'+esc(t.alt)+'" width="4000" height="3000" loading="eager" decoding="async"><p class="credit">Photo: Giacomo Alessandroni · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a> · <a href="https://commons.wikimedia.org/wiki/File:Piazza_del_Popolo,_Pesaro_-_Prefettura.jpg" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a></p></div></div></section><section class="story"><article><h2>'+esc(t.h2)+'</h2><p>'+esc(t.story)+'</p></article></section>'+related+'</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">Europe Explorer ↗</a></footer></div></body></html>';return new Response(html,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=300, s-maxage=1800","x-content-type-options":"nosniff"}})}
