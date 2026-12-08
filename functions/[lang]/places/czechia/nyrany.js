import { getDestinationRelations } from '../../../_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/nyrany'
const CENTER = { lat: '49.7112', lon: '13.2110', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/2/29/N%C3%BD%C5%99any%2C_kostel_%283%29.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:N%C3%BD%C5%99any,_kostel_(3).jpg',
  author: 'Palickap',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const REGION = {
  cs: 'Západní Čechy', de: 'Westböhmen', en: 'West Bohemia',
  es: 'Bohemia Occidental', fr: 'Bohême occidentale',
  it: 'Boemia occidentale', nl: 'West-Bohemen'
}
const COUNTRY = {
  cs: 'Česko', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Nýřany – město s hornickou minulostí nedaleko Plzně | Europe Explorer',
    description: 'Poznejte Nýřany, město na Plzeňsku, jehož podobu výrazně utvářelo černouhelné hornictví, průmysl a železnice.',
    kicker: 'Město, jehož příběh napsalo uhlí',
    lead: 'Kousek severozápadně od Plzně leží Nýřany, město, které vyrostlo z malé venkovské obce v důležité hornické a průmyslové centrum. Jeho tvář dodnes připomíná dobu, kdy se pod okolní krajinou dobývalo uhlí a železnice spojovala zdejší doly s širším světem.',
    support: 'Na mapě Europe Exploreru můžete prozkoumat Nýřany, jejich centrum i zajímavá místa v okolí.',
    cta: 'Prozkoumat Nýřany na mapě',
    storyTitle: 'Od venkovské obce k hornickému městu',
    story: 'Nýřany jsou poprvé písemně doloženy ve 13. století. Po dlouhá staletí zůstávaly menší zemědělskou obcí, zásadní proměnu však přinesl rozvoj těžby černého uhlí v plzeňské pánvi v 19. století. Nové doly přitahovaly pracovníky, rostla zástavba i význam železniční dopravy a z Nýřan se postupně stávalo průmyslové středisko. Rozvoj obce vyvrcholil povýšením na město roku 1892. Hornická minulost se propsala do místní identity, veřejných staveb i příběhů zdejších rodin. Dnešní Nýřany už nejsou důlním městem v někdejším smyslu, jejich historická vrstva je však stále čitelná v urbanismu i připomínkách práce generací horníků.',
    factLabel: 'Městský mezník:',
    fact: 'Nýřany získaly městský status v roce 1892, v době výrazného rozvoje těžby a průmyslu na Plzeňsku.',
    imageAlt: 'Kostel svatého Prokopa na Masarykově náměstí v Nýřanech',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_DE',
    title: 'Nýřany – Bergbaugeschichte nahe Pilsen | Europe Explorer',
    description: 'Entdecken Sie Nýřany bei Pilsen: eine Stadt, deren Entwicklung vom Steinkohlenbergbau, der Industrie und der Eisenbahn geprägt wurde.',
    kicker: 'Eine Stadt, deren Geschichte die Kohle schrieb',
    lead: 'Nordwestlich von Pilsen liegt Nýřany. Aus einer kleinen ländlichen Gemeinde entwickelte sich hier ein bedeutender Bergbau- und Industriestandort. Das Stadtbild erinnert noch heute an die Zeit, als unter der umliegenden Landschaft Kohle gefördert wurde und die Eisenbahn die Gruben mit der weiteren Region verband.',
    support: 'Die Karte von Europe Explorer zeigt Nýřany, das Stadtzentrum und interessante Orte in der Umgebung.',
    cta: 'Nýřany auf der Karte entdecken',
    storyTitle: 'Vom Dorf zur Bergbaustadt',
    story: 'Nýřany werden erstmals im 13. Jahrhundert schriftlich erwähnt. Über viele Jahrhunderte blieb der Ort eine kleinere landwirtschaftlich geprägte Gemeinde. Einen grundlegenden Wandel brachte im 19. Jahrhundert der Steinkohlenbergbau im Pilsener Becken. Neue Gruben zogen Arbeitskräfte an, die Bebauung nahm zu und der Eisenbahnverkehr gewann an Bedeutung. Nýřany entwickelten sich Schritt für Schritt zu einem industriellen Zentrum. 1892 wurde die Gemeinde zur Stadt erhoben. Die Bergbauvergangenheit prägte die lokale Identität, öffentliche Gebäude und die Familiengeschichten vieler Einwohner. Heute ist Nýřany keine Bergbaustadt mehr wie einst, doch diese historische Schicht bleibt im Stadtbild und in den Erinnerungen an die Arbeit mehrerer Generationen von Bergleuten sichtbar.',
    factLabel: 'Ein wichtiger Meilenstein:',
    fact: 'Nýřany erhielt 1892 das Stadtrecht – während des starken Aufschwungs von Bergbau und Industrie in der Region Pilsen.',
    imageAlt: 'St.-Prokop-Kirche am Masaryk-Platz in Nýřany',
    back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_US',
    title: 'Nýřany – a mining town near Plzeň | Europe Explorer',
    description: 'Discover Nýřany near Plzeň, a town shaped by coal mining, industrial growth and the railway.',
    kicker: 'A town whose story was shaped by coal',
    lead: 'Just northwest of Plzeň lies Nýřany, a town that grew from a small rural settlement into an important mining and industrial centre. Its character still recalls the era when coal was extracted beneath the surrounding countryside and the railway connected local pits with the wider region.',
    support: 'Explore Nýřany, its centre and interesting places nearby on the Europe Explorer map.',
    cta: 'Explore Nýřany on the map',
    storyTitle: 'From rural settlement to mining town',
    story: 'Nýřany are first documented in writing in the thirteenth century. For centuries they remained a small agricultural settlement, until coal mining in the Plzeň Basin transformed the area during the nineteenth century. New pits attracted workers, the built-up area expanded and railway transport became increasingly important. Nýřany gradually developed into an industrial centre and received town status in 1892. The mining era left a lasting mark on local identity, public buildings and the family histories of generations of residents. Nýřany are no longer a mining town in the former sense, but this industrial chapter remains part of their character. It can still be read in the urban fabric and in the memorials to the people whose work helped shape the town and the wider Plzeň region.',
    factLabel: 'A defining date:',
    fact: 'Nýřany became a town in 1892, during the rapid expansion of mining and industry around Plzeň.',
    imageAlt: 'Church of Saint Procopius on Masaryk Square in Nýřany',
    back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_ES',
    title: 'Nýřany – historia minera cerca de Plzeň | Europe Explorer',
    description: 'Descubre Nýřany, cerca de Plzeň, una localidad marcada por la minería del carbón, la industria y el ferrocarril.',
    kicker: 'Una ciudad cuya historia escribió el carbón',
    lead: 'Al noroeste de Plzeň se encuentra Nýřany, una localidad que pasó de ser una pequeña comunidad rural a convertirse en un importante centro minero e industrial. Su carácter aún recuerda la época en que se extraía carbón bajo el paisaje circundante y el ferrocarril conectaba las minas con la región.',
    support: 'Explora Nýřany, su centro y los lugares de interés cercanos en el mapa de Europe Explorer.',
    cta: 'Explorar Nýřany en el mapa',
    storyTitle: 'De pueblo rural a ciudad minera',
    story: 'Nýřany aparece por primera vez en documentos escritos en el siglo XIII. Durante siglos fue una pequeña comunidad agrícola, hasta que la minería del carbón en la cuenca de Plzeň transformó la zona durante el siglo XIX. Las nuevas minas atrajeron trabajadores, el núcleo urbano creció y el ferrocarril adquirió cada vez más importancia. Nýřany se convirtió gradualmente en un centro industrial y obtuvo el título de ciudad en 1892. La etapa minera dejó una huella duradera en la identidad local, los edificios públicos y las historias familiares de varias generaciones. Hoy Nýřany ya no es una ciudad minera como entonces, pero ese pasado sigue siendo visible en su trazado urbano y en los recuerdos del trabajo que contribuyó a transformar esta parte de Bohemia occidental.',
    factLabel: 'Una fecha clave:',
    fact: 'Nýřany obtuvo el rango de ciudad en 1892, durante la expansión de la minería y la industria en la región de Plzeň.',
    imageAlt: 'Iglesia de San Procopio en la plaza Masaryk de Nýřany',
    back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Nýřany – une ville minière près de Plzeň | Europe Explorer',
    description: 'Découvrez Nýřany, près de Plzeň, une ville façonnée par l’extraction du charbon, l’industrie et le chemin de fer.',
    kicker: 'Une ville dont le charbon a façonné l’histoire',
    lead: 'Au nord-ouest de Plzeň se trouve Nýřany, une ville qui est passée du statut de petit village rural à celui de centre minier et industriel important. Son caractère rappelle encore l’époque où l’on extrayait le charbon sous les paysages environnants et où le chemin de fer reliait les mines au reste de la région.',
    support: 'Explorez Nýřany, son centre et les lieux intéressants des environs sur la carte Europe Explorer.',
    cta: 'Explorer Nýřany sur la carte',
    storyTitle: 'Du village rural à la ville minière',
    story: 'Nýřany est mentionnée pour la première fois dans des documents écrits au XIIIe siècle. Pendant des siècles, la localité reste une petite communauté agricole. Le développement de l’extraction de la houille dans le bassin de Plzeň transforme profondément la région au XIXe siècle. Les nouvelles mines attirent des travailleurs, l’habitat s’étend et le chemin de fer prend une importance croissante. Nýřany devient progressivement un centre industriel et obtient le statut de ville en 1892. L’époque minière marque durablement l’identité locale, les bâtiments publics et les histoires des familles. Aujourd’hui, Nýřany n’est plus une ville minière au sens ancien du terme, mais cet héritage reste perceptible dans son urbanisme et dans la mémoire du travail de générations de mineurs qui ont contribué à façonner la région.',
    factLabel: 'Une date marquante :',
    fact: 'Nýřany a obtenu le statut de ville en 1892, pendant l’essor de l’industrie minière autour de Plzeň.',
    imageAlt: 'Église Saint-Procope sur la place Masaryk à Nýřany',
    back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_IT',
    title: 'Nýřany – una città mineraria vicino a Plzeň | Europe Explorer',
    description: 'Scopri Nýřany, vicino a Plzeň: una città segnata dalle miniere di carbone, dallo sviluppo industriale e dalla ferrovia.',
    kicker: 'Una città la cui storia è stata scritta dal carbone',
    lead: 'A nord-ovest di Plzeň si trova Nýřany, una città che da piccolo centro rurale è diventata un importante polo minerario e industriale. Il suo carattere ricorda ancora l’epoca in cui il carbone veniva estratto nel territorio circostante e la ferrovia collegava le miniere con il resto della regione.',
    support: 'Esplora Nýřany, il suo centro e i luoghi interessanti nei dintorni sulla mappa di Europe Explorer.',
    cta: 'Esplora Nýřany sulla mappa',
    storyTitle: 'Da villaggio rurale a città mineraria',
    story: 'Nýřany compare per la prima volta nelle fonti scritte nel XIII secolo. Per molti secoli rimase una piccola comunità agricola, fino a quando l’estrazione del carbone nel bacino di Plzeň trasformò la zona nel corso del XIX secolo. Le nuove miniere attirarono lavoratori, l’abitato si ampliò e il trasporto ferroviario acquistò sempre maggiore importanza. Nýřany divenne gradualmente un centro industriale e ottenne lo status di città nel 1892. L’epoca mineraria lasciò un segno duraturo nell’identità locale, negli edifici pubblici e nelle storie delle famiglie. Oggi Nýřany non è più una città mineraria come un tempo, ma questa eredità resta leggibile nel tessuto urbano e nella memoria del lavoro di generazioni di minatori.',
    factLabel: 'Una data fondamentale:',
    fact: 'Nýřany ottenne lo status di città nel 1892, durante la crescita dell’industria mineraria nella regione di Plzeň.',
    imageAlt: 'Chiesa di San Procopio in piazza Masaryk a Nýřany',
    back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Nýřany – mijnstad met een verleden bij Plzeň | Europe Explorer',
    description: 'Ontdek Nýřany bij Plzeň, een stad die gevormd werd door steenkoolwinning, industrie en de spoorweg.',
    kicker: 'Een stad waarvan het verhaal door steenkool werd gevormd',
    lead: 'Ten noordwesten van Plzeň ligt Nýřany, een stad die uitgroeide van een kleine landelijke nederzetting tot een belangrijk mijnbouw- en industriecentrum. Het karakter herinnert nog aan de tijd waarin onder het omliggende landschap steenkool werd gewonnen en de spoorweg de mijnen met de regio verbond.',
    support: 'Verken Nýřany, het centrum en interessante plaatsen in de omgeving op de kaart van Europe Explorer.',
    cta: 'Ontdek Nýřany op de kaart',
    storyTitle: 'Van landelijk dorp tot mijnstad',
    story: 'Nýřany wordt voor het eerst schriftelijk vermeld in de dertiende eeuw. Eeuwenlang bleef het een kleine agrarische nederzetting, totdat de steenkoolwinning in het bekken van Plzeň de streek in de negentiende eeuw ingrijpend veranderde. Nieuwe mijnen trokken arbeiders aan, de bebouwing breidde zich uit en het spoorvervoer werd steeds belangrijker. Nýřany groeide geleidelijk uit tot een industrieel centrum en kreeg in 1892 de status van stad. De mijnbouwperiode drukte een blijvend stempel op de lokale identiteit, openbare gebouwen en familiegeschiedenissen. Tegenwoordig is Nýřany geen mijnstad meer zoals vroeger, maar het industriële verleden blijft zichtbaar in het stadsbeeld en in de herinnering aan generaties mijnwerkers die deze streek mede vormgaven.',
    factLabel: 'Een belangrijk jaartal:',
    fact: 'Nýřany kreeg in 1892 de status van stad, tijdens de sterke groei van mijnbouw en industrie rond Plzeň.',
    imageAlt: 'Sint-Procopiuskerk aan het Masarykplein in Nýřany',
    back: 'Terug naar Europe Explorer'
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

async function relatedHtml(lang) {
  const t = await getDestinationRelations('cz-nyrany')
  const items = t?.[lang] ?? []
  if (!items.length) return ''
  const heading = { cs: 'Pokračujte v objevování Evropy', de: 'Europa weiter entdecken', en: 'Keep exploring Europe', es: 'Sigue descubriendo Europa', fr: 'Continuez à découvrir l’Europe', it: 'Continua a scoprire l’Europa', nl: 'Ontdek verder in Europa' }[lang]
  const intro = { cs: 'Osm nejbližších dalších destinací podle přímé vzdálenosti.', de: 'Die acht nächstgelegenen weiteren Ziele nach Luftlinie.', en: 'The eight closest other destinations by straight-line distance.', es: 'Los otros ocho destinos más cercanos en línea recta.', fr: 'Les huit autres destinations les plus proches à vol d’oiseau.', it: 'Le altre otto destinazioni più vicine in linea d’aria.', nl: 'De acht dichtstbijzijnde andere bestemmingen in vogelvlucht.' }[lang]
  return '<section class="related"><h2>' + escapeHtml(heading) + '</h2><p>' + escapeHtml(intro) + '</p><div class="cards">' + items.map(item => '<a class="destination-card" href="/' + lang + escapeHtml(item.route) + '"><strong>' + escapeHtml(item.name) + '</strong><span>' + escapeHtml(item.type.replace(/_/g, ' ')) + ' · ' + item.distance_km + ' km</span></a>').join('') + '</div></section>'
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404 })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a><span>›</span><a href="/' + lang + '/places/czechia/west-bohemia">' + escapeHtml(REGION[lang]) + '</a><span>›</span><span aria-current="page">Nýřany</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Nýřany', containedInPlace: { '@type': 'AdministrativeArea', name: 'Plzeň Region' }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
      { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + '/places/czechia/west-bohemia' },
      { '@type': 'ListItem', position: 3, name: 'Nýřany', item: canonical }
    ]}
  ]
  const related = await relatedHtml(lang)
  const html = `<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.languages{display:flex;gap:3px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace}.languages a.active{color:#f2a65a;background:#263647}.hero{padding:46px clamp(24px,8vw,130px) 50px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:30px;color:#f2a65a;font:11px 'DM Mono',monospace}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(320px,.95fr);gap:clamp(30px,5vw,72px);align-items:center}.copy{max-width:850px}.kicker{color:#9aabb7;font:11px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;margin-bottom:18px}.hero h1{font:650 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-2px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:24px}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}.story{max-width:1180px;margin:auto;padding:58px 28px 66px}.story h2,.related h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p,.related p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.related{max-width:1180px;margin:auto;padding:0 28px 58px}.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px}.destination-card{display:flex;flex-direction:column;gap:8px;padding:18px;border:1px solid #34495b;border-radius:12px;background:#142437;color:#eef2f4;text-decoration:none}.destination-card span{color:#aab8c2;font-size:12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;color:#81919d;font:10px 'DM Mono',monospace}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}}@media(max-width:600px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:34px 22px 38px}.cta{width:100%}.story{padding:38px 22px}.related{padding:0 22px 44px}.foot{flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER</span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Nýřany</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="5184" height="3888" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Foto: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${related}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
