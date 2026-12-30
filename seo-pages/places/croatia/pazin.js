import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/croatia/pazin'
const DESTINATION_ID='hr-pazin'
const CENTER={lat:'45.2403',lon:'13.9306',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Pazinski%20ka%C5%A1tel%20-%20jugoistok.jpg?width=1280',filePage:'https://commons.wikimedia.org/wiki/File:Pazinski_ka%C5%A1tel_-_jugoistok.jpg',author:'Silverije',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
const T={
  "cs": {
    "country": "Chorvatsko",
    "name": "Pazin",
    "title": "Pazin – středověký hrad nad krasovým ponorem | Europe Explorer",
    "description": "Objevte Pazin, správní centrum Istrie s hradem zmiňovaným už roku 983, chráněným krasovým ponorem a příběhem Julese Verna.",
    "eyebrow": "CHORVATSKO · STŘEDNÍ ISTRIE",
    "kicker": "Město, kde středověký hrad stojí nad tajemným krasovým ponorem",
    "lead": "Pazin leží v srdci Istrie. Jeho kamenný hrad se zvedá nad hlubokým ponorem řeky Pazinčica a spojuje příběhy středověkých vládců, krasové krajiny i spisovatele Julese Verna.",
    "storyTitle": "Hrad nad propastí a řeka, která mizí pod zemí",
    "story": "Pazin je správním centrem Istrie a už v 19. století získal přezdívku „srdce Istrie“ díky své poloze uprostřed poloostrova. Dominantou města je Kaštel, mohutná středověká pevnost na okraji krasového ponoru Pazinčice, který se pod hradními zdmi ztrácí v podzemí. První písemná zmínka o hradu pochází z roku 983; jeho dlouhá historie se odráží v kamenných zdech i v proměnách zdejšího panství. Dnes v něm sídlí Etnografické muzeum Istrie a Muzeum města Pazinu. Tajemná propast inspirovala Julese Verna, který do ní zasadil část románu Mathias Sandorf vydaného roku 1885. Chráněná krajina, vyhlídky nad kaňonem a staré městské uličky dávají Pazinu osobitý charakter vnitrozemské Istrie.",
    "factLabel": "Věděli jste?",
    "fact": "Pazin se v 19. století začal označovat jako „srdce Istrie“ a krasový ponor pod hradem byl chráněnou krajinnou oblastí vyhlášen v roce 1964.",
    "support": "Na mapě Europe Exploreru prozkoumejte hrad, historické centrum i krasovou krajinu kolem Pazinu.",
    "cta": "Objevte Pazin na mapě",
    "imageAlt": "Středověký hrad Pazin na okraji zeleného krasového ponoru"
  },
  "de": {
    "country": "Kroatien",
    "name": "Pazin",
    "title": "Pazin – mittelalterliche Burg über einer Karstschlucht | Europe Explorer",
    "description": "Entdecken Sie Pazin, das Verwaltungszentrum Istriens mit einer seit 983 erwähnten Burg, einer geschützten Karstschlucht und der Jules-Verne-Geschichte.",
    "eyebrow": "KROATIEN · ZENTRALISTRien",
    "kicker": "Eine Stadt, in der eine mittelalterliche Burg über einem geheimnisvollen Karstschlund steht",
    "lead": "Pazin liegt im Herzen Istriens. Seine steinerne Burg erhebt sich über dem tiefen Schlund des Flusses Pazinčica und verbindet mittelalterliche Herrschergeschichten, Karstlandschaft und Jules Verne.",
    "storyTitle": "Die Burg über dem Abgrund und der Fluss unter der Erde",
    "story": "Pazin ist das Verwaltungszentrum Istriens und wurde wegen seiner Lage mitten auf der Halbinsel bereits im 19. Jahrhundert als „Herz Istriens“ bezeichnet. Wahrzeichen ist das Kaštel, eine mächtige mittelalterliche Festung am Rand des Karstschlunds, in dem die Pazinčica unter den Burgmauern verschwindet. Die erste schriftliche Erwähnung der Burg stammt aus dem Jahr 983; ihre lange Geschichte ist in den Steinmauern und den wechselnden Herrschaftsverhältnissen sichtbar. Heute beherbergt sie das Ethnografische Museum Istriens und das Museum der Stadt Pazin. Der geheimnisvolle Abgrund inspirierte Jules Verne, der einen Teil seines 1885 erschienenen Romans Mathias Sandorf hier ansiedelte. Geschützte Natur, Aussichtspunkte über der Schlucht und alte Gassen verleihen Pazin seinen besonderen Charakter im istrischen Hinterland.",
    "factLabel": "Schon gewusst?",
    "fact": "Pazin erhielt im 19. Jahrhundert den Beinamen „Herz Istriens“; der Karstschlund unter der Burg wurde 1964 als geschützte Landschaft ausgewiesen.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Burg, die Altstadt und die Karstlandschaft rund um Pazin.",
    "cta": "Pazin auf der Karte entdecken",
    "imageAlt": "Die mittelalterliche Burg Pazin am Rand einer grünen Karstschlucht"
  },
  "en": {
    "country": "Croatia",
    "name": "Pazin",
    "title": "Pazin – medieval castle above a dramatic karst abyss | Europe Explorer",
    "description": "Explore Pazin, Istria’s administrative centre, with its castle first recorded in 983, protected karst gorge and Jules Verne connection.",
    "eyebrow": "CROATIA · CENTRAL ISTRIA",
    "kicker": "A town where a medieval castle overlooks a mysterious karst abyss",
    "lead": "Pazin lies at the heart of Istria. Its stone castle rises above the deep sinkhole of the Pazinčica River, linking medieval history, karst scenery and the imagination of Jules Verne.",
    "storyTitle": "A fortress above the abyss and a river beneath the earth",
    "story": "Pazin is the administrative centre of Istria and earned the nickname “the heart of Istria” in the 19th century because of its central position on the peninsula. Its landmark is Kaštel, a substantial medieval fortress perched at the edge of the karst abyss where the Pazinčica disappears beneath the castle walls. The first written record of the castle dates to 983, and its long past can still be read in the stone structure and the changing rulers of the estate. Today it houses the Ethnographic Museum of Istria and the Museum of the Town of Pazin. The mysterious chasm inspired Jules Verne, who set part of his 1885 novel Mathias Sandorf in this dramatic landscape. Protected nature, viewpoints above the gorge and old town lanes give Pazin a distinctive inland-Istrian character, far removed from the peninsula’s better-known coastal resorts.",
    "factLabel": "Did you know?",
    "fact": "Pazin was nicknamed “the heart of Istria” in the 19th century, and the karst sinkhole below its castle became a protected landscape in 1964.",
    "support": "Explore the castle, historic centre and karst scenery around Pazin on the Europe Explorer map.",
    "cta": "Discover Pazin on the map",
    "imageAlt": "Medieval Pazin Castle on the edge of a green karst abyss"
  },
  "es": {
    "country": "Croacia",
    "name": "Pazin",
    "title": "Pazin – castillo medieval sobre un profundo abismo kárstico | Europe Explorer",
    "description": "Descubre Pazin, centro administrativo de Istria, con su castillo documentado desde 983, un desfiladero kárstico protegido y su vínculo con Julio Verne.",
    "eyebrow": "CROACIA · ISTRIA CENTRAL",
    "kicker": "Una ciudad donde un castillo medieval domina un misterioso abismo kárstico",
    "lead": "Pazin se encuentra en el corazón de Istria. Su castillo de piedra se alza sobre el profundo sumidero del río Pazinčica y une la historia medieval, el paisaje kárstico y la imaginación de Julio Verne.",
    "storyTitle": "La fortaleza sobre el abismo y el río que desaparece bajo tierra",
    "story": "Pazin es el centro administrativo de Istria y, por su posición en el centro de la península, ya en el siglo XIX recibió el sobrenombre de «corazón de Istria». Su emblema es Kaštel, una poderosa fortaleza medieval situada al borde del abismo kárstico donde la Pazinčica desaparece bajo sus murallas. La primera referencia escrita al castillo data de 983; su larga historia se percibe en la construcción de piedra y en los cambios de señorío. Hoy alberga el Museo Etnográfico de Istria y el Museo de la Ciudad de Pazin. El misterioso precipicio inspiró a Julio Verne, que situó parte de su novela Mathias Sandorf, publicada en 1885, en este escenario. La naturaleza protegida, los miradores sobre el cañón y las calles antiguas dan a Pazin un carácter singular de la Istria interior, distinto de sus conocidos destinos costeros.",
    "factLabel": "¿Sabías que…?",
    "fact": "En el siglo XIX Pazin recibió el apodo de «corazón de Istria»; el sumidero kárstico bajo el castillo fue protegido como paisaje en 1964.",
    "support": "Explora en el mapa de Europe Explorer el castillo, el centro histórico y el paisaje kárstico de Pazin.",
    "cta": "Descubrir Pazin en el mapa",
    "imageAlt": "El castillo medieval de Pazin al borde de un abismo kárstico verde"
  },
  "fr": {
    "country": "Croatie",
    "name": "Pazin",
    "title": "Pazin – château médiéval au-dessus d’un gouffre karstique | Europe Explorer",
    "description": "Découvrez Pazin, centre administratif de l’Istrie, son château mentionné dès 983, son gouffre karstique protégé et son lien avec Jules Verne.",
    "eyebrow": "CROATIE · ISTRIE CENTRALE",
    "kicker": "Une ville où un château médiéval domine un mystérieux gouffre karstique",
    "lead": "Pazin se trouve au cœur de l’Istrie. Son château de pierre domine le profond ponor de la Pazinčica et relie histoire médiévale, paysages karstiques et imaginaire de Jules Verne.",
    "storyTitle": "La forteresse au-dessus du gouffre et la rivière souterraine",
    "story": "Pazin est le centre administratif de l’Istrie et sa position au milieu de la péninsule lui a valu, dès le XIXe siècle, le surnom de « cœur de l’Istrie ». Son emblème est le Kaštel, une imposante forteresse médiévale située au bord du gouffre karstique où la Pazinčica disparaît sous les remparts. La première mention écrite du château date de 983 ; sa longue histoire se lit dans ses murs de pierre et les changements de seigneurs du domaine. Il abrite aujourd’hui le Musée ethnographique d’Istrie et le Musée de la ville de Pazin. Le mystérieux abîme inspira Jules Verne, qui situa une partie de son roman Mathias Sandorf, publié en 1885, dans ce décor. Nature protégée, belvédères au-dessus du canyon et ruelles anciennes donnent à Pazin un caractère singulier d’Istrie intérieure, loin des stations balnéaires les plus connues.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Pazin fut surnommée « cœur de l’Istrie » au XIXe siècle ; le gouffre karstique sous le château est protégé comme paysage depuis 1964.",
    "support": "Explorez sur la carte Europe Explorer le château, le centre historique et les paysages karstiques de Pazin.",
    "cta": "Découvrir Pazin sur la carte",
    "imageAlt": "Le château médiéval de Pazin au bord d’un gouffre karstique verdoyant"
  },
  "it": {
    "country": "Croazia",
    "name": "Pazin",
    "title": "Pazin – castello medievale sopra un profondo abisso carsico | Europe Explorer",
    "description": "Scopri Pazin, centro amministrativo dell’Istria, con il castello citato dal 983, la gola carsica protetta e il legame con Jules Verne.",
    "eyebrow": "CROAZIA · ISTRIA CENTRALE",
    "kicker": "Una città dove un castello medievale domina un misterioso abisso carsico",
    "lead": "Pazin si trova nel cuore dell’Istria. Il suo castello in pietra sorge sopra la profonda dolina del fiume Pazinčica e unisce storia medievale, paesaggio carsico e immaginazione di Jules Verne.",
    "storyTitle": "La fortezza sopra l’abisso e il fiume che scompare sottoterra",
    "story": "Pazin è il centro amministrativo dell’Istria e, grazie alla sua posizione al centro della penisola, già nell’Ottocento veniva chiamata «cuore dell’Istria». Il simbolo della città è il Kaštel, una poderosa fortezza medievale sul bordo dell’abisso carsico dove la Pazinčica scompare sotto le mura. La prima menzione scritta del castello risale al 983; la sua lunga storia è visibile nella struttura in pietra e nei diversi signori che governarono il feudo. Oggi ospita il Museo etnografico dell’Istria e il Museo della città di Pazin. Il misterioso precipizio ispirò Jules Verne, che vi ambientò parte del romanzo Mathias Sandorf, pubblicato nel 1885. Natura protetta, punti panoramici sul canyon e antiche stradine conferiscono a Pazin un carattere particolare dell’Istria interna, lontano dalle località costiere più note.",
    "factLabel": "Lo sapevi?",
    "fact": "Nell’Ottocento Pazin fu chiamata «cuore dell’Istria»; l’abisso carsico sotto il castello è protetto come paesaggio dal 1964.",
    "support": "Esplora sulla mappa Europe Explorer il castello, il centro storico e il paesaggio carsico di Pazin.",
    "cta": "Scopri Pazin sulla mappa",
    "imageAlt": "Il castello medievale di Pazin sul bordo di un abisso carsico verde"
  },
  "nl": {
    "country": "Kroatië",
    "name": "Pazin",
    "title": "Pazin – middeleeuws kasteel boven een indrukwekkende karstkloof | Europe Explorer",
    "description": "Ontdek Pazin, het bestuurlijke centrum van Istrië, met een kasteel dat al in 983 werd vermeld, een beschermd karstlandschap en de link met Jules Verne.",
    "eyebrow": "KROATIË · CENTRAAL ISTRIË",
    "kicker": "Een stad waar een middeleeuws kasteel boven een mysterieuze karstafgrond uittorent",
    "lead": "Pazin ligt in het hart van Istrië. Het stenen kasteel staat boven de diepe karstkom van de Pazinčica en verbindt middeleeuwse geschiedenis, karstnatuur en de verbeelding van Jules Verne.",
    "storyTitle": "Het fort boven de afgrond en de rivier onder de grond",
    "story": "Pazin is het bestuurlijke centrum van Istrië en kreeg door zijn centrale ligging op het schiereiland al in de 19e eeuw de bijnaam ‘het hart van Istrië’. Het herkenningspunt is Kaštel, een imposant middeleeuws fort aan de rand van de karstafgrond waar de Pazinčica onder de kasteelmuren verdwijnt. De eerste schriftelijke vermelding van het kasteel dateert uit 983; de lange geschiedenis is zichtbaar in het stenen bouwwerk en de wisselende machthebbers van het landgoed. Tegenwoordig zijn het Etnografisch Museum van Istrië en het Stadsmuseum van Pazin er gevestigd. De mysterieuze kloof inspireerde Jules Verne, die een deel van zijn roman Mathias Sandorf uit 1885 hier situeerde. Beschermde natuur, uitzichtpunten boven de kloof en oude straatjes geven Pazin een eigen karakter in het binnenland van Istrië, ver weg van de bekendere kustplaatsen.",
    "factLabel": "Wist je dat?",
    "fact": "Pazin kreeg in de 19e eeuw de bijnaam ‘het hart van Istrië’; de karstafgrond onder het kasteel werd in 1964 beschermd als landschap.",
    "support": "Verken op de Europe Explorer-kaart het kasteel, het historische centrum en het karstlandschap rond Pazin.",
    "cta": "Ontdek Pazin op de kaart",
    "imageAlt": "Het middeleeuwse kasteel van Pazin aan de rand van een groene karstafgrond"
  }
}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function mapUrl(lang){const params=new URLSearchParams({view:'map',country:'HR',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return '/?'+params.toString()}
export async function onRequestGet({params}){
 const lang=SUPPORTED.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():null
 if(!lang)return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=T[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const jsonLd=[{'@context':'https://schema.org','@type':'City',name:t.name,alternateName:['Istria','Istrien','Istrie','Istria','Istrië'],containedInPlace:{'@type':'AdministrativeArea',name:'Istria County'},description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:CENTER.lat,longitude:CENTER.lon}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+'/places/croatia/istria'},{'@type':'ListItem',position:2,name:t.name,item:canonical}]}]
 const discovery=await destinationDiscoveryHtml({destinationId:DESTINATION_ID,lang})
 const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${lang}_HR"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow:before{content:"";width:25px;height:1px;background:#f2a65a}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero"><div class="crumb"><div class="eyebrow">${escapeHtml(t.eyebrow)} · <span aria-current="page">${escapeHtml(t.name)}</span></div></div><div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(t.name)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="857" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.country)} ↗</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
