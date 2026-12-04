import { destinationDiscoveryHtml } from '../../../../_lib/destination-discovery.js'
const SITE='https://europe-explorer.org',SLUG='/places/czechia/litomysl',CENTER={lat:'49.87361',lon:'16.31444',zoom:'16'},SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Litomy%C5%A1l%2C_z%C3%A1mek_Litomy%C5%A1l%2C_unik%C3%A1tn%C3%AD_sgrafita_na_fas%C3%A1d%C4%9B.jpg/1024px-Litomy%C5%A1l%2C_z%C3%A1mek_Litomy%C5%A1l%2C_unik%C3%A1tn%C3%AD_sgrafita_na_fas%C3%A1d%C4%9B.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Litomy%C5%A1l,_z%C3%A1mek_Litomy%C5%A1l,_unik%C3%A1tn%C3%AD_sgrafita_na_fas%C3%A1d%C4%9B.jpg',author:'Kristýna Kysilková / Wikimedia Commons',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
const COUNTRY={cs:'Česká republika',de:'Tschechien',en:'Czechia',es:'Chequia',fr:'Tchéquie',it:'Cechia',nl:'Tsjechië'},LANGS={
  "cs": {
    "locale": "cs_CZ",
    "title": "Litomyšl – renesanční zámek UNESCO a město Bedřicha Smetany | Europe Explorer",
    "description": "Objevte Litomyšl: renesanční zámek UNESCO se sgrafity, rodný dům Bedřicha Smetany, Smetanovo náměstí i jedinečné Portmoneum.",
    "kicker": "Renesanční příběh, který pokračuje hudbou a uměním",
    "lead": "Litomyšl je město, kde se renesanční elegance nezastavila v minulosti. Zámecké sgrafito, hudební odkaz Bedřicha Smetany, Váchalovo výtvarné universum i současná architektura vytvářejí překvapivě živý celek.",
    "support": "Další zajímavosti z Litomyšle a okolí postupně doplňujeme na mapu Europe Exploreru.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Zámek, hudba a město s nečekanou fantazií",
    "story": "Litomyšl vyrostla na důležité cestě mezi Čechami a Moravou, ale její dnešní podobu nejvýrazněji utvářela renesance. Vratislav II. z Pernštejna nechal v letech 1568–1581 vystavět zámek s arkádovým nádvořím a fasádami pokrytými tisíci sgrafitových motivů. Roku 1999 se areál dostal na seznam UNESCO; výjimečně si uchoval také zámecké divadlo z let 1796–1797 včetně původní jevištní techniky a dekorací. V pivovaru pod zámkem se roku 1824 narodil Bedřich Smetana, jehož jméno dnes nese téměř půlkilometrové náměstí i slavný hudební festival. Jen o několik ulic dál nabízí Portmoneum svět Josefa Váchala: místnosti, které na počátku 20. let 20. století proměnil v osobité výtvarné dílo. Litomyšl tak spojuje památku světového významu s kulturou, která tu stále vzniká.",
    "factLabel": "Věděli jste?",
    "fact": "Zámecké divadlo si zachovalo původní malovanou výzdobu, jevištní dekorace i technické zařízení z konce 18. století.",
    "imageAlt": "Renesanční zámek Litomyšl se sgrafitovou výzdobou fasád",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Litomyšl – Renaissance-Schloss, UNESCO-Erbe und Heimat Smetanas | Europe Explorer",
    "description": "Entdecken Sie Litomyšl mit dem Renaissance-Schloss der UNESCO, Smetanas Geburtshaus, dem langen Marktplatz und dem Portmoneum.",
    "kicker": "Renaissance, Musik und Kunst – eine Stadt voller Leben",
    "lead": "Litomyšl bewahrt die Eleganz der Renaissance und verbindet sie mit einer lebendigen Kulturszene. Schloss-Sgraffiti, die Erinnerung an Bedřich Smetana, Josef Váchals Kunst und moderne Architektur machen die Stadt unverwechselbar.",
    "support": "Weitere Sehenswürdigkeiten in Litomyšl und Umgebung ergänzen wir nach und nach auf der Europe-Explorer-Karte.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Ein Schloss, Musik und eine Stadt voller Kunst",
    "story": "Litomyšl lag an einer wichtigen Verbindung zwischen Böhmen und Mähren; die Renaissance prägt sein Gesicht. Vratislav II. von Pernstein ließ zwischen 1568 und 1581 ein Schloss mit Arkadenhof und Tausenden Sgraffito-Motiven errichten. Seit 1999 gehört die Anlage zum UNESCO-Welterbe. Bemerkenswert ist das Schlosstheater von 1796–1797, dessen ursprüngliche Bühnentechnik und Dekorationen erhalten blieben. Im Schlossbrauhaus kam 1824 Bedřich Smetana zur Welt. Sein Name prägt heute den fast einen halben Kilometer langen Marktplatz und das Musikfestival. Nur wenige Straßen weiter zeigt das Portmoneum eine andere Kunstwelt: Josef Váchal verwandelte die Räume des Hauses in den 1920er-Jahren in ein außergewöhnliches Gesamtkunstwerk. Litomyšl verbindet so Welterbe mit einer bis heute lebendigen Kultur.",
    "factLabel": "Schon gewusst?",
    "fact": "Das Schlosstheater bewahrt seine originale gemalte Ausstattung, die Bühnenbilder und die Bühnentechnik aus dem späten 18. Jahrhundert.",
    "imageAlt": "Das Renaissance-Schloss Litomyšl mit verzierten Sgraffito-Fassaden",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Litomyšl – a UNESCO Renaissance château and the birthplace of Smetana | Europe Explorer",
    "description": "Discover Litomyšl: its UNESCO-listed Renaissance château, Bedřich Smetana’s birthplace, historic square and the remarkable Portmoneum.",
    "kicker": "Renaissance heritage with a living soundtrack of music and art",
    "lead": "Litomyšl is a town where Renaissance elegance never became a museum piece. Castle sgraffito, the legacy of composer Bedřich Smetana, Josef Váchal’s extraordinary art and contemporary architecture give it a distinctive creative energy.",
    "support": "We are gradually adding more places of interest from Litomyšl and its surroundings to the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "A château, a composer and a town of imagination",
    "story": "Litomyšl grew along an important route between Bohemia and Moravia, but the Renaissance shaped its present character. Between 1568 and 1581, Vratislav of Pernštejn commissioned an arcaded château covered with thousands of sgraffito patterns. The complex joined the UNESCO World Heritage List in 1999. It also preserves a theatre from 1796–97, complete with original stage machinery and painted scenery. Bedřich Smetana was born in the château brewery in 1824; today his name belongs to the town’s nearly half-kilometre-long main square and its celebrated music festival. Nearby, the Portmoneum reveals another artistic universe: Josef Váchal transformed its rooms into a richly imagined work of art in the early 1920s. Litomyšl brings world heritage and a culture still being made into one compelling place.",
    "factLabel": "Did you know?",
    "fact": "The château theatre retains its original painted decoration, stage scenery and machinery from the late eighteenth century.",
    "imageAlt": "The Renaissance château of Litomyšl with richly decorated sgraffito façades",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Litomyšl – castillo renacentista UNESCO y ciudad natal de Smetana | Europe Explorer",
    "description": "Descubre Litomyšl: el castillo renacentista de la UNESCO, la casa natal de Bedřich Smetana, la plaza histórica y el singular Portmoneum.",
    "kicker": "Herencia renacentista, música y arte en una ciudad viva",
    "lead": "Litomyšl conserva la elegancia del Renacimiento y la une a una intensa vida cultural. Los esgrafiados del castillo, la memoria de Bedřich Smetana, el arte de Josef Váchal y la arquitectura contemporánea le dan una personalidad única.",
    "support": "Estamos incorporando progresivamente al mapa de Europe Explorer más lugares de interés de Litomyšl y sus alrededores.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Un castillo, un compositor y una ciudad imaginativa",
    "story": "Litomyšl creció junto a una ruta entre Bohemia y Moravia, aunque el Renacimiento definió buena parte de su aspecto actual. Entre 1568 y 1581, Vratislav de Pernštejn hizo construir un castillo con patio porticado y fachadas cubiertas de motivos esgrafiados. Desde 1999 figura en la lista de la UNESCO. Conserva también un teatro palaciego de 1796–1797, con su maquinaria escénica y decorados originales. Bedřich Smetana nació en 1824 en la cervecería del castillo; hoy su nombre identifica la plaza principal, de casi medio kilómetro, y el célebre festival musical. Cerca de allí, el Portmoneum descubre otro universo: a comienzos de los años veinte, Josef Váchal convirtió sus habitaciones en una obra artística muy personal. Litomyšl reúne patrimonio universal y una cultura que sigue viva.",
    "factLabel": "¿Sabías que…?",
    "fact": "El teatro del castillo conserva su decoración pintada, los decorados escénicos y la maquinaria originales de finales del siglo XVIII.",
    "imageAlt": "El castillo renacentista de Litomyšl con fachadas decoradas con esgrafiados",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Litomyšl – château Renaissance classé à l’UNESCO et ville de Smetana | Europe Explorer",
    "description": "Découvrez Litomyšl : son château Renaissance classé à l’UNESCO, la maison natale de Bedřich Smetana, la place historique et le Portmoneum.",
    "kicker": "Un héritage Renaissance animé par la musique et les arts",
    "lead": "Litomyšl fait vivre l’élégance de la Renaissance au cœur d’une scène culturelle actuelle. Les sgraffites du château, l’héritage de Bedřich Smetana, l’univers de Josef Váchal et l’architecture contemporaine composent une identité singulière.",
    "support": "Nous ajoutons progressivement à la carte Europe Explorer d’autres lieux d’intérêt de Litomyšl et de ses environs.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Un château, un compositeur et une ville inventive",
    "story": "Litomyšl s’est développée entre la Bohême et la Moravie, mais la Renaissance a profondément marqué son visage. Entre 1568 et 1581, Vratislav de Pernštejn fit édifier un château à arcades dont les façades se couvrent de motifs en sgraffite. L’ensemble est inscrit au patrimoine mondial de l’UNESCO depuis 1999. Il conserve aussi un théâtre de 1796–1797, avec ses décors peints et sa machinerie d’origine. Bedřich Smetana naquit en 1824 dans la brasserie du château ; son nom est associé à la grande place, longue de près d’un demi-kilomètre, et au célèbre festival musical. À quelques rues, le Portmoneum révèle un autre univers : au début des années 1920, Josef Váchal transforma ses pièces en une œuvre d’art totale. Litomyšl unit ainsi un patrimoine exceptionnel à une culture toujours vivante.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le théâtre du château a conservé ses décors peints, ses éléments de scène et sa machinerie d’origine de la fin du XVIIIe siècle.",
    "imageAlt": "Le château Renaissance de Litomyšl et ses façades ornées de sgraffites",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Litomyšl – castello rinascimentale UNESCO e città natale di Smetana | Europe Explorer",
    "description": "Scopri Litomyšl: il castello rinascimentale UNESCO, la casa natale di Bedřich Smetana, la piazza storica e lo straordinario Portmoneum.",
    "kicker": "Un’eredità rinascimentale animata da musica e arte",
    "lead": "Litomyšl conserva l’eleganza del Rinascimento e la intreccia con una vivace scena culturale. Gli sgraffiti del castello, la memoria di Bedřich Smetana, l’arte di Josef Váchal e l’architettura contemporanea rendono la città inconfondibile.",
    "support": "Stiamo aggiungendo gradualmente alla mappa di Europe Explorer altri luoghi d’interesse di Litomyšl e dei dintorni.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Un castello, un compositore e una città sorprendente",
    "story": "Litomyšl crebbe lungo un’importante via tra Boemia e Moravia, ma fu il Rinascimento a definirne il volto. Tra il 1568 e il 1581 Vratislav di Pernštejn fece costruire un castello con cortile porticato e facciate decorate da motivi a sgraffito. Dal 1999 il complesso è patrimonio mondiale UNESCO. Conserva inoltre un teatro del 1796–1797, con macchinari scenici e fondali dipinti originali. Nel birrificio del castello nacque nel 1824 Bedřich Smetana; oggi il suo nome è legato alla piazza principale, lunga quasi mezzo chilometro, e al celebre festival musicale. Poco distante, il Portmoneum apre un universo diverso: nei primi anni Venti Josef Váchal trasformò le sue stanze in un’opera d’arte personale e sorprendente. Litomyšl unisce così un patrimonio universale a una cultura ancora viva.",
    "factLabel": "Lo sapevi?",
    "fact": "Il teatro del castello conserva le decorazioni dipinte, le scenografie e i macchinari originali della fine del Settecento.",
    "imageAlt": "Il castello rinascimentale di Litomyšl con facciate decorate a sgraffito",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Litomyšl – renaissancekasteel op de UNESCO-lijst en geboortestad van Smetana | Europe Explorer",
    "description": "Ontdek Litomyšl: het renaissancekasteel op de UNESCO-lijst, het geboortehuis van Bedřich Smetana, het historische plein en het bijzondere Portmoneum.",
    "kicker": "Renaissance-erfgoed met een levendig verhaal van muziek en kunst",
    "lead": "Litomyšl laat de renaissance niet achter in het verleden. Kasteel-sgraffito, de muzikale erfenis van Bedřich Smetana, de bijzondere kunst van Josef Váchal en moderne architectuur geven de stad een heel eigen karakter.",
    "support": "We voegen geleidelijk meer bezienswaardigheden uit Litomyšl en omgeving toe aan de Europe Explorer-kaart.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Een kasteel, een componist en een stad vol verbeelding",
    "story": "Litomyšl groeide aan een route tussen Bohemen en Moravië, maar de renaissance bepaalde sterk het huidige stadsbeeld. Tussen 1568 en 1581 liet Vratislav van Pernštejn een kasteel met arcadenhof bouwen, versierd met duizenden sgraffitomotieven. Sinds 1999 staat het complex op de UNESCO-Werelderfgoedlijst. Ook het kasteeltheater uit 1796–1797 bleef bewaard, inclusief de oorspronkelijke toneeltechniek en geschilderde decors. In de brouwerij bij het kasteel werd in 1824 Bedřich Smetana geboren. Zijn naam is nu verbonden aan het bijna een halve kilometer lange hoofdplein en het beroemde muziekfestival. Vlakbij opent het Portmoneum een andere wereld: Josef Váchal veranderde de kamers begin jaren twintig in een persoonlijk kunstwerk. Zo verbindt Litomyšl werelderfgoed met een cultuur die nog altijd leeft.",
    "factLabel": "Wist je dat?",
    "fact": "Het kasteeltheater heeft zijn oorspronkelijke schilderingen, toneeldecors en technische inrichting uit de late achttiende eeuw behouden.",
    "imageAlt": "Het renaissancekasteel van Litomyšl met rijk versierde sgraffitogevels",
    "back": "Terug naar Europe Explorer"
  }
}
function escapeHtml(v=''){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'CZ',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const crumbs=[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/czechia'},{'@type':'ListItem',position:2,name:'Litomyšl',item:canonical}]
 const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Litomyšl',alternateName:['Litomischl'],description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:49.87361,longitude:16.31444},containedInPlace:{'@type':'AdministrativeArea',name:'Pardubický kraj, Czechia'}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:crumbs}]
 const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:48px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:30px 22px 34px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">Litomyšl</span></nav><div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Litomyšl</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1024" height="768" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>${destinationDiscoveryHtml(lang,'cz-litomysl')}</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
