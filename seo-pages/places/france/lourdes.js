import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'
const SITE='https://europe-explorer.org'
const SLUG='/places/france/lourdes'
const DESTINATION_ID='fr-lourdes'
const CENTER={lat:'43.0947',lon:'-0.0458',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Lourdes_-_Ch%C3%A2teau_fort_02.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Lourdes_-_Ch%C3%A2teau_fort_02.jpg',author:'Tylwyth Eldar',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/',width:2240,height:1488}
const REGION_PATH='/places/france/occitanie'
const COUNTRY_PATH='/places/france'
const ALIASES=['Lourdes','Lourdes, Hautes-Pyrénées','Lourdes, Bigorre','Lourdes, Occitanie','Lourdes, France']
const T={
  "cs": {
    "locale": "cs_CZ",
    "country": "Francie",
    "region": "Occitanie",
    "title": "Lourdes – pevnost, poutní areál a brána do Pyrenejí | Europe Explorer",
    "description": "Objevte Lourdes: středověký hrad nad městem, svatyni u jeskyně Massabielle i výhledy z Pic du Jer.",
    "kicker": "Pyrenejské město pod strážním hradem",
    "lead": "Lourdes není jen slavné poutní místo. Nad údolím řeky Gave de Pau se zvedá tisíciletá pevnost a za městem začínají horské cesty do srdce Pyrenejí.",
    "support": "Mapa Europe Explorer vás provede od hradu Château fort a historických ulic k bazilikám, jeskyni Massabielle i nástupu na lanovku Pic du Jer.",
    "cta": "Prozkoumat Lourdes na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Hrad v Lourdes stojí na strategickém skalním ostrohu; v 11. a 12. století sloužil jako sídlo hrabat z Bigorre.",
    "storyTitle": "Pevnost, která předcházela slavnému poutnímu městu",
    "imageAlt": "Středověký hrad Château fort nad městem Lourdes",
    "back": "Zpět do Occitanie",
    "story": "Lourdes vyrostlo kolem skalního ostrohu, na němž stojí hrad střežící vstup do pyrenejských údolí. Jeho strategické místo využívali už Římané a v 11. a 12. století se pevnost stala sídlem hrabat z Bigorre. Obyvatelé se za válek uchylovali za její hradby; dnešní Château fort s padacím mostem, věžemi a muzeem vypráví o této dlouhé pohraniční historii. Hrad nebyl jen vojenskou stavbou: jeho ochrana přitahovala obyvatele na úpatí skály a pomohla utvářet rané městské jádro. Světovou proslulost získalo Lourdes po událostech roku 1858, kdy Bernadette Soubirous popsala zjevení u jeskyně Massabielle. V údolí řeky Gave de Pau pak vyrostl rozsáhlý poutní areál s bazilikami a svatyní. Nad městem se zvedá také Pic du Jer, kam vede historická lanovka a odkud se otevírá pohled na Pyreneje."
  },
  "de": {
    "locale": "de_DE",
    "country": "Frankreich",
    "region": "Occitanie",
    "title": "Lourdes – Burg, Wallfahrtsort und Tor zu den Pyrenäen | Europe Explorer",
    "description": "Entdecken Sie Lourdes: die mittelalterliche Burg über der Stadt, das Heiligtum an der Grotte von Massabielle und den Pic du Jer.",
    "kicker": "Pyrenäenstadt unter einer alten Grenzfestung",
    "lead": "Lourdes ist mehr als ein berühmter Wallfahrtsort. Über dem Tal des Gave de Pau erhebt sich eine jahrhundertealte Burg; dahinter beginnen die Bergwege in die Pyrenäen.",
    "support": "Die Europe-Explorer-Karte führt von der Burg Château fort durch die Altstadt zum Heiligtumsbezirk, zur Grotte von Massabielle und zur Seilbahn auf den Pic du Jer.",
    "cta": "Lourdes auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Die Burg von Lourdes steht auf einem strategischen Felsvorsprung und war im 11. und 12. Jahrhundert Sitz der Grafen von Bigorre.",
    "storyTitle": "Die Festung vor dem berühmten Wallfahrtsort",
    "imageAlt": "Mittelalterliche Burg Château fort über Lourdes",
    "back": "Zurück nach Occitanie",
    "story": "Lourdes entstand rund um einen Felssporn, auf dem die Burg den Zugang zu den Pyrenäentälern bewachte. Die Römer nutzten diese strategische Lage; im 11. und 12. Jahrhundert wurde die Festung Sitz der Grafen von Bigorre. In Kriegszeiten suchte die Bevölkerung Schutz hinter den Mauern. Das Château fort mit Zugbrücke, Türmen und Pyrenäenmuseum erzählt von dieser Grenzgeschichte. Die Burg war mehr als ein Militärposten: Ihr Schutz zog Bewohner an und prägte den frühen Ortskern. Weltweit bekannt wurde Lourdes 1858, als Bernadette Soubirous von Erscheinungen an der Grotte von Massabielle berichtete. Im Tal des Gave de Pau entstand ein Wallfahrtsbezirk mit Basiliken. Über der Stadt erhebt sich der Pic du Jer; eine historische Standseilbahn führt zu einem weiten Blick auf Lourdes und die Pyrenäen."
  },
  "en": {
    "locale": "en_GB",
    "country": "France",
    "region": "Occitanie",
    "title": "Lourdes – fortress, sanctuary and gateway to the Pyrenees | Europe Explorer",
    "description": "Discover Lourdes beyond the pilgrimage: its medieval fortress, the Massabielle sanctuary and the views from Pic du Jer.",
    "kicker": "A Pyrenean town beneath its historic fortress",
    "lead": "Lourdes is more than a world-famous pilgrimage destination. A medieval stronghold rises above the Gave de Pau valley, while mountain routes begin just beyond the town.",
    "support": "The Europe Explorer map guides you from the Château fort and old streets to the basilicas, the Massabielle grotto and the Pic du Jer funicular.",
    "cta": "Explore Lourdes on the map",
    "factLabel": "Did you know?",
    "fact": "The castle occupies a strategic rocky spur and became the residence of the Counts of Bigorre in the eleventh and twelfth centuries.",
    "storyTitle": "The fortress that came before the pilgrimage town",
    "imageAlt": "The medieval Château fort overlooking Lourdes",
    "back": "Back to Occitanie",
    "story": "Lourdes grew around a rocky spur where a fortress guarded the entrance to the Pyrenean valleys. The Romans valued this position; in the eleventh and twelfth centuries the castle became the residence of the Counts of Bigorre. Its walls later offered refuge during conflict. Today the Château fort, with its drawbridge, towers and Pyrenean Museum, recalls this frontier history. The fortress also shaped the town: its protection encouraged people to settle beneath the rock. Lourdes became internationally known in 1858, when Bernadette Soubirous reported apparitions at the grotto of Massabielle. A sanctuary and several basilicas grew beside the Gave de Pau, transforming the town while leaving the older fortress visible. Above it, the Pic du Jer funicular offers a broad view of the Pyrenees."
  },
  "es": {
    "locale": "es_ES",
    "country": "Francia",
    "region": "Occitanie",
    "title": "Lourdes – fortaleza, santuario y puerta de los Pirineos | Europe Explorer",
    "description": "Descubre Lourdes más allá de la peregrinación: su castillo medieval, el santuario de Massabielle y las vistas del Pic du Jer.",
    "kicker": "Una ciudad pirenaica bajo su antigua fortaleza",
    "lead": "Lourdes es mucho más que un destino de peregrinación. Sobre el valle del Gave de Pau se alza un castillo medieval y, más allá de la ciudad, comienzan las rutas de montaña.",
    "support": "El mapa de Europe Explorer te guía desde el Château fort y las calles antiguas hasta las basílicas, la gruta de Massabielle y el funicular del Pic du Jer.",
    "cta": "Explorar Lourdes en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "El castillo ocupa un espolón rocoso estratégico y fue residencia de los condes de Bigorra en los siglos XI y XII.",
    "storyTitle": "La fortaleza anterior a la ciudad de peregrinación",
    "imageAlt": "El castillo medieval Château fort sobre Lourdes",
    "back": "Volver a Occitanie",
    "story": "Lourdes creció alrededor de un espolón rocoso donde un castillo vigilaba la entrada a los valles pirenaicos. Los romanos ya apreciaban su posición y, en los siglos XI y XII, la fortaleza fue residencia de los condes de Bigorra. Durante los conflictos, sus murallas ofrecieron refugio a la población. Hoy, el Château fort, con puente levadizo, torres y Museo Pirenaico, conserva la memoria de aquella plaza fronteriza. El castillo también dio forma a la ciudad: su protección atrajo a habitantes al pie de la roca. Lourdes alcanzó fama internacional en 1858, cuando Bernadette Soubirous relató apariciones en la gruta de Massabielle. Junto al Gave de Pau surgió un santuario con varias basílicas; sobre la ciudad, el funicular del Pic du Jer asciende hasta un mirador de los Pirineos."
  },
  "fr": {
    "locale": "fr_FR",
    "country": "France",
    "region": "Occitanie",
    "title": "Lourdes – château fort, sanctuaire et porte des Pyrénées | Europe Explorer",
    "description": "Découvrez Lourdes au-delà du pèlerinage : son château médiéval, le sanctuaire de Massabielle et les panoramas du Pic du Jer.",
    "kicker": "Une ville pyrénéenne dominée par sa forteresse",
    "lead": "Lourdes ne se résume pas à son célèbre pèlerinage. Au-dessus de la vallée du gave de Pau se dresse un château millénaire, tandis que les routes de montagne commencent aux portes de la ville.",
    "support": "La carte Europe Explorer vous guide du Château fort et des rues anciennes aux basiliques, à la grotte de Massabielle et au funiculaire du Pic du Jer.",
    "cta": "Explorer Lourdes sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le château occupe un éperon rocheux stratégique et fut la résidence des comtes de Bigorre aux XIe et XIIe siècles.",
    "storyTitle": "La forteresse qui précède la ville de pèlerinage",
    "imageAlt": "Le château fort médiéval dominant Lourdes",
    "back": "Retour en Occitanie",
    "story": "Lourdes s’est développée autour d’un éperon rocheux où le château surveillait l’entrée des vallées pyrénéennes. Les Romains avaient repéré cette position et, aux XIe et XIIe siècles, la forteresse devint la résidence des comtes de Bigorre. Ses remparts servaient de refuge aux habitants pendant les conflits. Le Château fort, avec son pont-levis, ses tours et le Musée pyrénéen, raconte cette histoire frontalière. La forteresse attira des habitants au pied du rocher et contribua à former le premier bourg. Lourdes acquit une renommée internationale en 1858, lorsque Bernadette Soubirous déclara avoir vu des apparitions à la grotte de Massabielle. Un sanctuaire et plusieurs basiliques s’élevèrent près du gave de Pau. Le funiculaire du Pic du Jer offre un vaste panorama sur les Pyrénées."
  },
  "it": {
    "locale": "it_IT",
    "country": "Francia",
    "region": "Occitanie",
    "title": "Lourdes – fortezza, santuario e porta dei Pirenei | Europe Explorer",
    "description": "Scopri Lourdes oltre il pellegrinaggio: il castello medievale, il santuario di Massabielle e i panorami del Pic du Jer.",
    "kicker": "Una città pirenaica ai piedi della sua fortezza",
    "lead": "Lourdes è molto più di una meta di pellegrinaggio. Sopra la valle del Gave de Pau si erge un castello medievale, mentre appena fuori città iniziano i sentieri dei Pirenei.",
    "support": "La mappa Europe Explorer ti accompagna dal Château fort e dalle vie storiche alle basiliche, alla grotta di Massabielle e alla funicolare del Pic du Jer.",
    "cta": "Esplora Lourdes sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Il castello occupa uno sperone roccioso strategico e fu residenza dei conti di Bigorre nei secoli XI e XII.",
    "storyTitle": "La fortezza che precede la città di pellegrinaggio",
    "imageAlt": "Il castello medievale Château fort sopra Lourdes",
    "back": "Torna in Occitanie",
    "story": "Lourdes si sviluppò attorno a uno sperone roccioso dove il castello controllava l’ingresso alle vallate pirenaiche. I Romani ne riconobbero il valore e, tra XI e XII secolo, la fortezza divenne residenza dei conti di Bigorre. Durante i conflitti le mura offrirono rifugio agli abitanti. Oggi il Château fort, con ponte levatoio, torri e Museo Pirenaico, racconta questa storia di frontiera. La fortezza attirò abitanti ai piedi della roccia e contribuì a formare il primo nucleo urbano. Lourdes divenne famosa nel 1858, quando Bernadette Soubirous riferì le apparizioni presso la grotta di Massabielle. Accanto al Gave de Pau sorse un santuario con diverse basiliche. Sopra la città, la funicolare del Pic du Jer sale verso un ampio panorama sui Pirenei."
  },
  "nl": {
    "locale": "nl_NL",
    "country": "Frankrijk",
    "region": "Occitanie",
    "title": "Lourdes – burcht, heiligdom en toegang tot de Pyreneeën | Europe Explorer",
    "description": "Ontdek Lourdes voorbij de bedevaart: de middeleeuwse burcht, het heiligdom van Massabielle en het uitzicht vanaf de Pic du Jer.",
    "kicker": "Pyreneeënstad onder een historische vesting",
    "lead": "Lourdes is meer dan een wereldberoemde bedevaartplaats. Boven de vallei van de Gave de Pau ligt een eeuwenoude burcht; daarachter beginnen de bergpaden van de Pyreneeën.",
    "support": "De Europe Explorer-kaart leidt van het Château fort en de oude straten naar de basilieken, de grot van Massabielle en de kabelspoorweg naar de Pic du Jer.",
    "cta": "Ontdek Lourdes op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "Het kasteel staat op een strategische rots en was in de elfde en twaalfde eeuw de residentie van de graven van Bigorre.",
    "storyTitle": "De vesting die ouder is dan de bedevaartstad",
    "imageAlt": "De middeleeuwse burcht Château fort boven Lourdes",
    "back": "Terug naar Occitanie",
    "story": "Lourdes groeide rond een rotsachtige uitloper waar een burcht de toegang tot de Pyreneeënvalleien bewaakte. De Romeinen zagen het strategische belang; in de elfde en twaalfde eeuw werd het kasteel de residentie van de graven van Bigorre. Later boden de muren bescherming tijdens oorlogen. Het Château fort, met ophaalbrug, torens en het Pyreneeënmuseum, vertelt dit verhaal van een grensvesting. De burcht trok bewoners aan en hielp de eerste stadskern vormen. Lourdes werd wereldwijd bekend in 1858, toen Bernadette Soubirous vertelde over verschijningen bij de grot van Massabielle. Langs de Gave de Pau ontstond een heiligdom met meerdere basilieken. Boven de stad brengt de historische kabelspoorweg bezoekers naar de Pic du Jer met uitzicht op de Pyreneeën."
  }
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=FR&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const style="\n@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');\n:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}\n@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}\n@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n"
export async function onRequestGet({params}){
 const lang=SUPPORTED.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():null
 if(!lang)return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=T[lang],cityName='Lourdes',canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('')
 const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'"'+(l===lang?' aria-current="page"':'')+'>'+l.toUpperCase()+'</a>').join('')
 const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'image':PHOTO.src,'containedInPlace':{'@type':'AdministrativeArea','name':'Occitanie, '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':'Hautes-Pyrénées','addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':'Occitanie','item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}]}
 const breadcrumb='<nav class="eyebrow crumb" aria-label="Breadcrumb"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a><span aria-hidden="true">›</span><a href="/'+lang+REGION_PATH+'">Occitanie</a><span aria-hidden="true">›</span><span aria-current="page">'+esc(cityName)+'</span></nav>'
 const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
 const html='<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(t.title)+'</title><meta name="description" content="'+esc(t.description)+'"><link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'+alternates+'<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+esc(t.imageAlt)+'"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="'+esc(t.title)+'"><meta name="twitter:description" content="'+esc(t.description)+'"><meta name="twitter:image" content="'+PHOTO.src+'"><script type="application/ld+json">'+JSON.stringify(jsonLd)+'</script><style>'+style+'</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">'+languageLinks+'</nav></header><main><section class="hero">'+breadcrumb+'<div class="hero-grid"><div class="copy"><div class="kicker">'+esc(t.kicker)+'</div><h1>'+esc(cityName)+'</h1><p class="lead">'+esc(t.lead)+'</p><p class="map-support">'+esc(t.support)+'</p><a class="cta" href="'+esc(mapUrl(lang))+'">'+esc(t.cta)+' ↗</a></div><figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" alt="'+esc(t.imageAlt)+'" loading="eager" fetchpriority="high"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" rel="license">'+esc(PHOTO.license)+'</a></figcaption></figure></div></section><section class="story"><article><h2>'+esc(t.storyTitle)+'</h2><p>'+esc(t.story)+'</p><div class="fact"><strong>'+esc(t.factLabel)+'</strong> '+esc(t.fact)+'</div></article></section><section>'+discovery+'</section></main><footer class="foot">EUROPE EXPLORER · <a href="/'+lang+REGION_PATH+'">'+esc(t.back)+'</a></footer></div></body></html>'
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
