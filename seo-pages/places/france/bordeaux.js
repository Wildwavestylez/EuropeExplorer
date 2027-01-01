import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG="/places/france/bordeaux"
const DESTINATION_ID="fr-bordeaux"
const CENTER={"lat":"44.84195","lon":"-0.56897","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Bordeaux_place_de_la_Bourse.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Bordeaux_place_de_la_Bourse.jpg","author":"Slywire","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":4032,"height":3024}
const REGION_PATH="/places/france/nouvelle-aquitaine"
const COUNTRY_PATH="/places/france"
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Bordeaux","Burdeos","Bordeaux, France","Bordeaux, Gironde","Bordeaux, Nouvelle-Aquitaine"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Nová Akvitánie",
    "country": "Francie",
    "title": "Bordeaux – přístav Měsíce, architektura a víno | Europe Explorer",
    "description": "Poznejte Bordeaux, historické přístavní město na Garonně, jeho klasicistní náměstí, nábřeží a římské kořeny.",
    "kicker": "Město otevřené řece a světu",
    "lead": "Bordeaux spojuje římské kořeny, velkolepou architekturu 18. století a dlouhou tradici obchodu s vínem na řece Garonně.",
    "support": "Mapa se otevře u Place de la Bourse a Miroir d’eau; historické centrum a nábřeží můžete prozkoumat v mapě Europe Exploreru.",
    "cta": "Prozkoumat Bordeaux na mapě",
    "storyTitle": "Port de la Lune – přístav, který utvářel město",
    "factLabel": "Věděli jste?",
    "fact": "Historické centrum Bordeaux bylo v roce 2007 zapsáno na seznam světového dědictví UNESCO pod názvem Port de la Lune.",
    "imageAlt": "Place de la Bourse a vodní zrcadlo Miroir d’eau v Bordeaux",
    "back": "Zpět do Nové Akvitánie",
    "story": "Bordeaux vyrostlo v oblouku Garonny, který vytvořil přirozený přístav později nazývaný Port de la Lune – Přístav Měsíce. Už římská Burdigala byla obchodním městem; po dobytí Galie v roce 56 př. n. l. se rozvíjela kolem přístavu a cest do vnitrozemí. Z antiky zůstaly jen fragmenty, mimo jiné amfiteátr Palais Gallien ze 3. století. Od konce 12. století přinesly další prosperitu obchodní vazby s Anglií a Nizozemím, založené zejména na vývozu vína. Nejvýraznější proměna přišla v 18. století, kdy správci Boucher a Tourny otevřeli město směrem k řece, odstranili části hradeb a vytvořili široké bulváry, náměstí a reprezentativní průčelí. Place de la Bourse, Grand Théâtre a nábřeží dodnes ukazují tehdejší klasicistní a neoklasicistní podobu."
  },
  "de": {
    "locale": "de_DE",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankreich",
    "title": "Bordeaux – Mondhafen, Architektur und Wein | Europe Explorer",
    "description": "Entdecken Sie Bordeaux an der Garonne mit klassizistischen Plätzen, Uferpromenaden und römischen Wurzeln.",
    "kicker": "Eine Stadt, die sich zum Fluss und zur Welt öffnete",
    "lead": "Bordeaux verbindet römische Ursprünge, die große Architektur des 18. Jahrhunderts und eine lange Geschichte des Weinhandels an der Garonne.",
    "support": "Die Karte öffnet sich an der Place de la Bourse und dem Miroir d’eau; Altstadt und Ufer lassen sich mit Europe Explorer erkunden.",
    "cta": "Bordeaux auf der Karte entdecken",
    "storyTitle": "Port de la Lune – der Hafen, der die Stadt prägte",
    "factLabel": "Schon gewusst?",
    "fact": "Das historische Zentrum von Bordeaux wurde 2007 als Port de la Lune in die UNESCO-Welterbeliste aufgenommen.",
    "imageAlt": "Place de la Bourse und das Wasserspiegelbecken Miroir d’eau in Bordeaux",
    "back": "Zurück nach Nouvelle-Aquitaine",
    "story": "Bordeaux entwickelte sich an einer Biegung der Garonne, die einen natürlichen Hafen bildete: den später so genannten Port de la Lune, den Mondhafen. Das römische Burdigala war bereits ein Handelsort; nach der römischen Eroberung Galliens im Jahr 56 v. Chr. wuchs es rund um den Hafen und die Wege ins Hinterland. Aus der Antike sind nur einzelne Spuren erhalten, darunter das Amphitheater Palais Gallien aus dem 3. Jahrhundert. Seit dem späten 12. Jahrhundert brachten Handelsbeziehungen mit England und den Niederlanden neuen Wohlstand, vor allem durch den Weinexport. Die prägendste Veränderung folgte im 18. Jahrhundert: Die Intendanten Boucher und Tourny öffneten die Stadt zum Fluss, ließen Teile der Befestigung beseitigen und schufen breite Boulevards, Plätze und repräsentative Fassaden."
  },
  "en": {
    "locale": "en_GB",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Bordeaux – the Port of the Moon, architecture and wine | Europe Explorer",
    "description": "Explore Bordeaux on the Garonne, with its grand eighteenth-century squares, riverfront and Roman roots.",
    "kicker": "A city opened to the river and the world",
    "lead": "Bordeaux brings together Roman origins, monumental eighteenth-century architecture and a long history of wine trading on the Garonne.",
    "support": "The map opens at Place de la Bourse and the Miroir d’eau, with the historic centre and riverfront ready to explore.",
    "cta": "Explore Bordeaux on the map",
    "storyTitle": "Port of the Moon – the harbour that shaped the city",
    "factLabel": "Did you know?",
    "fact": "Bordeaux’s historic centre was inscribed on the UNESCO World Heritage List in 2007 as the Port of the Moon.",
    "imageAlt": "Place de la Bourse and the Miroir d’eau reflecting pool in Bordeaux",
    "back": "Back to Nouvelle-Aquitaine",
    "story": "Bordeaux grew around a bend in the Garonne that formed a natural harbour, later known as the Port of the Moon. Roman Burdigala was already a trading settlement; after the Roman conquest of Gaul in 56 BC, it developed around the port and routes into the hinterland. Only fragments of the ancient city remain, including the third-century amphitheatre of the Palais Gallien. From the late twelfth century, commercial links with England and the Low Countries brought renewed prosperity, much of it based on wine exports. The city’s defining transformation came in the eighteenth century, when the intendants Boucher and Tourny opened the urban centre towards the river, removed sections of the old walls and laid out broad boulevards, squares and monumental façades."
  },
  "es": {
    "locale": "es_ES",
    "region": "Nueva Aquitania",
    "country": "Francia",
    "title": "Burdeos – el Puerto de la Luna, arquitectura y vino | Europe Explorer",
    "description": "Descubre Burdeos junto al Garona, con sus plazas monumentales del siglo XVIII, sus muelles y sus raíces romanas.",
    "kicker": "Una ciudad abierta al río y al mundo",
    "lead": "Burdeos reúne orígenes romanos, arquitectura monumental del siglo XVIII y una larga historia de comercio vinícola en el Garona.",
    "support": "El mapa se abre en la Place de la Bourse y el Miroir d’eau, desde donde puedes recorrer el centro histórico y los muelles.",
    "cta": "Explorar Burdeos en el mapa",
    "storyTitle": "Port de la Lune: el puerto que dio forma a la ciudad",
    "factLabel": "¿Sabías que…?",
    "fact": "El centro histórico de Burdeos fue inscrito en la Lista del Patrimonio Mundial de la UNESCO en 2007 como Port de la Lune.",
    "imageAlt": "La Place de la Bourse y el espejo de agua Miroir d’eau en Burdeos",
    "back": "Volver a Nueva Aquitania",
    "story": "Bordeaux creció en una curva del Garona que formó un puerto natural, conocido más tarde como Port de la Lune, el Puerto de la Luna. La Burdigala romana ya era un núcleo comercial; tras la conquista romana de la Galia en el año 56 a. C., se desarrolló alrededor del puerto y de las rutas hacia el interior. De la Antigüedad quedan pocos vestigios, entre ellos el anfiteatro del Palais Gallien, construido en el siglo III. Desde finales del siglo XII, los vínculos comerciales con Inglaterra y los Países Bajos impulsaron una nueva prosperidad, basada sobre todo en la exportación de vino. La ciudad invita a recorrer estas capas históricas a pie, entre el río y las calles del centro. Las plazas y los muelles conservan la huella de aquel pasado comercial en el paisaje urbano actual."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Bordeaux – Port de la Lune, architecture et vin | Europe Explorer",
    "description": "Découvrez Bordeaux sur la Garonne, ses grandes places du XVIIIe siècle, ses quais et ses origines romaines.",
    "kicker": "Une ville ouverte sur le fleuve et le monde",
    "lead": "Bordeaux réunit des origines romaines, l’architecture monumentale du XVIIIe siècle et une longue histoire du commerce du vin sur la Garonne.",
    "support": "La carte s’ouvre sur la place de la Bourse et le miroir d’eau ; le centre historique et les quais sont à explorer sur Europe Explorer.",
    "cta": "Explorer Bordeaux sur la carte",
    "storyTitle": "Port de la Lune, le port qui a façonné la ville",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le centre historique de Bordeaux est inscrit depuis 2007 au patrimoine mondial de l’UNESCO sous le nom de Port de la Lune.",
    "imageAlt": "La place de la Bourse et le miroir d’eau à Bordeaux",
    "back": "Retour en Nouvelle-Aquitaine",
    "story": "Bordeaux s’est développée dans un méandre de la Garonne qui formait un port naturel, appelé plus tard le Port de la Lune. La Burdigala romaine était déjà un centre d’échanges ; après la conquête de la Gaule en 56 av. J.-C., la ville s’organise autour du port et des routes vers l’arrière-pays. De l’Antiquité subsistent quelques vestiges, dont l’amphithéâtre du Palais Gallien, construit au IIIe siècle. À partir de la fin du XIIe siècle, les relations commerciales avec l’Angleterre et les Pays-Bas apportent une nouvelle prospérité, largement portée par le commerce du vin. L’alliance du port, du commerce et de l’architecture donne à Bordeaux son caractère singulier. Les places et les quais gardent la trace de cette histoire commerciale dans le paysage urbain actuel."
  },
  "it": {
    "locale": "it_IT",
    "region": "Nuova Aquitania",
    "country": "Francia",
    "title": "Bordeaux – Port de la Lune, architettura e vino | Europe Explorer",
    "description": "Scopri Bordeaux sulla Garonna, tra grandi piazze settecentesche, lungofiume e origini romane.",
    "kicker": "Una città aperta al fiume e al mondo",
    "lead": "Bordeaux unisce origini romane, architettura monumentale del XVIII secolo e una lunga storia di commercio del vino sulla Garonna.",
    "support": "La mappa si apre su Place de la Bourse e sul Miroir d’eau; il centro storico e i lungofiume sono pronti da esplorare.",
    "cta": "Esplora Bordeaux sulla mappa",
    "storyTitle": "Port de la Lune, il porto che ha plasmato la città",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 2007 il centro storico di Bordeaux è stato iscritto nella Lista del Patrimonio Mondiale UNESCO come Port de la Lune.",
    "imageAlt": "Place de la Bourse e lo specchio d’acqua Miroir d’eau a Bordeaux",
    "back": "Torna in Nuova Aquitania",
    "story": "Bordeaux si sviluppò in un’ansa della Garonna che formava un porto naturale, poi chiamato Port de la Lune. La Burdigala romana era già un centro di scambi; dopo la conquista romana della Gallia nel 56 a.C., la città crebbe attorno al porto e alle vie dirette verso l’entroterra. Dell’età antica restano poche tracce, tra cui l’anfiteatro del Palais Gallien, costruito nel III secolo. Dalla fine del XII secolo i rapporti commerciali con l’Inghilterra e i Paesi Bassi portarono nuova prosperità, soprattutto grazie all’esportazione del vino. La trasformazione più evidente arrivò nel XVIII secolo, quando gli intendenti Boucher e Tourny aprirono la città verso il fiume, fecero abbattere parti delle antiche mura e realizzarono ampi viali, piazze e facciate monumentali."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankrijk",
    "title": "Bordeaux – de Maanshaven, architectuur en wijn | Europe Explorer",
    "description": "Ontdek Bordeaux aan de Garonne, met monumentale achttiende-eeuwse pleinen, kades en Romeinse wortels.",
    "kicker": "Een stad die zich op de rivier en de wereld richtte",
    "lead": "Bordeaux verbindt Romeinse oorsprong, monumentale architectuur uit de achttiende eeuw en een lange geschiedenis van wijnhandel op de Garonne.",
    "support": "De kaart opent bij Place de la Bourse en de Miroir d’eau; het historische centrum en de rivierkades zijn klaar om te verkennen.",
    "cta": "Ontdek Bordeaux op de kaart",
    "storyTitle": "Port de la Lune – de haven die de stad vormde",
    "factLabel": "Wist je dat?",
    "fact": "Het historische centrum van Bordeaux werd in 2007 als Port de la Lune opgenomen op de UNESCO-Werelderfgoedlijst.",
    "imageAlt": "Place de la Bourse en de waterspiegel Miroir d’eau in Bordeaux",
    "back": "Terug naar Nouvelle-Aquitaine",
    "story": "Bordeaux groeide rond een bocht in de Garonne, waar een natuurlijke haven ontstond die later de Port de la Lune werd genoemd. Het Romeinse Burdigala was al een handelsplaats; na de Romeinse verovering van Gallië in 56 v.Chr. ontwikkelde de stad zich rond de haven en de routes naar het achterland. Van de oudheid zijn slechts enkele sporen bewaard, waaronder het amfitheater Palais Gallien uit de derde eeuw. Vanaf het einde van de twaalfde eeuw brachten handelsrelaties met Engeland en de Lage Landen nieuwe welvaart, vooral dankzij de wijnexport. De meest bepalende verandering volgde in de achttiende eeuw, toen de intendanten Boucher en Tourny de stad naar de rivier openden, delen van de oude stadsmuren lieten verdwijnen en brede boulevards, pleinen en monumentale gevels aanlegden."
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
