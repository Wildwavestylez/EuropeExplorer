import relations from '../../../data/geography/relations/de-hohr-grenzhausen.json' assert { type: 'json' }
const SITE='https://europe-explorer.org', SLUG='/places/germany/hohr-grenzhausen', CENTER={lat:'50.4350',lon:'7.6711',zoom:'16'}, SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/HoehrGrenzhausenGrenzhausenKeramikmuseum2.jpg/960px-Schloss_Höhr-Grenzhausen_010.jpg',filePage:'https://commons.wikimedia.org/wiki/File:HoehrGrenzhausenGrenzhausenKeramikmuseum2.jpg',author:'LigaDue',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
const COUNTRY={cs:'Německo',de:'Deutschland',en:'Germany',es:'Alemania',fr:'Allemagne',it:'Germania',nl:'Duitsland'}, REGION={cs:'Porýní-Falc',de:'Rheinland-Pfalz',en:'Rhineland-Palatinate',es:'Renania-Palatinado',fr:'Rhénanie-Palatinat',it:'Renania-Palatinato',nl:'Rijnland-Palts'}
const LANGS={
  "cs": {
    "locale": "cs_CZ",
    "title": "Höhr-Grenzhausen – město keramiky a Kannenbäckerlandu | Europe Explorer",
    "description": "Objevte Höhr-Grenzhausen, keramické srdce Westerwaldu, salzglazované kameninové řemeslo, Keramikmuseum Westerwald a kreativní město UNESCO.",
    "kicker": "Keramické město, kde se staleté hrnčířské řemeslo potkává s moderním designem",
    "lead": "Höhr-Grenzhausen je srdcem Kannenbäckerlandu: městem šedé kameniny, živých dílen a keramické tvorby, která se od tradičních džbánů posunula až k současnému umění a technologiím.",
    "support": "Prozkoumejte keramické muzeum, historické čtvrti a zajímavá místa Westerwaldu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Höhr-Grenzhausen na mapě",
    "storyTitle": "Od westerwaldské hlíny k městu kreativity",
    "story": "Höhr-Grenzhausen leží v Kannenbäckerlandu, krajině jihozápadního Westerwaldu, jejíž jméno odkazuje na hrnčíře vyrábějící džbány a nádoby. Bohatá ložiska kvalitního jílu přivedla do regionu řemeslníky už před staletími; kolem roku 1600 se zde prosadila výroba solí glazované kameniny, typické šedomodrým povrchem a výraznými kobaltovými dekory. Zboží z westerwaldských dílen putovalo daleko za hranice Německa a keramika zůstala součástí identity města dodnes. Keramikmuseum Westerwald, založené roku 1976, propojuje historické nádoby, současné umění i nové technické využití materiálu. V ulicích a na keramických stezkách se tvorba objevuje jako součást veřejného prostoru; dílny, školy a výzkum udržují řemeslo v pohybu. Roku 2025 se Höhr-Grenzhausen stalo UNESCO Creative City v oblasti řemesel a lidového umění. Město tak není jen muzeem minulosti, ale místem, kde se hlína stále mění v nové nápady.",
    "factLabel": "Věděli jste?",
    "fact": "Höhr-Grenzhausen vstoupilo v roce 2025 do sítě UNESCO Creative Cities jako město řemesel.",
    "imageAlt": "Keramikmuseum Westerwald v Höhr-Grenzhausen",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "title": "Höhr-Grenzhausen – Keramikstadt im Kannenbäckerland | Europe Explorer",
    "description": "Entdecken Sie Höhr-Grenzhausen, das Keramikzentrum des Westerwalds mit salzglasiertem Steinzeug, Keramikmuseum und UNESCO-Auszeichnung.",
    "kicker": "Eine Keramikstadt, in der jahrhundertealtes Handwerk auf zeitgenössisches Design trifft",
    "lead": "Höhr-Grenzhausen ist das Herz des Kannenbäckerlandes: eine Stadt des graublauen Steinzeugs, lebendiger Werkstätten und keramischer Ideen von traditionellen Krügen bis zu Kunst und moderner Technik.",
    "support": "Entdecken Sie Keramikmuseum, Stadtteile und sehenswerte Orte im Westerwald auf der Europe-Explorer-Karte.",
    "cta": "Höhr-Grenzhausen auf der Karte entdecken",
    "storyTitle": "Vom Westerwälder Ton zur Stadt der Kreativität",
    "story": "Höhr-Grenzhausen liegt im Kannenbäckerland, einer Kulturlandschaft im südwestlichen Westerwald, deren Name an die Töpfer erinnert, die hier Krüge und Gefäße herstellten. Die reichen Vorkommen hochwertigen Tons zogen schon vor Jahrhunderten Handwerker an; um 1600 prägte salzglasiertes Steinzeug die Region, erkennbar an graublauen Oberflächen und kobaltblauen Verzierungen. Die Gefäße aus Westerwälder Werkstätten gelangten weit über Deutschland hinaus, und Keramik gehört bis heute zur Identität der Stadt. Das 1976 gegründete Keramikmuseum Westerwald verbindet historische Gefäße, zeitgenössische Kunst und neue technische Anwendungen des Materials. Auf Rundwegen und im Stadtbild begegnet Keramik den Besuchern auch im öffentlichen Raum; Werkstätten, Ausbildung und Forschung halten das Handwerk lebendig. 2025 wurde Höhr-Grenzhausen als Creative City of Crafts and Folk Art in das UNESCO-Netzwerk aufgenommen. Die Stadt ist damit nicht nur ein Museum der Vergangenheit, sondern ein Ort, an dem Ton immer wieder neue Ideen annimmt.",
    "factLabel": "Schon gewusst?",
    "fact": "2025 wurde Höhr-Grenzhausen UNESCO Creative City im Bereich Handwerk und Volkskunst.",
    "imageAlt": "Das Keramikmuseum Westerwald in Höhr-Grenzhausen",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_US",
    "title": "Höhr-Grenzhausen – the ceramic town of Kannenbäckerland | Europe Explorer",
    "description": "Discover Höhr-Grenzhausen, Westerwald’s ceramic heart, known for salt-glazed stoneware, its ceramics museum and UNESCO creative-city status.",
    "kicker": "A ceramic town where centuries of pottery meet contemporary design",
    "lead": "Höhr-Grenzhausen is the heart of Kannenbäckerland: a town of blue-grey stoneware, working studios and ceramic creativity that stretches from traditional jugs to modern art and technology.",
    "support": "Explore the ceramics museum, historic districts and places across the Westerwald on the Europe Explorer map.",
    "cta": "Explore Höhr-Grenzhausen on the map",
    "storyTitle": "From Westerwald clay to a creative city",
    "story": "Höhr-Grenzhausen lies in Kannenbäckerland, a cultural landscape in the southwestern Westerwald whose name recalls the potters who made jugs and vessels here. Rich deposits of high-quality clay attracted craftspeople centuries ago; around 1600, salt-glazed stoneware became the region’s signature, recognised by its grey-blue surface and cobalt decoration. Westerwald pottery travelled far beyond Germany, and ceramics remain central to the town’s identity. Founded in 1976, the Keramikmuseum Westerwald brings historic vessels together with contemporary art and new technical uses of the material. Ceramic works also appear in the streets and along local art trails, turning craft into part of the public landscape. Workshops, training and research keep the tradition evolving rather than frozen in time. In 2025, Höhr-Grenzhausen joined the UNESCO Creative Cities Network as a City of Crafts and Folk Art. The town is therefore more than a museum of its past: it is a place where clay continues to inspire fresh ideas, makers and visitors alike.",
    "factLabel": "Did you know?",
    "fact": "In 2025 Höhr-Grenzhausen joined UNESCO’s Creative Cities Network for crafts and folk art.",
    "imageAlt": "The Westerwald ceramics museum in Höhr-Grenzhausen",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "title": "Höhr-Grenzhausen – la ciudad de la cerámica del Kannenbäckerland | Europe Explorer",
    "description": "Descubre Höhr-Grenzhausen, corazón cerámico del Westerwald, famoso por su gres vidriado con sal, su museo y su reconocimiento UNESCO.",
    "kicker": "Una ciudad ceramista donde el oficio centenario se encuentra con el diseño actual",
    "lead": "Höhr-Grenzhausen es el corazón del Kannenbäckerland: una ciudad de gres gris azulado, talleres activos y creatividad cerámica que va de las jarras tradicionales al arte y la tecnología modernos.",
    "support": "Explora el museo de cerámica, los barrios y los lugares del Westerwald en el mapa de Europe Explorer.",
    "cta": "Explorar Höhr-Grenzhausen en el mapa",
    "storyTitle": "Del barro del Westerwald a una ciudad creativa",
    "story": "Höhr-Grenzhausen se encuentra en el Kannenbäckerland, un paisaje cultural del suroeste del Westerwald cuyo nombre recuerda a los alfareros que fabricaban jarras y recipientes. Los ricos yacimientos de arcilla de calidad atrajeron a artesanos hace siglos; hacia 1600, el gres vidriado con sal se convirtió en la especialidad regional, reconocible por su tono gris azulado y sus adornos de cobalto. Las piezas de los talleres del Westerwald viajaron mucho más allá de Alemania, y la cerámica sigue siendo parte esencial de la identidad local. El Keramikmuseum Westerwald, fundado en 1976, reúne recipientes históricos, arte contemporáneo y nuevos usos técnicos del material. La cerámica también aparece en las calles y rutas artísticas, integrando el oficio en el espacio público. Talleres, formación e investigación mantienen viva la tradición. En 2025, Höhr-Grenzhausen ingresó en la Red de Ciudades Creativas de la UNESCO como ciudad de artesanía y arte popular. No es solo un museo del pasado: aquí la arcilla sigue convirtiéndose en nuevas ideas.",
    "factLabel": "¿Sabías que…?",
    "fact": "En 2025 Höhr-Grenzhausen ingresó en la red UNESCO de ciudades creativas por su artesanía.",
    "imageAlt": "El museo de cerámica Westerwald en Höhr-Grenzhausen",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Höhr-Grenzhausen – la ville de la céramique du Kannenbäckerland | Europe Explorer",
    "description": "Découvrez Höhr-Grenzhausen, cœur céramique du Westerwald, réputé pour son grès à glaçure au sel, son musée et sa distinction UNESCO.",
    "kicker": "Une ville de céramique où l’artisanat séculaire rencontre le design contemporain",
    "lead": "Höhr-Grenzhausen est le cœur du Kannenbäckerland : une ville de grès gris-bleu, d’ateliers vivants et de création céramique, des cruches traditionnelles aux arts et technologies actuels.",
    "support": "Explorez le musée de la céramique, les quartiers et les sites du Westerwald sur la carte Europe Explorer.",
    "cta": "Explorer Höhr-Grenzhausen sur la carte",
    "storyTitle": "De l’argile du Westerwald à une ville créative",
    "story": "Höhr-Grenzhausen se trouve dans le Kannenbäckerland, un paysage culturel du sud-ouest du Westerwald dont le nom évoque les potiers qui fabriquaient cruches et récipients. Les riches gisements d’argile de qualité attirèrent les artisans il y a des siècles ; vers 1600, le grès à glaçure au sel devint la spécialité régionale, reconnaissable à sa teinte gris-bleu et ses décors au cobalt. Les pièces des ateliers du Westerwald circulèrent bien au-delà de l’Allemagne, et la céramique reste au cœur de l’identité locale. Fondé en 1976, le Keramikmuseum Westerwald associe récipients historiques, art contemporain et nouvelles applications techniques du matériau. La céramique s’expose aussi dans les rues et sur les parcours artistiques, faisant du savoir-faire un élément du paysage public. Ateliers, formation et recherche entretiennent cette tradition vivante. En 2025, Höhr-Grenzhausen a rejoint le Réseau des villes créatives de l’UNESCO dans la catégorie artisanat et arts populaires. La ville n’est donc pas seulement un musée du passé : l’argile y inspire toujours de nouvelles idées.",
    "factLabel": "Le saviez-vous ?",
    "fact": "En 2025, Höhr-Grenzhausen a rejoint le réseau UNESCO des villes créatives pour l’artisanat.",
    "imageAlt": "Le musée de la céramique du Westerwald à Höhr-Grenzhausen",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "title": "Höhr-Grenzhausen – la città della ceramica nel Kannenbäckerland | Europe Explorer",
    "description": "Scopri Höhr-Grenzhausen, cuore ceramico del Westerwald, celebre per il gres salato, il museo della ceramica e il riconoscimento UNESCO.",
    "kicker": "Una città della ceramica dove l’artigianato secolare incontra il design contemporaneo",
    "lead": "Höhr-Grenzhausen è il cuore del Kannenbäckerland: una città di gres grigio-blu, laboratori attivi e creatività ceramica, dalle brocche tradizionali all’arte e alla tecnologia moderne.",
    "support": "Esplora il museo della ceramica, i quartieri e i luoghi del Westerwald sulla mappa Europe Explorer.",
    "cta": "Esplora Höhr-Grenzhausen sulla mappa",
    "storyTitle": "Dall’argilla del Westerwald a una città creativa",
    "story": "Höhr-Grenzhausen si trova nel Kannenbäckerland, un paesaggio culturale del Westerwald sud-occidentale il cui nome richiama i ceramisti che qui producevano brocche e recipienti. I ricchi giacimenti di argilla di qualità attirarono artigiani già secoli fa; intorno al 1600 il gres smaltato con sale divenne la specialità della regione, riconoscibile per la superficie grigio-blu e le decorazioni al cobalto. Le ceramiche del Westerwald viaggiarono ben oltre la Germania e restano tuttora parte dell’identità cittadina. Il Keramikmuseum Westerwald, fondato nel 1976, unisce recipienti storici, arte contemporanea e nuove applicazioni tecniche del materiale. La ceramica appare anche nelle strade e nei percorsi artistici, portando il mestiere nello spazio pubblico. Laboratori, formazione e ricerca mantengono viva la tradizione. Nel 2025 Höhr-Grenzhausen è entrata nella rete UNESCO delle Città Creative per l’artigianato e l’arte popolare. Non è soltanto un museo del passato: qui l’argilla continua a dare forma a nuove idee.",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 2025 Höhr-Grenzhausen è entrata nella rete UNESCO per artigianato e arte popolare.",
    "imageAlt": "Il museo della ceramica Westerwald a Höhr-Grenzhausen",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Höhr-Grenzhausen – de keramiekstad van het Kannenbäckerland | Europe Explorer",
    "description": "Ontdek Höhr-Grenzhausen, het keramische hart van de Westerwald, bekend om zoutgeglazuurd steengoed, het museum en UNESCO-erkenning.",
    "kicker": "Een keramiekstad waar eeuwenoud ambacht en hedendaags ontwerp samenkomen",
    "lead": "Höhr-Grenzhausen is het hart van het Kannenbäckerland: een stad van blauwgrijs steengoed, actieve ateliers en keramische creativiteit, van traditionele kruiken tot moderne kunst en techniek.",
    "support": "Verken het keramiekmuseum, de stadsdelen en plekken in de Westerwald op de Europe Explorer-kaart.",
    "cta": "Ontdek Höhr-Grenzhausen op de kaart",
    "storyTitle": "Van Westerwald-klei naar een creatieve stad",
    "story": "Höhr-Grenzhausen ligt in het Kannenbäckerland, een cultuurlandschap in de zuidwestelijke Westerwald waarvan de naam verwijst naar pottenbakkers die hier kruiken en vaatwerk maakten. De rijke afzettingen van hoogwaardige klei trokken eeuwen geleden al ambachtslieden aan; rond 1600 werd zoutgeglazuurd steengoed het kenmerk van de streek, herkenbaar aan de grijsblauwe kleur en kobaltblauwe versieringen. Westerwald-keramiek vond zijn weg tot ver buiten Duitsland en blijft deel van de identiteit van de stad. Het Keramikmuseum Westerwald, opgericht in 1976, brengt historische potten, hedendaagse kunst en nieuwe technische toepassingen samen. Keramiek is ook zichtbaar in straten en kunstwandelingen en maakt zo deel uit van de openbare ruimte. Werkplaatsen, opleiding en onderzoek houden het ambacht in beweging. In 2025 trad Höhr-Grenzhausen toe tot het UNESCO-netwerk van Creative Cities als stad van ambacht en volkskunst. Het is dus niet alleen een museum van vroeger: klei blijft hier nieuwe ideeën vormen.",
    "factLabel": "Wist je dat?",
    "fact": "In 2025 werd Höhr-Grenzhausen UNESCO Creative City voor ambacht en volkskunst.",
    "imageAlt": "Het Westerwald-keramiekmuseum in Höhr-Grenzhausen",
    "back": "Terug naar Duitsland"
  }
}
function esc(v=''){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
const RELATED={cs:'Pokračujte v objevování Evropy',de:'Europa weiter entdecken',en:'Discover more of Europe',es:'Continúa descubriendo Europa',fr:'Continuez à découvrir l’Europe',it:'Continua a scoprire l’Europa',nl:'Ontdek verder in Europa'}
function relatedSection(lang){const items=relations.locales[lang]||[];return '<section class="related" aria-labelledby="related-title"><h2 id="related-title">'+esc(RELATED[lang])+'</h2><p class="related-intro">'+esc(({cs:'Osm nejbližších dalších destinací podle vzdušné vzdálenosti.',de:'Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung.',en:'The eight nearest other destinations by straight-line distance.',es:'Los ocho destinos más cercanos en línea recta.',fr:'Les huit autres destinations les plus proches à vol d’oiseau.',it:'Le otto altre destinazioni più vicine in linea d’aria.',nl:'De acht dichtstbijzijnde andere bestemmingen hemelsbreed.'})[lang])+'</p><div class="related-grid">'+items.map(item=>'<a class="related-card" href="'+esc(item.route)+'"><span><strong>'+esc(item.name)+'</strong><small>'+esc(item.distance_km)+' km · '+esc(item.country_code)+'</small></span><span aria-hidden="true">↗</span></a>').join('')+'</div></section>'}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'DE',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase();if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(c=>'<link rel="alternate" hreflang="'+c+'" href="'+SITE+'/'+c+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(c=>'<a href="/'+c+SLUG+'" hreflang="'+c+'" lang="'+c+'"'+(c===lang?' aria-current="page" class="active"':'')+'>'+c.toUpperCase()+'</a>').join('')
 const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Höhr-Grenzhausen',description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:50.4350,longitude:7.6711}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/germany'},{'@type':'ListItem',position:2,name:REGION[lang],item:SITE+'/'+lang+'/places/germany/rheinland-pfalz'},{'@type':'ListItem',position:3,name:'Höhr-Grenzhausen',item:canonical}]}]
 const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script>
