import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'
const SITE = 'https://europe-explorer.org'
const SLUG = '/places/italy/noto'
const CENTER = { lat: '36.8905', lon: '15.0713', zoom: '16' }
const PHOTO = { src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Noto%20Cathedral%20BW%202025-04-26%2011-08-40.jpg?width=1600', filePage: 'https://commons.wikimedia.org/wiki/File:Noto_Cathedral_BW_2025-04-26_11-08-40.jpg', author: 'Berthold Werner', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' }
const LANGS = {
  "cs": {
    "locale": "cs_IT",
    "title": "Noto – sicilské baroko, UNESCO a zlaté kamenné paláce | Europe Explorer",
    "description": "Objevte Noto na jihovýchodě Sicílie: katedrálu sv. Mikuláše, Palazzo Ducezio, Corso Vittorio Emanuele a barokní město UNESCO.",
    "kicker": "Noto – město, kde sicilské baroko září ve zlatém kameni",
    "lead": "Po zemětřesení roku 1693 vzniklo Noto znovu na pravidelných terasách zlatavého vápence. Jeho široké ulice, paláce a monumentální schodiště tvoří jeden z nejpůsobivějších obrazů sicilského baroka.",
    "storyTitle": "Barokní město vystavěné jako kamenné divadlo",
    "hook": "Staré Noto zničilo zemětřesení roku 1693 a nové město se zrodilo několik kilometrů jižněji, na svazích s pravidelným urbanistickým plánem. Architekti a stavitelé proměnili místní zlatavý vápenec v průčelí, balkony, sochy a široké schodiště, které dodnes působí jako scénografie městského života. Hlavní osou je Corso Vittorio Emanuele, jehož náměstí propojují katedrálu sv. Mikuláše, radnici Palazzo Ducezio a další barokní stavby. Katedrála dominuje Piazza Municipio a její monumentalita připomíná obnovu města po katastrofě; po zřícení kopule v roce 1996 byla znovu otevřena po rozsáhlé rekonstrukci v roce 2007. Noto je součástí UNESCO „Pozdně barokní města Val di Noto“, zapsaného roku 2002. V ulicích se velkolepá architektura střídá s každodenními kavárnami, řemeslnými obchody a výhledy na okolní krajinu. Město tak není jen souborem památek, ale harmonickým celkem, který se nejlépe poznává pomalou procházkou a pozorností k detailům.",
    "factLabel": "Věděli jste?",
    "fact": "Noto bylo po zemětřesení roku 1693 přestavěno na novém místě asi 10 kilometrů jižně od původního města a jeho historické centrum je součástí UNESCO od roku 2002.",
    "support": "Na mapě Europe Exploreru prozkoumejte katedrálu, barokní paláce, hlavní třídu i další místa kolem Nota.",
    "cta": "Prozkoumat město na mapě",
    "back": "Zpět na Europe Explorer",
    "tag": "MAPA OBJEVŮ",
    "tagline": "Místa, příběhy a nečekané objevy",
    "imageAlt": "Katedrála svatého Mikuláše v Notu se širokým schodištěm a barokními průčelími"
  },
  "de": {
    "locale": "de_IT",
    "title": "Noto – sizilianischer Barock, UNESCO und goldene Palastfassaden | Europe Explorer",
    "description": "Entdecken Sie Noto im Südosten Siziliens: die Kathedrale San Nicolò, Palazzo Ducezio, Corso Vittorio Emanuele und die UNESCO-Barockstadt.",
    "kicker": "Noto – wo sizilianischer Barock im goldenen Stein leuchtet",
    "lead": "Nach dem Erdbeben von 1693 wurde Noto auf regelmäßigen Terrassen aus hellem Kalkstein neu errichtet. Breite Straßen, Paläste und monumentale Treppen bilden eines der eindrucksvollsten Bilder des sizilianischen Barock.",
    "storyTitle": "Eine Barockstadt wie ein steinernes Theater",
    "hook": "Das alte Noto wurde beim Erdbeben von 1693 zerstört; die neue Stadt entstand einige Kilometer weiter südlich auf einem Hang mit planmäßig angelegten Straßen. Architekten und Handwerker verwandelten den goldfarbenen Kalkstein in Fassaden, Balkone, Skulpturen und breite Treppen, die bis heute wie eine Bühne des städtischen Lebens wirken. Die Hauptachse ist der Corso Vittorio Emanuele, dessen Plätze die Kathedrale San Nicolò, das Rathaus Palazzo Ducezio und weitere Barockbauten miteinander verbinden. Die Kathedrale beherrscht die Piazza Municipio und erinnert mit ihrer monumentalen Erscheinung an den Wiederaufbau nach der Katastrophe. Nach dem Einsturz der Kuppel 1996 wurde sie umfassend restauriert und 2007 wiedereröffnet. Noto gehört seit 2002 zum UNESCO-Welterbe „Spätbarocke Städte des Val di Noto“. In den Straßen wechseln prachtvolle Architektur, Cafés, kleine Geschäfte und Ausblicke auf die umliegende Landschaft einander ab. So ist die Stadt nicht nur eine Sammlung von Sehenswürdigkeiten, sondern ein harmonisches Ganzes, das sich am besten zu Fuß und mit Blick auf die Details entdecken lässt.",
    "factLabel": "Schon gewusst?",
    "fact": "Nach dem Erdbeben von 1693 wurde Noto rund zehn Kilometer südlich des ursprünglichen Ortes neu aufgebaut; die Altstadt gehört seit 2002 zum UNESCO-Welterbe.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Kathedrale, Barockpaläste, die Hauptstraße und weitere Orte rund um Noto.",
    "cta": "Stadt auf der Karte erkunden",
    "back": "Zurück zu Europe Explorer",
    "tag": "ENTDECKUNGSKARTE",
    "tagline": "Orte, Geschichten und unerwartete Entdeckungen",
    "imageAlt": "Kathedrale San Nicolò in Noto mit breiter Treppe und barocken Fassaden"
  },
  "en": {
    "locale": "en_IT",
    "title": "Noto – Sicilian Baroque, UNESCO heritage and golden stone palaces | Europe Explorer",
    "description": "Explore Noto in southeastern Sicily: the Cathedral of San Nicolò, Palazzo Ducezio, Corso Vittorio Emanuele and its UNESCO-listed Baroque centre.",
    "kicker": "Noto – where Sicilian Baroque glows in golden stone",
    "lead": "After the 1693 earthquake, Noto was rebuilt on orderly terraces of warm limestone. Its broad streets, palaces and monumental stairways create one of the most striking scenes of Sicilian Baroque.",
    "storyTitle": "A Baroque town arranged like a stone theatre",
    "hook": "The old town of Noto was destroyed in the earthquake of 1693, and a new city rose several kilometres to the south on sloping terraces laid out with a regular plan. Architects and craftspeople turned local golden limestone into façades, balconies, sculptures and broad staircases that still feel like a stage for civic life. The main axis is Corso Vittorio Emanuele, whose squares connect the Cathedral of San Nicolò, the town hall Palazzo Ducezio and other Baroque landmarks. The cathedral dominates Piazza Municipio, its monumental presence recalling the town’s rebirth after disaster. Following the collapse of its dome in 1996, it underwent major restoration and reopened in 2007. Noto forms part of the UNESCO World Heritage site “Late Baroque Towns of the Val di Noto,” inscribed in 2002. Along its streets, grand architecture gives way to cafés, artisan shops and views over the surrounding landscape. Noto is more than a collection of monuments: it is a harmonious urban ensemble best explored slowly, on foot, with an eye for detail.",
    "factLabel": "Did you know?",
    "fact": "After the 1693 earthquake, Noto was rebuilt about ten kilometres south of its original site; its historic centre joined the UNESCO World Heritage List in 2002.",
    "support": "Explore Noto’s cathedral, Baroque palaces, main avenue and nearby discoveries on the Europe Explorer map.",
    "cta": "Explore the city on the map",
    "back": "Back to Europe Explorer",
    "tag": "DISCOVERY MAP",
    "tagline": "Places, stories and unexpected discoveries",
    "imageAlt": "San Nicolò Cathedral in Noto with its grand staircase and Baroque façades"
  },
  "es": {
    "locale": "es_IT",
    "title": "Noto – barroco siciliano, UNESCO y palacios de piedra dorada | Europe Explorer",
    "description": "Descubre Noto, en el sureste de Sicilia: la catedral de San Nicolò, Palazzo Ducezio, Corso Vittorio Emanuele y su centro barroco UNESCO.",
    "kicker": "Noto – donde el barroco siciliano brilla en piedra dorada",
    "lead": "Tras el terremoto de 1693, Noto fue reconstruida sobre terrazas regulares de piedra caliza dorada. Sus avenidas, palacios y escalinatas monumentales forman una de las imágenes más impactantes del barroco siciliano.",
    "storyTitle": "Una ciudad barroca concebida como un teatro de piedra",
    "hook": "El antiguo Noto quedó destruido por el terremoto de 1693 y la nueva ciudad se levantó varios kilómetros al sur, sobre una ladera con un trazado urbano ordenado. Arquitectos y artesanos transformaron la piedra caliza dorada en fachadas, balcones, esculturas y amplias escalinatas que aún parecen un escenario para la vida urbana. El eje principal es Corso Vittorio Emanuele, cuyos espacios conectan la catedral de San Nicolò, el ayuntamiento Palazzo Ducezio y otros edificios barrocos. La catedral domina Piazza Municipio y su monumentalidad recuerda el renacimiento de la ciudad tras la catástrofe. Después del derrumbe de la cúpula en 1996, fue restaurada y reabrió en 2007. Noto forma parte del sitio UNESCO «Ciudades del barroco tardío del Val di Noto», inscrito en 2002. En sus calles, la arquitectura majestuosa se alterna con cafés, tiendas artesanales y vistas al paisaje circundante. No es solo un conjunto de monumentos, sino un escenario urbano armonioso que se disfruta caminando despacio y observando los detalles.",
    "factLabel": "¿Sabías que…?",
    "fact": "Tras el terremoto de 1693, Noto fue reconstruida unos diez kilómetros al sur de su emplazamiento original; su centro histórico es Patrimonio Mundial UNESCO desde 2002.",
    "support": "Explora en el mapa de Europe Explorer la catedral, los palacios barrocos, la avenida principal y otros lugares cercanos a Noto.",
    "cta": "Explorar la ciudad en el mapa",
    "back": "Volver a Europe Explorer",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "tagline": "Lugares, historias y descubrimientos inesperados",
    "imageAlt": "Catedral de San Nicolò en Noto con su gran escalinata y fachadas barrocas"
  },
  "fr": {
    "locale": "fr_IT",
    "title": "Noto – baroque sicilien, UNESCO et palais de pierre dorée | Europe Explorer",
    "description": "Découvrez Noto dans le sud-est de la Sicile : cathédrale San Nicolò, Palazzo Ducezio, Corso Vittorio Emanuele et centre baroque classé à l’UNESCO.",
    "kicker": "Noto – le baroque sicilien illuminé par la pierre dorée",
    "lead": "Après le séisme de 1693, Noto fut reconstruite sur des terrasses régulières de calcaire doré. Ses larges rues, palais et escaliers monumentaux composent l’un des plus beaux tableaux du baroque sicilien.",
    "storyTitle": "Une ville baroque mise en scène comme un théâtre de pierre",
    "hook": "L’ancienne Noto fut détruite par le séisme de 1693 et la nouvelle ville s’éleva plusieurs kilomètres plus au sud, sur un versant aménagé selon un plan régulier. Architectes et artisans transformèrent le calcaire doré local en façades, balcons, sculptures et grands escaliers qui semblent encore former une scène pour la vie urbaine. L’axe principal est le Corso Vittorio Emanuele, dont les places relient la cathédrale San Nicolò, l’hôtel de ville Palazzo Ducezio et d’autres édifices baroques. La cathédrale domine la Piazza Municipio et sa monumentalité évoque la renaissance de la ville après la catastrophe. Après l’effondrement de sa coupole en 1996, elle fut restaurée en profondeur et rouvrit en 2007. Noto fait partie du site UNESCO « Villes du baroque tardif du Val di Noto », inscrit en 2002. Dans les rues, l’architecture grandiose côtoie cafés, boutiques artisanales et vues sur la campagne environnante. Plus qu’un ensemble de monuments, Noto est un décor urbain harmonieux qui se découvre à pied, lentement, en prêtant attention aux détails.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Après le séisme de 1693, Noto fut reconstruite à environ dix kilomètres au sud de son site d’origine ; son centre historique est inscrit à l’UNESCO depuis 2002.",
    "support": "Explorez sur la carte Europe Explorer la cathédrale, les palais baroques, l’avenue principale et les environs de Noto.",
    "cta": "Explorer la ville sur la carte",
    "back": "Retour à Europe Explorer",
    "tag": "CARTE DE DÉCOUVERTE",
    "tagline": "Lieux, histoires et découvertes inattendues",
    "imageAlt": "Cathédrale San Nicolò à Noto avec son grand escalier et ses façades baroques"
  },
  "it": {
    "locale": "it_IT",
    "title": "Noto – barocco siciliano, UNESCO e palazzi di pietra dorata | Europe Explorer",
    "description": "Scopri Noto nel sud-est della Sicilia: la Cattedrale di San Nicolò, Palazzo Ducezio, Corso Vittorio Emanuele e il centro barocco UNESCO.",
    "kicker": "Noto – dove il barocco siciliano risplende nella pietra dorata",
    "lead": "Dopo il terremoto del 1693, Noto fu ricostruita su terrazze regolari di calcare dorato. Strade ampie, palazzi e scalinate monumentali creano una delle immagini più suggestive del barocco siciliano.",
    "storyTitle": "Una città barocca disegnata come un teatro di pietra",
    "hook": "La vecchia Noto fu distrutta dal terremoto del 1693 e la nuova città nacque alcuni chilometri più a sud, su un pendio con un impianto urbano regolare. Architetti e artigiani trasformarono il calcare dorato locale in facciate, balconi, sculture e ampie scalinate che ancora oggi sembrano una scenografia per la vita cittadina. L’asse principale è Corso Vittorio Emanuele, le cui piazze collegano la Cattedrale di San Nicolò, il municipio Palazzo Ducezio e altri edifici barocchi. La cattedrale domina Piazza Municipio e la sua monumentalità ricorda la rinascita della città dopo la catastrofe. Dopo il crollo della cupola nel 1996, fu restaurata e riaperta nel 2007. Noto fa parte del sito UNESCO «Città tardo barocche del Val di Noto», iscritto nel 2002. Lungo le strade, l’architettura grandiosa si alterna a caffè, botteghe artigiane e scorci sul paesaggio circostante. Noto non è soltanto un insieme di monumenti, ma un armonioso spazio urbano da scoprire a piedi, con calma e attenzione ai dettagli.",
    "factLabel": "Lo sapevi?",
    "fact": "Dopo il terremoto del 1693, Noto fu ricostruita circa dieci chilometri a sud del sito originario; il centro storico è patrimonio UNESCO dal 2002.",
    "support": "Esplora sulla mappa Europe Explorer la cattedrale, i palazzi barocchi, il corso principale e altri luoghi nei dintorni di Noto.",
    "cta": "Esplora la città sulla mappa",
    "back": "Torna a Europe Explorer",
    "tag": "MAPPA DELLE SCOPERTE",
    "tagline": "Luoghi, storie e scoperte inattese",
    "imageAlt": "Cattedrale di San Nicolò a Noto con la grande scalinata e le facciate barocche"
  },
  "nl": {
    "locale": "nl_IT",
    "title": "Noto – Siciliaanse barok, UNESCO en gouden stenen paleizen | Europe Explorer",
    "description": "Ontdek Noto in zuidoostelijk Sicilië: de kathedraal van San Nicolò, Palazzo Ducezio, Corso Vittorio Emanuele en het UNESCO-barokke centrum.",
    "kicker": "Noto – waar Siciliaanse barok schittert in gouden steen",
    "lead": "Na de aardbeving van 1693 werd Noto opnieuw gebouwd op regelmatige terrassen van goudkleurige kalksteen. Brede straten, paleizen en monumentale trappen vormen een van de indrukwekkendste beelden van de Siciliaanse barok.",
    "storyTitle": "Een barokstad als een stenen theater",
    "hook": "Het oude Noto werd verwoest door de aardbeving van 1693; de nieuwe stad verrees enkele kilometers zuidelijker op een helling met een regelmatig stratenplan. Architecten en ambachtslieden veranderden de goudkleurige kalksteen in gevels, balkons, beelden en brede trappen die nog altijd als een podium voor het stadsleven aanvoelen. De hoofdroute is Corso Vittorio Emanuele, waarvan de pleinen de kathedraal San Nicolò, het stadhuis Palazzo Ducezio en andere barokke gebouwen verbinden. De kathedraal domineert Piazza Municipio en haar monumentale uitstraling herinnert aan de wedergeboorte van de stad na de ramp. Na het instorten van de koepel in 1996 volgde een omvangrijke restauratie; in 2007 ging de kerk weer open. Noto maakt deel uit van het UNESCO-werelderfgoed „Late Barokke steden van de Val di Noto”, dat in 2002 werd ingeschreven. In de straten wisselen indrukwekkende architectuur, cafés, ambachtelijke winkels en uitzichten op het omliggende landschap elkaar af. Noto is meer dan een verzameling monumenten: het is een harmonieus stadsbeeld dat je het best langzaam te voet en met oog voor detail ontdekt.",
    "factLabel": "Wist je dat?",
    "fact": "Na de aardbeving van 1693 werd Noto ongeveer tien kilometer ten zuiden van de oorspronkelijke stad herbouwd; het historische centrum staat sinds 2002 op de UNESCO-lijst.",
    "support": "Verken op de Europe Explorer-kaart de kathedraal, barokke paleizen, de hoofdstraat en andere plekken rond Noto.",
    "cta": "Ontdek de stad op de kaart",
    "back": "Terug naar Europe Explorer",
    "tag": "ONTDEKKINGSKAART",
    "tagline": "Plekken, verhalen en onverwachte ontdekkingen",
    "imageAlt": "Kathedraal San Nicolò in Noto met de monumentale trap en barokke gevels"
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function notoBreadcrumb(lang) {
  const region = lang === 'cs' ? 'Sicílie' : lang === 'de' ? 'Sizilien' : lang === 'en' ? 'Sicily' : lang === 'es' ? 'Sicilia' : lang === 'fr' ? 'Sicile' : lang === 'it' ? 'Sicilia' : 'Sicilië'
  return '<a href="/">Europe Explorer</a> / <a href="/places/italy/sicilia">' + region + '</a> / <span aria-current="page">Noto</span>'
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'IT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = SUPPORTED.includes(String(params.lang || '').toLowerCase()) ? String(params.lang).toLowerCase() : null
  if (!lang) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const eyebrowParts = t.eyebrow.split(' · ')
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Noto', alternateName: ['Noto, Sicily', 'Noto, Italy'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Sicily' }, description: t.description, url: canonical },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: eyebrowParts[0], item: SITE + '/' + lang + '/places/italy' },
        { '@type': 'ListItem', position: 2, name: eyebrowParts[1], item: SITE + '/' + lang + '/places/italy/sicilia' },
        { '@type': 'ListItem', position: 3, name: 'Modica', item: canonical }
      ]
    }
  ]
  const relatedHtml = destinationDiscoveryHtml('it-noto', lang)
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><div class="crumb">${'<a href="/">Europe Explorer</a> / <a href="/places/italy/sicilia">' + (lang==='cs'?'Sicílie':lang==='de'?'Sizilien':lang==='en'?'Sicily':lang==='es'?'Sicilia':lang==='fr'?'Sicile':lang==='it'?'Sicilia':'Sicilië') + '</a> / <span aria-current="page">Noto</span>'}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Noto</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="960" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.hook)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${relatedHtml}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}