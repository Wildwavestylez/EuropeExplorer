import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/dijon'
const DESTINATION_ID='fr-dijon'
const CENTER={"lat":"47.322","lon":"5.0415","zoom":"15"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Palais_des_ducs_et_des_%C3%A9tats_de_Bourgogne_%C3%A0_Dijon.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Palais_des_ducs_et_des_%C3%A9tats_de_Bourgogne_%C3%A0_Dijon.jpg","author":"cdelaitre","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":3024,"height":4032}
const REGION_PATH='/places/france/grand-est'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Dijon","Dijon, France","Dijon, Côte-d'Or","Dijon, Bourgogne-Franche-Comté"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francie",
    "title": "Dijon – vévodský palác, burgundská kuchyně a historické centrum | Europe Explorer",
    "description": "Objevte palác burgundských vévodů, gotické kostely, soví stezku a tradici dijonské hořčice.",
    "kicker": "Burgundská metropole plná historie a chutí",
    "lead": "Dijon je hlavním městem Burgundska, kde se vévodská minulost potkává s živým kulturním životem a gastronomií.",
    "support": "Mapa se otevře v historickém centru; další body odpovídají aktuálnímu geografickému pokrytí Europe Exploreru.",
    "cta": "Prozkoumat Dijon na mapě",
    "storyTitle": "Příběh města a jeho dědictví",
    "story": "Dijon se stal sídelním městem burgundských vévodů z rodu Valois a jeho historické centrum dodnes připomíná jejich moc. Palác burgundských vévodů, jehož přestavba začala v roce 1365 za Filipa Smělého, dnes hostí radnici a Muzeum výtvarných umění s vévodskými hrobkami. Nedaleko stojí gotický kostel Notre-Dame s proslulou sovou vytesanou do opěrného pilíře; dotknout se jí se stalo oblíbeným místním zvykem. Město je známé hořčicí, perníkem pain d’épices a burgundskými víny. Krytá tržnice z 19. století odráží živou gastronomickou tradici regionu. Dijon je také univerzitním centrem a vstupní branou do vinic Côte de Nuits a Côte de Beaune.",
    "factLabel": "Věděli jste?",
    "fact": "Přestavba paláce burgundských vévodů začala v roce 1365 za Filipa Smělého.",
    "imageAlt": "Palác burgundských vévodů na náměstí Place de la Libération v Dijonu",
    "photoCredit": "Photo: cdelaitre · CC BY-SA 4.0",
    "back": "Zpět do Bourgogne-Franche-Comté"
  },
  "de": {
    "locale": "de_DE",
    "region": "Bourgogne-Franche-Comté",
    "country": "Frankreich",
    "title": "Dijon – Herzogspalast, Burgunder Küche und historische Altstadt | Europe Explorer",
    "description": "Entdecken Sie den Palast der Herzöge von Burgund, gotische Kirchen und den Eulenpfad.",
    "kicker": "Burgunds Metropole voller Geschichte und Geschmack",
    "lead": "Dijon ist die Hauptstadt Burgunds, wo fürstliche Vergangenheit auf Kultur und Gastronomie trifft.",
    "support": "Die Karte öffnet sich in der historischen Innenstadt; weitere Punkte spiegeln die aktuelle geografische Abdeckung von Europe Explorer wider.",
    "cta": " Dijon auf der Karte",
    "storyTitle": "Geschichte und kulturelles Erbe",
    "story": "Dijon wurde unter den Valois-Herzögen zum politischen Zentrum Burgunds. Der Palast der Herzöge, dessen Umbau 1365 unter Philipp dem Kühnen begann, beherbergt heute Rathaus und Kunstmuseum mit den Gräbern der Herzöge. In der Nähe steht die gotische Kirche Notre-Dame mit einer berühmten Eule, die in einen Strebepfeiler gemeißelt ist und zum lokalen Glückszeichen wurde. Dijon ist für Senf, Pain d’épices und Burgunderweine bekannt. Die Markthalle aus dem 19. Jahrhundert steht für die kulinarische Tradition. Als Universitätsstadt ist Dijon zugleich ein Tor zu den Weinbergen der Côte de Nuits und Côte de Beaune.",
    "factLabel": "Schon gewusst?",
    "fact": "Der Umbau des Herzogspalasts begann 1365 unter Philipp dem Kühnen.",
    "imageAlt": "Der Palast der Herzöge von Burgund am Place de la Libération in Dijon",
    "photoCredit": "Photo: cdelaitre · CC BY-SA 4.0",
    "back": "Zurück nach Bourgogne-Franche-Comté"
  },
  "en": {
    "locale": "en_GB",
    "region": "Bourgogne-Franche-Comté",
    "country": "France",
    "title": "Dijon – ducal palace, Burgundian food and historic streets | Europe Explorer",
    "description": "Discover the Palace of the Dukes of Burgundy, Gothic churches, the Owl’s Trail and Dijon mustard.",
    "kicker": "Burgundy’s capital of history and flavour",
    "lead": "Dijon is the historic capital of Burgundy, where ducal heritage meets a lively cultural scene and celebrated gastronomy.",
    "support": "The map opens in the historic centre; nearby points reflect Europe Explorer’s current geographic coverage.",
    "cta": "Explore Dijon on the map",
    "storyTitle": "A town shaped by its history",
    "story": "Dijon became the political centre of Burgundy under the Valois dukes. The Palace of the Dukes, rebuilt from 1365 under Philip the Bold, now houses the town hall and the Museum of Fine Arts, including the ducal tombs. Nearby, the Gothic church of Notre-Dame is known for a small carved owl on one of its buttresses; touching it has become a local custom. Dijon is also associated with mustard, pain d’épices and Burgundy wines. The nineteenth-century covered market reflects the region’s food culture. Today Dijon is a university hub and a gateway to the vineyards of the Côte de Nuits and Côte de Beaune.",
    "factLabel": "Did you know?",
    "fact": "The rebuilding of the Palace of the Dukes began in 1365 under Philip the Bold.",
    "imageAlt": "The Palace of the Dukes of Burgundy on Place de la Libération in Dijon",
    "photoCredit": "Photo: cdelaitre · CC BY-SA 4.0",
    "back": "Back to Bourgogne-Franche-Comté"
  },
  "es": {
    "locale": "es_ES",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francia",
    "title": "Dijon – palacio ducal, gastronomía borgoñona y centro histórico | Europe Explorer",
    "description": "Descubre el Palacio de los Duques de Borgoña, las iglesias góticas y la ruta del Búho.",
    "kicker": "La capital de Borgoña, historia y sabor",
    "lead": "Dijon es la capital histórica de Borgoña, donde el legado ducal convive con una intensa vida cultural y gastronómica.",
    "support": "El mapa se abre en el centro histórico; los demás puntos reflejan la cobertura geográfica actual de Europe Explorer.",
    "cta": "Explorar Dijon en el mapa",
    "storyTitle": "Una ciudad marcada por su historia",
    "story": "Dijon se convirtió en el centro político de Borgoña bajo los duques Valois. El Palacio de los Duques, cuya reconstrucción comenzó en 1365 bajo Felipe el Atrevido, alberga hoy el ayuntamiento y el Museo de Bellas Artes, con las tumbas ducales. Cerca se encuentra Notre-Dame, famosa por un pequeño búho esculpido en un contrafuerte; tocarlo se ha convertido en una tradición local. Dijon también está ligada a la mostaza, el pan de especias y los vinos de Borgoña. El mercado cubierto del siglo XIX refleja la cultura gastronómica regional. Hoy Dijon es además un centro universitario y una puerta hacia los viñedos de Côte de Nuits y Côte de Beaune.",
    "factLabel": "¿Sabías que…?",
    "fact": "La reconstrucción del Palacio de los Duques comenzó en 1365 bajo Felipe el Atrevido.",
    "imageAlt": "El Palacio de los Duques de Borgoña en la Place de la Libération de Dijon",
    "photoCredit": "Photo: cdelaitre · CC BY-SA 4.0",
    "back": "Volver a Bourgogne-Franche-Comté"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bourgogne-Franche-Comté",
    "country": "France",
    "title": "Dijon – palais ducal, gastronomie bourguignonne et centre historique | Europe Explorer",
    "description": "Découvrez le palais des ducs de Bourgogne, les églises gothiques et le Parcours de la Chouette.",
    "kicker": "La capitale bourguignonne de l’histoire et du goût",
    "lead": "Dijon est la capitale historique de la Bourgogne, où l’héritage des ducs rencontre une vie culturelle et gastronomique animée.",
    "support": "La carte s’ouvre dans le centre historique ; les autres points reflètent la couverture géographique actuelle d’Europe Explorer.",
    "cta": "Explorer Dijon sur la carte",
    "storyTitle": "Une ville façonnée par son histoire",
    "story": "Dijon devient le centre politique de la Bourgogne sous les ducs de Valois. Le palais des ducs, dont la reconstruction commence en 1365 sous Philippe le Hardi, accueille aujourd’hui l’hôtel de ville et le musée des Beaux-Arts, avec les tombeaux ducaux. L’église Notre-Dame est connue pour sa petite chouette sculptée sur un contrefort, devenue un porte-bonheur local. Dijon est associée à la moutarde, au pain d’épices et aux vins de Bourgogne. Les halles couvertes du XIXe siècle illustrent la vitalité gastronomique régionale. Ville universitaire, Dijon est aussi une porte vers les vignobles de la Côte de Nuits et de la Côte de Beaune.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La reconstruction du palais des ducs commence en 1365 sous Philippe le Hardi.",
    "imageAlt": "Le palais des ducs de Bourgogne sur la place de la Libération à Dijon",
    "photoCredit": "Photo: cdelaitre · CC BY-SA 4.0",
    "back": "Retour à Bourgogne-Franche-Comté"
  },
  "it": {
    "locale": "it_IT",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francia",
    "title": "Digione – palazzo ducale, cucina borgognona e centro storico | Europe Explorer",
    "description": "Scopri il Palazzo dei Duchi di Borgogna, le chiese gotiche e il Percorso della Civetta.",
    "kicker": "La capitale della Borgogna tra storia e sapori",
    "lead": "Digione è la capitale storica della Borgogna, dove l’eredità ducale incontra una vivace scena culturale e gastronomica.",
    "support": "La mappa si apre nel centro storico; gli altri punti riflettono l’attuale copertura geografica di Europe Explorer.",
    "cta": "Esplora Dijon sulla mappa",
    "storyTitle": "Una città plasmata dalla sua storia",
    "story": "Digione divenne il centro politico della Borgogna sotto i duchi Valois. Il Palazzo dei Duchi, ricostruito dal 1365 sotto Filippo l’Ardito, ospita oggi il municipio e il Museo delle Belle Arti con le tombe ducali. La chiesa di Notre-Dame è famosa per una piccola civetta scolpita su un contrafforte, diventata un portafortuna locale. La città è legata alla senape, al pain d’épices e ai vini di Borgogna. Il mercato coperto ottocentesco racconta la cultura gastronomica regionale. Oggi Digione è un centro universitario e una porta verso i vigneti della Côte de Nuits e della Côte de Beaune.",
    "factLabel": "Lo sapevi?",
    "fact": "La ricostruzione del Palazzo dei Duchi iniziò nel 1365 sotto Filippo l’Ardito.",
    "imageAlt": "Il Palazzo dei Duchi di Borgogna in Place de la Libération a Digione",
    "photoCredit": "Photo: cdelaitre · CC BY-SA 4.0",
    "back": "Torna a Bourgogne-Franche-Comté"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Bourgogne-Franche-Comté",
    "country": "Frankrijk",
    "title": "Dijon – hertogelijk paleis, Bourgondische keuken en historische straten | Europe Explorer",
    "description": "Ontdek het paleis van de hertogen van Bourgondië, gotische kerken en de Uilenroute.",
    "kicker": "De Bourgondische hoofdstad van geschiedenis en smaak",
    "lead": "Dijon is de historische hoofdstad van Bourgondië, waar hertogelijk erfgoed samengaat met cultuur en gastronomie.",
    "support": "De kaart opent in het historische centrum; andere punten weerspiegelen de huidige geografische dekking van Europe Explorer.",
    "cta": "Ontdek Dijon op de kaart",
    "storyTitle": "Een stad gevormd door haar geschiedenis",
    "story": "Dijon werd onder de Valois-hertogen het politieke centrum van Bourgondië. Het paleis van de hertogen, waarvan de verbouwing in 1365 onder Filips de Stoute begon, huisvest nu het stadhuis en het Museum voor Schone Kunsten met de hertogelijke graven. De gotische Notre-Damekerk is bekend om een kleine uil die in een steunbeer is uitgehouwen en een lokaal gelukssymbool werd. Dijon is beroemd om mosterd, pain d’épices en Bourgondische wijnen. De overdekte markthal uit de negentiende eeuw weerspiegelt de culinaire traditie. Dijon is ook een universiteitsstad en een toegangspoort tot de wijngaarden van de Côte de Nuits en Côte de Beaune.",
    "factLabel": "Wist je dat?",
    "fact": "De verbouwing van het hertogelijk paleis begon in 1365 onder Filips de Stoute.",
    "imageAlt": "Het paleis van de hertogen van Bourgondië aan Place de la Libération in Dijon",
    "photoCredit": "Photo: cdelaitre · CC BY-SA 4.0",
    "back": "Terug naar Bourgogne-Franche-Comté"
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
