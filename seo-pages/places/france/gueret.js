import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG="/places/france/gueret"
const DESTINATION_ID="fr-gueret"
const CENTER={"lat":"46.16883","lon":"1.86850","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Hotel_des_Moneyroux.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Hotel_des_Moneyroux.jpg","author":"Daladriel","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":1280,"height":848}
const REGION_PATH="/places/france/nouvelle-aquitaine"
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Guéret","Gueret","Guéret, France","Guéret, Creuse","Guéret, Nouvelle-Aquitaine"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Nová Akvitánie",
    "country": "Francie",
    "title": "Guéret – Pozdně gotický palác a dědictví kraje Marche | Europe Explorer",
    "description": "Objevte Guéret: Hôtel des Moneyroux, historické centrum a kulturní dědictví departementu Creuse.",
    "kicker": "Město, v němž se potkává gotika s krajem Marche",
    "lead": "Guéret vyrostlo kolem starého opatství a později se stalo správním centrem kraje Marche; jeho tvář dodnes určuje pozdně gotický Hôtel des Moneyroux.",
    "support": "Mapa se otevře u Hôtel des Moneyroux v historickém centru; další místa v okolí vybírá geografická síť Europe Exploreru.",
    "cta": "Prozkoumat Guéret na mapě",
    "storyTitle": "Palác pokladníka hrabat z Marche",
    "factLabel": "Věděli jste?",
    "fact": "Stavbu Hôtel des Moneyroux zahájil Antoine Allard roku 1447; jeho části jsou chráněny jako historická památka od let 1926 a 1941.",
    "imageAlt": "Hôtel des Moneyroux v Guéretu, historické sídlo departementu Creuse",
    "back": "Zpět do Nové Akvitánie",
    "story": "Guéret vyrostlo kolem opatství založeného v 7. století a později se stalo správním i kulturním centrem historického kraje Marche. Nejvýraznější připomínkou jeho středověké minulosti je Hôtel des Moneyroux, městský palác, jehož stavbu zahájil roku 1447 Antoine Allard, pokladník hrabat z Marche. Pozdně gotická budova se postupně rozšiřovala; mezi lety 1510 a 1522 získala nové průčelí se schodišťovým rizalitem a v dalších staletích přibyly další části. Její věže, arkády a kamenné detaily dnes patří k nejpůsobivějším památkám Creuse. Palác je od roku 1926 chráněnou památkou a od roku 1941 jsou některé jeho části také klasifikovány. Nedaleko stojí kostel Saint-Pierre-et-Saint-Paul a muzeum umění a archeologie v bývalé Sénatorerii, obklopené parkem."
  },
  "de": {
    "locale": "de_DE",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankreich",
    "title": "Guéret – Spätgotisches Stadtpalais und das Erbe der Marche | Europe Explorer",
    "description": "Entdecken Sie Guéret mit dem Hôtel des Moneyroux, der historischen Altstadt und dem kulturellen Erbe des Départements Creuse.",
    "kicker": "Eine Stadt zwischen Gotik und der Grafschaft Marche",
    "lead": "Guéret entstand um eine alte Abtei und wurde später zum Zentrum der Grafschaft Marche; bis heute prägt das spätgotische Hôtel des Moneyroux das Stadtbild.",
    "support": "Die Karte öffnet sich am Hôtel des Moneyroux in der Altstadt; weitere Ziele in der Umgebung zeigt das geografische Netzwerk von Europe Explorer.",
    "cta": "Guéret auf der Karte entdecken",
    "storyTitle": "Das Palais des Schatzmeisters der Grafen von Marche",
    "factLabel": "Schon gewusst?",
    "fact": "Antoine Allard begann 1447 mit dem Bau des Hôtel des Moneyroux; Teile stehen seit 1926 und 1941 unter Denkmalschutz.",
    "imageAlt": "Das Hôtel des Moneyroux in Guéret, historischer Sitz des Départements Creuse",
    "back": "Zurück nach Nouvelle-Aquitaine",
    "story": "Guéret entwickelte sich um eine im 7. Jahrhundert gegründete Abtei und wurde später zum Verwaltungs- und Kulturzentrum der historischen Grafschaft Marche. Das eindrucksvollste Zeugnis seiner mittelalterlichen Vergangenheit ist das Hôtel des Moneyroux. Mit dem Bau des Stadtpalais begann Antoine Allard, Schatzmeister der Grafen von Marche, im Jahr 1447. Der spätgotische Bau wurde schrittweise erweitert; zwischen 1510 und 1522 erhielt er einen neuen Vorbau mit Treppenanlage, weitere Ergänzungen folgten in späteren Jahrhunderten. Türmchen, Arkaden und fein gearbeitete Steindetails zählen heute zu den markantesten Sehenswürdigkeiten des Départements Creuse. Das Gebäude steht seit 1926 unter Denkmalschutz; Teile wurden 1941 zusätzlich als historisches Monument klassifiziert."
  },
  "en": {
    "locale": "en_GB",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Guéret – A Gothic mansion and the legacy of La Marche | Europe Explorer",
    "description": "Explore Guéret, from the Hôtel des Moneyroux and its historic centre to the cultural heritage of the Creuse.",
    "kicker": "A town shaped by Gothic craft and La Marche",
    "lead": "Guéret grew around an early abbey and became the centre of La Marche; its late Gothic Hôtel des Moneyroux remains the town’s defining landmark.",
    "support": "The map opens at the Hôtel des Moneyroux in the historic centre; nearby places are selected by Europe Explorer’s geographic network.",
    "cta": "Explore Guéret on the map",
    "storyTitle": "The treasurer’s mansion of the Counts of La Marche",
    "factLabel": "Did you know?",
    "fact": "Antoine Allard began building the Hôtel des Moneyroux in 1447; parts of the mansion have been protected since 1926 and 1941.",
    "imageAlt": "The Hôtel des Moneyroux in Guéret, historic seat of the Creuse department",
    "back": "Back to Nouvelle-Aquitaine",
    "story": "Guéret grew around an abbey founded in the seventh century and later became the administrative and cultural centre of the historic County of La Marche. Its most striking reminder of the medieval town is the Hôtel des Moneyroux. Construction of this urban mansion began in 1447 under Antoine Allard, treasurer to the counts of La Marche. The late Gothic building was enlarged in stages; a new entrance pavilion and staircase were added between 1510 and 1522, with further extensions in later centuries. Its turrets, arcades and carefully worked stone details remain among the most distinctive landmarks in the Creuse. The building was listed as a historic monument in 1926, and parts were classified in 1941."
  },
  "es": {
    "locale": "es_ES",
    "region": "Nueva Aquitania",
    "country": "Francia",
    "title": "Guéret – Un palacio gótico y la herencia de La Marche | Europe Explorer",
    "description": "Descubre Guéret: el Hôtel des Moneyroux, el centro histórico y el patrimonio cultural de Creuse.",
    "kicker": "Una ciudad entre el gótico y La Marche",
    "lead": "Guéret creció junto a una antigua abadía y se convirtió en el centro de La Marche; el Hôtel des Moneyroux sigue definiendo su perfil urbano.",
    "support": "El mapa se abre junto al Hôtel des Moneyroux en el centro histórico; la red geográfica de Europe Explorer selecciona otros destinos cercanos.",
    "cta": "Explorar Guéret en el mapa",
    "storyTitle": "La residencia del tesorero de los condes de La Marche",
    "factLabel": "¿Sabías que…?",
    "fact": "Antoine Allard inició la construcción del Hôtel des Moneyroux en 1447; partes del edificio están protegidas desde 1926 y 1941.",
    "imageAlt": "El Hôtel des Moneyroux de Guéret, sede histórica del departamento de Creuse",
    "back": "Volver a Nueva Aquitania",
    "story": "Guéret creció alrededor de una abadía fundada en el siglo VII y más tarde se convirtió en el centro administrativo y cultural del histórico condado de La Marche. El testimonio más destacado de su pasado medieval es el Hôtel des Moneyroux. Antoine Allard, tesorero de los condes de La Marche, inició la construcción de esta residencia urbana en 1447. El edificio gótico tardío se amplió por etapas; entre 1510 y 1522 recibió un nuevo cuerpo delantero con escalera y, en los siglos posteriores, se añadieron otras dependencias. Sus torrecillas, arcadas y detalles de piedra siguen siendo algunos de los elementos patrimoniales más singulares de Creuse. El edificio fue protegido como monumento histórico en 1926 y algunas partes obtuvieron una clasificación adicional en 1941."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Guéret – Un hôtel gothique et l’héritage de la Marche | Europe Explorer",
    "description": "Découvrez Guéret, l’hôtel des Moneyroux, le centre historique et le patrimoine culturel de la Creuse.",
    "kicker": "Une ville entre gothique et histoire de la Marche",
    "lead": "Guéret s’est développée autour d’une ancienne abbaye avant de devenir le centre de la Marche ; l’hôtel des Moneyroux marque encore son paysage urbain.",
    "support": "La carte s’ouvre sur l’hôtel des Moneyroux dans le centre historique ; le réseau géographique d’Europe Explorer propose les autres lieux proches.",
    "cta": "Explorer Guéret sur la carte",
    "storyTitle": "La demeure du trésorier des comtes de la Marche",
    "factLabel": "Le saviez-vous ?",
    "fact": "Antoine Allard commence la construction de l’hôtel des Moneyroux en 1447 ; certaines parties sont protégées depuis 1926 et 1941.",
    "imageAlt": "L’hôtel des Moneyroux à Guéret, siège historique du département de la Creuse",
    "back": "Retour en Nouvelle-Aquitaine",
    "story": "Guéret s’est développée autour d’une abbaye fondée au VIIe siècle avant de devenir le centre administratif et culturel de l’ancien comté de la Marche. Le témoignage le plus remarquable de son passé médiéval est l’hôtel des Moneyroux. Antoine Allard, trésorier des comtes de la Marche, en entreprend la construction en 1447. L’édifice gothique flamboyant est agrandi par étapes ; entre 1510 et 1522, un avant-corps doté d’un escalier vient compléter l’ensemble, puis d’autres extensions sont réalisées au fil des siècles. Tourelles, arcades et détails de pierre en font aujourd’hui l’un des monuments les plus singuliers de la Creuse. L’hôtel est inscrit au titre des monuments historiques en 1926 et plusieurs parties sont classées en 1941."
  },
  "it": {
    "locale": "it_IT",
    "region": "Nuova Aquitania",
    "country": "Francia",
    "title": "Guéret – Un palazzo gotico e l’eredità della Marche | Europe Explorer",
    "description": "Scopri Guéret: l’Hôtel des Moneyroux, il centro storico e il patrimonio culturale della Creuse.",
    "kicker": "Una città tra gotico e storia della Marche",
    "lead": "Guéret nacque attorno a un’antica abbazia e divenne il centro della contea della Marche; l’Hôtel des Moneyroux ne caratterizza ancora il profilo.",
    "support": "La mappa si apre sull’Hôtel des Moneyroux nel centro storico; la rete geografica di Europe Explorer seleziona gli altri luoghi vicini.",
    "cta": "Esplora Guéret sulla mappa",
    "storyTitle": "La dimora del tesoriere dei conti della Marche",
    "factLabel": "Lo sapevi?",
    "fact": "Antoine Allard avviò la costruzione dell’Hôtel des Moneyroux nel 1447; alcune parti sono tutelate dal 1926 e dal 1941.",
    "imageAlt": "L’Hôtel des Moneyroux a Guéret, sede storica del dipartimento della Creuse",
    "back": "Torna in Nuova Aquitania",
    "story": "Guéret si sviluppò attorno a un’abbazia fondata nel VII secolo e in seguito divenne il centro amministrativo e culturale della storica contea della Marche. La testimonianza più significativa del passato medievale è l’Hôtel des Moneyroux. Antoine Allard, tesoriere dei conti della Marche, ne avviò la costruzione nel 1447. L’edificio tardogotico fu ampliato in più fasi; tra il 1510 e il 1522 venne aggiunto un avancorpo con scala, seguito da ulteriori interventi nei secoli successivi. Torrette, arcate e dettagli in pietra lo rendono ancora oggi uno dei monumenti più caratteristici della Creuse. L’edificio è tutelato come monumento storico dal 1926 e alcune sue parti sono state classificate nel 1941."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankrijk",
    "title": "Guéret – Een gotisch stadspaleis en het erfgoed van La Marche | Europe Explorer",
    "description": "Ontdek Guéret met het Hôtel des Moneyroux, het historische centrum en het culturele erfgoed van de Creuse.",
    "kicker": "Een stad tussen gotiek en La Marche",
    "lead": "Guéret groeide rond een oude abdij en werd het centrum van La Marche; het laatgotische Hôtel des Moneyroux bepaalt nog altijd het stadsbeeld.",
    "support": "De kaart opent bij het Hôtel des Moneyroux in het historische centrum; andere nabijgelegen plaatsen worden gekozen door het geografische netwerk van Europe Explorer.",
    "cta": "Ontdek Guéret op de kaart",
    "storyTitle": "Het paleis van de schatbewaarder van La Marche",
    "factLabel": "Wist je dat?",
    "fact": "Antoine Allard begon in 1447 met de bouw van het Hôtel des Moneyroux; delen zijn sinds 1926 en 1941 beschermd.",
    "imageAlt": "Het Hôtel des Moneyroux in Guéret, historische zetel van het departement Creuse",
    "back": "Terug naar Nouvelle-Aquitaine",
    "story": "Guéret groeide rond een abdij die in de zevende eeuw werd gesticht en werd later het bestuurlijke en culturele centrum van het historische graafschap La Marche. Het opvallendste overblijfsel van de middeleeuwse stad is het Hôtel des Moneyroux. Antoine Allard, schatbewaarder van de graven van La Marche, begon in 1447 met de bouw van dit stadspaleis. Het laatgotische gebouw werd in verschillende fasen uitgebreid; tussen 1510 en 1522 kwam er een nieuw voorgebouw met trappenhuis bij, waarna latere eeuwen nog meer uitbreidingen brachten. De torentjes, arcades en verfijnde details in natuursteen behoren nog altijd tot de meest kenmerkende monumenten van de Creuse. Het gebouw werd in 1926 als historisch monument beschermd; delen kregen in 1941 een aanvullende classificatie."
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
