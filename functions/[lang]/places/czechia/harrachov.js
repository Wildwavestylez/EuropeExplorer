import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/czechia/harrachov'
const NAME='Harrachov'
const CENTER={lat:'50.7751731',lon:'15.4254981',zoom:'15'}
const DESTINATION={lat:50.7751731,lon:15.4254981}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Harrachov_z_%C4%8Certovy_hory.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Harrachov_z_%C4%8Certovy_hory.jpg","author":"Ondřej Žváček","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0/"}
const COUNTRY={cs:'Česká republika',de:'Tschechien',en:'Czechia',es:'Chequia',fr:'Tchéquie',it:'Cechia',nl:'Tsjechië'}
const region=regionRegistry.regions.find(item=>item.id==='cz-north-bohemia')
const LANGS={
  "cs": {
    "locale": "cs_CZ",
    "title": "Harrachov – sklářská tradice a slavné skokanské můstky | Europe Explorer",
    "description": "Objevte Harrachov v Krkonoších: sklárnu založenou roku 1712, muzeum skla, počátky lyžování i Mamutí můstek pod Čertovou horou.",
    "kicker": "Sklářské řemeslo a horská sportovní tradice",
    "lead": "Harrachov spojuje živou tradici ručního sklářství s příběhem českého lyžování a výraznou horskou krajinou Krkonoš.",
    "support": "Prozkoumejte sklárnu, centrum města, Čertovu horu i okolní údolí na mapě Europe Exploreru.",
    "cta": "Prozkoumat Harrachov na mapě",
    "storyTitle": "Město skla pod Čertovou horou",
    "factLabel": "Věděli jste?",
    "fact": "Harrachovská sklárna byla založena roku 1712 a patří k nejstarším dosud fungujícím sklárnám v Česku.",
    "imageAlt": "Panoramatický pohled na Harrachov z Čertovy hory v Krkonoších",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Harrachov – Glashandwerk und Skisprungtradition im Riesengebirge | Europe Explorer",
    "description": "Entdecken Sie Harrachov: die 1712 gegründete Glashütte, das Glasmuseum, die Anfänge des Skisports und die Mammut-Schanze am Čertova hora.",
    "kicker": "Glashandwerk und alpine Sportgeschichte",
    "lead": "Harrachov verbindet traditionsreiche Glasherstellung mit der Geschichte des Skisports und der markanten Berglandschaft des Riesengebirges.",
    "support": "Entdecken Sie Glashütte, Ortszentrum, Čertova hora und die umliegenden Täler auf der Karte von Europe Explorer.",
    "cta": "Harrachov auf der Karte entdecken",
    "storyTitle": "Die Glasmacherstadt am Teufelsberg",
    "factLabel": "Schon gewusst?",
    "fact": "Die Glashütte von Harrachov wurde 1712 gegründet und zählt zu den ältesten bis heute betriebenen Glashütten Tschechiens.",
    "imageAlt": "Panoramablick auf Harrachov vom Berg Čertova hora im Riesengebirge",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_GB",
    "title": "Harrachov – historic glassmaking and ski-jumping heritage | Europe Explorer",
    "description": "Discover Harrachov in the Krkonoše: a glassworks founded in 1712, a glass museum, early skiing history and the mammoth ski jump below Čertova hora.",
    "kicker": "Glassmaking heritage in a mountain town",
    "lead": "Harrachov brings together centuries of hand-crafted glassmaking, the story of Czech skiing and the dramatic landscape of the Krkonoše.",
    "support": "Explore the glassworks, town centre, Čertova hora and the surrounding valleys on the Europe Explorer map.",
    "cta": "Explore Harrachov on the map",
    "storyTitle": "A glassmaking town beneath Čertova hora",
    "factLabel": "Did you know?",
    "fact": "Harrachov’s glassworks was founded in 1712 and is among the oldest glassworks still operating in Czechia.",
    "imageAlt": "Panoramic view of Harrachov from Čertova hora in the Krkonoše Mountains",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Harrachov – tradición vidriera y saltos de esquí en los Krkonoše | Europe Explorer",
    "description": "Descubre Harrachov: una cristalería fundada en 1712, su museo del vidrio, la historia del esquí y el gran trampolín bajo Čertova hora.",
    "kicker": "Artesanía del vidrio y cultura de montaña",
    "lead": "Harrachov reúne siglos de trabajo artesanal del vidrio, la historia del esquí checo y el paisaje montañoso de los Krkonoše.",
    "support": "Explora la cristalería, el centro, Čertova hora y los valles cercanos en el mapa de Europe Explorer.",
    "cta": "Explorar Harrachov en el mapa",
    "storyTitle": "Una ciudad vidriera bajo Čertova hora",
    "factLabel": "¿Sabías que…?",
    "fact": "La cristalería de Harrachov se fundó en 1712 y es una de las más antiguas de Chequia que siguen en funcionamiento.",
    "imageAlt": "Vista panorámica de Harrachov desde Čertova hora, en los montes Krkonoše",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Harrachov – verrerie historique et tradition du saut à ski | Europe Explorer",
    "description": "Découvrez Harrachov dans les monts des Géants : une verrerie fondée en 1712, un musée du verre, l’histoire du ski et le grand tremplin de Čertova hora.",
    "kicker": "Art verrier et culture montagnarde",
    "lead": "Harrachov associe des siècles de savoir-faire verrier, l’histoire du ski tchèque et les paysages spectaculaires des monts des Géants.",
    "support": "Explorez la verrerie, le centre-ville, Čertova hora et les vallées voisines sur la carte Europe Explorer.",
    "cta": "Explorer Harrachov sur la carte",
    "storyTitle": "La ville du verre au pied de Čertova hora",
    "factLabel": "Le saviez-vous ?",
    "fact": "Fondée en 1712, la verrerie de Harrachov compte parmi les plus anciennes verreries encore en activité en Tchéquie.",
    "imageAlt": "Vue panoramique de Harrachov depuis Čertova hora, dans les monts des Géants",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Harrachov – vetreria storica e tradizione del salto con gli sci | Europe Explorer",
    "description": "Scopri Harrachov nei Monti dei Giganti: la vetreria fondata nel 1712, il museo del vetro, la storia dello sci e il trampolino gigante di Čertova hora.",
    "kicker": "Artigianato del vetro e cultura alpina",
    "lead": "Harrachov unisce secoli di lavorazione artigianale del vetro, la storia dello sci ceco e i paesaggi dei Monti dei Giganti.",
    "support": "Esplora la vetreria, il centro, Čertova hora e le valli circostanti sulla mappa di Europe Explorer.",
    "cta": "Esplora Harrachov sulla mappa",
    "storyTitle": "La città del vetro ai piedi di Čertova hora",
    "factLabel": "Lo sapevi?",
    "fact": "Fondata nel 1712, la vetreria di Harrachov è tra le più antiche della Cechia ancora in attività.",
    "imageAlt": "Veduta panoramica di Harrachov da Čertova hora nei Monti dei Giganti",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Harrachov – eeuwenoud glaswerk en skispringtraditie | Europe Explorer",
    "description": "Ontdek Harrachov in het Reuzengebergte: de glasfabriek uit 1712, het glasmuseum, de skigeschiedenis en de mammoetschans bij Čertova hora.",
    "kicker": "Glasambacht en bergsportgeschiedenis",
    "lead": "Harrachov verbindt eeuwenoud handwerk in glas met de geschiedenis van het Tsjechische skiën en het berglandschap van het Reuzengebergte.",
    "support": "Ontdek de glasfabriek, het centrum, Čertova hora en de omliggende dalen op de kaart van Europe Explorer.",
    "cta": "Ontdek Harrachov op de kaart",
    "storyTitle": "De glasstad onder Čertova hora",
    "factLabel": "Wist je dat?",
    "fact": "De glasfabriek van Harrachov werd in 1712 opgericht en behoort tot de oudste glasfabrieken in Tsjechië die nog in bedrijf zijn.",
    "imageAlt": "Panoramisch uitzicht op Harrachov vanaf Čertova hora in het Reuzengebergte",
    "back": "Terug naar Europe Explorer"
  }
}
const STORIES={
  "cs": "Harrachov vyrostl v údolí Mumlavy, kde se horské hospodaření propojilo se sklářstvím a turistikou. Osada Dörfl je doložena od 17. století; později získala jméno Harrachov podle šlechtického rodu, který kraj ovlivnil. Sklářská tradice je ještě starší: sklo se tu vyrábělo už od 14. století a dnešní sklárnu založil Antonín Harrach roku 1712. Dodnes lze sledovat ruční foukání a broušení skla; součástí areálu je muzeum. Rod Harrachů je spojen také s lyžováním. Hrabě Jan přivezl na své panství lyže pro lesní dělníky a sport se v horách rychle rozšířil. První mezinárodní závody se v Harrachově konaly roku 1923. Město později proslulo skokanskými můstky včetně Mamutího můstku z roku 1980. Nad městem se zvedá Čertova hora a okolní lesy ukazují klidnější tvář Krkonoš.",
  "de": "Harrachov liegt im Tal der Mummel, wo sich Bergwirtschaft, Glasmacherei und Tourismus verbanden. Die Siedlung Dörfl ist seit dem 17. Jahrhundert belegt; später erhielt sie den Namen Harrachov nach dem Adelsgeschlecht. In der Umgebung wurde bereits seit dem 14. Jahrhundert Glas hergestellt; Antonín Harrach gründete die heutige Glashütte 1712. Noch heute kann man Glasbläsern bei der Arbeit zusehen. Graf Jan Harrach brachte Skier für Waldarbeiter auf sein Gut und förderte so den Wintersport im Riesengebirge. Die ersten internationalen Skirennen fanden 1923 in Harrachov statt. Später wurde der Ort durch seine Sprungschanzen bekannt, darunter die 1980 errichtete Mammut-Schanze. Über dem Ort erhebt sich der Čertova hora; Wälder und Täler zeigen die ruhigere Seite des Riesengebirges.",
  "en": "Harrachov lies in the Mumlava valley, where mountain life became linked with glassmaking and tourism. The settlement of Dörfl is documented from the 17th century; it later took the name Harrachov after the noble family that shaped the area. Glassmaking was practised here from the 14th century, and Antonín Harrach founded the present glassworks in 1712. Visitors can still watch glass being blown and cut by hand; the site includes a museum. Count Jan Harrach brought skis to his estate for forestry workers. Harrachov held its first international ski competitions in 1923. The town later became known for its ski-jumping hills, including the mammoth hill built in 1980. Čertova hora rises above the town, while nearby forests reveal a quieter side of the Krkonoše.",
  "es": "Harrachov se encuentra en el valle del río Mumlava, donde la vida de montaña se vinculó con la fabricación de vidrio y el turismo. Dörfl aparece documentado desde el siglo XVII; más tarde adoptó el nombre de Harrachov, por la familia noble que marcó la región. Aquí se trabajaba el vidrio desde el siglo XIV y Antonín Harrach fundó la actual cristalería en 1712. Aún se puede observar el soplado artesanal y el recinto alberga un museo. El conde Jan Harrach llevó esquís a sus dominios para los trabajadores forestales. Las primeras competiciones internacionales de Harrachov se celebraron en 1923. Después, la localidad se hizo famosa por sus trampolines, incluido el mamut construido en 1980. Čertova hora domina el pueblo y los bosques cercanos muestran la faceta tranquila de los Krkonoše.",
  "fr": "Harrachov se situe dans la vallée de la Mumlava, où la vie montagnarde s’est liée à la verrerie et au tourisme. Le hameau de Dörfl est attesté dès le XVIIe siècle ; il prit ensuite le nom de Harrachov, en référence à la famille noble locale. On travaillait le verre ici dès le XIVe siècle et Antonín Harrach fonda la verrerie actuelle en 1712. On peut toujours observer le soufflage artisanal ; le site abrite aussi un musée. Le comte Jan Harrach fit venir des skis sur son domaine pour les ouvriers forestiers. Harrachov accueillit ses premières compétitions internationales en 1923. La ville devint ensuite célèbre pour ses tremplins, dont le grand tremplin mammouth construit en 1980. Čertova hora domine la ville et les forêts voisines révèlent un visage paisible des monts des Géants.",
  "it": "Harrachov si trova nella valle della Mumlava, dove la vita di montagna si è legata alla lavorazione del vetro e al turismo. L’insediamento di Dörfl è documentato dal XVII secolo; in seguito prese il nome Harrachov dalla famiglia nobile della zona. Qui si lavorava il vetro già dal XIV secolo e Antonín Harrach fondò l’attuale vetreria nel 1712. Ancora oggi si possono osservare la soffiatura artigianale e visitare il museo del vetro. Il conte Jan Harrach portò gli sci nella tenuta per i lavoratori forestali. Le prime gare internazionali a Harrachov si svolsero nel 1923. In seguito la località divenne famosa per i trampolini, compreso quello gigante costruito nel 1980. Čertova hora domina il paese, mentre i boschi vicini mostrano il volto tranquillo dei Monti dei Giganti.",
  "nl": "Harrachov ligt in het dal van de Mumlava, waar het bergleven verbonden raakte met glasbewerking en toerisme. Dörfl wordt al in de 17e eeuw vermeld; later kreeg de nederzetting de naam Harrachov, naar de adellijke familie die de streek vormde. In de omgeving werd al sinds de 14e eeuw glas gemaakt en Antonín Harrach stichtte de huidige glasfabriek in 1712. Bezoekers kunnen er nog steeds zien hoe glas met de hand wordt geblazen; er is ook een museum. Graaf Jan Harrach bracht ski’s naar zijn landgoed voor bosarbeiders. De eerste internationale skiwedstrijden in Harrachov vonden plaats in 1923. Later werd de plaats bekend om haar schansspringhellingen, waaronder de mammoetschans uit 1980. Čertova hora torent boven het dorp uit en de bossen tonen de rustige kant van het Reuzengebergte."
}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'CZ',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 if(!region||region.record_status!=='active'||!['source_implemented','published'].includes(region.publication_status))return new Response('Not found',{status:404})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG,regionUrl=SITE+'/'+lang+region.route,regionName=region.localized_names?.[lang]||region.name
 const breadcrumbItems=[
  {'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/czechia'},
  {'@type':'ListItem',position:2,name:regionName,item:regionUrl},
  {'@type':'ListItem',position:3,name:NAME,item:canonical}
 ]
 const jsonLd=[
  {'@context':'https://schema.org','@type':'City',name:NAME,alternateName:['Starkenbach','Jilemnitz'],description:t.description,url:canonical,image:PHOTO.src,geo:{'@type':'GeoCoordinates',latitude:DESTINATION.lat,longitude:DESTINATION.lon}},
  {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:breadcrumbItems}
 ]
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const discoveryHtml=await destinationDiscoveryHtml(lang,'cz-harrachov')
 const html=[
 '<!doctype html>','<html lang="'+lang+'">','<head>',
 '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
 '<title>'+escapeHtml(t.title)+'</title><meta name="description" content="'+escapeHtml(t.description)+'">',
 '<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'+alternates,
 '<meta name="robots" content="index,follow,max-image-preview:large">',
 '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+escapeHtml(t.title)+'"><meta property="og:description" content="'+escapeHtml(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:secure_url" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+escapeHtml(t.imageAlt)+'">',
 '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+PHOTO.src+'"><meta name="twitter:image:alt" content="'+escapeHtml(t.imageAlt)+'">',
 '<script type="application/ld+json">'+JSON.stringify(jsonLd).replace(/</g,'\\u003c')+'</script>',
 '<style>',
 '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
 ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
 '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
 '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}',
 '.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}',
 '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
 '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
 '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
 '</style>','</head>','<body><div class="shell">',
 '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER / DISCOVER</span></a><nav class="languages" aria-label="Language">'+languageLinks+'</nav></header>',
 '<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/czechia">'+escapeHtml(COUNTRY[lang])+'</a><span aria-hidden="true">›</span><a href="/'+lang+region.route+'">'+escapeHtml(regionName)+'</a><span aria-hidden="true">›</span><span aria-current="page">'+NAME+'</span></nav>',
 '<div class="hero-grid"><div class="copy"><div class="kicker">'+escapeHtml(t.kicker)+'</div><h1>'+NAME+'</h1><p class="lead">'+escapeHtml(t.lead)+'</p><p class="map-support">'+escapeHtml(t.support)+'</p><a class="cta" href="'+mapUrl(lang)+'">'+escapeHtml(t.cta)+' <span aria-hidden="true">↗</span></a></div>',
 '<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="4161" height="1979" alt="'+escapeHtml(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></section>',
 '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+escapeHtml(t.storyTitle)+'</h2><p>'+escapeHtml(STORIES[lang])+'</p><div class="fact"><strong>'+escapeHtml(t.factLabel)+'</strong> '+escapeHtml(t.fact)+'</div></article></section>',
 discoveryHtml,'</main>','<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/czechia">'+escapeHtml(t.back)+' ↗</a></footer>','</div></body></html>'
 ].join('\n')
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
