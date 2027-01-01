import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/epinal'
const DESTINATION_ID='fr-epinal'
const CENTER={"lat":"48.1724","lon":"6.4494","zoom":"15"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Basilique_Saint-Maurice_Epinal.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Basilique_Saint-Maurice_Epinal.jpg","author":"Fuinius","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":720,"height":960}
const REGION_PATH='/places/france/grand-est'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Épinal","Epinal, France","Épinal, Vosges","Épinal, Grand Est"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Grand Est",
    "country": "Francie",
    "title": "Épinal – město obrazů na břehu Mosely | Europe Explorer",
    "description": "Poznejte baziliku Saint-Maurice, středověký hrad, Muzeum obrazu a tradici barevných tisků.",
    "kicker": "Město, které proslavily obrázky",
    "lead": "Épinal vyrostlo na břehu Mosely pod středověkým hradem a proslulo obrazovou tvorbou rozšířenou po celé Francii.",
    "support": "Mapa se otevře v historickém centru; další body odpovídají aktuálnímu geografickému pokrytí Europe Exploreru.",
    "cta": "Prozkoumat Épinal na mapě",
    "storyTitle": "Příběh města a jeho dědictví",
    "story": "Épinal vzniklo kolem 10. století na pravém břehu Mosely, pod hradem biskupů z Met. Historické jádro dodnes připomíná bazilika Saint-Maurice. Zlomem pro moderní město se stal rok 1796, kdy Jean-Charles Pellerin založil tiskárnu obrazů. Takzvané images d’Épinal prosluly výraznými barvami a vyprávěcími ilustracemi a rozšířily se daleko za hranice Lotrinska. Později město podpořil textilní průmysl a příchod obyvatel z Alsaska po roce 1870. Dnes tradici připomíná Imagerie d’Épinal a Musée de l’Image, zatímco uličky starého města, hradní návrší a promenády podél Mosely dávají Épinalu osobitý charakter.",
    "factLabel": "Věděli jste?",
    "fact": "Tiskárnu obrazů, která proslavila images d’Épinal, založil Jean-Charles Pellerin roku 1796.",
    "imageAlt": "Bazilika Saint-Maurice v historickém centru Épinal",
    "photoCredit": "Photo: Fuinius · CC BY-SA 4.0",
    "back": "Zpět do Grand Est"
  },
  "de": {
    "locale": "de_DE",
    "region": "Grand Est",
    "country": "Frankreich",
    "title": "Épinal – die Stadt der Bilder an der Mosel | Europe Explorer",
    "description": "Entdecken Sie die Basilika Saint-Maurice, die mittelalterliche Burg und das Musée de l’Image.",
    "kicker": "Eine Stadt, berühmt für ihre Bilder",
    "lead": "Épinal entstand am Ufer der Mosel unterhalb einer mittelalterlichen Burg und wurde durch farbenfrohe Bilderdrucke bekannt.",
    "support": "Die Karte öffnet sich in der historischen Innenstadt; weitere Punkte spiegeln die aktuelle geografische Abdeckung von Europe Explorer wider.",
    "cta": " Épinal auf der Karte",
    "storyTitle": "Geschichte und kulturelles Erbe",
    "story": "Épinal entstand um das 10. Jahrhundert am rechten Ufer der Mosel unterhalb einer Burg der Bischöfe von Metz. Im historischen Zentrum erinnert die Basilika Saint-Maurice an eine lange Baugeschichte. 1796 gründete Jean-Charles Pellerin eine Bilderdruckerei. Die images d’Épinal wurden für kräftige Farben und erzählerische Illustrationen berühmt und verbreiteten sich weit über Lothringen hinaus. Später prägten Textilindustrie und der Zuzug aus dem Elsass nach 1870 die Stadt. Heute bewahren die Imagerie d’Épinal und das Musée de l’Image diese Tradition. Die Gassen der Altstadt, der Burgberg und die Wege entlang der Mosel verleihen Épinal seinen eigenen Charakter.",
    "factLabel": "Schon gewusst?",
    "fact": "Jean-Charles Pellerin gründete 1796 die Druckerei hinter den berühmten images d’Épinal.",
    "imageAlt": "Die Basilika Saint-Maurice in der Altstadt von Épinal",
    "photoCredit": "Photo: Fuinius · CC BY-SA 4.0",
    "back": "Zurück nach Grand Est"
  },
  "en": {
    "locale": "en_GB",
    "region": "Grand Est",
    "country": "France",
    "title": "Épinal – the image-making town on the Moselle | Europe Explorer",
    "description": "Discover Saint-Maurice Basilica, the medieval castle, the Museum of the Image and a celebrated printmaking tradition.",
    "kicker": "A town made famous by its pictures",
    "lead": "Épinal grew beside the Moselle beneath a medieval castle and became renowned for colourful prints that travelled across France.",
    "support": "The map opens in the historic centre; nearby points reflect Europe Explorer’s current geographic coverage.",
    "cta": "Explore Épinal on the map",
    "storyTitle": "A town shaped by its history",
    "story": "Épinal emerged around the tenth century on the right bank of the Moselle, below a castle built by the bishops of Metz. The historic centre is marked by Saint-Maurice Basilica. A turning point came in 1796, when Jean-Charles Pellerin founded a printworks for popular images. The images d’Épinal became known for vivid colours and narrative illustrations, spreading far beyond Lorraine. Textile manufacturing later helped shape the town, as did the arrival of people from Alsace after 1870. Today the Imagerie d’Épinal and the Museum of the Image preserve this tradition. The old lanes, castle hill and riverside paths give Épinal a character of its own.",
    "factLabel": "Did you know?",
    "fact": "Jean-Charles Pellerin founded the printworks behind the famous images d’Épinal in 1796.",
    "imageAlt": "Saint-Maurice Basilica in the historic centre of Épinal",
    "photoCredit": "Photo: Fuinius · CC BY-SA 4.0",
    "back": "Back to Grand Est"
  },
  "es": {
    "locale": "es_ES",
    "region": "Grand Est",
    "country": "Francia",
    "title": "Épinal – la ciudad de las imágenes junto al Mosela | Europe Explorer",
    "description": "Descubre la basílica de Saint-Maurice, el castillo medieval y el Museo de la Imagen.",
    "kicker": "Una ciudad famosa por sus imágenes",
    "lead": "Épinal creció junto al Mosela, bajo un castillo medieval, y se hizo conocida por sus estampas de colores vivos.",
    "support": "El mapa se abre en el centro histórico; los demás puntos reflejan la cobertura geográfica actual de Europe Explorer.",
    "cta": "Explorar Épinal en el mapa",
    "storyTitle": "Una ciudad marcada por su historia",
    "story": "Épinal nació hacia el siglo X en la orilla derecha del Mosela, bajo un castillo de los obispos de Metz. Su centro histórico conserva la basílica de Saint-Maurice. Un momento decisivo llegó en 1796, cuando Jean-Charles Pellerin fundó un taller de impresión de imágenes populares. Las images d’Épinal destacaron por sus colores intensos y sus ilustraciones narrativas, y alcanzaron fama mucho más allá de Lorena. Más tarde, la industria textil y la llegada de habitantes de Alsacia después de 1870 transformaron la ciudad. Hoy la Imagerie d’Épinal y el Museo de la Imagen mantienen viva esta tradición. Las calles antiguas, la colina del castillo y los paseos junto al Mosela completan su carácter.",
    "factLabel": "¿Sabías que…?",
    "fact": "Jean-Charles Pellerin fundó en 1796 el taller que dio fama a las images d’Épinal.",
    "imageAlt": "La basílica de Saint-Maurice en el centro histórico de Épinal",
    "photoCredit": "Photo: Fuinius · CC BY-SA 4.0",
    "back": "Volver a Grand Est"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Grand Est",
    "country": "France",
    "title": "Épinal – la cité des images au bord de la Moselle | Europe Explorer",
    "description": "Découvrez la basilique Saint-Maurice, le château médiéval et le Musée de l’Image.",
    "kicker": "Une ville rendue célèbre par ses images",
    "lead": "Épinal s’est développée au bord de la Moselle, sous un château médiéval, avant de devenir célèbre pour ses images colorées.",
    "support": "La carte s’ouvre dans le centre historique ; les autres points reflètent la couverture géographique actuelle d’Europe Explorer.",
    "cta": "Explorer Épinal sur la carte",
    "storyTitle": "Une ville façonnée par son histoire",
    "story": "Épinal apparaît vers le Xe siècle sur la rive droite de la Moselle, au pied d’un château construit par les évêques de Metz. Le centre ancien conserve la basilique Saint-Maurice. Un tournant survient en 1796 lorsque Jean-Charles Pellerin fonde une imagerie. Les images d’Épinal deviennent célèbres pour leurs couleurs vives et leurs illustrations narratives, diffusées bien au-delà de la Lorraine. L’industrie textile contribue ensuite à l’essor de la ville, tout comme l’arrivée d’habitants d’Alsace après 1870. Aujourd’hui, l’Imagerie d’Épinal et le Musée de l’Image perpétuent cette tradition. Les ruelles anciennes, la colline du château et les promenades le long de la Moselle donnent à Épinal son caractère propre.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Jean-Charles Pellerin fonde en 1796 l’atelier à l’origine des célèbres images d’Épinal.",
    "imageAlt": "La basilique Saint-Maurice dans le centre historique d’Épinal",
    "photoCredit": "Photo: Fuinius · CC BY-SA 4.0",
    "back": "Retour à Grand Est"
  },
  "it": {
    "locale": "it_IT",
    "region": "Grand Est",
    "country": "Francia",
    "title": "Épinal – la città delle immagini sulle rive della Mosella | Europe Explorer",
    "description": "Scopri la basilica di Saint-Maurice, il castello medievale e il Museo dell’Immagine.",
    "kicker": "Una città resa famosa dalle sue immagini",
    "lead": "Épinal si sviluppò lungo la Mosella sotto un castello medievale e divenne famosa per le sue stampe dai colori vivaci.",
    "support": "La mappa si apre nel centro storico; gli altri punti riflettono l’attuale copertura geografica di Europe Explorer.",
    "cta": "Esplora Épinal sulla mappa",
    "storyTitle": "Una città plasmata dalla sua storia",
    "story": "Épinal nacque intorno al X secolo sulla riva destra della Mosella, sotto un castello dei vescovi di Metz. Il centro storico conserva la basilica di Saint-Maurice. Nel 1796 Jean-Charles Pellerin fondò una stamperia di immagini popolari. Le images d’Épinal divennero note per i colori vivaci e le illustrazioni narrative, diffuse ben oltre la Lorena. In seguito l’industria tessile contribuì alla crescita della città, insieme all’arrivo di abitanti dall’Alsazia dopo il 1870. Oggi l’Imagerie d’Épinal e il Musée de l’Image custodiscono questa tradizione. Le strade antiche, la collina del castello e i percorsi lungo la Mosella danno a Épinal un carattere particolare.",
    "factLabel": "Lo sapevi?",
    "fact": "Jean-Charles Pellerin fondò nel 1796 la stamperia che rese famose le images d’Épinal.",
    "imageAlt": "La basilica di Saint-Maurice nel centro storico di Épinal",
    "photoCredit": "Photo: Fuinius · CC BY-SA 4.0",
    "back": "Torna a Grand Est"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Grand Est",
    "country": "Frankrijk",
    "title": "Épinal – de stad van prenten aan de Moezel | Europe Explorer",
    "description": "Ontdek de basiliek Saint-Maurice, het middeleeuwse kasteel en het Museum van het Beeld.",
    "kicker": "Een stad die bekend werd door haar prenten",
    "lead": "Épinal groeide aan de Moezel onder een middeleeuws kasteel en werd beroemd om kleurrijke prenten.",
    "support": "De kaart opent in het historische centrum; andere punten weerspiegelen de huidige geografische dekking van Europe Explorer.",
    "cta": "Ontdek Épinal op de kaart",
    "storyTitle": "Een stad gevormd door haar geschiedenis",
    "story": "Épinal ontstond rond de tiende eeuw op de rechteroever van de Moezel, onder een kasteel van de bisschoppen van Metz. In het historische centrum staat de basiliek Saint-Maurice. In 1796 richtte Jean-Charles Pellerin een drukkerij voor populaire afbeeldingen op. De images d’Épinal werden bekend om hun heldere kleuren en verhalende illustraties en verspreidden zich ver buiten Lotharingen. Later vormden de textielindustrie en de komst van inwoners uit de Elzas na 1870 de stad. Vandaag bewaren de Imagerie d’Épinal en het Musée de l’Image deze traditie. De oude straten, de kasteelheuvel en de wandelpaden langs de Moezel geven Épinal een eigen karakter.",
    "factLabel": "Wist je dat?",
    "fact": "Jean-Charles Pellerin richtte in 1796 de drukkerij op die de images d’Épinal beroemd maakte.",
    "imageAlt": "De basiliek Saint-Maurice in het historische centrum van Épinal",
    "photoCredit": "Photo: Fuinius · CC BY-SA 4.0",
    "back": "Terug naar Grand Est"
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
