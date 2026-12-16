import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

// Map focus: parish church of the Assumption and historic market centre.
// Seven localized editorial versions, a verified landmark photo, and global nearest-eight discovery.

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/frankenmarkt'
const DESTINATION_ID = 'at-voecklamarkt'
const CENTER = { lat: '48.002700', lon: '13.484820', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/V%C3%B6cklamarkt_-_Kirche.JPG/960px-V%C3%B6cklamarkt_-_Kirche.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:V%C3%B6cklamarkt_-_Kirche.JPG",
  "author": "C. Stadler / Bwag",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 960,
  "height": 1440
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "Vöcklamarkt – gotický Vöckladom, římský milník a Kalvárie | Europe Explorer",
    "description": "Objevte Vöcklamarkt v Horním Rakousku: pozdně gotický Vöckladom, římský milník, Kalvárii z roku 1723 a místní hodinářské muzeum.",
    "kicker": "Historické tržní městečko v údolí Vöckly",
    "lead": "Vöcklamarkt spojuje římské dědictví, tržní právo z roku 1489 a pozdně gotický Vöckladom s barokní věží. Nad městem zve také Kalvárie s pěti kaplemi.",
    "support": "Prozkoumejte kostel Nanebevzetí Panny Marie, římský milník, Kalvárii i historické centrum přímo na mapě Europe Exploreru.",
    "cta": "Prozkoumat Vöcklamarkt na mapě",
    "storyTitle": "Římská cesta, tržní privilegium a gotický Vöckladom",
    "factLabel": "Věděli jste?",
    "fact": "Vöcklamarkt získal tržní právo roku 1489; kostel Nanebevzetí se stavěl v letech 1439–1512/13.",
    "imageAlt": "Pozdně gotický farní kostel Nanebevzetí Panny Marie ve Vöcklamarktu s barokní cibulovou věží",
    "back": "Zpět na průvodce Horním Rakouskem",
    "story": "Vöcklamarkt leží v údolí řeky Vöckly v Horním Rakousku a jeho dějiny sahají před vznik dnešního tržního městečka. Římský milník nalezený roku 1865 u Mösendorfu připomíná starou cestu mezi Juvavem (Salcburkem) a Lauriacem u Enns; původní kámen dnes stojí před mariánským kostelem. Osada je doložena roku 1075 jako Vechelsdorf a tržní právo získala roku 1489, kdy se ustálilo jméno Vöcklamarkt. Dominantou je pozdně gotický farní kostel Nanebevzetí Panny Marie, budovaný v letech 1439–1512/13. Dvouloďní síň propojuje gotické klenby s barokní výzdobou; věž byla v 18. století zvýšena a opatřena cibulovou střechou. Na severním návrší stojí Kalvárie s kostelem a pěti kaplemi, založená měšťany roku 1723. Muzeum v Moserhausu uchovává místní historii i hodinářské řemeslo."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "Vöcklamarkt – Vöckladom, Römerstein und Kalvarienberg | Europe Explorer",
    "description": "Entdecken Sie Vöcklamarkt in Oberösterreich: den spätgotischen Vöckladom, den römischen Meilenstein, den Kalvarienberg und das Uhrmachermuseum.",
    "kicker": "Historischer Marktort im Vöcklatal",
    "lead": "Vöcklamarkt verbindet römisches Erbe, Marktrecht von 1489 und den spätgotischen Vöckladom mit barockem Turm. Auf der Anhöhe lädt auch der Kalvarienberg mit fünf Kapellen ein.",
    "support": "Entdecken Sie Mariä-Himmelfahrt-Kirche, Römerstein, Kalvarienberg und historischen Ortskern direkt auf der Europe-Explorer-Karte.",
    "cta": "Vöcklamarkt auf der Karte entdecken",
    "storyTitle": "Römerstraße, Marktrecht und der spätgotische Vöckladom",
    "factLabel": "Schon gewusst?",
    "fact": "Vöcklamarkt erhielt 1489 das Marktrecht; die Pfarrkirche entstand 1439–1512/13.",
    "imageAlt": "Spätgotische Pfarrkirche Mariä Himmelfahrt in Vöcklamarkt mit barocker Zwiebelhaube",
    "back": "Zurück zum Oberösterreich-Guide",
    "story": "Vöcklamarkt liegt im Tal der Vöckla in Oberösterreich; seine Geschichte reicht weit vor den heutigen Marktort zurück. Ein römischer Meilenstein, 1865 bei Mösendorf gefunden, erinnert an die Verbindung zwischen Iuvavum (Salzburg) und Lauriacum bei Enns. Das Original steht vor der Marienkirche. Urkundlich erscheint der Ort 1075 als Vechelsdorf; 1489 erhielt er Marktrecht und den Namen Vöcklamarkt. Wahrzeichen ist die spätgotische Pfarrkirche Mariä Himmelfahrt, erbaut 1439–1512/13. Die zweischiffige Hallenkirche verbindet gotische Gewölbe mit barocker Ausstattung; im 18. Jahrhundert wurde der Turm erhöht und mit Zwiebelhaube versehen. Nördlich des Marktes entstand 1723 der Kalvarienberg mit Kirche und fünf Kapellen. Das Museum im Moserhaus bewahrt Ortsgeschichte und Uhrmacherhandwerk."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "Vöcklamarkt – Gothic Vöckladom, Roman milestone and Calvary | Europe Explorer",
    "description": "Discover Vöcklamarkt in Upper Austria: the late-Gothic Vöckladom, Roman milestone, 1723 Calvary church complex and clockmaking museum.",
    "kicker": "Historic market town in the Vöckla Valley",
    "lead": "Vöcklamarkt brings together Roman heritage, market rights from 1489 and the late-Gothic Vöckladom with its Baroque tower. A Calvary hill with five chapels overlooks the town.",
    "support": "Explore the Assumption church, Roman milestone, Calvary hill and historic centre directly on the Europe Explorer map.",
    "cta": "Explore Vöcklamarkt on the map",
    "storyTitle": "Roman routes, medieval market privileges and the Vöckladom",
    "factLabel": "Did you know?",
    "fact": "Vöcklamarkt gained market rights in 1489; its parish church was built between 1439 and 1512/13.",
    "imageAlt": "Late-Gothic parish church of the Assumption in Vöcklamarkt with its Baroque onion dome",
    "back": "Back to the Upper Austria guide",
    "story": "Vöcklamarkt lies in the Vöckla Valley of Upper Austria, with a history older than the present market town. A Roman milestone found near Mösendorf in 1865 recalls the ancient route between Iuvavum (Salzburg) and Lauriacum near Enns; the original stone stands beside the Marian church. The settlement was recorded in 1075 as Vechelsdorf and received market rights in 1489, when the name Vöcklamarkt became established. Its landmark is the late-Gothic parish church of the Assumption, built in 1439–1512/13. The two-nave hall combines Gothic vaulting with Baroque furnishings; in the eighteenth century its tower was raised and crowned with an onion dome. North of the market, a Calvary complex with church and five chapels began in 1723. The Moserhaus museum explores local history and clockmaking."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Vöcklamarkt – Vöckladom gótico, miliario romano y Calvario | Europe Explorer",
    "description": "Descubre Vöcklamarkt en Alta Austria: el Vöckladom gótico tardío, el miliario romano, el Calvario de 1723 y el museo relojero.",
    "kicker": "Histórica localidad de mercado en el valle del Vöckla",
    "lead": "Vöcklamarkt reúne el legado romano, los derechos de mercado de 1489 y el Vöckladom gótico tardío con torre barroca. En una colina destaca el Calvario con cinco capillas.",
    "support": "Explora la iglesia de la Asunción, el miliario romano, el Calvario y el centro histórico en el mapa de Europe Explorer.",
    "cta": "Explorar Vöcklamarkt en el mapa",
    "storyTitle": "La antigua vía romana, los privilegios de mercado y el Vöckladom",
    "factLabel": "¿Sabías que…?",
    "fact": "Vöcklamarkt obtuvo derechos de mercado en 1489; su iglesia parroquial se construyó entre 1439 y 1512/13.",
    "imageAlt": "Iglesia gótica tardía de la Asunción en Vöcklamarkt con torre barroca",
    "back": "Volver a la guía de Alta Austria",
    "story": "Vöcklamarkt se encuentra en el valle del río Vöckla, en Alta Austria, y su historia precede a la localidad mercantil actual. Un miliario romano hallado cerca de Mösendorf en 1865 recuerda la vía entre Iuvavum (Salzburgo) y Lauriacum, junto a Enns; la piedra original se conserva ante la iglesia mariana. El asentamiento aparece en 1075 como Vechelsdorf y obtuvo derechos de mercado en 1489, cuando se consolidó el nombre Vöcklamarkt. Su emblema es la iglesia gótica tardía de la Asunción, construida entre 1439 y 1512/13. La nave de dos espacios combina bóvedas góticas con mobiliario barroco; en el siglo XVIII se elevó la torre y se añadió su cúpula bulbosa. Al norte, un Calvario con iglesia y cinco capillas se inició en 1723. El museo Moserhaus presenta historia local y relojería artesanal."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "Vöcklamarkt – Vöckladom gothique, borne romaine et Calvaire | Europe Explorer",
    "description": "Découvrez Vöcklamarkt en Haute-Autriche : le Vöckladom gothique, la borne romaine, le Calvaire de 1723 et le musée d’horlogerie.",
    "kicker": "Bourg historique dans la vallée de la Vöckla",
    "lead": "Vöcklamarkt réunit héritage romain, droit de marché accordé en 1489 et Vöckladom gothique coiffé d’une tour baroque. Le Calvaire et ses cinq chapelles dominent le bourg.",
    "support": "Explorez l’église de l’Assomption, la borne romaine, le Calvaire et le centre historique sur la carte Europe Explorer.",
    "cta": "Explorer Vöcklamarkt sur la carte",
    "storyTitle": "Voie romaine, privilège de marché et Vöckladom gothique",
    "factLabel": "Le saviez-vous ?",
    "fact": "Vöcklamarkt reçut ses droits de marché en 1489 ; son église fut bâtie entre 1439 et 1512/13.",
    "imageAlt": "Église gothique tardive de l’Assomption à Vöcklamarkt et sa tour baroque",
    "back": "Retour au guide de Haute-Autriche",
    "story": "Vöcklamarkt se situe dans la vallée de la Vöckla, en Haute-Autriche, et son histoire précède le bourg. Une borne milliaire romaine découverte près de Mösendorf en 1865 rappelle la route reliant Iuvavum (Salzbourg) à Lauriacum, près d’Enns ; la pierre originale se trouve devant l’église mariale. Le lieu est attesté en 1075 sous le nom de Vechelsdorf et obtient le droit de marché en 1489, lorsque Vöcklamarkt devient son nom. Son emblème est l’église gothique tardive de l’Assomption, construite en 1439–1512/13. La nef à deux vaisseaux associe voûtes gothiques et mobilier baroque ; au XVIIIe siècle, la tour fut surélevée et coiffée d’un bulbe. Au nord, un Calvaire avec église et cinq chapelles fut lancé en 1723. Le musée Moserhaus raconte l’histoire locale et l’horlogerie traditionnelle."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Vöcklamarkt – Vöckladom gotico, miliario romano e Calvario | Europe Explorer",
    "description": "Scopri Vöcklamarkt in Alta Austria: il Vöckladom tardogotico, il miliario romano, il Calvario del 1723 e il museo dell’orologeria.",
    "kicker": "Storico borgo di mercato nella valle della Vöckla",
    "lead": "Vöcklamarkt unisce eredità romana, diritti di mercato del 1489 e il Vöckladom tardogotico con torre barocca. Sul colle domina il Calvario con cinque cappelle.",
    "support": "Esplora la chiesa dell’Assunzione, il miliario romano, il Calvario e il centro storico sulla mappa Europe Explorer.",
    "cta": "Esplora Vöcklamarkt sulla mappa",
    "storyTitle": "Strada romana, privilegi di mercato e il Vöckladom gotico",
    "factLabel": "Lo sapevi?",
    "fact": "Vöcklamarkt ottenne i diritti di mercato nel 1489; la chiesa fu costruita tra il 1439 e il 1512/13.",
    "imageAlt": "Chiesa tardogotica dell’Assunzione a Vöcklamarkt con torre dalla cupola barocca",
    "back": "Torna alla guida dell’Alta Austria",
    "story": "Vöcklamarkt sorge nella valle della Vöckla, nell’Alta Austria, e la sua storia precede l’attuale borgo. Una pietra miliare romana rinvenuta presso Mösendorf nel 1865 ricorda la strada tra Iuvavum (Salisburgo) e Lauriacum, vicino a Enns; l’originale si trova davanti alla chiesa mariana. Il luogo è attestato nel 1075 come Vechelsdorf e ottenne i diritti di mercato nel 1489, quando si affermò il nome Vöcklamarkt. Il simbolo è la chiesa tardogotica dell’Assunzione, costruita tra il 1439 e il 1512/13. La sala a due navate unisce volte gotiche e arredi barocchi; nel XVIII secolo la torre fu rialzata e coronata dalla cupola a cipolla. A nord, un complesso del Calvario con chiesa e cinque cappelle fu avviato nel 1723. Il museo Moserhaus racconta la storia locale e l’orologeria artigianale."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "Vöcklamarkt – gotische Vöckladom, Romeinse mijlsteen en Calvarieberg | Europe Explorer",
    "description": "Ontdek Vöcklamarkt in Opper-Oostenrijk: de laatgotische Vöckladom, Romeinse mijlsteen, Calvarieberg uit 1723 en klokkenmakersmuseum.",
    "kicker": "Historisch marktstadje in het Vöcklatal",
    "lead": "Vöcklamarkt combineert Romeins erfgoed, marktrechten uit 1489 en de laatgotische Vöckladom met barokke toren. Boven het dorp ligt de Calvarieberg met vijf kapellen.",
    "support": "Verken de kerk Maria-Tenhemelopneming, Romeinse mijlsteen, Calvarieberg en historische kern op de Europe Explorer-kaart.",
    "cta": "Vöcklamarkt op de kaart ontdekken",
    "storyTitle": "Romeinse route, marktprivilege en de gotische Vöckladom",
    "factLabel": "Wist je dat?",
    "fact": "Vöcklamarkt kreeg in 1489 marktrechten; de parochiekerk werd gebouwd tussen 1439 en 1512/13.",
    "imageAlt": "Laatgotische parochiekerk Maria-Tenhemelopneming in Vöcklamarkt met barokke uienspits",
    "back": "Terug naar de gids voor Opper-Oostenrijk",
    "story": "Vöcklamarkt ligt in het Vöcklatal in Opper-Oostenrijk en heeft een geschiedenis ouder dan het marktstadje. Een Romeinse mijlsteen die in 1865 bij Mösendorf werd gevonden, herinnert aan de route tussen Iuvavum (Salzburg) en Lauriacum bij Enns; de originele steen staat voor de Mariakerk. De plaats werd in 1075 vermeld als Vechelsdorf en kreeg in 1489 marktrechten, toen de naam Vöcklamarkt ontstond. Het herkenningspunt is de laatgotische parochiekerk Maria-Tenhemelopneming, gebouwd tussen 1439 en 1512/13. De tweebeukige kerk combineert gotische gewelven met barokke inrichting; in de achttiende eeuw werd de toren verhoogd en voorzien van een uienspits. Ten noorden van de markt ontstond in 1723 een Calvarieberg met kerk en vijf kapellen. Het Moserhaus-museum vertelt over lokale geschiedenis en klokkenmakersambacht."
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
    '<span aria-hidden="true">›</span><span aria-current="page">Vöcklamarkt</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Vöcklamarkt',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 48.002700, longitude: 13.484820 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Vöcklamarkt', item: canonical }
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
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap;margin-bottom:26px}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Vöcklamarkt</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="640" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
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
