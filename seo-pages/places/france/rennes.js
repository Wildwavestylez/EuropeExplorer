import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/rennes'
const DESTINATION_ID='fr-rennes'
const CENTER={"lat":"48.11177","lon":"-1.67783","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://upload.wikimedia.org/wikipedia/commons/b/b9/Rennes_-_place_du_Parlement-de-Bretagne.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Rennes_-_place_du_Parlement-de-Bretagne.jpg","author":"Fab5669","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":5472,"height":3648}
const REGION_PATH='/places/france/bretagne'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Rennes","Rennes, France","Rennes, Ille-et-Vilaine","Rennes, Bretagne"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bretaň",
    "country": "Francie",
    "title": "Rennes – Srdce Bretaně na soutoku řek | Europe Explorer",
    "description": "Poznejte Rennes: Parlement de Bretagne, hrázděné uličky a město přestavěné po velkém požáru roku 1720.",
    "kicker": "Srdce Bretaně na soutoku řek",
    "lead": "Rennes spojuje středověké uličky s velkorysými náměstími a palácem bretaňského parlamentu.",
    "support": "Mapa se otevře u náměstí Parlement de Bretagne; další cíle vybírá geografická síť Europe Exploreru.",
    "cta": "Prozkoumat Rennes na mapě",
    "storyTitle": "Město parlamentu a nové podoby",
    "factLabel": "Věděli jste?",
    "fact": "Palác Parlement de Bretagne se stavěl v letech 1615–1655.",
    "imageAlt": "Náměstí Parlement de Bretagne v historickém centru Rennes",
    "back": "Zpět do Bretaně",
    "story": "Rennes leží na soutoku řek Ille a Vilaine a po staletí patřilo k politickým centrům Bretaně. Roku 1532 bylo bretaňské vévodství připojeno k francouzskému království; roku 1554 vznikl Parlement de Bretagne, symbol regionální správy a práva. Jeho palác navrhl Salomon de Brosse a stavba probíhala v letech 1615–1655. Velký požár roku 1720 zničil značnou část dřevěného města, ale přestavba pod vedením královského architekta Jacquese Gabriela dala Rennes nové náměstí a charakteristickou radnici s hodinovou věží. V historickém jádru přesto zůstaly hrázděné domy, úzké uličky a měšťanské paláce. Samotný parlament poškodil požár z roku 1994; po náročné obnově se znovu otevřel návštěvníkům a dodnes připomíná složité dějiny Bretaně."
  },
  "de": {
    "locale": "de_DE",
    "region": "Bretagne",
    "country": "Frankreich",
    "title": "Rennes – Das Herz der Bretagne am Flusszusammenfluss | Europe Explorer",
    "description": "Entdecken Sie Rennes: das Parlement de Bretagne, Fachwerkgassen und die nach dem Stadtbrand von 1720 neu gestaltete Stadt.",
    "kicker": "Das Herz der Bretagne am Flusszusammenfluss",
    "lead": "Rennes verbindet mittelalterliche Gassen mit großzügigen Plätzen und dem Palast des bretonischen Parlaments.",
    "support": "Die Karte öffnet sich am Place du Parlement de Bretagne; weitere Ziele wählt das geografische Netzwerk von Europe Explorer.",
    "cta": "Rennes auf der Karte entdecken",
    "storyTitle": "Stadt des Parlaments und des Wiederaufbaus",
    "factLabel": "Schon gewusst?",
    "fact": "Der Palast des Parlement de Bretagne wurde 1615–1655 errichtet.",
    "imageAlt": "Place du Parlement de Bretagne in der historischen Innenstadt von Rennes",
    "back": "Zurück in die Bretagne",
    "story": "Rennes liegt am Zusammenfluss von Ille und Vilaine und war lange ein politisches Zentrum der Bretagne. 1532 wurde das Herzogtum mit Frankreich vereinigt; 1554 entstand das Parlement de Bretagne als Symbol regionaler Rechtsprechung. Sein Palast nach Plänen von Salomon de Brosse wurde 1615–1655 errichtet. Der Stadtbrand von 1720 zerstörte weite Teile der Holzstadt. Der Wiederaufbau unter Jacques Gabriel gab Rennes einen neuen Platz und das Rathaus mit Uhrturm. Im alten Kern blieben Fachwerkhäuser, enge Gassen und Stadthäuser erhalten. Das Parlamentsgebäude wurde 1994 durch ein Feuer schwer beschädigt; nach der Restaurierung öffnete es wieder für Besucher und erinnert an die wechselvolle Geschichte der Bretagne."
  },
  "en": {
    "locale": "en_GB",
    "region": "Brittany",
    "country": "France",
    "title": "Rennes – The heart of Brittany where rivers meet | Europe Explorer",
    "description": "Discover Rennes: the Parlement of Brittany, timber-framed lanes and a city reshaped after the great fire of 1720.",
    "kicker": "The heart of Brittany where rivers meet",
    "lead": "Rennes combines medieval lanes with generous civic squares and the palace of Brittany’s historic parliament.",
    "support": "The map opens at Place du Parlement de Bretagne; nearby destinations come from Europe Explorer’s geographic network.",
    "cta": "Explore Rennes on the map",
    "storyTitle": "A city shaped by parliament and fire",
    "factLabel": "Did you know?",
    "fact": "The palace of the Parlement of Brittany was built between 1615 and 1655.",
    "imageAlt": "Place du Parlement de Bretagne in the historic centre of Rennes",
    "back": "Back to Brittany",
    "story": "Rennes stands where the rivers Ille and Vilaine meet and has long been a political centre of Brittany. The duchy joined the French kingdom in 1532; the Parlement of Brittany was established in 1554 as a seat of regional justice. Its palace, designed by Salomon de Brosse, was built between 1615 and 1655. A major fire in 1720 destroyed much of the timber-built centre. Reconstruction led by Jacques Gabriel gave Rennes a new civic square and its distinctive town hall with clock tower. The old quarter still preserves timber-framed houses, narrow lanes and merchants’ residences. The Parlement itself suffered a major fire in 1994; after restoration it reopened to visitors, a reminder of Brittany’s complex political history."
  },
  "es": {
    "locale": "es_ES",
    "region": "Bretaña",
    "country": "Francia",
    "title": "Rennes – El corazón de Bretaña donde confluyen los ríos | Europe Explorer",
    "description": "Descubre Rennes: el Parlamento de Bretaña, calles con entramado de madera y una ciudad transformada tras el incendio de 1720.",
    "kicker": "El corazón de Bretaña donde confluyen los ríos",
    "lead": "Rennes combina callejuelas medievales, grandes plazas y el palacio del antiguo Parlamento de Bretaña.",
    "support": "El mapa se abre en la plaza del Parlamento de Bretaña; otros destinos proceden de la red geográfica de Europe Explorer.",
    "cta": "Explorar Rennes en el mapa",
    "storyTitle": "Una ciudad marcada por el Parlamento y el fuego",
    "factLabel": "¿Sabías que…?",
    "fact": "El palacio del Parlamento de Bretaña se construyó entre 1615 y 1655.",
    "imageAlt": "Plaza del Parlamento de Bretaña en el centro histórico de Rennes",
    "back": "Volver a Bretaña",
    "story": "Rennes se encuentra en la confluencia de los ríos Ille y Vilaine y durante siglos fue un centro político de Bretaña. El ducado se unió a Francia en 1532 y en 1554 se creó el Parlamento de Bretaña, sede de la justicia regional. Su palacio, diseñado por Salomon de Brosse, se construyó entre 1615 y 1655. Un incendio en 1720 destruyó buena parte del antiguo centro de madera. La reconstrucción dirigida por Jacques Gabriel dio a Rennes una nueva plaza y su característico ayuntamiento con torre del reloj. El casco histórico conserva casas con entramado de madera, callejuelas y antiguas residencias burguesas. El Parlamento sufrió otro incendio grave en 1994; tras su restauración volvió a abrirse al público y sigue evocando la historia política de Bretaña."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bretagne",
    "country": "France",
    "title": "Rennes – Le cœur de la Bretagne au confluent des rivières | Europe Explorer",
    "description": "Découvrez Rennes : le Parlement de Bretagne, les ruelles à pans de bois et la ville reconstruite après l’incendie de 1720.",
    "kicker": "Le cœur de la Bretagne au confluent des rivières",
    "lead": "Rennes associe ruelles médiévales, grandes places et palais de l’ancien Parlement de Bretagne.",
    "support": "La carte s’ouvre place du Parlement de Bretagne ; les autres destinations proviennent du réseau géographique d’Europe Explorer.",
    "cta": "Explorer Rennes sur la carte",
    "storyTitle": "Une ville façonnée par le Parlement et l’incendie",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le palais du Parlement de Bretagne est construit entre 1615 et 1655.",
    "imageAlt": "Place du Parlement de Bretagne dans le centre historique de Rennes",
    "back": "Retour en Bretagne",
    "story": "Rennes s’est établie au confluent de l’Ille et de la Vilaine et fut longtemps un centre politique breton. Le duché est rattaché à la France en 1532 ; le Parlement de Bretagne est créé en 1554 pour exercer la justice régionale. Son palais, dessiné par Salomon de Brosse, est construit entre 1615 et 1655. Le grand incendie de 1720 détruit une grande partie du centre ancien, alors bâti en bois. La reconstruction menée par Jacques Gabriel donne à Rennes une nouvelle place et son hôtel de ville doté d’une tour-horloge. Le cœur historique conserve des maisons à pans de bois, des ruelles et d’anciens hôtels particuliers. Le Parlement est ravagé par un incendie en 1994 ; après restauration, il rouvre au public et demeure un témoin de l’histoire bretonne."
  },
  "it": {
    "locale": "it_IT",
    "region": "Bretagna",
    "country": "Francia",
    "title": "Rennes – Il cuore della Bretagna alla confluenza dei fiumi | Europe Explorer",
    "description": "Scopri Rennes: il Parlamento di Bretagna, i vicoli a graticcio e la città trasformata dopo l’incendio del 1720.",
    "kicker": "Il cuore della Bretagna alla confluenza dei fiumi",
    "lead": "Rennes unisce vicoli medievali, ampie piazze e il palazzo dello storico Parlamento di Bretagna.",
    "support": "La mappa si apre in Place du Parlement de Bretagne; gli altri luoghi provengono dalla rete geografica di Europe Explorer.",
    "cta": "Esplora Rennes sulla mappa",
    "storyTitle": "Una città segnata dal Parlamento e dalla ricostruzione",
    "factLabel": "Lo sapevi?",
    "fact": "Il palazzo del Parlamento di Bretagna fu costruito tra il 1615 e il 1655.",
    "imageAlt": "Place du Parlement de Bretagne nel centro storico di Rennes",
    "back": "Torna in Bretagna",
    "story": "Rennes sorge alla confluenza dei fiumi Ille e Vilaine e fu per secoli un centro politico della Bretagna. Il ducato fu unito alla Francia nel 1532 e nel 1554 nacque il Parlamento di Bretagna, sede della giustizia regionale. Il palazzo, progettato da Salomon de Brosse, fu costruito tra il 1615 e il 1655. Un incendio nel 1720 distrusse gran parte del centro antico, allora composto da edifici in legno. La ricostruzione guidata da Jacques Gabriel diede alla città una nuova piazza e il municipio con torre dell’orologio. Nel centro storico restano case a graticcio, vicoli e antiche dimore borghesi. Il Parlamento fu gravemente danneggiato da un incendio nel 1994; dopo il restauro riaprì ai visitatori e racconta ancora la storia politica bretone."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Bretagne",
    "country": "Frankrijk",
    "title": "Rennes – Het hart van Bretagne waar rivieren samenkomen | Europe Explorer",
    "description": "Ontdek Rennes: het Parlement van Bretagne, vakwerkstraatjes en een stad die na de brand van 1720 opnieuw vorm kreeg.",
    "kicker": "Het hart van Bretagne waar rivieren samenkomen",
    "lead": "Rennes verbindt middeleeuwse straatjes met ruime pleinen en het paleis van het historische Bretonse parlement.",
    "support": "De kaart opent bij Place du Parlement de Bretagne; andere bestemmingen komen uit het geografische netwerk van Europe Explorer.",
    "cta": "Ontdek Rennes op de kaart",
    "storyTitle": "Een stad gevormd door parlement en brand",
    "factLabel": "Wist je dat?",
    "fact": "Het paleis van het Parlement van Bretagne werd tussen 1615 en 1655 gebouwd.",
    "imageAlt": "Place du Parlement de Bretagne in het historische centrum van Rennes",
    "back": "Terug naar Bretagne",
    "story": "Rennes ligt aan de samenvloeiing van de Ille en Vilaine en was eeuwenlang een politiek centrum van Bretagne. Het hertogdom werd in 1532 bij Frankrijk gevoegd; in 1554 ontstond het Parlement van Bretagne als zetel van regionale rechtspraak. Het paleis, ontworpen door Salomon de Brosse, werd tussen 1615 en 1655 gebouwd. Een stadsbrand verwoestte in 1720 een groot deel van het houten centrum. De wederopbouw onder Jacques Gabriel gaf Rennes een nieuw plein en het stadhuis met klokkentoren. In de historische kern bleven vakwerkhuizen, smalle straten en koopmanswoningen bewaard. Het parlementsgebouw werd in 1994 zwaar door brand beschadigd; na restauratie ging het weer open en herinnert het aan de politieke geschiedenis van Bretagne."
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
