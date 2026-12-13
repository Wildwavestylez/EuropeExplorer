import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const ID = 'sk-duklianske-bojiste'
const SLUG = '/places/slovakia/duklianske-bojiste'
const REGION_ID = 'sk-presov-region'
const PARENT = { id: 'sk-svidnik', route: '/places/slovakia/svidnik', names: { cs: 'Svidník', de: 'Svidník', en: 'Svidník', es: 'Svidník', fr: 'Svidník', it: 'Svidník', nl: 'Svidník' } }
const CENTER = { lat: '49.414698', lon: '21.699983', zoom: '16' }
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Dukelsk%C3%BD_pam%C3%A4tn%C3%ADk_%28by_Pudelek%29.jpg/1280px-Dukelsk%C3%BD_pam%C3%A4tn%C3%ADk_%28by_Pudelek%29.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Dukelsk%C3%BD_pam%C3%A4tn%C3%ADk_(by_Pudelek).jpg",
  "author": "Pudelek",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Slovensko', de: 'Slowakei', en: 'Slovakia', es: 'Eslovaquia',
  fr: 'Slovaquie', it: 'Slovacchia', nl: 'Slowakije'
}
const T = {
  "cs": {
    "locale": "cs_SK",
    "name": "Duklianske bojiště a památník",
    "title": "Duklianske bojiště a památník – paměť Karpatsko-dukelské operace | Europe Explorer",
    "description": "Poznejte Duklianské bojiště a památník u Vyšného Komárniku: vojenský hřbitov, 28metrový monument, kolonádu i krajinu bojů roku 1944.",
    "kicker": "Pohraniční krajina, která uchovává paměť roku 1944",
    "lead": "V horském pohraničí u Dukelského průsmyku připomíná monumentální památník jednu z nejvýznamnějších vojenských operací na území Slovenska. Okolní krajina dodnes nese stopy bojů, které na podzim 1944 změnily osudy tohoto regionu.",
    "support": "Prozkoumejte památník, vojenský hřbitov a okolní pamětní místa přímo na mapě Europe Exploreru.",
    "cta": "Prozkoumat bojiště na mapě",
    "storyTitle": "Dukla – památník zasazený do krajiny",
    "factLabel": "Věděli jste?",
    "fact": "Památník československého armádního sboru měří 28 metrů a byl postaven v roce 1949.",
    "imageAlt": "Památník československého armádního sboru na Dukle s vojenským hřbitovem a okolní zelení",
    "back": "Zpět na průvodce Svidníkem",
    "sourceLabel": "Oficiální informace",
    "tourismLabel": "Turistické informace",
    "story": "Duklianské bojiště leží v horském pohraničí severovýchodního Slovenska, kde se na podzim 1944 odehrála Karpatsko-dukelská operace. Jejím cílem bylo překonat karpatský průsmyk a otevřít cestu na pomoc Slovenskému národnímu povstání. Boje proměnily okolní svahy, vesnice i lesy v rozsáhlou válečnou krajinu. Dominantou pietního areálu je 28 metrů vysoký památník československého armádního sboru, vybudovaný roku 1949 podle návrhu architekta Jána Gruse. Obklopuje jej vojenský hřbitov a kolonáda s bronzovými deskami se jmény padlých. Širší expozice pokračuje od Kapišové k polské hranici: připomíná ji vojenská technika, obnovená opevnění i bunkry. Dukla proto není jediným pomníkem, ale krajinou paměti, v níž se setkává historie, příroda a tiché připomenutí lidských osudů."
  },
  "de": {
    "locale": "de_SK",
    "name": "Schlachtfeld und Denkmal am Dukla-Pass",
    "title": "Schlachtfeld und Denkmal am Dukla-Pass – Gedenkstätte in der Slowakei | Europe Explorer",
    "description": "Entdecken Sie das Schlachtfeld am Dukla-Pass mit dem Denkmal des tschechoslowakischen Armeekorps, Soldatenfriedhof und Freilichtausstellung.",
    "kicker": "Eine Grenzlandschaft, die an das Jahr 1944 erinnert",
    "lead": "Im Gebirge an der slowakisch-polnischen Grenze erinnert ein monumentales Denkmal an eine der bedeutendsten Militäroperationen auf slowakischem Boden. Die Landschaft trägt bis heute Spuren der Kämpfe, die die Region im Herbst 1944 prägten.",
    "support": "Entdecken Sie das Denkmal, den Soldatenfriedhof und die Gedenkorte der Umgebung auf der Europe-Explorer-Karte.",
    "cta": "Schlachtfeld auf der Karte entdecken",
    "storyTitle": "Dukla – ein Denkmal inmitten der Landschaft",
    "factLabel": "Schon gewusst?",
    "fact": "Das Denkmal des 1. Tschechoslowakischen Armeekorps ist 28 Meter hoch und wurde 1949 errichtet.",
    "imageAlt": "Denkmal des tschechoslowakischen Armeekorps am Dukla-Pass mit Soldatenfriedhof und Bäumen",
    "back": "Zurück zum Stadtführer Svidník",
    "sourceLabel": "Offizielle Informationen",
    "tourismLabel": "Touristische Informationen",
    "story": "Der Dukla-Schlachtfeldraum liegt im gebirgigen Grenzgebiet im Nordosten der Slowakei. Im Herbst 1944 wurde hier die Karpaten-Dukla-Operation geführt, um den Pass zu überwinden und den Slowakischen Nationalaufstand zu unterstützen. Die Kämpfe prägten Hänge, Dörfer und Wälder. Mittelpunkt der Gedenkstätte ist das 28 Meter hohe Denkmal des 1. Tschechoslowakischen Armeekorps, 1949 nach einem Entwurf des Architekten Ján Grus errichtet. Es steht neben einem Soldatenfriedhof; eine Kolonnade trägt Bronzetafeln mit den Namen der Gefallenen. Die Freilichtausstellung reicht von Kapišová bis zur polnischen Grenze. Militärtechnik, rekonstruierte Stellungen und Bunker zeigen die Geschichte des Ortes. Dukla ist mehr als ein Monument: ein Ort des Erinnerns, an dem Geschichte und Landschaft verbunden sind."
  },
  "en": {
    "locale": "en_GB",
    "name": "Dukla Battlefield and Memorial",
    "title": "Dukla Battlefield and Memorial – remembrance in the Carpathians | Europe Explorer",
    "description": "Discover the Dukla battlefield and memorial in Slovakia, with its 28-metre monument, military cemetery and open-air military exhibition.",
    "kicker": "A borderland landscape shaped by the memory of 1944",
    "lead": "In the mountains near the Dukla Pass, a monumental memorial recalls one of the most significant military operations fought on Slovak territory. The surrounding landscape still bears traces of the battles that transformed this border region in autumn 1944.",
    "support": "Explore the memorial, military cemetery and nearby remembrance sites on the Europe Explorer map.",
    "cta": "Explore the battlefield on the map",
    "storyTitle": "Dukla – a memorial set within the landscape",
    "factLabel": "Did you know?",
    "fact": "The monument to the 1st Czechoslovak Army Corps is 28 metres high and was built in 1949.",
    "imageAlt": "Monument to the Czechoslovak Army Corps at Dukla, with the military cemetery and surrounding trees",
    "back": "Back to the Svidník city guide",
    "sourceLabel": "Official information",
    "tourismLabel": "Tourism information",
    "story": "The Dukla battlefield lies in the mountainous borderland of north-eastern Slovakia. In autumn 1944, the Carpathian–Dukla Operation was fought here as forces tried to cross the pass and reach the Slovak National Uprising. The fighting marked the slopes, villages and forests. At the heart of the memorial site stands the 28-metre monument to the 1st Czechoslovak Army Corps, built in 1949 to a design by architect Ján Grus. It stands beside a military cemetery; a colonnade carries bronze plaques bearing the names of fallen soldiers. The open-air exhibition stretches from Kapišová towards the Polish border, with military vehicles, restored defensive positions and bunkers. Dukla is more than a monument: a place of remembrance shaped by the landscape."
  },
  "es": {
    "locale": "es_ES",
    "name": "Campo de batalla y monumento de Dukla",
    "title": "Campo de batalla y monumento de Dukla – memoria de 1944 | Europe Explorer",
    "description": "Descubre el campo de batalla de Dukla en Eslovaquia: el monumento de 28 metros, el cementerio militar y la exposición al aire libre.",
    "kicker": "Un paisaje fronterizo que conserva la memoria de 1944",
    "lead": "En las montañas junto al paso de Dukla, un monumento monumental recuerda una de las operaciones militares más importantes libradas en territorio eslovaco. El paisaje conserva huellas de los combates que transformaron esta región fronteriza en el otoño de 1944.",
    "support": "Explora el monumento, el cementerio militar y los lugares conmemorativos cercanos en el mapa de Europe Explorer.",
    "cta": "Explorar el campo de batalla en el mapa",
    "storyTitle": "Dukla – un monumento integrado en el paisaje",
    "factLabel": "¿Sabías que…?",
    "fact": "El monumento al Primer Cuerpo de Ejército Checoslovaco mide 28 metros y fue construido en 1949.",
    "imageAlt": "Monumento al Cuerpo de Ejército Checoslovaco en Dukla, junto al cementerio militar y los árboles",
    "back": "Volver a la guía de Svidník",
    "sourceLabel": "Información oficial",
    "tourismLabel": "Información turística",
    "story": "El campo de batalla de Dukla se encuentra en las montañas fronterizas del noreste de Eslovaquia. En otoño de 1944 tuvo lugar aquí la operación de los Cárpatos-Dukla, destinada a cruzar el paso y ayudar al Levantamiento Nacional Eslovaco. Los combates marcaron las laderas, los pueblos y los bosques. El centro del recinto es el monumento de 28 metros al Primer Cuerpo de Ejército Checoslovaco, construido en 1949 según el proyecto del arquitecto Ján Grus. Se alza junto a un cementerio militar y una columnata con placas de bronce que llevan los nombres de los caídos. La exposición se extiende desde Kapišová hasta la frontera polaca e incluye vehículos militares, posiciones restauradas y búnkeres. Dukla es más que un monumento: un paisaje de memoria ligado al territorio."
  },
  "fr": {
    "locale": "fr_FR",
    "name": "Champ de bataille et mémorial de Dukla",
    "title": "Champ de bataille et mémorial de Dukla – mémoire des Carpates | Europe Explorer",
    "description": "Découvrez le champ de bataille de Dukla en Slovaquie : monument de 28 mètres, cimetière militaire et musée en plein air.",
    "kicker": "Un paysage frontalier marqué par la mémoire de 1944",
    "lead": "Dans les montagnes près du col de Dukla, un monument imposant rappelle l’une des opérations militaires les plus importantes menées sur le territoire slovaque. Le paysage conserve les traces des combats qui ont marqué cette région frontalière à l’automne 1944.",
    "support": "Explorez le mémorial, le cimetière militaire et les lieux de mémoire voisins sur la carte Europe Explorer.",
    "cta": "Explorer le champ de bataille sur la carte",
    "storyTitle": "Dukla – un mémorial inscrit dans le paysage",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le monument dédié au 1er corps d’armée tchécoslovaque mesure 28 mètres et date de 1949.",
    "imageAlt": "Monument du corps d’armée tchécoslovaque à Dukla, avec le cimetière militaire et les arbres",
    "back": "Retour au guide de Svidník",
    "sourceLabel": "Informations officielles",
    "tourismLabel": "Informations touristiques",
    "story": "Le champ de bataille de Dukla se trouve dans les montagnes frontalières du nord-est de la Slovaquie. À l’automne 1944, l’opération des Carpates-Dukla s’y déroula pour franchir le col et porter secours au soulèvement national slovaque. Les combats ont marqué les versants et les forêts. Au cœur du lieu de mémoire se dresse le monument de 28 mètres dédié au 1er corps d’armée tchécoslovaque, construit en 1949 d’après le projet de l’architecte Ján Grus. Il se trouve près d’un cimetière militaire et d’une colonnade portant les noms des soldats tombés sur des plaques de bronze. Le musée s’étend de Kapišová jusqu’à la frontière polonaise, avec des véhicules militaires, des positions restaurées et des bunkers. Dukla est plus qu’un site : un paysage de mémoire où l’histoire reste liée au territoire."
  },
  "it": {
    "locale": "it_IT",
    "name": "Campo di battaglia e memoriale di Dukla",
    "title": "Campo di battaglia e memoriale di Dukla – memoria dei Carpazi | Europe Explorer",
    "description": "Scopri il campo di battaglia di Dukla in Slovacchia: il monumento di 28 metri, il cimitero militare e il museo all’aperto.",
    "kicker": "Un paesaggio di confine segnato dalla memoria del 1944",
    "lead": "Tra le montagne vicino al passo di Dukla, un monumento imponente ricorda una delle più importanti operazioni militari combattute sul territorio slovacco. Il paesaggio conserva ancora le tracce degli scontri che segnarono questa regione nell’autunno del 1944.",
    "support": "Esplora il monumento, il cimitero militare e i luoghi della memoria nei dintorni sulla mappa Europe Explorer.",
    "cta": "Esplora il campo di battaglia sulla mappa",
    "storyTitle": "Dukla – un memoriale immerso nel paesaggio",
    "factLabel": "Lo sapevi?",
    "fact": "Il monumento dedicato al 1º Corpo d’armata cecoslovacco è alto 28 metri e fu costruito nel 1949.",
    "imageAlt": "Monumento al Corpo d’armata cecoslovacco a Dukla, con il cimitero militare e gli alberi circostanti",
    "back": "Torna alla guida di Svidník",
    "sourceLabel": "Informazioni ufficiali",
    "tourismLabel": "Informazioni turistiche",
    "story": "Il campo di battaglia di Dukla si trova nelle montagne di confine della Slovacchia nord-orientale. Nell’autunno del 1944 vi si combatté l’operazione dei Carpazi-Dukla, volta a superare il passo e soccorrere l’Insurrezione nazionale slovacca. Gli scontri segnarono i pendii, i villaggi e i boschi. Al centro del luogo della memoria sorge il monumento alto 28 metri dedicato al 1º Corpo d’armata cecoslovacco, costruito nel 1949 su progetto dell’architetto Ján Grus. Accanto si trovano il cimitero militare e un colonnato con targhe bronzee che riportano i nomi dei caduti. Il museo all’aperto si estende da Kapišová verso il confine polacco e comprende mezzi militari, postazioni restaurate e bunker. Dukla è più di un monumento: un paesaggio della memoria in cui la storia resta legata ai luoghi."
  },
  "nl": {
    "locale": "nl_NL",
    "name": "Slagveld en monument van Dukla",
    "title": "Slagveld en monument van Dukla – herinnering aan 1944 | Europe Explorer",
    "description": "Ontdek het slagveld van Dukla in Slowakije met het 28 meter hoge monument, de militaire begraafplaats en het openluchtmuseum.",
    "kicker": "Een grenslandschap dat de herinnering aan 1944 bewaart",
    "lead": "In de bergen bij de Duklapas herinnert een monumentaal gedenkteken aan een van de belangrijkste militaire operaties op Slowaaks grondgebied. Het landschap draagt nog altijd sporen van de gevechten die deze grensstreek in de herfst van 1944 veranderden.",
    "support": "Ontdek het monument, de militaire begraafplaats en nabijgelegen herdenkingsplaatsen op de Europe Explorer-kaart.",
    "cta": "Ontdek het slagveld op de kaart",
    "storyTitle": "Dukla – een monument in het landschap",
    "factLabel": "Wist je dat?",
    "fact": "Het monument voor het 1e Tsjechoslowaakse Legerkorps is 28 meter hoog en werd in 1949 gebouwd.",
    "imageAlt": "Monument voor het Tsjechoslowaakse Legerkorps bij Dukla, met de militaire begraafplaats en bomen",
    "back": "Terug naar de stadsgids Svidník",
    "sourceLabel": "Officiële informatie",
    "tourismLabel": "Toeristische informatie",
    "story": "Het slagveld van Dukla ligt in het bergachtige grensgebied van noordoost-Slowakije. In de herfst van 1944 werd hier de Karpaten-Dukla-operatie uitgevochten om de bergpas over te steken en hulp te bieden aan de Slowaakse Nationale Opstand. De gevechten tekenden de hellingen, dorpen en bossen. Centraal staat het 28 meter hoge monument voor het 1e Tsjechoslowaakse Legerkorps, gebouwd in 1949 naar een ontwerp van architect Ján Grus. Het staat naast een militaire begraafplaats; een colonnade draagt bronzen platen met de namen van gesneuvelde soldaten. Het openluchtmuseum strekt zich uit van Kapišová tot de Poolse grens en omvat militair materieel, gerestaureerde stellingen en bunkers. Dukla is meer dan één monument: een landschap van herinnering waar geschiedenis en omgeving verbonden blijven."
  }
}
const REGION = (regionRegistry.regions || []).find(item => item.id === REGION_ID)
const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[char]))
function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'SK', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang) || !T[lang] || !REGION || REGION.record_status !== 'active' ||
      !['source_implemented', 'published'].includes(REGION.publication_status) ||
      !REGION.route || !REGION.source_file || !REGION.supported_languages?.includes(lang) ||
      !REGION.destination_ids?.includes(ID)) {
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  }
  const t = T[lang]
  const canonical = SITE + '/' + lang + SLUG
  const regionUrl = SITE + '/' + lang + REGION.route
  const regionName = REGION.localized_names?.[lang] || REGION.name
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/slovakia' },
    { '@type': 'ListItem', position: 2, name: regionName, item: regionUrl },
    { '@type': 'ListItem', position: 3, name: PARENT.names[lang], item: SITE + '/' + lang + PARENT.route },
    { '@type': 'ListItem', position: 4, name: t.name, item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: t.name, alternateName: ['Duklianske bojisko', 'Dukelské bojiště', 'Battle of the Dukla Pass', 'Dukla battlefield'], description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: Number(CENTER.lat), longitude: Number(CENTER.lon) }, containedInPlace: { '@type': 'Place', name: 'Vyšný Komárnik, Prešov Region, Slovakia' } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumb }
  ]
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${esc(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:48px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-inner{max-width:1320px;margin:0 auto}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}
.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:54px 28px 34px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:24px;padding:16px 20px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.sources{max-width:1124px;margin:0 auto 54px;padding:18px 22px;border-left:2px solid #496071;background:#142437;color:#aab8c2;font-size:13px;line-height:1.8}.sources strong{color:#f4f1e9}.sources a{color:#e8bd8c;text-decoration:none;margin-right:18px}.sources a:hover{text-decoration:underline}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:36px}.story{padding:42px 24px 32px}.sources{margin:0 24px 40px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:30px 22px 34px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:32px 22px 28px}.sources{margin:0 22px 34px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="hero-inner">
<nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/slovakia">${esc(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}${REGION.route}">${esc(regionName)}</a><span aria-hidden="true">›</span><a href="/${lang}${PARENT.route}">${esc(PARENT.names[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">${esc(t.name)}</span></nav>
<div class="hero-grid"><div class="copy"><p class="kicker">${esc(t.kicker)}</p><h1>${esc(t.name)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="918" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">${PHOTO.author} / Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>
<section class="sources" aria-label="Sources"><strong>${esc(t.sourceLabel)}:</strong> <a href="https://www.vhu.sk/dukla/" target="_blank" rel="noopener noreferrer">Vojenský historický ústav</a> <a href="https://www.vhu.sk/narodna-kulturna-pamiatka-duklianske-bojisko/" target="_blank" rel="noopener noreferrer">${esc(t.tourismLabel)} – Duklianske bojisko</a> <a href="https://slovakia.travel/en/things-to-see-and-do/lets-explore-slovakia-online/the-dukla-memorial" target="_blank" rel="noopener noreferrer">Slovakia.travel</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${PARENT.route}">${esc(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
