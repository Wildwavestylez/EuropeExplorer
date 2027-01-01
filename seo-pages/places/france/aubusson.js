import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG="/places/france/aubusson"
const DESTINATION_ID="fr-aubusson"
const CENTER={"lat":"45.95540","lon":"2.16750","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Aubusson_confluent_Beauze-Creuse.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Aubusson_confluent_Beauze-Creuse.jpg","author":"Père Igor","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":3190,"height":2393}
const REGION_PATH="/places/france/nouvelle-aquitaine"
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Aubusson","Aubusson, France","Aubusson, Creuse","Aubusson, Nouvelle-Aquitaine"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Nová Akvitánie",
    "country": "Francie",
    "title": "Aubusson – město tapiserií a živého řemesla | Europe Explorer",
    "description": "Objevte Aubusson, město proslulé tapiseriemi UNESCO, historickými uličkami a soutokem řek Creuse a Beauze.",
    "kicker": "Šest století tkaného umění v údolí Creuse",
    "lead": "Aubusson je domovem tapiserií, jejichž řemeslná tradice se tu udržela po šest století a stále se proměňuje v rukou současných tvůrců.",
    "support": "Mapa vás zavede do historického centra Aubussonu; okolní místa můžete objevovat podle skutečné geografické blízkosti.",
    "cta": "Prozkoumat Aubusson na mapě",
    "storyTitle": "Řemeslo, které se stále vyvíjí",
    "factLabel": "Věděli jste?",
    "fact": "Tapiserie z Aubussonu byly roku 2009 zapsány na seznam nehmotného kulturního dědictví UNESCO.",
    "imageAlt": "Soutok řek Creuse a Beauze v Aubussonu, Francie",
    "back": "Zpět do Nové Akvitánie",
    "story": "Aubusson si vybudovalo jméno díky řemeslu, které se tu předává po generace: místní tapiserie vznikají v nepřerušené tradici trvající přibližně šest století. Nejde jen o historické vzory uložené v muzeích. Tkalci a další řemeslníci stále pracují v dílnách a propojují tradiční techniky se současným výtvarným uměním. Roku 2009 bylo toto specifické know-how zapsáno na seznam nehmotného kulturního dědictví UNESCO. Město však stojí za pozornost i mimo tkalcovské stavy. V jeho údolí se setkávají řeky Creuse a Beauze, nad střechami se zvedá věž s hodinami a v uličkách se zachovaly domy s věžičkami, pozůstatky hradu i most a châtelet de la Terrade. Žulové domy a terasovité zahrady doplňují obraz města, v němž se živé umělecké řemeslo přirozeně pojí s historií kraje Creuse."
  },
  "de": {
    "locale": "de_DE",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankreich",
    "title": "Aubusson – die Stadt der Tapisserie und lebendigen Handwerkskunst | Europe Explorer",
    "description": "Entdecken Sie Aubusson mit seiner UNESCO-anerkannten Tapisserie, historischen Gassen und dem Zusammenfluss von Creuse und Beauze.",
    "kicker": "Sechs Jahrhunderte gewebte Kunst im Tal der Creuse",
    "lead": "Aubusson ist die Heimat einer Tapisserie-Tradition, die seit sechs Jahrhunderten besteht und von heutigen Kunsthandwerkern weiterentwickelt wird.",
    "support": "Die Karte führt ins historische Zentrum von Aubusson; weitere Orte lassen sich nach ihrer tatsächlichen geografischen Nähe entdecken.",
    "cta": "Aubusson auf der Karte entdecken",
    "storyTitle": "Ein Handwerk, das sich weiterentwickelt",
    "factLabel": "Schon gewusst?",
    "fact": "Die Tapisserie von Aubusson wurde 2009 in die UNESCO-Liste des immateriellen Kulturerbes aufgenommen.",
    "imageAlt": "Zusammenfluss von Creuse und Beauze in Aubusson, Frankreich",
    "back": "Zurück nach Nouvelle-Aquitaine",
    "story": "Aubusson verdankt seinen Namen einer Handwerkskunst, die hier seit Generationen weitergegeben wird: Die örtliche Tapisserie gehört zu einer ununterbrochenen Tradition von rund sechs Jahrhunderten. Dabei geht es nicht nur um historische Muster in Museumssammlungen. Weberinnen, Weber und weitere Kunsthandwerker arbeiten weiterhin in Werkstätten und verbinden überlieferte Techniken mit zeitgenössischer Gestaltung. 2009 wurde dieses besondere Wissen in die UNESCO-Liste des immateriellen Kulturerbes aufgenommen. Doch Aubusson ist mehr als seine Webstühle. Im Tal treffen Creuse und Beauze zusammen; über den Dächern erhebt sich der Uhrturm, während sich in den Gassen Häuser mit Türmchen, Reste der Burg sowie die Brücke und das Châtelet de la Terrade erhalten haben."
  },
  "en": {
    "locale": "en_GB",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Aubusson – a town woven from six centuries of tapestry | Europe Explorer",
    "description": "Discover Aubusson, known for its UNESCO-recognised tapestry craft, historic lanes and the meeting of the Creuse and Beauze rivers.",
    "kicker": "Six centuries of woven art in the Creuse valley",
    "lead": "Aubusson is home to a tapestry tradition maintained for six centuries and still renewed by makers working today.",
    "support": "The map opens in Aubusson’s historic centre, with nearby places selected by their real geographic proximity.",
    "cta": "Explore Aubusson on the map",
    "storyTitle": "A craft that continues to evolve",
    "factLabel": "Did you know?",
    "fact": "Aubusson tapestry was inscribed on UNESCO’s Intangible Cultural Heritage list in 2009.",
    "imageAlt": "The Creuse and Beauze rivers meet in Aubusson, France",
    "back": "Back to Nouvelle-Aquitaine",
    "story": "Aubusson is known for a craft passed down through generations: its tapestries belong to an unbroken tradition of roughly six centuries. This is not simply a legacy preserved behind museum glass. Weavers and other specialists still work in local workshops, bringing inherited techniques into conversation with contemporary art. In 2009, the distinctive skills and practices of Aubusson tapestry were inscribed on UNESCO’s Representative List of the Intangible Cultural Heritage of Humanity. Yet the town has a character beyond its looms. The Creuse and Beauze meet below the old centre; the Clock Tower rises above the rooftops, while narrow streets reveal turreted houses, castle remains, and the bridge and gatehouse of La Terrade."
  },
  "es": {
    "locale": "es_ES",
    "region": "Nueva Aquitania",
    "country": "Francia",
    "title": "Aubusson – una ciudad tejida por seis siglos de tapices | Europe Explorer",
    "description": "Descubre Aubusson, célebre por su tapicería reconocida por la UNESCO, sus calles históricas y la confluencia de los ríos Creuse y Beauze.",
    "kicker": "Seis siglos de arte tejido en el valle del Creuse",
    "lead": "Aubusson es la cuna de una tradición de tapices que se ha mantenido durante seis siglos y que hoy sigue renovándose.",
    "support": "El mapa se abre en el centro histórico de Aubusson y permite descubrir otros lugares según su proximidad geográfica real.",
    "cta": "Explorar Aubusson en el mapa",
    "storyTitle": "Un oficio que sigue evolucionando",
    "factLabel": "¿Sabías que…?",
    "fact": "La tapicería de Aubusson fue inscrita en la lista del Patrimonio Cultural Inmaterial de la UNESCO en 2009.",
    "imageAlt": "Confluencia de los ríos Creuse y Beauze en Aubusson, Francia",
    "back": "Volver a Nueva Aquitania",
    "story": "Aubusson debe su fama a un oficio transmitido de generación en generación: sus tapices forman parte de una tradición ininterrumpida de unos seis siglos. No se trata únicamente de motivos antiguos conservados en museos. Los tejedores y otros artesanos siguen trabajando en talleres locales y ponen las técnicas heredadas en diálogo con la creación contemporánea. En 2009, los conocimientos y prácticas propios de la tapicería de Aubusson fueron inscritos en la Lista Representativa del Patrimonio Cultural Inmaterial de la UNESCO. Pero la ciudad ofrece mucho más que sus telares. En el valle confluyen los ríos Creuse y Beauze; sobre los tejados se alza la Torre del Reloj y las calles conservan casas con torreones, restos del castillo y el puente y el châtelet de la Terrade."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Aubusson – six siècles de tapisserie et de savoir-faire vivant | Europe Explorer",
    "description": "Découvrez Aubusson, sa tapisserie reconnue par l’UNESCO, ses ruelles anciennes et la rencontre de la Creuse et de la Beauze.",
    "kicker": "Six siècles d’art tissé dans la vallée de la Creuse",
    "lead": "Aubusson est le berceau d’une tradition de tapisserie entretenue depuis six siècles et toujours renouvelée par les artisans d’aujourd’hui.",
    "support": "La carte s’ouvre sur le centre historique d’Aubusson et permet de découvrir les lieux voisins selon leur proximité géographique réelle.",
    "cta": "Explorer Aubusson sur la carte",
    "storyTitle": "Un métier qui continue d’évoluer",
    "factLabel": "Le saviez-vous ?",
    "fact": "La tapisserie d’Aubusson a été inscrite sur la liste du patrimoine culturel immatériel de l’UNESCO en 2009.",
    "imageAlt": "Confluence de la Creuse et de la Beauze à Aubusson, France",
    "back": "Retour en Nouvelle-Aquitaine",
    "story": "Aubusson doit sa renommée à un métier transmis de génération en génération : sa tapisserie s’inscrit dans une tradition ininterrompue d’environ six siècles. Il ne s’agit pas seulement de motifs anciens conservés dans les musées. Les lissiers et les artisans continuent de travailler dans les ateliers du territoire, où les techniques héritées rencontrent la création contemporaine. En 2009, les savoir-faire propres à la tapisserie d’Aubusson ont été inscrits sur la Liste représentative du patrimoine culturel immatériel de l’UNESCO. La ville possède toutefois une identité qui dépasse ses métiers à tisser. Les ateliers demeurent ainsi une part vivante de l’identité quotidienne de la ville, et la création contemporaine prolonge ce patrimoine sans rompre avec ses gestes anciens."
  },
  "it": {
    "locale": "it_IT",
    "region": "Nuova Aquitania",
    "country": "Francia",
    "title": "Aubusson – sei secoli di arazzi e artigianato vivo | Europe Explorer",
    "description": "Scopri Aubusson, famosa per gli arazzi riconosciuti dall’UNESCO, i vicoli storici e la confluenza dei fiumi Creuse e Beauze.",
    "kicker": "Sei secoli di arte tessile nella valle della Creuse",
    "lead": "Aubusson è la patria di una tradizione di arazzi che dura da sei secoli e continua a rinnovarsi grazie agli artigiani contemporanei.",
    "support": "La mappa si apre nel centro storico di Aubusson e permette di esplorare i luoghi vicini in base alla loro reale prossimità geografica.",
    "cta": "Esplora Aubusson sulla mappa",
    "storyTitle": "Un mestiere in continua evoluzione",
    "factLabel": "Lo sapevi?",
    "fact": "Gli arazzi di Aubusson sono stati iscritti nella lista del patrimonio culturale immateriale dell’UNESCO nel 2009.",
    "imageAlt": "Confluenza dei fiumi Creuse e Beauze ad Aubusson, Francia",
    "back": "Torna in Nuova Aquitania",
    "story": "Aubusson deve la propria fama a un mestiere tramandato di generazione in generazione: i suoi arazzi appartengono a una tradizione ininterrotta di circa sei secoli. Non si tratta soltanto di motivi antichi custoditi nei musei. Tessitori e altri artigiani continuano a lavorare nelle botteghe locali, mettendo in dialogo le tecniche ereditate con la creazione contemporanea. Nel 2009 le competenze e le pratiche della tappezzeria di Aubusson sono state iscritte nella Lista rappresentativa del patrimonio culturale immateriale dell’UNESCO. La città, però, ha un’identità che va oltre i telai. Nella valle si incontrano i fiumi Creuse e Beauze; sopra i tetti si innalza la Torre dell’Orologio e i vicoli conservano case con torrette, resti del castello e il ponte e il châtelet de la Terrade."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankrijk",
    "title": "Aubusson – zes eeuwen tapijtkunst en levend vakmanschap | Europe Explorer",
    "description": "Ontdek Aubusson, bekend om zijn door UNESCO erkende tapijtkunst, historische straatjes en de samenvloeiing van de Creuse en Beauze.",
    "kicker": "Zes eeuwen geweven kunst in het dal van de Creuse",
    "lead": "Aubusson is de thuisbasis van een tapijttraditie die al zes eeuwen bestaat en door hedendaagse makers steeds opnieuw wordt vormgegeven.",
    "support": "De kaart opent in het historische centrum van Aubusson; nabijgelegen plaatsen worden geselecteerd op hun werkelijke geografische afstand.",
    "cta": "Ontdek Aubusson op de kaart",
    "storyTitle": "Een ambacht dat blijft vernieuwen",
    "factLabel": "Wist je dat?",
    "fact": "De tapijtkunst van Aubusson werd in 2009 opgenomen op de UNESCO-lijst van immaterieel cultureel erfgoed.",
    "imageAlt": "De Creuse en de Beauze komen samen in Aubusson, Frankrijk",
    "back": "Terug naar Nouvelle-Aquitaine",
    "story": "Aubusson dankt zijn bekendheid aan een ambacht dat van generatie op generatie wordt doorgegeven: de wandtapijten behoren tot een ononderbroken traditie van ongeveer zes eeuwen. Het gaat niet alleen om historische patronen die in musea worden bewaard. Wevers en andere vakmensen werken nog altijd in plaatselijke ateliers en verbinden oude technieken met hedendaagse kunst. In 2009 werden de bijzondere kennis en praktijken van de tapijtkunst van Aubusson opgenomen op de UNESCO-lijst van immaterieel cultureel erfgoed. Maar de stad heeft meer te bieden dan haar weefgetouwen. De ateliers blijven een levend onderdeel van het stadsleven en geven hun kennis door aan nieuwe generaties makers."
  }
}

const style="\n@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');\n:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}\n@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}\n@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n"

export async function onRequestGet({params}){
  const lang=SUPPORTED.includes(params.lang)?params.lang:'en'
  const t=T[lang]
  const cityName=t.title.split(' – ')[0]
  const canonical=SITE+'/'+lang+SLUG
  const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('')
  const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('')
  const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'image':PHOTO.src,'containedInPlace':{'@type':'AdministrativeArea','name':t.region+', '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':t.region,'addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}]}
  const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">'+esc(cityName)+'</span></div></div>'
  const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
  const html=`<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${esc(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head>
<body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><div class="hero-action"><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>
<section class="explore">${discovery}</section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`
  return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}

export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
