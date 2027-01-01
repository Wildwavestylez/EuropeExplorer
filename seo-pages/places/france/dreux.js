import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/dreux'
const DESTINATION_ID='fr-dreux'
const CENTER={"lat":"48.738333","lon":"1.363333","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Chapelle-Royale-de-Dreux.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Chapelle-Royale-de-Dreux.jpg","author":"SD.Chatane","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":4800,"height":3380}
const REGION_PATH='/places/france/centre-val-de-loire'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Dreux","Dreux, France","Dreux, Eure-et-Loir","Dreux, Centre-Val de Loire"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Centre-Val de Loire",
    "country": "Francie",
    "title": "Dreux – královská kaple Saint-Louis a středověké opevnění | Europe Explorer",
    "description": "Objevte královskou kapli Saint-Louis, nekropoli rodu Orléans, renesanční zvonici a pozůstatky hradu v Dreux.",
    "kicker": "Město hrabat, králů a starých hradeb",
    "lead": "Dreux si uchovalo středověkou podobu horního a dolního města a nad údolím dominuje královská kaple Saint-Louis.",
    "support": "Mapa se otevře u královské kaple Saint-Louis; další body odpovídají aktuálnímu geografickému pokrytí Europe Exploreru.",
    "cta": "Prozkoumat Dreux na mapě",
    "storyTitle": "Od hradu hrabat k nekropoli Orléans",
    "story": "Dreux se rozvíjelo kolem pevnosti mocných hrabat z Dreux, jejíž počátky sahají do středověku. Z původního hradu se zachoval okruh hradeb, obranné věže a část donjonu; město si dodnes uchovalo členění na horní a dolní část. Nejvýraznější dominantou je královská kaple Saint-Louis, postavená roku 1816 na místě někdejší pevnosti. Původně neoklasicistní stavbu nechal Ludvík Filip po nástupu na trůn rozšířit v novogotickém stylu. Od roku 1830 slouží jako nekropole rodu Bourbon-Orléans a ukrývá hrobky krále Ludvíka Filipa, královny Marie Amálie a dalších členů rodiny. Interiér zdobí vitráže vytvořené ve spolupráci s významnými umělci 19. století. Ve starém městě stojí také renesanční zvonice, budovaná v letech 1512–1537 jako radnice a symbol městských svobod, a kostel Saint-Pierre s gotickými a renesančními prvky. Park na návrší nabízí pohled na historickou strukturu města.",
    "factLabel": "Věděli jste?",
    "fact": "Královská kaple Saint-Louis se od roku 1830 stala rodovou nekropolí Orléans a uchovává hrobky posledního francouzského krále Ludvíka Filipa.",
    "imageAlt": "Královská kaple Saint-Louis v Dreux, nekropole rodu Bourbon-Orléans",
    "back": "Zpět do Centre-Val de Loire"
  },
  "de": {
    "locale": "de_DE",
    "region": "Centre-Val de Loire",
    "country": "Frankreich",
    "title": "Dreux – königliche Kapelle Saint-Louis und mittelalterliche Befestigungen | Europe Explorer",
    "description": "Entdecken Sie die königliche Kapelle Saint-Louis, die Nekropole der Orléans, den Renaissance-Beffroi und die Reste der Burg von Dreux.",
    "kicker": "Eine Stadt der Grafen, Könige und alten Mauern",
    "lead": "Dreux bewahrt die mittelalterliche Gliederung in Ober- und Unterstadt; über dem Tal erhebt sich die königliche Kapelle Saint-Louis.",
    "support": "Die Karte öffnet sich an der königlichen Kapelle Saint-Louis; weitere Punkte spiegeln die aktuelle geografische Abdeckung von Europe Explorer wider.",
    "cta": "Dreux auf der Karte entdecken",
    "storyTitle": "Von der Grafenburg zur Nekropole der Orléans",
    "story": "Dreux entwickelte sich rund um die mittelalterliche Festung der mächtigen Grafen von Dreux. Von der einstigen Burg sind ein Ring aus Mauern, Wehrtürme und Teile des Bergfrieds erhalten; die Stadt bewahrt bis heute ihre Gliederung in Ober- und Unterstadt. Das markanteste Bauwerk ist die königliche Kapelle Saint-Louis, die 1816 am Standort der früheren Festung errichtet wurde. Der ursprünglich neoklassizistische Bau wurde von Louis-Philippe nach seiner Thronbesteigung im neugotischen Stil erweitert. Seit 1830 dient die Kapelle als Nekropole des Hauses Bourbon-Orléans und beherbergt die Gräber von König Louis-Philippe, Königin Marie-Amélie und weiteren Familienmitgliedern. Die Innenräume schmücken Glasfenster, an denen bedeutende Künstler des 19. Jahrhunderts mitwirkten. In der Altstadt stehen außerdem der Renaissance-Beffroi, der zwischen 1512 und 1537 als Rathaus und Zeichen kommunaler Freiheit entstand, sowie die Kirche Saint-Pierre mit gotischen und Renaissanceelementen. Der Park auf der Anhöhe bietet einen weiten Blick über die historische Stadtstruktur.",
    "factLabel": "Schon gewusst?",
    "fact": "Seit 1830 ist die Kapelle Saint-Louis die Familiennekropole der Orléans und beherbergt das Grab des letzten französischen Königs Louis-Philippe.",
    "imageAlt": "Die königliche Kapelle Saint-Louis in Dreux, Nekropole des Hauses Bourbon-Orléans",
    "back": "Zurück nach Centre-Val de Loire"
  },
  "en": {
    "locale": "en_GB",
    "region": "Centre-Val de Loire",
    "country": "France",
    "title": "Dreux – the Royal Chapel of Saint-Louis and medieval fortifications | Europe Explorer",
    "description": "Discover the Royal Chapel of Saint-Louis, the Orléans family necropolis, the Renaissance belfry and the remains of Dreux Castle.",
    "kicker": "A town of counts, kings and ancient walls",
    "lead": "Dreux retains its medieval division between upper and lower town, with the Royal Chapel of Saint-Louis crowning the hill above.",
    "support": "The map opens beside the Royal Chapel of Saint-Louis; nearby points reflect Europe Explorer’s current geographic coverage.",
    "cta": "Explore Dreux on the map",
    "storyTitle": "From a comital fortress to the Orléans necropolis",
    "story": "Dreux grew around the medieval stronghold of the powerful Counts of Dreux. Parts of the defensive circuit survive, including stretches of wall, round towers and remains of the keep; the town still reads as an upper and lower city. Its most striking landmark is the Royal Chapel of Saint-Louis, erected in 1816 on the site of the former fortress. The original Neoclassical building was enlarged in a Gothic Revival style by Louis-Philippe after he became king. From 1830 it served as the necropolis of the House of Orléans, holding the tombs of King Louis-Philippe, Queen Marie-Amélie and other family members. Its interior contains stained glass created with the involvement of leading nineteenth-century artists. In the old town, the Renaissance belfry was built between 1512 and 1537 as the town hall and a symbol of civic liberties, while Saint-Pierre Church combines Gothic and Renaissance features. The park on the hill offers a broad view over the historic town.",
    "factLabel": "Did you know?",
    "fact": "Since 1830, the Royal Chapel of Saint-Louis has served as the Orléans family necropolis and contains the tomb of France’s last king, Louis-Philippe.",
    "imageAlt": "The Royal Chapel of Saint-Louis in Dreux, burial place of the Bourbon-Orléans family",
    "back": "Back to Centre-Val de Loire"
  },
  "es": {
    "locale": "es_ES",
    "region": "Centre-Val de Loire",
    "country": "Francia",
    "title": "Dreux – capilla real de Saint-Louis y fortificaciones medievales | Europe Explorer",
    "description": "Descubre la capilla real de Saint-Louis, la necrópolis de los Orleans, el campanario renacentista y los restos del castillo de Dreux.",
    "kicker": "Una ciudad de condes, reyes y antiguas murallas",
    "lead": "Dreux conserva la división medieval entre ciudad alta y baja, coronada por la capilla real de Saint-Louis.",
    "support": "El mapa se abre junto a la capilla real de Saint-Louis; los demás puntos reflejan la cobertura geográfica actual de Europe Explorer.",
    "cta": "Explorar Dreux en el mapa",
    "storyTitle": "De fortaleza condal a necrópolis de los Orleans",
    "story": "Dreux creció alrededor de la fortaleza medieval de los poderosos condes de Dreux. De aquel castillo quedan tramos de muralla, torres defensivas y parte del torreón; la ciudad todavía conserva su estructura de barrio alto y bajo. Su monumento más destacado es la capilla real de Saint-Louis, levantada en 1816 sobre el emplazamiento de la antigua fortaleza. El edificio, inicialmente neoclásico, fue ampliado en estilo neogótico por Luis Felipe después de convertirse en rey. Desde 1830 funciona como necrópolis de la casa de Orleans y alberga las tumbas del rey Luis Felipe, la reina María Amalia y otros miembros de la familia. El interior conserva vidrieras realizadas con la colaboración de destacados artistas del siglo XIX. En el casco antiguo también se encuentra el campanario renacentista, construido entre 1512 y 1537 como ayuntamiento y símbolo de las libertades municipales, además de la iglesia de Saint-Pierre, con elementos góticos y renacentistas. El parque de la colina ofrece una amplia vista sobre la ciudad histórica.",
    "factLabel": "¿Sabías que…?",
    "fact": "Desde 1830, la capilla de Saint-Louis es la necrópolis de los Orleans y alberga la tumba del último rey de Francia, Luis Felipe.",
    "imageAlt": "La capilla real de Saint-Louis en Dreux, necrópolis de la familia Borbón-Orleans",
    "back": "Volver a Centre-Val de Loire"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Centre-Val de Loire",
    "country": "France",
    "title": "Dreux – chapelle royale Saint-Louis et fortifications médiévales | Europe Explorer",
    "description": "Découvrez la chapelle royale Saint-Louis, la nécropole des Orléans, le beffroi Renaissance et les vestiges du château de Dreux.",
    "kicker": "Une ville de comtes, de rois et de vieilles murailles",
    "lead": "Dreux a conservé sa structure médiévale de ville haute et de ville basse, dominée par la chapelle royale Saint-Louis.",
    "support": "La carte s’ouvre près de la chapelle royale Saint-Louis ; les autres points reflètent la couverture géographique actuelle d’Europe Explorer.",
    "cta": "Explorer Dreux sur la carte",
    "storyTitle": "De la forteresse des comtes à la nécropole des Orléans",
    "story": "Dreux s’est développée autour de la forteresse médiévale des puissants comtes de Dreux. Des portions de remparts, des tours défensives et des vestiges du donjon rappellent encore le château ; la ville conserve sa distinction entre ville haute et ville basse. Son monument le plus remarquable est la chapelle royale Saint-Louis, édifiée en 1816 sur l’emplacement de l’ancienne forteresse. D’abord néoclassique, elle est agrandie dans un style néogothique par Louis-Philippe après son accession au trône. À partir de 1830, elle devient la nécropole de la maison d’Orléans et accueille les tombeaux du roi Louis-Philippe, de la reine Marie-Amélie et d’autres membres de la famille. Ses vitraux font appel à des artistes majeurs du XIXe siècle. Dans la vieille ville, le beffroi Renaissance, construit de 1512 à 1537 comme hôtel de ville et symbole des libertés communales, côtoie l’église Saint-Pierre, qui mêle éléments gothiques et Renaissance. Le parc sur la hauteur offre un vaste panorama sur la cité historique.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Depuis 1830, la chapelle Saint-Louis est la nécropole des Orléans et abrite le tombeau du dernier roi des Français, Louis-Philippe.",
    "imageAlt": "La chapelle royale Saint-Louis de Dreux, nécropole de la famille Bourbon-Orléans",
    "back": "Retour au Centre-Val de Loire"
  },
  "it": {
    "locale": "it_IT",
    "region": "Centre-Val de Loire",
    "country": "Francia",
    "title": "Dreux – cappella reale Saint-Louis e fortificazioni medievali | Europe Explorer",
    "description": "Scopri la cappella reale Saint-Louis, la necropoli degli Orléans, il beffroi rinascimentale e i resti del castello di Dreux.",
    "kicker": "Una città di conti, re e antiche mura",
    "lead": "Dreux conserva la struttura medievale di città alta e bassa, dominata dalla cappella reale Saint-Louis.",
    "support": "La mappa si apre accanto alla cappella reale Saint-Louis; gli altri punti riflettono l’attuale copertura geografica di Europe Explorer.",
    "cta": "Esplora Dreux sulla mappa",
    "storyTitle": "Dalla fortezza dei conti alla necropoli degli Orléans",
    "story": "Dreux si sviluppò attorno alla fortezza medievale dei potenti conti di Dreux. Del castello restano tratti di mura, torri difensive e parti del mastio; la città conserva ancora la distinzione tra città alta e bassa. Il monumento più riconoscibile è la cappella reale Saint-Louis, costruita nel 1816 sul sito dell’antica fortezza. L’edificio, inizialmente neoclassico, fu ampliato in stile neogotico da Luigi Filippo dopo la sua ascesa al trono. Dal 1830 è la necropoli della casa d’Orléans e custodisce le tombe del re Luigi Filippo, della regina Maria Amalia e di altri membri della famiglia. Gli interni sono arricchiti da vetrate realizzate con la collaborazione di importanti artisti del XIX secolo. Nel centro storico si trova anche il beffroi rinascimentale, costruito tra il 1512 e il 1537 come municipio e simbolo delle libertà comunali, oltre alla chiesa di Saint-Pierre con elementi gotici e rinascimentali. Il parco sulla collina offre una vista ampia sulla città storica.",
    "factLabel": "Lo sapevi?",
    "fact": "Dal 1830 la cappella Saint-Louis è la necropoli degli Orléans e ospita la tomba dell’ultimo re dei francesi, Luigi Filippo.",
    "imageAlt": "La cappella reale Saint-Louis a Dreux, necropoli della famiglia Borbone-Orléans",
    "back": "Torna al Centre-Val de Loire"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Centre-Val de Loire",
    "country": "Frankrijk",
    "title": "Dreux – de koninklijke kapel Saint-Louis en middeleeuwse vestingwerken | Europe Explorer",
    "description": "Ontdek de koninklijke kapel Saint-Louis, de necropolis van de Orléans, de renaissancebelforttoren en de resten van het kasteel van Dreux.",
    "kicker": "Een stad van graven, koningen en oude stadsmuren",
    "lead": "Dreux heeft de middeleeuwse indeling in boven- en benedenstad behouden, met de koninklijke kapel Saint-Louis op de heuvel.",
    "support": "De kaart opent bij de koninklijke kapel Saint-Louis; andere punten weerspiegelen de huidige geografische dekking van Europe Explorer.",
    "cta": "Ontdek Dreux op de kaart",
    "storyTitle": "Van grafelijke vesting tot necropolis van de Orléans",
    "story": "Dreux groeide rond de middeleeuwse vesting van de machtige graven van Dreux. Delen van de verdedigingsring zijn bewaard gebleven, waaronder stukken muur, ronde torens en resten van de donjon; de stad heeft nog altijd een boven- en benedenstad. Het opvallendste monument is de koninklijke kapel Saint-Louis, die in 1816 op de plek van de vroegere vesting werd gebouwd. Het oorspronkelijke neoclassicistische gebouw werd door Louis-Philippe na zijn troonsbestijging in neogotische stijl uitgebreid. Sinds 1830 dient de kapel als necropolis van het Huis Orléans en bevat zij de graven van koning Louis-Philippe, koningin Marie-Amélie en andere familieleden. Het interieur is versierd met glas-in-loodramen waaraan belangrijke kunstenaars uit de negentiende eeuw meewerkten. In de oude stad staat ook de renaissancebelforttoren, gebouwd tussen 1512 en 1537 als stadhuis en symbool van stedelijke vrijheden, naast de kerk Saint-Pierre met gotische en renaissancedetails. Het park op de heuvel biedt een breed uitzicht over de historische stad.",
    "factLabel": "Wist je dat?",
    "fact": "Sinds 1830 is de kapel Saint-Louis de familiegrafkerk van de Orléans en ligt er het graf van de laatste Franse koning, Louis-Philippe.",
    "imageAlt": "De koninklijke kapel Saint-Louis in Dreux, necropolis van de familie Bourbon-Orléans",
    "back": "Terug naar Centre-Val de Loire"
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
