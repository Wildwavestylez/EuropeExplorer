import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/villeurbanne'
const DESTINATION_ID='fr-villeurbanne'
const CENTER={lat:'45.766919',lon:'4.879935',zoom:'16'}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Villeurbanne_city_hall.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Villeurbanne_city_hall.jpg","author":"SashiRolls","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":5120,"height":3840}
const REGION_PATH='/places/france/auvergne-rhone-alpes'
const COUNTRY_PATH='/places/france'
const ALIASES=["Villeurbanne","Villeurbanne, France","Villeurbanne, Métropole de Lyon","Villeurbanne, Auvergne-Rhône-Alpes"]
const T=const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Francie",
    "title": "Villeurbanne – moderní městské centrum Gratte-Ciel | Europe Explorer",
    "description": "Villeurbanne se proměnilo v průmyslové město s výraznou modernistickou čtvrtí Gratte-Ciel, radnicí a Palais du Travail.",
    "kicker": "Město moderního urbanismu a Gratte-Ciel",
    "lead": "Villeurbanne vypráví příběh průmyslového růstu a odvážného městského plánování, které dalo vzniknout jedinečnému centru Gratte-Ciel.",
    "support": "Mapa vás zavede na Place Lazare-Goujon k radnici, Palais du Travail a hlavní třídě nového centra.",
    "cta": "Prozkoumat Villeurbanne na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Nové centrum Gratte-Ciel bylo slavnostně otevřeno v roce 1934.",
    "storyTitle": "Od průmyslové obce k modernímu městskému centru",
    "imageAlt": "Radnice Villeurbanne na náměstí Place Lazare-Goujon",
    "story": "Villeurbanne vyrostlo na východním okraji Lyonu z obce s venkovskými kořeny v průmyslové město, jehož podobu určovaly textilní továrny a rychlý růst obyvatel. Na počátku 20. století se staré centrum kolem Grandclémentu ukázalo jako příliš vzdálené novým čtvrtím. Starosta Lazare Goujon proto prosadil nové městské jádro, které navrhl architekt Morice Leroux. Soubor Gratte-Ciel vznikal v letech 1928–1934 a spojil obytné domy, monumentální radnici s 65 metrů vysokou věží a Palais du Travail, v němž byly prostory pro kulturu, služby i společenský život. Projekt reagoval na potřebu kvalitního bydlení a veřejné infrastruktury pro dělnické rodiny. Place Lazare-Goujon dodnes propojuje hlavní budovy a tvoří přirozené centrum města.",
    "back": "Zpět do Auvergne-Rhône-Alpes"
  },
  "de": {
    "locale": "de_DE",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankreich",
    "title": "Villeurbanne – das moderne Stadtzentrum Gratte-Ciel | Europe Explorer",
    "description": "Villeurbanne entwickelte sich zur Industriestadt mit dem markanten modernen Viertel Gratte-Ciel, Rathaus und Palais du Travail.",
    "kicker": "Eine Stadt des modernen Städtebaus und der Gratte-Ciel",
    "lead": "Villeurbanne erzählt von industriellem Wachstum und mutiger Stadtplanung, aus der das besondere Zentrum Gratte-Ciel hervorging.",
    "support": "Die Karte führt zur Place Lazare-Goujon mit Rathaus, Palais du Travail und der Hauptachse des neuen Zentrums.",
    "cta": "Villeurbanne auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Das neue Zentrum Gratte-Ciel wurde 1934 feierlich eröffnet.",
    "storyTitle": "Vom Industrieort zum modernen Stadtzentrum",
    "imageAlt": "Rathaus von Villeurbanne an der Place Lazare-Goujon",
    "story": "Villeurbanne entwickelte sich am östlichen Rand von Lyon aus einer Gemeinde mit ländlichen Wurzeln zu einer Industriestadt, deren Wachstum von Textilfabriken und starkem Bevölkerungszuzug geprägt wurde. Zu Beginn des 20. Jahrhunderts lag das alte Zentrum um Grandclément für die neuen Wohnviertel ungünstig. Bürgermeister Lazare Goujon setzte deshalb ein neues Stadtzentrum durch, das der Architekt Morice Leroux entwarf. Das Ensemble Gratte-Ciel entstand zwischen 1928 und 1934 und verband Wohnhäuser, das monumentale Rathaus mit einem 65 Meter hohen Turm und den Palais du Travail mit Räumen für Kultur, Dienstleistungen und gemeinschaftliches Leben. Das Projekt sollte bessere Wohnungen und öffentliche Einrichtungen für Arbeiterfamilien schaffen.",
    "back": "Zurück nach Auvergne-Rhône-Alpes"
  },
  "en": {
    "locale": "en_US",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Villeurbanne – the modern Gratte-Ciel urban centre | Europe Explorer",
    "description": "Villeurbanne grew into an industrial town with the distinctive modernist Gratte-Ciel district, town hall and Palais du Travail.",
    "kicker": "A city shaped by modern urban planning",
    "lead": "Villeurbanne tells a story of industrial growth and ambitious civic design, embodied by its distinctive Gratte-Ciel centre.",
    "support": "The map guides you to Place Lazare-Goujon, the town hall, Palais du Travail and the main avenue of the planned centre.",
    "cta": "Explore Villeurbanne on the map",
    "factLabel": "Did you know?",
    "fact": "The new Gratte-Ciel centre was officially inaugurated in 1934.",
    "storyTitle": "From industrial town to planned urban centre",
    "imageAlt": "Villeurbanne town hall on Place Lazare-Goujon",
    "story": "Villeurbanne grew on Lyon’s eastern edge from a community with rural roots into an industrial town shaped by textile factories and rapid population growth. By the early twentieth century, the old centre around Grandclément was poorly placed for the expanding neighbourhoods. Mayor Lazare Goujon therefore championed a new urban centre, designed by architect Morice Leroux. Built between 1928 and 1934, the Gratte-Ciel ensemble combined apartment blocks, a monumental town hall with a 65-metre tower and the Palais du Travail, which provided spaces for culture, public services and community life. The project responded to the need for healthier housing and shared facilities for working families. Place Lazare-Goujon still links the principal buildings and forms the town’s civic heart.",
    "back": "Back to Auvergne-Rhône-Alpes"
  },
  "es": {
    "locale": "es_ES",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Francia",
    "title": "Villeurbanne – el moderno centro urbano Gratte-Ciel | Europe Explorer",
    "description": "Villeurbanne se convirtió en una ciudad industrial con el singular barrio modernista Gratte-Ciel, el Ayuntamiento y el Palais du Travail.",
    "kicker": "Una ciudad marcada por el urbanismo moderno",
    "lead": "Villeurbanne cuenta una historia de crecimiento industrial y planificación urbana ambiciosa, representada por el singular centro Gratte-Ciel.",
    "support": "El mapa te guía hasta la plaza Lazare-Goujon, el Ayuntamiento, el Palais du Travail y la avenida principal del nuevo centro.",
    "cta": "Explorar Villeurbanne en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "El nuevo centro Gratte-Ciel fue inaugurado oficialmente en 1934.",
    "storyTitle": "De localidad industrial a centro urbano planificado",
    "imageAlt": "Ayuntamiento de Villeurbanne en la plaza Lazare-Goujon",
    "story": "Villeurbanne creció al este de Lyon desde una localidad de raíces rurales hasta convertirse en una ciudad industrial marcada por las fábricas textiles y el rápido aumento de población. A comienzos del siglo XX, el antiguo centro de Grandclément había quedado mal situado respecto a los nuevos barrios. El alcalde Lazare Goujon impulsó entonces un nuevo centro urbano, diseñado por el arquitecto Morice Leroux. Construido entre 1928 y 1934, el conjunto Gratte-Ciel reunió bloques de viviendas, un Ayuntamiento monumental con una torre de 65 metros y el Palais du Travail, destinado a actividades culturales, servicios públicos y vida colectiva. El proyecto respondió a la necesidad de viviendas más saludables y equipamientos para las familias trabajadoras.",
    "back": "Volver a Auvergne-Rhône-Alpes"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Villeurbanne – le centre urbain moderne des Gratte-Ciel | Europe Explorer",
    "description": "Villeurbanne est devenue une ville industrielle dotée du quartier moderniste des Gratte-Ciel, de l’hôtel de ville et du Palais du Travail.",
    "kicker": "Une ville façonnée par l’urbanisme moderne",
    "lead": "Villeurbanne raconte une histoire de croissance industrielle et d’ambition urbaine, incarnée par le centre singulier des Gratte-Ciel.",
    "support": "La carte vous mène place Lazare-Goujon, devant l’hôtel de ville, le Palais du Travail et l’avenue principale du nouveau centre.",
    "cta": "Explorer Villeurbanne sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le nouveau centre des Gratte-Ciel est inauguré officiellement en 1934.",
    "storyTitle": "D’une commune industrielle à un centre urbain planifié",
    "imageAlt": "Hôtel de ville de Villeurbanne place Lazare-Goujon",
    "story": "Villeurbanne s’est développée à l’est de Lyon, passant d’une commune aux racines rurales à une ville industrielle marquée par les usines textiles et une forte croissance démographique. Au début du XXe siècle, l’ancien centre de Grandclément se trouve à l’écart des nouveaux quartiers. Le maire Lazare Goujon défend alors la création d’un nouveau centre urbain, conçu par l’architecte Morice Leroux. Réalisé entre 1928 et 1934, l’ensemble des Gratte-Ciel associe des immeubles d’habitation, un hôtel de ville monumental dominé par un beffroi de 65 mètres et le Palais du Travail, destiné à accueillir culture, services publics et vie collective. Le projet répond au besoin de logements plus salubres et d’équipements pour les familles ouvrières.",
    "back": "Retour à Auvergne-Rhône-Alpes"
  },
  "it": {
    "locale": "it_IT",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Francia",
    "title": "Villeurbanne – il moderno centro urbano Gratte-Ciel | Europe Explorer",
    "description": "Villeurbanne divenne una città industriale con il quartiere modernista Gratte-Ciel, il municipio e il Palais du Travail.",
    "kicker": "Una città plasmata dall’urbanistica moderna",
    "lead": "Villeurbanne racconta una storia di crescita industriale e ambiziosa pianificazione urbana, rappresentata dal particolare centro Gratte-Ciel.",
    "support": "La mappa conduce a Place Lazare-Goujon, al municipio, al Palais du Travail e all’asse principale del nuovo centro.",
    "cta": "Esplora Villeurbanne sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Il nuovo centro Gratte-Ciel fu inaugurato ufficialmente nel 1934.",
    "storyTitle": "Da comune industriale a centro urbano progettato",
    "imageAlt": "Municipio di Villeurbanne in Place Lazare-Goujon",
    "story": "Villeurbanne è cresciuta a est di Lione, passando da un comune dalle radici rurali a una città industriale segnata dalle fabbriche tessili e da un rapido aumento della popolazione. All’inizio del Novecento il vecchio centro di Grandclément era ormai distante dai nuovi quartieri. Il sindaco Lazare Goujon promosse quindi un nuovo centro urbano, progettato dall’architetto Morice Leroux. Realizzato tra il 1928 e il 1934, il complesso Gratte-Ciel riunì edifici residenziali, un municipio monumentale con una torre alta 65 metri e il Palais du Travail, destinato a ospitare cultura, servizi pubblici e attività collettive. Il progetto rispondeva alla necessità di abitazioni più salubri e strutture comuni per le famiglie operaie.",
    "back": "Torna ad Auvergne-Rhône-Alpes"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankrijk",
    "title": "Villeurbanne – het moderne stadscentrum Gratte-Ciel | Europe Explorer",
    "description": "Villeurbanne groeide uit tot een industriestad met de markante modernistische wijk Gratte-Ciel, het stadhuis en het Palais du Travail.",
    "kicker": "Een stad gevormd door moderne stadsplanning",
    "lead": "Villeurbanne vertelt een verhaal van industriële groei en ambitieuze stadsplanning, verbeeld in het bijzondere centrum Gratte-Ciel.",
    "support": "De kaart leidt naar Place Lazare-Goujon, het stadhuis, het Palais du Travail en de hoofdlaan van het nieuwe centrum.",
    "cta": "Ontdek Villeurbanne op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "Het nieuwe centrum Gratte-Ciel werd officieel geopend in 1934.",
    "storyTitle": "Van industriële gemeente naar gepland stadscentrum",
    "imageAlt": "Stadhuis van Villeurbanne aan Place Lazare-Goujon",
    "story": "Villeurbanne groeide aan de oostkant van Lyon van een gemeente met een landelijk verleden uit tot een industriestad, gevormd door textielfabrieken en snelle bevolkingsgroei. Aan het begin van de twintigste eeuw lag het oude centrum rond Grandclément ongunstig ten opzichte van de nieuwe wijken. Burgemeester Lazare Goujon zette daarom een nieuw stadscentrum op de kaart, ontworpen door architect Morice Leroux. Het ensemble Gratte-Ciel werd tussen 1928 en 1934 gebouwd en combineerde woonblokken, een monumentaal stadhuis met een toren van 65 meter en het Palais du Travail, met ruimte voor cultuur, openbare diensten en gemeenschapsleven. Het project moest betere woningen en voorzieningen bieden aan arbeidersgezinnen.",
    "back": "Terug naar Auvergne-Rhône-Alpes"
  }
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const style="\n@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');\n:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}\n@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}\n@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n"

export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const cityName='Villeurbanne';const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'image':PHOTO.src,'containedInPlace':{'@type':'AdministrativeArea','name':t.region+', '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':t.region,'addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}]};const breadcrumb='<div class="crumb"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> › <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> › '+esc(cityName)+'</div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} ↗</a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="license">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story"><article><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section><section>${discovery}</section></main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${REGION_PATH}">${esc(t.back)}</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
