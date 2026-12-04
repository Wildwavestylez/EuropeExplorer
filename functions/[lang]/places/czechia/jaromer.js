import relationsData from '../../../../data/geography/relations-data.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/jaromer'
const CENTER = { lat: '50.356', lon: '15.9213', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Kostel_svat%C3%A9ho_Mikul%C3%A1%C5%A1e_%28Jarom%C4%9B%C5%99%29_-_pohled_z_l%C3%A1vky.jpg/1280px-Kostel_svat%C3%A9ho_Mikul%C3%A1%C5%A1e_%28Jarom%C4%9B%C5%99%29_-_pohled_z_l%C3%A1vky.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Kostel_svat%C3%A9ho_Mikul%C3%A1%C5%A1e_%28Jarom%C4%9B%C5%99%29_-_pohled_z_l%C3%A1vky.jpg",
  "author": "Petr1888",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
}
const COUNTRY = {
  cs: 'Česko', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const REGION = {
  cs: 'Východní Čechy', de: 'Ostböhmen', en: 'East Bohemia',
  es: 'Bohemia Oriental', fr: 'Bohême orientale',
  it: 'Boemia orientale', nl: 'Oost-Bohemen'
}
const COPY = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Jaroměř a Josefov – gotické srdce a císařská pevnost | Europe Explorer",
    "description": "Objevte Jaroměř: gotický chrám sv. Mikuláše, Braunův Mariánský sloup, Wenkeův dům a pevnostní město Josefov.",
    "kicker": "Město tří řek a pevnostních příběhů",
    "lead": "Na soutoku tří řek se potkává gotické centrum, Gočárova moderní architektura a rozsáhlá pevnost Josefov.",
    "support": "Mapové zajímavosti Jaroměře a Josefova postupně doplňujeme.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Od věnného města k pevnosti Josefov",
    "factLabel": "Věděli jste?",
    "fact": "Josefov a Terezín byly 18. listopadu 2026 společně předloženy na předběžný seznam UNESCO; nejde o zápis na Seznam světového dědictví.",
    "imageAlt": "Gotický kostel sv. Mikuláše v Jaroměři viděný od řeky Labe",
    "back": "Zpět na Europe Explorer",
    "story": "Jaroměř vyrostla na soutoku Labe, Úpy a Metuje. Nejstarší písemná zpráva pochází z roku 1126; roku 1298 je doložena jako město a od roku 1307 patřila mezi věnná města českých královen. Historické centrum připomíná gotický chrám sv. Mikuláše a náměstí s podloubím. Mariánský sloup z let 1723–1727 vytvořil Matyáš Bernard Braun. K mladším památkám patří Wenkeův dům, obchodní dům navržený Josefem Gočárem a otevřený roku 1911. Zcela jinou tvář má sousední Josefov. Císařská pevnost vznikala v letech 1780–1787 jako vojenské město s rozsáhlým podzemím. Od roku 1948 je součástí Jaroměře. Společně tu středověká městská tradice sousedí s barokním sochařstvím, moderní architekturou i monumentálním vojenským urbanismem."
  },
  "de": {
    "locale": "de_DE",
    "title": "Jaroměř und Josefov – gotische Altstadt und kaiserliche Festung | Europe Explorer",
    "description": "Entdecken Sie Jaroměř mit der St.-Nikolaus-Kirche, Brauns Mariensäule, dem Wenke-Haus und der Festungsstadt Josefov.",
    "kicker": "Eine Stadt an drei Flüssen und eine Festung voller Geschichte",
    "lead": "Am Zusammenfluss dreier Flüsse treffen eine gotische Altstadt, Gočárs moderne Architektur und die weitläufige Festung Josefov aufeinander.",
    "support": "Die Karteninhalte zu Jaroměř und Josefov werden schrittweise ergänzt.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Von der Königinnenstadt zur Festung Josefov",
    "factLabel": "Schon gewusst?",
    "fact": "Josefov und Terezín wurden am 18. November 2026 gemeinsam für die UNESCO-Tentativliste vorgeschlagen – das ist noch keine Aufnahme in die Welterbeliste.",
    "imageAlt": "Die gotische St.-Nikolaus-Kirche in Jaroměř, vom Ufer der Elbe aus gesehen",
    "back": "Zurück zu Europe Explorer",
    "story": "Jaroměř entstand am Zusammenfluss von Elbe, Úpa und Metuje. Die älteste schriftliche Erwähnung stammt aus dem Jahr 1126; 1298 ist der Ort als Stadt belegt, seit 1307 gehörte er zu den Leibgedingstädten der böhmischen Königinnen. Die Altstadt prägen die gotische St.-Nikolaus-Kirche und der Marktplatz mit Laubengängen. Die Mariensäule von 1723 bis 1727 schuf Matthias Bernard Braun. Ein jüngeres Wahrzeichen ist das Wenke-Haus, ein von Josef Gočár entworfenes Kaufhaus aus dem Jahr 1911. Das benachbarte Josefov entstand zwischen 1780 und 1787 als kaiserliche Festungsstadt mit weitläufigen unterirdischen Gängen. Seit 1948 gehört es zu Jaroměř. Gemeinsam erzählen beide Orte von mittelalterlicher Stadtgeschichte, barocker Bildhauerkunst, moderner Architektur und monumentaler Militärplanung."
  },
  "en": {
    "locale": "en_US",
    "title": "Jaroměř and Josefov – Gothic heritage and an imperial fortress | Europe Explorer",
    "description": "Explore Jaroměř: the Gothic Church of St Nicholas, Braun’s Marian Column, the Wenke House and the fortress town of Josefov.",
    "kicker": "A town of three rivers and a fortress with a story",
    "lead": "At the meeting of three rivers, a Gothic centre, Gočár’s modern architecture and the vast fortress of Josefov share one landscape.",
    "support": "Map highlights for Jaroměř and Josefov are being added progressively.",
    "cta": "Explore on the map",
    "storyTitle": "From a queen’s dowry town to the fortress of Josefov",
    "factLabel": "Did you know?",
    "fact": "Josefov and Terezín were jointly submitted to UNESCO’s Tentative List on 18 November 2026; this is not yet a World Heritage inscription.",
    "imageAlt": "The Gothic Church of St Nicholas in Jaroměř, seen from the bank of the Elbe",
    "back": "Back to Europe Explorer",
    "story": "Jaroměř grew at the confluence of the Elbe, Úpa and Metuje rivers. Its earliest written record dates to 1126; it was documented as a town in 1298 and became a dowry town of the Queens of Bohemia in 1307. The historic centre is marked by the Gothic Church of St Nicholas and an arcaded square. The Marian Column, created by Matyáš Bernard Braun between 1723 and 1727, is a Baroque highlight. Another landmark is the Wenke House, a department store designed by Josef Gočár and opened in 1911. Nearby Josefov was built between 1780 and 1787 as an imperial fortress town with extensive underground passages. It became part of Jaroměř in 1948. Together, the two places bring medieval urban history, Baroque sculpture, modern architecture and monumental military planning into one destination."
  },
  "es": {
    "locale": "es_ES",
    "title": "Jaroměř y Josefov – herencia gótica y fortaleza imperial | Europe Explorer",
    "description": "Descubre Jaroměř: la iglesia gótica de San Nicolás, la columna mariana de Braun, la Casa Wenke y la fortaleza de Josefov.",
    "kicker": "Una ciudad de tres ríos y una fortaleza con historia",
    "lead": "En la confluencia de tres ríos conviven un centro gótico, la arquitectura moderna de Gočár y la extensa fortaleza de Josefov.",
    "support": "Estamos incorporando progresivamente puntos de interés de Jaroměř y Josefov al mapa.",
    "cta": "Explorar en el mapa",
    "storyTitle": "De ciudad de dote real a fortaleza de Josefov",
    "factLabel": "¿Sabías que…?",
    "fact": "Josefov y Terezín fueron presentadas conjuntamente a la Lista Indicativa de la UNESCO el 18 de noviembre de 2026; todavía no son Patrimonio Mundial inscrito.",
    "imageAlt": "La iglesia gótica de San Nicolás en Jaroměř vista desde la orilla del Elba",
    "back": "Volver a Europe Explorer",
    "story": "Jaroměř nació en la confluencia de los ríos Elba, Úpa y Metuje. La primera referencia escrita data de 1126; en 1298 ya consta como ciudad y, desde 1307, formó parte de las ciudades de dote de las reinas de Bohemia. El centro histórico conserva la iglesia gótica de San Nicolás y una plaza porticada. La columna mariana, obra de Matyáš Bernard Braun realizada entre 1723 y 1727, es uno de sus hitos barrocos. Otro edificio singular es la Casa Wenke, unos grandes almacenes diseñados por Josef Gočár e inaugurados en 1911. La cercana Josefov se construyó entre 1780 y 1787 como fortaleza imperial con extensos pasadizos subterráneos. Desde 1948 forma parte de Jaroměř. Ambas localidades reúnen historia medieval, escultura barroca, arquitectura moderna y urbanismo militar monumental."
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Jaroměř et Josefov – héritage gothique et forteresse impériale | Europe Explorer",
    "description": "Découvrez Jaroměř : l’église gothique Saint-Nicolas, la colonne mariale de Braun, la maison Wenke et la forteresse de Josefov.",
    "kicker": "Une ville de trois rivières et une forteresse chargée d’histoire",
    "lead": "Au confluent de trois rivières se rencontrent un centre gothique, l’architecture moderne de Gočár et la vaste forteresse de Josefov.",
    "support": "Les points d’intérêt cartographiques de Jaroměř et Josefov sont ajoutés progressivement.",
    "cta": "Explorer sur la carte",
    "storyTitle": "De ville dotale des reines à la forteresse de Josefov",
    "factLabel": "Le saviez-vous ?",
    "fact": "Josefov et Terezín ont été proposées ensemble sur la liste indicative de l’UNESCO le 18 novembre 2026 ; elles ne sont pas encore inscrites au patrimoine mondial.",
    "imageAlt": "L’église gothique Saint-Nicolas de Jaroměř vue depuis la rive de l’Elbe",
    "back": "Retour à Europe Explorer",
    "story": "Jaroměř s’est développée au confluent de l’Elbe, de l’Úpa et de la Metuje. Sa première mention écrite date de 1126 ; elle est attestée comme ville en 1298 et devient, dès 1307, une ville dotale des reines de Bohême. Le centre conserve l’église gothique Saint-Nicolas et une place bordée d’arcades. La colonne mariale, réalisée par Matyáš Bernard Braun entre 1723 et 1727, témoigne du baroque. Autre édifice remarquable : la maison Wenke, grand magasin conçu par Josef Gočár et inauguré en 1911. La forteresse voisine de Josefov fut construite entre 1780 et 1787 comme place forte impériale dotée d’un vaste réseau souterrain. Depuis 1948, Josefov fait partie de Jaroměř. Les deux lieux réunissent héritage médiéval, sculpture baroque, architecture moderne et urbanisme militaire monumental."
  },
  "it": {
    "locale": "it_IT",
    "title": "Jaroměř e Josefov – eredità gotica e fortezza imperiale | Europe Explorer",
    "description": "Scopri Jaroměř: la chiesa gotica di San Nicola, la colonna mariana di Braun, la Casa Wenke e la fortezza di Josefov.",
    "kicker": "Una città di tre fiumi e una fortezza ricca di storia",
    "lead": "Alla confluenza di tre fiumi si incontrano un centro gotico, l’architettura moderna di Gočár e la vasta fortezza di Josefov.",
    "support": "I punti di interesse sulla mappa di Jaroměř e Josefov vengono aggiunti gradualmente.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Da città dotale delle regine alla fortezza di Josefov",
    "factLabel": "Lo sapevi?",
    "fact": "Josefov e Terezín sono state presentate insieme alla Lista propositiva UNESCO il 18 novembre 2026; non sono ancora iscritte nella Lista del Patrimonio Mondiale.",
    "imageAlt": "La chiesa gotica di San Nicola a Jaroměř vista dalla riva dell’Elba",
    "back": "Torna a Europe Explorer",
    "story": "Jaroměř si sviluppò alla confluenza dei fiumi Elba, Úpa e Metuje. La prima testimonianza scritta risale al 1126; nel 1298 è documentata come città e dal 1307 figura tra le città dotali delle regine di Boemia. Il centro storico conserva la chiesa gotica di San Nicola. La colonna mariana, realizzata da Matyáš Bernard Braun tra il 1723 e il 1727, è un importante monumento barocco. Un edificio di tutt’altro stile è la Casa Wenke, un grande magazzino progettato da Josef Gočár e inaugurato nel 1911. La vicina fortezza di Josefov fu costruita tra il 1780 e il 1787 come roccaforte imperiale con un vasto sistema di passaggi sotterranei. Dal 1948 Josefov fa parte di Jaroměř. Insieme, i due luoghi raccontano storia medievale, scultura barocca, architettura moderna e urbanistica militare."
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Jaroměř en Josefov – gotisch erfgoed en een keizerlijke vesting | Europe Explorer",
    "description": "Ontdek Jaroměř: de gotische Sint-Nicolaaskerk, Brauns Mariakolom, het Wenkehuis en de vestingstad Josefov.",
    "kicker": "Een stad aan drie rivieren en een vesting vol geschiedenis",
    "lead": "Waar drie rivieren samenkomen, liggen een gotisch centrum, Gočárs moderne architectuur en de uitgestrekte vesting Josefov naast elkaar.",
    "support": "Kaartpunten voor Jaroměř en Josefov worden geleidelijk toegevoegd.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Van bruidsstad van koninginnen tot de vesting Josefov",
    "factLabel": "Wist je dat?",
    "fact": "Josefov en Terezín zijn op 18 november 2026 gezamenlijk voorgedragen voor de voorlopige UNESCO-lijst; ze zijn nog niet ingeschreven als Werelderfgoed.",
    "imageAlt": "De gotische Sint-Nicolaaskerk in Jaroměř, gezien vanaf de oever van de Elbe",
    "back": "Terug naar Europe Explorer",
    "story": "Jaroměř ontstond bij de samenvloeiing van de Elbe, Úpa en Metuje. De oudste schriftelijke vermelding dateert uit 1126; in 1298 wordt de plaats als stad genoemd en vanaf 1307 behoorde zij tot de bruidssteden van de Boheemse koninginnen. Het historische centrum heeft de gotische Sint-Nicolaaskerk. De Mariakolom, gemaakt door Matyáš Bernard Braun tussen 1723 en 1727, is een belangrijk barok monument. Het Wenkehuis, ontworpen door Josef Gočár, opende in 1911. De naburige vesting Josefov werd tussen 1780 en 1787 gebouwd als keizerlijke vestingstad met een uitgebreid ondergronds gangenstelsel. Sinds 1948 maakt Josefov deel uit van Jaroměř. Samen brengen beide plaatsen middeleeuwse stadsgeschiedenis, barokke beeldhouwkunst, moderne architectuur en monumentale militaire stedenbouw bijeen."
  }
}
const TYPE = {
  cs:{city:'město',landmark:'památka',historic_area:'historická oblast',museum:'muzeum',natural_place:'přírodní místo',other:'destinace'},
  de:{city:'Stadt',landmark:'Sehenswürdigkeit',historic_area:'historisches Gebiet',museum:'Museum',natural_place:'Naturgebiet',other:'Reiseziel'},
  en:{city:'city',landmark:'landmark',historic_area:'historic area',museum:'museum',natural_place:'natural place',other:'destination'},
  es:{city:'ciudad',landmark:'monumento',historic_area:'zona histórica',museum:'museo',natural_place:'espacio natural',other:'destino'},
  fr:{city:'ville',landmark:'monument',historic_area:'quartier historique',museum:'musée',natural_place:'site naturel',other:'destination'},
  it:{city:'città',landmark:'monumento',historic_area:'area storica',museum:'museo',natural_place:'luogo naturale',other:'destinazione'},
  nl:{city:'stad',landmark:'bezienswaardigheid',historic_area:'historisch gebied',museum:'museum',natural_place:'natuurgebied',other:'bestemming'}
}
const DISCOVERY = {
  cs:{heading:'Pokračujte v objevování Evropy',intro:'Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.',distance:'přibližně'},
  de:{heading:'Europa weiter entdecken',intro:'Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung – unabhängig von Regional- und Staatsgrenzen.',distance:'ca.'},
  en:{heading:'Keep exploring Europe',intro:'The eight closest other destinations by straight-line distance, regardless of regional or national borders.',distance:'approx.'},
  es:{heading:'Sigue descubriendo Europa',intro:'Los otros ocho destinos más cercanos en línea recta, sin importar las fronteras regionales o nacionales.',distance:'aprox.'},
  fr:{heading:'Continuez à explorer l’Europe',intro:'Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.',distance:'env.'},
  it:{heading:'Continua a esplorare l’Europa',intro:'Le altre otto destinazioni più vicine in linea d’aria, senza considerare i confini regionali o nazionali.',distance:'circa'},
  nl:{heading:'Ontdek verder in Europa',intro:'De acht dichtstbijzijnde andere bestemmingen in vogelvlucht, ongeacht regionale of landsgrenzen.',distance:'ca.'}
}
function esc(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function mapUrl(lang){const p=new URLSearchParams({view:'map',country:'CZ',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return '/?'+p.toString()}
function relatedHtml(lang){
  const copy=DISCOVERY[lang], links=relationsData.relations?.['cz-dvur-kralove-nad-labem']?.[lang]??[]
  if(!links.length)return ''
  const cards=links.map(item=>'<a class="related-card" href="/'+lang+esc(item.route)+'"><strong>'+esc(item.name)+'</strong><span>'+esc(TYPE[lang][item.type]||TYPE[lang].other)+'</span><small>'+esc(copy.distance)+' '+item.distance_km+' km</small></a>').join('')
  return '<section class="related" aria-labelledby="related-title"><div class="related-inner"><h2 id="related-title">'+esc(copy.heading)+'</h2><p>'+esc(copy.intro)+'</p><div class="related-grid">'+cards+'</div></div></section>'
}
export async function onRequestGet({params}){
  const lang=String(params.lang||'').toLowerCase()
  if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
  const t=COPY[lang],canonical=SITE+'/'+lang+SLUG
  const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
  const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
  const breadcrumb=[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/czechia'},{'@type':'ListItem',position:2,name:REGION[lang],item:SITE+'/'+lang+'/places/czechia/east-bohemia'},{'@type':'ListItem',position:3,name:'Jaroměř',item:canonical}]
  const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Jaroměř',alternateName:['Jaromer'],description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:50.356,longitude:15.9213}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:breadcrumb}]
  const html=`<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.related{padding:42px clamp(22px,5.5vw,90px) 58px;border-top:1px solid #263647}.related-inner{max-width:1180px;margin:auto}.related h2{font:700 clamp(22px,3vw,32px) Manrope,sans-serif;color:#f4f1e9;margin:0 0 10px}.related p{color:#aab8c2;line-height:1.7;max-width:760px}.related-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;margin-top:22px}.related-card{display:block;padding:18px;border:1px solid #34495b;border-radius:12px;background:#142437;color:#eef2f4;text-decoration:none}.related-card strong{display:block;margin-bottom:7px}.related-card span{display:block;color:#aab8c2;font-size:13px}.related-card small{display:block;margin-top:12px;color:#e5a45f;font:11px monospace}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head>
<body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${esc(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}/places/czechia/east-bohemia">${esc(REGION[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">Jaroměř</span></nav><div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Jaroměř</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="853" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: <a href="https://commons.wikimedia.org/wiki/User:Petr1888" target="_blank" rel="noopener noreferrer">${PHOTO.author}</a> · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${relatedHtml(lang)}</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${esc(t.back)} ↗</a></footer></div></body></html>`
  return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
