import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/most'
const CENTER = { lat: '50.5075', lon: '13.6440', zoom: '14' }
const REPRESENTATIVE = { lat: 50.503066, lon: 13.64035 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/4/4e/Church_of_the_Annunciation_of_the_Virgin_Mary_%28Most%29.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Church_of_the_Annunciation_of_the_Virgin_Mary_(Most).jpg',
  author: 'Jan Suchý',
  license: 'Public domain',
  licenseUrl: 'https://commons.wikimedia.org/wiki/Commons:Licensing'
}
const COUNTRY = {
  cs: 'Česko', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const REGION = {
  cs: 'Severní Čechy', de: 'Nordböhmen', en: 'Northern Bohemia',
  es: 'Bohemia del Norte', fr: 'Bohême du Nord',
  it: 'Boemia settentrionale', nl: 'Noord-Bohemen'
}
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Most – město, které zachránilo svůj gotický kostel přesunem | Europe Explorer",
    "description": "Poznejte Most, město s neobyčejným příběhem zaniklého historického centra, těžby hnědého uhlí a gotického kostela přesunutého v roce 1975 o 841 metrů.",
    "kicker": "Město, jehož nejvzácnější památka se vydala na cestu",
    "lead": "Most má v českých dějinách neobvyklé místo: jeho staré centrum ustoupilo těžbě hnědého uhlí, ale pozdně gotický kostel Nanebevzetí Panny Marie se podařilo zachránit nevídaným způsobem – celý byl přesunut na nové místo.",
    "support": "Objevujte Most, jeho proměněnou krajinu i příběhy severních Čech na mapě Europe Exploreru.",
    "cta": "Prozkoumat na mapě",
    "back": "Zpět na Česko",
    "storyTitle": "Město, které se muselo přestěhovat – a kostel, který se přestěhoval s ním",
    "story": "Most vyrůstal na staré obchodní cestě přes mokřiny a přechody řeky Bíliny. Podle tradičního výkladu připomíná jeho jméno mosty, které pomáhaly překonávat zdejší podmáčenou krajinu. Ve středověku se z osady stalo královské město a jeho poloha pod hradem Hněvínem mu dávala význam na cestách mezi českým vnitrozemím a Saskem. Po ničivém požáru roku 1515 začala na místě staršího chrámu vyrůstat nová pozdně gotická stavba kostela Nanebevzetí Panny Marie. Její výstavba začala roku 1517 a postupně do ní pronikly také renesanční prvky. O několik století později však město zasáhl příběh, který změnil jeho podobu mnohem radikálněji než jakýkoli požár. Pod historickým Mostem ležela rozsáhlá ložiska hnědého uhlí a v roce 1964 padlo rozhodnutí staré město zlikvidovat. Zástavba postupně mizela a s ní i velká část architektonického dědictví. Kostel byl díky své mimořádné hodnotě zachráněn technicky odvážným řešením: v roce 1975 se jako celek posunul po kolejích na nové stanoviště. Dnešní Most je moderním městem v krajině, kterou výrazně proměnila těžba a následná obnova. Příběh přesunutého chrámu proto není jen technickou kuriozitou, ale také klíčem k pochopení ztraceného města a jeho identity.",
    "factLabel": "Věděli jste?",
    "fact": "V roce 1975 byl kostel Nanebevzetí Panny Marie přesunut o 841,1 metru. Jeho transport trval 646 hodin a stavba vážila přibližně 12 000 tun.",
    "imageAlt": "Pozdně gotický kostel Nanebevzetí Panny Marie v Mostě, zachycený u vodní plochy po svém přesunu"
  },
  "de": {
    "locale": "de_DE",
    "title": "Brüx (Most) – die Stadt mit der versetzten spätgotischen Kirche | Europe Explorer",
    "description": "Entdecken Sie Brüx (Most): eine Stadt, deren historisches Zentrum dem Braunkohleabbau wich und deren spätgotische Marienkirche 1975 um 841 Meter versetzt wurde.",
    "kicker": "Eine Stadt, deren bedeutendstes Denkmal auf Reisen ging",
    "lead": "Brüx nimmt in der tschechischen Geschichte einen ungewöhnlichen Platz ein: Die historische Altstadt musste dem Braunkohleabbau weichen, doch die spätgotische Marienkirche wurde auf spektakuläre Weise gerettet – das gesamte Bauwerk erhielt einen neuen Standort.",
    "support": "Entdecken Sie Brüx, seine verwandelte Landschaft und die Geschichten Nordböhmens auf der Europe-Explorer-Karte.",
    "cta": "Auf der Karte erkunden",
    "back": "Zurück nach Tschechien",
    "storyTitle": "Eine Stadt musste weichen – und ihre Kirche zog um",
    "story": "Brüx entstand an einer alten Handelsroute, die durch feuchtes Niederungsland und über Übergänge an der Bílina führte. Der tschechische Name Most bedeutet „Brücke“ und erinnert nach traditioneller Deutung an die Übergänge, die den Weg durch das sumpfige Gelände erleichterten. Im Mittelalter entwickelte sich die Siedlung zur königlichen Stadt. Unterhalb der Burg Hněvín lag sie an einer wichtigen Verbindung zwischen dem böhmischen Binnenland und Sachsen. Nach einem verheerenden Brand im Jahr 1515 begann 1517 der Bau der spätgotischen Mariä-Himmelfahrtskirche anstelle eines älteren Gotteshauses. Im Laufe der Zeit verband der Bau spätgotische Formen mit Renaissanceelementen. Jahrhunderte später veränderte der Braunkohleabbau das Schicksal der Stadt grundlegend. Unter der historischen Altstadt lagen große Kohlevorkommen; 1964 fiel die Entscheidung, das alte Brüx für den Bergbau aufzugeben. In den folgenden Jahren verschwand ein großer Teil der historischen Bebauung. Die wertvolle Kirche wurde jedoch durch ein außergewöhnliches Ingenieurprojekt gerettet: 1975 wurde das gesamte Gebäude auf Schienen an einen neuen Standort bewegt. Das heutige Most ist eine moderne Stadt in einer Landschaft, die Bergbau und anschließende Rekultivierung tief geprägt haben. Die versetzte Kirche ist deshalb nicht nur eine technische Besonderheit, sondern auch ein Schlüssel zum Verständnis der verlorenen Altstadt und der Identität von Brüx.",
    "factLabel": "Schon gewusst?",
    "fact": "1975 wurde die Mariä-Himmelfahrtskirche um 841,1 Meter versetzt. Der Transport dauerte 646 Stunden; das Bauwerk wog rund 12.000 Tonnen.",
    "imageAlt": "Die spätgotische Mariä-Himmelfahrtskirche in Most am Wasser, nach ihrer Versetzung"
  },
  "en": {
    "locale": "en_US",
    "title": "Most – the Czech town whose Gothic church was moved | Europe Explorer",
    "description": "Discover Most, where the historic town centre gave way to brown-coal mining and a remarkable late-Gothic church was moved 841 metres in 1975.",
    "kicker": "A town whose greatest landmark went on a journey",
    "lead": "Most has an unusual place in Czech history: its old centre gave way to brown-coal mining, but the late-Gothic Church of the Assumption was saved in an extraordinary way – the entire building was moved to a new site.",
    "support": "Explore Most, its transformed landscape and the stories of northern Bohemia on the Europe Explorer map.",
    "cta": "Explore on the map",
    "back": "Back to Czechia",
    "storyTitle": "A town was moved aside – and its church was moved too",
    "story": "Most grew along an old trading route crossing marshy ground and river passages around the Bílina. The Czech word most means “bridge” and is traditionally linked to the crossings that helped travellers pass through this wet landscape. In the Middle Ages the settlement became a royal town. Below Hněvín Castle, it occupied an important route between inland Bohemia and Saxony. After a devastating fire in 1515, construction began in 1517 on a new Church of the Assumption, replacing an earlier sanctuary. Its late-Gothic design gradually absorbed Renaissance features. Centuries later, however, the town faced a transformation on a far greater scale. Extensive brown-coal deposits lay beneath the historic centre, and in 1964 the decision was made to clear the old town for mining. Historic streets and buildings gradually disappeared. The church was saved because of its exceptional architectural value, through an engineering undertaking rarely seen on this scale: in 1975 the entire structure was moved along rails to a new location. Today’s Most is a modern town set in a landscape profoundly reshaped by mining and subsequent reclamation. The relocated church is therefore more than an engineering curiosity; it offers a way to understand the lost town and the identity that survives beyond it.",
    "factLabel": "Did you know?",
    "fact": "In 1975 the Church of the Assumption was moved 841.1 metres. The transport took 646 hours, and the building weighed about 12,000 tonnes.",
    "imageAlt": "The late-Gothic Church of the Assumption in Most, standing beside water after its relocation"
  },
  "es": {
    "locale": "es_ES",
    "title": "Most – la ciudad checa cuya iglesia gótica fue trasladada | Europe Explorer",
    "description": "Descubre Most, cuyo casco histórico cedió ante la minería del lignito y cuya extraordinaria iglesia tardogótica fue trasladada 841 metros en 1975.",
    "kicker": "La ciudad cuyo monumento más valioso emprendió un viaje",
    "lead": "Most ocupa un lugar singular en la historia checa: el casco antiguo tuvo que dejar paso a la minería del lignito, pero la iglesia tardogótica de la Asunción se salvó de una manera extraordinaria: el edificio entero fue trasladado a otro emplazamiento.",
    "support": "Explora Most, su paisaje transformado y las historias del norte de Bohemia en el mapa de Europe Explorer.",
    "cta": "Explorar en el mapa",
    "back": "Volver a Chequia",
    "storyTitle": "La ciudad tuvo que desaparecer y su iglesia cambió de lugar",
    "story": "Most creció junto a una antigua ruta comercial que atravesaba terrenos pantanosos y pasos sobre el río Bílina. La palabra checa most significa «puente» y, según la interpretación tradicional, recuerda los pasos que facilitaban el tránsito por aquel paisaje húmedo. En la Edad Media, el asentamiento se convirtió en ciudad real. A los pies del castillo de Hněvín ocupaba una ruta importante entre el interior de Bohemia y Sajonia. Tras un devastador incendio en 1515, en 1517 comenzó la construcción de una nueva iglesia de la Asunción en el lugar de un templo anterior. Su arquitectura tardogótica incorporó gradualmente elementos renacentistas. Siglos después, la minería del lignito cambió radicalmente el destino de la ciudad. Bajo el casco histórico se extendían importantes yacimientos y en 1964 se decidió despejar la antigua ciudad para explotar el carbón. Durante los años siguientes desapareció gran parte de sus calles y edificios históricos. La iglesia se salvó por su extraordinario valor arquitectónico gracias a una operación de ingeniería excepcional: en 1975 el edificio completo fue desplazado sobre raíles hasta una nueva ubicación. El Most actual es una ciudad moderna en un paisaje profundamente transformado por la minería y su posterior recuperación. Por eso, la iglesia trasladada no es solo una curiosidad técnica, sino también una puerta para comprender la ciudad perdida y la identidad que permanece.",
    "factLabel": "¿Sabías que…?",
    "fact": "En 1975, la iglesia de la Asunción fue trasladada 841,1 metros. El transporte duró 646 horas y el edificio pesaba unas 12.000 toneladas.",
    "imageAlt": "La iglesia tardogótica de la Asunción en Most, junto al agua después de su traslado"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Most – la ville tchèque dont l’église gothique a été déplacée | Europe Explorer",
    "description": "Découvrez Most : son centre historique a cédé la place à l’exploitation du lignite, tandis que son église gothique tardive a été déplacée de 841 mètres en 1975.",
    "kicker": "Une ville dont le monument emblématique a pris la route",
    "lead": "Most occupe une place singulière dans l’histoire tchèque : son ancien centre a dû céder devant l’exploitation du lignite, mais l’église gothique tardive de l’Assomption a été sauvée d’une manière exceptionnelle – l’édifice entier a été déplacé.",
    "support": "Explorez Most, son paysage transformé et les histoires de la Bohême du Nord sur la carte Europe Explorer.",
    "cta": "Explorer sur la carte",
    "back": "Retour en Tchéquie",
    "storyTitle": "La ville a dû céder la place, et son église a déménagé",
    "story": "Most s’est développé le long d’une ancienne route commerciale traversant des terrains marécageux et des passages sur la Bílina. En tchèque, most signifie « pont » ; selon l’interprétation traditionnelle, le nom rappelle les ouvrages qui facilitaient la traversée de ces terres humides. Au Moyen Âge, le bourg devint une ville royale. Au pied du château de Hněvín, il occupait un axe important entre l’intérieur de la Bohême et la Saxe. Après un incendie dévastateur en 1515, la construction d’une nouvelle église de l’Assomption commença en 1517 à l’emplacement d’un sanctuaire plus ancien. Son architecture gothique tardive accueillit progressivement des éléments de la Renaissance. Des siècles plus tard, l’exploitation du lignite bouleversa le destin de la ville. D’importants gisements se trouvaient sous le centre historique et, en 1964, la décision fut prise de libérer l’ancien Most pour l’exploitation minière. Une grande partie des rues et des bâtiments historiques disparut au fil des années. L’église fut toutefois sauvée en raison de sa valeur architecturale exceptionnelle, grâce à une opération d’ingénierie remarquable : en 1975, l’édifice entier fut déplacé sur des rails vers un nouvel emplacement. Le Most actuel est une ville moderne dans un paysage profondément transformé par l’extraction minière puis par sa réhabilitation. L’église déplacée est donc bien plus qu’une curiosité technique : elle permet de comprendre la ville disparue et l’identité qui lui survit.",
    "factLabel": "Le saviez-vous ?",
    "fact": "En 1975, l’église de l’Assomption a été déplacée de 841,1 mètres. Le transport a duré 646 heures et l’édifice pesait environ 12 000 tonnes.",
    "imageAlt": "L’église gothique tardive de l’Assomption à Most, près de l’eau après son déplacement"
  },
  "it": {
    "locale": "it_IT",
    "title": "Most – la città ceca con la chiesa gotica trasferita | Europe Explorer",
    "description": "Scopri Most: il centro storico lasciò spazio all’estrazione della lignite, mentre la straordinaria chiesa tardogotica fu trasferita di 841 metri nel 1975.",
    "kicker": "La città il cui monumento più prezioso si mise in viaggio",
    "lead": "Most occupa un posto insolito nella storia ceca: il suo centro antico dovette lasciare spazio all’estrazione della lignite, ma la chiesa tardogotica dell’Assunzione fu salvata in modo eccezionale: l’intero edificio venne trasferito in un’altra sede.",
    "support": "Esplora Most, il suo paesaggio trasformato e le storie della Boemia settentrionale sulla mappa di Europe Explorer.",
    "cta": "Esplora sulla mappa",
    "back": "Torna in Cechia",
    "storyTitle": "La città dovette lasciare il posto alla miniera, e la chiesa si trasferì",
    "story": "Most si sviluppò lungo un’antica via commerciale che attraversava terreni paludosi e passaggi sul fiume Bílina. In ceco most significa «ponte» e, secondo l’interpretazione tradizionale, il nome ricorda i ponti che rendevano possibile attraversare questo paesaggio umido. Nel Medioevo l’insediamento divenne una città regia. Ai piedi del castello di Hněvín occupava un’importante via di collegamento tra l’interno della Boemia e la Sassonia. Dopo un devastante incendio nel 1515, nel 1517 iniziò la costruzione di una nuova chiesa dell’Assunzione sul luogo di un santuario precedente. L’architettura tardogotica accolse gradualmente anche elementi rinascimentali. Secoli dopo, l’estrazione della lignite cambiò radicalmente il destino della città. Sotto il centro storico si trovavano vasti giacimenti e nel 1964 fu presa la decisione di demolire la vecchia città per consentire l’attività mineraria. Negli anni successivi scomparve gran parte delle strade e degli edifici storici. La chiesa fu però salvata per il suo eccezionale valore architettonico grazie a un’impresa ingegneristica straordinaria: nel 1975 l’intero edificio venne spostato su rotaie verso una nuova sede. L’odierna Most è una città moderna in un paesaggio profondamente trasformato dall’attività mineraria e dalla successiva riqualificazione. La chiesa trasferita è quindi molto più di una curiosità tecnica: aiuta a comprendere la città perduta e l’identità che ancora sopravvive.",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 1975 la chiesa dell’Assunzione fu trasferita di 841,1 metri. Il trasporto durò 646 ore e l’edificio pesava circa 12.000 tonnellate.",
    "imageAlt": "La chiesa tardogotica dell’Assunzione a Most, accanto all’acqua dopo il trasferimento"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Most – de Tsjechische stad waarvan de gotische kerk werd verplaatst | Europe Explorer",
    "description": "Ontdek Most: het historische centrum maakte plaats voor bruinkoolwinning, maar de bijzondere laatgotische Maria-Hemelvaartkerk werd in 1975 841 meter verplaatst.",
    "kicker": "Een stad waarvan het belangrijkste monument op reis ging",
    "lead": "Most neemt een bijzondere plaats in de Tsjechische geschiedenis in: het oude centrum moest wijken voor bruinkoolwinning, maar de laatgotische Maria-Hemelvaartkerk werd op uitzonderlijke wijze gered – het volledige gebouw kreeg een nieuwe plek.",
    "support": "Ontdek Most, het veranderde landschap en de verhalen van Noord-Bohemen op de kaart van Europe Explorer.",
    "cta": "Verken op de kaart",
    "back": "Terug naar Tsjechië",
    "storyTitle": "De stad moest wijken – en de kerk verhuisde mee",
    "story": "Most ontwikkelde zich langs een oude handelsroute door moerassig laagland en overgangen bij de rivier de Bílina. Het Tsjechische woord most betekent ‘brug’ en verwijst volgens de traditionele uitleg naar de bruggen die reizigers door dit natte landschap hielpen. In de middeleeuwen groeide de nederzetting uit tot een koninklijke stad. Aan de voet van kasteel Hněvín lag zij op een belangrijke route tussen het binnenland van Bohemen en Saksen. Na een verwoestende brand in 1515 begon in 1517 de bouw van een nieuwe Maria-Hemelvaartkerk op de plaats van een oudere kerk. Het laatgotische ontwerp kreeg in de loop der tijd ook renaissance-elementen. Eeuwen later veranderde de bruinkoolwinning het lot van de stad ingrijpend. Onder het historische centrum lagen grote bruinkoolvoorraden en in 1964 werd besloten de oude stad te ruimen voor de mijnbouw. In de jaren daarna verdwenen veel historische straten en gebouwen. De kerk werd vanwege haar uitzonderlijke architectonische waarde gered met een technisch buitengewone operatie: in 1975 werd het volledige gebouw over rails naar een nieuwe locatie verplaatst. Het huidige Most is een moderne stad in een landschap dat diepgaand is veranderd door mijnbouw en het daaropvolgende herstel. De verplaatste kerk is daarom meer dan een technisch curiosum; zij helpt het verdwenen centrum en de blijvende identiteit van Most te begrijpen.",
    "factLabel": "Wist je dat?",
    "fact": "In 1975 werd de Maria-Hemelvaartkerk 841,1 meter verplaatst. Het transport duurde 646 uur en het gebouw woog ongeveer 12.000 ton.",
    "imageAlt": "De laatgotische Maria-Hemelvaartkerk in Most, naast het water na de verplaatsing"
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
  const lang = SUPPORTED.includes(String(params.lang || '').toLowerCase()) ? String(params.lang).toLowerCase() : null
  if (!lang) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const region = regionRegistry.regions.find(item => item.id === 'cz-north-bohemia')
  const regionIsLinkable = region && region.record_status === 'active' &&
    ['source_implemented', 'published'].includes(region.publication_status) &&
    region.source_file && region.route && region.supported_languages.includes(lang)
  const regionUrl = regionIsLinkable ? SITE + '/' + lang + region.route : null
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
    ...(regionIsLinkable ? [{ '@type': 'ListItem', position: 2, name: REGION[lang], item: regionUrl }] : []),
    { '@type': 'ListItem', position: regionIsLinkable ? 3 : 2, name: 'Most', item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Most', alternateName: ['Brüx'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Ústecký kraj, Czechia' }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: REPRESENTATIVE.lat, longitude: REPRESENTATIVE.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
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
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span>${regionIsLinkable ? '<a href="/' + lang + region.route + '">' + escapeHtml(REGION[lang]) + '</a><span aria-hidden="true">›</span>' : ''}<span aria-current="page">Most</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Most</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1790" height="1204" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
