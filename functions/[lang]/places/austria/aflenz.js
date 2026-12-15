import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/aflenz'
const DESTINATION_ID = 'at-aflenz'
const CENTER = { lat: '47.544815', lon: '15.240219', zoom: '16' }
const SUPPORTED = ["cs","de","en","es","fr","it","nl"]
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/steiermark'
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/e/ee/Parish_church_St._Peter%2C_Aflenz.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Parish_church_St._Peter,_Aflenz.jpg",
  "author": "Herzi Pinki",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
  "width": 3008,
  "height": 2000
}
function escapeHtml(value = '') { return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]) }
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Štýrsko",
    "title": "Aflenz – gotický kostel sv. Petra a horské klimatické lázně | Europe Explorer",
    "description": "Poznejte Aflenz ve Štýrsku: pozdně gotický kostel sv. Petra, historický karner a tradici klimatických lázní pod Hochschwabem.",
    "kicker": "Historické městečko pod masivem Hochschwab",
    "lead": "V Aflenz se nad historickým jádrem zvedá pozdně gotický kostel sv. Petra s věží z 15. století. Místo si získalo jméno také jako klimatické lázně na jižním úpatí Hochschwabu.",
    "support": "Prozkoumejte kostel sv. Petra, staré centrum i horskou krajinu Aflenzu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Aflenz na mapě",
    "storyTitle": "Od středověkého centra údolí ke klimatickým lázním",
    "factLabel": "Věděli jste?",
    "fact": "Aflenz získal status vzdušných lázní v roce 1920 a titul heilklimatischer Höhenluftkurort v roce 1979.",
    "imageAlt": "Pozdně gotický farní kostel sv. Petra v Aflenz Kurort se štíhlou věží a přilehlým karnerem.",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti bez ohledu na státní hranice.",
    "distance": "cca",
    "back": "Zpět do Štýrska",
    "tag": "MAPA OBJEVOVÁNÍ",
    "story": "Aflenz se připomíná roku 1025 pod jménem Avelniz. Roku 1103 přešlo údolí pod opatství St. Lambrecht a Aflenz se stal duchovním i správním centrem okolí. Farní práva měl už roku 1066. Kostel sv. Petra získal pozdně gotickou podobu v 15. století: věž nese letopočet 1451 a chór byl dokončen roku 1471. Vedle stojí karner s horní kaplí vysvěcenou roku 1517. Tržní právo z roku 1458 podpořilo obchod. Od konce 19. století přijížděli hosté do chráněné kotliny pod Hochschwabem na letní pobyty. Roku 1920 získal Aflenz status vzdušných lázní a v roce 1979 označení klimatických horských lázní. Dnešní obec vznikla roku 2015 spojením Aflenz Kurort a Aflenz-Land. Historické jádro tak spojuje středověké dědictví s tradicí horského odpočinku."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Steiermark",
    "title": "Aflenz – gotische Pfarrkirche St. Peter und Höhenluftkurort | Europe Explorer",
    "description": "Entdecken Sie Aflenz in der Steiermark: die spätgotische Pfarrkirche St. Peter, das Beinhaus und die Kurtradition am Hochschwab.",
    "kicker": "Historischer Markt am Fuß des Hochschwab",
    "lead": "Über dem historischen Ortskern von Aflenz erhebt sich die spätgotische Pfarrkirche St. Peter mit ihrem Turm aus dem 15. Jahrhundert. Bekannt wurde der Ort auch als heilklimatischer Kurort am Hochschwab.",
    "support": "Entdecken Sie die Pfarrkirche St. Peter, den alten Ortskern und die Berglandschaft von Aflenz auf der Europe-Explorer-Karte.",
    "cta": "Aflenz auf der Karte entdecken",
    "storyTitle": "Vom mittelalterlichen Talzentrum zum Höhenluftkurort",
    "factLabel": "Schon gewusst?",
    "fact": "Aflenz erhielt 1920 das Prädikat Luftkurort und 1979 die Auszeichnung als heilklimatischer Höhenluftkurort.",
    "imageAlt": "Die spätgotische Pfarrkirche St. Peter in Aflenz Kurort mit ihrem schlanken Turm und dem benachbarten Beinhaus.",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen anderen Ziele nach Luftlinienentfernung, unabhängig von Staatsgrenzen.",
    "distance": "ca.",
    "back": "Zurück in die Steiermark",
    "tag": "ENTDECKUNGSKARTE",
    "story": "Aflenz wird 1025 erstmals als „Avelniz“ erwähnt. 1103 kam das Tal an das Stift St. Lambrecht, und Aflenz wurde zum Mittelpunkt der Umgebung. Die Pfarrkirche zum heiligen Petrus erhielt ihre spätgotische Gestalt im 15. Jahrhundert: Der Turm trägt die Jahreszahl 1451, der Chor wurde 1471 vollendet. Daneben steht ein Beinhaus mit gotischer Oberkapelle, die 1517 geweiht wurde. Seit dem späten 19. Jahrhundert kamen Sommergäste in das geschützte Becken am Südhang des Hochschwab. 1920 wurde Aflenz zum Luftkurort erklärt, 1979 folgte das Prädikat eines heilklimatischen Höhenluftkurorts. Die heutige Marktgemeinde entstand 2015 durch den Zusammenschluss von Aflenz Kurort und Aflenz-Land. So verbindet der Ort mittelalterliches Erbe mit Bergurlaub."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Styria",
    "title": "Aflenz – Gothic St Peter’s Church and a mountain health resort | Europe Explorer",
    "description": "Discover Aflenz in Styria: its late-Gothic St Peter’s Church, historic charnel house and spa heritage beneath the Hochschwab.",
    "kicker": "A historic market town beneath the Hochschwab",
    "lead": "The late-Gothic Church of St Peter rises above Aflenz’s historic centre, its tower dating from the fifteenth century. The town is also known for its long tradition as a climatic health resort beneath the Hochschwab.",
    "support": "Explore St Peter’s Church, the historic centre and Aflenz’s mountain setting with the Europe Explorer map.",
    "cta": "Explore Aflenz on the map",
    "storyTitle": "From a medieval valley centre to a mountain health resort",
    "factLabel": "Did you know?",
    "fact": "Aflenz was recognised as an air spa in 1920 and as a therapeutic high-altitude climatic resort in 1979.",
    "imageAlt": "The late-Gothic parish church of St Peter in Aflenz Kurort, with its slender tower and adjoining charnel house.",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of national borders.",
    "distance": "approx.",
    "back": "Back to Styria",
    "tag": "DISCOVERY MAP",
    "story": "Aflenz is first recorded in 1025 as “Avelniz”. In 1103 the valley passed to St Lambrecht Abbey, and Aflenz became a spiritual and administrative centre. The church of St Peter took on its late-Gothic form in the fifteenth century: the tower bears the date 1451 and the choir was completed in 1471. Beside it stands a charnel house with a Gothic upper chapel consecrated in 1517. From the late nineteenth century, visitors came to the sheltered basin on the southern slopes of the Hochschwab. Aflenz became an air spa in 1920 and received the title of a therapeutic high-altitude resort in 1979. The present municipality was formed in 2015 by merging Aflenz Kurort and Aflenz-Land. Its historic centre connects medieval heritage with mountain recreation."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Estiria",
    "title": "Aflenz – iglesia gótica de San Pedro y balneario de montaña | Europe Explorer",
    "description": "Descubre Aflenz, en Estiria: la iglesia gótica tardía de San Pedro, su osario histórico y la tradición termal al pie del Hochschwab.",
    "kicker": "Un histórico pueblo de mercado bajo el Hochschwab",
    "lead": "La iglesia gótica tardía de San Pedro domina el centro histórico de Aflenz con su torre del siglo XV. El lugar también es conocido por su tradición como balneario climático al pie del Hochschwab.",
    "support": "Explora la iglesia de San Pedro, el casco histórico y el paisaje montañoso de Aflenz en el mapa de Europe Explorer.",
    "cta": "Explorar Aflenz en el mapa",
    "storyTitle": "De centro medieval del valle a balneario de montaña",
    "factLabel": "¿Sabías que…?",
    "fact": "Aflenz fue reconocido como balneario de aire en 1920 y como estación climática terapéutica de montaña en 1979.",
    "imageAlt": "La iglesia parroquial gótica tardía de San Pedro en Aflenz Kurort, con su esbelta torre y el osario contiguo.",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los otros ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras nacionales.",
    "distance": "aprox.",
    "back": "Volver a Estiria",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "story": "Aflenz aparece por primera vez en un documento de 1025 con el nombre de «Avelniz». En 1103 el valle pasó al monasterio de St. Lambrecht y Aflenz se convirtió en centro espiritual y administrativo. La iglesia de San Pedro adquirió su forma gótica tardía en el siglo XV: la torre lleva la fecha de 1451 y el coro se terminó en 1471. Junto al templo se conserva un osario con capilla gótica superior, consagrada en 1517. Desde finales del siglo XIX llegaron visitantes a la cuenca protegida del Hochschwab. Aflenz fue reconocido como balneario de aire en 1920 y como estación climática de montaña en 1979. El municipio actual nació en 2015 al unir Aflenz Kurort y Aflenz-Land. Su centro histórico reúne memoria medieval y descanso alpino."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Styrie",
    "title": "Aflenz – église gothique Saint-Pierre et station climatique alpine | Europe Explorer",
    "description": "Découvrez Aflenz en Styrie : l’église gothique Saint-Pierre, son ossuaire historique et la tradition thermale au pied du Hochschwab.",
    "kicker": "Un bourg historique au pied du Hochschwab",
    "lead": "L’église gothique tardive Saint-Pierre domine le centre historique d’Aflenz avec sa tour du XVe siècle. La localité est également connue pour sa tradition de station climatique au pied du Hochschwab.",
    "support": "Explorez l’église Saint-Pierre, le vieux centre et le paysage montagnard d’Aflenz sur la carte Europe Explorer.",
    "cta": "Explorer Aflenz sur la carte",
    "storyTitle": "Du centre médiéval de la vallée à la station climatique",
    "factLabel": "Le saviez-vous ?",
    "fact": "Aflenz fut reconnu comme station climatique en 1920, puis comme station climatique thérapeutique d’altitude en 1979.",
    "imageAlt": "L’église paroissiale gothique tardive Saint-Pierre à Aflenz Kurort, avec sa tour élancée et l’ossuaire voisin.",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières nationales.",
    "distance": "env.",
    "back": "Retour en Styrie",
    "tag": "CARTE DE DÉCOUVERTE",
    "story": "Aflenz apparaît dans un document de 1025 sous le nom d’« Avelniz ». En 1103, la vallée passa à l’abbaye de St. Lambrecht et le lieu devint un centre spirituel et administratif. L’église Saint-Pierre prit sa forme gothique tardive au XVe siècle : sa tour porte la date de 1451 et le chœur fut achevé en 1471. À côté se trouve un ossuaire doté d’une chapelle gothique supérieure consacrée en 1517. Dès la fin du XIXe siècle, les visiteurs séjournèrent dans le bassin abrité du Hochschwab. Aflenz fut reconnu comme station climatique en 1920, puis comme station climatique d’altitude en 1979. La commune actuelle fut créée en 2015 par la réunion d’Aflenz Kurort et d’Aflenz-Land. Son cœur historique associe héritage médiéval et séjour à la montagne."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Stiria",
    "title": "Aflenz – chiesa gotica di San Pietro e località climatica alpina | Europe Explorer",
    "description": "Scopri Aflenz in Stiria: la chiesa tardogotica di San Pietro, l’ossario storico e la tradizione termale ai piedi dell’Hochschwab.",
    "kicker": "Un borgo storico ai piedi dell’Hochschwab",
    "lead": "La chiesa tardogotica di San Pietro domina il centro storico di Aflenz con la sua torre del XV secolo. La località è nota anche per la tradizione climatica e termale ai piedi dell’Hochschwab.",
    "support": "Esplora la chiesa di San Pietro, il centro storico e il paesaggio montano di Aflenz con la mappa Europe Explorer.",
    "cta": "Esplora Aflenz sulla mappa",
    "storyTitle": "Da centro medievale della valle a località climatica alpina",
    "factLabel": "Lo sapevi?",
    "fact": "Aflenz fu riconosciuta località climatica nel 1920 e stazione climatica terapeutica d’alta quota nel 1979.",
    "imageAlt": "La chiesa parrocchiale tardogotica di San Pietro ad Aflenz Kurort, con la torre slanciata e l’ossario adiacente.",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, senza considerare i confini nazionali.",
    "distance": "ca.",
    "back": "Torna in Stiria",
    "tag": "MAPPA DI SCOPERTA",
    "story": "Aflenz compare per la prima volta in un documento del 1025 con il nome «Avelniz». Nel 1103 la valle passò all’abbazia di St. Lambrecht e il luogo divenne un centro spirituale e amministrativo. La chiesa di San Pietro assunse la forma tardogotica nel XV secolo: la torre reca la data 1451 e il coro fu completato nel 1471. Accanto sorge un ossario con cappella gotica superiore consacrata nel 1517. Dalla fine dell’Ottocento i visitatori trascorrevano l’estate nella conca riparata dell’Hochschwab. Aflenz fu riconosciuta località climatica nel 1920 e ottenne il titolo di stazione climatica terapeutica d’alta quota nel 1979. Il comune attuale nacque nel 2015 dall’unione di Aflenz Kurort e Aflenz-Land. Il centro storico unisce memoria medievale e soggiorno alpino."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Stiermarken",
    "title": "Aflenz – gotische Sint-Petruskerk en bergkuuroord | Europe Explorer",
    "description": "Ontdek Aflenz in Stiermarken: de laatgotische Sint-Petruskerk, het historische ossuarium en de kuurtraditie aan de voet van het Hochschwabmassief.",
    "kicker": "Een historisch marktstadje onder het Hochschwabmassief",
    "lead": "De laatgotische Sint-Petruskerk torent boven het historische centrum van Aflenz uit; de kerktoren dateert uit de vijftiende eeuw. Het dorp staat ook bekend om zijn lange traditie als heilklimatisch kuuroord aan de voet van het Hochschwabmassief.",
    "support": "Verken de Sint-Petruskerk, het historische centrum en het berglandschap van Aflenz met de kaart van Europe Explorer.",
    "cta": "Ontdek Aflenz op de kaart",
    "storyTitle": "Van middeleeuws dalcentrum tot bergkuuroord",
    "factLabel": "Wist je dat?",
    "fact": "Aflenz werd in 1920 erkend als luchtkuuroord en kreeg in 1979 de titel heilklimatisch hoogteluchtkuuroord.",
    "imageAlt": "De laatgotische parochiekerk Sint-Petrus in Aflenz Kurort, met haar slanke toren en het aangrenzende ossuarium.",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht andere dichtstbijzijnde bestemmingen in vogelvlucht, ongeacht landsgrenzen.",
    "distance": "ca.",
    "back": "Terug naar Stiermarken",
    "tag": "ONTDEKKINGSKAART",
    "story": "Aflenz wordt in een oorkonde uit 1025 voor het eerst genoemd als „Avelniz”. In 1103 ging het dal over naar de abdij St. Lambrecht en werd Aflenz een geestelijk en bestuurlijk centrum. De Sint-Petruskerk kreeg haar laatgotische vorm in de vijftiende eeuw: op de toren staat het jaartal 1451 en het koor werd in 1471 voltooid. Naast de kerk staat een ossuarium met gotische bovenkapel, ingewijd in 1517. Vanaf het einde van de negentiende eeuw kwamen zomergasten naar het beschutte bekken van het Hochschwabmassief. In 1920 werd Aflenz een luchtkuuroord; in 1979 volgde de titel heilklimatisch hoogteluchtkuuroord. De huidige gemeente ontstond in 2015 door de samenvoeging van Aflenz Kurort en Aflenz-Land. Het historische centrum verbindt middeleeuws erfgoed met bergvakanties."
  }
}
function mapUrl(lang) { return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString() }
export async function onRequestGet({ params }) {
 const lang = String(params.lang || '').toLowerCase()
 if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
 const t = LANGS[lang], canonical = SITE + '/' + lang + SLUG
 const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
 const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
 const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Aflenz</span></nav>'
 const jsonLd = [
  { '@context': 'https://schema.org', '@type': 'City', name: 'Aflenz', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.544815, longitude: 15.240219 } },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
   { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
   { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
   { '@type': 'ListItem', position: 3, name: 'Aflenz', item: canonical }
  ] }
 ]
 const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
 const html = `<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Aflenz</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back === 'Zurück in die Steiermark' ? 'Zurück zu Europe Explorer' : t.back === 'Back to Styria' ? 'Back to Europe Explorer' : t.back === 'Volver a Estiria' ? 'Volver a Europe Explorer' : t.back === 'Retour en Styrie' ? 'Retour à Europe Explorer' : t.back === 'Torna in Stiria' ? 'Torna a Europe Explorer' : t.back === 'Terug naar Stiermarken' ? 'Terug naar Europe Explorer' : 'Zpět na Europe Explorer')} ↗</a></footer>
</div></body></html>`
 return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
