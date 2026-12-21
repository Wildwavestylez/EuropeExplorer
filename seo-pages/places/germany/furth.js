import { destinationDiscoveryHtml } from "../../_lib/destination-discovery.js"
const SITE="https://europe-explorer.org",SLUG="/places/germany/furth",DESTINATION_ID="de-furth",CENTER={lat:"49.477154",lon:"10.989042",zoom:"16"},SUPPORTED=["cs","de","en","es","fr","it","nl"];
const COUNTRY={cs:"Německo",de:"Deutschland",en:"Germany",es:"Alemania",fr:"Allemagne",it:"Germania",nl:"Duitsland"};
const REGION={cs:"Střední Franky",de:"Mittelfranken",en:"Middle Franconia",es:"Franconia Media",fr:"Franconie moyenne",it:"Franconia Media",nl:"Middel-Franken"};
const PHOTO={src:"https://commons.wikimedia.org/wiki/Special:FilePath/F%C3%BCrth%20-%20F%C3%BCrther%20Rathaus%20%2829575390477%29.jpg?width=1800",filePage:"https://commons.wikimedia.org/wiki/File:F%C3%BCrth_-_Fürther_Rathaus_%2829575390477%29.jpg",author:"Fred Romero",license:"CC BY 2.0",licenseUrl:"https://creativecommons.org/licenses/by/2.0/"};
const LANGS={
  "cs": {
    "locale": "cs_CZ",
    "region": "Střední Franky",
    "country": "Německo",
    "title": "Fürth – historické město, franský Jeruzalém a první německá železnice | Europe Explorer",
    "description": "Objevte Fürth ve Středních Francích: výraznou radnici, kostel sv. Michaela, historickou židovskou obec a příběh první německé železnice.",
    "kicker": "Střední Franky · město historických vrstev, židovského dědictví a průmyslového rozmachu",
    "lead": "Fürth překvapí hustou sítí památek, starými uličkami a příběhem, v němž se potkává středověké městečko, bohatá židovská tradice a průmyslová odvaha 19. století.",
    "support": "Prozkoumejte radnici, historické centrum, kostel sv. Michaela i další místa Fürthu na mapě Europe Exploreru.",
    "cta": "Objevit Fürth na mapě",
    "storyTitle": "Od franského Jeruzaléma k průkopníkům železnice",
    "factLabel": "Věděli jste?",
    "fact": "Lokomotiva Adler vyjela roku 1835 na trase Norimberk–Fürth, první německé železniční trati.",
    "imageAlt": "Historická radnice Fürthu s vysokou věží inspirovanou florentským Palazzo Vecchio",
    "back": "Zpět na Německo",
    "visitTitle": "Historické centrum a jeho příběhy",
    "visitText": "Radnice, staré uličky kolem Gustavstraße, kostel sv. Michaela a židovské památky ukazují Fürth z různých historických perspektiv.",
    "officialLabel": "Oficiální turistický portál Fürthu"
  },
  "de": {
    "locale": "de_DE",
    "region": "Mittelfranken",
    "country": "Deutschland",
    "title": "Fürth – Denkmalstadt, Fränkisches Jerusalem und Eisenbahnpionier | Europe Explorer",
    "description": "Entdecke Fürth mit Rathaus, St. Michael, jüdischem Erbe und der Geschichte der ersten deutschen Eisenbahn.",
    "kicker": "Mittelfranken · Denkmalstadt mit jüdischer Geschichte und industriellem Aufbruch",
    "lead": "Fürth überrascht mit historischen Gassen, einer außergewöhnlichen Denkmaldichte und einer Stadtgeschichte, in der mittelalterliche Tradition, jüdisches Leben und der industrielle Aufbruch des 19. Jahrhunderts zusammentreffen.",
    "support": "Entdecke Rathaus, Altstadt, St. Michael und weitere Orte Fürths auf der Europe-Explorer-Karte.",
    "cta": "Fürth auf der Karte entdecken",
    "storyTitle": "Vom Fränkischen Jerusalem zum Eisenbahnpionier",
    "factLabel": "Schon gewusst?",
    "fact": "1835 fuhr die Lokomotive Adler zwischen Nürnberg und Fürth auf Deutschlands erster Eisenbahnstrecke.",
    "imageAlt": "Historisches Fürther Rathaus mit markantem Turm nach dem Vorbild des Palazzo Vecchio in Florenz",
    "back": "Zurück nach Deutschland",
    "visitTitle": "Altstadt und ihre Geschichten",
    "visitText": "Rathaus, Gassen rund um die Gustavstraße, St. Michael und jüdische Erinnerungsorte zeigen Fürth aus verschiedenen historischen Perspektiven.",
    "officialLabel": "Offizielles Tourismusportal Fürth"
  },
  "en": {
    "locale": "en_US",
    "region": "Middle Franconia",
    "country": "Germany",
    "title": "Fürth – historic landmark city, Franconian Jerusalem and railway pioneer | Europe Explorer",
    "description": "Explore Fürth’s striking town hall, St Michael’s Church, Jewish heritage and the story of Germany’s first railway.",
    "kicker": "Middle Franconia · historic streets, Jewish heritage and industrial beginnings",
    "lead": "Fürth surprises visitors with historic lanes, a remarkable density of listed buildings and a story connecting medieval roots, a rich Jewish tradition and nineteenth-century industrial ambition.",
    "support": "Explore the town hall, old town, St Michael’s Church and other places in Fürth on the Europe Explorer map.",
    "cta": "Explore Fürth on the map",
    "storyTitle": "From Franconian Jerusalem to railway pioneer",
    "factLabel": "Did you know?",
    "fact": "In 1835, the Adler locomotive ran between Nuremberg and Fürth on Germany’s first railway line.",
    "imageAlt": "Historic Fürth town hall with its tall tower inspired by Florence’s Palazzo Vecchio",
    "back": "Back to Germany",
    "visitTitle": "The historic centre and its stories",
    "visitText": "The town hall, old lanes around Gustavstraße, St Michael’s Church and Jewish heritage sites reveal Fürth through different chapters of its past.",
    "officialLabel": "Official Fürth tourism portal"
  },
  "es": {
    "locale": "es_ES",
    "region": "Franconia Media",
    "country": "Alemania",
    "title": "Fürth – ciudad histórica, Jerusalén francona y pionera del ferrocarril | Europe Explorer",
    "description": "Descubre el ayuntamiento de Fürth, la iglesia de San Miguel, su legado judío y la historia del primer ferrocarril alemán.",
    "kicker": "Franconia Media · calles históricas, herencia judía y auge industrial",
    "lead": "Fürth sorprende por sus calles antiguas, la extraordinaria densidad de edificios protegidos y una historia que une raíces medievales, tradición judía y el impulso industrial del siglo XIX.",
    "support": "Explora el ayuntamiento, el casco antiguo, San Miguel y otros lugares de Fürth en el mapa de Europe Explorer.",
    "cta": "Descubrir Fürth en el mapa",
    "storyTitle": "De la Jerusalén francona a pionera ferroviaria",
    "factLabel": "¿Sabías que…?",
    "fact": "En 1835, la locomotora Adler circuló entre Núremberg y Fürth por la primera línea ferroviaria alemana.",
    "imageAlt": "Ayuntamiento histórico de Fürth con su alta torre inspirada en el Palazzo Vecchio de Florencia",
    "back": "Volver a Alemania",
    "visitTitle": "El centro histórico y sus relatos",
    "visitText": "El ayuntamiento, las calles de Gustavstraße, la iglesia de San Miguel y los lugares del patrimonio judío muestran distintas etapas de la historia de Fürth.",
    "officialLabel": "Portal turístico oficial de Fürth"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Franconie moyenne",
    "country": "Allemagne",
    "title": "Fürth – ville historique, Jérusalem franconienne et pionnière du rail | Europe Explorer",
    "description": "Découvrez l’hôtel de ville de Fürth, l’église Saint-Michel, son héritage juif et l’histoire de la première ligne ferroviaire allemande.",
    "kicker": "Franconie moyenne · rues historiques, mémoire juive et essor industriel",
    "lead": "Fürth étonne par ses ruelles anciennes, sa remarquable densité de monuments protégés et une histoire qui relie racines médiévales, tradition juive et essor industriel du XIXe siècle.",
    "support": "Explorez l’hôtel de ville, le centre ancien, Saint-Michel et d’autres lieux de Fürth sur la carte Europe Explorer.",
    "cta": "Découvrir Fürth sur la carte",
    "storyTitle": "De la Jérusalem franconienne aux pionniers du rail",
    "factLabel": "Le saviez-vous ?",
    "fact": "En 1835, la locomotive Adler relia Nuremberg et Fürth sur la première ligne ferroviaire allemande.",
    "imageAlt": "Hôtel de ville historique de Fürth et sa haute tour inspirée du Palazzo Vecchio de Florence",
    "back": "Retour en Allemagne",
    "visitTitle": "Le centre historique et ses récits",
    "visitText": "L’hôtel de ville, les ruelles autour de Gustavstraße, Saint-Michel et les lieux de mémoire juive racontent plusieurs chapitres de Fürth.",
    "officialLabel": "Portail touristique officiel de Fürth"
  },
  "it": {
    "locale": "it_IT",
    "region": "Franconia Media",
    "country": "Germania",
    "title": "Fürth – città storica, Gerusalemme francone e pioniera della ferrovia | Europe Explorer",
    "description": "Scopri il municipio di Fürth, la chiesa di San Michele, il patrimonio ebraico e la storia della prima ferrovia tedesca.",
    "kicker": "Franconia Media · vicoli storici, memoria ebraica e sviluppo industriale",
    "lead": "Fürth sorprende con vicoli storici, una straordinaria densità di monumenti e una storia che unisce radici medievali, tradizione ebraica e slancio industriale ottocentesco.",
    "support": "Esplora il municipio, il centro storico, San Michele e altri luoghi di Fürth sulla mappa Europe Explorer.",
    "cta": "Scopri Fürth sulla mappa",
    "storyTitle": "Dalla Gerusalemme francone ai pionieri della ferrovia",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 1835 la locomotiva Adler percorse tra Norimberga e Fürth la prima linea ferroviaria tedesca.",
    "imageAlt": "Municipio storico di Fürth con la torre ispirata al Palazzo Vecchio di Firenze",
    "back": "Torna in Germania",
    "visitTitle": "Il centro storico e le sue storie",
    "visitText": "Il municipio, i vicoli intorno a Gustavstraße, la chiesa di San Michele e i luoghi della memoria ebraica raccontano le diverse epoche di Fürth.",
    "officialLabel": "Portale turistico ufficiale di Fürth"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Middel-Franken",
    "country": "Duitsland",
    "title": "Fürth – historische monumentenstad, Frankisch Jeruzalem en spoorwegpionier | Europe Explorer",
    "description": "Ontdek het stadhuis van Fürth, de Sint-Michaëlskerk, het Joodse erfgoed en het verhaal van de eerste Duitse spoorlijn.",
    "kicker": "Middel-Franken · historische straatjes, Joods erfgoed en industriële groei",
    "lead": "Fürth verrast met oude straatjes, een uitzonderlijk hoge monumentendichtheid en een geschiedenis waarin middeleeuwse wortels, Joodse traditie en de industriële opkomst van de negentiende eeuw samenkomen.",
    "support": "Verken het stadhuis, de oude binnenstad, de Sint-Michaëlskerk en andere plekken in Fürth op de Europe Explorer-kaart.",
    "cta": "Ontdek Fürth op de kaart",
    "storyTitle": "Van Frankisch Jeruzalem tot spoorwegpionier",
    "factLabel": "Wist je dat?",
    "fact": "In 1835 reed de locomotief Adler tussen Neurenberg en Fürth op de eerste Duitse spoorlijn.",
    "imageAlt": "Historisch stadhuis van Fürth met de hoge toren geïnspireerd op het Palazzo Vecchio in Florence",
    "back": "Terug naar Duitsland",
    "visitTitle": "De historische binnenstad en haar verhalen",
    "visitText": "Het stadhuis, de straatjes rond Gustavstraße, de Sint-Michaëlskerk en Joodse erfgoedplekken laten verschillende hoofdstukken van Fürths verleden zien.",
    "officialLabel": "Officieel toeristisch portaal van Fürth"
  }
};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function mapUrl(lang){return '/?view=map&country=DE&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom+'&lang='+lang}
export async function onRequestGet({params}) {
 const lang=params?.lang;if(!SUPPORTED.includes(lang))return new Response("Not found",{status:404});
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG,alternates=SUPPORTED.map(locale=>'<link rel="alternate" hreflang="'+locale+'" href="'+SITE+'/'+locale+SLUG+'">').join('');
 const languageLinks=SUPPORTED.map(locale=>'<a href="/'+locale+SLUG+'" lang="'+locale+'"'+(locale===lang?' aria-current="page" class="active"':'')+'>'+locale.toUpperCase()+'</a>').join('');
 const jsonLd=[{"@context":"https://schema.org","@type":"City","name":"Fürth","description":t.description,"url":canonical,"geo":{"@type":"GeoCoordinates","latitude":CENTER.lat,"longitude":CENTER.lon}},{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":t.country,"item":SITE+'/'+lang+'/places/germany'},{"@type":"ListItem","position":2,"name":t.region,"item":SITE+'/'+lang+'/places/germany/mittelfranken'},{"@type":"ListItem","position":3,"name":"Fürth","item":canonical}]}];
 const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);
 const styles=`:root{color-scheme:dark}*{box-sizing:border-box}body{margin:0;background:#101c2b;color:#e9edf0;font:16px/1.6 system-ui,sans-serif}.shell{max-width:1500px;margin:auto}.topbar{padding:18px clamp(22px,5.5vw,90px);display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #293b4c}.brand{display:flex;gap:12px;align-items:center;color:#f4f1e9;text-decoration:none;font-weight:800;letter-spacing:1.5px}.mark{color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:30px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;gap:9px;align-items:center;flex-wrap:wrap;color:#8093a1;font:11px monospace;margin:0 0 28px}.crumb a{color:#c3d0d8;text-decoration:none}.crumb a:hover{color:#f2a65a}.hero-grid{display:grid;grid-template-columns:minmax(0,.92fr) minmax(0,1.08fr);align-items:center;gap:clamp(28px,5vw,72px);max-width:1440px;margin:auto}.copy{max-width:720px}.kicker{color:#f2a65a;margin:0 0 18px;font:10px monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:700 clamp(42px,5.6vw,76px)/1.04 Manrope,sans-serif;letter-spacing:-2.5px;color:#f4f1e9;margin:0 0 22px}.lead{max-width:720px;color:#c3cdd3;font-size:clamp(16px,1.55vw,19px);line-height:1.7;margin:0}.map-support{max-width:650px;color:#9fb0bb;font-size:14px;line-height:1.7;margin:17px 0 0}.hero-action{margin-top:22px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:245px;min-height:54px}.cta:hover{background:#ffc17e}.photo-wrap{margin:0;min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border-radius:4px}.photo-credit{margin-top:10px;color:#8fa1ad;font-size:11px;line-height:1.6}.photo-credit a{color:#c5d2d9}.story{padding:58px clamp(24px,12vw,190px) 48px;background:#101c2b}.story article{max-width:900px;margin:auto}.story h2{font:700 clamp(24px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 20px}.story p{font-size:16px;line-height:1.9;color:#c1ccd3;margin:0}.fact{margin-top:25px;padding:19px 22px;border-left:3px solid #f2a65a;background:#172b3d;color:#d4dde2;line-height:1.7}.fact strong{color:#f2a65a}.visit{padding:36px clamp(24px,12vw,190px) 48px;background:#142437;border-top:1px solid #293b4c}.visit-inner{max-width:900px;margin:auto}.visit h2{font:700 26px Manrope,sans-serif;color:#f4f1e9}.visit p{color:#b8c5cd;line-height:1.8}.visit a{color:#f1c08d}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding:27px 22px 36px}.hero h1{font-size:clamp(40px,10vw,62px);letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.map-support{font-size:13px}.hero-action{margin-top:18px}.cta{width:100%}.photo-wrap{margin-top:0}.story{padding:38px 23px}.story p{font-size:15px;line-height:1.8}.visit{padding:34px 23px}.topbar{align-items:flex-start;flex-direction:column;padding:12px 18px}.languages{justify-content:flex-start}.foot{align-items:flex-start;flex-direction:column}}`;
 const html='<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(t.title)+'</title><meta name="description" content="'+esc(t.description)+'"><link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'+alternates+'<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+esc(t.imageAlt)+'"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+PHOTO.src+'"><script type="application/ld+json">'+JSON.stringify(jsonLd).replace(/</g,'\\u003c')+'</script><style>'+styles+'</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">'+languageLinks+'</nav></header><main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/germany">'+esc(t.country)+'</a><span aria-hidden="true">›</span><a href="/'+lang+'/places/germany/mittelfranken">'+esc(t.region)+'</a><span aria-hidden="true">›</span><span aria-current="page">Fürth</span></nav><div class="hero-grid"><div class="copy"><p class="kicker">'+esc(t.kicker)+'</p><h1>Fürth</h1><p class="lead">'+esc(t.lead)+'</p><p class="map-support">'+esc(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang).replace(/&/g,'&amp;')+'">'+esc(t.cta)+' <span aria-hidden="true">↗</span></a></div></div><figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="3840" height="2560" alt="'+esc(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+esc(t.storyTitle)+'</h2><p>'+esc(t.story)+'</p><div class="fact"><strong>'+esc(t.factLabel)+'</strong> '+esc(t.fact)+'</div></article></section><section class="visit" aria-labelledby="visit-title"><div class="visit-inner"><h2 id="visit-title">'+esc(t.visitTitle)+'</h2><p>'+esc(t.visitText)+'</p><p><a href="https://www.tourismus-fuerth.de/entdecken-staunen/geschichtliches/" target="_blank" rel="noopener noreferrer">'+esc(t.officialLabel)+' ↗</a></p></div></section>'+discovery+'</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/germany">'+esc(t.back)+' ↗</a></footer></div></body></html>';
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}});
}
