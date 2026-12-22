import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/bietigheim-bissingen'
const DESTINATION_ID='de-bietigheim-bissingen'
const CENTER={lat:'48.95929',lon:'9.12567',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Bietigheim-Bissingen_Rathaus.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Bietigheim-Bissingen_Rathaus.jpg","author":"Heidas","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"}
const REGION_PATH='/places/germany/baden-wuerttemberg'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bádensko-Württembersko",
    "country": "Německo",
    "title": "Bietigheim-Bissingen – hrázděná radnice a staré město u řeky Enz | Europe Explorer",
    "description": "Objevte Bietigheim-Bissingen: historickou radnici z roku 1507, hrázděné centrum, kamenný most přes Enz a železniční viadukt.",
    "kicker": "Bádensko-Württembersko · historické město na soutoku řek",
    "lead": "Bietigheim-Bissingen spojuje dvě historická sídla v jednom městě. Hrázděná radnice z roku 1507, staré měšťanské domy a most přes Enz připomínají dobu, kdy zdejší brod a vinařství přinášely obchodu význam i prosperitu.",
    "support": "Prozkoumejte Marktplatz, radnici, Hornmoldhaus, kamenný most i Enzviadukt přímo na mapě Europe Exploreru.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Město, které vyrostlo u přechodu přes Enz",
    "factLabel": "Věděli jste?",
    "fact": "Historický most přes Enz byl postaven v letech 1456–1467; železniční viadukt nad řekou následoval v letech 1851–1853.",
    "imageAlt": "Historická hrázděná radnice na náměstí v Bietigheimu",
    "back": "Zpět na Německo",
    "story": "Bietigheim je písemně doložen už roku 789, Bissingen kolem roku 870. Výhodná poloha u přechodu přes Enz přivedla do kraje osadníky už v pravěku; ve středověku se brod stal strategickým bodem a roku 1364 získal Bietigheim městská práva. Bohatství přinášel obchod a především víno z okolních svahů. Dodnes je připomíná pozdně středověká radnice, postavená roku 1507 jako hrázděný dům s otevřenou přízemní halou. Její sousedství s historickými měšťanskými domy, Hornmoldhausem a městským kostelem vytváří osobitý celek starého Bietigheimu. Kamenný most přes Enz vznikal v letech 1456–1467; o několik století později přidal železniční viadukt z let 1851–1853 novou technickou dominantu. Dnešní město vzniklo roku 1975 spojením Bietigheimu a Bissingenu."
  },
  "de": {
    "locale": "de_DE",
    "region": "Baden-Württemberg",
    "country": "Deutschland",
    "title": "Bietigheim-Bissingen – Fachwerk-Rathaus und Altstadt an der Enz | Europe Explorer",
    "description": "Entdecke Bietigheim-Bissingen mit dem Fachwerk-Rathaus von 1507, historischer Altstadt, steinerner Enzbrücke und Eisenbahnviadukt.",
    "kicker": "Baden-Württemberg · historische Stadt am Flussübergang",
    "lead": "Bietigheim-Bissingen verbindet zwei historische Orte zu einer Stadt. Das Fachwerk-Rathaus von 1507, alte Bürgerhäuser und die Brücke über die Enz erzählen von einem Ort, an dem ein Flussübergang und der Weinbau Handel und Wohlstand förderten.",
    "support": "Entdecke Marktplatz, Rathaus, Hornmoldhaus, steinerne Brücke und Enzviadukt auf der Europe-Explorer-Karte.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Eine Stadt am alten Enzübergang",
    "factLabel": "Schon gewusst?",
    "fact": "Die steinerne Enzbrücke entstand 1456–1467; das Eisenbahnviadukt über dem Fluss folgte 1851–1853.",
    "imageAlt": "Das historische Fachwerk-Rathaus am Marktplatz von Bietigheim",
    "back": "Zurück nach Deutschland",
    "story": "Bietigheim ist seit 789 urkundlich belegt, Bissingen seit etwa 870. Eine Furt über die Enz machte den Ort zum wichtigen Übergang; 1364 erhielt Bietigheim Stadtrechte. Handel und vor allem Weinbau an den Hängen brachten Wohlstand. Davon erzählt das Rathaus, ein 1507 errichteter Fachwerkbau mit offener Erdgeschosshalle. Zusammen mit Bürgerhäusern, Hornmoldhaus und Stadtkirche prägt es die Altstadt. Die steinerne Enzbrücke entstand 1456 bis 1467. Im 19. Jahrhundert setzte das 1851 bis 1853 errichtete Eisenbahnviadukt einen technischen Akzent und machte Bietigheim zu einem wichtigen Bahnknoten. Die heutige Stadt entstand 1975 durch den Zusammenschluss von Bietigheim und Bissingen. Altstadt, Flusslandschaft und Verkehrsgeschichte liegen hier eng beieinander."
  },
  "en": {
    "locale": "en_US",
    "region": "Baden-Württemberg",
    "country": "Germany",
    "title": "Bietigheim-Bissingen – a half-timbered town hall on the Enz | Europe Explorer",
    "description": "Explore Bietigheim-Bissingen: its 1507 half-timbered town hall, historic old town, stone bridge across the Enz and railway viaduct.",
    "kicker": "Baden-Württemberg · a historic town at a river crossing",
    "lead": "Bietigheim-Bissingen brings two historic settlements together in one town. Its 1507 half-timbered town hall, old merchant houses and bridge over the Enz recall the time when a river crossing and local wine trade shaped the town’s fortunes.",
    "support": "Explore the Market Square, town hall, Hornmoldhaus, stone bridge and Enz Viaduct on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "A town shaped by a crossing of the Enz",
    "factLabel": "Did you know?",
    "fact": "The stone bridge across the Enz was built between 1456 and 1467; the railway viaduct followed in 1851–1853.",
    "imageAlt": "The historic half-timbered town hall on the square in Bietigheim",
    "back": "Back to Germany",
    "story": "Bietigheim is documented from 789 and Bissingen from around 870. A ford across the Enz made this a strategic crossing, and Bietigheim received town rights in 1364. Trade and winegrowing brought prosperity. The town hall, built in 1507 as a half-timbered building with an open ground-floor hall, still recalls that era. With the Hornmoldhaus and parish church, it shapes the old town. The stone bridge across the Enz was built between 1456 and 1467. The railway viaduct of 1851–1853 later added a striking feat of engineering and helped make Bietigheim an important rail junction. The present municipality was formed in 1975 by the merger of Bietigheim and Bissingen. Its character combines a medieval centre, river scenery and transport history."
  },
  "es": {
    "locale": "es_ES",
    "region": "Baden-Wurtemberg",
    "country": "Alemania",
    "title": "Bietigheim-Bissingen – ayuntamiento entramado y casco antiguo junto al Enz | Europe Explorer",
    "description": "Descubre Bietigheim-Bissingen: el ayuntamiento entramado de 1507, el casco histórico, el puente de piedra sobre el Enz y su viaducto ferroviario.",
    "kicker": "Baden-Wurtemberg · ciudad histórica junto a un cruce fluvial",
    "lead": "Bietigheim-Bissingen reúne dos núcleos históricos en una sola ciudad. El ayuntamiento entramado de 1507, las antiguas casas burguesas y el puente sobre el Enz recuerdan cómo el paso del río y el comercio del vino impulsaron su prosperidad.",
    "support": "Explora la plaza del mercado, el ayuntamiento, el Hornmoldhaus, el puente de piedra y el viaducto del Enz en el mapa de Europe Explorer.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Una ciudad nacida junto al paso del Enz",
    "factLabel": "¿Sabías que…?",
    "fact": "El puente de piedra sobre el Enz se construyó entre 1456 y 1467; el viaducto ferroviario llegó en 1851–1853.",
    "imageAlt": "El histórico ayuntamiento entramado en la plaza de Bietigheim",
    "back": "Volver a Alemania",
    "story": "Bietigheim aparece documentada desde 789 y Bissingen desde alrededor de 870. Un vado sobre el Enz fue un paso estratégico; en 1364 Bietigheim obtuvo derechos de ciudad. El comercio y los viñedos cercanos impulsaron su prosperidad. El ayuntamiento tardomedieval, construido en 1507 como edificio de entramado de madera con una sala abierta en la planta baja, recuerda aquella época. Junto con el Hornmoldhaus y la iglesia parroquial define el casco antiguo. El puente de piedra sobre el Enz se construyó entre 1456 y 1467. El viaducto ferroviario de 1851–1853 añadió una obra de ingeniería y convirtió Bietigheim en un importante nudo ferroviario. La ciudad actual nació en 1975 al unirse Bietigheim y Bissingen. Su identidad combina patrimonio medieval, paisaje fluvial e historia del transporte."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bade-Wurtemberg",
    "country": "Allemagne",
    "title": "Bietigheim-Bissingen – hôtel de ville à colombages et vieille ville sur l’Enz | Europe Explorer",
    "description": "Découvrez Bietigheim-Bissingen : l’hôtel de ville à colombages de 1507, le centre historique, le pont de pierre sur l’Enz et le viaduc ferroviaire.",
    "kicker": "Bade-Wurtemberg · ville historique près d’un passage fluvial",
    "lead": "Bietigheim-Bissingen réunit deux anciens bourgs au sein d’une même ville. L’hôtel de ville à colombages de 1507, les maisons anciennes et le pont sur l’Enz rappellent l’époque où le passage de la rivière et le commerce du vin faisaient sa prospérité.",
    "support": "Explorez la place du marché, l’hôtel de ville, le Hornmoldhaus, le pont de pierre et le viaduc de l’Enz sur la carte Europe Explorer.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Une ville façonnée par le passage de l’Enz",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le pont de pierre sur l’Enz fut construit entre 1456 et 1467 ; le viaduc ferroviaire suivit en 1851–1853.",
    "imageAlt": "L’hôtel de ville historique à colombages sur la place de Bietigheim",
    "back": "Retour en Allemagne",
    "story": "Bietigheim est attestée depuis 789 et Bissingen depuis environ 870. Un gué sur l’Enz fit du lieu un passage stratégique ; Bietigheim obtint le statut de ville en 1364. Le commerce et la viticulture des coteaux voisins assurèrent sa prospérité. L’hôtel de ville de 1507, édifice à colombages doté d’une halle ouverte au rez-de-chaussée, en témoigne encore. Avec le Hornmoldhaus et l’église paroissiale, il compose le cœur historique. Le pont de pierre sur l’Enz fut construit entre 1456 et 1467. Au XIXe siècle, le viaduc ferroviaire de 1851 à 1853 ajouta un ouvrage remarquable et fit de Bietigheim un nœud ferroviaire important. La commune actuelle naquit en 1975 de la fusion de Bietigheim et Bissingen. Vieille ville, rivière et histoire des transports s’y rencontrent."
  },
  "it": {
    "locale": "it_IT",
    "region": "Baden-Württemberg",
    "country": "Germania",
    "title": "Bietigheim-Bissingen – municipio a graticcio e centro storico sull’Enz | Europe Explorer",
    "description": "Scopri Bietigheim-Bissingen: il municipio a graticcio del 1507, il centro storico, il ponte in pietra sull’Enz e il viadotto ferroviario.",
    "kicker": "Baden-Württemberg · città storica presso un antico guado",
    "lead": "Bietigheim-Bissingen riunisce due antichi centri in un’unica città. Il municipio a graticcio del 1507, le case storiche e il ponte sull’Enz raccontano un luogo in cui il passaggio sul fiume e il commercio del vino favorirono la prosperità.",
    "support": "Esplora la piazza del mercato, il municipio, l’Hornmoldhaus, il ponte in pietra e il viadotto dell’Enz sulla mappa Europe Explorer.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Una città nata presso il passaggio sull’Enz",
    "factLabel": "Lo sapevi?",
    "fact": "Il ponte in pietra sull’Enz fu costruito tra il 1456 e il 1467; il viadotto ferroviario seguì nel 1851–1853.",
    "imageAlt": "Lo storico municipio a graticcio sulla piazza di Bietigheim",
    "back": "Torna in Germania",
    "story": "Bietigheim è attestata dal 789, mentre Bissingen compare intorno all’870. Un guado sull’Enz rese il luogo un passaggio strategico; nel 1364 Bietigheim ottenne i diritti di città. Il commercio e la viticoltura portarono prosperità. Lo ricorda il municipio del 1507, edificio a graticcio con una sala aperta al piano terra. Con l’Hornmoldhaus e la chiesa parrocchiale caratterizza il centro antico. Il ponte in pietra sull’Enz fu realizzato tra il 1456 e il 1467. Nel XIX secolo il viadotto ferroviario, costruito dal 1851 al 1853, aggiunse una notevole opera d’ingegneria e rese Bietigheim un nodo ferroviario. Il comune attuale nacque nel 1975 dall’unione di Bietigheim e Bissingen. Il suo carattere intreccia centro medievale, paesaggio fluviale e storia dei trasporti."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Baden-Württemberg",
    "country": "Duitsland",
    "title": "Bietigheim-Bissingen – vakwerkstadhuis en oude stad aan de Enz | Europe Explorer",
    "description": "Ontdek Bietigheim-Bissingen: het vakwerkstadhuis uit 1507, de historische binnenstad, de stenen brug over de Enz en het spoorwegviaduct.",
    "kicker": "Baden-Württemberg · historische stad bij een rivierovergang",
    "lead": "Bietigheim-Bissingen verenigt twee historische plaatsen in één stad. Het vakwerkstadhuis uit 1507, oude koopmanshuizen en de brug over de Enz herinneren aan de tijd waarin een rivierovergang en de wijnhandel de stad welvaart brachten.",
    "support": "Verken het marktplein, het stadhuis, het Hornmoldhaus, de stenen brug en het Enzviaduct op de Europe Explorer-kaart.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Een stad bij de oude oversteek van de Enz",
    "factLabel": "Wist je dat?",
    "fact": "De stenen brug over de Enz werd tussen 1456 en 1467 gebouwd; het spoorwegviaduct volgde in 1851–1853.",
    "imageAlt": "Het historische vakwerkstadhuis op het plein in Bietigheim",
    "back": "Terug naar Duitsland",
    "story": "Bietigheim wordt al in 789 vermeld en Bissingen rond 870. Een voorde door de Enz maakte de plaats tot een strategische oversteek; in 1364 kreeg Bietigheim stadsrechten. Handel en wijnbouw op de hellingen brachten welvaart. Het stadhuis uit 1507, een vakwerkgebouw met een open hal op de begane grond, herinnert daaraan. Samen met het Hornmoldhaus en de parochiekerk vormt het het gezicht van de oude stad. De stenen brug over de Enz werd tussen 1456 en 1467 gebouwd. In de 19e eeuw voegde het spoorwegviaduct uit 1851–1853 een opvallend staaltje techniek toe en werd Bietigheim een belangrijk spoorwegknooppunt. De huidige stad ontstond in 1975 door de samenvoeging van Bietigheim en Bissingen. Historische straten, rivierlandschap en vervoersgeschiedenis komen hier samen."
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Bietigheim-Bissingen','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'Baden-Württemberg, Germany'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)},'image':PHOTO.src},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Bietigheim-Bissingen','item':canonical}]}]};const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Bietigheim-Bissingen</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${esc(t.imageAlt)}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,5.2vw,70px)/1.05 Manrope,sans-serif;letter-spacing:-2.6px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px;min-height:50px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px;font-size:clamp(34px,9vw,48px)}.lead{font-size:16px;line-height:1.65}.cta{width:100%;}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Bietigheim-Bissingen</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="2112" height="2816" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}
}
