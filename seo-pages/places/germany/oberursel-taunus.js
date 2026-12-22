import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/oberursel-taunus'
const DESTINATION_ID='de-oberursel-taunus'
const CENTER={lat:'50.2031',lon:'8.5746',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Sankt_Ursula_Oberursel_2023-04-14_01.jpg?width=1800',filePage:'https://commons.wikimedia.org/wiki/File:Sankt_Ursula_Oberursel_2023-04-14_01.jpg',author:'Leonhard Lenz',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
const REGION_PATH='/places/germany/hessen'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Hesensko",
    "country": "Německo",
    "title": "Oberursel (Taunus) – hrázděné staré město a brána do Taunusu | Europe Explorer",
    "description": "Objevte Oberursel (Taunus), město s hrázděnými domy, kostelem sv. Uršuly, tradičním Brunnenfestem a zelenými cestami do Taunusu.",
    "kicker": "Hesensko · historické město na úpatí Taunusu",
    "lead": "Jen kousek od Frankfurtu se Oberursel mění z rušného městského zázemí v malebné historické centrum s hrázděnými domy, studánkami a výhledem k lesům Taunusu.",
    "support": "Prozkoumejte staré město, kostel sv. Uršuly, muzea i okolní krajinu na interaktivní mapě Europe Exploreru.",
    "cta": "Objevit Oberursel na mapě",
    "storyTitle": "Město u potoka, které otevírá cestu do Taunusu",
    "story": "Oberursel leží na jižním svahu Taunusu, mezi frankfurtskou metropolí a zalesněným Hochtaunusem. Osada Ursella je doložena už roku 791 a její jméno souvisí s potokem Urselbach, který kdysi poháněl zdejší mlýny. Městská práva získalo Oberursel roku 1444 a ve středověku se rozvíjelo jako řemeslné centrum, zejména díky tkalcovství, soukenictví a obchodu s látkami. Třicetiletá válka zanechala město těžce poničené; proto dnes velkou část historické zástavby tvoří domy z období obnovy po roce 1650. Nad starými uličkami se tyčí kostel sv. Uršuly s výraznou věží, zatímco historická radnice s průchodem, tržiště a Vortaunusmuseum připomínají místní dějiny. Oberursel je známý také jako „město studánek“ a jeho Brunnenfest oživuje dvorky a zákoutí starého města. Za severními okraji rychle začínají louky a lesy Taunusu.",
    "factLabel": "Věděli jste?",
    "fact": "Oberursel získal městská práva roku 1444 a jeho kostel sv. Uršuly stojí na místě staršího náboženského osídlení.",
    "imageAlt": "Kostel sv. Uršuly nad historickým centrem Oberurselu",
    "back": "Zpět do Hesenska"
  },
  "de": {
    "locale": "de_DE",
    "region": "Hessen",
    "country": "Deutschland",
    "title": "Oberursel (Taunus) – Fachwerk-Altstadt und Tor zum Taunus | Europe Explorer",
    "description": "Entdecke Oberursel (Taunus) mit Fachwerkhäusern, der St.-Ursula-Kirche, dem traditionellen Brunnenfest und grünen Wegen in den Taunus.",
    "kicker": "Hessen · historische Stadt am Taunus",
    "lead": "Nur wenige Kilometer von Frankfurt entfernt verwandelt sich Oberursel vom urbanen Umfeld in eine charmante Altstadt mit Fachwerk, Brunnen und nahen Taunuswäldern.",
    "support": "Entdecke Altstadt, St.-Ursula-Kirche, Museen und die Landschaft rund um Oberursel auf der interaktiven Europe-Explorer-Karte.",
    "cta": "Oberursel auf der Karte entdecken",
    "storyTitle": "Am Urselbach gelegen und dem Taunus ganz nah",
    "story": "Oberursel liegt am Südhang des Taunus zwischen der Metropole Frankfurt und den Wäldern des Hochtaunus. Der Ort Ursella ist bereits 791 urkundlich erwähnt; sein Name hängt mit dem Urselbach zusammen, der einst zahlreiche Mühlen antrieb. 1444 erhielt Oberursel Stadtrechte und entwickelte sich im Mittelalter zu einem Gewerbeort, geprägt von Weberei, Tuchmacherei und Tuchhandel. Der Dreißigjährige Krieg verwüstete die Stadt schwer. Deshalb stammt ein großer Teil der heutigen Altstadt aus der Wiederaufbauzeit nach 1650. Über den verwinkelten Gassen erhebt sich die St.-Ursula-Kirche mit ihrem markanten Turm. Das historische Rathaus mit Torbogen, der Marktplatz und das Vortaunusmuseum erzählen von der lokalen Geschichte. Oberursel ist außerdem als „Brunnenstadt“ bekannt: Beim traditionellen Brunnenfest werden Höfe und Gassen der Altstadt lebendig. Nördlich der Stadt beginnen bald Wiesen und Wälder des Taunus.",
    "factLabel": "Schon gewusst?",
    "fact": "Oberursel erhielt 1444 Stadtrechte. Die St.-Ursula-Kirche steht an einem Ort mit viel älterer religiöser Baugeschichte.",
    "imageAlt": "Die St.-Ursula-Kirche über der historischen Altstadt von Oberursel",
    "back": "Zurück nach Hessen"
  },
  "en": {
    "locale": "en_GB",
    "region": "Hesse",
    "country": "Germany",
    "title": "Oberursel (Taunus) – timber-framed old town and gateway to the Taunus | Europe Explorer",
    "description": "Explore Oberursel (Taunus), with its timber-framed old town, St Ursula’s Church, traditional Brunnenfest and green paths into the Taunus hills.",
    "kicker": "Hesse · historic town at the foot of the Taunus",
    "lead": "Just outside Frankfurt, Oberursel shifts from metropolitan bustle to a charming old town of timber-framed houses, fountains and easy access to the Taunus forests.",
    "support": "Explore the old town, St Ursula’s Church, museums and surrounding landscape on the Europe Explorer interactive map.",
    "cta": "Discover Oberursel on the map",
    "storyTitle": "A town by the stream, opening onto the Taunus",
    "story": "Oberursel lies on the southern slopes of the Taunus, between Frankfurt’s metropolitan region and the wooded Hochtaunus. The settlement called Ursella is recorded in 791, and its name is linked to the Urselbach stream, which once powered local mills. Oberursel received town rights in 1444 and grew into a medieval craft and trading centre, especially through weaving, cloth-making and textile commerce. The Thirty Years’ War devastated the town, so much of today’s historic streetscape dates from rebuilding after 1650. St Ursula’s Church, with its distinctive tower, rises above narrow lanes, while the old town hall and its gateway, the market square and the Vortaunus Museum preserve local stories. Oberursel is also known as the “town of fountains”; its traditional Brunnenfest brings courtyards and old-town corners to life. Beyond the northern edge of town, meadows and Taunus woodland quickly take over.",
    "factLabel": "Did you know?",
    "fact": "Oberursel was granted town rights in 1444, and St Ursula’s Church stands on a site with a much older religious history.",
    "imageAlt": "St Ursula’s Church rising above Oberursel’s historic centre",
    "back": "Back to Hesse"
  },
  "es": {
    "locale": "es_ES",
    "region": "Hesse",
    "country": "Alemania",
    "title": "Oberursel (Taunus) – casco antiguo de entramado y puerta al Taunus | Europe Explorer",
    "description": "Descubre Oberursel (Taunus), con casas entramadas, la iglesia de Santa Úrsula, la tradicional Brunnenfest y senderos verdes hacia el Taunus.",
    "kicker": "Hesse · ciudad histórica al pie del Taunus",
    "lead": "A pocos kilómetros de Fráncfort, Oberursel pasa del entorno metropolitano a un encantador casco antiguo de casas entramadas, fuentes y bosques cercanos del Taunus.",
    "support": "Explora el casco antiguo, la iglesia de Santa Úrsula, los museos y el paisaje cercano en el mapa interactivo de Europe Explorer.",
    "cta": "Descubrir Oberursel en el mapa",
    "storyTitle": "Una ciudad junto al arroyo, abierta al Taunus",
    "story": "Oberursel se encuentra en la vertiente meridional del Taunus, entre la región metropolitana de Fráncfort y los bosques del Hochtaunus. El asentamiento llamado Ursella aparece documentado en 791 y su nombre está relacionado con el arroyo Urselbach, que antiguamente movía numerosos molinos. Oberursel obtuvo derechos de ciudad en 1444 y durante la Edad Media creció como centro artesanal y comercial, especialmente por el tejido, la fabricación de paños y el comercio textil. La Guerra de los Treinta Años causó graves daños; por eso buena parte del casco histórico actual procede de la reconstrucción posterior a 1650. La iglesia de Santa Úrsula, con su destacada torre, domina las callejuelas. El antiguo ayuntamiento con su arco, la plaza del mercado y el Vortaunusmuseum conservan la memoria local. Oberursel también es conocida como la «ciudad de las fuentes»: la tradicional Brunnenfest anima patios y rincones del casco antiguo. Al norte, los prados y bosques del Taunus aparecen enseguida.",
    "factLabel": "¿Sabías que…?",
    "fact": "Oberursel obtuvo derechos de ciudad en 1444. La iglesia de Santa Úrsula se levanta sobre un lugar de culto mucho más antiguo.",
    "imageAlt": "La iglesia de Santa Úrsula sobre el centro histórico de Oberursel",
    "back": "Volver a Hesse"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Hesse",
    "country": "Allemagne",
    "title": "Oberursel (Taunus) – vieille ville à colombages et porte du Taunus | Europe Explorer",
    "description": "Découvrez Oberursel (Taunus), ses maisons à colombages, l’église Sainte-Ursule, la fête traditionnelle Brunnenfest et les chemins verts du Taunus.",
    "kicker": "Hesse · ville historique au pied du Taunus",
    "lead": "À quelques kilomètres de Francfort, Oberursel quitte l’agitation métropolitaine pour offrir une vieille ville charmante, ses maisons à colombages, ses fontaines et les forêts proches du Taunus.",
    "support": "Explorez la vieille ville, l’église Sainte-Ursule, les musées et les paysages environnants sur la carte interactive Europe Explorer.",
    "cta": "Découvrir Oberursel sur la carte",
    "storyTitle": "Une ville au bord du ruisseau, ouverte sur le Taunus",
    "story": "Oberursel se situe sur le versant sud du Taunus, entre la métropole de Francfort et les forêts du Hochtaunus. Le lieu nommé Ursella est attesté dès 791 et son nom est lié au ruisseau Urselbach, qui faisait autrefois fonctionner de nombreux moulins. Oberursel obtient ses droits de ville en 1444 et devient au Moyen Âge un centre artisanal et commercial, notamment grâce au tissage, à la draperie et au commerce des étoffes. La guerre de Trente Ans dévaste la ville ; une grande partie du centre historique actuel date donc de la reconstruction après 1650. L’église Sainte-Ursule et sa tour caractéristique dominent les ruelles. L’ancien hôtel de ville avec son passage voûté, la place du marché et le Vortaunusmuseum racontent l’histoire locale. Oberursel est aussi surnommée la « ville des fontaines » : sa Brunnenfest traditionnelle anime cours et ruelles. Au nord, prairies et forêts du Taunus commencent presque aussitôt.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Oberursel a reçu ses droits de ville en 1444. L’église Sainte-Ursule se trouve sur un site religieux bien plus ancien.",
    "imageAlt": "L’église Sainte-Ursule dominant le centre historique d’Oberursel",
    "back": "Retour en Hesse"
  },
  "it": {
    "locale": "it_IT",
    "region": "Assia",
    "country": "Germania",
    "title": "Oberursel (Taunus) – centro storico a graticcio e porta del Taunus | Europe Explorer",
    "description": "Scopri Oberursel (Taunus), con case a graticcio, la chiesa di Sant’Orsola, la tradizionale Brunnenfest e sentieri verdi verso il Taunus.",
    "kicker": "Assia · città storica ai piedi del Taunus",
    "lead": "A pochi chilometri da Francoforte, Oberursel passa dal paesaggio metropolitano a un centro storico affascinante, con case a graticcio, fontane e boschi del Taunus a portata di mano.",
    "support": "Esplora il centro storico, la chiesa di Sant’Orsola, i musei e il paesaggio circostante sulla mappa interattiva Europe Explorer.",
    "cta": "Scoprire Oberursel sulla mappa",
    "storyTitle": "Una città sul ruscello, affacciata sul Taunus",
    "story": "Oberursel sorge sul versante meridionale del Taunus, tra l’area metropolitana di Francoforte e i boschi dell’Hochtaunus. L’insediamento chiamato Ursella è documentato già nel 791 e il nome è legato al torrente Urselbach, che un tempo alimentava numerosi mulini. Oberursel ottenne i diritti di città nel 1444 e nel Medioevo si sviluppò come centro artigianale e commerciale, soprattutto grazie alla tessitura, alla produzione e al commercio dei panni. La guerra dei Trent’anni devastò la città; gran parte del centro storico odierno risale quindi alla ricostruzione dopo il 1650. La chiesa di Sant’Orsola, con la sua torre caratteristica, domina i vicoli. Il vecchio municipio con il passaggio ad arco, la piazza del mercato e il Vortaunusmuseum raccontano la storia locale. Oberursel è anche chiamata «città delle fontane»: la tradizionale Brunnenfest anima cortili e stradine. A nord, prati e boschi del Taunus iniziano quasi subito.",
    "factLabel": "Lo sapevi?",
    "fact": "Oberursel ricevette i diritti di città nel 1444. La chiesa di Sant’Orsola sorge su un sito religioso molto più antico.",
    "imageAlt": "La chiesa di Sant’Orsola sopra il centro storico di Oberursel",
    "back": "Torna in Assia"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Hessen",
    "country": "Duitsland",
    "title": "Oberursel (Taunus) – vakwerkoude stad en toegangspoort tot de Taunus | Europe Explorer",
    "description": "Ontdek Oberursel (Taunus), met vakwerkhuizen, de Sint-Ursulakerk, het traditionele Brunnenfest en groene routes naar de Taunus.",
    "kicker": "Hessen · historische stad aan de voet van de Taunus",
    "lead": "Op korte afstand van Frankfurt verandert Oberursel van metropoolrand in een charmante oude stad met vakwerkhuizen, fonteinen en de bossen van de Taunus vlakbij.",
    "support": "Verken de oude stad, de Sint-Ursulakerk, musea en het omliggende landschap op de interactieve kaart van Europe Explorer.",
    "cta": "Oberursel op de kaart ontdekken",
    "storyTitle": "Een stad aan de beek, met de Taunus binnen bereik",
    "story": "Oberursel ligt op de zuidelijke helling van de Taunus, tussen de metropoolregio Frankfurt en de bossen van de Hochtaunus. De nederzetting Ursella wordt al in 791 genoemd; de naam hangt samen met de Urselbach, die vroeger talrijke molens aandreef. Oberursel kreeg in 1444 stadsrechten en groeide in de middeleeuwen uit tot een ambachts- en handelsplaats, vooral dankzij weverijen, lakenmakers en textielhandel. De Dertigjarige Oorlog verwoestte de stad zwaar. Daarom dateert een groot deel van het huidige historische centrum uit de herbouw na 1650. De Sint-Ursulakerk met haar opvallende toren verheft zich boven de smalle straatjes. Het oude raadhuis met zijn poortdoorgang, het marktplein en het Vortaunusmuseum vertellen het lokale verhaal. Oberursel staat ook bekend als de «fonteinenstad»: het traditionele Brunnenfest brengt binnenplaatsen en oude straatjes tot leven. Ten noorden van de stad beginnen al snel weilanden en Taunusbossen.",
    "factLabel": "Wist je dat?",
    "fact": "Oberursel kreeg in 1444 stadsrechten. De Sint-Ursulakerk staat op een plek met een veel oudere religieuze geschiedenis.",
    "imageAlt": "De Sint-Ursulakerk boven het historische centrum van Oberursel",
    "back": "Terug naar Hessen"
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params?.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Oberursel (Taunus)','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'Hesse, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Oberursel (Taunus)','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Oberursel (Taunus)</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Oberursel (Taunus)</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="5988" height="3857" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
