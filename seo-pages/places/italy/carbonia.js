import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'
const SITE='https://europe-explorer.org',SLUG='/places/italy/carbonia',ID='it-carbonia',CENTER={lat:'39.1657',lon:'8.5259',zoom:'16'},LOCALES=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Carbonia%2C_Piazza_Roma.jpg?width=1200',filePage:'https://commons.wikimedia.org/wiki/File:Carbonia,_Piazza_Roma.jpg',author:'Alex10',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
const COUNTRY={cs:'Itálie',de:'Italien',en:'Italy',es:'Italia',fr:'Italie',it:'Italia',nl:'Italië'}
function escapeHtml(v=''){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c])}
const T={
  "cs": {
    "locale": "cs_IT",
    "name": "Carbonia",
    "title": "Carbonia – modernistické město Sulcis a dědictví uhelných dolů | Europe Explorer",
    "description": "Poznejte Carbonii na jihu Sardinie: plánované město z roku 1938, architekturu Piazza Roma a Muzeum uhlí v bývalém dole Serbariu.",
    "kicker": "CARBONIA · MĚSTO ZROZENÉ Z UHLÍ",
    "lead": "Carbonia je neobvyklé sardinské město, které vyrostlo během necelého roku kolem uhelných dolů Sulcis. Jeho pravidelné ulice, monumentální Piazza Roma a industriální dědictví vyprávějí příběh moderního města založeného v roce 1938.",
    "support": "Na mapě objevíte Piazza Roma, občanskou věž, kostel San Ponziano, modernistické městské centrum i bývalý důl Serbariu s Muzeem uhlí.",
    "cta": "Prozkoumat Carbonii na mapě",
    "storyTitle": "Město dvacátého století postavené pro hornickou krajinu",
    "story": "Carbonia patří mezi nejvýraznější plánovaná města Sardinie. Vznikla v Sulcis na konci třicátých let jako nové centrum uhelného průmyslu a 18. prosince 1938 byla slavnostně otevřena. Její urbanistický plán připravili Ignazio Guidi a Cesare Valle ve spolupráci s Gustavem Pulitzerem Finalim; široké ulice a veřejné budovy soustředili kolem Piazza Roma. Na náměstí stojí radnice, občanská věž a kostel San Ponziano, jejichž architektura odráží dobovou představu moderního města i politický kontext jeho založení. Nedaleko leží Grande Miniera di Serbariu, důl, který zásadně ovlivnil život celého regionu a ukončil těžbu v roce 1964. Dnes jeho areál uchovává Museo del Carbone: návštěvníci procházejí bývalými provozy, lampárnou i rekonstruovanou podzemní štolou a poznávají každodenní práci horníků. Carbonia tak není tradiční středověké město, ale čitelná kapitola sardinské industriální historie, architektury a proměny Sulcis.",
    "factLabel": "Věděli jste?",
    "fact": "Carbonia byla slavnostně otevřena 18. prosince 1938, méně než rok po zahájení výstavby.",
    "imageAlt": "Piazza Roma v Carbonii s radnicí a kostelem San Ponziano",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_IT",
    "name": "Carbonia",
    "title": "Carbonia – moderne Stadt im Sulcis und Erbe des Kohlebergbaus | Europe Explorer",
    "description": "Entdecken Sie Carbonia im Süden Sardiniens: die geplante Stadt von 1938, die Architektur an der Piazza Roma und das Kohlemuseum im ehemaligen Bergwerk Serbariu.",
    "kicker": "CARBONIA · EINE STADT AUS KOHLENZEIT",
    "lead": "Carbonia ist eine ungewöhnliche sardische Stadt, die in weniger als einem Jahr rund um die Kohlebergwerke des Sulcis entstand. Regelmäßige Straßen, die monumentale Piazza Roma und das industrielle Erbe erzählen von einer 1938 gegründeten modernen Stadt.",
    "support": "Auf der Karte entdecken Sie die Piazza Roma, den Stadtturm, die Kirche San Ponziano, das moderne Zentrum und das ehemalige Bergwerk Serbariu mit dem Kohlemuseum.",
    "cta": "Carbonia auf der Karte entdecken",
    "storyTitle": "Eine Stadt des 20. Jahrhunderts für eine Bergbauregion",
    "story": "Carbonia zählt zu den markantesten Planstädten Sardiniens. Sie entstand Ende der 1930er Jahre im Sulcis als neues Zentrum des Kohlebergbaus und wurde am 18. Dezember 1938 feierlich eröffnet. Der Stadtplan wurde von Ignazio Guidi und Cesare Valle gemeinsam mit Gustavo Pulitzer Finali entworfen; breite Straßen und öffentliche Gebäude gruppieren sich um die Piazza Roma. Dort stehen das Rathaus, der Stadtturm und die Kirche San Ponziano. Ihre Architektur spiegelt sowohl die damalige Vorstellung einer modernen Stadt als auch den politischen Kontext ihrer Gründung wider. In der Nähe liegt die Grande Miniera di Serbariu, deren Bergwerk das Leben der gesamten Region prägte und 1964 geschlossen wurde. Heute beherbergt das Gelände das Museo del Carbone: Besucher erkunden ehemalige Betriebsgebäude, die Lampisteria und einen rekonstruierten unterirdischen Stollen und erfahren mehr über den Alltag der Bergleute. Carbonia ist somit keine mittelalterliche Altstadt, sondern ein anschauliches Kapitel sardischer Industriegeschichte, Architektur und des Wandels im Sulcis.",
    "factLabel": "Schon gewusst?",
    "fact": "Carbonia wurde am 18. Dezember 1938 eröffnet – weniger als ein Jahr nach Baubeginn.",
    "imageAlt": "Piazza Roma in Carbonia mit Rathaus und Kirche San Ponziano",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_IT",
    "name": "Carbonia",
    "title": "Carbonia – modernist town of Sulcis and its coal-mining heritage | Europe Explorer",
    "description": "Discover Carbonia in southern Sardinia: the planned town founded in 1938, Piazza Roma’s architecture and the Coal Museum in the former Serbariu mine.",
    "kicker": "CARBONIA · A CITY BUILT AROUND COAL",
    "lead": "Carbonia is an unusual Sardinian town that grew in less than a year around the Sulcis coal mines. Its ordered streets, monumental Piazza Roma and industrial heritage tell the story of a modern town founded in 1938.",
    "support": "Explore Piazza Roma, the civic tower, San Ponziano church, the modernist town centre and the former Serbariu mine with its Coal Museum on the map.",
    "cta": "Explore Carbonia on the map",
    "storyTitle": "A twentieth-century town shaped by a mining landscape",
    "story": "Carbonia is one of Sardinia’s most distinctive planned towns. It was created in Sulcis in the late 1930s as a new centre for the coal industry and officially inaugurated on 18 December 1938. Its urban plan was drawn up by Ignazio Guidi and Cesare Valle with Gustavo Pulitzer Finali; broad streets and public buildings were arranged around Piazza Roma. The square is framed by the town hall, civic tower and San Ponziano church, whose architecture reflects both the period’s vision of a modern city and the political context of its foundation. Nearby, the Grande Miniera di Serbariu shaped the life of the region and ceased production in 1964. Its former complex now houses the Museo del Carbone, where visitors explore historic mine buildings, the lamp room and a reconstructed underground gallery to understand miners’ daily work. Carbonia is not a medieval town, but a vivid chapter in Sardinian industrial history, architecture and the transformation of Sulcis.",
    "factLabel": "Did you know?",
    "fact": "Carbonia was inaugurated on 18 December 1938, less than a year after construction began.",
    "imageAlt": "Piazza Roma in Carbonia with the town hall and San Ponziano church",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_IT",
    "name": "Carbonia",
    "title": "Carbonia – ciudad moderna de Sulcis y patrimonio de las minas de carbón | Europe Explorer",
    "description": "Descubre Carbonia, en el sur de Cerdeña: la ciudad planificada en 1938, la arquitectura de Piazza Roma y el Museo del Carbón en la antigua mina Serbariu.",
    "kicker": "CARBONIA · UNA CIUDAD NACIDA DEL CARBÓN",
    "lead": "Carbonia es una ciudad sarda singular que creció en menos de un año alrededor de las minas de carbón de Sulcis. Sus calles ordenadas, la monumental Piazza Roma y su legado industrial cuentan la historia de una ciudad moderna fundada en 1938.",
    "support": "Explora en el mapa Piazza Roma, la torre cívica, la iglesia de San Ponziano, el centro moderno y la antigua mina Serbariu con su Museo del Carbón.",
    "cta": "Explorar Carbonia en el mapa",
    "storyTitle": "Una ciudad del siglo XX creada para una comarca minera",
    "story": "Carbonia es una de las ciudades planificadas más singulares de Cerdeña. Surgió en Sulcis a finales de los años treinta como nuevo centro de la industria carbonífera y fue inaugurada oficialmente el 18 de diciembre de 1938. El plan urbano fue diseñado por Ignazio Guidi y Cesare Valle junto con Gustavo Pulitzer Finali; las calles amplias y los edificios públicos se organizaron en torno a Piazza Roma. En la plaza se encuentran el ayuntamiento, la torre cívica y la iglesia de San Ponziano, cuya arquitectura refleja tanto la idea de ciudad moderna de aquella época como el contexto político de su fundación. Cerca se halla la Grande Miniera di Serbariu, que marcó la vida de toda la región y cerró en 1964. Hoy el complejo alberga el Museo del Carbón: se recorren antiguas instalaciones, la lampistería y una galería subterránea reconstruida para conocer el trabajo cotidiano de los mineros. Carbonia no es una ciudad medieval, sino un capítulo vivo de la historia industrial, la arquitectura y la transformación de Sulcis.",
    "factLabel": "¿Sabías que…?",
    "fact": "Carbonia fue inaugurada el 18 de diciembre de 1938, menos de un año después del inicio de las obras.",
    "imageAlt": "Piazza Roma en Carbonia con el ayuntamiento y la iglesia de San Ponziano",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_IT",
    "name": "Carbonia",
    "title": "Carbonia – ville moderne du Sulcis et héritage des mines de charbon | Europe Explorer",
    "description": "Découvrez Carbonia, dans le sud de la Sardaigne : la ville planifiée en 1938, l’architecture de la Piazza Roma et le musée du charbon dans l’ancienne mine de Serbariu.",
    "kicker": "CARBONIA · UNE VILLE NÉE DU CHARBON",
    "lead": "Carbonia est une ville sarde singulière, construite en moins d’un an autour des mines de charbon du Sulcis. Ses rues ordonnées, la monumentale Piazza Roma et son patrimoine industriel racontent l’histoire d’une ville moderne fondée en 1938.",
    "support": "Explorez sur la carte la Piazza Roma, la tour civique, l’église San Ponziano, le centre moderne et l’ancienne mine de Serbariu avec son musée du charbon.",
    "cta": "Explorer Carbonia sur la carte",
    "storyTitle": "Une ville du XXe siècle façonnée par un territoire minier",
    "story": "Carbonia est l’une des villes planifiées les plus remarquables de Sardaigne. Elle voit le jour dans le Sulcis à la fin des années 1930 comme nouveau centre de l’industrie charbonnière et est officiellement inaugurée le 18 décembre 1938. Son plan urbain est conçu par Ignazio Guidi et Cesare Valle, avec Gustavo Pulitzer Finali ; de larges rues et des bâtiments publics s’organisent autour de la Piazza Roma. La place réunit l’hôtel de ville, la tour civique et l’église San Ponziano, dont l’architecture reflète à la fois l’idéal de ville moderne de l’époque et le contexte politique de sa fondation. À proximité, la Grande Miniera di Serbariu a profondément marqué la vie régionale avant la fermeture de l’exploitation en 1964. Son ancien complexe accueille aujourd’hui le Museo del Carbone : on y découvre les bâtiments miniers, la lampisterie et une galerie souterraine reconstituée, témoins du quotidien des mineurs. Carbonia n’est pas une cité médiévale, mais un chapitre saisissant de l’histoire industrielle, architecturale et de la transformation du Sulcis.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Carbonia a été inaugurée le 18 décembre 1938, moins d’un an après le début des travaux.",
    "imageAlt": "Piazza Roma à Carbonia avec la mairie et l’église San Ponziano",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "name": "Carbonia",
    "title": "Carbonia – città moderna del Sulcis e patrimonio delle miniere di carbone | Europe Explorer",
    "description": "Scopri Carbonia nel sud della Sardegna: la città progettata nel 1938, l’architettura di Piazza Roma e il Museo del Carbone nell’ex miniera di Serbariu.",
    "kicker": "CARBONIA · UNA CITTÀ NATA DAL CARBONE",
    "lead": "Carbonia è una città sarda insolita, cresciuta in meno di un anno attorno alle miniere di carbone del Sulcis. Le strade ordinate, la monumentale Piazza Roma e il patrimonio industriale raccontano la storia di una città moderna fondata nel 1938.",
    "support": "Esplora sulla mappa Piazza Roma, la torre civica, la chiesa di San Ponziano, il centro moderno e l’ex miniera di Serbariu con il Museo del Carbone.",
    "cta": "Esplora Carbonia sulla mappa",
    "storyTitle": "Una città del Novecento nata per un territorio minerario",
    "story": "Carbonia è una delle città di fondazione più singolari della Sardegna. Nacque nel Sulcis alla fine degli anni Trenta come nuovo centro dell’industria carbonifera e fu inaugurata ufficialmente il 18 dicembre 1938. Il piano urbanistico venne progettato da Ignazio Guidi e Cesare Valle con la collaborazione di Gustavo Pulitzer Finali; ampie strade ed edifici pubblici si raccolgono attorno a Piazza Roma. Qui sorgono il municipio, la torre civica e la chiesa di San Ponziano, la cui architettura riflette sia l’idea di città moderna del periodo sia il contesto politico della fondazione. Poco distante, la Grande Miniera di Serbariu ha segnato la vita del territorio fino alla chiusura nel 1964. Oggi il complesso ospita il Museo del Carbone: si visitano gli edifici minerari, la lampisteria e una galleria sotterranea ricostruita, per conoscere il lavoro quotidiano dei minatori. Carbonia non è un borgo medievale, ma un capitolo vivo della storia industriale, architettonica e della trasformazione del Sulcis.",
    "factLabel": "Lo sapevi?",
    "fact": "Carbonia fu inaugurata il 18 dicembre 1938, meno di un anno dopo l’inizio dei lavori.",
    "imageAlt": "Piazza Roma a Carbonia con il municipio e la chiesa di San Ponziano",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_IT",
    "name": "Carbonia",
    "title": "Carbonia – moderne stad in Sulcis en het erfgoed van de kolenmijnen | Europe Explorer",
    "description": "Ontdek Carbonia in Zuid-Sardinië: de geplande stad uit 1938, de architectuur van Piazza Roma en het Koolmuseum in de voormalige mijn Serbariu.",
    "kicker": "CARBONIA · EEN STAD GEBOUWD ROND KOLEN",
    "lead": "Carbonia is een bijzondere Sardijnse stad die in minder dan een jaar rond de kolenmijnen van Sulcis ontstond. De rechte straten, het monumentale Piazza Roma en het industriële erfgoed vertellen het verhaal van een moderne stad die in 1938 werd gesticht.",
    "support": "Ontdek op de kaart Piazza Roma, de stadstoren, de kerk San Ponziano, het moderne centrum en de voormalige mijn Serbariu met het Koolmuseum.",
    "cta": "Ontdek Carbonia op de kaart",
    "storyTitle": "Een twintigste-eeuwse stad gevormd door mijnbouw",
    "story": "Carbonia is een van de meest opvallende geplande steden van Sardinië. Ze ontstond eind jaren dertig in Sulcis als nieuw centrum voor de kolenindustrie en werd officieel geopend op 18 december 1938. Het stadsplan werd ontworpen door Ignazio Guidi en Cesare Valle, samen met Gustavo Pulitzer Finali; brede straten en openbare gebouwen werden rond Piazza Roma gegroepeerd. Aan het plein staan het stadhuis, de stadstoren en de kerk San Ponziano. Hun architectuur weerspiegelt zowel het toenmalige ideaal van een moderne stad als de politieke context van de stichting. De nabijgelegen Grande Miniera di Serbariu bepaalde het leven in de regio en sloot in 1964. Het voormalige mijncomplex huisvest nu het Museo del Carbone: bezoekers ontdekken oude bedrijfsgebouwen, de lampisteria en een nagebouwde ondergrondse galerij en leren over het dagelijkse werk van mijnwerkers. Carbonia is geen middeleeuwse stad, maar een levendig hoofdstuk in de industriële geschiedenis, architectuur en verandering van Sulcis.",
    "factLabel": "Wist je dat?",
    "fact": "Carbonia werd op 18 december 1938 geopend, minder dan een jaar nadat de bouw begon.",
    "imageAlt": "Piazza Roma in Carbonia met het stadhuis en de kerk San Ponziano",
    "back": "Terug naar Europe Explorer"
  }
}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'IT',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){const lang=LOCALES.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():null;if(!lang)return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}});const t=T[lang],canonical=SITE+'/'+lang+SLUG,alternates=LOCALES.map(c=>'<link rel="alternate" hreflang="'+c+'" href="'+SITE+'/'+c+SLUG+'">').join('\\n'),languageLinks=LOCALES.map(c=>'<a href="/'+c+SLUG+'" hreflang="'+c+'" lang="'+c+'"'+(c===lang?' aria-current="page" class="active"':'')+'>'+c.toUpperCase()+'</a>').join('');const jsonLd=[{'@context':'https://schema.org','@type':'City',name:t.name,alternateName:[t.name+', Sardinia',t.name+', Italy'],containedInPlace:{'@type':'AdministrativeArea',name:'Sardegna'},description:t.description,url:canonical},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/italy'},{'@type':'ListItem',position:2,name:lang==='cs'?'Sardinie':lang==='de'?'Sardinien':lang==='en'?'Sardinia':lang==='es'?'Cerdeña':lang==='fr'?'Sardaigne':lang==='it'?'Sardegna':'Sardinië',item:SITE+'/'+lang+'/places/italy/sardegna'},{'@type':'ListItem',position:3,name:t.name,item:canonical}]}];const relatedHtml=await destinationDiscoveryHtml(lang,ID);const breadcrumb='<nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/italy">'+escapeHtml(COUNTRY[lang])+'</a> / <a href="/'+lang+'/places/italy/sardegna">'+escapeHtml(lang==='cs'?'Sardinie':lang==='de'?'Sardinien':lang==='en'?'Sardinia':lang==='es'?'Cerdeña':lang==='fr'?'Sardaigne':lang==='it'?'Sardegna':'Sardinië')+'</a> / <span aria-current="page">'+escapeHtml(t.name)+'</span></nav>';const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.kicker{color:#9aabb7;margin:0 0 18px}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><p class="kicker">${escapeHtml(t.kicker)}</p><h1>${escapeHtml(t.name)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>${relatedHtml}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
