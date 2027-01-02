import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG="/places/france/montlucon"
const DESTINATION_ID="fr-montlucon"
const CENTER={"lat":"46.34006","lon":"2.60355","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
// Wikimedia Commons attribution verified: Regissierra; released into the public domain.
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Ch%C3%A2teau_montlu%C3%A7on.JPG?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_montlu%C3%A7on.JPG","author":"Regissierra","license":"Public domain","licenseUrl":"https://creativecommons.org/publicdomain/mark/1.0/","width":1600,"height":1200}
const REGION_PATH="/places/france/auvergne-rhone-alpes"
const COUNTRY_PATH="/places/france"
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Montluçon","Montlucon","Montluçon, France","Montluçon, Allier","Montluçon, Auvergne-Rhône-Alpes"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Francie",
    "title": "Montluçon – hrad Bourbonů nad středověkým městem | Europe Explorer",
    "description": "Objevte Montluçon, historické město nad řekou Cher, jehož středověké uličky vyrůstají kolem hradu vévodů z Bourbonu.",
    "kicker": "Středověké město pod hradem Bourbonů",
    "lead": "Montluçon se rozvíjelo kolem skalního hradu vévodů z Bourbonu. Pod jeho věžemi se zachovalo historické jádro s hrázděnými domy, kostely a stopami někdejších městských hradeb.",
    "support": "Mapa vás provede horním městem, kolem hradu Bourbonů, historických domů, kostelů Saint-Pierre a Notre-Dame i zahrady Jardin Wilson.",
    "cta": "Prozkoumat Montluçon na mapě",
    "storyTitle": "Město, které vyrůstalo ve stínu bourbon­ského hradu",
    "factLabel": "Věděli jste?",
    "fact": "Středověké hradby Montluçonu měly čtyřicet věží a čtyři brány; jejich někdejší trasu dnes připomínají bulváry Courtais a Carnot.",
    "imageAlt": "Hrad vévodů z Bourbonu v Montluçon",
    "back": "Zpět do Auvergne-Rhône-Alpes",
    "story": "Montluçon se zvedá nad řekou Cher a jeho historické jádro vyrůstá kolem hradu vévodů z Bourbonu. Pevnost stojí na skalním ostrohu a její podoba se utvářela po několik staletí. Vévodové z Bourbonu zde měli důležité sídlo; stavbu dokončoval v 15. století Ludvík II. se svými syny. Město chránily mohutné hradby se čtyřiceti věžemi a čtyřmi vstupními branami. Jejich někdejší obrys dnes připomínají bulváry Courtais a Carnot. V uličkách pod hradem se zachovaly hrázděné domy z 15. a 16. století, kostely Saint-Pierre a Notre-Dame i zahrada Jardin Wilson. Samotný hrad později sloužil jako soud, divadlo, kavárna i kasárna; dnes je kulturním místem s výstavami. Montluçon propojuje středověkou pevnost, městské řemeslo a proměnlivý příběh bourbon­ské rezidence."
  },
  "de": {
    "locale": "de_DE",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankreich",
    "title": "Montluçon – das Schloss der Bourbonen über der mittelalterlichen Stadt | Europe Explorer",
    "description": "Entdecken Sie Montluçon am Cher, dessen mittelalterliche Gassen sich rund um das Schloss der Herzöge von Bourbon erstrecken.",
    "kicker": "Mittelalterliche Stadt unter dem Schloss der Bourbonen",
    "lead": "Montluçon entwickelte sich rund um die Felsenburg der Herzöge von Bourbon. Unter ihren Türmen blieb eine Altstadt mit Fachwerkhäusern, Kirchen und Spuren der einstigen Stadtmauer erhalten.",
    "support": "Die Karte führt durch die Oberstadt, vorbei am Schloss der Bourbonen, historischen Häusern, den Kirchen Saint-Pierre und Notre-Dame sowie dem Jardin Wilson.",
    "cta": "Montluçon auf der Karte entdecken",
    "storyTitle": "Eine Stadt im Schatten der Burg der Bourbonen",
    "factLabel": "Schon gewusst?",
    "fact": "Die mittelalterliche Stadtmauer von Montluçon besaß vierzig Türme und vier Tore; ihr Verlauf ist heute noch an den Boulevards de Courtais und Carnot erkennbar.",
    "imageAlt": "Schloss der Herzöge von Bourbon in Montluçon",
    "back": "Zurück nach Auvergne-Rhône-Alpes",
    "story": "Montluçon erhebt sich über dem Cher; die Altstadt wuchs rund um das Schloss der Herzöge von Bourbon. Die auf einem Felsvorsprung errichtete Festung entstand über mehrere Jahrhunderte. Die Bourbonen nutzten sie als wichtige Residenz; im 15. Jahrhundert wurde der Bau unter Ludwig II. und seinen Söhnen vollendet. Stadtmauern mit vierzig Türmen und vier Toren schützten die mittelalterliche Stadt. Ihr Verlauf ist noch an den Boulevards de Courtais und Carnot zu erkennen. In den Gassen stehen Fachwerkhäuser aus dem 15. und 16. Jahrhundert, die Kirchen Saint-Pierre und Notre-Dame sowie der Jardin Wilson. Das Schloss diente später als Gericht, Theater, Café und Kaserne; heute ist es ein Kulturort mit Ausstellungen. Montluçon verbindet Festungsarchitektur und wechselvolle Stadtgeschichte."
  },
  "en": {
    "locale": "en_GB",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Montluçon – the Bourbon castle above a medieval town | Europe Explorer",
    "description": "Discover Montluçon on the Cher, where medieval streets gather around the castle of the Dukes of Bourbon.",
    "kicker": "A medieval town beneath the Bourbon castle",
    "lead": "Montluçon grew around the rocky castle of the Dukes of Bourbon. Beneath its towers, the old town preserves half-timbered houses, historic churches and traces of its former walls.",
    "support": "The map guides you through the upper town, past the Bourbon castle, historic houses, Saint-Pierre and Notre-Dame churches and Jardin Wilson.",
    "cta": "Explore Montluçon on the map",
    "storyTitle": "A town shaped in the shadow of the Bourbon castle",
    "factLabel": "Did you know?",
    "fact": "Montluçon’s medieval walls had forty towers and four gates; their former line can still be traced in Boulevards de Courtais and Carnot.",
    "imageAlt": "The castle of the Dukes of Bourbon in Montluçon",
    "back": "Back to Auvergne-Rhône-Alpes",
    "story": "Montluçon rises above the River Cher, with its old town gathered around the castle of the Dukes of Bourbon. Built on a rocky spur, the fortress took shape over several centuries. The Bourbons used it as an important residence, and construction was completed in the fifteenth century under Louis II and his sons. Medieval walls with forty towers and four gates defended the town; their outline can still be traced in Boulevards de Courtais and Carnot. The lanes below the castle preserve half-timbered houses from the fifteenth and sixteenth centuries, alongside Saint-Pierre and Notre-Dame churches and Jardin Wilson. The castle later served as a courthouse, theatre, café and barracks; today it is a cultural venue with exhibitions. Montluçon brings together a medieval stronghold and a layered urban story."
  },
  "es": {
    "locale": "es_ES",
    "region": "Auvernia-Ródano-Alpes",
    "country": "Francia",
    "title": "Montluçon – el castillo de Borbón sobre una ciudad medieval | Europe Explorer",
    "description": "Descubre Montluçon, junto al Cher, donde las calles medievales se agrupan alrededor del castillo de los duques de Borbón.",
    "kicker": "Una ciudad medieval bajo el castillo de Borbón",
    "lead": "Montluçon creció alrededor del castillo roquero de los duques de Borbón. Bajo sus torres, el casco antiguo conserva casas con entramado de madera, iglesias históricas y huellas de las antiguas murallas.",
    "support": "El mapa te guía por la ciudad alta, el castillo de Borbón, las casas históricas, las iglesias de Saint-Pierre y Notre-Dame y el jardín Wilson.",
    "cta": "Explorar Montluçon en el mapa",
    "storyTitle": "Una ciudad nacida a la sombra del castillo de Borbón",
    "factLabel": "¿Sabías que…?",
    "fact": "Las murallas medievales de Montluçon tenían cuarenta torres y cuatro puertas; su antiguo trazado aún se reconoce en los bulevares de Courtais y Carnot.",
    "imageAlt": "Castillo de los duques de Borbón en Montluçon",
    "back": "Volver a Auvernia-Ródano-Alpes",
    "story": "Montluçon se alza sobre el río Cher y su casco antiguo creció alrededor del castillo de los duques de Borbón. La fortaleza, asentada sobre un espolón rocoso, tomó forma a lo largo de varios siglos. Los Borbones la utilizaron como residencia importante y la construcción se completó en el siglo XV bajo Luis II y sus hijos. Murallas con cuarenta torres y cuatro puertas protegían la ciudad; su trazado aún se reconoce en los bulevares de Courtais y Carnot. En las calles bajo el castillo se conservan casas con entramado de madera de los siglos XV y XVI, las iglesias de Saint-Pierre y Notre-Dame y el jardín Wilson. El castillo fue después tribunal, teatro, café y cuartel; hoy es un espacio cultural con exposiciones. Montluçon reúne fortaleza medieval e historia urbana cambiante."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Montluçon – le château des Bourbons au-dessus de la cité médiévale | Europe Explorer",
    "description": "Découvrez Montluçon, sur les rives du Cher, dont les ruelles médiévales s’organisent autour du château des ducs de Bourbon.",
    "kicker": "Une cité médiévale au pied du château des Bourbons",
    "lead": "Montluçon s’est développée autour du château perché des ducs de Bourbon. Sous ses tours, le centre ancien conserve des maisons à colombages, des églises et des traces des anciennes fortifications.",
    "support": "La carte vous conduit dans la ville haute, du château des Bourbons aux demeures anciennes, aux églises Saint-Pierre et Notre-Dame et au jardin Wilson.",
    "cta": "Explorer Montluçon sur la carte",
    "storyTitle": "Une ville façonnée à l’ombre du château des Bourbons",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les remparts médiévaux de Montluçon comptaient quarante tours et quatre portes ; leur tracé se lit encore dans les boulevards de Courtais et Carnot.",
    "imageAlt": "Château des ducs de Bourbon à Montluçon",
    "back": "Retour en Auvergne-Rhône-Alpes",
    "story": "Montluçon domine le Cher et son centre ancien s’est développé autour du château des ducs de Bourbon. Édifiée sur un éperon rocheux, la forteresse a pris forme au fil de plusieurs siècles. Les Bourbons en firent une résidence importante ; sa construction fut achevée au XVe siècle sous Louis II et ses fils. Des remparts comptant quarante tours et quatre portes protégeaient la ville ; leur tracé se devine encore dans les boulevards de Courtais et Carnot. Les ruelles conservent des maisons à colombages des XVe et XVIe siècles, les églises Saint-Pierre et Notre-Dame et le jardin Wilson. Le château servit ensuite de tribunal, de théâtre, de café puis de caserne ; il accueille aujourd’hui des expositions et des activités culturelles. Montluçon associe forteresse médiévale et histoire urbaine vivante."
  },
  "it": {
    "locale": "it_IT",
    "region": "Alvernia-Rodano-Alpi",
    "country": "Francia",
    "title": "Montluçon – il castello dei Borbone sopra la città medievale | Europe Explorer",
    "description": "Scopri Montluçon, sul Cher, dove le strade medievali si raccolgono intorno al castello dei duchi di Borbone.",
    "kicker": "Una città medievale ai piedi del castello dei Borbone",
    "lead": "Montluçon si sviluppò intorno al castello roccioso dei duchi di Borbone. Sotto le sue torri il centro storico conserva case a graticcio, chiese antiche e tracce delle mura cittadine.",
    "support": "La mappa ti guida nella città alta, dal castello dei Borbone alle dimore storiche, alle chiese di Saint-Pierre e Notre-Dame e al giardino Wilson.",
    "cta": "Esplora Montluçon sulla mappa",
    "storyTitle": "Una città cresciuta all’ombra del castello dei Borbone",
    "factLabel": "Lo sapevi?",
    "fact": "Le mura medievali di Montluçon avevano quaranta torri e quattro porte; il loro tracciato si riconosce ancora nei boulevard de Courtais e Carnot.",
    "imageAlt": "Castello dei duchi di Borbone a Montluçon",
    "back": "Torna in Alvernia-Rodano-Alpi",
    "story": "Montluçon domina il fiume Cher e il centro storico si sviluppò intorno al castello dei duchi di Borbone. Costruita su uno sperone roccioso, la fortezza prese forma nell’arco di diversi secoli. I Borbone la usarono come residenza importante; la costruzione fu completata nel XV secolo sotto Luigi II e i suoi figli. Mura medievali con quaranta torri e quattro porte proteggevano la città; il loro tracciato si riconosce ancora nei boulevard de Courtais e Carnot. Nei vicoli si conservano case a graticcio dei secoli XV e XVI, le chiese di Saint-Pierre e Notre-Dame e il giardino Wilson. In seguito il castello fu tribunale, teatro, caffè e caserma; oggi ospita mostre e attività culturali. Montluçon unisce una fortezza medievale a una storia urbana ricca di trasformazioni."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankrijk",
    "title": "Montluçon – het kasteel van Bourbon boven een middeleeuwse stad | Europe Explorer",
    "description": "Ontdek Montluçon aan de Cher, waar middeleeuwse straten samenkomen rond het kasteel van de hertogen van Bourbon.",
    "kicker": "Een middeleeuwse stad onder het kasteel van Bourbon",
    "lead": "Montluçon groeide rond het rotskasteel van de hertogen van Bourbon. Onder de torens bewaart de oude stad vakwerkhuizen, historische kerken en sporen van de vroegere stadsmuren.",
    "support": "De kaart leidt door de bovenstad, langs het kasteel van Bourbon, historische huizen, de kerken Saint-Pierre en Notre-Dame en de tuin Jardin Wilson.",
    "cta": "Ontdek Montluçon op de kaart",
    "storyTitle": "Een stad gevormd in de schaduw van het kasteel van Bourbon",
    "factLabel": "Wist je dat?",
    "fact": "De middeleeuwse muren van Montluçon hadden veertig torens en vier poorten; de oude lijn is nog te volgen langs de boulevards de Courtais en Carnot.",
    "imageAlt": "Kasteel van de hertogen van Bourbon in Montluçon",
    "back": "Terug naar Auvergne-Rhône-Alpes",
    "story": "Montluçon kijkt uit over de rivier de Cher; de oude stad groeide rond het kasteel van de hertogen van Bourbon. De vesting op een rotsachtige uitloper kreeg in de loop van eeuwen haar vorm. De Bourbons gebruikten haar als belangrijke residentie; de bouw werd in de vijftiende eeuw onder Lodewijk II en zijn zonen voltooid. Stadsmuren met veertig torens en vier poorten beschermden de stad; het verloop is nog te herkennen in de boulevards de Courtais en Carnot. In de straten staan vakwerkhuizen uit de vijftiende en zestiende eeuw, de kerken Saint-Pierre en Notre-Dame en de tuin Jardin Wilson. Het kasteel diende later als rechtbank, theater, café en kazerne; tegenwoordig is het een culturele locatie met tentoonstellingen. Montluçon verbindt een middeleeuwse vesting met een veelzijdige stadsgeschiedenis."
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
