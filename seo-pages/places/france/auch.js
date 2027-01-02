import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/auch'
const DESTINATION_ID='fr-auch'
const CENTER={lat:'43.645973',lon:'0.584502',zoom:'16'}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Auch_-_Cath%C3%A9drale_Sainte-Marie_87.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Auch_-_Cath%C3%A9drale_Sainte-Marie_87.jpg","author":"Renhour48","license":"CC0 1.0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/","width":4896,"height":3672}
const REGION_PATH='/places/france/occitanie'
const COUNTRY_PATH='/places/france'
const ALIASES=["Auch","Auch, Gers","Auch, Occitanie","Auch, France","Auch, Gascony"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Occitanie",
    "country": "Francie",
    "title": "Auch – katedrála a monumentální schodiště Gaskoňska | Europe Explorer",
    "description": "Poznejte Auch: katedrálu Sainte-Marie, monumentální schodiště a historické srdce Gaskoňska.",
    "kicker": "Město nad údolím Gers",
    "lead": "Auch spojuje gaskoňskou historii s katedrálou na Svatojakubské cestě a schodištěm mezi horním a dolním městem.",
    "support": "Mapa vás zavede ke katedrále Sainte-Marie, monumentálnímu schodišti i do historických ulic.",
    "cta": "Prozkoumat Auch na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Monumentální schodiště dokončené roku 1863 překonává 35 metrů a má 374 stupňů.",
    "storyTitle": "Katedrála, schodiště a gaskoňský život",
    "imageAlt": "Katedrála Sainte-Marie v Auch",
    "story": "Auch leží na svahu nad údolím řeky Gers a bývalo historickým centrem Gaskoňska. Jeho panorama ovládá katedrála Sainte-Marie, stavěná v letech 1489–1680 na místě starší románské svatyně. Pozdně gotická stavba dostala renesanční průčelí se dvěma 44 metrů vysokými věžemi. Uvnitř vynikají vitráže Arnauda de Moles z 16. století a dubový chór s více než 1 500 vyřezávanými postavami. Katedrála patří k památkám UNESCO na Svatojakubských cestách. Z dolního města stoupá k historickému centru monumentální schodiště dokončené roku 1863. Překonává výšku 35 metrů a v dvojitých ramenech má celkem 374 stupňů. Na jeho odpočívadle stojí od roku 1992 dílo Jaumea Plensy Observatoř času, které připomíná ničivé povodně roku 1977. Auch tak spojuje poutní dědictví, umění a každodenní život Gaskoňska.",
    "back": "Zpět do Occitanie"
  },
  "de": {
    "locale": "de_DE",
    "region": "Occitanie",
    "country": "Frankreich",
    "title": "Auch – Kathedrale und Monumentaltreppe im Herzen der Gascogne | Europe Explorer",
    "description": "Entdecken Sie Auch: die Kathedrale Sainte-Marie, die Monumentaltreppe und das historische Zentrum der Gascogne.",
    "kicker": "Eine Stadt über dem Gers-Tal",
    "lead": "Auch verbindet gaskognische Geschichte mit einer Kathedrale am Jakobsweg und einer Treppe zwischen Ober- und Unterstadt.",
    "support": "Die Karte führt zur Kathedrale Sainte-Marie, zur Monumentaltreppe und in die historischen Gassen.",
    "cta": "Auch auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Die 1863 vollendete Monumentaltreppe überwindet 35 Höhenmeter und zählt 374 Stufen.",
    "storyTitle": "Kathedrale, Treppe und gaskognisches Leben",
    "imageAlt": "Die Kathedrale Sainte-Marie in Auch",
    "story": "Auch liegt am Hang über dem Gers-Tal und war ein Zentrum der Gascogne. Die Kathedrale Sainte-Marie entstand 1489–1680 am Ort einer romanischen Vorgängerkirche. Ihr spätgotischer Bau erhielt eine Renaissancefassade mit zwei 44 Meter hohen Türmen. Im Inneren beeindrucken Glasfenster von Arnaud de Moles aus dem 16. Jahrhundert und das Eichenholz-Chorgestühl mit über 1.500 geschnitzten Figuren. Als Station der Jakobswege gehört die Kathedrale zum UNESCO-Welterbe. Eine monumentale Treppe verbindet die Unterstadt mit der Altstadt. 1863 fertiggestellt, überwindet sie 35 Höhenmeter und hat mit den Doppelläufen 374 Stufen. Seit 1992 erinnert Jaume Plensas „Observatorium der Zeit“ auf einem Absatz an die Überschwemmungen von 1977. Auch vereint Pilgergeschichte, Kunst und Gascogne.",
    "back": "Zurück nach Occitanie"
  },
  "en": {
    "locale": "en_US",
    "region": "Occitanie",
    "country": "France",
    "title": "Auch – cathedral and monumental staircase in Gascony | Europe Explorer",
    "description": "Discover Auch: Sainte-Marie Cathedral, the monumental staircase and the historic heart of Gascony.",
    "kicker": "A town above the Gers valley",
    "lead": "Auch connects Gascon history with a cathedral on the Way of St James and a grand stairway linking its upper and lower town.",
    "support": "The map guides you to Sainte-Marie Cathedral, the monumental staircase and the historic streets.",
    "cta": "Explore Auch on the map",
    "factLabel": "Did you know?",
    "fact": "Completed in 1863, Auch’s monumental staircase rises 35 metres and has 374 steps.",
    "storyTitle": "Cathedral, staircase and Gascon life",
    "imageAlt": "Sainte-Marie Cathedral in Auch",
    "story": "Auch rises above the Gers valley and was a historic Gascon centre. Sainte-Marie Cathedral was built from 1489 to 1680 on the site of a Romanesque church. Its late Gothic structure has a Renaissance façade between two 44-metre towers. Inside are 16th-century stained glass by Arnaud de Moles and oak choir stalls with over 1,500 carved figures. The cathedral belongs to the UNESCO-listed Routes of Santiago de Compostela. A monumental staircase links the lower town to the old centre. Completed in 1863, it climbs 35 metres and has 374 steps across its double flights. Since 1992, one landing has held Jaume Plensa’s Observatory of Time, recalling the 1977 floods. Auch brings together pilgrimage, art and Gascon heritage.",
    "back": "Back to Occitanie"
  },
  "es": {
    "locale": "es_ES",
    "region": "Occitanie",
    "country": "Francia",
    "title": "Auch – catedral y escalinata monumental de Gascuña | Europe Explorer",
    "description": "Descubre Auch: la catedral de Sainte-Marie, la escalinata monumental y el corazón histórico de Gascuña.",
    "kicker": "Una ciudad sobre el valle del Gers",
    "lead": "Auch une la historia gascona con una catedral del Camino de Santiago y una gran escalinata entre la ciudad alta y la baja.",
    "support": "El mapa te guía a la catedral de Sainte-Marie, la escalinata monumental y las calles históricas.",
    "cta": "Explorar Auch en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "Terminada en 1863, la escalinata monumental salva 35 metros y cuenta 374 peldaños.",
    "storyTitle": "Catedral, escalinata y vida gascona",
    "imageAlt": "La catedral de Sainte-Marie en Auch",
    "story": "Auch se alza sobre el valle del Gers y fue un centro histórico de Gascuña. La catedral de Sainte-Marie se construyó entre 1489 y 1680 sobre una iglesia románica. Su estructura gótica tardía recibió una fachada renacentista entre dos torres de 44 metros. En el interior destacan las vidrieras de Arnaud de Moles del siglo XVI y el coro de roble con más de 1.500 figuras talladas. La catedral pertenece al Patrimonio Mundial de la UNESCO por los Caminos de Santiago. Una escalinata monumental une la ciudad baja con el casco histórico. Terminada en 1863, salva 35 metros y cuenta 374 peldaños en sus tramos dobles. Desde 1992, un descansillo acoge el «Observatorio del tiempo» de Jaume Plensa, recuerdo de las inundaciones de 1977. Auch reúne peregrinación, arte y memoria gascona.",
    "back": "Volver a Occitanie"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Occitanie",
    "country": "France",
    "title": "Auch – cathédrale et escalier monumental de Gascogne | Europe Explorer",
    "description": "Découvrez Auch : cathédrale Sainte-Marie, escalier monumental et cœur historique de la Gascogne.",
    "kicker": "Une ville au-dessus de la vallée du Gers",
    "lead": "Auch associe histoire gasconne, cathédrale sur les chemins de Saint-Jacques et grand escalier entre ville haute et ville basse.",
    "support": "La carte mène à la cathédrale Sainte-Marie, à l’escalier monumental et aux rues anciennes.",
    "cta": "Explorer Auch sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Achevé en 1863, l’escalier monumental franchit 35 mètres et compte 374 marches.",
    "storyTitle": "Cathédrale, escalier et vie gasconne",
    "imageAlt": "La cathédrale Sainte-Marie à Auch",
    "story": "Auch domine la vallée du Gers et fut un centre de Gascogne. La cathédrale Sainte-Marie fut construite de 1489 à 1680 sur le site d’une église romane. Son architecture gothique flamboyante s’achève par une façade Renaissance entre deux tours de 44 mètres. À l’intérieur, les vitraux du XVIe siècle d’Arnaud de Moles et les stalles de chêne aux 1 500 figures sculptées sont remarquables. Elle figure au patrimoine UNESCO des chemins de Saint-Jacques. Un escalier monumental relie la ville basse au centre ancien. Achevé en 1863, il franchit 35 mètres de dénivelé et compte 374 marches avec les doubles volées. Depuis 1992, un palier accueille l’Observatoire du temps de Jaume Plensa, souvenir des crues de 1977. Auch mêle pèlerinage, art et culture gasconne.",
    "back": "Retour à Occitanie"
  },
  "it": {
    "locale": "it_IT",
    "region": "Occitanie",
    "country": "Francia",
    "title": "Auch – cattedrale e scalinata monumentale della Guascogna | Europe Explorer",
    "description": "Scopri Auch: la cattedrale di Sainte-Marie, la scalinata monumentale e il cuore storico della Guascogna.",
    "kicker": "Una città sopra la valle del Gers",
    "lead": "Auch unisce la storia guascone a una cattedrale sul Cammino di Santiago e a una scalinata tra città alta e bassa.",
    "support": "La mappa conduce alla cattedrale di Sainte-Marie, alla scalinata monumentale e alle vie storiche.",
    "cta": "Esplora Auch sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Completata nel 1863, la scalinata monumentale supera 35 metri e conta 374 gradini.",
    "storyTitle": "Cattedrale, scalinata e vita guascone",
    "imageAlt": "La cattedrale di Sainte-Marie ad Auch",
    "story": "Auch domina la valle del Gers da un pendio ed è un centro storico della Guascogna. La cattedrale di Sainte-Marie fu costruita tra il 1489 e il 1680 sul sito di una chiesa romanica. La struttura gotica ha una facciata rinascimentale tra due torri alte 44 metri. All’interno spiccano le vetrate del XVI secolo di Arnaud de Moles e il coro in quercia con oltre 1.500 figure scolpite. La cattedrale fa parte del patrimonio UNESCO lungo i Cammini di Santiago. Dal quartiere basso sale al centro storico una scalinata monumentale, completata nel 1863: supera 35 metri di dislivello e conta 374 gradini, comprese le rampe doppie. Dal 1992 un pianerottolo ospita l’Osservatorio del tempo di Jaume Plensa, memoria delle alluvioni del 1977. Auch unisce pellegrinaggi, arte e vita guascone.",
    "back": "Torna a Occitanie"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Occitanie",
    "country": "Frankrijk",
    "title": "Auch – kathedraal en monumentale trap in Gascogne | Europe Explorer",
    "description": "Ontdek Auch: de kathedraal Sainte-Marie, de monumentale trap en het historische hart van Gascogne.",
    "kicker": "Een stad boven de Gersvallei",
    "lead": "Auch verbindt de geschiedenis van Gascogne met een kathedraal aan de pelgrimsroute en een trap tussen boven- en benedenstad.",
    "support": "De kaart leidt naar de kathedraal Sainte-Marie, de monumentale trap en historische straten.",
    "cta": "Ontdek Auch op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "De monumentale trap werd in 1863 voltooid, overbrugt 35 meter en telt 374 treden.",
    "storyTitle": "Kathedraal, trap en het leven in Gascogne",
    "imageAlt": "De kathedraal Sainte-Marie in Auch",
    "story": "Auch ligt op de helling boven de Gersvallei en was een centrum van Gascogne. De kathedraal Sainte-Marie werd van 1489 tot 1680 gebouwd op de plek van een romaanse kerk. Het laatgotische gebouw kreeg een renaissancegevel met twee torens van 44 meter. Binnen zijn de zestiende-eeuwse glasramen van Arnaud de Moles te zien en het eiken koor met ruim 1.500 gebeeldhouwde figuren. De kathedraal maakt deel uit van het UNESCO-Werelderfgoed van de Pelgrimsroutes naar Santiago. Een monumentale trap verbindt de benedenstad met het oude centrum. Voltooid in 1863 overbrugt hij 35 meter hoogteverschil en telt hij met de dubbele trappen 374 treden. Sinds 1992 herinnert Jaume Plensa’s Observatorium van de Tijd op een bordes aan de overstromingen van 1977. Auch verbindt pelgrimage, kunst en Gascogne.",
    "back": "Terug naar Occitanie"
  }
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const style="\n@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');\n:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}\n@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}\n@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n"

export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const cityName='Auch';const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'image':PHOTO.src,'containedInPlace':{'@type':'AdministrativeArea','name':t.region+', '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':t.region,'addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}]};const breadcrumb='<div class="crumb"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> › <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> › '+esc(cityName)+'</div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} ↗</a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="license">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story"><article><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section><section>${discovery}</section></main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${REGION_PATH}">${esc(t.back)}</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