<style>@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b}*{box-sizing:border-box}body{margin:0;min-width:320px}.shell{max-width:1800px;margin:auto;background:#101c2b;min-height:100vh}.topbar{padding:12px clamp(22px,5.5vw,90px);min-height:76px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px}.languages{display:flex;gap:3px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace}.languages a.active,.languages a:hover{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit}.hero-grid{display:grid;grid-template-columns:1.05fr .95fr;gap:clamp(34px,5vw,76px);align-items:center}.kicker{color:#9aabb7;font:10px 'DM Mono',monospace;text-transform:uppercase;letter-spacing:1.2px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:18px 0}.lead{font-size:clamp(17px,1.8vw,20px);line-height:1.7}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin-top:18px}.cta{display:inline-flex;align-items:center;justify-content:center;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.photo-wrap{margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;background:#142437}.photo-credit{margin-top:10px;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080}.story{max-width:1180px;margin:auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9}.story p{font-size:15px;line-height:1.9;color:#b9c6cf}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.related{max-width:1180px;margin:auto;padding:0 28px 65px}.related h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9}.related-intro{color:#b9c6cf;font-size:14px}.related-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.related-card{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:17px 19px;background:#172b3e;border:1px solid #293b4c;color:#f4f1e9;text-decoration:none}.related-card strong{display:block;font:600 15px Manrope,sans-serif}.related-card small{display:block;margin-top:7px;color:#91a2ae;font:11px 'DM Mono',monospace}.related-card:hover{border-color:#f2a65a}@media(max-width:600px){.related-grid{grid-template-columns:1fr}}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;color:#81919d;font:10px 'DM Mono',monospace}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{flex-direction:column}}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/germany">${esc(COUNTRY[lang])}</a><span>›</span><a href="/${lang}/places/germany/rheinland-pfalz">${esc(REGION[lang])}</a><span>›</span><span aria-current="page">Höhr-Grenzhausen</span></nav><div class="hero-grid"><div><p class="kicker">${esc(t.kicker)}</p><h1>Höhr-Grenzhausen</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} ↗</a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4241" height="2832" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${relatedSection(lang)}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/germany">${esc(t.back)} ↗</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
