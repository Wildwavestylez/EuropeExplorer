import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/colomiers'
const DESTINATION_ID='fr-colomiers'
const CENTER={lat:'43.6139',lon:'1.3367',zoom:'16'}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Colomiers_-_Esplanade_des_Ramassiers_1.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Colomiers_-_Esplanade_des_Ramassiers_1.jpg","author":"Olybrius","license":"CC0 1.0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/","width":4000,"height":3000}
const REGION_PATH='/places/france/occitanie'
const COUNTRY_PATH='/places/france'
const ALIASES=["Colomiers","Colomiers, Haute-Garonne","Colomiers, Occitanie","Colomiers, France"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Occitanie",
    "country": "Francie",
    "title": "Colomiers – od venkovských kořenů k modernímu městu | Europe Explorer",
    "description": "Poznejte Colomiers: kostel Sainte-Radegonde, historické statky a zelené čtvrti u Toulouse.",
    "kicker": "Historie na západním okraji Toulouse",
    "lead": "Colomiers spojuje středověké kořeny kolem Sainte-Radegonde s proměnou zemědělské obce v moderní město.",
    "support": "Mapa vás zavede do historického centra, k Sainte-Radegonde a do zelených částí města.",
    "cta": "Prozkoumat Colomiers na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Osada se formovala kolem kaple založené roku 1080; dnešní kostel Sainte-Radegonde navazuje na její příběh.",
    "storyTitle": "Od kaple k městu Toulouse Métropole",
    "imageAlt": "Esplanade des Ramassiers v Colomiers",
    "story": "Colomiers leží západně od Toulouse v krajině, kterou dříve formovaly statky a vinice. Podle městských pramenů se osada rozvíjela kolem kaple založené roku 1080 opatem ze Saint-Sernin; později z ní vznikl kostel Sainte-Radegonde. Od 13. století bylo území panstvím rozděleným mezi několik vlastníků. Kostel dodnes připomíná tuto minulost gotickou architekturou a čtvercovou věží z růžových cihel s lucernovým zakončením. Zvonice byla opravena v 16. století a po zřícení roku 1783 znovu vystavěna. Ve 20. století se Colomiers proměnilo z malé obce v moderní město v zázemí Toulouse, spojené také s leteckým průmyslem. Mezi novými čtvrtěmi zůstaly staré portály, historické statky i zelené plochy. Místní identita tak spojuje venkovské kořeny s dnešním městským životem.",
    "back": "Zpět do Occitanie"
  },
  "de": {
    "locale": "de_DE",
    "region": "Occitanie",
    "country": "Frankreich",
    "title": "Colomiers – vom Dorf zur modernen Stadt bei Toulouse | Europe Explorer",
    "description": "Entdecken Sie Colomiers mit der Kirche Sainte-Radegonde, historischen Anwesen und grünen Vierteln.",
    "kicker": "Geschichte westlich von Toulouse",
    "lead": "Colomiers verbindet mittelalterliche Wurzeln rund um Sainte-Radegonde mit dem Wandel zur modernen Stadt.",
    "support": "Die Karte führt ins historische Zentrum, zur Kirche Sainte-Radegonde und in grüne Stadtbereiche.",
    "cta": "Colomiers auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Der Ort entwickelte sich um eine Kapelle aus dem Jahr 1080, aus der später Sainte-Radegonde wurde.",
    "storyTitle": "Von der Kapelle zur Stadt im Großraum Toulouse",
    "imageAlt": "Die Esplanade des Ramassiers in Colomiers",
    "story": "Colomiers liegt westlich von Toulouse in einer früher landwirtschaftlich geprägten Landschaft. Um 1080 entstand hier eine Kapelle des Abtes von Saint-Sernin; daraus wurde später die Kirche Sainte-Radegonde. Seit dem 13. Jahrhundert war das Gebiet eine geteilte Grundherrschaft. Die Kirche bewahrt die Geschichte mit gotischen Formen und einem quadratischen Turm aus rosa Ziegeln, dessen Spitze an eine Laterne erinnert. Der Turm wurde im 16. Jahrhundert erneuert und nach dem Einsturz 1783 wieder aufgebaut. Im 20. Jahrhundert wandelte sich Colomiers vom Dorf zur modernen Stadt im Großraum Toulouse, eng verbunden mit der Luftfahrtindustrie. Zwischen neuen Vierteln stehen noch alte Portale, historische Anwesen und Grünflächen. So treffen ländliche Wurzeln und heutiges Stadtleben aufeinander.",
    "back": "Zurück nach Occitanie"
  },
  "en": {
    "locale": "en_US",
    "region": "Occitanie",
    "country": "France",
    "title": "Colomiers – from rural roots to a modern Toulouse suburb | Europe Explorer",
    "description": "Discover Colomiers through Sainte-Radegonde church, historic estates and green neighbourhoods.",
    "kicker": "History west of Toulouse",
    "lead": "Colomiers brings together medieval origins around Sainte-Radegonde and its transformation into a modern city.",
    "support": "The map guides you to the historic centre, Sainte-Radegonde church and the city’s green spaces.",
    "cta": "Explore Colomiers on the map",
    "factLabel": "Did you know?",
    "fact": "The settlement grew around a chapel founded in 1080, the origin of today’s Sainte-Radegonde church.",
    "storyTitle": "From chapel to a city in Greater Toulouse",
    "imageAlt": "Esplanade des Ramassiers in Colomiers",
    "story": "Colomiers lies west of Toulouse in a landscape once shaped by farms and vineyards. The town traces its origins to a chapel founded in 1080 by the abbot of Saint-Sernin; it later became the church of Sainte-Radegonde. From the 13th century, the area was a seigneurie shared by several lords. The church preserves that past through its Gothic form and square pink-brick tower, topped by a lantern-shaped pinnacle. The tower was repaired in the 16th century and rebuilt after collapsing in 1783. During the 20th century, Colomiers grew from a village into a modern city in Toulouse’s metropolitan area, closely linked with aviation. Old gateways, historic estates and green spaces remain among newer neighbourhoods. Its character comes from the meeting of rural origins and contemporary urban life.",
    "back": "Back to Occitanie"
  },
  "es": {
    "locale": "es_ES",
    "region": "Occitanie",
    "country": "Francia",
    "title": "Colomiers – de sus raíces rurales a la ciudad moderna | Europe Explorer",
    "description": "Descubre Colomiers: la iglesia Sainte-Radegonde, antiguas fincas y barrios verdes junto a Toulouse.",
    "kicker": "Historia al oeste de Toulouse",
    "lead": "Colomiers reúne sus orígenes medievales alrededor de Sainte-Radegonde y su transformación en ciudad moderna.",
    "support": "El mapa te guía al centro histórico, la iglesia Sainte-Radegonde y las zonas verdes.",
    "cta": "Explorar Colomiers en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "El pueblo creció alrededor de una capilla fundada en 1080, origen de la actual iglesia Sainte-Radegonde.",
    "storyTitle": "De capilla a ciudad del área de Toulouse",
    "imageAlt": "La Esplanade des Ramassiers en Colomiers",
    "story": "Colomiers se encuentra al oeste de Toulouse, en un paisaje antaño agrícola. El pueblo surgió hacia 1080 alrededor de una capilla fundada por el abad de Saint-Sernin, después convertida en la iglesia de Sainte-Radegonde. Desde el siglo XIII, el territorio fue un señorío compartido. La iglesia conserva esa memoria con arquitectura gótica y una torre cuadrada de ladrillo rosa, rematada por un pináculo en forma de linterna. El campanario fue restaurado en el siglo XVI y reconstruido tras derrumbarse en 1783. En el siglo XX, Colomiers pasó de localidad rural a ciudad moderna del área metropolitana de Toulouse, vinculada a la industria aeronáutica. Entre los barrios nuevos permanecen antiguos portales, propiedades históricas y zonas verdes. Su identidad une raíces rurales y vida urbana.",
    "back": "Volver a Occitanie"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Occitanie",
    "country": "France",
    "title": "Colomiers – des racines rurales à la ville moderne | Europe Explorer",
    "description": "Découvrez Colomiers : église Sainte-Radegonde, anciens domaines et quartiers verts près de Toulouse.",
    "kicker": "Histoire à l’ouest de Toulouse",
    "lead": "Colomiers associe ses origines médiévales autour de Sainte-Radegonde à sa transformation en ville moderne.",
    "support": "La carte mène au centre historique, à l’église Sainte-Radegonde et aux espaces verts.",
    "cta": "Explorer Colomiers sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le village s’est développé autour d’une chapelle fondée en 1080, à l’origine de Sainte-Radegonde.",
    "storyTitle": "De la chapelle à la ville de l’agglomération toulousaine",
    "imageAlt": "L’esplanade des Ramassiers à Colomiers",
    "story": "Colomiers se trouve à l’ouest de Toulouse, dans un paysage autrefois agricole et viticole. L’histoire municipale situe l’origine du village vers 1080 autour d’une chapelle fondée par l’abbé de Saint-Sernin, devenue ensuite l’église Sainte-Radegonde. Dès le XIIIe siècle, le territoire forme une seigneurie partagée. L’église garde cette mémoire par son architecture gothique et son clocher carré en brique rose, coiffé d’un pinacle en forme de lanterne. Restauré au XVIe siècle, le clocher est reconstruit après son effondrement en 1783. Au XXe siècle, Colomiers passe du village à une ville moderne de l’agglomération toulousaine, liée à l’aéronautique. Entre les quartiers récents subsistent portails anciens, domaines et espaces verts. Son identité associe racines rurales et vie urbaine.",
    "back": "Retour à Occitanie"
  },
  "it": {
    "locale": "it_IT",
    "region": "Occitanie",
    "country": "Francia",
    "title": "Colomiers – dalle radici rurali alla città moderna | Europe Explorer",
    "description": "Scopri Colomiers: la chiesa di Sainte-Radegonde, dimore storiche e quartieri verdi vicino a Toulouse.",
    "kicker": "Storia a ovest di Toulouse",
    "lead": "Colomiers unisce le origini medievali attorno a Sainte-Radegonde alla trasformazione in città moderna.",
    "support": "La mappa conduce al centro storico, alla chiesa di Sainte-Radegonde e agli spazi verdi.",
    "cta": "Esplora Colomiers sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Il villaggio si sviluppò attorno a una cappella fondata nel 1080, origine dell’attuale Sainte-Radegonde.",
    "storyTitle": "Dalla cappella alla città dell’area di Toulouse",
    "imageAlt": "L’Esplanade des Ramassiers a Colomiers",
    "story": "Colomiers si trova a ovest di Toulouse, in un paesaggio un tempo agricolo e viticolo. La storia comunale fa risalire il villaggio al 1080, attorno a una cappella fondata dall’abate di Saint-Sernin, poi divenuta la chiesa di Sainte-Radegonde. Dal XIII secolo il territorio fu una signoria condivisa. La chiesa conserva quel passato con l’architettura gotica e il campanile quadrato in mattoni rosa, coronato da un pinnacolo a lanterna. La torre fu restaurata nel XVI secolo e ricostruita dopo il crollo del 1783. Nel Novecento Colomiers passò da borgo a città moderna dell’area di Toulouse, legata anche all’aeronautica. Tra i quartieri recenti restano portali antichi, residenze storiche e spazi verdi. La sua identità unisce radici rurali e vita urbana.",
    "back": "Torna a Occitanie"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Occitanie",
    "country": "Frankrijk",
    "title": "Colomiers – van landelijke oorsprong tot moderne stad | Europe Explorer",
    "description": "Ontdek Colomiers: de kerk Sainte-Radegonde, historische landgoederen en groene wijken bij Toulouse.",
    "kicker": "Geschiedenis ten westen van Toulouse",
    "lead": "Colomiers verbindt zijn middeleeuwse oorsprong rond Sainte-Radegonde met de groei tot moderne stad.",
    "support": "De kaart leidt naar het historische centrum, Sainte-Radegonde en groene delen van de stad.",
    "cta": "Ontdek Colomiers op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "Het dorp groeide rond een kapel uit 1080, de oorsprong van de huidige kerk Sainte-Radegonde.",
    "storyTitle": "Van kapel tot stad in de agglomeratie Toulouse",
    "imageAlt": "De Esplanade des Ramassiers in Colomiers",
    "story": "Colomiers ligt ten westen van Toulouse in een landschap dat ooit agrarisch was. Het dorp ontstond rond 1080 bij een kapel van de abt van Saint-Sernin; later werd dit de kerk Sainte-Radegonde. Vanaf de dertiende eeuw was het gebied een gedeelde heerlijkheid. De kerk bewaart die geschiedenis met gotische vormen en een vierkante toren van roze baksteen, bekroond door een lantaarnvormige spits. De toren werd in de zestiende eeuw hersteld en na de instorting in 1783 opnieuw opgebouwd. In de twintigste eeuw groeide Colomiers van dorp uit tot een moderne stad bij Toulouse, verbonden met de luchtvaartindustrie. Tussen nieuwe wijken bleven oude poorten, landgoederen en groen bewaard. Zo ontmoeten landelijke wortels en hedendaags stadsleven elkaar.",
    "back": "Terug naar Occitanie"
  }
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const style="\n@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');\n:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}\n@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}\n@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n"

export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const cityName='Colomiers';const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'image':PHOTO.src,'containedInPlace':{'@type':'AdministrativeArea','name':t.region+', '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':t.region,'addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}]};const breadcrumb='<div class="crumb"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> › <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> › '+esc(cityName)+'</div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} ↗</a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="license">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story"><article><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section><section>${discovery}</section></main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${REGION_PATH}">${esc(t.back)}</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
