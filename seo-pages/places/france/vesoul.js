import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/vesoul'
const DESTINATION_ID='fr-vesoul'
const CENTER={"lat":"47.623644","lon":"6.156861","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Vesoul_-_%C3%A9glise_Saint-Georges_-_vue_g%C3%A9n%C3%A9rale.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Vesoul_-_%C3%A9glise_Saint-Georges_-_vue_g%C3%A9n%C3%A9rale.jpg","author":"Remi Mathis","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/","width":3264,"height":2316}
const REGION_PATH='/places/france/bourgogne-franche-comte'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Vesoul","Vesoul, France","Vesoul, Haute-Saône","Vesoul, Bourgogne-Franche-Comté"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francie",
    "title": "Vesoul – historické město pod kopcem La Motte | Europe Explorer",
    "description": "Objevte kostel Saint-Georges, kapli na La Motte, staré měšťanské domy a muzeum malíře Jean-Léona Gérôma.",
    "kicker": "Město nad údolím Durgeon",
    "lead": "Vesoul se rozkládá pod vápencovým kopcem La Motte, který po staletí určoval jeho panorama i příběh.",
    "support": "Mapa se otevře v historickém centru; další body odpovídají aktuálnímu geografickému pokrytí Europe Exploreru.",
    "cta": "Prozkoumat Vesoul na mapě",
    "storyTitle": "La Motte, staré město a umění",
    "story": "Ve středověku stál na vrcholu La Motte strategický hrad a pod svahem se rozvíjela osada obklopená vinicemi a městskými hradbami. Vesoul prosluly trhy, obchodem a soudnictvím; víno z La Motte si oblíbili i burgundští vévodové. Po zničení části údolí na konci 15. století se město znovu rozrostlo kolem kostela Saint-Georges, jehož dnešní podoba představuje pozoruhodnou halovou stavbu z počátku 18. století. Na vrcholu kopce stojí kaple La Motte, postavená po epidemii cholery roku 1854 jako poděkování za ochranu města; dnešní stavba byla obnovena po požáru v roce 1967. Staré město uchovává měšťanské domy s renesančními a gotickými prvky a bývalý klášter uršulinek, dnes sídlo muzea Jean-Léon Gérôme. Malíř a sochař Gérôme se narodil ve Vesoulu roku 1824 a muzeum uchovává významnou sbírku jeho děl.",
    "factLabel": "Věděli jste?",
    "fact": "Kaple na La Motte byla vysvěcena roku 1857, tři roky po epidemii cholery, kterou město přečkalo.",
    "photoCredit": "Photo: Remi Mathis · CC BY-SA 3.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "Kostel Saint-Georges v historickém centru Vesoulu"
  },
  "de": {
    "locale": "de_DE",
    "region": "Bourgogne-Franche-Comté",
    "country": "Frankreich",
    "title": "Vesoul – historische Stadt unter dem Hügel La Motte | Europe Explorer",
    "description": "Entdecken Sie die Kirche Saint-Georges, die Kapelle auf La Motte, alte Stadthäuser und das Museum des Malers Jean-Léon Gérôme.",
    "kicker": "Eine Stadt über dem Durgeon-Tal",
    "lead": "Vesoul liegt unter dem Kalkhügel La Motte, der seit Jahrhunderten das Stadtbild und die Geschichte prägt.",
    "support": "Die Karte öffnet sich in der historischen Innenstadt; weitere Punkte spiegeln die aktuelle geografische Abdeckung von Europe Explorer wider.",
    "cta": " Vesoul auf der Karte",
    "storyTitle": "La Motte, Altstadt und Kunst",
    "story": "Im Mittelalter stand auf dem Gipfel der La Motte eine strategisch wichtige Burg; an den Hängen entwickelte sich eine Siedlung zwischen Weinbergen und Stadtmauern. Vesoul war für seine Märkte, den Handel und die Gerichtsbarkeit bekannt; der Wein von La Motte wurde sogar von den Herzögen von Burgund geschätzt. Nach der Zerstörung des Tals gegen Ende des 15. Jahrhunderts wuchs die Stadt rund um die Kirche Saint-Georges neu. Ihr heutiger Bau ist eine bemerkenswerte Hallenkirche aus dem frühen 18. Jahrhundert. Auf dem Hügel steht die Kapelle La Motte, die nach der Choleraepidemie von 1854 als Dank für den Schutz der Stadt errichtet wurde; nach einem Brand wurde sie 1967 wiederaufgebaut. Die Altstadt bewahrt Bürgerhäuser mit gotischen und Renaissanceelementen sowie das ehemalige Ursulinenkloster, heute Sitz des Museums Jean-Léon Gérôme. Der Maler und Bildhauer wurde 1824 in Vesoul geboren; das Museum besitzt eine bedeutende Sammlung seiner Werke.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Kapelle auf La Motte wurde 1857 geweiht, drei Jahre nach der Choleraepidemie.",
    "photoCredit": "Photo: Remi Mathis · CC BY-SA 3.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "Die Kirche Saint-Georges in der historischen Altstadt von Vesoul"
  },
  "en": {
    "locale": "en_GB",
    "region": "Bourgogne-Franche-Comté",
    "country": "France",
    "title": "Vesoul – a historic town beneath the hill of La Motte | Europe Explorer",
    "description": "Discover Saint-Georges Church, the hilltop chapel, historic townhouses and the museum of painter Jean-Léon Gérôme.",
    "kicker": "A town above the Durgeon valley",
    "lead": "Vesoul lies beneath the limestone hill of La Motte, a landmark that has shaped its skyline and story for centuries.",
    "support": "The map opens in the historic centre; nearby points reflect Europe Explorer’s current geographic coverage.",
    "cta": "Explore Vesoul on the map",
    "storyTitle": "La Motte, the old town and art",
    "story": "In the Middle Ages a strategically important castle stood on the summit of La Motte, while a settlement grew on the lower slopes among vineyards and town walls. Vesoul became known for its fairs, trade and courts; the wine grown on La Motte was even prized by the Dukes of Burgundy. After the valley was devastated at the end of the fifteenth century, the town prospered again around Saint-Georges Church, whose present building is a notable early-eighteenth-century hall church. The hilltop Chapel of La Motte was built after the cholera epidemic of 1854 in thanksgiving for the town’s protection; following a fire, it was rebuilt in 1967. The old centre preserves townhouses with Gothic and Renaissance details and the former Ursuline convent, now home to the Jean-Léon Gérôme Museum. The painter and sculptor was born in Vesoul in 1824, and the museum holds an important collection of his work.",
    "factLabel": "Did you know?",
    "fact": "The Chapel of La Motte was consecrated in 1857, three years after the cholera epidemic.",
    "photoCredit": "Photo: Remi Mathis · CC BY-SA 3.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "Saint-Georges Church in the historic centre of Vesoul"
  },
  "es": {
    "locale": "es_ES",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francia",
    "title": "Vesoul – ciudad histórica bajo la colina de La Motte | Europe Explorer",
    "description": "Descubre la iglesia de Saint-Georges, la capilla de La Motte, las casas antiguas y el museo del pintor Jean-Léon Gérôme.",
    "kicker": "Una ciudad sobre el valle del Durgeon",
    "lead": "Vesoul se extiende bajo la colina calcárea de La Motte, un relieve que ha marcado su paisaje y su historia durante siglos.",
    "support": "El mapa se abre en el centro histórico; los demás puntos reflejan la cobertura geográfica actual de Europe Explorer.",
    "cta": "Explorar Vesoul en el mapa",
    "storyTitle": "La Motte, casco antiguo y arte",
    "story": "En la Edad Media, la cima de La Motte estaba coronada por un castillo estratégico y, en sus laderas, creció una población rodeada de viñedos y murallas. Vesoul fue conocida por sus ferias, su comercio y sus tribunales; el vino de La Motte era apreciado incluso por los duques de Borgoña. Tras la destrucción del valle a finales del siglo XV, la ciudad prosperó de nuevo alrededor de la iglesia de Saint-Georges, cuya construcción actual es un notable templo de planta de salón de comienzos del siglo XVIII. En la colina se levanta la capilla de La Motte, construida después de la epidemia de cólera de 1854 como agradecimiento por la protección de la ciudad; tras un incendio fue reconstruida en 1967. El casco antiguo conserva casas burguesas con detalles góticos y renacentistas y el antiguo convento de las Ursulinas, hoy sede del Museo Jean-Léon Gérôme. El pintor y escultor nació en Vesoul en 1824 y el museo conserva una importante colección de sus obras.",
    "factLabel": "¿Sabías que…?",
    "fact": "La capilla de La Motte fue bendecida en 1857, tres años después de la epidemia de cólera.",
    "photoCredit": "Photo: Remi Mathis · CC BY-SA 3.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "La iglesia de Saint-Georges en el centro histórico de Vesoul"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bourgogne-Franche-Comté",
    "country": "France",
    "title": "Vesoul – une ville historique au pied de la Motte | Europe Explorer",
    "description": "Découvrez l’église Saint-Georges, la chapelle de la Motte, les hôtels anciens et le musée du peintre Jean-Léon Gérôme.",
    "kicker": "Une ville au-dessus de la vallée du Durgeon",
    "lead": "Vesoul s’étend au pied de la colline calcaire de la Motte, qui façonne son paysage et son histoire depuis des siècles.",
    "support": "La carte s’ouvre dans le centre historique ; les autres points reflètent la couverture géographique actuelle d’Europe Explorer.",
    "cta": "Explorer Vesoul sur la carte",
    "storyTitle": "La Motte, vieille ville et art",
    "story": "Au Moyen Âge, un château stratégique dominait le sommet de la Motte tandis qu’un bourg se développait sur les coteaux, entre vignes et remparts. Vesoul était réputée pour ses foires, son commerce et son activité judiciaire ; le vin de la Motte était apprécié jusqu’aux ducs de Bourgogne. Après les destructions de la fin du XVe siècle, la ville connaît un nouvel essor autour de l’église Saint-Georges, dont l’édifice actuel est une remarquable église-halle du début du XVIIIe siècle. Au sommet de la colline se trouve la chapelle de la Motte, construite après l’épidémie de choléra de 1854 en remerciement de la protection de la ville ; reconstruite après un incendie, elle date aujourd’hui de 1967. Le centre ancien conserve des hôtels particuliers aux détails gothiques et Renaissance ainsi que l’ancien couvent des Ursulines, devenu le musée Jean-Léon Gérôme. Le peintre et sculpteur naît à Vesoul en 1824 et le musée conserve une importante collection de ses œuvres.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La chapelle de la Motte est bénie en 1857, trois ans après l’épidémie de choléra.",
    "photoCredit": "Photo: Remi Mathis · CC BY-SA 3.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "L’église Saint-Georges dans le centre ancien de Vesoul"
  },
  "it": {
    "locale": "it_IT",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francia",
    "title": "Vesoul – città storica ai piedi della collina di La Motte | Europe Explorer",
    "description": "Scopri la chiesa di Saint-Georges, la cappella sulla Motte, le antiche dimore e il museo del pittore Jean-Léon Gérôme.",
    "kicker": "Una città sopra la valle del Durgeon",
    "lead": "Vesoul si sviluppa ai piedi della collina calcarea di La Motte, che da secoli ne definisce il profilo e la storia.",
    "support": "La mappa si apre nel centro storico; gli altri punti riflettono l’attuale copertura geografica di Europe Explorer.",
    "cta": "Esplora Vesoul sulla mappa",
    "storyTitle": "La Motte, centro storico e arte",
    "story": "Nel Medioevo sulla cima della Motte sorgeva un castello strategico, mentre sulle pendici cresceva un borgo circondato da vigneti e mura. Vesoul era nota per le fiere, il commercio e l’attività giudiziaria; il vino della Motte era apprezzato persino dai duchi di Borgogna. Dopo le distruzioni della fine del XV secolo, la città conobbe una nuova prosperità attorno alla chiesa di Saint-Georges, il cui edificio attuale è una notevole chiesa a sala dei primi anni del XVIII secolo. Sulla collina sorge la cappella della Motte, costruita dopo l’epidemia di colera del 1854 per ringraziare della protezione della città; dopo un incendio fu ricostruita nel 1967. Il centro storico conserva dimore con dettagli gotici e rinascimentali e l’antico convento delle Orsoline, oggi sede del museo Jean-Léon Gérôme. Il pittore e scultore nacque a Vesoul nel 1824 e il museo custodisce un’importante raccolta delle sue opere.",
    "factLabel": "Lo sapevi?",
    "fact": "La cappella della Motte fu consacrata nel 1857, tre anni dopo l’epidemia di colera.",
    "photoCredit": "Photo: Remi Mathis · CC BY-SA 3.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "La chiesa di Saint-Georges nel centro storico di Vesoul"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Bourgogne-Franche-Comté",
    "country": "Frankrijk",
    "title": "Vesoul – historische stad onder de heuvel La Motte | Europe Explorer",
    "description": "Ontdek de kerk Saint-Georges, de kapel op La Motte, oude herenhuizen en het museum van schilder Jean-Léon Gérôme.",
    "kicker": "Een stad boven het dal van de Durgeon",
    "lead": "Vesoul ligt aan de voet van de kalkheuvel La Motte, die al eeuwenlang het stadsbeeld en de geschiedenis bepaalt.",
    "support": "De kaart opent in het historische centrum; andere punten weerspiegelen de huidige geografische dekking van Europe Explorer.",
    "cta": "Ontdek Vesoul op de kaart",
    "storyTitle": "La Motte, de oude stad en kunst",
    "story": "In de middeleeuwen stond op de top van La Motte een strategisch kasteel; op de lagere hellingen groeide een nederzetting tussen wijngaarden en stadsmuren. Vesoul werd bekend om zijn jaarmarkten, handel en rechtspraak; de wijn van La Motte werd zelfs door de hertogen van Bourgondië gewaardeerd. Na de verwoestingen aan het einde van de vijftiende eeuw bloeide de stad opnieuw op rond de kerk Saint-Georges, waarvan het huidige gebouw een bijzondere hallenkerk uit het begin van de achttiende eeuw is. Op de heuvel staat de kapel van La Motte, gebouwd na de cholera-epidemie van 1854 uit dank voor de bescherming van de stad; na een brand werd zij in 1967 herbouwd. De oude stad bewaart herenhuizen met gotische en renaissancedetails en het voormalige Ursulinenklooster, nu het Jean-Léon Gérôme Museum. De schilder en beeldhouwer werd in 1824 in Vesoul geboren; het museum bezit een belangrijke collectie van zijn werk.",
    "factLabel": "Wist je dat?",
    "fact": "De kapel van La Motte werd in 1857 ingewijd, drie jaar na de cholera-epidemie.",
    "photoCredit": "Photo: Remi Mathis · CC BY-SA 3.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "De kerk Saint-Georges in het historische centrum van Vesoul"
  }
}

const style="\n@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');\n:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}\n@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}\n@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n"

export async function onRequestGet({params}){
  const lang=SUPPORTED.includes(params.lang)?params.lang:'en'
  const t=T[lang]
  const cityName=t.title.split(' – ')[0]
  const canonical=SITE+'/'+lang+SLUG
  const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('')
  const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('')
  const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'image':PHOTO.src,'containedInPlace':{'@type':'AdministrativeArea','name':t.region+', '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':t.region,'addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}]}
  const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">'+esc(cityName)+'</span></div></div>'
  const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
  const html=`<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${esc(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head>
<body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><div class="hero-action"><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>
<section class="explore">${discovery}</section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`
  return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}

export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
