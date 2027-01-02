import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/perpignan'
const DESTINATION_ID='fr-perpignan'
const CENTER={lat:'42.6986',lon:'2.8956',zoom:'16'}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO={"src":"https://upload.wikimedia.org/wikipedia/commons/9/9c/Palace_of_the_kings_of_Majorca.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Palace_of_the_kings_of_Majorca.jpg","author":"Fernandopascullo","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":5079,"height":2857}
const REGION_PATH='/places/france/occitanie'
const COUNTRY_PATH='/places/france'
const ALIASES=['Perpignan','Perpinyà','Perpiñán','Perpignan, Pyrénées-Orientales','Perpignan, Occitanie','Perpignan, France']
const T={
  "cs": {
    "locale":"cs_CZ","region":"Occitanie","country":"Francie",
    "title":"Perpignan – palác mallorských králů a katalánské dědictví | Europe Explorer",
    "description":"Objevte Perpignan: někdejší hlavní město mallorského království, gotický Palais des Rois de Majorque a pevnostní bránu Castillet.",
    "kicker":"Katalánské město mezi Pyrenejemi a Středozemním mořem",
    "lead":"Perpignan vyrostlo na křižovatce katalánských a francouzských dějin. Nad starým městem se zvedá palác mallorských králů, zatímco červenobílý Castillet připomíná někdejší opevněné vstupy.",
    "support":"Mapa vás zavede k paláci mallorských králů, katedrále Saint-Jean-Baptiste i k bráně Castillet v historickém centru.",
    "cta":"Prozkoumat Perpignan na mapě","factLabel":"Věděli jste?",
    "fact":"Perpignan bylo kontinentálním hlavním městem mallorského království v letech 1276–1344.",
    "storyTitle":"Město, v němž se potkaly koruny a jazyky",
    "imageAlt":"Kamenné opevnění a hlavní západní průčelí paláce mallorských králů v Perpignanu",
    "story":"Perpignan se v raném středověku rozvíjelo v krajině Roussillonu, na cestách mezi Pyrenejemi a pobřežím. Ve 13. století získalo mimořádný význam: v letech 1276 až 1344 bylo kontinentálním hlavním městem mallorského království. Jakub II. zahájil roku 1274 stavbu paláce na návrší Puig del Rei; jeho kaple, nádvoří a obytná křídla spojovala královské sídlo s pevností. Ve stejném období se rozšiřovala městská čtvrť kolem kostela Saint-Jean a začala vznikat budoucí katedrála. Pozdější soupeření Aragonské koruny a Francie proměnilo Roussillon v pohraniční území. Castillet, vybudovaný ve 14. století a později rozšířený, střežil přístup do města a stal se jeho symbolem. Pyrenejská smlouva z roku 1659 připojila oblast k Francii, ale katalánština, barvy sang et or i místní slavnosti dodnes připomínají její kulturní vrstvy.",
    "back":"Zpět na Europe Explorer"
  },
  "de": {
    "locale":"de_DE","region":"Occitanie","country":"Frankreich",
    "title":"Perpignan – Palast der Könige von Mallorca und katalanisches Erbe | Europe Explorer",
    "description":"Entdecken Sie Perpignan: die ehemalige Hauptstadt des Königreichs Mallorca, den gotischen Palast der Könige von Mallorca und das befestigte Castillet.",
    "kicker":"Katalanische Stadt zwischen Pyrenäen und Mittelmeer",
    "lead":"Perpignan liegt an einer Schnittstelle französischer und katalanischer Geschichte. Über der Altstadt erhebt sich der Palast der Könige von Mallorca, während das Castillet an die einstigen befestigten Stadteingänge erinnert.",
    "support":"Die Karte führt zum Palast der Könige von Mallorca, zur Kathedrale Saint-Jean-Baptiste und zum Castillet in der historischen Altstadt.",
    "cta":"Perpignan auf der Karte entdecken","factLabel":"Schon gewusst?",
    "fact":"Von 1276 bis 1344 war Perpignan die kontinentale Hauptstadt des Königreichs Mallorca.",
    "storyTitle":"Eine Stadt zwischen Königreichen und Sprachen",
    "imageAlt":"Steinerne Befestigung und westliche Hauptfassade des Palasts der Könige von Mallorca in Perpignan",
    "story":"Perpignan entwickelte sich im frühen Mittelalter in der Landschaft des Roussillon, an den Wegen zwischen Pyrenäen und Küste. Im 13. Jahrhundert gewann die Stadt besondere Bedeutung: Von 1276 bis 1344 war sie die kontinentale Hauptstadt des Königreichs Mallorca. Jakob II. ließ ab 1274 auf dem Hügel Puig del Rei einen Palast errichten; Kapelle, Hof und Wohnflügel verbanden königliche Residenz und Festung. Zur selben Zeit wuchs das Viertel um Saint-Jean, und der Bau der späteren Kathedrale begann. Die Rivalität zwischen der Krone von Aragón und Frankreich machte das Roussillon später zum Grenzland. Das im 14. Jahrhundert errichtete und später erweiterte Castillet bewachte den Zugang zur Stadt und wurde zu ihrem Wahrzeichen. Der Pyrenäenvertrag von 1659 gliederte die Region Frankreich an. Katalanische Sprache, die Farben Sang et Or und lebendige Feste bewahren bis heute die vielschichtige Identität der Stadt.",
    "back":"Zurück zu Europe Explorer"
  },
  "en": {
    "locale":"en_US","region":"Occitanie","country":"France",
    "title":"Perpignan – Palace of the Kings of Majorca and Catalan heritage | Europe Explorer",
    "description":"Explore Perpignan, the former mainland capital of the Kingdom of Majorca, with its Gothic royal palace and fortified Castillet gate.",
    "kicker":"A Catalan city between the Pyrenees and the Mediterranean",
    "lead":"Perpignan stands at a crossroads of French and Catalan history. The Palace of the Kings of Majorca rises above the old town, while the red-brick Castillet recalls the city’s fortified entrances.",
    "support":"The map leads to the Palace of the Kings of Majorca, Saint-Jean-Baptiste Cathedral and the Castillet in the historic centre.",
    "cta":"Explore Perpignan on the map","factLabel":"Did you know?",
    "fact":"Perpignan was the mainland capital of the Kingdom of Majorca from 1276 to 1344.",
    "storyTitle":"A city shaped by kingdoms and languages",
    "imageAlt":"Stone fortifications and the west façade of the Palace of the Kings of Majorca in Perpignan",
    "story":"Perpignan grew in the early Middle Ages in the Roussillon plain, along routes linking the Pyrenees with the coast. Its importance rose sharply in the thirteenth century: from 1276 to 1344 it served as the mainland capital of the Kingdom of Majorca. James II began building a palace on Puig del Rei hill in 1274; its chapel, courtyard and residential wings combined royal residence with stronghold. At the same time, new quarters developed around Saint-Jean and work began on the future cathedral. Later rivalry between the Crown of Aragon and France turned Roussillon into a contested borderland. The Castillet, built in the fourteenth century and enlarged later, guarded an entrance to the city and became its emblem. The Treaty of the Pyrenees brought the region under French rule in 1659, yet Catalan remains part of local identity. The language, sang et or colours and public celebrations still express the meeting of cultures that defines Perpignan.",
    "back":"Back to Europe Explorer"
  },
  "es": {
    "locale":"es_ES","region":"Occitanie","country":"Francia",
    "title":"Perpiñán – Palacio de los Reyes de Mallorca e identidad catalana | Europe Explorer",
    "description":"Descubre Perpiñán, antigua capital continental del reino de Mallorca, con su palacio gótico y la fortificada puerta del Castillet.",
    "kicker":"Una ciudad catalana entre los Pirineos y el Mediterráneo",
    "lead":"Perpiñán se encuentra en el cruce de las historias francesa y catalana. El Palacio de los Reyes de Mallorca domina el casco antiguo y el Castillet recuerda las antiguas entradas fortificadas.",
    "support":"El mapa te guía al Palacio de los Reyes de Mallorca, la catedral de Saint-Jean-Baptiste y el Castillet del centro histórico.",
    "cta":"Explorar Perpiñán en el mapa","factLabel":"¿Sabías que…?",
    "fact":"Perpiñán fue capital continental del reino de Mallorca entre 1276 y 1344.",
    "storyTitle":"Una ciudad entre reinos y lenguas",
    "imageAlt":"Murallas de piedra y fachada occidental del Palacio de los Reyes de Mallorca en Perpiñán",
    "story":"Perpiñán creció durante la Alta Edad Media en la llanura del Rosellón, junto a las rutas que unían los Pirineos con la costa. En el siglo XIII adquirió un papel decisivo: entre 1276 y 1344 fue la capital continental del reino de Mallorca. Jaime II inició en 1274 la construcción de un palacio en la colina del Puig del Rei; su capilla, patio y dependencias residenciales reunían residencia real y fortaleza. Al mismo tiempo se desarrollaron nuevos barrios alrededor de Saint-Jean y comenzó la futura catedral. La rivalidad posterior entre la Corona de Aragón y Francia convirtió el Rosellón en territorio fronterizo. El Castillet, levantado en el siglo XIV y ampliado más tarde, vigilaba una de las entradas de la ciudad y acabó convertido en su emblema. El Tratado de los Pirineos incorporó la región a Francia en 1659, pero la lengua catalana, los colores sang et or y las fiestas populares siguen expresando la identidad plural de Perpiñán.",
    "back":"Volver a Europe Explorer"
  },
  "fr": {
    "locale":"fr_FR","region":"Occitanie","country":"France",
    "title":"Perpignan – palais des rois de Majorque et héritage catalan | Europe Explorer",
    "description":"Découvrez Perpignan, ancienne capitale continentale du royaume de Majorque, son palais gothique et la porte fortifiée du Castillet.",
    "kicker":"Une ville catalane entre Pyrénées et Méditerranée",
    "lead":"Perpignan se trouve au carrefour des histoires française et catalane. Le palais des rois de Majorque domine la vieille ville, tandis que le Castillet rappelle les anciennes entrées fortifiées.",
    "support":"La carte vous conduit au palais des rois de Majorque, à la cathédrale Saint-Jean-Baptiste et au Castillet du centre historique.",
    "cta":"Explorer Perpignan sur la carte","factLabel":"Le saviez-vous ?",
    "fact":"Perpignan fut la capitale continentale du royaume de Majorque de 1276 à 1344.",
    "storyTitle":"Une ville au croisement des royaumes et des langues",
    "imageAlt":"Fortifications de pierre et façade occidentale du palais des rois de Majorque à Perpignan",
    "story":"Perpignan se développa au haut Moyen Âge dans la plaine du Roussillon, sur les routes reliant les Pyrénées au littoral. Au XIIIe siècle, la ville prit une importance nouvelle : de 1276 à 1344, elle fut la capitale continentale du royaume de Majorque. Jacques II entreprit en 1274 la construction d’un palais sur la colline du Puig del Rei ; chapelle, cour et ailes résidentielles associaient résidence royale et forteresse. Dans le même temps, de nouveaux quartiers se développèrent autour de Saint-Jean et le chantier de la future cathédrale commença. Les rivalités entre la couronne d’Aragon et la France firent ensuite du Roussillon une terre de frontière. Édifié au XIVe siècle puis agrandi, le Castillet surveillait l’entrée de la ville et devint son emblème. Le traité des Pyrénées rattacha la région à la France en 1659, sans effacer son identité catalane : langue, couleurs sang et or et fêtes populaires en témoignent encore.",
    "back":"Retour à Europe Explorer"
  },
  "it": {
    "locale":"it_IT","region":"Occitanie","country":"Francia",
    "title":"Perpignano – Palazzo dei Re di Maiorca e identità catalana | Europe Explorer",
    "description":"Scopri Perpignano, antica capitale continentale del regno di Maiorca, il suo palazzo gotico e la porta fortificata del Castillet.",
    "kicker":"Una città catalana tra Pirenei e Mediterraneo",
    "lead":"Perpignano si trova all’incrocio tra storia francese e catalana. Il Palazzo dei Re di Maiorca domina il centro antico, mentre il Castillet ricorda gli antichi ingressi fortificati.",
    "support":"La mappa conduce al Palazzo dei Re di Maiorca, alla cattedrale di Saint-Jean-Baptiste e al Castillet nel centro storico.",
    "cta":"Esplora Perpignano sulla mappa","factLabel":"Lo sapevi?",
    "fact":"Dal 1276 al 1344 Perpignano fu la capitale continentale del regno di Maiorca.",
    "storyTitle":"Una città tra regni e lingue",
    "imageAlt":"Fortificazioni in pietra e facciata occidentale del Palazzo dei Re di Maiorca a Perpignano",
    "story":"Perpignano si sviluppò nell’Alto Medioevo nella pianura del Rossiglione, lungo le vie che collegavano i Pirenei alla costa. Nel XIII secolo acquistò un ruolo centrale: dal 1276 al 1344 fu la capitale continentale del regno di Maiorca. Giacomo II avviò nel 1274 la costruzione di un palazzo sulla collina del Puig del Rei; cappella, cortile e ali residenziali riunivano residenza reale e fortezza. Nello stesso periodo crebbero i quartieri attorno a Saint-Jean e iniziò il cantiere della futura cattedrale. Le successive rivalità tra la Corona d’Aragona e la Francia trasformarono il Rossiglione in una terra di confine. Il Castillet, costruito nel XIV secolo e ampliato in seguito, sorvegliava l’accesso alla città e ne divenne l’emblema. Il trattato dei Pirenei del 1659 unì la regione alla Francia, ma la lingua catalana, i colori sang et or e le feste locali continuano a raccontare la sua identità composita.",
    "back":"Torna a Europe Explorer"
  },
  "nl": {
    "locale":"nl_NL","region":"Occitanie","country":"Frankrijk",
    "title":"Perpignan – Paleis van de koningen van Majorca en Catalaans erfgoed | Europe Explorer",
    "description":"Ontdek Perpignan, de voormalige continentale hoofdstad van het koninkrijk Majorca, met het gotische paleis en de versterkte Castillet-poort.",
    "kicker":"Een Catalaanse stad tussen Pyreneeën en Middellandse Zee",
    "lead":"Perpignan ligt op het kruispunt van de Franse en Catalaanse geschiedenis. Het paleis van de koningen van Majorca torent boven de oude stad uit; de Castillet herinnert aan de vroegere versterkte toegangspoorten.",
    "support":"De kaart brengt je naar het paleis van de koningen van Majorca, de kathedraal Saint-Jean-Baptiste en de Castillet in het historische centrum.",
    "cta":"Perpignan op de kaart ontdekken","factLabel":"Wist je dat?",
    "fact":"Van 1276 tot 1344 was Perpignan de continentale hoofdstad van het koninkrijk Majorca.",
    "storyTitle":"Een stad tussen koninkrijken en talen",
    "imageAlt":"Stenen vestingmuren en de westelijke gevel van het paleis van de koningen van Majorca in Perpignan",
    "story":"Perpignan ontwikkelde zich in de vroege middeleeuwen op de vlakte van Roussillon, langs routes tussen de Pyreneeën en de kust. In de dertiende eeuw kreeg de stad een bijzondere positie: van 1276 tot 1344 was zij de continentale hoofdstad van het koninkrijk Majorca. Jacobus II liet in 1274 op de heuvel Puig del Rei een paleis bouwen; de kapel, binnenplaats en woonvleugels maakten er zowel een koninklijke residentie als een vesting van. In dezelfde periode groeiden nieuwe wijken rond Saint-Jean en begon de bouw van de latere kathedraal. De latere rivaliteit tussen de kroon van Aragón en Frankrijk maakte van Roussillon een grensgebied. De Castillet, gebouwd in de veertiende eeuw en later uitgebreid, bewaakte een toegang tot de stad en werd haar herkenningsteken. Het Verdrag van de Pyreneeën bracht de streek in 1659 onder Frans gezag, maar de Catalaanse taal, de kleuren sang et or en plaatselijke feesten houden haar gelaagde identiteit zichtbaar.",
    "back":"Terug naar Europe Explorer"
  }
}

