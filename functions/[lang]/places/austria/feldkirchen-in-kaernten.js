import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/feldkirchen-in-kaernten'
const DESTINATION_ID = 'at-feldkirchen-in-kaernten'
const CENTER = { lat: '46.724159', lon: '14.091914', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/kaernten'
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Feldkirchen_Hauptplatz.jpg/960px-Feldkirchen_Hauptplatz.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Feldkirchen_Hauptplatz.jpg',
  author: 'Rollroboter',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 960,
  height: 614
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Korutany",
    "title": "Feldkirchen in Kärnten – historické město v srdci Korutan | Europe Explorer",
    "description": "Poznejte Feldkirchen in Kärnten: Bamberger Amthof, kostel Maria im Dorn, historické náměstí a krajinu jezer pod Nockberge.",
    "kicker": "Město na historické cestě mezi jezery a Nockberge",
    "lead": "Feldkirchen spojuje středověké dědictví bamberského biskupství s živým korutanským městem, jehož příběh se odvíjí kolem řeky Tiebel a historického náměstí.",
    "support": "Prozkoumejte historické centrum, Bamberger Amthof i kostel Maria im Dorn na mapě Europe Exploreru.",
    "cta": "Prozkoumat Feldkirchen na mapě",
    "storyTitle": "Od římské cesty k bamberskému správnímu sídlu",
    "factLabel": "Věděli jste?",
    "fact": "Bamberger Amthof je písemně doložen už roku 1427, kdy byl označen jako věž ve Veldkirchenu.",
    "imageAlt": "Hlavní náměstí ve Feldkirchenu s Mariánským sloupem a historickou radnicí.",
    "back": "Zpět do Korutan",
    "story": "Feldkirchen leží v srdci Korutan na severním okraji Klagenfurtské kotliny, kde se údolí řeky Tiebel otevírá k podhůří Nockberge. Osídlení je starší než město: oblast využívali už Římané a listina císaře Arnulfa z roku 888 patří k nejstarším písemným dokladům názvu Feldkirchen. Ve středověku se trh dostal pod vliv bamberského biskupství. Jeho sídlo připomíná Bamberger Amthof, poprvé doložený roku 1427 jako věž ve Veldkirchenu; dnes slouží jako kulturní centrum s muzeem. Farní kostel Maria im Dorn uchovává románské jádro starší stavby a jeho jméno odkazuje k místní mariánské legendě. Roku 1759 přešlo Feldkirchen pod Marii Terezii a v roce 1930 získalo městská práva. Historické náměstí, kulturní život a blízkost jezer i hor dodnes utvářejí osobitý charakter města."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Kärnten",
    "title": "Feldkirchen in Kärnten – historische Stadt im Herzen Kärntens | Europe Explorer",
    "description": "Entdecken Sie Feldkirchen in Kärnten: Bamberger Amthof, Pfarrkirche Maria im Dorn, Hauptplatz und die Seenlandschaft am Fuß der Nockberge.",
    "kicker": "Historische Stadt zwischen Tiebel, Seen und Nockbergen",
    "lead": "Feldkirchen verbindet das mittelalterliche Erbe des Bistums Bamberg mit dem lebendigen Alltag einer Kärntner Bezirksstadt am Fluss Tiebel.",
    "support": "Entdecken Sie den historischen Hauptplatz, den Bamberger Amthof und Maria im Dorn auf der Europe-Explorer-Karte.",
    "cta": "Feldkirchen auf der Karte entdecken",
    "storyTitle": "Vom römischen Verkehrsweg zum Bamberger Amtssitz",
    "factLabel": "Schon gewusst?",
    "fact": "Der Bamberger Amthof wurde 1427 erstmals als Turm von Veldkirchen urkundlich erwähnt.",
    "imageAlt": "Der Hauptplatz von Feldkirchen mit Mariensäule und historischem Rathaus.",
    "back": "Zurück nach Kärnten",
    "story": "Feldkirchen liegt im Herzen Kärntens am Nordrand des Klagenfurter Beckens, wo das Tal der Tiebel in die Vorberge der Nockberge übergeht. Schon die Römer nutzten die Gegend; eine Urkunde Kaiser Arnulfs aus dem Jahr 888 zählt zu den frühesten Belegen des Ortsnamens. Im Mittelalter kam der Markt unter den Einfluss des Bistums Bamberg. Daran erinnert der Bamberger Amthof, 1427 erstmals als Turm von Veldkirchen erwähnt und heute Kulturzentrum mit Museum. Die Pfarrkirche Maria im Dorn bewahrt einen romanischen Kern; ihr Name verweist auf eine Marienlegende. 1759 kam Feldkirchen unter Maria Theresia, 1930 erhielt der Ort das Stadtrecht. Am Hauptplatz treffen Geschichte und Kulturleben aufeinander. Seen und Berge prägen das Umland der Stadt in Mittelkärnten."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Carinthia",
    "title": "Feldkirchen in Kärnten – a historic town in the heart of Carinthia | Europe Explorer",
    "description": "Discover Feldkirchen in Carinthia: the Bamberger Amthof, Maria im Dorn church, historic square and lakes beneath the Nock Mountains.",
    "kicker": "A historic town between the Tiebel valley and the Nock Mountains",
    "lead": "Feldkirchen brings together the medieval legacy of the Bishops of Bamberg and the everyday life of a lively Carinthian district town beside the Tiebel.",
    "support": "Explore the historic square, Bamberger Amthof and Maria im Dorn church on the Europe Explorer map.",
    "cta": "Explore Feldkirchen on the map",
    "storyTitle": "From a Roman route to a Bamberg administrative seat",
    "factLabel": "Did you know?",
    "fact": "The Bamberger Amthof was first recorded in 1427, described as a tower at Veldkirchen.",
    "imageAlt": "Feldkirchen’s main square with its Marian column and historic town hall.",
    "back": "Back to Carinthia",
    "story": "Feldkirchen lies in the heart of Carinthia, on the northern edge of the Klagenfurt Basin, where the Tiebel valley opens towards the Nock Mountains. The Romans used this area, and a charter issued by Emperor Arnulf in 888 is among the earliest records of the place-name. In the Middle Ages, the market came under the influence of the Bishops of Bamberg. Their former seat is recalled by the Bamberger Amthof, first recorded in 1427 as a tower at Veldkirchen and now a cultural centre with a museum. The parish church of Maria im Dorn preserves a Romanesque core and takes its name from a local Marian legend. Feldkirchen passed to Maria Theresa in 1759 and received town rights in 1930. Its historic square and cultural life sit within a landscape of lakes and mountains in central Carinthia."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Carintia",
    "title": "Feldkirchen in Kärnten – ciudad histórica en el corazón de Carintia | Europe Explorer",
    "description": "Descubre Feldkirchen en Carintia: el Bamberger Amthof, la iglesia Maria im Dorn, la plaza histórica y los lagos al pie de los montes Nock.",
    "kicker": "Una ciudad histórica entre el valle del Tiebel y los montes Nock",
    "lead": "Feldkirchen reúne la herencia medieval del obispado de Bamberg y la vida cotidiana de una animada ciudad carintia junto al río Tiebel.",
    "support": "Explora la plaza histórica, el Bamberger Amthof y la iglesia Maria im Dorn en el mapa de Europe Explorer.",
    "cta": "Explorar Feldkirchen en el mapa",
    "storyTitle": "De ruta romana a sede administrativa de Bamberg",
    "factLabel": "¿Sabías que…?",
    "fact": "El Bamberger Amthof aparece documentado por primera vez en 1427 como torre de Veldkirchen.",
    "imageAlt": "La plaza principal de Feldkirchen con la columna mariana y el histórico ayuntamiento.",
    "back": "Volver a Carintia",
    "story": "Feldkirchen se encuentra en el corazón de Carintia, en el borde norte de la cuenca de Klagenfurt, donde el valle del río Tiebel se abre hacia los montes Nock. Los romanos ya utilizaron esta zona y un documento del emperador Arnulfo fechado en 888 figura entre las primeras referencias al nombre Feldkirchen. En la Edad Media, el mercado quedó bajo la influencia del obispado de Bamberg. Su antigua sede se recuerda en el Bamberger Amthof, mencionado en 1427 como torre de Veldkirchen y hoy centro cultural con museo. La iglesia Maria im Dorn conserva un núcleo románico y su nombre evoca una leyenda mariana. En 1759 Feldkirchen pasó a María Teresa y en 1930 obtuvo el título de ciudad. Su plaza histórica y su vida cultural se integran en el paisaje de lagos y montañas de Carintia central."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Carinthie",
    "title": "Feldkirchen in Kärnten – ville historique au cœur de la Carinthie | Europe Explorer",
    "description": "Découvrez Feldkirchen en Carinthie : le Bamberger Amthof, l’église Maria im Dorn, la place historique et les lacs au pied des monts Nock.",
    "kicker": "Une ville historique entre la vallée de la Tiebel et les monts Nock",
    "lead": "Feldkirchen associe l’héritage médiéval de l’évêché de Bamberg à la vie d’une ville carinthienne animée au bord de la Tiebel.",
    "support": "Explorez la place historique, le Bamberger Amthof et l’église Maria im Dorn sur la carte Europe Explorer.",
    "cta": "Explorer Feldkirchen sur la carte",
    "storyTitle": "D’une voie romaine à un siège administratif de Bamberg",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le Bamberger Amthof est attesté pour la première fois en 1427 comme tour de Veldkirchen.",
    "imageAlt": "La place principale de Feldkirchen avec sa colonne mariale et son hôtel de ville historique.",
    "back": "Retour en Carinthie",
    "story": "Feldkirchen se situe au cœur de la Carinthie, au bord nord du bassin de Klagenfurt, là où la vallée de la Tiebel s’ouvre vers les monts Nock. Les Romains utilisaient déjà cette région et un acte de l’empereur Arnulf daté de 888 compte parmi les premières attestations du nom Feldkirchen. Au Moyen Âge, le marché passa sous l’influence de l’évêché de Bamberg. Son ancien siège est évoqué par le Bamberger Amthof, mentionné en 1427 comme tour de Veldkirchen et aujourd’hui centre culturel avec musée. L’église Maria im Dorn conserve un noyau roman et son nom renvoie à une légende mariale. En 1759, Feldkirchen passa sous l’autorité de Marie-Thérèse ; la commune obtint le statut de ville en 1930. Sa place historique et sa vie culturelle s’inscrivent dans le paysage de la Carinthie centrale."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Carinzia",
    "title": "Feldkirchen in Kärnten – città storica nel cuore della Carinzia | Europe Explorer",
    "description": "Scopri Feldkirchen in Carinzia: il Bamberger Amthof, la chiesa Maria im Dorn, la piazza storica e i laghi ai piedi dei monti Nock.",
    "kicker": "Una città storica tra la valle del Tiebel e i monti Nock",
    "lead": "Feldkirchen unisce l’eredità medievale del vescovado di Bamberga alla vita di una vivace città carinziana sulle rive del Tiebel.",
    "support": "Esplora la piazza storica, il Bamberger Amthof e la chiesa Maria im Dorn sulla mappa di Europe Explorer.",
    "cta": "Esplora Feldkirchen sulla mappa",
    "storyTitle": "Da via romana a sede amministrativa di Bamberga",
    "factLabel": "Lo sapevi?",
    "fact": "Il Bamberger Amthof è documentato per la prima volta nel 1427 come torre di Veldkirchen.",
    "imageAlt": "La piazza principale di Feldkirchen con la colonna mariana e il municipio storico.",
    "back": "Torna in Carinzia",
    "story": "Feldkirchen sorge nel cuore della Carinzia, sul margine settentrionale della conca di Klagenfurt, dove la valle del torrente Tiebel si apre verso i monti Nock. I Romani utilizzavano già questa zona e un documento dell’imperatore Arnolfo dell’888 è tra le prime attestazioni scritte del nome Feldkirchen. Nel Medioevo il mercato passò sotto l’influenza del vescovado di Bamberga. La sua antica sede è ricordata dal Bamberger Amthof, citato nel 1427 come torre di Veldkirchen e oggi centro culturale con museo. La chiesa Maria im Dorn conserva un nucleo romanico e il nome richiama una leggenda mariana locale. Nel 1759 Feldkirchen passò a Maria Teresa e nel 1930 ottenne il titolo di città. La piazza storica e la vita culturale si inseriscono nel paesaggio di laghi e monti della Carinzia centrale."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Karinthië",
    "title": "Feldkirchen in Kärnten – historische stad in het hart van Karinthië | Europe Explorer",
    "description": "Ontdek Feldkirchen in Karinthië: de Bamberger Amthof, de kerk Maria im Dorn, het historische plein en de meren bij de Nockberge.",
    "kicker": "Een historische stad tussen het Tiebel-dal en de Nockberge",
    "lead": "Feldkirchen verbindt het middeleeuwse erfgoed van het bisdom Bamberg met het levendige dagelijks leven van een Karintische districtsstad aan de Tiebel.",
    "support": "Ontdek het historische plein, de Bamberger Amthof en de kerk Maria im Dorn op de Europe Explorer-kaart.",
    "cta": "Ontdek Feldkirchen op de kaart",
    "storyTitle": "Van Romeinse route tot bestuurlijk centrum van Bamberg",
    "factLabel": "Wist je dat?",
    "fact": "De Bamberger Amthof werd in 1427 voor het eerst vermeld als toren van Veldkirchen.",
    "imageAlt": "Het centrale plein van Feldkirchen met de Mariensäule en het historische stadhuis.",
    "back": "Terug naar Karinthië",
    "story": "Feldkirchen ligt in het hart van Karinthië, aan de noordrand van het Klagenfurter Bekken, waar het dal van de Tiebel overgaat in de Nockberge. De Romeinen gebruikten de streek al; een oorkonde van keizer Arnulf uit 888 behoort tot de vroegste schriftelijke vermeldingen van de naam Feldkirchen. In de middeleeuwen kwam de markt onder invloed van het bisdom Bamberg. Daaraan herinnert de Bamberger Amthof, in 1427 voor het eerst genoemd als toren van Veldkirchen en nu een cultureel centrum met museum. De kerk Maria im Dorn bewaart een romaanse kern en haar naam verwijst naar een plaatselijke Mariaverering. In 1759 kwam Feldkirchen onder Maria Theresia; in 1930 kreeg het stadsrechten. Het historische plein en het culturele leven liggen in een landschap van meren en bergen, midden in Karinthië."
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
    '<span aria-hidden="true">›</span><span aria-current="page">Feldkirchen in Kärnten</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Feldkirchen in Kärnten',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 46.724159, longitude: 14.091914 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Feldkirchen in Kärnten', item: canonical }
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
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Feldkirchen in Kärnten</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="640" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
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
