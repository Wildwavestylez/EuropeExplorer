import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/decin'
const CENTER = { lat: '50.77815', lon: '14.206498', zoom: '15' }
const REPRESENTATIVE = { lat: 50.78066, lon: 14.21346 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/e/e5/Z%C3%A1mek_v_D%C4%9B%C4%8D%C3%ADn%C4%9B.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Z%C3%A1mek_v_D%C4%9B%C4%8D%C3%ADn%C4%9B.jpg',
  author: 'Ondřej Brýdl',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const REGION = { cs: 'Severní Čechy', de: 'Nordböhmen', en: 'Northern Bohemia', es: 'Bohemia del Norte', fr: 'Bohême du Nord', it: 'Boemia settentrionale', nl: 'Noord-Bohemen' }
const COUNTRY = { cs: 'Česko', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Děčín – zámek nad Labem, Pastýřská stěna a brána do Českého Švýcarska | Europe Explorer",
    "description": "Objevte Děčín: město na Labi s dominantním zámkem nad soutokem řek, Tyršovým mostem, Pastýřskou stěnou a vstupem do Labského kaňonu.",
    "kicker": "Město, kde se řeka zařezává mezi skály",
    "lead": "Děčín vyrůstá v širokém labském údolí pod zámkem na skalním ostrohu. Na jedné straně řeky se zvedá historické sídlo Thunů, naproti němu Pastýřská stěna a za městem se Labe noří do pískovcového kaňonu.",
    "support": "Mapa Europe Exploreru vás zavede k děčínskému zámku, Tyršovu mostu, historickému centru i na protější břeh k Pastýřské stěně.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Město, které hlídá cestu po Labi",
    "story": "První písemná zmínka o Děčíně pochází z roku 993. Na skalním ostrohu vzniklo přemyslovské hradiště, které střežilo důležitou labskou obchodní cestu; později je nahradil kamenný hrad. Pod ním založil Přemysl Otakar II. královské město. Děčínský zámek se proměnil z obranného sídla v reprezentativní aristokratickou rezidenci. Výraznou stopu zde zanechal rod Thun-Hohensteinů, který zámek vlastnil až do roku 1932. Po desetiletích vojenského využívání přešel areál roku 1991 do majetku města a začala jeho obnova. K zámku vede monumentální Dlouhá jízda a na severní terase se rozkládá barokní Růžová zahrada se salou terrenou a glorietem. Pod zámkem se Labe setkává s Ploučnicí a naproti přes řeku vystupuje Pastýřská stěna. Právě zde vznikla v roce 2014 městská via ferrata, která dnes nabízí šestnáct zajištěných cest různé obtížnosti. Děčín je také městem mostů: Tyršův ocelový most byl otevřen roku 1933 a stal se prvním nýtovaným mostem svého druhu v tehdejším Československu. Dvě původně samostatná města, Děčín a Podmokly, se spojila až v roce 1942. Dnes je Děčín přirozenou branou do Českého Švýcarska a výchozím místem pro poznávání pískovcových stěn, vyhlídek i říční krajiny.",
    "factLabel": "Věděli jste?",
    "fact": "Děčín leží přibližně 135 metrů nad mořem a patří k nejníže položeným městům v Česku. Via ferrata na Pastýřské stěně byla otevřena v roce 2014; městský turistický portál dnes uvádí 16 různě obtížných cest.",
    "imageAlt": "Děčínský zámek na skalním ostrohu nad městem",
    "back": "Zpět na Česko"
  },
  "de": {
    "locale": "de_DE",
    "title": "Děčín – Schloss über der Elbe, Schäferwand und Tor zur Böhmischen Schweiz | Europe Explorer",
    "description": "Entdecken Sie Děčín mit Schloss, Tyrš-Brücke, Schäferwand und dem Eingang zum Elbsandsteingebirge.",
    "kicker": "Eine Stadt, in der sich der Fluss tief zwischen Felsen schneidet",
    "lead": "Děčín liegt im breiten Elbtal unter einem Schloss auf einem markanten Felsvorsprung. Gegenüber erhebt sich die Schäferwand; dahinter beginnt der eindrucksvolle Elbcanyon.",
    "support": "Die Europe-Explorer-Karte führt Sie zum Schloss Děčín, zur Tyrš-Brücke, in die Altstadt und über die Elbe zur Schäferwand.",
    "cta": "Auf der Karte erkunden",
    "storyTitle": "Eine Stadt, die den Elbweg bewachte",
    "story": "Die erste schriftliche Erwähnung der Siedlung stammt aus dem Jahr 993. Auf einem Felsvorsprung entstand eine Přemyslidenburg zum Schutz des wichtigen Handelswegs auf der Elbe; später wurde sie durch eine steinerne Burg ersetzt. Unterhalb gründete Přemysl Ottokar II. die königliche Stadt. Das Schloss entwickelte sich von einer Befestigung zu einer repräsentativen Adelsresidenz. Die Familie Thun-Hohenstein besaß es bis 1932. Nach Jahrzehnten militärischer Nutzung ging der Komplex 1991 in den Besitz der Stadt über und wurde restauriert. Die monumentale Lange Fahrt führt hinauf zum Schloss; auf der Nordterrasse liegt der barocke Rosengarten mit Sala terrena und Gloriette. Unterhalb mündet die Ploučnice in die Elbe, gegenüber erhebt sich die Schäferwand. Dort wurde 2014 ein Klettersteig eröffnet, der inzwischen sechzehn gesicherte Routen umfasst. Die Tyrš-Stahlbrücke wurde 1933 eröffnet und war die erste genietete Brücke ihrer Art in der damaligen Tschechoslowakei. Děčín und Podmokly wurden erst 1942 vereinigt. Heute ist Děčín ein natürlicher Ausgangspunkt für Ausflüge in die Böhmische Schweiz.",
    "factLabel": "Schon gewusst?",
    "fact": "Děčín liegt etwa 135 Meter über dem Meeresspiegel. Der Klettersteig an der Schäferwand wurde 2014 eröffnet; das städtische Tourismusportal nennt inzwischen 16 Routen.",
    "imageAlt": "Das Schloss Děčín auf einem Felsvorsprung über der Stadt",
    "back": "Zurück nach Tschechien"
  },
  "en": {
    "locale": "en_US",
    "title": "Děčín – castle above the Elbe, Shepherd’s Wall and gateway to Bohemian Switzerland | Europe Explorer",
    "description": "Discover Děčín, an Elbe town with a landmark castle, Tyrš Bridge, Shepherd’s Wall and the entrance to the Elbe canyon.",
    "kicker": "A town where the river cuts between towering rocks",
    "lead": "Děčín spreads through a broad valley beneath a castle perched on a rocky spur. Opposite stands Shepherd’s Wall, while beyond the town the Elbe enters a dramatic sandstone canyon.",
    "support": "The Europe Explorer map takes you to Děčín Castle, Tyrš Bridge, the historic centre and across the river to Shepherd’s Wall.",
    "cta": "Explore on the map",
    "storyTitle": "A town guarding the route along the Elbe",
    "story": "The settlement was first mentioned in writing in 993. A Přemyslid stronghold stood on the rocky promontory to guard the important trading route along the Elbe; it was later replaced by a stone castle. Below it, Přemysl Otakar II founded a royal town. Děčín Castle evolved from a defensive seat into an aristocratic residence. The Thun-Hohenstein family owned it until 1932. After decades of military use, the complex passed to the town in 1991 and restoration began. The monumental Long Ride leads up to the castle, while the northern terrace holds a Baroque Rose Garden with a sala terrena and belvedere. Below the castle, the Ploučnice joins the Elbe; across the river, Shepherd’s Wall rises above the waterfront. A town via ferrata opened there in 2014 and has grown to sixteen protected routes. The steel Tyrš Bridge opened in 1933 and was the first riveted bridge of its kind in what was then Czechoslovakia. The formerly separate towns of Děčín and Podmokly merged only in 1942. Today Děčín is a natural gateway to Bohemian Switzerland.",
    "factLabel": "Did you know?",
    "fact": "Děčín lies at about 135 metres above sea level, making it one of Czechia’s lowest-lying towns. The via ferrata on Shepherd’s Wall opened in 2014 and now has 16 routes.",
    "imageAlt": "Děčín Castle perched on a rocky promontory above the town",
    "back": "Back to Czechia"
  },
  "es": {
    "locale": "es_ES",
    "title": "Děčín – castillo sobre el Elba, Muro del Pastor y puerta a la Suiza Checa | Europe Explorer",
    "description": "Descubre Děčín, ciudad del Elba con castillo, puente Tyrš, Muro del Pastor y entrada al cañón del Elba.",
    "kicker": "Una ciudad donde el río se abre paso entre las rocas",
    "lead": "Děčín se extiende por un amplio valle bajo un castillo situado sobre un espolón rocoso. Enfrente se eleva el Muro del Pastor y más allá el Elba se adentra en un cañón de arenisca.",
    "support": "El mapa de Europe Explorer te lleva al castillo, al puente Tyrš, al centro histórico y al Muro del Pastor.",
    "cta": "Explorar en el mapa",
    "storyTitle": "La ciudad que vigilaba la ruta del Elba",
    "story": "La primera mención escrita de Děčín data de 993. En un promontorio rocoso se levantó una fortaleza de los Přemyslidas para proteger la ruta comercial del río; más tarde fue sustituida por un castillo de piedra. Debajo, Přemysl Otakar II fundó una ciudad real. El castillo pasó de fortaleza defensiva a residencia aristocrática y perteneció a la familia Thun-Hohenstein hasta 1932. Tras décadas de uso militar, el conjunto pasó a la ciudad en 1991 y comenzó su restauración. La monumental Dlouhá jízda conduce al castillo y en la terraza norte se encuentra el jardín barroco de las Rosas. Bajo el castillo, el Ploučnice desemboca en el Elba; al otro lado se eleva el Muro del Pastor. Allí se inauguró en 2014 una vía ferrata urbana que hoy cuenta con dieciséis recorridos equipados. El puente de acero Tyrš se abrió en 1933 y fue el primer puente remachado de su tipo en la entonces Checoslovaquia. Děčín y Podmokly se unieron en 1942. Hoy la ciudad es una puerta natural a la Suiza Checa.",
    "factLabel": "¿Sabías que…?",
    "fact": "Děčín se encuentra a unos 135 metros sobre el nivel del mar. La vía ferrata del Muro del Pastor abrió en 2014 y el portal turístico municipal enumera 16 recorridos.",
    "imageAlt": "El castillo de Děčín sobre un espolón rocoso que domina la ciudad",
    "back": "Volver a Chequia"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Děčín – château au-dessus de l’Elbe, mur du Berger et porte de la Suisse bohémienne | Europe Explorer",
    "description": "Découvrez Děčín, ville de l’Elbe dominée par un château, le pont Tyrš, le mur du Berger et le canyon de l’Elbe.",
    "kicker": "Une ville où le fleuve s’enfonce entre les falaises",
    "lead": "Děčín s’étend dans une large vallée sous un château posé sur un éperon rocheux. En face se dresse le mur du Berger ; au-delà, l’Elbe pénètre dans un canyon de grès.",
    "support": "La carte Europe Explorer vous conduit au château, au pont Tyrš, au centre historique et sur l’autre rive jusqu’au mur du Berger.",
    "cta": "Explorer sur la carte",
    "storyTitle": "La ville qui surveillait la route de l’Elbe",
    "story": "La première mention écrite de Děčín date de 993. Une forteresse des Přemyslides fut construite sur l’éperon rocheux pour protéger la route commerciale de l’Elbe, puis remplacée par un château de pierre. En contrebas, Přemysl Otakar II fonda une ville royale. Le château devint une résidence aristocratique et appartint à la famille Thun-Hohenstein jusqu’en 1932. Après des décennies d’utilisation militaire, le domaine revint à la ville en 1991 et sa restauration commença. La monumentale Longue Allée mène au château ; sur la terrasse nord se trouve le jardin baroque des Roses. Au pied du château, la Ploučnice rejoint l’Elbe ; sur l’autre rive s’élève le mur du Berger. Une via ferrata urbaine y fut ouverte en 2014 et compte aujourd’hui seize itinéraires. Le pont métallique Tyrš fut inauguré en 1933 et devint le premier pont riveté de ce type dans l’ancienne Tchécoslovaquie. Děčín et Podmokly ne furent réunies qu’en 1942. Aujourd’hui, Děčín constitue une porte naturelle vers la Suisse bohémienne.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Děčín se situe à environ 135 mètres d’altitude. La via ferrata du mur du Berger a ouvert en 2014 ; le portail touristique municipal recense 16 itinéraires.",
    "imageAlt": "Le château de Děčín perché sur un éperon rocheux au-dessus de la ville",
    "back": "Retour en Tchéquie"
  },
  "it": {
    "locale": "it_IT",
    "title": "Děčín – castello sull’Elba, Parete del Pastore e porta della Svizzera Boema | Europe Explorer",
    "description": "Scopri Děčín, città sull’Elba con castello, ponte Tyrš, Parete del Pastore e canyon dell’Elba.",
    "kicker": "La città dove il fiume si apre la strada tra le rocce",
    "lead": "Děčín si distende in un’ampia valle sotto il castello costruito su uno sperone roccioso. Di fronte si innalza la Parete del Pastore e oltre la città l’Elba entra in un canyon di arenaria.",
    "support": "La mappa di Europe Explorer ti conduce al castello, al ponte Tyrš, al centro storico e alla Parete del Pastore.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "La città che sorvegliava la via dell’Elba",
    "story": "La prima menzione scritta di Děčín risale al 993. Sul promontorio roccioso fu costruita una fortezza dei Přemyslidi per proteggere la rotta commerciale lungo l’Elba; in seguito venne sostituita da un castello in pietra. Ai suoi piedi Přemysl Otakar II fondò una città reale. Il castello divenne una residenza aristocratica e appartenne alla famiglia Thun-Hohenstein fino al 1932. Dopo decenni di uso militare, il complesso passò alla città nel 1991 e iniziò il restauro. La monumentale Lunga Passeggiata conduce al castello; sulla terrazza settentrionale si trova il giardino barocco delle Rose. Sotto il castello la Ploučnice confluisce nell’Elba e sulla riva opposta si innalza la Parete del Pastore. Qui nel 2014 è stata inaugurata una via ferrata urbana che oggi comprende sedici percorsi. Il ponte d’acciaio Tyrš fu inaugurato nel 1933 e fu il primo ponte rivettato del suo genere nell’allora Cecoslovacchia. Děčín e Podmokly furono unite soltanto nel 1942. Oggi Děčín è una porta naturale verso la Svizzera Boema.",
    "factLabel": "Lo sapevi?",
    "fact": "Děčín si trova a circa 135 metri sul livello del mare. La via ferrata sulla Parete del Pastore è stata aperta nel 2014 e oggi comprende 16 percorsi.",
    "imageAlt": "Il castello di Děčín arroccato su uno sperone roccioso sopra la città",
    "back": "Torna in Cechia"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Děčín – kasteel boven de Elbe, Herderswand en toegangspoort tot Boheems Zwitserland | Europe Explorer",
    "description": "Ontdek Děčín, een Elbestad met kasteel, Tyrš-brug, Herderswand en de ingang van de Elbekloof.",
    "kicker": "Een stad waar de rivier zich tussen hoge rotsen wringt",
    "lead": "Děčín ligt in een brede Elbevallei onder een kasteel op een rotsachtige uitloper. Aan de overkant rijst de Herderswand op en buiten de stad snijdt de Elbe een indrukwekkende zandsteenkloof uit.",
    "support": "De kaart van Europe Explorer brengt je naar kasteel Děčín, de Tyrš-brug, het historische centrum en de Herderswand.",
    "cta": "Verken op de kaart",
    "storyTitle": "De stad die de route over de Elbe bewaakte",
    "story": "De nederzetting werd voor het eerst schriftelijk vermeld in 993. Op de rotsachtige uitloper verrees een Přemyslidenburcht om de handelsroute over de Elbe te bewaken; later werd deze vervangen door een stenen kasteel. Daaronder stichtte Přemysl Otakar II een koninklijke stad. Het kasteel werd een adellijke residentie en was tot 1932 eigendom van de familie Thun-Hohenstein. Na tientallen jaren militair gebruik kwam het complex in 1991 in handen van de stad en begon de restauratie. De monumentale Lange Rit voert naar het kasteel; op het noordelijke terras ligt de barokke Rozentuin. Onder het kasteel mondt de Ploučnice uit in de Elbe en aan de overkant verheft zich de Herderswand. Daar werd in 2014 een via ferrata geopend, die inmiddels zestien beveiligde routes telt. De stalen Tyrš-brug werd in 1933 geopend en was de eerste geklonken brug van dit type in het toenmalige Tsjechoslowakije. Děčín en Podmokly werden pas in 1942 samengevoegd. Tegenwoordig is Děčín een natuurlijke toegangspoort tot Boheems Zwitserland.",
    "factLabel": "Wist je dat?",
    "fact": "Děčín ligt op ongeveer 135 meter boven zeeniveau. De via ferrata op de Herderswand opende in 2014 en telt inmiddels 16 routes.",
    "imageAlt": "Kasteel Děčín op een rotsachtige uitloper boven de stad",
    "back": "Terug naar Tsjechië"
  }
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char])
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view:'map', country:'CZ', lat:CENTER.lat, lon:CENTER.lon, zoom:CENTER.zoom, lang })
  return '/?' + params.toString()
}
export async function onRequestGet({ params }) {
  const lang = SUPPORTED.includes(String(params.lang || '').toLowerCase()) ? String(params.lang).toLowerCase() : null
  if (!lang) return new Response('Not found', { status:404, headers:{'content-type':'text/plain; charset=utf-8'} })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const region = regionRegistry.regions.find(item => item.id === 'cz-north-bohemia')
  const regionIsLinkable = region && region.record_status === 'active' && ['source_implemented','published'].includes(region.publication_status) && region.source_file && region.route && region.supported_languages.includes(lang)
  const regionUrl = regionIsLinkable ? SITE + '/' + lang + region.route : null
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumbItems = [
    { '@type':'ListItem', position:1, name:COUNTRY[lang], item:SITE + '/' + lang + '/places/czechia' },
    ...(regionIsLinkable ? [{ '@type':'ListItem', position:2, name:REGION[lang], item:regionUrl }] : []),
    { '@type':'ListItem', position:regionIsLinkable ? 3 : 2, name:'Děčín', item:canonical }
  ]
  const jsonLd = [
    { '@context':'https://schema.org', '@type':'City', name:'Děčín', alternateName:['Tetschen','Decin'], containedInPlace:{ '@type':'AdministrativeArea', name:'Ústecký kraj, Czechia' }, description:t.description, url:canonical, geo:{ '@type':'GeoCoordinates', latitude:REPRESENTATIVE.lat, longitude:REPRESENTATIVE.lon } },
    { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:breadcrumbItems }
  ]
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.related{padding:38px clamp(22px,5.5vw,90px) 54px;border-top:1px solid #263647}.related-inner{max-width:1180px;margin:0 auto}.related h2{font:700 clamp(22px,3vw,32px) Manrope,sans-serif;color:#f4f1e9;margin:0 0 10px}.related-intro{color:#aab8c2;line-height:1.7;margin:0 0 22px}.related-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.related-card{display:block;padding:18px;border:1px solid #34495b;border-radius:10px;background:#142437;color:#eef2f4;text-decoration:none;min-width:0}.related-card strong{display:block;margin-bottom:7px}.related-card span{display:block;color:#aab8c2;font-size:13px;line-height:1.55}.related-card small{display:block;margin-top:12px;color:#e5a45f;font:11px monospace}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}.related-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.related-grid{grid-template-columns:1fr}}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:520px){.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span>${regionIsLinkable ? '<a href="/' + lang + region.route + '">' + escapeHtml(REGION[lang]) + '</a><span aria-hidden="true">›</span>' : ''}<span aria-current="page">Děčín</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Děčín</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="3048" height="2032" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'} })
}
