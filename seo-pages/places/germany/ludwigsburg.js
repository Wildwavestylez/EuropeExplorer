import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/ludwigsburg'
const DESTINATION_ID='de-ludwigsburg'
const CENTER={lat:'48.8975',lon:'9.1919',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Residenz_Schloss_Ludwigsburg.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Residenz_Schloss_Ludwigsburg.jpg","author":"ArminBredel","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"}
const REGION_PATH='/places/germany/baden-wuerttemberg'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bádensko-Württembersko",
    "country": "Německo",
    "title": "Ludwigsburg – velkolepá barokní rezidence Württemberska | Europe Explorer",
    "description": "Objevte Ludwigsburg: jeden z největších dochovaných barokních zámeckých areálů Evropy, zahrady Blühendes Barock a plánované barokní centrum.",
    "kicker": "Bádensko-Württembersko · město vybudované kolem vévodské rezidence",
    "lead": "Ludwigsburg nevznikal kolem dávného tržiště, ale z vůle württemberského vévody. Monumentální zámek, souměrné ulice a barokní náměstí vyprávějí příběh města naplánovaného jako kulisa panovnické moci.",
    "support": "Prozkoumejte Residenzschloss, zahrady Blühendes Barock, arkádové Marktplatz i historické centrum na mapě Europe Exploreru.",
    "cta": "Objevit Ludwigsburg na mapě",
    "storyTitle": "Město, které vyrostlo z vévodského snu",
    "factLabel": "Věděli jste?",
    "fact": "Residenzschloss tvoří 18 stavebních částí a má více než 450 místností; jeho stavba začala roku 1704 a hlavní rozšíření bylo dokončeno roku 1733.",
    "imageAlt": "Barokní průčelí rezidenčního zámku v Ludwigsburgu",
    "back": "Zpět na Německo",
    "story": "Dne 7. května 1704 položil vévoda Eberhard Ludwig základní kámen loveckého zámku na Erlachhofu. Z letního sídla se stávala reprezentativní rezidence, na níž pracovali Johann Friedrich Nette a italský architekt Donato Giuseppe Frisoni. V roce 1715 se vévoda rozhodl přesunout dvůr ze Stuttgartu a o tři roky později získalo nové sídlo městská práva. Ludwigsburg vznikal podle pravidelného plánu: široké rovné ulice, pastelové měšťanské domy a arkádový Marktplatz dodnes připomínají barokní urbanistickou vizi. Zámek se rozrůstal až do roku 1733. Jeho 18 stavebních částí a více než 450 místností uchovává soubor baroka, rokoka i klasicismu. Zahrady Blühendes Barock a menší Schloss Favorite rozšiřují rezidenční celek do krajiny. Samotné město zůstává součástí vévodského projektu."
  },
  "de": {
    "locale": "de_DE",
    "region": "Baden-Württemberg",
    "country": "Deutschland",
    "title": "Ludwigsburg – die große württembergische Barockresidenz | Europe Explorer",
    "description": "Entdecke Ludwigsburg: eines der größten erhaltenen Barockschlösser Europas, die Gärten Blühendes Barock und eine planmäßig angelegte Residenzstadt.",
    "kicker": "Baden-Württemberg · eine Stadt rund um die herzogliche Residenz",
    "lead": "Ludwigsburg entstand nicht um einen alten Marktplatz, sondern auf den Entschluss eines württembergischen Herzogs hin. Residenzschloss, geradlinige Straßen und barocke Plätze prägen die geplante Residenzstadt.",
    "support": "Entdecke das Residenzschloss, die Gärten Blühendes Barock, den Arkaden-Marktplatz und die historische Innenstadt auf der Europe-Explorer-Karte.",
    "cta": "Ludwigsburg auf der Karte entdecken",
    "storyTitle": "Eine Stadt aus dem Traum eines Herzogs",
    "factLabel": "Schon gewusst?",
    "fact": "Das Residenzschloss umfasst 18 Gebäudeteile und mehr als 450 Räume; der Bau begann 1704, die große Erweiterung wurde 1733 vollendet.",
    "imageAlt": "Barocke Fassade des Residenzschlosses Ludwigsburg",
    "back": "Zurück nach Deutschland",
    "story": "Am 7. Mai 1704 legte Herzog Eberhard Ludwig den Grundstein für ein Jagdschloss auf dem Erlachhof. Daraus wurde eine große Residenz, an der Johann Friedrich Nette und der italienische Baumeister Donato Giuseppe Frisoni mitwirkten. 1715 verlegte der Herzog seinen Hof von Stuttgart nach Ludwigsburg; 1718 erhielt die neue Siedlung Stadtrechte. Die Stadt wurde am Reißbrett entworfen: breite Straßen, pastellfarbene Bürgerhäuser und der Arkaden-Marktplatz prägen ihr barockes Gesicht. Das Schloss wuchs bis 1733 zum Vierflügelkomplex. Seine 18 Gebäudeteile und mehr als 450 Räume bewahren Barock, Rokoko und Klassizismus. Die Gartenanlage Blühendes Barock und das kleinere Schloss Favorite erweitern das Ensemble in die Landschaft. Die Stadt selbst gehört zum Residenzprojekt."
  },
  "en": {
    "locale": "en_US",
    "region": "Baden-Württemberg",
    "country": "Germany",
    "title": "Ludwigsburg – Württemberg’s grand Baroque residence | Europe Explorer",
    "description": "Explore Ludwigsburg: one of Europe’s largest surviving Baroque palace complexes, the Blühendes Barock gardens and a planned Baroque town centre.",
    "kicker": "Baden-Württemberg · a town shaped around a ducal residence",
    "lead": "Ludwigsburg did not grow around an ancient marketplace; it was created by a Duke of Württemberg. Its monumental palace, straight streets and arcaded square tell the story of a town planned for princely power.",
    "support": "Explore the Residential Palace, Blühendes Barock gardens, the arcaded Market Square and the historic centre on the Europe Explorer map.",
    "cta": "Explore Ludwigsburg on the map",
    "storyTitle": "A town born from a duke’s ambition",
    "factLabel": "Did you know?",
    "fact": "Ludwigsburg Residential Palace contains 18 building sections and more than 450 rooms; construction began in 1704 and its major expansion was completed in 1733.",
    "imageAlt": "The Baroque façade of Ludwigsburg Residential Palace",
    "back": "Back to Germany",
    "story": "On 7 May 1704, Duke Eberhard Ludwig laid the foundation stone for a hunting lodge on the Erlachhof estate. It grew into a grand residence shaped by Johann Friedrich Nette and the Italian architect Donato Giuseppe Frisoni. In 1715 the duke moved his court from Stuttgart; the new settlement received town rights in 1718. Ludwigsburg was laid out to a regular plan, with broad streets, pastel-coloured houses and an arcaded market square. The palace grew until 1733 into a four-wing complex. Its 18 building sections and more than 450 rooms preserve Baroque, Rococo and Neoclassical interiors. The Blühendes Barock gardens and smaller Favorite Palace extend the ensemble into the landscape. The town itself forms part of the ducal residence."
  },
  "es": {
    "locale": "es_ES",
    "region": "Baden-Wurtemberg",
    "country": "Alemania",
    "title": "Ludwigsburg – la gran residencia barroca de Württemberg | Europe Explorer",
    "description": "Descubre Ludwigsburg: uno de los mayores conjuntos palaciegos barrocos conservados de Europa, los jardines Blühendes Barock y su centro urbano planificado.",
    "kicker": "Baden-Wurtemberg · una ciudad nacida alrededor de la residencia ducal",
    "lead": "Ludwigsburg no creció alrededor de un antiguo mercado: nació por decisión de un duque de Württemberg. Su palacio monumental, calles rectas y plaza porticada hablan de una ciudad concebida para el poder principesco.",
    "support": "Explora el Palacio Residencial, los jardines Blühendes Barock, la plaza porticada y el casco histórico en el mapa de Europe Explorer.",
    "cta": "Descubrir Ludwigsburg en el mapa",
    "storyTitle": "Una ciudad nacida de la ambición de un duque",
    "factLabel": "¿Sabías que…?",
    "fact": "El Palacio Residencial reúne 18 cuerpos arquitectónicos y más de 450 salas; las obras comenzaron en 1704 y su gran ampliación terminó en 1733.",
    "imageAlt": "Fachada barroca del Palacio Residencial de Ludwigsburg",
    "back": "Volver a Alemania",
    "story": "El 7 de mayo de 1704, el duque Eberhard Ludwig colocó la primera piedra de un pabellón de caza en Erlachhof. El proyecto creció hasta convertirse en una gran residencia, con la participación de Johann Friedrich Nette y el arquitecto italiano Donato Giuseppe Frisoni. En 1715 el duque trasladó su corte desde Stuttgart y, en 1718, el asentamiento recibió derechos de ciudad. Ludwigsburg se trazó con un plan regular, calles amplias, casas de tonos pastel y una plaza porticada. El palacio siguió ampliándose hasta 1733 y adquirió cuatro alas. Sus 18 cuerpos arquitectónicos y más de 450 estancias conservan elementos barrocos, rococós y neoclásicos. Los jardines Blühendes Barock y el palacio Favorite prolongan el conjunto en el paisaje. La ciudad forma parte del proyecto ducal."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bade-Wurtemberg",
    "country": "Allemagne",
    "title": "Ludwigsburg – la grande résidence baroque du Wurtemberg | Europe Explorer",
    "description": "Découvrez Ludwigsburg : l’un des vastes ensembles palatiaux baroques conservés d’Europe, les jardins Blühendes Barock et une ville conçue autour de la résidence.",
    "kicker": "Bade-Wurtemberg · une ville façonnée autour d’une résidence ducale",
    "lead": "Ludwigsburg ne s’est pas développée autour d’un ancien marché : elle est née de la volonté d’un duc de Wurtemberg. Son immense palais, ses rues rectilignes et sa place à arcades racontent le projet d’une ville mise en scène pour le pouvoir princier.",
    "support": "Explorez le palais résidentiel, les jardins Blühendes Barock, la place à arcades et le centre historique sur la carte Europe Explorer.",
    "cta": "Découvrir Ludwigsburg sur la carte",
    "storyTitle": "Une ville née de l’ambition d’un duc",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le palais résidentiel compte 18 corps de bâtiment et plus de 450 pièces ; sa construction débuta en 1704 et sa grande extension s’acheva en 1733.",
    "imageAlt": "La façade baroque du palais résidentiel de Ludwigsburg",
    "back": "Retour en Allemagne",
    "story": "Le 7 mai 1704, le duc Eberhard Ludwig posa la première pierre d’un pavillon de chasse à Erlachhof. Le projet devint un vaste palais auquel contribuèrent Johann Friedrich Nette et l’architecte italien Donato Giuseppe Frisoni. En 1715, le duc transféra sa cour depuis Stuttgart ; la nouvelle agglomération obtint ses droits de ville en 1718. Ludwigsburg fut dessinée selon un plan régulier, avec de larges rues, des maisons aux tons pastel et une place bordée d’arcades. Le palais s’agrandit jusqu’en 1733. Ses 18 corps de bâtiment et plus de 450 pièces préservent le baroque, le rococo et le néoclassicisme. Les jardins Blühendes Barock et le plus petit château Favorite prolongent l’ensemble dans le paysage. La ville entière participe au projet résidentiel ducal."
  },
  "it": {
    "locale": "it_IT",
    "region": "Baden-Württemberg",
    "country": "Germania",
    "title": "Ludwigsburg – la grande residenza barocca del Württemberg | Europe Explorer",
    "description": "Scopri Ludwigsburg: uno dei maggiori complessi palaziali barocchi conservati in Europa, i giardini Blühendes Barock e il centro progettato attorno alla residenza.",
    "kicker": "Baden-Württemberg · una città nata attorno alla residenza ducale",
    "lead": "Ludwigsburg non si sviluppò attorno a un antico mercato: nacque per volontà di un duca del Württemberg. Il palazzo, le strade rettilinee e la piazza porticata raccontano una città concepita per il potere principesco.",
    "support": "Esplora la Residenza, i giardini Blühendes Barock, la piazza porticata e il centro storico sulla mappa Europe Explorer.",
    "cta": "Scopri Ludwigsburg sulla mappa",
    "storyTitle": "Una città nata dall’ambizione di un duca",
    "factLabel": "Lo sapevi?",
    "fact": "La Residenza comprende 18 corpi edilizi e oltre 450 stanze; i lavori iniziarono nel 1704 e la grande espansione terminò nel 1733.",
    "imageAlt": "La facciata barocca della Residenza di Ludwigsburg",
    "back": "Torna in Germania",
    "story": "Il 7 maggio 1704 il duca Eberhard Ludwig pose la prima pietra di un padiglione di caccia a Erlachhof. Il progetto divenne una vasta residenza, alla quale lavorarono Johann Friedrich Nette e l’architetto italiano Donato Giuseppe Frisoni. Nel 1715 il duca trasferì la corte da Stoccarda; nel 1718 l’insediamento ottenne i diritti di città. Ludwigsburg fu disegnata con un piano regolare, ampie strade, case dai colori pastello e una piazza porticata. Il palazzo continuò ad ampliarsi fino al 1733. I suoi 18 corpi edilizi e oltre 450 stanze conservano elementi barocchi, rococò e neoclassici. I giardini Blühendes Barock e il piccolo Schloss Favorite estendono l’insieme nel paesaggio. La città stessa appartiene al progetto residenziale ducale."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Baden-Württemberg",
    "country": "Duitsland",
    "title": "Ludwigsburg – de grote barokke residentie van Württemberg | Europe Explorer",
    "description": "Ontdek Ludwigsburg: een van Europa’s grootste bewaard gebleven barokke paleiscomplexen, de tuinen Blühendes Barock en een geplande residentiestad.",
    "kicker": "Baden-Württemberg · een stad rond de residentie van een hertog",
    "lead": "Ludwigsburg groeide niet rond een eeuwenoude markt, maar ontstond op initiatief van een hertog van Württemberg. Het monumentale paleis, de rechte straten en het plein met arcaden vertellen het verhaal van een stad voor vorstelijke macht.",
    "support": "Verken het residentiepaleis, de tuinen Blühendes Barock, het plein met arcaden en de historische binnenstad op de Europe Explorer-kaart.",
    "cta": "Ontdek Ludwigsburg op de kaart",
    "storyTitle": "Een stad geboren uit de ambitie van een hertog",
    "factLabel": "Wist je dat?",
    "fact": "Het residentiepaleis telt 18 bouwdelen en meer dan 450 kamers; de bouw begon in 1704 en de grote uitbreiding werd in 1733 voltooid.",
    "imageAlt": "De barokke gevel van het residentiepaleis in Ludwigsburg",
    "back": "Terug naar Duitsland",
    "story": "Op 7 mei 1704 legde hertog Eberhard Ludwig de eerste steen voor een jachtslot op Erlachhof. Het groeide uit tot een grote residentie waaraan Johann Friedrich Nette en de Italiaanse architect Donato Giuseppe Frisoni werkten. In 1715 verplaatste de hertog zijn hof vanuit Stuttgart; in 1718 kreeg de nederzetting stadsrechten. Ludwigsburg werd volgens een regelmatig plan aangelegd, met brede straten, pastelkleurige huizen en een marktplein met arcaden. Het paleis werd tot 1733 uitgebreid tot een complex met vier vleugels. De 18 bouwdelen en meer dan 450 kamers bewaren barok, rococo en neoclassicisme. De tuinen Blühendes Barock en het kleinere Schloss Favorite zetten het ensemble voort in het landschap. De stad zelf maakt deel uit van het residentieproject."
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Ludwigsburg','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'Baden-Württemberg, Germany'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)},'image':PHOTO.src},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Ludwigsburg','item':canonical}]}]};const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Ludwigsburg</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${esc(t.imageAlt)}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Ludwigsburg</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="6720" height="2756" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
