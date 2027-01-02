import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/figeac'
const DESTINATION_ID='fr-figeac'
const CENTER={lat:'44.608611',lon:'2.031667',zoom:'16'}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO={"src":"https://upload.wikimedia.org/wikipedia/commons/d/d7/Place_des_ecritures_Figeac.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Place_des_ecritures_Figeac.jpg","author":"Bautsch","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/File:Place_des_ecritures_Figeac.jpg#Licensing","width":2048,"height":1536}
const REGION_PATH='/places/france/occitanie'
const COUNTRY_PATH='/places/france'
const ALIASES=['Figeac','Figeac, Lot','Figeac, Occitanie','Figeac, France']
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Occitanie",
    "country": "Francie",
    "title": "Figeac – Champollionovo rodiště a středověké město v údolí Célé | Europe Explorer",
    "description": "Poznejte Figeac: středověké kupecké město v údolí Célé, Champollionovo muzeum a monumentální Place des Écritures.",
    "kicker": "Středověké kupecké město a příběh tří písem",
    "lead": "Figeac leží v údolí řeky Célé. Jeho středověké jádro uchovává kupecké domy, podloubí a příběh Champolliona, který změnil čtení starého Egypta.",
    "support": "Mapa vás zavede do starého centra, k rodnému domu Champolliona a na Place des Écritures.",
    "cta": "Prozkoumat Figeac na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Jean‑François Champollion, který rozluštil hieroglyfy, se ve Figeac narodil roku 1790.",
    "storyTitle": "Město obchodu, písem a Champolliona",
    "imageAlt": "Monumentální replika Rosettské desky na Place des Écritures ve Figeac",
    "story": "Figeac se rozvíjí v údolí řeky Célé, kde se středověké obchodní město skládalo z úzkých ulic, kamenných domů a fasád připomínajících bohatství kupců. Při procházce starým centrem se střídají podloubí, malá náměstí a někdejší kupecké domy; nad střechami se zvedají svahy okolních kopců. Nejslavnějším rodákem je Jean‑François Champollion, který se zde narodil roku 1790. Jeho rodný dům dnes hostí muzeum věnované dějinám světových písem. Nedaleko leží Place des Écritures, kde umělec Joseph Kosuth vytvořil roku 1990 desetinásobně zvětšenou repliku Rosettské desky z černé žuly. Tři soustavy znaků – hieroglyfické, démotické a řecké písmo – připomínají cestu k rozluštění starého Egypta. Figeac tak propojuje středověký obchod s příběhem, který změnil naše čtení minulosti.",
    "back": "Zpět do Occitanie"
  },
  "de": {
    "locale": "de_DE",
    "region": "Occitanie",
    "country": "Frankreich",
    "title": "Figeac – Champollions Geburtsstadt und mittelalterliches Handelszentrum am Célé | Europe Explorer",
    "description": "Entdecken Sie Figeac: mittelalterliche Handelsstadt am Célé, Champollion-Museum und die monumentale Place des Écritures.",
    "kicker": "Mittelalterlicher Handel und die Geschichte dreier Schriften",
    "lead": "Figeac liegt im Tal des Célé. Die mittelalterliche Altstadt bewahrt Handelshäuser, Arkaden und die Geschichte Champollions, der das alte Ägypten lesbar machte.",
    "support": "Die Karte führt durch die Altstadt, zum Geburtshaus Champollions und zur Place des Écritures.",
    "cta": "Figeac auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Jean‑François Champollion, der die Hieroglyphen entzifferte, wurde 1790 in Figeac geboren.",
    "storyTitle": "Eine Stadt des Handels, der Schriften und Champollions",
    "imageAlt": "Monumentale Nachbildung des Steins von Rosette auf der Place des Écritures in Figeac",
    "story": "Figeac liegt im Tal des Célé, wo enge Gassen, steinerne Häuser und Kaufmannsfassaden das mittelalterliche Zentrum prägen. Arkaden und Plätze führen an alten Handelshäusern vorbei; dahinter steigen die Hügel an. Der berühmteste Sohn Figeacs ist Jean‑François Champollion, der 1790 hier geboren wurde. Sein Geburtshaus beherbergt heute ein Museum zur Geschichte der Schriften der Welt. Nahebei liegt die Place des Écritures. Dort schuf Joseph Kosuth 1990 eine zehnfach vergrößerte Nachbildung des Steins von Rosette aus schwarzem Granit. Ihre drei Schriftsysteme – Hieroglyphen, Demotisch und Altgriechisch – erinnern an den Schlüssel zur Entzifferung des alten Ägypten. Figeac verbindet den Wohlstand mittelalterlicher Händler mit einer Entdeckung, die unser Verständnis der Vergangenheit veränderte.",
    "back": "Zurück nach Occitanie"
  },
  "en": {
    "locale": "en_GB",
    "region": "Occitanie",
    "country": "France",
    "title": "Figeac – Champollion’s birthplace and a medieval town in the Célé valley | Europe Explorer",
    "description": "Discover Figeac: a medieval market town on the Célé, the Champollion Museum and the monumental Place des Écritures.",
    "kicker": "Medieval trade and the story of three scripts",
    "lead": "Figeac sits in the valley of the Célé. Its medieval centre preserves merchant houses and arcades, alongside the story of Champollion and the deciphering of ancient Egypt.",
    "support": "The map leads through the old town to Champollion’s birthplace and the Place des Écritures.",
    "cta": "Explore Figeac on the map",
    "factLabel": "Did you know?",
    "fact": "Jean‑François Champollion, who deciphered hieroglyphs, was born in Figeac in 1790.",
    "storyTitle": "A town of trade, writing and Champollion",
    "imageAlt": "Monumental replica of the Rosetta Stone at the Place des Écritures in Figeac",
    "story": "Figeac grew in the valley of the Célé as a medieval trading town of narrow lanes, stone houses and carved merchant façades. Arcades and small squares lead through the old centre, with wooded hills rising beyond the rooftops. Its best-known native son is Jean‑François Champollion, born here in 1790. His birthplace now houses a museum devoted to the history of writing around the world. Nearby, the Place des Écritures presents a work by artist Joseph Kosuth: a black-granite replica of the Rosetta Stone, magnified tenfold and unveiled in 1990. Its three scripts—hieroglyphic, demotic and ancient Greek—recall the breakthrough that opened the way to reading ancient Egypt. Figeac joins the legacy of medieval commerce to a discovery that changed how people understand the past.",
    "back": "Back to Occitanie"
  },
  "es": {
    "locale": "es_ES",
    "region": "Occitanie",
    "country": "Francia",
    "title": "Figeac – la ciudad natal de Champollion y su casco medieval junto al Célé | Europe Explorer",
    "description": "Descubre Figeac: una ciudad comercial medieval junto al Célé, el Museo Champollion y la monumental Place des Écritures.",
    "kicker": "Comercio medieval y la historia de tres escrituras",
    "lead": "Figeac se encuentra en el valle del Célé. Su centro medieval conserva casas mercantiles y soportales, junto a la historia de Champollion y el desciframiento del antiguo Egipto.",
    "support": "El mapa te guía por el casco histórico hasta la casa natal de Champollion y la Place des Écritures.",
    "cta": "Explorar Figeac en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "Jean‑François Champollion, descifrador de los jeroglíficos, nació en Figeac en 1790.",
    "storyTitle": "Una ciudad de comercio, escrituras y Champollion",
    "imageAlt": "Réplica monumental de la piedra de Rosetta en la Place des Écritures de Figeac",
    "story": "Figeac creció en el valle del Célé como ciudad de comerciantes, con callejuelas estrechas, casas de piedra y fachadas esculpidas. En el casco histórico, soportales y pequeñas plazas conducen entre viviendas mercantiles, con las colinas al fondo. Su vecino más célebre fue Jean‑François Champollion, nacido aquí en 1790. Su casa natal alberga un museo dedicado a la historia de la escritura en distintas culturas. Cerca se encuentra la Place des Écritures, donde Joseph Kosuth instaló en 1990 una réplica de la piedra de Rosetta, ampliada diez veces y tallada en granito negro. Sus tres sistemas —jeroglífico, demótico y griego antiguo— evocan la clave que permitió descifrar el antiguo Egipto. Figeac une la memoria de sus mercaderes medievales con una gran aventura del conocimiento humano.",
    "back": "Volver a Occitanie"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Occitanie",
    "country": "France",
    "title": "Figeac – la ville natale de Champollion et la cité médiévale au bord du Célé | Europe Explorer",
    "description": "Découvrez Figeac : une ville marchande médiévale au bord du Célé, le musée Champollion et la monumentale place des Écritures.",
    "kicker": "Commerce médiéval et histoire de trois écritures",
    "lead": "Figeac se trouve dans la vallée du Célé. Son centre médiéval conserve maisons marchandes et arcades, avec l’histoire de Champollion et du déchiffrement de l’Égypte antique.",
    "support": "La carte vous conduit dans le centre ancien, à la maison natale de Champollion et à la place des Écritures.",
    "cta": "Explorer Figeac sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Jean‑François Champollion, déchiffreur des hiéroglyphes, est né à Figeac en 1790.",
    "storyTitle": "Une ville de commerce, d’écritures et de Champollion",
    "imageAlt": "Reproduction monumentale de la pierre de Rosette sur la place des Écritures à Figeac",
    "story": "Figeac s’est développée dans la vallée du Célé comme ville de marchands, avec des ruelles étroites, des maisons de pierre et des façades sculptées. Dans le centre ancien, arcades et places conduisent devant les anciennes demeures commerçantes. Son enfant le plus célèbre est Jean‑François Champollion, né ici en 1790. Sa maison natale abrite un musée consacré à l’histoire des écritures du monde. Tout près, la place des Écritures présente une œuvre de Joseph Kosuth : une reproduction de la pierre de Rosette en granit noir, agrandie dix fois et dévoilée en 1990. Ses trois systèmes — hiéroglyphique, démotique et grec ancien — rappellent la clé qui permit de déchiffrer l’Égypte antique. Figeac relie l’héritage des marchands médiévaux à une découverte qui a transformé notre lecture du passé.",
    "back": "Retour en Occitanie"
  },
  "it": {
    "locale": "it_IT",
    "region": "Occitanie",
    "country": "Francia",
    "title": "Figeac – la città natale di Champollion e il borgo medievale sul Célé | Europe Explorer",
    "description": "Scopri Figeac: una città mercantile medievale sul Célé, il Museo Champollion e la monumentale Place des Écritures.",
    "kicker": "Commercio medievale e la storia di tre scritture",
    "lead": "Figeac sorge nella valle del Célé. Il centro medievale conserva dimore mercantili e portici, insieme alla storia di Champollion e della decifrazione dell’antico Egitto.",
    "support": "La mappa conduce nel centro storico, alla casa natale di Champollion e alla Place des Écritures.",
    "cta": "Esplora Figeac sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Jean‑François Champollion, che decifrò i geroglifici, nacque a Figeac nel 1790.",
    "storyTitle": "Una città di commerci, scritture e Champollion",
    "imageAlt": "Replica monumentale della Stele di Rosetta alla Place des Écritures di Figeac",
    "story": "Figeac si sviluppò nella valle del Célé come città di mercanti, tra vicoli stretti, case in pietra e facciate scolpite. Nel centro storico, portici e piccole piazze accompagnano tra le antiche dimore commerciali, con le colline sullo sfondo. Il suo cittadino più famoso è Jean‑François Champollion, nato qui nel 1790. La casa natale ospita oggi un museo dedicato alla storia delle scritture del mondo. Poco distante si trova la Place des Écritures, dove Joseph Kosuth ha realizzato nel 1990 una copia della Stele di Rosetta in granito nero, ingrandita dieci volte. I tre sistemi di scrittura — geroglifico, demotico e greco antico — evocano la chiave che permise di decifrare l’antico Egitto. Figeac unisce la memoria dei mercanti medievali a una scoperta che ha cambiato la conoscenza del passato.",
    "back": "Torna in Occitanie"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Occitanie",
    "country": "Frankrijk",
    "title": "Figeac – Champollions geboorteplaats en middeleeuwse stad aan de Célé | Europe Explorer",
    "description": "Ontdek Figeac: een middeleeuwse handelsstad aan de Célé, het Champollionmuseum en de monumentale Place des Écritures.",
    "kicker": "Middeleeuwse handel en het verhaal van drie schriften",
    "lead": "Figeac ligt in het dal van de Célé. Het middeleeuwse centrum bewaart koopmanshuizen en arcades, naast het verhaal van Champollion en de ontcijfering van het oude Egypte.",
    "support": "De kaart voert door het oude centrum naar Champollions geboortehuis en de Place des Écritures.",
    "cta": "Ontdek Figeac op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "Jean‑François Champollion, de ontcijferaar van de hiërogliefen, werd in 1790 in Figeac geboren.",
    "storyTitle": "Een stad van handel, schrift en Champollion",
    "imageAlt": "Monumentale replica van de Steen van Rosetta op de Place des Écritures in Figeac",
    "story": "Figeac groeide in het dal van de Célé uit tot een handelsstad met smalle straten, stenen huizen en rijk bewerkte koopmansgevels. In het oude centrum voeren arcades en pleinen langs handelshuizen, met beboste heuvels boven de daken. De bekendste inwoner uit de geschiedenis is Jean‑François Champollion, die hier in 1790 werd geboren. Zijn geboortehuis is nu een museum over de geschiedenis van het schrift in de wereld. Vlakbij ligt de Place des Écritures, waar Joseph Kosuth in 1990 een tienmaal vergrote replica van de Steen van Rosetta maakte uit zwart graniet. De drie schriftsoorten—hiërogliefen, demotisch en oud-Grieks—herinneren aan de sleutel tot het ontcijferen van het oude Egypte. Figeac verbindt middeleeuwse kooplieden met een ontdekking die ons begrip van het verleden veranderde.",
    "back": "Terug naar Occitanie"
  }
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const style="\n@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');\n:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}\n@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}\n@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n"


export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const cityName='Figeac';const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'image':PHOTO.src,'containedInPlace':{'@type':'AdministrativeArea','name':t.region+', '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':t.region,'addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}]};const breadcrumb='<div class="crumb"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> › <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> › '+esc(cityName)+'</div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} ↗</a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="license">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story"><article><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section><section>${discovery}</section></main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${REGION_PATH}">${esc(t.back)}</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
