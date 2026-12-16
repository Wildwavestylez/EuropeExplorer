import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/bad-eisenkappel'
const DESTINATION_ID = 'at-bad-eisenkappel'
const CENTER = { lat: '46.486803', lon: '14.593232', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/kaernten'
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/3/31/Bad_Eisenkappel_Ortskern_NW-Ansicht_07042022_2411.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Bad_Eisenkappel_Ortskern_NW-Ansicht_07042022_2411.jpg",
  "author": "Johann Jaritz",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 7360,
  "height": 4912
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Korutany",
    "title": "Bad Eisenkappel – lázeňské městečko v údolí Vellach | Europe Explorer",
    "description": "Poznejte Bad Eisenkappel v Korutanech: historické náměstí, kostel sv. Michaela, tradici Ante Pante a horskou krajinu Karavanek.",
    "kicker": "Historické tržní městečko na jižním okraji Korutan",
    "lead": "Bad Eisenkappel, slovinsky Železna Kapla, spojuje historii železářského trhu s lázeňskou tradicí a horskou krajinou údolí Vellach. Jeho centrum si uchovává pozdně gotický kostel i živý místní zvyk Ante Pante.",
    "support": "Prohlédněte si hlavní náměstí, kostel sv. Michaela a okolní údolí Vellach na mapě Europe Exploreru.",
    "cta": "Prozkoumat Bad Eisenkappel na mapě",
    "storyTitle": "Od železářského trhu k horským lázním",
    "story": "Bad Eisenkappel, slovinsky Železna Kapla, leží v údolí řeky Vellach na jihu Korutan, nedaleko slovinské hranice. Jméno připomíná kapli doloženou kolem roku 1050. Tržní osada vyrostla při cestě přes Seeberg, kudy se převáželo železo a sůl mezi Korutany a Kraňskem; jako trh je doložena v letech 1267–1268. Vodní síla zde po staletí poháněla železářské hamry a později se rozvíjela těžba rudy. Dnešní tvář místa utváří lázeňství a horská krajina východních Karavanek. U hlavního náměstí stojí pozdně gotický kostel svatého Michaela; poutní kostel Maria Dorn je spojen s tradicí Ante Pante. Před Hromnicemi děti nesou osvětlené malé kostelíky k řece Vellach a připomínají pověst o povodni z roku 1180. V okolí leží Obirské jeskyně a horské soutěsky.",
    "factLabel": "Věděli jste?",
    "fact": "Eisenkappel je v historických dokumentech doložen jako trh už v letech 1267–1268.",
    "imageAlt": "Pohled na historické centrum Bad Eisenkappel v údolí Vellach.",
    "back": "Zpět do Korutan"
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Kärnten",
    "title": "Bad Eisenkappel / Železna Kapla – Kurort im Vellachtal | Europe Explorer",
    "description": "Entdecken Sie Bad Eisenkappel mit historischem Ortskern, Pfarrkirche St. Michael, dem Brauch Ante Pante und den Karawanken.",
    "kicker": "Historischer Markt und Kurort am Südrand Kärntens",
    "lead": "Bad Eisenkappel / Železna Kapla verbindet die Geschichte des Eisenhandels mit Kurtradition und der Bergwelt des Vellachtals. Im Ortskern prägen die spätgotische Kirche und der lebendige Brauch Ante Pante das Bild.",
    "support": "Entdecken Sie Hauptplatz, Pfarrkirche St. Michael und das Vellachtal auf der Europe-Explorer-Karte.",
    "cta": "Bad Eisenkappel auf der Karte entdecken",
    "storyTitle": "Vom Eisenmarkt zum alpinen Kurort",
    "story": "Bad Eisenkappel, slowenisch Železna Kapla, liegt im Vellachtal nahe der slowenischen Grenze im Süden Kärntens. Der Name erinnert an eine um 1050 erwähnte Kapelle. Der Markt entstand an der Seebergstraße, auf der Eisen und Salz zwischen Kärnten und Krain transportiert wurden; 1267/68 ist Eisenkappel als Markt belegt. Wasserkraft trieb jahrhundertelang Eisenhämmer an, später kam der Erzbergbau hinzu. Heute prägen Kurbetrieb und die östlichen Karawanken den Ort. Am Hauptplatz steht die spätgotische Pfarrkirche St. Michael; Maria Dorn ist mit dem Brauch Ante Pante verbunden. Vor Maria Lichtmess tragen Kinder beleuchtete kleine Kirchen zur Vellach – in Erinnerung an eine Überlieferung von einer Flut im Jahr 1180. In der Umgebung liegen die Obir-Tropfsteinhöhlen und Schluchten.",
    "factLabel": "Schon gewusst?",
    "fact": "Eisenkappel ist 1267/68 erstmals urkundlich als Markt belegt.",
    "imageAlt": "Blick auf den historischen Ortskern von Bad Eisenkappel im Vellachtal.",
    "back": "Zurück nach Kärnten"
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Carinthia",
    "title": "Bad Eisenkappel / Železna Kapla – spa town in the Vellach Valley | Europe Explorer",
    "description": "Discover Bad Eisenkappel in Carinthia: its historic centre, St Michael’s Church, Ante Pante tradition and the eastern Karawanks.",
    "kicker": "Historic market town on Carinthia’s southern edge",
    "lead": "Bad Eisenkappel, also known as Železna Kapla, brings together the history of the iron trade, a long spa tradition and the mountain scenery of the Vellach Valley. Its centre is marked by a late-Gothic church and the local Ante Pante custom.",
    "support": "Explore the main square, St Michael’s Church and the Vellach Valley on the Europe Explorer map.",
    "cta": "Explore Bad Eisenkappel on the map",
    "storyTitle": "From iron-trading market to mountain spa",
    "story": "Bad Eisenkappel, known in Slovene as Železna Kapla, lies in the Vellach Valley near Slovenia, in southern Carinthia. Its name recalls a chapel recorded around 1050. A market grew along the Seeberg route, carrying iron and salt between Carinthia and Carniola; Eisenkappel is documented as a market in 1267–68. Water power drove iron hammers for centuries, followed by mining. Today, the town is shaped by its spa tradition and the eastern Karawanks. The late-Gothic church of St Michael stands by the main square; Maria Dorn is linked to the Ante Pante custom. Before Candlemas, children carry small illuminated churches to the Vellach River, recalling a local story of a flood in 1180. Nearby, the Obir dripstone caves and mountain gorges reveal the region’s natural character.",
    "factLabel": "Did you know?",
    "fact": "Eisenkappel is first documented as a market in 1267–68.",
    "imageAlt": "View across the historic centre of Bad Eisenkappel in the Vellach Valley.",
    "back": "Back to Carinthia"
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Carintia",
    "title": "Bad Eisenkappel / Železna Kapla – balneario en el valle del Vellach | Europe Explorer",
    "description": "Descubre Bad Eisenkappel: su centro histórico, la iglesia de San Miguel, la tradición Ante Pante y los montes Karawanken.",
    "kicker": "Localidad histórica y termal en el sur de Carintia",
    "lead": "Bad Eisenkappel, también llamada Železna Kapla, reúne la historia del comercio del hierro, una tradición termal y el paisaje montañoso del valle del Vellach. Su centro conserva una iglesia gótica y la costumbre local de Ante Pante.",
    "support": "Explora la plaza principal, la iglesia de San Miguel y el valle del Vellach en el mapa de Europe Explorer.",
    "cta": "Explorar Bad Eisenkappel en el mapa",
    "storyTitle": "De mercado del hierro a balneario de montaña",
    "story": "Bad Eisenkappel, llamada Železna Kapla en esloveno, se encuentra en el valle del Vellach, cerca de Eslovenia, en el sur de Carintia. Su nombre recuerda una capilla documentada hacia 1050. El mercado surgió junto a la ruta del Seeberg, por la que circulaban hierro y sal entre Carintia y Carniola; aparece como mercado en 1267–1268. Durante siglos, la fuerza del agua movió las fraguas y después llegó la minería. Hoy combina tradición termal y montañas de los Karawanken orientales. Junto a la plaza principal se alza la iglesia gótica de San Miguel; Maria Dorn está ligada a Ante Pante. Antes de la Candelaria, los niños llevan pequeñas iglesias iluminadas al río Vellach, en recuerdo de una inundación legendaria de 1180. Cerca están las cuevas de Obir y varias gargantas.",
    "factLabel": "¿Sabías que…?",
    "fact": "Eisenkappel aparece documentada como mercado en 1267–1268.",
    "imageAlt": "Vista del centro histórico de Bad Eisenkappel en el valle del Vellach.",
    "back": "Volver a Carintia"
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Carinthie",
    "title": "Bad Eisenkappel / Železna Kapla – station thermale dans la vallée de la Vellach | Europe Explorer",
    "description": "Découvrez Bad Eisenkappel : son centre historique, l’église Saint-Michel, la tradition d’Ante Pante et les Karavanke.",
    "kicker": "Bourg historique et thermal au sud de la Carinthie",
    "lead": "Bad Eisenkappel, également appelée Železna Kapla, associe l’histoire du commerce du fer, une tradition thermale et les montagnes de la vallée de la Vellach. Son centre conserve une église gothique et la coutume locale d’Ante Pante.",
    "support": "Explorez la place principale, l’église Saint-Michel et la vallée de la Vellach sur la carte Europe Explorer.",
    "cta": "Découvrir Bad Eisenkappel sur la carte",
    "storyTitle": "Du marché du fer à la station thermale alpine",
    "story": "Bad Eisenkappel, appelée Železna Kapla en slovène, se trouve dans la vallée de la Vellach, près de la frontière slovène, au sud de la Carinthie. Son nom rappelle une chapelle attestée vers 1050. Le bourg s’est développé le long de la route du col de Seeberg, où circulaient le fer et le sel entre Carinthie et Carniole ; Eisenkappel est mentionnée comme marché en 1267–1268. La force de l’eau actionnait les forges, puis les mines ont pris le relais. Aujourd’hui, la tradition thermale et les Karavanke marquent le paysage. L’église gothique Saint-Michel domine la place ; Maria Dorn est liée à Ante Pante. Avant la Chandeleur, des enfants portent de petites églises illuminées jusqu’à la Vellach, en souvenir d’une crue de 1180. Les grottes d’Obir et les gorges voisines complètent la découverte.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Eisenkappel est attestée comme marché dès 1267–1268.",
    "imageAlt": "Vue sur le centre historique de Bad Eisenkappel dans la vallée de la Vellach.",
    "back": "Retour en Carinthie"
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Carinzia",
    "title": "Bad Eisenkappel / Železna Kapla – località termale nella valle della Vellach | Europe Explorer",
    "description": "Scopri Bad Eisenkappel: il centro storico, la chiesa di San Michele, la tradizione Ante Pante e le Caravanche.",
    "kicker": "Borgo storico e termale nel sud della Carinzia",
    "lead": "Bad Eisenkappel, nota anche come Železna Kapla, unisce la storia del commercio del ferro, la tradizione termale e le montagne della valle della Vellach. Il centro conserva una chiesa tardogotica e la tradizione locale di Ante Pante.",
    "support": "Esplora la piazza principale, la chiesa di San Michele e la valle della Vellach sulla mappa Europe Explorer.",
    "cta": "Esplora Bad Eisenkappel sulla mappa",
    "storyTitle": "Da mercato del ferro a località termale alpina",
    "story": "Bad Eisenkappel, chiamata Železna Kapla in sloveno, sorge nella valle della Vellach, vicino al confine sloveno, nel sud della Carinzia. Il nome ricorda una cappella citata intorno al 1050. Il borgo si sviluppò lungo la via del passo Seeberg, percorsa dai trasporti di ferro e sale tra Carinzia e Carniola; Eisenkappel è documentata come mercato nel 1267–1268. Per secoli l’acqua alimentò le fucine, seguite poi dalle miniere. Oggi il paese unisce tradizione termale e montagne delle Caravanche orientali. Sulla piazza si trova la chiesa tardogotica di San Michele; Maria Dorn è legata ad Ante Pante. Prima della Candelora, i bambini portano piccole chiese illuminate fino alla Vellach, ricordando una leggendaria alluvione del 1180. Nei dintorni si trovano le grotte di Obir e gole spettacolari.",
    "factLabel": "Lo sapevi?",
    "fact": "Eisenkappel è documentata per la prima volta come mercato nel 1267–1268.",
    "imageAlt": "Veduta del centro storico di Bad Eisenkappel nella valle della Vellach.",
    "back": "Torna in Carinzia"
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Karinthië",
    "title": "Bad Eisenkappel / Železna Kapla – kuuroord in het Vellachdal | Europe Explorer",
    "description": "Ontdek Bad Eisenkappel met het historische centrum, de Sint-Michaëlkerk, de traditie Ante Pante en de Karawanken.",
    "kicker": "Historisch marktstadje en kuuroord in Zuid-Karinthië",
    "lead": "Bad Eisenkappel, ook bekend als Železna Kapla, verbindt de geschiedenis van de ijzerhandel met kuurtraditie en het berglandschap van het Vellachdal. In het centrum staan een laatgotische kerk en de lokale traditie Ante Pante centraal.",
    "support": "Verken het centrale plein, de Sint-Michaëlkerk en het Vellachdal op de kaart van Europe Explorer.",
    "cta": "Ontdek Bad Eisenkappel op de kaart",
    "storyTitle": "Van ijzermarkt tot bergkuuroord",
    "story": "Bad Eisenkappel, in het Sloveens Železna Kapla, ligt in het Vellachdal bij de Sloveense grens, in Zuid-Karinthië. De naam verwijst naar een kapel die rond 1050 werd vermeld. Langs de Seebergroute ontstond een markt voor ijzer- en zoutvervoer tussen Karinthië en Krain; in 1267–1268 wordt Eisenkappel als markt genoemd. Eeuwenlang dreven waterkracht en later mijnbouw de ijzerindustrie. Tegenwoordig bepalen kuurtraditie en de oostelijke Karawanken het karakter. Aan het plein staat de laatgotische Sint-Michaëlkerk; Maria Dorn is verbonden met Ante Pante. Vóór Maria Lichtmis dragen kinderen verlichte kleine kerkjes naar de Vellach, ter herinnering aan een legendarische overstroming in 1180. In de omgeving liggen de druipsteengrotten van Obir en kloven.",
    "factLabel": "Wist je dat?",
    "fact": "Eisenkappel wordt in 1267–1268 voor het eerst als markt vermeld.",
    "imageAlt": "Uitzicht op het historische centrum van Bad Eisenkappel in het Vellachdal.",
    "back": "Terug naar Karinthië"
  }
}
function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Bad Eisenkappel</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Bad Eisenkappel', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 46.589648, longitude: 14.798373 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Bad Eisenkappel', item: canonical }
    ]}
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
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Bad Eisenkappel</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
