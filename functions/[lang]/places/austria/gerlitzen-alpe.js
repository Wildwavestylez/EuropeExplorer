import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/gerlitzen-alpe'
const DESTINATION_ID = 'at-gerlitzen-alpe'
const CENTER = { lat: '46.69476', lon: '13.91433', zoom: '13' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const COUNTRY = { cs: 'Rakousko', de: 'Österreich', en: 'Austria', es: 'Austria', fr: 'Autriche', it: 'Austria', nl: 'Oostenrijk' }
const REGION = { cs: 'Korutany', de: 'Kärnten', en: 'Carinthia', es: 'Carintia', fr: 'Carinthie', it: 'Carinzia', nl: 'Karinthië' }
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Blick_von_der_Gerlitzen_%C3%BCber_den_Ossiacher_See_im_Nebel%2C_K%C3%A4rnten.jpg/1280px-Blick_von_der_Gerlitzen_%C3%BCber_den_Ossiacher_See_im_Nebel%2C_K%C3%A4rnten.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Blick_von_der_Gerlitzen_über_den_Ossiacher_See_im_Nebel,_Kärnten.jpg',
  author: 'Naturpuur',
  license: 'CC BY 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  width: 1280,
  height: 723
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "name": "Gerlitzen Alpe",
    "title": "Gerlitzen Alpe – horské panorama nad jezerem Ossiacher See | Europe Explorer",
    "description": "Objevte Gerlitzen Alpe v Korutanech: vrchol ve výšce 1 911 metrů, výhledy na jezera, turistické trasy a horské lanovky.",
    "kicker": "Korutanská hora nad jezerní krajinou",
    "lead": "Nad severním břehem jezera Ossiacher See se zvedá horský hřeben, z jehož vrcholu se otevírá široké panorama Korutan a okolních Alp.",
    "support": "Prozkoumejte vrchol Gerlitzen, horské svahy i jezera pod ním na mapě Europe Explorer.",
    "cta": "Objevit Gerlitzen Alpe na mapě",
    "storyTitle": "Vyhlídka nad korutanskými jezery",
    "factLabel": "Věděli jste, že…?",
    "fact": "Vrchol Gerlitzen Alpe dosahuje 1 911 metrů a nabízí kruhový výhled na korutanskou jezerní a horskou krajinu.",
    "imageAlt": "Panorama z Gerlitzen Alpe přes jezero Ossiacher See směrem k východním Korutanům.",
    "back": "Zpět na Europe Explorer",
    "story": "Gerlitzen Alpe se zvedá nad severním břehem jezera Ossiacher See a její vrchol ve výšce 1 911 metrů patří k výrazným orientačním bodům Korutan. Z hřebene se otevírá široký výhled na jezerní krajinu, Nockberge, Vysoké Taury, Karnské Alpy i Karavanky. Spojení hor a vody dává místu osobitý charakter: hluboko pod horskými loukami se leskne Ossiacher See a za jasného počasí se v dálce rýsují další korutanské kotliny. Lanovky z Annenheimu zpřístupňují vrcholové partie i návštěvníkům, kteří nechtějí absolvovat celý výstup pěšky. Na svazích se střídají značené turistické trasy, horské chaty a v zimě lyžařské sjezdovky. Gerlitzen je také známým místem paraglidingu. Její hlavní hodnotou zůstává panoramatická poloha nad korutanskými jezery."
  },
  "de": {
    "locale": "de_AT",
    "name": "Gerlitzen Alpe",
    "title": "Gerlitzen Alpe – Bergpanorama über dem Ossiacher See | Europe Explorer",
    "description": "Entdecken Sie die Gerlitzen Alpe in Kärnten: 1.911 Meter hoher Gipfel, Seeblick, Wanderwege und Bergbahnen.",
    "kicker": "Ein Aussichtsberg über Kärntens Seen",
    "lead": "Über dem Nordufer des Ossiacher Sees erhebt sich ein Bergrücken mit weitem Blick über Kärnten und die umliegenden Alpen.",
    "support": "Entdecken Sie den Gipfel, die Berghänge und die Seen unterhalb auf der Europe-Explorer-Karte.",
    "cta": "Gerlitzen Alpe auf der Karte entdecken",
    "storyTitle": "Ein Aussichtsbalkon über den Kärntner Seen",
    "factLabel": "Schon gewusst?",
    "fact": "Der Gipfel der Gerlitzen Alpe liegt auf 1.911 Metern und bietet ein weites Panorama über Kärntens Berg- und Seenlandschaft.",
    "imageAlt": "Blick von der Gerlitzen Alpe über den Ossiacher See in Richtung der östlichen Kärntner Berglandschaft.",
    "back": "Zurück zu Europe Explorer",
    "story": "Die Gerlitzen Alpe erhebt sich über dem Nordufer des Ossiacher Sees; ihr 1.911 Meter hoher Gipfel ist ein markanter Punkt in Kärnten. Vom Bergrücken reicht der Blick über die Seenlandschaft, die Nockberge, die Hohen Tauern, die Karnischen Alpen und die Karawanken. Die Verbindung von Bergen und Wasser prägt den Ort: Tief unter den Almwiesen schimmert der Ossiacher See, bei klarer Sicht öffnen sich dahinter weitere Täler und Gebirgszüge. Seilbahnen aus Annenheim machen die Gipfelregion auch ohne langen Fußaufstieg erreichbar. Auf den offenen Hängen wechseln sich markierte Wanderwege, bewirtschaftete Hütten und im Winter Skipisten ab. Die Gerlitzen ist außerdem ein bekannter Ausgangspunkt für Paragleiter."
  },
  "en": {
    "locale": "en_AT",
    "name": "Gerlitzen Alpe",
    "title": "Gerlitzen Alpe – Alpine views above Lake Ossiach | Europe Explorer",
    "description": "Discover Gerlitzen Alpe in Carinthia: a 1,911-metre summit, lake panoramas, hiking trails and mountain lifts.",
    "kicker": "A panoramic mountain above Carinthia’s lakes",
    "lead": "A broad mountain ridge rises above the northern shore of Lake Ossiach, opening wide views across Carinthia and the surrounding Alps.",
    "support": "Explore the Gerlitzen summit, mountain slopes and lakes below on the Europe Explorer map.",
    "cta": "Explore Gerlitzen Alpe on the map",
    "storyTitle": "A balcony above Carinthia’s lakes",
    "factLabel": "Did you know?",
    "fact": "The summit of Gerlitzen Alpe reaches 1,911 metres and commands a broad panorama of Carinthia’s mountains and lakes.",
    "imageAlt": "View from Gerlitzen Alpe across Lake Ossiach towards the eastern Carinthian mountains.",
    "back": "Back to Europe Explorer",
    "story": "Gerlitzen Alpe rises above the northern shore of Lake Ossiach, with its 1,911-metre summit forming a distinctive landmark in Carinthia. From the ridge, the view sweeps across the region’s lakes, the Nock Mountains, the High Tauern, the Carnic Alps and the Karawanks. The meeting of mountain and water defines the setting: Lake Ossiach glimmers below the alpine meadows, while clear weather reveals further valleys and ranges across southern Austria. Cable cars from Annenheim make the upper mountain accessible without a full climb on foot. Marked hiking paths and mountain huts cross the open slopes; in winter, ski runs give the landscape a different rhythm. Gerlitzen is also a recognised paragliding site, where the drop towards the lake and unobstructed views create a memorable setting."
  },
  "es": {
    "locale": "es_AT",
    "name": "Monte Gerlitzen",
    "title": "Monte Gerlitzen – panoramas alpinos sobre el lago Ossiach | Europe Explorer",
    "description": "Descubra Gerlitzen Alpe en Carintia: cima de 1.911 metros, vistas a los lagos, senderos y teleféricos.",
    "kicker": "Una montaña panorámica sobre los lagos de Carintia",
    "lead": "Una amplia cresta montañosa se alza sobre la orilla norte del lago Ossiach y ofrece vistas abiertas de Carintia y los Alpes.",
    "support": "Explore la cima de Gerlitzen, sus laderas y los lagos cercanos en el mapa de Europe Explorer.",
    "cta": "Explorar el monte Gerlitzen en el mapa",
    "storyTitle": "Un balcón sobre los lagos de Carintia",
    "factLabel": "¿Sabía que…?",
    "fact": "La cima de Gerlitzen Alpe alcanza los 1.911 metros y ofrece un amplio panorama de montañas y lagos de Carintia.",
    "imageAlt": "Vista desde Gerlitzen Alpe sobre el lago Ossiach hacia las montañas del este de Carintia.",
    "back": "Volver a Europe Explorer",
    "story": "Gerlitzen Alpe se eleva sobre la orilla norte del lago Ossiach y su cima, a 1.911 metros, es un hito de Carintia. Desde la cresta se contempla un panorama que abarca los lagos de la región, los Nockberge, los Altos Tauern, los Alpes Cárnicos y las Karawanken. La unión de montaña y agua define el paisaje: el lago Ossiach brilla bajo las praderas alpinas y, en días despejados, aparecen otros valles del sur de Austria. Los teleféricos desde Annenheim permiten llegar a las zonas altas sin realizar toda la subida a pie. En las laderas se suceden senderos señalizados y refugios; en invierno, las pistas de esquí transforman el ambiente. Gerlitzen es también un conocido punto de salida para el parapente: el desnivel sobre el lago y las vistas abiertas ofrecen un escenario espectacular."
  },
  "fr": {
    "locale": "fr_AT",
    "name": "Mont Gerlitzen",
    "title": "Mont Gerlitzen – panorama alpin au-dessus du lac d’Ossiach | Europe Explorer",
    "description": "Découvrez la Gerlitzen Alpe en Carinthie : sommet à 1 911 mètres, panorama sur les lacs, sentiers et remontées mécaniques.",
    "kicker": "Une montagne panoramique au-dessus des lacs de Carinthie",
    "lead": "Une large crête domine la rive nord du lac d’Ossiach et ouvre une vue étendue sur la Carinthie et les Alpes voisines.",
    "support": "Explorez le sommet de la Gerlitzen, ses pentes et les lacs en contrebas sur la carte Europe Explorer.",
    "cta": "Explorer le mont Gerlitzen sur la carte",
    "storyTitle": "Un balcon sur les lacs de Carinthie",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le sommet de la Gerlitzen Alpe atteint 1 911 mètres et domine le paysage alpin et lacustre de Carinthie.",
    "imageAlt": "Vue depuis la Gerlitzen Alpe sur le lac d’Ossiach et les montagnes de l’est de la Carinthie.",
    "back": "Retour à Europe Explorer",
    "story": "La Gerlitzen Alpe domine la rive nord du lac d’Ossiach et son sommet, à 1 911 mètres, est un repère de Carinthie. Depuis sa crête, le regard embrasse les lacs de la région, les Nockberge, les Hautes Tauern, les Alpes carniques et les Karawanken. Le caractère du lieu naît de cette rencontre entre montagne et eau : le lac d’Ossiach scintille sous les alpages et, par temps clair, d’autres vallées du sud de l’Autriche apparaissent à l’horizon. Les remontées mécaniques au départ d’Annenheim rendent les hauteurs accessibles sans effectuer toute l’ascension à pied. Les pentes alternent sentiers balisés et refuges ; en hiver, les pistes de ski changent le paysage. La Gerlitzen est un site réputé pour le parapente : le dénivelé au-dessus du lac et les vues dégagées offrent un cadre saisissant."
  },
  "it": {
    "locale": "it_AT",
    "name": "Monte Gerlitzen",
    "title": "Monte Gerlitzen – panorama alpino sul lago di Ossiach | Europe Explorer",
    "description": "Scopri la Gerlitzen Alpe in Carinzia: vetta a 1.911 metri, panorami sui laghi, sentieri e impianti di risalita.",
    "kicker": "Una montagna panoramica sui laghi della Carinzia",
    "lead": "Un’ampia dorsale si innalza sopra la sponda settentrionale del lago di Ossiach e apre la vista sulla Carinzia e sulle Alpi circostanti.",
    "support": "Esplora la cima della Gerlitzen, i suoi pendii e i laghi sottostanti sulla mappa Europe Explorer.",
    "cta": "Esplora il monte Gerlitzen sulla mappa",
    "storyTitle": "Un balcone sui laghi della Carinzia",
    "factLabel": "Lo sapevi?",
    "fact": "La cima della Gerlitzen Alpe raggiunge i 1.911 metri e domina il panorama alpino e lacustre della Carinzia.",
    "imageAlt": "Vista dalla Gerlitzen Alpe sul lago di Ossiach e sulle montagne della Carinzia orientale.",
    "back": "Torna a Europe Explorer",
    "story": "La Gerlitzen Alpe si innalza sopra la sponda settentrionale del lago di Ossiach e la sua cima, a 1.911 metri, è un punto di riferimento della Carinzia. Dalla dorsale lo sguardo abbraccia i laghi della regione, i Nockberge, gli Alti Tauri, le Alpi Carniche e le Caravanche. Il carattere del luogo nasce dall’incontro tra montagna e acqua: il lago di Ossiach brilla sotto i prati alpini e nelle giornate limpide si distinguono altre valli dell’Austria meridionale. Gli impianti di risalita da Annenheim permettono di raggiungere le quote più alte senza affrontare tutta la salita a piedi. Sui pendii si alternano sentieri segnalati e rifugi; in inverno il paesaggio cambia con le piste da sci. La Gerlitzen è anche un noto punto di partenza per il parapendio."
  },
  "nl": {
    "locale": "nl_AT",
    "name": "Gerlitzen Alpe",
    "title": "Gerlitzen Alpe – Alpenpanorama boven de Ossiacher See | Europe Explorer",
    "description": "Ontdek de Gerlitzen Alpe in Karinthië: een top van 1.911 meter, uitzicht over meren, wandelpaden en bergliften.",
    "kicker": "Een panoramaberg boven de Karinthische meren",
    "lead": "Boven de noordoever van de Ossiacher See rijst een brede bergrug op met uitzicht over Karinthië en de omliggende Alpen.",
    "support": "Verken de top van de Gerlitzen, de berghellingen en de meren beneden op de kaart van Europe Explorer.",
    "cta": "Ontdek de Gerlitzen Alpe op de kaart",
    "storyTitle": "Een uitzichtbalkon boven de Karinthische meren",
    "factLabel": "Wist je dat?",
    "fact": "De top van de Gerlitzen Alpe ligt op 1.911 meter en biedt een weids panorama over de bergen en meren van Karinthië.",
    "imageAlt": "Uitzicht vanaf de Gerlitzen Alpe over de Ossiacher See richting de oostelijke Karinthische bergen.",
    "back": "Terug naar Europe Explorer",
    "story": "De Gerlitzen Alpe verheft zich boven de noordoever van de Ossiacher See. De top op 1.911 meter is een herkenbaar oriëntatiepunt in Karinthië. Vanaf de brede bergrug strekt het uitzicht zich uit over de meren van de regio, de Nockberge, de Hohe Tauern, de Karnische Alpen en de Karawanken. De combinatie van bergen en water bepaalt het karakter: diep onder de alpenweiden glinstert de Ossiacher See en bij helder weer tekenen zich andere dalen van Zuid-Oostenrijk af. Kabelbanen vanuit Annenheim brengen bezoekers naar boven zonder de volledige klim te voet te maken. Op de hellingen wisselen gemarkeerde wandelpaden en berghutten elkaar af; in de winter nemen skipistes het landschap over. De Gerlitzen is bovendien een bekende plek voor paragliding."
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character])
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const region = (regionRegistry.regions || []).find(item => item.id === 'at-kaernten' && item.record_status === 'active' && ['source_implemented', 'published'].includes(item.publication_status) && item.route && item.supported_languages?.includes(lang))
  const regionName = region?.localized_names?.[lang] || REGION[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumbHtml = '<nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span>' + (region ? '<a href="/' + lang + region.route + '">' + escapeHtml(regionName) + '</a>' : '<span>' + escapeHtml(regionName) + '</span>') + '<span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(t.name) + '</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'Landform', name: t.name, alternateName: ['Gerlitzen', 'Gerlitzen Gipfel', 'Gerlitzen Alpe'], description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 46.69476, longitude: 13.91433 }, containedInPlace: { '@type': 'AdministrativeArea', name: regionName + ', ' + COUNTRY[lang] }, image: PHOTO.src, sameAs: ['https://www.gerlitzen.com/en/hiking', 'https://www.visitvillach.at/en/gerlitzen-alpe-mountain-experience.html', 'https://www.alpenverein.at/gerlitzenhuette/', PHOTO.filePage] },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + COUNTRY_PATH }, ...(region ? [{ '@type': 'ListItem', position: 2, name: regionName, item: SITE + '/' + lang + region.route }] : []), { '@type': 'ListItem', position: region ? 3 : 2, name: t.name, item: canonical } ] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="' + PHOTO.width + '"><meta property="og:image:height" content="' + PHOTO.height + '"><meta property="og:image:type" content="image/jpeg">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}',
    '.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style></head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero">' + breadcrumbHtml + '<div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.name) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + escapeHtml(mapUrl(lang)) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="' + PHOTO.width + '" height="' + PHOTO.height + '" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}