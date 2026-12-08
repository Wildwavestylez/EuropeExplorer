import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/nepomuk'
const CENTER = { lat: '49.48639', lon: '13.58222', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Nepomuk%2C_Szent_Jakab-templom_2023_05.jpg/800px-Nepomuk%2C_Szent_Jakab-templom_2023_05.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Nepomuk,_Szent_Jakab-templom_2023_05.jpg',
  author: 'Pasztilla aka Attila Terbócs',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const REGION = { cs:'Západní Čechy', de:'Westböhmen', en:'West Bohemia', es:'Bohemia Occidental', fr:'Bohême occidentale', it:'Boemia occidentale', nl:'West-Bohemen' }
const COUNTRY = { cs:'Česko', de:'Tschechien', en:'Czechia', es:'Chequia', fr:'Tchéquie', it:'Cechia', nl:'Tsjechië' }

const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Nepomuk – rodiště svatého Jana a barokní poutní město | Europe Explorer",
    "description": "Objevte Nepomuk, rodiště svatého Jana Nepomuckého. Poznejte barokní poutní chrám, staré město i příběh Zelené Hory.",
    "kicker": "Rodiště světce, jehož jméno zná celý svět",
    "lead": "Nepomuk vyrostl z klášterní trhové osady v podhůří jižního Plzeňska. Jeho historické centrum dodnes připomíná středověké obchodní kořeny i barokní poutní slávu spojenou se svatým Janem Nepomuckým.",
    "support": "Prozkoumejte historické ulice, památky i okolní krajinu Nepomucka na mapě Europe Exploreru.",
    "cta": "Prozkoumat Nepomuk na mapě",
    "storyTitle": "Od klášterního Pomuku k poutnímu městu",
    "story": "Nejstarší dějiny Nepomuku jsou spojeny s cisterciáckým klášterem založeným roku 1144 v nedalekém Pomuku. Osada se stala tržním a správním centrem rozsáhlého klášterního panství; její růst podpořilo také zdejší stříbrné hornictví a rýžování zlata. Městská práva získala nejpozději roku 1413. Husitské vypálení kláštera v roce 1420 změnilo mocenské poměry v kraji, později však město znovu rozkvetlo jako významné poutní místo. Jeho nejslavnějším rodákem je Jan z Pomuku, narozený kolem roku 1340 a svatořečený roku 1729. Na místě tradičně spojovaném s jeho rodným domem stojí barokní chrám sv. Jana Nepomuckého, přestavěný v letech 1734–1737 podle návrhu Kiliána Ignáce Dientzenhofera. Nad městem se zvedá Zelená Hora se zámkem, výrazná dominanta širší krajiny.",
    "factLabel": "Věděli jste?",
    "fact": "Nepomuk získal městská práva nejpozději roku 1413 a jeho barokní poutní chrám stojí na místě tradičně spojovaném s rodištěm sv. Jana Nepomuckého.",
    "photoLabel": "Foto",
    "imageAlt": "Kostel sv. Jakuba Většího na Přesanickém náměstí v Nepomuku",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Nepomuk – Geburtsort des heiligen Johannes und barocker Wallfahrtsort | Europe Explorer",
    "description": "Entdecken Sie Nepomuk, den Geburtsort des heiligen Johannes von Nepomuk, mit seiner barocken Wallfahrtskirche und der historischen Altstadt.",
    "kicker": "Geburtsort eines Heiligen mit weltweiter Ausstrahlung",
    "lead": "Nepomuk entwickelte sich aus einer klösterlichen Marktsiedlung im südlichen Pilsner Land. Die Altstadt erzählt bis heute von mittelalterlichem Handel und der barocken Wallfahrtstradition um den heiligen Johannes von Nepomuk.",
    "support": "Entdecken Sie die historischen Gassen, Sehenswürdigkeiten und Landschaften rund um Nepomuk auf der Europe-Explorer-Karte.",
    "cta": "Nepomuk auf der Karte entdecken",
    "storyTitle": "Vom Klosterdorf Pomuk zum Wallfahrtsort",
    "story": "Die frühe Geschichte Nepomuks ist eng mit dem Zisterzienserkloster verbunden, das 1144 im nahen Pomuk gegründet wurde. Die Siedlung entwickelte sich zum Markt- und Verwaltungszentrum der ausgedehnten Klosterherrschaft; Silberbergbau und Goldwäsche trugen ebenfalls zum Wachstum bei. Spätestens 1413 erhielt der Ort Stadtrechte. Die Zerstörung des Klosters durch die Hussiten im Jahr 1420 veränderte die Machtverhältnisse der Region, doch später wurde Nepomuk erneut zu einem bedeutenden Wallfahrtsort. Sein berühmtester Sohn ist Johannes von Pomuk, der um 1340 geboren und 1729 heiliggesprochen wurde. An dem traditionell mit seinem Geburtshaus verbundenen Ort steht die barocke Wallfahrtskirche des heiligen Johannes von Nepomuk. Sie wurde 1734 bis 1737 nach Plänen von Kilian Ignaz Dientzenhofer umgestaltet. Über der Stadt erhebt sich der bewaldete Hügel Zelená Hora mit seinem Schloss, ein weithin sichtbares Wahrzeichen der Landschaft.",
    "factLabel": "Schon gewusst?",
    "fact": "Nepomuk erhielt spätestens 1413 Stadtrechte; seine barocke Wallfahrtskirche steht an dem traditionell als Geburtsort des Heiligen geltenden Platz.",
    "photoLabel": "Foto",
    "imageAlt": "Die gotische St.-Jakobus-Kirche in Nepomuk",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Nepomuk – birthplace of a saint and a Baroque pilgrimage town | Europe Explorer",
    "description": "Explore Nepomuk, birthplace of St John of Nepomuk, and discover its Baroque pilgrimage church, historic streets and Zelená Hora.",
    "kicker": "The birthplace of a saint known far beyond Bohemia",
    "lead": "Nepomuk grew from a monastic market settlement in the southern Plzeň region. Its historic centre still reflects medieval trade and the Baroque pilgrimage tradition built around St John of Nepomuk.",
    "support": "Explore the historic streets, landmarks and surrounding countryside of Nepomuk on the Europe Explorer map.",
    "cta": "Explore Nepomuk on the map",
    "storyTitle": "From monastic Pomuk to a celebrated pilgrimage town",
    "story": "Nepomuk’s early history is tied to the Cistercian monastery founded in nearby Pomuk in 1144. The settlement became a market and administrative centre for the monastery’s extensive estate, while local silver mining and gold panning also helped it grow. It had received town rights by 1413 at the latest. The Hussite destruction of the monastery in 1420 reshaped local power, but Nepomuk later flourished again as an important pilgrimage destination. Its most famous native son is John of Pomuk, born around 1340 and canonised in 1729. A Baroque church dedicated to St John of Nepomuk stands on the site traditionally associated with his birthplace. The building was reconstructed between 1734 and 1737 to a design attributed to Kilian Ignaz Dientzenhofer. Above the town rises the wooded hill of Zelená Hora, crowned by a château that forms one of the most recognisable landmarks in the surrounding landscape.",
    "factLabel": "Did you know?",
    "fact": "Nepomuk had town rights by 1413 at the latest, and its Baroque pilgrimage church stands on the traditional site of St John of Nepomuk’s birthplace.",
    "photoLabel": "Photo",
    "imageAlt": "The Church of Saint James the Greater in Nepomuk",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Nepomuk – cuna de un santo y ciudad barroca de peregrinación | Europe Explorer",
    "description": "Descubre Nepomuk, lugar de nacimiento de san Juan Nepomuceno, su iglesia barroca de peregrinación y el castillo de Zelená Hora.",
    "kicker": "La cuna de un santo venerado mucho más allá de Bohemia",
    "lead": "Nepomuk nació como un mercado vinculado a un monasterio en el sur de la región de Plzeň. Su casco histórico conserva la memoria del comercio medieval y de la tradición barroca de peregrinación ligada a san Juan Nepomuceno.",
    "support": "Explora las calles históricas, los monumentos y el paisaje de los alrededores en el mapa de Europe Explorer.",
    "cta": "Explorar Nepomuk en el mapa",
    "storyTitle": "De aldea monástica a ciudad de peregrinación",
    "story": "Los primeros capítulos de Nepomuk están ligados al monasterio cisterciense fundado en 1144 en la cercana localidad de Pomuk. El asentamiento se convirtió en centro de mercado y administración de un amplio dominio monástico; la minería de plata y el lavado de oro también impulsaron su desarrollo. Obtuvo derechos urbanos, como muy tarde, en 1413. La destrucción del monasterio por los husitas en 1420 alteró el poder de la región, aunque más tarde Nepomuk volvió a convertirse en un importante destino de peregrinación. Su vecino más célebre fue Juan de Pomuk, nacido hacia 1340 y canonizado en 1729. En el lugar tradicionalmente asociado con su casa natal se alza la iglesia barroca de san Juan Nepomuceno, reconstruida entre 1734 y 1737 según un proyecto atribuido a Kilián Ignác Dientzenhofer. Sobre la ciudad destaca la colina boscosa de Zelená Hora, coronada por un castillo que domina el paisaje.",
    "factLabel": "¿Sabías que…?",
    "fact": "Nepomuk obtuvo derechos urbanos como muy tarde en 1413 y su iglesia barroca se levanta en el lugar tradicional del nacimiento del santo.",
    "photoLabel": "Foto",
    "imageAlt": "La iglesia de Santiago el Mayor en Nepomuk",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Nepomuk – berceau d’un saint et ville de pèlerinage baroque | Europe Explorer",
    "description": "Découvrez Nepomuk, ville natale de saint Jean Népomucène, son église baroque de pèlerinage et le château de Zelená Hora.",
    "kicker": "Le berceau d’un saint vénéré bien au-delà de la Bohême",
    "lead": "Nepomuk s’est développé à partir d’un marché lié à un monastère, dans le sud de la région de Plzeň. Son centre historique évoque encore le commerce médiéval et la tradition baroque du pèlerinage autour de saint Jean Népomucène.",
    "support": "Explorez les rues historiques, les monuments et les paysages des environs sur la carte Europe Explorer.",
    "cta": "Explorer Nepomuk sur la carte",
    "storyTitle": "Du marché monastique à la ville de pèlerinage",
    "story": "Les origines de Nepomuk sont liées au monastère cistercien fondé en 1144 dans le village voisin de Pomuk. Le bourg devint un centre de marché et d’administration pour le vaste domaine monastique ; l’exploitation de l’argent et le lavage de l’or contribuèrent également à son essor. Il obtint des droits urbains au plus tard en 1413. La destruction du monastère par les hussites en 1420 transforma les rapports de pouvoir locaux, mais Nepomuk retrouva ensuite son importance comme lieu de pèlerinage. Son enfant le plus célèbre est Jean de Pomuk, né vers 1340 et canonisé en 1729. L’église baroque Saint-Jean-Népomucène se dresse à l’emplacement traditionnellement associé à sa maison natale. Elle fut reconstruite de 1734 à 1737 d’après un projet attribué à Kilián Ignác Dientzenhofer. Au-dessus de la ville, la colline boisée de Zelená Hora et son château dominent le paysage environnant.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Nepomuk obtint ses droits urbains au plus tard en 1413 ; son église baroque occupe le lieu traditionnel de naissance du saint.",
    "photoLabel": "Photo",
    "imageAlt": "L’église Saint-Jacques-le-Majeur à Nepomuk",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Nepomuk – città natale di un santo e meta barocca di pellegrinaggio | Europe Explorer",
    "description": "Scopri Nepomuk, città natale di san Giovanni Nepomuceno, la sua chiesa barocca di pellegrinaggio e il castello di Zelená Hora.",
    "kicker": "La città natale di un santo venerato ben oltre la Boemia",
    "lead": "Nepomuk nacque come mercato legato a un monastero nel sud della regione di Plzeň. Il centro storico conserva ancora le tracce del commercio medievale e della tradizione barocca di pellegrinaggio legata a san Giovanni Nepomuceno.",
    "support": "Esplora le vie storiche, i monumenti e il paesaggio circostante sulla mappa di Europe Explorer.",
    "cta": "Esplora Nepomuk sulla mappa",
    "storyTitle": "Da borgo monastico a città di pellegrinaggio",
    "story": "Le origini di Nepomuk sono legate al monastero cistercense fondato nel 1144 nella vicina Pomuk. L’insediamento divenne un centro commerciale e amministrativo per l’ampio dominio monastico; contribuirono alla sua crescita anche l’estrazione dell’argento e la ricerca dell’oro nei corsi d’acqua. Ottenne i diritti cittadini al più tardi nel 1413. La distruzione del monastero da parte degli hussiti nel 1420 cambiò gli equilibri locali, ma in seguito Nepomuk rifiorì come importante meta di pellegrinaggio. Il suo figlio più famoso è Giovanni di Pomuk, nato intorno al 1340 e canonizzato nel 1729. Nel luogo tradizionalmente associato alla sua casa natale sorge la chiesa barocca a lui dedicata, ricostruita tra il 1734 e il 1737 su progetto attribuito a Kilián Ignác Dientzenhofer. Sopra la città si innalza la collina boscosa di Zelená Hora, con il suo castello che domina il paesaggio.",
    "factLabel": "Lo sapevi?",
    "fact": "Nepomuk ottenne i diritti cittadini entro il 1413 e la sua chiesa barocca sorge nel luogo tradizionalmente indicato come nascita del santo.",
    "photoLabel": "Foto",
    "imageAlt": "La chiesa di San Giacomo Maggiore a Nepomuk",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Nepomuk – geboorteplaats van een heilige en barokke bedevaartstad | Europe Explorer",
    "description": "Ontdek Nepomuk, de geboorteplaats van de heilige Johannes van Nepomuk, met zijn barokke bedevaartskerk en het kasteel Zelená Hora.",
    "kicker": "De geboorteplaats van een heilige met wereldwijde betekenis",
    "lead": "Nepomuk groeide uit een kloostermarkt in het zuiden van de regio Plzeň. Het historische centrum herinnert nog altijd aan de middeleeuwse handel en de barokke pelgrimstraditie rond de heilige Johannes van Nepomuk.",
    "support": "Ontdek de historische straten, monumenten en het landschap rond Nepomuk op de kaart van Europe Explorer.",
    "cta": "Ontdek Nepomuk op de kaart",
    "storyTitle": "Van kloosternederzetting tot bedevaartstad",
    "story": "De vroege geschiedenis van Nepomuk is verbonden met het cisterciënzerklooster dat in 1144 in het nabijgelegen Pomuk werd gesticht. De nederzetting groeide uit tot markt- en bestuurscentrum van het uitgestrekte kloosterdomein; ook zilvermijnbouw en goudwassen droegen bij aan de ontwikkeling. Uiterlijk in 1413 kreeg de plaats stadsrechten. De verwoesting van het klooster door de Hussieten in 1420 veranderde de machtsverhoudingen, maar later werd Nepomuk opnieuw een belangrijk bedevaartsoord. De beroemdste zoon van de stad is Johannes van Pomuk, geboren rond 1340 en in 1729 heilig verklaard. Op de plek die traditioneel met zijn geboortehuis wordt verbonden, staat de barokke kerk van Johannes van Nepomuk. De kerk werd tussen 1734 en 1737 verbouwd naar een ontwerp dat wordt toegeschreven aan Kilián Ignác Dientzenhofer. Boven de stad verheft zich de beboste heuvel Zelená Hora met een kasteel dat het omringende landschap beheerst.",
    "factLabel": "Wist je dat?",
    "fact": "Nepomuk kreeg uiterlijk in 1413 stadsrechten; de barokke bedevaartskerk staat op de traditioneel aangewezen geboorteplek van de heilige.",
    "photoLabel": "Foto",
    "imageAlt": "De Sint-Jacobskerk in Nepomuk",
    "back": "Terug naar Europe Explorer"
  }
}

