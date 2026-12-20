import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/neustadt-an-der-waldnaab'
const DESTINATION_ID='de-neustadt-an-der-waldnaab'
const CENTER={lat:'49.73090',lon:'12.17260',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Neustadt%20a%20d%20Waldnaab%20%28Stadtpanorama%29.jpg?width=1800","filePage":"https://commons.wikimedia.org/wiki/File:Neustadt_a_d_Waldnaab_(Stadtpanorama).jpg","author":"Richard Huber","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"}
const REGION_PATH='/places/germany/oberpfalz'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "country": "Německo",
    "region": "Horní Falc",
    "title": "Neustadt an der Waldnaab – lobkowiczká rezidence a město skla | Europe Explorer",
    "description": "Objevte Neustadt an der Waldnaab: historický oválný Stadtplatz, starý a nový lobkowiczký zámek, kostel sv. Jiří a sklářské dědictví Horní Falce.",
    "kicker": "Horní Falc · město zámecké rezidence a sklářského řemesla",
    "lead": "Neustadt an der Waldnaab spojuje oválné historické náměstí, dvojici lobkowiczkých zámků a příběh sklářského města. Na okraji přírodního parku Nördlicher Oberpfälzer Wald je klidným vstupem do krajiny severovýchodního Bavorska.",
    "support": "Prozkoumejte historické náměstí, zámky, kostel sv. Jiří i okolní krajinu Neustadtu na interaktivní mapě Europe Exploreru.",
    "cta": "Prozkoumat Neustadt na mapě",
    "storyTitle": "Město, kde se zámecká historie potkává se sklem a lesní krajinou",
    "story": "Neustadt an der Waldnaab vstoupil do písemných dějin roku 1218, ale jeho kořeny sahají ještě hlouběji. Výraznou podobu získal díky českému šlechtickému rodu Lobkowiczů, který zde od 16. století vybudoval rezidenční zázemí. Starý zámek s pozdně gotickými rysy a nedokončený Nový zámek z přelomu 17. a 18. století dodnes tvoří hlavní kulisu oválného Stadtplatz; dnes v nich sídlí okresní správa. Naproti se zvedá barokní kostel sv. Jiří a vedle něj městské muzeum, které uchovává místní příběh i vzpomínku na sklářské řemeslo. Na přelomu 19. a 20. století se Neustadt stal významným centrem evropské výroby skla a jeho průmyslová minulost se odráží v muzejní expozici. Město přitom neleží stranou přírody: je vstupní branou do severního Hornofalckého lesa, kde se potkávají pěší trasy Goldsteig a cyklostezka Bockl vedená po bývalé železniční trati.",
    "factLabel": "Věděli jste?",
    "fact": "Neustadt byl v letech 1641–1808 rezidenčním městem Lobkowiczů a ve 20. století patřil k evropským centrům sklářské výroby.",
    "imageAlt": "Historické lobkowiczké zámky a městské panorama Neustadtu an der Waldnaab",
    "back": "Zpět na průvodce Horní Falcí"
  },
  "de": {
    "locale": "de_DE",
    "country": "Deutschland",
    "region": "Oberpfalz",
    "title": "Neustadt an der Waldnaab – Lobkowitzschlösser und Glasstadt | Europe Explorer",
    "description": "Entdecke Neustadt an der Waldnaab mit ovalem Stadtplatz, Altem und Neuem Lobkowitzschloss, St. Georg und seiner traditionsreichen Glaskultur.",
    "kicker": "Oberpfalz · Residenzstadt und Zentrum der Glaskunst",
    "lead": "Neustadt an der Waldnaab vereint einen ovalen historischen Stadtplatz, zwei Lobkowitzschlösser und die Geschichte einer Glasstadt. Am Rand des Naturparks Nördlicher Oberpfälzer Wald ist der Ort ein ruhiges Tor in die nordöstliche Oberpfälzer Landschaft.",
    "support": "Erkunde Neustadts historischen Stadtplatz, die Schlösser, St. Georg und die umliegende Landschaft auf der interaktiven Europe-Explorer-Karte.",
    "cta": "Neustadt auf der Karte entdecken",
    "storyTitle": "Wo Residenzgeschichte, Glaskunst und Waldlandschaft zusammenfinden",
    "story": "Neustadt an der Waldnaab wurde 1218 erstmals urkundlich erwähnt, doch seine Geschichte reicht weiter zurück. Geprägt wurde die Stadt besonders durch das böhmische Adelsgeschlecht Lobkowitz, das hier seit dem 16. Jahrhundert eine Residenz aufbaute. Das spätgotisch geprägte Alte Schloss und das unvollendete Neue Schloss aus der Zeit um 1700 bilden bis heute die markante Kulisse des ovalen Stadtplatzes; inzwischen dienen beide Gebäude als Sitz der Landkreisverwaltung. Gegenüber erhebt sich die barocke Stadtpfarrkirche St. Georg, gleich daneben erzählt das Stadtmuseum von Stadtgeschichte und Glaserhandwerk. Zwischen 1890 und 1905 entstanden in Neustadt mehrere Glasfabriken, und im 20. Jahrhundert entwickelte sich der Ort zu einem wichtigen Zentrum der europäischen Glasproduktion. Dieses industrielle Erbe lebt in der Museumsausstellung weiter. Zugleich liegt Neustadt am Eingang zum Nördlichen Oberpfälzer Wald: Wanderwege wie der Goldsteig und der Bockl-Radweg auf einer ehemaligen Bahntrasse führen von der Stadt hinaus in die abwechslungsreiche Hügellandschaft.",
    "factLabel": "Schon gewusst?",
    "fact": "Von 1641 bis 1808 war Neustadt Residenz der Lobkowitzer; im 20. Jahrhundert wurde die Stadt zu einem Zentrum der europäischen Glasherstellung.",
    "imageAlt": "Historische Lobkowitzschlösser und Stadtpanorama von Neustadt an der Waldnaab",
    "back": "Zurück zum Oberpfalz-Guide"
  },
  "en": {
    "locale": "en_US",
    "country": "Germany",
    "region": "Upper Palatinate",
    "title": "Neustadt an der Waldnaab – Lobkowitz castles and glassmaking heritage | Europe Explorer",
    "description": "Discover Neustadt an der Waldnaab: its oval historic square, Old and New Lobkowitz castles, St George’s church and Upper Palatinate glassmaking history.",
    "kicker": "Upper Palatinate · former residence and glassmaking town",
    "lead": "Neustadt an der Waldnaab brings together an oval historic square, two Lobkowitz castles and the story of a glassmaking town. At the edge of the Northern Upper Palatinate Forest Nature Park, it offers a quiet gateway to northeastern Bavaria.",
    "support": "Explore Neustadt’s historic square, castles, St George’s church and surrounding landscapes on the interactive Europe Explorer map.",
    "cta": "Explore Neustadt on the map",
    "storyTitle": "A town shaped by noble residences, glass and woodland",
    "story": "Neustadt an der Waldnaab entered written history in 1218, although settlement here is older. Its character was strongly shaped by the Bohemian Lobkowitz family, who established their residence in the town from the sixteenth century. The Old Castle, with its late-Gothic features, and the New Castle, an unfinished palace begun around 1700, still form the distinctive backdrop to the oval Stadtplatz. Both buildings now house the district administration. Across the square stands the Baroque parish church of St George, while the nearby town museum preserves local history and the memory of glassmaking. Several glass factories opened between 1890 and 1905, and during the twentieth century Neustadt became an important centre of European glass production. The craft’s legacy remains part of the museum’s story. Yet the town is also a gateway to nature: the Northern Upper Palatinate Forest begins nearby, and walking routes such as the Goldsteig meet the Bockl cycle trail, which follows a former railway line through the surrounding countryside.",
    "factLabel": "Did you know?",
    "fact": "Neustadt was a Lobkowitz residence from 1641 to 1808 and became a European glassmaking centre during the twentieth century.",
    "imageAlt": "Historic Lobkowitz castles and townscape of Neustadt an der Waldnaab",
    "back": "Back to the Upper Palatinate guide"
  },
  "es": {
    "locale": "es_ES",
    "country": "Alemania",
    "region": "Alto Palatinado",
    "title": "Neustadt an der Waldnaab – castillos de Lobkowitz y tradición del vidrio | Europe Explorer",
    "description": "Descubre Neustadt an der Waldnaab: su plaza histórica ovalada, los castillos Viejo y Nuevo de Lobkowitz, San Jorge y la tradición vidriera.",
    "kicker": "Alto Palatinado · antigua residencia y ciudad del vidrio",
    "lead": "Neustadt an der Waldnaab reúne una plaza histórica ovalada, dos castillos de Lobkowitz y la memoria de una ciudad vidriera. Junto al parque natural del Bosque del Alto Palatinado Septentrional, es una tranquila puerta de entrada al noreste de Baviera.",
    "support": "Explora la plaza histórica, los castillos, la iglesia de San Jorge y los paisajes de Neustadt en el mapa interactivo de Europe Explorer.",
    "cta": "Explorar Neustadt en el mapa",
    "storyTitle": "Una ciudad entre residencias nobles, vidrio y bosques",
    "story": "Neustadt an der Waldnaab aparece por primera vez en documentos en 1218, aunque el asentamiento es anterior. Su carácter quedó marcado por la familia noble bohemia de Lobkowitz, que estableció aquí su residencia a partir del siglo XVI. El Castillo Viejo, de rasgos góticos tardíos, y el Castillo Nuevo, un palacio inacabado iniciado hacia 1700, siguen formando el telón de fondo del ovalado Stadtplatz. Hoy ambos edificios albergan la administración del distrito. Frente a ellos se alza la iglesia barroca de San Jorge y, junto a ella, el museo municipal conserva la historia local y el recuerdo del trabajo del vidrio. Entre 1890 y 1905 se instalaron varias fábricas, y durante el siglo XX Neustadt se convirtió en un importante centro europeo de producción de vidrio. Ese pasado industrial continúa presente en las colecciones del museo. La ciudad también abre paso a la naturaleza: cerca comienza el Bosque del Alto Palatinado Septentrional, donde rutas como Goldsteig se cruzan con el carril bici Bockl, trazado sobre una antigua vía ferroviaria.",
    "factLabel": "¿Sabías que…?",
    "fact": "Neustadt fue residencia de los Lobkowitz entre 1641 y 1808 y se convirtió en un centro europeo de producción de vidrio durante el siglo XX.",
    "imageAlt": "Castillos históricos de Lobkowitz y panorama urbano de Neustadt an der Waldnaab",
    "back": "Volver a la guía del Alto Palatinado"
  },
  "fr": {
    "locale": "fr_FR",
    "country": "Allemagne",
    "region": "Haut-Palatinat",
    "title": "Neustadt an der Waldnaab – châteaux des Lobkowitz et tradition du verre | Europe Explorer",
    "description": "Découvrez Neustadt an der Waldnaab : sa place historique ovale, les châteaux ancien et nouveau des Lobkowitz, Saint-Georges et son patrimoine verrier.",
    "kicker": "Haut-Palatinat · ancienne résidence et ville du verre",
    "lead": "Neustadt an der Waldnaab associe une place historique ovale, deux châteaux des Lobkowitz et l’histoire d’une ville verrière. Aux portes du parc naturel de la forêt du Haut-Palatinat septentrional, elle ouvre tranquillement sur le nord-est de la Bavière.",
    "support": "Explorez la place historique, les châteaux, l’église Saint-Georges et les paysages autour de Neustadt sur la carte interactive Europe Explorer.",
    "cta": "Explorer Neustadt sur la carte",
    "storyTitle": "Une ville entre résidences nobles, verre et paysages forestiers",
    "story": "Neustadt an der Waldnaab est mentionnée pour la première fois dans un document de 1218, mais l’occupation du site est plus ancienne. Son identité a été façonnée par la famille noble bohémienne des Lobkowitz, qui y établit sa résidence à partir du XVIe siècle. Le Vieux Château, marqué par le gothique tardif, et le Nouveau Château, palais inachevé commencé vers 1700, forment toujours le décor singulier de la place ovale. Les deux bâtiments accueillent aujourd’hui l’administration du district. En face se dresse l’église baroque Saint-Georges ; juste à côté, le musée municipal conserve l’histoire locale et la mémoire du travail du verre. Plusieurs verreries s’installèrent entre 1890 et 1905, et Neustadt devint au XXe siècle un centre important de la production verrière européenne. Cet héritage industriel se retrouve dans les collections du musée. La ville est aussi une porte vers la nature : la forêt du Haut-Palatinat septentrional commence tout près, et des itinéraires de randonnée comme le Goldsteig rejoignent la piste cyclable Bockl, aménagée sur une ancienne voie ferrée.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Neustadt fut résidence des Lobkowitz de 1641 à 1808 et devint un centre européen de la verrerie au XXe siècle.",
    "imageAlt": "Châteaux historiques des Lobkowitz et panorama de Neustadt an der Waldnaab",
    "back": "Retour au guide du Haut-Palatinat"
  },
  "it": {
    "locale": "it_IT",
    "country": "Germania",
    "region": "Alto Palatinato",
    "title": "Neustadt an der Waldnaab – castelli dei Lobkowitz e tradizione del vetro | Europe Explorer",
    "description": "Scopri Neustadt an der Waldnaab: piazza storica ovale, castelli Vecchio e Nuovo dei Lobkowitz, San Giorgio e la tradizione vetraria.",
    "kicker": "Alto Palatinato · antica residenza e città del vetro",
    "lead": "Neustadt an der Waldnaab riunisce una piazza storica ovale, due castelli dei Lobkowitz e la storia di una città legata al vetro. Ai margini del parco naturale della Foresta dell’Alto Palatinato settentrionale, è una tranquilla porta d’accesso alla Baviera nord-orientale.",
    "support": "Esplora la piazza storica, i castelli, la chiesa di San Giorgio e il paesaggio intorno a Neustadt sulla mappa interattiva Europe Explorer.",
    "cta": "Esplora Neustadt sulla mappa",
    "storyTitle": "Una città tra residenze nobiliari, vetro e boschi",
    "story": "Neustadt an der Waldnaab compare per la prima volta nei documenti nel 1218, anche se l’insediamento è più antico. La sua identità fu segnata dalla famiglia nobile boema dei Lobkowitz, che vi stabilì una residenza a partire dal XVI secolo. Il Castello Vecchio, con elementi tardogotici, e il Castello Nuovo, palazzo incompiuto iniziato intorno al 1700, costituiscono ancora lo scenario distintivo della piazza ovale. Oggi entrambi gli edifici ospitano l’amministrazione del distretto. Di fronte sorge la chiesa barocca di San Giorgio; accanto, il museo cittadino racconta la storia locale e l’artigianato del vetro. Tra il 1890 e il 1905 aprirono diverse fabbriche vetrarie e nel XX secolo Neustadt divenne un importante centro europeo di produzione del vetro. Questa eredità industriale è ancora presente nelle esposizioni museali. La città è anche una porta verso la natura: nelle vicinanze inizia la Foresta dell’Alto Palatinato settentrionale e sentieri come il Goldsteig incontrano la pista ciclabile Bockl, ricavata da una vecchia ferrovia.",
    "factLabel": "Lo sapevi?",
    "fact": "Neustadt fu residenza dei Lobkowitz dal 1641 al 1808 e nel XX secolo divenne un centro europeo della produzione del vetro.",
    "imageAlt": "Castelli storici dei Lobkowitz e panorama urbano di Neustadt an der Waldnaab",
    "back": "Torna alla guida dell’Alto Palatinato"
  },
  "nl": {
    "locale": "nl_NL",
    "country": "Duitsland",
    "region": "Opper-Palts",
    "title": "Neustadt an der Waldnaab – Lobkowitzkastelen en glasgeschiedenis | Europe Explorer",
    "description": "Ontdek Neustadt an der Waldnaab met het ovale historische plein, de oude en nieuwe Lobkowitzkastelen, Sint-Joris en het glasambacht.",
    "kicker": "Opper-Palts · voormalige residentie en glasstad",
    "lead": "Neustadt an der Waldnaab combineert een ovaal historisch plein, twee Lobkowitzkastelen en het verhaal van een stad met een glastraditie. Aan de rand van het natuurpark Noordelijk Opper-Paltswoud vormt het een rustige toegangspoort tot noordoostelijk Beieren.",
    "support": "Verken het historische plein, de kastelen, de Sint-Joriskerk en het landschap rond Neustadt op de interactieve Europe Explorer-kaart.",
    "cta": "Neustadt op de kaart verkennen",
    "storyTitle": "Een stad waar adellijke residenties, glas en bos samenkomen",
    "story": "Neustadt an der Waldnaab wordt in 1218 voor het eerst schriftelijk vermeld, al is de nederzetting ouder. De stad kreeg haar karakter vooral door de Boheemse adellijke familie Lobkowitz, die vanaf de zestiende eeuw hier een residentie vestigde. Het Oude Slot met laatgotische kenmerken en het Nieuwe Slot, een onvoltooid paleis dat rond 1700 begon, vormen nog altijd het bijzondere decor van het ovale Stadtplatz. Beide gebouwen zijn tegenwoordig in gebruik bij het districtsbestuur. Aan de overkant staat de barokke Sint-Joriskerk; het stadsmuseum ernaast vertelt over de lokale geschiedenis en het glasambacht. Tussen 1890 en 1905 vestigden zich verschillende glasfabrieken en in de twintigste eeuw groeide Neustadt uit tot een belangrijk Europees centrum voor glasproductie. Die industriële erfenis leeft voort in de museumcollectie. Tegelijk is de stad een toegang tot de natuur: het Noordelijke Opper-Paltswoud ligt vlakbij en wandelroutes zoals de Goldsteig sluiten aan op de Bockl-fietsroute, die over een voormalige spoorlijn loopt.",
    "factLabel": "Wist je dat?",
    "fact": "Neustadt was van 1641 tot 1808 een residentie van de Lobkowitz en werd in de twintigste eeuw een Europees centrum voor glasproductie.",
    "imageAlt": "Historische Lobkowitzkastelen en stadsbeeld van Neustadt an der Waldnaab",
    "back": "Terug naar de gids van Opper-Palts"
  }
}

export async function onRequestGet({params}){const lang=params?.lang||'en';if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404});const t=T[lang]||T.en;const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\\n');const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('');const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Neustadt an der Waldnaab',alternateName:['Neustadt an der Waldnaab in der Oberpfalz'],description:t.description,url:canonical,image:PHOTO.src,address:{'@type':'PostalAddress',addressLocality:'Neustadt an der Waldnaab',addressRegion:'Bavaria',addressCountry:'DE'},geo:{'@type':'GeoCoordinates',latitude:Number(CENTER.lat),longitude:Number(CENTER.lon)}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Neustadt an der Waldnaab',item:canonical}]}];const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Neustadt an der Waldnaab</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Neustadt an der Waldnaab</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="7433" height="2339" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
