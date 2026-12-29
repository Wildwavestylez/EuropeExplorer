import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'
const SITE = 'https://europe-explorer.org'
const SLUG = '/places/italy/enna'
const CENTER = { lat: '37.5659', lon: '14.2794', zoom: '16' }
const LANGS = {
cs:{locale:'cs_IT',title:'Enna – horské město Sicílie, hrad Lombardie a výhledy do srdce ostrova | Europe Explorer',description:'Objevte Ennu, vysoko položené historické město ve středu Sicílie. Čeká vás hrad Lombardie, katedrála, Rocca di Cerere a panoramata ostrova.',eyebrow:'ITÁLIE · SICÍLIE',kicker:'Enna – město nad sicilskou krajinou a dávným kultem Demétry',lead:'Na skalnatém vrcholu téměř tisíc metrů nad mořem se Enna otevírá do širokých výhledů na střed Sicílie. Její pevnost, historické ulice a antické příběhy působí, jako by město stále střežilo vnitrozemí ostrova.',hook:"Enna stojí na vysoké skalní terase v geografickém středu Sicílie a její poloha z ní po staletí činila přirozenou pevnost. Starověká Henna byla spojována s kultem Demétry a Kore, bohyň úrody a proměny ročních období; okolní obilná pole dodnes připomínají tento dávný příběh. Na východním výběžku města leží Rocca di Cerere, skalní vyhlídka nad údolími a pahorky ostrova. Nedaleko se rozkládá hrad Lombardie, jedna z nejrozsáhlejších středověkých pevností na Sicílii. Jeho nádvoří a věže připomínají strategický význam Enny za Fridricha II. a aragonských panovníků. Z Torre Pisana se za jasného počasí otevírá panorama až k Etně. Enna spojuje antickou posvátnou krajinu, středověké opevnění a dramatické výhledy do sicilského vnitrozemí.",factLabel:'Věděli jste?',fact:'Enna je podle regionálního turistického portálu nejvýše položeným hlavním městem provincie v Evropě; její starověké jméno Henna se pojí s kultem Demétry a Kore.',support:'Na mapě Europe Exploreru prozkoumejte hrad, historické centrum, vyhlídky i další místa v okolí Enny.',cta:'Prozkoumat město na mapě',back:'Zpět na Europe Explorer',tag:'MAPA OBJEVŮ',tagline:'Místa, příběhy a nečekané objevy',imageAlt:'Hrad Lombardie v Enně na skalním vrcholu nad sicilským vnitrozemím'},
de:{locale:'de_IT',title:'Enna – Siziliens Bergstadt, Castello di Lombardia und weite Inselblicke | Europe Explorer',description:'Entdecken Sie Enna, die hoch gelegene historische Stadt im Zentrum Siziliens, mit der Lombardei-Burg, dem Dom, der Rocca di Cerere und weiten Panoramen.',eyebrow:'ITALIEN · SIZILIEN',kicker:'Enna – eine Stadt über Siziliens Landschaft und dem alten Demeter-Kult',lead:'Fast tausend Meter über dem Meer erhebt sich Enna auf einem Felsplateau und öffnet den Blick über das Herz Siziliens. Burg, Altstadt und antike Geschichten wirken, als bewache die Stadt noch immer das Inselinnere.',hook:"Enna liegt auf einer hohen Felsenterrasse im geografischen Zentrum Siziliens und war dadurch über Jahrhunderte eine natürliche Festung. Das antike Henna war mit dem Kult von Demeter und Kore verbunden, Göttinnen der Ernte und des Jahreszeitenwechsels; die Getreidefelder erinnern noch heute daran. Auf einem östlichen Felsvorsprung liegt die Rocca di Cerere mit weitem Blick über Täler und Hügel der Insel. Ganz in der Nähe erhebt sich das Castello di Lombardia, eine der größten mittelalterlichen Festungen Siziliens. Höfe und Türme erinnern an Ennas strategische Bedeutung unter Friedrich II. und den Aragonesen. Vom Torre Pisana reicht das Panorama bei klarer Sicht bis zum Ätna. Die Altstadt prägen der Dom Maria Santissima della Visitazione und historische Stadttore.",factLabel:'Schon gewusst?',fact:'Enna gilt laut regionalem Tourismusportal als höchstgelegene Provinzhauptstadt Europas. Der antike Name Henna ist mit dem Kult von Demeter und Kore verbunden.',support:'Entdecken Sie auf der Europe-Explorer-Karte die Burg, Altstadt, Aussichtspunkte und weitere Orte rund um Enna.',cta:'Stadt auf der Karte erkunden',back:'Zurück zu Europe Explorer',tag:'ENTDECKUNGSKARTE',tagline:'Orte, Geschichten und unerwartete Entdeckungen',imageAlt:'Castello di Lombardia in Enna auf einem Felsrücken über dem sizilianischen Binnenland'},
en:{locale:'en_IT',title:'Enna – Sicily’s hilltop city, Lombardy Castle and sweeping island views | Europe Explorer',description:'Explore Enna, the high historic city in central Sicily, with Lombardy Castle, its cathedral, Rocca di Cerere and panoramic island views.',eyebrow:'ITALY · SICILY',kicker:'Enna – a hilltop city above Sicily’s landscape and the ancient cult of Demeter',lead:'Nearly a thousand metres above sea level, Enna stands on a rocky summit with sweeping views across central Sicily. Its fortress, old streets and ancient stories feel like a watchful guardian of the island’s interior.',hook:"Enna rises from a high rocky terrace at the geographical centre of Sicily, making it a natural stronghold for centuries. Ancient Henna was associated with the cult of Demeter and Kore, goddesses linked with harvest and the changing seasons; nearby grain fields still echo that story. On the eastern rocky spur, Rocca di Cerere opens wide views over the island’s valleys and hills. Nearby stands Lombardy Castle, one of Sicily’s largest medieval fortresses, recalling Enna’s strategic role under Frederick II and the Aragonese rulers. From the Torre Pisana, clear weather can reveal a panorama reaching towards Mount Etna. The historic centre is anchored by the cathedral dedicated to the Visitation of Mary and framed by old city gates.",factLabel:'Did you know?',fact:'A regional tourism portal describes Enna as Europe’s highest-elevation provincial capital. Its ancient name, Henna, is associated with the cult of Demeter and Kore.',support:'Explore Enna’s castle, historic centre, viewpoints and nearby discoveries on the Europe Explorer map.',cta:'Explore the city on the map',back:'Back to Europe Explorer',tag:'DISCOVERY MAP',tagline:'Places, stories and unexpected discoveries',imageAlt:'Lombardy Castle in Enna on a rocky summit above Sicily’s inland landscape'},
es:{locale:'es_IT',title:'Enna – ciudad elevada de Sicilia, castillo de Lombardía y panorámicas de la isla | Europe Explorer',description:'Descubre Enna, la histórica ciudad elevada del centro de Sicilia, con el castillo de Lombardía, la catedral, la Rocca di Cerere y vistas panorámicas.',eyebrow:'ITALIA · SICILIA',kicker:'Enna – una ciudad sobre el paisaje siciliano y el antiguo culto a Deméter',lead:'Casi mil metros sobre el nivel del mar, Enna se alza sobre una cima rocosa y ofrece amplias vistas del centro de Sicilia. Su fortaleza, sus calles históricas y sus relatos antiguos parecen custodiar todavía el interior de la isla.',hook:"Enna se asienta sobre una terraza rocosa en el centro geográfico de Sicilia, y su posición la convirtió durante siglos en una fortaleza natural. La antigua Henna estaba vinculada al culto de Deméter y Kore, diosas de la cosecha y del cambio de las estaciones; los campos cercanos aún evocan aquella historia. En el espolón oriental se encuentra la Rocca di Cerere, un mirador sobre los valles y colinas de la isla. Muy cerca se levanta el castillo de Lombardía, una de las mayores fortalezas medievales de Sicilia, recuerdo del papel estratégico de Enna en tiempos de Federico II y los aragoneses. Desde la Torre Pisana, en días despejados, la vista alcanza el Etna. El centro histórico está presidido por la catedral dedicada a la Visitación de María.",factLabel:'¿Sabías que…?',fact:'Un portal turístico regional describe Enna como la capital provincial situada a mayor altitud de Europa. Su antiguo nombre, Henna, se relaciona con el culto a Deméter y Kore.',support:'Explora en el mapa de Europe Explorer el castillo, el centro histórico, los miradores y otros lugares de Enna.',cta:'Explorar la ciudad en el mapa',back:'Volver a Europe Explorer',tag:'MAPA DE DESCUBRIMIENTO',tagline:'Lugares, historias y descubrimientos inesperados',imageAlt:'Castillo de Lombardía en Enna sobre una cima rocosa del interior siciliano'},
fr:{locale:'fr_IT',title:'Enna – ville perchée de Sicile, château de Lombardie et panoramas insulaires | Europe Explorer',description:'Découvrez Enna, ville historique en altitude au centre de la Sicile : château de Lombardie, cathédrale, Rocca di Cerere et vastes panoramas.',eyebrow:'ITALIE · SICILE',kicker:'Enna – une ville au-dessus du paysage sicilien et de l’ancien culte de Déméter',lead:'À près de mille mètres d’altitude, Enna s’élève sur un sommet rocheux et offre de larges vues sur le centre de la Sicile. Sa forteresse, ses rues anciennes et ses récits semblent encore veiller sur l’intérieur de l’île.',hook:"Enna occupe une haute terrasse rocheuse au centre géographique de la Sicile, une position qui en fit pendant des siècles une place forte naturelle. L’ancienne Henna était liée au culte de Déméter et de Koré, déesses des récoltes et du cycle des saisons ; les champs voisins en gardent l’écho. Sur l’éperon oriental, la Rocca di Cerere offre un panorama sur les vallées et les collines de l’île. Tout près se dresse le château de Lombardie, l’une des plus vastes forteresses médiévales de Sicile, témoin du rôle stratégique d’Enna sous Frédéric II et les Aragonais. Depuis la Torre Pisana, par temps clair, le regard peut porter jusqu’à l’Etna. Le centre historique est dominé par la cathédrale dédiée à la Visitation de Marie.",factLabel:'Le saviez-vous ?',fact:'Un portail touristique régional présente Enna comme la capitale provinciale la plus élevée d’Europe. Son ancien nom, Henna, est associé au culte de Déméter et de Koré.',support:'Explorez sur la carte Europe Explorer le château, le centre historique, les belvédères et les environs d’Enna.',cta:'Explorer la ville sur la carte',back:'Retour à Europe Explorer',tag:'CARTE DE DÉCOUVERTE',tagline:'Lieux, histoires et découvertes inattendues',imageAlt:'Château de Lombardie à Enna sur un sommet rocheux au-dessus de la Sicile intérieure'},
it:{locale:'it_IT',title:'Enna – città alta della Sicilia, Castello di Lombardia e panorami sull’isola | Europe Explorer',description:'Scopri Enna, la storica città in altura nel centro della Sicilia: Castello di Lombardia, Duomo, Rocca di Cerere e ampi panorami.',eyebrow:'ITALIA · SICILIA',kicker:'Enna – una città sopra il paesaggio siciliano e l’antico culto di Demetra',lead:'Quasi mille metri sopra il livello del mare, Enna sorge su una cima rocciosa e offre ampie vedute sulla Sicilia centrale. La fortezza, le strade storiche e i racconti antichi sembrano ancora custodire l’interno dell’isola.',hook:"Enna sorge su un’alta terrazza rocciosa nel centro geografico della Sicilia e la sua posizione ne fece per secoli una fortezza naturale. L’antica Henna era legata al culto di Demetra e Kore, dee del raccolto e del mutare delle stagioni; i campi di grano che circondano la città richiamano ancora quella storia. Sullo sperone orientale si trova la Rocca di Cerere, un belvedere sulle valli e le colline dell’isola. Poco distante si innalza il Castello di Lombardia, una delle più grandi fortezze medievali della Sicilia, testimonianza del ruolo strategico di Enna sotto Federico II e gli Aragonesi. Dalla Torre Pisana, nelle giornate limpide, il panorama può arrivare fino all’Etna. Enna unisce paesaggio sacro antico, difese medievali e vedute suggestive dell’entroterra siciliano.",factLabel:'Lo sapevi?',fact:'Un portale turistico regionale descrive Enna come il capoluogo di provincia più alto d’Europa. Il nome antico Henna è legato al culto di Demetra e Kore.',support:'Esplora sulla mappa Europe Explorer il castello, il centro storico, i belvedere e altri luoghi intorno a Enna.',cta:'Esplora la città sulla mappa',back:'Torna a Europe Explorer',tag:'MAPPA DELLE SCOPERTE',tagline:'Luoghi, storie e scoperte inattese',imageAlt:'Castello di Lombardia a Enna su una cima rocciosa sopra l’entroterra siciliano'},
nl:{locale:'nl_IT',title:'Enna – hooggelegen Siciliaanse stad, Lombardije-kasteel en weidse eilanduitzichten | Europe Explorer',description:'Ontdek Enna, de hooggelegen historische stad in centraal Sicilië, met het Lombardije-kasteel, de kathedraal, Rocca di Cerere en panorama’s.',eyebrow:'ITALIË · SICILIË',kicker:'Enna – een stad boven het Siciliaanse landschap en de oude cultus van Demeter',lead:'Bijna duizend meter boven zeeniveau ligt Enna op een rotsachtige top met weidse uitzichten over centraal Sicilië. Het kasteel, de oude straten en antieke verhalen lijken nog altijd het binnenland van het eiland te bewaken.',hook:"Enna ligt op een hoog rotsplateau in het geografische midden van Sicilië. Door die ligging was de stad eeuwenlang een natuurlijke vesting. Het oude Henna werd verbonden met de cultus van Demeter en Kore, godinnen van de oogst en de wisseling van de seizoenen; de graanvelden herinneren nog aan dat verhaal. Op de oostelijke rotsrichel ligt Rocca di Cerere, een uitzichtpunt over de valleien en heuvels van het eiland. Vlakbij staat het Castello di Lombardia, een van de grootste middeleeuwse forten van Sicilië, dat herinnert aan Enna’s strategische rol onder Frederik II en de Aragonezen. Vanaf de Torre Pisana reikt het uitzicht bij helder weer tot de Etna. Enna verenigt een antiek heilig landschap, middeleeuwse verdedigingsarchitectuur en weidse uitzichten over het Siciliaanse binnenland.",factLabel:'Wist je dat?',fact:'Een regionaal toerismeportaal noemt Enna de hoogstgelegen provinciehoofdstad van Europa. De oude naam Henna is verbonden met de cultus van Demeter en Kore.',support:'Verken op de Europe Explorer-kaart het kasteel, de historische binnenstad, uitzichtpunten en andere plekken rond Enna.',cta:'Ontdek de stad op de kaart',back:'Terug naar Europe Explorer',tag:'ONTDEKKINGSKAART',tagline:'Plekken, verhalen en onverwachte ontdekkingen',imageAlt:'Castello di Lombardia in Enna op een rotsachtige top boven het Siciliaanse binnenland'}
}
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Enna%20-%20Il%20Castello%20di%20Lombardia.jpg?width=1280',
  filePage: 'https://commons.wikimedia.org/wiki/File:Enna_-_Il_Castello_di_Lombardia.jpg',
  author: 'Arangio Giuseppe',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const SUPPORTED = Object.keys(LANGS)

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function ennaBreadcrumb(lang) {
  const region = lang === 'cs' ? 'Sicílie' : lang === 'de' ? 'Sizilien' : lang === 'en' ? 'Sicily' : lang === 'es' ? 'Sicilia' : lang === 'fr' ? 'Sicile' : lang === 'it' ? 'Sicilia' : 'Sicilië'
  return '<a href="/">Europe Explorer</a> / <a href="/places/italy/sicilia">' + region + '</a> / <span aria-current="page">Enna</span>'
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
    { '@context': 'https://schema.org', '@type': 'City', name: 'Enna', alternateName: ['Henna', 'Enna, Sicily'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Sicily' }, description: t.description, url: canonical },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: eyebrowParts[0], item: SITE + '/' + lang + '/places/italy' },
        { '@type': 'ListItem', position: 2, name: eyebrowParts[1], item: SITE + '/' + lang + '/places/italy/sicilia' },
        { '@type': 'ListItem', position: 3, name: 'Enna', item: canonical }
      ]
    }
  ]
  const relatedHtml = destinationDiscoveryHtml('it-enna', lang)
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
<section class="hero"><div class="crumb">${'<a href="/">Europe Explorer</a> / <a href="/places/italy/sicilia">' + (lang==='cs'?'Sicílie':lang==='de'?'Sizilien':lang==='en'?'Sicily':lang==='es'?'Sicilia':lang==='fr'?'Sicile':lang==='it'?'Sicilia':'Sicilië') + '</a> / <span aria-current="page">Enna</span>'}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Enna</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="960" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.kicker)}</h2><p>${escapeHtml(t.hook)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${relatedHtml}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Enna%20-%20Il%20Castello%20di%20Lombardia.jpg?width=1280',
  filePage: 'https://commons.wikimedia.org/wiki/File:Enna_-_Il_Castello_di_Lombardia.jpg',
  author: 'Arangio Giuseppe',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}

const SUPPORTED = Object.keys(LANGS)

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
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
    { '@context': 'https://schema.org', '@type': 'City', name: 'Enna', alternateName: ['Henna', 'Enna'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Enna Region' }, description: t.description, url: canonical },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: eyebrowParts[0], item: SITE + '/' + lang + '/places/italy' },
        { '@type': 'ListItem', position: 2, name: eyebrowParts[1], item: SITE + '/' + lang + '/places/italy/sicilia' },
        { '@type': 'ListItem', position: 3, name: 'Enna', item: canonical }
      ]
    }
  ]
  const relatedHtml = await destinationDiscoveryHtml('it-enna', lang)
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
<section class="hero"><div class="crumb">${ennaBreadcrumb(lang)}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Enna</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="960" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.kicker)}</h2><p>${escapeHtml(t.hook)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${relatedHtml}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
