import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/pamiers'
const DESTINATION_ID='fr-pamiers'
const CENTER={lat:'43.114083',lon:'1.608833',zoom:'16'}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Pamiers_-_Cath%C3%A9drale_Saint-Antonin_-_01.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Pamiers_-_Cath%C3%A9drale_Saint-Antonin_-_01.jpg","author":"Cantepien","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0/","width":2567,"height":3850}
const REGION_PATH='/places/france/occitanie'
const COUNTRY_PATH='/places/france'
const ALIASES=["Pamiers","Appaméens","Pamiers, Ariège","Pamiers, Occitanie","Pamiers, France"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Occitanie",
    "country": "Francie",
    "title": "Pamiers – město kanálů, katedrály a Gabriela Faurého | Europe Explorer",
    "description": "Objevte Pamiers v Ariège: středověké kanály, katedrálu Saint-Antonin a rodiště skladatele Gabriela Faurého.",
    "kicker": "Město tří zvonic a starých kanálů",
    "lead": "Pamiers spojuje historické centrum sevřené středověkými kanály s cihlovou katedrálou a kulturním odkazem Gabriela Faurého.",
    "support": "Mapa vás provede kolem katedrály Saint-Antonin, Notre-Dame-du-Camp i kanálů v srdci města.",
    "cta": "Prozkoumat Pamiers na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Kanály obtékají centrum Pamiers už od 11. století.",
    "storyTitle": "Kanály, cihlové věže a hudební dědictví",
    "imageAlt": "Katedrála Saint-Antonin v Pamiers s charakteristickou cihlovou zvonicí",
    "story": "Pamiers leží na soutoku řek Ariège a Crieu a jeho středověké jádro dodnes připomínají kanály, které obtékají centrum. Jejich vodní síť vznikla už v 11. století a kdysi poháněla mlýny i řemeslné provozy. Město se po staletí rozvíjelo jako významné církevní a obchodní středisko; jeho dějiny připomínají katedrála Saint-Antonin, románský kostel Notre-Dame-du-Camp i věž Cordeliers. Katedrála s cihlovou zvonicí nese typické rysy jihofrancouzské architektury a její okolí tvoří přirozené srdce historického města. Pamiers je také rodištěm skladatele Gabriela Faurého, jehož hudba získala mezinárodní věhlas. Bývalý karmelitánský klášter dnes slouží současnému umění. Město tak spojuje vodní dědictví, sakrální památky a živou kulturní scénu Ariège.",
    "back": "Zpět do Occitanie"
  },
  "de": {
    "locale": "de_DE",
    "region": "Occitanie",
    "country": "Frankreich",
    "title": "Pamiers – Kanäle, Backsteinkathedrale und Gabriel Fauré | Europe Explorer",
    "description": "Entdecken Sie Pamiers in der Ariège: mittelalterliche Kanäle, die Kathedrale Saint-Antonin und Gabriel Faurés Geburtsstadt.",
    "kicker": "Eine Stadt der Kanäle und Glockentürme",
    "lead": "Pamiers verbindet eine von mittelalterlichen Kanälen umschlossene Altstadt mit einer Backsteinkathedrale und dem musikalischen Erbe Gabriel Faurés.",
    "support": "Die Karte führt zur Kathedrale Saint-Antonin, zur Kirche Notre-Dame-du-Camp und entlang der Kanäle im Zentrum.",
    "cta": "Pamiers auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Die Kanäle umgeben das Zentrum von Pamiers bereits seit dem 11. Jahrhundert.",
    "storyTitle": "Kanäle, Backsteintürme und musikalisches Erbe",
    "imageAlt": "Die Kathedrale Saint-Antonin in Pamiers mit ihrem charakteristischen Backsteinglockenturm",
    "story": "Pamiers liegt am Zusammenfluss von Ariège und Crieu. Kanäle prägen noch heute das mittelalterliche Zentrum. Das Wassersystem entstand im 11. Jahrhundert und trieb einst Mühlen und Werkstätten an. Über Jahrhunderte war die Stadt ein wichtiges kirchliches und wirtschaftliches Zentrum. Davon erzählen die Kathedrale Saint-Antonin, die romanische Kirche Notre-Dame-du-Camp und der Turm der Cordeliers. Der Backsteinglockenturm zeigt typische südfranzösische Architektur; seine Umgebung bildet das historische Herz der Stadt. Pamiers ist Geburtsort des Komponisten Gabriel Fauré, dessen Musik international bekannt wurde. Das ehemalige Karmelitinnenkloster dient heute der zeitgenössischen Kunst. So verbindet die Stadt Wasserbaugeschichte, Sakralbauten und Kultur im Département Ariège.",
    "back": "Zurück nach Occitanie"
  },
  "en": {
    "locale": "en_US",
    "region": "Occitanie",
    "country": "France",
    "title": "Pamiers – medieval canals, a brick cathedral and Gabriel Fauré | Europe Explorer",
    "description": "Explore Pamiers in Ariège, from its medieval canals and Saint-Antonin Cathedral to the birthplace of Gabriel Fauré.",
    "kicker": "A town shaped by canals and bell towers",
    "lead": "Pamiers brings together a medieval centre edged by canals, a distinctive brick cathedral and the musical legacy of Gabriel Fauré.",
    "support": "The map guides you to Saint-Antonin Cathedral, Notre-Dame-du-Camp and the waterways around the old town.",
    "cta": "Explore Pamiers on the map",
    "factLabel": "Did you know?",
    "fact": "The canals have encircled central Pamiers since the eleventh century.",
    "storyTitle": "Waterways, brick towers and a musical legacy",
    "imageAlt": "Saint-Antonin Cathedral in Pamiers with its distinctive brick bell tower",
    "story": "Pamiers stands where the Ariège and Crieu rivers meet. Canals around the historic centre still shape its medieval townscape. Built in the eleventh century, the network once powered mills and workshops. For centuries Pamiers was an important religious and trading centre, reflected in Saint-Antonin Cathedral, the Romanesque church of Notre-Dame-du-Camp and the Cordeliers tower. The cathedral’s brick bell tower carries the character of southern French architecture, while its surroundings form the heart of the old town. Pamiers is the birthplace of composer Gabriel Fauré, whose music achieved international renown. The former Carmelite convent now provides space for contemporary art. Waterways, religious landmarks and culture give this Ariège town a distinctive character.",
    "back": "Back to Occitanie"
  },
  "es": {
    "locale": "es_ES",
    "region": "Occitanie",
    "country": "Francia",
    "title": "Pamiers – canales medievales, catedral de ladrillo y Gabriel Fauré | Europe Explorer",
    "description": "Descubre Pamiers, en Ariège: sus canales medievales, la catedral de Saint-Antonin y la ciudad natal de Gabriel Fauré.",
    "kicker": "Una ciudad entre canales y campanarios",
    "lead": "Pamiers reúne un centro medieval rodeado de canales, una catedral de ladrillo y el legado musical de Gabriel Fauré.",
    "support": "El mapa te guía hasta la catedral de Saint-Antonin, Notre-Dame-du-Camp y los canales del casco antiguo.",
    "cta": "Explorar Pamiers en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "Los canales rodean el centro de Pamiers desde el siglo XI.",
    "storyTitle": "Canales, torres de ladrillo y legado musical",
    "imageAlt": "La catedral de Saint-Antonin en Pamiers con su característico campanario de ladrillo",
    "story": "Pamiers se encuentra donde confluyen los ríos Ariège y Crieu. Los canales que rodean el centro histórico todavía definen el paisaje medieval. Construida en el siglo XI, esta red de agua impulsó molinos y talleres. Durante siglos, la ciudad fue un importante centro religioso y comercial, como recuerdan la catedral de Saint-Antonin, la iglesia románica de Notre-Dame-du-Camp y la torre de los Cordeliers. El campanario de ladrillo muestra rasgos de la arquitectura del sur de Francia y su entorno forma el corazón histórico de la ciudad. Pamiers es también la ciudad natal del compositor Gabriel Fauré, cuya música alcanzó fama internacional. El antiguo convento carmelita acoge hoy arte contemporáneo. Así, une patrimonio hidráulico, monumentos y vida cultural en Ariège.",
    "back": "Volver a Occitanie"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Occitanie",
    "country": "France",
    "title": "Pamiers – canaux médiévaux, cathédrale de brique et Gabriel Fauré | Europe Explorer",
    "description": "Découvrez Pamiers en Ariège, ses canaux médiévaux, la cathédrale Saint-Antonin et la ville natale de Gabriel Fauré.",
    "kicker": "Une ville façonnée par l’eau et les clochers",
    "lead": "Pamiers associe un centre médiéval ceint de canaux, une cathédrale de brique et l’héritage musical de Gabriel Fauré.",
    "support": "La carte mène à la cathédrale Saint-Antonin, à Notre-Dame-du-Camp et aux canaux du centre ancien.",
    "cta": "Explorer Pamiers sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les canaux entourent le centre de Pamiers depuis le XIe siècle.",
    "storyTitle": "Canaux, tours de brique et héritage musical",
    "imageAlt": "La cathédrale Saint-Antonin de Pamiers et son clocher caractéristique en brique",
    "story": "Pamiers se trouve au confluent de l’Ariège et du Crieu. Les canaux qui entourent le centre ancien marquent encore le paysage médiéval. Aménagé au XIe siècle, ce réseau alimentait autrefois moulins et ateliers. Pendant des siècles, Pamiers fut un centre religieux et marchand, comme en témoignent la cathédrale Saint-Antonin, l’église romane Notre-Dame-du-Camp et la tour des Cordeliers. Le clocher de brique porte les traits de l’architecture du Midi toulousain et ses abords forment le cœur historique de la ville. Pamiers est la ville natale du compositeur Gabriel Fauré, dont la musique a acquis une renommée internationale. L’ancien couvent des Carmélites accueille aujourd’hui la création contemporaine. La ville associe patrimoine hydraulique, édifices religieux et culture dans l’Ariège.",
    "back": "Retour à Occitanie"
  },
  "it": {
    "locale": "it_IT",
    "region": "Occitanie",
    "country": "Francia",
    "title": "Pamiers – canali medievali, cattedrale in mattoni e Gabriel Fauré | Europe Explorer",
    "description": "Scopri Pamiers nell’Ariège: i canali medievali, la cattedrale di Saint-Antonin e la città natale di Gabriel Fauré.",
    "kicker": "Una città tra canali e campanili",
    "lead": "Pamiers unisce un centro medievale circondato da canali, una cattedrale in mattoni e l’eredità musicale di Gabriel Fauré.",
    "support": "La mappa conduce alla cattedrale di Saint-Antonin, a Notre-Dame-du-Camp e ai canali del centro storico.",
    "cta": "Esplora Pamiers sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "I canali circondano il centro di Pamiers fin dall’XI secolo.",
    "storyTitle": "Canali, torri in mattoni e memoria musicale",
    "imageAlt": "La cattedrale di Saint-Antonin a Pamiers con il caratteristico campanile in mattoni",
    "story": "Pamiers sorge alla confluenza dei fiumi Ariège e Crieu. I canali che circondano il centro storico caratterizzano ancora la città medievale. Realizzata nell’XI secolo, questa rete d’acqua alimentava un tempo mulini e laboratori. Per secoli Pamiers fu un centro religioso e commerciale, come ricordano la cattedrale di Saint-Antonin, la chiesa romanica di Notre-Dame-du-Camp e la torre dei Cordeliers. Il campanile in mattoni mostra i tratti dell’architettura della Francia meridionale e l’area circostante è il cuore storico cittadino. Pamiers è la città natale del compositore Gabriel Fauré, la cui musica raggiunse fama internazionale. L’antico convento delle Carmelitane ospita oggi arte contemporanea. La città unisce canali storici, monumenti religiosi e cultura nell’Ariège.",
    "back": "Torna a Occitanie"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Occitanie",
    "country": "Frankrijk",
    "title": "Pamiers – middeleeuwse kanalen, bakstenen kathedraal en Gabriel Fauré | Europe Explorer",
    "description": "Ontdek Pamiers in Ariège: middeleeuwse kanalen, de kathedraal Saint-Antonin en de geboorteplaats van Gabriel Fauré.",
    "kicker": "Een stad van kanalen en klokkentorens",
    "lead": "Pamiers combineert een middeleeuws centrum tussen kanalen, een bakstenen kathedraal en het muzikale erfgoed van Gabriel Fauré.",
    "support": "De kaart leidt naar de kathedraal Saint-Antonin, Notre-Dame-du-Camp en de kanalen van de oude stad.",
    "cta": "Ontdek Pamiers op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "De kanalen omringen het centrum van Pamiers al sinds de elfde eeuw.",
    "storyTitle": "Kanalen, bakstenen torens en muzikaal erfgoed",
    "imageAlt": "De kathedraal Saint-Antonin in Pamiers met haar kenmerkende bakstenen klokkentoren",
    "story": "Pamiers ligt waar de rivieren Ariège en Crieu samenvloeien. De kanalen rond het historische centrum bepalen nog altijd het beeld van de middeleeuwse stad. Dit waterstelsel werd in de elfde eeuw aangelegd en dreef vroeger molens en werkplaatsen aan. Eeuwenlang was Pamiers een religieus en handelscentrum, zoals blijkt uit de kathedraal Saint-Antonin, de romaanse kerk Notre-Dame-du-Camp en de toren van de Cordeliers. De bakstenen klokkentoren toont de bouwstijl van Zuid-Frankrijk; de omgeving vormt het historische hart van de stad. Pamiers is de geboorteplaats van componist Gabriel Fauré, wiens muziek internationale bekendheid kreeg. Het voormalige karmelietenklooster biedt nu ruimte aan hedendaagse kunst. Zo verbindt Pamiers waterwerken, monumenten en cultuur in Ariège.",
    "back": "Terug naar Occitanie"
  }
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const style="\n@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');\n:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}\n@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}\n@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n"

export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const cityName='Pamiers';const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'image':PHOTO.src,'containedInPlace':{'@type':'AdministrativeArea','name':t.region+', '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':t.region,'addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}]};const breadcrumb='<div class="crumb"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> › <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> › '+esc(cityName)+'</div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} ↗</a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="license">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story"><article><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section><section>${discovery}</section></main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${REGION_PATH}">${esc(t.back)}</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
