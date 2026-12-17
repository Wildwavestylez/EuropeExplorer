import { destinationDiscoveryHtml } from "../../../_lib/destination-discovery.js";

const SITE = "https://europe-explorer.org";
const SLUG = "/places/austria/fuschlsee";
const COUNTRY_PATH = "/places/austria";
const DESTINATION_ID = "at-fuschlsee";
const CENTER = { lat: "47.8002", lon: "13.2997", zoom: "13" };
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];
const COUNTRY_PATH = "/places/austria";
const PHOTO = {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Aerial_image_of_the_Trumer_Seen_%28view_from_the_southwest%29.jpg?width=1600",
  "filePage": "https://commons.wikimedia.org/wiki/File:Aerial_image_of_the_Trumer_Seen_%28view_from_the_southwest%29.jpg",
  "author": "Carsten Steger",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 4400,
  "height": 3400
};
function escapeHtml(value = '') { return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]) }
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "title": "Mattsee a Obertrumer See – společná jezerní krajina | Europe Explorer",
    "description": "Poznejte Mattsee a Obertrumer See v Salcburském jezerním kraji: historický Mattsee, klášterní kostel, Schlossberg a přírodní břehy Trumer Seen.",
    "kicker": "Dvě jezera, jedno kulturní a přírodní panorama",
    "lead": "Mattsee a Obertrumer See tvoří propojenou jezerní krajinu severně od Salcburku. Historické městečko s kolegiátním kostelem a zámkem se tu potkává s klidnými břehy, mokřady a vodními cestami.",
    "support": "Prohlédněte si obě jezera, Mattsee, Schlossberg i okolní krajinu v mapě Europe Exploreru.",
    "cta": "Prozkoumat jezerní krajinu na mapě",
    "storyTitle": "Jezera, klášter a krajina formovaná ledovcem",
    "story": "Severně od Salcburku leží Mattsee a Obertrumer See, dvě propojené vodní plochy v srdci Salzburg Seenland. Mattsee má rozlohu přibližně 3,6 km², Obertrumer See asi 4,8 km²; oba leží kolem 503 metrů nad mořem a vznikly v krajině modelované ústupem Salzachského ledovce. Jejich břehy střídají koupací místa, rákosiny, louky a přírodně cenné mokřady. Nad Mattsee se zvedá Schlossberg s historickým zámkem, jehož počátky sahají přibližně k roku 1100, a kolegiátní kostel sv. Michaela. Klášterní instituce založená kolem roku 770 bavorským vévodou Tassilem III. ovlivňovala místní život po staletí. Jezerní výletní loď spojuje Mattsee s Obertrumer See a motorové čluny jsou na Trumer Seen zakázány, což pomáhá chránit jejich klidný charakter.",
    "imageAlt": "Letecký pohled na Mattsee, Obertrumer See a okolní zelenou jezerní krajinu",
    "factLabel": "Věděli jste?",
    "fact": "Obertrumer See je s plochou přibližně 4,8 km² větší než sousední Mattsee; obě jezera jsou součástí Trumer Seen.",
    "back": "Zpět na průvodce Rakouskem"
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "title": "Mattsee und Obertrumer See – gemeinsame Seenlandschaft | Europe Explorer",
    "description": "Entdecken Sie Mattsee und Obertrumer See im Salzburger Seenland: den historischen Ort, das Stift, Schlossberg und naturnahe Ufer der Trumer Seen.",
    "kicker": "Zwei Seen, eine Kultur- und Naturlandschaft",
    "lead": "Mattsee und Obertrumer See bilden eine zusammenhängende Seenlandschaft nördlich von Salzburg. Der historische Markt mit Stiftskirche und Schloss trifft hier auf ruhige Ufer, Feuchtgebiete und Wege über das Wasser.",
    "support": "Entdecken Sie beide Seen, Mattsee, den Schlossberg und die umliegende Landschaft auf der Europe-Explorer-Karte.",
    "cta": "Seenlandschaft auf der Karte entdecken",
    "storyTitle": "Seen, Stift und eine vom Gletscher geformte Landschaft",
    "story": "Nördlich von Salzburg liegen Mattsee und Obertrumer See, zwei verbundene Gewässer im Herzen des Salzburger Seenlands. Der Mattsee umfasst etwa 3,6 km², der Obertrumer See rund 4,8 km²; beide liegen auf ungefähr 503 Metern Seehöhe und entstanden in einer Landschaft, die vom Rückzug des Salzachgletschers geprägt wurde. Ihre Ufer wechseln zwischen Badeplätzen, Schilf, Wiesen und ökologisch wertvollen Feuchtgebieten. Über Mattsee erhebt sich der Schlossberg mit dem historischen Schloss, dessen Ursprünge bis etwa 1100 zurückreichen, und der Stiftskirche St. Michael. Das um 770 vom bayerischen Herzog Tassilo III. gegründete Stift prägte das lokale Leben über viele Jahrhunderte. Ein Ausflugsschiff verbindet Mattsee und Obertrumer See; Motorboote sind auf den Trumer Seen verboten und bewahren so ihre ruhige Atmosphäre.",
    "imageAlt": "Luftaufnahme von Mattsee, Obertrumer See und der grünen Seenlandschaft",
    "factLabel": "Schon gewusst?",
    "fact": "Mit rund 4,8 km² ist der Obertrumer See größer als der benachbarte Mattsee; beide gehören zu den Trumer Seen.",
    "back": "Zurück zum Österreich-Guide"
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "title": "Lake Mattsee and Obertrumer See – a shared lake landscape | Europe Explorer",
    "description": "Explore Mattsee and Obertrumer See in Salzburg’s lake district: the historic town, collegiate church, Schlossberg and natural shores of the Trumer Lakes.",
    "kicker": "Two lakes, one cultural and natural landscape",
    "lead": "Mattsee and Obertrumer See form a connected lake landscape north of Salzburg. The historic market town, collegiate church and castle meet quiet shores, wetlands and routes across the water.",
    "support": "Explore both lakes, Mattsee, Schlossberg and the surrounding landscape on the Europe Explorer map.",
    "cta": "Explore the lake landscape on the map",
    "storyTitle": "Lakes, a collegiate foundation and a landscape shaped by ice",
    "story": "North of Salzburg lie Mattsee and Obertrumer See, two connected lakes at the heart of Salzburg’s lake district. Mattsee covers about 3.6 square kilometres and Obertrumer See around 4.8; both sit at roughly 503 metres above sea level in a landscape shaped by the retreat of the Salzach glacier. Their shores alternate between bathing areas, reed beds, meadows and valuable wetlands. Above Mattsee, Schlossberg rises with a historic castle whose origins date to around 1100, alongside the collegiate church of St Michael. The collegiate foundation, established around 770 by the Bavarian duke Tassilo III, shaped local life for centuries. A sightseeing boat links Mattsee and Obertrumer See, while motorboats are prohibited on the Trumer Lakes, helping preserve their peaceful character.",
    "imageAlt": "Aerial view of Mattsee, Obertrumer See and the green lakeside landscape",
    "factLabel": "Did you know?",
    "fact": "At about 4.8 square kilometres, Obertrumer See is larger than neighbouring Mattsee; both belong to the Trumer Lakes.",
    "back": "Back to the Austria guide"
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "title": "Mattsee y Obertrumer See – un paisaje lacustre compartido | Europe Explorer",
    "description": "Descubre Mattsee y Obertrumer See en la región lacustre de Salzburgo: el pueblo histórico, la colegiata, Schlossberg y las orillas naturales de los lagos Trumer.",
    "kicker": "Dos lagos, un paisaje cultural y natural",
    "lead": "Mattsee y Obertrumer See forman un paisaje lacustre conectado al norte de Salzburgo. El pueblo histórico, su colegiata y el castillo se unen a orillas tranquilas, humedales y rutas sobre el agua.",
    "support": "Explora ambos lagos, Mattsee, Schlossberg y el paisaje circundante en el mapa de Europe Explorer.",
    "cta": "Explorar el paisaje lacustre en el mapa",
    "storyTitle": "Lagos, colegiata y un paisaje modelado por los glaciares",
    "story": "Al norte de Salzburgo se encuentran Mattsee y Obertrumer See, dos lagos conectados en el corazón de la región lacustre de Salzburgo. Mattsee ocupa unos 3,6 km² y Obertrumer See alrededor de 4,8; ambos están a unos 503 metros de altitud, en un paisaje formado por la retirada del glaciar del Salzach. Sus orillas alternan zonas de baño, carrizales, prados y humedales de gran valor ecológico. Sobre Mattsee se alza Schlossberg, con un castillo histórico cuyos orígenes se remontan aproximadamente al año 1100, junto a la colegiata de San Miguel. La institución religiosa, fundada hacia 770 por el duque bávaro Tassilo III, marcó la vida local durante siglos. Un barco turístico conecta Mattsee con Obertrumer See; en los lagos Trumer están prohibidas las embarcaciones a motor, lo que ayuda a conservar su ambiente tranquilo.",
    "imageAlt": "Vista aérea de Mattsee, Obertrumer See y el paisaje verde de los lagos",
    "factLabel": "¿Sabías que…?",
    "fact": "Con unos 4,8 km², Obertrumer See es más grande que el vecino Mattsee; ambos forman parte de los lagos Trumer.",
    "back": "Volver a la guía de Austria"
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "title": "Mattsee et Obertrumer See – un paysage lacustre commun | Europe Explorer",
    "description": "Découvrez Mattsee et Obertrumer See dans la région des lacs de Salzbourg : bourg historique, collégiale, Schlossberg et rives naturelles des lacs Trumer.",
    "kicker": "Deux lacs, un paysage naturel et culturel",
    "lead": "Mattsee et Obertrumer See forment un ensemble lacustre au nord de Salzbourg. Le bourg historique, sa collégiale et son château côtoient des rives paisibles, des zones humides et des itinéraires sur l’eau.",
    "support": "Explorez les deux lacs, Mattsee, le Schlossberg et les paysages environnants sur la carte Europe Explorer.",
    "cta": "Explorer les lacs sur la carte",
    "storyTitle": "Lacs, collégiale et paysages façonnés par les glaciers",
    "story": "Au nord de Salzbourg se trouvent Mattsee et Obertrumer See, deux lacs reliés au cœur de la région des lacs de Salzbourg. Mattsee couvre environ 3,6 km² et Obertrumer See près de 4,8 ; tous deux se situent vers 503 mètres d’altitude, dans un paysage modelé par le retrait du glacier de la Salzach. Leurs rives alternent plages, roseaux, prairies et zones humides de grande valeur écologique. Au-dessus de Mattsee, le Schlossberg porte un château historique dont les origines remontent vers 1100, ainsi que la collégiale Saint-Michel. Fondée vers 770 par le duc bavarois Tassilon III, l’institution collégiale a marqué la vie locale pendant des siècles. Un bateau d’excursion relie Mattsee à Obertrumer See ; les bateaux à moteur sont interdits sur les lacs Trumer, ce qui contribue à préserver leur atmosphère paisible.",
    "imageAlt": "Vue aérienne de Mattsee, Obertrumer See et du paysage lacustre verdoyant",
    "factLabel": "Le saviez-vous ?",
    "fact": "Avec environ 4,8 km², Obertrumer See est plus grand que le Mattsee voisin ; les deux font partie des lacs Trumer.",
    "back": "Retour au guide de l’Autriche"
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "title": "Mattsee e Obertrumer See – un paesaggio lacustre condiviso | Europe Explorer",
    "description": "Scopri Mattsee e Obertrumer See nel distretto lacustre di Salisburgo: il borgo storico, la collegiata, Schlossberg e le rive naturali dei laghi Trumer.",
    "kicker": "Due laghi, un paesaggio culturale e naturale",
    "lead": "Mattsee e Obertrumer See formano un paesaggio lacustre collegato a nord di Salisburgo. Il borgo storico, la collegiata e il castello si incontrano con rive tranquille, zone umide e itinerari sull’acqua.",
    "support": "Esplora entrambi i laghi, Mattsee, Schlossberg e il paesaggio circostante sulla mappa Europe Explorer.",
    "cta": "Esplora i laghi sulla mappa",
    "storyTitle": "Laghi, collegiata e un paesaggio modellato dai ghiacciai",
    "story": "A nord di Salisburgo si trovano Mattsee e Obertrumer See, due laghi collegati nel cuore della regione lacustre salisburghese. Mattsee occupa circa 3,6 km² e Obertrumer See circa 4,8; entrambi si trovano a circa 503 metri di quota, in un paesaggio modellato dal ritiro del ghiacciaio della Salzach. Le rive alternano spiagge, canneti, prati e zone umide di grande valore ecologico. Sopra Mattsee si innalza lo Schlossberg, con un castello storico le cui origini risalgono a circa il 1100, accanto alla collegiata di San Michele. L’istituzione religiosa, fondata intorno al 770 dal duca bavarese Tassilo III, ha influenzato la vita locale per secoli. Un battello turistico collega Mattsee e Obertrumer See; sui laghi Trumer sono vietate le barche a motore, contribuendo a conservarne la quiete.",
    "imageAlt": "Veduta aerea di Mattsee, Obertrumer See e del verde paesaggio lacustre",
    "factLabel": "Lo sapevi?",
    "fact": "Con circa 4,8 km², Obertrumer See è più grande del vicino Mattsee; entrambi fanno parte dei laghi Trumer.",
    "back": "Torna alla guida dell’Austria"
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "title": "Mattsee en Obertrumer See – één verbonden merenlandschap | Europe Explorer",
    "description": "Ontdek Mattsee en Obertrumer See in het Salzburger merengebied: het historische dorp, de kapittelkerk, Schlossberg en natuurlijke oevers van de Trumermeren.",
    "kicker": "Twee meren, één cultureel en natuurlijk landschap",
    "lead": "Mattsee en Obertrumer See vormen samen een verbonden merenlandschap ten noorden van Salzburg. Het historische marktstadje met kapittelkerk en kasteel grenst aan rustige oevers, moerassen en routes over het water.",
    "support": "Verken beide meren, Mattsee, Schlossberg en het omliggende landschap op de Europe Explorer-kaart.",
    "cta": "Het merenlandschap op de kaart verkennen",
    "storyTitle": "Meren, een kapittelstichting en een landschap gevormd door ijs",
    "story": "Ten noorden van Salzburg liggen Mattsee en Obertrumer See, twee verbonden meren in het hart van het Salzburger merengebied. Mattsee beslaat ongeveer 3,6 km² en Obertrumer See circa 4,8; beide liggen op ongeveer 503 meter hoogte in een landschap dat gevormd werd door het terugtrekken van de Salzach-gletsjer. De oevers wisselen tussen zwemstranden, rietvelden, weiden en ecologisch waardevolle moerasgebieden. Boven Mattsee ligt Schlossberg met een historisch kasteel waarvan de oorsprong rond 1100 ligt, naast de kapittelkerk St. Michael. De kapittelstichting, rond 770 opgericht door de Beierse hertog Tassilo III, beïnvloedde het lokale leven eeuwenlang. Een rondvaartboot verbindt Mattsee met Obertrumer See; motorboten zijn op de Trumermeren verboden en helpen de rustige sfeer te behouden.",
    "imageAlt": "Luchtfoto van Mattsee, Obertrumer See en het groene merenlandschap",
    "factLabel": "Wist je dat?",
    "fact": "Met ongeveer 4,8 km² is Obertrumer See groter dan het naburige Mattsee; beide behoren tot de Trumermeren.",
    "back": "Terug naar de Oostenrijk-gids"
  }
};
function mapUrl(lang) { return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString() }
export async function onRequestGet({ params }) {
 const lang = String(params.lang || '').toLowerCase();
 if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } });
 const t = LANGS[lang], canonical = SITE + '/' + lang + SLUG;
 const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\\n');
 const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('');
 const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><span aria-current="page">Mattsee a Obertrumer See</span></nav>';
 const jsonLd = [{ '@context':'https://schema.org', '@type':'TouristAttraction', name:'Mattsee a Obertrumer See', containedInPlace:{ '@type':'AdministrativeArea', name:'Salzburg, Austria' }, description:t.description, url:canonical, geo:{ '@type':'GeoCoordinates', latitude:47.8002, longitude:13.2997 } }, { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:[{ '@type':'ListItem', position:1, name:t.country, item:SITE+'/'+lang+COUNTRY_PATH },{ '@type':'ListItem', position:2, name:'Mattsee a Obertrumer See', item:canonical }] }];
 const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID);
 const html = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Mattsee a Obertrumer See</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="853" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${escapeHtml(t.back)} ↗</a></footer></div></body></html>`;
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
