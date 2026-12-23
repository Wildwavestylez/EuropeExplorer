import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org',SLUG='/places/germany/homburg',ID='de-homburg'
const CENTER={lat:'49.3268',lon:'7.3383',zoom:'16'},LANGS=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Festungsruine_Hohenburg.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Festungsruine_Hohenburg.jpg',author:'Tom S.66',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/',width:3264,height:2176}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const T={
  "cs": {
    "locale": "cs_DE",
    "country": "Německo",
    "region": "Saarland",
    "title": "Homburg – Vaubanovo pevnostní město, pískovcové jeskyně a římské dědictví | Europe Explorer",
    "description": "Objevte Homburg v Saarlandu: zříceninu pevnosti Hohenburg, podzemní Schlossberghöhlen, římské Schwarzenacker a historické tržiště.",
    "kicker": "Saarland · město pod pevností Vaubana a nad labyrintem pískovcových jeskyní",
    "lead": "Homburg spojuje středověké hraběcí sídlo, pevnostní příběh Vaubanovy éry a podzemní svět červeného pískovce. K tomu přidává římské stopy, univerzitní život a zelené okolí Saarpfalzu.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické tržiště, Schlossberg s pevností i další místa v okolí Homburgu.",
    "cta": "Prozkoumat Homburg na mapě",
    "storyTitle": "Od hraběcího hradu k pevnosti a podzemním galeriím",
    "story": "Homburg vyrostl pod Schlossbergem, kde byla Hohenburg ve 12. století sídlem místních hrabat. Osada získala městská práva roku 1330. Po vymření hraběcího rodu připadlo město Nassau-Saarbrückenu; hrad byl opevněn a za Ludvíka XIV. přestavěn na citadelu podle plánů Vaubana. Pevnostní stavby byly strženy v letech 1697 a 1714, jejich stopu však dodnes připomíná půdorys starého města. Od roku 1981 se na kopci odkrývají a zajišťují rozsáhlé ruiny. Pod nimi se do červeného pískovce zařezávají Schlossberghöhlen, soustava galerií spojená s těžbou písku i dávnou historií hradu. Nedaleko leží Schwarzenacker, kde archeologický park představuje římsko-keltské osídlení. Dnešní Homburg spojuje historické tržiště s univerzitou, významným zdravotnickým centrem a zelenou krajinou Saarpfalzu.",
    "factLabel": "Věděli jste?",
    "fact": "Schlossberghöhlen patří podle města Homburg k největším pískovcovým jeskyním v Evropě.",
    "alt": "Zřícenina pevnosti Hohenburg na Schlossbergu nad Homburgem",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "country": "Deutschland",
    "region": "Saarland",
    "title": "Homburg – Vaubans Festungsstadt, Schlossberghöhlen und römisches Erbe | Europe Explorer",
    "description": "Entdecken Sie Homburg im Saarland: die Ruinen der Hohenburg, die Schlossberghöhlen, das Römermuseum Schwarzenacker und den historischen Marktplatz.",
    "kicker": "Saarland · Stadt unter Vaubans Festung und über einem Sandsteinlabyrinth",
    "lead": "Homburg verbindet mittelalterliche Grafengeschichte, Vaubans Festungsbau und unterirdische Gänge im roten Buntsandstein – ergänzt durch römische Spuren, Universität und viel Grün.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte den historischen Marktplatz, den Schlossberg und weitere Orte rund um Homburg.",
    "cta": "Homburg auf der Karte entdecken",
    "storyTitle": "Von der Grafenburg zur Zitadelle und in den Sandstein",
    "story": "Die Hohenburg auf dem Schlossberg war im 12. Jahrhundert Sitz der Grafen von Homburg; 1330 erhielt die Siedlung Stadtrechte. Später fiel sie an Nassau-Saarbrücken. Unter Ludwig XIV. baute Vauban die Burg zur Zitadelle aus. Die Festung wurde 1697 und 1714 geschleift, doch der Verlauf der Altstadt erinnert an diese Epoche. Seit 1981 werden die Ruinen freigelegt und gesichert. Unter dem roten Buntsandstein liegen die Schlossberghöhlen, ein Netz von Gängen, das mit früherem Sandabbau und der Geschichte des Burgbergs verbunden ist. Im nahen Schwarzenacker dokumentiert ein archäologischer Park eine römisch-keltische Etappenstadt. Heute verbindet Homburg den historischen Marktplatz mit Universität, Universitätskliniken und einer waldreichen Umgebung im Saarpfalz-Kreis.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Stadt Homburg bezeichnet die Schlossberghöhlen als die größten Buntsandsteinhöhlen Europas.",
    "alt": "Ruinen der Festung Hohenburg auf dem Schlossberg über Homburg",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_DE",
    "country": "Germany",
    "region": "Saarland",
    "title": "Homburg – Vauban fortress ruins, sandstone caves and Roman heritage | Europe Explorer",
    "description": "Explore Homburg in Saarland: Hohenburg fortress ruins, the Schlossberghöhlen caves, Roman Schwarzenacker and the historic market square.",
    "kicker": "Saarland · a town beneath Vauban’s fortress and above a sandstone labyrinth",
    "lead": "Homburg brings together a medieval comital castle, Vauban’s fortress legacy and an underground world carved into red sandstone, alongside Roman heritage and university life.",
    "support": "Explore the historic market square, the Schlossberg fortress ruins and nearby destinations on the Europe Explorer map.",
    "cta": "Explore Homburg on the map",
    "storyTitle": "From a comital castle to a citadel and sandstone galleries",
    "story": "Hohenburg Castle on the Schlossberg was the seat of the Counts of Homburg in the 12th century; the settlement received town privileges in 1330. It later passed to Nassau-Saarbrücken. Under Louis XIV, Vauban transformed the castle into a citadel. The fortress was demolished in 1697 and 1714, but the old town’s street pattern still recalls it. Since 1981, the ruins have been uncovered and secured. Beneath the red sandstone ridge lie the Schlossberghöhlen, galleries linked to historic sand extraction and the castle hill’s past. Nearby Schwarzenacker preserves traces of a Celtic-Roman settlement in its archaeological open-air museum. Today Homburg combines a historic market square with a university, major medical facilities and the wooded landscapes of the Saarpfalz district.",
    "factLabel": "Did you know?",
    "fact": "Homburg’s city website describes the Schlossberghöhlen as Europe’s largest coloured sandstone caves.",
    "alt": "Ruins of Hohenburg fortress on the Schlossberg above Homburg",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_DE",
    "country": "Alemania",
    "region": "Saarland",
    "title": "Homburg – fortaleza de Vauban, cuevas de arenisca y legado romano | Europe Explorer",
    "description": "Descubre Homburg en Saarland: las ruinas de Hohenburg, las cuevas Schlossberghöhlen, Schwarzenacker y la plaza histórica.",
    "kicker": "Saarland · ciudad bajo la fortaleza de Vauban y sobre un laberinto de arenisca",
    "lead": "Homburg reúne un castillo medieval, la historia militar de Vauban y un mundo subterráneo excavado en arenisca roja, junto con huellas romanas y vida universitaria.",
    "support": "Explora en el mapa de Europe Explorer la plaza histórica, las ruinas del Schlossberg y otros lugares cercanos.",
    "cta": "Explorar Homburg en el mapa",
    "storyTitle": "Del castillo condal a la ciudadela y las galerías",
    "story": "El castillo de Hohenburg, sobre el Schlossberg, fue residencia de los condes de Homburg en el siglo XII; el asentamiento recibió derechos de ciudad en 1330. Más tarde pasó a Nassau-Saarbrücken. Bajo Luis XIV, Vauban transformó el castillo en ciudadela. La fortaleza fue demolida en 1697 y 1714, pero el trazado del casco antiguo aún recuerda aquella etapa. Desde 1981 se excavan y consolidan las ruinas. Bajo la cresta de arenisca roja se extienden las Schlossberghöhlen, galerías vinculadas a la antigua extracción de arena y a la historia de la colina. Cerca, Schwarzenacker conserva vestigios de un asentamiento romano-celta en su parque arqueológico. Hoy Homburg combina una plaza histórica con universidad, centros médicos y los paisajes boscosos del distrito de Saarpfalz.",
    "factLabel": "¿Sabías que…?",
    "fact": "La ciudad presenta las Schlossberghöhlen como las mayores cuevas de arenisca coloreada de Europa.",
    "alt": "Ruinas de la fortaleza de Hohenburg en el Schlossberg sobre Homburg",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_DE",
    "country": "Allemagne",
    "region": "Saarland",
    "title": "Homburg – forteresse de Vauban, grottes de grès et héritage romain | Europe Explorer",
    "description": "Découvrez Homburg dans le Saarland : les ruines de Hohenburg, les grottes Schlossberghöhlen, Schwarzenacker et la place historique.",
    "kicker": "Saarland · ville sous la forteresse de Vauban et au-dessus d’un labyrinthe de grès",
    "lead": "Homburg associe un château médiéval, l’héritage militaire de Vauban et un monde souterrain creusé dans le grès rouge, avec des traces romaines et une vie universitaire.",
    "support": "Explorez la place historique, les ruines du Schlossberg et les lieux proches sur la carte Europe Explorer.",
    "cta": "Découvrir Homburg sur la carte",
    "storyTitle": "Du château des comtes à la citadelle et aux galeries",
    "story": "Le château de Hohenburg, sur le Schlossberg, était au XIIe siècle le siège des comtes de Homburg ; le bourg reçut ses franchises urbaines en 1330. Il passa ensuite aux Nassau-Sarrebruck. Sous Louis XIV, Vauban transforma le château en citadelle. La forteresse fut rasée en 1697 et 1714, mais le tracé de la vieille ville en garde la mémoire. Depuis 1981, les vestiges sont dégagés et consolidés. Sous la crête de grès rouge s’étendent les Schlossberghöhlen, des galeries liées à l’ancienne extraction du sable et à l’histoire de la colline fortifiée. À proximité, Schwarzenacker conserve les traces d’un établissement gallo-romain dans son parc archéologique. Aujourd’hui, Homburg associe une place historique, une université, un centre hospitalier et les paysages boisés du district de Saarpfalz.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La ville présente les Schlossberghöhlen comme les plus grandes grottes de grès coloré d’Europe.",
    "alt": "Ruines de la forteresse de Hohenburg sur le Schlossberg au-dessus de Homburg",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_DE",
    "country": "Germania",
    "region": "Saarland",
    "title": "Homburg – fortezza di Vauban, grotte di arenaria e memoria romana | Europe Explorer",
    "description": "Scopri Homburg nel Saarland: le rovine di Hohenburg, le grotte Schlossberghöhlen, Schwarzenacker e la piazza storica.",
    "kicker": "Saarland · città sotto la fortezza di Vauban e sopra un labirinto di arenaria",
    "lead": "Homburg unisce un castello medievale, l’eredità militare di Vauban e un mondo sotterraneo nell’arenaria rossa, accanto a tracce romane e vita universitaria.",
    "support": "Esplora sulla mappa Europe Explorer la piazza storica, le rovine dello Schlossberg e altri luoghi vicini.",
    "cta": "Scopri Homburg sulla mappa",
    "storyTitle": "Dal castello dei conti alla cittadella e alle gallerie",
    "story": "Il castello di Hohenburg, sullo Schlossberg, era nel XII secolo la sede dei conti di Homburg; l’insediamento ottenne i diritti di città nel 1330. In seguito passò ai Nassau-Saarbrücken. Sotto Luigi XIV, Vauban trasformò il castello in cittadella. La fortezza fu demolita nel 1697 e nel 1714, ma l’impianto del centro storico ne conserva il ricordo. Dal 1981 i resti vengono riportati alla luce e consolidati. Sotto la cresta di arenaria rossa si aprono le Schlossberghöhlen, gallerie legate all’antica estrazione della sabbia e alla storia del colle. Nella vicina Schwarzenacker un parco archeologico conserva le tracce di un insediamento romano-celtico. Oggi Homburg unisce la piazza storica, l’università, un polo sanitario e i paesaggi boscosi del distretto di Saarpfalz.",
    "factLabel": "Lo sapevi?",
    "fact": "Il Comune descrive le Schlossberghöhlen come le più grandi grotte di arenaria colorata d’Europa.",
    "alt": "Rovine della fortezza di Hohenburg sullo Schlossberg sopra Homburg",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_DE",
    "country": "Duitsland",
    "region": "Saarland",
    "title": "Homburg – Vaubanvesting, zandsteengrotten en Romeins erfgoed | Europe Explorer",
    "description": "Ontdek Homburg in Saarland: de ruïnes van Hohenburg, de Schlossberghöhlen, Schwarzenacker en het historische marktplein.",
    "kicker": "Saarland · stad onder Vaubans vesting en boven een labyrint van zandsteen",
    "lead": "Homburg verbindt een middeleeuws gravenkasteel, Vaubans vestinggeschiedenis en een ondergrondse wereld in rode zandsteen, naast Romeinse sporen en universitair leven.",
    "support": "Ontdek het historische marktplein, de ruïnes op de Schlossberg en andere plekken rond Homburg op de Europe Explorer-kaart.",
    "cta": "Homburg op de kaart ontdekken",
    "storyTitle": "Van gravenburcht via citadel naar ondergrondse gangen",
    "story": "De Hohenburg op de Schlossberg was in de 12e eeuw de zetel van de graven van Homburg; de nederzetting kreeg in 1330 stadsrechten. Later kwam de stad in handen van Nassau-Saarbrücken. Onder Lodewijk XIV bouwde Vauban het kasteel uit tot citadel. De vesting werd in 1697 en 1714 gesloopt, maar het stratenpatroon van de oude stad herinnert nog aan die tijd. Sinds 1981 worden de ruïnes blootgelegd en veiliggesteld. Onder de rode zandsteenrug liggen de Schlossberghöhlen, gangen die verband houden met vroegere zandwinning en de geschiedenis van de burchtheuvel. In het nabijgelegen Schwarzenacker bewaart een archeologisch park sporen van een Keltisch-Romeinse nederzetting. Vandaag combineert Homburg een marktplein met universiteit, academische ziekenhuizen en het bosrijke landschap van Saarpfalz.",
    "factLabel": "Wist je dat?",
    "fact": "De stad noemt de Schlossberghöhlen de grootste gekleurde zandsteengrotten van Europa.",
    "alt": "Ruïnes van de vesting Hohenburg op de Schlossberg boven Homburg",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequestGet({params}){const lang=LANGS.includes(params.lang)?params.lang:'en',t=T[lang],canonical=SITE+'/'+lang+SLUG;const alternates=LANGS.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join(''),languageLinks=LANGS.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Homburg','url':canonical,'description':t.description,'containedInPlace':{'@type':'AdministrativeArea','name':'Saarland'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+'/places/germany'},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+'/places/germany/saarland'},{'@type':'ListItem','position':3,'name':'Homburg','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+'/places/germany">'+esc(t.country)+'</a> · <a href="/'+lang+'/places/germany/saarland">'+esc(t.region)+'</a> · <span aria-current="page">Homburg</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${esc(t.alt)}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.alt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border-radius:4px;border:1px solid #33495b}.credit{margin:10px 0 0;color:#9aabb7;font-size:11px;line-height:1.6}.credit a{color:#d4a36f}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Homburg</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="/?view=map&country=DE&lang=${lang}&lat=${CENTER.lat}&lon=${CENTER.lon}&zoom=${CENTER.zoom}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><div class="hero-photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${esc(t.alt)}" width="${PHOTO.width}" height="${PHOTO.height}" loading="eager" decoding="async"><p class="photo-credit credit">Photo: <a href="${PHOTO.filePage}" rel="noopener noreferrer">Tom S.66 / Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="noopener noreferrer">CC BY-SA 3.0</a></p></div></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/germany">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
