import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/toulouse'
const DESTINATION_ID='fr-toulouse'
const CENTER={lat:'43.6045',lon:'1.4440',zoom:'16'}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Place_du_Capitole,_Toulouse.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Place_du_Capitole,_Toulouse.jpg","author":"kallerna","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":5300,"height":3675}
const REGION_PATH='/places/france/occitanie'
const COUNTRY_PATH='/places/france'
const ALIASES=["Toulouse","Tolosa","Toulouse, Haute-Garonne","Toulouse, Occitanie","Toulouse, France","Ville rose"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Occitanie",
    "country": "Francie",
    "title": "Toulouse – růžové město na břehu Garonny | Europe Explorer",
    "description": "Objevte Toulouse: náměstí Capitole, románskou baziliku Saint-Sernin a klášter jakobínů.",
    "kicker": "Ville rose mezi řekou a historií",
    "lead": "Toulouse spojuje cihlovou architekturu, středověké poutní dědictví a živé centrum na břehu Garonny.",
    "support": "Mapa vás zavede na Place du Capitole, k Saint-Sernin, klášteru jakobínů i na nábřeží řeky.",
    "cta": "Prozkoumat Toulouse na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Městští konšelé rozhodli o stavbě společné radnice roku 1190; z ní se vyvinul dnešní Capitole.",
    "storyTitle": "Cihly, poutníci a městská samospráva",
    "imageAlt": "Place du Capitole s historickou radnicí v Toulouse",
    "story": "Toulouse se přezdívá Ville rose podle cihel, které barví fasády centra do růžových odstínů. Na Garonně bylo město sídlem hrabat a později obchodním centrem známým barvivem pastel. Na Place du Capitole stojí radnice; její příběh začal roku 1190 rozhodnutím konšelů postavit společný dům. Nedaleko se zvedá bazilika Saint-Sernin, románská stavba budovaná od 11. do 13. století nad hrobem svatého Saturnina. Jako zastávka na cestě do Santiaga de Compostela je součástí světového dědictví UNESCO. Klášter jakobínů, založený dominikány ve 13. století, ukazuje další podobu středověkého města. Jeho kostel překvapí dvojlodím a klenbou ve tvaru palmy. Mezi památkami se otevírají uličky, dvory a nábřeží Garonny. Toulouse propojuje cihlovou architekturu, obchod, poutníky i městskou samosprávu.",
    "back": "Zpět do Occitanie"
  },
  "de": {
    "locale": "de_DE",
    "region": "Occitanie",
    "country": "Frankreich",
    "title": "Toulouse – die rosa Stadt an der Garonne | Europe Explorer",
    "description": "Entdecken Sie Toulouse: Place du Capitole, die Basilika Saint-Sernin und das Jakobinerkloster.",
    "kicker": "Ville rose zwischen Fluss und Geschichte",
    "lead": "Toulouse verbindet Ziegelarchitektur, mittelalterliches Pilgererbe und ein lebendiges Zentrum an der Garonne.",
    "support": "Die Karte führt zum Place du Capitole, zur Basilika Saint-Sernin, zum Jakobinerkloster und ans Flussufer.",
    "cta": "Toulouse auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "1190 beschlossen die städtischen Konsuln den Bau eines gemeinsamen Rathauses – der Ursprung des Capitole.",
    "storyTitle": "Ziegel, Pilger und städtische Selbstverwaltung",
    "imageAlt": "Place du Capitole mit dem historischen Rathaus in Toulouse",
    "story": "Toulouse heißt Ville rose nach den Ziegeln, die der Altstadt rosa Fassaden geben. An der Garonne war die Stadt Sitz der Grafen und später Handelszentrum für den Farbstoff Pastell. Am Place du Capitole steht das Rathaus; seine Geschichte begann 1190 mit dem Beschluss der Konsuln, ein gemeinsames Haus zu errichten. Die Basilika Saint-Sernin entstand vom 11. bis zum 13. Jahrhundert über dem Grab des heiligen Saturninus. Als Station auf dem Jakobsweg gehört sie zum UNESCO-Welterbe. Das Dominikanerkloster der Jakobiner aus dem 13. Jahrhundert zeigt eine andere Seite des mittelalterlichen Toulouse. Seine Kirche besitzt zwei Schiffe und ein Gewölbe, das an eine Palme erinnert. Dazwischen liegen Gassen, Höfe und Flusswege. Toulouse erzählt von Ziegeln, Handel, Pilgern und städtischem Leben.",
    "back": "Zurück nach Occitanie"
  },
  "en": {
    "locale": "en_US",
    "region": "Occitanie",
    "country": "France",
    "title": "Toulouse – the Pink City on the Garonne | Europe Explorer",
    "description": "Discover Toulouse: Place du Capitole, the Basilica of Saint-Sernin and the Jacobins Convent.",
    "kicker": "The Pink City between river and history",
    "lead": "Toulouse brings together brick architecture, medieval pilgrimage heritage and a lively centre on the Garonne.",
    "support": "The map guides you to Place du Capitole, Saint-Sernin, the Jacobins Convent and the riverbanks.",
    "cta": "Explore Toulouse on the map",
    "factLabel": "Did you know?",
    "fact": "In 1190, the city consuls decided to build a common house, the origin of today’s Capitole.",
    "storyTitle": "Brick, pilgrims and civic life",
    "imageAlt": "Place du Capitole and the historic town hall in Toulouse",
    "story": "Toulouse is called the Ville rose, the Pink City, for its warm brick façades. On the Garonne, it was a medieval seat of counts and later a trading centre linked to pastel, a blue dye. The Capitole on the central square serves as city hall; its story began in 1190 when the city’s consuls decided to build a common house. Nearby, the Basilica of Saint-Sernin rose between the 11th and 13th centuries over the tomb of Saint Saturnin. As a stop on the Way of St James, it is part of UNESCO World Heritage. The 13th-century Jacobins Convent offers another view of medieval Toulouse. Its church has a double nave and a vault supported by a palm-shaped column. Streets, courtyards and riverbanks link the landmarks. Toulouse brings together brick, trade, pilgrimage and civic life.",
    "back": "Back to Occitanie"
  },
  "es": {
    "locale": "es_ES",
    "region": "Occitanie",
    "country": "Francia",
    "title": "Toulouse – la ciudad rosa junto al Garona | Europe Explorer",
    "description": "Descubre Toulouse: Place du Capitole, la basílica de Saint-Sernin y el convento de los Jacobinos.",
    "kicker": "La ciudad rosa entre río e historia",
    "lead": "Toulouse reúne arquitectura de ladrillo, herencia medieval de peregrinación y un centro vivo junto al Garona.",
    "support": "El mapa te guía a Place du Capitole, Saint-Sernin, el convento de los Jacobinos y las riberas.",
    "cta": "Explorar Toulouse en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "En 1190, los cónsules decidieron construir una casa común, origen del actual Capitole.",
    "storyTitle": "Ladrillo, peregrinos y vida municipal",
    "imageAlt": "Place du Capitole y el histórico ayuntamiento de Toulouse",
    "story": "Toulouse, llamada Ville rose por sus fachadas de ladrillo rosado, se encuentra junto al Garona. Fue sede de los condes medievales y después un centro comercial ligado al pastel, tinte azul vegetal. En la Place du Capitole está el ayuntamiento; su historia comenzó en 1190, cuando los cónsules decidieron construir una casa común. La basílica de Saint-Sernin se levantó entre los siglos XI y XIII sobre la tumba de san Saturnino. Como etapa del Camino de Santiago, forma parte del Patrimonio Mundial de la UNESCO. El convento de los Jacobinos, fundado por los dominicos en el siglo XIII, muestra otra faceta de la ciudad medieval. Su iglesia tiene doble nave y una columna abovedada como una palmera. Calles y patios llevan hasta el río. Toulouse reúne ladrillo, comercio, peregrinación y vida cívica.",
    "back": "Volver a Occitanie"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Occitanie",
    "country": "France",
    "title": "Toulouse – la Ville rose au bord de la Garonne | Europe Explorer",
    "description": "Découvrez Toulouse : place du Capitole, basilique Saint-Sernin et couvent des Jacobins.",
    "kicker": "La Ville rose entre fleuve et histoire",
    "lead": "Toulouse associe architecture de brique, héritage des pèlerinages médiévaux et centre vivant sur la Garonne.",
    "support": "La carte mène à la place du Capitole, à Saint-Sernin, au couvent des Jacobins et aux berges.",
    "cta": "Explorer Toulouse sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "En 1190, les capitouls décident de construire une maison commune, à l’origine du Capitole.",
    "storyTitle": "Brique, pèlerins et vie municipale",
    "imageAlt": "La place du Capitole et l’hôtel de ville historique de Toulouse",
    "story": "Toulouse est surnommée Ville rose pour ses façades de brique. Au bord de la Garonne, elle fut le siège des comtes, puis un centre marchand lié au pastel, teinture bleue. Sur la place du Capitole se trouve l’hôtel de ville ; son histoire remonte à 1190, quand les capitouls décident de bâtir une maison commune. La basilique Saint-Sernin s’élève du XIe au XIIIe siècle au-dessus du tombeau de saint Saturnin. Étape des chemins de Saint-Jacques, elle figure au patrimoine mondial UNESCO. Le couvent des Jacobins, fondé par les dominicains au XIIIe siècle, montre le Toulouse médiéval. Son église possède une double nef et une voûte portée par une colonne en forme de palmier. Ruelles, cours et berges relient ces monuments. Toulouse raconte la brique, le commerce, les pèlerins et la vie civique.",
    "back": "Retour à Occitanie"
  },
  "it": {
    "locale": "it_IT",
    "region": "Occitanie",
    "country": "Francia",
    "title": "Toulouse – la città rosa sulla Garonna | Europe Explorer",
    "description": "Scopri Toulouse: Place du Capitole, basilica di Saint-Sernin e convento dei Giacobini.",
    "kicker": "La città rosa tra fiume e storia",
    "lead": "Toulouse unisce architettura in mattoni, eredità dei pellegrinaggi medievali e un centro vivo sulla Garonna.",
    "support": "La mappa conduce a Place du Capitole, Saint-Sernin, al convento dei Giacobini e alle rive.",
    "cta": "Esplora Toulouse sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 1190 i consoli decisero di costruire una casa comune, origine dell’attuale Capitole.",
    "storyTitle": "Mattoni, pellegrini e vita civica",
    "imageAlt": "Place du Capitole e il municipio storico di Toulouse",
    "story": "Toulouse è detta Ville rose per i mattoni rosa delle facciate. Sulla Garonna fu sede dei conti e poi centro commerciale legato al pastello, pianta usata per ottenere una tinta blu. Sulla Place du Capitole si trova il municipio; la sua storia iniziò nel 1190, quando i consoli decisero di costruire una casa comune. La basilica di Saint-Sernin fu edificata tra l’XI e il XIII secolo sopra la tomba di san Saturnino. Come tappa del Cammino di Santiago, è patrimonio mondiale UNESCO. Il convento dei Giacobini, fondato dai domenicani nel XIII secolo, mostra un altro volto della città medievale. La chiesa ha doppia navata e una volta sostenuta da una colonna simile a una palma. Vicoli, cortili e rive del fiume collegano questi luoghi. Toulouse unisce mattoni, commercio, pellegrinaggi e vita civica.",
    "back": "Torna a Occitanie"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Occitanie",
    "country": "Frankrijk",
    "title": "Toulouse – de roze stad aan de Garonne | Europe Explorer",
    "description": "Ontdek Toulouse: Place du Capitole, de basiliek Saint-Sernin en het Jacobijnenklooster.",
    "kicker": "De roze stad tussen rivier en geschiedenis",
    "lead": "Toulouse verbindt baksteenarchitectuur, middeleeuws pelgrimserfgoed en een levendig centrum aan de Garonne.",
    "support": "De kaart leidt naar Place du Capitole, Saint-Sernin, het Jacobijnenklooster en de rivieroevers.",
    "cta": "Ontdek Toulouse op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "In 1190 besloten de stadsconsuls een gemeenschappelijk huis te bouwen, de oorsprong van het Capitole.",
    "storyTitle": "Baksteen, pelgrims en stadsleven",
    "imageAlt": "Place du Capitole en het historische stadhuis van Toulouse",
    "story": "Toulouse heet Ville rose door de roze bakstenen gevels. Aan de Garonne was het een residentie van graven en later een handelsstad die bekend werd door pastel, blauwe verfplant. Op de Place du Capitole staat het stadhuis; de geschiedenis begon in 1190 toen de stadsconsuls een gemeenschappelijk huis besloten te bouwen. De basiliek Saint-Sernin werd tussen de elfde en dertiende eeuw gebouwd boven het graf van Saturninus. Als halte op de pelgrimsroute naar Santiago maakt zij deel uit van het UNESCO-Werelderfgoed. Het dominicanenklooster van de Jacobijnen uit de dertiende eeuw toont middeleeuws Toulouse. De kerk heeft twee beuken en een gewelf op een palmvormige zuil. Stegen, pleinen en rivierpaden verbinden de monumenten. Toulouse vertelt over baksteen, handel, pelgrims en stadsbestuur.",
    "back": "Terug naar Occitanie"
  }
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const style="\n@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');\n:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}\n@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}\n@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n"

export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const cityName='Toulouse';const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'image':PHOTO.src,'containedInPlace':{'@type':'AdministrativeArea','name':t.region+', '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':t.region,'addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}]};const breadcrumb='<div class="crumb"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> › <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> › '+esc(cityName)+'</div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} ↗</a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="license">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story"><article><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section><section>${discovery}</section></main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${REGION_PATH}">${esc(t.back)}</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
