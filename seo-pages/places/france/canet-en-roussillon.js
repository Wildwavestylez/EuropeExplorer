import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'
const SITE='https://europe-explorer.org'
const SLUG='/places/france/canet-en-roussillon'
const DESTINATION_ID='fr-canet-en-roussillon'
const CENTER={lat:'42.7057751',lon:'3.0088109',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/%C3%89glise_Saint-Jacques_de_Canet-en-Roussillon_-_Fa%C3%A7ade_est.jpg/1280px-%C3%89glise_Saint-Jacques_de_Canet-en-Roussillon_-_Fa%C3%A7ade_est.jpg',filePage:'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint-Jacques_de_Canet-en-Roussillon_-_Fa%C3%A7ade_est.jpg',author:'Ville de Canet-en-Roussillon',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
const REGION_PATH='/places/france/occitanie'
const COUNTRY_PATH='/places/france'
const ALIASES=['Canet-en-Roussillon','Canet en Roussillon','Canet de Rosselló','Canet, Pyrénées-Orientales','Canet, Occitanie','Canet-en-Roussillon, France']
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Occitanie",
    "country": "Francie",
    "title": "Canet-en-Roussillon – vikomtský hrad a pobřeží laguny | Europe Explorer",
    "description": "Poznejte Canet-en-Roussillon: středověké sídlo vikomtů, gotický kostel Saint-Jacques a chráněnou lagunu u Středozemního moře.",
    "kicker": "Starý přístav, vikomtský hrad a živá středomořská laguna",
    "lead": "Canet-en-Roussillon má dvě tváře: historickou obec kolem hradu a kostela Saint-Jacques a dlouhé pobřeží, kde se moře potkává s lagunou.",
    "support": "Mapa Europe Explorer vás zavede do starého Canetu kolem náměstí Saint-Jacques, hradu Vicomtal i k pobřežním zajímavostem.",
    "cta": "Prozkoumat Canet na mapě",
    "factLabel": "Věděli jste?",
    "fact": "V roce 1415 přijal hrad Canet císaře Zikmunda, který se v Roussillonu setkal s aragonským králem Ferdinandem a avignonským papežem Benediktem XIII.",
    "storyTitle": "Od středověkého obchodního přístavu k laguně chráněných ptáků",
    "imageAlt": "Východní průčelí gotického kostela Saint-Jacques na náměstí ve starém Canetu",
    "back": "Zpět do Occitanie",
    "story": "Canet je v písemných pramenech doložen od počátku 11. století. Poloha u ústí řeky Têt mu přinesla význam obchodního přístavu, který spojoval nížinu Roussillonu s pobřežními cestami. Pevnost se stala předmětem soupeření Aragonu, Mallorky a Francie. Vikomtský hrad hostil roku 1384 Yolande de Bar a v roce 1415 císaře Zikmunda, jenž zde jednal s aragonským králem Ferdinandem a avignonským papežem Benediktem XIII. Po připojení Roussillonu k Francii roku 1659 ztratil areál vojenskou úlohu a zpustl. Pod hradem se rozvíjela obec kolem gotického kostela Saint-Jacques, jehož stavba začala roku 1346. Pobřežní laguna Canet–Saint-Nazaire uchovala mokřady, tradiční rákosové rybářské chaty i důležité útočiště stěhovavých ptáků."
  },
  "de": {
    "locale": "de_DE",
    "region": "Occitanie",
    "country": "Frankreich",
    "title": "Canet-en-Roussillon – Vicomteburg und Lagunenküste | Europe Explorer",
    "description": "Entdecken Sie Canet-en-Roussillon mit mittelalterlicher Burg, gotischer Kirche Saint-Jacques und der geschützten Lagune am Mittelmeer.",
    "kicker": "Alter Hafen, Vicomteburg und mediterrane Lagune",
    "lead": "Canet-en-Roussillon verbindet zwei Orte: das historische Dorf rund um Burg und Kirche Saint-Jacques sowie eine Küste, an der Meer und Lagune aufeinandertreffen.",
    "support": "Die Europe-Explorer-Karte führt durch das alte Canet rund um den Place Saint-Jacques, zur Burg Vicomtal und zu den Entdeckungen an der Küste.",
    "cta": "Canet auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Im Jahr 1415 empfing die Burg von Canet Kaiser Sigismund, der in Roussillon König Ferdinand von Aragón und den Avignoner Papst Benedikt XIII. traf.",
    "storyTitle": "Vom mittelalterlichen Handelshafen zur Lagune der Zugvögel",
    "imageAlt": "Ostfassade der gotischen Kirche Saint-Jacques am Platz im alten Canet",
    "back": "Zurück nach Occitanie",
    "story": "Canet ist seit dem frühen 11. Jahrhundert schriftlich belegt. Die Lage an der Mündung der Têt machte den Ort zu einem wichtigen Handelshafen, der die Ebene des Roussillon mit den Küstenrouten verband. Die Burg wurde zum Streitpunkt zwischen Aragón, Mallorca und Frankreich. 1384 beherbergte sie Yolande de Bar, 1415 Kaiser Sigismund, der hier König Ferdinand von Aragón und den Avignoner Papst Benedikt XIII. traf. Nach der Eingliederung des Roussillon in Frankreich im Jahr 1659 verlor die Festung ihre militärische Bedeutung und verfiel. Unterhalb entwickelte sich das Dorf rund um die gotische Kirche Saint-Jacques, deren Bau 1346 begann. An der Küste bewahrt die Lagune von Canet–Saint-Nazaire Feuchtgebiete, traditionelle Fischerhütten aus Schilf und einen wichtigen Lebensraum für Zugvögel."
  },
  "en": {
    "locale": "en_GB",
    "region": "Occitanie",
    "country": "France",
    "title": "Canet-en-Roussillon – a medieval stronghold beside the lagoon | Europe Explorer",
    "description": "Explore Canet-en-Roussillon, from its medieval vicomtal castle and Gothic Saint-Jacques church to a protected Mediterranean lagoon.",
    "kicker": "A medieval harbour, a vicomtal castle and a living lagoon",
    "lead": "Canet-en-Roussillon has two distinct settings: the old village gathered around its castle and Saint-Jacques church, and a shoreline where the Mediterranean meets a coastal lagoon.",
    "support": "The Europe Explorer map takes you through the old village around Place Saint-Jacques, the Vicomtal castle and points of interest along the coast.",
    "cta": "Explore Canet on the map",
    "factLabel": "Did you know?",
    "fact": "In 1415, Canet’s castle hosted Emperor Sigismund, who met King Ferdinand of Aragon and Pope Benedict XIII in Roussillon.",
    "storyTitle": "From a medieval trading port to a lagoon for migratory birds",
    "imageAlt": "The east façade of the Gothic Saint-Jacques church on the square in old Canet",
    "back": "Back to Occitanie",
    "story": "Canet appears in written records from the early eleventh century. Its position near the mouth of the Têt made it a trading port linking the Roussillon plain with coastal routes. The fortress became a prize in struggles involving Aragon, Majorca and France. It welcomed Yolande de Bar in 1384 and Emperor Sigismund in 1415, when he met King Ferdinand of Aragon and Pope Benedict XIII. After Roussillon became part of France in 1659, the stronghold lost its military role and fell into ruin. Below it, the village developed around the Gothic church of Saint-Jacques, begun in 1346. The coast preserves another heritage: the Canet–Saint-Nazaire lagoon’s wetlands, reed fishing huts and habitats for migratory birds. They reveal a place shaped by trade and Mediterranean tides."
  },
  "es": {
    "locale": "es_ES",
    "region": "Occitanie",
    "country": "Francia",
    "title": "Canet-en-Roussillon – castillo medieval y laguna mediterránea | Europe Explorer",
    "description": "Descubre Canet-en-Roussillon, con su castillo de los vizcondes, la iglesia gótica de Saint-Jacques y una laguna litoral protegida.",
    "kicker": "Antiguo puerto, castillo de los vizcondes y laguna mediterránea",
    "lead": "Canet-en-Roussillon reúne dos paisajes: el casco histórico en torno al castillo y Saint-Jacques, y una costa donde el Mediterráneo se encuentra con la laguna.",
    "support": "El mapa de Europe Explorer recorre el viejo Canet desde la plaza Saint-Jacques y el castillo Vicomtal hasta los lugares destacados del litoral.",
    "cta": "Explorar Canet en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "En 1415 el castillo de Canet recibió al emperador Segismundo, que se reunió en el Rosellón con el rey Fernando de Aragón y el papa Benedicto XIII.",
    "storyTitle": "De puerto comercial medieval a refugio de aves migratorias",
    "imageAlt": "Fachada oriental de la iglesia gótica de Saint-Jacques en la plaza del viejo Canet",
    "back": "Volver a Occitanie",
    "story": "Canet aparece en documentos desde comienzos del siglo XI. Su posición junto a la desembocadura del río Têt lo convirtió en un puerto comercial que conectaba la llanura del Rosellón con las rutas del litoral. La fortaleza fue disputada por Aragón, Mallorca y Francia. Recibió a Yolande de Bar en 1384 y al emperador Segismundo en 1415, cuando este se reunió con el rey Fernando de Aragón y el papa Benedicto XIII. Tras la incorporación del Rosellón a Francia en 1659, el castillo perdió su función militar y cayó en ruinas. A sus pies creció el pueblo alrededor de la iglesia gótica de Saint-Jacques, iniciada en 1346. La costa conserva otro patrimonio: los humedales de la laguna de Canet–Saint-Nazaire, las cabañas de pescadores hechas con cañas y un refugio para aves migratorias."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Occitanie",
    "country": "France",
    "title": "Canet-en-Roussillon – château vicomtal et lagune méditerranéenne | Europe Explorer",
    "description": "Découvrez Canet-en-Roussillon, son château vicomtal, l’église gothique Saint-Jacques et la lagune protégée du littoral.",
    "kicker": "Ancien port, château vicomtal et lagune méditerranéenne",
    "lead": "Canet-en-Roussillon associe deux paysages : le vieux village autour du château et de Saint-Jacques, puis un littoral où la Méditerranée rejoint la lagune.",
    "support": "La carte Europe Explorer vous guide dans le vieux Canet, autour de la place Saint-Jacques, du château Vicomtal et des lieux remarquables du littoral.",
    "cta": "Explorer Canet sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "En 1415, le château de Canet accueillit l’empereur Sigismond, venu rencontrer en Roussillon le roi Ferdinand d’Aragon et le pape Benoît XIII.",
    "storyTitle": "Du port marchand médiéval à la lagune des oiseaux migrateurs",
    "imageAlt": "Façade est de l’église gothique Saint-Jacques sur la place du vieux Canet",
    "back": "Retour en Occitanie",
    "story": "Canet est attesté dans les sources dès le début du XIe siècle. Sa situation près de l’embouchure de la Têt favorisa un port marchand reliant la plaine du Roussillon aux routes du littoral. La forteresse devint un enjeu des rivalités entre l’Aragon, Majorque et la France. Elle accueillit Yolande de Bar en 1384, puis l’empereur Sigismond en 1415, venu rencontrer Ferdinand d’Aragon et le pape Benoît XIII. Après le rattachement du Roussillon à la France en 1659, le château perdit sa fonction militaire et tomba en ruine. Le village se développa en contrebas autour de l’église gothique Saint-Jacques, dont les travaux commencèrent en 1346. Le littoral conserve aussi les zones humides de la lagune de Canet–Saint-Nazaire, les cabanes de pêcheurs en roseaux et un refuge pour les oiseaux migrateurs."
  },
  "it": {
    "locale": "it_IT",
    "region": "Occitanie",
    "country": "Francia",
    "title": "Canet-en-Roussillon – castello medievale e laguna mediterranea | Europe Explorer",
    "description": "Scopri Canet-en-Roussillon, dal castello viscontile e dalla chiesa gotica di Saint-Jacques alla laguna costiera protetta.",
    "kicker": "Antico porto, castello viscontile e laguna mediterranea",
    "lead": "Canet-en-Roussillon presenta due ambienti: il borgo storico raccolto attorno al castello e a Saint-Jacques, e una costa dove il Mediterraneo incontra la laguna.",
    "support": "La mappa Europe Explorer attraversa il vecchio Canet da Place Saint-Jacques e dal castello Vicomtal fino ai punti d’interesse della costa.",
    "cta": "Esplora Canet sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 1415 il castello di Canet ospitò l’imperatore Sigismondo, che nel Rossiglione incontrò il re Ferdinando d’Aragona e papa Benedetto XIII.",
    "storyTitle": "Dal porto commerciale medievale alla laguna degli uccelli migratori",
    "imageAlt": "Facciata orientale della chiesa gotica di Saint-Jacques nella piazza del vecchio Canet",
    "back": "Torna in Occitanie",
    "story": "Canet è documentata nelle fonti scritte dall’inizio dell’XI secolo. La posizione vicino alla foce del fiume Têt favorì un porto commerciale che collegava la pianura del Rossiglione alle rotte costiere. La fortezza divenne contesa tra Aragona, Maiorca e Francia. Ospitò Yolande de Bar nel 1384 e l’imperatore Sigismondo nel 1415, quando incontrò il re Ferdinando d’Aragona e papa Benedetto XIII. Dopo l’annessione del Rossiglione alla Francia nel 1659, il castello perse il ruolo militare e cadde in rovina. Ai suoi piedi il borgo crebbe intorno alla chiesa gotica di Saint-Jacques, i cui lavori iniziarono nel 1346. La costa conserva un patrimonio diverso: le zone umide della laguna di Canet–Saint-Nazaire, le capanne dei pescatori in canna e un habitat importante per gli uccelli migratori."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Occitanie",
    "country": "Frankrijk",
    "title": "Canet-en-Roussillon – middeleeuws kasteel en mediterrane lagune | Europe Explorer",
    "description": "Ontdek Canet-en-Roussillon met het kasteel van de burggraven, de gotische Saint-Jacqueskerk en een beschermde kustlagune.",
    "kicker": "Oude haven, burggravenkasteel en mediterrane lagune",
    "lead": "Canet-en-Roussillon heeft twee gezichten: het oude dorp rond het kasteel en de kerk Saint-Jacques, en de kust waar de Middellandse Zee overgaat in een lagune.",
    "support": "De kaart van Europe Explorer voert door het oude Canet rond Place Saint-Jacques, langs het kasteel Vicomtal en naar plekken aan de kust.",
    "cta": "Ontdek Canet op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "In 1415 ontving het kasteel van Canet keizer Sigismund, die in Roussillon koning Ferdinand van Aragón en paus Benedictus XIII ontmoette.",
    "storyTitle": "Van middeleeuwse handelshaven naar lagune voor trekvogels",
    "imageAlt": "Oostgevel van de gotische kerk Saint-Jacques aan het plein in het oude Canet",
    "back": "Terug naar Occitanie",
    "story": "Canet wordt vanaf het begin van de elfde eeuw in schriftelijke bronnen genoemd. De ligging bij de monding van de Têt maakte het tot een handelshaven die de vlakte van Roussillon met de kustroutes verbond. Het kasteel werd inzet van conflicten tussen Aragón, Mallorca en Frankrijk. Het ontving Yolande de Bar in 1384 en keizer Sigismund in 1415, toen hij koning Ferdinand van Aragón en paus Benedictus XIII ontmoette. Na de aansluiting van Roussillon bij Frankrijk in 1659 verloor de vesting haar militaire functie en raakte zij in verval. Beneden groeide het dorp rond de gotische kerk Saint-Jacques, waarvan de bouw in 1346 begon. Aan de kust bewaart de lagune van Canet–Saint-Nazaire een ander erfgoed: natte natuur, vissershutten van riet en leefgebieden voor trekvogels."
  }
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=FR&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const style="\n@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');\n:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}\n@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}\n@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n"
export async function onRequestGet({params}){
 const lang=SUPPORTED.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():null
 if(!lang)return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=T[lang],cityName='Canet-en-Roussillon',canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('')
 const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'"'+(l===lang?' aria-current="page"':'')+'>'+l.toUpperCase()+'</a>').join('')
 const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'image':PHOTO.src,'containedInPlace':{'@type':'AdministrativeArea','name':'Occitanie, '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':'Occitanie','addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':'Occitanie','item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}]}
 const breadcrumb='<nav class="eyebrow crumb" aria-label="Breadcrumb"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a><span aria-hidden="true">›</span><a href="/'+lang+REGION_PATH+'">Occitanie</a><span aria-hidden="true">›</span><span aria-current="page">'+esc(cityName)+'</span></nav>'
 const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
 const html='<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(t.title)+'</title><meta name="description" content="'+esc(t.description)+'"><link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'+alternates+'<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+esc(t.imageAlt)+'"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="'+esc(t.title)+'"><meta name="twitter:description" content="'+esc(t.description)+'"><meta name="twitter:image" content="'+PHOTO.src+'"><script type="application/ld+json">'+JSON.stringify(jsonLd)+'</script><style>'+style+'</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">'+languageLinks+'</nav></header><main><section class="hero">'+breadcrumb+'<div class="hero-grid"><div class="copy"><div class="kicker">'+esc(t.kicker)+'</div><h1>'+esc(cityName)+'</h1><p class="lead">'+esc(t.lead)+'</p><p class="map-support">'+esc(t.support)+'</p><a class="cta" href="'+esc(mapUrl(lang))+'">'+esc(t.cta)+' ↗</a></div><figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" alt="'+esc(t.imageAlt)+'" loading="eager" fetchpriority="high"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" rel="license">'+esc(PHOTO.license)+'</a></figcaption></figure></div></section><section class="story"><article><h2>'+esc(t.storyTitle)+'</h2><p>'+esc(t.story)+'</p><div class="fact"><strong>'+esc(t.factLabel)+'</strong> '+esc(t.fact)+'</div></article></section><section>'+discovery+'</section></main><footer class="foot">EUROPE EXPLORER · <a href="/'+lang+REGION_PATH+'">'+esc(t.back)+'</a></footer></div></body></html>'
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
