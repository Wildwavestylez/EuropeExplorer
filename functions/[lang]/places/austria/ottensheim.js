import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/ottensheim'
const DESTINATION_ID = 'at-ottensheim'
const CENTER = { lat: '48.332170', lon: '14.175590', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Ottensheim_-_Ortsansicht_%28a%29.JPG/960px-Ottensheim_-_Ortsansicht_%28a%29.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Ottensheim_-_Ortsansicht_(a).JPG",
  "author": "C.Stadler/Bwag",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 960,
  "height": 540
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "Ottensheim – historické dunajské městečko | Europe Explorer",
    "description": "Objevte Ottensheim v Horním Rakousku: historické náměstí, zámek nad Dunajem, gotický kostel sv. Jiljí a tradiční přívoz.",
    "kicker": "Starý trh mezi Dunajem, Rodlem a Mühlviertelem",
    "lead": "Ottensheim vyrostl na důležitém dunajském přechodu. Jeho historické náměstí, zámek na skalním ostrohu a přívoz dodnes vyprávějí příběh města spojeného s řekou.",
    "support": "Prohlédněte si historické centrum, dunajské nábřeží i okolní krajinu v interaktivní mapě Europe Exploreru.",
    "cta": "Prozkoumat Ottensheim na mapě",
    "storyTitle": "Městečko, jehož dějiny psala řeka",
    "factLabel": "Věděli jste?",
    "fact": "Ottensheim je písemně doložen už roku 1148 a jeho tržní práva potvrdil Babenberk Leopold VI. roku 1228.",
    "imageAlt": "Jihovýchodní pohled na Ottensheim s historickým centrem, Dunajem a zámkem v pozadí",
    "back": "Zpět na průvodce Horním Rakouskem",
    "story": "Ottensheim leží na levém břehu Dunaje u ústí Rodlu. Poloha u brodu a přívozu přivedla obchodníky dávno před první písemnou zmínkou z roku 1148. Roku 1228 potvrdil vévoda Leopold VI. místní tržní práva a udělil městečku také mýtní a celní svobody. Nad řekou stojí zámek na skalním ostrohu. Středověká pevnost přešla roku 1227 k Babenberkům; roku 1527 ji král Ferdinand I. daroval kancléři Niklasu Rabenhauptovi, který ji přestavěl na šlechtické sídlo. Dnes je zámek soukromý a veřejnosti nepřístupný. Historické náměstí doplňuje pozdně gotický kostel sv. Jiljí, jehož stavba začala roku 1467. Požár roku 1899 zničil přibližně 80 procent domů, přesto si Ottensheim uchoval atmosféru starého trhu. Dunajský přívoz v dnešní podobě funguje od roku 1964 a dál spojuje oba břehy."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "Ottensheim – historischer Donaumarkt | Europe Explorer",
    "description": "Entdecken Sie Ottensheim in Oberösterreich: den historischen Marktplatz, das Schloss über der Donau, die spätgotische Ägidiuskirche und die Fähre.",
    "kicker": "Ein alter Markt zwischen Donau, Rodl und Mühlviertel",
    "lead": "Ottensheim entstand an einem wichtigen Donauübergang. Marktplatz, Schloss am Felsvorsprung und Fähre erzählen bis heute von einer Marktgemeinde, deren Geschichte eng mit dem Fluss verbunden ist.",
    "support": "Entdecken Sie den historischen Ortskern, das Donauufer und die Landschaft auf der interaktiven Europe Explorer-Karte.",
    "cta": "Ottensheim auf der Karte entdecken",
    "storyTitle": "Ein Marktort, dessen Geschichte der Fluss prägte",
    "factLabel": "Schon gewusst?",
    "fact": "Ottensheim ist seit 1148 urkundlich belegt; Herzog Leopold VI. bestätigte 1228 seine Marktrechte.",
    "imageAlt": "Südöstlicher Blick auf Ottensheim mit historischem Ortskern, Donau und Schloss im Hintergrund",
    "back": "Zurück zum Reiseführer Oberösterreich",
    "story": "Ottensheim liegt am linken Donauufer nahe der Mündung der Rodl. Der alte Donauübergang förderte den Handel; erstmals urkundlich erwähnt wurde der Ort 1148. 1228 bestätigte Herzog Leopold VI. die Marktrechte und verlieh Zollfreiheiten. Über dem Fluss erhebt sich das Schloss auf einem Felsvorsprung. 1527 schenkte König Ferdinand I. die Herrschaft seinem Kanzler Niklas Rabenhaupt, der die Burg zum Adelssitz umbauen ließ. Das Schloss ist heute privat und nicht öffentlich zugänglich. Den historischen Marktplatz prägt auch die spätgotische Pfarrkirche St. Ägidius, deren Bau 1467 begann. Ein verheerender Brand zerstörte 1899 rund 80 Prozent der Gebäude. Dennoch blieb Ottensheim ein lebendiger Donaumarkt. Die Fähre, in ihrer heutigen Form seit 1964 unterwegs, verbindet die beiden Ufer bis heute."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "Ottensheim – historic Danube market town | Europe Explorer",
    "description": "Discover Ottensheim in Upper Austria: its historic market square, castle above the Danube, late-Gothic parish church and traditional ferry.",
    "kicker": "An old market town between the Danube and the Mühlviertel",
    "lead": "Ottensheim grew around an important Danube crossing. Its market square, hilltop castle and ferry still tell the story of a town shaped by the river.",
    "support": "Explore the historic centre, riverfront and surrounding landscape on the interactive Europe Explorer map.",
    "cta": "Explore Ottensheim on the map",
    "storyTitle": "A market town shaped by the river",
    "factLabel": "Did you know?",
    "fact": "Ottensheim is first documented in 1148; Duke Leopold VI confirmed its market rights in 1228.",
    "imageAlt": "Southeast view of Ottensheim, showing its historic centre, the Danube and the castle in the background",
    "back": "Back to the Upper Austria guide",
    "story": "Ottensheim stands on the left bank of the Danube near the mouth of the Rodl. The river crossing encouraged trade; the settlement was first documented in 1148. In 1228, Duke Leopold VI confirmed its market rights and granted toll privileges. The castle rises from a rocky spur above the river. In 1527, King Ferdinand I gave the estate to his chancellor Niklas Rabenhaupt, who rebuilt the fortress as a residence. The castle is privately owned and not open to the public. The historic market square and late-Gothic parish church of St Aegidius, begun in 1467, define the old centre. A devastating fire destroyed around 80 percent of the buildings in 1899, yet Ottensheim retained its character as a market town. The Danube ferry, operating in its present form since 1964, still connects the two banks."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Ottensheim – histórico pueblo mercado junto al Danubio | Europe Explorer",
    "description": "Descubre Ottensheim, en Alta Austria: su plaza histórica, el castillo sobre el Danubio, la iglesia gótica de San Egidio y el transbordador.",
    "kicker": "Un antiguo mercado entre el Danubio y el Mühlviertel",
    "lead": "Ottensheim nació junto a un importante paso del Danubio. Su plaza histórica, el castillo sobre un promontorio y el transbordador conservan la memoria de una localidad ligada al río.",
    "support": "Explora el casco histórico, la ribera del Danubio y el paisaje cercano en el mapa interactivo de Europe Explorer.",
    "cta": "Explorar Ottensheim en el mapa",
    "storyTitle": "Un pueblo mercado marcado por el río",
    "factLabel": "¿Sabías que…?",
    "fact": "Ottensheim aparece documentado en 1148 y el duque Leopoldo VI confirmó sus derechos de mercado en 1228.",
    "imageAlt": "Vista desde el sureste de Ottensheim, con el casco histórico, el Danubio y el castillo al fondo",
    "back": "Volver a la guía de Alta Austria",
    "story": "Ottensheim se encuentra en la orilla izquierda del Danubio, cerca de la desembocadura del Rodl. La primera mención escrita del lugar data de 1148, cuando su paso fluvial ya favorecía el comercio. En 1228, el duque Leopoldo VI confirmó sus derechos de mercado. Sobre un espolón rocoso domina el castillo. En 1527, el rey Fernando I entregó el señorío a su canciller Niklas Rabenhaupt, quien transformó la fortaleza en residencia. La plaza histórica y la iglesia tardogótica de San Egidio, cuya construcción comenzó en 1467, definen el centro antiguo. Un incendio devastador destruyó cerca del 80 por ciento de los edificios en 1899, pero Ottensheim conservó su carácter de mercado junto al río. El transbordador del Danubio, en su forma actual desde 1964, sigue uniendo ambas orillas."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "Ottensheim – ancien bourg marchand sur le Danube | Europe Explorer",
    "description": "Découvrez Ottensheim en Haute-Autriche : sa place historique, son château au-dessus du Danube, son église gothique et son bac traditionnel.",
    "kicker": "Un ancien marché entre le Danube et le Mühlviertel",
    "lead": "Ottensheim s’est développé autour d’un important passage du Danube. Sa place historique, son château sur un éperon rocheux et son bac racontent une histoire intimement liée au fleuve.",
    "support": "Explorez le centre historique, les quais du Danube et les paysages environnants sur la carte interactive Europe Explorer.",
    "cta": "Explorer Ottensheim sur la carte",
    "storyTitle": "Un bourg marchand façonné par le fleuve",
    "factLabel": "Le saviez-vous ?",
    "fact": "Ottensheim est mentionné dès 1148 ; le duc Léopold VI confirma ses droits de marché en 1228.",
    "imageAlt": "Vue sud-est d’Ottensheim, avec le centre historique, le Danube et le château à l’arrière-plan",
    "back": "Retour au guide de Haute-Autriche",
    "story": "Ottensheim se trouve sur la rive gauche du Danube, près de l’embouchure de la Rodl. L’ancien passage fluvial favorisa le commerce ; le lieu est mentionné pour la première fois en 1148. En 1228, le duc Léopold VI confirma les droits de marché et accorda des franchises douanières. Le château domine le fleuve depuis un éperon rocheux. En 1527, le roi Ferdinand Ier remit le domaine à son chancelier Niklas Rabenhaupt, qui transforma la forteresse en résidence. Le château est privé et fermé au public. La place historique et l’église gothique Saint-Égide, commencée en 1467, structurent le vieux bourg. Un incendie dévastateur détruisit 80 % des bâtiments en 1899, sans effacer le caractère marchand d’Ottensheim. Le bac du Danube, dans sa forme actuelle depuis 1964, relie toujours les deux rives."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Ottensheim – antico borgo mercantile sul Danubio | Europe Explorer",
    "description": "Scopri Ottensheim in Alta Austria: la piazza storica, il castello sopra il Danubio, la chiesa gotica di Sant’Egidio e il traghetto.",
    "kicker": "Un antico mercato tra Danubio e Mühlviertel",
    "lead": "Ottensheim è cresciuta attorno a un importante attraversamento del Danubio. La piazza storica, il castello sul promontorio e il traghetto raccontano ancora il legame del borgo con il fiume.",
    "support": "Esplora il centro storico, il lungofiume e il paesaggio circostante sulla mappa interattiva di Europe Explorer.",
    "cta": "Esplora Ottensheim sulla mappa",
    "storyTitle": "Un borgo mercantile plasmato dal fiume",
    "factLabel": "Lo sapevi?",
    "fact": "Ottensheim è documentata dal 1148; il duca Leopoldo VI confermò i suoi diritti di mercato nel 1228.",
    "imageAlt": "Veduta sud-orientale di Ottensheim, con il centro storico, il Danubio e il castello sullo sfondo",
    "back": "Torna alla guida dell’Alta Austria",
    "story": "Ottensheim sorge sulla riva sinistra del Danubio, vicino alla foce del Rodl. L’antico passaggio fluviale favorì il commercio; la località è documentata per la prima volta nel 1148. Nel 1228 il duca Leopoldo VI confermò i diritti di mercato e concesse esenzioni dai dazi. Il castello domina il fiume da uno sperone roccioso. Nel 1527 Ferdinando I donò la signoria al cancelliere Niklas Rabenhaupt, che trasformò la fortezza in residenza. Il castello è privato e chiuso al pubblico. La piazza storica e la chiesa tardogotica di Sant’Egidio, iniziata nel 1467, definiscono il centro antico. Un incendio devastante distrusse l’80% degli edifici nel 1899, ma Ottensheim conservò il suo carattere di mercato fluviale. Il traghetto sul Danubio, nella forma attuale dal 1964, collega ancora le due rive."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "Ottensheim – historisch marktstadje aan de Donau | Europe Explorer",
    "description": "Ontdek Ottensheim in Opper-Oostenrijk: het historische marktplein, het kasteel boven de Donau, de gotische Sint-Egidiuskerk en de veerpont.",
    "kicker": "Een oude markt tussen de Donau en het Mühlviertel",
    "lead": "Ottensheim ontstond bij een belangrijke oversteek van de Donau. Het historische marktplein, het kasteel op de rots en de veerpont vertellen nog altijd het verhaal van een plaats die met de rivier verbonden is.",
    "support": "Verken het historische centrum, de Donauoever en het omliggende landschap op de interactieve kaart van Europe Explorer.",
    "cta": "Ontdek Ottensheim op de kaart",
    "storyTitle": "Een marktstadje gevormd door de rivier",
    "factLabel": "Wist je dat?",
    "fact": "Ottensheim wordt al in 1148 vermeld; hertog Leopold VI bevestigde de marktrechten in 1228.",
    "imageAlt": "Zuidoostelijk uitzicht op Ottensheim met het historische centrum, de Donau en het kasteel op de achtergrond",
    "back": "Terug naar de gids voor Opper-Oostenrijk",
    "story": "Ottensheim ligt op de linkeroever van de Donau, vlak bij de monding van de Rodl. De oude rivieroversteek stimuleerde de handel; de plaats wordt voor het eerst vermeld in 1148. In 1228 bevestigde hertog Leopold VI de marktrechten. In 1527 schonk koning Ferdinand I het kasteel aan kanselier Niklas Rabenhaupt, die het tot residentie verbouwde. Het kasteel is privébezit en niet toegankelijk voor publiek. Het historische marktplein en de laatgotische parochiekerk van Sint-Egidius, waarvan de bouw in 1467 begon, bepalen het oude centrum. Een brand verwoestte in 1899 ongeveer 80 procent van de bebouwing, maar Ottensheim behield zijn karakter als marktstadje. De Donauveerpont, in haar huidige vorm sinds 1964, verbindt de oevers."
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
    '<span aria-hidden="true">›</span><span aria-current="page">Ottensheim</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Ottensheim',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 48.285847, longitude: 14.373181 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Ottensheim', item: canonical }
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
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Ottensheim</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="540" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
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
