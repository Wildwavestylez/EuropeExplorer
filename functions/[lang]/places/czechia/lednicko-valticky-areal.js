import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/czechia/lednicko-valticky-areal'
const CENTER={lat:'48.799944',lon:'16.803386',zoom:'12'}
const DESTINATION={lat:48.799944,lon:16.803386}
const PHOTO={src:'https://upload.wikimedia.org/wikipedia/commons/c/c7/Lednice%E2%80%93Valtice_Cultural_Landscape_Montage_II.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Lednice%E2%80%93Valtice_Cultural_Landscape_Montage_II.jpg',author:'RomanM82 (montage); component photographs by Marcin Szala, Me116, Herzi Pinki, Pudelek, Huhulenik, Michal Klajban, Herbert Frank and Henry Kellner',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY={cs:'Česká republika',de:'Tschechien',en:'Czechia',es:'Chequia',fr:'Tchéquie',it:'Cechia',nl:'Tsjechië'}
const REGION={cs:'Jižní Morava',de:'Südmähren',en:'South Moravia',es:'Moravia del Sur',fr:'Moravie du Sud',it:'Moravia meridionale',nl:'Zuid-Moravië'}
const LANGS={
  "cs": {
    "locale": "cs_CZ",
    "name": "Lednicko-valtický areál",
    "title": "Lednicko-valtický areál – kulturní krajina UNESCO | Europe Explorer",
    "description": "Objevte Lednicko-valtický areál, výjimečnou kulturní krajinu UNESCO s romantickými zámky, parky, rybníky a drobnými stavbami jižní Moravy.",
    "kicker": "Krajina, kterou po staletí utvářelo umění, příroda a rod Lichtenštejnů",
    "lead": "Mezi Lednicí, Valticemi a Břeclaví se rozprostírá krajina, v níž se zámky, parky, rybníky, aleje a romantické stavby skládají do jediného promyšleného celku. Lednicko-valtický areál není jen souborem památek – je to kulturní krajina zapsaná na seznamu UNESCO.",
    "support": "Na mapě Europe Exploreru můžete objevovat širší krajinu Lednicko-valtického areálu i její jednotlivé památky.",
    "cta": "Prozkoumat areál na mapě",
    "storyTitle": "Když se šlechtické panství proměnilo v krajinu",
    "story": "Lichtenštejnové získali Lednici ve 13. století a do konce 14. století také Valtice. Z původně oddělených panství postupně vznikl rozsáhlý komponovaný celek, jehož proměna se naplno rozběhla v 17. století. Barokní a později klasicistní či novogotická architektura se tu propojila s cestami, alejemi, vodními plochami a romantickými průhledy. Krajina nebyla pouhou kulisou zámků: byla sama navrženým dílem, v němž se střídají reprezentativní stavby, hospodářské objekty i přírodní scenérie. Lednice a Valtice tvoří její hlavní architektonické póly, mezi nimiž se rozprostírá síť míst s vlastním příběhem. UNESCO ocenilo tuto výjimečnou kulturní krajinu zápisem v roce 1996; její hodnota spočívá právě v propojení architektury, přírody a lidského plánování.",
    "factLabel": "Věděli jste?",
    "fact": "Lednicko-valtická kulturní krajina byla zapsána na seznam světového dědictví UNESCO v roce 1996. V roce 2025 byla schválena její drobná úprava hranic.",
    "imageAlt": "Koláž památek Lednicko-valtického areálu: zámky Lednice a Valtice, Dianin chrám, rybníky, Janův hrad, kolonáda na Rajstně a minaret",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "name": "Kulturlandschaft Lednice-Valtice",
    "title": "Kulturlandschaft Lednice-Valtice – UNESCO-Welterbe | Europe Explorer",
    "description": "Entdecken Sie die Kulturlandschaft Lednice-Valtice: Schlösser, Parks, Teiche und romantische Bauwerke in einer einzigartigen UNESCO-Landschaft Südmährens.",
    "kicker": "Eine Landschaft aus Kunst, Natur und Jahrhunderten fürstlicher Gestaltung",
    "lead": "Zwischen Lednice, Valtice und Břeclav entfaltet sich eine Landschaft, in der Schlösser, Parks, Teiche, Alleen und romantische Bauwerke ein bewusst gestaltetes Ganzes bilden. Das Areal Lednice-Valtice ist mehr als eine Sammlung von Sehenswürdigkeiten: Es ist eine UNESCO-Kulturlandschaft.",
    "support": "Auf der Europe-Explorer-Karte können Sie die gesamte Kulturlandschaft und ihre einzelnen Sehenswürdigkeiten entdecken.",
    "cta": "Das Areal auf der Karte entdecken",
    "storyTitle": "Wie aus fürstlichen Besitzungen eine Kulturlandschaft wurde",
    "story": "Die Liechtensteiner erwarben Lednice im 13. Jahrhundert und bis zum Ende des 14. Jahrhunderts auch Valtice. Aus den zunächst getrennten Besitzungen entwickelte sich schrittweise ein weitläufiges Ensemble, dessen Gestaltung im 17. Jahrhundert deutlich an Fahrt gewann. Barocke sowie später klassizistische und neugotische Architektur verbanden sich mit Wegen, Alleen, Teichen und romantischen Sichtachsen. Die Landschaft war nicht bloß Kulisse für die Schlösser, sondern selbst ein bewusst entworfenes Werk, in dem repräsentative Bauten, Wirtschaftsgebäude und Naturbilder zusammenwirken. Lednice und Valtice bilden die architektonischen Pole; dazwischen liegt ein Netz von Orten mit jeweils eigener Geschichte. 1996 nahm die UNESCO die außergewöhnliche Kulturlandschaft in die Welterbeliste auf. Ihr besonderer Wert liegt im Zusammenspiel von Architektur, Natur und menschlicher Gestaltung.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Kulturlandschaft Lednice-Valtice gehört seit 1996 zum UNESCO-Welterbe. Im Jahr 2025 wurde eine geringfügige Änderung ihrer Grenzen genehmigt.",
    "imageAlt": "Fotocollage der Sehenswürdigkeiten von Lednice-Valtice mit den Schlössern Lednice und Valtice, dem Dianatempel, Teichen, der Reistenkolonnade und dem Minarett",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "name": "Lednice-Valtice Cultural Landscape",
    "title": "Lednice-Valtice Cultural Landscape – UNESCO World Heritage | Europe Explorer",
    "description": "Explore the Lednice-Valtice Cultural Landscape, a UNESCO-listed setting of historic châteaux, parks, ponds, avenues and romantic follies in South Moravia.",
    "kicker": "A landscape shaped by art, nature and centuries of Liechtenstein design",
    "lead": "Between Lednice, Valtice and Břeclav lies a landscape where châteaux, parks, ponds, avenues and romantic follies form one carefully composed whole. Lednice-Valtice is more than a collection of monuments: it is a cultural landscape recognised by UNESCO.",
    "support": "Explore the wider Lednice-Valtice landscape and its individual landmarks on the Europe Explorer map.",
    "cta": "Explore the landscape on the map",
    "storyTitle": "When an aristocratic estate became a designed landscape",
    "story": "The Liechtenstein family acquired Lednice in the mid-13th century and nearby Valtice by the end of the 14th. Over time, the estates grew into an extensive designed ensemble, with a major phase of landscaping beginning in the 17th century. Baroque architecture, followed by Classical and Neo-Gothic styles, was woven together with avenues, paths, ponds and carefully framed views. The countryside was not simply a backdrop to the châteaux: it was an artistic creation in its own right, combining grand residences, smaller structures and natural scenery. Lednice and Valtice form its principal architectural anchors, while the spaces between them reveal a network of places with distinct stories. UNESCO inscribed this exceptional cultural landscape on the World Heritage List in 1996. Its significance lies in the way architecture, nature and human design work together.",
    "factLabel": "Did you know?",
    "fact": "The Lednice-Valtice Cultural Landscape was inscribed on the UNESCO World Heritage List in 1996. A minor boundary modification was approved in 2025.",
    "imageAlt": "Photo collage of Lednice-Valtice landmarks, including Lednice and Valtice châteaux, Rendezvous Pavilion, ponds, John's Castle, Rajsna Colonnade and the Minaret",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "name": "Paisaje cultural de Lednice-Valtice",
    "title": "Paisaje cultural de Lednice-Valtice – Patrimonio UNESCO | Europe Explorer",
    "description": "Descubre el paisaje cultural de Lednice-Valtice, un territorio UNESCO de castillos, parques, estanques, avenidas y pabellones románticos en Moravia del Sur.",
    "kicker": "Un paisaje modelado durante siglos por el arte, la naturaleza y los Liechtenstein",
    "lead": "Entre Lednice, Valtice y Břeclav se extiende un paisaje donde castillos, parques, estanques, avenidas y construcciones románticas forman un conjunto cuidadosamente diseñado. Lednice-Valtice no es solo una colección de monumentos: es un paisaje cultural reconocido por la UNESCO.",
    "support": "Explora en el mapa de Europe Explorer el paisaje de Lednice-Valtice y sus monumentos individuales.",
    "cta": "Explorar el paisaje en el mapa",
    "storyTitle": "De propiedades aristocráticas a un paisaje diseñado",
    "story": "La familia Liechtenstein adquirió Lednice a mediados del siglo XIII y, antes de terminar el siglo XIV, también Valtice. Con el tiempo, las propiedades se transformaron en un conjunto paisajístico de gran escala, cuyo diseño tomó impulso en el siglo XVII. La arquitectura barroca y, más tarde, los estilos clásico y neogótico se integraron con caminos, avenidas, estanques y perspectivas cuidadosamente trazadas. El campo no era un simple telón de fondo para los castillos: se convirtió en una obra artística por derecho propio, donde conviven residencias representativas, pequeñas construcciones y escenarios naturales. Lednice y Valtice constituyen sus principales polos arquitectónicos; entre ambos se despliega una red de lugares con historias propias. La UNESCO incorporó este excepcional paisaje cultural a la Lista del Patrimonio Mundial en 1996. Su valor reside en la unión de arquitectura, naturaleza y creación humana.",
    "factLabel": "¿Sabías que…?",
    "fact": "El paisaje cultural de Lednice-Valtice ingresó en la Lista del Patrimonio Mundial de la UNESCO en 1996. En 2025 se aprobó una modificación menor de sus límites.",
    "imageAlt": "Collage fotográfico de los monumentos de Lednice-Valtice: castillos de Lednice y Valtice, templo de Diana, estanques, columnata de Rajsna y minarete",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "name": "Paysage culturel de Lednice-Valtice",
    "title": "Paysage culturel de Lednice-Valtice – Patrimoine mondial UNESCO | Europe Explorer",
    "description": "Découvrez le paysage culturel de Lednice-Valtice, site UNESCO réunissant châteaux, parcs, étangs, allées et pavillons romantiques en Moravie du Sud.",
    "kicker": "Un paysage façonné par l’art, la nature et des siècles d’aménagement des Liechtenstein",
    "lead": "Entre Lednice, Valtice et Břeclav s’étend un paysage où châteaux, parcs, étangs, allées et constructions romantiques composent un ensemble pensé dans sa globalité. Lednice-Valtice n’est pas une simple collection de monuments : c’est un paysage culturel reconnu par l’UNESCO.",
    "support": "Explorez sur la carte Europe Explorer le paysage de Lednice-Valtice et ses différents monuments.",
    "cta": "Explorer le paysage sur la carte",
    "storyTitle": "Quand des domaines princiers devinrent un paysage culturel",
    "story": "La famille de Liechtenstein acquit Lednice au milieu du XIIIe siècle, puis Valtice avant la fin du XIVe. Peu à peu, ces domaines formèrent un vaste ensemble paysager dont l’aménagement prit un nouvel essor au XVIIe siècle. L’architecture baroque, puis classique et néogothique, fut associée à des chemins, des allées, des étangs et des perspectives soigneusement composées. La campagne n’était pas un simple décor pour les châteaux : elle constituait elle-même une œuvre, mêlant résidences prestigieuses, petits édifices et paysages naturels. Lednice et Valtice en sont les principaux pôles architecturaux ; entre les deux se déploie un réseau de lieux ayant chacun leur histoire. L’UNESCO a inscrit ce paysage culturel exceptionnel sur la Liste du patrimoine mondial en 1996. Sa valeur tient à l’harmonie entre architecture, nature et intervention humaine.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le paysage culturel de Lednice-Valtice est inscrit au patrimoine mondial de l’UNESCO depuis 1996. Une modification mineure de ses limites a été approuvée en 2025.",
    "imageAlt": "Photomontage des monuments de Lednice-Valtice : châteaux de Lednice et Valtice, temple de Diane, étangs, colonnade de Rajsna et minaret",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "name": "Paesaggio culturale di Lednice-Valtice",
    "title": "Paesaggio culturale di Lednice-Valtice – Patrimonio UNESCO | Europe Explorer",
    "description": "Scopri il paesaggio culturale di Lednice-Valtice, sito UNESCO con castelli, parchi, stagni, viali e padiglioni romantici nella Moravia meridionale.",
    "kicker": "Un paesaggio plasmato dall’arte, dalla natura e da secoli di progettazione dei Liechtenstein",
    "lead": "Tra Lednice, Valtice e Břeclav si estende un paesaggio in cui castelli, parchi, stagni, viali e architetture romantiche formano un insieme progettato con cura. Lednice-Valtice non è soltanto una raccolta di monumenti: è un paesaggio culturale riconosciuto dall’UNESCO.",
    "support": "Esplora sulla mappa di Europe Explorer il paesaggio di Lednice-Valtice e i suoi singoli monumenti.",
    "cta": "Esplora il paesaggio sulla mappa",
    "storyTitle": "Quando le proprietà aristocratiche divennero un paesaggio progettato",
    "story": "La famiglia Liechtenstein acquisì Lednice a metà del XIII secolo e, entro la fine del XIV, anche la vicina Valtice. Nel corso del tempo le proprietà si trasformarono in un vasto insieme paesaggistico, la cui progettazione prese slancio nel XVII secolo. L’architettura barocca, seguita dagli stili classico e neogotico, fu integrata con sentieri, viali, stagni e prospettive studiate con attenzione. La campagna non era una semplice cornice per i castelli: divenne un’opera artistica autonoma, dove convivono residenze rappresentative, piccoli edifici e scenari naturali. Lednice e Valtice ne sono i principali poli architettonici; tra loro si sviluppa una rete di luoghi dalla storia distinta. Nel 1996 l’UNESCO ha inserito questo eccezionale paesaggio culturale nella Lista del Patrimonio Mondiale. Il suo valore nasce dall’incontro tra architettura, natura e progettazione umana.",
    "factLabel": "Lo sapevi?",
    "fact": "Il paesaggio culturale di Lednice-Valtice è nella Lista del Patrimonio Mondiale UNESCO dal 1996. Nel 2025 è stata approvata una modifica minore dei suoi confini.",
    "imageAlt": "Collage fotografico dei monumenti di Lednice-Valtice: castelli di Lednice e Valtice, tempio di Diana, stagni, colonnato di Rajsna e minareto",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "name": "Cultuurlandschap Lednice-Valtice",
    "title": "Cultuurlandschap Lednice-Valtice – UNESCO-werelderfgoed | Europe Explorer",
    "description": "Ontdek het cultuurlandschap Lednice-Valtice: kastelen, parken, vijvers, lanen en romantische bouwwerken in een bijzonder UNESCO-landschap in Zuid-Moravië.",
    "kicker": "Een landschap gevormd door kunst, natuur en eeuwen Liechtensteinse vormgeving",
    "lead": "Tussen Lednice, Valtice en Břeclav ligt een landschap waarin kastelen, parken, vijvers, lanen en romantische bouwwerken samen één zorgvuldig ontworpen geheel vormen. Lednice-Valtice is meer dan een verzameling monumenten: het is een door UNESCO erkend cultuurlandschap.",
    "support": "Ontdek het bredere landschap Lednice-Valtice en de afzonderlijke bezienswaardigheden op de Europe Explorer-kaart.",
    "cta": "Ontdek het landschap op de kaart",
    "storyTitle": "Hoe adellijke landgoederen een ontworpen landschap werden",
    "story": "De familie Liechtenstein verwierf Lednice in het midden van de dertiende eeuw en had tegen het einde van de veertiende eeuw ook het nabijgelegen Valtice in bezit. Geleidelijk groeiden de landgoederen uit tot een uitgestrekt ontworpen geheel; de grote landschappelijke ontwikkeling kwam in de zeventiende eeuw op gang. Barokke architectuur en later classicistische en neogotische stijlen werden verbonden met wegen, lanen, vijvers en zorgvuldig gecomponeerde zichtlijnen. Het landschap was niet slechts het decor van de kastelen, maar vormde zelf een kunstwerk met representatieve residenties, kleinere bouwwerken en natuurlijke panorama’s. Lednice en Valtice zijn de belangrijkste architectonische ankerpunten; daartussen ligt een netwerk van plekken met elk een eigen verhaal. UNESCO plaatste dit bijzondere cultuurlandschap in 1996 op de Werelderfgoedlijst. De waarde schuilt in de samenhang tussen architectuur, natuur en menselijke vormgeving.",
    "factLabel": "Wist je dat?",
    "fact": "Het cultuurlandschap Lednice-Valtice staat sinds 1996 op de UNESCO-Werelderfgoedlijst. In 2025 werd een kleine grenswijziging goedgekeurd.",
    "imageAlt": "Fotocollage van bezienswaardigheden in Lednice-Valtice, waaronder de kastelen van Lednice en Valtice, de Dianatempel, vijvers, de colonnade van Rajsna en de minaret",
    "back": "Terug naar Europe Explorer"
  }
}

function escapeHtml(value){return String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function mapUrl(lang){const params=new URLSearchParams({view:'map',country:'CZ',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return '/?'+params.toString()}

export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404})
 const t=LANGS[lang]
 const canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const breadcrumbItems=[
  {'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/czechia'},
  {'@type':'ListItem',position:2,name:REGION[lang],item:SITE+'/'+lang+'/places/czechia/south-moravia'},
  {'@type':'ListItem',position:3,name:t.name,item:canonical}
 ]
 const jsonLd=[
  {'@context':'https://schema.org','@type':'Place',name:t.name,alternateName:['Lednice-Valtice Cultural Landscape','Lednicko-valtická kulturní krajina','Kulturlandschaft Lednice-Valtice'],description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:DESTINATION.lat,longitude:DESTINATION.lon},image:PHOTO.src},
  {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:breadcrumbItems}
 ]
 const discovery=await destinationDiscoveryHtml(lang,'cz-lednicko-valticky-areal')
 const html=`<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escapeHtml(t.title)}"><meta name="twitter:description" content="${escapeHtml(t.description)}"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:0 0 30px;color:#8fa1ae;font:11px 'DM Mono',monospace;letter-spacing:.5px}.crumb a{color:#c6d2d9;text-decoration:none}.crumb a:hover{color:#f2a65a}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.08fr);align-items:center;gap:clamp(28px,5vw,76px);max-width:1420px;margin:auto}.copy{max-width:650px}.kicker{color:#f2a65a;font:11px 'DM Mono',monospace;letter-spacing:1.5px;text-transform:uppercase;line-height:1.7;margin:0 0 17px}.hero h1{font:800 clamp(34px,5.4vw,66px)/1.04 Manrope,sans-serif;letter-spacing:-2.5px;color:#f4f1e9;margin:0 0 22px}.lead{font-size:clamp(16px,1.5vw,19px);line-height:1.75;color:#c5d0d7;margin:0 0 16px}.map-support{font-size:14px;line-height:1.7;color:#9eafba;margin:0 0 24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:13px;padding:15px 23px;background:#f2a65a;color:#142334;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}
.photo-wrap{min-width:0;margin:0;display:flex;flex-direction:column;align-items:center}.hero-photo{display:block;width:auto;height:clamp(420px,42vw,640px);max-width:100%;object-fit:contain;border:1px solid #40576a;background:#142437;box-shadow:0 18px 50px #08121e66}.photo-credit{width:100%;max-width:560px;margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}/places/czechia/south-moravia">${escapeHtml(REGION[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">${escapeHtml(t.name)}</span></nav>
<div class="hero-grid"><div class="copy"><p class="kicker">${escapeHtml(t.kicker)}</p><h1>${escapeHtml(t.name)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="2000" height="4000" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Montage: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
