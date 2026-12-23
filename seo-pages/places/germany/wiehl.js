import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/wiehl'
const DESTINATION_ID='de-wiehl'
const CENTER={lat:'50.9615',lon:'7.5380',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Altstadt%20Wiehl.JPG',filePage:'https://commons.wikimedia.org/wiki/File:Altstadt_Wiehl.JPG',author:'Sebastian Hirsch',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/'}
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "country": "Německo",
    "title": "Wiehl – hrázděné domy, jeskyně a zelené Bergisches Land | Europe Explorer",
    "description": "Objevte Wiehl v Oberbergischer Kreis: historické hrázděné domy, kostel, Wiehler Tropfsteinhöhle a průmyslové dědictví regionu.",
    "kicker": "Město, kde se historie Oberbergu potkává s podzemním světem vápencové jeskyně",
    "lead": "Wiehl spojuje klidné historické centrum s průmyslovým příběhem Oberbergisches Land a pozoruhodnou krápníkovou jeskyní. Hrázděné domy, kostel i zelená krajina dávají městu osobitou tvář.",
    "support": "Prozkoumejte historické Wiehl, jeskyni i zajímavá místa Oberbergisches Land na mapě Europe Exploreru.",
    "cta": "Prozkoumat Wiehl na mapě",
    "storyTitle": "Od středověké vsi k městu mezi lesy a průmyslem",
    "story": "Wiehl se v písemných pramenech objevuje už roku 1131, kdy je zaznamenáno jméno Wila. Dlouho šlo o venkovské sídlo v krajině Oberbergisches Land, kde místní život určovaly zemědělství, lesy a vodní toky. Jeho historický charakter dodnes připomínají evangelický kostel a tradiční hrázděné domy v centru, jejichž fasády s typickými bergisch zelenými okenicemi vytvářejí půvabný obraz starého Oberbergu. V 19. století začala Wiehl měnit vodní energie, železnice a průmysl: provoz Ohler Hammer využíval vodu už od roku 1860, železniční spojení přišlo roku 1897 a o rok později vznikla továrna BPW, která se stala důležitým zaměstnavatelem. Město získalo statut v roce 1971. Pod zemí čeká další příběh: krápníková jeskyně objevená při těžbě vápence byla po náročném zpřístupnění otevřena veřejnosti roku 1927. Wiehl tak propojuje tradiční architekturu, technickou proměnu a krajinu utvářenou dávným mořem.",
    "factLabel": "Věděli jste?",
    "fact": "Wiehler Tropfsteinhöhle vznikla v devonských vápencích a její podzemní útvary připomínají dávné korálové útesy.",
    "imageAlt": "Historické centrum Wiehl s hrázděným domem, kostelem a typickou architekturou Oberbergisches Land",
    "back": "Zpět do Německa"
  },
  "de": {
    "locale": "de_DE",
    "country": "Deutschland",
    "title": "Wiehl – Fachwerk, Tropfsteinhöhle und grünes Bergisches Land | Europe Explorer",
    "description": "Entdecken Sie Wiehl im Oberbergischen Kreis mit historischem Fachwerk, Kirche, Tropfsteinhöhle und Industriegeschichte.",
    "kicker": "Ein Oberbergischer Ort zwischen Fachwerkgeschichte und faszinierender Unterwelt",
    "lead": "Wiehl verbindet einen beschaulichen historischen Ortskern mit der Industriegeschichte des Oberbergischen Landes und einer eindrucksvollen Tropfsteinhöhle. Fachwerk, Kirche und grüne Landschaft prägen den besonderen Charakter.",
    "support": "Entdecken Sie das historische Wiehl, die Höhle und die Umgebung des Oberbergischen Landes auf der Europe-Explorer-Karte.",
    "cta": "Wiehl auf der Karte entdecken",
    "storyTitle": "Vom alten Dorf zur Stadt zwischen Wald und Industrie",
    "story": "Wiehl wird bereits 1131 urkundlich erwähnt, damals unter dem Namen Wila. Lange war der Ort eine ländliche Siedlung im Oberbergischen Land, geprägt von Landwirtschaft, Wäldern und Wasserläufen. An den historischen Charakter erinnern bis heute die evangelische Kirche und typische Fachwerkhäuser im Zentrum. Ihre bergisch grünen Schlagläden und restaurierten Fassaden vermitteln ein lebendiges Bild des alten Oberbergs. Im 19. Jahrhundert veränderten Wasserkraft, Eisenbahn und Industrie den Ort: Der Ohler Hammer nutzte die Wiehl seit 1860, der Anschluss an das Bahnnetz folgte 1897 und ein Jahr später entstand die Bergische Patentachsenfabrik BPW, die zu einem bedeutenden Arbeitgeber wurde. 1971 erhielt Wiehl Stadtrecht. Unter der Erde wartet eine andere Geschichte: Die Tropfsteinhöhle wurde bei Sprengarbeiten in einem Kalksteinbruch entdeckt und nach aufwendiger Erschließung 1927 für Besucher geöffnet. Ihre Gänge liegen in devonischem Kalkstein, der einst in einem urzeitlichen Meer entstand. So vereint Wiehl Fachwerk und Ortsgeschichte, industrielle Entwicklung und eine geologische Welt, die weit älter ist als die Stadt selbst.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Wiehler Tropfsteinhöhle liegt in Kalkstein aus dem Devon und zeigt Ablagerungen eines urzeitlichen Korallenriffs.",
    "imageAlt": "Historische Fachwerkhäuser und Ortszentrum von Wiehl im Oberbergischen Land",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_GB",
    "country": "Germany",
    "title": "Wiehl – half-timbered streets, a cave and green Bergisches Land | Europe Explorer",
    "description": "Explore Wiehl in the Oberbergischer Kreis, with historic timber-framed houses, its church, a show cave and industrial heritage.",
    "kicker": "A town where Oberberg history meets a remarkable world beneath the hills",
    "lead": "Wiehl brings together a peaceful historic centre, the industrial story of Oberbergisches Land and an extraordinary dripstone cave. Traditional timber-framed houses, the church and green countryside give the town its distinctive character.",
    "support": "Explore historic Wiehl, its cave and the wider Oberbergisches Land on the Europe Explorer map.",
    "cta": "Explore Wiehl on the map",
    "storyTitle": "From an old settlement to a town shaped by forest and industry",
    "story": "Wiehl appears in written records as early as 1131, under the name Wila. For centuries it remained a rural settlement in Oberbergisches Land, where farming, woodland and streams shaped everyday life. The Protestant church and traditional half-timbered houses in the centre still preserve this historic character. Their restored façades and distinctive Bergisch-green shutters offer a glimpse of the region’s older building culture. In the nineteenth century, water power, railways and industry transformed Wiehl: the Ohler Hammer used the river from 1860, railway access arrived in 1897, and the BPW axle factory was founded a year later, becoming a major local employer. Wiehl received town status in 1971. Another story lies underground. The dripstone cave was discovered during blasting in a limestone quarry and opened to visitors in 1927 after extensive work to make it accessible. Its passages formed in Devonian limestone, laid down in a prehistoric sea. Wiehl therefore brings together traditional architecture, industrial change and a geological landscape whose origins reach far beyond human history.",
    "factLabel": "Did you know?",
    "fact": "The Wiehl dripstone cave lies in Devonian limestone and contains traces of a prehistoric coral reef.",
    "imageAlt": "Historic half-timbered houses in the centre of Wiehl, Oberbergisches Land",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "country": "Alemania",
    "title": "Wiehl – casas entramadas, cueva y naturaleza del Bergisches Land | Europe Explorer",
    "description": "Descubre Wiehl, en el distrito de Oberbergischer Kreis: casas históricas, iglesia, cueva de estalactitas y legado industrial.",
    "kicker": "Un pueblo donde la historia de Oberberg se une a un fascinante mundo subterráneo",
    "lead": "Wiehl combina un tranquilo centro histórico con la historia industrial de Oberbergisches Land y una notable cueva de estalactitas. Las casas entramadas, la iglesia y el paisaje verde le dan una identidad propia.",
    "support": "Explora el Wiehl histórico, su cueva y los paisajes de Oberbergisches Land en el mapa de Europe Explorer.",
    "cta": "Explorar Wiehl en el mapa",
    "storyTitle": "De antiguo asentamiento a ciudad entre bosques e industria",
    "story": "Wiehl aparece en documentos escritos ya en 1131, con el nombre de Wila. Durante siglos fue un asentamiento rural en Oberbergisches Land, donde la agricultura, los bosques y los cursos de agua marcaban la vida cotidiana. La iglesia protestante y las casas tradicionales entramadas del centro conservan ese carácter histórico. Sus fachadas restauradas y las típicas contraventanas verdes de Bergisch evocan la arquitectura antigua de la región. En el siglo XIX, la energía hidráulica, el ferrocarril y la industria transformaron Wiehl: Ohler Hammer aprovechaba el río desde 1860, la conexión ferroviaria llegó en 1897 y al año siguiente se fundó la fábrica de ejes BPW, que se convirtió en un importante empleador local. Wiehl obtuvo el título de ciudad en 1971. Bajo tierra aguarda otra historia: la cueva de estalactitas fue descubierta durante voladuras en una cantera de caliza y, tras trabajos de acondicionamiento, abrió al público en 1927. Sus galerías se formaron en calizas devónicas de un antiguo mar. Así, Wiehl reúne arquitectura tradicional, transformación industrial y una geología mucho más antigua que la historia humana.",
    "factLabel": "¿Sabías que…?",
    "fact": "La cueva de Wiehl se encuentra en calizas del Devónico y conserva vestigios de un antiguo arrecife de coral.",
    "imageAlt": "Casas entramadas históricas en el centro de Wiehl, en Oberbergisches Land",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "country": "Allemagne",
    "title": "Wiehl – maisons à colombages, grotte et verdure du Bergisches Land | Europe Explorer",
    "description": "Découvrez Wiehl, dans l’Oberbergischer Kreis : maisons historiques, église, grotte aux concrétions et patrimoine industriel.",
    "kicker": "Une ville où l’histoire d’Oberberg rencontre un étonnant monde souterrain",
    "lead": "Wiehl associe un centre historique paisible, l’histoire industrielle de l’Oberbergisches Land et une remarquable grotte aux concrétions. Les maisons à colombages, l’église et les paysages verdoyants lui donnent son caractère singulier.",
    "support": "Explorez le Wiehl historique, sa grotte et les paysages de l’Oberbergisches Land sur la carte Europe Explorer.",
    "cta": "Découvrir Wiehl sur la carte",
    "storyTitle": "D’un ancien village à une ville entre forêt et industrie",
    "story": "Wiehl est mentionnée dans les documents écrits dès 1131, sous le nom de Wila. Pendant des siècles, elle reste un village rural de l’Oberbergisches Land, où l’agriculture, les forêts et les cours d’eau rythment la vie. L’église protestante et les maisons traditionnelles à colombages du centre témoignent encore de ce passé. Leurs façades restaurées et leurs volets verts typiques du Bergisches donnent un aperçu de l’architecture régionale. Au XIXe siècle, l’énergie hydraulique, le chemin de fer et l’industrie transforment Wiehl : l’Ohler Hammer utilise la rivière dès 1860, la liaison ferroviaire arrive en 1897 et l’usine d’essieux BPW est fondée l’année suivante, devenant un employeur majeur. Wiehl obtient le statut de ville en 1971. Sous terre se cache une autre histoire : la grotte aux concrétions est découverte lors de travaux dans une carrière de calcaire, puis ouverte au public en 1927 après son aménagement. Ses galeries se sont formées dans des calcaires dévoniens, déposés dans une mer ancienne. Wiehl relie ainsi architecture traditionnelle, mutations industrielles et géologie bien plus ancienne que l’histoire humaine.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La grotte de Wiehl se trouve dans des calcaires du Dévonien et conserve des traces d’un ancien récif corallien.",
    "imageAlt": "Maisons historiques à colombages du centre de Wiehl, dans l’Oberbergisches Land",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "country": "Germania",
    "title": "Wiehl – case a graticcio, grotta e verde Bergisches Land | Europe Explorer",
    "description": "Scopri Wiehl nell’Oberbergischer Kreis, tra case storiche a graticcio, chiesa, grotta di stalattiti e storia industriale.",
    "kicker": "Una città dove la storia di Oberberg incontra un affascinante mondo sotterraneo",
    "lead": "Wiehl unisce un tranquillo centro storico, la storia industriale dell’Oberbergisches Land e una suggestiva grotta di stalattiti. Le case a graticcio, la chiesa e il paesaggio verde le conferiscono un carattere particolare.",
    "support": "Esplora la Wiehl storica, la grotta e i paesaggi dell’Oberbergisches Land sulla mappa Europe Explorer.",
    "cta": "Scopri Wiehl sulla mappa",
    "storyTitle": "Da antico villaggio a città tra boschi e industria",
    "story": "Wiehl compare nei documenti scritti già nel 1131, con il nome di Wila. Per secoli fu un insediamento rurale nell’Oberbergisches Land, dove agricoltura, boschi e corsi d’acqua scandivano la vita quotidiana. La chiesa protestante e le tradizionali case a graticcio del centro conservano ancora questo carattere storico. Le facciate restaurate e le tipiche persiane verdi del Bergisches raccontano l’architettura più antica della regione. Nel XIX secolo energia idraulica, ferrovia e industria trasformarono Wiehl: l’Ohler Hammer sfruttava il fiume dal 1860, il collegamento ferroviario arrivò nel 1897 e l’anno seguente nacque la fabbrica di assi BPW, diventata un importante datore di lavoro locale. Wiehl ottenne il titolo di città nel 1971. Sotto terra si cela un’altra storia: la grotta di stalattiti fu scoperta durante le esplosioni in una cava di calcare e, dopo lavori di accesso e sicurezza, venne aperta al pubblico nel 1927. Le sue gallerie si formarono nei calcari devoniani di un mare preistorico. Wiehl unisce così architettura tradizionale, trasformazione industriale e una geologia molto più antica della storia umana.",
    "factLabel": "Lo sapevi?",
    "fact": "La grotta di Wiehl si trova in calcari del Devoniano e conserva tracce di un’antica barriera corallina.",
    "imageAlt": "Case storiche a graticcio nel centro di Wiehl, nell’Oberbergisches Land",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "country": "Duitsland",
    "title": "Wiehl – vakwerkhuizen, druipsteengrot en groen Bergisches Land | Europe Explorer",
    "description": "Ontdek Wiehl in de Oberbergischer Kreis met historische vakwerkhuizen, kerk, druipsteengrot en industrieel erfgoed.",
    "kicker": "Een plaats waar de geschiedenis van Oberberg samenkomt met een bijzondere ondergrondse wereld",
    "lead": "Wiehl combineert een rustig historisch centrum met de industriële geschiedenis van Oberbergisches Land en een indrukwekkende druipsteengrot. Vakwerkhuizen, de kerk en het groene landschap geven de plaats een eigen karakter.",
    "support": "Verken het historische Wiehl, de grot en het landschap van Oberbergisches Land op de Europe Explorer-kaart.",
    "cta": "Wiehl op de kaart ontdekken",
    "storyTitle": "Van oude nederzetting tot stad tussen bos en industrie",
    "story": "Wiehl wordt al in 1131 in schriftelijke bronnen genoemd, toen onder de naam Wila. Eeuwenlang bleef het een landelijke nederzetting in Oberbergisches Land, waar landbouw, bossen en waterlopen het dagelijks leven bepaalden. De protestantse kerk en traditionele vakwerkhuizen in het centrum herinneren nog aan die geschiedenis. Gerestaureerde gevels en de typische groene Bergische luiken geven een beeld van de oude regionale bouwcultuur. In de negentiende eeuw veranderden waterkracht, spoorwegen en industrie Wiehl: de Ohler Hammer gebruikte de rivier vanaf 1860, de spoorverbinding kwam in 1897 en een jaar later werd de BPW-assenfabriek opgericht, die uitgroeide tot een belangrijke werkgever. Wiehl kreeg in 1971 stadsrechten. Onder de grond wacht een ander verhaal: de druipsteengrot werd ontdekt bij explosiewerk in een kalksteengroeve en na uitgebreide ontsluiting in 1927 opengesteld voor bezoekers. De gangen liggen in Devoon kalksteen, gevormd in een prehistorische zee. Zo brengt Wiehl traditionele architectuur, industriële verandering en een geologisch verleden samen dat veel ouder is dan de menselijke geschiedenis.",
    "factLabel": "Wist je dat?",
    "fact": "De druipsteengrot van Wiehl ligt in Devoon kalksteen en bevat sporen van een oud koraalrif.",
    "imageAlt": "Historische vakwerkhuizen in het centrum van Wiehl, Oberbergisches Land",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Wiehl','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'North Rhine-Westphalia, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':'Wiehl','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <span aria-current="page">Wiehl</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Wiehl</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4272" height="2848" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
