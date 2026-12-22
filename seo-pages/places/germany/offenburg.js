import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/offenburg'
const DESTINATION_ID='de-offenburg'
const CENTER={lat:'48.4694',lon:'7.9430',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Offenburg_-_Innenstadt_-_Rathaus_und_Ursulas%C3%A4ule.jpg?width=1800","filePage":"https://commons.wikimedia.org/wiki/File:Offenburg_-_Innenstadt_-_Rathaus_und_Ursulas%C3%A4ule.jpg","author":"Wladyslaw Sojka","license":"Free Art License (FAL)","licenseUrl":"https://artlibre.org/licence/lal/en/"}
const REGION_PATH='/places/germany/baden-wuerttemberg'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bádensko-Württembersko",
    "country": "Německo",
    "title": "Offenburg – barokní město Ortenau a místo zrodu badenské demokracie | Europe Explorer",
    "description": "Objevte Offenburg v Ortenau: barokní radnici, Fischmarkt, kapucínský klášter i Salmen, kde roku 1847 zazněly požadavky badenského lidu.",
    "kicker": "Bádensko-Württembersko · historické město na okraji Černého lesa",
    "lead": "Offenburg spojuje barokní centrum, příběh demokratického hnutí a vinařskou krajinu Ortenau.",
    "support": "Na mapě Europe Exploreru prozkoumejte historické centrum, Salmen, kulturní místa i okolní krajinu Ortenau.",
    "cta": "Objevit Offenburg na mapě",
    "storyTitle": "Od městského požáru k demokratickému Salmenu",
    "story": "Offenburg leží v srdci Ortenau, mezi Rýnskou nížinou, vinicemi a úpatím Černého lesa. Město je písemně doloženo už před více než 850 lety a jeho poloha na křižovatce cest pomohla rozvíjet obchod i regionální správu. Roku 1689 však francouzská vojska město zničila při velkém požáru. Zkázu přežil kapucínský klášter z let 1641–1647, který dnes připomíná starší podobu města. Offenburg se znovu vystavěl a jeho centrum získalo barokní tvář: radnice z roku 1741, někdejší Königshof a malebný Fischmarkt s Löwenbrunnen z roku 1599 tvoří pozoruhodný celek. V roce 1847 se v hostinci Salmen veřejně představilo třináct požadavků badenského lidu, důležitý dokument německého demokratického hnutí. Později se Salmen stal synagogou a byl zničen během nacistického pogromu roku 1938. Dnešní Offenburg propojuje tuto vrstevnatou historii s kulturním fórem, veletrhy, vinařstvím a zelenými parky na okraji historického jádra.",
    "factLabel": "Věděli jste?",
    "fact": "V roce 1847 zde v hostinci Salmen zaznělo třináct požadavků badenského lidu, důležitý dokument německé demokracie.",
    "imageAlt": "Barokní radnice v Offenburgu a Ursulasäule na historickém náměstí",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "region": "Baden-Württemberg",
    "country": "Deutschland",
    "title": "Offenburg – Barockstadt der Ortenau und ein Ort der Demokratiegeschichte | Europe Explorer",
    "description": "Entdecke Offenburg in der Ortenau: barockes Rathaus, Fischmarkt, Kapuzinerkloster und Salmen, wo 1847 die Forderungen des badischen Volkes verkündet wurden.",
    "kicker": "Baden-Württemberg · historische Stadt am Rand des Schwarzwalds",
    "lead": "Offenburg verbindet eine barocke Altstadt, Demokratiegeschichte und die Weinlandschaft der Ortenau.",
    "support": "Entdecke auf der Europe-Explorer-Karte die Altstadt, den Salmen, Kulturorte und die Landschaft der Ortenau.",
    "cta": "Offenburg auf der Karte entdecken",
    "storyTitle": "Vom Stadtbrand zur Demokratiegeschichte im Salmen",
    "story": "Offenburg liegt im Herzen der Ortenau zwischen Rheinebene, Weinbergen und dem Fuß des Schwarzwalds. Die Stadt ist seit mehr als 850 Jahren urkundlich belegt; ihre Lage an wichtigen Verkehrswegen begünstigte Handel und regionale Verwaltung. 1689 zerstörten französische Truppen Offenburg jedoch bei einem verheerenden Stadtbrand. Als einziges Gebäude überstand das Kapuzinerkloster aus den Jahren 1641 bis 1647 die Katastrophe und erinnert bis heute an die ältere Stadt. Offenburg wurde neu aufgebaut und erhielt ein barock geprägtes Zentrum: das Rathaus von 1741, der ehemalige Königshof und der malerische Fischmarkt mit dem Löwenbrunnen von 1599 bilden ein charakteristisches Ensemble. 1847 wurden im Gasthaus Salmen die „13 Forderungen des badischen Volkes“ verkündet – ein bedeutendes Dokument der deutschen Demokratiebewegung. Später diente das Gebäude als Synagoge und wurde während des Novemberpogroms 1938 verwüstet. Heute verbindet Offenburg diese bewegte Geschichte mit Kulturforum, Messe, Weinbau und grünen Parks entlang der historischen Stadtgrenzen.",
    "factLabel": "Schon gewusst?",
    "fact": "Im Salmen wurden 1847 die „13 Forderungen des badischen Volkes“ verkündet, ein Schlüsseltext der deutschen Demokratiegeschichte.",
    "imageAlt": "Historisches Rathaus Offenburg und Ursulasäule im Stadtzentrum",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_US",
    "region": "Baden-Württemberg",
    "country": "Germany",
    "title": "Offenburg – Baroque town of Ortenau and a landmark of German democracy | Europe Explorer",
    "description": "Discover Offenburg in Ortenau: its Baroque town hall, Fischmarkt, Capuchin monastery and Salmen, where Baden’s people’s demands were proclaimed in 1847.",
    "kicker": "Baden-Württemberg · historic town by the Black Forest",
    "lead": "Offenburg brings together a Baroque centre, democratic history and the vineyard landscape of Ortenau.",
    "support": "Explore the old town, Salmen, cultural sites and the Ortenau landscape on the Europe Explorer map.",
    "cta": "Discover Offenburg on the map",
    "storyTitle": "Rebuilt town and a landmark of democracy",
    "story": "Offenburg sits at the heart of Ortenau, between the Rhine plain, vineyards and the foothills of the Black Forest. The town has been documented for more than 850 years, and its position on important routes helped shape trade and regional administration. In 1689, however, French troops destroyed Offenburg in a devastating town fire. The Capuchin monastery, built between 1641 and 1647, was the only building to survive and remains a rare link to the earlier town. Offenburg rebuilt itself with a distinctive Baroque centre: the 1741 town hall, the former Königshof and the picturesque Fischmarkt square with its 1599 Lion Fountain form a memorable architectural group. In 1847, the Salmen inn hosted the proclamation of the “13 Demands of the Baden People”, an important milestone in Germany’s democratic movement. The building later became a synagogue and was devastated during the Nazi pogrom of 1938. Today, Offenburg brings this layered past together with a lively cultural forum, trade fairs, wine-growing traditions and green parks beside the old town walls.",
    "factLabel": "Did you know?",
    "fact": "In 1847, the Salmen hosted the proclamation of the “13 Demands of the Baden People”, a milestone in German democracy.",
    "imageAlt": "Offenburg historic town hall and the Ursula column in the city centre",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "region": "Baden-Wurtemberg",
    "country": "Alemania",
    "title": "Offenburg – ciudad barroca de Ortenau y lugar clave de la democracia alemana | Europe Explorer",
    "description": "Descubre Offenburg en Ortenau: su ayuntamiento barroco, Fischmarkt, monasterio capuchino y Salmen, donde se proclamaron las demandas populares de Baden en 1847.",
    "kicker": "Baden-Wurtemberg · ciudad histórica junto a la Selva Negra",
    "lead": "Offenburg reúne un centro barroco, historia democrática y el paisaje vinícola de Ortenau.",
    "support": "Explora en el mapa de Europe Explorer el casco histórico, Salmen, espacios culturales y el paisaje de Ortenau.",
    "cta": "Descubrir Offenburg en el mapa",
    "storyTitle": "Reconstrucción y memoria democrática",
    "story": "Offenburg se encuentra en el corazón de Ortenau, entre la llanura del Rin, los viñedos y las estribaciones de la Selva Negra. La ciudad aparece documentada desde hace más de 850 años y su posición en importantes rutas favoreció el comercio y la administración regional. Sin embargo, en 1689 las tropas francesas destruyeron Offenburg en un devastador incendio. El monasterio capuchino, construido entre 1641 y 1647, fue el único edificio que sobrevivió y conserva la memoria de la ciudad anterior. Offenburg se reconstruyó con un centro de carácter barroco: el ayuntamiento de 1741, el antiguo Königshof y la pintoresca plaza Fischmarkt con la Fuente del León de 1599 forman un conjunto singular. En 1847, la posada Salmen acogió la proclamación de las «13 demandas del pueblo de Baden», un hito del movimiento democrático alemán. Más tarde fue sinagoga y quedó devastada durante el pogromo nazi de 1938. Hoy, Offenburg combina esta historia compleja con un foro cultural, ferias, tradición vinícola y parques verdes junto a las antiguas murallas.",
    "factLabel": "¿Sabías que…?",
    "fact": "En 1847, el Salmen acogió la proclamación de las «13 demandas del pueblo de Baden», un hito de la democracia alemana.",
    "imageAlt": "Ayuntamiento histórico de Offenburg y columna de Santa Úrsula",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bade-Wurtemberg",
    "country": "Allemagne",
    "title": "Offenburg – ville baroque de l’Ortenau et lieu majeur de l’histoire démocratique | Europe Explorer",
    "description": "Découvrez Offenburg en Ortenau : hôtel de ville baroque, Fischmarkt, couvent des Capucins et Salmen, où furent proclamées les revendications badoises en 1847.",
    "kicker": "Bade-Wurtemberg · ville historique aux portes de la Forêt-Noire",
    "lead": "Offenburg associe un centre baroque, l’histoire démocratique et les paysages viticoles de l’Ortenau.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, le Salmen, les lieux culturels et les paysages de l’Ortenau.",
    "cta": "Découvrir Offenburg sur la carte",
    "storyTitle": "Une ville reconstruite, témoin de la démocratie",
    "story": "Offenburg se situe au cœur de l’Ortenau, entre la plaine du Rhin, les vignobles et les contreforts de la Forêt-Noire. La ville est attestée par écrit depuis plus de 850 ans et sa position sur des voies de circulation importantes a favorisé le commerce et l’administration régionale. En 1689, les troupes françaises détruisirent pourtant Offenburg lors d’un terrible incendie. Le couvent des Capucins, construit entre 1641 et 1647, fut le seul bâtiment à survivre et constitue encore un rare témoin de l’ancienne ville. Offenburg fut reconstruite autour d’un centre baroque : l’hôtel de ville de 1741, l’ancien Königshof et la pittoresque place Fischmarkt avec sa fontaine au Lion de 1599 forment un ensemble remarquable. En 1847, l’auberge Salmen accueillit la proclamation des « 13 revendications du peuple badois », étape importante du mouvement démocratique allemand. Le bâtiment devint ensuite une synagogue, détruite lors du pogrom nazi de 1938. Aujourd’hui, Offenburg associe cette histoire à un forum culturel, des salons, la viticulture et des parcs verdoyants le long de l’ancien rempart.",
    "factLabel": "Le saviez-vous ?",
    "fact": "En 1847, le Salmen accueillit les « 13 revendications du peuple badois », un jalon de l’histoire démocratique allemande.",
    "imageAlt": "Hôtel de ville historique d’Offenburg et colonne Sainte-Ursule",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "region": "Baden-Württemberg",
    "country": "Germania",
    "title": "Offenburg – città barocca dell’Ortenau e luogo della storia democratica | Europe Explorer",
    "description": "Scopri Offenburg nell’Ortenau: municipio barocco, Fischmarkt, convento dei Cappuccini e Salmen, dove nel 1847 furono proclamate le richieste del popolo del Baden.",
    "kicker": "Baden-Württemberg · città storica ai margini della Foresta Nera",
    "lead": "Offenburg unisce un centro barocco, storia democratica e paesaggi viticoli dell’Ortenau.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico, il Salmen, i luoghi culturali e il paesaggio dell’Ortenau.",
    "cta": "Scopri Offenburg sulla mappa",
    "storyTitle": "Una città ricostruita e la memoria democratica",
    "story": "Offenburg si trova nel cuore dell’Ortenau, tra la pianura del Reno, i vigneti e le pendici della Foresta Nera. La città è documentata da oltre 850 anni e la sua posizione lungo importanti vie di comunicazione favorì il commercio e l’amministrazione regionale. Nel 1689, però, le truppe francesi distrussero Offenburg in un devastante incendio. Il convento dei Cappuccini, costruito tra il 1641 e il 1647, fu l’unico edificio a sopravvivere e conserva ancora la memoria della città più antica. Offenburg venne ricostruita con un centro di carattere barocco: il municipio del 1741, l’antico Königshof e la pittoresca piazza Fischmarkt con la Fontana del Leone del 1599 formano un insieme riconoscibile. Nel 1847 la locanda Salmen ospitò la proclamazione delle «13 richieste del popolo del Baden», una tappa importante del movimento democratico tedesco. In seguito divenne sinagoga e fu devastata durante il pogrom nazista del 1938. Oggi Offenburg unisce questa storia stratificata a un forum culturale, fiere, tradizione vinicola e parchi verdi lungo le antiche mura.",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 1847 il Salmen ospitò la proclamazione delle «13 richieste del popolo del Baden», una tappa della democrazia tedesca.",
    "imageAlt": "Municipio storico di Offenburg e colonna di Sant’Orsola",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Baden-Württemberg",
    "country": "Duitsland",
    "title": "Offenburg – barokstad in de Ortenau en plek uit de Duitse democratiegeschiedenis | Europe Explorer",
    "description": "Ontdek Offenburg in de Ortenau: het barokke stadhuis, Fischmarkt, Kapucijnenklooster en Salmen, waar in 1847 de eisen van het Badense volk werden verkondigd.",
    "kicker": "Baden-Württemberg · historische stad aan de rand van het Zwarte Woud",
    "lead": "Offenburg verbindt een barok centrum, democratische geschiedenis en het wijnlandschap van de Ortenau.",
    "support": "Verken op de Europe Explorer-kaart de oude binnenstad, Salmen, culturele plekken en het landschap van de Ortenau.",
    "cta": "Ontdek Offenburg op de kaart",
    "storyTitle": "Herbouwd en verbonden met democratische geschiedenis",
    "story": "Offenburg ligt in het hart van de Ortenau, tussen de Rijnvlakte, wijngaarden en de uitlopers van het Zwarte Woud. De stad wordt al meer dan 850 jaar in documenten genoemd en haar ligging aan belangrijke routes bevorderde handel en regionaal bestuur. In 1689 verwoestten Franse troepen Offenburg echter tijdens een grote stadsbrand. Het Kapucijnenklooster uit 1641–1647 was het enige gebouw dat de ramp overleefde en herinnert nog aan de oudere stad. Offenburg werd herbouwd met een barok centrum: het stadhuis uit 1741, het voormalige Königshof en het schilderachtige Fischmarkt met de Leeuwenfontein uit 1599 vormen een karakteristiek geheel. In 1847 werden in herberg Salmen de „13 eisen van het Badense volk” bekendgemaakt, een belangrijke stap in de Duitse democratische beweging. Later werd het gebouw een synagoge en tijdens de nazistische pogrom van 1938 verwoest. Tegenwoordig verbindt Offenburg dit gelaagde verleden met een levendig cultuurforum, beurzen, wijnbouwtraditie en groene parken langs de oude stadsmuren.",
    "factLabel": "Wist je dat?",
    "fact": "In 1847 werden in de Salmen de „13 eisen van het Badense volk” bekendgemaakt, een mijlpaal in de Duitse democratie.",
    "imageAlt": "Historisch stadhuis van Offenburg en de Ursulazuil in het centrum",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Offenburg','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'Baden-Württemberg, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Offenburg','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Offenburg</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Offenburg</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="2848" height="2000" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
