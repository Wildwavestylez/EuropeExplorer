import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

// Standalone Stadtschlaining city page; global nearest-eight discovery, no parent-city or local landmark cluster.

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/stadtschlaining'
const DESTINATION_ID = 'at-stadtschlaining'
const CENTER = { lat: '47.323880', lon: '16.278350', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/burgenland'
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/c/cc/Stadtschlaining_-_Ortszentrum.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Stadtschlaining_-_Ortszentrum.JPG',
  author: 'C.Stadler/Bwag',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 4251,
  height: 2834
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Burgenlandsko",
    "title": "Stadtschlaining – středověké město hradeb a Mírového hradu | Europe Explorer",
    "description": "Objevte Stadtschlaining v jižním Burgenlandsku: středověké uličky, městské hradby, arkádové domy a příběh hradu Friedensburg.",
    "kicker": "Malé město s mimořádně zachovanou středověkou tváří",
    "lead": "Stadtschlaining patří k nejmenším městům Burgenlandska, ale jeho historické jádro si uchovalo překvapivě celistvý středověký půdorys. Hradby, arkádové domy a mohutný hrad vyprávějí příběh, který formoval Andreas Baumkircher.",
    "support": "Na mapě Europe Exploreru prozkoumejte historické centrum, zachované části hradeb i místa spojená s dějinami města.",
    "cta": "Prozkoumat Stadtschlaining na mapě",
    "storyTitle": "Město vystavěné z vůle Andrease Baumkirchera",
    "factLabel": "Věděli jste?",
    "fact": "Císařský Freibrief z roku 1462 umožnil Baumkircherovi založit u hradu nové město a jeho obyvatelům volně obchodovat v Dolním Rakousku a Štýrsku.",
    "imageAlt": "Pohled na historické centrum Stadtschlaining z věže hradu, s měšťanskými domy a kostelní věží.",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti bez ohledu na státní hranice.",
    "distance": "cca",
    "back": "Zpět do Burgenlandska",
    "tag": "MAPA OBJEVOVÁNÍ",
    "story": "Stadtschlaining vyrostl na vyvýšenině pod hradem, který střežil důležitou severojižní mýtní cestu. Hrad se v písemných pramenech objevuje roku 1271 a roku 1289 jej zasáhla válka mezi Habsburky a pány z Güssingu. Zásadní proměnu přinesl Andreas Baumkircher: po získání panství nechal kolem roku 1462 vybudovat město a císařský Freibrief mu přiznal právo zakládat obchody v Dolním Rakousku a Štýrsku. Trojúhelníkový půdorys, hlavní ulice, měšťanské domy s arkádami i dlouhé úseky hradeb dodnes připomínají opevněné pozdně středověké sídlo. Po požáru roku 1652 se město znovu obnovilo. Výraznou stopu zanechala také evangelická obec: kostel na někdejší baště vznikal v letech 1782–1784. Stadtschlaining patřil do roku 1921 k Uhersku a městský status v dnešní podobě získal roku 1991."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Burgenland",
    "title": "Stadtschlaining – mittelalterliche Stadt mit Stadtmauer und Friedensburg | Europe Explorer",
    "description": "Entdecken Sie Stadtschlaining im Südburgenland: mittelalterliche Gassen, Stadtmauer, Arkadenhäuser und die Geschichte der Friedensburg.",
    "kicker": "Eine kleine Stadt mit außergewöhnlich gut erhaltenem mittelalterlichem Kern",
    "lead": "Stadtschlaining zählt zu den kleinsten Städten des Burgenlands. Sein historischer Kern bewahrt jedoch einen bemerkenswert geschlossenen mittelalterlichen Stadtgrundriss mit Stadtmauer, Arkadenhäusern und Burg.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, erhaltene Teile der Stadtmauer und historische Orte.",
    "cta": "Stadtschlaining auf der Karte entdecken",
    "storyTitle": "Eine Stadt nach dem Plan Andreas Baumkirchers",
    "factLabel": "Schon gewusst?",
    "fact": "Der kaiserliche Freibrief von 1462 erlaubte Baumkircher, bei seiner Burg eine Stadt zu errichten und ihren Bewohnern freien Handel in Niederösterreich und der Steiermark zu gewähren.",
    "imageAlt": "Blick vom Burgturm auf die historische Altstadt von Stadtschlaining mit Bürgerhäusern und Kirchturm.",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen anderen Ziele nach Luftlinienentfernung, unabhängig von Staatsgrenzen.",
    "distance": "ca.",
    "back": "Zurück ins Burgenland",
    "tag": "ENTDECKUNGSKARTE",
    "story": "Stadtschlaining liegt auf einem Höhenrücken unterhalb der Burg, die eine Nord-Süd-Mautstraße sicherte. Die Burg ist seit 1271 urkundlich belegt; 1289 wurde sie im Konflikt mit den Güssinger Grafen erobert. Andreas Baumkircher prägte die Entwicklung: Nach dem Erwerb der Herrschaft ließ er um 1462 eine befestigte Stadt anlegen. Ein Freibrief gestattete den Bewohnern, in Niederösterreich und der Steiermark frei Handel zu treiben. Der dreieckige Grundriss, die Lange Gasse, Arkadenhäuser und Teile der Stadtmauer erinnern an die spätmittelalterliche Anlage. Nach einem Brand 1652 wurde der Ort wieder aufgebaut. Die evangelische Gemeinde errichtete ihre Kirche 1782 bis 1784 auf einer ehemaligen Bastei. Bis 1921 gehörte Schlaining zu Ungarn; 1991 erhielt die Gemeinde erneut das Stadtrecht."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Stadtschlaining – medieval town, historic walls and Peace Castle | Europe Explorer",
    "description": "Discover Stadtschlaining in southern Burgenland, with its medieval street plan, surviving town walls, arcaded houses and Peace Castle.",
    "kicker": "A small town with a remarkably preserved medieval heart",
    "lead": "Stadtschlaining is one of Burgenland’s smallest towns, yet its historic centre retains an unusually coherent medieval layout. Town walls, arcaded houses and a commanding castle tell the story of Andreas Baumkircher.",
    "support": "Explore the historic centre, surviving town walls and places connected with the town’s past on the Europe Explorer map.",
    "cta": "Explore Stadtschlaining on the map",
    "storyTitle": "A town shaped by Andreas Baumkircher",
    "factLabel": "Did you know?",
    "fact": "An imperial charter issued in 1462 allowed Baumkircher to establish a town beside his castle and granted its residents trading rights in Lower Austria and Styria.",
    "imageAlt": "View over Stadtschlaining’s historic centre from the castle tower, with burghers’ houses and the church tower.",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of national borders.",
    "distance": "approx.",
    "back": "Back to Burgenland",
    "tag": "DISCOVERY MAP",
    "story": "Stadtschlaining grew on a ridge beneath a castle guarding a north–south toll road. The fortress first appears in records in 1271 and was captured during the conflict with the Counts of Güssing in 1289. Andreas Baumkircher shaped the town’s next chapter: after acquiring the lordship, he laid out a fortified settlement around 1462. An imperial charter granted residents the right to trade freely in Lower Austria and Styria. The triangular street plan, Lange Gasse, arcaded burghers’ houses and surviving town walls still reveal its late-medieval origins. A devastating fire in 1652 led to rebuilding. The Protestant community also left a mark: its church was built on a former bastion between 1782 and 1784. Schlaining remained part of Hungary until 1921 and regained town status in 1991."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Stadtschlaining – ciudad medieval, murallas y Castillo de la Paz | Europe Explorer",
    "description": "Descubre Stadtschlaining, en el sur de Burgenland: trazado medieval, murallas conservadas, casas porticadas y el Castillo de la Paz.",
    "kicker": "Una pequeña ciudad con un casco medieval excepcionalmente conservado",
    "lead": "Stadtschlaining es una de las ciudades más pequeñas de Burgenland, pero conserva un conjunto histórico medieval muy coherente. Sus murallas, casas porticadas y su imponente castillo cuentan la historia de Andreas Baumkircher.",
    "support": "Explora el centro histórico, los tramos conservados de muralla y los lugares ligados a la historia local en el mapa de Europe Explorer.",
    "cta": "Explorar Stadtschlaining en el mapa",
    "storyTitle": "Una ciudad concebida por Andreas Baumkircher",
    "factLabel": "¿Sabías que…?",
    "fact": "El privilegio imperial de 1462 permitió a Baumkircher fundar una ciudad junto a su castillo y concedió a sus habitantes derechos comerciales en Baja Austria y Estiria.",
    "imageAlt": "Vista del centro histórico de Stadtschlaining desde la torre del castillo, con casas burguesas y campanario.",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los otros ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras nacionales.",
    "distance": "aprox.",
    "back": "Volver a Burgenland",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "story": "Stadtschlaining nació sobre una loma bajo el castillo que vigilaba una ruta de peaje de norte a sur. La fortaleza ya aparece en 1271 y fue conquistada en 1289 durante el conflicto con los condes de Güssing. Andreas Baumkircher impulsó una nueva etapa: tras adquirir el señorío, promovió hacia 1462 la creación de una ciudad fortificada. Un privilegio imperial permitió comerciar libremente en Baja Austria y Estiria. El trazado triangular, la Lange Gasse, las casas con soportales y los tramos conservados de muralla evocan aquel núcleo medieval. Un incendio devastó la localidad en 1652, que después fue reconstruida. La comunidad protestante levantó su iglesia sobre un antiguo bastión entre 1782 y 1784. Schlaining perteneció a Hungría hasta 1921 y recuperó el rango de ciudad en 1991."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Burgenland",
    "title": "Stadtschlaining – cité médiévale, remparts et château de la Paix | Europe Explorer",
    "description": "Découvrez Stadtschlaining, au sud du Burgenland : plan médiéval, remparts préservés, maisons à arcades et château de la Paix.",
    "kicker": "Une petite ville au cœur médiéval remarquablement préservé",
    "lead": "Stadtschlaining compte parmi les plus petites villes du Burgenland, mais son centre conserve un ensemble médiéval cohérent. Remparts, maisons à arcades et château racontent l’histoire d’Andreas Baumkircher.",
    "support": "Explorez le centre historique, les vestiges des remparts et les lieux liés à l’histoire de la ville sur la carte Europe Explorer.",
    "cta": "Explorer Stadtschlaining sur la carte",
    "storyTitle": "Une ville façonnée par Andreas Baumkircher",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le privilège impérial de 1462 autorisa Baumkircher à fonder une ville près de son château et accorda à ses habitants des droits commerciaux en Basse-Autriche et en Styrie.",
    "imageAlt": "Vue du centre historique de Stadtschlaining depuis la tour du château, avec ses maisons et son clocher.",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières nationales.",
    "distance": "env.",
    "back": "Retour au Burgenland",
    "tag": "CARTE DE DÉCOUVERTE",
    "story": "Stadtschlaining s’est développé sur une hauteur au pied du château, qui contrôlait une route à péage nord-sud. Mentionnée en 1271, la forteresse fut prise en 1289 lors du conflit avec les comtes de Güssing. Andreas Baumkircher transforma le lieu : après avoir acquis la seigneurie, il fit aménager une ville fortifiée vers 1462. Un privilège impérial autorisait les habitants à commercer librement en Basse-Autriche et en Styrie. Le plan triangulaire, la Lange Gasse, les maisons à arcades et des tronçons de remparts témoignent de cette fondation médiévale. Un incendie ravagea la ville en 1652, avant sa reconstruction. La communauté protestante fit bâtir son église sur un ancien bastion entre 1782 et 1784. Schlaining resta hongroise jusqu’en 1921 et retrouva son statut de ville en 1991."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Stadtschlaining – città medievale, mura storiche e Castello della Pace | Europe Explorer",
    "description": "Scopri Stadtschlaining nel Burgenland meridionale: impianto medievale, mura conservate, case porticate e Castello della Pace.",
    "kicker": "Una piccola città dal cuore medievale sorprendentemente intatto",
    "lead": "Stadtschlaining è una delle città più piccole del Burgenland, ma il suo centro conserva un impianto medievale unitario. Mura, case porticate e castello raccontano la storia di Andreas Baumkircher.",
    "support": "Esplora il centro storico, i tratti conservati delle mura e i luoghi legati alla storia della città sulla mappa di Europe Explorer.",
    "cta": "Esplora Stadtschlaining sulla mappa",
    "storyTitle": "Una città plasmata da Andreas Baumkircher",
    "factLabel": "Lo sapevi?",
    "fact": "Il privilegio imperiale del 1462 permise a Baumkircher di fondare una città accanto al castello e concesse agli abitanti diritti commerciali nella Bassa Austria e in Stiria.",
    "imageAlt": "Veduta del centro storico di Stadtschlaining dalla torre del castello, con case borghesi e campanile.",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, senza considerare i confini nazionali.",
    "distance": "ca.",
    "back": "Torna al Burgenland",
    "tag": "MAPPA DI SCOPERTA",
    "story": "Stadtschlaining sorse su un’altura ai piedi del castello, che controllava una strada doganale nord-sud. Citata nel 1271, la fortezza fu conquistata nel 1289 durante il conflitto con i conti di Güssing. Andreas Baumkircher segnò una svolta: dopo aver acquisito la signoria, intorno al 1462 promosse la costruzione di una città fortificata. Un privilegio consentì agli abitanti di commerciare liberamente nella Bassa Austria e in Stiria. La pianta triangolare, la Lange Gasse, le case con portici e i tratti superstiti delle mura raccontano l’impianto medievale. Un incendio devastò la città nel 1652, che fu poi ricostruita. La comunità protestante costruì la chiesa su un antico bastione tra il 1782 e il 1784. Schlaining appartenne all’Ungheria fino al 1921 e riottenne il titolo di città nel 1991."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Burgenland",
    "title": "Stadtschlaining – middeleeuwse stad, stadsmuren en Vredesburcht | Europe Explorer",
    "description": "Ontdek Stadtschlaining in Zuid-Burgenland: middeleeuwse stadsstructuur, stadsmuren, huizen met arcaden en de Vredesburcht.",
    "kicker": "Een kleine stad met een opvallend goed bewaard middeleeuws hart",
    "lead": "Stadtschlaining is een van de kleinste steden van Burgenland, maar het historische centrum heeft een opvallend samenhangende middeleeuwse structuur. Stadsmuren, huizen met arcaden en het kasteel vertellen het verhaal van Andreas Baumkircher.",
    "support": "Ontdek het historische centrum, bewaarde delen van de stadsmuur en plekken uit de stadsgeschiedenis op de Europe Explorer-kaart.",
    "cta": "Ontdek Stadtschlaining op de kaart",
    "storyTitle": "Een stad gevormd door Andreas Baumkircher",
    "factLabel": "Wist je dat?",
    "fact": "Een keizerlijk charter uit 1462 stond Baumkircher toe bij zijn kasteel een stad te stichten en gaf inwoners handelsrechten in Neder-Oostenrijk en Stiermarken.",
    "imageAlt": "Uitzicht vanaf de kasteeltoren over het historische centrum van Stadtschlaining, met burgerhuizen en kerktoren.",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht andere dichtstbijzijnde bestemmingen in vogelvlucht, ongeacht landsgrenzen.",
    "distance": "ca.",
    "back": "Terug naar Burgenland",
    "tag": "ONTDEKKINGSKAART",
    "story": "Stadtschlaining ontstond op een heuvelrug onder het kasteel, dat een noord-zuidelijke tolweg bewaakte. Het kasteel wordt vermeld in 1271 en werd in 1289 veroverd tijdens het conflict met de graven van Güssing. Andreas Baumkircher gaf de plaats een nieuwe impuls: na verwerving van het gebied liet hij rond 1462 een versterkte stad aanleggen. Een keizerlijk charter gaf inwoners het recht vrij handel te drijven in Neder-Oostenrijk en Stiermarken. De driehoekige plattegrond, de Lange Gasse, huizen met arcaden en delen van de stadsmuur tonen de laatmiddeleeuwse aanleg. Een brand verwoestte de plaats in 1652, waarna zij werd herbouwd. De protestantse gemeenschap bouwde haar kerk op een voormalig bastion tussen 1782 en 1784. Schlaining bleef tot 1921 Hongaars en kreeg in 1991 opnieuw stadsrechten."
  }
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}
function typeLabel(type, lang) {
  const labels = {
    cs:{city:'Město',landmark:'Památka',museum:'Muzeum',natural_place:'Přírodní místo',other:'Místo k objevování'},
    de:{city:'Stadt',landmark:'Sehenswürdigkeit',museum:'Museum',natural_place:'Naturort',other:'Ort zum Entdecken'},
    en:{city:'City',landmark:'Landmark',museum:'Museum',natural_place:'Natural place',other:'Place to discover'},
    es:{city:'Ciudad',landmark:'Monumento',museum:'Museo',natural_place:'Lugar natural',other:'Lugar por descubrir'},
    fr:{city:'Ville',landmark:'Monument',museum:'Musée',natural_place:'Site naturel',other:'Lieu à découvrir'},
    it:{city:'Città',landmark:'Monumento',museum:'Museo',natural_place:'Luogo naturale',other:'Luogo da scoprire'},
    nl:{city:'Stad',landmark:'Bezienswaardigheid',museum:'Museum',natural_place:'Natuurgebied',other:'Plek om te ontdekken'}
  }
  return (labels[lang] || labels.en)[type] || (labels[lang] || labels.en).other
}
function renderRelatedCards(items, lang) {
  return items.map(item => {
    const photo = destinationPhotoIndex.photos?.[item.id]
    const image = photo ? '<img src="' + escapeHtml(photo.src) + '" alt="" loading="lazy" decoding="async" width="6000" height="4000"><span class="related-photo-credit">Photo: ' + escapeHtml(photo.author) + ' · <a href="' + escapeHtml(photo.filePage) + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + escapeHtml(photo.licenseUrl) + '" target="_blank" rel="license noopener noreferrer">' + escapeHtml(photo.license) + '</a></span>' : ''
    return '<article class="related-item"><a class="related-card" href="/' + lang + escapeHtml(item.route) + '"><span class="related-copy"><strong>' + escapeHtml(item.name) + '</strong><span class="related-type">' + escapeHtml(typeLabel(item.type, lang)) + '</span><span class="related-distance">' + escapeHtml(LANGS[lang].distance) + ' ' + escapeHtml(item.distance_km) + ' km</span></span>' + (photo ? '<span class="related-media">' + image.split('<span class="related-photo-credit">')[0] + '</span>' : '') + '</a>' + (photo ? '<span class="related-credit">' + image.split('<span class="related-photo-credit">')[1].replace('</span>', '') + '</span>' : '') + '</article>'
  }).join('')
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Stadtschlaining</span></nav>'
  const jsonLd = [
    { '@context':'https://schema.org', '@type':'City', name:'Stadtschlaining', containedInPlace:{ '@type':'AdministrativeArea', name:t.region }, description:t.description, url:canonical, geo:{ '@type':'GeoCoordinates', latitude:47.32388, longitude:16.27835 } },
    { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:[
      { '@type':'ListItem', position:1, name:t.country, item:SITE+'/'+lang+COUNTRY_PATH },
      { '@type':'ListItem', position:2, name:t.region, item:SITE+'/'+lang+REGION_PATH },
      { '@type':'ListItem', position:3, name:'Stadtschlaining', item:canonical }
    ]}
  ]
  const relations = await getDestinationRelations(DESTINATION_ID)
  const related = relations?.[lang] || []
  const relatedCards = renderRelatedCards(related, lang)
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;margin-bottom:26px}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.related{padding:38px clamp(22px,5.5vw,90px);border-top:1px solid #263647}.related h2{font:700 clamp(22px,3vw,32px) Manrope,sans-serif;color:#f4f1e9;margin:8px 0}.related p{color:#aab8c2;line-height:1.7;max-width:760px}.related-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px;margin:22px 0}.related-item{min-width:0}.related-card{display:flex;align-items:stretch;justify-content:space-between;gap:12px;min-height:116px;padding:13px;border:1px solid #34495b;border-radius:8px;background:#142437;color:#eef2f4;text-decoration:none}.related-card:focus-visible{outline:2px solid #f2a65a;outline-offset:3px}.related-copy{display:flex;min-width:0;flex:1;flex-direction:column;justify-content:center;gap:7px}.related-copy strong{font:650 15px Manrope,sans-serif;overflow-wrap:anywhere}.related-type,.related-distance{font-size:12px;color:#aab8c2}.related-distance{color:#e5a45f;font-family:'DM Mono',monospace}.related-media{flex:0 0 34%;max-width:180px;min-width:100px;display:flex;align-items:center}.related-media img{display:block;width:100%;height:100px;object-fit:cover;border-radius:5px}.related-credit{display:block;padding:5px 3px 0;color:#8798a5;font-size:10px;line-height:1.5}.related-credit a{color:#d5ae80;text-decoration:none}.region-back{display:inline-block;margin-top:12px;color:#f2b36e;text-decoration:none;font-weight:700}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:620px){.related-grid{grid-template-columns:1fr}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="eyebrow">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Stadtschlaining</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async" width="${PHOTO.width}" height="${PHOTO.height}"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang==='cs'?'Zpět na Europe Explorer':lang==='de'?'Zurück zu Europe Explorer':lang==='en'?'Back to Europe Explorer':lang==='es'?'Volver a Europe Explorer':lang==='fr'?'Retour à Europe Explorer':lang==='it'?'Torna a Europe Explorer':'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type':'text/html; charset=utf-8', 'cache-control':'public, max-age=300, s-maxage=1800', 'x-content-type-options':'nosniff' } })
}
