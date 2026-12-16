import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/austria/laakirchen'
const DESTINATION_ID='at-laakirchen'
const CENTER={lat:'47.982289',lon:'13.823345',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY_PATH='/places/austria'
const REGION_PATH='/places/austria/upper-austria'
const PHOTO={src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Pfarrkirche_Laakirchen.jpg/960px-Pfarrkirche_Laakirchen.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Pfarrkirche_Laakirchen.jpg',author:'FranzOvilava',license:'CC BY-SA 3.0 AT',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/at/deed.en',width:960,height:1445}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
const LANGS={
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "Laakirchen – průmyslové dědictví u brány Salzkammergutu | Europe Explorer",
    "description": "Poznejte Laakirchen v Horním Rakousku: gotický kostel svatého Valentina, stopy středověku a dědictví papírenského průmyslu.",
    "kicker": "Město papíru na břehu Traunu",
    "lead": "Laakirchen spojuje středověké jádro s průmyslovým příběhem papíren. Kostel svatého Valentina připomíná staré kořeny města, zatímco Steyrermühl vypráví o proměně regionu v centrum papírenské výroby.",
    "support": "Prozkoumejte historické centrum Laakirchenu a okolí Traunu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Laakirchen na mapě",
    "storyTitle": "Od středověké osady k městu papíru",
    "factLabel": "Věděli jste?",
    "fact": "Laakirchen získal městská práva 22. ledna 2007; první písemná zmínka o místě pochází už z roku 1165.",
    "imageAlt": "Pozdně gotický farní kostel svatého Valentina v Laakirchenu",
    "back": "Zpět na průvodce Horním Rakouskem",
    "story": "Laakirchen leží na řece Traun na přechodu alpského podhůří do krajiny Salzkammergutu. Archeologické nálezy dokládají osídlení už v mladší době kamenné; první písemná zmínka pochází z roku 1165, kdy se místo objevuje jako „de Lochchirchen“. Historické jádro připomíná farní kostel svatého Valentina, jehož stavba začala kolem roku 1450 a byla dokončena přibližně roku 1500. Ve věži hřbitova se dochoval zvon z roku 1383, vzácné svědectví místní minulosti. Zásadní proměnu přineslo 19. století: papírny ve Steyrermühlu a Laakirchenu vznikly v letech 1867 a 1869 a změnily obec v průmyslové centrum. Jejich dědictví dnes přibližuje někdejší tovární areál s rakouským muzeem papíru a tisku. Laakirchen tak spojuje středověké kořeny, technickou historii a krajinu podél Traunu."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "Laakirchen – Papierstadt an der Traun im Salzkammergut | Europe Explorer",
    "description": "Entdecken Sie Laakirchen in Oberösterreich: die Pfarrkirche St. Valentin, mittelalterliche Spuren und das Erbe der Papierindustrie.",
    "kicker": "Papiergeschichte am Tor zum Salzkammergut",
    "lead": "Laakirchen verbindet einen mittelalterlichen Ortskern mit der Geschichte der Papierindustrie. Die Pfarrkirche St. Valentin erinnert an die älteren Wurzeln, während Steyrermühl vom industriellen Wandel der Region erzählt.",
    "support": "Entdecken Sie das historische Zentrum und die Umgebung der Traun auf der Europe-Explorer-Karte.",
    "cta": "Laakirchen auf der Karte entdecken",
    "storyTitle": "Vom mittelalterlichen Ort zur Papierstadt",
    "factLabel": "Schon gewusst?",
    "fact": "Laakirchen wurde am 22. Jänner 2007 zur Stadt erhoben; die erste urkundliche Erwähnung stammt aus dem Jahr 1165.",
    "imageAlt": "Spätgotische Pfarrkirche zum heiligen Valentin in Laakirchen",
    "back": "Zurück zum Reiseführer Oberösterreich",
    "story": "Laakirchen liegt an der Traun am Übergang vom Alpenvorland zum Salzkammergut. Archäologische Funde belegen eine Besiedlung seit der Jungsteinzeit; urkundlich erscheint der Ort 1165 als „de Lochchirchen“. Die Pfarrkirche zum heiligen Valentin prägt das historische Zentrum. Sie entstand zwischen 1450 und 1500; im Friedhofsturm hängt eine Glocke von 1383. Das 19. Jahrhundert brachte den industriellen Wandel: Die Papierfabriken in Steyrermühl und Laakirchen wurden 1867 und 1869 gegründet und machten den Ort zu einem Industriestandort. Ihre Geschichte lässt sich heute im ehemaligen Fabrikareal und im österreichischen Papiermacher- und Druckereimuseum nachvollziehen. Laakirchen verbindet mittelalterliche Spuren, Technikgeschichte und die Flusslandschaft der Traun am Tor zum Salzkammergut."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "Laakirchen – paper-making heritage on the Traun | Europe Explorer",
    "description": "Discover Laakirchen in Upper Austria, from its medieval parish church to the industrial legacy of paper-making in Steyrermühl.",
    "kicker": "A town shaped by paper and the Traun",
    "lead": "Laakirchen pairs a medieval town centre with a distinctive industrial story. St Valentine’s parish church recalls its older roots, while nearby Steyrermühl reveals how paper-making transformed the region.",
    "support": "Explore Laakirchen’s historic centre and the Traun valley on the Europe Explorer map.",
    "cta": "Explore Laakirchen on the map",
    "storyTitle": "From medieval settlement to paper-making town",
    "factLabel": "Did you know?",
    "fact": "Laakirchen became a town on 22 January 2007, although its first written record dates back to 1165.",
    "imageAlt": "Late Gothic parish church of St Valentine in Laakirchen",
    "back": "Back to the Upper Austria guide",
    "story": "Laakirchen stands on the Traun River where the Alpine foothills open towards the Salzkammergut. Archaeological finds point to Neolithic settlement; the place was first recorded in 1165 as “de Lochchirchen”. The parish church of St Valentine shapes the historic centre. Built between about 1450 and 1500, it preserves the town’s medieval character; a bell dated 1383 hangs in the cemetery tower. The nineteenth century brought industrial change: paper mills were founded in Steyrermühl and Laakirchen in 1867 and 1869, turning the community into a centre of production. Their legacy can be explored in the former factory site, now home to the Austrian Paper and Printing Museum. Laakirchen brings together medieval traces, industrial heritage and the Traun valley at the gateway to the Salzkammergut."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Laakirchen – patrimonio papelero junto al Traun | Europe Explorer",
    "description": "Descubre Laakirchen, en Alta Austria: la iglesia de San Valentín, sus raíces medievales y la historia industrial del papel.",
    "kicker": "Una ciudad marcada por el papel y el Traun",
    "lead": "Laakirchen combina un núcleo histórico de origen medieval con una identidad industrial singular. La iglesia de San Valentín recuerda sus raíces, mientras que Steyrermühl cuenta la transformación de la región gracias al papel.",
    "support": "Explora el centro histórico de Laakirchen y el valle del Traun en el mapa de Europe Explorer.",
    "cta": "Explorar Laakirchen en el mapa",
    "storyTitle": "De asentamiento medieval a ciudad papelera",
    "factLabel": "¿Sabías que…?",
    "fact": "Laakirchen obtuvo el título de ciudad el 22 de enero de 2007; su primera mención documental se remonta a 1165.",
    "imageAlt": "Iglesia parroquial tardogótica de San Valentín en Laakirchen",
    "back": "Volver a la guía de Alta Austria",
    "story": "Laakirchen se encuentra junto al río Traun, donde las estribaciones alpinas dan paso al paisaje del Salzkammergut. Los hallazgos arqueológicos prueban la presencia humana desde el Neolítico; la primera mención data de 1165, como «de Lochchirchen». La iglesia parroquial de San Valentín define el núcleo histórico. Fue construida entre 1450 y 1500; en la torre del cementerio se conserva una campana de 1383. El cambio llegó en el siglo XIX: las fábricas de papel de Steyrermühl y Laakirchen se fundaron en 1867 y 1869 y transformaron la localidad en un centro industrial. Su legado se descubre hoy en el antiguo complejo fabril, sede del Museo Austriaco del Papel y la Imprenta. Laakirchen reúne raíces medievales, patrimonio técnico y el paisaje del Traun."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "Laakirchen – héritage papetier au bord de la Traun | Europe Explorer",
    "description": "Découvrez Laakirchen en Haute-Autriche : l’église Saint-Valentin, ses racines médiévales et l’histoire de l’industrie du papier.",
    "kicker": "Une ville façonnée par le papier et la Traun",
    "lead": "Laakirchen associe un centre ancien à une histoire industrielle singulière. L’église Saint-Valentin rappelle ses origines, tandis que Steyrermühl raconte la transformation de la région par la fabrication du papier.",
    "support": "Explorez le centre historique de Laakirchen et la vallée de la Traun sur la carte Europe Explorer.",
    "cta": "Explorer Laakirchen sur la carte",
    "storyTitle": "Du bourg médiéval à la ville du papier",
    "factLabel": "Le saviez-vous ?",
    "fact": "Laakirchen a obtenu le statut de ville le 22 janvier 2007 ; sa première mention écrite remonte à 1165.",
    "imageAlt": "Église paroissiale gothique tardive Saint-Valentin à Laakirchen",
    "back": "Retour au guide de Haute-Autriche",
    "story": "Laakirchen s’étend au bord de la Traun, au pied des Alpes et près du Salzkammergut. Des découvertes archéologiques attestent une occupation dès le Néolithique ; le lieu apparaît dans les sources en 1165 sous le nom de « de Lochchirchen ». L’église paroissiale Saint-Valentin marque le centre historique. Édifiée entre 1450 et 1500, elle conserve le caractère ancien du bourg ; une cloche de 1383 est préservée dans la tour du cimetière. Au XIXe siècle, les papeteries de Steyrermühl et de Laakirchen sont fondées en 1867 et 1869, faisant du lieu un centre industriel. Leur histoire se découvre dans l’ancien ensemble manufacturier, qui accueille le musée autrichien du papier et de l’imprimerie. Laakirchen associe héritage médiéval, histoire technique et paysages de la vallée de la Traun."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Laakirchen – la tradizione della carta lungo la Traun | Europe Explorer",
    "description": "Scopri Laakirchen nell’Alta Austria: la chiesa di San Valentino, le origini medievali e il patrimonio dell’industria cartaria.",
    "kicker": "Una città tra carta, storia e fiume",
    "lead": "Laakirchen unisce un centro storico di origine medievale a una forte identità industriale. La chiesa di San Valentino ricorda il passato più antico, mentre Steyrermühl racconta la trasformazione legata alla produzione della carta.",
    "support": "Esplora il centro storico di Laakirchen e la valle della Traun sulla mappa di Europe Explorer.",
    "cta": "Esplora Laakirchen sulla mappa",
    "storyTitle": "Dall’insediamento medievale alla città della carta",
    "factLabel": "Lo sapevi?",
    "fact": "Laakirchen ottenne il titolo di città il 22 gennaio 2007; la prima menzione documentaria risale al 1165.",
    "imageAlt": "Chiesa parrocchiale tardogotica di San Valentino a Laakirchen",
    "back": "Torna alla guida dell’Alta Austria",
    "story": "Laakirchen sorge lungo il fiume Traun, dove le Prealpi aprono verso il paesaggio del Salzkammergut. Reperti archeologici attestano insediamenti già nel Neolitico; la prima menzione scritta risale al 1165, con il nome «de Lochchirchen». La chiesa parrocchiale di San Valentino caratterizza il centro storico. Fu costruita tra il 1450 e il 1500; nella torre del cimitero è conservata una campana del 1383. La svolta arrivò nel XIX secolo: le cartiere di Steyrermühl e Laakirchen furono fondate nel 1867 e nel 1869, trasformando il comune in un centro industriale. Oggi la loro storia si racconta nell’antico complesso produttivo che ospita il Museo austriaco della carta e della stampa. Laakirchen unisce radici medievali, patrimonio tecnico e paesaggio della Traun."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "Laakirchen – papiererfgoed aan de Traun | Europe Explorer",
    "description": "Ontdek Laakirchen in Opper-Oostenrijk: de Sint-Valentinuskerk, middeleeuwse wortels en de industriële geschiedenis van papier.",
    "kicker": "Een stad gevormd door papier en de Traun",
    "lead": "Laakirchen verbindt een historisch centrum met een bijzonder industrieel verhaal. De Sint-Valentinuskerk herinnert aan de oudere geschiedenis; in Steyrermühl wordt zichtbaar hoe de papierindustrie de regio veranderde.",
    "support": "Verken het historische centrum en het dal van de Traun op de Europe Explorer-kaart.",
    "cta": "Ontdek Laakirchen op de kaart",
    "storyTitle": "Van middeleeuwse nederzetting tot papierstad",
    "factLabel": "Wist je dat?",
    "fact": "Laakirchen kreeg op 22 januari 2007 de status van stad; de eerste schriftelijke vermelding dateert al uit 1165.",
    "imageAlt": "Laatgotische parochiekerk van Sint-Valentinus in Laakirchen",
    "back": "Terug naar de gids van Opper-Oostenrijk",
    "story": "Laakirchen ligt aan de rivier de Traun, waar het Alpenvoorland overgaat in het Salzkammergut. Archeologische vondsten wijzen op bewoning in het neolithicum; de plaats werd in 1165 voor het eerst vermeld als „de Lochchirchen”. De parochiekerk van Sint-Valentinus vormt het herkenningspunt van het historische centrum. De kerk werd tussen 1450 en 1500 gebouwd; in de toren bij de begraafplaats hangt een klok uit 1383. In de negentiende eeuw werden in 1867 en 1869 papierfabrieken in Steyrermühl en Laakirchen opgericht. Zij maakten van de plaats een industrieel centrum. Hun geschiedenis is nu te ontdekken in het voormalige fabrieksterrein, waar het Oostenrijkse Papier- en Drukkerijmuseum is gevestigd. Laakirchen verbindt middeleeuwse sporen, technisch erfgoed en het landschap van de Traun."
  }
}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'AT',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const breadcrumb='<nav aria-label="Breadcrumb" class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+escapeHtml(t.country)+'</a><span aria-hidden="true">›</span><a href="/'+lang+REGION_PATH+'">'+escapeHtml(t.region)+'</a><span aria-hidden="true">›</span><span aria-current="page">Laakirchen</span></nav>'
 const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Laakirchen',containedInPlace:{'@type':'AdministrativeArea',name:t.region},description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:47.982289,longitude:13.823345}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Laakirchen',item:canonical}]}]
 const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
 const html=`<!doctype html><html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap;margin-bottom:26px}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Laakirchen</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="1445" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
