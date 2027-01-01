import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/la-fleche'
const DESTINATION_ID='fr-la-fleche'
const CENTER={"lat":"47.69661","lon":"-0.07506","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://upload.wikimedia.org/wikipedia/commons/5/5b/La_Fl%C3%A8che_-_ch%C3%A2teau_des_Carmes.jpg","filePage":"https://commons.wikimedia.org/wiki/File:La_Fl%C3%A8che_-_ch%C3%A2teau_des_Carmes.jpg","author":"Fab5669","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0/","width":5472,"height":3648}
const REGION_PATH='/places/france/pays-de-la-loire'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["La Flèche","La Flèche, France","La Flèche, Pays de la Loire"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Pays de la Loire",
    "country": "Francie",
    "title": "La Flèche – Město údolí Loir a královského vzdělávání | Europe Explorer",
    "description": "La Flèche spojuje zámek na řece Loir, královskou kolej a historické centrum, v němž se potkává říční obchod s tradicí vzdělávání.",
    "kicker": "Město údolí Loir a královského vzdělávání",
    "lead": "La Flèche spojuje zámek na řece Loir, královskou kolej a historické centrum, v němž se potkává říční obchod s tradicí vzdělávání.",
    "support": "Mapa se otevře u hlavní historické dominanty; další místa vybírá geografická síť Europe Exploreru.",
    "cta": "Prozkoumat město na mapě",
    "storyTitle": "Historie a charakter města",
    "factLabel": "Věděli jste?",
    "fact": "Jindřich IV. založil v La Flèche roku 1604 královskou kolej; vojenským Prytanée se stala roku 1808.",
    "imageAlt": "Zámek des Carmes a historické centrum La Flèche",
    "back": "Zpět do regionu",
    "story": "La Flèche leží v údolí řeky Loir, kde se po staletí potkávaly obchodní cesty a život říčního přístavu. Château des Carmes stojí na místě staršího hradu, který kontroloval plavbu a přechod přes řeku; jeho dnešní podoba připomíná proměny města od středověkého opevnění k městské správě. Nejvýraznější stopu však zanechal královský kolejní areál, který nechal Jindřich IV. založit roku 1604. Pod vedením jezuitů se stal významným centrem vzdělávání a roku 1808 jej Napoleon přeměnil na vojenské Prytanée. Studoval zde také René Descartes. V centru se zachovalo divadlo Halle-au-Blé a domy připomínající někdejší obchodní význam města. Okolní údolí Loir doplňují mokřady a chráněná příroda. Řeka Loir zůstává přirozenou osou zdejší krajiny."
  },
  "de": {
    "locale": "de_DE",
    "region": "Pays de la Loire",
    "country": "Frankreich",
    "title": "La Flèche – Stadt im Loirtal und königlicher Bildung | Europe Explorer",
    "description": "La Flèche verbindet ein Schloss am Loir, ein königliches Kolleg und eine Altstadt, in der Flusshandel und Bildungsgeschichte zusammentreffen.",
    "kicker": "Stadt im Loirtal und königlicher Bildung",
    "lead": "La Flèche verbindet ein Schloss am Loir, ein königliches Kolleg und eine Altstadt, in der Flusshandel und Bildungsgeschichte zusammentreffen.",
    "support": "Die Karte öffnet sich an der wichtigsten historischen Sehenswürdigkeit; weitere Orte wählt das geografische Netzwerk von Europe Explorer.",
    "cta": "Stadt auf der Karte entdecken",
    "storyTitle": "Geschichte und Charakter der Stadt",
    "factLabel": "Schon gewusst?",
    "fact": "Heinrich IV. gründete 1604 das königliche Kolleg; 1808 wurde daraus das militärische Prytanée.",
    "imageAlt": "Château des Carmes und historische Altstadt von La Flèche",
    "back": "Zurück zur Region",
    "story": "La Flèche liegt im Tal des Loir, wo sich über Jahrhunderte Handelswege und das Leben eines Flusshafens begegneten. Das Château des Carmes steht am Ort einer älteren Burg, die einst den Flussübergang kontrollierte; der heutige Bau erinnert an den Wandel von einer mittelalterlichen Befestigung zum städtischen Zentrum. Besonders prägend war das königliche Kolleg, das Heinrich IV. 1604 gründen ließ. Unter den Jesuiten entwickelte es sich zu einem bedeutenden Bildungsort; 1808 machte Napoleon daraus das militärische Prytanée. Zu seinen Schülern gehörte René Descartes. Im Zentrum erzählen das Theater Halle-au-Blé und historische Häuser von der früheren Handelsstadt. Das umliegende Loirtal ergänzt das kulturelle Erbe um Feuchtgebiete und geschützte Naturräume."
  },
  "en": {
    "locale": "en_GB",
    "region": "Pays de la Loire",
    "country": "France",
    "title": "La Flèche – A Loir valley town shaped by royal learning | Europe Explorer",
    "description": "La Flèche brings together a riverside castle, a royal college and a historic centre shaped by river trade and a long educational tradition.",
    "kicker": "A Loir valley town shaped by royal learning",
    "lead": "La Flèche brings together a riverside castle, a royal college and a historic centre shaped by river trade and a long educational tradition.",
    "support": "The map opens at the principal historic landmark; further places are selected by Europe Explorer’s geographic network.",
    "cta": "Explore the city on the map",
    "storyTitle": "The story of the town",
    "factLabel": "Did you know?",
    "fact": "Henry IV founded the royal college here in 1604; it became the military Prytanée in 1808.",
    "imageAlt": "Château des Carmes and the historic centre of La Flèche",
    "back": "Back to the region",
    "story": "La Flèche lies in the Loir valley, where trade routes and the life of a river port met over many centuries. The Château des Carmes occupies the site of an earlier fortress that controlled passage along the river; the present building reflects the town’s shift from medieval stronghold to civic centre. Its most influential legacy is the royal college founded by Henry IV in 1604. Under the Jesuits it became a major centre of learning, and in 1808 Napoleon converted it into the military Prytanée. René Descartes was among its pupils. In the town centre, the Halle-au-Blé theatre and historic houses recall the former trading town. Beyond the streets, the Loir valley adds wetlands and protected landscapes to La Flèche’s story."
  },
  "es": {
    "locale": "es_ES",
    "region": "Pays de la Loire",
    "country": "Francia",
    "title": "La Flèche – Una ciudad del Loir marcada por la educación real | Europe Explorer",
    "description": "La Flèche reúne un castillo junto al río, un colegio real y un centro histórico marcado por el comercio fluvial y una larga tradición educativa.",
    "kicker": "Una ciudad del Loir marcada por la educación real",
    "lead": "La Flèche reúne un castillo junto al río, un colegio real y un centro histórico marcado por el comercio fluvial y una larga tradición educativa.",
    "support": "El mapa se abre junto al principal monumento histórico; los demás lugares proceden de la red geográfica de Europe Explorer.",
    "cta": "Explorar la ciudad en el mapa",
    "storyTitle": "Historia y carácter de la ciudad",
    "factLabel": "¿Sabías que…?",
    "fact": "Enrique IV fundó aquí un colegio real en 1604; en 1808 se convirtió en el Prytanée militar.",
    "imageAlt": "Château des Carmes y centro histórico de La Flèche",
    "back": "Volver a la región",
    "story": "La Flèche se encuentra en el valle del Loir, donde durante siglos coincidieron rutas comerciales y la vida de un puerto fluvial. El Château des Carmes ocupa el lugar de una fortaleza anterior que controlaba el paso por el río; el edificio actual recuerda la transformación de una plaza medieval en centro municipal. Su legado más importante es el colegio real fundado por Enrique IV en 1604. Bajo los jesuitas se convirtió en un centro destacado de enseñanza y, en 1808, Napoleón lo transformó en el Prytanée militar. Entre sus alumnos estuvo René Descartes. En el centro, el teatro Halle-au-Blé y las casas históricas evocan la antigua ciudad comercial. El valle del Loir añade humedales y espacios naturales protegidos a la identidad local."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Pays de la Loire",
    "country": "France",
    "title": "La Flèche – Une ville du Loir marquée par l’enseignement royal | Europe Explorer",
    "description": "La Flèche réunit un château au bord du Loir, un collège royal et un centre ancien marqué par le commerce fluvial et une longue tradition d’enseignement.",
    "kicker": "Une ville du Loir marquée par l’enseignement royal",
    "lead": "La Flèche réunit un château au bord du Loir, un collège royal et un centre ancien marqué par le commerce fluvial et une longue tradition d’enseignement.",
    "support": "La carte s’ouvre près du principal monument historique ; les autres lieux proviennent du réseau géographique d’Europe Explorer.",
    "cta": "Explorer la ville sur la carte",
    "storyTitle": "Histoire et caractère de la ville",
    "factLabel": "Le saviez-vous ?",
    "fact": "Henri IV fonda ici un collège royal en 1604 ; il devint le Prytanée militaire en 1808.",
    "imageAlt": "Château des Carmes et centre historique de La Flèche",
    "back": "Retour à la région",
    "story": "La Flèche s’inscrit dans la vallée du Loir, où se sont longtemps croisés les échanges commerciaux et la vie d’un port fluvial. Le château des Carmes occupe l’emplacement d’une forteresse plus ancienne qui contrôlait le passage sur la rivière ; l’édifice actuel témoigne du passage d’un site défensif à un lieu de vie municipale. L’autre grande empreinte de la ville est le collège royal fondé par Henri IV en 1604. Confié aux jésuites, il devient un centre d’enseignement réputé, puis Napoléon y installe le Prytanée militaire en 1808. René Descartes compte parmi ses anciens élèves. Au centre, le théâtre de la Halle-au-Blé et les maisons anciennes rappellent le passé marchand. La vallée du Loir ajoute à ce patrimoine des marais et des espaces naturels protégés."
  },
  "it": {
    "locale": "it_IT",
    "region": "Pays de la Loire",
    "country": "Francia",
    "title": "La Flèche – Una città della valle del Loir legata all’istruzione reale | Europe Explorer",
    "description": "La Flèche unisce un castello sul fiume, un collegio reale e un centro storico segnato dal commercio fluviale e da una lunga tradizione educativa.",
    "kicker": "Una città della valle del Loir legata all’istruzione reale",
    "lead": "La Flèche unisce un castello sul fiume, un collegio reale e un centro storico segnato dal commercio fluviale e da una lunga tradizione educativa.",
    "support": "La mappa si apre presso il principale monumento storico; gli altri luoghi provengono dalla rete geografica di Europe Explorer.",
    "cta": "Esplora la città sulla mappa",
    "storyTitle": "Storia e carattere della città",
    "factLabel": "Lo sapevi?",
    "fact": "Enrico IV fondò qui un collegio reale nel 1604; nel 1808 divenne il Prytanée militare.",
    "imageAlt": "Château des Carmes e centro storico di La Flèche",
    "back": "Torna alla regione",
    "story": "La Flèche sorge nella valle del Loir, dove per secoli si sono incontrati rotte commerciali e vita di un porto fluviale. Il Château des Carmes occupa il sito di una fortezza più antica che controllava il passaggio sul fiume; l’edificio attuale racconta il passaggio da presidio medievale a sede civica. La sua eredità più importante è il collegio reale fondato da Enrico IV nel 1604. Affidato ai gesuiti, divenne un centro di studi prestigioso; nel 1808 Napoleone vi trasferì il Prytanée militare. Tra gli allievi vi fu René Descartes. Nel centro, il teatro Halle-au-Blé e le case storiche ricordano il passato commerciale. La valle del Loir completa il quadro con zone umide e paesaggi naturali protetti."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Pays de la Loire",
    "country": "Frankrijk",
    "title": "La Flèche – Een stad aan de Loir met een koninklijk onderwijsverleden | Europe Explorer",
    "description": "La Flèche verenigt een kasteel aan de rivier, een koninklijk college en een historisch centrum dat gevormd werd door rivierhandel en onderwijs.",
    "kicker": "Een stad aan de Loir met een koninklijk onderwijsverleden",
    "lead": "La Flèche verenigt een kasteel aan de rivier, een koninklijk college en een historisch centrum dat gevormd werd door rivierhandel en onderwijs.",
    "support": "De kaart opent bij het belangrijkste historische herkenningspunt; andere plaatsen komen uit het geografische netwerk van Europe Explorer.",
    "cta": "Ontdek de stad op de kaart",
    "storyTitle": "De geschiedenis en het karakter van de stad",
    "factLabel": "Wist je dat?",
    "fact": "Hendrik IV stichtte hier in 1604 een koninklijk college; in 1808 werd het het militaire Prytanée.",
    "imageAlt": "Château des Carmes en het historische centrum van La Flèche",
    "back": "Terug naar de regio",
    "story": "La Flèche ligt in het dal van de Loir, waar eeuwenlang handelsroutes en het leven van een rivierhaven samenkwamen. Het Château des Carmes staat op de plek van een oudere burcht die de doorgang over de rivier bewaakte; het huidige gebouw weerspiegelt de overgang van middeleeuwse vesting naar stedelijk bestuur. De belangrijkste erfenis is het koninklijke college dat Hendrik IV in 1604 liet stichten. Onder de jezuïeten groeide het uit tot een belangrijk onderwijscentrum; in 1808 maakte Napoleon er het militaire Prytanée van. René Descartes was een van de leerlingen. In het centrum herinneren het theater Halle-au-Blé en historische huizen aan de vroegere handelsstad. Het Loirdal voegt moerassen en beschermde natuurgebieden toe."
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
