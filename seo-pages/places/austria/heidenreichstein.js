import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/heidenreichstein'
const DESTINATION_ID = 'at-heidenreichstein'
const CENTER = { lat: '48.865800', lon: '15.122400', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/6/61/Heidenreichstein_-_Burg_%28b%29.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Heidenreichstein_-_Burg_(b).JPG',
  author: 'C.Stadler/Bwag',
  license: 'CC BY 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/'
}
const REGION_PATH = '/places/austria/lower-austria'
const COUNTRY_PATH = '/places/austria'
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Dolní Rakousko",
    "title": "Heidenreichstein – vodní hrad a rašeliniště Waldviertelu | Europe Explorer",
    "description": "Objevte Heidenreichstein: středověký vodní hrad, historické náměstí, žulovou krajinu a přírodní park s tisíciletou historií.",
    "kicker": "Vodní hrad a tiché rašeliniště na severu Waldviertelu",
    "lead": "Na severu Waldviertelu se nad historickým náměstím zvedá vodní hrad a za městem začíná krajina rybníků, žulových balvanů a starobylého rašeliniště.",
    "support": "Na mapě Europe Exploreru prozkoumejte hrad, historické centrum i přírodní park Heidenreichsteiner Moor.",
    "cta": "Prozkoumat Heidenreichstein na mapě",
    "storyTitle": "Město mezi středověkou pevností a živým rašeliništěm",
    "factLabel": "Věděli jste?",
    "fact": "Nejstarší části vodního hradu pocházejí přibližně z roku 1160 a vstup dodnes vedou dva padací mosty.",
    "imageAlt": "Jižní pohled na vodní hrad Heidenreichstein",
    "story": "Heidenreichstein vyrostl na severním Waldviertelu kolem vodního hradu, jehož nejstarší části vznikly přibližně roku 1160. První písemná zmínka o sídle pochází z roku 1205, tržní práva a městský znak jsou doloženy roku 1369. Středověký Stadtplatz byl založen koncem 13. století v ose mezi hradem a kostelem; jeho původní půdorys se zachoval dodnes. Farní kostel navazuje na románskou baziliku z přelomu 12. a 13. století, dnešní loď však vznikla po požáru roku 1628 a věž byla dokončena v polovině 18. století. Krajinu dotvářejí rybníky, žulové balvany a rašeliniště Gemeindeau. Přírodní park o rozloze zhruba 30 hektarů uchovává více než deset tisíc let vývoje mokřadní vegetace. Heidenreichstein tak spojuje živou středověkou stopu s mimořádně křehkou přírodou.",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Niederösterreich",
    "title": "Heidenreichstein – Wasserburg und Moorlandschaft im Waldviertel | Europe Explorer",
    "description": "Entdecken Sie Heidenreichstein mit mittelalterlicher Wasserburg, historischem Stadtplatz, Granitlandschaft und dem Naturpark Heidenreichsteiner Moor.",
    "kicker": "Wasserburg und stille Moorlandschaft im nördlichen Waldviertel",
    "lead": "Im nördlichen Waldviertel erhebt sich über dem historischen Stadtplatz eine Wasserburg; jenseits der Stadt beginnt eine Landschaft aus Teichen, Granitblöcken und uralten Mooren.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Burg, den historischen Stadtkern und den Naturpark Heidenreichsteiner Moor.",
    "cta": "Heidenreichstein auf der Karte entdecken",
    "storyTitle": "Zwischen mittelalterlicher Burg und lebendigem Moor",
    "factLabel": "Schon gewusst?",
    "fact": "Die ältesten Teile der Wasserburg stammen etwa aus dem Jahr 1160; zwei Zugbrücken führen bis heute hinein.",
    "imageAlt": "Südansicht der Wasserburg Heidenreichstein",
    "story": "Heidenreichstein entstand im nördlichen Waldviertel rund um die Wasserburg, deren älteste Bauteile um 1160 errichtet wurden. Erstmals erwähnt wurde der Ort 1205; 1369 ist er als Markt mit Wappen und Bürgersiegel belegt. Der Stadtplatz entstand Ende des 13. Jahrhunderts zwischen Burg und Kirche und bewahrt seinen mittelalterlichen Grundriss. Die Pfarrkirche geht auf eine romanische Basilika zurück. Nach einem Brand wurde das Kirchenschiff 1628 neu errichtet, der Turm folgte 1753 bis 1755. Wälder, Teiche und Granitblöcke prägen die Umgebung. Im nahen Naturpark Heidenreichsteiner Moor stehen rund 30 Hektar Feuchtgebiet unter Schutz; seine Vegetationsgeschichte reicht mehr als 10.000 Jahre zurück. Heidenreichstein verbindet mittelalterliches Erbe mit einer empfindlichen Landschaft.",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Lower Austria",
    "title": "Heidenreichstein – moated castle and ancient wetlands in the Waldviertel | Europe Explorer",
    "description": "Explore Heidenreichstein, from its medieval moated castle and historic square to granite landscapes and the ancient Heidenreichsteiner Moor.",
    "kicker": "A moated castle beside an ancient northern Waldviertel bog",
    "lead": "In the northern Waldviertel, a moated castle rises above the historic square, while ponds, granite boulders and an ancient bog shape the countryside beyond town.",
    "support": "Explore the castle, historic centre and Heidenreichsteiner Moor Nature Park on the Europe Explorer map.",
    "cta": "Explore Heidenreichstein on the map",
    "storyTitle": "Where medieval heritage meets a living wetland",
    "factLabel": "Did you know?",
    "fact": "The oldest parts of the moated castle date to about 1160, and visitors still cross two drawbridges to enter.",
    "imageAlt": "South view of Heidenreichstein moated castle",
    "story": "Heidenreichstein grew in the northern Waldviertel around its moated castle, whose oldest structures date to about 1160. The settlement was first recorded in 1205 and appears as a market with its own coat of arms in 1369. The medieval Stadtplatz was laid out at the end of the 13th century between castle and church, and its original plan survives. The parish church traces its origins to a Romanesque basilica. After a fire, the nave was rebuilt in 1628 and the tower followed in 1753–1755. Forests, ponds and rounded granite formations shape the landscape. Nearby, the Heidenreichsteiner Moor Nature Park protects around 30 hectares of wetland with a vegetation history stretching back more than 10,000 years. The town joins medieval continuity with delicate nature.",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Baja Austria",
    "title": "Heidenreichstein – castillo de agua y turberas del Waldviertel | Europe Explorer",
    "description": "Descubre Heidenreichstein: un castillo medieval rodeado de agua, una plaza histórica, paisajes de granito y un antiguo parque natural de turberas.",
    "kicker": "Un castillo de agua junto a una turbera milenaria",
    "lead": "En el norte del Waldviertel, un castillo rodeado de agua domina la plaza histórica; más allá se extiende un paisaje de estanques, bloques de granito y antiguas turberas.",
    "support": "Explora en el mapa de Europe Explorer el castillo, el centro histórico y el Parque Natural del Heidenreichsteiner Moor.",
    "cta": "Explorar Heidenreichstein en el mapa",
    "storyTitle": "Entre una fortaleza medieval y un humedal vivo",
    "factLabel": "¿Sabías que…?",
    "fact": "Las partes más antiguas del castillo datan de hacia 1160 y todavía se accede a él por dos puentes levadizos.",
    "imageAlt": "Vista meridional del castillo de agua de Heidenreichstein",
    "story": "Heidenreichstein creció en el norte del Waldviertel alrededor de su castillo de agua, cuyos elementos más antiguos datan de hacia 1160. La localidad aparece documentada en 1205 y en 1369 ya era un mercado con escudo propio. La plaza medieval se trazó a finales del siglo XIII entre el castillo y la iglesia y conserva su forma original. La iglesia parroquial tiene su origen en una basílica románica. Tras un incendio, la nave fue reconstruida en 1628 y la torre se levantó entre 1753 y 1755. Bosques, estanques y bloques de granito caracterizan el paisaje. El cercano Parque Natural del Heidenreichsteiner Moor protege unas 30 hectáreas de humedal cuya historia vegetal supera los 10.000 años. Heidenreichstein une así la continuidad medieval con una naturaleza frágil y rica.",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Basse-Autriche",
    "title": "Heidenreichstein – château d’eau et tourbières du Waldviertel | Europe Explorer",
    "description": "Découvrez Heidenreichstein, son château médiéval entouré d’eau, sa place historique, ses paysages granitiques et son parc naturel de tourbières.",
    "kicker": "Un château d’eau au bord d’une tourbière millénaire",
    "lead": "Dans le nord du Waldviertel, un château entouré d’eau domine la place historique ; au-delà, étangs, blocs de granit et tourbières anciennes composent le paysage.",
    "support": "Explorez sur la carte Europe Explorer le château, le centre historique et le parc naturel du Heidenreichsteiner Moor.",
    "cta": "Explorer Heidenreichstein sur la carte",
    "storyTitle": "Entre héritage médiéval et zone humide vivante",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les parties les plus anciennes du château remontent vers 1160 et deux ponts-levis en gardent l’accès.",
    "imageAlt": "Vue sud du château d’eau de Heidenreichstein",
    "story": "Heidenreichstein s’est développé dans le nord du Waldviertel autour de son château d’eau, dont les parties les plus anciennes remontent vers 1160. La localité est mentionnée en 1205 ; en 1369, elle est déjà attestée comme marché doté d’un blason. La place médiévale fut aménagée à la fin du XIIIe siècle entre le château et l’église et conserve son tracé d’origine. L’église paroissiale succède à une basilique romane. Après un incendie, la nef fut reconstruite en 1628 et le clocher élevé entre 1753 et 1755. Forêts, étangs et blocs de granit caractérisent les environs. Le parc naturel du Heidenreichsteiner Moor protège près de 30 hectares de zone humide, dont l’histoire végétale dépasse 10 000 ans. La ville associe héritage médiéval et nature fragile.",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Bassa Austria",
    "title": "Heidenreichstein – castello d’acqua e torbiere del Waldviertel | Europe Explorer",
    "description": "Scopri Heidenreichstein tra castello medievale, piazza storica, paesaggi granitici e l’antico ambiente umido del parco naturale.",
    "kicker": "Un castello d’acqua accanto a una torbiera millenaria",
    "lead": "Nel Waldviertel settentrionale, un castello circondato dall’acqua domina la piazza storica; oltre il centro si apre un paesaggio di stagni, massi di granito e torbiere antiche.",
    "support": "Esplora sulla mappa Europe Explorer il castello, il centro storico e il Parco naturale Heidenreichsteiner Moor.",
    "cta": "Scopri Heidenreichstein sulla mappa",
    "storyTitle": "Tra memoria medievale e natura umida",
    "factLabel": "Lo sapevi?",
    "fact": "Le parti più antiche del castello risalgono circa al 1160 e l’ingresso avviene ancora attraverso due ponti levatoi.",
    "imageAlt": "Veduta meridionale del castello d’acqua di Heidenreichstein",
    "story": "Heidenreichstein si sviluppò nel Waldviertel settentrionale attorno al castello d’acqua, le cui parti più antiche risalgono circa al 1160. Il centro è attestato per la prima volta nel 1205; nel 1369 compare come mercato con stemma civico. La piazza medievale fu tracciata alla fine del XIII secolo tra castello e chiesa e conserva la forma originaria. La chiesa parrocchiale deriva da una basilica romanica. Dopo un incendio, la navata fu ricostruita nel 1628 e la torre venne realizzata tra il 1753 e il 1755. Boschi, stagni e massi di granito caratterizzano il paesaggio. Il vicino Parco naturale Heidenreichsteiner Moor tutela circa 30 ettari di zona umida, con una storia vegetale che supera i 10.000 anni. Heidenreichstein unisce eredità medievale e natura fragile.",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Neder-Oostenrijk",
    "title": "Heidenreichstein – waterburcht en eeuwenoud veenland in het Waldviertel | Europe Explorer",
    "description": "Ontdek Heidenreichstein met zijn middeleeuwse waterburcht, historische plein, granietlandschap en het bijzondere natuurpark Heidenreichsteiner Moor.",
    "kicker": "Een waterburcht aan de rand van eeuwenoud veenland",
    "lead": "In het noordelijke Waldviertel torent een waterburcht boven het historische plein uit; daarbuiten bepalen vijvers, granietblokken en oude veengebieden het landschap.",
    "support": "Ontdek op de Europe Explorer-kaart de burcht, het historische centrum en het natuurpark Heidenreichsteiner Moor.",
    "cta": "Ontdek Heidenreichstein op de kaart",
    "storyTitle": "Waar middeleeuws erfgoed en kwetsbare natuur samenkomen",
    "factLabel": "Wist je dat?",
    "fact": "De oudste delen van de waterburcht dateren uit circa 1160; twee ophaalbruggen geven nog altijd toegang.",
    "imageAlt": "Zuidaanzicht van de waterburcht Heidenreichstein",
    "story": "Heidenreichstein ontstond in het noordelijke Waldviertel rond de waterburcht, waarvan de oudste delen uit circa 1160 dateren. De plaats wordt voor het eerst vermeld in 1205; in 1369 was het al een markt met een eigen wapen. Het middeleeuwse Stadtplatz werd aan het einde van de 13e eeuw tussen burcht en kerk aangelegd en heeft zijn oorspronkelijke vorm behouden. De parochiekerk gaat terug op een romaanse basiliek. Na een brand werd het kerkschip in 1628 herbouwd; de toren volgde tussen 1753 en 1755. Bossen, vijvers en granietblokken bepalen het landschap. Het nabijgelegen natuurpark Heidenreichsteiner Moor beschermt ongeveer 30 hectare veengebied met een vegetatiegeschiedenis van meer dan 10.000 jaar. Zo komen middeleeuws erfgoed en kwetsbare natuur samen.",
    "back": "Terug naar Europe Explorer"
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Heidenreichstein</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Heidenreichstein', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Heidenreichstein', item: canonical }
    ] }
  ]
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
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow,.kicker{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;margin-bottom:26px;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Heidenreichstein</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="6000" height="4000" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
