const SITE='https://europe-explorer.org'
const SLUG='/places/czechia/as'
const CENTER={lat:'50.2239',lon:'12.1949',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Rozhledna_H%C3%A1j_u_A%C5%A1e_%281%29.jpg/960px-Rozhledna_H%C3%A1j_u_A%C5%A1e_%281%29.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Rozhledna_H%C3%A1j_u_A%C5%A1e_%281%29.jpg',author:'Lubor Ferenc',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
const LANGS={
  "cs": {
    "locale": "cs_CZ",
    "title": "Aš – město na západním okraji Česka a příběh textilního kraje | Europe Explorer",
    "description": "Objevte Aš, pohraniční město s rozhlednou na Háji, Goethovým náměstím, textilní historií a příběhem česko-německého pomezí.",
    "eyebrow": "ZÁPADNÍ ČECHY · ČESKO",
    "kicker": "Město na samém západním okraji Čech",
    "lead": "Aš leží v krajině Smrčin blízko hranic s Německem. Její příběh spojuje šlechtický rod Zedtwitzů, textilní průmysl, Goethovy návštěvy i výraznou kamennou rozhlednu na vrchu Háj.",
    "support": "Na mapě Europe Exploreru můžete objevovat ašské památky, zelené okolí i další místa na česko-německém pomezí.",
    "cta": "Prozkoumat na mapě",
    "back": "Zpět na Europe Explorer",
    "imageAlt": "Kamenná rozhledna na vrchu Háj nad městem Aš",
    "factLabel": "Věděli jste?",
    "fact": "V roce 1834 byl v Aši vyroben první žakárský stav v regionu, který pomohl posílit zdejší pověst textilního centra.",
    "storyTitle": "Pohraniční město s nečekaně bohatým příběhem",
    "story": "Aš leží v Ašském výběžku, v krajině Smrčin, kde se české a německé dějiny po staletí prolínají. Oblast byla osidlována od 12. století a roku 1331 se za Jana Lucemburského začlenila do českých zemí. Od konce 14. století zde vládli Zedtwitzové. V 19. století se Aš proměnila v textilní centrum: pracovaly tu tisíce tkalců, roku 1834 vznikl žakárský stav a roku 1864 zahájila provoz mechanická tkalcovna. Dne 2. srpna 1872 získala městská práva. Její podobu poznamenal požár roku 1814 i pozdější přestavby, které změnily Goethovo náměstí. Básníkovy návštěvy v letech 1806–1823 připomíná pomník. Nad městem se zvedá vrch Háj s kamennou rozhlednou z počátku 20. století. Aš vypráví o průmyslovém rozmachu, proměnách pohraničí i kulturních vazbách."
  },
  "de": {
    "locale": "de_DE",
    "title": "Aš (Asch) – Stadt am westlichen Rand Tschechiens | Europe Explorer",
    "description": "Entdecke Aš (Asch) mit dem steinernen Aussichtsturm auf dem Háj, dem Goetheplatz, seiner Textilgeschichte und dem deutsch-tschechischen Grenzland.",
    "eyebrow": "WESTBÖHMEN · TSCHECHIEN",
    "kicker": "Eine Stadt am äußersten Westrand Böhmens",
    "lead": "Aš liegt im Smrčiny-Gebirge nahe der deutschen Grenze. Seine Geschichte verbindet das Adelsgeschlecht Zedtwitz, die Textilindustrie, Goethes Besuche und den steinernen Aussichtsturm auf dem Háj.",
    "support": "Entdecke auf der Europe-Explorer-Karte die Sehenswürdigkeiten von Aš, die grüne Umgebung und weitere Orte im deutsch-tschechischen Grenzland.",
    "cta": "Auf der Karte entdecken",
    "back": "Zurück zu Europe Explorer",
    "imageAlt": "Steinerner Aussichtsturm auf dem Háj oberhalb der Stadt Aš",
    "factLabel": "Wussten Sie schon?",
    "fact": "1834 wurde in Aš ein Jacquard-Webstuhl hergestellt und stärkte den Ruf des Ortes als Textilzentrum.",
    "storyTitle": "Eine Grenzstadt mit einer vielschichtigen Geschichte",
    "story": "Aš liegt im Ascher Zipfel des Smrčiny-Gebirges, wo sich böhmische und deutsche Geschichte begegnen. Das Gebiet wurde seit dem 12. Jahrhundert besiedelt und 1331 unter Johann von Luxemburg in die böhmischen Länder eingegliedert. Im 19. Jahrhundert wurde Aš zum Textilzentrum: Tausende Weber arbeiteten hier, 1834 entstand ein Jacquard-Webstuhl und 1864 nahm eine mechanische Weberei den Betrieb auf. Am 2. August 1872 erhielt Aš das Stadtrecht. Der Brand von 1814 und spätere Umbauten veränderten das Stadtbild und den Goetheplatz. Ein Denkmal erinnert an die Besuche des Dichters zwischen 1806 und 1823. Über der Stadt erhebt sich der Háj mit einem steinernen Aussichtsturm aus dem frühen 20. Jahrhundert. Aš erzählt von Industrie, Grenzwandel und kulturellen Verbindungen."
  },
  "en": {
    "locale": "en_US",
    "title": "Aš (Asch) – a town on Czechia’s western edge | Europe Explorer",
    "description": "Explore Aš, a borderland town with the stone lookout tower on Háj, Goethe Square, a remarkable textile past and a distinctive Czech-German story.",
    "eyebrow": "WEST BOHEMIA · CZECHIA",
    "kicker": "A town at the far western edge of Bohemia",
    "lead": "Aš lies in the Smrčiny highlands close to the German border. Its story brings together the Zedtwitz family, textile manufacturing, Goethe’s visits and the stone lookout tower on Háj hill.",
    "support": "Explore Aš’s landmarks, wooded surroundings and other places along the Czech-German border on the Europe Explorer map.",
    "cta": "Explore on the map",
    "back": "Back to Europe Explorer",
    "imageAlt": "Stone lookout tower on Háj hill above the town of Aš",
    "factLabel": "Did you know?",
    "fact": "A Jacquard loom was made in Aš in 1834, an early milestone in the town’s rise as a major textile centre.",
    "storyTitle": "A border town shaped by centuries of change",
    "story": "Aš lies in the Asch salient of the Smrčiny highlands, where Czech and German histories meet. Settlement developed from the 12th century, and in 1331 the region became part of the Bohemian lands under John of Luxembourg. In the 19th century Aš became a textile centre: thousands of weavers worked here, a Jacquard loom was made in 1834, and a mechanical weaving mill opened in 1864. The town received its legal status on 2 August 1872. The fire of 1814 and later redevelopment changed its centre and Goethe Square. A monument recalls the poet’s visits between 1806 and 1823. Above the town, Háj hill is crowned by a stone lookout tower built in the early 20th century. Aš tells a story of industry, borderland change and cultural ties."
  },
  "es": {
    "locale": "es_ES",
    "title": "Aš (Asch) – una ciudad en el extremo occidental de Chequia | Europe Explorer",
    "description": "Descubre Aš, ciudad fronteriza con la torre de piedra de Háj, la plaza de Goethe, una importante historia textil y una identidad checo-alemana.",
    "eyebrow": "BOHEMIA OCCIDENTAL · CHEQUIA",
    "kicker": "Una ciudad en el extremo occidental de Bohemia",
    "lead": "Aš se encuentra en las tierras altas de Smrčiny, cerca de la frontera alemana. Su historia reúne a la familia Zedtwitz, la industria textil, las visitas de Goethe y la torre de piedra del monte Háj.",
    "support": "Explora en el mapa de Europe Explorer los monumentos de Aš, sus bosques y otros lugares de la frontera entre Chequia y Alemania.",
    "cta": "Explorar en el mapa",
    "back": "Volver a Europe Explorer",
    "imageAlt": "Torre de observación de piedra en el monte Háj, sobre la ciudad de Aš",
    "factLabel": "¿Sabías que…?",
    "fact": "En 1834 se fabricó en Aš un telar Jacquard, uno de los hitos de su desarrollo como centro textil.",
    "storyTitle": "Una ciudad fronteriza de historia compleja",
    "story": "Aš se encuentra en el saliente de Aš, en las tierras altas de Smrčiny, donde se encuentran las historias checa y alemana. En 1331 quedó incorporada a las tierras de Bohemia bajo Juan de Luxemburgo. En el siglo XIX, Aš se convirtió en un centro textil: trabajaban aquí miles de tejedores, en 1834 se fabricó un telar Jacquard y en 1864 abrió una fábrica mecánica. El 2 de agosto de 1872 recibió el título de ciudad. El incendio de 1814 y las reformas posteriores transformaron el centro y la plaza de Goethe. Un monumento recuerda las visitas del poeta entre 1806 y 1823. Sobre la ciudad se alza el monte Háj, con una torre de piedra de comienzos del siglo XX. Aš cuenta una historia de industria, frontera y cultura."
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Aš (Asch) – une ville aux confins occidentaux de la Tchéquie | Europe Explorer",
    "description": "Découvrez Aš, ville frontalière dominée par la tour de pierre du Háj, avec sa place Goethe, son passé textile et son histoire tchéco-allemande.",
    "eyebrow": "BOHÊME OCCIDENTALE · TCHÉQUIE",
    "kicker": "Une ville aux confins occidentaux de la Bohême",
    "lead": "Aš se situe dans les hauteurs de Smrčiny, près de la frontière allemande. Son histoire associe la famille Zedtwitz, l’industrie textile, les visites de Goethe et la tour de pierre du mont Háj.",
    "support": "Explorez sur la carte Europe Explorer les monuments d’Aš, ses forêts et d’autres lieux des confins tchéco-allemands.",
    "cta": "Explorer sur la carte",
    "back": "Retour à Europe Explorer",
    "imageAlt": "Tour d’observation en pierre sur le mont Háj, au-dessus de la ville d’Aš",
    "factLabel": "Le saviez-vous ?",
    "fact": "Un métier à tisser Jacquard fut fabriqué à Aš en 1834, étape importante dans l’essor de son industrie textile.",
    "storyTitle": "Une ville frontière au passé mouvementé",
    "story": "Aš se situe dans le saillant d’Aš, dans les hauteurs de Smrčiny, où les histoires tchèque et allemande se croisent. La région fut peuplée à partir du XIIe siècle et intégrée aux terres de Bohême en 1331, sous Jean de Luxembourg. Au XIXe siècle, Aš devint un centre textile : des milliers de tisserands y travaillaient, un métier Jacquard y fut fabriqué en 1834 et une usine mécanique ouvrit en 1864. La ville reçut ses droits urbains le 2 août 1872. L’incendie de 1814 et les transformations ultérieures changèrent le centre et la place Goethe. Un monument rappelle les visites du poète entre 1806 et 1823. Au-dessus de la ville, le Háj est couronné par une tour d’observation en pierre du début du XXe siècle. Aš raconte l’essor industriel, les mutations frontalières et les liens culturels."
  },
  "it": {
    "locale": "it_IT",
    "title": "Aš (Asch) – una città all’estremo occidentale della Cechia | Europe Explorer",
    "description": "Scopri Aš, città di confine con la torre panoramica in pietra sul monte Háj, piazza Goethe, la tradizione tessile e una storia ceco-tedesca.",
    "eyebrow": "BOEMIA OCCIDENTALE · CECHIA",
    "kicker": "Una città all’estremo occidentale della Boemia",
    "lead": "Aš sorge negli altopiani di Smrčiny, vicino al confine tedesco. La sua storia intreccia la famiglia Zedtwitz, l’industria tessile, le visite di Goethe e la torre panoramica in pietra sul monte Háj.",
    "support": "Esplora sulla mappa di Europe Explorer i monumenti di Aš, i boschi circostanti e altri luoghi lungo il confine ceco-tedesco.",
    "cta": "Esplora sulla mappa",
    "back": "Torna a Europe Explorer",
    "imageAlt": "Torre panoramica in pietra sul monte Háj sopra la città di Aš",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 1834 ad Aš fu realizzato un telaio Jacquard, una tappa importante nello sviluppo della sua industria tessile.",
    "storyTitle": "Una città di confine tra incontri e trasformazioni",
    "story": "Aš si trova nella propaggine di Aš, sugli altopiani di Smrčiny, dove si incontrano le storie ceca e tedesca. La zona fu popolata dal XII secolo e nel 1331 entrò nelle terre della Corona boema sotto Giovanni di Lussemburgo. Nell’Ottocento Aš divenne un centro tessile: vi lavoravano migliaia di tessitori, nel 1834 fu realizzato un telaio Jacquard e nel 1864 aprì una tessitura meccanica. Il 2 agosto 1872 ottenne il titolo di città. L’incendio del 1814 e le trasformazioni successive cambiarono il centro e piazza Goethe. Un monumento ricorda le visite del poeta tra il 1806 e il 1823. Sopra la città, il Háj è dominato da una torre panoramica in pietra del primo Novecento. Aš racconta l’industria, i cambiamenti del confine e gli incontri culturali."
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Aš (Asch) – een stad aan de westelijke rand van Tsjechië | Europe Explorer",
    "description": "Ontdek Aš, een grensstad met de stenen uitkijktoren op de Háj, het Goetheplein, een rijk textielverleden en een Tsjechisch-Duits verhaal.",
    "eyebrow": "WEST-BOHEMEN · TSJECHIË",
    "kicker": "Een stad aan de uiterste westkant van Bohemen",
    "lead": "Aš ligt in het Smrčiny-hoogland, dicht bij de Duitse grens. De geschiedenis verbindt de familie Zedtwitz, de textielindustrie, bezoeken van Goethe en de stenen uitkijktoren op de Háj.",
    "support": "Ontdek op de kaart van Europe Explorer de bezienswaardigheden van Aš, de omliggende bossen en andere plekken aan de Tsjechisch-Duitse grens.",
    "cta": "Ontdek op de kaart",
    "back": "Terug naar Europe Explorer",
    "imageAlt": "Stenen uitkijktoren op de Háj boven de stad Aš",
    "factLabel": "Wist je dat?",
    "fact": "In 1834 werd in Aš een Jacquardweefgetouw gemaakt, een vroege mijlpaal in de ontwikkeling van de textielindustrie.",
    "storyTitle": "Een grensstad met een gelaagde geschiedenis",
    "story": "Aš ligt in de Ascher landtong van het Smrčiny-hoogland, waar de Tsjechische en Duitse geschiedenis elkaar ontmoeten. De streek werd vanaf de 12e eeuw bewoond en werd in 1331 onderdeel van de Boheemse landen onder Jan van Luxemburg. In de 19e eeuw werd Aš een textielcentrum: duizenden wevers werkten hier, in 1834 werd een Jacquardweefgetouw gemaakt en in 1864 begon een mechanische weverij. Op 2 augustus 1872 kreeg Aš stadsrechten. De brand van 1814 en latere stadsvernieuwing veranderden het centrum en het Goetheplein. Een monument herinnert aan de bezoeken van de dichter tussen 1806 en 1823. Boven de stad ligt de Háj, met een stenen uitkijktoren uit het begin van de twintigste eeuw. Aš vertelt over industrie, grensveranderingen en cultuur."
  }
}
function escapeHtml(value=''){return String(value).replace(/[&<>\"]/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;'}[char])).replace(/'/g,'&#39;')}
function mapUrl(lang){const params=new URLSearchParams({view:'map',country:'CZ',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return '/?'+params.toString()}
function breadcrumb(lang){const names={cs:['Česko','Západní Čechy'],de:['Tschechien','Westböhmen'],en:['Czechia','West Bohemia'],es:['Chequia','Bohemia Occidental'],fr:['Tchéquie','Bohême occidentale'],it:['Cechia','Boemia occidentale'],nl:['Tsjechië','West-Bohemen']}[lang];return '<nav aria-label=\"Breadcrumb\" class=\"eyebrow\"><a href=\"/'+lang+'/places/czechia\">'+names[0]+'</a><span aria-hidden=\"true\">›</span><a href=\"/'+lang+'/places/czechia/west-bohemia\">'+names[1]+'</a><span aria-current=\"page\">Aš</span></nav>'}
function breadcrumbSchema(lang){const n={cs:['Česko','Západní Čechy'],de:['Tschechien','Westböhmen'],en:['Czechia','West Bohemia'],es:['Chequia','Bohemia Occidental'],fr:['Tchéquie','Bohême occidentale'],it:['Cechia','Boemia occidentale'],nl:['Tsjechië','West-Bohemen']}[lang];const canonical=SITE+'/'+lang+SLUG;const data={'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:n[0],item:SITE+'/'+lang+'/places/czechia'},{'@type':'ListItem',position:2,name:n[1],item:SITE+'/'+lang+'/places/czechia/west-bohemia'},{'@type':'ListItem',position:3,name:'Aš',item:canonical}]};return '<script type=\"application/ld+json\">'+JSON.stringify(data).replace(/</g,'\\u003c')+'</script>'}
export async function onRequestGet({params}){
const lang=String(params.lang||'').toLowerCase();if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}});
const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG,alternates=SUPPORTED.map(code=>'<link rel=\"alternate\" hreflang=\"'+code+'\" href=\"'+SITE+'/'+code+SLUG+'\">').join('\\n'),languageLinks=SUPPORTED.map(code=>'<a href=\"/'+code+SLUG+'\" hreflang=\"'+code+'\" lang=\"'+code+'\"'+(code===lang?' aria-current=\"page\" class=\"active\"':'')+'>'+code.toUpperCase()+'</a>').join('');
const jsonLd={'@context':'https://schema.org','@type':'City',name:'Aš',alternateName:['Asch'],containedInPlace:{'@type':'AdministrativeArea',name:'Karlovy Vary Region'},description:t.description,url:canonical};
const html=`<!doctype html><html lang=\"${lang}\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">
<title>${escapeHtml(t.title)}</title><meta name=\"description\" content=\"${escapeHtml(t.description)}\"><link rel=\"canonical\" href=\"${canonical}\"><link rel=\"alternate\" hreflang=\"x-default\" href=\"${SITE}/en${SLUG}\">${alternates}
<meta name=\"robots\" content=\"index,follow,max-image-preview:large\"><meta property=\"og:type\" content=\"website\"><meta property=\"og:site_name\" content=\"Europe Explorer\"><meta property=\"og:locale\" content=\"${t.locale}\"><meta property=\"og:title\" content=\"${escapeHtml(t.title)}\"><meta property=\"og:description\" content=\"${escapeHtml(t.description)}\"><meta property=\"og:url\" content=\"${canonical}\"><meta property=\"og:image\" content=\"${PHOTO.src}\"><meta name=\"twitter:card\" content=\"summary_large_image\"><meta name=\"twitter:image\" content=\"${PHOTO.src}\"><script type=\"application/ld+json\">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>${breadcrumbSchema(lang)}
<style>@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow,.kicker,.foot{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;margin-bottom:26px}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}</style></head>
<body><div class=\"shell\"><header class=\"topbar\"><a class=\"brand\" href=\"/\"><span class=\"mark\">✳</span><span>EUROPE EXPLORER<span class=\"brand-light\"> / DISCOVER</span></span></a><nav class=\"languages\" aria-label=\"Language\">${languageLinks}</nav></header>
<main><section class=\"hero\">${breadcrumb(lang)}<div class=\"hero-grid\"><div class=\"copy\"><div class=\"kicker\">${escapeHtml(t.kicker)}</div><h1>Aš</h1><p class=\"lead\">${escapeHtml(t.lead)}</p><p class=\"map-support\">${escapeHtml(t.support)}</p><div class=\"hero-action\"><a class=\"cta\" href=\"${mapUrl(lang)}\">${escapeHtml(t.cta)} <span aria-hidden=\"true\">↗</span></a></div></div>
<figure class=\"hero-media\"><img class=\"hero-photo\" src=\"${PHOTO.src}\" width=\"960\" height=\"640\" alt=\"${escapeHtml(t.imageAlt)}\" loading=\"eager\" fetchpriority=\"high\" decoding=\"async\"><figcaption class=\"photo-credit\">Photo: ${PHOTO.author} · <a href=\"${PHOTO.filePage}\" target=\"_blank\" rel=\"noopener noreferrer\">Wikimedia Commons</a> · <a href=\"${PHOTO.licenseUrl}\" target=\"_blank\" rel=\"license noopener noreferrer\">${escapeHtml(PHOTO.license)}</a></figcaption></figure></div></section>
<section class=\"story\" aria-labelledby=\"story-title\"><article><h2 id=\"story-title\">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class=\"fact\"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section></main>
<footer class=\"foot\"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href=\"/\">${escapeHtml(t.back)} ↗</a></footer></div></body></html>`
return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}