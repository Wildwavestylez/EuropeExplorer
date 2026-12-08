import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/vimperk'
const NAME = 'Vimperk'
const CENTER = { lat: '49.05232', lon: '13.77316', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Vimperk%2C_z%C3%A1mek_z_Pivovarsk%C3%BDch_teras.jpg/1280px-Vimperk%2C_z%C3%A1mek_z_Pivovarsk%C3%BDch_teras.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Vimperk,_z%C3%A1mek_z_Pivovarsk%C3%BDch_teras.jpg',
  author: 'Palickap',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const REGION = {
  cs: 'Jižní Čechy', de: 'Südböhmen', en: 'South Bohemia',
  es: 'Bohemia del Sur', fr: 'Bohême du Sud',
  it: 'Boemia meridionale', nl: 'Zuid-Bohemen'
}
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const region = regionRegistry.regions.find(item => item.id === 'cz-south-bohemia')

const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Vimperk – strážní hrad nad Zlatou stezkou a brána Šumavy | Europe Explorer',
    description: 'Poznejte Vimperk: renesanční zámek nad městem, středověké hradby, Zlatou stezku a příběh šumavského knihtisku i sklářství.',
    kicker: 'Město pod hradem, kde se potkávala Šumava se Zlatou stezkou',
    lead: 'Vimperk vyrostl pod hradem, který střežil jednu z větví Zlaté stezky. Renesanční zámek, dochované hradby a staré měšťanské domy připomínají dobu, kdy město žilo obchodem mezi Čechami a Pasovem.',
    support: 'Na mapě Europe Exploreru můžete prozkoumat zámek, historické centrum i místa v podhůří Šumavy.',
    cta: 'Prozkoumat Vimperk na mapě',
    storyTitle: 'Strážce Zlaté stezky v podhůří Šumavy',
    story: 'Vimperk vyrostl na svahu nad Volyňkou v místě, kde se z Pasova do Čech stáčela jedna z větví Zlaté stezky. Hrad, založený před rokem 1263, střežil obchodní cestu i vstup do šumavského pohraničí. Soumaři tudy přiváželi především sůl a obchod přinášel obživu městu i okolním osadám. Roku 1479 byla tržní osada povýšena na město a získala kamenné opevnění. V 16. století si Vimperk oblíbili Rožmberkové; Vilém z Rožmberka proměnil starý hrad v pohodlnější renesanční sídlo. Pozdější přestavby, požár roku 1857 i dlouhé období zanedbání zanechaly v areálu další vrstvy. Zámek byl roku 2010 prohlášen národní kulturní památkou a od roku 2015 jej obnovuje Národní památkový ústav. Příběh města doplňují tiskárenská a sklářská tradice i dochované hradby.',
    factLabel: 'Věděli jste?',
    fact: 'Vimperská větev Zlaté stezky přiváděla od přelomu 13. a 14. století soumarské karavany z Pasova. Obchod se solí patřil k hlavním zdrojům prosperity města.',
    imageAlt: 'Renesanční zámek Vimperk při pohledu z Pivovarských teras',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_DE',
    title: 'Winterberg – Schloss über dem Goldenen Steig und Tor zum Böhmerwald | Europe Explorer',
    description: 'Entdecken Sie Vimperk mit seinem Renaissanceschloss, mittelalterlichen Mauern und der Geschichte des Goldenen Steigs, des Buchdrucks und der Glasherstellung.',
    kicker: 'Eine Stadt unter der Burg am historischen Goldenen Steig',
    lead: 'Vimperk entstand unter einer Burg, die einen Zweig des Goldenen Steigs bewachte. Das Renaissanceschloss, erhaltene Mauern und alte Bürgerhäuser erinnern an die Handelszeit zwischen Böhmen und Passau.',
    support: 'Entdecken Sie auf der Europe-Explorer-Karte das Schloss, die Altstadt und Orte am Rand des Böhmerwalds.',
    cta: 'Vimperk auf der Karte entdecken',
    storyTitle: 'Wächter des Goldenen Steigs am Böhmerwaldrand',
    story: 'Vimperk entstand am Hang über der Volyňka, nahe dem Goldenen Steig von Passau nach Böhmen. Die vor 1263 gegründete Burg bewachte den Handelsweg und den Böhmerwald. Säumer brachten vor allem Salz; der Handel prägte die Stadt. 1479 wurde der Marktort zur Stadt erhoben und befestigt. Im 16. Jahrhundert schätzten die Rosenberger Vimperk besonders; Wilhelm von Rosenberg ließ die alte Burg zu einem Renaissanceschloss umbauen. Spätere Umbauten, ein Brand 1857 und lange Phasen mangelnder Pflege prägten das Schloss. 2010 wurde es zum Nationalen Kulturdenkmal erklärt; seit 2015 restauriert es das Nationale Denkmalinstitut. Zur Stadtgeschichte gehören auch Buchdruck, Glasherstellung und erhaltene Teile der Stadtmauer.',
    factLabel: 'Schon gewusst?',
    fact: 'Der Goldene Steig brachte seit dem späten 13. Jahrhundert Säumer aus Passau nach Vimperk. Salzhandel war eine wichtige Einnahmequelle der Stadt.',
    imageAlt: 'Schloss Vimperk von den Brauereiterrassen aus gesehen',
    back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_US',
    title: 'Vimperk – castle guarding the Golden Path and gateway to Šumava | Europe Explorer',
    description: 'Discover Vimperk: its Renaissance castle, medieval town walls, the Golden Path and the Šumava traditions of printing and glassmaking.',
    kicker: 'A town beneath a castle on the historic Golden Path',
    lead: 'Vimperk grew beneath a castle that guarded a branch of the Golden Path. Its Renaissance residence, surviving town walls and old burgher houses recall the age of trade between Bohemia and Passau.',
    support: 'Explore the castle, historic centre and the foothills of the Šumava on the Europe Explorer map.',
    cta: 'Explore Vimperk on the map',
    storyTitle: 'Guardian of the Golden Path at the edge of Šumava',
    story: 'Vimperk grew on a slope above the Volyňka, on the Golden Path between Passau and Bohemia. Founded before 1263, its castle guarded the trading route and the Šumava borderlands. Mule trains carried mainly salt, and trade sustained the town. In 1479 the market settlement was granted town status and stone walls. The Rosenbergs were important owners in the sixteenth century; William of Rosenberg transformed the old castle into a Renaissance residence. Later alterations, a fire in 1857 and long periods of neglect shaped the complex. The castle became a National Cultural Monument in 2010, and the National Heritage Institute began its restoration in 2015. Vimperk’s story also includes printing, glassmaking and surviving sections of its town walls.',
    factLabel: 'Did you know?',
    fact: 'The Vimperk branch of the Golden Path brought pack trains from Passau from the turn of the fourteenth century. Salt trade helped sustain the town.',
    imageAlt: 'Vimperk Castle viewed from the Brewery Terraces',
    back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_ES',
    title: 'Vimperk – castillo guardián del Camino Dorado y puerta de Šumava | Europe Explorer',
    description: 'Descubre Vimperk: su castillo renacentista, las murallas medievales, el Camino Dorado y la tradición local de imprenta y vidrio.',
    kicker: 'Una ciudad bajo el castillo, junto al histórico Camino Dorado',
    lead: 'Vimperk creció al pie de un castillo que protegía una rama del Camino Dorado. El palacio renacentista, las murallas conservadas y las antiguas casas burguesas recuerdan el comercio entre Bohemia y Passau.',
    support: 'Explora el castillo, el centro histórico y las estribaciones de Šumava en el mapa de Europe Explorer.',
    cta: 'Explorar Vimperk en el mapa',
    storyTitle: 'Guardián del Camino Dorado en el umbral de Šumava',
    story: 'Vimperk creció en una ladera sobre el río Volyňka, junto al Camino Dorado entre Passau y Bohemia. Fundado antes de 1263, su castillo protegía la ruta comercial y Šumava. Las caravanas transportaban sobre todo sal, que daba vida a la ciudad. En 1479 el asentamiento obtuvo el rango de ciudad y recibió murallas. En el siglo XVI los Rožmberk fueron importantes propietarios; Vilém de Rožmberk transformó el antiguo castillo en una residencia renacentista. Las reformas posteriores, un incendio en 1857 y largos periodos de abandono marcaron el conjunto. El castillo fue declarado monumento cultural nacional en 2010 y el Instituto Nacional del Patrimonio inició su restauración en 2015. La historia local también está ligada a la imprenta, el vidrio y los restos de las murallas.',
    factLabel: '¿Sabías que…?',
    fact: 'La rama de Vimperk del Camino Dorado recibió caravanas de Passau desde finales del siglo XIII. El comercio de sal fue una fuente importante de riqueza.',
    imageAlt: 'El castillo de Vimperk visto desde las terrazas de la antigua cervecería',
    back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Vimperk – château gardien du Chemin d’Or et porte de la Šumava | Europe Explorer',
    description: 'Découvrez Vimperk : son château Renaissance, ses remparts médiévaux, le Chemin d’Or et les traditions locales de l’imprimerie et du verre.',
    kicker: 'Une ville sous le château, sur l’ancien Chemin d’Or',
    lead: 'Vimperk s’est développé au pied d’un château qui protégeait une branche du Chemin d’Or. Le château Renaissance, les remparts conservés et les maisons anciennes rappellent le commerce entre la Bohême et Passau.',
    support: 'Explorez le château, le centre historique et les contreforts de la Šumava sur la carte Europe Explorer.',
    cta: 'Explorer Vimperk sur la carte',
    storyTitle: 'Gardien du Chemin d’Or aux portes de la Šumava',
    story: 'Vimperk s’est développé sur un versant dominant la Volyňka, sur le Chemin d’Or entre Passau et la Bohême. Fondé avant 1263, son château protégeait cette route commerciale et la Šumava. Les caravanes transportaient surtout du sel, un commerce vital. En 1479, le bourg obtint le statut de ville et fut fortifié. Au XVIe siècle, les Rosenberg devinrent propriétaires ; Guillaume de Rosenberg transforma l’ancien château en résidence Renaissance. Des remaniements, un incendie en 1857 et de longues périodes de négligence ont marqué l’ensemble. Le château fut classé monument culturel national en 2010, puis l’Institut national du patrimoine en entreprit la restauration en 2015. L’histoire locale est aussi marquée par l’imprimerie, la verrerie et les vestiges des remparts.',
    factLabel: 'Le saviez-vous ?',
    fact: 'La branche de Vimperk du Chemin d’Or accueillait des caravanes venues de Passau dès la fin du XIIIe siècle. Le commerce du sel fit la prospérité de la ville.',
    imageAlt: 'Le château de Vimperk vu depuis les terrasses de la brasserie',
    back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_IT',
    title: 'Vimperk – castello sul Sentiero d’Oro e porta della Šumava | Europe Explorer',
    description: 'Scopri Vimperk: il castello rinascimentale, le mura medievali, il Sentiero d’Oro e la tradizione locale della stampa e del vetro.',
    kicker: 'Una città ai piedi del castello lungo il Sentiero d’Oro',
    lead: 'Vimperk nacque sotto un castello che proteggeva una diramazione del Sentiero d’Oro. La residenza rinascimentale, le mura conservate e le antiche case borghesi ricordano i commerci tra Boemia e Passau.',
    support: 'Esplora il castello, il centro storico e i contrafforti della Šumava sulla mappa di Europe Explorer.',
    cta: 'Esplora Vimperk sulla mappa',
    storyTitle: 'Custode del Sentiero d’Oro ai margini della Šumava',
    story: 'Vimperk si sviluppò sul pendio sopra il fiume Volyňka, sul Sentiero d’Oro tra Passau e la Boemia. Fondato prima del 1263, il castello proteggeva la via commerciale e la Šumava. Le carovane trasportavano soprattutto sale, commercio vitale. Nel 1479 il borgo ottenne lo status di città e fortificazioni. Nel XVI secolo i Rosenberg ne furono proprietari; Vilém di Rosenberg trasformò l’antico castello in una residenza rinascimentale. Modifiche successive, un incendio nel 1857 e lunghi periodi di abbandono hanno segnato il complesso. Il castello fu dichiarato monumento culturale nazionale nel 2010 e l’Istituto nazionale per i beni culturali ne avviò il restauro nel 2015. La storia locale comprende anche stampa, vetro e tratti delle antiche mura.',
    factLabel: 'Lo sapevi?',
    fact: 'La diramazione di Vimperk del Sentiero d’Oro accoglieva carovane da Passau dalla fine del XIII secolo. Il commercio del sale sostenne la città.',
    imageAlt: 'Il castello di Vimperk visto dalle terrazze dell’antico birrificio',
    back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Vimperk – kasteel aan het Gouden Pad en poort naar Šumava | Europe Explorer',
    description: 'Ontdek Vimperk: het renaissancekasteel, middeleeuwse stadsmuren, het Gouden Pad en de plaatselijke tradities van drukwerk en glas.',
    kicker: 'Een stad onder het kasteel aan het historische Gouden Pad',
    lead: 'Vimperk groeide onder een kasteel dat een tak van het Gouden Pad bewaakte. Het renaissancekasteel, bewaarde stadsmuren en oude burgerhuizen herinneren aan de handel tussen Bohemen en Passau.',
    support: 'Verken het kasteel, het historische centrum en de uitlopers van Šumava op de Europe Explorer-kaart.',
    cta: 'Ontdek Vimperk op de kaart',
    storyTitle: 'Bewaker van het Gouden Pad aan de rand van Šumava',
    story: 'Vimperk groeide op de helling boven de Volyňka, aan het Gouden Pad tussen Passau en Bohemen. Het kasteel, gesticht vóór 1263, bewaakte de handelsroute en Šumava. Karavanen vervoerden vooral zout; de handel voedde de stad. In 1479 kreeg de marktplaats stadsrechten en stenen muren. In de zestiende eeuw waren de Rožmberks belangrijke eigenaars; Vilém van Rožmberk liet het oude kasteel verbouwen tot een renaissanceverblijf. Latere verbouwingen, een brand in 1857 en lange perioden van achterstallig onderhoud vormden het complex. In 2010 werd het kasteel nationaal cultureel monument; sinds 2015 werkt het Nationaal Erfgoedinstituut aan de restauratie. Ook de drukkerijtraditie, glasproductie en delen van de stadsmuren horen bij het verhaal.',
    factLabel: 'Wist je dat?',
    fact: 'De Vimperkse tak van het Gouden Pad ontving vanaf het einde van de dertiende eeuw karavanen uit Passau. De zouthandel was belangrijk voor de stad.',
    imageAlt: 'Kasteel Vimperk gezien vanaf de terrassen van de voormalige brouwerij',
    back: 'Terug naar Europe Explorer'
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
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
  const regionUrl = region?.route ? SITE + '/' + lang + region.route : SITE + '/' + lang + '/places/czechia'
  const regionName = region?.localized_names?.[lang] || REGION[lang]
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
    { '@type': 'ListItem', position: 2, name: regionName, item: regionUrl },
    { '@type': 'ListItem', position: 3, name: NAME, item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Winterberg'], description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: 49.05232, longitude: 13.77316 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const discoveryHtml = await destinationDiscoveryHtml(lang, 'cz-vimperk')
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:secure_url" content="${PHOTO.src}"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="960">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER / DISCOVER</span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}${region?.route || '/places/czechia/south-bohemia'}">${escapeHtml(regionName)}</a><span aria-hidden="true">›</span><span aria-current="page">${NAME}</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${NAME}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="960" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discoveryHtml}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
