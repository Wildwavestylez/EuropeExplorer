import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/terezin'
const NAME = 'Terezín'
const CENTER = { lat: '50.51072', lon: '14.14971', zoom: '15' }
const DESTINATION = { lat: 50.5107181, lon: 14.1497106 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Terez%C3%ADn_Mal%C3%A1_pevnost_br%C3%A1na_1.jpg?width=1600',
  filePage: 'https://commons.wikimedia.org/wiki/File:Terez%C3%ADn_Mal%C3%A1_pevnost_br%C3%A1na_1.jpg',
  author: 'VitVit / Wikimedia Commons',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const COUNTRY = { cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const region = regionRegistry.regions.find(item => item.id === 'cz-north-bohemia')
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Terezín – pevnostní město, Památník Terezín a historie ghetta | Europe Explorer",
    "description": "Poznejte Terezín: výjimečné pevnostní město, Malou pevnost, Muzeum ghetta a pietní místa připomínající oběti nacistické perzekuce.",
    "kicker": "Pevnostní město a místo paměti",
    "lead": "Terezín spojuje mimořádnou pevnostní architekturu s jednou z nejzávažnějších kapitol moderních dějin. Jeho Hlavní a Malá pevnost dnes uchovávají paměť obětí nacistické perzekuce.",
    "support": "Na mapě Europe Exploreru prozkoumejte pevnostní město, Památník Terezín i další místa v okolí soutoku Ohře a Labe.",
    "cta": "Prozkoumat Terezín na mapě",
    "storyTitle": "Pevnost, která se stala místem paměti",
    "factLabel": "Terezín a UNESCO",
    "fact": "Pevnostní města Terezín a Josefov byla 18. listopadu 2026 zařazena na předběžný seznam UNESCO. Nejde zatím o zápis na Seznam světového dědictví.",
    "imageAlt": "Hlavní vstupní brána Malé pevnosti v Terezíně",
    "back": "Zpět na Europe Explorer",
    "historyNote": "Důležité rozlišení: koncentrační tábor Litoměřice byl samostatným areálem mimo Terezín. Není totožný s židovským ghettem v Hlavní pevnosti ani s věznicí gestapa v Malé pevnosti."
  },
  "de": {
    "locale": "de_DE",
    "title": "Terezín (Theresienstadt) – Festungsstadt und Gedenkstätte | Europe Explorer",
    "description": "Entdecken Sie Terezín: die historische Festungsstadt, die Kleine Festung, das Ghetto-Museum und die Gedenkstätte für die Opfer der NS-Verfolgung.",
    "kicker": "Historische Festungsstadt und Ort des Gedenkens",
    "lead": "Terezín verbindet außergewöhnliche Festungsarchitektur mit einem der dunkelsten Kapitel der europäischen Geschichte. Haupt- und Kleine Festung bewahren heute die Erinnerung an die Opfer der NS-Verfolgung.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Festungsstadt, die Gedenkstätte Terezín und weitere Orte am Zusammenfluss von Eger und Elbe.",
    "cta": "Terezín auf der Karte entdecken",
    "storyTitle": "Eine Festungsstadt wird zum Ort des Gedenkens",
    "factLabel": "Terezín und die UNESCO",
    "fact": "Die Festungsstädte Terezín und Josefov wurden am 18. November 2026 in die UNESCO-Vorschlagsliste aufgenommen. Das ist noch keine Eintragung in die Welterbeliste.",
    "imageAlt": "Haupteingang der Kleinen Festung in Terezín",
    "back": "Zurück zu Europe Explorer",
    "historyNote": "Wichtige Unterscheidung: Das Konzentrationslager Leitmeritz befand sich an einem eigenen Standort außerhalb von Terezín. Es war weder das jüdische Ghetto in der Hauptfestung noch das Gestapo-Gefängnis in der Kleinen Festung."
  },
  "en": {
    "locale": "en_GB",
    "title": "Terezín (Theresienstadt) – fortress town and memorial | Europe Explorer",
    "description": "Discover Terezín: its remarkable fortress town, the Small Fortress, Ghetto Museum and memorial sites commemorating victims of Nazi persecution.",
    "kicker": "A historic fortress town and place of remembrance",
    "lead": "Terezín brings remarkable military architecture together with one of the gravest chapters of modern European history. Its Main and Small Fortresses preserve the memory of victims of Nazi persecution.",
    "support": "Explore the fortress town, Terezín Memorial and other places near the confluence of the Ohře and Elbe rivers on the Europe Explorer map.",
    "cta": "Explore Terezín on the map",
    "storyTitle": "A fortress town transformed into a place of remembrance",
    "factLabel": "Terezín and UNESCO",
    "fact": "The fortress towns of Terezín and Josefov were added to UNESCO’s Tentative List on 18 November 2026. This is not yet an inscription on the World Heritage List.",
    "imageAlt": "Main entrance gate of the Small Fortress in Terezín",
    "back": "Back to Europe Explorer",
    "historyNote": "An important distinction: the Litoměřice concentration camp was a separate site outside Terezín. It was not the Jewish ghetto in the Main Fortress or the Gestapo prison in the Small Fortress."
  },
  "es": {
    "locale": "es_ES",
    "title": "Terezín (Theresienstadt) – ciudad fortificada y memorial | Europe Explorer",
    "description": "Descubre Terezín: su singular ciudad fortificada, la Pequeña Fortaleza, el Museo del Gueto y los lugares de memoria de las víctimas del nazismo.",
    "kicker": "Ciudad fortificada histórica y lugar de memoria",
    "lead": "Terezín reúne una arquitectura militar excepcional y uno de los capítulos más graves de la historia europea contemporánea. Sus fortalezas Principal y Pequeña conservan la memoria de las víctimas de la persecución nazi.",
    "support": "Explora en el mapa de Europe Explorer la ciudad fortificada, el Memorial de Terezín y otros lugares cerca de la confluencia del Ohře y el Elba.",
    "cta": "Explorar Terezín en el mapa",
    "storyTitle": "Una ciudad fortificada convertida en lugar de memoria",
    "factLabel": "Terezín y la UNESCO",
    "fact": "Las ciudades fortificadas de Terezín y Josefov fueron incluidas en la Lista Indicativa de la UNESCO el 18 de noviembre de 2026. Aún no forman parte de la Lista del Patrimonio Mundial.",
    "imageAlt": "Entrada principal de la Pequeña Fortaleza de Terezín",
    "back": "Volver a Europe Explorer",
    "historyNote": "Una distinción importante: el campo de concentración de Litoměřice era un recinto separado fuera de Terezín. No era el gueto judío de la Fortaleza Principal ni la prisión de la Gestapo en la Pequeña Fortaleza."
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Terezín (Theresienstadt) – ville fortifiée et mémorial | Europe Explorer",
    "description": "Découvrez Terezín : sa remarquable ville fortifiée, la petite forteresse, le musée du ghetto et les lieux de mémoire des victimes de la persécution nazie.",
    "kicker": "Ville fortifiée historique et lieu de mémoire",
    "lead": "Terezín associe une architecture militaire remarquable à l’un des chapitres les plus sombres de l’histoire européenne moderne. Ses forteresses principale et petite préservent la mémoire des victimes de la persécution nazie.",
    "support": "Explorez sur la carte Europe Explorer la ville fortifiée, le Mémorial de Terezín et les lieux proches du confluent de l’Ohře et de l’Elbe.",
    "cta": "Explorer Terezín sur la carte",
    "storyTitle": "Une ville fortifiée devenue lieu de mémoire",
    "factLabel": "Terezín et l’UNESCO",
    "fact": "Les villes fortifiées de Terezín et Josefov ont été ajoutées à la liste indicative de l’UNESCO le 18 novembre 2026. Elles ne sont pas encore inscrites sur la Liste du patrimoine mondial.",
    "imageAlt": "Entrée principale de la petite forteresse de Terezín",
    "back": "Retour à Europe Explorer",
    "historyNote": "Une distinction essentielle : le camp de concentration de Litoměřice se trouvait sur un site distinct, à l’extérieur de Terezín. Il ne s’agissait ni du ghetto juif de la forteresse principale ni de la prison de la Gestapo dans la petite forteresse."
  },
  "it": {
    "locale": "it_IT",
    "title": "Terezín (Theresienstadt) – città-fortezza e memoriale | Europe Explorer",
    "description": "Scopri Terezín: la sua città-fortezza, la Piccola Fortezza, il Museo del Ghetto e i luoghi della memoria delle vittime della persecuzione nazista.",
    "kicker": "Città-fortezza storica e luogo della memoria",
    "lead": "Terezín unisce un’architettura militare eccezionale a uno dei capitoli più dolorosi della storia europea moderna. La Fortezza Principale e la Piccola Fortezza custodiscono la memoria delle vittime della persecuzione nazista.",
    "support": "Esplora sulla mappa di Europe Explorer la città-fortezza, il Memoriale di Terezín e altri luoghi vicino alla confluenza tra Ohře ed Elba.",
    "cta": "Esplora Terezín sulla mappa",
    "storyTitle": "Una città-fortezza diventata luogo della memoria",
    "factLabel": "Terezín e l’UNESCO",
    "fact": "Le città-fortezza di Terezín e Josefov sono state inserite nella Lista propositiva dell’UNESCO il 18 novembre 2026. Non sono ancora iscritte nella Lista del Patrimonio Mondiale.",
    "imageAlt": "Ingresso principale della Piccola Fortezza di Terezín",
    "back": "Torna a Europe Explorer",
    "historyNote": "Una distinzione importante: il campo di concentramento di Litoměřice si trovava in un sito separato fuori da Terezín. Non era il ghetto ebraico della Fortezza Principale né la prigione della Gestapo nella Piccola Fortezza."
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Terezín (Theresienstadt) – vestingstad en herdenkingsplaats | Europe Explorer",
    "description": "Ontdek Terezín: de bijzondere vestingstad, de Kleine Vesting, het Gettomuseum en gedenkplaatsen voor de slachtoffers van de nazivervolging.",
    "kicker": "Historische vestingstad en plaats van herinnering",
    "lead": "Terezín verenigt bijzondere vestingarchitectuur met een van de zwaarste hoofdstukken uit de moderne Europese geschiedenis. De Hoofdfestung en Kleine Vesting bewaren de herinnering aan de slachtoffers van de nazivervolging.",
    "support": "Ontdek op de Europe-Explorer-kaart de vestingstad, het Terezín-monument en andere plekken bij de samenvloeiing van de Ohře en de Elbe.",
    "cta": "Ontdek Terezín op de kaart",
    "storyTitle": "Een vestingstad wordt een plaats van herinnering",
    "factLabel": "Terezín en UNESCO",
    "fact": "De vestingsteden Terezín en Josefov zijn op 18 november 2026 toegevoegd aan de voorlopige UNESCO-lijst. Ze staan nog niet op de Werelderfgoedlijst.",
    "imageAlt": "Hoofdingang van de Kleine Vesting in Terezín",
    "back": "Terug naar Europe Explorer",
    "historyNote": "Een belangrijk onderscheid: het concentratiekamp Litoměřice lag op een afzonderlijke locatie buiten Terezín. Het was niet het Joodse getto in de Hoofdfestung en ook niet de Gestapo-gevangenis in de Kleine Vesting."
  }
}
const STORIES = {
  "cs": "Terezín vznikl od roku 1780 z rozhodnutí císaře Josefa II. jako pevnostní město chránící severní přístup do Čech. Hlavní pevnost byla plánovaným městem s kasárnami i civilními domy; Malá pevnost tvořila samostatnou část obranného komplexu. Za nacistické okupace se obě místa stala nástroji pronásledování: v Malé pevnosti zřídilo gestapo roku 1940 policejní věznici, zatímco v Hlavní pevnosti vzniklo v listopadu 1941 židovské ghetto. Odtud nacisté deportovali vězněné do dalších ghett a koncentračních táborů a Terezín využívali také k propagandě, která měla skrýt skutečné podmínky. Dnešní Památník Terezín připomíná oběti v Malé pevnosti, Muzeu ghetta, Magdeburských kasárnách i na dalších pietních místech. Město si zároveň uchovalo výjimečný půdorys a rozsáhlý systém opevnění.",
  "de": "Kaiser Joseph II. ließ Terezín ab 1780 als Festungsstadt zum Schutz Böhmens errichten. Haupt- und Kleine Festung bildeten die Anlage. Unter der NS-Besatzung wurden beide Orte zu Stätten der Verfolgung: 1940 richtete die Prager Gestapo in der Kleinen Festung ein Polizeigefängnis ein; im November 1941 entstand in der Hauptfestung das jüdische Ghetto Theresienstadt. Von dort deportierten die Nationalsozialisten Menschen in andere Ghettos und Konzentrationslager. Terezín diente zugleich der NS-Propaganda, die das tatsächliche Leid verschleiern sollte. Die Gedenkstätte erinnert heute in der Kleinen Festung, im Ghetto-Museum, in den Magdeburger Kasernen und an weiteren Orten an die Opfer. Der besondere Stadtgrundriss und die Befestigungsanlagen sind bis heute erhalten.",
  "en": "Emperor Joseph II ordered Terezín built from 1780 as a fortified town guarding Bohemia's northern approach. The Main Fortress formed the town; the Small Fortress was a separate part of the complex. Under Nazi occupation, both became places of persecution: the Prague Gestapo established a police prison in the Small Fortress in 1940, while a Jewish ghetto was created in the Main Fortress in November 1941. From there, prisoners were deported to other ghettos and concentration camps. The Nazis also used Terezín for propaganda to disguise the reality of imprisonment. Today the Terezín Memorial commemorates victims at the Small Fortress, Ghetto Museum, Magdeburg Barracks and other memorial sites. The town retains its distinctive plan and extensive fortifications.",
  "es": "El emperador José II ordenó construir Terezín desde 1780 como ciudad fortificada para proteger el norte de Bohemia. La Fortaleza Principal formaba la ciudad; la Pequeña Fortaleza era una parte separada del complejo. Bajo la ocupación nazi, ambos lugares se convirtieron en espacios de persecución: la Gestapo de Praga instaló una prisión en la Pequeña Fortaleza en 1940 y, en noviembre de 1941, se creó el gueto judío en la Fortaleza Principal. Desde allí, los nazis deportaron a los prisioneros a otros guetos y campos de concentración. También utilizaron Terezín para propaganda que ocultaba la realidad. Hoy, el Memorial recuerda a las víctimas en la Pequeña Fortaleza, el Museo del Gueto, los Cuarteles de Magdeburgo y otros lugares. La ciudad conserva su trazado y sus fortificaciones.",
  "fr": "Joseph II fonda Terezín en 1780 comme ville fortifiée au nord de la Bohême. La forteresse principale formait la ville ; la petite était un ouvrage distinct. Sous l’occupation nazie, les deux lieux devinrent des sites de persécution : en 1940, la Gestapo de Prague établit une prison dans la petite forteresse et, en novembre 1941, le ghetto juif fut créé dans la forteresse principale. De là, les nazis déportèrent les détenus vers d’autres ghettos et camps de concentration. Terezín fut aussi utilisé par la propagande nazie pour masquer la réalité. Aujourd’hui, le Mémorial rappelle les victimes dans la petite forteresse, au musée du ghetto, dans les casernes de Magdebourg et sur d’autres lieux de mémoire. La ville conserve son plan urbain et ses fortifications.",
  "it": "Giuseppe II fece costruire Terezín dal 1780 come città-fortezza a difesa del nord della Boemia. La Fortezza Principale formava la città; la Piccola Fortezza era una parte distinta del complesso. Durante l’occupazione nazista, entrambi divennero luoghi di persecuzione: nel 1940 la Gestapo di Praga istituì una prigione nella Piccola Fortezza e, nel novembre 1941, nella Fortezza Principale fu creato il ghetto ebraico. Da qui i nazisti deportarono i prigionieri verso altri ghetti e campi di concentramento. Terezín fu usata anche per la propaganda, che nascondeva la realtà. Oggi il Memoriale ricorda le vittime nella Piccola Fortezza, nel Museo del Ghetto, nelle Caserme di Magdeburgo e in altri luoghi commemorativi. La città conserva il suo impianto urbano e le fortificazioni.",
  "nl": "Keizer Jozef II liet Terezín vanaf 1780 bouwen als vestingstad ter verdediging van Noord-Bohemen. De Hoofdfestung vormde de stad; de Kleine Vesting was een afzonderlijk deel van het complex. Tijdens de nazi-bezetting werden beide plaatsen van vervolging: in 1940 richtte de Gestapo uit Praag in de Kleine Vesting een politiegevangenis in en in november 1941 werd in de Hoofdfestung het Joodse getto ingesteld. Van daaruit deporteerden de nazi's gevangenen naar andere getto's en concentratiekampen. Terezín werd ook voor propaganda gebruikt om de werkelijkheid te verhullen. Het Terezín-monument herdenkt de slachtoffers in de Kleine Vesting, het Gettomuseum, de Magdeburgse kazerne en andere gedenkplaatsen. De stad heeft haar bijzondere stadsplan en vestingwerken behouden."
}

