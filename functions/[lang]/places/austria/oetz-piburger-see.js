import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/oetz-piburger-see'
const DESTINATION_ID = 'at-oetz-piburger-see'
const CENTER = { lat: '47.1950', lon: '10.8940', zoom: '14' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/tirol'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Piburger_See%2C_%C3%96tz%2C_Austria_%28Unsplash_unmA0TJr3r0%29.jpg/960px-Piburger_See%2C_%C3%96tz%2C_Austria_%28Unsplash_unmA0TJr3r0%29.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Piburger_See,_%C3%96tz,_Austria_(Unsplash_unmA0TJr3r0).jpg",
  "author": "Unsplash contributor (CC0 1.0; Commons file metadata)",
  "license": "CC0 1.0",
  "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Salcbursko",
    "title": "Oetz – historické městečko pod kostelem sv. Blažeje | Europe Explorer",
    "description": "Objevte Oetz v údolí Lammertal: historické městečko v Salcbursku, farní kostel sv. Blažeje doložený roku 1191 a alpskou krajinu Tennengebirge.",
    "kicker": "Historické centrum Lammertalu pod věží sv. Blažeje",
    "lead": "Oetz leží v širokém údolí Lammertal, kde se venkovský charakter Salcburska potkává s výraznou alpskou krajinou. Nad tržištěm se zvedá farní kostel sv. Blažeje, jehož historie sahá nejméně do roku 1191.",
    "support": "Na mapě Europe Exploreru můžete prozkoumat historické centrum, kostel i zajímavá místa v okolní alpské krajině.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Kostel, tržiště a staré osídlení v údolí Lammertal",
    "imageAlt": "Vysoká věž farního kostela sv. Blažeje nad historickým centrem Oetz",
    "factLabel": "Věděli jste?",
    "fact": "Kostel sv. Blažeje je písemně doložen už v roce 1191.",
    "back": "Zpět na průvodce Rakouskem",
    "story": "Oetz je největším sídlem údolí Lammertal a jeho dějiny jsou úzce spojené se salcburským klášterem sv. Petra. Roku 1124 daroval arcibiskup Konrád I. část území klášteru, který zde po staletí vlastnil lesy i zemědělské pozemky. Farní kostel sv. Blažeje je písemně doložen 6. května 1191; dnešní stavba spojuje středověké jádro, pozdější přestavby a výraznou věž nad tržištěm. Patronát sv. Blažeje je doložen od roku 1411, pozdně gotická přestavba skončila kolem roku 1501. Po požáru během selského povstání roku 1525 následovaly opravy a barokní hlavní oltář z roku 1684 připomíná proměny interiéru. Oetz se roku 1816 stalo součástí Rakouska a později rozvíjelo lázeňství i turistiku. Dnes si zachovává klidný městecký ráz, obklopený horskými loukami, lesy a vrcholy Tennengebirge."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Salzburger Land",
    "title": "Oetz – historischer Marktort mit Pfarrkirche Piburger See | Europe Explorer",
    "description": "Entdecken Sie Oetz im Lammertal: einen historischen Marktort im Salzburger Land, die 1191 erstmals urkundlich erwähnte Pfarrkirche Piburger See und die alpine Landschaft.",
    "kicker": "Historischer Ortskern im Lammertal zu Füßen von Piburger See",
    "lead": "Oetz liegt im weiten Lammertal, wo der ländliche Charakter des Salzburger Landes auf eine markante alpine Landschaft trifft. Über dem Marktplatz erhebt sich die Pfarrkirche Piburger See, deren Geschichte mindestens bis 1191 zurückreicht.",
    "support": "Auf der Europe-Explorer-Karte können Sie den historischen Ortskern, die Kirche und weitere Plätze in der umliegenden Berglandschaft erkunden.",
    "cta": "Auf der Karte erkunden",
    "storyTitle": "Kirche, Marktplatz und alte Besiedlung im Lammertal",
    "imageAlt": "Der hohe Turm der Pfarrkirche Piburger See über dem historischen Ortskern von Oetz",
    "factLabel": "Schon gewusst?",
    "fact": "Die Pfarrkirche Piburger See ist bereits 1191 urkundlich belegt.",
    "back": "Zurück zum Österreich-Reiseführer",
    "story": "Oetz ist der größte Ort des Lammertals und eng mit dem Salzburger Benediktinerstift St. Peter verbunden. 1124 schenkte Erzbischof Konrad I. einen Teil des Gebietes dem Kloster. Die Pfarrkirche Piburger See wurde am 6. Mai 1191 erstmals urkundlich erwähnt; der heutige Bau vereint einen mittelalterlichen Kern, spätere Umbauten und den markanten Turm über dem Marktplatz. Das Patrozinium ist seit 1411 belegt, die spätgotische Umbauphase endete um 1501. Nach einem Kirchenbrand im Bauernkrieg 1525 folgten Reparaturen; der barocke Hochaltar von 1684 erinnert an den Wandel. 1816 wurde Oetz Teil Österreichs, danach entwickelten sich Heilbad und Fremdenverkehr. Heute bewahrt der Marktort eine ländliche Atmosphäre, umgeben von Almwiesen, Wäldern und den Gipfeln des Tennengebirges."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Salzburg",
    "title": "Oetz – historic market town and St Blaise parish church | Europe Explorer",
    "description": "Discover Oetz in the Lammertal valley: a historic market town in Salzburg, its parish church of St Blaise first recorded in 1191, and the surrounding Alpine landscape.",
    "kicker": "A historic Lammertal town beneath St Blaise’s tower",
    "lead": "Oetz sits in the broad Lammertal valley, where Salzburg’s rural character meets striking Alpine scenery. Above the market square rises the parish church of St Blaise, whose documented history reaches back at least to 1191.",
    "support": "Explore Oetz’s historic centre, parish church and nearby Alpine places on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "Church, market square and settlement in the Lammertal valley",
    "imageAlt": "The tall tower of St Blaise parish church rising above historic Oetz",
    "factLabel": "Did you know?",
    "fact": "The parish church of St Blaise is documented as early as 1191.",
    "back": "Back to the Austria guide",
    "story": "Oetz is the largest settlement in the Lammertal valley, linked to Salzburg’s Benedictine Abbey of St Peter. In 1124, Archbishop Conrad I donated part of the area to the monastery. The parish church of St Blaise was first documented on 6 May 1191; its medieval structure gained later additions and a prominent tower above the market square. Its patronage is recorded from 1411, and a late Gothic rebuilding phase was completed around 1501. Repairs followed a church fire during the Peasants’ War in 1525; the Baroque high altar of 1684 reflects later changes. Oetz became part of Austria in 1816 and subsequently developed bathing and tourism. Today the market town retains a quiet rural atmosphere, framed by alpine meadows, forests and the peaks of the Tennengebirge."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Salzburgo",
    "title": "Oetz – villa histórica y parroquia de San Blas | Europe Explorer",
    "description": "Descubre Oetz, en el valle de Lammertal: una villa histórica de Salzburgo, su iglesia parroquial de San Blas documentada en 1191 y el paisaje alpino que la rodea.",
    "kicker": "Un centro histórico del Lammertal bajo la torre de San Blas",
    "lead": "Oetz se encuentra en el amplio valle de Lammertal, donde el carácter rural de Salzburgo se une a un paisaje alpino marcado. Sobre la plaza del mercado se alza la parroquia de San Blas, cuya historia documentada se remonta al menos a 1191.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, la iglesia y otros lugares del paisaje alpino cercano.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Iglesia, plaza y antiguo poblamiento en el valle de Lammertal",
    "imageAlt": "La alta torre de la iglesia parroquial de San Blas sobre el centro histórico de Oetz",
    "factLabel": "¿Sabías que…?",
    "fact": "La iglesia parroquial de San Blas aparece documentada ya en 1191.",
    "back": "Volver a la guía de Austria",
    "story": "Oetz es el mayor núcleo del valle de Lammertal y está ligada al monasterio de San Pedro de Salzburgo. En 1124, el arzobispo Conrado I donó parte del territorio al monasterio. La iglesia parroquial de San Blas aparece documentada por primera vez el 6 de mayo de 1191; el edificio actual reúne un núcleo medieval, reformas posteriores y una torre destacada sobre la plaza del mercado. El patronazgo de San Blas se menciona desde 1411 y una reforma tardogótica concluyó hacia 1501. Tras un incendio durante la Guerra de los Campesinos de 1525 se realizaron reparaciones; el altar mayor barroco de 1684 recuerda cambios posteriores. Oetz pasó a Austria en 1816 y más tarde desarrolló el turismo y los baños termales. Hoy conserva un ambiente rural tranquilo, en el paisaje del Tennengebirge."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Pays de Salzbourg",
    "title": "Oetz – bourg historique et église paroissiale Saint-Blaise | Europe Explorer",
    "description": "Découvrez Oetz dans la vallée de Lammertal : un bourg historique du pays de Salzbourg, son église Saint-Blaise attestée en 1191 et les paysages alpins environnants.",
    "kicker": "Un centre historique du Lammertal au pied de la tour Saint-Blaise",
    "lead": "Oetz se trouve dans la vaste vallée de Lammertal, où le caractère rural du pays de Salzbourg rencontre un paysage alpin remarquable. Au-dessus de la place du marché s’élève l’église Saint-Blaise, dont l’histoire documentée remonte au moins à 1191.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, l’église et les sites du paysage alpin alentour.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Église, place du marché et ancien peuplement du Lammertal",
    "imageAlt": "La haute tour de l’église paroissiale Saint-Blaise dominant le centre historique d’Oetz",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’église paroissiale Saint-Blaise est attestée dès 1191.",
    "back": "Retour au guide de l’Autriche",
    "story": "Oetz est la plus grande localité de la vallée de Lammertal, liée à l’abbaye Saint-Pierre de Salzbourg. En 1124, l’archevêque Conrad Ier donna une partie du territoire au monastère. L’église paroissiale Saint-Blaise est attestée le 6 mai 1191 ; l’édifice actuel associe un noyau médiéval, des transformations ultérieures et une tour au-dessus de la place du marché. Le patronage de saint Blaise est mentionné depuis 1411 et la reconstruction gothique tardive s’acheva vers 1501. Des réparations suivirent un incendie pendant la guerre des Paysans en 1525 ; le maître-autel baroque de 1684 témoigne des évolutions du décor. Oetz devint autrichienne en 1816, puis développa les bains et le tourisme. Aujourd’hui, le bourg garde une atmosphère rurale paisible, dans le Tennengebirge."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Salisburghese",
    "title": "Oetz – borgo storico e chiesa parrocchiale di San Biagio | Europe Explorer",
    "description": "Scopri Oetz nella valle del Lammertal: un borgo storico del Salisburghese, la chiesa parrocchiale di San Biagio attestata nel 1191 e il paesaggio alpino circostante.",
    "kicker": "Un centro storico del Lammertal ai piedi della torre di San Biagio",
    "lead": "Oetz si trova nell’ampia valle del Lammertal, dove il carattere rurale del Salisburghese incontra un paesaggio alpino suggestivo. Sopra la piazza del mercato si innalza la parrocchiale di San Biagio, la cui storia documentata risale almeno al 1191.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico, la chiesa e gli altri luoghi del paesaggio alpino circostante.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Chiesa, piazza del mercato e antico insediamento nel Lammertal",
    "imageAlt": "L’alta torre della chiesa parrocchiale di San Biagio sopra il centro storico di Oetz",
    "factLabel": "Lo sapevi?",
    "fact": "La parrocchiale di San Biagio è documentata già nel 1191.",
    "back": "Torna alla guida dell’Austria",
    "story": "Oetz, maggiore centro del Lammertal, è legata all’abbazia di San Pietro a Salisburgo. Nel 1124 l’arcivescovo Corrado I donò parte del territorio al monastero. La chiesa parrocchiale di San Biagio è documentata per la prima volta il 6 maggio 1191; l’edificio attuale unisce un nucleo medievale, trasformazioni successive e una torre caratteristica sopra la piazza del mercato. Il patronato di San Biagio è attestato dal 1411 e una ricostruzione tardogotica terminò intorno al 1501. Dopo un incendio durante la guerra dei contadini del 1525 seguirono riparazioni; l’altare maggiore barocco del 1684 testimonia le modifiche successive. Oetz entrò in Austria nel 1816 e poi crebbe il turismo. Oggi il borgo conserva un’atmosfera rurale tranquilla, tra prati alpini e cime del Tennengebirge."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Salzburgerland",
    "title": "Oetz – historisch marktstadje en parochiekerk Sint-Blasius | Europe Explorer",
    "description": "Ontdek Oetz in het Lammertal: een historisch marktstadje in Salzburg, de parochiekerk Sint-Blasius die in 1191 voor het eerst werd vermeld en het omliggende Alpenlandschap.",
    "kicker": "Historisch centrum van het Lammertal onder de toren van Sint-Blasius",
    "lead": "Oetz ligt in het brede Lammertal, waar het landelijke karakter van Salzburg samenkomt met een markant Alpenlandschap. Boven het marktplein staat de parochiekerk Sint-Blasius, waarvan de gedocumenteerde geschiedenis minstens tot 1191 teruggaat.",
    "support": "Verken op de Europe Explorer-kaart het historische centrum, de kerk en andere plekken in het omliggende Alpenlandschap.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Kerk, marktplein en oude nederzetting in het Lammertal",
    "imageAlt": "De hoge toren van de parochiekerk Sint-Blasius boven het historische centrum van Oetz",
    "factLabel": "Wist je dat?",
    "fact": "De parochiekerk Sint-Blasius wordt al in 1191 genoemd.",
    "back": "Terug naar de Oostenrijk-gids",
    "story": "Oetz is de grootste plaats in het Lammertal en verbonden met de benedictijner abdij Sint-Pieter in Salzburg. In 1124 schonk aartsbisschop Koenraad I een deel van het gebied aan het klooster. De parochiekerk Sint-Blasius werd voor het eerst vermeld op 6 mei 1191; het huidige gebouw verenigt een middeleeuwse kern, latere bouwfasen en een toren boven het marktplein. Het patronaat van Sint-Blasius is sinds 1411 vastgelegd en een laatgotische verbouwing werd rond 1501 voltooid. Na een kerkbrand tijdens de Boerenoorlog van 1525 volgden herstelwerkzaamheden; het barokke hoofdaltaar uit 1684 toont latere veranderingen. Oetz werd in 1816 onderdeel van Oostenrijk en ontwikkelde daarna baden en toerisme. Vandaag blijft Oetz een rustig dorp tussen de bergen van het Tennengebirge."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><span aria-current="page">Oetz</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'Place', name: 'Oetz und Piburger See', containedInPlace: { '@type': 'AdministrativeArea', name: 'Tyrol, Austria' }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.1950, longitude: 10.8940 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH }, { '@type': 'ListItem', position: 2, name: 'Oetz', item: canonical } ] }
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
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Oetz</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="677" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
