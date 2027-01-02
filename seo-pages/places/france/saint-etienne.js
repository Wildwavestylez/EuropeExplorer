import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/saint-etienne'
const DESTINATION_ID='fr-saint-etienne'
const CENTER={lat:'45.4397',lon:'4.3872',zoom:'16'}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/St%20Etienne%20Hotel%20de%20Ville.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:St%20Etienne%20Hotel%20de%20Ville.jpg","author":"©ville de St Etienne (Christian Bruchet)","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":1080,"height":720}
const REGION_PATH='/places/france/auvergne-rhone-alpes'
const COUNTRY_PATH='/places/france'
const ALIASES=["Saint-Étienne","Saint-Étienne, France","Saint-Étienne, Loire","Saint-Étienne, Auvergne-Rhône-Alpes"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Francie",
    "title": "Saint-Étienne – průmyslové dědictví a design v srdci Loiry | Europe Explorer",
    "description": "Saint-Étienne vyrostlo z hornické a zbrojní tradice, ale dnes se představuje také jako město designu. Náměstí Jean-Jaurès, radnice a někdejší průmyslové areály ukazují, jak se industriální minulost proměňuje v současnou kulturu.",
    "kicker": "Město průmyslové proměny, designu a zelených kopců",
    "lead": "Saint-Étienne vyrostlo z hornické a zbrojní tradice, ale dnes se představuje také jako město designu. Náměstí Jean-Jaurès, radnice a někdejší průmyslové areály ukazují, jak se industriální minulost proměňuje v současnou kulturu.",
    "support": "Mapa vás provede historickým centrem, kolem radnice a náměstí Jean-Jaurès až k někdejším průmyslovým čtvrtím a Cité du Design.",
    "cta": "Prozkoumat na mapě Saint-Étienne",
    "factLabel": "Věděli jste?",
    "fact": "Radnice na Place de l’Hôtel de Ville je jedním z výrazných městských orientačních bodů; její náměstí připomíná proměny centra od 19. století.",
    "storyTitle": "Od zbrojířů a horníků k městu designu",
    "imageAlt": "Hôtel de Ville and Place de l’Hôtel de Ville",
    "story": "Saint-Étienne se rozvíjelo díky těžbě uhlí, kovovýrobě a výrobě zbraní. Místní zbrojířská tradice získala evropský věhlas a průmysl utvářel podobu města i jeho společenský život. V 19. století se Saint-Étienne stalo významným železničním a výrobním centrem; první kontinentální železniční trať pro přepravu uhlí spojila město s Andrézieux už roku 1827. Industriální dědictví dnes dostává nové využití v kulturních a kreativních institucích. Bývalá zbrojovka Manufacture d’armes hostí Cité du Design, které navazuje na místní řemeslnou vynalézavost současným designem. Historické náměstí radnice a okolní ulice připomínají občanské centrum města, zatímco kopcovitá krajina Forezu a Pilatu začíná jen kousek za jeho zástavbou.",
    "back": "Zpět do Auvergne-Rhône-Alpes"
  },
  "de": {
    "locale": "de_DE",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankreich",
    "title": "Saint-Étienne – Industrierbe und Design im Herzen der Loire | Europe Explorer",
    "description": "Saint-Étienne wuchs durch Bergbau und Waffenherstellung, präsentiert sich heute aber auch als Stadt des Designs. Der Platz Jean-Jaurès, das Rathaus und ehemalige Industrieanlagen zeigen, wie das industrielle Erbe eine neue kulturelle Nutzung erhält.",
    "kicker": "Eine Stadt des industriellen Wandels, des Designs und grüner Hügel",
    "lead": "Saint-Étienne wuchs durch Bergbau und Waffenherstellung, präsentiert sich heute aber auch als Stadt des Designs. Der Platz Jean-Jaurès, das Rathaus und ehemalige Industrieanlagen zeigen, wie das industrielle Erbe eine neue kulturelle Nutzung erhält.",
    "support": "Die Karte führt durch das historische Zentrum, am Rathaus und am Place Jean-Jaurès vorbei bis zu den früheren Industrievierteln und zur Cité du Design.",
    "cta": "Auf der Karte entdecken Saint-Étienne",
    "factLabel": "Schon gewusst?",
    "fact": "Das Rathaus am Place de l’Hôtel de Ville ist ein markanter Orientierungspunkt; der Platz erzählt von der Entwicklung des Zentrums seit dem 19. Jahrhundert.",
    "storyTitle": "Von Waffenmachern und Bergleuten zur Designstadt",
    "imageAlt": "Hôtel de Ville and Place de l’Hôtel de Ville",
    "story": "Saint-Étienne entwickelte sich durch Kohlebergbau, Metallverarbeitung und Waffenproduktion. Die örtliche Büchsenmachertradition erlangte europaweite Bedeutung und prägte Stadtbild und Gesellschaft. Im 19. Jahrhundert wurde Saint-Étienne zu einem wichtigen Eisenbahn- und Industriestandort; bereits 1827 verband eine frühe kontinentale Bahnstrecke die Stadt mit Andrézieux, um Kohle zu transportieren. Heute erhalten ehemalige Industrieanlagen eine neue kulturelle Nutzung. Die frühere Waffenmanufaktur beherbergt die Cité du Design, die handwerklichen Erfindergeist mit zeitgenössischer Gestaltung verbindet. Der historische Rathausplatz und die umliegenden Straßen markieren das bürgerliche Zentrum, während die hügelige Landschaft des Forez und des Pilat direkt am Stadtrand beginnt.",
    "back": "Zurück nach Auvergne-Rhône-Alpes"
  },
  "en": {
    "locale": "en_GB",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Saint-Étienne – industrial heritage and design in the Loire | Europe Explorer",
    "description": "Saint-Étienne grew through coal mining and arms production, but today it is also known as a city of design. Place Jean-Jaurès, the town hall and former industrial sites show how its manufacturing past has found a new cultural life.",
    "kicker": "A city of industrial reinvention, design and green hills",
    "lead": "Saint-Étienne grew through coal mining and arms production, but today it is also known as a city of design. Place Jean-Jaurès, the town hall and former industrial sites show how its manufacturing past has found a new cultural life.",
    "support": "The map guides you through the historic centre, past the town hall and Place Jean-Jaurès towards former industrial quarters and the Cité du Design.",
    "cta": "Explore on the map Saint-Étienne",
    "factLabel": "Did you know?",
    "fact": "The town hall on Place de l’Hôtel de Ville is a distinctive civic landmark, while its square reflects the changing centre since the nineteenth century.",
    "storyTitle": "From gunsmiths and miners to a city of design",
    "imageAlt": "Hôtel de Ville and Place de l’Hôtel de Ville",
    "story": "Saint-Étienne developed through coal mining, metalworking and arms manufacture. Its gunsmithing tradition became known across Europe, while industry shaped both the cityscape and local society. During the nineteenth century the town grew into a major railway and manufacturing centre; an early continental railway for carrying coal linked Saint-Étienne with Andrézieux in 1827. Former industrial buildings now support a different kind of work. The old arms factory houses the Cité du Design, connecting a history of skilled making with contemporary creativity. Around the town hall and Place Jean-Jaurès, the civic centre retains its urban rhythm, while the green hills of the Forez and Pilat begin just beyond the built-up area.",
    "back": "Back to Auvergne-Rhône-Alpes"
  },
  "es": {
    "locale": "es_ES",
    "region": "Auvernia-Ródano-Alpes",
    "country": "Francia",
    "title": "Saint-Étienne – patrimonio industrial y diseño en el corazón del Loira | Europe Explorer",
    "description": "Saint-Étienne creció gracias a la minería y la fabricación de armas, pero hoy también se presenta como una ciudad del diseño. La plaza Jean-Jaurès, el ayuntamiento y las antiguas fábricas muestran cómo el pasado industrial adquiere una nueva vida cultural.",
    "kicker": "Una ciudad de transformación industrial, diseño y colinas verdes",
    "lead": "Saint-Étienne creció gracias a la minería y la fabricación de armas, pero hoy también se presenta como una ciudad del diseño. La plaza Jean-Jaurès, el ayuntamiento y las antiguas fábricas muestran cómo el pasado industrial adquiere una nueva vida cultural.",
    "support": "El mapa recorre el centro histórico, el ayuntamiento y la plaza Jean-Jaurès, hasta los antiguos barrios industriales y la Cité du Design.",
    "cta": "Explorar en el mapa Saint-Étienne",
    "factLabel": "¿Sabías que?",
    "fact": "El ayuntamiento de la Place de l’Hôtel de Ville es un punto de referencia cívico y la plaza refleja la evolución del centro desde el siglo XIX.",
    "storyTitle": "De armeros y mineros a ciudad del diseño",
    "imageAlt": "Hôtel de Ville and Place de l’Hôtel de Ville",
    "story": "Saint-Étienne se desarrolló gracias a la minería del carbón, el trabajo del metal y la fabricación de armas. Su tradición armera alcanzó fama europea y la industria marcó tanto el paisaje urbano como la vida social. Durante el siglo XIX se convirtió en un importante centro ferroviario y manufacturero; ya en 1827 una de las primeras líneas ferroviarias del continente transportaba carbón entre la ciudad y Andrézieux. Hoy, antiguos edificios industriales albergan nuevas actividades culturales. La antigua fábrica de armas acoge la Cité du Design, que enlaza la destreza artesanal con la creatividad contemporánea. La plaza del ayuntamiento y las calles cercanas conservan el pulso del centro cívico, mientras que las colinas verdes del Forez y del Pilat comienzan a poca distancia.",
    "back": "Volver a Auvernia-Ródano-Alpes"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Saint-Étienne – héritage industriel et design au cœur de la Loire | Europe Explorer",
    "description": "Saint-Étienne s’est développée grâce aux mines et à l’armurerie, mais elle se présente aujourd’hui aussi comme une ville du design. La place Jean-Jaurès, l’hôtel de ville et les anciens sites industriels montrent comment le passé manufacturier nourrit une nouvelle vie culturelle.",
    "kicker": "Une ville de reconversion industrielle, de design et de collines verdoyantes",
    "lead": "Saint-Étienne s’est développée grâce aux mines et à l’armurerie, mais elle se présente aujourd’hui aussi comme une ville du design. La place Jean-Jaurès, l’hôtel de ville et les anciens sites industriels montrent comment le passé manufacturier nourrit une nouvelle vie culturelle.",
    "support": "La carte traverse le centre historique, passe par l’hôtel de ville et la place Jean-Jaurès, puis rejoint les anciens quartiers industriels et la Cité du Design.",
    "cta": "Explorer sur la carte Saint-Étienne",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’hôtel de ville sur sa place éponyme est un repère civique majeur, au cœur d’un espace remodelé depuis le XIXe siècle.",
    "storyTitle": "Des armuriers et mineurs à la ville du design",
    "imageAlt": "Hôtel de Ville and Place de l’Hôtel de Ville",
    "story": "Saint-Étienne s’est développée autour de l’extraction du charbon, du travail des métaux et de la fabrication d’armes. Sa tradition armurière a acquis une renommée européenne et l’industrie a façonné la ville autant que sa société. Au XIXe siècle, elle devient un grand centre ferroviaire et manufacturier ; dès 1827, une ligne pionnière relie Saint-Étienne à Andrézieux pour transporter le charbon. Les anciens bâtiments industriels accueillent aujourd’hui de nouvelles activités culturelles. L’ancienne manufacture d’armes abrite la Cité du Design, qui associe le savoir-faire historique à la création contemporaine. Autour de l’hôtel de ville et de la place Jean-Jaurès, le centre conserve son animation urbaine, tandis que les collines du Forez et du Pilat commencent aux portes de la ville.",
    "back": "Retour en Auvergne-Rhône-Alpes"
  },
  "it": {
    "locale": "it_IT",
    "region": "Alvernia-Rodano-Alpi",
    "country": "Francia",
    "title": "Saint-Étienne – patrimonio industriale e design nel cuore della Loira | Europe Explorer",
    "description": "Saint-Étienne è cresciuta grazie alle miniere e alla produzione di armi, ma oggi è conosciuta anche come città del design. Place Jean-Jaurès, il municipio e gli antichi stabilimenti mostrano come il passato manifatturiero abbia trovato una nuova vita culturale.",
    "kicker": "Una città di trasformazione industriale, design e colline verdi",
    "lead": "Saint-Étienne è cresciuta grazie alle miniere e alla produzione di armi, ma oggi è conosciuta anche come città del design. Place Jean-Jaurès, il municipio e gli antichi stabilimenti mostrano come il passato manifatturiero abbia trovato una nuova vita culturale.",
    "support": "La mappa attraversa il centro storico, passa davanti al municipio e a Place Jean-Jaurès e raggiunge gli antichi quartieri industriali e la Cité du Design.",
    "cta": "Esplora sulla mappa Saint-Étienne",
    "factLabel": "Lo sapevi?",
    "fact": "Il municipio sulla Place de l’Hôtel de Ville è un punto di riferimento civico e la piazza racconta le trasformazioni del centro dal XIX secolo.",
    "storyTitle": "Dagli armaioli e minatori alla città del design",
    "imageAlt": "Hôtel de Ville and Place de l’Hôtel de Ville",
    "story": "Saint-Étienne si sviluppò grazie all’estrazione del carbone, alla lavorazione dei metalli e alla produzione di armi. La tradizione degli armaioli raggiunse fama europea e l’industria modellò il paesaggio urbano e la società. Nell’Ottocento la città divenne un importante centro ferroviario e manifatturiero; già nel 1827 una delle prime ferrovie continentali per il trasporto del carbone collegava Saint-Étienne ad Andrézieux. Oggi gli edifici industriali ospitano nuove istituzioni culturali. L’antica manifattura d’armi accoglie la Cité du Design, che unisce abilità artigianale e creatività contemporanea. Intorno al municipio e a Place Jean-Jaurès si conserva il cuore civico, mentre le colline del Forez e del Pilat iniziano appena fuori dall’abitato.",
    "back": "Torna in Alvernia-Rodano-Alpi"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankrijk",
    "title": "Saint-Étienne – industrieel erfgoed en design in het hart van de Loire | Europe Explorer",
    "description": "Saint-Étienne groeide door mijnbouw en wapenproductie, maar staat tegenwoordig ook bekend als designstad. Place Jean-Jaurès, het stadhuis en voormalige fabrieken laten zien hoe het industriële verleden een nieuw cultureel leven heeft gekregen.",
    "kicker": "Een stad van industriële vernieuwing, design en groene heuvels",
    "lead": "Saint-Étienne groeide door mijnbouw en wapenproductie, maar staat tegenwoordig ook bekend als designstad. Place Jean-Jaurès, het stadhuis en voormalige fabrieken laten zien hoe het industriële verleden een nieuw cultureel leven heeft gekregen.",
    "support": "De kaart voert door het historische centrum, langs het stadhuis en Place Jean-Jaurès, naar voormalige industriegebieden en de Cité du Design.",
    "cta": "Ontdek op de kaart Saint-Étienne",
    "factLabel": "Wist je dat?",
    "fact": "Het stadhuis aan de Place de l’Hôtel de Ville is een herkenbaar burgerlijk oriëntatiepunt; het plein weerspiegelt de ontwikkeling van het centrum sinds de negentiende eeuw.",
    "storyTitle": "Van wapensmeden en mijnwerkers naar een designstad",
    "imageAlt": "Hôtel de Ville and Place de l’Hôtel de Ville",
    "story": "Saint-Étienne ontwikkelde zich dankzij steenkoolwinning, metaalbewerking en wapenproductie. De plaatselijke traditie van wapensmeden kreeg in heel Europa bekendheid en de industrie vormde zowel het stadsbeeld als het sociale leven. In de negentiende eeuw groeide de stad uit tot een belangrijk spoorweg- en productiecentrum; al in 1827 verbond een vroege continentale spoorlijn Saint-Étienne met Andrézieux voor het vervoer van steenkool. Voormalige fabrieksgebouwen hebben tegenwoordig een culturele bestemming. De oude wapenfabriek huisvest de Cité du Design, waar ambachtelijke kennis en hedendaagse vormgeving samenkomen. Rond het stadhuis en Place Jean-Jaurès blijft het bestuurlijke hart levendig, terwijl de groene heuvels van Forez en Pilat direct buiten de stad beginnen.",
    "back": "Terug naar Auvergne-Rhône-Alpes"
  }
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const style="\n@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');\n:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}\n@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}\n@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n"

export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const cityName='Saint-Étienne';const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'image':PHOTO.src,'containedInPlace':{'@type':'AdministrativeArea','name':t.region+', '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':t.region,'addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}]};const breadcrumb='<div class="crumb"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> › <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> › '+esc(cityName)+'</div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} ↗</a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="license">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story"><article><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section><section>${discovery}</section></main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${REGION_PATH}">${esc(t.back)}</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
