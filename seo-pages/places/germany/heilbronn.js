import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/heilbronn'
const DESTINATION_ID='de-heilbronn'
const CENTER={lat:'49.1402',lon:'9.2186',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://upload.wikimedia.org/wikipedia/commons/3/3f/Heilbronn_Kilian_Church_01082010.JPG","filePage":"https://commons.wikimedia.org/wiki/File:Heilbronn_Kilian_Church_01082010.JPG","author":"Zonk43","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/File:Heilbronn_Kilian_Church_01082010.JPG"}
const REGION_PATH='/places/germany/baden-wuerttemberg'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bádensko-Württembersko",
    "country": "Německo",
    "title": "Heilbronn – gotická Kilianskirche, Neckar a vinařská tradice | Europe Explorer",
    "description": "Objevte Heilbronn: ikonickou Kilianskirche, renesanční radnici s orlojem, Käthchenhaus i vinice nad Neckarem.",
    "kicker": "Bádensko-Württembersko · historické město na Neckaru",
    "lead": "Heilbronn spojuje gotickou siluetu Kilianskirche, renesanční radnici a živou vinařskou krajinu podél Neckaru. Jeho příběh sahá do raného středověku, ale město umí překvapit i současnou energií.",
    "support": "Prozkoumejte historické centrum, Kilianskirche, Marktplatz, radnici i nábřeží Neckaru na mapě Europe Exploreru.",
    "cta": "Objevit Heilbronn na mapě",
    "storyTitle": "Město pramene, řeky a kamenné věže",
    "story": "Heilbronn je písemně doložen už roku 741; jeho jméno se odvozuje od pramene, kolem něhož se rozvíjelo franské sídlo. Roku 1281 udělil Rudolf I. městu práva a o půl století později získalo privilegium upravovat tok Neckaru a zřídit přístav. Kilianskirche, jejíž nejstarší části pocházejí ze 13. století, korunuje osmiboká věž Hanse Schweinera dokončená roku 1529. Na Marktplatz stojí radnice s renesanční fasádou a astronomickými hodinami z let 1579–1580; nedaleký Käthchenhaus připomíná gotické měšťanské domy 14. století. Město těžce zasáhlo bombardování 4. prosince 1944 a jeho centrum bylo po válce obnoveno. Dnešní Heilbronn zůstává spojen s Neckarem, divadlem, vědou i vinicemi na okolních svazích.",
    "factLabel": "Věděli jste?",
    "fact": "Osmiboká věž Kilianskirche, dokončená roku 1529, patří k nejvýraznějším raně renesančním dílům severně od Alp.",
    "imageAlt": "Kostel Kilianskirche s charakteristickou věží v Heilbronnu",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "region": "Baden-Württemberg",
    "country": "Deutschland",
    "title": "Heilbronn – Kilianskirche, Neckar und Weinlandschaft | Europe Explorer",
    "description": "Entdecke Heilbronn mit der markanten Kilianskirche, dem Renaissance-Rathaus mit astronomischer Uhr, dem Käthchenhaus und den Weinbergen am Neckar.",
    "kicker": "Baden-Württemberg · historische Stadt am Neckar",
    "lead": "Heilbronn verbindet die gotische Silhouette der Kilianskirche mit einem Renaissance-Rathaus und einer lebendigen Weinlandschaft am Neckar. Die Geschichte reicht bis ins frühe Mittelalter zurück – zugleich überrascht die Stadt mit moderner Energie.",
    "support": "Erkunde Altstadt, Kilianskirche, Marktplatz, Rathaus und Neckarufer auf der Europe-Explorer-Karte.",
    "cta": "Heilbronn auf der Karte entdecken",
    "storyTitle": "Eine Stadt zwischen Quelle, Fluss und steinernem Turm",
    "story": "Heilbronn ist bereits 741 urkundlich erwähnt; der Name geht auf eine Quelle zurück, um die sich ein fränkischer Königshof entwickelte. 1281 verlieh Rudolf I. der Siedlung Stadtrecht. Gut fünfzig Jahre später erhielt die Reichsstadt das Privileg, den Neckar aufzustauen und einen Hafen anzulegen. Die Kilianskirche mit ihren ältesten Teilen aus dem 13. Jahrhundert erhielt durch Hans Schweiner einen außergewöhnlichen achteckigen Turm, der 1529 vollendet wurde. Am Marktplatz stehen das Rathaus mit Renaissancefassade und die astronomische Kunstuhr von 1579/80; das Käthchenhaus erzählt von den steinernen Bürgerhäusern des 14. Jahrhunderts. Die Bombardierung vom 4. Dezember 1944 zerstörte große Teile der Innenstadt, die nach dem Krieg wiederaufgebaut wurde. Heute prägen Neckar, Kultur, Wissenschaft und Weinberge das Bild der Stadt.",
    "factLabel": "Schon gewusst?",
    "fact": "Der 1529 vollendete achteckige Turm der Kilianskirche gilt als herausragendes Werk der Frührenaissance nördlich der Alpen.",
    "imageAlt": "Die Kilianskirche mit ihrem markanten Turm in Heilbronn",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_US",
    "region": "Baden-Württemberg",
    "country": "Germany",
    "title": "Heilbronn – the Kilianskirche, the Neckar and wine country | Europe Explorer",
    "description": "Explore Heilbronn: its landmark Kilianskirche, Renaissance town hall and astronomical clock, Käthchenhaus and vineyards above the Neckar.",
    "kicker": "Baden-Württemberg · historic city on the Neckar",
    "lead": "Heilbronn brings together the Gothic silhouette of the Kilianskirche, a Renaissance town hall and a living wine landscape along the Neckar. Its story reaches back to the early Middle Ages, while the city has a distinctly contemporary energy.",
    "support": "Explore the old town, Kilianskirche, Marktplatz, town hall and Neckar riverside on the Europe Explorer map.",
    "cta": "Discover Heilbronn on the map",
    "storyTitle": "A city of a spring, a river and a remarkable tower",
    "story": "Heilbronn is documented as early as 741; its name refers to a spring around which a Frankish royal estate developed. Rudolf I granted it town rights in 1281, and a little over fifty years later the city received the privilege to regulate the Neckar and establish a harbour. The Kilianskirche, whose oldest parts date from the 13th century, is crowned by Hans Schweiner’s unusual octagonal tower, completed in 1529. On the Marktplatz, the town hall combines a Renaissance façade with an astronomical clock made in 1579–1580; nearby, the Käthchenhaus preserves the character of a 14th-century stone burgher’s house. Bombing on 4 December 1944 devastated much of the centre, which was rebuilt after the war. Today the Neckar, culture, science and vineyards on the surrounding slopes remain central to Heilbronn’s identity.",
    "factLabel": "Did you know?",
    "fact": "Completed in 1529, the octagonal tower of the Kilianskirche is a landmark work of early Renaissance architecture north of the Alps.",
    "imageAlt": "The Kilianskirche and its distinctive tower in Heilbronn",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "region": "Baden-Wurtemberg",
    "country": "Alemania",
    "title": "Heilbronn – la iglesia de San Kilian, el Neckar y los viñedos | Europe Explorer",
    "description": "Descubre Heilbronn: la iglesia de San Kilian, el ayuntamiento renacentista con reloj astronómico, la Käthchenhaus y los viñedos junto al Neckar.",
    "kicker": "Baden-Wurtemberg · ciudad histórica a orillas del Neckar",
    "lead": "Heilbronn reúne la silueta gótica de la iglesia de San Kilian, un ayuntamiento renacentista y un paisaje vitivinícola junto al Neckar. Su historia se remonta a la Alta Edad Media, aunque la ciudad también transmite una energía muy actual.",
    "support": "Explora el casco antiguo, la iglesia de San Kilian, Marktplatz, el ayuntamiento y la ribera del Neckar en el mapa de Europe Explorer.",
    "cta": "Descubrir Heilbronn en el mapa",
    "storyTitle": "Una ciudad entre un manantial, un río y una torre singular",
    "story": "Heilbronn aparece documentada ya en 741; su nombre alude a un manantial alrededor del cual se desarrolló una residencia real franca. Rodolfo I le concedió derechos urbanos en 1281 y, algo más de cincuenta años después, la ciudad obtuvo el privilegio de regular el Neckar y construir un puerto. La iglesia de San Kilian, cuyos elementos más antiguos datan del siglo XIII, está coronada por la extraordinaria torre octogonal de Hans Schweiner, terminada en 1529. En Marktplatz se alza el ayuntamiento, con fachada renacentista y un reloj astronómico de 1579–1580; cerca, la Käthchenhaus conserva el carácter de una casa burguesa de piedra del siglo XIV. El bombardeo del 4 de diciembre de 1944 destruyó gran parte del centro, reconstruido después de la guerra. Hoy el río, la cultura, la ciencia y los viñedos siguen definiendo Heilbronn.",
    "factLabel": "¿Sabías que…?",
    "fact": "La torre octogonal de la iglesia de San Kilian, terminada en 1529, es una obra destacada del primer Renacimiento al norte de los Alpes.",
    "imageAlt": "La iglesia de San Kilian y su característica torre en Heilbronn",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bade-Wurtemberg",
    "country": "Allemagne",
    "title": "Heilbronn – l’église Saint-Kilian, le Neckar et les vignobles | Europe Explorer",
    "description": "Découvrez Heilbronn : l’église Saint-Kilian, l’hôtel de ville Renaissance et son horloge astronomique, la Käthchenhaus et les coteaux viticoles du Neckar.",
    "kicker": "Bade-Wurtemberg · ville historique sur le Neckar",
    "lead": "Heilbronn associe la silhouette gothique de l’église Saint-Kilian, un hôtel de ville Renaissance et un paysage viticole vivant le long du Neckar. Son histoire remonte au haut Moyen Âge, mais la ville possède aussi une énergie résolument actuelle.",
    "support": "Explorez la vieille ville, l’église Saint-Kilian, la Marktplatz, l’hôtel de ville et les berges du Neckar sur la carte Europe Explorer.",
    "cta": "Découvrir Heilbronn sur la carte",
    "storyTitle": "Une ville entre source, rivière et tour remarquable",
    "story": "Heilbronn est attestée dès 741 ; son nom évoque une source autour de laquelle se développa un domaine royal franc. Rodolphe Ier lui accorda le droit de cité en 1281. Un peu plus de cinquante ans après, la ville obtint le privilège de réguler le Neckar et d’y aménager un port. L’église Saint-Kilian, dont les parties les plus anciennes remontent au XIIIe siècle, est dominée par l’extraordinaire tour octogonale de Hans Schweiner, achevée en 1529. Sur la Marktplatz, l’hôtel de ville présente une façade Renaissance et une horloge astronomique réalisée en 1579–1580 ; tout près, la Käthchenhaus conserve le caractère d’une maison bourgeoise en pierre du XIVe siècle. Le bombardement du 4 décembre 1944 détruisit une grande partie du centre, reconstruit après la guerre. Aujourd’hui, le Neckar, la culture, les sciences et les vignobles des coteaux participent à l’identité de Heilbronn.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Achevée en 1529, la tour octogonale de l’église Saint-Kilian est un remarquable exemple de première Renaissance au nord des Alpes.",
    "imageAlt": "L’église Saint-Kilian et sa tour caractéristique à Heilbronn",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "region": "Baden-Württemberg",
    "country": "Germania",
    "title": "Heilbronn – la chiesa di San Kilian, il Neckar e i vigneti | Europe Explorer",
    "description": "Scopri Heilbronn: la chiesa di San Kilian, il municipio rinascimentale con orologio astronomico, la Käthchenhaus e i vigneti sul Neckar.",
    "kicker": "Baden-Württemberg · città storica sul Neckar",
    "lead": "Heilbronn unisce il profilo gotico della chiesa di San Kilian, un municipio rinascimentale e un vivace paesaggio viticolo lungo il Neckar. La sua storia risale all’alto Medioevo, ma la città mostra anche un’energia decisamente contemporanea.",
    "support": "Esplora il centro storico, la chiesa di San Kilian, la Marktplatz, il municipio e le rive del Neckar sulla mappa Europe Explorer.",
    "cta": "Scopri Heilbronn sulla mappa",
    "storyTitle": "Una città tra sorgente, fiume e una torre singolare",
    "story": "Heilbronn è documentata già nel 741; il suo nome richiama una sorgente attorno alla quale si sviluppò una corte reale franca. Rodolfo I le concesse i diritti urbani nel 1281 e, poco più di cinquant’anni dopo, la città ottenne il privilegio di regolare il Neckar e realizzare un porto. La chiesa di San Kilian, le cui parti più antiche risalgono al XIII secolo, è dominata dall’eccezionale torre ottagonale di Hans Schweiner, completata nel 1529. Sulla Marktplatz si trova il municipio con facciata rinascimentale e orologio astronomico realizzato nel 1579–1580; poco distante, la Käthchenhaus conserva il carattere di una casa borghese in pietra del XIV secolo. Il bombardamento del 4 dicembre 1944 distrusse gran parte del centro, poi ricostruito nel dopoguerra. Oggi il Neckar, la cultura, la scienza e i vigneti dei pendii circostanti definiscono l’identità della città.",
    "factLabel": "Lo sapevi?",
    "fact": "Completata nel 1529, la torre ottagonale della chiesa di San Kilian è una notevole opera del primo Rinascimento a nord delle Alpi.",
    "imageAlt": "La chiesa di San Kilian con la sua caratteristica torre a Heilbronn",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Baden-Württemberg",
    "country": "Duitsland",
    "title": "Heilbronn – de Kilianskirche, de Neckar en de wijnhellingen | Europe Explorer",
    "description": "Ontdek Heilbronn: de markante Kilianskirche, het renaissance-stadhuis met astronomische klok, het Käthchenhaus en de wijngaarden aan de Neckar.",
    "kicker": "Baden-Württemberg · historische stad aan de Neckar",
    "lead": "Heilbronn verbindt het gotische silhouet van de Kilianskirche met een renaissance-stadhuis en een levendig wijnlandschap langs de Neckar. De geschiedenis gaat terug tot de vroege middeleeuwen, terwijl de stad tegelijk een uitgesproken moderne dynamiek heeft.",
    "support": "Verken de oude binnenstad, Kilianskirche, Marktplatz, het stadhuis en de oevers van de Neckar op de Europe Explorer-kaart.",
    "cta": "Ontdek Heilbronn op de kaart",
    "storyTitle": "Een stad van een bron, een rivier en een bijzondere toren",
    "story": "Heilbronn wordt al in 741 schriftelijk vermeld; de naam verwijst naar een bron waar zich een Frankisch koningshof ontwikkelde. Rudolf I verleende de plaats in 1281 stadsrechten. Iets meer dan vijftig jaar later kreeg de rijksstad het privilege om de Neckar te reguleren en een haven aan te leggen. De Kilianskirche, waarvan de oudste delen uit de 13e eeuw stammen, wordt bekroond door de bijzondere achthoekige toren van Hans Schweiner, voltooid in 1529. Aan de Marktplatz staat het stadhuis met renaissancegevel en een astronomische kunstklok uit 1579–1580; vlakbij bewaart het Käthchenhaus het karakter van een stenen burgerhuis uit de 14e eeuw. Het bombardement van 4 december 1944 verwoestte een groot deel van het centrum, dat na de oorlog werd herbouwd. Tegenwoordig bepalen de Neckar, cultuur, wetenschap en wijngaarden op de omliggende hellingen mede het karakter van Heilbronn.",
    "factLabel": "Wist je dat?",
    "fact": "De achthoekige toren van de Kilianskirche, voltooid in 1529, geldt als een bijzonder voorbeeld van vroege renaissancearchitectuur ten noorden van de Alpen.",
    "imageAlt": "De Kilianskirche met haar kenmerkende toren in Heilbronn",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Heilbronn','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'Baden-Württemberg, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Heilbronn','item':canonical}]}]};const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Heilbronn</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Heilbronn</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="3648" height="2736" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
