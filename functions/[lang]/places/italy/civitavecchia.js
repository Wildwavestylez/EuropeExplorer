// Civitavecchia city landing page: seven-locale SSR implementation of the current destination contract.
const SITE='https://europe-explorer.org'
const SLUG='/places/italy/civitavecchia'
const CENTER={lat:'42.09340',lon:'11.79210',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY={cs:'Itálie',de:'Italien',en:'Italy',es:'Italia',fr:'Italie',it:'Italia',nl:'Italië'}
const PHOTO={src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/IT-civityvecchia-hafen-forte-michelangelo.jpg/1280px-IT-civityvecchia-hafen-forte-michelangelo.jpg',filePage:'https://commons.wikimedia.org/wiki/File:IT-civityvecchia-hafen-forte-michelangelo.jpg',author:'Balou46',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
const LANGS={
  "cs": {
    "locale": "cs_IT",
    "title": "Civitavecchia – antický přístav a pevnost Forte Michelangelo | Europe Explorer",
    "description": "Poznejte Civitavecchii v Laziu: Trajánův antický přístav, pevnost Forte Michelangelo a staré město u Tyrhénského moře.",
    "kicker": "Město, kde Řím potkává moře",
    "lead": "Civitavecchia je mnohem víc než přístavní brána do Říma. Nad historickým přístavem se zvedá pevnost Forte Michelangelo a jen pár kroků od nábřeží začínají uličky starého města s vlastní námořní historií.",
    "support": "Mapa se otevře u historického centra a přístavu Civitavecchie; dostupné body a podrobnosti závisí na aktuálním mapovém pokrytí.",
    "cta": "Prozkoumat Civitavecchii na mapě",
    "storyTitle": "Od Trajánova přístavu k pevnosti Michelangelo",
    "factLabel": "Věděli jste?",
    "fact": "Trajánův přístav byl založen roku 106 n. l. a navrhl jej Apollodóros z Damašku.",
    "imageAlt": "Forte Michelangelo u historického přístavu v Civitavecchii",
    "photoLabel": "Fotografie",
    "back": "Zpět na Itálii",
    "story": "Civitavecchia vyrostla kolem přístavu, který dal císař Traján vybudovat roku 106 jako bezpečné námořní zázemí Říma. Antické Centumcellae navrhl architekt Apollodóros z Damašku; jeho velkolepý přístav měl půlkruhovou vodní plochu a dlouhá mola. Dnešní město si tuto námořní identitu uchovává, ale jeho příběh nekončí u trajektů a výletních lodí. Vstup do historického přístavu střeží Forte Michelangelo, jehož stavbu zahájil papež Julius II. roku 1508 a dokončena byla za Pavla III. v roce 1537. Na projektu se podíleli přední architekti papežského dvora a část prací byla svěřena Michelangelovi. O pár ulic dál se otevírá Piazza Leandra, staré srdce města s úzkými průchody, středověkou kašnou a kostelem Chiesa della Stella. Právě zde je nejlépe cítit, že Civitavecchia není jen římskou branou k moři, ale svébytným přístavním městem s několika vrstvami dějin."
  },
  "de": {
    "locale": "de_IT",
    "title": "Civitavecchia – Trajans Hafen und das Forte Michelangelo | Europe Explorer",
    "description": "Entdecke Civitavecchia in Latium: Trajans antiken Hafen, das Forte Michelangelo und die Altstadt am Tyrrhenischen Meer.",
    "kicker": "Wo Rom auf das Meer trifft",
    "lead": "Civitavecchia ist weit mehr als Roms Hafentor. Über dem historischen Hafen erhebt sich das Forte Michelangelo, und nur wenige Schritte von der Uferpromenade beginnen die Gassen der Altstadt mit ihrer eigenen maritimen Geschichte.",
    "support": "Die Karte öffnet beim historischen Zentrum und Hafen von Civitavecchia; verfügbare Punkte und Details richten sich nach der aktuellen Kartenabdeckung.",
    "cta": "Civitavecchia auf der Karte erkunden",
    "storyTitle": "Von Trajans Hafen zur Festung Michelangelo",
    "factLabel": "Schon gewusst?",
    "fact": "Trajans Hafen wurde 106 n. Chr. gegründet und von Apollodor von Damaskus geplant.",
    "imageAlt": "Forte Michelangelo am historischen Hafen von Civitavecchia",
    "photoLabel": "Foto",
    "back": "Zurück nach Italien",
    "story": "Civitavecchia entstand rund um einen Hafen, den Kaiser Trajan ab 106 n. Chr. als sicheren Seezugang für Rom anlegen ließ. Das antike Centumcellae wurde vom Architekten Apollodor von Damaskus geplant; sein großzügiger Hafen besaß ein halbrundes Becken und lange Molen. Bis heute prägt das Meer die Stadt, doch ihre Geschichte erschöpft sich nicht in Fähren und Kreuzfahrtschiffen. Am Eingang des historischen Hafens wacht das Forte Michelangelo. Der Bau begann 1508 im Auftrag von Papst Julius II. und wurde 1537 unter Paul III. vollendet. Führende Architekten des päpstlichen Hofes wirkten daran mit; einen Teil der Arbeiten übertrug man Michelangelo. Nur wenige Straßen weiter liegt die Piazza Leandra, das alte Herz der Stadt mit engen Durchgängen, einem mittelalterlichen Brunnen und der Chiesa della Stella. Hier wird deutlich, dass Civitavecchia weit mehr ist als Roms Tor zum Meer: eine eigenständige Hafenstadt, in der sich antike, mittelalterliche und päpstliche Geschichte überlagern."
  },
  "en": {
    "locale": "en_IT",
    "title": "Civitavecchia – Trajan’s ancient harbour and Forte Michelangelo | Europe Explorer",
    "description": "Discover Civitavecchia in Lazio: Trajan’s ancient harbour, Forte Michelangelo and the old town on the Tyrrhenian coast.",
    "kicker": "Where Rome meets the sea",
    "lead": "Civitavecchia is far more than Rome’s port of departure. Forte Michelangelo guards the historic harbour, while a few streets inland the old town reveals a maritime identity and a history all its own.",
    "support": "The map opens around Civitavecchia’s historic centre and harbour; available points and details depend on current map coverage.",
    "cta": "Explore Civitavecchia on the map",
    "storyTitle": "From Trajan’s harbour to Michelangelo’s fortress",
    "factLabel": "Did you know?",
    "fact": "Trajan’s harbour was founded in AD 106 and planned by Apollodorus of Damascus.",
    "imageAlt": "Forte Michelangelo beside the historic harbour of Civitavecchia",
    "photoLabel": "Photo",
    "back": "Back to Italy",
    "story": "Civitavecchia grew around a harbour that Emperor Trajan commissioned in AD 106 as a secure maritime gateway for Rome. The ancient port of Centumcellae was planned by Apollodorus of Damascus, with a broad semicircular basin and long piers. The sea still defines the city, but its story reaches well beyond ferries and cruise ships. At the entrance to the historic harbour stands Forte Michelangelo. Construction began in 1508 under Pope Julius II and was completed in 1537 during the pontificate of Paul III. Leading architects of the papal court contributed to the fortress, and part of the project was entrusted to Michelangelo. A short walk away, Piazza Leandra marks the old heart of town, with narrow lanes, a medieval fountain and the Chiesa della Stella. These streets reveal a place with its own character: not simply Rome’s gateway to the sea, but a port city shaped by layers of imperial, medieval and papal history."
  },
  "es": {
    "locale": "es_IT",
    "title": "Civitavecchia – el puerto antiguo de Trajano y el Forte Michelangelo | Europe Explorer",
    "description": "Descubre Civitavecchia, en el Lacio: el puerto antiguo de Trajano, el Forte Michelangelo y el casco histórico junto al mar Tirreno.",
    "kicker": "Donde Roma se encuentra con el mar",
    "lead": "Civitavecchia es mucho más que el puerto de salida de Roma. El Forte Michelangelo domina el puerto histórico y, unas calles más allá del paseo marítimo, el casco antiguo revela una identidad marinera y una historia propias.",
    "support": "El mapa se abre junto al centro histórico y el puerto de Civitavecchia; los puntos y detalles disponibles dependen de la cobertura cartográfica actual.",
    "cta": "Explorar Civitavecchia en el mapa",
    "storyTitle": "Del puerto de Trajano a la fortaleza de Miguel Ángel",
    "factLabel": "¿Sabías que…?",
    "fact": "El puerto de Trajano se fundó en el año 106 d. C. y fue diseñado por Apolodoro de Damasco.",
    "imageAlt": "Forte Michelangelo junto al puerto histórico de Civitavecchia",
    "photoLabel": "Fotografía",
    "back": "Volver a Italia",
    "story": "Civitavecchia creció alrededor de un puerto que el emperador Trajano mandó construir en el año 106 d. C. como acceso marítimo seguro para Roma. El antiguo puerto de Centumcellae fue diseñado por Apolodoro de Damasco y contaba con una amplia dársena semicircular y largos muelles. El mar sigue definiendo la ciudad, pero su historia va mucho más allá de los ferris y los cruceros. En la entrada del puerto histórico se alza el Forte Michelangelo. Las obras comenzaron en 1508 por orden del papa Julio II y concluyeron en 1537, durante el pontificado de Pablo III. En la fortaleza participaron destacados arquitectos de la corte papal y una parte del proyecto fue confiada a Miguel Ángel. A pocos pasos aparece la Piazza Leandra, corazón antiguo de la ciudad, con callejuelas estrechas, una fuente medieval y la iglesia de la Stella. Aquí se descubre una ciudad portuaria con identidad propia, marcada por capas de historia imperial, medieval y papal."
  },
  "fr": {
    "locale": "fr_IT",
    "title": "Civitavecchia – le port antique de Trajan et le Forte Michelangelo | Europe Explorer",
    "description": "Découvrez Civitavecchia dans le Latium : le port antique de Trajan, le Forte Michelangelo et la vieille ville sur la côte tyrrhénienne.",
    "kicker": "Là où Rome rencontre la mer",
    "lead": "Civitavecchia est bien plus qu’un port de départ pour Rome. Le Forte Michelangelo veille sur le port historique et, à quelques rues du front de mer, la vieille ville dévoile une identité maritime et une histoire singulières.",
    "support": "La carte s’ouvre près du centre historique et du port de Civitavecchia ; les points et les détails disponibles dépendent de la couverture cartographique actuelle.",
    "cta": "Explorer Civitavecchia sur la carte",
    "storyTitle": "Du port de Trajan à la forteresse de Michel-Ange",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le port de Trajan fut fondé en 106 apr. J.-C. et conçu par Apollodore de Damas.",
    "imageAlt": "Le Forte Michelangelo près du port historique de Civitavecchia",
    "photoLabel": "Photo",
    "back": "Retour en Italie",
    "story": "Civitavecchia s’est développée autour d’un port que l’empereur Trajan fit aménager en 106 apr. J.-C. pour offrir à Rome un accès maritime sûr. L’ancien port de Centumcellae fut conçu par Apollodore de Damas, avec un vaste bassin semi-circulaire et de longues jetées. La mer façonne toujours la ville, mais son histoire ne se résume pas aux ferries et aux navires de croisière. À l’entrée du port historique se dresse le Forte Michelangelo. Sa construction débuta en 1508 à la demande du pape Jules II et s’acheva en 1537 sous Paul III. De grands architectes de la cour pontificale participèrent au projet, dont une partie fut confiée à Michel-Ange. À quelques rues de là, la Piazza Leandra forme le cœur ancien de la ville, avec ses passages étroits, sa fontaine médiévale et l’église de la Stella. On découvre ainsi une véritable cité portuaire, façonnée par des siècles d’histoire impériale, médiévale et pontificale."
  },
  "it": {
    "locale": "it_IT",
    "title": "Civitavecchia – il porto antico di Traiano e il Forte Michelangelo | Europe Explorer",
    "description": "Scopri Civitavecchia nel Lazio: il porto antico di Traiano, il Forte Michelangelo e il centro storico sul Mar Tirreno.",
    "kicker": "Dove Roma incontra il mare",
    "lead": "Civitavecchia è molto più di un porto di partenza per Roma. Il Forte Michelangelo domina il porto storico e, a pochi passi dal lungomare, i vicoli del centro raccontano un’identità marittima e una storia tutte proprie.",
    "support": "La mappa si apre nei pressi del centro storico e del porto di Civitavecchia; punti e dettagli disponibili dipendono dalla copertura cartografica attuale.",
    "cta": "Esplora Civitavecchia sulla mappa",
    "storyTitle": "Dal porto di Traiano alla fortezza di Michelangelo",
    "factLabel": "Lo sapevi?",
    "fact": "Il porto di Traiano fu fondato nel 106 d.C. e progettato da Apollodoro di Damasco.",
    "imageAlt": "Il Forte Michelangelo accanto al porto storico di Civitavecchia",
    "photoLabel": "Foto",
    "back": "Torna in Italia",
    "story": "Civitavecchia si sviluppò attorno al porto che l’imperatore Traiano fece realizzare nel 106 d.C. come approdo sicuro per Roma. L’antica Centumcellae fu progettata da Apollodoro di Damasco, con un grande bacino semicircolare e lunghi moli. Il mare continua a definire la città, ma la sua storia non si esaurisce nei traghetti e nelle navi da crociera. All’ingresso del porto storico sorge il Forte Michelangelo. I lavori iniziarono nel 1508 per volontà di papa Giulio II e terminarono nel 1537 sotto Paolo III. Alla fortezza lavorarono importanti architetti della corte pontificia e una parte del progetto fu affidata a Michelangelo. Poco distante si apre Piazza Leandra, cuore antico della città, tra vicoli stretti, una fontana medievale e la chiesa della Stella. Qui emerge il carattere di Civitavecchia: non soltanto la porta marittima di Roma, ma una città portuale autonoma, segnata da stratificazioni imperiali, medievali e pontificie."
  },
  "nl": {
    "locale": "nl_IT",
    "title": "Civitavecchia – Trajanus’ oude haven en het Forte Michelangelo | Europe Explorer",
    "description": "Ontdek Civitavecchia in Lazio: de antieke haven van Trajanus, het Forte Michelangelo en de oude stad aan de Tyrreense kust.",
    "kicker": "Waar Rome de zee ontmoet",
    "lead": "Civitavecchia is veel meer dan de vertrekhaven van Rome. Het Forte Michelangelo waakt over de historische haven; een paar straten achter de kade onthult de oude stad een eigen maritieme identiteit en geschiedenis.",
    "support": "De kaart opent bij het historische centrum en de haven van Civitavecchia; beschikbare punten en details zijn afhankelijk van de actuele kaartdekking.",
    "cta": "Verken Civitavecchia op de kaart",
    "storyTitle": "Van Trajanus’ haven tot Michelangelo’s vesting",
    "factLabel": "Wist je dat?",
    "fact": "De haven van Trajanus werd in 106 na Christus gesticht en ontworpen door Apollodorus van Damascus.",
    "imageAlt": "Het Forte Michelangelo bij de historische haven van Civitavecchia",
    "photoLabel": "Foto",
    "back": "Terug naar Italië",
    "story": "Civitavecchia groeide rond een haven die keizer Trajanus vanaf 106 na Christus liet aanleggen als veilige maritieme toegang tot Rome. De antieke havenstad Centumcellae werd ontworpen door Apollodorus van Damascus, met een groot halfrond bekken en lange aanlegdammen. De zee bepaalt nog altijd het karakter van de stad, maar haar verhaal gaat verder dan veerboten en cruiseschepen. Bij de ingang van de historische haven staat het Forte Michelangelo. De bouw begon in 1508 in opdracht van paus Julius II en werd in 1537 onder Paulus III voltooid. Vooraanstaande architecten van het pauselijke hof werkten aan het fort; een deel van het project werd aan Michelangelo toevertrouwd. Een paar straten verder ligt Piazza Leandra, het oude hart van de stad, met smalle stegen, een middeleeuwse fontein en de Chiesa della Stella. Hier ontdek je dat Civitavecchia veel meer is dan de zeehaven van Rome: een stad met een eigen identiteit, gevormd door keizerlijke, middeleeuwse en pauselijke geschiedenis."
  }
}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function mapUrl(lang){const params=new URLSearchParams({view:'map',country:'IT',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return '/?'+params.toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const jsonLd=[
  {'@context':'https://schema.org','@type':'City',name:'Civitavecchia',containedInPlace:{'@type':'Country',name:'Italy'},geo:{'@type':'GeoCoordinates',latitude:Number(CENTER.lat),longitude:Number(CENTER.lon)},description:t.description,image:PHOTO.src,url:canonical},
  {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/italy'},{'@type':'ListItem',position:2,name:'Civitavecchia',item:canonical}]}
 ]
 const styles=[
  "@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');",
  ":root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}",
  ".topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}",
  ".hero{padding:48px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb:before{content:'';width:25px;height:1px;background:#f2a65a}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}",
  ".hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:54px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}",
  ".story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}",
  "@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}"
 ].join('\n')
 const html=[
  '<!doctype html>','<html lang="'+lang+'">','<head>',
  '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
  '<title>'+escapeHtml(t.title)+'</title><meta name="description" content="'+escapeHtml(t.description)+'">',
  '<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'+alternates,
  '<meta name="robots" content="index,follow,max-image-preview:large">',
  '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+escapeHtml(t.title)+'"><meta property="og:description" content="'+escapeHtml(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+escapeHtml(t.imageAlt)+'"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="850">',
  '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+PHOTO.src+'"><meta name="twitter:image:alt" content="'+escapeHtml(t.imageAlt)+'">',
  '<script type="application/ld+json">'+JSON.stringify(jsonLd).replace(/</g,'\\u003c')+'</script>','<style>'+styles+'</style>','</head>','<body><div class="shell">',
  '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">'+languageLinks+'</nav></header>',
  '<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/italy">'+escapeHtml(COUNTRY[lang])+'</a><span aria-hidden="true">›</span><span aria-current="page">Civitavecchia</span></nav>',
  '<div class="hero-grid"><div class="copy"><p class="kicker">'+escapeHtml(t.kicker)+'</p><h1>Civitavecchia</h1><p class="lead">'+escapeHtml(t.lead)+'</p><p class="map-support">'+escapeHtml(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang).replace(/&/g,'&amp;')+'">'+escapeHtml(t.cta)+' <span aria-hidden="true">↗</span></a></div></div>',
  '<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="1280" height="850" alt="'+escapeHtml(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">'+escapeHtml(t.photoLabel)+': '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></section>',
  '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+escapeHtml(t.storyTitle)+'</h2><p>'+escapeHtml(t.story)+'</p><div class="fact"><strong>'+escapeHtml(t.factLabel)+'</strong> '+escapeHtml(t.fact)+'</div></article></section></main>',
  '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/italy">'+escapeHtml(t.back)+' ↗</a></footer>',
  '</div></body></html>'
 ].join('\n')
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
