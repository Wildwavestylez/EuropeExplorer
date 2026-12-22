import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/bebra'
const CENTER={lat:'50.9690',lon:'9.7950',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Wasserturm_Bebra_20220301_0089.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Wasserturm_Bebra_20220301_0089.jpg","author":"Tilman2007","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"}
const REGION={"cs":"Hesensko","de":"Hessen","en":"Hesse","es":"Hesse","fr":"Hesse","it":"Assia","nl":"Hessen"}
const LANGS={
  "cs": {
    "locale": "cs_CZ",
    "title": "Bebra – železniční město Fuldy a historický vodárenský věž | Europe Explorer",
    "description": "Poznejte Bebru v Hesensku: slavný železniční uzel, muzeum v nádražní budově, vodárenskou věž z roku 1910 a údolí Fuldy.",
    "kicker": "Město, které vyrostlo z železničního uzlu a uchovalo jeho příběh",
    "lead": "Bebra leží v údolí Fuldy a její identitu utvářela železnice. Historické nádraží, muzeum v někdejší čekárně a výrazná vodárenská věž připomínají dobu, kdy se zde potkávaly dálkové trasy i osudy cestujících.",
    "support": "Prozkoumejte železniční památky, centrum Bebry a okolí Fuldy na mapě Europe Exploreru.",
    "cta": "Prozkoumat město",
    "storyTitle": "Z malé vesnice k železničnímu uzlu středního Německa",
    "story": "Bebra bývala nenápadnou vesnicí v údolí Fuldy, kde se místní živili mimo jiné tkalcovstvím. Zlom přišel roku 1848, kdy zde vznikla železniční stanice. Díky poloze uprostřed Německa se z ní postupně stal důležitý uzel, který spojoval dálkové tratě a přiváděl do města nové obyvatele i pracovní příležitosti. Před první světovou válkou pracovalo na nádraží a v jeho zázemí přibližně 3 500 lidí. Nádražní budova z roku 1869 stojí mezi kolejemi jako ostrov a dnes hostí výstavu o Bebře jako dopravním křižovatce císařství i hraniční stanici studené války. Nad železničním areálem se tyčí vodárenská věž z roku 1910, která kdysi zásobovala parní lokomotivy vodou z Fuldy a dnes ukrývá železniční muzeum. Bebra tak vypráví příběh města, jehož podobu i paměť formovala železnice.",
    "factLabel": "Věděli jste?",
    "fact": "Krátce před první světovou válkou pracovalo na nádraží Bebra přibližně 3 500 lidí.",
    "imageAlt": "Historická vodárenská věž Bebra, technická památka železničního uzlu",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Bebra – Eisenbahnknoten an der Fulda und historischer Wasserturm | Europe Explorer",
    "description": "Entdecke Bebra in Hessen: den bedeutenden Eisenbahnknoten, das Bahnhofsmuseum, den Wasserturm von 1910 und das Fuldatal.",
    "kicker": "Eine Stadt, deren Geschichte von der Eisenbahn geprägt wurde",
    "lead": "Bebra liegt im Fuldatal und verdankt seinen Charakter der Eisenbahn. Der historische Bahnhof, ein Museum im ehemaligen Empfangsgebäude und der markante Wasserturm erzählen von der Zeit, als hier Fernstrecken und Reisewege zusammenliefen.",
    "support": "Entdecke Eisenbahnerbe, Innenstadt und Fulda-Ufer auf der Europe-Explorer-Karte.",
    "cta": "Stadt erkunden",
    "storyTitle": "Vom kleinen Dorf zum Eisenbahnknoten in Deutschlands Mitte",
    "story": "Bebra war einst ein eher unscheinbares Dorf im Fuldatal, in dem unter anderem die Leinenweberei zum Leben gehörte. Der Wendepunkt kam 1848 mit der Eröffnung einer Bahnstation. Dank seiner zentralen Lage entwickelte sich Bebra zu einem wichtigen Verkehrsknoten, an dem Fernstrecken zusammentrafen und neue Arbeitsplätze entstanden. Kurz vor dem Ersten Weltkrieg waren rund 3.500 Menschen am Bahnhof und in seinen Einrichtungen beschäftigt. Das 1869 errichtete Empfangsgebäude liegt als Insel zwischen den Gleisen und beherbergt heute eine Ausstellung über Bebra als Verkehrsknoten im Kaiserreich und als Grenzbahnhof im Kalten Krieg. Über dem Bahngelände steht der Wasserturm von 1910: Er versorgte einst Dampflokomotiven mit Wasser aus der Fulda und beherbergt heute ein Eisenbahnmuseum. Bebra erzählt damit die Geschichte einer Stadt, deren Wachstum, Alltag und Erinnerung eng mit der Bahn verbunden sind.",
    "factLabel": "Schon gewusst?",
    "fact": "Kurz vor dem Ersten Weltkrieg arbeiteten rund 3.500 Menschen am Bahnhof Bebra und seinen Einrichtungen.",
    "imageAlt": "Historischer Wasserturm von Bebra, technisches Wahrzeichen der Eisenbahnstadt",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Bebra – railway crossroads on the Fulda and its historic water tower | Europe Explorer",
    "description": "Explore Bebra in Hesse: a major railway junction, a museum in its historic station, the 1910 water tower and the Fulda valley.",
    "kicker": "A town whose identity was shaped by the railway",
    "lead": "Bebra lies in the Fulda valley and owes much of its character to the railway. Its historic station, a museum in the former station building and a striking water tower recall the days when long-distance routes and travellers converged here.",
    "support": "Explore railway heritage, the town centre and the Fulda surroundings on the Europe Explorer map.",
    "cta": "Explore the town",
    "storyTitle": "From a small village to a railway crossroads in central Germany",
    "story": "Bebra was once a modest village in the Fulda valley, where linen weaving was among the local livelihoods. Its turning point came in 1848, when a railway station opened here. Thanks to its central position in Germany, Bebra gradually became an important junction where long-distance lines met, bringing new jobs and residents. Shortly before the First World War, around 3,500 people worked at the station and its facilities. The station building, erected in 1869 between the tracks like an island, now houses an exhibition about Bebra as a transport hub in the German Empire and a border station during the Cold War. Above the railway grounds stands the 1910 water tower, once supplied with water pumped from the Fulda to serve steam locomotives and now home to a railway museum. Bebra’s story is therefore not simply about trains passing through: the railway shaped the town’s growth, work, daily life and collective memory.",
    "factLabel": "Did you know?",
    "fact": "Around 3,500 people worked at Bebra station and its facilities shortly before the First World War.",
    "imageAlt": "Bebra’s historic 1910 water tower, a landmark of its railway heritage",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Bebra – nudo ferroviario junto al Fulda y torre de agua histórica | Europe Explorer",
    "description": "Descubre Bebra, en Hesse: un importante nudo ferroviario, el museo de la estación, la torre de agua de 1910 y el valle del Fulda.",
    "kicker": "Una ciudad cuya identidad nació del ferrocarril",
    "lead": "Bebra se encuentra en el valle del Fulda y debe buena parte de su carácter al ferrocarril. La estación histórica, un museo en el antiguo edificio ferroviario y la llamativa torre de agua recuerdan la época en que aquí se cruzaban rutas de larga distancia y viajeros.",
    "support": "Explora el patrimonio ferroviario, el centro y los alrededores del Fulda en el mapa de Europe Explorer.",
    "cta": "Explorar la ciudad",
    "storyTitle": "De una pequeña aldea a un cruce ferroviario en el centro de Alemania",
    "story": "Bebra fue antaño una aldea modesta en el valle del Fulda, donde el tejido de lino formaba parte de la vida local. El cambio llegó en 1848, con la apertura de una estación ferroviaria. Gracias a su posición central en Alemania, se convirtió poco a poco en un importante nudo donde convergían líneas de larga distancia y surgían nuevos empleos. Poco antes de la Primera Guerra Mundial, unas 3.500 personas trabajaban en la estación y sus instalaciones. El edificio de recepción de 1869, situado entre las vías como una isla, alberga hoy una exposición sobre Bebra como centro de transporte del Imperio alemán y estación fronteriza durante la Guerra Fría. Sobre el recinto ferroviario se alza la torre de agua de 1910, que abastecía a las locomotoras de vapor con agua bombeada del Fulda y hoy acoge un museo ferroviario. La historia de Bebra muestra cómo el ferrocarril transformó su crecimiento, el trabajo y la memoria colectiva.",
    "factLabel": "¿Sabías que…?",
    "fact": "Poco antes de la Primera Guerra Mundial, unas 3.500 personas trabajaban en la estación de Bebra y sus instalaciones.",
    "imageAlt": "La histórica torre de agua de Bebra, símbolo de su pasado ferroviario",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Bebra – carrefour ferroviaire sur la Fulda et château d’eau historique | Europe Explorer",
    "description": "Découvrez Bebra en Hesse : un grand nœud ferroviaire, le musée de la gare, le château d’eau de 1910 et la vallée de la Fulda.",
    "kicker": "Une ville dont l’identité s’est construite autour du chemin de fer",
    "lead": "Bebra se situe dans la vallée de la Fulda et doit une grande part de son caractère au chemin de fer. La gare historique, un musée dans l’ancien bâtiment voyageurs et le château d’eau emblématique rappellent l’époque où les grandes lignes et les voyageurs convergeaient ici.",
    "support": "Explorez le patrimoine ferroviaire, le centre-ville et les rives de la Fulda sur la carte Europe Explorer.",
    "cta": "Explorer la ville",
    "storyTitle": "D’un petit village à un carrefour ferroviaire au cœur de l’Allemagne",
    "story": "Bebra était autrefois un village discret dans la vallée de la Fulda, où le tissage du lin faisait partie des activités locales. Le tournant survint en 1848 avec l’ouverture d’une gare. Grâce à sa position centrale en Allemagne, Bebra devint progressivement un important carrefour où se rejoignaient les lignes longue distance, apportant emplois et nouveaux habitants. Peu avant la Première Guerre mondiale, environ 3 500 personnes travaillaient à la gare et dans ses services. Le bâtiment voyageurs construit en 1869, placé entre les voies comme une île, accueille aujourd’hui une exposition sur Bebra, nœud de transport de l’Empire allemand puis gare frontière pendant la guerre froide. Au-dessus du complexe ferroviaire se dresse le château d’eau de 1910, autrefois alimenté par la Fulda pour approvisionner les locomotives à vapeur et aujourd’hui transformé en musée ferroviaire. Bebra raconte ainsi comment le rail a façonné son développement, son quotidien et sa mémoire.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Environ 3 500 personnes travaillaient à la gare de Bebra et dans ses services peu avant la Première Guerre mondiale.",
    "imageAlt": "Le château d’eau historique de Bebra, symbole de son patrimoine ferroviaire",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Bebra – nodo ferroviario sulla Fulda e torre idrica storica | Europe Explorer",
    "description": "Scopri Bebra in Assia: un importante nodo ferroviario, il museo nella stazione storica, la torre idrica del 1910 e la valle della Fulda.",
    "kicker": "Una città la cui identità è stata plasmata dalla ferrovia",
    "lead": "Bebra sorge nella valle della Fulda e deve gran parte del suo carattere alla ferrovia. La stazione storica, un museo nell’antico edificio ferroviario e la riconoscibile torre idrica raccontano l’epoca in cui qui convergevano linee a lunga percorrenza e viaggiatori.",
    "support": "Esplora il patrimonio ferroviario, il centro e i dintorni della Fulda sulla mappa Europe Explorer.",
    "cta": "Esplora la città",
    "storyTitle": "Da piccolo villaggio a crocevia ferroviario nel cuore della Germania",
    "story": "Un tempo Bebra era un villaggio discreto nella valle della Fulda, dove tra le attività locali figurava la tessitura del lino. La svolta arrivò nel 1848 con l’apertura di una stazione ferroviaria. Grazie alla posizione centrale in Germania, Bebra divenne gradualmente un importante nodo in cui si incontravano le linee a lunga percorrenza, creando nuovi posti di lavoro e attirando abitanti. Poco prima della Prima guerra mondiale, circa 3.500 persone lavoravano alla stazione e nei suoi servizi. L’edificio passeggeri del 1869, collocato tra i binari come un’isola, ospita oggi una mostra dedicata a Bebra, nodo dei trasporti dell’Impero tedesco e stazione di frontiera durante la Guerra fredda. Sopra l’area ferroviaria si trova la torre idrica del 1910, un tempo alimentata con acqua pompata dalla Fulda per rifornire le locomotive a vapore e oggi sede di un museo ferroviario. Bebra racconta così come la ferrovia abbia modellato crescita, lavoro e memoria della città.",
    "factLabel": "Lo sapevi?",
    "fact": "Poco prima della Prima guerra mondiale, circa 3.500 persone lavoravano alla stazione di Bebra e nei suoi servizi.",
    "imageAlt": "La storica torre idrica di Bebra, simbolo del suo passato ferroviario",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Bebra – spoorwegknooppunt aan de Fulda en historische watertoren | Europe Explorer",
    "description": "Ontdek Bebra in Hessen: een belangrijk spoorwegknooppunt, het stationsmuseum, de watertoren uit 1910 en het Fuldadal.",
    "kicker": "Een stad waarvan het karakter door de spoorwegen werd gevormd",
    "lead": "Bebra ligt in het Fuldadal en dankt veel van zijn karakter aan de spoorwegen. Het historische station, een museum in het voormalige stationsgebouw en de markante watertoren herinneren aan de tijd waarin langeafstandsroutes en reizigers hier samenkwamen.",
    "support": "Ontdek het spoorwegerfgoed, het centrum en de omgeving van de Fulda op de Europe Explorer-kaart.",
    "cta": "Ontdek de stad",
    "storyTitle": "Van klein dorp tot spoorwegknooppunt in het hart van Duitsland",
    "story": "Bebra was ooit een bescheiden dorp in het Fuldadal, waar onder meer linnenweverij een lokale bron van bestaan vormde. Het keerpunt kwam in 1848, toen hier een spoorwegstation werd geopend. Door de centrale ligging in Duitsland groeide Bebra uit tot een belangrijk knooppunt waar langeafstandslijnen samenkwamen en nieuwe banen ontstonden. Kort voor de Eerste Wereldoorlog werkten ongeveer 3.500 mensen op het station en in de bijbehorende diensten. Het stationsgebouw uit 1869 staat als een eiland tussen de sporen en huisvest nu een tentoonstelling over Bebra als vervoersknooppunt in het Duitse Keizerrijk en als grensstation tijdens de Koude Oorlog. Boven het spoorwegterrein staat de watertoren uit 1910, die ooit met water uit de Fulda stoomlocomotieven bevoorraadde en tegenwoordig een spoorwegmuseum bevat. Bebra vertelt zo hoe de spoorwegen de groei, het werk en het collectieve geheugen van de stad hebben gevormd.",
    "factLabel": "Wist je dat?",
    "fact": "Kort voor de Eerste Wereldoorlog werkten ongeveer 3.500 mensen op station Bebra en in de bijbehorende diensten.",
    "imageAlt": "De historische watertoren van Bebra, herkenningspunt van het spoorwegerfgoed",
    "back": "Terug naar Europe Explorer"
  }
}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'DE',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){
 const lang=SUPPORTED.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():null
 if(!lang)return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const countryName={cs:'Německo',de:'Deutschland',en:'Germany',es:'Alemania',fr:'Allemagne',it:'Germania',nl:'Duitsland'}[lang]
 const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Bebra',containedInPlace:{'@type':'AdministrativeArea',name:'Hesse, Germany'},description:t.description,url:canonical},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:countryName,item:SITE+'/'+lang+'/places/germany'},{'@type':'ListItem',position:2,name:REGION[lang],item:SITE+'/'+lang+'/places/germany/hessen'},{'@type':'ListItem',position:3,name:'Bebra',item:canonical}]}]
 const relatedHtml=await destinationDiscoveryHtml(lang,'de-bebra')
 const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1500px;margin:auto;padding:0 24px}.topbar{display:flex;align-items:center;justify-content:space-between;padding:22px 0;border-bottom:1px solid #293849}.brand{font:800 22px Manrope,sans-serif;color:#f2b544;text-decoration:none;letter-spacing:-.04em}.nav{display:flex;gap:8px;flex-wrap:wrap}.nav a{color:#b8c5d2;text-decoration:none;padding:7px 9px;font:500 12px 'DM Mono',monospace}.nav a.active{color:#f2b544}.crumb{font:12px 'DM Mono',monospace;color:#93a5b8;margin:26px 0 18px}.crumb a{color:#f2b544;text-decoration:none}.hero{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:40px;align-items:center;padding:16px 0 36px}.eyebrow{font:12px 'DM Mono',monospace;color:#f2b544;text-transform:uppercase;letter-spacing:.1em}.kicker{font:600 16px Manrope,sans-serif;color:#b8c5d2;margin:14px 0}.hero h1{font:800 clamp(38px,6vw,72px)/1.02 Manrope,sans-serif;letter-spacing:-.055em;margin:10px 0 18px}.lead{font-size:18px;line-height:1.6;color:#d4dde6;max-width:680px}.support{font-size:14px;line-height:1.6;color:#9eafc0;margin:20px 0}.cta{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:14px 22px;border-radius:8px;background:#f2b544;color:#172434;font-weight:700;text-decoration:none}.photo{width:100%;height:auto;display:block;border-radius:12px;border:1px solid #344456}.story{max-width:850px;padding:34px 0 48px;border-top:1px solid #293849}.story h2,.related h2{font:700 28px Manrope,sans-serif;color:#f2b544}.story p{font-size:17px;line-height:1.8;color:#d4dde6}.fact{margin:24px 0;padding:20px 24px;border-left:3px solid #f2b544;background:#17283a}.fact h3{margin:0 0 8px;color:#f2b544;font:600 14px 'DM Mono',monospace}.fact p{margin:0;color:#d4dde6;line-height:1.65}.footer{border-top:1px solid #293849;padding:24px 0;color:#8294a8;font-size:12px}.footer a{color:#f2b544}@media(max-width:800px){.hero{grid-template-columns:1fr;gap:24px;padding-top:0}.hero h1{font-size:42px}.lead{font-size:16px}.photo{order:2}.topbar{align-items:flex-start;gap:12px;flex-direction:column}.shell{padding:0 18px}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">EUROPE EXPLORER</a><nav class="nav" aria-label="Language">${languageLinks}</nav></header>
<nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/germany">${escapeHtml(countryName)}</a> / <a href="/${lang}/places/germany/hessen">${escapeHtml(REGION[lang])}</a> / Bebra</nav>
<main><section class="hero"><div><div class="eyebrow">${escapeHtml(countryName)} · ${escapeHtml(REGION[lang])}</div><p class="kicker">${escapeHtml(t.kicker)}</p><h1>Bebra</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} ↗</a></div><img class="photo" src="${PHOTO.src}" alt="${escapeHtml(t.imageAlt)}" width="1181" height="799" fetchpriority="high"></section>
<section class="story"><h2>${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><aside class="fact"><h3>${escapeHtml(t.factLabel)}</h3><p>${escapeHtml(t.fact)}</p></aside></section>${relatedHtml}</main>
<footer class="footer">Europe Explorer · <a href="/">${escapeHtml(t.back)}</a> · <a href="${PHOTO.filePage}">Photo: ${escapeHtml(PHOTO.author)}</a> · <a href="${PHOTO.licenseUrl}">${escapeHtml(PHOTO.license)}</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300'}})
}
