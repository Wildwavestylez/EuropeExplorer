const SITE='https://europe-explorer.org', SLUG='/places/germany/dachau', ID='de-dachau'
const CENTER={lat:'48.2606',lon:'11.4340',zoom:'16'}, SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Schloss%20Dachau%20%40%20Stadt%20Dachau%2C%20Monika%20D%C3%B6ring.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Schloss_Dachau_%40_Stadt_Dachau%2C_Monika_D%C3%B6ring.jpg","author":"Erchana","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":4032,"height":3024}
const COUNTRY={cs:'Německo',de:'Deutschland',en:'Germany',es:'Alemania',fr:'Allemagne',it:'Germania',nl:'Duitsland'}, REGION={cs:'Bavorsko',de:'Bayern',en:'Bavaria',es:'Baviera',fr:'Bavière',it:'Baviera',nl:'Beieren'}
const T={
  "cs": {
    "locale": "cs_DE",
    "title": "Dachau – historické město, zámek a paměť | Europe Explorer",
    "description": "Poznejte Dachau u Mnichova: historické centrum, renesanční zámek, uměleckou kolonii a významná místa paměti 20. století.",
    "kicker": "Dachau – město s vrstevnatou historií",
    "lead": "Nad řekou Amper leží Dachau, město s půvabným historickým centrem, renesančním zámkem a kulturní tradicí. Jeho jméno zároveň připomíná nacistické zločiny a povinnost uchovávat paměť obětí.",
    "support": "Prohlédněte si historické centrum, zámek i místa paměti na mapě Europe Exploreru.",
    "cta": "Objevit Dachau na mapě",
    "storyTitle": "Bavorské sídlo, umělecká kolonie i místo paměti",
    "story": "Dachau leží severozápadně od Mnichova na vyvýšenině nad řekou Amper. První písemná zmínka pochází z roku 805; ve středověku se rozvíjelo jako tržní městečko a později se stalo sídlem bavorské šlechty. Zámek, přestavěný v 16. století na renesanční rezidenci, připomíná dobu, kdy zdejší krajina patřila k letním sídlům mnichovského dvora. V 19. století přitahovalo Dachau malíře a vznikla zde umělecká kolonie, která zachycovala mokřady, světlo a venkovský život okolí. Roku 1933 byl nedaleko města zřízen nacistický koncentrační tábor Dachau, první stálý tábor režimu v Německu a vzor pro další táborový systém. Stal se místem věznění, násilí a smrti. Dnešní památník uchovává svědectví obětí a slouží historickému vzdělávání. Historické město a pamětní areál jsou dvě odlišné, ale důležité části návštěvy.",
    "factLabel": "Věděli jste?",
    "fact": "Tábor Dachau byl otevřen 22. března 1933 a osvobozen americkými jednotkami 29. dubna 1945.",
    "alt": "Renesanční zámek Dachau nad historickým městem a údolím řeky Amper",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Dachau – historische Stadt, Schloss und Erinnerung | Europe Explorer",
    "description": "Entdecke Dachau bei München: Altstadt, Renaissance-Schloss, Künstlerkolonie und wichtige Erinnerungsorte des 20. Jahrhunderts.",
    "kicker": "Dachau – eine Stadt mit vielschichtiger Geschichte",
    "lead": "Über der Amper liegt Dachau mit einer reizvollen Altstadt, einem Renaissance-Schloss und Kulturtradition. Der Name erinnert zugleich an NS-Verbrechen und die Verantwortung, die Opfer nicht zu vergessen.",
    "support": "Entdecke Altstadt, Schloss und Erinnerungsorte Dachaus auf der Europe-Explorer-Karte.",
    "cta": "Dachau auf der Karte entdecken",
    "storyTitle": "Bayerischer Herrschaftssitz, Künstlerstadt und Erinnerungsort",
    "story": "Dachau liegt nordwestlich von München auf einer Anhöhe über der Amper. Die erste urkundliche Erwähnung stammt aus dem Jahr 805; im Mittelalter entwickelte sich der Ort zum Markt und später zu einem Sitz des bayerischen Adels. Das im 16. Jahrhundert zur Renaissance-Residenz umgestaltete Schloss erinnert an die Zeit, als die Landschaft zu den Sommersitzen des Münchner Hofes gehörte. Im 19. Jahrhundert zog Dachau Maler an und wurde zur Künstlerkolonie, die Moore, Licht und das ländliche Leben festhielt. 1933 errichtete das NS-Regime nahe der Stadt das Konzentrationslager Dachau, sein erstes reguläres Lager in Deutschland und ein Modell für das spätere Lagersystem. Es wurde zum Ort von Haft, Gewalt und Tod. Die heutige Gedenkstätte bewahrt Zeugnisse der Opfer und dient der historischen Bildung. Altstadt und Gedenkareal sind unterschiedliche, aber wichtige Seiten eines Besuchs.",
    "factLabel": "Schon gewusst?",
    "fact": "Das Konzentrationslager Dachau wurde am 22. März 1933 eröffnet und am 29. April 1945 von US-Truppen befreit.",
    "alt": "Renaissance-Schloss Dachau über der historischen Stadt und dem Ampertal",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_DE",
    "title": "Dachau – historic town, palace and remembrance | Europe Explorer",
    "description": "Discover Dachau near Munich: a historic old town, Renaissance palace, artists’ colony and important sites of 20th-century remembrance.",
    "kicker": "Dachau – a town shaped by layered history",
    "lead": "Above the Amper River, Dachau combines a characterful old town, a Renaissance palace and a cultural tradition. Its name also recalls Nazi crimes and the duty to remember their victims.",
    "support": "Explore Dachau’s old town, palace and memorial sites on the Europe Explorer map.",
    "cta": "Explore Dachau on the map",
    "storyTitle": "From Bavarian residence to artists’ town and place of remembrance",
    "story": "Dachau lies northwest of Munich on a rise above the Amper River. Its first written mention dates to 805; in the Middle Ages it grew as a market town and later became a seat of Bavarian nobility. Dachau Palace, transformed into a Renaissance residence in the 16th century, recalls a time when the landscape served as a summer retreat for the Munich court. In the 19th century, painters arrived and formed an artists’ colony, drawn to nearby wetlands, changing light and rural scenes. In 1933, the Nazi regime established Dachau concentration camp near the town, its first regular camp in Germany and a model for the wider camp system. It became a place of imprisonment, violence and death. Today, the memorial preserves victims’ testimony and supports historical education. The old town and memorial grounds are distinct, yet both are essential to understanding Dachau’s complex history.",
    "factLabel": "Did you know?",
    "fact": "Dachau concentration camp opened on 22 March 1933 and was liberated by US forces on 29 April 1945.",
    "alt": "Renaissance Dachau Palace above the historic town and Amper valley",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_DE",
    "title": "Dachau – ciudad histórica, palacio y memoria | Europe Explorer",
    "description": "Descubre Dachau cerca de Múnich: casco histórico, palacio renacentista, colonia artística y lugares de memoria del siglo XX.",
    "kicker": "Dachau – una ciudad de historia compleja",
    "lead": "Sobre el río Amper se encuentra Dachau, con un casco histórico atractivo, un palacio renacentista y tradición cultural. Su nombre recuerda también los crímenes nazis y el deber de preservar la memoria de las víctimas.",
    "support": "Explora el casco antiguo, el palacio y los lugares de memoria en el mapa de Europe Explorer.",
    "cta": "Explorar Dachau en el mapa",
    "storyTitle": "Residencia bávara, ciudad de artistas y lugar de memoria",
    "story": "Dachau se encuentra al noroeste de Múnich, en una elevación sobre el río Amper. Su primera mención escrita data de 805; en la Edad Media creció como mercado y más tarde fue sede de la nobleza bávara. El palacio, transformado en residencia renacentista en el siglo XVI, recuerda la época en que el paisaje servía de retiro estival a la corte muniquesa. En el siglo XIX llegaron pintores y nació una colonia artística atraída por los humedales, la luz cambiante y la vida rural. En 1933, el régimen nazi estableció cerca de la ciudad el campo de Dachau, su primer campo regular en Alemania y un modelo para el sistema posterior. Fue lugar de encarcelamiento, violencia y muerte. Hoy el memorial conserva testimonios de las víctimas y promueve la educación histórica. El casco antiguo y el recinto conmemorativo son espacios distintos, pero ambos ayudan a comprender la compleja historia de Dachau.",
    "factLabel": "¿Sabías que…?",
    "fact": "El campo de Dachau abrió el 22 de marzo de 1933 y fue liberado por tropas estadounidenses el 29 de abril de 1945.",
    "alt": "Palacio renacentista de Dachau sobre la ciudad histórica y el valle del Amper",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_DE",
    "title": "Dachau – ville historique, château et mémoire | Europe Explorer",
    "description": "Découvrez Dachau près de Munich : vieille ville, château Renaissance, colonie d’artistes et lieux majeurs de mémoire du XXe siècle.",
    "kicker": "Dachau – une ville aux histoires multiples",
    "lead": "Sur les hauteurs de l’Amper, Dachau associe une vieille ville pleine de caractère, un château Renaissance et une tradition culturelle. Son nom rappelle aussi les crimes nazis et le devoir de préserver la mémoire des victimes.",
    "support": "Explorez la vieille ville, le château et les lieux de mémoire sur la carte Europe Explorer.",
    "cta": "Explorer Dachau sur la carte",
    "storyTitle": "Résidence bavaroise, ville d’artistes et lieu de mémoire",
    "story": "Dachau se trouve au nord-ouest de Munich, sur une hauteur dominant l’Amper. Sa première mention écrite remonte à 805 ; au Moyen Âge, le bourg se développa comme marché, puis devint un siège de la noblesse bavaroise. Transformé au XVIe siècle en résidence Renaissance, le château évoque l’époque où les environs servaient de retraite estivale à la cour munichoise. Au XIXe siècle, des peintres s’y installèrent et formèrent une colonie artistique, attirée par les marais, la lumière et les paysages ruraux. En 1933, le régime nazi établit près de la ville le camp de Dachau, son premier camp régulier en Allemagne et un modèle pour le système ultérieur. Il fut un lieu d’emprisonnement, de violence et de mort. Aujourd’hui, le mémorial conserve les témoignages des victimes et contribue à l’éducation historique. Vieille ville et site commémoratif sont distincts, mais essentiels pour comprendre l’histoire complexe de Dachau.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le camp de Dachau ouvrit le 22 mars 1933 et fut libéré par les forces américaines le 29 avril 1945.",
    "alt": "Château Renaissance de Dachau au-dessus de la ville historique et de la vallée de l’Amper",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_DE",
    "title": "Dachau – città storica, palazzo e memoria | Europe Explorer",
    "description": "Scopri Dachau vicino a Monaco: centro storico, palazzo rinascimentale, colonia di artisti e importanti luoghi della memoria del Novecento.",
    "kicker": "Dachau – una città dalla storia stratificata",
    "lead": "Sopra il fiume Amper sorge Dachau, con un centro storico suggestivo, un palazzo rinascimentale e una tradizione culturale. Il suo nome ricorda anche i crimini nazisti e il dovere di custodire la memoria delle vittime.",
    "support": "Esplora il centro storico, il palazzo e i luoghi della memoria sulla mappa Europe Explorer.",
    "cta": "Esplora Dachau sulla mappa",
    "storyTitle": "Residenza bavarese, città degli artisti e luogo della memoria",
    "story": "Dachau si trova a nord-ovest di Monaco, su un’altura sopra l’Amper. La prima menzione scritta risale all’805; nel Medioevo si sviluppò come mercato e in seguito divenne una sede della nobiltà bavarese. Il palazzo, trasformato in residenza rinascimentale nel XVI secolo, ricorda il periodo in cui il paesaggio era una meta estiva della corte monacense. Nel XIX secolo arrivarono pittori e nacque una colonia artistica, attratta dalle zone umide, dalla luce mutevole e dalla vita rurale. Nel 1933 il regime nazista istituì vicino alla città il campo di Dachau, il primo campo regolare in Germania e un modello per il sistema successivo. Fu luogo di prigionia, violenza e morte. Oggi il memoriale conserva le testimonianze delle vittime e sostiene l’educazione storica. Il centro storico e l’area commemorativa sono luoghi distinti, ma entrambi aiutano a comprendere la complessa storia di Dachau.",
    "factLabel": "Lo sapevi?",
    "fact": "Il campo di Dachau aprì il 22 marzo 1933 e fu liberato dalle forze statunitensi il 29 aprile 1945.",
    "alt": "Palazzo rinascimentale di Dachau sopra la città storica e la valle dell’Amper",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_DE",
    "title": "Dachau – historische stad, paleis en herinnering | Europe Explorer",
    "description": "Ontdek Dachau bij München: historische binnenstad, renaissancepaleis, kunstenaarskolonie en belangrijke herinneringsplaatsen uit de twintigste eeuw.",
    "kicker": "Dachau – een stad met meerdere historische lagen",
    "lead": "Boven de rivier de Amper ligt Dachau, met een karaktervolle oude binnenstad, een renaissancepaleis en een culturele traditie. De naam herinnert ook aan nazi-misdaden en de verantwoordelijkheid om slachtoffers te blijven herdenken.",
    "support": "Verken de oude binnenstad, het paleis en de herinneringsplaatsen op de Europe Explorer-kaart.",
    "cta": "Ontdek Dachau op de kaart",
    "storyTitle": "Van Beierse residentie tot kunstenaarsstad en plaats van herinnering",
    "story": "Dachau ligt ten noordwesten van München op een hoogte boven de Amper. De eerste schriftelijke vermelding dateert uit 805; in de middeleeuwen groeide het uit tot marktstad en later tot een zetel van de Beierse adel. Het paleis, in de zestiende eeuw verbouwd tot renaissanceverblijf, herinnert aan de tijd waarin het landschap een zomerverblijf van het hof van München was. In de negentiende eeuw vestigden schilders zich hier en ontstond een kunstenaarskolonie, aangetrokken door moerassen, wisselend licht en het landelijke leven. In 1933 richtte het naziregime vlak bij de stad concentratiekamp Dachau op, het eerste reguliere kamp in Duitsland en een model voor het latere systeem. Het werd een plaats van gevangenschap, geweld en dood. Het huidige herdenkingscentrum bewaart getuigenissen van slachtoffers en ondersteunt historisch onderwijs. De oude stad en het herdenkingsgebied zijn verschillend, maar beide belangrijk om Dachau’s complexe geschiedenis te begrijpen.",
    "factLabel": "Wist je dat?",
    "fact": "Concentratiekamp Dachau opende op 22 maart 1933 en werd op 29 april 1945 door Amerikaanse troepen bevrijd.",
    "alt": "Renaissancepaleis Dachau boven de historische stad en het Amperdal",
    "back": "Terug naar Europe Explorer"
  }
}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'DE',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():null;if(!lang)return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}});const t=T[lang],canonical=SITE+'/'+lang+SLUG,alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n'),languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join(''),jsonLd=[{'@context':'https://schema.org','@type':'Mountain',name:'Dachau',alternateName:['Dachau, Bavaria','Stadt Dachau'],containedInPlace:{'@type':'AdministrativeArea',name:'Bavaria, Germany'},description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:48.2606,longitude:11.4340}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Bavaria',item:SITE+'/'+lang+'/places/germany/bavaria'},{'@type':'ListItem',position:2,name:'Dachau',item:canonical}]}];const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace}.languages a.active{color:#f2a65a;background:#263647}.hero{padding:48px clamp(24px,8vw,130px);background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;margin-top:25px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:32px 22px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero"><div class="crumb"><a href="/${lang}/places/germany/bavaria" style="color:inherit;text-decoration:none">${escapeHtml(REGION[lang])}</a> · <span aria-current="page">Dachau</span></div><div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Dachau</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div><figure><img class="hero-photo" src="${PHOTO.src}" width="1600" height="1200" alt="${escapeHtml(t.alt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section></main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
