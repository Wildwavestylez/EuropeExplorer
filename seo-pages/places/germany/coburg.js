import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/coburg'
const DESTINATION_ID='de-coburg'
const CENTER={lat:'50.2597',lon:'10.9639',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Coburg-Veste-20-2018-gje.jpg?width=1800","filePage":"https://commons.wikimedia.org/wiki/File:Coburg-Veste-20-2018-gje.jpg","author":"Gerd Eichmann","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"}
const REGION_PATH='/places/germany/oberfranken'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_DE",
    "region": "Horní Franky",
    "country": "Německo",
    "title": "Coburg – vévodské město pod pevností Veste Coburg | Europe Explorer",
    "description": "Objevte Coburg v Horních Frankách: mohutnou pevnost Veste Coburg, historické náměstí, zámek Ehrenburg a příběhy saského vévodského rodu.",
    "kicker": "Horní Franky · pevnost, vévodský dvůr a evropské dynastie",
    "lead": "Nad historickým Coburgem se zvedá Veste Coburg, přezdívaná Francká koruna. Pod jejími hradbami se rozvíjelo vévodské město, jehož náměstí, rezidence a dynastické příběhy propojují místní dějiny s Evropou.",
    "support": "Prozkoumejte pevnost, historické centrum, vévodské rezidence i další zajímavá místa Coburgu na interaktivní mapě Europe Exploreru.",
    "cta": "Objevit Coburg na mapě",
    "storyTitle": "Město pod pevností, které propojilo evropské dvory",
    "story": "Coburg leží na severu Bavorska, v krajině Horních Frank, a jeho siluetu po staletí určuje Veste Coburg. Pevnost je písemně doložena už roku 1056 a díky své strategické poloze se postupně proměnila v rozsáhlý obranný komplex, který dnes patří k nejvýraznějším hradním areálům Německa. Roku 1530 zde během říšského sněmu v Augsburgu pobýval Martin Luther; jeho přítomnost připomíná Lutherova místnost i význam pevnosti v dějinách reformace. Pod kopcem se rozprostírá město s tržištěm, renesanční radnicí a bývalou vévodskou rezidencí Ehrenburg, jejíž dnešní novogotická podoba vznikla v 19. století. Coburg byl sídlem sasko-cobursko-gothajského rodu, jehož sňatkové vazby zasáhly řadu evropských panovnických domů. Nedaleký zámek Rosenau je rodištěm prince Alberta, manžela britské královny Viktorie. Coburg tak nabízí víc než pevnostní panorama: příběh místa, kde se regionální moc, náboženské dějiny a evropská dynastická síť potkávají v ulicích i palácových sálech.",
    "factLabel": "Věděli jste?",
    "fact": "Veste Coburg je poprvé písemně doložena roku 1056. Martin Luther zde pobýval v roce 1530 během říšského sněmu v Augsburgu.",
    "imageAlt": "Veste Coburg, mohutná historická pevnost nad městem Coburg",
    "back": "Zpět do průvodce Horními Franky"
  },
  "de": {
    "locale": "de_DE",
    "region": "Oberfranken",
    "country": "Deutschland",
    "title": "Coburg – herzogliche Stadt unter der Veste Coburg | Europe Explorer",
    "description": "Entdecke Coburg in Oberfranken mit der mächtigen Veste, dem historischen Marktplatz, Schloss Ehrenburg und der Geschichte des Hauses Sachsen-Coburg und Gotha.",
    "kicker": "Oberfranken · Festung, Hof und europäische Dynastien",
    "lead": "Über der historischen Stadt Coburg erhebt sich die Veste, auch Fränkische Krone genannt. Unter ihren Mauern entwickelte sich eine Residenzstadt, deren Plätze, Schlösser und dynastische Geschichten Coburg mit Europas Höfen verbinden.",
    "support": "Erkunde die Veste, die historische Innenstadt, herzogliche Residenzen und weitere besondere Orte Coburgs auf der interaktiven Europe-Explorer-Karte.",
    "cta": "Coburg auf der Karte entdecken",
    "storyTitle": "Eine Stadt unter der Festung mit Verbindungen zu Europas Königshäusern",
    "story": "Coburg liegt im Norden Bayerns, in der Landschaft Oberfrankens, und wird seit Jahrhunderten von der Veste geprägt. Die Burg ist bereits 1056 urkundlich erwähnt und entwickelte sich wegen ihrer strategischen Lage zu einer weitläufigen Festungsanlage, die heute zu den markantesten Burgkomplexen Deutschlands zählt. 1530 hielt sich Martin Luther während des Augsburger Reichstags hier auf; sein Aufenthalt erinnert an die Bedeutung der Veste für die Reformationsgeschichte. Unterhalb des Berges liegt die Stadt mit Marktplatz, Renaissance-Rathaus und der früheren herzoglichen Residenz Ehrenburg, deren heutiges neugotisches Erscheinungsbild im 19. Jahrhundert entstand. Coburg war Sitz des Hauses Sachsen-Coburg und Gotha, dessen Heiratsverbindungen zahlreiche europäische Herrscherhäuser miteinander verknüpften. Das nahe Schloss Rosenau ist der Geburtsort von Prinz Albert, dem späteren Ehemann der britischen Königin Victoria. Coburg bietet damit weit mehr als eine Festungssilhouette: Hier begegnen sich regionale Machtgeschichte, Reformation und die europäische Dynastiewelt in Straßen, Plätzen und Schlossräumen.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Veste Coburg wurde 1056 erstmals urkundlich erwähnt. Martin Luther hielt sich 1530 während des Augsburger Reichstags dort auf.",
    "imageAlt": "Die mächtige Veste Coburg auf dem Hügel über der Stadt",
    "back": "Zurück zum Oberfranken-Guide"
  },
  "en": {
    "locale": "en_DE",
    "region": "Upper Franconia",
    "country": "Germany",
    "title": "Coburg – a ducal town beneath the mighty Veste Coburg | Europe Explorer",
    "description": "Explore Coburg in Upper Franconia: its hilltop Veste fortress, historic market square, Ehrenburg Palace and the European story of the House of Saxe-Coburg and Gotha.",
    "kicker": "Upper Franconia · fortress, court and European dynasties",
    "lead": "The Veste Coburg, known as the Franconian Crown, rises above the historic town. Below its walls grew a ducal residence whose squares, palaces and family history connect Coburg with royal courts across Europe.",
    "support": "Explore the fortress, historic centre, ducal residences and other distinctive places in Coburg on the interactive Europe Explorer map.",
    "cta": "Discover Coburg on the map",
    "storyTitle": "A town beneath a fortress linked to Europe’s royal houses",
    "story": "Coburg lies in northern Bavaria, amid the landscapes of Upper Franconia, and its skyline has been shaped for centuries by the Veste. The fortress is documented as early as 1056 and grew into a vast defensive complex because of its strategic position; today it is one of Germany’s most striking castle ensembles. Martin Luther stayed here in 1530 during the Diet of Augsburg, a chapter that links the fortress to the history of the Reformation. Below the hill, the town developed around its market square, Renaissance town hall and former ducal residence, Ehrenburg Palace, whose present Neo-Gothic appearance took shape in the nineteenth century. Coburg was the seat of the House of Saxe-Coburg and Gotha, whose marriages connected it with several European ruling families. Nearby Schloss Rosenau is the birthplace of Prince Albert, later husband of Britain’s Queen Victoria. Coburg therefore offers more than a dramatic fortress view: it is a place where regional power, religious history and Europe’s dynastic network meet in streets, squares and palace rooms.",
    "factLabel": "Did you know?",
    "fact": "The Veste Coburg was first recorded in 1056. Martin Luther stayed there in 1530 during the Diet of Augsburg.",
    "imageAlt": "The historic Veste Coburg fortress dominating the town from its hilltop",
    "back": "Back to the Upper Franconia guide"
  },
  "es": {
    "locale": "es_DE",
    "region": "Alta Franconia",
    "country": "Alemania",
    "title": "Coburg – ciudad ducal bajo la fortaleza de Veste Coburg | Europe Explorer",
    "description": "Descubre Coburg, en Alta Franconia: la fortaleza de Veste Coburg, la plaza histórica, el palacio Ehrenburg y la historia europea de la casa de Sajonia-Coburgo y Gotha.",
    "kicker": "Alta Franconia · fortaleza, corte y dinastías europeas",
    "lead": "La Veste Coburg, conocida como la Corona de Franconia, domina la ciudad histórica. Bajo sus murallas creció una residencia ducal cuyas plazas, palacios e historias familiares conectan Coburg con las cortes de Europa.",
    "support": "Explora la fortaleza, el centro histórico, las residencias ducales y otros lugares singulares de Coburg en el mapa interactivo de Europe Explorer.",
    "cta": "Descubrir Coburg en el mapa",
    "storyTitle": "Una ciudad bajo la fortaleza vinculada a las casas reales europeas",
    "story": "Coburg se encuentra en el norte de Baviera, entre los paisajes de Alta Franconia, y su silueta está marcada desde hace siglos por la Veste. La fortaleza aparece documentada ya en 1056 y, gracias a su posición estratégica, se convirtió en un amplio complejo defensivo, hoy uno de los conjuntos de castillos más destacados de Alemania. Martín Lutero residió aquí en 1530 durante la Dieta de Augsburgo, un episodio que vincula la fortaleza con la historia de la Reforma. A los pies de la colina se desarrolló la ciudad, con su plaza del mercado, el ayuntamiento renacentista y la antigua residencia ducal Ehrenburg, cuyo aspecto neogótico actual tomó forma en el siglo XIX. Coburg fue sede de la casa de Sajonia-Coburgo y Gotha, cuyos matrimonios enlazaron numerosas familias reinantes europeas. El cercano palacio Rosenau es el lugar de nacimiento del príncipe Alberto, futuro esposo de la reina Victoria del Reino Unido. Coburg ofrece así mucho más que una fortaleza panorámica: aquí se encuentran la historia del poder regional, la Reforma y las redes dinásticas europeas en calles, plazas y salones palaciegos.",
    "factLabel": "¿Sabías que…?",
    "fact": "La Veste Coburg aparece por primera vez en un documento de 1056. Martín Lutero se alojó allí en 1530 durante la Dieta de Augsburgo.",
    "imageAlt": "La histórica fortaleza Veste Coburg dominando la ciudad desde la colina",
    "back": "Volver a la guía de Alta Franconia"
  },
  "fr": {
    "locale": "fr_DE",
    "region": "Haute-Franconie",
    "country": "Allemagne",
    "title": "Coburg – cité ducale dominée par la forteresse Veste Coburg | Europe Explorer",
    "description": "Découvrez Coburg en Haute-Franconie : la forteresse Veste Coburg, la place historique, le château Ehrenburg et l’histoire européenne de la maison de Saxe-Cobourg et Gotha.",
    "kicker": "Haute-Franconie · forteresse, cour et dynasties européennes",
    "lead": "La Veste Coburg, surnommée la Couronne franconienne, domine la ville historique. Sous ses remparts s’est développée une résidence ducale dont les places, palais et récits dynastiques relient Coburg aux cours d’Europe.",
    "support": "Explorez la forteresse, le centre historique, les résidences ducales et d’autres lieux remarquables de Coburg sur la carte interactive Europe Explorer.",
    "cta": "Découvrir Coburg sur la carte",
    "storyTitle": "Une ville sous la forteresse liée aux maisons royales d’Europe",
    "story": "Coburg se situe au nord de la Bavière, dans les paysages de Haute-Franconie, et sa silhouette est dominée depuis des siècles par la Veste. La forteresse est attestée dès 1056 et sa position stratégique en fit un vaste ensemble défensif, aujourd’hui parmi les châteaux les plus remarquables d’Allemagne. Martin Luther y séjourna en 1530 pendant la Diète d’Augsbourg ; cet épisode rappelle le rôle de la Veste dans l’histoire de la Réforme. Au pied de la colline, la ville s’est développée autour de sa place du marché, de son hôtel de ville Renaissance et de l’ancienne résidence ducale Ehrenburg, dont l’aspect néogothique actuel date du XIXe siècle. Coburg fut le siège de la maison de Saxe-Cobourg et Gotha, dont les alliances matrimoniales relièrent plusieurs familles régnantes européennes. Le château voisin de Rosenau est le lieu de naissance du prince Albert, futur époux de la reine Victoria du Royaume-Uni. Coburg offre ainsi bien plus qu’un panorama fortifié : l’histoire du pouvoir régional, la Réforme et les réseaux dynastiques européens se rencontrent dans ses rues, ses places et ses palais.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La Veste Coburg est mentionnée pour la première fois en 1056. Martin Luther y séjourna en 1530 pendant la Diète d’Augsbourg.",
    "imageAlt": "La forteresse historique de Veste Coburg dominant la ville depuis sa colline",
    "back": "Retour au guide de Haute-Franconie"
  },
  "it": {
    "locale": "it_DE",
    "region": "Alta Franconia",
    "country": "Germania",
    "title": "Coburg – città ducale ai piedi della fortezza Veste Coburg | Europe Explorer",
    "description": "Scopri Coburg in Alta Franconia: la fortezza Veste Coburg, la piazza storica, il palazzo Ehrenburg e la storia europea della casa di Sassonia-Coburgo e Gotha.",
    "kicker": "Alta Franconia · fortezza, corte e dinastie europee",
    "lead": "La Veste Coburg, chiamata Corona francone, domina la città storica. Sotto le sue mura si sviluppò una residenza ducale con piazze, palazzi e vicende familiari che collegano Coburg alle corti d’Europa.",
    "support": "Esplora la fortezza, il centro storico, le residenze ducali e altri luoghi caratteristici di Coburg sulla mappa interattiva di Europe Explorer.",
    "cta": "Scopri Coburg sulla mappa",
    "storyTitle": "Una città sotto la fortezza legata alle case reali europee",
    "story": "Coburg si trova nel nord della Baviera, tra i paesaggi dell’Alta Franconia, e il suo profilo è dominato da secoli dalla Veste. La fortezza è documentata già nel 1056 e, grazie alla posizione strategica, si trasformò in un vasto complesso difensivo, oggi tra i castelli più caratteristici della Germania. Martin Lutero vi soggiornò nel 1530 durante la Dieta di Augusta: un episodio che lega la Veste alla storia della Riforma. Ai piedi della collina si sviluppò la città, con la piazza del mercato, il municipio rinascimentale e l’antica residenza ducale Ehrenburg, il cui attuale aspetto neogotico prese forma nel XIX secolo. Coburg fu sede della casa di Sassonia-Coburgo e Gotha, le cui alleanze matrimoniali unirono diverse famiglie regnanti europee. Il vicino castello di Rosenau è il luogo di nascita del principe Alberto, poi marito della regina Vittoria del Regno Unito. Coburg offre quindi molto più di un panorama dominato dalla fortezza: qui storia del potere regionale, Riforma e reti dinastiche europee si incontrano tra strade, piazze e sale di palazzo.",
    "factLabel": "Lo sapevi?",
    "fact": "La Veste Coburg è citata per la prima volta nel 1056. Martin Lutero vi soggiornò nel 1530 durante la Dieta di Augusta.",
    "imageAlt": "La storica fortezza Veste Coburg che domina la città dalla collina",
    "back": "Torna alla guida dell’Alta Franconia"
  },
  "nl": {
    "locale": "nl_DE",
    "region": "Opper-Franken",
    "country": "Duitsland",
    "title": "Coburg – hertogelijke stad onder de vesting Veste Coburg | Europe Explorer",
    "description": "Ontdek Coburg in Opper-Franken: de imposante Veste Coburg, het historische marktplein, Schloss Ehrenburg en het Europese verhaal van het huis Saksen-Coburg en Gotha.",
    "kicker": "Opper-Franken · vesting, hof en Europese dynastieën",
    "lead": "De Veste Coburg, ook de Frankische Kroon genoemd, torent boven de historische stad uit. Onder haar muren groeide een hertogelijke residentie met pleinen, paleizen en familiegeschiedenissen die Coburg verbinden met Europese vorstenhoven.",
    "support": "Verken de vesting, historische binnenstad, hertogelijke residenties en andere bijzondere plekken in Coburg op de interactieve Europe Explorer-kaart.",
    "cta": "Ontdek Coburg op de kaart",
    "storyTitle": "Een stad onder de vesting met banden met Europese vorstenhuizen",
    "story": "Coburg ligt in het noorden van Beieren, in het landschap van Opper-Franken, en de Veste bepaalt al eeuwen het stadsbeeld. De vesting wordt al in 1056 schriftelijk vermeld en groeide door haar strategische ligging uit tot een omvangrijk verdedigingscomplex, tegenwoordig een van de opvallendste burchtensembles van Duitsland. Martin Luther verbleef er in 1530 tijdens de Rijksdag van Augsburg; zijn verblijf verbindt de Veste met de geschiedenis van de Reformatie. Aan de voet van de heuvel ontwikkelde de stad zich rond het marktplein, het renaissance-stadhuis en de voormalige hertogelijke residentie Ehrenburg, waarvan de huidige neogotische uitstraling in de negentiende eeuw ontstond. Coburg was de zetel van het huis Saksen-Coburg en Gotha, waarvan huwelijksbanden verschillende Europese regerende families met elkaar verbonden. Het nabijgelegen Schloss Rosenau is de geboorteplaats van prins Albert, later echtgenoot van de Britse koningin Victoria. Coburg biedt daarmee meer dan een vestingpanorama: regionale macht, religieuze geschiedenis en Europese dynastieke netwerken komen samen in straten, pleinen en paleiszalen.",
    "factLabel": "Wist je dat?",
    "fact": "De Veste Coburg wordt voor het eerst schriftelijk vermeld in 1056. Martin Luther verbleef er in 1530 tijdens de Rijksdag van Augsburg.",
    "imageAlt": "De historische Veste Coburg die vanaf de heuvel boven de stad uittorent",
    "back": "Terug naar de gids Opper-Franken"
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@type':'City','name':'Coburg','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'Bavaria, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Coburg</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Coburg</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="3840" height="2321" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
