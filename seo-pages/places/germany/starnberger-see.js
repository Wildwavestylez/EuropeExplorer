const SITE='https://europe-explorer.org',SLUG='/places/germany/starnberger-see',ID='de-starnberger-see';
const CENTER={lat:47.9039,lon:11.3072,zoom:11},LANGS=['cs','de','en','es','fr','it','nl'];
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Starnberger_See_Panorama.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Starnberger_See_Panorama.jpg","author":"SimonWaldherr","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":1600,"height":800};
const SOURCES=["https://www.schloesser.bayern.de/deutsch/seen/objekte/starnber.htm","https://www.starnbergammersee.de/entdecken-erleben/starnberger-see","https://www.schloesser.bayern.de/deutsch/garten/objekte/feldafin.htm","https://www.munich.travel/en/pois/lakes-mountains/starnberger-see","https://commons.wikimedia.org/wiki/File:Starnberger_See_Panorama.jpg"];
const T={
  "cs": {
    "locale": "cs_DE",
    "title": "Starnberger See – bavorské jezero, královská historie a alpské výhledy | Europe Explorer",
    "description": "Objevte Starnberger See jižně od Mnichova: Roseninsel s UNESCO pozůstatky kůlových staveb, příběhy Ludvíka II. a Sisi i klidné bavorské břehy.",
    "kicker": "Horní Bavorsko · jezero přírody, královských příběhů a výletů",
    "lead": "Jižně od Mnichova se rozprostírá Starnberger See, hluboké jezero lemované parky, historickými sídly a výhledy k Alpám. Jeho hladina uchovává příběhy bavorského dvora i stopy dávných osad.",
    "support": "Prozkoumejte břehy, ostrov Roseninsel a historická místa kolem jezera na mapě Europe Exploreru.",
    "cta": "Objevit Starnberger See na mapě",
    "storyTitle": "Jezero, kde se bavorská krajina potkává s královskou historií",
    "factLabel": "Věděli jste?",
    "fact": "Starnberger See měří přibližně 20 kilometrů na délku, má rozlohu kolem 57 km² a dosahuje hloubky téměř 128 metrů.",
    "alt": "Starnberger See s ostrovem Roseninsel, zalesněnými břehy a alpským panoramatem",
    "story": "Starnberger See vzniklo po ústupu ledovce Isar-Loisach před zhruba 18 až 20 tisíci lety. Má rozlohu kolem 57 km², délku téměř 20 kilometrů a hloubku až 127,8 metru. Po staletí se mu říkalo Würmsee podle řeky Würm, která z jezera odtéká; současné jméno se ustálilo v 60. letech 20. století. Už v 17. a 18. století sem mířil mnichovský dvůr a okolní vily připomínají jeho letní svět. Na Possenhofenu vyrůstala budoucí císařovna Sisi, zatímco Ludvík II. oblíbil romantickou Roseninsel, kde přijímal hosty v zámečku Casino. Ostrov ukrývá také podvodní pozůstatky pravěkých kůlových osad, které jsou součástí světového dědictví UNESCO. Tragická smrt Ludvíka II. u Bergu roku 1886 zanechala památná místa na břehu i ve vodě."
  },
  "de": {
    "locale": "de_DE",
    "title": "Starnberger See – Bayerischer See mit Königsgeschichte und Alpenblick | Europe Explorer",
    "description": "Entdecken Sie den Starnberger See südlich von München: Roseninsel mit UNESCO-Pfahlbauresten, Geschichten von Ludwig II. und Sisi sowie ruhige bayerische Ufer.",
    "kicker": "Oberbayern · See zwischen Natur, königlichen Geschichten und Ausflügen",
    "lead": "Südlich von München breitet sich der Starnberger See aus, ein tiefes Gewässer mit Parklandschaften, historischen Orten und Alpenblick. Seine Ufer erzählen von höfischer Sommerfrische und frühen Siedlungen.",
    "support": "Entdecken Sie Uferorte, die Roseninsel und historische Schauplätze rund um den See auf der Europe-Explorer-Karte.",
    "cta": "Starnberger See auf der Karte entdecken",
    "storyTitle": "Ein See, an dem bayerische Landschaft und Königsgeschichte zusammentreffen",
    "factLabel": "Schon gewusst?",
    "fact": "Der Starnberger See ist rund 20 Kilometer lang, etwa 57 Quadratkilometer groß und bis zu 127,8 Meter tief.",
    "alt": "Starnberger See mit der Roseninsel, bewaldeten Ufern und Alpenpanorama",
    "story": "Der Starnberger See entstand nach dem Rückzug des Isar-Loisach-Gletschers vor etwa 18.000 bis 20.000 Jahren. Er umfasst rund 57 Quadratkilometer, ist knapp 20 Kilometer lang und erreicht eine Tiefe von 127,8 Metern. Über Jahrhunderte hieß er Würmsee, nach dem Fluss Würm, der aus dem See abfließt; der heutige Name setzte sich in den 1960er-Jahren durch. Schon im 17. und 18. Jahrhundert zog das Gewässer den Münchner Hof an, und die Villen am Ufer erinnern an diese sommerliche Welt. In Possenhofen verbrachte die spätere Kaiserin Sisi einen Teil ihrer Kindheit. König Ludwig II. liebte die Roseninsel und empfing Gäste im kleinen Inselpalais Casino. Unter Wasser liegen Spuren prähistorischer Pfahlbausiedlungen, die zum UNESCO-Welterbe gehören."
  },
  "en": {
    "locale": "en_DE",
    "title": "Starnberger See – Bavarian lake of royal history and Alpine views | Europe Explorer",
    "description": "Explore Starnberger See south of Munich: Roseninsel’s UNESCO pile-dwelling traces, stories of Ludwig II and Sisi, and peaceful Bavarian lakeshores.",
    "kicker": "Upper Bavaria · a lake of nature, royal stories and day trips",
    "lead": "South of Munich, Starnberger See stretches between wooded shores, historic estates and distant Alpine views. Its waters hold stories of the Bavarian court as well as traces of settlements from long before.",
    "support": "Explore lakeside towns, Roseninsel and historic places around the water on the Europe Explorer map.",
    "cta": "Explore Starnberger See on the map",
    "storyTitle": "Where Bavarian scenery meets royal history",
    "factLabel": "Did you know?",
    "fact": "Starnberger See is about 20 kilometres long, covers roughly 57 square kilometres and reaches a depth of 127.8 metres.",
    "alt": "Starnberger See with Roseninsel, wooded shores and an Alpine panorama",
    "story": "Starnberger See formed when the Isar-Loisach glacier retreated around 18,000 to 20,000 years ago. It covers about 57 square kilometres, stretches almost 20 kilometres and reaches 127.8 metres deep. For centuries it was known as Würmsee, after the river Würm flowing out at its northern end; the present name became official in the 1960s. Munich’s court already sought leisure here in the 17th and 18th centuries, and lakeside villas evoke that elegant summer world. Possenhofen was part of the childhood of the future Empress Elisabeth, or Sisi. King Ludwig II cherished the romantic Roseninsel and welcomed guests in its small palace, the Casino. Beneath the water, prehistoric pile-dwelling remains form part of a UNESCO World Heritage site."
  },
  "es": {
    "locale": "es_DE",
    "title": "Starnberger See – lago bávaro de historia real y vistas alpinas | Europe Explorer",
    "description": "Descubre Starnberger See al sur de Múnich: los restos UNESCO de Roseninsel, las historias de Luis II y Sisi y las tranquilas orillas bávaras.",
    "kicker": "Alta Baviera · lago de naturaleza, historias reales y excursiones",
    "lead": "Al sur de Múnich se extiende Starnberger See, un lago profundo rodeado de parques, antiguas residencias y vistas hacia los Alpes. Sus aguas guardan recuerdos de la corte bávara y de asentamientos remotos.",
    "support": "Explora los pueblos ribereños, Roseninsel y los lugares históricos del lago en el mapa de Europe Explorer.",
    "cta": "Explorar Starnberger See en el mapa",
    "storyTitle": "Un lago donde el paisaje bávaro se encuentra con la historia real",
    "factLabel": "¿Sabías que…?",
    "fact": "Starnberger See mide unos 20 kilómetros de largo, ocupa cerca de 57 km² y alcanza 127,8 metros de profundidad.",
    "alt": "Starnberger See con la isla Roseninsel, orillas boscosas y panorama alpino",
    "story": "Starnberger See se formó cuando retrocedió el glaciar Isar-Loisach hace unos 18.000 a 20.000 años. Tiene cerca de 57 km², casi 20 kilómetros de longitud y una profundidad máxima de 127,8 metros. Durante siglos se llamó Würmsee, por el río Würm que sale de su extremo norte; el nombre actual se consolidó en los años sesenta. Ya en los siglos XVII y XVIII atraía a la corte de Múnich, y las villas de sus orillas evocan aquel mundo de veraneo elegante. Possenhofen fue parte de la infancia de la futura emperatriz Isabel, conocida como Sisi. Luis II apreciaba la romántica Roseninsel y recibía invitados en su pequeño palacete Casino. Bajo el agua se conservan restos de asentamientos prehistóricos sobre pilotes, incluidos en el Patrimonio Mundial de la UNESCO."
  },
  "fr": {
    "locale": "fr_DE",
    "title": "Starnberger See – lac bavarois entre histoire royale et panorama alpin | Europe Explorer",
    "description": "Découvrez le Starnberger See au sud de Munich : vestiges UNESCO de Roseninsel, récits de Louis II et de Sissi, et rives paisibles de Bavière.",
    "kicker": "Haute-Bavière · lac de nature, récits royaux et escapades",
    "lead": "Au sud de Munich s’étend le Starnberger See, un lac profond bordé de parcs, de demeures historiques et de vues sur les Alpes. Ses eaux gardent la mémoire de la cour bavaroise et de très anciens habitats.",
    "support": "Explorez les villages du rivage, Roseninsel et les lieux historiques autour du lac sur la carte Europe Explorer.",
    "cta": "Explorer le Starnberger See sur la carte",
    "storyTitle": "Un lac où le paysage bavarois rencontre l’histoire royale",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le Starnberger See mesure près de 20 kilomètres de long, couvre environ 57 km² et atteint 127,8 mètres de profondeur.",
    "alt": "Starnberger See avec Roseninsel, ses rives boisées et un panorama alpin",
    "story": "Le Starnberger See s’est formé lors du retrait du glacier Isar-Loisach, il y a environ 18 000 à 20 000 ans. Il couvre près de 57 km², s’étire sur presque 20 kilomètres et atteint 127,8 mètres de profondeur. Pendant des siècles, il fut appelé Würmsee, du nom de la rivière Würm qui s’en écoule au nord ; son nom actuel s’est imposé dans les années 1960. Dès les XVIIe et XVIIIe siècles, la cour de Munich venait y chercher le repos, et les villas du rivage évoquent cet élégant monde estival. Possenhofen fut un décor de l’enfance de la future impératrice Élisabeth, dite Sissi. Louis II aimait la romantique Roseninsel et y recevait ses invités dans le petit palais Casino. Sous les eaux reposent des traces de villages préhistoriques sur pilotis, inscrites au patrimoine mondial de l’UNESCO."
  },
  "it": {
    "locale": "it_DE",
    "title": "Starnberger See – lago bavarese tra storia reale e panorami alpini | Europe Explorer",
    "description": "Scopri lo Starnberger See a sud di Monaco: i resti UNESCO di Roseninsel, le storie di Ludovico II e Sissi e le tranquille rive bavaresi.",
    "kicker": "Alta Baviera · lago di natura, storie reali e gite",
    "lead": "A sud di Monaco si distende lo Starnberger See, un lago profondo circondato da parchi, dimore storiche e vedute delle Alpi. Le sue acque custodiscono memorie della corte bavarese e di insediamenti antichissimi.",
    "support": "Esplora i paesi sul lago, Roseninsel e i luoghi storici lungo le rive sulla mappa Europe Explorer.",
    "cta": "Esplora lo Starnberger See sulla mappa",
    "storyTitle": "Il lago dove il paesaggio bavarese incontra la storia reale",
    "factLabel": "Lo sapevi?",
    "fact": "Lo Starnberger See è lungo circa 20 chilometri, copre circa 57 km² e raggiunge una profondità di 127,8 metri.",
    "alt": "Starnberger See con l’isola Roseninsel, rive boscose e panorama alpino",
    "story": "Lo Starnberger See si formò quando il ghiacciaio Isar-Loisach si ritirò, circa 18.000–20.000 anni fa. Copre quasi 57 km², si allunga per circa 20 chilometri e raggiunge 127,8 metri di profondità. Per secoli fu chiamato Würmsee, dal fiume Würm che ne esce all’estremità settentrionale; il nome attuale si affermò negli anni Sessanta. Già nei secoli XVII e XVIII il lago attirava la corte di Monaco, e le ville sulle rive ricordano quell’elegante stagione estiva. Possenhofen fu parte dell’infanzia della futura imperatrice Elisabetta, detta Sissi. Ludovico II amava la romantica Roseninsel e riceveva gli ospiti nel piccolo palazzo Casino. Sotto l’acqua restano tracce di insediamenti preistorici su palafitte, riconosciuti dall’UNESCO come patrimonio mondiale."
  },
  "nl": {
    "locale": "nl_DE",
    "title": "Starnberger See – Beiers meer met koninklijke geschiedenis en Alpenzicht | Europe Explorer",
    "description": "Ontdek de Starnberger See ten zuiden van München: UNESCO-sporen op Roseninsel, verhalen over Ludwig II en Sisi en rustige Beierse oevers.",
    "kicker": "Opper-Beieren · meer van natuur, koninklijke verhalen en uitstapjes",
    "lead": "Ten zuiden van München ligt de Starnberger See, een diep meer met parken, historische landhuizen en uitzicht op de Alpen. Het water bewaart verhalen van het Beierse hof en sporen van vroege nederzettingen.",
    "support": "Verken de dorpen aan het meer, Roseninsel en historische plekken langs de oevers op de Europe Explorer-kaart.",
    "cta": "Starnberger See op de kaart ontdekken",
    "storyTitle": "Waar het Beierse landschap en koninklijke geschiedenis samenkomen",
    "factLabel": "Wist je dat?",
    "fact": "De Starnberger See is ongeveer 20 kilometer lang, beslaat circa 57 km² en is maximaal 127,8 meter diep.",
    "alt": "Starnberger See met Roseninsel, beboste oevers en uitzicht op de Alpen",
    "story": "De Starnberger See ontstond toen de Isar-Loisachgletsjer ongeveer 18.000 tot 20.000 jaar geleden terugtrok. Het meer beslaat zo’n 57 km², is bijna 20 kilometer lang en bereikt een diepte van 127,8 meter. Eeuwenlang heette het Würmsee, naar de rivier Würm die aan de noordkant wegstroomt; de huidige naam werd in de jaren zestig officieel. Al in de zeventiende en achttiende eeuw trok het meer het hof van München aan, en de villa’s langs de oever herinneren aan die elegante zomerwereld. Possenhofen hoorde bij de jeugd van de latere keizerin Elisabeth, bekend als Sisi. Ludwig II hield van het romantische Roseninsel en ontving gasten in het kleine paleis Casino. Onder water liggen resten van prehistorische paalwoningen die deel uitmaken van het UNESCO-werelderfgoed."
  }
};
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'DE',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase();if(!LANGS.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}});
 const t=T[lang],canonical=SITE+'/'+lang+SLUG;
 const alternates=LANGS.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\\n');
 const languageLinks=LANGS.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('');
 const breadcrumb='<nav aria-label="Breadcrumb" class="eyebrow"><span>'+esc(t.country)+'</span><span aria-hidden="true">›</span><span aria-current="page">Starnberger See</span></nav>';
 const jsonLd=[{'@context':'https://schema.org','@type':'LakeBodyOfWater','name':'Starnberger See','containedInPlace':{'@type':'AdministrativeArea','name':'Bavaria, Germany'},'description':t.description,'url':canonical,'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon}},{'@context':'https://schema.org','@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang},{'@type':'ListItem','position':2,'name':'Starnberger See','item':canonical}]}];
 const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.alt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${esc(t.alt)}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script>
<style>@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap;margin-bottom:26px}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER <span style="font-weight:500;color:#9aabb7">/ DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><p class="kicker">${esc(t.kicker)}</p><h1>Starnberger See</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} ↗</a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${esc(t.alt)}" width="${PHOTO.width}" height="${PHOTO.height}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">${PHOTO.author} / Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div><p class="photo-credit">Sources: ${SOURCES.map(url=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+new URL(url).hostname+'</a>').join(' · ')}</p></section></main><footer class="foot"><span>EUROPE EXPLORER · DISCOVER</span><a href="/">${esc(t.country)} ↗</a></footer></div></body></html>`;
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}});
}
