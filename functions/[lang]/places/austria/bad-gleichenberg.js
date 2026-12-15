import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/bad-gleichenberg'
const DESTINATION_ID = 'at-bad-gleichenberg'
const CENTER = { lat: '46.87290', lon: '15.90916', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/steiermark'
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/2/22/Kurpark_Bad_Gleichenberg.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Kurpark_Bad_Gleichenberg.JPG',
  author: 'Zeitblick',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 6000,
  height: 4000
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  cs: {
    locale: 'cs_AT', country: 'Rakousko', region: 'Štýrsko',
    title: 'Bad Gleichenberg – historické lázně a zelený Kurpark | Europe Explorer',
    description: 'Poznejte Bad Gleichenberg v jihovýchodním Štýrsku: lázeňskou historii od roku 1834, historické vily a rozlehlý Kurpark.',
    kicker: 'Biedermeierovské lázně v krajině sopečných kopců',
    lead: 'Bad Gleichenberg vyrostl kolem minerálních pramenů v jednom z nejpůvabnějších koutů jihovýchodního Štýrska. Jeho lázeňskou minulost dodnes vyprávějí vily, promenády a zelené srdce města – historický Kurpark.',
    support: 'Prozkoumejte lázeňský park, historické centrum i okolní krajinu na mapě Europe Exploreru.',
    cta: 'Prozkoumat Bad Gleichenberg na mapě',
    storyTitle: 'Lázeňská tradice, která začala roku 1834',
    factLabel: 'Věděli jste?',
    fact: 'Bad Gleichenberg je nejstarším štýrským lázeňským místem; jeho plánovaný lázeňský rozvoj začal roku 1834.',
    imageAlt: 'Zeleň a historická parková scenérie Kurparku v Bad Gleichenbergu.',
    back: 'Zpět do Štýrska',
    story: 'Bad Gleichenberg leží v kopcovité krajině jihovýchodního Štýrska, kde se lázeňská tradice pojí s vulkanickým původem území. Jméno Gleichenberch se v pramenech objevuje už roku 1185. Dnešní podobu však městečko získalo až v 19. století: roku 1834 štýrský místodržitel hrabě Mathias Constantin von Wickenburg zpřístupnil minerální prameny a založil lázeňský areál. Bad Gleichenberg brzy přitahoval aristokratické hosty z habsburské monarchie i dalších částí Evropy. Jejich svět připomínají vily, historické lázeňské stavby a promenády kolem pramenů. Zeleným srdcem obce je Kurpark, jehož rozmanitá vegetace těží z mírného klimatu. Historický okruh propojuje někdejší lázeňské adresy s Curmuseem, založeným roku 2012. Přívlastek „Bad“ získalo Gleichenberg roku 1926.'
  },
  de: {
    locale: 'de_AT', country: 'Österreich', region: 'Steiermark',
    title: 'Bad Gleichenberg – traditionsreicher Kurort mit historischem Kurpark | Europe Explorer',
    description: 'Entdecken Sie Bad Gleichenberg in der Südoststeiermark: Kurgeschichte seit 1834, historische Villen und den grünen Kurpark.',
    kicker: 'Biedermeier-Kurort in sanfter Vulkanlandschaft',
    lead: 'Bad Gleichenberg entstand rund um seine Mineralquellen in einer besonders reizvollen Ecke der Südoststeiermark. Villen, Promenaden und der historische Kurpark erzählen bis heute von der großen Zeit des steirischen Kurwesens.',
    support: 'Entdecken Sie Kurpark, historischen Ortskern und die Hügellandschaft auf der Europe-Explorer-Karte.',
    cta: 'Bad Gleichenberg auf der Karte entdecken',
    storyTitle: 'Eine Kurtradition seit 1834',
    factLabel: 'Wussten Sie schon?',
    fact: 'Bad Gleichenberg gilt als ältester Kurort der Steiermark; seine planmäßige Entwicklung begann 1834.',
    imageAlt: 'Grüne Parklandschaft und historische Szenerie im Kurpark von Bad Gleichenberg.',
    back: 'Zurück zur Steiermark',
    story: 'Bad Gleichenberg liegt in den Hügeln der Südoststeiermark, wo die Kurtradition mit einer Landschaft vulkanischen Ursprungs verbunden ist. Der Name Gleichenberch ist bereits 1185 belegt. Sein heutiges Gesicht erhielt der Ort im 19. Jahrhundert: 1834 ließ der steirische Statthalter Graf Mathias Constantin von Wickenburg die Mineralquellen erschließen und gründete eine Kuranlage. Bald zog Bad Gleichenberg adelige Gäste aus der Habsburgermonarchie an. Villen, historische Kurbauten und Spazierwege rund um die Quellen erinnern an diese Epoche. Das grüne Herz des Ortes ist der Kurpark mit seiner vielfältigen, vom milden Klima begünstigten Vegetation. Ein historischer Rundweg verbindet frühere Kuradressen mit dem 2012 gegründeten Curmuseum. Den Namenszusatz „Bad“ erhielt Gleichenberg 1926.'
  },
  en: {
    locale: 'en_AT', country: 'Austria', region: 'Styria',
    title: 'Bad Gleichenberg – a historic spa town in Styria | Europe Explorer',
    description: 'Explore Bad Gleichenberg in southeastern Styria, known for its spa heritage since 1834, historic villas and leafy Kurpark.',
    kicker: 'A Biedermeier spa town among volcanic hills',
    lead: 'Bad Gleichenberg grew around mineral springs in one of the most distinctive corners of southeastern Styria. Historic villas, promenades and the leafy Kurpark still evoke the town’s celebrated spa heritage.',
    support: 'Explore the spa gardens, historic centre and surrounding hills on the Europe Explorer map.',
    cta: 'Explore Bad Gleichenberg on the map',
    storyTitle: 'A spa tradition founded in 1834',
    factLabel: 'Did you know?',
    fact: 'Bad Gleichenberg is regarded as Styria’s oldest spa resort; its planned development began in 1834.',
    imageAlt: 'Green parkland and historic garden scenery in Bad Gleichenberg’s Kurpark.',
    back: 'Back to Styria',
    story: 'Bad Gleichenberg lies in the hills of southeastern Styria, where spa heritage meets a landscape shaped by volcanic activity. The name Gleichenberch appears in records as early as 1185. The town took on its present character in the nineteenth century: in 1834, Styria’s governor, Count Mathias Constantin von Wickenburg, opened the local mineral springs and founded a spa resort. It soon attracted aristocratic visitors from across the Habsburg Monarchy and beyond. Villas, historic spa buildings and promenades around the springs still evoke that era. The Kurpark is the town’s green heart, its varied vegetation thriving in the mild climate. A historical trail links former spa addresses with the Curmuseum, founded in 2012. The prefix “Bad” was added in 1926.'
  },
  es: {
    locale: 'es_AT', country: 'Austria', region: 'Estiria',
    title: 'Bad Gleichenberg – balneario histórico de Estiria | Europe Explorer',
    description: 'Descubra Bad Gleichenberg, en el sureste de Estiria: tradición termal desde 1834, villas históricas y el parque Kurpark.',
    kicker: 'Un balneario Biedermeier entre colinas volcánicas',
    lead: 'Bad Gleichenberg nació alrededor de sus manantiales minerales en un rincón singular del sureste de Estiria. Sus villas, paseos y el verde Kurpark conservan la memoria de su época dorada como balneario.',
    support: 'Explore el parque termal, el centro histórico y las colinas cercanas en el mapa de Europe Explorer.',
    cta: 'Explorar Bad Gleichenberg en el mapa',
    storyTitle: 'Una tradición termal nacida en 1834',
    factLabel: '¿Sabía que…?',
    fact: 'Bad Gleichenberg está considerado el balneario más antiguo de Estiria; su desarrollo planificado comenzó en 1834.',
    imageAlt: 'Vegetación y paisaje ajardinado histórico del Kurpark de Bad Gleichenberg.',
    back: 'Volver a Estiria',
    story: 'Bad Gleichenberg se encuentra en las colinas del sureste de Estiria, donde la tradición termal se une a un paisaje de origen volcánico. El nombre Gleichenberch aparece en documentos desde 1185. La localidad adquirió su carácter actual en el siglo XIX: en 1834, el gobernador de Estiria, el conde Mathias Constantin von Wickenburg, acondicionó los manantiales minerales y fundó un balneario. Pronto atrajo a visitantes aristocráticos de la monarquía de los Habsburgo. Las villas, los edificios históricos y los paseos junto a las fuentes evocan aquella época. El Kurpark es el corazón verde de la localidad, favorecido por el clima templado. Una ruta histórica conecta antiguas direcciones termales con el Curmuseum, fundado en 2012. El nombre recibió el añadido «Bad» en 1926.'
  },
  fr: {
    locale: 'fr_AT', country: 'Autriche', region: 'Styrie',
    title: 'Bad Gleichenberg – station thermale historique de Styrie | Europe Explorer',
    description: 'Découvrez Bad Gleichenberg, en Styrie du Sud-Est : tradition thermale depuis 1834, villas historiques et parc thermal.',
    kicker: 'Une station thermale Biedermeier dans les collines volcaniques',
    lead: 'Bad Gleichenberg s’est développé autour de sources minérales dans un paysage singulier du sud-est de la Styrie. Ses villas, ses promenades et son Kurpark verdoyant évoquent encore son passé de station thermale réputée.',
    support: 'Explorez le parc thermal, le centre historique et les collines alentour sur la carte Europe Explorer.',
    cta: 'Explorer Bad Gleichenberg sur la carte',
    storyTitle: 'Une histoire thermale commencée en 1834',
    factLabel: 'Le saviez-vous ?',
    fact: 'Bad Gleichenberg est considéré comme la plus ancienne station thermale de Styrie ; son aménagement débute en 1834.',
    imageAlt: 'Végétation et paysage de jardin historique dans le Kurpark de Bad Gleichenberg.',
    back: 'Retour en Styrie',
    story: 'Bad Gleichenberg se situe dans les collines du sud-est de la Styrie, où la tradition thermale rencontre un paysage d’origine volcanique. Le nom de Gleichenberch apparaît dans les documents dès 1185. La station prend sa forme actuelle au XIXe siècle : en 1834, le gouverneur de Styrie, le comte Mathias Constantin von Wickenburg, fait aménager les sources minérales et fonde un établissement thermal. Bad Gleichenberg attire bientôt une clientèle aristocratique de la monarchie des Habsbourg. Villas, bâtiments thermaux et promenades autour des sources évoquent encore cette époque. Le Kurpark est le cœur vert de la commune, favorisé par un climat doux. Un parcours historique relie les anciennes adresses de la station au Curmuseum, créé en 2012. Le préfixe « Bad » est ajouté au nom en 1926.'
  },
  it: {
    locale: 'it_AT', country: 'Austria', region: 'Stiria',
    title: 'Bad Gleichenberg – storica località termale in Stiria | Europe Explorer',
    description: 'Scoprite Bad Gleichenberg nella Stiria sud-orientale: terme dal 1834, ville storiche e il verde Kurpark.',
    kicker: 'Una località termale Biedermeier tra colline vulcaniche',
    lead: 'Bad Gleichenberg è cresciuta intorno alle sorgenti minerali in un angolo caratteristico della Stiria sud-orientale. Ville, passeggiate e il verde Kurpark raccontano ancora la sua stagione d’oro come località termale.',
    support: 'Esplorate il parco termale, il centro storico e le colline circostanti sulla mappa di Europe Explorer.',
    cta: 'Esplora Bad Gleichenberg sulla mappa',
    storyTitle: 'Una tradizione termale nata nel 1834',
    factLabel: 'Lo sapevate?',
    fact: 'Bad Gleichenberg è considerata la più antica località termale della Stiria; il suo sviluppo pianificato iniziò nel 1834.',
    imageAlt: 'Vegetazione e paesaggio storico del parco Kurpark di Bad Gleichenberg.',
    back: 'Torna in Stiria',
    story: 'Bad Gleichenberg sorge tra le colline della Stiria sud-orientale, dove la tradizione termale incontra un paesaggio di origine vulcanica. Il nome Gleichenberch compare nei documenti già nel 1185. La località assunse il volto attuale nel XIX secolo: nel 1834 il governatore della Stiria, il conte Mathias Constantin von Wickenburg, fece valorizzare le sorgenti minerali e fondò uno stabilimento termale. Presto arrivarono ospiti aristocratici dalla monarchia asburgica e da altre regioni d’Europa. Ville, edifici termali storici e passeggiate intorno alle fonti ricordano quell’epoca. Il Kurpark è il cuore verde del paese, favorito dal clima mite. Un percorso storico collega gli antichi indirizzi termali al Curmuseum, fondato nel 2012. Il prefisso «Bad» fu aggiunto al nome nel 1926.'
  },
  nl: {
    locale: 'nl_AT', country: 'Oostenrijk', region: 'Stiermarken',
    title: 'Bad Gleichenberg – historisch kuuroord in Stiermarken | Europe Explorer',
    description: 'Ontdek Bad Gleichenberg in Zuidoost-Stiermarken: kuurtraditie sinds 1834, historische villa’s en het groene Kurpark.',
    kicker: 'Een Biedermeier-kuuroord tussen vulkanische heuvels',
    lead: 'Bad Gleichenberg ontstond rond mineraalbronnen in een bijzonder deel van Zuidoost-Stiermarken. Villa’s, wandelpromenades en het groene Kurpark herinneren nog aan de bloeitijd van het historische kuuroord.',
    support: 'Verken het kuurpark, het historische centrum en de omliggende heuvels op de kaart van Europe Explorer.',
    cta: 'Ontdek Bad Gleichenberg op de kaart',
    storyTitle: 'Een kuurtraditie die in 1834 begon',
    factLabel: 'Wist je dat?',
    fact: 'Bad Gleichenberg geldt als het oudste kuuroord van Stiermarken; de planmatige ontwikkeling begon in 1834.',
    imageAlt: 'Groen parklandschap en historische tuinsfeer in het Kurpark van Bad Gleichenberg.',
    back: 'Terug naar Stiermarken',
    story: 'Bad Gleichenberg ligt in de heuvels van Zuidoost-Stiermarken, waar kuurtraditie samengaat met een landschap van vulkanische oorsprong. De naam Gleichenberch komt al in oorkonden uit 1185 voor. De plaats kreeg haar huidige karakter in de negentiende eeuw: in 1834 liet de gouverneur van Stiermarken, graaf Mathias Constantin von Wickenburg, de mineraalbronnen ontsluiten en stichtte hij een kuuroord. Al snel trok het adellijke gasten uit de Habsburgse monarchie. Villa’s, historische kuurgebouwen en wandelpaden rond de bronnen herinneren aan die tijd. Het Kurpark is het groene hart van de plaats; de gevarieerde beplanting profiteert van het milde klimaat. Een historische wandelroute verbindt voormalige kuuradressen met het in 2012 opgerichte Curmuseum. In 1926 kreeg de plaats de toevoeging ‘Bad’.'
  }
}

function mapUrl(lang) {
  return '/' + '?' + new URLSearchParams({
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
    '<span aria-hidden="true">›</span><span aria-current="page">Bad Gleichenberg</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Bad Gleichenberg',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 46.87290, longitude: 15.90916 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Bad Gleichenberg', item: canonical }
      ]
    }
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
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#f2a65a;margin:0 0 15px;font:11px 'DM Mono',monospace;letter-spacing:1.1px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Bad Gleichenberg</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="6000" height="4000" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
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
