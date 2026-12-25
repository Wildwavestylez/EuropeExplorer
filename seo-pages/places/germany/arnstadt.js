// Arnstadt city landing page — seven localized variants.
import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'
const SITE='https://europe-explorer.org', SLUG='/places/germany/arnstadt', DESTINATION_ID='de-arnstadt'
const CENTER={lat:'50.8342',lon:'10.9460',zoom:'17'}, SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Arnstadt_Bachkirche_476.jpg?width=1280',filePage:'https://commons.wikimedia.org/wiki/File:Arnstadt_Bachkirche_476.jpg',author:'GFreihalter',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
const REGION_PATH='/places/germany/thueringen', COUNTRY_PATH='/places/germany'
const LANGS={
  "cs": {
    "locale": "cs_CZ",
    "title": "Arnstadt – Bachovo město s renesanční radnicí a středověkými kostely | Europe Explorer",
    "description": "Poznejte Arnstadt v Durynsku, nejstarší město regionu, Bachův první varhanní působiště, Liebfrauenkirche a historické tržiště.",
    "kicker": "Arnstadt – více než 1 300 let historie a hudební stopa mladého Bacha",
    "lead": "V durynském Arnstadtu se mezi renesančními domy a starými kostely potkává dlouhá městská historie s příběhem osmnáctiletého Johanna Sebastiana Bacha.",
    "support": "Prozkoumejte tržiště, Bachkirche, Liebfrauenkirche i okolí na mapě Europe Exploreru.",
    "cta": "Objevit Arnstadt na mapě",
    "storyTitle": "Město, kde začala Bachova profesní cesta",
    "story": "Arnstadt je poprvé písemně doložen roku 704 a patří k nejstarším sídlům Durynska. Městská práva získal roku 1266 a po staletí prosperoval z řemesel, obchodu i zpracování barvířského waidu. Velký požár roku 1581 zničil značnou část centra; renesanční radnice a měšťanské domy na tržišti připomínají následnou obnovu. Nejznámější kapitola města je však hudební. Roku 1703 přijel osmnáctiletý Johann Sebastian Bach zkontrolovat novou varhanní instalaci v dnešní Bachkirche a záhy zde získal své první varhanické místo. Zůstal do roku 1707. V Arnstadtu působilo několik generací jeho rodiny a Bachovy stopy vedou také do domu v Kohlgasse. Nad městem se tyčí věže románsko-gotické Liebfrauenkirche, zatímco Schlossmuseum uchovává barokní miniatury „Mon plaisir“. Arnstadt nabízí kompaktní historické centrum, v němž se hudební dědictví přirozeně prolíná s architekturou a každodenním životem.",
    "factLabel": "Věděli jste?",
    "fact": "Bachovi bylo pouhých 18 let, když v roce 1703 nastoupil v Arnstadtu na své první varhanické místo.",
    "imageAlt": "Bachkirche a historické centrum Arnstadtu",
    "country": "Německo",
    "region": "Durynsko",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Další destinace v okolí a napříč Evropou.",
    "back": "Zpět do Durynska",
    "tag": "MAPA OBJEVŮ"
  },
  "de": {
    "locale": "de_DE",
    "title": "Arnstadt – Bachstadt mit Renaissance-Rathaus und mittelalterlichen Kirchen | Europe Explorer",
    "description": "Entdecken Sie Arnstadt in Thüringen: eine der ältesten Städte der Region, Bachs erste Organistenstelle, die Liebfrauenkirche und den historischen Markt.",
    "kicker": "Arnstadt – über 1.300 Jahre Geschichte und die frühen Spuren Johann Sebastian Bachs",
    "lead": "In Arnstadt treffen zwischen Renaissancehäusern und alten Kirchen eine lange Stadtgeschichte und die musikalischen Anfänge des achtzehnjährigen Johann Sebastian Bach aufeinander.",
    "support": "Entdecken Sie Markt, Bachkirche, Liebfrauenkirche und Umgebung auf der Europe-Explorer-Karte.",
    "cta": "Arnstadt auf der Karte entdecken",
    "storyTitle": "Wo Bachs beruflicher Weg begann",
    "story": "Arnstadt wurde 704 erstmals urkundlich erwähnt und zählt zu den ältesten Orten Thüringens. 1266 erhielt es Stadtrecht und lebte über Jahrhunderte von Handwerk, Handel und dem Anbau des Färberwaids. Der große Stadtbrand von 1581 zerstörte weite Teile des Zentrums; das Renaissance-Rathaus und die Bürgerhäuser am Markt erinnern an den Wiederaufbau. Die bekannteste Geschichte der Stadt ist jedoch musikalisch: 1703 kam der erst 18-jährige Johann Sebastian Bach, um die neue Orgel der heutigen Bachkirche abzunehmen, und erhielt bald darauf seine erste Organistenstelle. Bis 1707 blieb er in Arnstadt. Mehrere Generationen der Musikerfamilie Bach lebten hier; ihre Spuren führen auch zum Haus in der Kohlgasse. Die Türme der romanisch-gotischen Liebfrauenkirche prägen die Silhouette, während das Schlossmuseum die barocke Miniaturwelt „Mon plaisir“ bewahrt. Arnstadt besitzt ein überschaubares historisches Zentrum, in dem musikalisches Erbe, Architektur und Alltag eng miteinander verbunden sind.",
    "factLabel": "Schon gewusst?",
    "fact": "Johann Sebastian Bach war erst 18 Jahre alt, als er 1703 in Arnstadt seine erste Organistenstelle antrat.",
    "imageAlt": "Bachkirche und historische Altstadt von Arnstadt",
    "country": "Deutschland",
    "region": "Thüringen",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Weitere Ziele in der Umgebung und in ganz Europa.",
    "back": "Zurück nach Thüringen",
    "tag": "ENTDECKUNGSKARTE"
  },
  "en": {
    "locale": "en_US",
    "title": "Arnstadt – Bach’s town of Renaissance streets and historic churches | Europe Explorer",
    "description": "Explore Arnstadt in Thuringia, one of the region’s oldest towns, Bach’s first organist post, the Liebfrauenkirche and its historic market square.",
    "kicker": "Arnstadt – 1,300 years of history and the young Bach’s musical beginnings",
    "lead": "In Arnstadt, Thuringia, Renaissance houses and ancient churches frame the long story of a town where an eighteen-year-old Johann Sebastian Bach began his professional career.",
    "support": "Explore the market square, Bach Church, Liebfrauenkirche and nearby places on the Europe Explorer map.",
    "cta": "Explore Arnstadt on the map",
    "storyTitle": "The town where Bach’s career took its first steps",
    "story": "Arnstadt was first recorded in 704 and is among Thuringia’s oldest settlements. It received town rights in 1266 and prospered for centuries through crafts, trade and the cultivation of woad, a plant used for blue dye. A major fire in 1581 destroyed much of the centre; the Renaissance town hall and merchant houses around the market reflect the rebuilding that followed. The town’s best-known story is musical. In 1703, eighteen-year-old Johann Sebastian Bach came to inspect the new organ in what is now Bach Church and soon secured his first post as an organist. He remained in Arnstadt until 1707. Several generations of the Bach family lived here, and their traces include the historic house on Kohlgasse. The towers of the Romanesque-Gothic Liebfrauenkirche shape the skyline, while the Palace Museum preserves the remarkable Baroque miniature world „Mon plaisir“. Arnstadt’s compact historic centre brings musical heritage, architecture and everyday town life together.",
    "factLabel": "Did you know?",
    "fact": "Bach was just 18 when he took up his first organist position in Arnstadt in 1703.",
    "imageAlt": "Bach Church and historic centre of Arnstadt",
    "country": "Germany",
    "region": "Thuringia",
    "relatedHeading": "Keep discovering Europe",
    "relatedIntro": "Nearby places and other destinations across Europe.",
    "back": "Back to Thuringia",
    "tag": "DISCOVERY MAP"
  },
  "es": {
    "locale": "es_ES",
    "title": "Arnstadt – la ciudad de Bach entre calles renacentistas e iglesias históricas | Europe Explorer",
    "description": "Descubre Arnstadt, en Turingia: una de las ciudades más antiguas de la región, el primer puesto de Bach como organista y su casco histórico.",
    "kicker": "Arnstadt – más de 1.300 años de historia y los comienzos musicales de Bach",
    "lead": "En Arnstadt, Turingia, las casas renacentistas y las antiguas iglesias acompañan la historia de una ciudad donde Johann Sebastian Bach, con solo dieciocho años, inició su carrera.",
    "support": "Explora la plaza del mercado, la iglesia de Bach, la Liebfrauenkirche y los alrededores en el mapa de Europe Explorer.",
    "cta": "Explorar Arnstadt en el mapa",
    "storyTitle": "La ciudad donde comenzó la carrera de Bach",
    "story": "Arnstadt aparece documentada por primera vez en 704 y figura entre los asentamientos más antiguos de Turingia. Recibió derechos de ciudad en 1266 y prosperó durante siglos gracias a la artesanía, el comercio y el cultivo de glasto para teñir de azul. Un gran incendio en 1581 destruyó buena parte del centro; el ayuntamiento renacentista y las casas de comerciantes del mercado recuerdan la reconstrucción. Sin embargo, la historia más célebre de Arnstadt es musical. En 1703, Johann Sebastian Bach, de apenas dieciocho años, llegó para revisar el nuevo órgano de la actual iglesia de Bach y poco después obtuvo su primer puesto como organista. Permaneció aquí hasta 1707. Varias generaciones de la familia Bach vivieron en la ciudad, y sus huellas incluyen la casa histórica de Kohlgasse. Las torres de la Liebfrauenkirche, de transición románico-gótica, dominan el perfil urbano, mientras el museo del palacio conserva la singular miniatura barroca „Mon plaisir“. El compacto casco histórico reúne música, arquitectura y vida cotidiana.",
    "factLabel": "¿Sabías que…?",
    "fact": "Bach tenía solo 18 años cuando asumió su primer puesto como organista en Arnstadt en 1703.",
    "imageAlt": "Iglesia de Bach y centro histórico de Arnstadt",
    "country": "Alemania",
    "region": "Turingia",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Otros destinos cercanos y lugares de toda Europa.",
    "back": "Volver a Turingia",
    "tag": "MAPA DE DESCUBRIMIENTOS"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Arnstadt – la ville de Bach, entre rues Renaissance et églises anciennes | Europe Explorer",
    "description": "Découvrez Arnstadt en Thuringe : l’une des plus anciennes villes de la région, le premier poste d’organiste de Bach et son centre historique.",
    "kicker": "Arnstadt – plus de 1 300 ans d’histoire et les débuts musicaux de Bach",
    "lead": "À Arnstadt, en Thuringe, maisons Renaissance et vieilles églises racontent l’histoire d’une ville où Johann Sebastian Bach, âgé de dix-huit ans, commença sa carrière.",
    "support": "Explorez la place du marché, l’église Bach, la Liebfrauenkirche et les environs sur la carte Europe Explorer.",
    "cta": "Explorer Arnstadt sur la carte",
    "storyTitle": "La ville où la carrière de Bach prit son essor",
    "story": "Arnstadt est mentionnée pour la première fois en 704 et compte parmi les plus anciennes localités de Thuringe. Elle obtint le droit de cité en 1266 et prospéra pendant des siècles grâce à l’artisanat, au commerce et à la culture du pastel, plante utilisée pour produire le bleu. Un grand incendie en 1581 détruisit une partie du centre ; l’hôtel de ville Renaissance et les maisons de marchands autour du marché témoignent de la reconstruction. L’histoire la plus célèbre d’Arnstadt est toutefois musicale. En 1703, Johann Sebastian Bach, âgé de seulement dix-huit ans, vint examiner le nouvel orgue de l’actuelle église Bach et obtint peu après son premier poste d’organiste. Il resta dans la ville jusqu’en 1707. Plusieurs générations de la famille Bach y vécurent ; leur mémoire demeure notamment dans la maison historique de Kohlgasse. Les tours de la Liebfrauenkirche, d’architecture romane et gothique, dominent le paysage urbain, tandis que le musée du château conserve le remarquable univers miniature baroque « Mon plaisir ». Le centre historique compact mêle héritage musical, architecture et vie quotidienne.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Bach n’avait que 18 ans lorsqu’il occupa son premier poste d’organiste à Arnstadt en 1703.",
    "imageAlt": "Église Bach et centre historique d’Arnstadt",
    "country": "Allemagne",
    "region": "Thuringe",
    "relatedHeading": "Poursuivez votre découverte de l’Europe",
    "relatedIntro": "D’autres destinations proches et à travers l’Europe.",
    "back": "Retour en Thuringe",
    "tag": "CARTE DES DÉCOUVERTES"
  },
  "it": {
    "locale": "it_IT",
    "title": "Arnstadt – la città di Bach tra strade rinascimentali e chiese storiche | Europe Explorer",
    "description": "Scopri Arnstadt in Turingia: una delle città più antiche della regione, il primo incarico d’organista di Bach e il centro storico.",
    "kicker": "Arnstadt – oltre 1.300 anni di storia e gli inizi musicali di Bach",
    "lead": "Ad Arnstadt, in Turingia, case rinascimentali e antiche chiese raccontano una città in cui Johann Sebastian Bach, appena diciottenne, iniziò la sua carriera.",
    "support": "Esplora la piazza del mercato, la chiesa di Bach, la Liebfrauenkirche e i dintorni sulla mappa Europe Explorer.",
    "cta": "Scopri Arnstadt sulla mappa",
    "storyTitle": "La città in cui iniziò il percorso professionale di Bach",
    "story": "Arnstadt è citata per la prima volta nel 704 ed è uno degli insediamenti più antichi della Turingia. Ottenne i diritti cittadini nel 1266 e per secoli prosperò grazie ad artigianato, commercio e coltivazione del guado, pianta usata per tingere di blu. Un grande incendio nel 1581 distrusse gran parte del centro; il municipio rinascimentale e le case dei mercanti intorno al mercato ricordano la ricostruzione. La storia più celebre della città è però musicale. Nel 1703 Johann Sebastian Bach, appena diciottenne, arrivò per collaudare il nuovo organo dell’attuale Bachkirche e poco dopo ottenne il suo primo incarico da organista. Rimase ad Arnstadt fino al 1707. Qui vissero diverse generazioni della famiglia Bach e le loro tracce includono la casa storica in Kohlgasse. Le torri della Liebfrauenkirche, tra romanico e gotico, caratterizzano il profilo cittadino, mentre il museo del castello conserva il singolare mondo in miniatura barocco „Mon plaisir“. Il centro storico raccolto unisce eredità musicale, architettura e vita quotidiana.",
    "factLabel": "Lo sapevate?",
    "fact": "Bach aveva appena 18 anni quando nel 1703 assunse ad Arnstadt il suo primo incarico da organista.",
    "imageAlt": "Bachkirche e centro storico di Arnstadt",
    "country": "Germania",
    "region": "Turingia",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Altre destinazioni vicine e luoghi in tutta Europa.",
    "back": "Torna in Turingia",
    "tag": "MAPPA DELLE SCOPERTE"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Arnstadt – Bachstad met renaissancehuizen en historische kerken | Europe Explorer",
    "description": "Ontdek Arnstadt in Thüringen: een van de oudste plaatsen in de regio, Bachs eerste baan als organist en het historische centrum.",
    "kicker": "Arnstadt – meer dan 1.300 jaar geschiedenis en de muzikale start van Bach",
    "lead": "In Arnstadt, Thüringen, vormen renaissancehuizen en oude kerken het decor voor de geschiedenis van een stad waar de achttienjarige Johann Sebastian Bach zijn loopbaan begon.",
    "support": "Verken het marktplein, de Bachkerk, de Liebfrauenkirche en de omgeving op de Europe Explorer-kaart.",
    "cta": "Arnstadt op de kaart ontdekken",
    "storyTitle": "De stad waar Bachs carrière begon",
    "story": "Arnstadt werd voor het eerst schriftelijk vermeld in 704 en behoort tot de oudste nederzettingen van Thüringen. In 1266 kreeg het stadsrechten en eeuwenlang bloeide het dankzij ambachten, handel en de teelt van wede voor blauwe verf. Een grote stadsbrand in 1581 verwoestte een groot deel van het centrum; het renaissance-stadhuis en de koopmanshuizen rond de markt herinneren aan de wederopbouw. Het bekendste verhaal van Arnstadt is echter muzikaal. In 1703 kwam de pas achttienjarige Johann Sebastian Bach de nieuwe orgelinstallatie in de huidige Bachkerk keuren en kreeg hij kort daarna zijn eerste baan als organist. Hij bleef tot 1707 in Arnstadt. Verschillende generaties van de familie Bach woonden hier; hun sporen zijn onder meer te vinden in het historische huis aan de Kohlgasse. De torens van de romaans-gotische Liebfrauenkirche bepalen de skyline, terwijl het Schlossmuseum de bijzondere barokke miniatuurwereld „Mon plaisir“ bewaart. Het compacte historische centrum brengt muziekerfgoed, architectuur en dagelijks stadsleven samen.",
    "factLabel": "Wist u dat?",
    "fact": "Bach was pas 18 jaar toen hij in 1703 in Arnstadt zijn eerste baan als organist kreeg.",
    "imageAlt": "Bachkerk en historisch centrum van Arnstadt",
    "country": "Duitsland",
    "region": "Thüringen",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "Andere bestemmingen in de buurt en door heel Europa.",
    "back": "Terug naar Thüringen",
    "tag": "ONTDEKKINGSKAART"
  }
}
function escapeHtml(value){return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function mapUrl(lang){return '/'+lang+'/map?lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
export async function onRequest({request,params,env}) {
 const url=new URL(request.url), lang=SUPPORTED.includes(url.pathname.split('/')[1])?url.pathname.split('/')[1]:'en', t=LANGS[lang]
 const canonical=SITE+'/'+lang+SLUG, alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('')
 const registry=destinationRegistry.destinations||[], dest=registry.find(d=>d.id===DESTINATION_ID)
 const rel=await getDestinationRelations(DESTINATION_ID), items=rel?.[lang]||rel?.en||[]
 const relatedCards=items.slice(0,8).map(x=>'<a class="related-card" href="/'+lang+x.route+'"><strong>'+escapeHtml(x.name)+'</strong><span>'+escapeHtml(x.distance||'')+'</span></a>').join('')
 const breadcrumb='<a href="/">Europe Explorer</a> · <a href="/'+lang+COUNTRY_PATH+'">'+escapeHtml(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+escapeHtml(t.region)+'</a> · Arnstadt'
 const html='<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+escapeHtml(t.title)+'</title><meta name="description" content="'+escapeHtml(t.description)+'"><link rel="canonical" href="'+canonical+'">'+alternates+'<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+escapeHtml(t.title)+'"><meta property="og:description" content="'+escapeHtml(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+escapeHtml(t.imageAlt)+'"><script type="application/ld+json">'+JSON.stringify({ '@context':'https://schema.org','@type':'TouristDestination','name':'Arnstadt','containedInPlace':{'@type':'AdministrativeArea','name':'Thuringia, Germany'},'url':canonical,'description':t.description,'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon}}).replace(/</g,'\\u003c')+'</script><style>body{margin:0;background:#101c2b;color:#e9edf0;font:16px Arial,sans-serif}.shell{max-width:1400px;margin:auto}.top{padding:20px 5%;border-bottom:1px solid #293b4c;display:flex;justify-content:space-between}.top a,.crumb a{color:#e8ad6b}.langs a{color:#9aabb7;padding:5px;text-decoration:none}.hero{padding:45px 6%;background:linear-gradient(120deg,#142334,#20394d);display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:center}.crumb{font-size:12px;color:#b8c5ce}.kicker{color:#e8ad6b;text-transform:uppercase;font-size:12px;letter-spacing:1px}h1{font-size:clamp(36px,5vw,68px);margin:18px 0}.lead{font-size:19px;line-height:1.6}.support{color:#e8ad6b;line-height:1.6}.cta{display:inline-block;background:#f2a65a;color:#172536;padding:16px 22px;margin-top:18px;text-decoration:none;font-weight:bold}.photo{width:100%;height:auto}.credit{font-size:11px;color:#9aabb7}.credit a{color:#e8ad6b}.story,.related{padding:40px 8%;max-width:1000px}.story p{line-height:1.9;color:#b9c6cf}.fact{border-left:3px solid #f2a65a;padding:15px;background:#172b3e}.related-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}.related-card{padding:16px;background:#172b3e;border:1px solid #34495b;color:#e9edf0;text-decoration:none;display:flex;flex-direction:column;gap:8px}.related-card span{color:#e8ad6b;font-size:12px}@media(max-width:750px){.hero{grid-template-columns:1fr;padding:30px 22px}.related-grid{grid-template-columns:repeat(2,1fr)}.top{flex-direction:column;gap:14px}}</style></head><body><div class="shell"><header class="top"><a href="/" style="text-decoration:none;font-weight:bold">✳ EUROPE EXPLORER / DISCOVER</a><nav class="langs" aria-label="Language">'+SUPPORTED.map(l=>'<a href="/'+l+SLUG+'">'+l.toUpperCase()+'</a>').join('')+'</nav></header><main><section class="hero"><div><div class="crumb">'+breadcrumb+'</div><p class="kicker">'+escapeHtml(t.kicker)+'</p><h1>Arnstadt</h1><p class="lead">'+escapeHtml(t.lead)+'</p><p class="support">'+escapeHtml(t.support)+'</p><a class="cta" href="'+mapUrl(lang)+'">'+escapeHtml(t.cta)+' ↗</a></div><figure><img class="photo" src="'+PHOTO.src+'" alt="'+escapeHtml(t.imageAlt)+'" fetchpriority="high"><figcaption class="credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'">'+PHOTO.license+'</a></figcaption></figure></section><section class="story"><h2>'+escapeHtml(t.storyTitle)+'</h2><p>'+escapeHtml(t.story)+'</p><div class="fact"><strong>'+escapeHtml(t.factLabel)+'</strong> '+escapeHtml(t.fact)+'</div></section><section class="related"><p class="kicker">'+escapeHtml(t.tag)+'</p><h2>'+escapeHtml(t.relatedHeading)+'</h2><p>'+escapeHtml(t.relatedIntro)+'</p><div class="related-grid">'+relatedCards+'</div><a href="/'+lang+REGION_PATH+'">'+escapeHtml(t.back)+' ↗</a></section></main><footer class="story">EUROPE EXPLORER · <a href="/">Home</a></footer></div></body></html>'
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
