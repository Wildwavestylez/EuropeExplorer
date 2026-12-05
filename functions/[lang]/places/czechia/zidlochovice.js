import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/zidlochovice'
const CENTER = { lat: '49.03725', lon: '16.61793', zoom: '16' }
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/Z%C3%A1mek_%C5%BDidlochovice.jpg/1280px-Z%C3%A1mek_%C5%BDidlochovice.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Z%C3%A1mek_%C5%BDidlochovice.jpg',
  author: 'Martin Hajda',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia',
  fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const REGION = {
  cs: 'Jižní Morava', de: 'Südmähren', en: 'South Moravia',
  es: 'Moravia del Sur', fr: 'Moravie du Sud',
  it: 'Moravia meridionale', nl: 'Zuid-Moravië'
}

const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Židlochovice – zámek, zámecký park a barokní dědictví | Europe Explorer',
    description: 'Objevte Židlochovice: lovecký zámek, 22hektarový park, barokní kostel od J. L. von Hildebrandta a příběh spojený s T. G. Masarykem.',
    kicker: 'Zámecké město na soutoku historie a moravské krajiny',
    lead: 'Židlochovice spojují starou vodní tvrz, výrazný lovecký zámek a rozlehlý park. Město na jižní Moravě si uchovalo také barokní kostel navržený Johannem Lukasem von Hildebrandtem a příběh prezidentských návštěv T. G. Masaryka.',
    support: 'Prozkoumejte Židlochovice, jejich památky i okolní krajinu na mapě Europe Exploreru.',
    cta: 'Prozkoumat na mapě',
    storyTitle: 'Od vodní tvrze k prezidentskému sídlu',
    story: 'Židlochovice se v písemných pramenech objevují už roku 1237, kdy je listina krále Václava I. připomíná prostřednictvím svědka označeného jako Ryem de Selowitz. Na místě dnešního zámku stávala vodní tvrz, později přestavovaná rody Žerotínů a Valdštejnů. Výraznou proměnu přineslo panství hraběte Sinzendorfa: v letech 1724–1730 vznikl podle plánů Johanna Lukase von Hildebrandta barokní kostel Povýšení svatého Kříže. Zámecký park založený na počátku 18. století se postupně proměnil v anglickou krajinářskou zahradu a dnes zabírá 22 hektarů. Po roce 1918 přešel zámek do majetku státu a ve 20. a 30. letech zde několikrát pobýval prezident T. G. Masaryk. Město propojuje středověkou obchodní minulost, barokní architekturu i krajinu, která zve k objevování.',
    factLabel: 'Věděli jste?',
    fact: 'Zámecký park má rozlohu 22 hektarů a je přístupný veřejnosti po celý rok.',
    imageAlt: 'Zámek Židlochovice, někdejší šlechtické a lovecké sídlo',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_DE',
    title: 'Židlochovice – Jagdschloss, Schlosspark und Barock | Europe Explorer',
    description: 'Entdecken Sie Židlochovice mit Jagdschloss, 22 Hektar großem Park, Barockkirche und der Geschichte der Besuche von T. G. Masaryk.',
    kicker: 'Eine Schlossstadt zwischen Geschichte und südmährischer Landschaft',
    lead: 'Židlochovice vereint eine alte Wasserburg, ein markantes Jagdschloss und einen weitläufigen Park. Die südmährische Stadt bewahrt außerdem eine Barockkirche nach Plänen von Johann Lucas von Hildebrandt und Erinnerungen an die Besuche von T. G. Masaryk.',
    support: 'Entdecken Sie Židlochovice, seine Sehenswürdigkeiten und die umliegende Landschaft auf der Europe-Explorer-Karte.',
    cta: 'Auf der Karte entdecken',
    storyTitle: 'Von der Wasserburg zum Präsidentensitz',
    story: 'Židlochovice werden 1237 in einer Urkunde König Wenzels I. erwähnt; darin erscheint ein Zeuge namens Ryem de Selowitz. An der Stelle des heutigen Schlosses stand einst eine Wasserburg, die später von den Familien Žerotín und Waldstein umgebaut wurde. Unter Graf Sinzendorf erhielt das Anwesen ein neues Gesicht. Zwischen 1724 und 1730 entstand nach Plänen des Wiener Barockarchitekten Johann Lucas von Hildebrandt die Kirche zur Erhöhung des Heiligen Kreuzes. Der zu Beginn des 18. Jahrhunderts angelegte Schlosspark wurde später in einen englischen Landschaftsgarten verwandelt und umfasst heute 22 Hektar. Nach 1918 ging das Schloss in Staatsbesitz über. Präsident T. G. Masaryk hielt sich hier in den 1920er- und 1930er-Jahren mehrfach auf. So verbinden Židlochovice mittelalterliche Geschichte, barocke Baukunst und eine grüne Parklandschaft.',
    factLabel: 'Schon gewusst?',
    fact: 'Der Schlosspark umfasst 22 Hektar und ist das ganze Jahr über öffentlich zugänglich.',
    imageAlt: 'Schloss Židlochovice, ein ehemaliger Adelssitz und Jagdschloss',
    back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_US',
    title: 'Židlochovice – chateau, landscaped park and Baroque heritage | Europe Explorer',
    description: 'Explore Židlochovice, its historic hunting chateau, 22-hectare park, Baroque church and links with President T. G. Masaryk.',
    kicker: 'A chateau town where history meets the South Moravian landscape',
    lead: 'Židlochovice brings together an old water fortress, a distinctive hunting chateau and an expansive park. This South Moravian town also preserves a Baroque church designed by Johann Lucas von Hildebrandt and memories of visits by President T. G. Masaryk.',
    support: 'Explore Židlochovice, its landmarks and the surrounding countryside on the Europe Explorer map.',
    cta: 'Explore on the map',
    storyTitle: 'From a water fortress to a presidential retreat',
    story: 'Židlochovice appears in written records in 1237, when a charter of King Wenceslas I names a witness as Ryem de Selowitz. A water fortress once stood on the site of today’s chateau, later reshaped by the noble families of Žerotín and Waldstein. A major transformation came under Count Sinzendorf. Between 1724 and 1730, the Church of the Exaltation of the Holy Cross was built to plans by the Viennese Baroque architect Johann Lucas von Hildebrandt. The chateau park, laid out in the early eighteenth century, became an English landscape garden and now covers 22 hectares. After 1918, the chateau passed into state ownership. President Tomáš Garrigue Masaryk stayed here several times in the 1920s and 1930s. The town brings together medieval history, Baroque architecture and a leafy landscape worth exploring.',
    factLabel: 'Did you know?',
    fact: 'The chateau park covers 22 hectares and is open to the public throughout the year.',
    imageAlt: 'Židlochovice Chateau, a former aristocratic residence and hunting lodge',
    back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_ES',
    title: 'Židlochovice – castillo, parque histórico y legado barroco | Europe Explorer',
    description: 'Descubre Židlochovice, su castillo de caza, un parque de 22 hectáreas, la iglesia barroca y su vínculo con T. G. Masaryk.',
    kicker: 'Una ciudad de castillo entre la historia y el paisaje moravo',
    lead: 'Židlochovice reúne una antigua fortaleza de agua, un destacado castillo de caza y un amplio parque. Esta localidad de Moravia del Sur conserva también una iglesia barroca diseñada por Johann Lucas von Hildebrandt y recuerdos de las visitas de T. G. Masaryk.',
    support: 'Explora Židlochovice, sus monumentos y el paisaje de los alrededores en el mapa de Europe Explorer.',
    cta: 'Explorar en el mapa',
    storyTitle: 'De fortaleza de agua a residencia presidencial',
    story: 'Židlochovice aparece en documentos desde 1237: una carta del rey Wenceslao I menciona a un testigo llamado Ryem de Selowitz. En el lugar del actual castillo hubo una fortaleza rodeada de agua, transformada después por familias nobles como los Žerotín y los Waldstein. Una etapa decisiva llegó bajo el conde Sinzendorf. Entre 1724 y 1730 se construyó la iglesia de la Exaltación de la Santa Cruz según los planos del arquitecto barroco vienés Johann Lucas von Hildebrandt. El parque del castillo, creado a comienzos del siglo XVIII, se convirtió en un jardín paisajístico inglés y hoy ocupa 22 hectáreas. Tras 1918, el castillo pasó al Estado. El presidente Tomáš Garrigue Masaryk se alojó allí varias veces en los años veinte y treinta. La ciudad reúne historia medieval, arquitectura barroca y un paisaje verde.',
    factLabel: '¿Sabías que…?',
    fact: 'El parque del castillo ocupa 22 hectáreas y permanece abierto al público durante todo el año.',
    imageAlt: 'Castillo de Židlochovice, antigua residencia aristocrática y pabellón de caza',
    back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Židlochovice – château, parc paysager et patrimoine baroque | Europe Explorer',
    description: 'Découvrez Židlochovice : son château de chasse, son parc de 22 hectares, son église baroque et ses liens avec T. G. Masaryk.',
    kicker: 'Une ville de château entre histoire et paysage morave',
    lead: 'Židlochovice associe une ancienne forteresse sur l’eau, un remarquable château de chasse et un vaste parc. Cette ville de Moravie du Sud conserve aussi une église baroque conçue par Johann Lucas von Hildebrandt et le souvenir des séjours de T. G. Masaryk.',
    support: 'Explorez Židlochovice, ses monuments et les paysages environnants sur la carte Europe Explorer.',
    cta: 'Explorer sur la carte',
    storyTitle: 'De la forteresse sur l’eau à la résidence présidentielle',
    story: 'Židlochovice apparaît dans les sources dès 1237 : une charte du roi Venceslas Ier cite un témoin nommé Ryem de Selowitz. Une forteresse entourée d’eau se dressait autrefois à l’emplacement du château actuel, avant d’être transformée par les familles Žerotín et Waldstein. Le domaine connut un tournant sous le comte Sinzendorf. Entre 1724 et 1730, l’église de l’Exaltation de la Sainte-Croix fut construite d’après les plans de l’architecte baroque viennois Johann Lucas von Hildebrandt. Le parc du château, créé au début du XVIIIe siècle, fut aménagé en jardin paysager à l’anglaise ; il couvre aujourd’hui 22 hectares. Après 1918, le château passa à l’État. Le président Tomáš Garrigue Masaryk y séjourna plusieurs fois dans les années 1920 et 1930. La ville associe mémoire médiévale, architecture baroque et paysage verdoyant.',
    factLabel: 'Le saviez-vous ?',
    fact: 'Le parc du château couvre 22 hectares et reste accessible au public toute l’année.',
    imageAlt: 'Château de Židlochovice, ancienne résidence aristocratique et maison de chasse',
    back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_IT',
    title: 'Židlochovice – castello, parco storico e patrimonio barocco | Europe Explorer',
    description: 'Scopri Židlochovice: il castello di caccia, il parco di 22 ettari, la chiesa barocca e i soggiorni di T. G. Masaryk.',
    kicker: 'Una città del castello tra storia e paesaggio moravo',
    lead: 'Židlochovice unisce un’antica fortezza sull’acqua, un caratteristico castello di caccia e un vasto parco. La città della Moravia meridionale conserva anche una chiesa barocca progettata da Johann Lucas von Hildebrandt e il ricordo delle visite di T. G. Masaryk.',
    support: 'Esplora Židlochovice, i suoi monumenti e il paesaggio circostante sulla mappa Europe Explorer.',
    cta: 'Esplora sulla mappa',
    storyTitle: 'Da fortezza sull’acqua a residenza presidenziale',
    story: 'Židlochovice compare nelle fonti già nel 1237: un documento del re Venceslao I cita un testimone chiamato Ryem de Selowitz. Sul luogo dell’attuale castello sorgeva una fortezza circondata dall’acqua, poi trasformata dalle famiglie nobili degli Žerotín e dei Waldstein. Una svolta arrivò con il conte Sinzendorf. Tra il 1724 e il 1730 fu costruita la chiesa dell’Esaltazione della Santa Croce su progetto dell’architetto barocco viennese Johann Lucas von Hildebrandt. Il parco del castello, creato all’inizio del XVIII secolo, divenne un giardino paesaggistico all’inglese e oggi si estende per 22 ettari. Dopo il 1918 il castello passò allo Stato. Negli anni Venti e Trenta vi soggiornò più volte il presidente Tomáš Garrigue Masaryk. La città unisce storia medievale, architettura barocca e un paesaggio verde.',
    factLabel: 'Lo sapevi?',
    fact: 'Il parco del castello si estende per 22 ettari ed è accessibile al pubblico tutto l’anno.',
    imageAlt: 'Castello di Židlochovice, antica residenza nobiliare e tenuta di caccia',
    back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Židlochovice – kasteel, landschapspark en barok erfgoed | Europe Explorer',
    description: 'Ontdek Židlochovice met het historische jachtkasteel, een park van 22 hectare, een barokke kerk en de band met T. G. Masaryk.',
    kicker: 'Een kasteelstad waar geschiedenis en het Zuid-Moravische landschap samenkomen',
    lead: 'Židlochovice brengt een oude waterburcht, een markant jachtkasteel en een uitgestrekt park samen. De stad in Zuid-Moravië bewaart ook een barokke kerk, ontworpen door Johann Lucas von Hildebrandt, en herinneringen aan bezoeken van T. G. Masaryk.',
    support: 'Ontdek Židlochovice, de bezienswaardigheden en het omliggende landschap op de Europe Explorer-kaart.',
    cta: 'Ontdek op de kaart',
    storyTitle: 'Van waterburcht tot presidentieel verblijf',
    story: 'Židlochovice wordt al in 1237 in geschreven bronnen genoemd. In een oorkonde van koning Wenceslaus I staat een getuige vermeld als Ryem de Selowitz. Op de plek van het huidige kasteel stond ooit een waterburcht, later verbouwd door adellijke families zoals de Žerotíns en Waldsteins. Onder graaf Sinzendorf kreeg het domein een nieuw aanzien. Tussen 1724 en 1730 werd de kerk van de Verheffing van het Heilig Kruis gebouwd naar plannen van de Weense barokarchitect Johann Lucas von Hildebrandt. Het kasteelpark, aangelegd aan het begin van de achttiende eeuw, werd een Engelse landschapstuin en beslaat nu 22 hectare. Na 1918 kwam het kasteel in staatseigendom. President Tomáš Garrigue Masaryk verbleef er meerdere keren in de jaren twintig en dertig. Zo komen middeleeuwse geschiedenis, barokarchitectuur en een groen landschap samen.',
    factLabel: 'Wist je dat?',
    fact: 'Het kasteelpark is 22 hectare groot en het hele jaar door toegankelijk voor bezoekers.',
    imageAlt: 'Kasteel Židlochovice, een voormalige adellijke residentie en jachtverblijf',
    back: 'Terug naar Europe Explorer'
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]))
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const regionUrl = SITE + '/' + lang + '/places/czechia/south-moravia'
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
    { '@type': 'ListItem', position: 2, name: REGION[lang], item: regionUrl },
    { '@type': 'ListItem', position: 3, name: 'Židlochovice', item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Židlochovice', alternateName: ['Auspitz'], description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 49.03725, longitude: 16.61793 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const discovery = await destinationDiscoveryHtml(lang, 'cz-zidlochovice')
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}/places/czechia/south-moravia">${escapeHtml(REGION[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">Židlochovice</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Židlochovice</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="853" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
