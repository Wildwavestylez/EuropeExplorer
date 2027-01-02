import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/nimes'
const DESTINATION_ID='fr-nimes'
const CENTER={lat:'43.8377',lon:'4.3601',zoom:'16'}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/N%C3%AEmes_maison_carr%C3%A9e.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:N%C3%AEmes_maison_carr%C3%A9e.jpg","author":"Liliane DELATTRE","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/","width":1417,"height":942}
const REGION_PATH='/places/france/occitanie'
const COUNTRY_PATH='/places/france'
const ALIASES=["Nîmes","Nimes","Nemausus","Nîmes, Gard","Nîmes, Occitanie","Nîmes, France"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Occitanie",
    "country": "Francie",
    "title": "Nîmes – římské dědictví Nemausus | Europe Explorer",
    "description": "Objevte Nîmes: Maison Carrée, římský amfiteátr Arènes a zahrady Jardins de la Fontaine.",
    "kicker": "Římské město, které stále žije",
    "lead": "Nîmes uchovává podobu antického Nemausus v chrámech, amfiteátru i zahradách kolem původního pramene.",
    "support": "Mapa vás zavede k Maison Carrée, Arènes, Jardins de la Fontaine a věži Tour Magne.",
    "cta": "Prozkoumat Nîmes na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Maison Carrée je chrám z 1. století a od roku 2023 patří na seznam světového dědictví UNESCO.",
    "storyTitle": "Od fóra Nemausus k zahradám u pramene",
    "imageAlt": "Římský chrám Maison Carrée v Nîmes",
    "story": "Nîmes vyrostlo z římské kolonie Nemausus, jejíž odkaz je dodnes vepsán do ulic města. Nejznámější památkou je Maison Carrée, chrám z 1. století zasvěcený dědicům císaře Augusta. Jeho téměř úplně zachovaná podoba připomíná někdejší fórum a význam města v římské Galii; od roku 2023 je zapsán na seznamu UNESCO. Nedaleko stojí Arènes, amfiteátr z konce 1. století, jehož dvě patra arkád obepínají oválnou arénu. Ve středověku se proměnil v opevněné sídliště, což pomohlo jeho zachování. Jiný pohled na antické Nîmes nabízejí Jardins de la Fontaine. Kolem pramene, u něhož se město rozvíjelo, stoupají cesty k pozůstatkům chrámu Diany a k věži Tour Magne. Nîmes tak není jen souborem římských ruin: antické stavby zůstávají součástí živého středomořského města.",
    "back": "Zpět do Occitanie"
  },
  "de": {
    "locale": "de_DE",
    "region": "Occitanie",
    "country": "Frankreich",
    "title": "Nîmes – das römische Erbe von Nemausus | Europe Explorer",
    "description": "Entdecken Sie Nîmes: Maison Carrée, die römische Arena und die Jardins de la Fontaine.",
    "kicker": "Eine Römerstadt, die weiterlebt",
    "lead": "Nîmes bewahrt das antike Nemausus in Tempeln, Amphitheater und Gärten rund um die ursprüngliche Quelle.",
    "support": "Die Karte führt zur Maison Carrée, zur Arena, zu den Jardins de la Fontaine und zum Tour Magne.",
    "cta": "Nîmes auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Die Maison Carrée ist ein Tempel aus dem 1. Jahrhundert und seit 2023 UNESCO-Welterbe.",
    "storyTitle": "Vom Forum von Nemausus zu den Gärten an der Quelle",
    "imageAlt": "Der römische Tempel Maison Carrée in Nîmes",
    "story": "Die römische Kolonie Nemausus ist der Ursprung von Nîmes. Ihr Erbe prägt die Stadt. Das bekannteste Bauwerk ist die Maison Carrée, ein Tempel aus dem 1. Jahrhundert, der den Erben Kaiser Augustus’ gewidmet war. Seine gute Erhaltung erinnert an das Forum und die Bedeutung der Stadt in Gallien. Seit 2023 gehört er zum UNESCO-Welterbe. In der Nähe liegt die Arena von Nîmes, ein Amphitheater aus dem späten 1. Jahrhundert mit zwei Rängen aus Steinarkaden. Im Mittelalter wurde sie zu einer befestigten Siedlung, was zum Erhalt beitrug. Die Jardins de la Fontaine zeigen eine andere Seite des antiken Nîmes. Wege führen um die Quelle, an der die Stadt entstand, zu den Resten des Dianatempels und hinauf zum Tour Magne. Die römische Vergangenheit bleibt Teil des Alltags dieser Stadt in Südfrankreich.",
    "back": "Zurück nach Occitanie"
  },
  "en": {
    "locale": "en_US",
    "region": "Occitanie",
    "country": "France",
    "title": "Nîmes – the Roman legacy of Nemausus | Europe Explorer",
    "description": "Explore Nîmes: the Maison Carrée, the Roman amphitheatre and the Jardins de la Fontaine.",
    "kicker": "A Roman city still alive today",
    "lead": "Nîmes preserves ancient Nemausus in its temples, amphitheatre and gardens surrounding the spring where the city began.",
    "support": "The map guides you to the Maison Carrée, the Arènes, the Jardins de la Fontaine and the Tour Magne.",
    "cta": "Explore Nîmes on the map",
    "factLabel": "Did you know?",
    "fact": "The Maison Carrée is a first-century temple and has been a UNESCO World Heritage Site since 2023.",
    "storyTitle": "From the forum of Nemausus to gardens around the spring",
    "imageAlt": "The Roman Maison Carrée temple in Nîmes",
    "story": "Nîmes grew from the Roman colony of Nemausus, whose traces still shape the city. Its best-known monument is the Maison Carrée, a first-century temple dedicated to the heirs of Emperor Augustus. Its preservation recalls the ancient forum and Nîmes’ importance in Roman Gaul. Since 2023 it has been a UNESCO World Heritage Site. Nearby, the Arènes form a late first-century amphitheatre, with two tiers of stone arcades around an oval arena. In the Middle Ages it became a fortified settlement, a use that helped preserve it. The Jardins de la Fontaine reveal another side of ancient Nîmes. Their paths circle the spring where the city developed and climb towards the remains of the Temple of Diana and the Tour Magne. Roman heritage remains part of everyday life in this lively Mediterranean city.",
    "back": "Back to Occitanie"
  },
  "es": {
    "locale": "es_ES",
    "region": "Occitanie",
    "country": "Francia",
    "title": "Nîmes – el legado romano de Nemausus | Europe Explorer",
    "description": "Descubre Nîmes: la Maison Carrée, el anfiteatro romano y los Jardins de la Fontaine.",
    "kicker": "Una ciudad romana que sigue viva",
    "lead": "Nîmes conserva la huella de Nemausus en sus templos, su anfiteatro y los jardines alrededor del manantial originario.",
    "support": "El mapa te guía a la Maison Carrée, las Arènes, los Jardins de la Fontaine y la Tour Magne.",
    "cta": "Explorar Nîmes en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "La Maison Carrée es un templo del siglo I y forma parte del Patrimonio Mundial de la UNESCO desde 2023.",
    "storyTitle": "Del foro de Nemausus a los jardines del manantial",
    "imageAlt": "El templo romano Maison Carrée en Nîmes",
    "story": "Nîmes nació de la colonia romana de Nemausus, cuya huella aún define la ciudad. Su monumento más conocido es la Maison Carrée, un templo del siglo I dedicado a los herederos de Augusto. Su conservación recuerda el antiguo foro y la importancia de Nîmes en la Galia romana. Desde 2023 forma parte del Patrimonio Mundial de la UNESCO. Cerca están las Arènes, un anfiteatro de finales del siglo I con dos niveles de arcadas alrededor de la arena ovalada. En la Edad Media se convirtió en recinto fortificado, lo que ayudó a conservarlo. Los Jardins de la Fontaine muestran otra cara de la ciudad antigua. Sus caminos rodean el manantial junto al que surgió Nîmes y suben hacia los restos del templo de Diana y la Tour Magne. El pasado romano sigue integrado en la vida de esta ciudad mediterránea.",
    "back": "Volver a Occitanie"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Occitanie",
    "country": "France",
    "title": "Nîmes – l’héritage romain de Nemausus | Europe Explorer",
    "description": "Découvrez Nîmes : la Maison Carrée, les Arènes romaines et les Jardins de la Fontaine.",
    "kicker": "Une ville romaine toujours vivante",
    "lead": "Nîmes conserve l’empreinte de Nemausus dans ses temples, son amphithéâtre et les jardins autour de la source originelle.",
    "support": "La carte mène à la Maison Carrée, aux Arènes, aux Jardins de la Fontaine et à la Tour Magne.",
    "cta": "Explorer Nîmes sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "La Maison Carrée est un temple du Ier siècle inscrit au patrimoine mondial de l’UNESCO depuis 2023.",
    "storyTitle": "Du forum de Nemausus aux jardins de la source",
    "imageAlt": "Le temple romain de la Maison Carrée à Nîmes",
    "story": "Nîmes est née de la colonie romaine de Nemausus, dont les traces dessinent encore la ville. Son monument connu, la Maison Carrée, est un temple du Ier siècle dédié aux héritiers d’Auguste. Son état rappelle le forum antique et le rôle de Nîmes en Gaule romaine. Depuis 2023, il est inscrit au patrimoine mondial de l’UNESCO. À proximité, les Arènes forment un amphithéâtre de la fin du Ier siècle, avec deux niveaux d’arcades autour de la piste ovale. Au Moyen Âge, il devient un ensemble fortifié, contribuant à sa préservation. Les Jardins de la Fontaine révèlent un autre visage de l’ancienne cité. Leurs allées entourent la source autour de laquelle Nîmes s’est développée, puis montent vers les vestiges du temple de Diane et la Tour Magne. Le passé romain reste au cœur d’une ville vivante.",
    "back": "Retour à Occitanie"
  },
  "it": {
    "locale": "it_IT",
    "region": "Occitanie",
    "country": "Francia",
    "title": "Nîmes – l’eredità romana di Nemausus | Europe Explorer",
    "description": "Scopri Nîmes: la Maison Carrée, l’anfiteatro romano e i Jardins de la Fontaine.",
    "kicker": "Una città romana ancora viva",
    "lead": "Nîmes conserva Nemausus nei templi, nell’anfiteatro e nei giardini che circondano la sorgente originaria.",
    "support": "La mappa conduce alla Maison Carrée, alle Arènes, ai Jardins de la Fontaine e alla Tour Magne.",
    "cta": "Esplora Nîmes sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "La Maison Carrée è un tempio del I secolo ed è patrimonio mondiale UNESCO dal 2023.",
    "storyTitle": "Dal foro di Nemausus ai giardini della sorgente",
    "imageAlt": "Il tempio romano Maison Carrée a Nîmes",
    "story": "Nîmes nacque dalla colonia romana di Nemausus, le cui tracce segnano ancora la città. Il monumento più noto è la Maison Carrée, tempio del I secolo dedicato agli eredi di Augusto. La sua buona conservazione ricorda l’antico foro e il ruolo di Nîmes nella Gallia romana. Dal 2023 è patrimonio mondiale UNESCO. Poco distante si trovano le Arènes, anfiteatro della fine del I secolo con due ordini di arcate attorno all’arena ovale. Nel Medioevo divenne un insediamento fortificato, uso che ne favorì la conservazione. I Jardins de la Fontaine mostrano un altro volto della città antica. I viali circondano la sorgente da cui si sviluppò Nîmes e salgono verso i resti del tempio di Diana e la Tour Magne. Il passato romano fa ancora parte della vita quotidiana di questa città mediterranea.",
    "back": "Torna a Occitanie"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Occitanie",
    "country": "Frankrijk",
    "title": "Nîmes – het Romeinse erfgoed van Nemausus | Europe Explorer",
    "description": "Ontdek Nîmes: de Maison Carrée, het Romeinse amfitheater en de Jardins de la Fontaine.",
    "kicker": "Een Romeinse stad die nog leeft",
    "lead": "Nîmes bewaart het oude Nemausus in tempels, het amfitheater en de tuinen rond de bron waar de stad ontstond.",
    "support": "De kaart leidt naar de Maison Carrée, de Arènes, de Jardins de la Fontaine en de Tour Magne.",
    "cta": "Ontdek Nîmes op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "De Maison Carrée is een tempel uit de eerste eeuw en staat sinds 2023 op de UNESCO-Werelderfgoedlijst.",
    "storyTitle": "Van het forum van Nemausus naar de tuinen bij de bron",
    "imageAlt": "De Romeinse tempel Maison Carrée in Nîmes",
    "story": "Nîmes ontstond uit de Romeinse kolonie Nemausus; de sporen bepalen nog altijd de stad. Het bekendste monument is de Maison Carrée, een tempel uit de eerste eeuw gewijd aan de erfgenamen van Augustus. De goede staat herinnert aan het forum en de betekenis van Nîmes in Gallië. Sinds 2023 staat de tempel op de UNESCO-Werelderfgoedlijst. Vlakbij ligt de Arènes, een amfitheater uit het einde van de eerste eeuw met twee rijen stenen bogen rond de ovale arena. In de middeleeuwen werd het een versterkte nederzetting, wat hielp bij het behoud. De Jardins de la Fontaine tonen een andere kant van het oude Nîmes. Paden lopen rond de bron waar de stad ontstond en stijgen naar de resten van de Dianatempel en de Tour Magne. Romeinse sporen horen nog bij het dagelijks leven in deze mediterrane stad.",
    "back": "Terug naar Occitanie"
  }
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const style="\n@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');\n:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}\n@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}\n@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n"

export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const cityName='Nîmes';const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'image':PHOTO.src,'containedInPlace':{'@type':'AdministrativeArea','name':t.region+', '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':t.region,'addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}]};const breadcrumb='<div class="crumb"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> › <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> › '+esc(cityName)+'</div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} ↗</a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="license">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story"><article><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section><section>${discovery}</section></main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${REGION_PATH}">${esc(t.back)}</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
