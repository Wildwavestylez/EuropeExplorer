import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org',SLUG='/places/germany/wiesbaden',ID='de-wiesbaden'
const CENTER={lat:'50.0826',lon:'8.2415',zoom:'16'},LANGS=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Kurhaus_Wiesbaden%2Cfacade.jpg?width=1800',filePage:'https://commons.wikimedia.org/wiki/File:Kurhaus_Wiesbaden,_facade.jpg',author:'Gerda Arendt',license:'CC0 1.0',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/'}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const T={
  "cs": {
    "locale": "cs_CZ",
    "country": "Německo",
    "region": "Hesensko",
    "title": "Wiesbaden – elegantní lázeňské město s Kurhausem a Nerobergem | Europe Explorer",
    "description": "Objevte Wiesbaden, hlavní město Hesenska: Kurhaus, historické centrum, Neroberg s vodní lanovkou i architekturu slavné lázeňské metropole.",
    "kicker": "Hesensko · elegance historického lázeňského města",
    "lead": "Wiesbaden spojuje velkolepou lázeňskou architekturu, zelené parky a výhledy z Nerobergu. Jeho historické centrum připomíná dobu, kdy sem za odpočinkem přijížděla evropská společenská elita.",
    "support": "Prozkoumejte Kurhaus, historické centrum, Neroberg i další místa Wiesbadenu na mapě Europe Exploreru.",
    "cta": "Objevit Wiesbaden na mapě",
    "storyTitle": "Město pramenů, promenád a císařské elegance",
    "story": "Wiesbaden patří k nejvýraznějším historickým lázeňským městům Německa. Jeho léčivé prameny byly známé už v římské době a v 19. století se z města stalo vyhledávané místo evropské aristokracie i kulturního života. Reprezentativní Kurhaus, otevřený roku 1907 za přítomnosti císaře Viléma II., dodnes připomíná tuto éru bohatě zdobenými sály a monumentálním foyer se skleněnou kopulí. Na něj navazuje anglický krajinářský Kurpark, zatímco historické centrum kolem Schlossplatzu nabízí Marktkirche, městský palác a elegantní měšťanskou architekturu. Nad městem se zvedá Neroberg s vyhlídkovým Monopterem a zlatými kopulemi ruského pravoslavného kostela. Cestu vzhůru zpříjemňuje Nerobergbahn, vodou poháněná lanová dráha z roku 1888, která dodnes využívá původní technický princip. Wiesbaden tak nabízí jedinečné spojení lázeňské tradice, městské kultury a zelených vyhlídek.",
    "factLabel": "Věděli jste?",
    "fact": "Nerobergbahn, otevřená v roce 1888, je historická lanová dráha poháněná vodní zátěží a stále funguje na původním principu.",
    "imageAlt": "Fasáda historického Kurhausu ve Wiesbadenu",
    "back": "Zpět do Německa"
  },
  "de": {
    "locale": "de_DE",
    "country": "Deutschland",
    "region": "Hessen",
    "title": "Wiesbaden – elegante Kurstadt mit Kurhaus und Neroberg | Europe Explorer",
    "description": "Entdecke Hessens Landeshauptstadt Wiesbaden: Kurhaus, historische Innenstadt, Neroberg mit Wasserstandseilbahn und prachtvolle Bäderarchitektur.",
    "kicker": "Hessen · die Eleganz einer historischen Kurstadt",
    "lead": "Wiesbaden verbindet prachtvolle Kurarchitektur, grüne Parks und weite Ausblicke vom Neroberg. Die Innenstadt erinnert an die Zeit, als Europas gesellschaftliche Elite hier Erholung suchte.",
    "support": "Entdecke Kurhaus, historische Innenstadt, Neroberg und weitere Orte Wiesbadens auf der Europe-Explorer-Karte.",
    "cta": "Wiesbaden auf der Karte entdecken",
    "storyTitle": "Eine Stadt der Quellen, Promenaden und kaiserlichen Eleganz",
    "story": "Wiesbaden zählt zu den bedeutendsten historischen Kurstädten Deutschlands. Seine Heilquellen waren bereits in römischer Zeit bekannt; im 19. Jahrhundert entwickelte sich die Stadt zu einem beliebten Treffpunkt des europäischen Adels und des Kulturlebens. Das repräsentative Kurhaus, 1907 in Anwesenheit Kaiser Wilhelms II. eröffnet, erinnert mit prachtvollen Sälen und dem monumentalen, von einer Glaskuppel überspannten Foyer an diese Epoche. Dahinter liegt der englische Landschaftspark Kurpark. Die historische Innenstadt rund um den Schlossplatz vereint die Marktkirche, das Stadtschloss und elegante Bürgerhäuser. Über der Stadt erhebt sich der Neroberg mit Aussichtstempel Monopteros und den goldenen Kuppeln der Russisch-Orthodoxen Kirche. Die Nerobergbahn aus dem Jahr 1888 bringt Besucher hinauf und nutzt bis heute ein ungewöhnliches, wasserbetriebenes Gegengewichtssystem. Wiesbaden vereint damit Kurtradition, urbane Kultur und grüne Aussichtspunkte auf besondere Weise.",
    "factLabel": "Schon gewusst?",
    "fact": "Die 1888 eröffnete Nerobergbahn ist eine historische Wasserballast-Standseilbahn, die bis heute nach ihrem ursprünglichen Prinzip fährt.",
    "imageAlt": "Die historische Fassade des Wiesbadener Kurhauses",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_GB",
    "country": "Germany",
    "region": "Hesse",
    "title": "Wiesbaden – elegant spa city of the Kurhaus and Neroberg | Europe Explorer",
    "description": "Explore Wiesbaden, capital of Hesse: the Kurhaus, historic centre, Neroberg water-powered funicular and grand spa architecture.",
    "kicker": "Hesse · the elegance of a historic spa city",
    "lead": "Wiesbaden blends grand spa architecture, leafy parks and sweeping views from Neroberg. Its historic centre recalls the era when Europe’s social elite came here to take the waters.",
    "support": "Explore the Kurhaus, historic centre, Neroberg and more of Wiesbaden on the Europe Explorer map.",
    "cta": "Discover Wiesbaden on the map",
    "storyTitle": "A city of springs, promenades and imperial elegance",
    "story": "Wiesbaden is one of Germany’s best-known historic spa cities. Its mineral springs were valued in Roman times, and in the nineteenth century the town became a fashionable destination for European aristocrats and cultural life. The grand Kurhaus, opened in 1907 in the presence of Kaiser Wilhelm II, still evokes that era through ornate halls and a monumental foyer beneath a glass dome. Beyond it stretches the English-style Kurpark. The historic centre around Schlossplatz brings together the Market Church, the former city palace and elegant civic architecture. Above the city, Neroberg offers a panorama from its Monopteros temple, with the golden domes of the Russian Orthodox church nearby. The Nerobergbahn, a water-powered funicular opened in 1888, carries visitors uphill using its remarkable original operating principle. Wiesbaden brings together spa heritage, urban culture and green viewpoints in a distinctive way.",
    "factLabel": "Did you know?",
    "fact": "The Nerobergbahn, opened in 1888, is a water-ballast funicular that still operates on its original principle.",
    "imageAlt": "Historic facade of the Kurhaus in Wiesbaden",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "country": "Alemania",
    "region": "Hesse",
    "title": "Wiesbaden – elegante ciudad balnearia con Kurhaus y Neroberg | Europe Explorer",
    "description": "Descubre Wiesbaden, capital de Hesse: el Kurhaus, el centro histórico, el funicular hidráulico de Neroberg y la arquitectura balnearia.",
    "kicker": "Hesse · la elegancia de una ciudad balnearia histórica",
    "lead": "Wiesbaden combina arquitectura balnearia monumental, parques frondosos y amplias vistas desde Neroberg. Su centro histórico recuerda la época en que la élite europea acudía aquí a descansar.",
    "support": "Explora el Kurhaus, el centro histórico, Neroberg y otros lugares de Wiesbaden en el mapa de Europe Explorer.",
    "cta": "Descubrir Wiesbaden en el mapa",
    "storyTitle": "Una ciudad de manantiales, paseos y elegancia imperial",
    "story": "Wiesbaden es una de las ciudades balnearias históricas más destacadas de Alemania. Sus aguas minerales ya eran apreciadas en época romana y, en el siglo XIX, la ciudad se convirtió en destino de la aristocracia europea y de la vida cultural. El majestuoso Kurhaus, inaugurado en 1907 en presencia del káiser Guillermo II, conserva el recuerdo de aquella época con salones ornamentados y un vestíbulo monumental bajo una cúpula de cristal. Junto a él se extiende el Kurpark, diseñado como jardín paisajístico inglés. El centro histórico en torno a Schlossplatz reúne la iglesia del Mercado, el antiguo palacio y elegantes edificios urbanos. Sobre la ciudad, Neroberg ofrece vistas desde su templo Monopteros y las cúpulas doradas de la iglesia ortodoxa rusa. El funicular Nerobergbahn, inaugurado en 1888 y accionado por agua, sigue utilizando su ingenioso principio original. Wiesbaden reúne así tradición termal, cultura urbana y miradores verdes.",
    "factLabel": "¿Sabías que…?",
    "fact": "La Nerobergbahn, inaugurada en 1888, es un funicular de lastre de agua que sigue funcionando con su principio original.",
    "imageAlt": "Fachada histórica del Kurhaus de Wiesbaden",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "country": "Allemagne",
    "region": "Hesse",
    "title": "Wiesbaden – élégante ville thermale du Kurhaus et du Neroberg | Europe Explorer",
    "description": "Découvrez Wiesbaden, capitale de la Hesse : Kurhaus, centre historique, funiculaire hydraulique du Neroberg et architecture thermale.",
    "kicker": "Hesse · l’élégance d’une ville thermale historique",
    "lead": "Wiesbaden associe une architecture thermale majestueuse, des parcs verdoyants et de vastes panoramas depuis le Neroberg. Son centre historique évoque l’époque où l’élite européenne venait s’y reposer.",
    "support": "Explorez le Kurhaus, le centre historique, le Neroberg et d’autres lieux de Wiesbaden sur la carte Europe Explorer.",
    "cta": "Découvrir Wiesbaden sur la carte",
    "storyTitle": "Une ville de sources, de promenades et d’élégance impériale",
    "story": "Wiesbaden compte parmi les grandes villes thermales historiques d’Allemagne. Ses sources minérales étaient déjà appréciées à l’époque romaine et, au XIXe siècle, la ville devint un lieu de séjour prisé par l’aristocratie européenne et les milieux culturels. Le majestueux Kurhaus, inauguré en 1907 en présence de l’empereur Guillaume II, rappelle cette époque par ses salons décorés et son vaste foyer sous une coupole de verre. À proximité s’étend le Kurpark, jardin paysager à l’anglaise. Le centre historique autour de Schlossplatz rassemble l’église du Marché, l’ancien palais et une architecture urbaine élégante. Au-dessus de la ville, le Neroberg offre un panorama depuis son Monopteros, près des coupoles dorées de l’église orthodoxe russe. Le funiculaire Nerobergbahn, ouvert en 1888 et propulsé par un système de ballast d’eau, fonctionne toujours selon son principe d’origine. Wiesbaden réunit ainsi patrimoine thermal, culture urbaine et espaces de verdure.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La Nerobergbahn, inaugurée en 1888, est un funiculaire à ballast d’eau qui fonctionne encore selon son principe d’origine.",
    "imageAlt": "Façade historique du Kurhaus de Wiesbaden",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "country": "Germania",
    "region": "Assia",
    "title": "Wiesbaden – elegante città termale con Kurhaus e Neroberg | Europe Explorer",
    "description": "Scopri Wiesbaden, capitale dell’Assia: Kurhaus, centro storico, funicolare ad acqua del Neroberg e architettura termale monumentale.",
    "kicker": "Assia · l’eleganza di una città termale storica",
    "lead": "Wiesbaden unisce grandiosa architettura termale, parchi alberati e ampi panorami dal Neroberg. Il centro storico ricorda l’epoca in cui l’élite europea veniva qui per curarsi e rilassarsi.",
    "support": "Esplora il Kurhaus, il centro storico, il Neroberg e altri luoghi di Wiesbaden sulla mappa Europe Explorer.",
    "cta": "Scopri Wiesbaden sulla mappa",
    "storyTitle": "Una città di sorgenti, passeggiate ed eleganza imperiale",
    "story": "Wiesbaden è una delle più importanti città termali storiche della Germania. Le sue sorgenti minerali erano apprezzate già in epoca romana e nel XIX secolo la città divenne una meta alla moda per l’aristocrazia europea e la vita culturale. Il magnifico Kurhaus, inaugurato nel 1907 alla presenza dell’imperatore Guglielmo II, conserva quell’atmosfera con sale riccamente decorate e un foyer monumentale sotto una cupola di vetro. Accanto si estende il Kurpark, un giardino paesaggistico all’inglese. Il centro storico intorno a Schlossplatz riunisce la Marktkirche, l’antico palazzo cittadino e raffinati edifici urbani. Sopra la città, il Neroberg offre una vista dal tempietto Monopteros, vicino alle cupole dorate della chiesa ortodossa russa. La Nerobergbahn, funicolare ad acqua aperta nel 1888, continua a funzionare con il suo ingegnoso principio originale. Wiesbaden combina così tradizione termale, cultura urbana e panorami verdi.",
    "factLabel": "Lo sapevi?",
    "fact": "La Nerobergbahn, inaugurata nel 1888, è una funicolare a zavorra d’acqua che continua a funzionare secondo il principio originale.",
    "imageAlt": "Facciata storica del Kurhaus di Wiesbaden",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "country": "Duitsland",
    "region": "Hessen",
    "title": "Wiesbaden – elegante kuurstad met Kurhaus en Neroberg | Europe Explorer",
    "description": "Ontdek Wiesbaden, hoofdstad van Hessen: het Kurhaus, historische centrum, de waterkracht-kabelspoorweg op de Neroberg en statige kuurarchitectuur.",
    "kicker": "Hessen · de elegantie van een historische kuurstad",
    "lead": "Wiesbaden combineert monumentale kuurarchitectuur, groene parken en weidse uitzichten vanaf de Neroberg. Het historische centrum herinnert aan de tijd waarin de Europese elite hier kwam kuren.",
    "support": "Verken het Kurhaus, de historische binnenstad, de Neroberg en meer plekken in Wiesbaden op de Europe Explorer-kaart.",
    "cta": "Wiesbaden op de kaart ontdekken",
    "storyTitle": "Een stad van bronnen, promenades en keizerlijke elegantie",
    "story": "Wiesbaden behoort tot de bekendste historische kuursteden van Duitsland. De minerale bronnen waren al in de Romeinse tijd geliefd en in de negentiende eeuw werd de stad een modieuze bestemming voor de Europese aristocratie en het culturele leven. Het statige Kurhaus, geopend in 1907 in aanwezigheid van keizer Wilhelm II, roept die periode op met rijk versierde zalen en een monumentale foyer onder een glazen koepel. Daarachter ligt het Kurpark, aangelegd als Engelse landschapstuin. Het historische centrum rond Schlossplatz omvat de Marktkirche, het voormalige stadspaleis en elegante stadsarchitectuur. Boven de stad biedt de Neroberg uitzicht vanaf de Monopteros-tempel, met de gouden koepels van de Russisch-orthodoxe kerk vlakbij. De Nerobergbahn, een waterkracht-kabelspoorweg uit 1888, werkt nog altijd volgens het oorspronkelijke bijzondere systeem. Zo brengt Wiesbaden kuurtraditie, stedelijke cultuur en groene panorama’s samen.",
    "factLabel": "Wist je dat?",
    "fact": "De Nerobergbahn uit 1888 is een kabelspoorweg met waterballast en rijdt nog steeds volgens het oorspronkelijke principe.",
    "imageAlt": "Historische gevel van het Kurhaus in Wiesbaden",
    "back": "Terug naar Duitsland"
  }
}
function breadcrumb(lang,t){return '<nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places">Europe</a> <span aria-hidden="true">/</span> <a href="/'+lang+'/places/germany">'+esc(t.country)+'</a> <span aria-hidden="true">/</span> <a href="/'+lang+'/places/germany/hessen">'+esc(t.region)+'</a> <span aria-hidden="true">/</span> <span aria-current="page">Wiesbaden</span></nav>'}
export async function onRequestGet({params}){const lang=LANGS.includes(params?.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const languageLinks=LANGS.map(l=>'<a href="/'+l+SLUG+'"'+(l===lang?' class="active" aria-current="page"':'')+'>'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@type':'City','name':'Wiesbaden','containedInPlace':{'@type':'AdministrativeArea','name':'Hesse, Germany'},'url':canonical,'description':t.description,'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon}};const breadcrumbLd={'@context':'https://schema.org','@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':'Europe','item':SITE+'/'+lang+'/places'},{'@type':'ListItem','position':2,'name':t.country,'item':SITE+'/'+lang+'/places/germany'},{'@type':'ListItem','position':3,'name':t.region,'item':SITE+'/'+lang+'/places/germany/hessen'},{'@type':'ListItem','position':4,'name':'Wiesbaden','item':canonical}]};const discovery=await destinationDiscoveryHtml(lang,ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}">${LANGS.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('')}<link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}"><meta property="og:type" content="website"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd)}</script><script type="application/ld+json">${JSON.stringify(breadcrumbLd)}</script><style>*{box-sizing:border-box}body{margin:0;background:#0d1b2a;color:#f3f0e8;font-family:Inter,Arial,sans-serif}.shell{max-width:1440px;margin:auto}.topbar{padding:22px clamp(22px,5vw,78px);display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #293b4c}.brand{color:#f2a65a;text-decoration:none;font-weight:800;letter-spacing:1.5px}.brand-light{color:#aab8c3;font-weight:400}.languages{display:flex;gap:12px}.languages a{color:#aab8c3;text-decoration:none;font:12px monospace}.languages a.active{color:#f2a65a}.hero{padding:48px clamp(22px,5vw,78px) 36px}.crumb{font-size:12px;color:#90a2b1;margin-bottom:26px}.crumb a{color:#c3d0d8;text-decoration:none}.hero-grid{display:grid;grid-template-columns:1fr 1fr;gap:42px;align-items:center}.kicker{color:#e4b47d;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:16px}.copy h1{font-size:clamp(38px,5vw,66px);letter-spacing:-2px;margin:0 0 20px}.lead{font-size:clamp(17px,2vw,21px);line-height:1.65;color:#d4dde2;margin:0 0 18px}.map-support{font-size:14px;line-height:1.7;color:#9eb0bd;margin:0 0 22px}.cta{display:inline-flex;align-items:center;gap:12px;padding:15px 22px;border-radius:8px;background:#e8a65d;color:#172332;text-decoration:none;font-weight:750;min-height:50px}.photo-wrap{margin:0}.hero-photo{display:block;width:100%;height:auto;max-height:none;object-fit:contain;border-radius:12px}.photo-credit{margin-top:10px;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:52px 28px}.story h2{font-size:clamp(23px,3vw,34px);line-height:1.25;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,78px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:36px}.story{padding:42px 24px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column;gap:18px}.languages{justify-content:flex-start}.hero{padding:30px 22px}.copy h1{letter-spacing:-1.5px}.lead{font-size:16px}.cta{width:100%;justify-content:center}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER <span class="brand-light">/ DISCOVER</span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb(lang,t)}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Wiesbaden</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="/?view=map&country=DE&lang=${lang}&lat=${CENTER.lat}&lon=${CENTER.lon}&zoom=${CENTER.zoom}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="853" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons · ${PHOTO.author}</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/germany">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
