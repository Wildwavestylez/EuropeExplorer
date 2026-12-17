import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/grosses-walsertal'
const DESTINATION_ID = 'at-grosses-walsertal'
const CENTER = { lat: '47.2350', lon: '9.9250', zoom: '10' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/vorarlberg'
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Gro%C3%9Fes_Walsertal.jpg?width=1280',
  filePage: 'https://commons.wikimedia.org/wiki/File:Gro%C3%9Fes_Walsertal.jpg',
  author: 'Cheetwhite',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 1278,
  height: 720
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Vorarlbersko",
    "title": "Großes Walsertal – biosférická rezervace UNESCO a walserká horská krajina | Europe Explorer",
    "description": "Poznejte Großes Walsertal ve Vorarlbersku: biosférickou rezervaci UNESCO, šest horských obcí, walserké tradice, alpské pastviny a přírodu.",
    "kicker": "Živá alpská kulturní krajina pod ochranou UNESCO",
    "lead": "Großes Walsertal není jen horské údolí, ale krajina, kde se příroda a tradiční hospodaření po staletí utvářejí společně. Šest walserkých obcí, pastviny, lesy a horské vrcholy tvoří biosférickou rezervaci, která hledá rovnováhu mezi ochranou prostředí a životem místních.",
    "support": "Prohlédněte si údolí, jeho horské obce a okolní alpskou krajinu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Großes Walsertal na mapě",
    "storyTitle": "Krajina, kterou lidé chrání tím, že v ní žijí",
    "factLabel": "Věděli jste?",
    "fact": "Großes Walsertal získalo status biosférické rezervace UNESCO v listopadu 2000; oblast zahrnuje šest obcí a přibližně 19 200 hektarů.",
    "imageAlt": "Panorama biosférické rezervace Großes Walsertal, alpské louky, horské svahy a rozptýlené vesnice.",
    "back": "Zpět na Vorarlbersko",
    "story": "Großes Walsertal se zařezává do jižního Vorarlberska jako boční alpské údolí, jehož krajinu po staletí utvářelo soužití lidí s horami. Walserové sem přišli ve 14. století a přinesli způsob osídlení, jazykové dědictví i zkušenost s horským hospodařením. Šest obcí – Thüringerberg, St. Gerold, Blons, Raggal, Sonntag a Fontanella – dnes tvoří území biosférické rezervace o rozloze zhruba 19 200 hektarů. UNESCO ji uznalo v roce 2000 jako modelovou oblast, kde ochrana biodiverzity souvisí s udržitelným rozvojem, vzděláváním a místní ekonomikou. Charakter údolí nevytvářejí pouze vrcholy a hluboké lesy, ale také louky, horské pastviny, salaše a tradiční tříúrovňové hospodaření. V Gadentalu a dalších klidových zónách se přírodní procesy ponechávají co nejvíce vlastnímu vývoji, zatímco obce dál žijí a pečují o kulturní krajinu. Místní Walserstolz, horský sýr, připomíná, že zdejší příběh patří stejně tak lidem a jejich práci jako samotné přírodě."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Vorarlberg",
    "title": "Großes Walsertal – UNESCO-Biosphärenreservat und Walser Kulturlandschaft | Europe Explorer",
    "description": "Entdecken Sie das Große Walsertal in Vorarlberg: UNESCO-Biosphärenreservat, sechs Berggemeinden, Walsertradition, Almen und alpine Natur.",
    "kicker": "Lebendige alpine Kulturlandschaft im UNESCO-Schutz",
    "lead": "Das Große Walsertal ist mehr als ein Bergtal: Hier prägen Natur und traditionelle Bewirtschaftung die Landschaft seit Jahrhunderten gemeinsam. Sechs Walsergemeinden, Almen, Wälder und Gipfel bilden ein Biosphärenreservat, das Naturschutz und das Leben der Bevölkerung miteinander verbindet.",
    "support": "Entdecken Sie das Tal, seine Bergdörfer und die umliegende Alpenlandschaft auf der Europe-Explorer-Karte.",
    "cta": "Großes Walsertal auf der Karte entdecken",
    "storyTitle": "Eine Landschaft, die durch ihr Leben bewahrt wird",
    "factLabel": "Schon gewusst?",
    "fact": "Das Große Walsertal wurde im November 2000 als UNESCO-Biosphärenpark anerkannt; das Gebiet umfasst sechs Gemeinden und rund 19.200 Hektar.",
    "imageAlt": "Panorama des UNESCO-Biosphärenparks Großes Walsertal mit Almwiesen, Berghängen und verstreuten Dörfern.",
    "back": "Zurück nach Vorarlberg",
    "story": "Das Große Walsertal zieht sich als alpines Seitental in den Süden Vorarlbergs. Seine Landschaft wurde über Jahrhunderte durch das Zusammenleben von Menschen und Bergen geprägt. Im 14. Jahrhundert kamen Walser hierher und brachten ihre Siedlungstradition, sprachliches Erbe und Wissen über die Berglandwirtschaft mit. Die sechs Gemeinden Thüringerberg, St. Gerold, Blons, Raggal, Sonntag und Fontanella bilden heute ein Biosphärengebiet von etwa 19.200 Hektar. Die UNESCO erkannte es im Jahr 2000 als Modellregion an, in der Biodiversitätsschutz mit nachhaltiger Entwicklung, Bildung und lokaler Wirtschaft verbunden wird. Den Charakter des Tals bestimmen nicht nur Gipfel und tiefe Wälder, sondern auch Wiesen, Almen, Sennereien und die traditionelle Dreistufenlandwirtschaft. In Gadental und weiteren Kernzonen dürfen sich natürliche Prozesse möglichst ungestört entfalten, während die Dörfer weiterleben und die Kulturlandschaft pflegen. Der regionale Walserstolz-Bergkäse erzählt davon, dass die Identität des Tals ebenso in der Arbeit der Menschen wie in seiner Natur verwurzelt ist."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Vorarlberg",
    "title": "Großes Walsertal – UNESCO Biosphere Reserve and Walser Alpine heritage | Europe Explorer",
    "description": "Explore Großes Walsertal in Vorarlberg: a UNESCO biosphere reserve, six mountain villages, Walser heritage, alpine pastures and living cultural landscape.",
    "kicker": "A living Alpine cultural landscape protected by UNESCO",
    "lead": "Großes Walsertal is more than a mountain valley: nature and traditional land use have shaped one another here for centuries. Six Walser villages, meadows, forests and high peaks form a biosphere reserve balancing environmental protection with local life.",
    "support": "Explore the valley, its mountain villages and surrounding Alpine scenery on the Europe Explorer map.",
    "cta": "Explore Großes Walsertal on the map",
    "storyTitle": "A landscape preserved by the people who live in it",
    "factLabel": "Did you know?",
    "fact": "Großes Walsertal became a UNESCO Biosphere Reserve in November 2000; the area includes six municipalities and around 19,200 hectares.",
    "imageAlt": "Panorama of the Großes Walsertal UNESCO Biosphere Reserve with alpine meadows, mountain slopes and scattered villages.",
    "back": "Back to Vorarlberg",
    "story": "Großes Walsertal runs into southern Vorarlberg as an Alpine side valley shaped over centuries by the close relationship between people and mountain terrain. Walser settlers arrived in the 14th century, bringing distinctive settlement patterns, cultural traditions and knowledge of mountain farming. Today, six communities—Thüringerberg, St. Gerold, Blons, Raggal, Sonntag and Fontanella—make up a biosphere reserve covering about 19,200 hectares. UNESCO recognised it in 2000 as a model region where biodiversity conservation is linked with sustainable development, education and the local economy. The valley’s identity comes not only from peaks and forests, but also from meadows, alpine pastures, dairies and traditional three-stage farming. In Gadental and other core zones, natural processes are allowed to develop with minimal intervention, while villages continue to thrive and maintain the cultural landscape. Local Walserstolz mountain cheese is a reminder that the valley’s story belongs as much to its people and their work as to its natural scenery. Visitors encounter a landscape that is actively cared for rather than simply preserved behind a boundary."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Vorarlberg",
    "title": "Großes Walsertal – reserva de la biosfera UNESCO y cultura alpina walser | Europe Explorer",
    "description": "Descubre Großes Walsertal, en Vorarlberg: reserva de la biosfera UNESCO, seis pueblos de montaña, tradición walser, pastos alpinos y naturaleza.",
    "kicker": "Paisaje cultural alpino vivo protegido por la UNESCO",
    "lead": "Großes Walsertal es mucho más que un valle de montaña: aquí la naturaleza y el aprovechamiento tradicional del territorio se han moldeado mutuamente durante siglos. Seis pueblos walser, prados, bosques y cumbres forman una reserva que combina conservación y vida local.",
    "support": "Explora el valle, sus pueblos de montaña y el paisaje alpino que lo rodea en el mapa de Europe Explorer.",
    "cta": "Explorar Großes Walsertal en el mapa",
    "storyTitle": "Un paisaje que se conserva gracias a quienes lo habitan",
    "factLabel": "¿Sabías que…?",
    "fact": "Großes Walsertal fue reconocido como reserva de la biosfera UNESCO en noviembre de 2000; comprende seis municipios y unos 19.200 hectáreas.",
    "imageAlt": "Panorama de la reserva de la biosfera Großes Walsertal con prados alpinos, laderas y pueblos dispersos.",
    "back": "Volver a Vorarlberg",
    "story": "Großes Walsertal se adentra en el sur de Vorarlberg como un valle lateral alpino cuya identidad se ha formado durante siglos mediante la relación entre las personas y la montaña. Los walser llegaron en el siglo XIV y aportaron sus formas de asentamiento, tradiciones culturales y conocimientos de agricultura de altura. Hoy, seis municipios —Thüringerberg, St. Gerold, Blons, Raggal, Sonntag y Fontanella— integran una reserva de la biosfera de unos 19.200 hectáreas. La UNESCO la reconoció en 2000 como región modelo donde la conservación de la biodiversidad se combina con desarrollo sostenible, educación y economía local. El carácter del valle no depende solo de sus cumbres y bosques, sino también de prados, pastos alpinos, queserías y la tradicional agricultura de tres niveles. En Gadental y otras zonas núcleo, los procesos naturales pueden desarrollarse con la menor intervención posible, mientras los pueblos siguen vivos y cuidan el paisaje cultural. El queso de montaña Walserstolz recuerda que la historia del valle pertenece tanto al trabajo de sus habitantes como a la naturaleza."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Vorarlberg",
    "title": "Großes Walsertal – réserve de biosphère UNESCO et culture alpine walser | Europe Explorer",
    "description": "Découvrez le Großes Walsertal au Vorarlberg : réserve de biosphère UNESCO, six villages de montagne, traditions walser, alpages et nature alpine.",
    "kicker": "Un paysage culturel alpin vivant protégé par l’UNESCO",
    "lead": "Le Großes Walsertal est bien plus qu’une vallée de montagne : la nature et les pratiques agricoles traditionnelles s’y façonnent mutuellement depuis des siècles. Six villages walser, prairies, forêts et sommets composent une réserve qui associe protection de l’environnement et vie locale.",
    "support": "Explorez la vallée, ses villages de montagne et les paysages alpins alentour sur la carte Europe Explorer.",
    "cta": "Explorer le Großes Walsertal sur la carte",
    "storyTitle": "Un paysage préservé par ceux qui y vivent",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le Großes Walsertal est devenu réserve de biosphère UNESCO en novembre 2000 ; il regroupe six communes et environ 19 200 hectares.",
    "imageAlt": "Panorama de la réserve de biosphère Großes Walsertal avec prairies alpines, versants et villages dispersés.",
    "back": "Retour au Vorarlberg",
    "story": "Le Großes Walsertal s’enfonce dans le sud du Vorarlberg comme une vallée latérale alpine dont le paysage est façonné depuis des siècles par la relation entre les habitants et la montagne. Les Walser s’y installèrent au XIVe siècle, apportant leurs traditions de peuplement, leur héritage culturel et leur savoir-faire agricole en altitude. Aujourd’hui, six communes —Thüringerberg, St. Gerold, Blons, Raggal, Sonntag et Fontanella— forment une réserve de biosphère d’environ 19 200 hectares. L’UNESCO l’a reconnue en 2000 comme région modèle où la protection de la biodiversité s’allie au développement durable, à l’éducation et à l’économie locale. L’identité de la vallée tient aux sommets et aux forêts, mais aussi aux prairies, alpages, fromageries et à l’agriculture traditionnelle à trois étages. À Gadental et dans d’autres zones centrales, les processus naturels évoluent avec un minimum d’intervention, tandis que les villages continuent de vivre et d’entretenir le paysage culturel. Le fromage de montagne Walserstolz rappelle que l’histoire locale est aussi celle des habitants et de leur travail."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Vorarlberg",
    "title": "Großes Walsertal – riserva UNESCO della biosfera e cultura alpina walser | Europe Explorer",
    "description": "Scopri il Großes Walsertal nel Vorarlberg: riserva UNESCO della biosfera, sei villaggi di montagna, tradizioni walser, pascoli alpini e natura.",
    "kicker": "Paesaggio culturale alpino vivo tutelato dall’UNESCO",
    "lead": "Il Großes Walsertal è molto più di una valle montana: qui natura e uso tradizionale del territorio si modellano a vicenda da secoli. Sei villaggi walser, prati, boschi e cime formano una riserva che unisce tutela ambientale e vita locale.",
    "support": "Esplora la valle, i suoi villaggi montani e il paesaggio alpino circostante sulla mappa Europe Explorer.",
    "cta": "Esplora il Großes Walsertal sulla mappa",
    "storyTitle": "Un paesaggio custodito da chi lo abita",
    "factLabel": "Lo sapevi?",
    "fact": "Il Großes Walsertal è stato riconosciuto riserva UNESCO della biosfera nel novembre 2000; comprende sei comuni e circa 19.200 ettari.",
    "imageAlt": "Panorama della riserva della biosfera Großes Walsertal con prati alpini, pendii montani e villaggi sparsi.",
    "back": "Torna al Vorarlberg",
    "story": "Il Großes Walsertal si addentra nel sud del Vorarlberg come valle laterale alpina, modellata nei secoli dal rapporto tra le comunità e la montagna. I Walser vi arrivarono nel XIV secolo, portando tradizioni insediative, patrimonio culturale e conoscenze dell’agricoltura d’altura. Oggi sei comuni —Thüringerberg, St. Gerold, Blons, Raggal, Sonntag e Fontanella— formano una riserva della biosfera di circa 19.200 ettari. Nel 2000 l’UNESCO l’ha riconosciuta come regione modello in cui la tutela della biodiversità si unisce allo sviluppo sostenibile, all’educazione e all’economia locale. Il carattere della valle nasce non solo da cime e foreste, ma anche da prati, alpeggi, latterie e dalla tradizionale agricoltura a tre livelli. A Gadental e in altre zone centrali i processi naturali possono svolgersi con il minimo intervento, mentre i villaggi continuano a vivere e a curare il paesaggio culturale. Il formaggio di montagna Walserstolz ricorda che la storia della valle appartiene tanto alle persone e al loro lavoro quanto alla natura."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Vorarlberg",
    "title": "Großes Walsertal – UNESCO-biosfeerreservaat en Walser-Alpencultuur | Europe Explorer",
    "description": "Ontdek Großes Walsertal in Vorarlberg: UNESCO-biosfeerreservaat, zes bergdorpen, Walsertraditie, alpenweiden en levende cultuurlandschappen.",
    "kicker": "Een levend Alpenlandschap beschermd door UNESCO",
    "lead": "Großes Walsertal is meer dan een bergdal: natuur en traditioneel landgebruik vormen elkaar hier al eeuwenlang. Zes Walserdorpen, weiden, bossen en bergtoppen maken samen een biosfeerreservaat waarin natuurbehoud en het lokale leven in balans zijn.",
    "support": "Verken het dal, de bergdorpen en het omliggende Alpenlandschap op de Europe Explorer-kaart.",
    "cta": "Ontdek Großes Walsertal op de kaart",
    "storyTitle": "Een landschap dat behouden blijft door zijn bewoners",
    "factLabel": "Wist je dat?",
    "fact": "Großes Walsertal werd in november 2000 erkend als UNESCO-biosfeerreservaat; het gebied omvat zes gemeenten en ongeveer 19.200 hectare.",
    "imageAlt": "Panorama van het biosfeerreservaat Großes Walsertal met alpenweiden, berghellingen en verspreide dorpen.",
    "back": "Terug naar Vorarlberg",
    "story": "Großes Walsertal loopt als een alpien zijdal het zuiden van Vorarlberg in en is eeuwenlang gevormd door de relatie tussen bewoners en bergen. Walser vestigden zich hier in de veertiende eeuw en brachten hun nederzettingscultuur, erfgoed en kennis van berglandbouw mee. Tegenwoordig vormen zes gemeenten —Thüringerberg, St. Gerold, Blons, Raggal, Sonntag en Fontanella— een biosfeerreservaat van ongeveer 19.200 hectare. UNESCO erkende het in 2000 als modelregio waar biodiversiteitsbescherming samengaat met duurzame ontwikkeling, onderwijs en de lokale economie. Het karakter van het dal komt niet alleen van toppen en bossen, maar ook van weiden, alpenweiden, kaasmakerijen en traditionele landbouw op drie hoogteniveaus. In Gadental en andere kerngebieden krijgen natuurlijke processen zoveel mogelijk ruimte, terwijl de dorpen blijven leven en het cultuurlandschap onderhouden. De lokale bergkaas Walserstolz laat zien dat het verhaal van het dal evenzeer bij de bewoners en hun werk hoort als bij de natuur."
  }
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({
    view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon,
    zoom: CENTER.zoom, lang
  }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) {
    return new Response('Not found', {
      status: 404,
      headers: { 'content-type': 'text/plain; charset=utf-8' }
    })
  }

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">'
  ).join('\n')
  const languageLinks = SUPPORTED.map(code =>
    '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
    (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>'
  ).join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow">' +
    '<a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a>' +
    '<span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a>' +
    '<span aria-hidden="true">›</span><span aria-current="page">St. Anton am Arlberg</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'TouristDestination',
      name: 'St. Anton am Arlberg',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 47.1275, longitude: 10.2687 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'St. Anton am Arlberg', item: canonical }
      ]
    }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = `<!doctype html><html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Großes Walsertal</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="852" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