const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[char]))
function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view:'map', country:'CZ', lat:CENTER.lat, lon:CENTER.lon, zoom:CENTER.zoom, lang }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status:404 })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true"> / </span><a href="/' + lang + '/places/czechia/west-bohemia">' + escapeHtml(REGION[lang]) + '</a><span aria-hidden="true"> / </span><span aria-current="page">Nepomuk</span></nav>'
  const jsonLd = [
    { '@context':'https://schema.org', '@type':'City', name:'Nepomuk', alternateName:['Staab'], description:t.description, url:canonical, geo:{ '@type':'GeoCoordinates', latitude:49.48639, longitude:13.58222, image:PHOTO.src }, containedInPlace:{ '@type':'AdministrativeArea', name:'Plzeň Region' } },
    { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:[
      { '@type':'ListItem', position:1, name:COUNTRY[lang], item:SITE + '/' + lang + '/places/czechia' },
      { '@type':'ListItem', position:2, name:REGION[lang], item:SITE + '/' + lang + '/places/czechia/west-bohemia' },
      { '@type':'ListItem', position:3, name:'Nepomuk', item:canonical }
    ]}
  ]
  const discovery = await destinationDiscoveryHtml(lang, 'cz-nepomuk')
  const html = `<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:secure_url" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="800"><meta property="og:image:height" content="1200">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.languages{display:flex;gap:3px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace}.languages a.active{color:#f2a65a;background:#263647}.hero{padding:46px clamp(24px,8vw,130px) 50px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:30px;color:#f2a65a;font:11px 'DM Mono',monospace}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(320px,.9fr);gap:clamp(30px,5vw,72px);align-items:center}.copy{max-width:850px}.kicker{color:#9aabb7;font:11px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;margin-bottom:18px}.hero h1{font:650 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-2px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:24px}.photo-wrap{margin:0;min-width:0;background:#142437;border:1px solid #40576a}.hero-photo{display:block;width:100%;height:520px;object-fit:contain;border:0;background:#142437}.photo-credit{margin:0;padding:10px 12px;color:#91a2ae;font-size:11px;line-height:1.6;border-top:1px solid #40576a}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}.story{max-width:1180px;margin:auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;color:#81919d;font:10px 'DM Mono',monospace}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}}@media(max-width:600px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:34px 22px 38px}.cta{width:100%}.story{padding:38px 22px}.foot{flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER</span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Nepomuk</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="800" height="1200" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">${escapeHtml(t.photoLabel)}: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers:{ 'content-type':'text/html; charset=utf-8', 'cache-control':'public, max-age=300, s-maxage=1800', 'x-content-type-options':'nosniff' } })
}
