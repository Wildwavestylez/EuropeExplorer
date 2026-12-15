import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/leibnitz'
const DESTINATION_ID = 'at-leibnitz'
const CENTER = { lat: '46.781637', lon: '15.539059', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/steiermark'
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Leibnitz_-_Schloss_Seggau_%28a%29.JPG/3840px-Leibnitz_-_Schloss_Seggau_%28a%29.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Leibnitz_-_Schloss_Seggau_%28a%29.JPG',
  author: 'C.Stadler/Bwag',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 3840,
  height: 2201
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Štýrsko",
    "title": "Leibnitz – historické srdce jižního Štýrska a Schloss Seggau | Europe Explorer",
    "description": "Objevte Leibnitz: středověký Hauptplatz, staré osídlení Frauenbergu, římskou Flavia Solva a zámek Schloss Seggau.",
    "kicker": "Město na prahu jižního štýrského vinařského kraje",
    "lead": "Leibnitz spojuje středověké tržiště, starší keltské a římské dědictví i výraznou siluetu zámku Schloss Seggau nad městem.",
    "support": "Další zajímavosti z Leibnitz a okolí postupně doplňujeme na mapu Europe Exploreru.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Od středověkého tržiště k jižní bráně Štýrska",
    "factLabel": "Věděli jste?",
    "fact": "Jméno Lipnizza, z něhož se vyvinul dnešní název Leibnitz, je písemně doloženo už roku 970.",
    "imageAlt": "Zámek Schloss Seggau na kopci nad Leibnitzem, s městem a krajinou jižního Štýrska v pozadí.",
    "story": "Leibnitz leží na staré křižovatce cest mezi Murou a Sulmou, v krajině, kterou lidé obývali dávno před vznikem dnešního města. Jméno Lipnizza se objevuje už v listině z roku 970, ale tržní osada pod salcburským hradem vznikla až v první polovině 12. století. Její tržiště se proměnilo v dnešní Hauptplatz, dlouhé náměstí, které dodnes tvoří srdce města. Na nedalekém Frauenbergu stálo keltské oppidum a v sousední Wagně se rozkládalo římské město Flavia Solva, jež získalo městská práva kolem roku 70 za císaře Vespasiana. Výš nad Leibnitzem se zvedá Schloss Seggau: salcburští arcibiskupové zde ve 12. století vybudovali hrad a roku 1218 se stal sídlem štýrských biskupů. Tržní Leibnitz byl povýšen na město až roku 1913."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Steiermark",
    "title": "Leibnitz – historisches Zentrum der Südsteiermark und Schloss Seggau | Europe Explorer",
    "description": "Entdecken Sie Leibnitz: den mittelalterlichen Hauptplatz, keltische und römische Spuren sowie das Schloss Seggau über der Stadt.",
    "kicker": "Stadt am Eingang zur südsteirischen Weinlandschaft",
    "lead": "Leibnitz verbindet einen mittelalterlichen Marktplatz, keltisches und römisches Erbe sowie die markante Silhouette von Schloss Seggau über der Stadt.",
    "support": "Weitere Sehenswürdigkeiten in Leibnitz und Umgebung ergänzen wir nach und nach auf der Europe-Explorer-Karte.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Vom mittelalterlichen Markt zum Zentrum der Südsteiermark",
    "factLabel": "Schon gewusst?",
    "fact": "Der Name „Lipnizza“, aus dem sich Leibnitz entwickelte, ist bereits 970 urkundlich belegt.",
    "imageAlt": "Schloss Seggau auf dem Hügel über Leibnitz, mit der Stadt und der südsteirischen Landschaft im Hintergrund.",
    "story": "Leibnitz liegt zwischen Mur und Sulm in einer seit der Antike besiedelten Landschaft. Der Name „Lipnizza“ erscheint bereits 970 in einer Urkunde; der Markt unter der Burg der Salzburger Erzbischöfe entstand jedoch erst in der ersten Hälfte des 12. Jahrhunderts. Aus seinem Marktplatz entwickelte sich der heutige Hauptplatz, der bis heute das Zentrum der Stadt bildet. Auf dem nahen Frauenberg lag ein keltisches Oppidum, während sich im benachbarten Wagna die Römerstadt Flavia Solva ausbreitete. Sie erhielt um 70 n. Chr. unter Kaiser Vespasian das Stadtrecht. Über Leibnitz erhebt sich Schloss Seggau: Die Salzburger Erzbischöfe errichteten hier im 12. Jahrhundert eine Burg; 1218 wurde sie zum Sitz der steirischen Bischöfe. Der Markt Leibnitz selbst wurde erst 1913 zur Stadt erhoben."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Styria",
    "title": "Leibnitz – historic heart of southern Styria and Schloss Seggau | Europe Explorer",
    "description": "Discover Leibnitz: its medieval main square, Celtic and Roman heritage, and the hilltop Schloss Seggau overlooking the town.",
    "kicker": "A town at the gateway to southern Styria’s wine country",
    "lead": "Leibnitz brings together a medieval marketplace, traces of Celtic and Roman settlement, and the distinctive Schloss Seggau rising above the town.",
    "support": "We are gradually adding more places of interest in Leibnitz and its surroundings to the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "From medieval marketplace to the heart of southern Styria",
    "factLabel": "Did you know?",
    "fact": "The name “Lipnizza”, from which Leibnitz developed, is documented as early as 970.",
    "imageAlt": "Schloss Seggau on the hill above Leibnitz, with the town and southern Styrian landscape in the background.",
    "story": "Leibnitz lies between the Mur and Sulm rivers in a long-settled landscape. Its name appears in a charter of 970 as “Lipnizza”, but the market settlement beneath the Salzburg archbishops’ castle emerged only in the first half of the twelfth century. Its marketplace became today’s Hauptplatz, still the heart of the town. Nearby Frauenberg was once the site of a Celtic oppidum, while the neighbouring community of Wagna grew around the Roman town of Flavia Solva. Under Emperor Vespasian, Flavia Solva received town rights around AD 70. Above Leibnitz stands Schloss Seggau: the Salzburg archbishops built a castle here in the twelfth century, and in 1218 it became the seat of the bishops of Seckau. Leibnitz itself remained a market town until it was raised to city status in 1913."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Estiria",
    "title": "Leibnitz – corazón histórico del sur de Estiria y Schloss Seggau | Europe Explorer",
    "description": "Descubre Leibnitz: su plaza medieval, el legado celta y romano y el castillo Schloss Seggau sobre la ciudad.",
    "kicker": "Una ciudad a las puertas de la región vinícola del sur de Estiria",
    "lead": "Leibnitz reúne un mercado medieval, vestigios de asentamientos celtas y romanos y la silueta de Schloss Seggau sobre la ciudad.",
    "support": "Estamos incorporando poco a poco más lugares de interés de Leibnitz y sus alrededores al mapa de Europe Explorer.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Del mercado medieval al corazón del sur de Estiria",
    "factLabel": "¿Sabías que…?",
    "fact": "El nombre «Lipnizza», del que deriva Leibnitz, aparece documentado ya en el año 970.",
    "imageAlt": "El castillo Schloss Seggau en la colina sobre Leibnitz, con la ciudad y el paisaje del sur de Estiria al fondo.",
    "story": "Leibnitz se encuentra entre los ríos Mur y Sulm, en un territorio habitado desde antiguo. Su nombre aparece en un documento de 970 como «Lipnizza», pero el mercado situado bajo el castillo de los arzobispos de Salzburgo no nació hasta la primera mitad del siglo XII. Aquel mercado dio origen al actual Hauptplatz, la plaza que sigue siendo el corazón de la ciudad. En el cercano Frauenberg existió un oppidum celta, mientras que en la vecina Wagna se extendía la ciudad romana de Flavia Solva. Esta obtuvo derechos urbanos hacia el año 70 d. C., bajo el emperador Vespasiano. Sobre Leibnitz se alza Schloss Seggau: los arzobispos de Salzburgo construyeron allí un castillo en el siglo XII y, en 1218, se convirtió en sede de los obispos de Seckau. Leibnitz no obtuvo el rango de ciudad hasta 1913."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Styrie",
    "title": "Leibnitz – cœur historique de la Styrie méridionale et château de Seggau | Europe Explorer",
    "description": "Découvrez Leibnitz : sa place médiévale, son héritage celte et romain et le château de Seggau qui domine la ville.",
    "kicker": "Une ville aux portes du vignoble de Styrie méridionale",
    "lead": "Leibnitz associe une place de marché médiévale, des traces d’occupations celtes et romaines et la silhouette du château de Seggau au-dessus de la ville.",
    "support": "Nous ajoutons progressivement d’autres lieux à découvrir à Leibnitz et dans ses environs sur la carte Europe Explorer.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Du marché médiéval au cœur de la Styrie méridionale",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le nom « Lipnizza », à l’origine de Leibnitz, est attesté dans un document dès 970.",
    "imageAlt": "Le château de Seggau sur la colline dominant Leibnitz, avec la ville et le paysage de Styrie méridionale à l’arrière-plan.",
    "story": "Leibnitz se situe entre la Mur et la Sulm, dans un paysage habité depuis l’Antiquité. Son nom apparaît dès 970 dans un acte sous la forme « Lipnizza », mais le marché établi sous le château des archevêques de Salzbourg ne voit le jour que dans la première moitié du XIIe siècle. Il donne naissance à l’actuelle Hauptplatz, longue place qui demeure le cœur de la ville. Le Frauenberg voisin accueillait un oppidum celte, tandis que la localité voisine de Wagna abritait la ville romaine de Flavia Solva. Celle-ci obtient le statut de ville vers 70 apr. J.-C., sous l’empereur Vespasien. Au-dessus de Leibnitz se dresse le château de Seggau : construit au XIIe siècle par les archevêques de Salzbourg, il devient en 1218 le siège des évêques de Seckau. Leibnitz n’accède au rang de ville qu’en 1913."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Stiria",
    "title": "Leibnitz – cuore storico della Stiria meridionale e Schloss Seggau | Europe Explorer",
    "description": "Scopri Leibnitz: la piazza medievale, le tracce celtiche e romane e il castello Schloss Seggau che domina la città.",
    "kicker": "Una città alle porte della regione vinicola della Stiria meridionale",
    "lead": "Leibnitz unisce un mercato medievale, testimonianze di insediamenti celtici e romani e la sagoma di Schloss Seggau sulla collina sopra la città.",
    "support": "Stiamo aggiungendo gradualmente alla mappa di Europe Explorer altri luoghi da scoprire a Leibnitz e nei dintorni.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Dal mercato medievale al cuore della Stiria meridionale",
    "factLabel": "Lo sapevi?",
    "fact": "Il nome «Lipnizza», da cui deriva Leibnitz, è attestato in un documento già nel 970.",
    "imageAlt": "Il castello Schloss Seggau sulla collina sopra Leibnitz, con la città e il paesaggio della Stiria meridionale sullo sfondo.",
    "story": "Leibnitz sorge tra i fiumi Mur e Sulm, in un territorio abitato fin dall’antichità. Il suo nome compare già nel 970 in un documento nella forma «Lipnizza», ma il mercato sotto il castello degli arcivescovi di Salisburgo nacque soltanto nella prima metà del XII secolo. Da quel mercato si sviluppò l’odierna Hauptplatz, la piazza che ancora oggi è il cuore della città. Sul vicino Frauenberg sorgeva un oppidum celtico, mentre nella vicina Wagna si estendeva la città romana di Flavia Solva, che ottenne i diritti cittadini intorno al 70 d.C. sotto l’imperatore Vespasiano. Sopra Leibnitz domina Schloss Seggau: gli arcivescovi di Salisburgo vi costruirono un castello nel XII secolo e nel 1218 divenne sede dei vescovi di Seckau. Leibnitz ottenne il titolo di città soltanto nel 1913."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Stiermarken",
    "title": "Leibnitz – historisch hart van Zuid-Stiermarken en Schloss Seggau | Europe Explorer",
    "description": "Ontdek Leibnitz: het middeleeuwse marktplein, Keltische en Romeinse sporen en Schloss Seggau op de heuvel boven de stad.",
    "kicker": "Een stad aan de poort van het wijnland van Zuid-Stiermarken",
    "lead": "Leibnitz verenigt een middeleeuws marktplein, sporen van Keltische en Romeinse bewoning en het markante Schloss Seggau boven de stad.",
    "support": "We voegen geleidelijk meer bezienswaardigheden in Leibnitz en omgeving toe aan de kaart van Europe Explorer.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Van middeleeuwse marktplaats tot het hart van Zuid-Stiermarken",
    "factLabel": "Wist je dat?",
    "fact": "De naam ‘Lipnizza’, waaruit Leibnitz is ontstaan, staat al in een oorkonde uit 970.",
    "imageAlt": "Schloss Seggau op de heuvel boven Leibnitz, met de stad en het landschap van Zuid-Stiermarken op de achtergrond.",
    "story": "Leibnitz ligt tussen de rivieren Mur en Sulm, in een al lang bewoond landschap. De naam ‘Lipnizza’ duikt op in een oorkonde uit 970, maar de marktnederzetting onder het kasteel van de aartsbisschoppen van Salzburg ontstond pas in de eerste helft van de twaalfde eeuw. De marktplaats groeide uit tot het huidige Hauptplatz, nog altijd het hart van de stad. Op de nabijgelegen Frauenberg lag ooit een Keltisch oppidum; in het naburige Wagna ontwikkelde zich de Romeinse stad Flavia Solva. Onder keizer Vespasianus kreeg Flavia Solva rond 70 na Christus stadsrechten. Boven Leibnitz ligt Schloss Seggau: de aartsbisschoppen van Salzburg bouwden hier in de twaalfde eeuw een burcht, die in 1218 de zetel van de bisschoppen van Seckau werd. Leibnitz zelf kreeg pas in 1913 de status van stad."
  }
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Leibnitz</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Leibnitz', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 46.781637, longitude: 15.539059 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Leibnitz', item: canonical }
    ] }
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
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Leibnitz</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