function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'CZ',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 if(!region||region.record_status!=='active'||!['source_implemented','published'].includes(region.publication_status))return new Response('Not found',{status:404})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG,regionUrl=SITE+'/'+lang+region.route,regionName=region.localized_names?.[lang]||region.name
 const breadcrumbItems=[
  {'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/czechia'},
  {'@type':'ListItem',position:2,name:regionName,item:regionUrl},
  {'@type':'ListItem',position:3,name:NAME,item:canonical}
 ]
 const jsonLd=[
  {'@context':'https://schema.org','@type':'City',name:NAME,alternateName:['Theresienstadt'],description:t.description,url:canonical,image:PHOTO.src,geo:{'@type':'GeoCoordinates',latitude:DESTINATION.lat,longitude:DESTINATION.lon}},
  {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:breadcrumbItems}
 ]
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const discoveryHtml=await destinationDiscoveryHtml(lang,'cz-terezin')
 const html=[
 '<!doctype html>','<html lang="'+lang+'">','<head>',
 '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
 '<title>'+escapeHtml(t.title)+'</title><meta name="description" content="'+escapeHtml(t.description)+'">',
 '<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'+alternates,
 '<meta name="robots" content="index,follow,max-image-preview:large">',
 '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+escapeHtml(t.title)+'"><meta property="og:description" content="'+escapeHtml(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:secure_url" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+escapeHtml(t.imageAlt)+'">',
 '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+PHOTO.src+'"><meta name="twitter:image:alt" content="'+escapeHtml(t.imageAlt)+'">',
 '<script type="application/ld+json">'+JSON.stringify(jsonLd).replace(/</g,'\\u003c')+'</script>',
 '<style>',
 '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
 ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
 '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
 '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}',
 '.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}',
 '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.history-note{margin-top:20px;padding:14px 18px;border-left:2px solid #7d91a2;background:#142638;color:#c5d0d8;font-size:13px;line-height:1.7}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
 '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
 '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
 '</style>','</head>','<body><div class="shell">',
 '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER / DISCOVER</span></a><nav class="languages" aria-label="Language">'+languageLinks+'</nav></header>',
 '<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/czechia">'+escapeHtml(COUNTRY[lang])+'</a><span aria-hidden="true">›</span><a href="/'+lang+region.route+'">'+escapeHtml(regionName)+'</a><span aria-hidden="true">›</span><span aria-current="page">'+NAME+'</span></nav>',
 '<div class="hero-grid"><div class="copy"><div class="kicker">'+escapeHtml(t.kicker)+'</div><h1>'+NAME+'</h1><p class="lead">'+escapeHtml(t.lead)+'</p><p class="map-support">'+escapeHtml(t.support)+'</p><a class="cta" href="'+mapUrl(lang)+'">'+escapeHtml(t.cta)+' <span aria-hidden="true">↗</span></a></div>',
 '<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="3881" height="2587" alt="'+escapeHtml(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></section>',
 '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+escapeHtml(t.storyTitle)+'</h2><p>'+escapeHtml(STORIES[lang])+'</p><div class="history-note">'+escapeHtml(t.historyNote)+'</div><div class="fact"><strong>'+escapeHtml(t.factLabel)+'</strong> '+escapeHtml(t.fact)+'</div></article></section>',
 discoveryHtml,'</main>','<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/czechia">'+escapeHtml(t.back)+' ↗</a></footer>','</div></body></html>'
 ].join('\n')
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
