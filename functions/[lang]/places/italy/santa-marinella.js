// Santa Marinella city landing page: seven-locale SSR implementation of the current destination contract.
const SITE='https://europe-explorer.org'
const SLUG='/places/italy/santa-marinella'
const CENTER={lat:'42.03474',lon:'11.87017',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY={cs:'Itálie',de:'Italien',en:'Italy',es:'Italia',fr:'Italie',it:'Italia',nl:'Italië'}
const PHOTO={"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Castel_odescalchi_santa_Marinella_%2814805516908%29.jpg/1280px-Castel_odescalchi_santa_Marinella_%2814805516908%29.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Castel_odescalchi_santa_Marinella_(14805516908).jpg","author":"fotokoci","license":"CC0 1.0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/"}
const LANGS={
  "cs": {
    "locale": "cs_IT",
    "title": "Santa Marinella – hrad Odescalchi a pobřeží starověké Etrurie | Europe Explorer",
    "description": "Objevte Santa Marinella v Laziu: hrad Odescalchi nad přístavem, římské Castrum Novum a etruské dědictví pobřeží.",
    "kicker": "Přímořské město s pevností nad tyrhénským přístavem",
    "lead": "Santa Marinella nabízí víc než pláže. Nad malým přístavem se zvedá hrad Odescalchi a okolní pobřeží ukrývá stopy etruských přístavů i římských osad.",
    "support": "Mapa se otevře u hradu Odescalchi, historického jádra a přístavu Santa Marinella.",
    "cta": "Prozkoumat Santa Marinella na mapě",
    "storyTitle": "Od etruských přístavů k elegantnímu letovisku",
    "factLabel": "Věděli jste?",
    "fact": "Římská kolonie Castrum Novum vznikla na tomto pobřeží roku 264 př. n. l.",
    "imageAlt": "Hrad Odescalchi nad přístavem v Santa Marinella",
    "photoLabel": "Fotografie",
    "back": "Zpět na Itálii",
    "story": "Santa Marinella spojuje přímořskou atmosféru s dějinami od Etrusků po moderní dobu. Na pobřeží leželo etruské přístavní středisko Pyrgi, dnešní Santa Severa; Římané zde roku 264 př. n. l. založili kolonii Castrum Novum. Nad přístavem dnešního města stojí hrad Odescalchi. Jeho nejstarším jádrem je věž z 12. století, kterou papež Pius V. roku 1567 začlenil do pobřežní obrany proti pirátským nájezdům. Na konci 16. století získala pevnost mohutné hradby. Zlom přišel roku 1887, kdy panství koupil kníže Baldassarre Odescalchi. Rozhodl se proměnit malou rybářskou osadu v elegantní letovisko, jehož mírné klima a zahrady lákaly římskou elitu. Santa Marinella si dodnes uchovává spojení archeologické krajiny, středověké pevnosti a života u Tyrhénského moře."
  },
  "de": {
    "locale": "de_IT",
    "title": "Santa Marinella – Castello Odescalchi und die Küste des antiken Etruriens | Europe Explorer",
    "description": "Entdecken Sie Santa Marinella in Latium: das Castello Odescalchi am Hafen, das römische Castrum Novum und etruskisches Küstenerbe.",
    "kicker": "Küstenstadt mit einer Festung über dem tyrrhenischen Hafen",
    "lead": "Santa Marinella bietet mehr als Strände. Über dem kleinen Hafen erhebt sich das Castello Odescalchi, während die Küste Spuren etruskischer Häfen und römischer Siedlungen bewahrt.",
    "support": "Die Karte öffnet beim Castello Odescalchi, der Altstadt und dem Hafen von Santa Marinella.",
    "cta": "Santa Marinella auf der Karte entdecken",
    "storyTitle": "Von etruskischen Häfen zum eleganten Badeort",
    "factLabel": "Schon gewusst?",
    "fact": "Die römische Kolonie Castrum Novum wurde an dieser Küste 264 v. Chr. gegründet.",
    "imageAlt": "Castello Odescalchi über dem Hafen von Santa Marinella",
    "photoLabel": "Foto",
    "back": "Zurück nach Italien",
    "story": "Santa Marinella verbindet Badeort-Flair mit einer Geschichte von den Etruskern bis zur Moderne. An dieser Küste lag der etruskische Hafen Pyrgi, das heutige Santa Severa; die Römer gründeten hier 264 v. Chr. die Kolonie Castrum Novum. Über dem Hafen erhebt sich das Castello Odescalchi. Sein ältester Kern ist ein Turm aus dem 12. Jahrhundert, den Papst Pius V. 1567 in die Küstenverteidigung gegen Piraten einordnen ließ. Gegen Ende des 16. Jahrhunderts erhielt die Anlage mächtige Mauern. Eine neue Epoche begann 1887, als Fürst Baldassarre Odescalchi das Anwesen erwarb. Er machte aus dem Fischerdorf einen eleganten Badeort, dessen Klima und Gärten die römische Gesellschaft anzogen. Bis heute vereint Santa Marinella archäologische Landschaft, mittelalterliche Festung und mediterranes Küstenleben."
  },
  "en": {
    "locale": "en_IT",
    "title": "Santa Marinella – Odescalchi Castle and the coast of ancient Etruria | Europe Explorer",
    "description": "Discover Santa Marinella in Lazio: Odescalchi Castle above the harbour, Roman Castrum Novum and the Etruscan heritage of the coast.",
    "kicker": "A seaside town with a fortress above the Tyrrhenian harbour",
    "lead": "Santa Marinella is more than a beach destination. Odescalchi Castle rises above its small harbour, while the surrounding coast preserves traces of Etruscan ports and Roman settlements.",
    "support": "The map opens by Odescalchi Castle, the historic centre and Santa Marinella harbour.",
    "cta": "Explore Santa Marinella on the map",
    "storyTitle": "From Etruscan harbours to an elegant seaside resort",
    "factLabel": "Did you know?",
    "fact": "The Roman colony of Castrum Novum was founded on this coast in 264 BC.",
    "imageAlt": "Odescalchi Castle overlooking the harbour at Santa Marinella",
    "photoLabel": "Photo",
    "back": "Back to Italy",
    "story": "Santa Marinella pairs the ease of a seaside town with a history stretching from the Etruscans to modern times. The Etruscan harbour of Pyrgi stood at what is now Santa Severa; the Romans founded Castrum Novum here in 264 BC. Above the harbour rises Castello Odescalchi. Its oldest core is a 12th-century tower, incorporated by Pope Pius V in 1567 into coastal defences against pirate raids. By the late 16th century, strong walls had turned the site into a castle. A new chapter began in 1887, when Prince Baldassarre Odescalchi bought the estate. He transformed the fishing settlement into an elegant seaside resort, drawing Roman society with its mild climate and gardens. Santa Marinella still brings together archaeological heritage, a medieval fortress and the rhythm of the Tyrrhenian shore."
  },
  "es": {
    "locale": "es_IT",
    "title": "Santa Marinella – el castillo Odescalchi y la costa de la antigua Etruria | Europe Explorer",
    "description": "Descubre Santa Marinella, en el Lacio: el castillo Odescalchi sobre el puerto, la romana Castrum Novum y el legado etrusco de la costa.",
    "kicker": "Una ciudad costera con una fortaleza sobre el puerto tirreno",
    "lead": "Santa Marinella ofrece mucho más que playas. El castillo Odescalchi domina el pequeño puerto y la costa conserva huellas de antiguos puertos etruscos y asentamientos romanos.",
    "support": "El mapa se abre junto al castillo Odescalchi, el centro histórico y el puerto de Santa Marinella.",
    "cta": "Explorar Santa Marinella en el mapa",
    "storyTitle": "De los puertos etruscos a un elegante destino costero",
    "factLabel": "¿Sabías que…?",
    "fact": "La colonia romana de Castrum Novum se fundó en esta costa en el año 264 a. C.",
    "imageAlt": "El castillo Odescalchi sobre el puerto de Santa Marinella",
    "photoLabel": "Fotografía",
    "back": "Volver a Italia",
    "story": "Santa Marinella combina el ambiente costero con una historia que va de los etruscos a la época moderna. En esta costa se encontraba el puerto etrusco de Pyrgi, en la actual Santa Severa; los romanos fundaron Castrum Novum en el 264 a. C. Sobre el puerto se alza el Castello Odescalchi. Su parte más antigua es una torre del siglo XII, incorporada por el papa Pío V en 1567 a la defensa costera contra los piratas. A finales del siglo XVI, las murallas dieron al recinto su aspecto de castillo. Una nueva etapa comenzó en 1887, cuando el príncipe Baldassarre Odescalchi compró la finca. Transformó el pequeño pueblo de pescadores en un elegante destino de veraneo, apreciado por los romanos por su clima suave y sus jardines. Santa Marinella conserva así la unión entre arqueología, fortaleza medieval y vida junto al Tirreno."
  },
  "fr": {
    "locale": "fr_IT",
    "title": "Santa Marinella – le château Odescalchi et la côte de l’Étrurie antique | Europe Explorer",
    "description": "Découvrez Santa Marinella dans le Latium : le château Odescalchi au-dessus du port, Castrum Novum et l’héritage étrusque du littoral.",
    "kicker": "Une ville côtière dominée par une forteresse sur le port tyrrhénien",
    "lead": "Santa Marinella ne se résume pas à ses plages. Le château Odescalchi domine le petit port et le littoral conserve les traces d’anciens ports étrusques et de sites romains.",
    "support": "La carte s’ouvre près du château Odescalchi, du centre historique et du port de Santa Marinella.",
    "cta": "Explorer Santa Marinella sur la carte",
    "storyTitle": "Des ports étrusques à une élégante station balnéaire",
    "factLabel": "Le saviez-vous ?",
    "fact": "La colonie romaine de Castrum Novum fut fondée sur cette côte en 264 av. J.-C.",
    "imageAlt": "Le château Odescalchi dominant le port de Santa Marinella",
    "photoLabel": "Photo",
    "back": "Retour en Italie",
    "story": "Santa Marinella associe l’atmosphère balnéaire à une histoire qui va des Étrusques à l’époque moderne. Sur cette côte se trouvait le port étrusque de Pyrgi, dans l’actuelle Santa Severa ; les Romains fondèrent Castrum Novum en 264 av. J.-C. Au-dessus du port se dresse le château Odescalchi. Son noyau ancien est une tour du XIIe siècle, intégrée en 1567 par le pape Pie V à la défense côtière contre les pirates. À la fin du XVIe siècle, de puissantes murailles lui donnèrent son allure de château. Une nouvelle époque commença en 1887, lorsque le prince Baldassarre Odescalchi acheta le domaine. Il transforma le village de pêcheurs en station balnéaire élégante, prisée des Romains pour son climat doux et ses jardins. Santa Marinella réunit patrimoine archéologique, forteresse médiévale et douceur du littoral tyrrhénien."
  },
  "it": {
    "locale": "it_IT",
    "title": "Santa Marinella – il Castello Odescalchi e la costa dell’antica Etruria | Europe Explorer",
    "description": "Scopri Santa Marinella nel Lazio: il Castello Odescalchi sul porto, la romana Castrum Novum e il patrimonio etrusco della costa.",
    "kicker": "Una città sul mare con una fortezza affacciata sul porto tirrenico",
    "lead": "Santa Marinella offre molto più delle sue spiagge. Il Castello Odescalchi domina il piccolo porto e la costa conserva tracce di antichi scali etruschi e insediamenti romani.",
    "support": "La mappa si apre vicino al Castello Odescalchi, al centro storico e al porto di Santa Marinella.",
    "cta": "Esplora Santa Marinella sulla mappa",
    "storyTitle": "Dai porti etruschi a un’elegante località balneare",
    "factLabel": "Lo sapevi?",
    "fact": "La colonia romana di Castrum Novum fu fondata su questa costa nel 264 a.C.",
    "imageAlt": "Il Castello Odescalchi che domina il porto di Santa Marinella",
    "photoLabel": "Foto",
    "back": "Torna in Italia",
    "story": "Santa Marinella unisce il carattere balneare a una storia che va dagli Etruschi all’età moderna. Su questa costa sorgeva il porto etrusco di Pyrgi, nell’odierna Santa Severa; i Romani fondarono Castrum Novum nel 264 a.C. Sopra il porto si affaccia il Castello Odescalchi. Il nucleo più antico è una torre del XII secolo, inserita da papa Pio V nel 1567 nella difesa costiera contro i pirati. Alla fine del Cinquecento, possenti mura trasformarono il complesso in castello. Una nuova stagione iniziò nel 1887, quando il principe Baldassarre Odescalchi acquistò la tenuta. Trasformò il borgo di pescatori in un’elegante località di villeggiatura, apprezzata dai Romani per il clima mite e i giardini. Santa Marinella conserva così l’incontro tra archeologia, fortezza medievale e vita sul Tirreno."
  },
  "nl": {
    "locale": "nl_IT",
    "title": "Santa Marinella – het Castello Odescalchi en de kust van het oude Etrurië | Europe Explorer",
    "description": "Ontdek Santa Marinella in Lazio: het Castello Odescalchi boven de haven, het Romeinse Castrum Novum en Etruskisch erfgoed aan de kust.",
    "kicker": "Een kustplaats met een vesting boven de Tyrreense haven",
    "lead": "Santa Marinella biedt meer dan stranden. Het Castello Odescalchi torent boven de kleine haven uit en langs de kust zijn sporen van Etruskische havens en Romeinse nederzettingen bewaard gebleven.",
    "support": "De kaart opent bij het Castello Odescalchi, het historische centrum en de haven van Santa Marinella.",
    "cta": "Verken Santa Marinella op de kaart",
    "storyTitle": "Van Etruskische havens tot elegante badplaats",
    "factLabel": "Wist je dat?",
    "fact": "De Romeinse kolonie Castrum Novum werd in 264 v.Chr. aan deze kust gesticht.",
    "imageAlt": "Het Castello Odescalchi boven de haven van Santa Marinella",
    "photoLabel": "Foto",
    "back": "Terug naar Italië",
    "story": "Santa Marinella combineert de sfeer van een badplaats met een geschiedenis van de Etrusken tot de moderne tijd. Aan deze kust lag de Etruskische haven Pyrgi, bij het huidige Santa Severa; de Romeinen stichtten Castrum Novum in 264 v.Chr. Boven de haven staat het Castello Odescalchi. De oudste kern is een toren uit de 12e eeuw, die paus Pius V in 1567 opnam in de kustverdediging tegen piraten. Tegen het einde van de 16e eeuw kreeg het complex met zware muren de vorm van een kasteel. Een nieuw hoofdstuk begon in 1887, toen prins Baldassarre Odescalchi het landgoed kocht. Hij maakte van het vissersdorp een elegante badplaats, waar het milde klimaat en de tuinen de Romeinse elite aantrokken. Zo brengt Santa Marinella archeologie, een middeleeuwse vesting en het leven aan de Tyrreense kust samen."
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
  {'@context':'https://schema.org','@type':'City',name:'Santa Marinella',containedInPlace:{'@type':'Country',name:'Italy'},geo:{'@type':'GeoCoordinates',latitude:Number(CENTER.lat),longitude:Number(CENTER.lon)},description:t.description,image:PHOTO.src,url:canonical},
  {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/italy'},{'@type':'ListItem',position:2,name:'Santa Marinella',item:canonical}]}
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
  '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+escapeHtml(t.title)+'"><meta property="og:description" content="'+escapeHtml(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+escapeHtml(t.imageAlt)+'"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="960">',
  '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+PHOTO.src+'"><meta name="twitter:image:alt" content="'+escapeHtml(t.imageAlt)+'">',
  '<script type="application/ld+json">'+JSON.stringify(jsonLd).replace(/</g,'\\u003c')+'</script>','<style>'+styles+'</style>','</head>','<body><div class="shell">',
  '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">'+languageLinks+'</nav></header>',
  '<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/italy">'+escapeHtml(COUNTRY[lang])+'</a><span aria-hidden="true">›</span><span aria-current="page">Santa Marinella</span></nav>',
  '<div class="hero-grid"><div class="copy"><p class="kicker">'+escapeHtml(t.kicker)+'</p><h1>Santa Marinella</h1><p class="lead">'+escapeHtml(t.lead)+'</p><p class="map-support">'+escapeHtml(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang).replace(/&/g,'&amp;')+'">'+escapeHtml(t.cta)+' <span aria-hidden="true">↗</span></a></div></div>',
  '<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="1280" height="960" alt="'+escapeHtml(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">'+escapeHtml(t.photoLabel)+': '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></section>',
  '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+escapeHtml(t.storyTitle)+'</h2><p>'+escapeHtml(t.story)+'</p><div class="fact"><strong>'+escapeHtml(t.factLabel)+'</strong> '+escapeHtml(t.fact)+'</div></article></section></main>',
  '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/italy">'+escapeHtml(t.back)+' ↗</a></footer>',
  '</div></body></html>'
 ].join('\n')
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
