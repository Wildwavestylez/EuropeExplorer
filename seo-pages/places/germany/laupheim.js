import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/laupheim'
const DESTINATION_ID='de-laupheim'
const CENTER={lat:'48.2274',lon:'9.8847',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Schloss_Gro%C3%9Flaupheim.jpg?width=1800","filePage":"https://commons.wikimedia.org/wiki/File:Schloss_Gro%C3%9Flaupheim.jpg","author":"Looniverse","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"}
const REGION_PATH='/places/germany/baden-wuerttemberg'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bádensko-Württembersko",
    "country": "Německo",
    "title": "Laupheim – zámek, barokní zahrady a příběh židovského života | Europe Explorer",
    "description": "Objevte Laupheim v Horním Švábsku: zámek Großlaupheim, muzeum společné křesťansko-židovské historie, Rosengarten a významné osobnosti města.",
    "kicker": "Bádensko-Württembersko · Horní Švábsko",
    "lead": "Laupheim spojuje barokní zámecký areál, zelené zahrady a hluboký příběh soužití křesťanské a židovské komunity, který formoval město po staletí.",
    "support": "Prozkoumejte zámek Großlaupheim, historické centrum, kostely i okolní místa na mapě Europe Exploreru.",
    "cta": "Objevit Laupheim na mapě",
    "storyTitle": "Město, jehož příběh utvářely dvě komunity",
    "story": "Laupheim je v listinách doložen už roku 778 a patří k nejstarším zaznamenaným sídlům Horního Švábska. Dominantou města je zámecký soubor Großlaupheim, jehož historické budovy dnes hostí kulturní centrum, archiv i muzeum. Výraznou část místní identity tvoří židovská historie: od počátku 18. století se zde rozvíjela komunita, která v 19. století patřila k největším ve Württembersku a podílela se na obchodu, řemeslech i veřejném životě. Laupheim je rodištěm filmového průkopníka Carla Laemmleho a umělce Friedricha Adlera. Soužití bylo násilně zničeno nacistickou perzekucí, pogromem roku 1938 a deportacemi v roce 1942. Muzeum dějin křesťanů a Židů v zámku i pamětní místa dnes pomáhají obnovovat příběh, který byl dlouho vytěsňován. Zámecký park a růžová zahrada připomínají barokní tvář města.",
    "factLabel": "Věděli jste?",
    "fact": "Laupheim byl v 19. století domovem největší židovské obce ve Württemberském království.",
    "imageAlt": "Zámek Großlaupheim, historický zámecký areál v Laupheimu",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "region": "Baden-Württemberg",
    "country": "Deutschland",
    "title": "Laupheim – Schloss, Barockgärten und jüdische Stadtgeschichte | Europe Explorer",
    "description": "Entdecke Laupheim in Oberschwaben: Schloss Großlaupheim, das Museum zur christlich-jüdischen Geschichte, Rosengarten und prägende Persönlichkeiten.",
    "kicker": "Baden-Württemberg · Oberschwaben",
    "lead": "Laupheim vereint ein barockes Schlossensemble, grüne Gärten und die bewegte Geschichte des Zusammenlebens von christlicher und jüdischer Gemeinde.",
    "support": "Entdecke Schloss Großlaupheim, die historische Stadt, Kirchen und weitere Orte auf der Europe-Explorer-Karte.",
    "cta": "Laupheim auf der Karte entdecken",
    "storyTitle": "Eine Stadt, geprägt von zwei Gemeinschaften",
    "story": "Laupheim ist 778 urkundlich erwähnt und gehört zu den frühesten Orten Oberschwabens. Schloss Großlaupheim prägt das Stadtbild; heute beherbergt es Kulturhaus, Stadtarchiv und Museum. Die jüdische Geschichte ist zentral: Seit dem frühen 18. Jahrhundert entwickelte sich hier eine Gemeinde, die im 19. Jahrhundert zu den größten Württembergs gehörte und Handel, Handwerk und das öffentliche Leben mitprägte. Laupheim ist Geburtsstadt des Film-Pioniers Carl Laemmle und des Jugendstilkünstlers Friedrich Adler. Die Gemeinschaft wurde durch NS-Verfolgung, Pogrom 1938 und Deportationen 1942 gewaltsam zerstört. Das Museum zur Geschichte von Christen und Juden und lokale Gedenkorte machen die lange verdrängte Geschichte heute sichtbar.",
    "factLabel": "Schon gewusst?",
    "fact": "Im 19. Jahrhundert beherbergte Laupheim die größte jüdische Gemeinde im Königreich Württemberg.",
    "imageAlt": "Schloss Großlaupheim, das historische Schlossensemble in Laupheim",
    "back": "Zurück zu Deutschland"
  },
  "en": {
    "locale": "en_US",
    "region": "Baden-Württemberg",
    "country": "Germany",
    "title": "Laupheim – a castle, Baroque gardens and Jewish heritage | Europe Explorer",
    "description": "Discover Laupheim in Upper Swabia: Schloss Großlaupheim, its museum of Christian-Jewish history, rose gardens and notable local figures.",
    "kicker": "Baden-Württemberg · Upper Swabia",
    "lead": "Laupheim brings together a Baroque castle complex, leafy gardens and the layered story of Christian and Jewish communities that shaped the town for centuries.",
    "support": "Explore Schloss Großlaupheim, the historic town, churches and nearby places on the Europe Explorer map.",
    "cta": "Explore Laupheim on the map",
    "storyTitle": "A town shaped by two communities",
    "story": "Laupheim is documented as early as 778 and is among Upper Swabia’s earliest recorded settlements. Its landmark, Schloss Großlaupheim, is a historic complex that now houses a cultural centre, archive and museum. Jewish heritage is central to the town’s identity: a community grew here from the early eighteenth century and became one of Württemberg’s largest in the nineteenth, contributing to trade, crafts and civic life. Laupheim is the birthplace of film pioneer Carl Laemmle and Art Nouveau artist Friedrich Adler. This shared life was violently broken by Nazi persecution, the 1938 pogrom and deportations in 1942. The Museum of the History of Christians and Jews in the castle and local memorial sites help restore a story long pushed out of public memory.",
    "factLabel": "Did you know?",
    "fact": "In the nineteenth century, Laupheim was home to the largest Jewish community in the Kingdom of Württemberg.",
    "imageAlt": "Schloss Großlaupheim, the historic castle complex in Laupheim",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "region": "Baden-Wurtemberg",
    "country": "Alemania",
    "title": "Laupheim – castillo, jardines barrocos y memoria judía | Europe Explorer",
    "description": "Descubre Laupheim, en la Alta Suabia: el castillo Großlaupheim, su museo de historia cristiano-judía, el jardín de rosas y figuras destacadas.",
    "kicker": "Baden-Wurtemberg · Alta Suabia",
    "lead": "Laupheim reúne un conjunto palaciego barroco, jardines frondosos y la historia compleja de las comunidades cristiana y judía que marcaron la ciudad durante siglos.",
    "support": "Explora el castillo Großlaupheim, el centro histórico, las iglesias y otros lugares cercanos en el mapa de Europe Explorer.",
    "cta": "Explorar Laupheim en el mapa",
    "storyTitle": "Una ciudad marcada por dos comunidades",
    "story": "Laupheim aparece documentada ya en 778 y figura entre los asentamientos más antiguos de la Alta Suabia. Su emblema es el castillo Großlaupheim, un conjunto histórico que hoy alberga un centro cultural, archivo y museo. La historia judía es esencial para la identidad local: desde comienzos del siglo XVIII creció aquí una comunidad que en el XIX fue una de las mayores de Württemberg y contribuyó al comercio, los oficios y la vida pública. Laupheim es el lugar de nacimiento del pionero del cine Carl Laemmle y del artista modernista Friedrich Adler. Esta convivencia fue destruida por la persecución nazi, el pogromo de 1938 y las deportaciones de 1942. Hoy, el museo de historia cristiano-judía del castillo y los lugares de memoria recuperan una historia que quedó silenciada.",
    "factLabel": "¿Sabías que…?",
    "fact": "En el siglo XIX, Laupheim albergó la mayor comunidad judía del Reino de Württemberg.",
    "imageAlt": "Castillo Großlaupheim, conjunto histórico del castillo en Laupheim",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bade-Wurtemberg",
    "country": "Allemagne",
    "title": "Laupheim – château, jardins baroques et mémoire juive | Europe Explorer",
    "description": "Découvrez Laupheim en Haute-Souabe : le château Großlaupheim, son musée d’histoire judéo-chrétienne, la roseraie et ses personnalités marquantes.",
    "kicker": "Bade-Wurtemberg · Haute-Souabe",
    "lead": "Laupheim associe un ensemble castral baroque, des jardins verdoyants et l’histoire complexe des communautés chrétienne et juive qui ont façonné la ville pendant des siècles.",
    "support": "Explorez le château Großlaupheim, le centre historique, les églises et les environs sur la carte Europe Explorer.",
    "cta": "Explorer Laupheim sur la carte",
    "storyTitle": "Une ville façonnée par deux communautés",
    "story": "Laupheim est mentionnée dès 778 et figure parmi les premiers lieux de Haute-Souabe attestés par écrit. Son emblème est le château Großlaupheim, un ensemble historique qui accueille aujourd’hui un centre culturel, des archives et un musée. L’héritage juif est essentiel : dès le début du XVIIIe siècle, une communauté s’y développa et devint au XIXe siècle l’une des plus importantes du Wurtemberg, contribuant au commerce, à l’artisanat et à la vie publique. Laupheim est la ville natale du pionnier du cinéma Carl Laemmle et de l’artiste Art nouveau Friedrich Adler. Cette coexistence fut détruite par les persécutions nazies, le pogrom de 1938 et les déportations de 1942. Le musée judéo-chrétien du château et les lieux de mémoire rendent visible une histoire longtemps occultée.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Au XIXe siècle, Laupheim abritait la plus grande communauté juive du royaume de Wurtemberg.",
    "imageAlt": "Château Großlaupheim, ensemble historique du château à Laupheim",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "region": "Baden-Württemberg",
    "country": "Germania",
    "title": "Laupheim – castello, giardini barocchi e memoria ebraica | Europe Explorer",
    "description": "Scopri Laupheim nell’Alta Svevia: il castello Großlaupheim, il museo della storia cristiano-ebraica, il roseto e personalità illustri.",
    "kicker": "Baden-Württemberg · Alta Svevia",
    "lead": "Laupheim unisce un complesso castellano barocco, giardini rigogliosi e la storia articolata delle comunità cristiana ed ebraica che hanno plasmato la città per secoli.",
    "support": "Esplora il castello Großlaupheim, il centro storico, le chiese e i luoghi vicini sulla mappa di Europe Explorer.",
    "cta": "Esplora Laupheim sulla mappa",
    "storyTitle": "Una città plasmata da due comunità",
    "story": "Laupheim è citata in un documento del 778 e figura tra i più antichi insediamenti dell’Alta Svevia. Il suo simbolo è Schloss Großlaupheim, un complesso storico che oggi ospita un centro culturale, l’archivio e un museo. La storia ebraica è centrale nell’identità locale: dall’inizio del XVIII secolo si sviluppò qui una comunità che nell’Ottocento divenne una delle più grandi del Württemberg e contribuì al commercio, ai mestieri e alla vita pubblica. Laupheim è la città natale del pioniere del cinema Carl Laemmle e dell’artista Jugendstil Friedrich Adler. Questa convivenza fu spezzata dalla persecuzione nazista, dal pogrom del 1938 e dalle deportazioni del 1942. Il museo di storia cristiano-ebraica nel castello e i luoghi della memoria riportano alla luce una vicenda a lungo rimossa.",
    "factLabel": "Lo sapevi?",
    "fact": "Nel XIX secolo Laupheim ospitava la più grande comunità ebraica del Regno del Württemberg.",
    "imageAlt": "Schloss Großlaupheim, complesso storico del castello a Laupheim",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Baden-Württemberg",
    "country": "Duitsland",
    "title": "Laupheim – kasteel, baroktuinen en Joods erfgoed | Europe Explorer",
    "description": "Ontdek Laupheim in Opper-Zwaben: Schloss Großlaupheim, het museum over christelijk-Joodse geschiedenis, de rozentuin en bekende inwoners.",
    "kicker": "Baden-Württemberg · Opper-Zwaben",
    "lead": "Laupheim brengt een barok kasteelcomplex, groene tuinen en het gelaagde verhaal van christelijke en Joodse gemeenschappen samen, die de stad eeuwenlang vormden.",
    "support": "Verken Schloss Großlaupheim, de historische stad, kerken en plaatsen in de omgeving op de Europe Explorer-kaart.",
    "cta": "Ontdek Laupheim op de kaart",
    "storyTitle": "Een stad gevormd door twee gemeenschappen",
    "story": "Laupheim wordt al in 778 genoemd en behoort tot de oudste schriftelijk vastgelegde plaatsen in Opper-Zwaben. Schloss Großlaupheim is het herkenningspunt van de stad; het historische complex huisvest nu een cultuurcentrum, stadsarchief en museum. De Joodse geschiedenis is essentieel: vanaf de achttiende eeuw groeide hier een gemeenschap die in de negentiende eeuw tot de grootste van Württemberg behoorde en handel en openbaar leven beïnvloedde. Laupheim is de geboorteplaats van filmpionier Carl Laemmle en Jugendstilkunstenaar Friedrich Adler. Deze samenleving werd vernietigd door nazi-vervolging, de pogrom van 1938 en deportaties in 1942. Het museum voor christelijk-Joodse geschiedenis en gedenkplaatsen maken dit lang verdrongen verhaal weer zichtbaar.",
    "factLabel": "Wist je dat?",
    "fact": "In de negentiende eeuw was Laupheim de thuisbasis van de grootste Joodse gemeenschap in het koninkrijk Württemberg.",
    "imageAlt": "Schloss Großlaupheim, het historische kasteelcomplex in Laupheim",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params?.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Laupheim','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'Baden-Württemberg, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Laupheim','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Laupheim</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:36px}.hero h1{letter-spacing:-1.7px}.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.story{padding-top:42px}}@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}
</style></head><body><main class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✦</span><span>EUROPE EXPLORER<span class="brand-light">/ PLACES</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><p class="kicker">${esc(t.kicker)}</p><h1>Laupheim</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${esc(t.imageAlt)}" width="1600" height="1200" fetchpriority="high"><figcaption class="photo-credit">Foto: <a href="${PHOTO.filePage}" rel="noopener noreferrer">Wikimedia Commons</a> · ${esc(PHOTO.author)} · <a href="${PHOTO.licenseUrl}" rel="noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story"><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></section>${discovery}<footer class="foot"><span>EUROPE EXPLORER · DESTINATION GUIDE</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)}</a></footer></main></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=3600'}})}
