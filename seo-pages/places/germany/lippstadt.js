import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org', SLUG='/places/germany/lippstadt', ID='de-lippstadt', CENTER={lat:'51.6739',lon:'8.3447',zoom:'16'}, LANGS=['cs','de','en','es','fr','it','nl'], PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Lippstadt_-_Jakobikirche_-_1.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Lippstadt_-_Jakobikirche_-_1.jpg',author:'Ath',license:'CC0 1.0',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/'}, REGION='/places/germany/nordrhein-westfalen', COUNTRY='/places/germany';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mapUrl=l=> '/?view=map&country=DE&lang='+l+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom;
const T={
  "cs": {
    "locale": "cs_CZ",
    "country": "Německo",
    "region": "Severní Porýní-Vestfálsko",
    "title": "Lippstadt – hanzovní město u řeky Lippe, hrázděné domy a vodní kanály | Europe Explorer",
    "description": "Objevte Lippstadt: historické hanzovní centrum, kostely sv. Marie a sv. Jakuba, řeku Lippe, kanály a zelené městské parky.",
    "kicker": "Vestfálské hanzovní město, kde se historie potkává s vodou",
    "lead": "Lippstadt vyrostl u řeky Lippe jako obchodní město s pevnostní minulostí. Dnes jeho staré centrum spojuje hrázděné domy, středověké kostely, klidné vodní kanály a zelené promenády.",
    "support": "Prozkoumejte historické kostely, staré uličky, městské kanály a zelený Winkel na mapě Europe Exploreru.",
    "cta": "Prozkoumat Lippstadt na mapě",
    "storyTitle": "Město založené u brodu, které si vodu uchovalo ve své tváři",
    "factLabel": "Věděli jste?",
    "fact": "Lippstadt získal městská práva kolem roku 1220 a patří k nejstarším plánovaně založeným městům Vestfálska.",
    "imageAlt": "Jakobikirche v Lippstadtu, výrazná historická kostelní věž v centru města",
    "story": "Lippstadt vznikl kolem roku 1185 z iniciativy Bernharda II. zur Lippe u výhodného přechodu přes řeku. Ještě před založením města zde fungovala kupecká osada u kostela sv. Mikuláše, jehož věž má kořeny ve 12. století. Městská práva jsou doložena kolem roku 1220 a obchodníci se brzy zapojili do dálkového obchodu i raných hansovních vazeb. Historické centrum dodnes připomíná tuto prosperitu kostely sv. Marie, sv. Jakuba a sv. Mikuláše, starými hrázděnými domy i pozůstatky někdejšího klášterního areálu. Po velkém požáru roku 1656 vznikla řada nových měšťanských domů; město se později proměnilo v pevnost a posádkové sídlo. Řeka Lippe a její vodní kanály zůstaly součástí městské identity, od zeleného Winkelu až po promenády a vodní cesty. Lippstadt tak propojuje středověký obchodní příběh s příjemnou krajinou vody a zeleně.",
    "back": "Zpět do Německa"
  },
  "de": {
    "locale": "de_DE",
    "country": "Deutschland",
    "region": "Nordrhein-Westfalen",
    "title": "Lippstadt – Hansestadt an der Lippe, Fachwerk und Wasserwege | Europe Explorer",
    "description": "Entdecken Sie Lippstadt mit historischer Hansestadt, Marien- und Jakobikirche, Lippe, Wasserläufen und grünen Parks.",
    "kicker": "Westfälische Hansestadt, in der Geschichte auf Wasser trifft",
    "lead": "Lippstadt entstand an der Lippe als Handelsstadt mit einer bewegten Festungsgeschichte. Heute verbinden Fachwerk, mittelalterliche Kirchen, Wasserläufe und grüne Uferwege die historische Altstadt.",
    "support": "Entdecken Sie historische Kirchen, alte Gassen, Wasserwege und den Grünen Winkel auf der Europe-Explorer-Karte.",
    "cta": "Lippstadt auf der Karte entdecken",
    "storyTitle": "Eine Stadt am Flussübergang, deren Wasser bis heute prägt",
    "factLabel": "Schon gewusst?",
    "fact": "Lippstadt erhielt um 1220 Stadtrecht und gilt als eine der ältesten planmäßig gegründeten Städte Westfalens.",
    "imageAlt": "Die Jakobikirche in Lippstadt mit ihrem markanten historischen Kirchturm",
    "story": "Lippstadt wurde um 1185 von Bernhard II. zur Lippe an einer günstigen Lippe-Furt gegründet. Schon zuvor bestand nahe der Nicolaikirche eine Kaufmannssiedlung; ihr Turm reicht in die zweite Hälfte des 12. Jahrhunderts zurück. Um 1220 erhielt die Stadt ihr ältestes Stadtrecht und entwickelte sich zu einem Handelsplatz mit frühen Verbindungen zur Hanse. Die historische Innenstadt erzählt davon mit der großen Marienkirche, der Jakobikirche, St. Nicolai, Fachwerkhäusern und der ehemaligen Stiftsanlage. Nach dem großen Stadtbrand von 1656 entstanden viele neue Bürgerhäuser; später wurde Lippstadt zur Festungs- und Garnisonsstadt. Die Lippe und ihre Wasserläufe blieben ein prägendes Element: Sie durchziehen das Zentrum, begleiten Wege und schaffen mit dem Grünen Winkel eine ruhige Oase. Heute treffen hier mittelalterliche Handelsgeschichte, die Erinnerung an die Festungszeit und eine überraschend wasserreiche, grüne Stadtlandschaft zusammen.",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_GB",
    "country": "Germany",
    "region": "North Rhine-Westphalia",
    "title": "Lippstadt – Hanseatic town on the Lippe, half-timbered streets and waterways | Europe Explorer",
    "description": "Explore Lippstadt’s historic Hanseatic centre, St Mary’s and St James’s churches, the Lippe river, canals and green parks.",
    "kicker": "A Westphalian Hanseatic town where history meets water",
    "lead": "Lippstadt grew beside the Lippe as a trading town with a past shaped by fortifications. Today its old centre blends half-timbered houses, medieval churches, waterways and leafy riverside paths.",
    "support": "Explore historic churches, old lanes, urban waterways and the Green Winkel on the Europe Explorer map.",
    "cta": "Explore Lippstadt on the map",
    "storyTitle": "A town founded at a river crossing, still shaped by water",
    "factLabel": "Did you know?",
    "fact": "Lippstadt received town rights around 1220 and is considered one of Westphalia’s oldest planned foundation towns.",
    "imageAlt": "Jakobikirche in Lippstadt, a distinctive historic church tower in the town centre",
    "story": "Lippstadt was founded around 1185 by Bernhard II of Lippe beside a convenient crossing of the river. Before the town itself, a merchant settlement had grown near St Nicholas’s Church, whose tower dates to the second half of the twelfth century. The earliest town charter followed around 1220, and local merchants soon joined long-distance trade and early Hanseatic networks. The historic centre still reflects that prosperity through St Mary’s, St James’s and St Nicholas’s churches, old half-timbered houses and the remains of a former collegiate complex. Many civic buildings rose after the great fire of 1656; later the town became a fortress and garrison. The Lippe and its waterways remained central to its identity, threading through the centre and beside green paths, including the peaceful Grüner Winkel. Lippstadt brings together a medieval trading story, traces of military history and a welcoming landscape of water and greenery.",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "country": "Alemania",
    "region": "Renania del Norte-Westfalia",
    "title": "Lippstadt – ciudad hanseática junto al Lippe, casas entramadas y canales | Europe Explorer",
    "description": "Descubre el centro hanseático de Lippstadt, las iglesias de Santa María y Santiago, el río Lippe, sus canales y parques verdes.",
    "kicker": "Ciudad hanseática de Westfalia donde la historia se encuentra con el agua",
    "lead": "Lippstadt nació junto al Lippe como ciudad comercial marcada también por su pasado fortificado. Hoy el casco antiguo reúne casas entramadas, iglesias medievales, canales y paseos verdes junto al río.",
    "support": "Explora iglesias históricas, callejuelas, canales urbanos y el parque Grüner Winkel en el mapa de Europe Explorer.",
    "cta": "Explorar Lippstadt en el mapa",
    "storyTitle": "Una ciudad fundada junto a un vado que aún vive con el río",
    "factLabel": "¿Sabías que…?",
    "fact": "Lippstadt obtuvo derechos urbanos hacia 1220 y es una de las ciudades fundacionales planificadas más antiguas de Westfalia.",
    "imageAlt": "La Jakobikirche de Lippstadt, con su característica torre histórica en el centro",
    "story": "Lippstadt fue fundada hacia 1185 por Bernhard II zur Lippe junto a un paso favorable del río. Antes de la ciudad ya existía una comunidad de comerciantes cerca de la iglesia de San Nicolás, cuya torre se remonta a la segunda mitad del siglo XII. La carta de derechos urbanos llegó alrededor de 1220 y pronto los comerciantes participaron en el comercio a larga distancia y en las primeras redes hanseáticas. El centro histórico conserva esa prosperidad en las iglesias de Santa María, Santiago y San Nicolás, las casas entramadas y los restos de un antiguo conjunto colegial. Tras el gran incendio de 1656 se construyeron numerosas casas nuevas; más tarde Lippstadt se convirtió en fortaleza y guarnición. El río Lippe y sus canales siguen definiendo la ciudad, atravesando el centro y acompañando paseos verdes como Grüner Winkel. Aquí se encuentran la historia comercial medieval, las huellas militares y un paisaje urbano lleno de agua y vegetación.",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "country": "Allemagne",
    "region": "Rhénanie-du-Nord-Westphalie",
    "title": "Lippstadt – ville hanséatique sur la Lippe, maisons à colombages et canaux | Europe Explorer",
    "description": "Découvrez le centre hanséatique de Lippstadt, les églises Sainte-Marie et Saint-Jacques, la Lippe, ses canaux et ses parcs.",
    "kicker": "Une ville hanséatique de Westphalie où l’histoire rencontre l’eau",
    "lead": "Lippstadt s’est développée au bord de la Lippe comme ville marchande, marquée aussi par son passé fortifié. Aujourd’hui, maisons à colombages, églises médiévales, canaux et promenades verdoyantes composent son centre ancien.",
    "support": "Explorez les églises historiques, les ruelles, les voies d’eau et le Grüner Winkel sur la carte Europe Explorer.",
    "cta": "Explorer Lippstadt sur la carte",
    "storyTitle": "Une ville née près d’un gué, toujours façonnée par la rivière",
    "factLabel": "Le saviez-vous ?",
    "fact": "Lippstadt reçut ses droits urbains vers 1220 et compte parmi les plus anciennes villes fondées selon un plan en Westphalie.",
    "imageAlt": "La Jakobikirche de Lippstadt et sa tour historique caractéristique au cœur de la ville",
    "story": "Lippstadt fut fondée vers 1185 par Bernhard II zur Lippe près d’un passage commode sur la rivière. Avant la ville, un établissement de marchands existait autour de l’église Saint-Nicolas, dont la tour remonte à la seconde moitié du XIIe siècle. Les premiers droits urbains datent d’environ 1220 et les commerçants participèrent bientôt au commerce lointain et aux premiers réseaux hanséatiques. Le centre ancien témoigne encore de cette prospérité avec les églises Sainte-Marie, Saint-Jacques et Saint-Nicolas, les maisons à colombages et les vestiges d’un ancien ensemble collégial. Après le grand incendie de 1656, de nombreuses maisons furent reconstruites ; Lippstadt devint ensuite une ville fortifiée et une garnison. La Lippe et ses canaux restent au cœur de son identité, traversant la ville et accompagnant les promenades vertes, notamment le paisible Grüner Winkel. Lippstadt associe ainsi histoire commerciale médiévale, mémoire militaire et paysage urbain riche en eau et en verdure.",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "country": "Germania",
    "region": "Renania Settentrionale-Vestfalia",
    "title": "Lippstadt – città anseatica sulla Lippe, case a graticcio e canali | Europe Explorer",
    "description": "Scopri il centro anseatico di Lippstadt, le chiese di Santa Maria e San Giacomo, il fiume Lippe, i canali e i parchi.",
    "kicker": "Una città anseatica della Vestfalia dove la storia incontra l’acqua",
    "lead": "Lippstadt nacque lungo la Lippe come città commerciale, segnata anche dal passato fortificato. Oggi il centro storico unisce case a graticcio, chiese medievali, canali e passeggiate verdi lungo il fiume.",
    "support": "Esplora chiese storiche, vicoli, canali urbani e il Grüner Winkel sulla mappa Europe Explorer.",
    "cta": "Esplora Lippstadt sulla mappa",
    "storyTitle": "Una città nata presso un guado e ancora legata al fiume",
    "factLabel": "Lo sapevi?",
    "fact": "Lippstadt ottenne i diritti cittadini intorno al 1220 ed è una delle più antiche città di fondazione pianificata della Vestfalia.",
    "imageAlt": "La Jakobikirche di Lippstadt, con la sua caratteristica torre storica nel centro cittadino",
    "story": "Lippstadt fu fondata intorno al 1185 da Bernhard II zur Lippe presso un comodo attraversamento del fiume. Prima della città esisteva già un insediamento di mercanti vicino alla chiesa di San Nicola, la cui torre risale alla seconda metà del XII secolo. I primi diritti cittadini arrivarono intorno al 1220 e i mercanti entrarono presto nel commercio a lunga distanza e nelle prime reti anseatiche. Il centro storico conserva quella prosperità nelle chiese di Santa Maria, San Giacomo e San Nicola, nelle case a graticcio e nei resti di un antico complesso collegiale. Dopo il grande incendio del 1656 furono ricostruite molte abitazioni; in seguito Lippstadt divenne una città-fortezza e sede di guarnigione. La Lippe e i suoi canali continuano a definirne l’identità, attraversando il centro e accompagnando passeggiate verdi come il tranquillo Grüner Winkel. Qui si incontrano storia commerciale medievale, memoria militare e un paesaggio urbano ricco d’acqua e vegetazione.",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "country": "Duitsland",
    "region": "Noordrijn-Westfalen",
    "title": "Lippstadt – Hanzestad aan de Lippe, vakwerkhuizen en waterwegen | Europe Explorer",
    "description": "Ontdek het historische Hanzehart van Lippstadt, de Mariakerk en Jakobikerk, de Lippe, waterlopen en groene parken.",
    "kicker": "Westfaalse Hanzestad waar geschiedenis en water samenkomen",
    "lead": "Lippstadt groeide aan de Lippe uit tot handelsstad, met ook een verleden als vesting. Tegenwoordig verbinden vakwerkhuizen, middeleeuwse kerken, waterlopen en groene wandelpaden de oude binnenstad.",
    "support": "Verken historische kerken, oude straatjes, stedelijke waterwegen en de Grüner Winkel op de Europe Explorer-kaart.",
    "cta": "Lippstadt op de kaart ontdekken",
    "storyTitle": "Een stad bij een rivierdoorwaadbare plaats, nog steeds gevormd door water",
    "factLabel": "Wist je dat?",
    "fact": "Lippstadt kreeg rond 1220 stadsrechten en geldt als een van de oudste planmatig gestichte steden van Westfalen.",
    "imageAlt": "De Jakobikerk in Lippstadt met haar markante historische toren in het stadscentrum",
    "story": "Lippstadt werd rond 1185 gesticht door Bernhard II zur Lippe bij een gunstige oversteek van de rivier. Daarvóór bestond al een handelsnederzetting bij de Nicolaikerk, waarvan de toren uit de tweede helft van de twaalfde eeuw stamt. De oudste stadsrechten volgden rond 1220 en kooplieden namen al snel deel aan langeafstandshandel en vroege Hanzeverbindingen. De historische binnenstad toont die welvaart nog steeds met de Mariakerk, Jakobikerk en Nicolaikerk, vakwerkhuizen en resten van een voormalig stiftscomplex. Na de grote stadsbrand van 1656 werden veel burgerhuizen opnieuw gebouwd; later werd Lippstadt een vesting- en garnizoensstad. De Lippe en haar waterlopen blijven bepalend voor het karakter: ze slingeren door het centrum en langs groene wandelroutes, waaronder de rustige Grüner Winkel. Zo verenigt Lippstadt middeleeuwse handelsgeschiedenis, herinneringen aan het militaire verleden en een verrassend waterrijk, groen stadslandschap.",
    "back": "Terug naar Duitsland"
  }
};
export async function onRequestGet({params}){const lang=LANGS.includes(params.lang)?params.lang:'en',t=T[lang],canonical=SITE+'/'+lang+SLUG,alts=LANGS.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join(''),links=LANGS.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join(''),jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Soest','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'North Rhine-Westphalia, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION},{'@type':'ListItem','position':3,'name':'Soest','item':canonical}]}]},breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION+'">'+esc(t.region)+'</a> · <span aria-current="page">Soest</span></div></div>',discovery=await destinationDiscoveryHtml(lang,ID),html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alts}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b}*{box-sizing:border-box}body{margin:0;min-width:320px}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace}.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.foot{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${links}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><p class="kicker">${esc(t.kicker)}</p><h1>Soest</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${esc(t.imageAlt)}" width="1200" height="1600" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Wikimedia Commons · Stadt Soest als Untere Denkmalbehörde · Public domain · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Original file and licence</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html;charset=UTF-8','cache-control':'public,max-age=300,s-maxage=3600'}})}
