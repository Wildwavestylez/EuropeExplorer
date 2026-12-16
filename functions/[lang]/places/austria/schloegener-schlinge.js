import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/schloegener-schlinge'
const DESTINATION_ID = 'at-schloegener-schlinge'
// Independent natural destination; no city hub or local landmark cluster.
const CENTER = { lat: '48.43667', lon: '13.86000', zoom: '13' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const CITY = {
  "cs": "Schlögener Schlinge",
  "de": "Schlögener Schlinge",
  "en": "Schlögen Oxbow",
  "es": "Meandro de Schlögen",
  "fr": "Méandre de Schlögen",
  "it": "Meandro di Schlögen",
  "nl": "Schlögenbocht"
}
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Schl%C3%B6gener_Schlinge%2C_Gesamtansicht_und_Schl%C3%B6gener_Blick.jpg/1280px-Schl%C3%B6gener_Schlinge%2C_Gesamtansicht_und_Schl%C3%B6gener_Blick.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Schl%C3%B6gener_Schlinge,_Gesamtansicht_und_Schl%C3%B6gener_Blick.jpg",
  "author": "Thomas Ledl",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 1280,
  "height": 853
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "Schlögener Schlinge – velký dunajský meandr v Horním Rakousku | Europe Explorer",
    "description": "Objevte Schlögener Schlinge v Horním Rakousku: dvojitý oblouk Dunaje, úzké průlomové údolí a slavnou vyhlídku Schlögener Blick.",
    "kicker": "Dunaj dvakrát mění směr v úzkém údolí",
    "lead": "Mezi zalesněnými svahy se Dunaj stáčí do dvou oblouků a obtéká skalnatý výběžek. Schlögener Schlinge patří k nejvýraznějším přírodním scenériím Horního Rakouska.",
    "support": "Prozkoumejte meandr, vyhlídku Schlögener Blick a okolní dunajské údolí na interaktivní mapě Europe Exploreru.",
    "cta": "Prozkoumat Schlögener Schlinge na mapě",
    "storyTitle": "Říční oblouk vytesaný do skály",
    "factLabel": "Věděli jste?",
    "fact": "Nejznámější pohled na meandr se otevírá z vyhlídky Schlögener Blick nad údolím.",
    "imageAlt": "Panoramatický pohled z vyhlídky Schlögener Blick na dvojitý meandr Dunaje.",
    "visitTitle": "Vyhlídka nad meandrem",
    "visitText": "K vyhlídce se dostanete pěšky ze Schlögenu nebo lesní cestou od parkoviště ve Schlögenleitenu. Regionální turistický portál upozorňuje, že přístup není bezbariérový; před cestou ověřte aktuální značení a podmínky stezek.",
    "officialLabel": "Oficiální informace regionu Donau Oberösterreich"
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "Schlögener Schlinge – die große Donauschleife in Oberösterreich | Europe Explorer",
    "description": "Entdecken Sie die Schlögener Schlinge in Oberösterreich: zwei markante Flussbögen, das enge Durchbruchstal und den Aussichtspunkt Schlögener Blick.",
    "kicker": "Wo die Donau zweimal ihre Richtung ändert",
    "lead": "Zwischen bewaldeten Hängen windet sich die Donau in zwei Bögen um einen felsigen Höhenrücken. Die Schlögener Schlinge gehört zu den eindrucksvollsten Naturlandschaften Oberösterreichs.",
    "support": "Entdecken Sie die Flussschlinge, den Aussichtspunkt Schlögener Blick und das Donautal auf der interaktiven Europe-Explorer-Karte.",
    "cta": "Schlögener Schlinge auf der Karte entdecken",
    "storyTitle": "Ein Flussbogen tief im Felsental",
    "factLabel": "Schon gewusst?",
    "fact": "Den bekanntesten Blick auf die Donauschlinge bietet der Aussichtspunkt Schlögener Blick hoch über dem Tal.",
    "imageAlt": "Panoramablick vom Aussichtspunkt Schlögener Blick auf die doppelte Donauschlinge.",
    "visitTitle": "Der Aussichtspunkt über der Donau",
    "visitText": "Zum Aussichtspunkt führen Wanderwege von Schlögen sowie ein Waldweg vom Parkplatz in Schlögenleiten. Das regionale Tourismusportal weist darauf hin, dass der Zugang nicht barrierefrei ist. Prüfen Sie vor der Wanderung die aktuelle Wegmarkierung und Bedingungen.",
    "officialLabel": "Offizielle Informationen der Donauregion Oberösterreich"
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "Schlögen Oxbow – the Danube’s great double bend | Europe Explorer",
    "description": "Discover the Schlögen Oxbow in Upper Austria: the Danube’s double bend, a narrow gorge and the famous Schlögener Blick lookout.",
    "kicker": "Where the Danube turns back on itself",
    "lead": "Between wooded hillsides, the Danube sweeps around a rocky ridge in two broad bends. The Schlögen Oxbow is one of Upper Austria’s most distinctive river landscapes.",
    "support": "Explore the oxbow, the Schlögener Blick lookout and the surrounding Danube valley on the interactive Europe Explorer map.",
    "cta": "Explore the Schlögen Oxbow on the map",
    "storyTitle": "A river bend carved into the hills",
    "factLabel": "Did you know?",
    "fact": "The best-known panorama of the oxbow opens from the Schlögener Blick lookout high above the valley.",
    "imageAlt": "Panoramic view from the Schlögener Blick lookout over the Danube’s double bend.",
    "visitTitle": "The lookout above the river",
    "visitText": "Walking paths reach the lookout from Schlögen, and a woodland route starts at the car park in Schlögenleiten. The regional tourism authority notes that the access is not wheelchair accessible. Check current trail signs and conditions before setting out.",
    "officialLabel": "Official information from the Danube Upper Austria region"
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Schlögener Schlinge – el gran meandro doble del Danubio | Europe Explorer",
    "description": "Descubre Schlögener Schlinge en Alta Austria: dos curvas del Danubio, un valle encajado y el famoso mirador Schlögener Blick.",
    "kicker": "El lugar donde el Danubio vuelve sobre su curso",
    "lead": "Entre laderas boscosas, el Danubio rodea una elevación rocosa con dos grandes curvas. Schlögener Schlinge es uno de los paisajes fluviales más singulares de Alta Austria.",
    "support": "Explora el meandro, el mirador Schlögener Blick y el valle del Danubio en el mapa interactivo de Europe Explorer.",
    "cta": "Explorar Schlögener Schlinge en el mapa",
    "storyTitle": "Una curva del río excavada en la roca",
    "factLabel": "¿Sabías que…?",
    "fact": "La panorámica más conocida del meandro se contempla desde el mirador Schlögener Blick, sobre el valle.",
    "imageAlt": "Vista panorámica desde el mirador Schlögener Blick sobre el doble meandro del Danubio.",
    "visitTitle": "El mirador sobre el río",
    "visitText": "Se puede llegar al mirador a pie desde Schlögen o por un sendero forestal desde el aparcamiento de Schlögenleiten. La oficina regional de turismo indica que el acceso no es apto para sillas de ruedas. Comprueba el estado y la señalización de los senderos antes de salir.",
    "officialLabel": "Información oficial de la región del Danubio de Alta Austria"
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "Schlögener Schlinge – le grand méandre du Danube | Europe Explorer",
    "description": "Découvrez la Schlögener Schlinge en Haute-Autriche : les deux courbes du Danube, une vallée encaissée et le belvédère du Schlögener Blick.",
    "kicker": "Là où le Danube revient sur son cours",
    "lead": "Entre des versants boisés, le Danube contourne un éperon rocheux en deux grands méandres. La Schlögener Schlinge est l’un des paysages fluviaux les plus remarquables de Haute-Autriche.",
    "support": "Explorez le méandre, le belvédère du Schlögener Blick et la vallée du Danube sur la carte interactive Europe Explorer.",
    "cta": "Explorer la Schlögener Schlinge sur la carte",
    "storyTitle": "Un méandre creusé dans la vallée rocheuse",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le panorama le plus célèbre s’admire depuis le belvédère du Schlögener Blick, au-dessus de la vallée.",
    "imageAlt": "Vue panoramique depuis le belvédère du Schlögener Blick sur le double méandre du Danube.",
    "visitTitle": "Le belvédère au-dessus du fleuve",
    "visitText": "Des sentiers permettent de rejoindre le belvédère depuis Schlögen ; un chemin forestier part aussi du parking de Schlögenleiten. L’office régional du tourisme précise que l’accès n’est pas adapté aux fauteuils roulants. Vérifiez le balisage et l’état des chemins avant le départ.",
    "officialLabel": "Informations officielles de la région du Danube en Haute-Autriche"
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Schlögener Schlinge – la grande ansa del Danubio | Europe Explorer",
    "description": "Scopri la Schlögener Schlinge in Alta Austria: le due curve del Danubio, la valle incassata e il belvedere Schlögener Blick.",
    "kicker": "Dove il Danubio cambia direzione due volte",
    "lead": "Tra pendii boscosi, il Danubio gira attorno a uno sperone roccioso formando due ampie curve. La Schlögener Schlinge è uno dei paesaggi fluviali più caratteristici dell’Alta Austria.",
    "support": "Esplora l’ansa, il belvedere Schlögener Blick e la valle del Danubio sulla mappa interattiva di Europe Explorer.",
    "cta": "Esplora la Schlögener Schlinge sulla mappa",
    "storyTitle": "Un’ansa scavata nella valle rocciosa",
    "factLabel": "Lo sapevi?",
    "fact": "La veduta più famosa dell’ansa si apre dal belvedere Schlögener Blick, in alto sopra la valle.",
    "imageAlt": "Veduta panoramica dal belvedere Schlögener Blick sulla doppia ansa del Danubio.",
    "visitTitle": "Il belvedere sopra il fiume",
    "visitText": "Il belvedere si raggiunge a piedi da Schlögen oppure lungo un sentiero nel bosco dal parcheggio di Schlögenleiten. L’ente turistico regionale segnala che l’accesso non è adatto alle sedie a rotelle. Prima di partire, verifica la segnaletica e le condizioni dei sentieri.",
    "officialLabel": "Informazioni ufficiali della regione del Danubio dell’Alta Austria"
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "Schlögener Schlinge – de grote dubbele Donaubocht | Europe Explorer",
    "description": "Ontdek de Schlögener Schlinge in Opper-Oostenrijk: twee grote rivierbochten, een smal dal en het uitzichtpunt Schlögener Blick.",
    "kicker": "Waar de Donau tweemaal van richting verandert",
    "lead": "Tussen beboste hellingen maakt de Donau twee grote bochten rond een rotsachtige heuvelrug. De Schlögener Schlinge is een van de bijzonderste rivierlandschappen van Opper-Oostenrijk.",
    "support": "Verken de rivierbocht, het uitzichtpunt Schlögener Blick en het Donaudal op de interactieve kaart van Europe Explorer.",
    "cta": "Ontdek de Schlögener Schlinge op de kaart",
    "storyTitle": "Een rivierbocht uitgesneden in het rotsdal",
    "factLabel": "Wist je dat?",
    "fact": "Het bekendste panorama op de rivierbocht ligt bij het uitzichtpunt Schlögener Blick hoog boven het dal.",
    "imageAlt": "Panoramisch uitzicht vanaf Schlögener Blick over de dubbele bocht van de Donau.",
    "visitTitle": "Het uitzichtpunt boven de rivier",
    "visitText": "Het uitzichtpunt is te voet bereikbaar vanuit Schlögen; een bospad begint ook bij de parkeerplaats in Schlögenleiten. De regionale toeristische dienst meldt dat de toegang niet rolstoeltoegankelijk is. Controleer vóór vertrek de actuele routeaanduidingen en wandelomstandigheden.",
    "officialLabel": "Officiële informatie van de Donauregio Opper-Oostenrijk"
  }
}
const STORIES = {
  "cs": "Schlögener Schlinge patří k nejpůsobivějším místům horního Dunaje. Řeka se tu mezi zalesněnými svahy stáčí do dvou výrazných oblouků a obtéká skalnatý výběžek. Úzké průlomové údolí vzniklo dlouhým zařezáváním Dunaje do odolného podloží během vývoje krajiny. Nejznámější pohled se otevírá z vyhlídky Schlögener Blick. Pěší cesta k ní vede od Schlögenu, další přístup nabízí lesní trasa od parkoviště ve Schlögenleitenu. Z výšky je dobře patrné, jak se proud dvakrát obrací a znovu hledá cestu mezi kopci. Meandr leží přibližně na půli cesty mezi Pasovem a Lincem; jeho jižní břeh patří k obci Haibach ob der Donau. Dunaj zde utvářel nejen krajinu, ale také život lidí. Lodní doprava, někdejší vinařství a každodenní práce u řeky zanechaly v údolí svou stopu.",
  "de": "Die Schlögener Schlinge zählt zu den eindrucksvollsten Landschaftsbildern an der oberen Donau. Zwischen bewaldeten Hängen beschreibt der Fluss zwei Bögen und umfährt einen felsigen Höhenrücken. Das enge Durchbruchstal entstand, als sich die Donau tief in widerständiges Gestein einschnitt. Besonders bekannt ist der Blick vom Aussichtspunkt Schlögener Blick. Ein Wanderweg führt von Schlögen hinauf; eine weitere Route verläuft vom Parkplatz in Schlögenleiten durch den Wald. Von oben lässt sich erkennen, wie der Strom seine Richtung zweimal ändert und sich zwischen den Hügeln hindurchwindet. Die Schlinge liegt etwa auf halbem Weg zwischen Passau und Linz; das Südufer gehört zur Gemeinde Haibach ob der Donau. Der Fluss prägte nicht nur das Relief, sondern auch das Leben im Tal.",
  "en": "The Schlögener Schlinge is one of the most striking landscapes along the upper Danube. Between wooded hillsides, the river makes two sweeping bends around a rocky ridge. The narrow gorge formed as the Danube gradually cut into resistant bedrock. The best-known view is from the Schlögener Blick lookout, reached by a hiking path from Schlögen or a woodland route from the car park at Schlögenleiten. From above, the river’s double change of direction becomes clear as the broad current turns back before continuing through the hills. The bend lies roughly halfway between Passau and Linz, and its southern bank belongs to Haibach ob der Donau. The Danube shaped more than the scenery here. Navigation, historic wine-growing and everyday life along the water all left their mark on the valley.",
  "es": "La Schlögener Schlinge es uno de los paisajes más llamativos del alto Danubio. Entre laderas boscosas, el río describe dos grandes curvas alrededor de una elevación rocosa. El estrecho valle encajado se formó cuando el Danubio fue excavando lentamente su cauce en la roca resistente. La vista más conocida se disfruta desde el mirador Schlögener Blick, al que se llega por un sendero desde Schlögen o por una ruta forestal desde el aparcamiento de Schlögenleiten. Desde arriba se aprecia cómo la corriente cambia dos veces de dirección antes de continuar entre las colinas. El meandro está aproximadamente a medio camino entre Passau y Linz; la orilla sur pertenece a Haibach ob der Donau. El río ha modelado tanto el relieve como la vida local.",
  "fr": "La Schlögener Schlinge est l’un des paysages les plus remarquables du haut Danube. Entre des versants boisés, le fleuve dessine deux grands méandres autour d’un éperon rocheux. Cette vallée encaissée s’est formée lorsque le Danube a creusé son lit dans une roche résistante. Le panorama le plus célèbre s’admire depuis le belvédère du Schlögener Blick, accessible par un sentier depuis Schlögen ou par un chemin forestier au départ du parking de Schlögenleiten. Depuis la plateforme, on distingue le double changement de direction du fleuve avant qu’il ne poursuive sa route entre les collines. Le méandre se situe à mi-chemin environ entre Passau et Linz ; sa rive sud appartient à Haibach ob der Donau. Le Danube a façonné le relief autant que la vie locale.",
  "it": "La Schlögener Schlinge è uno dei paesaggi più suggestivi dell’alto Danubio. Tra pendii boscosi, il fiume disegna due ampie curve attorno a uno sperone roccioso. La stretta valle si è formata mentre il Danubio scavava il proprio corso nella roccia resistente. Il panorama più famoso si ammira dal belvedere Schlögener Blick, raggiungibile a piedi da Schlögen o lungo un sentiero nel bosco dal parcheggio di Schlögenleiten. Dall’alto si vede il doppio cambio di direzione del fiume prima che prosegua tra le colline. Il meandro si trova circa a metà strada tra Passau e Linz; la riva meridionale appartiene a Haibach ob der Donau. Il Danubio ha modellato il paesaggio e la vita locale. Il panorama cambia con la luce e con le stagioni.",
  "nl": "De Schlögener Schlinge is een van de indrukwekkendste landschappen aan de bovenloop van de Donau. Tussen beboste hellingen maakt de rivier twee grote bochten rond een rotsachtige heuvelrug. Het smalle doorbraakdal ontstond doordat de Donau zich diep in hard gesteente insneed. Het bekendste uitzicht ligt bij het panoramapunt Schlögener Blick. Vanuit Schlögen loopt een wandelpad omhoog; een andere bosroute begint bij de parkeerplaats in Schlögenleiten. Vanaf het uitkijkpunt is goed te zien hoe de rivier tweemaal van richting verandert voordat hij verder stroomt tussen de heuvels. De bocht ligt ongeveer halverwege Passau en Linz; de zuidelijke oever behoort tot Haibach ob der Donau. De Donau bepaalde niet alleen het landschap, maar ook het leven langs het water."
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="crumb"><a href="/' + lang + '/places/austria">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + '/places/austria/upper-austria">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(CITY[lang]) + '</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'Landform', name: CITY[lang], alternateName: ['Schlögener Schlinge', 'Schlögen Oxbow', 'Donauschlinge'], description: t.description, url: canonical, image: PHOTO.src, containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, geo: { '@type': 'GeoCoordinates', latitude: 48.43667, longitude: 13.86 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + '/places/austria' },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + '/places/austria/upper-austria' },
      { '@type': 'ListItem', position: 3, name: CITY[lang], item: canonical }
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
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:42px clamp(24px,8vw,130px);background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.visit{padding:34px clamp(24px,12vw,190px) 48px;background:#142437;border-top:1px solid #293b4c}.visit-inner{max-width:900px;margin:auto}.visit h2{font:700 26px Manrope,sans-serif;color:#f4f1e9}.visit p{color:#b8c5cd;line-height:1.8}.visit a{color:#f1c08d}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:34px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:30px 22px 34px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><p class="kicker">${escapeHtml(t.kicker)}</p><h1>${escapeHtml(CITY[lang])}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang).replace(/&/g, '&amp;')}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="853" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit"><a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">${PHOTO.author} / Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(STORIES[lang])}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
<section class="visit"><div class="visit-inner"><h2>${escapeHtml(t.visitTitle)}</h2><p>${escapeHtml(t.visitText)}</p><p><a href="https://www.donauregion.at/en/services/danube-shipping/shipping-piers/oesterreich-poi/detail/430002469/schloegener-donaublick-viewing-point-and-rest-spot.html" target="_blank" rel="noopener noreferrer">${escapeHtml(t.officialLabel)} ↗</a></p></div></section>
${discovery}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">Europe Explorer ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
