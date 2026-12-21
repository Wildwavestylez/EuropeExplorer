import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/alzenau'
const DESTINATION_ID='de-alzenau'
const CENTER={lat:'50.0871',lon:'9.0747',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Alzenau_-_Burg_Alzenau_-_2360.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Alzenau_-_Burg_Alzenau_-_2360.jpg',author:'Sven Teschke',license:'CC BY-SA 3.0 DE',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/de/deed.en'}
const COUNTRY_PATH='/places/germany'
const REGION_PATH='/places/germany/unterfranken'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom+'&lang='+lang}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Dolní Franky",
    "country": "Německo",
    "title": "Alzenau – pozdně gotický hrad a vinařská krajina Spessartu | Europe Explorer",
    "description": "Objevte Alzenau: hrad mohučských kurfiřtů, historické centrum, vinařské obce a výhledy na Kahlgrund i Mohanskou nížinu.",
    "kicker": "Dolní Franky · město na bavorsko-hesenském pomezí",
    "lead": "Alzenau spojuje pozdně gotický hrad nad údolím Kahlu s mírnou vinařskou krajinou na severozápadním okraji Bavorska. Spessart, Mohanská nížina a sousední Hesensko se tu potkávají v jedinečné historické i přírodní scenérii.",
    "support": "Prozkoumejte hrad Alzenau, historické centrum a okolní Kahlgrund na mapě Europe Exploreru.",
    "cta": "Objevit Alzenau na mapě",
    "storyTitle": "Bavorská brána do Kahlgrundu",
    "story": "Alzenau leží na severozápadním okraji Bavorska, kde se Mohanská nížina setkává s lesnatými výběžky Spessartu a hranicí Hesenska. První písemná zmínka pochází přibližně z roku 950, kdy se místo objevuje pod jménem Wilmundsheim. Dnešní podobu města připomíná především hrad na skalnatém návrší nad údolím Kahlu. Vznikl v letech 1395 až 1399 a sloužil mohučským kurfiřtům jako správní sídlo okolního svobodného soudního okrsku. Pozdně gotické hradby, předhradí a rytířský sál vyprávějí o moci i obraně středověkého regionu. Alzenau však není jen městem hradu: mírné klima, slunné svahy a vinařské obce v okolních částech dávají krajině osobitý ráz. Z vrchu Hahnenkamm s Ludwigsturm se otevírají výhledy do Kahlgrundu i široké nížiny směrem k Mohanu.",
    "factLabel": "Věděli jste?",
    "fact": "Hrad Alzenau vznikl v letech 1395–1399 jako správní sídlo mohučských kurfiřtů.",
    "alt": "Pozdně gotický hrad Alzenau s červenými střechami nad historickým centrem",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "region": "Unterfranken",
    "country": "Deutschland",
    "title": "Alzenau – spätgotische Burg und Weinlandschaft am Spessart | Europe Explorer",
    "description": "Entdecke Alzenau mit der spätgotischen Burg der Mainzer Kurfürsten, Altstadt, Weinorten und Ausblicken über den Kahlgrund.",
    "kicker": "Unterfranken · Stadt am bayerisch-hessischen Übergang",
    "lead": "Alzenau verbindet eine spätgotische Burg über dem Kahltal mit einer milden Weinlandschaft am nordwestlichen Rand Bayerns. Spessart, Mainebene und das benachbarte Hessen prägen den besonderen Charakter der Stadt und ihrer Umgebung.",
    "support": "Entdecke Burg Alzenau, die Altstadt und den Kahlgrund auf der Europe-Explorer-Karte.",
    "cta": "Alzenau auf der Karte entdecken",
    "storyTitle": "Bayerisches Tor zum Kahlgrund",
    "story": "Alzenau liegt am nordwestlichen Rand Bayerns, wo sich die Mainebene mit den bewaldeten Ausläufern des Spessarts und der Grenze zu Hessen verbindet. Erstmals erwähnt wird der Ort um 950 unter dem Namen Wilmundsheim. Das Stadtbild prägt vor allem die Burg auf einem Felsen über dem Kahltal. Sie entstand zwischen 1395 und 1399 und diente den Mainzer Kurfürsten als Amts- und Verwaltungssitz für das umliegende Freigericht. Ihre spätgotischen Mauern, der Vorhof und der Rittersaal erzählen von Macht und Wehrhaftigkeit im mittelalterlichen Unterfranken. Das milde Klima, sonnige Hänge und Weinorte in den Stadtteilen verleihen der Umgebung einen besonderen Charakter. Vom Hahnenkamm mit dem Ludwigsturm reicht der Blick über den Kahlgrund bis in die weite Ebene Richtung Main.",
    "factLabel": "Schon gewusst?",
    "fact": "Burg Alzenau entstand 1395–1399 als Amts- und Verwaltungssitz der Mainzer Kurfürsten.",
    "alt": "Spätgotische Burg Alzenau mit roten Dächern über der Altstadt",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_US",
    "region": "Lower Franconia",
    "country": "Germany",
    "title": "Alzenau – a Gothic castle at the edge of the Spessart | Europe Explorer",
    "description": "Discover Alzenau, its late-Gothic castle, historic centre, wine-growing districts and views across the Kahlgrund.",
    "kicker": "Lower Franconia · on the Bavarian-Hessian border",
    "lead": "Alzenau pairs a late-Gothic castle above the Kahl valley with a gentle wine-growing landscape at Bavaria’s north-western edge. The Spessart, the Main plain and neighbouring Hesse meet here in a distinctive setting of history and nature.",
    "support": "Explore Burg Alzenau, the historic centre and the Kahlgrund on the Europe Explorer map.",
    "cta": "Explore Alzenau on the map",
    "storyTitle": "Bavaria’s gateway to the Kahlgrund",
    "story": "Alzenau sits at Bavaria’s north-western edge, where the broad Main plain meets the wooded foothills of the Spessart and the border with Hesse. The settlement first appears around 950 under the name Wilmundsheim. Its best-known landmark is the castle rising on a rocky hill above the Kahl valley. Built between 1395 and 1399, Burg Alzenau served the prince-electors of Mainz as an administrative seat for the surrounding Freigericht district. Its late-Gothic walls, outer courtyard and knights’ hall offer a glimpse of regional authority and medieval defence. A mild climate, sunny slopes and wine-growing districts shape the landscape around town. From the Hahnenkamm ridge and its Ludwig Tower, views stretch across the Kahlgrund and the open plain towards the Main.",
    "factLabel": "Did you know?",
    "fact": "Burg Alzenau was built between 1395 and 1399 as an administrative seat for the prince-electors of Mainz.",
    "alt": "Late-Gothic Burg Alzenau with red roofs above the historic town",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "region": "Franconia Baja",
    "country": "Alemania",
    "title": "Alzenau – castillo gótico y viñedos al pie del Spessart | Europe Explorer",
    "description": "Descubre Alzenau, su castillo tardogótico, el centro histórico, los barrios vinícolas y las vistas del Kahlgrund.",
    "kicker": "Franconia Baja · frontera entre Baviera y Hesse",
    "lead": "Alzenau combina un castillo tardogótico sobre el valle del Kahl con un paisaje vinícola de clima suave en el extremo noroccidental de Baviera. El Spessart, la llanura del Meno y la vecina Hesse dan forma a este entorno de historia y naturaleza.",
    "support": "Explora el castillo de Alzenau, el casco histórico y el Kahlgrund en el mapa de Europe Explorer.",
    "cta": "Explorar Alzenau en el mapa",
    "storyTitle": "Puerta bávara al Kahlgrund",
    "story": "Alzenau se encuentra en el extremo noroccidental de Baviera, donde la llanura del Meno se encuentra con las estribaciones boscosas del Spessart y la frontera con Hesse. El asentamiento aparece hacia 950 en un documento real con el nombre de Wilmundsheim. Su imagen más reconocible es el castillo levantado sobre una roca que domina el valle del río Kahl. Construido entre 1395 y 1399, Burg Alzenau fue sede administrativa de los príncipes electores de Maguncia para el Freigericht de los alrededores. Sus murallas tardogóticas, el patio exterior y la sala de los caballeros evocan el poder y la defensa de la región medieval. El clima suave, las laderas soleadas y los barrios vinícolas dan carácter al paisaje. Desde la cresta del Hahnenkamm y su torre Ludwig se contemplan el Kahlgrund y la llanura hacia el Meno.",
    "factLabel": "¿Sabías que…?",
    "fact": "El castillo de Alzenau se construyó entre 1395 y 1399 como sede administrativa de los príncipes electores de Maguncia.",
    "alt": "Castillo tardogótico de Alzenau con tejados rojos sobre el casco histórico",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Basse-Franconie",
    "country": "Allemagne",
    "title": "Alzenau – château gothique et vignobles aux portes du Spessart | Europe Explorer",
    "description": "Découvrez Alzenau, son château gothique tardif, son centre historique, ses quartiers viticoles et le Kahlgrund.",
    "kicker": "Basse-Franconie · frontière bavaro-hessoise",
    "lead": "Alzenau associe un château gothique tardif dominant la vallée de la Kahl à un paysage viticole au climat doux, à l’extrémité nord-ouest de la Bavière. Le Spessart, la plaine du Main et la Hesse voisine composent un cadre singulier entre histoire et nature.",
    "support": "Explorez le château d’Alzenau, la vieille ville et le Kahlgrund sur la carte Europe Explorer.",
    "cta": "Découvrir Alzenau sur la carte",
    "storyTitle": "La porte bavaroise du Kahlgrund",
    "story": "Alzenau se situe à l’extrémité nord-ouest de la Bavière, là où la plaine du Main rejoint les contreforts boisés du Spessart et la frontière de la Hesse. Le lieu apparaît vers 950 dans un acte royal sous le nom de Wilmundsheim. Son emblème est le château perché sur un rocher au-dessus de la vallée de la Kahl. Construit entre 1395 et 1399, Burg Alzenau servait de siège administratif aux princes-électeurs de Mayence pour le Freigericht voisin. Ses remparts gothiques tardifs, sa cour extérieure et sa salle des chevaliers racontent le pouvoir et la défense de la région médiévale. Le climat doux, les coteaux ensoleillés et les quartiers viticoles donnent une identité singulière au paysage. Depuis la crête du Hahnenkamm et sa tour Ludwig, le regard porte sur le Kahlgrund et la plaine vers le Main.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le château d’Alzenau fut construit de 1395 à 1399 comme siège administratif des princes-électeurs de Mayence.",
    "alt": "Château gothique tardif d’Alzenau aux toits rouges au-dessus de la vieille ville",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "region": "Bassa Franconia",
    "country": "Germania",
    "title": "Alzenau – castello tardogotico e vigneti ai margini dello Spessart | Europe Explorer",
    "description": "Scopri Alzenau: il castello tardogotico, il centro storico, i quartieri vinicoli e i panorami sul Kahlgrund.",
    "kicker": "Bassa Franconia · confine tra Baviera e Assia",
    "lead": "Alzenau unisce un castello tardogotico sopra la valle del Kahl a un paesaggio viticolo dal clima mite, all’estremità nord-occidentale della Baviera. Spessart, pianura del Meno e vicina Assia creano un ambiente particolare tra storia e natura.",
    "support": "Esplora il castello di Alzenau, il centro storico e il Kahlgrund sulla mappa Europe Explorer.",
    "cta": "Scopri Alzenau sulla mappa",
    "storyTitle": "La porta bavarese del Kahlgrund",
    "story": "Alzenau si trova all’estremità nord-occidentale della Baviera, dove la pianura del Meno incontra le propaggini boscose dello Spessart e il confine con l’Assia. Il luogo compare intorno al 950 in un documento reale con il nome di Wilmundsheim. Il suo simbolo più riconoscibile è il castello su una rupe sopra la valle del fiume Kahl. Costruito tra il 1395 e il 1399, Burg Alzenau fu sede amministrativa dei principi elettori di Magonza per il vicino Freigericht. Le mura tardogotiche, il cortile esterno e la sala dei cavalieri raccontano il potere e la difesa della regione medievale. Il clima mite, i pendii soleggiati e i quartieri vinicoli danno carattere al paesaggio. Dalla cresta dell’Hahnenkamm e dalla torre Ludwig lo sguardo spazia sul Kahlgrund e sulla pianura verso il Meno.",
    "factLabel": "Lo sapevi?",
    "fact": "Il castello di Alzenau fu costruito tra il 1395 e il 1399 come sede amministrativa dei principi elettori di Magonza.",
    "alt": "Castello tardogotico di Alzenau con tetti rossi sopra il centro storico",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Neder-Franken",
    "country": "Duitsland",
    "title": "Alzenau – laatgotische burcht en wijngaarden aan de Spessart | Europe Explorer",
    "description": "Ontdek Alzenau met de laatgotische burcht, historische binnenstad, wijndorpen en uitzichten over de Kahlgrund.",
    "kicker": "Neder-Franken · op de Beiers-Hessische grens",
    "lead": "Alzenau verbindt een laatgotische burcht boven het Kahl-dal met een mild wijnlandschap aan de noordwestelijke rand van Beieren. De Spessart, de Mainvlakte en het naburige Hessen geven de stad en haar omgeving een eigen mix van geschiedenis en natuur.",
    "support": "Verken Burg Alzenau, de historische binnenstad en de Kahlgrund op de Europe Explorer-kaart.",
    "cta": "Ontdek Alzenau op de kaart",
    "storyTitle": "Beierse poort naar de Kahlgrund",
    "story": "Alzenau ligt aan de noordwestelijke rand van Beieren, waar de brede Mainvlakte overgaat in de beboste uitlopers van de Spessart en de grens met Hessen. De plaats wordt rond 950 genoemd in een koninklijke oorkonde, toen onder de naam Wilmundsheim. Het herkenbaarste stadsbeeld is de burcht op een rots boven het Kahl-dal. Burg Alzenau werd tussen 1395 en 1399 gebouwd en diende de keurvorsten van Mainz als bestuurlijk centrum voor het omliggende Freigericht. De laatgotische muren, voorburcht en ridderzaal vertellen over macht en verdediging in het middeleeuwse Unterfranken. Het milde klimaat, zonnige hellingen en wijndorpen in de stadsdelen geven het landschap een eigen karakter. Vanaf de Hahnenkamm-rug met de Ludwigsturm kijk je uit over de Kahlgrund en de vlakte richting Main.",
    "factLabel": "Wist je dat?",
    "fact": "Burg Alzenau werd tussen 1395 en 1399 gebouwd als bestuurszetel van de keurvorsten van Mainz.",
    "alt": "Laatgotische burcht Alzenau met rode daken boven de historische stad",
    "back": "Terug naar Duitsland"
  }
}
function breadcrumbJsonLd(lang,t,canonical){return {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Alzenau',item:canonical}]}}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=T[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')+'<link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'
 const languages=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Alzenau',alternateName:['Wilmundsheim'],description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:CENTER.lat,longitude:CENTER.lon}},breadcrumbJsonLd(lang,t,canonical)]
 const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
 const html=`<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${canonical}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.alt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${esc(t.alt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.discovery{padding:35px 5%}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languages}</nav></header>
<main>
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}${COUNTRY_PATH}">${esc(t.country)}</a><span aria-hidden="true">›</span><a href="/${lang}${REGION_PATH}">${esc(t.region)}</a><span aria-hidden="true">›</span><span aria-current="page">Alzenau</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Alzenau</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="2807" height="1871" alt="${esc(t.alt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>
<section class="discovery">${discovery}</section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer>
</div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
