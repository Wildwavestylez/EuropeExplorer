import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'
const SITE='https://europe-explorer.org', SLUG='/places/germany/sangerhausen', DESTINATION_ID='de-sangerhausen'
const CENTER={lat:'51.4728',lon:'11.2957',zoom:'16'}, SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Europa-Rosarium%20Sangerhausen%202019-06-05%206346.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Europa-Rosarium_Sangerhausen_2019-06-05_6346.jpg","author":"Salicyna","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"}
const COUNTRY={"cs":"Německo","de":"Deutschland","en":"Germany","es":"Alemania","fr":"Allemagne","it":"Germania","nl":"Duitsland"}
const LANGS={
  "cs": {
    "locale": "cs_CZ",
    "title": "Sangerhausen – město růží, románského kostela a hornické historie | Europe Explorer",
    "description": "Objevte Sangerhausen v jižním Harzu: Europa-Rosarium s tisíci růžemi, románský kostel sv. Ulricha a příběh města spojeného s mědí a hornictvím.",
    "kicker": "Město růží a hornické paměti na jižním okraji Harzu",
    "lead": "Sangerhausen spojuje historické městské jádro, světoznámou růžovou zahradu Europa-Rosarium a dědictví mansfeldského hornictví. Je to město, kde se přírodní krása potkává s dlouhými vrstvami historie.",
    "support": "Na mapě Europe Exploreru prozkoumejte historické centrum Sangerhausenu, jeho památky i místa spojená s růžovou a hornickou tradicí.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Mezi růžemi, románskými kameny a měděnými doly",
    "story": "Sangerhausen leží mezi východním Harzem a krajinou Golden Aue. Jeho počátky sahají k franckému osídlení v 6. století; roku 991 se v listině císaře Oty III. objevuje název „villa sangirhus“ a městská práva získalo roku 1194. Středověký význam připomíná románský kostel sv. Ulricha, bazilika budovaná v letech 1116–1123. Po staletí utvářelo zdejší život také mansfeldské hornictví, zejména těžba mědi. Její historii přibližuje ErlebnisZentrum Bergbau Röhrigschacht Wettelrode, které návštěvníky zavádí do podzemního světa horníků. Sangerhausen proslavila i jiná tradice: Europa-Rosarium, založené roku 1903, uchovává tisíce růžových odrůd a připomíná dlouhou historii jejich šlechtění. Město tak propojuje románskou architekturu, průmyslovou paměť a zahradu, která se stala jeho světově známým symbolem.",
    "factLabel": "Věděli jste?",
    "fact": "Europa-Rosarium bylo otevřeno v roce 1903 a dnes uchovává více než 8 700 druhů a odrůd růží.",
    "imageAlt": "Barevná růžová výsadba v Europa-Rosarium Sangerhausen",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Sangerhausen – Rosenstadt, romanische Ulrichkirche und Bergbaugeschichte | Europe Explorer",
    "description": "Entdecke Sangerhausen am Südharz: das Europa-Rosarium mit tausenden Rosen, die romanische Ulrichkirche und die Geschichte des Mansfelder Kupferbergbaus.",
    "kicker": "Rosenstadt und Bergbauerbe am südlichen Harzrand",
    "lead": "Sangerhausen verbindet eine historische Altstadt, das berühmte Europa-Rosarium und das Erbe des Mansfelder Bergbaus. Hier treffen Natur, Architektur und lange regionale Geschichte aufeinander.",
    "support": "Erkunde auf der Europe-Explorer-Karte die Altstadt von Sangerhausen, ihre Sehenswürdigkeiten und Orte der Rosen- und Bergbautradition.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Zwischen Rosen, romanischen Mauern und Kupferbergbau",
    "story": "Sangerhausen liegt zwischen dem östlichen Harz und der Landschaft der Goldenen Aue. Seine Geschichte reicht bis zu einer fränkischen Siedlung im 6. Jahrhundert zurück: 991 erwähnt eine Urkunde Ottos III. „villa sangirhus“, 1194 erhielt der Ort Stadtrecht. An die mittelalterliche Bedeutung erinnert die romanische Ulrichkirche, eine Basilika aus den Jahren 1116 bis 1123. Über Jahrhunderte prägte auch der Mansfelder Bergbau, vor allem die Kupfergewinnung, die Region. Das ErlebnisZentrum Bergbau Röhrigschacht Wettelrode führt heute in die frühere Arbeitswelt unter Tage. Ein ganz anderes Wahrzeichen ist das 1903 gegründete Europa-Rosarium. Seine lebendige Sammlung bewahrt tausende Rosenarten und -sorten sowie die Geschichte ihrer Züchtung. Sangerhausen verbindet damit romanische Architektur, industrielle Erinnerung und einen Rosengarten, der die Stadt weit über die Region hinaus bekannt gemacht hat.",
    "factLabel": "Schon gewusst?",
    "fact": "Das Europa-Rosarium wurde 1903 eröffnet und bewahrt heute mehr als 8.700 Rosenarten und -sorten.",
    "imageAlt": "Blühende Rosenbeete im Europa-Rosarium Sangerhausen",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Sangerhausen – rose gardens, Romanesque church and mining heritage | Europe Explorer",
    "description": "Explore Sangerhausen on the southern Harz edge: the Europa-Rosarium rose garden, Romanesque St Ulrich’s Church and the legacy of Mansfeld copper mining.",
    "kicker": "A rose town with mining memories on the southern edge of the Harz",
    "lead": "Sangerhausen brings together a historic town centre, the celebrated Europa-Rosarium rose garden and the heritage of the Mansfeld mining region. Nature and centuries of local history meet here.",
    "support": "Explore Sangerhausen’s historic centre, landmarks and places shaped by its rose-growing and mining traditions on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "Among roses, Romanesque stone and copper mines",
    "story": "Sangerhausen lies between the eastern Harz Mountains and the Golden Aue landscape. Its origins reach back to a Frankish settlement in the 6th century: an imperial charter mentions “villa sangirhus” in 991, and the town received civic rights in 1194. The Romanesque St Ulrich’s Church, a basilica built between 1116 and 1123, recalls its medieval importance. For centuries, mining in the Mansfeld region—especially copper extraction—also shaped local life. The ErlebnisZentrum Bergbau Röhrigschacht Wettelrode now introduces visitors to the miners’ underground world. Sangerhausen is equally known for a very different heritage: the Europa-Rosarium, founded in 1903, preserves thousands of rose varieties and the history of their cultivation. The town brings together Romanesque architecture, industrial memory and a celebrated garden that has made its name known far beyond the region.",
    "factLabel": "Did you know?",
    "fact": "The Europa-Rosarium opened in 1903 and today preserves more than 8,700 rose varieties and species.",
    "imageAlt": "Colourful rose beds at the Europa-Rosarium in Sangerhausen",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Sangerhausen – ciudad de las rosas, iglesia románica y legado minero | Europe Explorer",
    "description": "Descubre Sangerhausen, al sur del Harz: el jardín Europa-Rosarium, la iglesia románica de San Ulrico y la historia minera del cobre de Mansfeld.",
    "kicker": "Ciudad de rosas y memoria minera al sur del Harz",
    "lead": "Sangerhausen reúne un centro histórico, el célebre jardín Europa-Rosarium y el legado de la minería de Mansfeld. Aquí se encuentran la naturaleza y una larga historia regional.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, los monumentos y los lugares ligados a las rosas y a la tradición minera de Sangerhausen.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Entre rosas, piedra románica y minas de cobre",
    "story": "Sangerhausen se encuentra entre el Harz oriental y el paisaje de Golden Aue. Sus orígenes se remontan a un asentamiento franco del siglo VI: un documento imperial menciona «villa sangirhus» en 991 y la localidad obtuvo derechos de ciudad en 1194. La iglesia románica de San Ulrico, una basílica construida entre 1116 y 1123, recuerda su importancia medieval. Durante siglos, la minería de Mansfeld, especialmente la extracción de cobre, también marcó la vida local. El centro ErlebnisZentrum Bergbau Röhrigschacht Wettelrode permite conocer hoy el mundo subterráneo de los mineros. Sangerhausen destaca además por una tradición muy distinta: Europa-Rosarium, fundado en 1903, conserva miles de variedades de rosas y la historia de su cultivo. La ciudad reúne así arquitectura románica, memoria industrial y un jardín célebre que ha llevado su nombre mucho más allá de la región.",
    "factLabel": "¿Sabías que…?",
    "fact": "Europa-Rosarium abrió en 1903 y hoy conserva más de 8.700 especies y variedades de rosas.",
    "imageAlt": "Parterres de rosas en flor en Europa-Rosarium Sangerhausen",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Sangerhausen – ville des roses, église romane et mémoire minière | Europe Explorer",
    "description": "Découvrez Sangerhausen, au sud du Harz : l’Europa-Rosarium, l’église romane Saint-Ulrich et l’histoire de l’extraction du cuivre dans le Mansfeld.",
    "kicker": "Ville des roses et héritage minier au sud du Harz",
    "lead": "Sangerhausen associe un centre historique, le célèbre jardin Europa-Rosarium et l’héritage minier du Mansfeld. Nature et longue histoire régionale s’y rencontrent.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, les monuments et les lieux liés aux roses et à la tradition minière de Sangerhausen.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Entre roses, pierre romane et mines de cuivre",
    "story": "Sangerhausen se situe entre le Harz oriental et le paysage de la Golden Aue. Ses origines remontent à un établissement franc du VIe siècle : une charte impériale mentionne « villa sangirhus » en 991 et la localité obtient ses droits urbains en 1194. L’église romane Saint-Ulrich, basilique construite entre 1116 et 1123, rappelle son importance médiévale. Pendant des siècles, l’exploitation minière du Mansfeld, notamment celle du cuivre, a également façonné la région. L’ErlebnisZentrum Bergbau Röhrigschacht Wettelrode fait aujourd’hui découvrir le monde souterrain des mineurs. Sangerhausen est aussi célèbre pour une tradition bien différente : l’Europa-Rosarium, fondé en 1903, conserve des milliers de variétés de roses et l’histoire de leur culture. La ville associe ainsi architecture romane, mémoire industrielle et jardin renommé qui a fait connaître son nom bien au-delà de la région.",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’Europa-Rosarium a ouvert en 1903 et conserve aujourd’hui plus de 8 700 espèces et variétés de roses.",
    "imageAlt": "Parterres de roses en fleurs à l’Europa-Rosarium de Sangerhausen",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Sangerhausen – città delle rose, chiesa romanica e storia mineraria | Europe Explorer",
    "description": "Scopri Sangerhausen, a sud dell’Harz: il giardino Europa-Rosarium, la chiesa romanica di Sant’Ulrico e la storia delle miniere di rame del Mansfeld.",
    "kicker": "Città delle rose e memoria mineraria ai piedi meridionali dell’Harz",
    "lead": "Sangerhausen unisce un centro storico, il celebre giardino Europa-Rosarium e l’eredità mineraria del Mansfeld. Qui natura e lunga storia regionale si incontrano.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico, i monumenti e i luoghi legati alle rose e alla tradizione mineraria di Sangerhausen.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Tra rose, pietra romanica e miniere di rame",
    "story": "Sangerhausen si trova tra l’Harz orientale e il paesaggio della Golden Aue. Le sue origini risalgono a un insediamento franco del VI secolo: un documento imperiale cita «villa sangirhus» nel 991 e nel 1194 il centro ottenne i diritti di città. La chiesa di Sant’Ulrico, basilica romanica costruita tra il 1116 e il 1123, ricorda il ruolo medievale della città. Per secoli anche l’attività mineraria del Mansfeld, soprattutto l’estrazione del rame, ha segnato la regione. Oggi l’ErlebnisZentrum Bergbau Röhrigschacht Wettelrode racconta il mondo sotterraneo dei minatori. Sangerhausen è famosa anche per una tradizione diversa: l’Europa-Rosarium, fondato nel 1903, conserva migliaia di varietà di rose e la storia della loro coltivazione. La città unisce così architettura romanica, memoria industriale e un giardino celebre ben oltre i confini regionali.",
    "factLabel": "Lo sapevi?",
    "fact": "L’Europa-Rosarium è stato inaugurato nel 1903 e oggi conserva oltre 8.700 specie e varietà di rose.",
    "imageAlt": "Aiule di rose in fiore all’Europa-Rosarium di Sangerhausen",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Sangerhausen – rozenstad, romaanse Ulrichkerk en mijnbouwgeschiedenis | Europe Explorer",
    "description": "Ontdek Sangerhausen aan de zuidrand van de Harz: het Europa-Rosarium, de romaanse Ulrichkerk en het erfgoed van de kopermijnbouw in Mansfeld.",
    "kicker": "Rozenstad en mijnbouwverleden aan de zuidelijke rand van de Harz",
    "lead": "Sangerhausen combineert een historische binnenstad, de beroemde rozentuin Europa-Rosarium en het erfgoed van de mijnstreek Mansfeld. Natuur en een lange regionale geschiedenis komen hier samen.",
    "support": "Verken op de Europe Explorer-kaart de historische binnenstad, bezienswaardigheden en plekken die verbonden zijn met rozen en mijnbouw in Sangerhausen.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Tussen rozen, romaanse stenen en kopermijnen",
    "story": "Sangerhausen ligt tussen het oostelijke Harzgebergte en het landschap van de Golden Aue. De oorsprong gaat terug tot een Frankische nederzetting in de 6e eeuw: een keizerlijke oorkonde noemt in 991 „villa sangirhus” en in 1194 kreeg de plaats stadsrechten. De romaanse Ulrichkerk, een basiliek uit 1116–1123, herinnert aan het middeleeuwse belang. Eeuwenlang bepaalde ook de mijnbouw in Mansfeld, vooral de winning van koper, het regionale leven. Het ErlebnisZentrum Bergbau Röhrigschacht Wettelrode laat bezoekers nu kennismaken met de ondergrondse wereld van mijnwerkers. Sangerhausen staat ook bekend om een heel andere traditie: het in 1903 gestichte Europa-Rosarium bewaart duizenden rozensoorten en -variëteiten en de geschiedenis van hun teelt. Zo verbindt de stad romaanse architectuur, industrieel erfgoed en een beroemde rozentuin die haar naam ver buiten de regio bekend maakte.",
    "factLabel": "Wist je dat?",
    "fact": "Het Europa-Rosarium opende in 1903 en bewaart tegenwoordig meer dan 8.700 soorten en variëteiten rozen.",
    "imageAlt": "Bloeiende rozenperken in het Europa-Rosarium Sangerhausen",
    "back": "Terug naar Europe Explorer"
  }
}
function esc(v=''){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'DE',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){
const lang=SUPPORTED.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():null
if(!lang)return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Sangerhausen',containedInPlace:{'@type':'AdministrativeArea',name:'Landkreis Wittenberg, Saxony-Anhalt, Germany'},description:t.description,url:canonical},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/germany'},{'@type':'ListItem',position:2,name:'Sangerhausen',item:canonical}]}]
const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✦</span><span>EUROPE<span class="brand-light">EXPLORER</span></span></a><nav class="languages" aria-label="Language selection">${languageLinks}</nav></header><main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/germany">${esc(COUNTRY[lang])}</a><span aria-hidden="true">/</span><span aria-current="page">Sangerhausen</span></nav><div class="hero-grid"><div class="copy"><p class="kicker">${esc(t.kicker)}</p><h1>Sangerhausen</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${esc(t.imageAlt)}" width="2144" height="2864" fetchpriority="high"><figcaption class="photo-credit">© Salicyna · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section><section class="story"><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><aside class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</aside></section>${discovery}</main><footer class="foot"><span>Europe Explorer · ${esc(COUNTRY[lang])}</span><a href="/">${esc(t.back)}</a></footer></div></body></html>`
return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300'}})
}
