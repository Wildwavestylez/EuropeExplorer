import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/walsrode'
const DESTINATION_ID='de-walsrode'
const CENTER={lat:'52.8604',lon:'9.5962',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Walsrode455Klosterkapelle%2BChor_d_Stadtkirche.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Walsrode455Klosterkapelle%2BChor_d_Stadtkirche.jpg',author:'Ulamm',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
const REGION_PATH='/places/germany/niedersachsen'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Dolní Sasko",
    "country": "Německo",
    "title": "Walsrode – historický klášter a slavný ptačí park v Lüneburském vřesovišti | Europe Explorer",
    "description": "Poznejte Walsrode: tisíciletý klášter, historické centrum, Heidemuseum Rischmannshof a známý Weltvogelpark v krajině Lüneburského vřesoviště.",
    "kicker": "Dolní Sasko · klášterní dědictví a příroda",
    "lead": "Walsrode spojuje klid starého klášterního města s jedním z nejznámějších přírodních zážitků Německa. Za historickou zdí se skrývá místo s více než tisíciletou pamětí a okolní Lüneburské vřesoviště zve k pomalému objevování.",
    "support": "Objevte klášter, historické centrum, Heidemuseum Rischmannshof i zelené okolí Walsrode na mapě Europe Exploreru.",
    "cta": "Objevit Walsrode na mapě",
    "storyTitle": "Město, jehož příběh začíná za klášterní zdí",
    "story": "Počátky Walsrode jsou spojeny s klášterem, který podle tradice založil hrabě Walo s manželkou Odelint v 10. století. První písemná zmínka pochází z roku 986, kdy král Ota III. potvrdil darování klášteru. Město získalo práva roku 1383, ale dějiny poznamenaly katastrofy: roku 1626 utrpělo během třicetileté války a velký požár v roce 1757 zničil značnou část tehdejší zástavby. Dnešní klášter je evangelickým ženským stiftovým domem a zůstává živým místem, ne pouhou památkou. Nedaleko připomíná Heidemuseum Rischmannshof tradiční venkovské hospodářství. Walsrode proslavil také Weltvogelpark, rozsáhlý park s tisíci ptáků a botanickou zahradou. Město nabízí nečekanou kombinaci středověkého dědictví, přírody a klidného života v Lüneburském vřesovišti.",
    "factLabel": "Věděli jste?",
    "fact": "Walsrode získalo městská práva v roce 1383; první písemná zmínka o klášteru a městě se váže k roku 986.",
    "imageAlt": "Historický klášterní areál Walsrode s kostelem sv. Jana",
    "back": "Zpět do Dolního Saska"
  },
  "de": {
    "locale": "de_DE",
    "region": "Niedersachsen",
    "country": "Deutschland",
    "title": "Walsrode – tausendjähriges Kloster, Vogelpark und Lüneburger Heide | Europe Explorer",
    "description": "Entdecke Walsrode: das historische Kloster, die Innenstadt, das Heidemuseum Rischmannshof und den berühmten Weltvogelpark in der Lüneburger Heide.",
    "kicker": "Niedersachsen · Klostererbe und Heide-Natur",
    "lead": "Walsrode verbindet die Ruhe einer alten Klosterstadt mit einem der bekanntesten Naturerlebnisse Deutschlands. Hinter der historischen Klostermauer liegt ein Ort mit mehr als tausend Jahren Geschichte; rundherum lädt die Lüneburger Heide zum langsamen Entdecken ein.",
    "support": "Entdecke Kloster, historische Innenstadt, Heidemuseum Rischmannshof und die grüne Umgebung Walsrodes auf der Europe-Explorer-Karte.",
    "cta": "Walsrode auf der Karte entdecken",
    "storyTitle": "Eine Stadt, deren Geschichte hinter der Klostermauer beginnt",
    "story": "Die Anfänge Walsrodes sind eng mit dem Kloster verbunden, das Graf Walo und seine Frau Odelint der Überlieferung nach im 10. Jahrhundert gründeten. Die erste urkundliche Erwähnung stammt aus dem Jahr 986, als König Otto III. eine Schenkung an das Kloster bestätigte. Stadtrechte erhielt Walsrode 1383. Die Geschichte wurde jedoch auch von Katastrophen geprägt: 1626 litt die Stadt im Dreißigjährigen Krieg, und ein verheerender Brand zerstörte 1757 große Teile der damaligen Bebauung. Das Kloster ist heute ein evangelisches Damenstift und bleibt ein lebendiger Ort statt bloßer Kulisse. Das Heidemuseum Rischmannshof bewahrt die Erinnerung an das traditionelle ländliche Leben der Region. Überregional bekannt ist Walsrode außerdem durch den Weltvogelpark mit Tausenden Vögeln und botanischen Anlagen. So vereint die Stadt mittelalterliches Erbe, Natur und die stille Weite der Lüneburger Heide.",
    "factLabel": "Schon gewusst?",
    "fact": "Walsrode erhielt 1383 Stadtrechte; die erste urkundliche Erwähnung des Klosters und der Stadt datiert auf 986.",
    "imageAlt": "Historische Klosteranlage Walsrode mit der St.-Johannis-Kirche",
    "back": "Zurück nach Niedersachsen"
  },
  "en": {
    "locale": "en_GB",
    "region": "Lower Saxony",
    "country": "Germany",
    "title": "Walsrode – ancient monastery, bird park and the Lüneburg Heath | Europe Explorer",
    "description": "Explore Walsrode: its historic monastery, town centre, Rischmannshof Heath Museum and famous Weltvogelpark in the Lüneburg Heath.",
    "kicker": "Lower Saxony · monastic heritage and heathland nature",
    "lead": "Walsrode brings together the quiet atmosphere of an old monastery town and one of Germany’s best-known nature attractions. Behind its historic monastery wall lies a place with more than a thousand years of memory, while the surrounding Lüneburg Heath invites unhurried discovery.",
    "support": "Find the monastery, historic centre, Rischmannshof Heath Museum and Walsrode’s green surroundings on the Europe Explorer map.",
    "cta": "Discover Walsrode on the map",
    "storyTitle": "A town whose story begins behind the monastery wall",
    "story": "Walsrode’s beginnings are tied to its monastery, traditionally founded in the tenth century by Count Walo and his wife Odelint. Its first documented mention dates to 986, when King Otto III confirmed a donation to the convent. The town received municipal rights in 1383, but its history also bears the mark of disaster: it suffered during the Thirty Years’ War in 1626, and a devastating fire in 1757 destroyed much of the settlement. Today the monastery is an Evangelical women’s convent and remains a living institution rather than a static monument. Nearby, the Rischmannshof Heath Museum preserves traditional rural heritage. Walsrode is also known for its Weltvogelpark, a large bird park with thousands of birds and botanical grounds. The town offers a distinctive blend of medieval heritage, nature and the gentle pace of the Lüneburg Heath.",
    "factLabel": "Did you know?",
    "fact": "Walsrode received town rights in 1383; its monastery and town were first documented in 986.",
    "imageAlt": "Historic Walsrode monastery complex and St John’s Church",
    "back": "Back to Lower Saxony"
  },
  "es": {
    "locale": "es_ES",
    "region": "Baja Sajonia",
    "country": "Alemania",
    "title": "Walsrode – monasterio milenario, parque de aves y brezales de Luneburgo | Europe Explorer",
    "description": "Descubre Walsrode: su monasterio histórico, centro antiguo, museo Rischmannshof y el famoso Weltvogelpark en los brezales de Luneburgo.",
    "kicker": "Baja Sajonia · patrimonio monástico y naturaleza",
    "lead": "Walsrode combina la tranquilidad de una antigua ciudad monástica con una de las experiencias naturales más conocidas de Alemania. Tras la muralla histórica se conserva un lugar con más de mil años de memoria, mientras los brezales de Luneburgo invitan a descubrir sin prisas.",
    "support": "Explora el monasterio, el centro histórico, el museo Rischmannshof y los espacios verdes de Walsrode en el mapa de Europe Explorer.",
    "cta": "Descubrir Walsrode en el mapa",
    "storyTitle": "Una ciudad cuya historia comienza tras la muralla del monasterio",
    "story": "Los orígenes de Walsrode están ligados al monasterio que, según la tradición, fundaron en el siglo X el conde Walo y su esposa Odelint. La primera mención documental data de 986, cuando Otón III confirmó una donación al convento. Walsrode obtuvo derechos de ciudad en 1383, aunque sufrió calamidades: en 1626 padeció la Guerra de los Treinta Años y un gran incendio destruyó buena parte del caserío en 1757. Hoy el monasterio es una institución evangélica de mujeres y sigue siendo un lugar vivo, no solo un monumento. Cerca, el museo Rischmannshof conserva la memoria de la vida rural tradicional. Walsrode también es célebre por su Weltvogelpark, un amplio parque con miles de aves y jardines botánicos. La ciudad reúne herencia medieval, naturaleza y el ritmo sereno de los brezales de Luneburgo.",
    "factLabel": "¿Sabías que…?",
    "fact": "Walsrode obtuvo derechos de ciudad en 1383; el monasterio y la localidad aparecen documentados por primera vez en 986.",
    "imageAlt": "Complejo histórico del monasterio de Walsrode y la iglesia de San Juan",
    "back": "Volver a Baja Sajonia"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Basse-Saxe",
    "country": "Allemagne",
    "title": "Walsrode – monastère millénaire, parc ornithologique et lande de Lunebourg | Europe Explorer",
    "description": "Découvrez Walsrode : son monastère historique, son centre ancien, le musée Rischmannshof et le célèbre Weltvogelpark dans la lande de Lunebourg.",
    "kicker": "Basse-Saxe · héritage monastique et nature",
    "lead": "Walsrode associe le calme d’une ancienne ville monastique à l’une des attractions naturelles les plus connues d’Allemagne. Derrière les murs historiques se trouve un lieu chargé de plus de mille ans de mémoire, tandis que la lande de Lunebourg invite à la découverte sans hâte.",
    "support": "Explorez le monastère, le centre historique, le musée Rischmannshof et les espaces verts de Walsrode sur la carte Europe Explorer.",
    "cta": "Découvrir Walsrode sur la carte",
    "storyTitle": "Une ville dont l’histoire commence derrière les murs du monastère",
    "story": "Les origines de Walsrode sont liées au monastère que, selon la tradition, le comte Walo et son épouse Odelint fondèrent au Xe siècle. Sa première mention écrite date de 986, lorsque le roi Otton III confirma une donation au couvent. Walsrode obtint ses droits de ville en 1383, mais fut aussi marquée par les catastrophes : la guerre de Trente Ans l’éprouva en 1626 et un incendie dévastateur détruisit une grande partie de la ville en 1757. Le monastère est aujourd’hui un établissement évangélique de femmes et demeure un lieu vivant. Tout près, le musée Rischmannshof évoque la vie rurale traditionnelle. Walsrode est également célèbre pour son Weltvogelpark, vaste parc abritant des milliers d’oiseaux et des jardins botaniques. La ville réunit patrimoine médiéval, nature et douceur de vivre au cœur de la lande de Lunebourg.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Walsrode obtint ses droits de ville en 1383 ; le monastère et la localité sont mentionnés pour la première fois en 986.",
    "imageAlt": "Ensemble historique du monastère de Walsrode et église Saint-Jean",
    "back": "Retour en Basse-Saxe"
  },
  "it": {
    "locale": "it_IT",
    "region": "Bassa Sassonia",
    "country": "Germania",
    "title": "Walsrode – monastero millenario, parco degli uccelli e brughiera di Luneburgo | Europe Explorer",
    "description": "Scopri Walsrode: il monastero storico, il centro antico, il museo Rischmannshof e il famoso Weltvogelpark nella brughiera di Luneburgo.",
    "kicker": "Bassa Sassonia · eredità monastica e natura",
    "lead": "Walsrode unisce la quiete di un’antica città monastica a una delle attrazioni naturalistiche più note della Germania. Dietro le mura storiche si cela un luogo con oltre mille anni di memoria, mentre la brughiera di Luneburgo invita a esplorare senza fretta.",
    "support": "Scopri il monastero, il centro storico, il museo Rischmannshof e il verde intorno a Walsrode sulla mappa Europe Explorer.",
    "cta": "Scopri Walsrode sulla mappa",
    "storyTitle": "Una città la cui storia comincia dietro le mura del monastero",
    "story": "Le origini di Walsrode sono legate al monastero che, secondo la tradizione, il conte Walo e sua moglie Odelint fondarono nel X secolo. La prima menzione documentaria risale al 986, quando Ottone III confermò una donazione al convento. Walsrode ottenne i diritti cittadini nel 1383, ma fu segnata anche da calamità: nel 1626 subì la Guerra dei Trent’anni e un grande incendio nel 1757 distrusse gran parte dell’abitato. Oggi il monastero è un istituto evangelico femminile e resta un luogo vivo. Poco distante, il museo Rischmannshof conserva la memoria della vita rurale tradizionale. Walsrode è conosciuta anche per il Weltvogelpark, un vasto parco con migliaia di uccelli e giardini botanici. La città offre un incontro tra eredità medievale, natura e il ritmo tranquillo della brughiera di Luneburgo.",
    "factLabel": "Lo sapevi?",
    "fact": "Walsrode ottenne i diritti cittadini nel 1383; monastero e località sono documentati per la prima volta nel 986.",
    "imageAlt": "Complesso storico del monastero di Walsrode e chiesa di San Giovanni",
    "back": "Torna in Bassa Sassonia"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Nedersaksen",
    "country": "Duitsland",
    "title": "Walsrode – eeuwenoud klooster, vogelpark en de Lüneburger Heide | Europe Explorer",
    "description": "Ontdek Walsrode: het historische klooster, de oude binnenstad, het Rischmannshof-heidemuseum en het beroemde Weltvogelpark in de Lüneburger Heide.",
    "kicker": "Nedersaksen · kloostererfgoed en heidenatuur",
    "lead": "Walsrode combineert de rust van een oude kloosterstad met een van Duitslands bekendste natuurbelevenissen. Achter de historische kloostermuur ligt een plek met meer dan duizend jaar geschiedenis, terwijl de Lüneburger Heide uitnodigt om rustig op ontdekking te gaan.",
    "support": "Ontdek het klooster, de historische binnenstad, het Rischmannshof-heidemuseum en het groene landschap rond Walsrode op de Europe Explorer-kaart.",
    "cta": "Ontdek Walsrode op de kaart",
    "storyTitle": "Een stad waarvan het verhaal achter de kloostermuur begint",
    "story": "De oorsprong van Walsrode is verbonden met het klooster dat volgens de overlevering in de tiende eeuw werd gesticht door graaf Walo en zijn vrouw Odelint. De eerste schriftelijke vermelding dateert uit 986, toen Otto III een schenking aan het klooster bevestigde. Walsrode kreeg stadsrechten in 1383, maar de geschiedenis werd ook door rampen getekend: in 1626 leed de stad onder de Dertigjarige Oorlog en een grote brand verwoestte in 1757 een groot deel van de bebouwing. Tegenwoordig is het klooster een evangelisch vrouwenstift en nog altijd een levende instelling. Het nabijgelegen Rischmannshof-heidemuseum bewaart de herinnering aan traditioneel plattelandsleven. Walsrode is daarnaast beroemd om het Weltvogelpark, een groot vogelpark met duizenden vogels en botanische tuinen. Zo brengt de stad middeleeuws erfgoed, natuur en het rustige ritme van de Lüneburger Heide samen.",
    "factLabel": "Wist je dat?",
    "fact": "Walsrode kreeg stadsrechten in 1383; klooster en plaats worden voor het eerst genoemd in 986.",
    "imageAlt": "Historisch kloostercomplex Walsrode en de Sint-Johanneskerk",
    "back": "Terug naar Nedersaksen"
  }
}

