import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/bad-loipersdorf'
const DESTINATION_ID = 'at-bad-loipersdorf'
const CENTER = { lat: '47.012922', lon: '16.101151', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/steiermark'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Bad_Loipersdorf_-_Therme.JPG/3840px-Bad_Loipersdorf_-_Therme.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Bad_Loipersdorf_-_Therme.JPG",
  "author": "C.Stadler/Bwag",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 3840,
  "height": 2160
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Štýrsko",
    "title": "Bad Loipersdorf – termální prameny a štýrská krajina | Europe Explorer",
    "description": "Poznejte Bad Loipersdorf ve východním Štýrsku: obec proměněnou objevem termální vody, barokní kostel sv. Floriána a zvlněnou krajinu Thermen- & Vulkanland.",
    "kicker": "Kde hlubinný vrt změnil budoucnost obce",
    "lead": "Bad Loipersdorf leží v mírně zvlněném východním Štýrsku. Jeho moderní příběh začal nečekaným objevem termální vody při hledání ropy a plynu; historické jádro si přitom zachovalo klidný venkovský ráz.",
    "support": "Prozkoumejte centrum obce, farní kostel sv. Floriána a okolní štýrskou krajinu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Bad Loipersdorf na mapě",
    "storyTitle": "Od hledání ropy k termálnímu srdci regionu",
    "factLabel": "Věděli jste?",
    "fact": "Název Bad Loipersdorf je oficiální od 1. ledna 2020, kdy obec získala statut lázeňského místa.",
    "imageAlt": "Letecký pohled na termální areál Loipersdorf s venkovními bazény, zelení a okolní štýrskou krajinou.",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších míst podle skutečné vzdálenosti – i za hranicemi států.",
    "distance": "přibližně",
    "back": "Zpět do Štýrska",
    "tag": "MAPA OBJEVOVÁNÍ",
    "story": "Bad Loipersdorf leží v mírně zvlněné krajině východního Štýrska, kde se venkovská obec během několika desetiletí proměnila v jedno z nejznámějších rakouských termálních center. Zlom přišel 10. července 1972: při hlubinném vrtu Binderberg I, který měl hledat ropu a zemní plyn, vytryskla na povrch voda nasycená minerály a oxidem uhličitým. O tři roky později vznikla společnost Thermalquelle Loipersdorf a 15. července 1978 se otevřely první dvě jednoduché vanové lázně. Hlavní termální areál následoval 25. září 1981 a postupně přitahoval hotely, nové služby i návštěvníky po celý rok. Od 1. ledna 2020 nese obec oficiálně jméno Bad Loipersdorf jako lázeňské místo. Starší vrstvu její identity připomíná farní kostel sv. Floriána z roku 1761 a okolní štýrská krajina."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Steiermark",
    "title": "Bad Loipersdorf – Thermalquelle und oststeirische Hügellandschaft | Europe Explorer",
    "description": "Entdecke Bad Loipersdorf in der Oststeiermark: die Geschichte des Thermalwassers, die Pfarrkirche zum heiligen Florian und die sanfte Kulturlandschaft.",
    "kicker": "Wo eine Tiefbohrung die Zukunft des Ortes veränderte",
    "lead": "Bad Loipersdorf liegt in der sanft hügeligen Oststeiermark. Sein heutiger Ruf geht auf die Entdeckung von Thermalwasser bei der Suche nach Erdöl und Erdgas zurück; zugleich bewahrt der Ortskern den ruhigen Charakter einer steirischen Gemeinde.",
    "support": "Entdecke auf der Karte den Ortskern, die Pfarrkirche zum heiligen Florian und die umliegende oststeirische Landschaft.",
    "cta": "Bad Loipersdorf auf der Karte entdecken",
    "storyTitle": "Von der Erdölsuche zum Thermenort",
    "factLabel": "Schon gewusst?",
    "fact": "Seit dem 1. Jänner 2020 heißt die Gemeinde offiziell Bad Loipersdorf und trägt das Prädikat Bäderkurort.",
    "imageAlt": "Luftaufnahme des Thermenresorts Loipersdorf mit Außenbecken, Grünflächen und der oststeirischen Hügellandschaft.",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Orte nach tatsächlicher Entfernung – auch über Ländergrenzen hinweg.",
    "distance": "ca.",
    "back": "Zurück in die Steiermark",
    "tag": "ENTDECKUNGSKARTE",
    "story": "Bad Loipersdorf liegt in der sanft hügeligen Oststeiermark. Aus einer ländlichen Gemeinde entwickelte sich ein bekannter Thermenstandort Österreichs. Der Wendepunkt kam am 10. Juli 1972: Bei der Tiefbohrung Binderberg I, die Erdöl und Erdgas finden sollte, stieß man auf mineralreiches Wasser mit Kohlensäure. 1975 wurde die Gesellschaft Thermalquelle Loipersdorf gegründet; am 15. Juli 1978 öffneten zwei Becken im Schaffelbad. Die Haupttherme folgte am 25. September 1981. Mit ihr kamen Hotels und Gäste, die den Ort zunehmend ganzjährig besuchten. Seit dem 1. Jänner 2020 trägt die Gemeinde offiziell den Namen Bad Loipersdorf und ist als Bäderkurort anerkannt. Die Pfarrkirche zum heiligen Florian von 1761 und die offene Kulturlandschaft bewahren die ältere Geschichte des Ortes."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Styria",
    "title": "Bad Loipersdorf – Thermal Springs and Eastern Styrian Countryside | Europe Explorer",
    "description": "Discover Bad Loipersdorf in eastern Styria: the story of its thermal spring, the parish church of Saint Florian and the rolling Styrian countryside.",
    "kicker": "Where an oil search changed a village’s future",
    "lead": "Bad Loipersdorf lies among the gentle hills of eastern Styria. Its modern story began when a search for oil and gas unexpectedly uncovered thermal water, while the historic village centre retained the quiet character of a rural Styrian community.",
    "support": "Explore the village centre, the parish church of Saint Florian and the surrounding eastern Styrian countryside on the Europe Explorer map.",
    "cta": "Explore Bad Loipersdorf on the map",
    "storyTitle": "From an oil prospect to a thermal destination",
    "factLabel": "Did you know?",
    "fact": "The municipality officially adopted the name Bad Loipersdorf on 1 January 2020, when it received spa-resort status.",
    "imageAlt": "Aerial view of the Loipersdorf thermal resort, its outdoor pools and green grounds in the Styrian countryside.",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "The eight closest other destinations by actual distance, including places across national borders.",
    "distance": "approx.",
    "back": "Back to Styria",
    "tag": "DISCOVERY MAP",
    "story": "Bad Loipersdorf lies among the gentle hills of eastern Styria. Within a few decades, this rural municipality became one of Austria’s best-known thermal destinations. The turning point came on 10 July 1972, when an exploratory well named Binderberg I, drilled for oil and gas, struck mineral-rich water mixed with carbon dioxide. Thermalquelle Loipersdorf was founded in 1975, and on 15 July 1978 the first two pools of the Schaffelbad opened. The main thermal complex followed on 25 September 1981. Hotels and year-round visitors gradually reshaped the local economy. Since 1 January 2020, the municipality has officially used the name Bad Loipersdorf as a spa resort. The parish church of Saint Florian, built in 1761, and the Styrian countryside preserve the quieter character of the settlement."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Estiria",
    "title": "Bad Loipersdorf – aguas termales y colinas de Estiria oriental | Europe Explorer",
    "description": "Descubre Bad Loipersdorf, en Estiria oriental: la historia de sus aguas termales, la iglesia de san Florián y el paisaje rural de la región.",
    "kicker": "Donde una búsqueda de petróleo cambió el futuro del pueblo",
    "lead": "Bad Loipersdorf se encuentra entre las suaves colinas de Estiria oriental. Su historia moderna comenzó cuando una búsqueda de petróleo y gas descubrió inesperadamente agua termal, mientras el núcleo histórico conservaba el carácter tranquilo de una localidad rural.",
    "support": "Explora el centro del municipio, la iglesia parroquial de san Florián y el paisaje de Estiria oriental en el mapa de Europe Explorer.",
    "cta": "Explorar Bad Loipersdorf en el mapa",
    "storyTitle": "De una prospección petrolífera a un destino termal",
    "factLabel": "¿Sabías que…?",
    "fact": "El municipio adoptó oficialmente el nombre Bad Loipersdorf el 1 de enero de 2020, al recibir la categoría de localidad balnearia.",
    "imageAlt": "Vista aérea del complejo termal de Loipersdorf, con piscinas exteriores y zonas verdes en el paisaje de Estiria.",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los otros ocho destinos más cercanos según la distancia real, también al otro lado de las fronteras.",
    "distance": "aprox.",
    "back": "Volver a Estiria",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "story": "Bad Loipersdorf se encuentra entre las suaves colinas de Estiria oriental. En pocas décadas, este municipio se convirtió en destino termal. El cambio llegó el 10 de julio de 1972, cuando una perforación llamada Binderberg I, realizada en busca de petróleo y gas, encontró agua rica en minerales y dióxido de carbono. En 1975 se fundó Thermalquelle Loipersdorf y, el 15 de julio de 1978, abrieron las dos primeras piscinas del Schaffelbad. El complejo principal llegó el 25 de septiembre de 1981. Después aparecieron hoteles y turismo durante todo el año. Desde el 1 de enero de 2020, el municipio lleva oficialmente el nombre de Bad Loipersdorf como localidad balnearia. La iglesia de san Florián, construida en 1761, y el paisaje agrícola recuerdan la historia más antigua del lugar."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Styrie",
    "title": "Bad Loipersdorf – sources thermales et collines de Styrie orientale | Europe Explorer",
    "description": "Découvrez Bad Loipersdorf, en Styrie orientale : l’histoire de sa source thermale, l’église Saint-Florian et les paysages ruraux de la région.",
    "kicker": "Là où une recherche de pétrole a changé l’avenir du village",
    "lead": "Bad Loipersdorf se trouve dans les collines douces de la Styrie orientale. Son histoire moderne commence par la découverte inattendue d’eau thermale lors d’une recherche de pétrole et de gaz, tandis que le vieux centre conserve le calme d’une commune rurale.",
    "support": "Explorez le centre du village, l’église paroissiale Saint-Florian et les paysages de Styrie orientale sur la carte Europe Explorer.",
    "cta": "Explorer Bad Loipersdorf sur la carte",
    "storyTitle": "D’un forage pétrolier à une destination thermale",
    "factLabel": "Le saviez-vous ?",
    "fact": "La commune a officiellement adopté le nom Bad Loipersdorf le 1er janvier 2020, avec son statut de station thermale.",
    "imageAlt": "Vue aérienne du complexe thermal de Loipersdorf, de ses bassins extérieurs et de ses espaces verts dans la campagne styrienne.",
    "relatedHeading": "Continuez à explorer l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, y compris au-delà des frontières.",
    "distance": "env.",
    "back": "Retour en Styrie",
    "tag": "CARTE DE DÉCOUVERTE",
    "story": "Bad Loipersdorf se trouve dans les collines de la Styrie orientale. En quelques décennies, cette commune est devenue une station thermale réputée. Le tournant survint le 10 juillet 1972 : un forage nommé Binderberg I, destiné à rechercher du pétrole et du gaz, atteignit une eau riche en minéraux et en dioxyde de carbone. Thermalquelle Loipersdorf fut fondée en 1975 et, le 15 juillet 1978, les deux premiers bassins du Schaffelbad ouvrirent. Le grand complexe thermal suivit le 25 septembre 1981. Hôtels et visiteurs toute l’année transformèrent l’économie locale. Depuis le 1er janvier 2020, la commune porte officiellement le nom de Bad Loipersdorf et bénéficie du statut de station thermale. L’église Saint-Florian de 1761 et les paysages agricoles témoignent d’une histoire plus ancienne."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Stiria",
    "title": "Bad Loipersdorf – sorgenti termali e colline della Stiria orientale | Europe Explorer",
    "description": "Scopri Bad Loipersdorf, nella Stiria orientale: la storia della sorgente termale, la chiesa di san Floriano e il paesaggio rurale stiriano.",
    "kicker": "Dove una ricerca di petrolio cambiò il futuro del paese",
    "lead": "Bad Loipersdorf sorge tra le dolci colline della Stiria orientale. La sua storia moderna iniziò con la scoperta inattesa di acqua termale durante una ricerca di petrolio e gas, mentre il centro storico conservava il carattere tranquillo di un comune rurale.",
    "support": "Esplora il centro del paese, la chiesa parrocchiale di san Floriano e il paesaggio della Stiria orientale sulla mappa di Europe Explorer.",
    "cta": "Esplora Bad Loipersdorf sulla mappa",
    "storyTitle": "Da una ricerca petrolifera a una località termale",
    "factLabel": "Lo sapevi?",
    "fact": "Il comune ha adottato ufficialmente il nome Bad Loipersdorf il 1º gennaio 2020, ottenendo lo status di località termale.",
    "imageAlt": "Veduta aerea del complesso termale di Loipersdorf, con piscine all’aperto e aree verdi nel paesaggio stiriano.",
    "relatedHeading": "Continua a esplorare l’Europa",
    "relatedIntro": "Le altre otto destinazioni più vicine in base alla distanza reale, anche oltre i confini nazionali.",
    "distance": "circa",
    "back": "Torna in Stiria",
    "tag": "MAPPA DI SCOPERTA",
    "story": "Bad Loipersdorf sorge tra le dolci colline della Stiria orientale. In pochi decenni questo comune rurale è diventato una nota località termale austriaca. La svolta arrivò il 10 luglio 1972, quando una perforazione chiamata Binderberg I, avviata alla ricerca di petrolio e gas, raggiunse acqua ricca di minerali e anidride carbonica. Nel 1975 fu fondata Thermalquelle Loipersdorf e il 15 luglio 1978 aprirono le prime due vasche dello Schaffelbad. Il complesso principale seguì il 25 settembre 1981. Alberghi e visitatori durante tutto l’anno trasformarono l’economia locale. Dal 1º gennaio 2020 il comune porta ufficialmente il nome Bad Loipersdorf come località termale. La chiesa di san Floriano del 1761 e il paesaggio agricolo raccontano una storia più antica."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Stiermarken",
    "title": "Bad Loipersdorf – thermale bronnen en heuvels van Oost-Stiermarken | Europe Explorer",
    "description": "Ontdek Bad Loipersdorf in Oost-Stiermarken: het verhaal van het thermale water, de Sint-Florianuskerk en het landelijke landschap.",
    "kicker": "Waar een zoektocht naar olie de toekomst van het dorp veranderde",
    "lead": "Bad Loipersdorf ligt tussen de glooiende heuvels van Oost-Stiermarken. De moderne geschiedenis begon met een onverwachte vondst van thermaal water tijdens een zoektocht naar olie en gas, terwijl de oude dorpskern haar landelijke karakter behield.",
    "support": "Ontdek het dorpscentrum, de parochiekerk van de heilige Florianus en het landschap van Oost-Stiermarken op de Europe Explorer-kaart.",
    "cta": "Ontdek Bad Loipersdorf op de kaart",
    "storyTitle": "Van proefboring naar thermenbestemming",
    "factLabel": "Wist je dat?",
    "fact": "De gemeente nam op 1 januari 2020 officieel de naam Bad Loipersdorf aan en kreeg de status van kuuroord.",
    "imageAlt": "Luchtfoto van het thermencomplex Loipersdorf met buitenbaden, groene zones en het glooiende landschap van Stiermarken.",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen op basis van de werkelijke afstand, ook over landsgrenzen heen.",
    "distance": "ca.",
    "back": "Terug naar Stiermarken",
    "tag": "ONTDEKKINGSKAART",
    "story": "Bad Loipersdorf ligt tussen de glooiende heuvels van Oost-Stiermarken. In enkele decennia groeide deze landelijke gemeente uit tot een bekende thermenbestemming in Oostenrijk. Het keerpunt kwam op 10 juli 1972, toen een proefboring met de naam Binderberg I, op zoek naar olie en gas, mineraalrijk water met kooldioxide aanboorde. In 1975 werd Thermalquelle Loipersdorf opgericht en op 15 juli 1978 openden de eerste twee baden van het Schaffelbad. Het grote thermencomplex volgde op 25 september 1981. Hotels en bezoekers het hele jaar door veranderden de lokale economie. Sinds 1 januari 2020 draagt de gemeente officieel de naam Bad Loipersdorf als erkend kuuroord. De parochiekerk van de heilige Florianus uit 1761 en het landelijke landschap herinneren aan de oudere geschiedenis van deze plek."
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
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Bad Loipersdorf</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Bad Loipersdorf', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.01454, longitude: 16.10165 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Bad Loipersdorf', item: canonical }
    ] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Bad Loipersdorf</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
