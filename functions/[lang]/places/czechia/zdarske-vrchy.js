import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/zdarske-vrchy'
const DESTINATION_ID = 'cz-zdarske-vrchy'
const CENTER = { lat: '49.659183055556', lon: '15.997618888889', zoom: '10' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/e/e1/%C5%BD%C4%8F%C3%A1rsk%C3%A9_vrchy%2C_CZ170702-070.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:%C5%BD%C4%8F%C3%A1rsk%C3%A9_vrchy,_CZ170702-070.jpg',
  author: 'Josef Kreuz (PEPan)',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const LANGS = {
  cs: {
    locale: 'cs_CZ', title: 'Žďárské vrchy – krajina skal, lesů a rašelinišť | Europe Explorer',
    description: 'Poznejte Žďárské vrchy, chráněnou krajinnou oblast s Devíti skalami, rašeliništi, rybníky a prameny pěti řek.',
    kicker: 'Chráněná krajinná oblast · Českomoravská vrchovina',
    headline: 'Krajina lesních hřbetů, skal a pramenišť',
    lead: 'Žďárské vrchy nejsou jen vrcholem Devět skal. Je to pestrá krajina lesů, mokřadů, rybníků a starých vesnic, kde se příroda po staletí potkává s lidskou prací.',
    support: 'Mapa Europe Exploreru vám pomůže objevovat horské hřbety, přírodní zajímavosti i sídla rozesetá v celé chráněné oblasti.',
    cta: 'Prozkoumat na mapě', storyTitle: 'Krajina, kterou společně utvářely příroda a lidé',
    factLabel: 'Věděli jste?', fact: 'CHKO Žďárské vrchy chrání 50 maloplošných území – čtyři národní přírodní rezervace, deset přírodních rezervací a 36 přírodních památek.',
    imageAlt: 'Pohled z Malinské skály přes zalesněné hřbety a údolí Žďárských vrchů',
    back: 'Zpět na Vysočinu',
    story: 'Žďárské vrchy patří k nejzachovalejším částem Českomoravské vrchoviny. Chráněná krajinná oblast o rozloze 709 km² byla vyhlášena v roce 1970 a chrání krajinu, v níž se střídají zalesněné hřbety, skalní výchozy, rašeliniště, mokřadní louky a stovky rybníků. Nejvyšším bodem je Devět skal s výškou 836,3 metru; jeho rulové bloky modeloval mráz během čtvrtohor. Pramení tu Sázava, Svratka, Oslava, Chrudimka i Doubrava a evropské rozvodí rozděluje zdejší vody mezi Severní a Černé moře. Současný ráz krajiny však nevytvořila jen příroda. Ve 13. a 14. století ji začali osidlovat kolonisté podporovaní šlechtou a mnichy žďárského kláštera. Pastviny, kamenice, sklářství, železářství a rybníkářství postupně utvářely mozaiku, která je dodnes hlavním kouzlem tohoto kraje.'
  },
  de: {
    locale: 'de_DE', title: 'Žďárské vrchy (Saarer Berge) – Wälder, Felsen und Moore | Europe Explorer',
    description: 'Entdecken Sie die Žďárské vrchy mit dem Felsgipfel Devět skal, Mooren, Teichen und den Quellen mehrerer Flüsse.',
    kicker: 'Landschaftsschutzgebiet · Böhmisch-Mährische Höhe',
    headline: 'Eine Landschaft aus Wäldern, Felsen und Mooren',
    lead: 'Die Žďárské vrchy sind mehr als der Gipfel Devět skal. Wälder, Feuchtgebiete, Teiche und alte Dörfer bilden eine Kulturlandschaft, in der Natur und menschliche Arbeit seit Jahrhunderten zusammenwirken.',
    support: 'Die Europe-Explorer-Karte hilft Ihnen, Höhenzüge, Natursehenswürdigkeiten und Orte im gesamten Schutzgebiet zu entdecken.',
    cta: 'Auf der Karte entdecken', storyTitle: 'Eine Landschaft, von Natur und Menschen geprägt',
    factLabel: 'Schon gewusst?', fact: 'Das Schutzgebiet umfasst 50 kleinere Schutzgebiete: vier nationale Naturreservate, zehn Naturreservate und 36 Naturdenkmäler.',
    imageAlt: 'Blick von der Malinská skála über bewaldete Höhenzüge und Täler der Žďárské vrchy',
    back: 'Zurück nach Vysočina',
    story: 'Die Žďárské vrchy gehören zu den am besten erhaltenen Landschaften der Böhmisch-Mährischen Höhe. Das 709 km² große Landschaftsschutzgebiet wurde 1970 ausgewiesen und bewahrt bewaldete Höhenzüge, Felsen, Moore, Feuchtwiesen und Teiche. Der höchste Punkt ist der 836,3 Meter hohe Devět skal mit seinen vom Frost geformten Gneisfelsen. Hier entspringen Flüsse wie Sázava, Svratka und Chrudimka. Die europäische Wasserscheide teilt die Gewässer zwischen Nord- und Schwarzem Meer. Das Landschaftsbild ist jedoch nicht allein natürlichen Ursprungs. Im 13. und 14. Jahrhundert wurde die Gegend durch Adlige und Mönche des Klosters Žďár besiedelt. Weiden, steinige Feldraine, Glashütten, Eisenhämmer und Teichwirtschaft formten jene Kulturlandschaft, die den Charakter der Region bis heute prägt.'
  },
  en: {
    locale: 'en_GB', title: 'Žďár Hills – forests, rock formations and peatlands | Europe Explorer',
    description: 'Explore the Žďár Hills, a protected landscape of rocky ridges, peat bogs, ponds and the summit of Devět skal.',
    kicker: 'Protected Landscape Area · Bohemian-Moravian Highlands',
    headline: 'A landscape of wooded ridges, rock and water',
    lead: 'The Žďár Hills are more than the summit of Devět skal. They are a varied landscape of forests, wetlands, ponds and old villages, shaped over centuries by both nature and people.',
    support: 'The Europe Explorer map helps you explore the hills, natural landmarks and settlements throughout the protected area.',
    cta: 'Explore on the map', storyTitle: 'A landscape shaped by nature and people',
    factLabel: 'Did you know?', fact: 'The protected area contains 50 smaller nature reserves: four national nature reserves, ten nature reserves and 36 natural monuments.',
    imageAlt: 'View from Malinská skála across wooded ridges and valleys in the Žďár Hills',
    back: 'Back to Vysočina',
    story: 'The Žďár Hills are among the best-preserved landscapes of the Bohemian-Moravian Highlands. Designated a protected landscape area in 1970, the 709-square-kilometre region is a mosaic of wooded ridges, rocky outcrops, peat bogs, wet meadows and ponds. Its highest point is Devět skal, at 836.3 metres, where frost shaped formations in the local gneiss. Rivers including the Sázava, Svratka and Chrudimka rise here. The main European watershed crosses the hills, sending water towards both the North Sea and the Black Sea. People also shaped this landscape. During the 13th and 14th centuries, local nobles and monks from Žďár Monastery encouraged settlement. Pastures, stone field boundaries, glassmaking, ironworking and fishpond farming created the distinctive countryside visitors see today.'
  },
  es: {
    locale: 'es_ES', title: 'Colinas de Žďár – bosques, rocas y turberas | Europe Explorer',
    description: 'Descubre las colinas de Žďár, un espacio protegido con formaciones rocosas, turberas, estanques y la cima de Devět skal.',
    kicker: 'Área paisajística protegida · Tierras Altas de Bohemia y Moravia',
    headline: 'Un paisaje de bosques, rocas y aguas',
    lead: 'Las colinas de Žďár son mucho más que la cima de Devět skal. Bosques, humedales, estanques y pueblos antiguos forman un paisaje donde naturaleza y trabajo humano conviven desde hace siglos.',
    support: 'El mapa de Europe Explorer permite descubrir las crestas, los lugares naturales y los pueblos de toda el área protegida.',
    cta: 'Explorar en el mapa', storyTitle: 'Un paisaje modelado por la naturaleza y las personas',
    factLabel: '¿Sabías que…?', fact: 'El área protegida reúne 50 espacios naturales menores: cuatro reservas naturales nacionales, diez reservas naturales y 36 monumentos naturales.',
    imageAlt: 'Vista desde Malinská skála sobre los bosques y valles de las colinas de Žďár',
    back: 'Volver a Vysočina',
    story: 'Las colinas de Žďár forman uno de los paisajes mejor conservados de las Tierras Altas de Bohemia y Moravia. Declarada área paisajística protegida en 1970, esta región de 709 km² reúne crestas boscosas, rocas, turberas, prados húmedos y estanques. Su punto más alto es Devět skal, con 836,3 metros, donde las heladas modelaron bloques de gneis. Aquí nacen varios ríos, entre ellos el Sázava, el Svratka y el Chrudimka. La divisoria continental europea atraviesa las colinas y separa las aguas que fluyen hacia el mar del Norte y el mar Negro. El paisaje actual también es obra humana: en los siglos XIII y XIV, nobles y monjes del monasterio de Žďár impulsaron el poblamiento. Pastos, lindes de piedra, vidrio, hierro y estanques dieron forma a este mosaico rural que aún define la región.'
  },
  fr: {
    locale: 'fr_FR', title: 'Collines de Žďár – forêts, rochers et tourbières | Europe Explorer',
    description: 'Explorez les collines de Žďár, un paysage protégé de crêtes rocheuses, de tourbières, d’étangs et du sommet de Devět skal.',
    kicker: 'Paysage protégé · Hautes Terres de Bohême-Moravie',
    headline: 'Un paysage de forêts, de rochers et d’eaux',
    lead: 'Les collines de Žďár ne se résument pas au sommet de Devět skal. Forêts, zones humides, étangs et vieux villages composent un paysage façonné depuis des siècles par la nature et les habitants.',
    support: 'La carte Europe Explorer vous aide à découvrir les crêtes, les sites naturels et les villages de toute la zone protégée.',
    cta: 'Explorer sur la carte', storyTitle: 'Un paysage façonné par la nature et les hommes',
    factLabel: 'Le saviez-vous ?', fact: 'La zone protégée compte 50 petits espaces naturels protégés : quatre réserves naturelles nationales, dix réserves naturelles et 36 monuments naturels.',
    imageAlt: 'Vue depuis Malinská skála sur les crêtes boisées et les vallées des collines de Žďár',
    back: 'Retour en Vysočina',
    story: 'Les collines de Žďár comptent parmi les paysages les mieux préservés des Hautes Terres de Bohême-Moravie. Classé paysage protégé en 1970, ce territoire de 709 km² associe crêtes boisées, rochers, tourbières, prairies humides et étangs. Son point culminant est Devět skal, à 836,3 mètres, où le gel a sculpté des blocs de gneiss. Plusieurs rivières prennent leur source ici, notamment la Sázava, la Svratka et la Chrudimka. La ligne de partage des eaux européenne traverse la région et dirige les cours d’eau vers la mer du Nord ou la mer Noire. L’homme a également façonné ces paysages. Aux XIIIe et XIVe siècles, nobles et moines du monastère de Žďár encouragèrent le peuplement. Pâturages, murets de pierre, verreries, forges et étangs ont créé cette mosaïque rurale caractéristique.'
  },
  it: {
    locale: 'it_IT', title: 'Colli di Žďár – foreste, rocce e torbiere | Europe Explorer',
    description: 'Scopri i colli di Žďár, un paesaggio protetto tra creste rocciose, torbiere, stagni e la vetta di Devět skal.',
    kicker: 'Area paesaggistica protetta · Altopiani boemo-moravi',
    headline: 'Un paesaggio di boschi, rocce e sorgenti',
    lead: 'I colli di Žďár sono molto più della vetta di Devět skal. Foreste, zone umide, stagni e antichi villaggi compongono un paesaggio plasmato nei secoli dalla natura e dal lavoro umano.',
    support: 'La mappa Europe Explorer permette di esplorare i rilievi, i luoghi naturali e gli insediamenti dell’intera area protetta.',
    cta: 'Esplora sulla mappa', storyTitle: 'Un paesaggio plasmato dalla natura e dalle persone',
    factLabel: 'Lo sapevi?', fact: 'L’area protetta comprende 50 siti naturali minori: quattro riserve naturali nazionali, dieci riserve naturali e 36 monumenti naturali.',
    imageAlt: 'Veduta dalla Malinská skála sui crinali boscosi e sulle valli dei colli di Žďár',
    back: 'Torna alla Vysočina',
    story: 'I colli di Žďár sono tra i paesaggi meglio conservati degli Altopiani boemo-moravi. Dichiarata area paesaggistica protetta nel 1970, questa regione di 709 km² alterna dorsali boscose, rocce, torbiere, prati umidi e numerosi stagni. Il punto più alto è Devět skal, a 836,3 metri, dove il gelo ha modellato blocchi di gneiss. Qui nascono diversi fiumi, tra cui Sázava, Svratka e Chrudimka. La principale linea spartiacque europea attraversa i colli e divide le acque dirette verso il Mare del Nord e il Mar Nero. Anche l’uomo ha contribuito a creare il paesaggio attuale. Nei secoli XIII e XIV la colonizzazione fu promossa dalla nobiltà e dai monaci del monastero di Žďár. Pascoli, muretti di pietra, vetrerie, fucine e stagni hanno formato il mosaico rurale che ancora oggi caratterizza la regione.'
  },
  nl: {
    locale: 'nl_NL', title: 'Heuvels van Žďár – bossen, rotsen en veengebieden | Europe Explorer',
    description: 'Ontdek de heuvels van Žďár, een beschermd landschap met rotsruggen, veengebieden, vijvers en de top Devět skal.',
    kicker: 'Beschermd landschapsgebied · Boheems-Moravische Hooglanden',
    headline: 'Een landschap van bossen, rotsen en water',
    lead: 'De heuvels van Žďár zijn meer dan alleen de top Devět skal. Bossen, moerassen, vijvers en oude dorpen vormen een landschap waarin natuur en mens al eeuwenlang samenkomen.',
    support: 'De Europe Explorer-kaart helpt je de heuvelruggen, natuurgebieden en dorpen in het beschermde landschap te ontdekken.',
    cta: 'Verkennen op de kaart', storyTitle: 'Een landschap gevormd door natuur en mensen',
    factLabel: 'Wist je dat?', fact: 'Het beschermde gebied telt 50 kleinere natuurgebieden: vier nationale natuurreservaten, tien natuurreservaten en 36 natuurmonumenten.',
    imageAlt: 'Uitzicht vanaf Malinská skála over beboste heuvelruggen en valleien in de heuvels van Žďár',
    back: 'Terug naar Vysočina',
    story: 'De heuvels van Žďár behoren tot de best bewaarde landschappen van de Boheems-Moravische Hooglanden. Het beschermde landschapsgebied werd in 1970 ingesteld en beslaat 709 km² met beboste heuvelruggen, rotsen, veengebieden, natte graslanden en vijvers. Het hoogste punt is Devět skal, 836,3 meter hoog, waar vorst gneisrotsen vormde. Rivieren als de Sázava, Svratka en Chrudimka ontspringen hier. De Europese waterscheiding voert water naar de Noordzee en de Zwarte Zee. Ook mensen hebben het landschap gevormd. In de dertiende en veertiende eeuw stimuleerden adellijke families en monniken van het klooster van Žďár de ontginning. Weilanden, stenen perceelranden, glasblazerijen, ijzerbewerking en visvijvers vormden samen het cultuurlandschap dat de streek zijn karakter geeft.'
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character])
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({
    view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon,
    zoom: CENTER.zoom, lang
  }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) {
    return new Response('Not found', {
      status: 404,
      headers: { 'content-type': 'text/plain; charset=utf-8' }
    })
  }

  const t = LANGS[lang]
  const region = (regionRegistry.regions || []).find(item =>
    item.id === 'cz-vysocina' &&
    item.record_status === 'active' &&
    ['source_implemented', 'published'].includes(item.publication_status) &&
    item.route && item.supported_languages?.includes(lang) &&
    item.destination_ids?.includes(DESTINATION_ID)
  )
  const regionName = region?.localized_names?.[lang] || 'Vysočina'
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">'
  ).join('\n')
  const languageLinks = SUPPORTED.map(code =>
    '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
    (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>'
  ).join('')
  const breadcrumbHtml = '<nav class="crumb" aria-label="Breadcrumb">' +
    '<a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    (region
      ? '<a href="/' + lang + region.route + '">' + escapeHtml(regionName) + '</a>'
      : '<span>' + escapeHtml(regionName) + '</span>') +
    '<span aria-hidden="true">›</span><span aria-current="page">Žďárské vrchy</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Landform',
      name: 'Žďárské vrchy',
      alternateName: ['Saarer Berge', 'Žďár Hills'],
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 49.659183055556, longitude: 15.997618888889 },
      containedInPlace: [
        { '@type': 'AdministrativeArea', name: 'Vysočina Region, Czechia' },
        { '@type': 'AdministrativeArea', name: 'Pardubice Region, Czechia' }
      ]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: regionName, item: region ? SITE + '/' + lang + region.route : SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 3, name: 'Žďárské vrchy', item: canonical }
      ]
    }
  ]
  const html = \`<!doctype html><html lang="\${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>\${escapeHtml(t.title)}</title><meta name="description" content="\${escapeHtml(t.description)}"><link rel="canonical" href="\${canonical}"><link rel="alternate" hreflang="x-default" href="\${SITE}/en\${SLUG}">\${alternates}
<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="\${t.locale}"><meta property="og:title" content="\${escapeHtml(t.title)}"><meta property="og:description" content="\${escapeHtml(t.description)}"><meta property="og:url" content="\${canonical}"><meta property="og:image" content="\${PHOTO.src}"><meta property="og:image:alt" content="\${escapeHtml(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="\${PHOTO.src}"><meta name="twitter:image:alt" content="\${escapeHtml(t.imageAlt)}"><script type="application/ld+json">\${JSON.stringify(jsonLd).replace(/</g, '\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.headline{color:#f2a65a;font:600 clamp(16px,1.8vw,20px)/1.45 Manrope,sans-serif;margin:0 0 15px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">\${languageLinks}</nav></header>
<main><section class="hero">\${breadcrumbHtml}<div class="hero-grid"><div class="copy"><div class="kicker">\${escapeHtml(t.kicker)}</div><h1>Žďárské vrchy</h1><p class="headline">\${escapeHtml(t.headline)}</p><p class="lead">\${escapeHtml(t.lead)}</p><p class="map-support">\${escapeHtml(t.support)}</p><a class="cta" href="\${mapUrl(lang)}">\${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="\${PHOTO.src}" width="4759" height="2494" alt="\${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: \${PHOTO.author} · <a href="\${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="\${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">\${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">\${escapeHtml(t.storyTitle)}</h2><p>\${escapeHtml(t.story)}</p><div class="fact"><strong>\${escapeHtml(t.factLabel)}</strong> \${escapeHtml(t.fact)}</div></article></section>
\${await destinationDiscoveryHtml(lang, DESTINATION_ID)}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/\${lang}\${region?.route || '/places/czechia'}">\${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>\`
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
