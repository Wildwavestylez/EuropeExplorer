import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/millstaetter-see-stift-millstatt'
const DESTINATION_ID = 'at-millstaetter-see-stift-millstatt'
const CENTER = { lat: '46.794167', lon: '13.581667', zoom: '12' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const COUNTRY = { cs: 'Rakousko', de: 'Österreich', en: 'Austria', es: 'Austria', fr: 'Autriche', it: 'Austria', nl: 'Oostenrijk' }
const REGION = { cs: 'Korutany', de: 'Kärnten', en: 'Carinthia', es: 'Carintia', fr: 'Carinthie', it: 'Carinzia', nl: 'Karinthië' }
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Aerial_image_of_Millst%C3%A4tter_See_%28view_from_the_south%29.jpg/1280px-Aerial_image_of_Millst%C3%A4tter_See_%28view_from_the_south%29.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Aerial_image_of_Millst%C3%A4tter_See_%28view_from_the_south%29.jpg',
  author: 'Carsten Steger',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 1280,
  height: 791
}
const LANGS = {
  cs: {
    locale: 'cs_AT',
    name: 'Millstätter See a Stift Millstatt',
    title: 'Millstätter See a Stift Millstatt – jezero a románské dědictví | Europe Explorer',
    description: 'Objevte nejhlubší korutanské jezero Millstätter See a benediktinské opatství v Millstattu, založené kolem roku 1070.',
    kicker: 'Korutanské jezero pod stopami středověkého opatství',
    lead: 'Na severním břehu nejhlubšího korutanského jezera stojí Millstatt s bývalým benediktinským opatstvím. Společně vytvářejí destinaci, kde se alpská krajina setkává s téměř tisíciletou historií.',
    support: 'Prohlédněte si jezero, Millstatt i areál bývalého opatství v jejich širší krajině na mapě Europe Exploreru.',
    cta: 'Objevit Millstätter See na mapě',
    storyTitle: 'Jezero vytesané ledovci a klášter s tisíciletým příběhem',
    story: 'Millstätter See leží v kotlině, kterou vymodelovaly ledovce doby ledové. Protáhlé jezero měří asi dvanáct kilometrů a dosahuje hloubky 141 metrů, což z něj činí nejhlubší jezero Korutan. Na severním břehu leží Millstatt, jehož dějiny jsou spjaty s benediktinským klášterem založeným kolem roku 1070 Aribem II. a jeho bratrem Potem. Ve 12. století získal kostel románský hlavní portál a západní průčelí se dvěma věžemi; křížová chodba dodnes uchovává cennou kamennou výzdobu. Klášter byl zrušen roku 1469, jeho areál však dál sloužil duchovním institucím a zůstal součástí života městečka. V 19. století začali k jezeru přijíždět letní hosté a na břehu vznikaly vily, lázně i promenády. Dnes se tu přirozeně propojuje alpská krajina, koupání a středověké kulturní dědictví.',
    factLabel: 'Věděli jste?',
    fact: 'Millstätter See dosahuje hloubky 141 metrů a je nejhlubším jezerem rakouské spolkové země Korutany.',
    imageAlt: 'Letecký pohled na protáhlou hladinu jezera Millstätter See a horskou krajinu Korutan.',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_AT',
    name: 'Millstätter See und Stift Millstatt',
    title: 'Millstätter See und Stift Millstatt – See und Klostergeschichte | Europe Explorer',
    description: 'Entdecken Sie Kärntens tiefsten See und das ehemalige Benediktinerstift Millstatt, gegründet um 1070.',
    kicker: 'Kärntens tiefster See im Schatten eines mittelalterlichen Stifts',
    lead: 'Am Nordufer des tiefsten Kärntner Sees liegt Millstatt mit seinem ehemaligen Benediktinerstift. Gemeinsam bilden See und Kloster eine Destination, in der alpine Landschaft auf fast tausend Jahre Geschichte trifft.',
    support: 'Entdecken Sie den See, Millstatt und das ehemalige Stiftsareal in ihrer Landschaft auf der Europe-Explorer-Karte.',
    cta: 'Millstätter See auf der Karte entdecken',
    storyTitle: 'Ein Gletschersee und ein Kloster mit tausendjähriger Geschichte',
    story: 'Der Millstätter See liegt in einem Becken, das eiszeitliche Gletscher geformt haben. Der etwa zwölf Kilometer lange See erreicht 141 Meter Tiefe und ist damit der tiefste See Kärntens. Am Nordufer liegt Millstatt, dessen Geschichte eng mit dem Benediktinerstift verbunden ist. Es wurde um 1070 von Aribo II. und seinem Bruder Poto gegründet. Im 12. Jahrhundert erhielt die Stiftskirche ein romanisches Hauptportal und ein Westwerk mit zwei Türmen; der Kreuzgang bewahrt bis heute Steinmetzarbeiten. Das Kloster wurde 1469 aufgehoben, die Anlage blieb jedoch religiös genutzt und prägte den Ort. Im 19. Jahrhundert entdeckten Sommergäste den See; Villen, Badeanlagen und Promenaden entstanden am Ufer. Heute verbinden sich hier alpine Landschaft, Seeerlebnis und mittelalterliches Kulturerbe.',
    factLabel: 'Schon gewusst?',
    fact: 'Der Millstätter See ist 141 Meter tief und damit der tiefste See Kärntens.',
    imageAlt: 'Luftbild des langgestreckten Millstätter Sees und der alpinen Landschaft Kärntens.',
    back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_AT',
    name: 'Lake Millstatt and Millstatt Abbey',
    title: 'Lake Millstatt and Millstatt Abbey – Alpine lake and Romanesque heritage | Europe Explorer',
    description: 'Explore Carinthia’s deepest lake and the former Benedictine abbey at Millstatt, founded around 1070.',
    kicker: 'Carinthia’s deepest lake beside a medieval abbey',
    lead: 'On the northern shore of Carinthia’s deepest lake, Millstatt brings together a former Benedictine abbey and an Alpine lakeside setting. The two form one destination shaped by water, stone and centuries of history.',
    support: 'Explore the lake, Millstatt and the former abbey grounds in their wider landscape on the Europe Explorer map.',
    cta: 'Explore Lake Millstatt on the map',
    storyTitle: 'A glacial lake beside an abbey with a thousand-year story',
    story: 'Lake Millstatt lies in a basin shaped by Ice Age glaciers. The elongated lake is about twelve kilometres long and reaches 141 metres in depth, making it Carinthia’s deepest lake. Millstatt stands on its northern shore, closely linked to its Benedictine abbey, founded around 1070 by Aribo II and his brother Poto. In the twelfth century, the abbey church gained a Romanesque main portal and a western façade with twin towers; the cloister still preserves fine medieval stone carving. The monastery was dissolved in 1469, but the complex remained in religious use. In the nineteenth century, summer visitors discovered the lakeside, and villas, bathing establishments and promenades appeared along the shore. Today, Alpine scenery, swimming and medieval heritage come together around the water.',
    factLabel: 'Did you know?',
    fact: 'At 141 metres deep, Lake Millstatt is the deepest lake in the Austrian province of Carinthia.',
    imageAlt: 'Aerial view of the elongated Lake Millstatt and the surrounding Alpine landscape in Carinthia.',
    back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_AT',
    name: 'Lago Millstätter See y abadía de Millstatt',
    title: 'Lago Millstätter See y abadía de Millstatt – naturaleza e historia | Europe Explorer',
    description: 'Descubra el lago más profundo de Carintia y la antigua abadía benedictina de Millstatt, fundada hacia 1070.',
    kicker: 'El lago más profundo de Carintia junto a una abadía medieval',
    lead: 'En la orilla norte del lago más profundo de Carintia se encuentra Millstatt, con su antigua abadía benedictina. Juntos forman un destino donde el paisaje alpino se une a casi mil años de historia.',
    support: 'Explore el lago, Millstatt y el antiguo recinto abacial en su paisaje más amplio con el mapa de Europe Explorer.',
    cta: 'Explorar el lago Millstätter See en el mapa',
    storyTitle: 'Un lago glaciar junto a una abadía con mil años de historia',
    story: 'El lago Millstätter See ocupa una cuenca modelada por los glaciares de la Edad de Hielo. Tiene unos doce kilómetros de longitud y alcanza 141 metros de profundidad, por lo que es el más profundo de Carintia. En la orilla norte se encuentra Millstatt, estrechamente ligado a su abadía benedictina, fundada hacia 1070 por Aribo II y su hermano Poto. En el siglo XII, la iglesia recibió una portada románica y un cuerpo occidental con dos torres; el claustro conserva una valiosa decoración escultórica. El monasterio fue suprimido en 1469, aunque el conjunto siguió teniendo usos religiosos y marcó la vida local. En el siglo XIX llegaron los visitantes estivales y surgieron villas, baños y paseos junto al agua. Hoy, paisaje alpino, vida lacustre y patrimonio medieval forman una misma experiencia.',
    factLabel: '¿Sabía que…?',
    fact: 'El Millstätter See alcanza 141 metros de profundidad y es el lago más profundo de Carintia.',
    imageAlt: 'Vista aérea del lago Millstätter See y del paisaje alpino que lo rodea en Carintia.',
    back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_AT',
    name: 'Lac Millstätter See et abbaye de Millstatt',
    title: 'Lac Millstätter See et abbaye de Millstatt – paysage et patrimoine | Europe Explorer',
    description: 'Découvrez le lac le plus profond de Carinthie et l’ancienne abbaye bénédictine de Millstatt, fondée vers 1070.',
    kicker: 'Le lac le plus profond de Carinthie au pied d’une abbaye médiévale',
    lead: 'Sur la rive nord du lac le plus profond de Carinthie se trouve Millstatt et son ancienne abbaye bénédictine. Le lac et le monastère composent une destination où le paysage alpin rencontre près de mille ans d’histoire.',
    support: 'Explorez le lac, Millstatt et l’ancien domaine abbatial dans leur paysage sur la carte Europe Explorer.',
    cta: 'Explorer le Millstätter See sur la carte',
    storyTitle: 'Un lac glaciaire au bord d’une abbaye millénaire',
    story: 'Le Millstätter See occupe une cuvette façonnée par les glaciers de l’ère glaciaire. Long d’environ douze kilomètres, il atteint 141 mètres de profondeur et constitue le lac le plus profond de Carinthie. Sur sa rive nord se trouve Millstatt, étroitement lié à son abbaye bénédictine, fondée vers 1070 par Aribo II et son frère Poto. Au XIIe siècle, l’église abbatiale reçut un portail roman et un massif occidental à deux tours ; le cloître conserve une remarquable sculpture sur pierre. Le monastère fut supprimé en 1469, mais le complexe conserva un usage religieux. Au XIXe siècle, les estivants découvrirent le lac et des villas, des bains et des promenades apparurent sur ses rives. Aujourd’hui, paysage alpin, baignade et patrimoine médiéval se répondent autour de l’eau.',
    factLabel: 'Le saviez-vous ?',
    fact: 'Avec 141 mètres de profondeur, le Millstätter See est le lac le plus profond de Carinthie.',
    imageAlt: 'Vue aérienne du lac Millstätter See et du paysage alpin qui l’entoure en Carinthie.',
    back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_AT',
    name: 'Lago Millstätter See e abbazia di Millstatt',
    title: 'Lago Millstätter See e abbazia di Millstatt – paesaggio e storia | Europe Explorer',
    description: 'Scoprite il lago più profondo della Carinzia e l’antica abbazia benedettina di Millstatt, fondata intorno al 1070.',
    kicker: 'Il lago più profondo della Carinzia accanto a un’abbazia medievale',
    lead: 'Sulla sponda settentrionale del lago più profondo della Carinzia sorge Millstatt, con la sua antica abbazia benedettina. Insieme formano una destinazione dove il paesaggio alpino incontra quasi mille anni di storia.',
    support: 'Esplora il lago, Millstatt e l’antico complesso abbaziale nel paesaggio circostante sulla mappa di Europe Explorer.',
    cta: 'Esplora il Millstätter See sulla mappa',
    storyTitle: 'Un lago glaciale accanto a un’abbazia millenaria',
    story: 'Il Millstätter See occupa un bacino modellato dai ghiacciai dell’era glaciale. Il lago è lungo circa dodici chilometri e raggiunge 141 metri di profondità: è il più profondo della Carinzia. Sulla sponda settentrionale sorge Millstatt, legata alla sua abbazia benedettina, fondata intorno al 1070 da Aribo II e dal fratello Poto. Nel XII secolo la chiesa abbaziale ricevette un portale romanico e un corpo occidentale con due torri; il chiostro conserva ancora una pregevole decorazione in pietra. Il monastero fu soppresso nel 1469, ma il complesso mantenne una funzione religiosa. Nel XIX secolo arrivarono i villeggianti e lungo le rive sorsero ville, stabilimenti balneari e passeggiate. Oggi paesaggio alpino, vita sul lago e patrimonio medievale convivono in un’unica destinazione.',
    factLabel: 'Lo sapevate?',
    fact: 'Con i suoi 141 metri di profondità, il Millstätter See è il lago più profondo della Carinzia.',
    imageAlt: 'Veduta aerea del lago Millstätter See e del paesaggio alpino circostante in Carinzia.',
    back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_AT',
    name: 'Millstätter See en abdij van Millstatt',
    title: 'Millstätter See en abdij van Millstatt – Alpenmeer en erfgoed | Europe Explorer',
    description: 'Ontdek het diepste meer van Karinthië en de voormalige benedictijnerabdij van Millstatt, gesticht rond 1070.',
    kicker: 'Het diepste meer van Karinthië naast een middeleeuwse abdij',
    lead: 'Aan de noordelijke oever van het diepste meer van Karinthië ligt Millstatt met zijn voormalige benedictijnerabdij. Samen vormen ze een bestemming waar het Alpenlandschap en bijna duizend jaar geschiedenis samenkomen.',
    support: 'Verken het meer, Millstatt en het voormalige abdijcomplex in het omringende landschap op de Europe Explorer-kaart.',
    cta: 'Ontdek de Millstätter See op de kaart',
    storyTitle: 'Een gletsjermeer naast een abdij met een eeuwenoud verhaal',
    story: 'De Millstätter See ligt in een bekken dat tijdens de ijstijd door gletsjers werd uitgesleten. Het langgerekte meer is ongeveer twaalf kilometer lang en 141 meter diep, het diepste meer van Karinthië. Aan de noordelijke oever ligt Millstatt, nauw verbonden met de benedictijnerabdij die rond 1070 werd gesticht door Aribo II en zijn broer Poto. In de twaalfde eeuw kreeg de abdijkerk een romaans hoofdportaal en een westbouw met twee torens; de kruisgang bewaart bijzonder middeleeuws beeldhouwwerk. Het klooster werd in 1469 opgeheven, maar het complex bleef in religieus gebruik en bleef het dorp mede bepalen. In de negentiende eeuw kwamen zomergasten naar het meer en verschenen villa’s, badinrichtingen en promenades. Vandaag komen alpien landschap, zwemmen en middeleeuws erfgoed hier samen.',
    factLabel: 'Wist je dat?',
    fact: 'De Millstätter See is 141 meter diep en daarmee het diepste meer van Karinthië.',
    imageAlt: 'Luchtfoto van de langgerekte Millstätter See en het omliggende Alpenlandschap in Karinthië.',
    back: 'Terug naar Europe Explorer'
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
    { '@context': 'https://schema.org', '@type': 'TouristDestination', name: t.name, alternateName: ['Millstätter See', 'Lake Millstatt', 'Stift Millstatt', 'Millstatt Abbey'], description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: Number(CENTER.lat), longitude: Number(CENTER.lon) }, containedInPlace: { '@type': 'AdministrativeArea', name: regionName + ', ' + COUNTRY[lang] }, image: PHOTO.src, sameAs: ['https://www.kaernten.at/seen/millstaetter-see/', 'https://www.stiftsmuseum.at/geschichte/', PHOTO.filePage] },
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
