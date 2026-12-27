import { destinationDiscoveryHtml } from "../../_lib/destination-discovery.js";

const SITE="https://europe-explorer.org",SLUG="/places/italy/urbino",ID="it-urbino",LOCALES=["cs","de","en","es","fr","it","nl"],CENTER={lat:"43.7251",lon:"12.6366",zoom:"16"};
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Urbino_il_palazzo_Ducale.JPG?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Urbino_il_palazzo_Ducale.JPG","author":"Lamiogiancarlo","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":4288,"height":2848};
const N={"cs":"Urbino","de":"Urbino","en":"Urbino","es":"Urbino","fr":"Urbino","it":"Urbino","nl":"Urbino"},REGION={"cs":"Marche","de":"Marken","en":"Marche","es":"Marcas","fr":"Marches","it":"Marche","nl":"De Marken"},COUNTRY={"cs":"Itálie","de":"Italien","en":"Italy","es":"Italia","fr":"Italie","it":"Italia","nl":"Italië"};
const T={
  "cs": {
    "title": "Urbino – renesanční vévodský palác, Rafael a UNESCO | Europe Explorer",
    "desc": "Poznejte Urbino v Marche: Palazzo Ducale, Galleria Nazionale delle Marche, Rafaelův rodný dům, cihlové hradby a renesanční centrum UNESCO.",
    "kicker": "URBINO · MARCHE",
    "lead": "Urbino je renesanční město na dvou kopcích, kde vévodský dvůr, umění Rafaela a historické uličky tvoří jedinečné dědictví.",
    "support": "Prozkoumejte Palazzo Ducale, Casa Raffaello a historické centrum Urbina na mapě Europe Exploreru.",
    "cta": "Prozkoumat Urbino na mapě",
    "h2": "Renesanční dvůr, Rafael a město na dvou kopcích",
    "story": "Urbino se na dvou kopcích v krajině Marche proměnilo v jedno z nejvýznamnějších center italské renesance. V 15. století zde vévoda Federico da Montefeltro vybudoval dvůr, který přitahoval umělce, humanisty i učence z celé Evropy. Jeho Palazzo Ducale působí jako město v městě: elegantní nádvoří, věže a komnaty dnes hostí Galleria Nazionale delle Marche s mimořádnou sbírkou renesančního umění. Za cihlovými hradbami se zachovalo historické centrum zapsané na seznam UNESCO roku 1998, s katedrálou, oratořemi a strmými uličkami. V domě malíře Giovanniho Santiho se roku 1483 narodil jeho syn Rafael; Casa Raffaello připomíná začátky umělce, který ovlivnil evropské malířství. Univerzita založená roku 1506 dodnes přivádí studenty a udržuje živou kulturní atmosféru.",
    "alt": "Renesanční Palazzo Ducale v Urbinu"
  },
  "de": {
    "title": "Urbino – Renaissancepalast, Raffael und UNESCO | Europe Explorer",
    "desc": "Entdecken Sie Urbino in den Marken: Palazzo Ducale, Galleria Nazionale delle Marche, Raffaels Geburtshaus, Backsteinmauern und UNESCO-Altstadt.",
    "kicker": "URBINO · MARKEN",
    "lead": "Urbino ist eine Renaissance-Stadt auf zwei Hügeln, in der Fürstenhof, Raffaels Kunst und historische Gassen ein einzigartiges Erbe bilden.",
    "support": "Entdecken Sie Palazzo Ducale, Casa Raffaello und die historische Altstadt von Urbino auf der Europe-Explorer-Karte.",
    "cta": "Urbino auf der Karte entdecken",
    "h2": "Renaissancehof, Raffael und eine Stadt auf zwei Hügeln",
    "story": "Urbino wurde auf zwei Hügeln in den Marken zu einem bedeutenden Zentrum der italienischen Renaissance. Im 15. Jahrhundert schuf Herzog Federico da Montefeltro hier einen Hof, der Künstler, Humanisten und Gelehrte aus ganz Europa anzog. Sein Palazzo Ducale wirkt wie eine Stadt in der Stadt: elegante Höfe, Türme und Säle beherbergen heute die Galleria Nazionale delle Marche mit einer außergewöhnlichen Renaissancekunst-Sammlung. Hinter den Ziegelmauern blieb die Altstadt erhalten, die 1998 zum UNESCO-Welterbe erklärt wurde, mit Dom, Oratorien und steilen Gassen. Im Haus des Malers Giovanni Santi wurde 1483 sein Sohn Raffael geboren; die Casa Raffaello erzählt von den Anfängen des Künstlers, der Europas Malerei prägte.",
    "alt": "Renaissance-Palazzo Ducale in Urbino"
  },
  "en": {
    "title": "Urbino – Renaissance palace, Raphael and UNESCO | Europe Explorer",
    "desc": "Discover Urbino in Marche: Palazzo Ducale, Galleria Nazionale delle Marche, Raphael’s birthplace, brick walls and UNESCO-listed historic centre.",
    "kicker": "URBINO · MARCHE",
    "lead": "Urbino is a Renaissance hill town where a ducal court, Raphael’s legacy and historic lanes create an exceptional cultural heritage.",
    "support": "Explore Palazzo Ducale, Casa Raffaello and Urbino’s historic centre on the Europe Explorer map.",
    "cta": "Explore Urbino on the map",
    "h2": "Renaissance court, Raphael and a town on two hills",
    "story": "Urbino rises across two hills in the Marche countryside and became a great centre of the Italian Renaissance. In the 15th century, Duke Federico da Montefeltro built a court that drew artists, humanists and scholars from across Europe. His Palazzo Ducale feels like a city within a city: elegant courtyards, towers and rooms now house the Galleria Nazionale delle Marche and its remarkable Renaissance collection. Beyond the brick walls, the historic centre has survived largely intact and entered the UNESCO World Heritage List in 1998, with its cathedral, oratories and steep lanes. Painter Giovanni Santi’s home was where his son Raphael was born in 1483; Casa Raffaello traces the beginnings of an artist whose work shaped European painting.",
    "alt": "Renaissance Palazzo Ducale in Urbino"
  },
  "es": {
    "title": "Urbino – palacio renacentista, Rafael y UNESCO | Europe Explorer",
    "desc": "Descubre Urbino en las Marcas: Palazzo Ducale, Galleria Nazionale delle Marche, casa natal de Rafael, murallas de ladrillo y centro UNESCO.",
    "kicker": "URBINO · MARCAS",
    "lead": "Urbino es una ciudad renacentista sobre dos colinas, donde la corte ducal, el legado de Rafael y las calles históricas forman un patrimonio único.",
    "support": "Explora Palazzo Ducale, Casa Raffaello y el centro histórico de Urbino en el mapa de Europe Explorer.",
    "cta": "Explorar Urbino en el mapa",
    "h2": "Corte renacentista, Rafael y una ciudad sobre dos colinas",
    "story": "Urbino se alza sobre dos colinas de las Marcas y llegó a ser uno de los grandes centros del Renacimiento italiano. En el siglo XV, el duque Federico da Montefeltro creó una corte que atrajo a artistas, humanistas y estudiosos de toda Europa. Su Palazzo Ducale parece una ciudad dentro de otra: patios, torres y salas albergan hoy la Galleria Nazionale delle Marche y su colección renacentista. Tras las murallas de ladrillo se conserva el centro histórico, inscrito en la lista del Patrimonio Mundial de la UNESCO en 1998, con la catedral, oratorios y calles empinadas. En la casa del pintor Giovanni Santi nació en 1483 su hijo Rafael; la Casa Raffaello recuerda los primeros años de un artista que transformó la pintura europea.",
    "alt": "Palazzo Ducale renacentista de Urbino"
  },
  "fr": {
    "title": "Urbino – palais Renaissance, Raphaël et UNESCO | Europe Explorer",
    "desc": "Découvrez Urbino dans les Marches : Palazzo Ducale, Galleria Nazionale delle Marche, maison natale de Raphaël, remparts et centre UNESCO.",
    "kicker": "URBINO · MARCHES",
    "lead": "Urbino est une ville Renaissance sur deux collines, où cour ducale, héritage de Raphaël et ruelles anciennes composent un patrimoine unique.",
    "support": "Explorez le Palazzo Ducale, la Casa Raffaello et le centre historique d’Urbino sur la carte Europe Explorer.",
    "cta": "Explorer Urbino sur la carte",
    "h2": "Cour Renaissance, Raphaël et une ville sur deux collines",
    "story": "Urbino s’étend sur deux collines dans les Marches et devint l’un des grands centres de la Renaissance italienne. Au XVe siècle, le duc Federico da Montefeltro y établit une cour qui attirait artistes, humanistes et savants de toute l’Europe. Son Palazzo Ducale ressemble à une ville dans la ville : cours, tours et salles abritent aujourd’hui la Galleria Nazionale delle Marche et sa remarquable collection Renaissance. Derrière les remparts de brique, le centre historique a presque entièrement conservé son aspect ancien et fut inscrit au patrimoine mondial de l’UNESCO en 1998, avec sa cathédrale, ses oratoires et ses ruelles pentues. Dans la maison du peintre Giovanni Santi naquit en 1483 son fils Raphaël ; la Casa Raffaello évoque les débuts de l’artiste qui marqua la peinture européenne.",
    "alt": "Palazzo Ducale Renaissance à Urbino"
  },
  "it": {
    "title": "Urbino – palazzo rinascimentale, Raffaello e UNESCO | Europe Explorer",
    "desc": "Scopri Urbino nelle Marche: Palazzo Ducale, Galleria Nazionale delle Marche, casa natale di Raffaello, mura in mattoni e centro UNESCO.",
    "kicker": "URBINO · MARCHE",
    "lead": "Urbino è una città rinascimentale su due colli, dove corte ducale, arte di Raffaello e vicoli storici formano un patrimonio unico.",
    "support": "Esplora Palazzo Ducale, Casa Raffaello e il centro storico di Urbino sulla mappa Europe Explorer.",
    "cta": "Esplora Urbino sulla mappa",
    "h2": "Corte rinascimentale, Raffaello e una città su due colli",
    "story": "Urbino si distende su due colli nelle Marche e divenne uno dei grandi centri del Rinascimento italiano. Nel Quattrocento il duca Federico da Montefeltro vi costruì una corte che richiamava artisti, umanisti e studiosi da tutta Europa. Il Palazzo Ducale sembra una città nella città: cortili, torri e sale ospitano oggi la Galleria Nazionale delle Marche, con una straordinaria raccolta rinascimentale. Oltre le mura di mattoni, il centro storico è rimasto quasi intatto ed è stato inserito nel Patrimonio Mondiale UNESCO nel 1998, con la cattedrale, gli oratori e le ripide stradine. Nella casa del pittore Giovanni Santi nacque nel 1483 il figlio Raffaello; Casa Raffaello racconta gli inizi dell’artista che cambiò la pittura europea.",
    "alt": "Palazzo Ducale rinascimentale a Urbino"
  },
  "nl": {
    "title": "Urbino – renaissancepaleis, Rafaël en UNESCO | Europe Explorer",
    "desc": "Ontdek Urbino in De Marken: Palazzo Ducale, Galleria Nazionale delle Marche, Rafaëls geboortehuis, bakstenen muren en UNESCO-centrum.",
    "kicker": "URBINO · DE MARKEN",
    "lead": "Urbino is een renaissancestad op twee heuvels waar een hertogelijk hof, Rafaëls nalatenschap en historische straatjes samenkomen.",
    "support": "Verken Palazzo Ducale, Casa Raffaello en het historische centrum van Urbino op de Europe Explorer-kaart.",
    "cta": "Ontdek Urbino op de kaart",
    "h2": "Renaissancehof, Rafaël en een stad op twee heuvels",
    "story": "Urbino ligt op twee heuvels in De Marken en groeide uit tot een belangrijk centrum van de Italiaanse renaissance. In de 15e eeuw bouwde hertog Federico da Montefeltro hier een hof dat kunstenaars, humanisten en geleerden uit heel Europa aantrok. Zijn Palazzo Ducale voelt als een stad in een stad: binnenplaatsen, torens en zalen huisvesten nu de Galleria Nazionale delle Marche met een bijzondere renaissancecollectie. Achter de bakstenen muren bleef het historische centrum grotendeels intact; in 1998 werd het UNESCO-Werelderfgoed, met de kathedraal, oratoria en steile straatjes. In het huis van schilder Giovanni Santi werd in 1483 zijn zoon Rafaël geboren; Casa Raffaello vertelt over het begin van de kunstenaar die de Europese schilderkunst beïnvloedde.",
    "alt": "Renaissance Palazzo Ducale in Urbino"
  }
};
const path=l=>"/"+l+SLUG,hreflang=()=>LOCALES.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+path(l)+'">').join("");
function esc(v=""){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c])}
function mapUrl(l){return "/?view=map&country=IT&lang="+l+"&lat="+CENTER.lat+"&lon="+CENTER.lon+"&zoom="+CENTER.zoom}
function langLinks(l){return LOCALES.map(x=>'<a href="'+path(x)+'"'+(x===l?' class="active"':'')+'>'+x.toUpperCase()+'</a>').join("")}
export async function onRequestGet({request,params}){const url=request?.url?new URL(request.url):null,requested=url?.searchParams.get("lang")||params?.lang||"en",lang=LOCALES.includes(requested)?requested:"en",t=T[lang],canonical=SITE+path(lang),related=await destinationDiscoveryHtml({destinationId:ID,locale:lang,siteUrl:SITE});const html='<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(t.title)+'</title><meta name="description" content="'+esc(t.desc)+'"><link rel="canonical" href="'+canonical+'">'+hreflang()+'<meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.desc)+'"><meta property="og:type" content="website"><meta property="og:url" content="'+canonical+'"><meta name="robots" content="index,follow"><script type="application/ld+json">'+JSON.stringify({"@context":"https://schema.org","@type":"City",name:N[lang],url:canonical,containedInPlace:{"@type":"AdministrativeArea",name:REGION[lang]+", "+COUNTRY[lang]},geo:{"@type":"GeoCoordinates",latitude:CENTER.lat,longitude:CENTER.lon}}).replace(/</g,"\\u003c")+'</script><style>*{box-sizing:border-box}body{margin:0;background:#101c2b;color:#f4f1e9;font:16px/1.7 system-ui,sans-serif}.shell{max-width:1440px;margin:auto}.topbar{padding:22px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{color:#f4f1e9;text-decoration:none;font-weight:800;letter-spacing:2px}.languages{display:flex;gap:5px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font-size:10px}.languages a.active,.languages a:hover{color:#f2a65a;background:#263647}.hero{padding:50px clamp(24px,7vw,110px) 42px;background:linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{font-size:11px;letter-spacing:1.3px;text-transform:uppercase;color:#9aabb7}.crumb a{color:inherit}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:clamp(28px,4vw,60px);align-items:center;margin-top:18px}.kicker{font-size:11px;letter-spacing:1.3px;text-transform:uppercase;color:#e3ad72;margin:8px 0 15px}.hero h1{font:600 clamp(38px,5vw,68px)/1.08 system-ui,sans-serif;letter-spacing:-2px;margin:0 0 20px}.lead{font-size:clamp(17px,1.8vw,20px);color:#e6edf0}.map-support{color:#e3ad72;font-size:14px}.cta{display:inline-block;padding:15px 22px;background:#f2a65a;color:#172536;text-decoration:none;font-weight:700;margin-top:22px;min-height:50px}.hero-photo{width:100%;height:auto;display:block;border-radius:4px}.credit{font-size:10px;color:#8e9da8;margin-top:7px}.credit a{color:#b6c4ce}.story{max-width:1180px;margin:auto;padding:45px 28px 66px}.story h2{font-size:clamp(23px,3vw,34px);line-height:1.2}.story p{font-size:15px;line-height:1.9;color:#b9c6cf}.foot{padding:20px 5.5vw;border-top:1px solid #293b4c;display:flex;justify-content:space-between;color:#81919d;font-size:10px}.foot a{color:#c4d0d7}@media(max-width:850px){.hero-grid{grid-template-columns:1fr}.hero-photo{margin-top:0}.hero{padding-top:38px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:35px 22px}.hero h1{letter-spacing:-1px}.cta{width:100%;text-align:center}.story{padding:34px 22px}}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">'+langLinks(lang)+'</nav></header><main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/italy">'+esc(COUNTRY[lang])+'</a> · <a href="/'+lang+'/places/italy/marche">'+esc(REGION[lang])+'</a> · <span aria-current="page">'+esc(N[lang])+'</span></nav><div class="hero-grid"><div><div class="kicker">'+esc(t.kicker)+'</div><h1>'+esc(N[lang])+'</h1><p class="lead">'+esc(t.lead)+'</p><p class="map-support">'+esc(t.support)+'</p><a class="cta" href="'+mapUrl(lang)+'">'+esc(t.cta)+' ↗</a></div><div><img class="hero-photo" src="'+PHOTO.src+'" alt="'+esc(t.alt)+'" width="4288" height="2848" loading="eager" decoding="async"><p class="credit">Photo: Lamiogiancarlo · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a> · <a href="https://commons.wikimedia.org/wiki/File:Urbino_il_palazzo_Ducale.JPG" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a></p></div></div></section><section class="story"><article><h2>'+esc(t.h2)+'</h2><p>'+esc(t.story)+'</p></article></section>'+related+'</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">Europe Explorer ↗</a></footer></div></body></html>';return new Response(html,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=300, s-maxage=1800","x-content-type-options":"nosniff"}})}
