import {localLandmarkDiscoveryHtml} from '../../../../_lib/local-cluster-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/czechia/prague/vysehrad'
const ID='cz-prague-vysehrad'
const CENTER={lat:'50.0647',lon:'14.4172',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY={cs:'Česko',de:'Tschechien',en:'Czechia',es:'Chequia',fr:'Tchéquie',it:'Cechia',nl:'Tsjechië'}
const CITY={cs:'Praha',de:'Prag',en:'Prague',es:'Praga',fr:'Prague',it:'Praga',nl:'Praag'}
const NAME={"cs":"Vyšehrad","de":"Vyšehrad","en":"Vyšehrad","es":"Vyšehrad","fr":"Vyšehrad","it":"Vyšehrad","nl":"Vyšehrad"}
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Panorama_from_walls_of_Vysehrad_towards.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Panorama_from_walls_of_Vysehrad_towards.jpg","author":"Luu","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/File:Panorama_from_walls_of_Vysehrad_towards.jpg"}
const T={
  "cs": {
    "locale": "cs_CZ",
    "title": "Vyšehrad – pevnost, pověst o Šemíkovi a výhled na Prahu | Europe Explorer",
    "description": "Objevte Vyšehrad: přemyslovské hradiště, baziliku sv. Petra a Pavla, Slavín, Libušinu lázeň i pověst o Horymírovi a Šemíkovi.",
    "kicker": "Místo, kde se české dějiny potkávají s dávnými pověstmi",
    "lead": "Na skalním ostrohu nad Vltavou se potkává skutečná historie Prahy s příběhy, které zná snad každý Čech. Vyšehrad býval sídlem prvního českého krále, později se proměnil v mohutnou barokní pevnost a dnes nabízí klidné parky, románskou rotundu, baziliku sv. Petra a Pavla i výhledy na město. A právě sem tradice umístila Libušinu věštbu i odvážný skok koně Šemíka.",
    "support": "Projděte se po hradbách a objevte další pražské památky na mapě Europe Exploreru.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Od knížecího hradiště k legendární skále",
    "story": "Vyšehradské hradiště vzniklo v 10. století, tedy později než Pražský hrad. Největší význam získalo v 11. století za knížete a prvního českého krále Vratislava II., který zde založil kapitulu a baziliku sv. Petra a Pavla. Karel IV. ve 14. století obnovil jeho královskou prestiž, rozšířil opevnění a zařadil Vyšehrad do korunovační tradice českých panovníků. Za husitských válek byl areál dobyt a poničen; po třicetileté válce se proměnil v barokní pevnost. V 19. století se stal symbolem české minulosti a vzniklo zde národní pohřebiště Slavín. Pověsti však Vyšehrad posouvají ještě hlouběji do bájného dávnověku: kněžna Libuše odtud měla předpovědět slávu Prahy a kůň Šemík měl skokem ze skály zachránit Horymíra. Správa Vyšehradu ale připomíná, že Šemík se v nejstarších kronikách neobjevuje; příběh zapsal až Václav Hájek z Libočan v 16. století.",
    "factLabel": "Legenda, nebo historie?",
    "fact": "Pověst o Šemíkovi je slavná, ale nejstarší kroniky ji neznají. První známý zápis pochází až z 16. století.",
    "imageAlt": "Panoramatický výhled na Prahu z vyšehradských hradeb",
    "back": "Zpět na Prahu"
  },
  "de": {
    "locale": "de_DE",
    "title": "Vyšehrad in Prag – Festung, Legenden und Šemík | Europe Explorer",
    "description": "Entdecken Sie Vyšehrad: die Přemyslidenburg, die Basilika Peter und Paul, den Friedhof Slavín und die Legende von Horymír und Šemík.",
    "kicker": "Wo tschechische Geschichte auf alte Legenden trifft",
    "lead": "Auf einem Felsvorsprung über der Moldau begegnen sich Prags Geschichte und Erzählungen, die in Tschechien fast jeder kennt. Vyšehrad war zeitweise Sitz des ersten böhmischen Königs, wurde später zu einer mächtigen Barockfestung und ist heute ein ruhiger Park mit romanischer Rotunde, Peter-und-Paul-Basilika und weiten Blicken über die Stadt. Die Überlieferung verortet hier auch Libušes Weissagung und Šemíks berühmten Sprung.",
    "support": "Spazieren Sie entlang der Festungsmauern und entdecken Sie weitere Prager Sehenswürdigkeiten auf unserer Karte.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Von der Fürstenburg zum sagenumwobenen Felsen",
    "story": "Die Burganlage von Vyšehrad entstand im 10. Jahrhundert – später als die Prager Burg. Ihre größte Bedeutung erlangte sie im 11. Jahrhundert unter Fürst und erstem böhmischen König Vratislav II., der hier ein Stiftskapitel und die Basilika Peter und Paul gründete. Im 14. Jahrhundert stärkte Karl IV. die königliche Bedeutung des Ortes, ließ die Befestigung ausbauen und nahm Vyšehrad in die Krönungstradition auf. Während der Hussitenkriege wurde die Anlage erobert und beschädigt; nach dem Dreißigjährigen Krieg entstand hier eine barocke Festung. Im 19. Jahrhundert wurde Vyšehrad zum Symbol der tschechischen Vergangenheit, und der Nationalfriedhof Slavín entwickelte sich. Die Legenden führen noch weiter zurück: Prinzessin Libuše soll von hier aus den Ruhm Prags vorausgesagt haben, und das Pferd Šemík soll Horymír mit einem Sprung von der Felskante gerettet haben. Die Verwaltung von Vyšehrad weist jedoch darauf hin, dass Šemík in den ältesten Chroniken nicht vorkommt; die Geschichte wurde erst im 16. Jahrhundert von Václav Hájek z Libočan aufgezeichnet.",
    "factLabel": "Legende oder Geschichte?",
    "fact": "Die berühmte Geschichte von Šemík fehlt in den ältesten Chroniken. Ihre erste bekannte schriftliche Fassung stammt aus dem 16. Jahrhundert.",
    "imageAlt": "Panoramablick auf Prag von den Mauern des Vyšehrad",
    "back": "Zurück nach Prag"
  },
  "en": {
    "locale": "en_US",
    "title": "Vyšehrad, Prague – Fortress, legends and the leap of Šemík | Europe Explorer",
    "description": "Explore Vyšehrad: the Přemyslid stronghold, Basilica of Saints Peter and Paul, Slavín cemetery and the legend of Horymír and Šemík.",
    "kicker": "Where Czech history meets the legends of its past",
    "lead": "On a rocky promontory above the Vltava, Prague’s documented history meets stories familiar to generations of Czechs. Vyšehrad was once a royal seat, later became a mighty Baroque fortress and is now a peaceful park with a Romanesque rotunda, the Basilica of Saints Peter and Paul and sweeping city views. Tradition also places here Princess Libuše’s prophecy and the daring leap of the horse Šemík.",
    "support": "Walk the ramparts and discover more Prague landmarks on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "From a princely stronghold to a legendary rock",
    "story": "The fortified settlement at Vyšehrad was established in the tenth century, later than Prague Castle. It reached its greatest importance in the eleventh century under Prince and first King of Bohemia Vratislav II, who founded a church chapter and the Basilica of Saints Peter and Paul here. In the fourteenth century, Charles IV restored its royal prestige, strengthened its fortifications and included Vyšehrad in the coronation traditions of Bohemian kings. The site was captured and damaged during the Hussite Wars; after the Thirty Years’ War it was rebuilt as a Baroque fortress. In the nineteenth century it became a symbol of Czech national memory, and the Slavín cemetery took shape. Legend reaches further back: Princess Libuše is said to have foretold Prague’s future greatness from here, while the horse Šemík supposedly saved Horymír by leaping from the cliff. Vyšehrad’s official heritage authority stresses that Šemík does not appear in the earliest chronicles; the tale was first recorded by Václav Hájek z Libočan in the sixteenth century.",
    "factLabel": "Legend or history?",
    "fact": "The famous Šemík story is absent from the earliest chronicles. Its first known written version dates to the sixteenth century.",
    "imageAlt": "Panoramic view of Prague from the walls of Vyšehrad",
    "back": "Back to Prague"
  },
  "es": {
    "locale": "es_ES",
    "title": "Vyšehrad en Praga – fortaleza, leyendas y el salto de Šemík | Europe Explorer",
    "description": "Descubre Vyšehrad: la fortaleza de los Přemyslidas, la basílica de San Pedro y San Pablo, el cementerio Slavín y la leyenda de Horymír y Šemík.",
    "kicker": "Donde la historia checa se encuentra con las leyendas",
    "lead": "En un promontorio rocoso sobre el Moldava, la historia documentada de Praga se mezcla con relatos conocidos por generaciones de checos. Vyšehrad fue residencia real, más tarde se convirtió en una poderosa fortaleza barroca y hoy es un parque tranquilo con una rotonda románica, la basílica de San Pedro y San Pablo y amplias vistas de la ciudad. La tradición sitúa aquí también la profecía de Libuše y el salto del caballo Šemík.",
    "support": "Recorre las murallas y descubre otros monumentos de Praga en el mapa de Europe Explorer.",
    "cta": "Explorar en el mapa",
    "storyTitle": "De fortaleza principesca a roca legendaria",
    "story": "El asentamiento fortificado de Vyšehrad surgió en el siglo X, después que el Castillo de Praga. Alcanzó su mayor importancia en el siglo XI bajo el príncipe y primer rey de Bohemia Vratislav II, que fundó aquí un capítulo eclesiástico y la basílica de San Pedro y San Pablo. En el siglo XIV, Carlos IV recuperó su prestigio real, reforzó las fortificaciones e incorporó Vyšehrad a la tradición de coronación de los reyes bohemios. El recinto fue conquistado y dañado durante las guerras husitas; después de la Guerra de los Treinta Años se transformó en una fortaleza barroca. En el siglo XIX se convirtió en símbolo de la memoria nacional checa y tomó forma el cementerio Slavín. Las leyendas van más atrás: la princesa Libuše habría predicho desde aquí la futura grandeza de Praga, y el caballo Šemík habría salvado a Horymír saltando desde el acantilado. La administración oficial de Vyšehrad recuerda, sin embargo, que Šemík no aparece en las crónicas más antiguas; Václav Hájek z Libočan registró la historia por primera vez en el siglo XVI.",
    "factLabel": "¿Leyenda o historia?",
    "fact": "La famosa historia de Šemík no aparece en las crónicas más antiguas. Su primera versión escrita conocida data del siglo XVI.",
    "imageAlt": "Vista panorámica de Praga desde las murallas de Vyšehrad",
    "back": "Volver a Praga"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Vyšehrad à Prague – forteresse, légendes et saut de Šemík | Europe Explorer",
    "description": "Découvrez Vyšehrad : forteresse des Přemyslides, basilique Saints-Pierre-et-Paul, cimetière de Slavín et légende de Horymír et Šemík.",
    "kicker": "Là où l’histoire tchèque rencontre les légendes",
    "lead": "Sur un promontoire rocheux au-dessus de la Vltava, l’histoire documentée de Prague rejoint des récits transmis de génération en génération. Vyšehrad fut une résidence royale, devint ensuite une puissante forteresse baroque et forme aujourd’hui un parc paisible avec une rotonde romane, la basilique Saints-Pierre-et-Paul et de beaux panoramas sur la ville. La tradition situe également ici la prophétie de Libuše et le saut audacieux du cheval Šemík.",
    "support": "Parcourez les remparts et découvrez d’autres monuments de Prague sur la carte Europe Explorer.",
    "cta": "Explorer sur la carte",
    "storyTitle": "D’une forteresse princière à un rocher légendaire",
    "story": "L’oppidum fortifié de Vyšehrad fut fondé au Xe siècle, après le château de Prague. Il connut son apogée au XIe siècle sous le prince et premier roi de Bohême Vratislav II, qui y fonda un chapitre religieux et la basilique Saints-Pierre-et-Paul. Au XIVe siècle, Charles IV restaura son prestige royal, renforça ses fortifications et intégra Vyšehrad aux traditions du couronnement des souverains de Bohême. Le site fut pris et endommagé pendant les guerres hussites ; après la guerre de Trente Ans, il fut transformé en forteresse baroque. Au XIXe siècle, il devint un symbole de la mémoire nationale tchèque et le cimetière de Slavín prit forme. Les légendes remontent plus loin : la princesse Libuše aurait prédit ici la grandeur future de Prague, tandis que le cheval Šemík aurait sauvé Horymír en sautant de la falaise. L’administration officielle de Vyšehrad rappelle toutefois que Šemík est absent des plus anciennes chroniques ; le récit ne fut consigné qu’au XVIe siècle par Václav Hájek z Libočan.",
    "factLabel": "Légende ou histoire ?",
    "fact": "La célèbre histoire de Šemík ne figure pas dans les plus anciennes chroniques. Sa première version écrite connue date du XVIe siècle.",
    "imageAlt": "Vue panoramique de Prague depuis les remparts de Vyšehrad",
    "back": "Retour à Prague"
  },
  "it": {
    "locale": "it_IT",
    "title": "Vyšehrad a Praga – fortezza, leggende e il salto di Šemík | Europe Explorer",
    "description": "Scopri Vyšehrad: la roccaforte dei Přemyslidi, la basilica dei Santi Pietro e Paolo, il cimitero di Slavín e la leggenda di Horymír e Šemík.",
    "kicker": "Dove la storia ceca incontra le antiche leggende",
    "lead": "Su uno sperone roccioso sopra la Moldava, la storia documentata di Praga incontra racconti tramandati da generazioni. Vyšehrad fu una residenza reale, in seguito divenne una potente fortezza barocca e oggi è un parco tranquillo con una rotonda romanica, la basilica dei Santi Pietro e Paolo e ampie vedute sulla città. La tradizione colloca qui anche la profezia di Libuše e il coraggioso salto del cavallo Šemík.",
    "support": "Passeggia lungo i bastioni e scopri altri monumenti di Praga sulla mappa Europe Explorer.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Da roccaforte principesca a rupe leggendaria",
    "story": "L’insediamento fortificato di Vyšehrad nacque nel X secolo, più tardi del Castello di Praga. Raggiunse il massimo splendore nell’XI secolo sotto il principe e primo re di Boemia Vratislao II, che vi fondò un capitolo ecclesiastico e la basilica dei Santi Pietro e Paolo. Nel XIV secolo Carlo IV ne restaurò il prestigio reale, rafforzò le fortificazioni e inserì Vyšehrad nella tradizione dell’incoronazione dei sovrani boemi. Il complesso fu conquistato e danneggiato durante le guerre hussite; dopo la guerra dei Trent’anni fu trasformato in fortezza barocca. Nel XIX secolo divenne un simbolo della memoria nazionale ceca e prese forma il cimitero di Slavín. Le leggende risalgono ancora più indietro: la principessa Libuše avrebbe predetto da qui la futura grandezza di Praga, mentre il cavallo Šemík avrebbe salvato Horymír saltando dalla rupe. L’amministrazione ufficiale di Vyšehrad ricorda però che Šemík non compare nelle cronache più antiche; il racconto fu registrato per la prima volta da Václav Hájek z Libočan nel XVI secolo.",
    "factLabel": "Leggenda o storia?",
    "fact": "La famosa storia di Šemík non compare nelle cronache più antiche. La prima versione scritta conosciuta risale al XVI secolo.",
    "imageAlt": "Veduta panoramica di Praga dalle mura di Vyšehrad",
    "back": "Torna a Praga"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Vyšehrad in Praag – vesting, legendes en de sprong van Šemík | Europe Explorer",
    "description": "Ontdek Vyšehrad: het Přemyslidenfort, de Sint-Petrus-en-Paulusbasiliek, begraafplaats Slavín en de legende van Horymír en Šemík.",
    "kicker": "Waar de Tsjechische geschiedenis legendes ontmoet",
    "lead": "Op een rotsachtige landtong boven de Moldau komen de gedocumenteerde geschiedenis van Praag en verhalen die generaties Tsjechen kennen samen. Vyšehrad was ooit een koninklijke residentie, werd later een machtige barokke vesting en is nu een rustig park met een romaanse rotonde, de Sint-Petrus-en-Paulusbasiliek en weidse uitzichten over de stad. Volgens de overlevering vonden hier ook Libuše’s voorspelling en de gewaagde sprong van paard Šemík plaats.",
    "support": "Wandel langs de vestingmuren en ontdek meer bezienswaardigheden van Praag op de Europe Explorer-kaart.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Van vorstelijk bolwerk tot legendarische rots",
    "story": "De versterkte nederzetting Vyšehrad ontstond in de tiende eeuw, later dan de Praagse Burcht. Het gebied beleefde zijn grootste bloei in de elfde eeuw onder vorst en eerste Boheemse koning Vratislav II, die hier een kapittel en de Sint-Petrus-en-Paulusbasiliek stichtte. In de veertiende eeuw herstelde Karel IV de koninklijke status, versterkte hij de verdedigingswerken en nam hij Vyšehrad op in de kroningstraditie van Boheemse koningen. Tijdens de Hussietenoorlogen werd het complex veroverd en beschadigd; na de Dertigjarige Oorlog werd het een barokke vesting. In de negentiende eeuw groeide Vyšehrad uit tot een symbool van het Tsjechische nationale verleden en kreeg begraafplaats Slavín vorm. De legendes gaan verder terug: prinses Libuše zou hier de toekomstige roem van Praag hebben voorspeld, terwijl paard Šemík Horymír zou hebben gered door van de rots te springen. De officiële erfgoedbeheerder benadrukt echter dat Šemík niet in de oudste kronieken voorkomt; Václav Hájek z Libočan legde het verhaal pas in de zestiende eeuw vast.",
    "factLabel": "Legende of geschiedenis?",
    "fact": "Het beroemde verhaal over Šemík ontbreekt in de oudste kronieken. De eerste bekende schriftelijke versie dateert uit de zestiende eeuw.",
    "imageAlt": "Panoramisch uitzicht over Praag vanaf de muren van Vyšehrad",
    "back": "Terug naar Praag"
  }
}
function esc(value=''){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function mapUrl(lang){const p=new URLSearchParams({view:'map',country:'CZ',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return '/?'+p.toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=T[lang],name=NAME[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const breadcrumb=[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/czechia'},{'@type':'ListItem',position:2,name:CITY[lang],item:SITE+'/'+lang+'/places/czechia/prague'},{'@type':'ListItem',position:3,name,item:canonical}]
 const jsonLd=[{'@context':'https://schema.org','@type':'TouristAttraction',name,alternateName:['Cathedral of St Vitus, Wenceslas and Adalbert','St Vitus Cathedral','Veitsdom'],containedInPlace:{'@type':'City',name:'Prague'},description:t.description,url:canonical,image:PHOTO.src,geo:{'@type':'GeoCoordinates',latitude:CENTER.lat,longitude:CENTER.lon}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:breadcrumb}]
 const landmarkNavigation=await localLandmarkDiscoveryHtml(lang,ID)
 const html=`<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="article"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:42px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#29485e 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(280px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(38px,5.5vw,68px)/1.08 Manrope,sans-serif;letter-spacing:-2.6px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}
.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:35px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:30px 22px 36px}.hero h1{letter-spacing:-1.6px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${esc(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}/places/czechia/prague">${esc(CITY[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">${esc(name)}</span></nav><div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(name)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1600" height="372" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${landmarkNavigation}</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia/prague">${esc(t.back)} ↗</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
