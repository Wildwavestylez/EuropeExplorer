import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/salzburger-freilichtmuseum-grossgmain'
const DESTINATION_ID = 'at-salzburger-freilichtmuseum-grossgmain'
const CENTER = { lat: '47.751500', lon: '12.946800', zoom: '16.5' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/salzburg'
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Salzburger_Freilichtmuseum_-_panoramio.jpg?width=1280',
  filePage: 'https://commons.wikimedia.org/wiki/File:Salzburger_Freilichtmuseum_-_panoramio.jpg',
  author: 'Immanuel Giel',
  license: 'CC BY 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
  width: 1194,
  height: 1188
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
const LANGS = {
cs: {
locale:'cs_AT',country:'Rakousko',title:'Salcburské muzeum v přírodě Großgmain – venkovská historie | Europe Explorer',
description:'Objevte Salzburger Freilichtmuseum v Großgmain: stovku historických staveb, tradiční řemesla, venkovský život šesti staletí a muzeální železnici pod Untersbergem.',
kicker:'Šest století salcburského venkova pod širým nebem',
lead:'Pod Untersbergem, nedaleko Salcburku, ožívá venkovská minulost celého regionu. Salzburger Freilichtmuseum v Großgmainu spojuje kolem stovky přenesených a znovu sestavených historických staveb, řemesla, zemědělství i krajinu do jednoho rozsáhlého muzea pod širým nebem.',
support:'Prohlédněte si areál muzea, jeho historické stavby a okolí Untersbergu v mapě Europe Exploreru.',
cta:'Najít muzeum na mapě',storyTitle:'Živá krajina starých domů, práce a venkovských tradic',
imageAlt:'Salzburger Freilichtmuseum v Großgmainu s historickými venkovskými stavbami',
factLabel:'Věděli jste?',fact:'Muzeum otevřelo v roce 1984 s 22 rekonstruovanými objekty; dnes představuje přibližně stovku historických staveb.',
story:"Myšlenka salcburského muzea pod širým nebem se objevila už roku 1924, konkrétní projekt však rozpracoval folklorista a badatel venkovské architektury Kurt Conrad až o několik desetiletí později. Od roku 1972 se cíleně shromažďovaly původní stavby a jejich vybavení, které měly zachovat obraz venkovského života v Salcbursku. V roce 1978 vzniklo muzeum a o rok později začala stavba areálu na úpatí Untersbergu. Při slavnostním otevření 29. září 1984 návštěvníci viděli 22 přenesených a znovu sestavených objektů. Dnes muzeum rozprostřené na 50 hektarech představuje přibližně sto staveb od selských domů a stodol po dílny, mlýny a technická zařízení. Jejich uspořádání připomíná pět historických oblastí Salcburska: Flachgau, Tennengau, Pongau, Pinzgau a Lungau. Procházku doplňují ukázky řemesel, výstavy a úzkokolejná muzejní železnice."
},
de: {
locale:'de_AT',country:'Österreich',title:'Salzburger Freilichtmuseum Großgmain – ländliche Geschichte erleben | Europe Explorer',
description:'Entdecken Sie das Salzburger Freilichtmuseum in Großgmain: rund 100 historische Bauten, traditionelles Handwerk, sechs Jahrhunderte Landleben und die Museumsbahn am Untersberg.',
kicker:'Sechs Jahrhunderte Salzburger Land unter freiem Himmel',
lead:'Am Fuß des Untersbergs, unweit der Stadt Salzburg, wird das ländliche Leben vergangener Zeiten anschaulich. Das Salzburger Freilichtmuseum in Großgmain vereint rund hundert versetzte und wiedererrichtete historische Gebäude, Handwerk, Landwirtschaft und Landschaft zu einem weitläufigen Museum im Freien.',
support:'Entdecken Sie das Museumsgelände, seine historischen Bauten und die Umgebung des Untersbergs auf der Europe-Explorer-Karte.',
cta:'Museum auf der Karte finden',storyTitle:'Eine lebendige Landschaft aus alten Häusern, Arbeit und Tradition',
imageAlt:'Salzburger Freilichtmuseum in Großgmain mit historischen ländlichen Gebäuden',
factLabel:'Schon gewusst?',fact:'Bei seiner Eröffnung 1984 zeigte das Museum 22 wiedererrichtete Originalbauten; heute sind es rund hundert historische Gebäude.',
story:"Die Idee eines Salzburger Freilichtmuseums wurde bereits 1924 vorgeschlagen. Konkret ausgearbeitet hat das Vorhaben der Volkskundler und Hausforscher Kurt Conrad einige Jahrzehnte später. Ab 1972 wurden gezielt originale Gebäude und ihre Ausstattung gesammelt, um das ländliche Leben im Salzburger Land zu bewahren. 1978 wurde das Museum gegründet, ein Jahr später begann der Aufbau am Fuß des Untersbergs. Bei der Eröffnung am 29. September 1984 waren 22 abgetragene und wiedererrichtete Bauten zu sehen. Heute umfasst das Gelände 50 Hektar und präsentiert rund hundert historische Gebäude: Bauernhäuser, Wirtschaftsgebäude, Werkstätten, Mühlen und technische Anlagen. Ihre Anordnung folgt den fünf traditionellen Gauen des Landes – Flachgau, Tennengau, Pongau, Pinzgau und Lungau – und zeigt unterschiedliche Bauweisen und Lebenswelten. Handwerksvorführungen, Ausstellungen und die schmalspurige Museumsbahn machen den Besuch zu einer Entdeckungsreise durch mehrere Jahrhunderte."
},
en: {
locale:'en_AT',country:'Austria',title:'Salzburg Open-Air Museum Großgmain – rural heritage | Europe Explorer',
description:'Explore the Salzburg Open-Air Museum in Großgmain: around 100 historic buildings, traditional crafts, six centuries of rural life and a heritage railway below Untersberg.',
kicker:'Six centuries of Salzburg countryside in the open air',
lead:'Below the Untersberg and just beyond Salzburg, rural history takes shape across a broad museum landscape. The Salzburg Open-Air Museum at Großgmain brings together around one hundred original historic buildings, traditional crafts, farming, and the countryside in an immersive outdoor collection.',
support:'Explore the museum grounds, historic buildings and the Untersberg surroundings on the Europe Explorer map.',
cta:'Find the museum on the map',storyTitle:'A living landscape of old houses, work and rural traditions',
imageAlt:'Salzburg Open-Air Museum at Großgmain with historic rural buildings',
factLabel:'Did you know?',fact:'The museum opened in 1984 with 22 reconstructed buildings; its collection now includes around one hundred historic structures.',
story:"The idea of an open-air museum for Salzburg was proposed as early as 1924, but the project took shape decades later under folklorist and rural-building researcher Kurt Conrad. From 1972, original buildings and their furnishings were systematically collected to preserve the region’s rural heritage. The museum was founded in 1978, and construction began the following year on land below the Untersberg. When it opened on 29 September 1984, visitors could explore 22 dismantled and reconstructed buildings. Today the 50-hectare site presents around one hundred historic structures, from farmhouses and barns to workshops, mills and early technical facilities. Their arrangement evokes Salzburg’s five traditional districts—Flachgau, Tennengau, Pongau, Pinzgau and Lungau—and shows how building styles and daily life varied across the province. Craft demonstrations, exhibitions and a narrow-gauge heritage railway add movement and hands-on discovery to this walk through several centuries of rural life."
},
es: {
locale:'es_AT',country:'Austria',title:'Museo al Aire Libre de Salzburgo en Großgmain – historia rural | Europe Explorer',
description:'Descubre el Museo al Aire Libre de Salzburgo en Großgmain: unos 100 edificios históricos, artesanía tradicional, seis siglos de vida rural y un tren histórico al pie del Untersberg.',
kicker:'Seis siglos de vida rural salzburguesa al aire libre',
lead:'Al pie del Untersberg y cerca de Salzburgo, el pasado rural cobra vida en un amplio paisaje museístico. El Museo al Aire Libre de Salzburgo, en Großgmain, reúne cerca de cien edificios históricos reconstruidos, oficios tradicionales, agricultura y entorno natural.',
support:'Explora el recinto del museo, sus edificios históricos y el entorno del Untersberg en el mapa de Europe Explorer.',
cta:'Ver el museo en el mapa',storyTitle:'Un paisaje vivo de casas antiguas, trabajo y tradiciones rurales',
imageAlt:'Museo al Aire Libre de Salzburgo en Großgmain con edificios rurales históricos',
factLabel:'¿Sabías que…?',fact:'El museo abrió en 1984 con 22 edificios reconstruidos; hoy reúne alrededor de cien construcciones históricas.',
story:"La idea de crear un museo al aire libre en Salzburgo se propuso ya en 1924, aunque el proyecto tomó forma décadas después gracias al folklorista e investigador de arquitectura rural Kurt Conrad. Desde 1972 se recopilaron de manera sistemática edificios originales y sus interiores para conservar el patrimonio campesino de la región. El museo se fundó en 1978 y la construcción comenzó al año siguiente, en las laderas del Untersberg. Cuando abrió el 29 de septiembre de 1984, mostraba 22 edificios desmontados y reconstruidos. Hoy, sus 50 hectáreas albergan cerca de cien construcciones históricas: casas de labranza, graneros, talleres, molinos e instalaciones técnicas. La distribución recuerda las cinco comarcas tradicionales de Salzburgo —Flachgau, Tennengau, Pongau, Pinzgau y Lungau— y permite comparar sus formas de construir y vivir. Las demostraciones artesanales, las exposiciones y un pequeño ferrocarril histórico convierten el recorrido en un viaje por varios siglos de cultura rural."
},
fr: {
locale:'fr_AT',country:'Autriche',title:'Musée en plein air de Salzbourg à Großgmain – patrimoine rural | Europe Explorer',
description:'Découvrez le musée en plein air de Salzbourg à Großgmain : une centaine de bâtiments historiques, des métiers traditionnels, six siècles de vie rurale et un train patrimonial au pied de l’Untersberg.',
kicker:'Six siècles de campagne salzbourgeoise en plein air',
lead:'Au pied de l’Untersberg, tout près de Salzbourg, la vie rurale d’autrefois prend forme dans un vaste paysage muséal. Le musée en plein air de Salzbourg à Großgmain rassemble près de cent bâtiments historiques remontés, des métiers traditionnels, l’agriculture et leur environnement.',
support:'Explorez le domaine du musée, ses bâtiments historiques et les environs de l’Untersberg sur la carte Europe Explorer.',
cta:'Voir le musée sur la carte',storyTitle:'Un paysage vivant de maisons anciennes, de métiers et de traditions rurales',
imageAlt:'Musée en plein air de Salzbourg à Großgmain et ses bâtiments ruraux historiques',
factLabel:'Le saviez-vous ?',fact:'À son ouverture en 1984, le musée présentait 22 bâtiments remontés ; il en compte aujourd’hui environ cent.',
story:"L’idée d’un musée en plein air à Salzbourg fut proposée dès 1924, mais le projet prit forme plusieurs décennies plus tard grâce au folkloriste et spécialiste de l’habitat rural Kurt Conrad. À partir de 1972, des bâtiments authentiques et leur mobilier furent collectés méthodiquement afin de préserver le patrimoine rural de la région. Le musée fut fondé en 1978 et les premiers travaux commencèrent l’année suivante au pied de l’Untersberg. Lors de son ouverture, le 29 septembre 1984, il présentait 22 constructions démontées puis remontées sur place. Aujourd’hui, ses 50 hectares accueillent près de cent bâtiments historiques, des fermes et granges aux ateliers, moulins et installations techniques. Leur disposition évoque les cinq régions traditionnelles du Salzbourg — Flachgau, Tennengau, Pongau, Pinzgau et Lungau — et révèle la diversité des modes de vie et de construction. Démonstrations artisanales, expositions et train historique à voie étroite invitent à parcourir plusieurs siècles de culture rurale."
},
it: {
locale:'it_AT',country:'Austria',title:'Museo all’aperto di Salisburgo a Großgmain – storia rurale | Europe Explorer',
description:'Scopri il Museo all’aperto di Salisburgo a Großgmain: circa 100 edifici storici, mestieri tradizionali, sei secoli di vita rurale e una ferrovia storica ai piedi dell’Untersberg.',
kicker:'Sei secoli di campagna salisburghese all’aperto',
lead:'Ai piedi dell’Untersberg e poco fuori Salisburgo, il passato rurale prende forma in un ampio paesaggio museale. Il Museo all’aperto di Salisburgo a Großgmain riunisce circa cento edifici storici ricostruiti, artigianato tradizionale, agricoltura e ambiente naturale.',
support:'Esplora il museo, i suoi edifici storici e i dintorni dell’Untersberg sulla mappa di Europe Explorer.',
cta:'Trova il museo sulla mappa',storyTitle:'Un paesaggio vivo di case antiche, lavoro e tradizioni rurali',
imageAlt:'Museo all’aperto di Salisburgo a Großgmain con edifici rurali storici',
factLabel:'Lo sapevi?',fact:'Il museo aprì nel 1984 con 22 edifici ricostruiti; oggi la raccolta comprende circa cento strutture storiche.',
story:"L’idea di un museo all’aperto a Salisburgo fu proposta già nel 1924, ma il progetto prese forma alcuni decenni dopo grazie al folklorista e studioso dell’architettura rurale Kurt Conrad. Dal 1972 furono raccolti sistematicamente edifici originali e arredi per conservare il patrimonio contadino della regione. Il museo venne fondato nel 1978 e i lavori iniziarono l’anno seguente ai piedi dell’Untersberg. All’inaugurazione del 29 settembre 1984 erano esposti 22 edifici smontati e ricostruiti. Oggi i 50 ettari ospitano circa cento strutture storiche, dalle case coloniche e stalle a laboratori, mulini e impianti tecnici. La disposizione richiama i cinque tradizionali distretti salisburghesi — Flachgau, Tennengau, Pongau, Pinzgau e Lungau — e mostra la varietà delle abitazioni e della vita quotidiana. Dimostrazioni artigianali, mostre e una ferrovia storica a scartamento ridotto rendono la visita un viaggio attraverso secoli di cultura rurale."
},
nl: {
locale:'nl_AT',country:'Oostenrijk',title:'Salzburg Openluchtmuseum Großgmain – landelijk erfgoed | Europe Explorer',
description:'Ontdek het Salzburgse openluchtmuseum in Großgmain: ongeveer 100 historische gebouwen, traditionele ambachten, zes eeuwen plattelandsleven en een historische spoorlijn aan de voet van de Untersberg.',
kicker:'Zes eeuwen Salzburger plattelandsleven in de openlucht',
lead:'Aan de voet van de Untersberg, vlak bij Salzburg, komt het landelijke verleden tot leven in een uitgestrekt museumlandschap. Het Salzburgse openluchtmuseum in Großgmain brengt ongeveer honderd historische gebouwen, traditionele ambachten, landbouw en het landschap samen.',
support:'Verken het museumterrein, de historische gebouwen en de omgeving van de Untersberg op de kaart van Europe Explorer.',
cta:'Vind het museum op de kaart',storyTitle:'Een levend landschap van oude huizen, werk en plattelandstradities',
imageAlt:'Salzburgs openluchtmuseum in Großgmain met historische landelijke gebouwen',
factLabel:'Wist je dat?',fact:'Het museum opende in 1984 met 22 herbouwde gebouwen; tegenwoordig zijn er ongeveer honderd historische bouwwerken te zien.',
story:"Het idee voor een openluchtmuseum in Salzburg werd al in 1924 voorgesteld, maar het project kreeg pas tientallen jaren later vorm dankzij folklorist en onderzoeker van landelijke architectuur Kurt Conrad. Vanaf 1972 werden originele gebouwen en hun inrichting gericht verzameld om het boeren-erfgoed van de regio te bewaren. Het museum werd in 1978 opgericht en de opbouw begon een jaar later aan de voet van de Untersberg. Bij de opening op 29 september 1984 waren 22 afgebroken en opnieuw opgebouwde gebouwen te zien. Vandaag omvat het terrein 50 hectare en toont het ongeveer honderd historische bouwwerken, van boerderijen en schuren tot werkplaatsen, molens en technische installaties. De indeling verwijst naar de vijf traditionele gebieden van Salzburg: Flachgau, Tennengau, Pongau, Pinzgau en Lungau. Ambachtsdemonstraties, tentoonstellingen en een historische smalspoorbaan maken het bezoek tot een ontdekkingstocht door eeuwen plattelandsleven."
}
}
function mapUrl(lang) {
  return '/' + '?' + new URLSearchParams({ view:'map', country:'AT', lat:CENTER.lat, lon:CENTER.lon, zoom:CENTER.zoom, lang }).toString()
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status:404, headers:{'content-type':'text/plain; charset=utf-8'} })
  const t = LANGS[lang], canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+escapeHtml(t.country)+'</a><span aria-hidden="true">›</span><a href="/'+lang+REGION_PATH+'">'+escapeHtml(lang==='cs'?'Salcbursko':lang==='de'?'Salzburg':lang==='en'?'Salzburg':lang==='es'?'Salzburgo':lang==='fr'?'Salzbourg':lang==='it'?'Salisburgo':'Salzburg')+'</a><span aria-hidden="true">›</span><span aria-current="page">Salzburger Freilichtmuseum</span></nav>'
  const jsonLd = [
    { '@context':'https://schema.org', '@type':'Museum', name:'Salzburger Freilichtmuseum', description:t.description, url:canonical, image:PHOTO.src, geo:{'@type':'GeoCoordinates',latitude:47.7515,longitude:12.9468}, address:{'@type':'PostalAddress',streetAddress:'Hasenweg 1',postalCode:'5084',addressLocality:'Großgmain',addressRegion:'Salzburg',addressCountry:'AT'} },
    { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:lang==='cs'?'Salcbursko':lang==='de'?'Salzburg':lang==='en'?'Salzburg':lang==='es'?'Salzburgo':lang==='fr'?'Salzbourg':lang==='it'?'Salisburgo':'Salzburg',item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Salzburger Freilichtmuseum',item:canonical}] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = `<!doctype html><html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.related{padding:38px clamp(22px,5.5vw,90px);border-top:1px solid #263647}.related h2{font:700 clamp(22px,3vw,32px) Manrope,sans-serif;color:#f4f1e9;margin:8px 0}.related p{color:#aab8c2;line-height:1.7;max-width:760px}.related-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px;margin:22px 0}.related-item{min-width:0}.related-card{display:flex;align-items:stretch;justify-content:space-between;gap:12px;min-height:116px;padding:13px;border:1px solid #34495b;border-radius:8px;background:#142437;color:#eef2f4;text-decoration:none;transition:border-color .15s,transform .15s}.related-card:hover{border-color:#e5a45f;transform:translateY(-2px)}.related-card:focus-visible{outline:2px solid #f2a65a;outline-offset:3px}.related-copy{display:flex;min-width:0;flex:1;flex-direction:column;justify-content:center;gap:7px}.related-copy strong{font:650 15px Manrope,sans-serif;overflow-wrap:anywhere}.related-type,.related-distance{font-size:12px;color:#aab8c2}.related-distance{color:#e5a45f;font-family:'DM Mono',monospace}.related-media{flex:0 0 34%;max-width:180px;min-width:100px;display:flex;align-items:center}.related-media img{display:block;width:100%;height:100px;object-fit:cover;border-radius:5px}.related-credit{display:block;padding:5px 3px 0;color:#8798a5;font-size:10px;line-height:1.5}.related-credit a{color:#d5ae80;text-decoration:none}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:620px){.related-grid{grid-template-columns:1fr}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Salzburger Freilichtmuseum – Großgmain</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${escapeHtml(t.country)} · ${escapeHtml(lang==='cs'?'Salcbursko':lang==='de'?'Salzburg':lang==='en'?'Salzburg':lang==='es'?'Salzburgo':lang==='fr'?'Salzbourg':lang==='it'?'Salisburgo':'Salzburg')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'} })
}
