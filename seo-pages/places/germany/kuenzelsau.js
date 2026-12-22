import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/kuenzelsau'
const DESTINATION_ID='de-kuenzelsau'
const CENTER={lat:'49.2793',lon:'9.6915',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Landappbw_174404_1818_Schloss_Bartenau_K%C3%BCnzelsau.jpg?width=1800","filePage":"https://commons.wikimedia.org/wiki/File:Landappbw_174404_1818_Schloss_Bartenau_K%C3%BCnzelsau.jpg","author":"EBIK08 (LandApp BW)","license":"CC0 1.0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/"}
const REGION_PATH='/places/germany/baden-wuerttemberg'='/places/germany/baden-wuerttemberg'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bádensko-Württembersko",
    "country": "Německo",
    "title": "Künzelsau – historické město v údolí Kocheru a sídlo Hohenlohe | Europe Explorer",
    "description": "Objevte Künzelsau: zámek Bartenau, staré město, Johanneskirche, muzea Würth i malebné údolí Kocheru v Hohenlohe.",
    "kicker": "Bádensko-Württembersko · historické město v údolí Kocheru",
    "lead": "Künzelsau se vine údolím řeky Kocher a spojuje středověké uličky, někdejší rezidenci rodu Hohenlohe a současnou kulturní i průmyslovou energii regionu.",
    "support": "Prozkoumejte zámek Bartenau, historické centrum, kostel sv. Jana i muzea Würth na mapě Europe Exploreru.",
    "cta": "Objevit Künzelsau na mapě",
    "storyTitle": "Město v údolí, kde se potkává historie a současnost",
    "story": "Künzelsau se poprvé připomíná kolem roku 1098, kdy se malá osada soustředila kolem již existujícího kostela sv. Jana. Z tržního místa v údolí Kocheru se postupně stalo město, jehož dějiny utvářelo několik vrchností a rodů Hohenlohe. Zámek Bartenau vznikl v letech 1679 až 1691 na místě středověkého vodního hradu jako rezidence hraběte Johanna Ludwiga. Dnes slouží jako gymnázium s internátem a jeho interiéry nejsou běžně přístupné. Staré město si uchovalo historické domy, uličky i starou radnici; kostel sv. Jana ukrývá umělecká díla Leonharda Kerna a rodiny Sommerových. Künzelsau je zároveň moderním centrem Hohenlohe, kde se průmyslová tradice propojuje s kulturou Würthových muzeí, výstavami a krajinou Kocheru, kterou lze objevovat pěšky či na kole.",
    "factLabel": "Věděli jste?",
    "fact": "Künzelsau je poprvé písemně doloženo kolem roku 1098; tehdejší osada se rozvíjela kolem kostela sv. Jana.",
    "imageAlt": "Zámek Bartenau v historickém centru Künzelsau",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "region": "Baden-Württemberg",
    "country": "Deutschland",
    "title": "Künzelsau – historische Stadt im Kochertal und Hohenlohe-Kreisstadt | Europe Explorer",
    "description": "Entdecke Künzelsau mit Schloss Bartenau, Altstadt, Johanneskirche, Würth-Museen und der reizvollen Landschaft des Kochertals.",
    "kicker": "Baden-Württemberg · historische Stadt im Kochertal",
    "lead": "Künzelsau schmiegt sich ins Kochertal und verbindet mittelalterliche Gassen, die einstige Residenz der Hohenloher und die heutige Kultur- und Wirtschaftskraft der Region.",
    "support": "Erkunde Schloss Bartenau, die Altstadt, die Johanneskirche und die Würth-Museen auf der Europe-Explorer-Karte.",
    "cta": "Künzelsau auf der Karte entdecken",
    "storyTitle": "Eine Stadt im Tal zwischen Geschichte und Gegenwart",
    "story": "Künzelsau wird erstmals um 1098 erwähnt, als sich eine kleine Siedlung um die bereits bestehende Johanneskirche gebildet hatte. Aus dem Marktort im Kochertal entwickelte sich eine Stadt, deren Geschichte von mehreren Herrschaften und dem Haus Hohenlohe geprägt wurde. Schloss Bartenau entstand von 1679 bis 1691 anstelle einer mittelalterlichen Wasserburg als Residenz Graf Johann Ludwigs. Heute beherbergt es ein Gymnasium mit Internat; die Innenräume sind nicht öffentlich zugänglich. Die Altstadt bewahrt historische Häuser, Gassen und das Alte Rathaus. In der Johanneskirche finden sich Kunstwerke von Leonhard Kern und der Familie Sommer. Zugleich ist Künzelsau ein modernes Zentrum Hohenlohes: Die Würth-Museen, das Carmen Würth Forum und die wirtschaftliche Dynamik ergänzen das historische Stadtbild. Das Kochertal lässt sich auf Wanderwegen und dem Kocher-Jagst-Radweg entdecken.",
    "factLabel": "Schon gewusst?",
    "fact": "Künzelsau wurde um 1098 erstmals schriftlich erwähnt; die frühe Siedlung lag rund um die Johanneskirche.",
    "imageAlt": "Schloss Bartenau in der historischen Altstadt von Künzelsau",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_US",
    "region": "Baden-Württemberg",
    "country": "Germany",
    "title": "Künzelsau – historic town in the Kocher Valley and Hohenlohe capital | Europe Explorer",
    "description": "Explore Künzelsau: Bartenau Castle, the old town, St John’s Church, the Würth museums and the scenic Kocher Valley in Hohenlohe.",
    "kicker": "Baden-Württemberg · historic town in the Kocher Valley",
    "lead": "Künzelsau follows the Kocher Valley, bringing together medieval lanes, the former Hohenlohe residence and the region’s contemporary cultural and industrial spirit.",
    "support": "Discover Bartenau Castle, the historic centre, St John’s Church and the Würth museums on the Europe Explorer map.",
    "cta": "Discover Künzelsau on the map",
    "storyTitle": "A valley town where history meets the present",
    "story": "Künzelsau is first recorded around 1098, when a small settlement had gathered around the already existing Church of St John. The market town in the Kocher Valley grew into a place shaped by several ruling families and the House of Hohenlohe. Bartenau Castle was built between 1679 and 1691 on the site of a medieval moated castle as the residence of Count Johann Ludwig. Today it houses a grammar school and boarding school, so its interiors are not generally open to visitors. The old town retains historic houses, narrow streets and the Old Town Hall; St John’s Church contains works by Leonhard Kern and the Sommer family. Künzelsau is also a modern regional centre, where industry meets culture in the Würth museums and Carmen Würth Forum. The surrounding Kocher Valley invites exploration on foot and along the Kocher-Jagst cycle route.",
    "factLabel": "Did you know?",
    "fact": "Künzelsau was first documented around 1098, with its early settlement clustered around St John’s Church.",
    "imageAlt": "Bartenau Castle in the historic centre of Künzelsau",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "region": "Baden-Wurtemberg",
    "country": "Alemania",
    "title": "Künzelsau – ciudad histórica del valle del Kocher y capital de Hohenlohe | Europe Explorer",
    "description": "Descubre Künzelsau: el castillo de Bartenau, el casco antiguo, la iglesia de San Juan, los museos Würth y el valle del Kocher.",
    "kicker": "Baden-Wurtemberg · ciudad histórica en el valle del Kocher",
    "lead": "Künzelsau se extiende por el valle del Kocher y combina callejuelas medievales, la antigua residencia de los Hohenlohe y la energía cultural e industrial actual de la región.",
    "support": "Explora el castillo de Bartenau, el centro histórico, la iglesia de San Juan y los museos Würth en el mapa de Europe Explorer.",
    "cta": "Explorar Künzelsau en el mapa",
    "storyTitle": "Una ciudad del valle donde se encuentran pasado y presente",
    "story": "Künzelsau aparece documentada por primera vez hacia 1098, cuando un pequeño asentamiento se agrupaba alrededor de la iglesia de San Juan, ya existente. De aquel mercado del valle del Kocher surgió una ciudad marcada por distintas señorías y por la casa de Hohenlohe. El castillo de Bartenau se construyó entre 1679 y 1691 sobre una antigua fortaleza con foso como residencia del conde Johann Ludwig. Hoy alberga un instituto y un internado, por lo que sus interiores no suelen estar abiertos al público. El casco antiguo conserva casas históricas, callejuelas y el antiguo ayuntamiento; la iglesia de San Juan guarda obras de Leonhard Kern y de la familia Sommer. Künzelsau es también un centro moderno de Hohenlohe, donde la industria convive con la cultura de los museos Würth y el Carmen Würth Forum. El valle invita a pasear y recorrer la ruta ciclista Kocher-Jagst.",
    "factLabel": "¿Sabías que…?",
    "fact": "Künzelsau se menciona por primera vez hacia 1098, cuando el asentamiento se agrupaba alrededor de la iglesia de San Juan.",
    "imageAlt": "Castillo de Bartenau en el centro histórico de Künzelsau",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bade-Wurtemberg",
    "country": "Allemagne",
    "title": "Künzelsau – ville historique de la vallée du Kocher et capitale du Hohenlohe | Europe Explorer",
    "description": "Découvrez Künzelsau : château de Bartenau, vieille ville, église Saint-Jean, musées Würth et paysages de la vallée du Kocher.",
    "kicker": "Bade-Wurtemberg · ville historique dans la vallée du Kocher",
    "lead": "Künzelsau épouse la vallée du Kocher et associe ruelles médiévales, ancienne résidence des Hohenlohe et dynamisme culturel et industriel contemporain.",
    "support": "Explorez le château de Bartenau, le centre historique, l’église Saint-Jean et les musées Würth sur la carte Europe Explorer.",
    "cta": "Découvrir Künzelsau sur la carte",
    "storyTitle": "Une ville de vallée entre héritage et modernité",
    "story": "Künzelsau est mentionnée pour la première fois vers 1098, lorsqu’un petit village s’organisait autour de l’église Saint-Jean déjà existante. De ce bourg marchand dans la vallée du Kocher est née une ville marquée par plusieurs seigneuries et par la maison de Hohenlohe. Le château de Bartenau fut construit entre 1679 et 1691 à l’emplacement d’un château médiéval entouré d’eau, pour servir de résidence au comte Johann Ludwig. Il accueille aujourd’hui un lycée et un internat ; ses intérieurs ne sont pas ouverts au public. La vieille ville conserve maisons anciennes, ruelles et ancien hôtel de ville. L’église Saint-Jean abrite des œuvres de Leonhard Kern et de la famille Sommer. Künzelsau est aussi un centre moderne du Hohenlohe, où l’industrie côtoie les musées Würth et le Carmen Würth Forum. La vallée se découvre à pied ou à vélo sur l’itinéraire Kocher-Jagst.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Künzelsau est mentionnée pour la première fois vers 1098, autour de l’église Saint-Jean.",
    "imageAlt": "Château de Bartenau dans le centre historique de Künzelsau",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "region": "Baden-Württemberg",
    "country": "Germania",
    "title": "Künzelsau – città storica nella valle del Kocher e capoluogo dell’Hohenlohe | Europe Explorer",
    "description": "Scopri Künzelsau: il castello di Bartenau, il centro storico, la chiesa di San Giovanni, i musei Würth e la valle del Kocher.",
    "kicker": "Baden-Württemberg · città storica nella valle del Kocher",
    "lead": "Künzelsau segue il corso della valle del Kocher e unisce vicoli medievali, l’antica residenza degli Hohenlohe e l’attuale vitalità culturale e industriale della regione.",
    "support": "Esplora il castello di Bartenau, il centro storico, la chiesa di San Giovanni e i musei Würth sulla mappa Europe Explorer.",
    "cta": "Scopri Künzelsau sulla mappa",
    "storyTitle": "Una città di valle tra storia e presente",
    "story": "Künzelsau è citata per la prima volta intorno al 1098, quando un piccolo insediamento si sviluppava attorno alla già esistente chiesa di San Giovanni. Dal mercato nella valle del Kocher nacque una città segnata da diverse signorie e dalla casata degli Hohenlohe. Il castello di Bartenau fu costruito tra il 1679 e il 1691 sul sito di una fortezza medievale circondata dall’acqua, come residenza del conte Johann Ludwig. Oggi ospita un liceo e un convitto, quindi gli interni non sono normalmente visitabili. Il centro storico conserva case antiche, vicoli e il vecchio municipio; la chiesa di San Giovanni custodisce opere di Leonhard Kern e della famiglia Sommer. Künzelsau è anche un moderno centro regionale, dove industria e cultura si incontrano nei musei Würth e nel Carmen Würth Forum. La valle si esplora a piedi o lungo la pista ciclabile Kocher-Jagst.",
    "factLabel": "Lo sapevi?",
    "fact": "Künzelsau è documentata per la prima volta intorno al 1098, con il primo nucleo vicino alla chiesa di San Giovanni.",
    "imageAlt": "Castello di Bartenau nel centro storico di Künzelsau",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Baden-Württemberg",
    "country": "Duitsland",
    "title": "Künzelsau – historische stad in het Kocherdal en hoofdstad van Hohenlohe | Europe Explorer",
    "description": "Ontdek Künzelsau: kasteel Bartenau, de oude binnenstad, de Sint-Janskerk, Würth-musea en het schilderachtige Kocherdal.",
    "kicker": "Baden-Württemberg · historische stad in het Kocherdal",
    "lead": "Künzelsau volgt het dal van de Kocher en verbindt middeleeuwse straatjes, de voormalige residentie van de Hohenlohe en de moderne culturele en industriële dynamiek van de regio.",
    "support": "Verken kasteel Bartenau, het historische centrum, de Sint-Janskerk en de Würth-musea op de Europe Explorer-kaart.",
    "cta": "Ontdek Künzelsau op de kaart",
    "storyTitle": "Een dalstad waar verleden en heden samenkomen",
    "story": "Künzelsau wordt rond 1098 voor het eerst genoemd, toen een kleine nederzetting zich groepeerde rond de al bestaande Sint-Janskerk. Uit de marktplaats in het Kocherdal groeide een stad die werd gevormd door verschillende machthebbers en het huis Hohenlohe. Kasteel Bartenau werd tussen 1679 en 1691 gebouwd op de plek van een middeleeuwse waterburcht als residentie van graaf Johann Ludwig. Tegenwoordig huisvest het een gymnasium met internaat; de interieurs zijn niet vrij toegankelijk. De oude stad heeft historische huizen, smalle straatjes en het oude raadhuis behouden. De Sint-Janskerk bezit kunstwerken van Leonhard Kern en de familie Sommer. Künzelsau is ook een modern regionaal centrum, waar industrie en cultuur samenkomen in de Würth-musea en het Carmen Würth Forum. Het Kocherlandschap is te ontdekken via wandelpaden en de Kocher-Jagst-fietsroute.",
    "factLabel": "Wist je dat?",
    "fact": "Künzelsau wordt rond 1098 voor het eerst schriftelijk genoemd, met de vroege nederzetting bij de Sint-Janskerk.",
    "imageAlt": "Kasteel Bartenau in de historische binnenstad van Künzelsau",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Künzelsau','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'Baden-Württemberg, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Künzelsau','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Künzelsau</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Künzelsau</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="2848" height="2000" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
