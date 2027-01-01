import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG="/places/france/merignac"
const DESTINATION_ID="fr-merignac"
const CENTER={"lat":"44.84220","lon":"-0.64665","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Ch%C3%A2teau_Bourran_sous_la_pluie_Merignac_33.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Bourran_sous_la_pluie_Merignac_33.jpg","author":"Mspecht","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/","width":2456,"height":1632}
const REGION_PATH="/places/france/nouvelle-aquitaine"
const COUNTRY_PATH="/places/france"
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Mérignac","Merignac","Mérignac, France","Mérignac, Gironde","Mérignac, Nouvelle-Aquitaine"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Nová Akvitánie",
    "country": "Francie",
    "title": "Mérignac – zámek Bourran a zelené dědictví u Bordeaux | Europe Explorer",
    "description": "Objevte Mérignac: město na okraji Bordeaux s historickým zámkem Bourran, rozlehlým parkem a starým kostelem Saint-Vincent.",
    "kicker": "Město mezi vinicemi a metropolí",
    "lead": "Mérignac spojuje někdejší vinařskou krajinu s dnešní metropolitní oblastí Bordeaux; jeho příběh připomínají zámek Bourran a zelené parky.",
    "support": "Mapa se otevře na Place Charles-de-Gaulle v centru Mérignacu; odtud můžete prozkoumat městské čtvrti i okolní památky.",
    "cta": "Prozkoumat Mérignac na mapě",
    "storyTitle": "Bourran – venkovské panství, které se stalo městským parkem",
    "factLabel": "Věděli jste?",
    "fact": "Zámek Bourran vznikal od roku 1869 a jeho park dnes zabírá přibližně 18 hektarů.",
    "imageAlt": "Zámek Bourran v Mérignacu, historická budova uprostřed parku",
    "back": "Zpět do Nové Akvitánie",
    "story": "Mérignac má kořeny v době, kdy okolí dnešního Bordeaux tvořily venkovské usedlosti a vinice. Místní název se vyvinul z gallořímského Matriniacum; ve středověkých pramenech se objevují podoby Mairinac a Mayrinac. Po staletí zdejší krajinu určovalo zemědělství a vinařství, zatímco život obce se soustředil kolem farního sídla Saint-Vincent. Nedaleko stojí Vieille-Église, starý kostel spojovaný s 12. stoletím. Výraznou stopu zanechal také statek Bourran, původně vinařské panství, které v 18. století rozšířil François-Armand de Saige. Současný zámek vznikal od roku 1869 podle plánů architektů Julese a Paula Lafargueových; krajinář Louis-Lucy Le Breton upravil okolní park s jezírkem a romantickými stavbami."
  },
  "de": {
    "locale": "de_DE",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankreich",
    "title": "Mérignac – Château Bourran und grünes Erbe bei Bordeaux | Europe Explorer",
    "description": "Entdecken Sie Mérignac am Rand von Bordeaux mit dem historischen Château Bourran, seinem großen Park und der alten Kirche Saint-Vincent.",
    "kicker": "Zwischen Weinbergen und Metropole",
    "lead": "Mérignac verbindet eine frühere Weinbaulandschaft mit dem heutigen Ballungsraum Bordeaux; Château Bourran und grüne Parks erzählen davon.",
    "support": "Die Karte öffnet sich an der Place Charles-de-Gaulle im Zentrum von Mérignac; von hier lassen sich Viertel und historische Orte erkunden.",
    "cta": "Mérignac auf der Karte entdecken",
    "storyTitle": "Bourran – vom Landgut zum Stadtpark",
    "factLabel": "Schon gewusst?",
    "fact": "Das Château Bourran entstand ab 1869; sein Park umfasst heute rund 18 Hektar.",
    "imageAlt": "Château Bourran in Mérignac, historisches Gebäude in einem Park",
    "back": "Zurück nach Nouvelle-Aquitaine",
    "story": "Mérignac hat seine Wurzeln in einer Zeit, als das Umland des heutigen Bordeaux von ländlichen Gütern und Weinbergen geprägt war. Der Ortsname entwickelte sich aus dem gallorömischen Matriniacum; mittelalterliche Quellen kennen auch Formen wie Mairinac und Mayrinac. Über Jahrhunderte bestimmten Landwirtschaft und Weinbau die Landschaft, während sich das Gemeindeleben um die Pfarrei Saint-Vincent gruppierte. In der Nähe steht die Vieille-Église, eine alte Kirche, deren Ursprünge mit dem 12. Jahrhundert verbunden werden. Eine weitere prägende Geschichte erzählt das Gut Bourran, ursprünglich ein Weingut, das François-Armand de Saige im 18. Jahrhundert erweiterte. Der Park Bourran macht diesen Wandel der Landschaft bis heute besonders anschaulich."
  },
  "en": {
    "locale": "en_GB",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Mérignac – Château Bourran and green heritage near Bordeaux | Europe Explorer",
    "description": "Discover Mérignac on the edge of Bordeaux, with the historic Château Bourran, its spacious park and the old Saint-Vincent church.",
    "kicker": "Between vineyards and the metropolis",
    "lead": "Mérignac links a former wine-growing landscape with today’s Bordeaux metropolitan area; Château Bourran and its parks preserve that story.",
    "support": "The map opens at Place Charles-de-Gaulle in central Mérignac, a starting point for exploring the town and its historic landmarks.",
    "cta": "Explore Mérignac on the map",
    "storyTitle": "Bourran – a country estate transformed into a city park",
    "factLabel": "Did you know?",
    "fact": "Château Bourran began construction in 1869, and its park now covers around eighteen hectares.",
    "imageAlt": "Château Bourran in Mérignac, a historic building set within its park",
    "back": "Back to Nouvelle-Aquitaine",
    "story": "Mérignac has roots in a time when the countryside around present-day Bordeaux was shaped by rural estates and vineyards. Its name developed from the Gallo-Roman Matriniacum, while medieval records also used forms such as Mairinac and Mayrinac. For centuries, farming and wine-growing defined the landscape, and community life gathered around the parish of Saint-Vincent. Nearby stands the Vieille-Église, an older church associated with the twelfth century. Another landmark is the Bourran estate, originally a vineyard property expanded in the eighteenth century by François-Armand de Saige. Bourran Park remains one of the clearest places to see how this landscape has changed. In the centre, the pedestrian Place Charles-de-Gaulle remains a lively meeting point."
  },
  "es": {
    "locale": "es_ES",
    "region": "Nueva Aquitania",
    "country": "Francia",
    "title": "Mérignac – el castillo de Bourran y el patrimonio verde junto a Burdeos | Europe Explorer",
    "description": "Descubre Mérignac, junto a Burdeos, con el histórico castillo de Bourran, su amplio parque y la antigua iglesia de Saint-Vincent.",
    "kicker": "Entre viñedos y metrópoli",
    "lead": "Mérignac une un antiguo paisaje vitícola con el área metropolitana actual de Burdeos; el castillo de Bourran y sus parques conservan esa historia.",
    "support": "El mapa se abre en la Place Charles-de-Gaulle, en el centro de Mérignac, desde donde puedes explorar la ciudad y sus lugares históricos.",
    "cta": "Explorar Mérignac en el mapa",
    "storyTitle": "Bourran: de finca rural a parque urbano",
    "factLabel": "¿Sabías que…?",
    "fact": "El castillo de Bourran comenzó a construirse en 1869 y su parque ocupa hoy unas 18 hectáreas.",
    "imageAlt": "Castillo de Bourran en Mérignac, edificio histórico rodeado por un parque",
    "back": "Volver a Nueva Aquitania",
    "story": "Mérignac hunde sus raíces en una época en la que el entorno de la actual Burdeos estaba formado por fincas rurales y viñedos. Su nombre procede del topónimo galorromano Matriniacum; en documentos medievales aparecen también formas como Mairinac y Mayrinac. Durante siglos, la agricultura y la viticultura marcaron el paisaje, mientras la vida comunitaria giraba en torno a la parroquia de Saint-Vincent. Cerca se encuentra la Vieille-Église, una antigua iglesia cuyos orígenes se relacionan con el siglo XII. Otro lugar destacado es la finca de Bourran, inicialmente una propiedad vitícola que François-Armand de Saige amplió en el siglo XVIII. El parque de Bourran permite descubrir cómo aquel paisaje rural se transformó con el crecimiento de la ciudad."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Mérignac – château de Bourran et patrimoine vert près de Bordeaux | Europe Explorer",
    "description": "Découvrez Mérignac, aux portes de Bordeaux, avec le château historique de Bourran, son vaste parc et la vieille église Saint-Vincent.",
    "kicker": "Entre vignobles et métropole",
    "lead": "Mérignac relie un ancien paysage viticole à la métropole bordelaise actuelle ; le château de Bourran et ses parcs en gardent la mémoire.",
    "support": "La carte s’ouvre sur la place Charles-de-Gaulle, au centre de Mérignac, point de départ pour découvrir la ville et ses lieux historiques.",
    "cta": "Explorer Mérignac sur la carte",
    "storyTitle": "Bourran, d’un domaine rural à un parc urbain",
    "factLabel": "Le saviez-vous ?",
    "fact": "La construction du château de Bourran commence en 1869 et son parc couvre aujourd’hui environ 18 hectares.",
    "imageAlt": "Le château de Bourran à Mérignac, édifice historique au cœur de son parc",
    "back": "Retour en Nouvelle-Aquitaine",
    "story": "Mérignac plonge ses racines dans une époque où la campagne autour de Bordeaux était composée de domaines ruraux et de vignobles. Son nom vient du toponyme gallo-romain Matriniacum ; les documents médiévaux emploient aussi des formes comme Mairinac et Mayrinac. Pendant des siècles, l’agriculture et la viticulture façonnent le paysage, tandis que la vie locale s’organise autour de la paroisse Saint-Vincent. À proximité se trouve la Vieille-Église, édifice ancien dont les origines sont associées au XIIe siècle. Autre domaine marquant, Bourran est d’abord une propriété viticole agrandie au XVIIIe siècle par François-Armand de Saige. Le parc de Bourran permet encore de lire cette transformation du paysage rural en territoire urbain."
  },
  "it": {
    "locale": "it_IT",
    "region": "Nuova Aquitania",
    "country": "Francia",
    "title": "Mérignac – Château Bourran e il patrimonio verde vicino a Bordeaux | Europe Explorer",
    "description": "Scopri Mérignac, alle porte di Bordeaux, con lo storico Château Bourran, il suo grande parco e l’antica chiesa di Saint-Vincent.",
    "kicker": "Tra vigneti e metropoli",
    "lead": "Mérignac unisce un antico paesaggio viticolo all’attuale area metropolitana di Bordeaux; Château Bourran e i suoi parchi ne conservano la memoria.",
    "support": "La mappa si apre su Place Charles-de-Gaulle, nel centro di Mérignac, punto di partenza per esplorare la città e i suoi luoghi storici.",
    "cta": "Esplora Mérignac sulla mappa",
    "storyTitle": "Bourran, da tenuta rurale a parco urbano",
    "factLabel": "Lo sapevi?",
    "fact": "La costruzione di Château Bourran iniziò nel 1869 e oggi il suo parco si estende per circa 18 ettari.",
    "imageAlt": "Château Bourran a Mérignac, edificio storico immerso nel suo parco",
    "back": "Torna in Nuova Aquitania",
    "story": "Mérignac affonda le proprie radici in un’epoca in cui la campagna intorno all’attuale Bordeaux era caratterizzata da tenute rurali e vigneti. Il nome deriva dal toponimo gallo-romano Matriniacum; nei documenti medievali compaiono anche forme come Mairinac e Mayrinac. Per secoli l’agricoltura e la viticoltura hanno modellato il paesaggio, mentre la vita della comunità si raccoglieva attorno alla parrocchia di Saint-Vincent. Nelle vicinanze si trova la Vieille-Église, antica chiesa le cui origini sono legate al XII secolo. Un altro luogo significativo è la tenuta di Bourran, inizialmente proprietà viticola ampliata nel XVIII secolo da François-Armand de Saige. Il parco di Bourran permette ancora di osservare la trasformazione del paesaggio rurale in spazio urbano."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankrijk",
    "title": "Mérignac – Château Bourran en groen erfgoed bij Bordeaux | Europe Explorer",
    "description": "Ontdek Mérignac aan de rand van Bordeaux, met het historische Château Bourran, het uitgestrekte park en de oude kerk Saint-Vincent.",
    "kicker": "Tussen wijngaarden en metropool",
    "lead": "Mérignac verbindt een voormalig wijnlandschap met de huidige metropool Bordeaux; Château Bourran en de parken bewaren dat verhaal.",
    "support": "De kaart opent bij Place Charles-de-Gaulle in het centrum van Mérignac, een startpunt om de stad en haar historische plekken te verkennen.",
    "cta": "Ontdek Mérignac op de kaart",
    "storyTitle": "Bourran – van landgoed tot stadspark",
    "factLabel": "Wist je dat?",
    "fact": "De bouw van Château Bourran begon in 1869 en het park beslaat tegenwoordig ongeveer 18 hectare.",
    "imageAlt": "Château Bourran in Mérignac, historisch gebouw in een park",
    "back": "Terug naar Nouvelle-Aquitaine",
    "story": "Mérignac heeft zijn wortels in een tijd waarin het platteland rond het huidige Bordeaux werd gekenmerkt door landgoederen en wijngaarden. De plaatsnaam ontwikkelde zich uit het Gallo-Romeinse Matriniacum; middeleeuwse bronnen vermelden ook vormen als Mairinac en Mayrinac. Eeuwenlang bepaalden landbouw en wijnbouw het landschap, terwijl het gemeenschapsleven zich rond de parochie Saint-Vincent concentreerde. Vlakbij staat de Vieille-Église, een oude kerk waarvan de oorsprong met de twaalfde eeuw wordt verbonden. Een ander belangrijk erfgoed is het domein Bourran, oorspronkelijk een wijngoed dat François-Armand de Saige in de achttiende eeuw uitbreidde. In het park Bourran is nog goed te zien hoe het landelijke landschap in een stedelijke omgeving veranderde."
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
