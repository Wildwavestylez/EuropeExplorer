import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/bad-mergentheim'
const DESTINATION_ID='de-bad-mergentheim'
const CENTER={lat:'49.4925',lon:'9.7733',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://upload.wikimedia.org/wikipedia/commons/b/b2/Bad_Mergentheim-02-Deutschordensburg-2013-gje.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Bad_Mergentheim-02-Deutschordensburg-2013-gje.jpg","author":"Gerd Eichmann","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0/"}
const REGION_PATH='/places/germany/baden-wuerttemberg'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bádensko-Württembersko",
    "country": "Německo",
    "title": "Bad Mergentheim – řádový zámek a lázeňské město | Europe Explorer",
    "description": "Objevte Bad Mergentheim: zámek Německého řádu, historické centrum, zámecký park a rozlehlý lázeňský Kurpark.",
    "kicker": "Bádensko-Württembersko · historické město a lázně v údolí Tauberu",
    "lead": "Bad Mergentheim spojuje barokní rezidenci Německého řádu, půvabné historické centrum a zelené lázeňské parky v údolí Tauberu.",
    "support": "Prozkoumejte řádový zámek, tržiště i Kurpark přímo na interaktivní mapě Europe Exploreru.",
    "cta": "Objevit Bad Mergentheim na mapě",
    "storyTitle": "Rezidence řádu a pramen, který změnil město",
    "story": "Bad Mergentheim leží v údolí Tauberu a spojuje dějiny Německého řádu s tradicí lázeňského města. Mergentheim je písemně doložen roku 1058 a městská práva získal roku 1340. Od roku 1525 do roku 1809 zde sídlili vysocí a němečtí mistři řádu. Jejich rezidence, původně středověký vodní hrad, se proměnila v barokní zámek s reprezentativními sály, kostelem a renesančním schodištěm Berwart. Dnes v areálu sídlí muzeum Německého řádu. Historické centrum navazuje na zámecký park, jehož podoba se měnila od barokních zahrad po anglický krajinářský styl. Roku 1826 objevil pastýř Franz Gehrig minerální pramen, který pomohl založit lázeňskou tradici. Kurpark s růžovou a japonskou zahradou i vodními prvky připomíná, že město propojuje dědictví, odpočinek a zdraví.",
    "factLabel": "Věděli jste?",
    "fact": "Minerální pramen, který odstartoval lázeňskou tradici, objevil pastýř Franz Gehrig roku 1826.",
    "imageAlt": "Pohled z ulice Burgstraße na zámek Německého řádu v Bad Mergentheim",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "region": "Baden-Württemberg",
    "country": "Deutschland",
    "title": "Bad Mergentheim – Ordensschloss und Kurstadt | Europe Explorer",
    "description": "Entdecke Bad Mergentheim mit Deutschordensschloss, historischer Altstadt, Schlosspark und weitläufigem Kurpark.",
    "kicker": "Baden-Württemberg · historische Stadt und Kurort im Taubertal",
    "lead": "Bad Mergentheim vereint die barocke Residenz des Deutschen Ordens, eine charmante Altstadt und grüne Kurparks im Taubertal.",
    "support": "Erkunde Deutschordensschloss, Marktplatz und Kurpark direkt auf der interaktiven Europe-Explorer-Karte.",
    "cta": "Bad Mergentheim auf der Karte entdecken",
    "storyTitle": "Ordensresidenz und eine Quelle, die die Stadt prägte",
    "story": "Bad Mergentheim liegt im Taubertal und verbindet die Geschichte des Deutschen Ordens mit der Tradition eines Heilbads. Mergentheim wurde 1058 erstmals erwähnt und erhielt 1340 Stadtrecht. Von 1525 bis 1809 residierten hier die Hoch- und Deutschmeister. Ihre Residenz entwickelte sich aus einer mittelalterlichen Wasserburg zu einem Barockschloss mit repräsentativen Räumen, Schlosskirche und der Renaissance-Wendeltreppe von Berwart. Heute beherbergt es das Deutschordensmuseum. Die Altstadt führt in den Schlosspark, der vom barocken Garten zur englischen Landschaftsanlage umgestaltet wurde. 1826 entdeckte Schäfer Franz Gehrig eine Mineralquelle, die den Aufstieg Mergentheims zum Kurort begründete. Der Kurpark mit Rosengarten, Japanischem Garten und Wasserläufen verbindet Ordensgeschichte, Erholung und Gesundheit.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Mineralquelle, die den Kurort begründete, entdeckte Schäfer Franz Gehrig im Jahr 1826.",
    "imageAlt": "Blick von der Burgstraße auf das Deutschordensschloss Bad Mergentheim",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_US",
    "region": "Baden-Württemberg",
    "country": "Germany",
    "title": "Bad Mergentheim – Teutonic palace and spa town | Europe Explorer",
    "description": "Explore Bad Mergentheim, its Teutonic Order palace, historic centre, palace gardens and spa park.",
    "kicker": "Baden-Württemberg · historic town and spa in the Tauber valley",
    "lead": "Bad Mergentheim brings together a Baroque Teutonic Order residence, a charming old town and leafy spa gardens in the Tauber valley.",
    "support": "Explore the Order’s palace, market square and Kurpark on the interactive Europe Explorer map.",
    "cta": "Discover Bad Mergentheim on the map",
    "storyTitle": "An Order’s residence and the spring that shaped a town",
    "story": "Bad Mergentheim sits in the Tauber valley, where the history of the Teutonic Order meets the tradition of a spa town. Mergentheim was first recorded in 1058 and received town rights in 1340. From 1525 until 1809, the Order’s Grand and German Masters resided here. Their seat grew from a medieval moated castle into a Baroque palace, with ceremonial rooms, a palace church and the Renaissance spiral staircase known as the Berwart Staircase. Today it houses the Museum of the Teutonic Order. The historic centre leads into palace gardens, reshaped from formal Baroque grounds into an English landscape park. In 1826, shepherd Franz Gehrig discovered a mineral spring that helped establish the spa tradition. The Kurpark, with rose and Japanese gardens and water features, reflects the town’s blend of history, relaxation and health.",
    "factLabel": "Did you know?",
    "fact": "Shepherd Franz Gehrig discovered the mineral spring that launched the spa tradition in 1826.",
    "imageAlt": "View from Burgstraße towards the Teutonic Order palace in Bad Mergentheim",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "region": "Baden-Württemberg",
    "country": "Alemania",
    "title": "Bad Mergentheim – palacio de la Orden Teutónica y balneario | Europe Explorer",
    "description": "Descubre Bad Mergentheim, su palacio de la Orden Teutónica, casco histórico, jardines y parque termal.",
    "kicker": "Baden-Württemberg · ciudad histórica y termal en el valle del Tauber",
    "lead": "Bad Mergentheim reúne una residencia barroca de la Orden Teutónica, un encantador casco antiguo y jardines termales junto al Tauber.",
    "support": "Explora el palacio, la plaza del mercado y el Kurpark en el mapa interactivo de Europe Explorer.",
    "cta": "Descubrir Bad Mergentheim en el mapa",
    "storyTitle": "La residencia de una Orden y el manantial que marcó la ciudad",
    "story": "Bad Mergentheim se encuentra en el valle del Tauber y une la historia de la Orden Teutónica con la tradición termal. Mergentheim aparece documentada en 1058 y obtuvo derechos urbanos en 1340. De 1525 a 1809 fue residencia de los grandes maestres de la Orden. Su sede pasó de castillo medieval con foso a palacio barroco con salas, iglesia y la escalera renacentista de Berwart. Hoy alberga el Museo de la Orden Teutónica. El casco antiguo conduce a los jardines del palacio, transformados del diseño barroco a un parque paisajístico inglés. En 1826, el pastor Franz Gehrig descubrió un manantial mineral que impulsó la tradición balnearia. El Kurpark, con rosaleda, jardín japonés y cursos de agua, expresa la unión de historia, descanso y bienestar.",
    "factLabel": "¿Sabías que…?",
    "fact": "El pastor Franz Gehrig descubrió en 1826 el manantial mineral que impulsó la tradición termal.",
    "imageAlt": "Vista desde Burgstraße hacia el palacio de la Orden Teutónica en Bad Mergentheim",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bade-Wurtemberg",
    "country": "Allemagne",
    "title": "Bad Mergentheim – palais de l’Ordre teutonique et ville thermale | Europe Explorer",
    "description": "Découvrez Bad Mergentheim, son palais de l’Ordre teutonique, sa vieille ville, ses jardins et son parc thermal.",
    "kicker": "Bade-Wurtemberg · ville historique et thermale dans la vallée de la Tauber",
    "lead": "Bad Mergentheim associe une résidence baroque de l’Ordre teutonique, une vieille ville pleine de charme et des jardins thermaux verdoyants.",
    "support": "Explorez le palais, la place du marché et le Kurpark sur la carte interactive Europe Explorer.",
    "cta": "Découvrir Bad Mergentheim sur la carte",
    "storyTitle": "Une résidence de l’Ordre et la source qui transforma la ville",
    "story": "Bad Mergentheim s’étend dans la vallée de la Tauber et associe l’histoire de l’Ordre teutonique à la tradition thermale. Mergentheim est mentionnée en 1058 et reçoit le droit de cité en 1340. De 1525 à 1809, elle devient la résidence des grands maîtres. Leur demeure, château fort médiéval entouré d’eau, se transforme en palais baroque avec salles d’apparat, église et escalier Renaissance en colimaçon de Berwart. Le complexe accueille aujourd’hui le musée de l’Ordre teutonique. La vieille ville mène au parc du château, remodelé du jardin baroque au paysage anglais. En 1826, le berger Franz Gehrig découvre une source minérale qui lance la tradition thermale. Le Kurpark, avec roseraie, jardin japonais et jeux d’eau, unit patrimoine, détente et santé.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le berger Franz Gehrig découvrit en 1826 la source minérale à l’origine de la tradition thermale.",
    "imageAlt": "Vue depuis la Burgstraße vers le palais de l’Ordre teutonique à Bad Mergentheim",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "region": "Baden-Württemberg",
    "country": "Germania",
    "title": "Bad Mergentheim – palazzo dell’Ordine Teutonico e città termale | Europe Explorer",
    "description": "Scopri Bad Mergentheim: palazzo dell’Ordine Teutonico, centro storico, giardini del castello e parco termale.",
    "kicker": "Baden-Württemberg · città storica e termale nella valle del Tauber",
    "lead": "Bad Mergentheim unisce una residenza barocca dell’Ordine Teutonico, un centro storico affascinante e verdi parchi termali.",
    "support": "Esplora il palazzo, la piazza del mercato e il Kurpark sulla mappa interattiva di Europe Explorer.",
    "cta": "Scoprire Bad Mergentheim sulla mappa",
    "storyTitle": "La residenza dell’Ordine e la sorgente che cambiò la città",
    "story": "Bad Mergentheim sorge nella valle del Tauber e intreccia la storia dell’Ordine Teutonico con la tradizione termale. Mergentheim è citata nel 1058 e ottiene i diritti cittadini nel 1340. Dal 1525 al 1809 fu residenza dei gran maestri dell’Ordine. La sede, castello medievale con fossato, si trasformò in palazzo barocco con sale, chiesa e scala rinascimentale a chiocciola di Berwart. Oggi ospita il Museo dell’Ordine Teutonico. Il centro storico si collega al parco del castello, trasformato da giardino barocco a paesaggio all’inglese. Nel 1826 il pastore Franz Gehrig scoprì una sorgente minerale che avviò la tradizione termale. Il Kurpark, con roseti, giardino giapponese e giochi d’acqua, unisce storia, riposo e benessere.",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 1826 il pastore Franz Gehrig scoprì la sorgente minerale che diede inizio alla tradizione termale.",
    "imageAlt": "Vista da Burgstraße verso il palazzo dell’Ordine Teutonico a Bad Mergentheim",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Baden-Württemberg",
    "country": "Duitsland",
    "title": "Bad Mergentheim – paleis van de Duitse Orde en kuuroord | Europe Explorer",
    "description": "Ontdek Bad Mergentheim met het paleis van de Duitse Orde, historische binnenstad, kasteeltuinen en Kurpark.",
    "kicker": "Baden-Württemberg · historische stad en kuuroord in het Tauberdal",
    "lead": "Bad Mergentheim combineert een barokke residentie van de Duitse Orde, een sfeervolle oude stad en groene kuurtuinen in het Tauberdal.",
    "support": "Verken het paleis, marktplein en Kurpark op de interactieve kaart van Europe Explorer.",
    "cta": "Bad Mergentheim op de kaart ontdekken",
    "storyTitle": "Een residentie van de Orde en de bron die de stad vormde",
    "story": "Bad Mergentheim ligt in het Tauberdal en verbindt de geschiedenis van de Duitse Orde met de traditie van een kuuroord. Mergentheim wordt in 1058 vermeld en kreeg in 1340 stadsrechten. Van 1525 tot 1809 was het de residentie van de hoog- en Duitse meesters. Hun verblijf groeide uit een middeleeuwse waterburcht tot een barok paleis met zalen, paleiskerk en de renaissance-spiraaltrap van Berwart. Tegenwoordig is er het Museum van de Duitse Orde gevestigd. De historische binnenstad loopt over in het paleispark, dat veranderde van een barokke tuin in een Engels landschapspark. In 1826 ontdekte herder Franz Gehrig een mineraalbron die de kuurtraditie op gang bracht. Het Kurpark met rozentuin, Japanse tuin en waterelementen verbindt erfgoed, ontspanning en gezondheid.",
    "factLabel": "Wist je dat?",
    "fact": "Herder Franz Gehrig ontdekte in 1826 de mineraalbron die de kuurtraditie op gang bracht.",
    "imageAlt": "Uitzicht vanaf de Burgstraße op het paleis van de Duitse Orde in Bad Mergentheim",
    "back": "Terug naar Duitsland"
  }
}
function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Bad Mergentheim','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'Baden-Württemberg, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Bad Mergentheim','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Bad Mergentheim</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Bad Mergentheim</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="5184" height="3183" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
