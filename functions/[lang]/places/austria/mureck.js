import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/mureck'
const DESTINATION_ID = 'at-mureck'
const CENTER = { lat: '46.7075', lon: '15.77472', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/steiermark'
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/9/94/Mureck_ehem_Bezirksgericht_Hauptplatz_14.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Mureck_ehem_Bezirksgericht_Hauptplatz_14.jpg',
  author: 'Isiwal',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 5575,
  height: 3851
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Štýrsko",
    "title": "Mureck – historické město na Muru a slavná lodní mlýnice | Europe Explorer",
    "description": "Objevte Mureck na jihu Štýrska: historické centrum, kostel sv. Bartoloměje, plovoucí lodní mlýnici a lužní krajinu na hranici se Slovinskem.",
    "kicker": "Pohraniční město, které vyrostlo u řeky Mur",
    "lead": "Mureck spojuje příběh starého říčního tržiště s jedinečnou lodní mlýnicí a lužní krajinou na hranici Rakouska a Slovinska.",
    "support": "Prozkoumejte hlavní náměstí, farní kostel, lodní mlýnici i okolí řeky Mury na mapě Europe Exploreru.",
    "cta": "Prozkoumat Mureck na mapě",
    "storyTitle": "Město, jehož dějiny utvářela řeka Mur",
    "factLabel": "Věděli jste?",
    "fact": "Murecká Schiffsmühle, obnovená roku 1997, je jedinou tradičně postavenou plovoucí a funkční lodní mlýnicí ve střední Evropě.",
    "imageAlt": "Historický dům bývalého okresního soudu a Schillerův pomník na hlavním náměstí v Murecku.",
    "back": "Zpět do Štýrska",
    "story": "Mureck leží na jižním okraji Štýrska, kde se řeka Mur dotýká slovinské hranice. Jeho vznik souvisel s cestami podél řeky i s hradem Obermureck na protějším břehu, poprvé připomínaným roku 1148. Mur byla po staletí dopravní tepnou a její proud poháněl mlýny, které zpracovávaly obilí z okolních vesnic. Farní kostel sv. Bartoloměje má tradici sahající k roku 1187; dnešní barokní stavba byla dokončena roku 1780 a zachovala starší gotickou věž. Na hlavním náměstí stojí měšťanské domy, radnice a Mariánský sloup. Říční minulost připomíná plovoucí lodní mlýnice, obnovená podle historického vzoru roku 1997. Nedaleké lužní lesy a stezky podél Mury dávají městu klidný charakter pohraničního sídla v lužní krajině."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Steiermark",
    "title": "Mureck – historische Stadt an der Mur und berühmte Schiffsmühle | Europe Explorer",
    "description": "Entdecken Sie Mureck in der Südsteiermark: Hauptplatz, Pfarrkirche St. Bartholomäus, schwimmende Schiffsmühle und Murecken an der slowenischen Grenze.",
    "kicker": "Eine Grenzstadt, geprägt vom Fluss Mur",
    "lead": "Mureck verbindet die Geschichte eines alten Flussortes mit einer besonderen Schiffsmühle und den Aulandschaften an der Grenze zu Slowenien.",
    "support": "Entdecken Sie Hauptplatz, Pfarrkirche, Schiffsmühle und die Murecken auf der Europe-Explorer-Karte.",
    "cta": "Mureck auf der Karte entdecken",
    "storyTitle": "Eine Stadt, deren Geschichte vom Fluss erzählt",
    "factLabel": "Schon gewusst?",
    "fact": "Die 1997 wiedererrichtete Murecker Schiffsmühle gilt als einzige schwimmende und funktionierende Mühle Mitteleuropas in traditioneller Bauweise.",
    "imageAlt": "Das ehemalige Bezirksgerichtsgebäude und das Schillerdenkmal am Hauptplatz von Mureck.",
    "back": "Zurück zur Steiermark",
    "story": "Mureck liegt im Süden der Steiermark, wo die Mur die slowenische Grenze berührt. Die Entwicklung des Ortes war mit den Flusswegen und der Burg Obermureck am gegenüberliegenden Ufer verbunden, die 1148 erstmals erwähnt wurde. Die Mur diente jahrhundertelang als Verkehrsweg; ihre Strömung trieb Mühlen an, die Getreide aus den umliegenden Dörfern mahlten. Die Pfarrkirche zum heiligen Bartholomäus ist seit 1187 belegt. Der heutige Barockbau wurde 1780 vollendet und bewahrte den älteren gotischen Turm. Am Hauptplatz stehen Bürgerhäuser, Rathaus und Mariensäule. Murecks Flussgeschichte wird besonders in der Schiffsmühle lebendig: Die schwimmende Mühle wurde 1997 nach historischem Vorbild neu errichtet. Murecken und Wege am Fluss verleihen der Grenzstadt eine ruhige, naturnahe Atmosphäre."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Styria",
    "title": "Mureck – a historic Mur town and its remarkable ship mill | Europe Explorer",
    "description": "Discover Mureck in southern Styria: its historic square, St Bartholomew’s Church, floating ship mill and floodplain landscape beside Slovenia.",
    "kicker": "A border town shaped by the River Mur",
    "lead": "Mureck brings together the story of an old river settlement, a remarkable floating mill and the floodplain woodland on Austria’s Slovenian border.",
    "support": "Explore the main square, parish church, ship mill and riverside landscape on the Europe Explorer map.",
    "cta": "Explore Mureck on the map",
    "storyTitle": "A town shaped by the River Mur",
    "factLabel": "Did you know?",
    "fact": "Rebuilt in 1997, the Mureck ship mill is described as Central Europe’s only traditionally built, floating and working ship mill.",
    "imageAlt": "The former district court building and Schiller monument on Mureck’s main square.",
    "back": "Back to Styria",
    "story": "Mureck lies in southern Styria, where the River Mur meets the Slovenian border. Its growth was shaped by routes along the river and by Obermureck Castle on the opposite bank, first recorded in 1148. For centuries the Mur served as a transport route, and its current powered mills that ground grain for nearby villages. The parish church of St Bartholomew has a history reaching back to 1187. The present Baroque building was completed in 1780 and retains an older Gothic tower. Civic houses, the town hall and a Marian column frame the main square. Mureck’s river heritage lives on in its ship mill, rebuilt in 1997 to a historic design. Floodplain woodland and riverside paths give this border town a quiet, distinctive setting."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Estiria",
    "title": "Mureck – ciudad histórica junto al Mur y su molino flotante | Europe Explorer",
    "description": "Descubre Mureck, en el sur de Estiria: su plaza histórica, la iglesia de San Bartolomé, el molino flotante y los bosques de ribera junto a Eslovenia.",
    "kicker": "Una ciudad fronteriza marcada por el río Mur",
    "lead": "Mureck reúne la memoria de un antiguo enclave fluvial, un molino flotante excepcional y los bosques aluviales de la frontera eslovena.",
    "support": "Explora la plaza principal, la iglesia parroquial, el molino y el paisaje del río en el mapa de Europe Explorer.",
    "cta": "Explorar Mureck en el mapa",
    "storyTitle": "Una ciudad cuya historia sigue el curso del río",
    "factLabel": "¿Sabías que…?",
    "fact": "Reconstruido en 1997, el molino flotante de Mureck se considera el único molino de barco tradicional, flotante y funcional de Europa Central.",
    "imageAlt": "El antiguo edificio del juzgado de distrito y el monumento a Schiller en la plaza principal de Mureck.",
    "back": "Volver a Estiria",
    "story": "Mureck se encuentra en el sur de Estiria, donde el río Mur marca la frontera eslovena. Su desarrollo estuvo ligado a las rutas fluviales y al castillo de Obermureck, en la orilla opuesta, mencionado ya en 1148. Durante siglos, el Mur fue una vía de transporte y su corriente movía molinos que molían el grano de las aldeas cercanas. La iglesia parroquial de San Bartolomé tiene una historia que se remonta a 1187. El edificio barroco se terminó en 1780 y conserva una torre gótica anterior. En la plaza principal se encuentran casas burguesas, el ayuntamiento y una columna mariana. El pasado fluvial revive en el molino flotante, reconstruido en 1997 según un modelo histórico. Los bosques de ribera y los senderos junto al Mur completan el carácter tranquilo de esta ciudad fronteriza."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Styrie",
    "title": "Mureck – ville historique sur la Mur et son moulin flottant | Europe Explorer",
    "description": "Découvrez Mureck, au sud de la Styrie : place historique, église Saint-Barthélemy, moulin flottant et forêts alluviales près de la Slovénie.",
    "kicker": "Une ville frontalière façonnée par la Mur",
    "lead": "Mureck associe l’histoire d’un ancien bourg fluvial, un moulin flottant remarquable et les paysages alluviaux de la frontière slovène.",
    "support": "Explorez la place principale, l’église paroissiale, le moulin et les rives de la Mur sur la carte Europe Explorer.",
    "cta": "Explorer Mureck sur la carte",
    "storyTitle": "Une ville dont le fleuve raconte l’histoire",
    "factLabel": "Le saviez-vous ?",
    "fact": "Reconstruit en 1997, le moulin flottant de Mureck est présenté comme le seul moulin flottant traditionnel encore en activité en Europe centrale.",
    "imageAlt": "L’ancien tribunal de district et le monument à Schiller sur la place principale de Mureck.",
    "back": "Retour en Styrie",
    "story": "Mureck se situe au sud de la Styrie, là où la Mur longe la frontière slovène. Son développement est lié aux routes fluviales et au château d’Obermureck, sur la rive opposée, mentionné dès 1148. Pendant des siècles, la Mur servit de voie de transport et son courant faisait tourner les moulins des villages voisins. L’église paroissiale Saint-Barthélemy possède une histoire qui remonte à 1187. L’édifice baroque actuel fut achevé en 1780 et conserve une ancienne tour gothique. Sur la place principale se côtoient maisons bourgeoises, hôtel de ville et colonne mariale. Le passé fluvial de Mureck se découvre dans son moulin flottant, reconstruit en 1997 selon un modèle historique. Les forêts alluviales et les chemins au bord de la Mur donnent à cette ville frontalière une atmosphère paisible."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Stiria",
    "title": "Mureck – città storica sul Mur e il suo mulino galleggiante | Europe Explorer",
    "description": "Scopri Mureck, nel sud della Stiria: la piazza storica, la chiesa di San Bartolomeo, il mulino galleggiante e i boschi ripariali al confine sloveno.",
    "kicker": "Una città di confine segnata dal fiume Mur",
    "lead": "Mureck unisce la storia di un antico centro fluviale, un singolare mulino galleggiante e i paesaggi ripariali lungo il confine sloveno.",
    "support": "Esplora la piazza principale, la chiesa parrocchiale, il mulino e le rive del Mur sulla mappa Europe Explorer.",
    "cta": "Esplora Mureck sulla mappa",
    "storyTitle": "Una città la cui storia segue il fiume",
    "factLabel": "Lo sapevi?",
    "fact": "Ricostruito nel 1997, il mulino galleggiante di Mureck è considerato l’unico mulino natante tradizionale e funzionante dell’Europa centrale.",
    "imageAlt": "L’ex tribunale distrettuale e il monumento a Schiller nella piazza principale di Mureck.",
    "back": "Torna in Stiria",
    "story": "Mureck sorge nel sud della Stiria, dove il fiume Mur costeggia il confine sloveno. La sua crescita fu legata alle vie fluviali e al castello di Obermureck, sulla riva opposta, menzionato per la prima volta nel 1148. Per secoli il Mur fu una via di trasporto e la sua corrente alimentava i mulini dei villaggi vicini. La chiesa parrocchiale di San Bartolomeo ha una storia che risale al 1187. L’attuale edificio barocco fu completato nel 1780 e conserva una torre gotica più antica. Sulla piazza principale si affacciano case borghesi, municipio e colonna mariana. Il legame con il fiume rivive nel mulino natante, ricostruito nel 1997 secondo un modello storico. I boschi ripariali e i sentieri lungo il Mur completano il carattere tranquillo di questa città di confine."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Stiermarken",
    "title": "Mureck – historische stad aan de Mur en de bijzondere scheepsmolen | Europe Explorer",
    "description": "Ontdek Mureck in Zuid-Stiermarken: het historische plein, de Sint-Bartholomeüskerk, de drijvende scheepsmolen en de ooibossen bij Slovenië.",
    "kicker": "Een grensstad gevormd door de rivier de Mur",
    "lead": "Mureck verbindt de geschiedenis van een oude rivierplaats met een bijzondere drijvende molen en de ooilandschappen aan de Sloveense grens.",
    "support": "Verken het centrale plein, de parochiekerk, de scheepsmolen en de rivieroevers op de Europe Explorer-kaart.",
    "cta": "Ontdek Mureck op de kaart",
    "storyTitle": "Een stad waarvan de rivier het verhaal vertelt",
    "factLabel": "Wist je dat?",
    "fact": "De in 1997 herbouwde scheepsmolen van Mureck geldt als de enige traditioneel gebouwde, drijvende en werkende scheepsmolen in Centraal-Europa.",
    "imageAlt": "Het voormalige districtsrechtbankgebouw en het Schillermonument aan het centrale plein van Mureck.",
    "back": "Terug naar Stiermarken",
    "story": "Mureck ligt in het zuiden van Stiermarken, waar de rivier de Mur langs de Sloveense grens stroomt. De plaats groeide dankzij de routes langs de rivier en kasteel Obermureck op de overkant, dat in 1148 voor het eerst werd vermeld. Eeuwenlang was de Mur een belangrijke vervoersweg; de stroming dreef molens aan die graan uit naburige dorpen maalden. De parochiekerk van Sint-Bartholomeüs heeft een geschiedenis die teruggaat tot 1187. Het huidige barokke gebouw werd in 1780 voltooid en behield een oudere gotische toren. Aan het centrale plein staan burgerhuizen, het stadhuis en een Mariakolom. Het rivierverleden leeft voort in de drijvende scheepsmolen, die in 1997 naar historisch voorbeeld werd herbouwd. Ooibossen en wandelpaden langs de Mur geven deze grensstad een rustige sfeer."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Mureck</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Mureck', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 46.7075, longitude: 15.77472 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Mureck', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Mureck</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="5575" height="3851" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