function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const style="
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;text-transform:uppercase;letter-spacing:1.2px}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,80px);align-items:center}.kicker{color:#9aabb7;font:10px 'DM Mono',monospace;text-transform:uppercase;letter-spacing:1.2px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.lead{max-width:790px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.72;margin:0}.map-support{font-size:14px;line-height:1.7;color:#9eafb9;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;margin-top:24px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:250px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.photo-wrap{margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;background:#142334}.photo-credit{margin-top:10px;color:#96a5b0;font:10px 'DM Mono',monospace;line-height:1.8}.photo-credit a{color:#f2b36e;text-decoration:none}.story{padding:52px clamp(24px,10vw,160px) 28px}.story article{max-width:950px;margin:auto}.story h2{font:600 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 18px}.story p{font-size:16px;line-height:1.9;color:#c5d0d6;margin:0}.fact{margin-top:24px;padding-top:18px;border-top:1px solid #314555;color:#aab7c0;line-height:1.7}.fact strong{font:10px 'DM Mono',monospace;color:#f2a65a;letter-spacing:1px;text-transform:uppercase;margin-right:8px}.discovery{padding:28px clamp(24px,10vw,160px) 76px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:900px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding:42px 24px}.hero h1{letter-spacing:-1.8px}.photo-wrap{margin-top:0}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:38px 23px 34px}.hero-grid{gap:24px}.lead{font-size:16px;line-height:1.65}.cta{width:100%;min-width:0}.story{padding:36px 23px 20px}.story p{font-size:15px;line-height:1.8}.discovery{padding:20px 23px 45px}.foot{align-items:flex-start;flex-direction:column}}
"

function esc(s=''){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}

export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=T[lang],cityName=lang==='es'?'Perpiñán':lang==='it'?'Perpignano':'Perpignan'
 const canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('')
 const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'"'+(l===lang?' aria-current="page"':'')+'>'+l.toUpperCase()+'</a>').join('')
 const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'image':PHOTO.src,'containedInPlace':{'@type':'AdministrativeArea','name':t.region+', '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':'Pyrénées-Orientales','addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}]}
 const breadcrumb='<div class="crumb"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> › <a href="/'+lang+REGION_PATH+'">Occitanie</a> › '+esc(cityName)+'</div>'
 const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
 const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} ↗</a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="license">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story"><article><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section><section>${discovery}</section></main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${COUNTRY_PATH}">${esc(t.back)}</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