function html(lang){
 const t=T[lang]||T.de
 const langLinks=SUPPORTED.map(l=>'<a href="'+SLUG+'" hreflang="'+l+'" lang="'+l+'"'+(l===lang?' class="active" aria-current="page"':'')+'>'+l.toUpperCase()+'</a>').join('')
 const related=destinationDiscoveryHtml(lang,DESTINATION_ID)
 const jsonLd={'@context':'https://schema.org','@type':'TouristDestination','name':'Walsrode','description':t.description,'url':SITE+'/'+lang+SLUG,'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'containedInPlace':{'@type':'AdministrativeArea','name':'Lower Saxony, Germany'}}
 return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${SITE}/${lang}${SLUG}"><link rel="alternate" hreflang="x-default" href="${SITE}/de${SLUG}">${SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('')}<meta property="og:type" content="website"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${SITE}/${lang}${SLUG}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:48px clamp(22px,5.5vw,90px) 52px;background:radial-gradient(ellipse at 75% 15%,#20374b 0,transparent 55%)}.crumb{font:11px 'DM Mono',monospace;color:#8395a3;margin-bottom:28px}.crumb a{color:#b4c3ce;text-decoration:none}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(28px,5vw,76px);align-items:center}.kicker{font:11px 'DM Mono',monospace;letter-spacing:1.5px;text-transform:uppercase;color:#f2a65a;margin-bottom:17px}.hero h1{font:800 clamp(42px,7vw,88px)/.98 Manrope,sans-serif;letter-spacing:-3px;margin:0 0 23px;color:#f4f1e9}.lead{font-size:clamp(17px,2vw,22px);line-height:1.55;color:#d9e1e7;max-width:660px;margin:0 0 17px}.map-support{font-size:14px;line-height:1.7;color:#9fb0bd;max-width:600px;margin:0 0 24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:12px;padding:15px 20px;min-height:50px;background:#f2a65a;color:#101c2b;text-decoration:none;font-weight:700;border-radius:3px}.hero figure{margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border-radius:3px;background:#20374b}.photo-credit{margin-top:11px;font:10px 'DM Mono',monospace;color:#81919d}.photo-credit a{color:#b9c6cf}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${langLinks}</nav></header><main><section class="hero"><div class="crumb"><a href="/${lang}${REGION_PATH}">${esc(t.region)}</a> / <a href="/${lang}${COUNTRY_PATH}">${esc(t.country)}</a> / Walsrode</div><div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Walsrode</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div></div><figure><img class="hero-photo" src="${PHOTO.src}" width="2048" height="1536" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${related}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${esc(t.back)} ↗</a></footer></div></body></html>`
}
export async function onRequest({request}){const url=new URL(request.url);const lang=url.pathname.split('/')[1];if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404});return new Response(html(lang),{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
