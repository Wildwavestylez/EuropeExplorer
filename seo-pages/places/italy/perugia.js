import { destinationDiscoveryHtml } from "../../_lib/destination-discovery.js";

const SITE="https://europe-explorer.org",SLUG="/places/italy/perugia",ID="it-perugia",LOCALES=["cs","de","en","es","fr","it","nl"],CENTER={lat:"43.1121",lon:"12.3888",zoom:"16"};
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Perugia%2C_2009_-_Fontana_Maggiore.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Perugia,_2009_-_Fontana_Maggiore.jpg","author":"Daniele Costantini","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":3072,"height":2048};
const N={cs:"Macerata",de:"Macerata",en:"Macerata",es:"Macerata",fr:"Macerata",it:"Macerata",nl:"Macerata"};
const COUNTRY={cs:"Itálie",de:"Italien",en:"Italy",es:"Italia",fr:"Italie",it:"Italia",nl:"Italië"};
const REGION={cs:"Umbrie",de:"Umbrien",en:"Umbria",es:"Umbría",fr:"Ombrie",it:"Umbria",nl:"Umbrië"};
const T={
  "cs": {
    "title": "Perugia – Fontana Maggiore, etruské dědictví a univerzitní Umbrie | Europe Explorer",
    "desc": "Poznejte Perugii: etruské hradby, Fontana Maggiore, Palazzo dei Priori, katedrálu San Lorenzo a středověké uličky Umbrie.",
    "kicker": "PERUGIA · HISTORICKÉ SRDCE UMBRIE",
    "lead": "Perugia vyrůstá na umbrijském kopci nad údolím Tibery a spojuje etruské kořeny, středověké paláce, umění i živou univerzitní atmosféru.",
    "support": "Na mapě prozkoumejte Piazza IV Novembre, Fontana Maggiore, Palazzo dei Priori, katedrálu San Lorenzo a staré město.",
    "cta": "Prozkoumat Perugii na mapě",
    "h2": "Etruské základy, středověká náměstí a město studentů",
    "story": "Perugia se zvedá nad údolím Tibery v srdci Umbrie a její historie sahá k etruskému městu, jehož hradby a brány dodnes určují podobu starého centra. Na Piazza IV Novembre se setkávají Palazzo dei Priori, katedrála San Lorenzo a Fontana Maggiore, mistrovské dílo Nicoly a Giovanniho Pisana dokončené ve 13. století. Pod ulicemi se skrývají vrstvy římského a středověkého města, zatímco strmé uličky, schodiště a vyhlídky odhalují kopcovitou krajinu. Perugia je také univerzitním centrem s tradicí sahající do roku 1308 a městem umění, festivalů i čokolády. Historické jádro si zachovává každodenní život a poloha nabízí výpravy do Assisi, Trasimena i dalších umbrijských měst. Výhledy z hradeb připomínají, jak pevně je město spojené s okolní krajinou.",
    "alt": "Fontana Maggiore a Palazzo dei Priori na náměstí Piazza IV Novembre v Perugii"
  },
  "de": {
    "title": "Perugia – Fontana Maggiore, etruskisches Erbe und Universitätsstadt Umbrien | Europe Explorer",
    "desc": "Entdecken Sie Perugia: etruskische Mauern, Fontana Maggiore, Palazzo dei Priori, Dom San Lorenzo und mittelalterliche Gassen.",
    "kicker": "PERUGIA · HISTORISCHES HERZ UMBRIENS",
    "lead": "Perugia erhebt sich auf einem umbrischen Hügel über dem Tibertal und verbindet etruskische Wurzeln, mittelalterliche Paläste, Kunst und lebendiges Universitätsleben.",
    "support": "Entdecken Sie auf der Karte Piazza IV Novembre, Fontana Maggiore, Palazzo dei Priori, den Dom San Lorenzo und die Altstadt.",
    "cta": "Perugia auf der Karte entdecken",
    "h2": "Etruskische Ursprünge, mittelalterliche Plätze und studentisches Leben",
    "story": "Perugia erhebt sich über dem Tibertal im Herzen Umbriens. Ihre Geschichte reicht bis zu einer etruskischen Stadt zurück, deren Mauern und Tore noch heute das historische Zentrum prägen. Auf der Piazza IV Novembre stehen der Palazzo dei Priori, die Kathedrale San Lorenzo und die Fontana Maggiore, ein Meisterwerk von Nicola und Giovanni Pisano aus dem 13. Jahrhundert. Unter den Straßen liegen Schichten der römischen und mittelalterlichen Stadt; steile Gassen, Treppen und Aussichtspunkte öffnen den Blick auf die hügelige Landschaft. Perugia ist ein Universitätszentrum mit Tradition seit 1308 und eine Stadt der Kunst, Festivals und Schokolade. Die Altstadt bleibt lebendig, keine bloße Kulisse. Ihre Lage macht Ausflüge nach Assisi, zum Trasimenischen See und in andere umbrische Städte leicht.",
    "alt": "Fontana Maggiore und Palazzo dei Priori auf der Piazza IV Novembre in Perugia"
  },
  "en": {
    "title": "Perugia – Fontana Maggiore, Etruscan heritage and Umbria’s university city | Europe Explorer",
    "desc": "Explore Perugia: Etruscan walls, Fontana Maggiore, Palazzo dei Priori, San Lorenzo Cathedral and medieval lanes.",
    "kicker": "PERUGIA · UMBRIA’S HISTORIC HEART",
    "lead": "Perugia rises on an Umbrian hill above the Tiber valley, bringing together Etruscan roots, medieval palaces, art and a lively university spirit.",
    "support": "Explore Piazza IV Novembre, Fontana Maggiore, Palazzo dei Priori, San Lorenzo Cathedral and the old town on the map.",
    "cta": "Explore Perugia on the map",
    "h2": "Etruscan foundations, medieval squares and a city of students",
    "story": "Perugia rises above the Tiber valley in the heart of Umbria, with a history reaching back to an Etruscan settlement whose walls and gates still shape the old centre. Piazza IV Novembre brings together Palazzo dei Priori, San Lorenzo Cathedral and Fontana Maggiore, the celebrated 13th-century fountain sculpted by Nicola and Giovanni Pisano. Beneath the streets lie layers of Roman and medieval city, while steep lanes, stairways and viewpoints reveal the surrounding hill country. Perugia is a university centre with a tradition dating to 1308, as well as a city of art, festivals and chocolate. Its historic core remains a place of everyday life, not just a backdrop of monuments. The hilltop setting makes it a base for Assisi, Lake Trasimeno and other Umbrian towns.",
    "alt": "Fontana Maggiore and Palazzo dei Priori on Piazza IV Novembre in Perugia"
  },
  "es": {
    "title": "Perugia – Fontana Maggiore, herencia etrusca y ciudad universitaria de Umbría | Europe Explorer",
    "desc": "Descubre Perugia: murallas etruscas, Fontana Maggiore, Palazzo dei Priori, catedral de San Lorenzo y callejuelas medievales.",
    "kicker": "PERUGIA · EL CORAZÓN HISTÓRICO DE UMBRÍA",
    "lead": "Perugia se alza sobre una colina umbra junto al valle del Tíber y reúne raíces etruscas, palacios medievales, arte y una animada vida universitaria.",
    "support": "Explora en el mapa Piazza IV Novembre, Fontana Maggiore, Palazzo dei Priori, la catedral de San Lorenzo y el casco antiguo.",
    "cta": "Explorar Perugia en el mapa",
    "h2": "Raíces etruscas, plazas medievales y una ciudad de estudiantes",
    "story": "Perugia se eleva sobre el valle del Tíber, en el corazón de Umbría, y su historia se remonta a una ciudad etrusca cuyas murallas y puertas aún definen el centro antiguo. En Piazza IV Novembre se encuentran el Palazzo dei Priori, la catedral de San Lorenzo y la Fontana Maggiore, obra maestra del siglo XIII de Nicola y Giovanni Pisano. Bajo las calles permanecen capas de la ciudad romana y medieval, mientras callejones empinados, escaleras y miradores abren vistas sobre las colinas. Perugia es un centro universitario con tradición desde 1308 y una ciudad de arte, festivales y chocolate. Su núcleo histórico sigue siendo un lugar de vida cotidiana, no solo un escenario monumental. Desde aquí se llega a Asís, al lago Trasimeno y a otras localidades de Umbría.",
    "alt": "Fontana Maggiore y Palazzo dei Priori en Piazza IV Novembre, Perugia"
  },
  "fr": {
    "title": "Pérouse – Fontana Maggiore, héritage étrusque et ville universitaire d’Ombrie | Europe Explorer",
    "desc": "Découvrez Pérouse : remparts étrusques, Fontana Maggiore, Palazzo dei Priori, cathédrale San Lorenzo et ruelles médiévales.",
    "kicker": "PERUGIA · LE CŒUR HISTORIQUE DE L’OMBRIE",
    "lead": "Pérouse s’élève sur une colline ombrienne au-dessus de la vallée du Tibre et associe racines étrusques, palais médiévaux, art et vie universitaire animée.",
    "support": "Explorez sur la carte la Piazza IV Novembre, la Fontana Maggiore, le Palazzo dei Priori, la cathédrale San Lorenzo et la vieille ville.",
    "cta": "Explorer Pérouse sur la carte",
    "h2": "Origines étrusques, places médiévales et ville étudiante",
    "story": "Pérouse domine la vallée du Tibre au cœur de l’Ombrie. Son histoire remonte à une cité étrusque dont les remparts et les portes dessinent encore le centre ancien. Sur la Piazza IV Novembre se trouvent le Palazzo dei Priori, la cathédrale San Lorenzo et la Fontana Maggiore, chef-d’œuvre du XIIIe siècle sculpté par Nicola et Giovanni Pisano. Sous les rues subsistent des strates romaines et médiévales ; ruelles escarpées, escaliers et belvédères ouvrent des vues sur les collines. Pérouse est une ville universitaire dont la tradition remonte à 1308, ainsi qu’un centre d’art, de festivals et de chocolat. Son cœur historique reste un lieu de vie quotidienne, non un décor de monuments. Sa position en hauteur en fait un point de départ vers Assise, le lac Trasimène et les autres villes d’Ombrie.",
    "alt": "Fontana Maggiore et Palazzo dei Priori sur la Piazza IV Novembre à Pérouse"
  },
  "it": {
    "title": "Perugia – Fontana Maggiore, eredità etrusca e città universitaria umbra | Europe Explorer",
    "desc": "Scopri Perugia: mura etrusche, Fontana Maggiore, Palazzo dei Priori, cattedrale di San Lorenzo e vicoli medievali.",
    "kicker": "PERUGIA · IL CUORE STORICO DELL’UMBRIA",
    "lead": "Perugia sorge su un colle umbro sopra la valle del Tevere e unisce radici etrusche, palazzi medievali, arte e una vivace atmosfera universitaria.",
    "support": "Esplora sulla mappa Piazza IV Novembre, Fontana Maggiore, Palazzo dei Priori, la cattedrale di San Lorenzo e il centro storico.",
    "cta": "Esplora Perugia sulla mappa",
    "h2": "Radici etrusche, piazze medievali e una città di studenti",
    "story": "Perugia domina la valle del Tevere nel cuore dell’Umbria e la sua storia risale a una città etrusca, le cui mura e porte ancora disegnano il centro antico. In Piazza IV Novembre si affacciano Palazzo dei Priori, la cattedrale di San Lorenzo e la Fontana Maggiore, capolavoro del XIII secolo scolpito da Nicola e Giovanni Pisano. Sotto le strade si conservano strati della città romana e medievale, mentre vicoli ripidi, scalinate e belvedere aprono scorci sulle colline. Perugia è un centro universitario con tradizione dal 1308, oltre che una città d’arte, festival e cioccolato. Il nucleo storico resta un luogo di vita quotidiana. La posizione sul colle la rende una base ideale per Assisi, il lago Trasimeno e gli altri centri umbri.",
    "alt": "Fontana Maggiore e Palazzo dei Priori in Piazza IV Novembre a Perugia"
  },
  "nl": {
    "title": "Perugia – Fontana Maggiore, Etruskisch erfgoed en universiteitsstad in Umbrië | Europe Explorer",
    "desc": "Ontdek Perugia: Etruskische muren, Fontana Maggiore, Palazzo dei Priori, de kathedraal San Lorenzo en middeleeuwse straatjes.",
    "kicker": "PERUGIA · HET HISTORISCHE HART VAN UMBRIË",
    "lead": "Perugia ligt op een Umbrische heuvel boven de Tiber-vallei en verbindt Etruskische wortels, middeleeuwse paleizen, kunst en een levendige universiteitssfeer.",
    "support": "Verken Piazza IV Novembre, Fontana Maggiore, Palazzo dei Priori, de kathedraal San Lorenzo en de oude stad op de kaart.",
    "cta": "Ontdek Perugia op de kaart",
    "h2": "Etruskische oorsprong, middeleeuwse pleinen en een studentenstad",
    "story": "Perugia ligt hoog boven de Tiber-vallei in het hart van Umbrië. De geschiedenis gaat terug tot een Etruskische stad waarvan muren en poorten nog steeds het oude centrum bepalen. Op Piazza IV Novembre staan Palazzo dei Priori, de kathedraal San Lorenzo en Fontana Maggiore, een meesterwerk uit de dertiende eeuw van Nicola en Giovanni Pisano. Onder de straten liggen lagen van de Romeinse en middeleeuwse stad; steile steegjes, trappen en uitzichtpunten openen panorama’s over het heuvelland. Perugia is een universiteitsstad met traditie sinds 1308 en een centrum voor kunst, festivals en chocolade. De historische kern is een plek van dagelijks leven, niet alleen een decor. De heuvelstad is een goede uitvalsbasis voor Assisi, het Trasimeense Meer en Umbrië.",
    "alt": "Fontana Maggiore en Palazzo dei Priori op Piazza IV Novembre in Perugia"
  }
}
const path=l=>"/"+l+SLUG,hreflang=()=>LOCALES.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+path(l)+'">').join("");
function esc(v=""){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c])}
function mapUrl(l){return "/?view=map&country=IT&lang="+l+"&lat="+CENTER.lat+"&lon="+CENTER.lon+"&zoom="+CENTER.zoom}
function langLinks(l){return LOCALES.map(x=>'<a href="'+path(x)+'"'+(x===l?' class="active"':'')+'>'+x.toUpperCase()+'</a>').join("")}
export async function onRequestGet({request,params}){const url=request?.url?new URL(request.url):null,requested=url?.searchParams.get("lang")||params?.lang||"en",lang=LOCALES.includes(requested)?requested:"en",t=T[lang],canonical=SITE+path(lang),related=await destinationDiscoveryHtml({destinationId:ID,locale:lang,siteUrl:SITE});const html='<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(t.title)+'</title><meta name="description" content="'+esc(t.desc)+'"><link rel="canonical" href="'+canonical+'">'+hreflang()+'<meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.desc)+'"><meta property="og:type" content="website"><meta property="og:url" content="'+canonical+'"><meta name="robots" content="index,follow"><script type="application/ld+json">'+JSON.stringify({"@context":"https://schema.org","@type":"City",name:N[lang],url:canonical,containedInPlace:{"@type":"AdministrativeArea",name:REGION[lang]+", "+COUNTRY[lang]},geo:{"@type":"GeoCoordinates",latitude:CENTER.lat,longitude:CENTER.lon}}).replace(/</g,"\\u003c")+'</script><style>*{box-sizing:border-box}body{margin:0;background:#101c2b;color:#f4f1e9;font:16px/1.7 system-ui,sans-serif}.shell{max-width:1440px;margin:auto}.topbar{padding:22px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{color:#f4f1e9;text-decoration:none;font-weight:800;letter-spacing:2px}.languages{display:flex;gap:5px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font-size:10px}.languages a.active,.languages a:hover{color:#f2a65a;background:#263647}.hero{padding:50px clamp(24px,7vw,110px) 42px;background:linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{font-size:11px;letter-spacing:1.3px;text-transform:uppercase;color:#9aabb7}.crumb a{color:inherit}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:clamp(28px,4vw,60px);align-items:center;margin-top:18px}.kicker{font-size:11px;letter-spacing:1.3px;text-transform:uppercase;color:#e3ad72;margin:8px 0 15px}.hero h1{font:600 clamp(38px,5vw,68px)/1.08 system-ui,sans-serif;letter-spacing:-2px;margin:0 0 20px}.lead{font-size:clamp(17px,1.8vw,20px);color:#e6edf0}.map-support{color:#e3ad72;font-size:14px}.cta{display:inline-block;padding:15px 22px;background:#f2a65a;color:#172536;text-decoration:none;font-weight:700;margin-top:22px;min-height:50px}.hero-photo{width:100%;height:auto;display:block;border-radius:4px}.credit{font-size:10px;color:#8e9da8;margin-top:7px}.credit a{color:#b6c4ce}.story{max-width:1180px;margin:auto;padding:45px 28px 66px}.story h2{font-size:clamp(23px,3vw,34px);line-height:1.2}.story p{font-size:15px;line-height:1.9;color:#b9c6cf}.foot{padding:20px 5.5vw;border-top:1px solid #293b4c;display:flex;justify-content:space-between;color:#81919d;font-size:10px}.foot a{color:#c4d0d7}@media(max-width:850px){.hero-grid{grid-template-columns:1fr}.hero-photo{margin-top:0}.hero{padding-top:38px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:35px 22px}.hero h1{letter-spacing:-1px}.cta{width:100%;text-align:center}.story{padding:34px 22px}}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">'+langLinks(lang)+'</nav></header><main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/italy">'+esc(COUNTRY[lang])+'</a> · <a href="/'+lang+'/places/italy/marche">'+esc(REGION[lang])+'</a> · <span aria-current="page">'+esc(N[lang])+'</span></nav><div class="hero-grid"><div><div class="kicker">'+esc(t.kicker)+'</div><h1>'+esc(N[lang])+'</h1><p class="lead">'+esc(t.lead)+'</p><p class="map-support">'+esc(t.support)+'</p><a class="cta" href="'+mapUrl(lang)+'">'+esc(t.cta)+' ↗</a></div><div><img class="hero-photo" src="'+PHOTO.src+'" alt="'+esc(t.alt)+'" width="1600" height="1067" loading="eager" decoding="async"><p class="credit">Photo: '+esc(PHOTO.author)+' · Wikimedia Commons · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">'+esc(PHOTO.license)+'</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="noopener noreferrer">License</a></p></div></div></section><section class="story"><article><h2>'+esc(t.h2)+'</h2><p>'+esc(t.story)+'</p></article></section>'+related+'</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">Europe Explorer ↗</a></footer></div></body></html>';return new Response(html,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=300, s-maxage=1800","x-content-type-options":"nosniff"}})}
