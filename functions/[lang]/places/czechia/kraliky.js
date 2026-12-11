import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/kraliky'
const NAME = 'Králíky'
const CENTER = { lat: '50.083843', lon: '16.760541', zoom: '15' }
const DESTINATION = { lat: 50.083843, lon: 16.760541 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Hora_Matky_Bo%C5%BE%C3%AD_Kr%C3%A1l%C3%ADky_Czech_Republic_%282026-09-20%29_1.jpg/1280px-Hora_Matky_Bo%C5%BE%C3%AD_Kr%C3%A1l%C3%ADky_Czech_Republic_%282026-09-20%29_1.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Hora_Matky_Bo%C5%BE%C3%AD_Kr%C3%A1l%C3%ADky_Czech_Republic_(2026-09-20)_1.jpg',
  author: 'Olgierd Rudak',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const REGION = {
  cs: 'Východní Čechy', de: 'Ostböhmen', en: 'East Bohemia',
  es: 'Bohemia Oriental', fr: 'Bohême orientale',
  it: 'Boemia orientale', nl: 'Oost-Bohemen'
}
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Králíky – město pod Horou Matky Boží a branou do Králicka | Europe Explorer',
    description: 'Poznejte Králíky: historické náměstí, barokní poutní areál Hora Matky Boží, řezbářskou tradici i příběh pohraničního města.',
    kicker: 'Pohraniční město pod barokní poutní horou',
    lead: 'Králíkům vévodí Hora Matky Boží, ale jejich příběh začíná v historickém centru s pravidelným půdorysem, řemeslnou tradicí a starými cestami do Kladska.',
    support: 'Na mapě Europe Exploreru prozkoumáte historické Králíky, poutní cestu na Horu Matky Boží i místa v krajině pod Králickým Sněžníkem.',
    cta: 'Prozkoumat Králíky na mapě',
    back: 'Zpět na Europe Explorer',
    storyTitle: 'Město, které spojuje náměstí s poutní horou',
    factLabel: 'Věděli jste?',
    fact: 'Lipová alej z Králík na Horu Matky Boží byla vysazena roku 1705. O rok později ji doplnilo osm barokních kaplí.',
    imageAlt: 'Monumentální schodiště a vstupní portál barokního poutního areálu Hora Matky Boží nad Králíky'
  },
  de: {
    locale: 'de_DE',
    title: 'Grulich (Králíky) – Wallfahrtsberg und Geschichte des Adlergebirges | Europe Explorer',
    description: 'Entdecken Sie Grulich mit seiner historischen Altstadt, dem Barockwallfahrtsort Muttergottesberg und der traditionsreichen Holzschnitzkunst.',
    kicker: 'Eine Grenzstadt unter einem barocken Wallfahrtsberg',
    lead: 'Über Grulich erhebt sich der Muttergottesberg. Doch die Geschichte der Stadt beginnt in einem planmäßig angelegten Zentrum, geprägt von Handwerk und alten Wegen nach Glatz.',
    support: 'Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, den Wallfahrtsweg zum Muttergottesberg und die Landschaft am Glatzer Schneegebirge.',
    cta: 'Grulich auf der Karte entdecken',
    back: 'Zurück zu Europe Explorer',
    storyTitle: 'Eine Stadt zwischen Marktplatz und Wallfahrtsberg',
    factLabel: 'Schon gewusst?',
    fact: 'Die Lindenallee von Grulich zum Muttergottesberg wurde 1705 angelegt. Ein Jahr später kamen acht barocke Kapellen hinzu.',
    imageAlt: 'Monumentale Treppe und Eingangsportal des Barockwallfahrtsortes Muttergottesberg oberhalb von Králíky'
  },
  en: {
    locale: 'en_GB',
    title: 'Králíky – a historic border town beneath the Hill of the Mother of God | Europe Explorer',
    description: 'Explore Králíky, its historic squares, the Baroque pilgrimage complex of Hora Matky Boží, woodcarving heritage and mountain setting.',
    kicker: 'A borderland town beneath a Baroque pilgrimage hill',
    lead: 'The Hill of the Mother of God dominates Králíky, but the town has its own story of planned streets, traditional crafts and old routes towards Kladsko.',
    support: 'Explore historic Králíky, the pilgrimage way to Hora Matky Boží and places in the landscape beneath the Králický Sněžník range on the Europe Explorer map.',
    cta: 'Explore Králíky on the map',
    back: 'Back to Europe Explorer',
    storyTitle: 'A town connected to its pilgrimage hill',
    factLabel: 'Did you know?',
    fact: 'The lime-tree avenue from Králíky to Hora Matky Boží was planted in 1705. Eight Baroque chapels were added along it the following year.',
    imageAlt: 'Monumental staircase and entrance portal of the Baroque pilgrimage complex at Hora Matky Boží above Králíky'
  },
  es: {
    locale: 'es_ES',
    title: 'Králíky – ciudad fronteriza bajo la Montaña de la Madre de Dios | Europe Explorer',
    description: 'Descubre Králíky, sus plazas históricas, el conjunto barroco de peregrinación Hora Matky Boží y su tradición de talla de madera.',
    kicker: 'Una ciudad fronteriza bajo una montaña de peregrinación barroca',
    lead: 'La Montaña de la Madre de Dios domina Králíky, pero la ciudad también conserva un trazado histórico, oficios tradicionales y antiguas rutas hacia Kłodzko.',
    support: 'Explora el centro histórico, el camino de peregrinación a Hora Matky Boží y los paisajes del Králický Sněžník en el mapa de Europe Explorer.',
    cta: 'Explorar Králíky en el mapa',
    back: 'Volver a Europe Explorer',
    storyTitle: 'Una ciudad unida a su montaña de peregrinación',
    factLabel: '¿Sabías que…?',
    fact: 'La avenida de tilos entre Králíky y Hora Matky Boží se plantó en 1705. Al año siguiente se añadieron ocho capillas barrocas.',
    imageAlt: 'Escalinata monumental y portal de entrada del conjunto barroco de peregrinación Hora Matky Boží sobre Králíky'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Králíky – ville frontalière au pied de la montagne de la Mère de Dieu | Europe Explorer',
    description: 'Découvrez Králíky, ses places historiques, le sanctuaire baroque de la Hora Matky Boží et son héritage de sculpture sur bois.',
    kicker: 'Une ville frontalière sous une montagne de pèlerinage baroque',
    lead: 'La montagne de la Mère de Dieu domine Králíky, mais la ville possède aussi un centre au plan régulier, des métiers anciens et des routes historiques vers Kladsko.',
    support: 'Explorez le centre historique, le chemin de pèlerinage vers la Hora Matky Boží et les paysages du massif de Králický Sněžník sur la carte Europe Explorer.',
    cta: 'Explorer Králíky sur la carte',
    back: 'Retour à Europe Explorer',
    storyTitle: 'Une ville reliée à sa montagne de pèlerinage',
    factLabel: 'Le saviez-vous ?',
    fact: 'L’allée de tilleuls reliant Králíky à la Hora Matky Boží fut plantée en 1705. Huit chapelles baroques y furent ajoutées l’année suivante.',
    imageAlt: 'Escalier monumental et portail d’entrée du sanctuaire baroque de la Hora Matky Boží au-dessus de Králíky'
  },
  it: {
    locale: 'it_IT',
    title: 'Králíky – città di confine ai piedi del Monte della Madre di Dio | Europe Explorer',
    description: 'Scopri Králíky, le piazze storiche, il complesso barocco di pellegrinaggio Hora Matky Boží e la tradizione dell’intaglio ligneo.',
    kicker: 'Una città di confine sotto una montagna di pellegrinaggio barocca',
    lead: 'Il Monte della Madre di Dio domina Králíky, ma la città conserva anche un centro dalla pianta regolare, antichi mestieri e vie storiche verso Kłodzko.',
    support: 'Esplora il centro storico, il percorso di pellegrinaggio verso la Hora Matky Boží e i paesaggi del Králický Sněžník sulla mappa di Europe Explorer.',
    cta: 'Esplora Králíky sulla mappa',
    back: 'Torna a Europe Explorer',
    storyTitle: 'Una città legata alla sua montagna di pellegrinaggio',
    factLabel: 'Lo sapevi?',
    fact: 'Il viale di tigli tra Králíky e la Hora Matky Boží fu piantato nel 1705. L’anno seguente vi furono aggiunte otto cappelle barocche.',
    imageAlt: 'Scalinata monumentale e portale d’ingresso del complesso barocco di pellegrinaggio Hora Matky Boží sopra Králíky'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Králíky – grensstad onder de Berg van de Moeder Gods | Europe Explorer',
    description: 'Ontdek Králíky met historische pleinen, het barokke bedevaartsoord Hora Matky Boží en een rijke traditie van houtsnijwerk.',
    kicker: 'Een grensstad onder een barokke bedevaartberg',
    lead: 'De Berg van de Moeder Gods torent boven Králíky uit. De stad zelf bewaart een planmatig historisch centrum, oude ambachten en handelsroutes richting Kladsko.',
    support: 'Verken het historische centrum, de pelgrimsroute naar Hora Matky Boží en het landschap van het Králický Sněžníkgebergte op de Europe Explorer-kaart.',
    cta: 'Ontdek Králíky op de kaart',
    back: 'Terug naar Europe Explorer',
    storyTitle: 'Een stad verbonden met haar bedevaartberg',
    factLabel: 'Wist je dat?',
    fact: 'De lindelaan van Králíky naar Hora Matky Boží werd in 1705 aangeplant. Een jaar later kwamen er acht barokke kapellen bij.',
    imageAlt: 'Monumentale trap en toegangspoort van het barokke bedevaartcomplex Hora Matky Boží boven Králíky'
  }
}
const STORIES = {
  cs: 'Králíky se rozvíjely v podhůří Králického Sněžníku na cestě mezi Čechami, Moravou a Kladskem. Nejstarší věrohodný zápis z roku 1367 se týká zdejších hor a dolů; samotné město vzniklo až v 16. století a jako městečko je doloženo roku 1568. Roku 1577 je koupil Zdeněk z Valdštejna a učinil z nich sídlo panství. Dodnes čitelný půdorys tvoří dvě hlavní ulice a obdélná náměstí s měšťanskými domy, v nichž se skrývají renesanční jádra i klasicistní detaily. Nad městem se zvedá Hora Matky Boží. Králický rodák Tobiáš Jan Becker zde roku 1696 zahájil stavbu poutního kostela, dokončeného roku 1700; klášter servitů následoval do roku 1710. Město s poutním místem spojuje lipová alej z roku 1705 s osmi kaplemi. Králíky prosluly také řezbářstvím, betlémy a varhanářstvím.',
  de: 'Králíky entstand im Vorland des Glatzer Schneegebirges an alten Wegen zwischen Böhmen, Mähren und dem Glatzer Land. Ein Nachweis von 1367 betrifft die örtlichen Berge und Minen; die Stadt entstand im 16. Jahrhundert und ist 1568 belegt. 1577 kaufte Zdeněk von Waldstein den Ort und machte ihn zum Sitz seiner Herrschaft. Der historische Grundriss mit zwei Hauptstraßen und rechteckigen Plätzen ist bis heute erkennbar. Über der Stadt erhebt sich der Muttergottesberg. Tobias Johannes Becker, gebürtig aus Králíky, ließ dort ab 1696 die Wallfahrtskirche errichten; sie wurde 1700 vollendet, das Servitenkloster folgte bis 1710. Eine 1705 gepflanzte Lindenallee mit acht Kapellen verbindet Stadt und Wallfahrtsort. Králíky war für Holzschnitzerei, Krippen und Orgelbau bekannt.',
  en: 'Králíky grew in the foothills of the Králický Sněžník range, on routes linking Bohemia, Moravia and the County of Kladsko. The earliest reliable record, from 1367, refers to local mountains and mines; the town emerged in the 16th century and is documented in 1568. In 1577, Zdeněk of Wallenstein acquired it as the centre of his estate. Its historic centre still follows a clear plan of parallel streets and rectangular squares. Above the town rises Hora Matky Boží. Tobias Jan Becker, born in Králíky, began its pilgrimage church in 1696; it was completed in 1700, and the Servite monastery followed by 1710. A lime-tree avenue planted in 1705, with eight chapels, links the town to the sanctuary. Králíky also became known for woodcarving, nativity scenes and organ making.',
  es: 'Králíky creció en las estribaciones del Králický Sněžník, junto a rutas entre Bohemia, Moravia y Kłodzko. La primera referencia fiable, de 1367, alude a las montañas y minas locales; la ciudad surgió en el siglo XVI y aparece documentada en 1568. En 1577, Zdeněk de Valdštejn la adquirió y la convirtió en centro de su señorío. Su casco histórico conserva un trazado regular de calles paralelas y plazas rectangulares. Sobre la ciudad se alza la Hora Matky Boží. Tobiáš Jan Becker, nacido en Králíky, impulsó allí la iglesia de peregrinación en 1696; se terminó en 1700 y el monasterio servita hacia 1710. Una avenida de tilos plantada en 1705, con ocho capillas, une la ciudad con el santuario. Králíky también destacó por la talla de madera, los belenes y los órganos.',
  fr: 'Králíky s’est développée dans les contreforts du massif de Králický Sněžník, sur les routes entre Bohême, Moravie et Kladsko. La première mention fiable, en 1367, concerne les montagnes et les mines locales ; la ville apparaît au XVIe siècle et est attestée en 1568. En 1577, Zdeněk de Valdštejn l’acquiert et en fait le centre de sa seigneurie. Son centre ancien conserve un plan régulier de rues parallèles et de places rectangulaires. Au-dessus se dresse la Hora Matky Boží. Tobiáš Jan Becker, originaire de Králíky, lança la construction de l’église en 1696 ; elle fut achevée en 1700, puis le monastère des Servites avant 1710. Une allée de tilleuls plantée en 1705, avec huit chapelles, relie la ville au sanctuaire. Králíky fut connue pour la sculpture sur bois, les crèches et les orgues.',
  it: 'Králíky si sviluppò ai piedi del Králický Sněžník, lungo vie tra Boemia, Moravia e Kłodzko. La prima testimonianza attendibile, del 1367, riguarda i monti e le miniere locali; la città nacque nel XVI secolo ed è documentata nel 1568. Nel 1577 Zdeněk di Valdštejn la acquistò, facendone il centro della propria signoria. Il centro storico conserva un impianto regolare di strade parallele e piazze rettangolari. Sopra la città sorge la Hora Matky Boží. Tobiáš Jan Becker, nato a Králíky, avviò nel 1696 la costruzione della chiesa, completata nel 1700; il monastero dei Serviti seguì entro il 1710. Un viale di tigli piantato nel 1705, con otto cappelle, collega la città al santuario. Králíky divenne nota per l’intaglio del legno, i presepi e gli organi.',
  nl: 'Králíky ontwikkelde zich aan de voet van het Králický Sněžníkgebergte, langs routes tussen Bohemen, Moravië en Kladsko. De oudste betrouwbare vermelding uit 1367 betreft de bergen en mijnen; de stad ontstond in de 16e eeuw en wordt in 1568 vermeld. In 1577 kocht Zdeněk van Valdštejn de plaats en maakte haar tot centrum van zijn domein. Het historische centrum heeft nog steeds een regelmatig patroon van parallelle straten en rechthoekige pleinen. Boven de stad ligt Hora Matky Boží. Tobiáš Jan Becker, geboren in Králíky, begon hier in 1696 met de bouw van de bedevaartskerk, voltooid in 1700; het Servietenklooster volgde vóór 1710. Een in 1705 aangeplante lindelaan met acht kapellen verbindt de stad met het heiligdom. Králíky stond ook bekend om houtsnijwerk, kerststallen en orgelbouw.'
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const region = regionRegistry.regions.find(item => item.id === 'cz-east-bohemia')
  if (!region || region.record_status !== 'active' || !['source_implemented', 'published'].includes(region.publication_status) || !region.supported_languages.includes(lang)) {
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  }
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const regionUrl = SITE + '/' + lang + region.route
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Grulich'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Pardubice Region' }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: DESTINATION.lat, longitude: DESTINATION.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
      { '@type': 'ListItem', position: 2, name: REGION[lang], item: regionUrl },
      { '@type': 'ListItem', position: 3, name: NAME, item: canonical }
    ] }
  ]
  const discoveryHtml = await destinationDiscoveryHtml(lang, 'cz-kraliky')
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb [aria-current=page]{color:#aab7c0}',
    '.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style>', '</head>', '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER / DISCOVER</span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + region.route + '">' + escapeHtml(REGION[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + NAME + '</span></nav>',
    '<div class="hero-grid"><div class="copy"><div class="kicker">' + escapeHtml(t.kicker) + '</div><h1>' + NAME + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="772" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(STORIES[lang]) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discoveryHtml, '</main>', '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>', '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
