import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'
const SITE='https://europe-explorer.org'
const SLUG='/places/austria/bad-schwanberg'
const DESTINATION_ID='at-bad-schwanberg'
const CENTER={lat:'46.757014',lon:'15.200364',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY_PATH='/places/austria'
const REGION_PATH='/places/austria/steiermark'
const PHOTO={src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/8541_Bad_Schwanberg%2C_Hauptplatz_01_2023-04-29.jpg/960px-8541_Bad_Schwanberg%2C_Hauptplatz_01_2023-04-29.jpg',filePage:'https://commons.wikimedia.org/wiki/File:8541_Bad_Schwanberg,_Hauptplatz_01_2023-04-29.jpg',author:"Hangman'sDeath",license:'CC0 1.0',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/',width:960,height:1214}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
const LANGS={
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Štýrsko",
    "title": "Bad Schwanberg – historické náměstí, klášter a Josefikirche | Europe Explorer",
    "description": "Objevte Bad Schwanberg v západním Štýrsku: chráněné historické centrum, kapucínský klášter, Josefikirche a tradici léčivých rašelinných lázní.",
    "kicker": "Štýrské městečko mezi klášterem a horami Koralpe",
    "lead": "Bad Schwanberg se rozvíjí na terase nad údolím Schwarze Sulm. Jeho hlavní náměstí stoupá ke kapucínskému klášteru a nad městem se na svahu rýsuje kostel svatého Josefa.",
    "support": "Prozkoumejte historické náměstí, klášterní areál i okolní krajinu Koralpe na mapě Europe Exploreru.",
    "cta": "Prozkoumat Bad Schwanberg na mapě",
    "storyTitle": "Náměstí, které se otevírá ke klášteru",
    "factLabel": "Věděli jste?",
    "fact": "Historické jádro Schwanbergu je od roku 1981 chráněno jako památková zóna.",
    "imageAlt": "Hlavní náměstí Bad Schwanbergu s historickými domy a kostelem svatého Josefa na svahu.",
    "story": "Bad Schwanberg leží na úpatí pohoří Koralpe, kde se svahy západního Štýrska sklánějí k údolí řeky Schwarze Sulm. Historické jádro se rozkládá na terase nad dnem údolí. Jeho podobu určuje hlavní náměstí, které se od úzkého vstupu rozšiřuje směrem ke klášteru; nad střechami se zvedá kostel svatého Josefa. Tato charakteristická kompozice je chráněna jako památková zóna od roku 1981. Kapucínský klášter vznikl po požáru roku 1680, když hrabě Falbenhaupt roku 1706 daroval kapucínům ruiny bývalého dvora. Klášterní kostel uchovává hlavní oltářní obraz od Johanna Vituse Hauckha z roku 1709. Na návrší navazuje růžencová cesta k Josefikirche, jejíž stavba začala roku 1685 u staré hradní strážní věže. Nad ní se otevírá pohled na štýrské kopce."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Steiermark",
    "title": "Bad Schwanberg – historischer Hauptplatz, Kloster und Josefikirche | Europe Explorer",
    "description": "Entdecken Sie Bad Schwanberg in der Weststeiermark mit geschütztem Ortskern, Kapuzinerkloster, Josefikirche und Heilmoorbad-Tradition.",
    "kicker": "Ein weststeirischer Markt zwischen Kloster und Koralpe",
    "lead": "Bad Schwanberg liegt auf einer Terrasse über dem Tal der Schwarzen Sulm. Der historische Hauptplatz führt zum Kapuzinerkloster, während die Josefikirche den Hang über dem Ort prägt.",
    "support": "Entdecken Sie den historischen Hauptplatz, das Kloster und die Landschaft der Koralpe auf der Europe-Explorer-Karte.",
    "cta": "Bad Schwanberg auf der Karte entdecken",
    "storyTitle": "Ein Hauptplatz, der zum Kloster hinaufführt",
    "factLabel": "Schon gewusst?",
    "fact": "Der historische Ortskern von Schwanberg steht seit 1981 unter Ortsbildschutz.",
    "imageAlt": "Der Hauptplatz von Bad Schwanberg mit historischen Häusern und der Josefikirche am Hang.",
    "story": "Bad Schwanberg liegt am Fuß der Koralpe, wo die Hänge der Weststeiermark in das Tal der Schwarzen Sulm übergehen. Der historische Ortskern liegt auf einer Terrasse über dem Talboden. Sein Bild prägt der Hauptplatz, der sich von einer engen Einfahrt trichterförmig zum erhöhten Kloster öffnet; darüber zeichnet sich die Josefikirche am Hang ab. Dieses Ortsbild steht seit 1981 unter Schutz. Das Kapuzinerkloster entstand nach dem Brand von 1680. 1706 schenkte Graf Falbenhaupt den Kapuzinern die Ruine eines ehemaligen Herrschaftshofes und sie errichteten mit Hilfe der Bevölkerung das Kloster. Die Kirche bewahrt ein 1709 von Johann Vitus Hauckh geschaffenes Hochaltarbild. Oberhalb führt der Rosenkranzweg zur Josefikirche. Ihr Bau begann 1685 an der Stelle eines alten Burgwachturms."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Styria",
    "title": "Bad Schwanberg – a historic Styrian town beneath the Koralpe | Europe Explorer",
    "description": "Discover Bad Schwanberg in western Styria, with its protected historic square, Capuchin monastery, hilltop Josefikirche and healing-mud spa heritage.",
    "kicker": "A Styrian market town between monastery and mountains",
    "lead": "Bad Schwanberg rises on a terrace above the Schwarze Sulm valley. Its historic square leads towards a former Capuchin monastery, while the Josefikirche stands above the town on the hillside.",
    "support": "Explore the historic square, monastery and surrounding Koralpe landscape on the Europe Explorer map.",
    "cta": "Explore Bad Schwanberg on the map",
    "storyTitle": "A historic square opening towards the monastery",
    "factLabel": "Did you know?",
    "fact": "Schwanberg’s historic townscape has been protected since 1981.",
    "imageAlt": "Bad Schwanberg’s main square, lined with historic buildings and facing the hilltop Josefikirche.",
    "story": "Bad Schwanberg stands at the foot of the Koralpe, where western Styria descends towards the valley of the Schwarze Sulm. Its historic centre occupies a small terrace above the valley floor. The distinctive townscape is shaped by the main square, which widens from a narrow entrance towards the elevated former Capuchin monastery; above it, the Josefikirche crowns the hillside. This ensemble has been protected since 1981. The monastery grew from the ruins of a manor court destroyed by fire in 1680. In 1706, Count Falbenhaupt donated the site to the Capuchins, who built their house with help from local residents. The church preserves a high-altarpiece painted by Johann Vitus Hauckh in 1709. Higher up, the Rosary Way leads to the Josefikirche, built from 1685 around an old castle watchtower."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Estiria",
    "title": "Bad Schwanberg – plaza histórica y herencia monástica en Estiria | Europe Explorer",
    "description": "Descubre Bad Schwanberg, en Estiria occidental: su plaza histórica protegida, el monasterio capuchino, la iglesia de San José y sus baños de barro medicinal.",
    "kicker": "Un mercado estirio entre el monasterio y la montaña",
    "lead": "Bad Schwanberg se asienta en una terraza sobre el valle de Schwarze Sulm. Su plaza histórica conduce al antiguo monasterio capuchino y, más arriba, la iglesia de San José domina la ladera.",
    "support": "Explora la plaza histórica, el monasterio y el paisaje de Koralpe en el mapa de Europe Explorer.",
    "cta": "Explorar Bad Schwanberg en el mapa",
    "storyTitle": "Una plaza histórica que asciende hacia el monasterio",
    "factLabel": "¿Sabías que…?",
    "fact": "El conjunto histórico de Schwanberg está protegido desde 1981.",
    "imageAlt": "La plaza principal de Bad Schwanberg, con edificios históricos y la iglesia de San José en la colina.",
    "story": "Bad Schwanberg se encuentra al pie de la Koralpe, donde las laderas de Estiria occidental descienden hacia el valle del río Schwarze Sulm. Su núcleo histórico ocupa una terraza sobre el valle. La plaza principal se ensancha desde una entrada estrecha al monasterio capuchino, en alto; más arriba, la iglesia de San José corona la ladera. Este conjunto está protegido desde 1981. El monasterio nació de las ruinas de una residencia señorial incendiada en 1680. En 1706, el conde Falbenhaupt donó el terreno a los capuchinos, que levantaron allí el convento con ayuda vecinal. La iglesia conserva un retablo mayor pintado por Johann Vitus Hauckh en 1709. En la colina, el camino del Rosario conduce a la iglesia de San José, iniciada en 1685 alrededor de una antigua torre de vigilancia."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Styrie",
    "title": "Bad Schwanberg – place historique et héritage monastique en Styrie | Europe Explorer",
    "description": "Découvrez Bad Schwanberg, en Styrie occidentale : sa place historique protégée, le couvent des Capucins, l’église Saint-Joseph et ses bains de boue thérapeutiques.",
    "kicker": "Un bourg styrien entre monastère et montagnes",
    "lead": "Bad Schwanberg s’étage sur une terrasse au-dessus de la vallée de la Schwarze Sulm. Sa place historique conduit à l’ancien couvent des Capucins, tandis que l’église Saint-Joseph domine le versant.",
    "support": "Explorez la place historique, le couvent et les paysages de la Koralpe sur la carte Europe Explorer.",
    "cta": "Explorer Bad Schwanberg sur la carte",
    "storyTitle": "Une place historique tournée vers le couvent",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le centre historique de Schwanberg est protégé au titre du patrimoine urbain depuis 1981.",
    "imageAlt": "La place principale de Bad Schwanberg, bordée de maisons historiques, avec l’église Saint-Joseph sur la colline.",
    "story": "Bad Schwanberg se trouve au pied de la Koralpe, là où les pentes de la Styrie occidentale rejoignent la vallée de la Schwarze Sulm. Son centre historique occupe une terrasse au-dessus de la vallée. La place principale s’élargit en entonnoir depuis une entrée étroite jusqu’à l’ancien couvent des Capucins, situé en hauteur ; plus haut, l’église Saint-Joseph domine le versant. Cet ensemble est protégé depuis 1981. Le couvent est né des ruines d’une ancienne cour seigneuriale détruite par un incendie en 1680. En 1706, le comte Falbenhaupt en fit don aux Capucins, qui bâtirent le monastère avec l’aide des habitants. L’église conserve un maître-autel peint par Johann Vitus Hauckh en 1709. Le chemin du Rosaire mène à l’église Saint-Joseph, commencée en 1685 autour d’une ancienne tour de guet."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Stiria",
    "title": "Bad Schwanberg – piazza storica e patrimonio monastico in Stiria | Europe Explorer",
    "description": "Scopri Bad Schwanberg, nella Stiria occidentale: la piazza storica tutelata, il convento dei Cappuccini, la chiesa di San Giuseppe e le terme con fanghi curativi.",
    "kicker": "Un borgo stiriano tra convento e montagne",
    "lead": "Bad Schwanberg sorge su una terrazza sopra la valle della Schwarze Sulm. La piazza storica sale verso l’antico convento dei Cappuccini e la chiesa di San Giuseppe domina il pendio.",
    "support": "Esplora la piazza storica, il convento e il paesaggio della Koralpe sulla mappa di Europe Explorer.",
    "cta": "Esplora Bad Schwanberg sulla mappa",
    "storyTitle": "La piazza storica che sale verso il convento",
    "factLabel": "Lo sapevi?",
    "fact": "Il centro storico di Schwanberg è tutelato dal 1981.",
    "imageAlt": "La piazza principale di Bad Schwanberg con edifici storici e la chiesa di San Giuseppe sulla collina.",
    "story": "Bad Schwanberg sorge ai piedi della Koralpe, dove i pendii della Stiria occidentale scendono verso la valle della Schwarze Sulm. Il centro storico occupa una terrazza sopra il fondovalle. La piazza si allarga verso l’antico convento dei Cappuccini, in alto; sulla collina, la chiesa di San Giuseppe domina il paesaggio. È tutelato dal 1981. Il convento nacque dalle rovine di una residenza signorile distrutta da un incendio nel 1680. Nel 1706 il conte Falbenhaupt donò il terreno ai Cappuccini, che costruirono il monastero con l’aiuto degli abitanti. La chiesa conserva una pala dell’altare maggiore dipinta da Johann Vitus Hauckh nel 1709. Il Sentiero del Rosario conduce alla chiesa di San Giuseppe, costruita dal 1685 attorno a un’antica torre di guardia."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Stiermarken",
    "title": "Bad Schwanberg – historisch marktplein en kloostererfgoed in Stiermarken | Europe Explorer",
    "description": "Ontdek Bad Schwanberg in West-Stiermarken: het beschermde historische centrum, het kapucijnenklooster, de Josefikirche en de traditie van het geneeskrachtige modderbad.",
    "kicker": "Een Stiermarks marktstadje tussen klooster en bergen",
    "lead": "Bad Schwanberg ligt op een terras boven het dal van de Schwarze Sulm. Het historische marktplein loopt op naar het voormalige kapucijnenklooster; hoger op de helling staat de Josefikirche.",
    "support": "Ontdek het historische marktplein, het klooster en het Koralpe-landschap op de Europe Explorer-kaart.",
    "cta": "Ontdek Bad Schwanberg op de kaart",
    "storyTitle": "Een marktplein dat naar het klooster omhoogloopt",
    "factLabel": "Wist je dat?",
    "fact": "De historische kern van Schwanberg is sinds 1981 beschermd als waardevol dorpsgezicht.",
    "imageAlt": "Het historische marktplein van Bad Schwanberg met oude huizen en de Josefikirche op de heuvel.",
    "story": "Bad Schwanberg ligt aan de voet van de Koralpe, waar West-Stiermarken afdaalt naar het dal van de Schwarze Sulm. De historische kern ligt op een terras boven de dalbodem. Het marktplein verbreedt zich vanuit een smalle toegang naar het hoger gelegen voormalige kapucijnenklooster; daarboven steekt de Josefikirche tegen de helling af. Dit dorpsbeeld is sinds 1981 beschermd. Het klooster ontstond uit de ruïnes van een herenhof die in 1680 door brand werd verwoest. In 1706 schonk graaf Falbenhaupt het terrein aan de kapucijnen, die met hulp van de plaatselijke bevolking het klooster bouwden. De kerk bezit een hoogaltaarschilderij van Johann Vitus Hauckh uit 1709. De Rozenkransweg voert naar de Josefikirche, die vanaf 1685 rond een oude kasteeltoren werd gebouwd."
  }
}

function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'AT',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const breadcrumb='<nav aria-label="Breadcrumb" class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+escapeHtml(t.country)+'</a><span aria-hidden="true">›</span><a href="/'+lang+REGION_PATH+'">'+escapeHtml(t.region)+'</a><span aria-hidden="true">›</span><span aria-current="page">Bad Schwanberg</span></nav>'
 const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Bad Schwanberg',containedInPlace:{'@type':'AdministrativeArea',name:t.region},description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:46.756483,longitude:15.199771}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Bad Schwanberg',item:canonical}]}]
 const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
 const html=`<!doctype html><html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Bad Schwanberg</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>${discovery}</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang==='cs'?'Zpět na Europe Explorer':lang==='de'?'Zurück zu Europe Explorer':lang==='en'?'Back to Europe Explorer':lang==='es'?'Volver a Europe Explorer':lang==='fr'?'Retour à Europe Explorer':lang==='it'?'Torna a Europe Explorer':'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
