import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/czechia/pustevny'
const ID='cz-pustevny'
const CENTER={lat:'49.4896744',lon:'18.2654061',zoom:'15'}
const PHOTO={
 src:'https://commons.wikimedia.org/wiki/Special:FilePath/Pustevny%2C_Libu%C5%A1%C3%ADn.jpg?width=1600',
 filePage:'https://commons.wikimedia.org/wiki/File:Pustevny%2C_Libu%C5%A1%C3%ADn.jpg',
 author:'Michal Klajban',
 license:'CC BY-SA 3.0',
 licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/'
}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY={cs:'Česká republika',de:'Tschechien',en:'Czechia',es:'Chequia',fr:'Tchéquie',it:'Cechia',nl:'Tsjechië'}
const LANGS={
  "cs": {
    "locale": "cs_CZ",
    "name": "Pustevny",
    "title": "Pustevny – Jurkovičovy stavby a horské sedlo v Beskydech | Europe Explorer",
    "description": "Objevte Pustevny, národní kulturní památku s útulnami Libušín a Maměnka, architekturou Dušana Jurkoviče a hřebenovými cestami k Radhošti.",
    "kicker": "Beskydské sedlo, kde se lidová architektura setkává s horskou krajinou",
    "lead": "V horském sedle pod Radhoštěm stojí barevné dřevěné stavby Dušana Jurkoviče. Pustevny spojují výjimečnou lidovou secesi, příběh české turistiky a cesty po beskydském hřebeni.",
    "support": "Prozkoumejte Libušín, Maměnku, horské trasy i okolní beskydská místa na mapě Europe Exploreru.",
    "cta": "Prozkoumat Pustevny na mapě",
    "storyTitle": "Od horských útulen k národní kulturní památce",
    "story": "Pustevny leží v sedle mezi Radhoštěm a Tanečnicí ve výšce 1 018 metrů. Jméno připomíná poustevníky, kteří zde pobývali v 18. století; dnešní podobu místa však utvářela turistika. Pohorská jednota Radhošť, založená ve Frenštátě roku 1884, chtěla zpřístupnit horský hřeben. První útulna Pústevňa vznikla roku 1891, o tři roky později přibyla Šumná. Nejznámější jsou Libušín a Maměnka, navržené slovenským architektem Dušanem Jurkovičem a otevřené roku 1899. Jejich lidová secese propojuje valašské a karpatské motivy s osobitým výtvarným pojetím. Areál je od roku 1995 národní kulturní památkou. Po požáru Libušína v březnu 2014 následovala obnova tradičními řemeslnými postupy; restaurace se znovu otevřela v roce 2019. Pustevny jsou výchozím bodem hřebenových cest k soše Radegasta a na Radhošť.",
    "factLabel": "Věděli jste?",
    "fact": "Název Pusteven odkazuje na poustevníky, kteří v horském sedle pobývali v 18. století.",
    "imageAlt": "Dřevěné stavby Libušín a Maměnka od Dušana Jurkoviče na Pustevnách",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "name": "Pustevny",
    "title": "Pustevny – Jurkovičs Berghütten und Beskidenlandschaft | Europe Explorer",
    "description": "Entdecken Sie Pustevny mit den Jugendstilbauten Libušín und Maměnka, der Architektur von Dušan Jurkovič und den Kammwegen zum Radhošť.",
    "kicker": "Ein Beskidenpass zwischen Volksarchitektur und Berglandschaft",
    "lead": "Im Bergsattel unter dem Radhošť stehen die farbenfrohen Holzbauten von Dušan Jurkovič. Pustevny verbindet außergewöhnlichen volkstümlichen Jugendstil mit Wandertradition und aussichtsreichen Kammwegen.",
    "support": "Entdecken Sie Libušín, Maměnka, Bergwege und die Beskiden auf der Europe-Explorer-Karte.",
    "cta": "Pustevny auf der Karte entdecken",
    "storyTitle": "Von Berghütten zum nationalen Kulturdenkmal",
    "story": "Pustevny liegt auf 1.018 Metern zwischen Radhošť und Tanečnice. Der Name erinnert an Einsiedler des 18. Jahrhunderts; das heutige Gesicht prägte der Wandertourismus. Der 1884 in Frenštát gegründete Verein Pohorská jednota Radhošť wollte den Bergkamm erschließen. Die erste Schutzhütte Pústevňa entstand 1891, drei Jahre später folgte Šumná. Bekannt sind Libušín und Maměnka, entworfen vom slowakischen Architekten Dušan Jurkovič und 1899 eröffnet. Ihre volkstümliche Jugendstilarchitektur verbindet walachische und karpatische Motive. Seit 1995 ist das Ensemble nationales Kulturdenkmal. Nach dem Brand von Libušín im März 2014 wurde das Gebäude mit traditionellen Handwerkstechniken wiederhergestellt; das Restaurant öffnete 2019 erneut. Kammwege führen zur Radegast-Statue und auf den Radhošť.",
    "factLabel": "Schon gewusst?",
    "fact": "Der Name Pustevny geht auf Einsiedler zurück, die sich im 18. Jahrhundert in diesem Bergsattel aufhielten.",
    "imageAlt": "Die Holzbauten Libušín und Maměnka von Dušan Jurkovič in Pustevny",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "name": "Pustevny",
    "title": "Pustevny – Jurkovič’s mountain lodges in the Beskydy | Europe Explorer",
    "description": "Explore Pustevny, its National Cultural Monument, the Libušín and Maměnka lodges, Dušan Jurkovič’s architecture and ridge walks to Radhošť.",
    "kicker": "A Beskydy mountain saddle where folk architecture meets the highlands",
    "lead": "In a mountain saddle below Radhošť stand the colourful timber lodges designed by Dušan Jurkovič. Pustevny brings together distinctive folk Art Nouveau, the history of Czech hiking and scenic ridge trails.",
    "support": "Explore Libušín, Maměnka, mountain paths and the surrounding Beskydy on the Europe Explorer map.",
    "cta": "Explore Pustevny on the map",
    "storyTitle": "From mountain refuges to a National Cultural Monument",
    "story": "Pustevny sits at about 1,018 metres between Radhošť and Tanečnice. Its name recalls the hermits who lived here in the eighteenth century, but organised tourism shaped the place visitors know today. The hiking association Pohorská jednota Radhošť, founded in Frenštát in 1884, set out to open the ridge. The first refuge, Pústevňa, was built in 1891; Šumná followed three years later. The best-known buildings are Libušín and Maměnka, designed by Slovak architect Dušan Jurkovič and opened in 1899. Their folk Art Nouveau blends Wallachian and Carpathian motifs. The ensemble became a National Cultural Monument in 1995. After fire damaged Libušín in March 2014, craftspeople rebuilt it using traditional materials; the restaurant reopened in 2019. Ridge walks lead to the Radegast statue and Radhošť.",
    "factLabel": "Did you know?",
    "fact": "The name Pustevny refers to hermits who once lived in this mountain saddle during the eighteenth century.",
    "imageAlt": "The timber Libušín and Maměnka lodges by Dušan Jurkovič at Pustevny",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "name": "Pustevny",
    "title": "Pustevny – arquitectura de Jurkovič en los montes Beskydy | Europe Explorer",
    "description": "Descubre Pustevny, sus cabañas Libušín y Maměnka, la arquitectura de Dušan Jurkovič y los senderos de montaña hacia Radhošť.",
    "kicker": "Un collado de los Beskydy entre arquitectura popular y montaña",
    "lead": "En el collado bajo Radhošť se alzan las coloridas construcciones de madera de Dušan Jurkovič. Pustevny reúne modernismo popular, historia del excursionismo checo y rutas panorámicas por la cresta.",
    "support": "Explora Libušín, Maměnka, los senderos y el paisaje de los Beskydy en el mapa de Europe Explorer.",
    "cta": "Explorar Pustevny en el mapa",
    "storyTitle": "De refugios de montaña a monumento cultural nacional",
    "story": "Pustevny se encuentra a 1.018 metros de altitud, entre Radhošť y Tanečnice. Su nombre recuerda a los ermitaños del XVIII, aunque el turismo de montaña dio forma al lugar actual. La asociación Pohorská jednota Radhošť, fundada en Frenštát en 1884, quiso abrir la cresta. La primera cabaña, Pústevňa, se construyó en 1891; Šumná llegó tres años después. Los edificios más conocidos son Libušín y Maměnka, diseñados por el arquitecto eslovaco Dušan Jurkovič e inaugurados en 1899. Su estilo modernista popular combina motivos valacos y carpáticos. El conjunto fue declarado Monumento Cultural Nacional en 1995. Tras el incendio que dañó Libušín en marzo de 2014, artesanos lo reconstruyeron con técnicas tradicionales y el restaurante reabrió en 2019. Desde aquí parten rutas hacia Radegast y Radhošť.",
    "factLabel": "¿Sabías que…?",
    "fact": "El nombre Pustevny alude a los ermitaños que habitaron este collado durante el siglo XVIII.",
    "imageAlt": "Las cabañas de madera Libušín y Maměnka de Dušan Jurkovič en Pustevny",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "name": "Pustevny",
    "title": "Pustevny – les chalets de Jurkovič dans les Beskides | Europe Explorer",
    "description": "Découvrez Pustevny, les chalets Libušín et Maměnka, l’architecture de Dušan Jurkovič et les sentiers de crête vers le Radhošť.",
    "kicker": "Un col des Beskides entre architecture populaire et paysages de montagne",
    "lead": "Dans le col sous le Radhošť se dressent les chalets colorés en bois de Dušan Jurkovič. Pustevny associe Art nouveau populaire, histoire de la randonnée tchèque et chemins panoramiques sur les crêtes.",
    "support": "Explorez Libušín, Maměnka, les sentiers et les paysages des Beskides sur la carte Europe Explorer.",
    "cta": "Explorer Pustevny sur la carte",
    "storyTitle": "Des refuges de montagne au monument culturel national",
    "story": "Pustevny se trouve à 1 018 mètres d’altitude, entre le Radhošť et la Tanečnice. Son nom rappelle les ermites du XVIIIe siècle, mais le tourisme de montagne a façonné le lieu actuel. L’association Pohorská jednota Radhošť, fondée à Frenštát en 1884, voulait rendre la crête accessible. Le premier abri, Pústevňa, fut construit en 1891, puis Šumná trois ans plus tard. Les bâtiments les plus célèbres sont Libušín et Maměnka, conçus par l’architecte slovaque Dušan Jurkovič et inaugurés en 1899. Leur Art nouveau populaire mêle motifs valaques et carpatiques. L’ensemble est classé monument culturel national depuis 1995. Après l’incendie de mars 2014, Libušín fut reconstruit avec des techniques artisanales ; le restaurant a rouvert en 2019. Des sentiers mènent à Radegast et au sommet du Radhošť.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le nom Pustevny évoque les ermites qui séjournaient dans ce col au XVIIIe siècle.",
    "imageAlt": "Les chalets en bois Libušín et Maměnka de Dušan Jurkovič à Pustevny",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "name": "Pustevny",
    "title": "Pustevny – i rifugi di Jurkovič nei Beschidi | Europe Explorer",
    "description": "Scopri Pustevny, i rifugi Libušín e Maměnka, l’architettura di Dušan Jurkovič e i sentieri panoramici verso il Radhošť.",
    "kicker": "Un valico dei Beschidi tra architettura popolare e paesaggio montano",
    "lead": "Nel valico sotto il Radhošť sorgono i colorati edifici in legno progettati da Dušan Jurkovič. Pustevny unisce Liberty popolare, storia dell’escursionismo ceco e sentieri panoramici di cresta.",
    "support": "Esplora Libušín, Maměnka, i sentieri e il paesaggio dei Beschidi sulla mappa Europe Explorer.",
    "cta": "Esplora Pustevny sulla mappa",
    "storyTitle": "Dai rifugi montani al Monumento Culturale Nazionale",
    "story": "Pustevny si trova a 1.018 metri di quota, tra il Radhošť e il Tanečnice. Il nome ricorda gli eremiti del XVIII secolo, ma il turismo montano ha plasmato il luogo attuale. L’associazione Pohorská jednota Radhošť, fondata a Frenštát nel 1884, volle rendere accessibile la cresta. Il primo rifugio, Pústevňa, fu costruito nel 1891; Šumná arrivò tre anni dopo. Gli edifici più noti sono Libušín e Maměnka, progettati dall’architetto slovacco Dušan Jurkovič e inaugurati nel 1899. Il loro stile Liberty popolare unisce motivi valacchi e carpatici. Il complesso è Monumento Culturale Nazionale dal 1995. Dopo l’incendio del marzo 2014, Libušín fu ricostruito con tecniche artigianali; il ristorante riaprì nel 2019. I sentieri conducono a Radegast e alla vetta del Radhošť.",
    "factLabel": "Lo sapevi?",
    "fact": "Il nome Pustevny richiama gli eremiti che soggiornavano in questo valico nel XVIII secolo.",
    "imageAlt": "Gli edifici in legno Libušín e Maměnka di Dušan Jurkovič a Pustevny",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "name": "Pustevny",
    "title": "Pustevny – de berghutten van Jurkovič in de Beskiden | Europe Explorer",
    "description": "Ontdek Pustevny, de hutten Libušín en Maměnka, de architectuur van Dušan Jurkovič en wandelroutes over de bergkam naar de Radhošť.",
    "kicker": "Een bergpas in de Beskiden waar volksarchitectuur en natuur samenkomen",
    "lead": "In het bergzadel onder de Radhošť staan de kleurrijke houten gebouwen van Dušan Jurkovič. Pustevny verbindt bijzondere volksart nouveau, de geschiedenis van het Tsjechische wandelen en panoramische bergkamroutes.",
    "support": "Ontdek Libušín, Maměnka, bergpaden en het omliggende Beskidenlandschap op de Europe Explorer-kaart.",
    "cta": "Ontdek Pustevny op de kaart",
    "storyTitle": "Van berghutten tot Nationaal Cultureel Monument",
    "story": "Pustevny ligt op 1.018 meter hoogte tussen de Radhošť en de Tanečnice. De naam herinnert aan kluizenaars uit de achttiende eeuw, maar het bergtoerisme bepaalde het huidige karakter. De vereniging Pohorská jednota Radhošť wilde de bergrug toegankelijk maken. De eerste berghut, Pústevňa, werd in 1891 gebouwd; drie jaar later volgde Šumná. De bekendste gebouwen zijn Libušín en Maměnka, ontworpen door de Slowaakse architect Dušan Jurkovič en geopend in 1899. Hun art-nouveaustijl verbindt Walachijse en Karpatische motieven. Het complex is sinds 1995 een Nationaal Cultureel Monument. Nadat brand Libušín in maart 2014 zwaar beschadigde, herbouwden vakmensen het met traditionele technieken; het restaurant heropende in 2019. Bergkamroutes leiden naar Radegast en de Radhošť.",
    "factLabel": "Wist je dat?",
    "fact": "De naam Pustevny verwijst naar kluizenaars die in de achttiende eeuw in dit bergzadel verbleven.",
    "imageAlt": "De houten gebouwen Libušín en Maměnka van Dušan Jurkovič in Pustevny",
    "back": "Terug naar Europe Explorer"
  }
}
function esc(value=''){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'CZ',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const jsonLd=[
  {'@context':'https://schema.org','@type':'TouristAttraction',name:t.name,alternateName:['Pustevny','Pustevny mountain saddle','Pustevny mountain resort'],description:t.description,url:canonical,image:PHOTO.src,geo:{'@type':'GeoCoordinates',latitude:Number(CENTER.lat),longitude:Number(CENTER.lon)},address:{'@type':'PostalAddress',addressLocality:'Prostřední Bečva',addressRegion:'Zlínský kraj',addressCountry:'CZ'}},
  {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/czechia'},{'@type':'ListItem',position:2,name:t.name,item:canonical}]}
 ]
 const discovery=await destinationDiscoveryHtml(lang,ID)
 const styles=`
 @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
 :root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
 .topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
 .hero{padding:48px clamp(24px,8vw,130px) 46px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:24px}.cta span{font-size:19px}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:54px 28px 62px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
 @media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
 `
 const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
 <title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
 <meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
 <script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>${styles}</style></head><body><div class="shell">
 <header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="${lang==='cs'?'Jazyk':lang==='de'?'Sprache':lang==='es'?'Idioma':lang==='fr'?'Langue':lang==='it'?'Lingua':lang==='nl'?'Taal':'Language'}">${languageLinks}</nav></header>
 <main><section class="hero"><div class="crumb"><div class="eyebrow"><a href="/${lang}/places/czechia">${esc(COUNTRY[lang])}</a><span aria-hidden="true">/</span><span aria-current="page">${esc(t.name)}</span></div></div><div class="hero-grid">
 <div class="copy"><p class="kicker">${esc(t.kicker)}</p><h1>${esc(t.name)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div>
 <figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4000" height="3000" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
 <section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main>
 <footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${esc(t.back)} ↗</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
