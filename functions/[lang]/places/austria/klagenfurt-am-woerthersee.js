import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/klagenfurt-am-woerthersee'
const DESTINATION_ID = 'at-klagenfurt-am-woerthersee'
const CENTER = { lat: '46.6239717', lon: '14.3082186', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/kaernten'
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Lindwurmbrunnen%2C_Neuer_Platz%2C_Klagenfurt%2C_K%C3%A4rnten.jpg/960px-Lindwurmbrunnen%2C_Neuer_Platz%2C_Klagenfurt%2C_K%C3%A4rnten.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Lindwurmbrunnen,_Neuer_Platz,_Klagenfurt,_K%C3%A4rnten.jpg',
  author: 'Naturpuur',
  license: 'CC BY 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  width: 960,
  height: 624
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Korutany",
    "title": "Klagenfurt am Wörthersee – renesanční srdce Korutan | Europe Explorer",
    "description": "Objevte Klagenfurt am Wörthersee: Lindwurm na Novém náměstí, renesanční staré město, zemský dům a cestu k jezeru Wörthersee.",
    "kicker": "Renesanční město, kde se historie otevírá k jezeru",
    "lead": "Klagenfurt spojuje elegantní renesanční centrum s korutanskou krajinou jezer. Jeho symbolem je drak Lindwurm na Novém náměstí, odkud lze pěšky pokračovat starými uličkami až k Lendkanalu a Wörthersee.",
    "support": "Prozkoumejte Nové náměstí, historické centrum i cestu k jezeru Wörthersee na mapě Europe Exploreru.",
    "cta": "Prozkoumat Klagenfurt na mapě",
    "storyTitle": "Město, které se zrodilo dvakrát",
    "factLabel": "Věděli jste?",
    "fact": "Klagenfurtský Lindwurm byl vytesán z jediného bloku chloritické břidlice; městské stavy nařídily jeho pomník roku 1583.",
    "imageAlt": "Kašna Lindwurm s dračí sochou a postavou Herkula před historickou radnicí na Novém náměstí v Klagenfurtu.",
    "back": "Zpět do Korutan",
    "story": "Klagenfurt nevzniklo najednou. Tržní osada u řeky Glan je doložena na konci 12. století, ale kvůli záplavám byla roku 1246 přenesena na bezpečnější místo kolem dnešního Starého náměstí; městská práva získala roku 1252. Po ničivém požáru v roce 1514 daroval císař Maxmilián I. město korutanským stavům a roku 1518 se Klagenfurt stal zemským hlavním městem. Novou podobu mu vtiskla renesanční výstavba, dodnes patrná na nádvořích, palácích i zemském domě z let 1574–1590. Na Novém náměstí stojí Lindwurm, městský znak vytesaný z jediného bloku chloritické břidlice. Stavbu pomníku nařídily stavy roku 1583, monument byl na náměstí dopraven roku 1593 a kašna s Herkulem přibyla v 17. století. Odtud vede historické centrum k Lendkanalu a dál k jezeru Wörthersee."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Kärnten",
    "title": "Klagenfurt am Wörthersee – Renaissance, Altstadt und Lindwurm | Europe Explorer",
    "description": "Entdecken Sie Klagenfurt am Wörthersee mit Lindwurmbrunnen, Renaissance-Altstadt, Landhaus und dem Weg zum Wörthersee.",
    "kicker": "Renaissance-Stadt zwischen Altstadtgassen und Seeufer",
    "lead": "Klagenfurt verbindet ein elegantes Renaissancezentrum mit der Seenlandschaft Kärntens. Wahrzeichen ist der Lindwurm am Neuen Platz; von dort führen historische Gassen zum Lendkanal und weiter zum Wörthersee.",
    "support": "Entdecken Sie den Neuen Platz, die Altstadt und den Weg zum Wörthersee auf der Europe-Explorer-Karte.",
    "cta": "Klagenfurt auf der Karte entdecken",
    "storyTitle": "Eine Stadt mit zwei Anfängen",
    "factLabel": "Schon gewusst?",
    "fact": "Der Klagenfurter Lindwurm wurde aus einem einzigen Block Chloritschiefer gehauen; 1583 beschlossen die Landstände sein Denkmal.",
    "imageAlt": "Der Lindwurmbrunnen mit Drachenfigur und Herkules vor dem historischen Rathaus am Neuen Platz in Klagenfurt.",
    "back": "Zurück nach Kärnten",
    "story": "Klagenfurt entstand nicht am heutigen Standort. Ein Markt an der Glan ist Ende des 12. Jahrhunderts belegt; wegen Überschwemmungen wurde er 1246 in die Gegend des heutigen Alten Platzes verlegt und erhielt 1252 Stadtrecht. Nach dem Brand von 1514 schenkte Kaiser Maximilian I. die Stadt den Kärntner Landständen. 1518 wurde Klagenfurt Landeshauptstadt. Renaissancepalais und das zwischen 1574 und 1590 errichtete Landhaus prägen die Altstadt. Am Neuen Platz steht der Lindwurm, das aus einem Block Chloritschiefer gehauene Wappentier. Die Landstände beschlossen 1583 ein Denkmal; 1593 wurde die Figur auf den Platz gebracht. Brunnen und Herkules kamen im 17. Jahrhundert hinzu. Der Lendkanal führt vom Zentrum zum Wörthersee und verbindet die alte Handelsstadt mit ihrer Seelandschaft."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Carinthia",
    "title": "Klagenfurt am Wörthersee – Renaissance streets and the Lindwurm | Europe Explorer",
    "description": "Explore Klagenfurt am Wörthersee: the Lindwurm fountain, Renaissance old town, historic Landhaus and the route to Lake Wörthersee.",
    "kicker": "A Renaissance city opening onto a famous Alpine lake",
    "lead": "Klagenfurt pairs an elegant Renaissance centre with Carinthia’s lake country. Its emblem is the Lindwurm on Neuer Platz, from which old streets lead towards the Lend Canal and Lake Wörthersee.",
    "support": "Explore Neuer Platz, the historic centre and the route to Lake Wörthersee on the Europe Explorer map.",
    "cta": "Explore Klagenfurt on the map",
    "storyTitle": "A city with two beginnings",
    "factLabel": "Did you know?",
    "fact": "Klagenfurt’s Lindwurm was carved from a single block of chlorite schist; the Carinthian estates ordered its monument in 1583.",
    "imageAlt": "The Lindwurm fountain with its dragon and Hercules figures in front of Klagenfurt’s historic town hall on Neuer Platz.",
    "back": "Back to Carinthia",
    "story": "Klagenfurt did not begin at its present centre. A market beside the River Glan is recorded in the late 12th century, but flooding led to its relocation in 1246 around today’s Alter Platz; it received town rights in 1252. After a fire in 1514, Emperor Maximilian I granted the city to the Carinthian estates. Klagenfurt became the provincial capital in 1518. Renaissance palaces and the Landhaus, built between 1574 and 1590, still shape the old town. On Neuer Platz stands the Lindwurm, the city emblem carved from one block of chlorite schist. The estates ordered a monument in 1583; the figure arrived in 1593. The fountain and Hercules sculpture followed in the 17th century. The Lend Canal links the historic centre with Lake Wörthersee and its lakeside landscape."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Carintia",
    "title": "Klagenfurt am Wörthersee – Renacimiento y el dragón Lindwurm | Europe Explorer",
    "description": "Descubre Klagenfurt am Wörthersee: la fuente del Lindwurm, el casco renacentista, el Landhaus y el camino hacia el lago Wörthersee.",
    "kicker": "Una ciudad renacentista junto a un célebre lago alpino",
    "lead": "Klagenfurt combina un elegante centro renacentista con el paisaje lacustre de Carintia. Su emblema es el Lindwurm de Neuer Platz, desde donde las calles históricas conducen al canal Lend y al lago Wörthersee.",
    "support": "Explora Neuer Platz, el casco histórico y el camino al lago Wörthersee en el mapa de Europe Explorer.",
    "cta": "Explorar Klagenfurt en el mapa",
    "storyTitle": "Una ciudad con dos comienzos",
    "factLabel": "¿Sabías que…?",
    "fact": "El Lindwurm de Klagenfurt fue tallado en un solo bloque de esquisto clorítico; los Estados de Carintia encargaron su monumento en 1583.",
    "imageAlt": "La fuente del Lindwurm con el dragón y Hércules frente al ayuntamiento histórico en Neuer Platz, Klagenfurt.",
    "back": "Volver a Carintia",
    "story": "Klagenfurt no nació en su centro actual. Un mercado junto al río Glan aparece documentado a finales del siglo XII, pero las inundaciones obligaron a trasladarlo en 1246 al entorno de Alter Platz; obtuvo derechos urbanos en 1252. Tras el incendio de 1514, el emperador Maximiliano I entregó la ciudad a los Estados de Carintia. En 1518 Klagenfurt se convirtió en capital regional. Los palacios renacentistas y el Landhaus, construido entre 1574 y 1590, aún definen el casco antiguo. En Neuer Platz se alza el Lindwurm, emblema tallado en un bloque de esquisto clorítico. Los Estados encargaron el monumento en 1583 y la figura llegó en 1593. La fuente y Hércules se añadieron en el siglo XVII. El canal Lend conecta el centro histórico con el lago Wörthersee y sus orillas."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Carinthie",
    "title": "Klagenfurt am Wörthersee – Renaissance et fontaine du Lindwurm | Europe Explorer",
    "description": "Découvrez Klagenfurt am Wörthersee : le Lindwurm, le centre Renaissance, le Landhaus et le chemin vers le lac Wörthersee.",
    "kicker": "Une ville Renaissance ouverte sur un grand lac alpin",
    "lead": "Klagenfurt associe un élégant centre Renaissance aux paysages lacustres de Carinthie. Son emblème, le Lindwurm, veille sur la Neuer Platz ; les ruelles anciennes mènent au canal Lend puis au lac Wörthersee.",
    "support": "Explorez la Neuer Platz, le centre historique et le chemin vers le lac Wörthersee sur la carte Europe Explorer.",
    "cta": "Explorer Klagenfurt sur la carte",
    "storyTitle": "Une ville née deux fois",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le Lindwurm de Klagenfurt fut sculpté dans un seul bloc de schiste chloriteux ; les États de Carinthie ordonnèrent son monument en 1583.",
    "imageAlt": "La fontaine du Lindwurm avec le dragon et Hercule devant l’hôtel de ville historique sur la Neuer Platz à Klagenfurt.",
    "back": "Retour en Carinthie",
    "story": "Klagenfurt ne s’est pas développée autour de son centre actuel. Un marché près de la Glan est attesté à la fin du XIIe siècle, mais les inondations entraînèrent son déplacement en 1246 autour de l’actuelle Alter Platz ; la ville obtint ses droits en 1252. Après l’incendie de 1514, l’empereur Maximilien Ier remit la ville aux États de Carinthie. Klagenfurt devint capitale provinciale en 1518. Les palais Renaissance et le Landhaus, construit entre 1574 et 1590, façonnent le centre ancien. Sur la Neuer Platz se dresse le Lindwurm, emblème sculpté dans un bloc de schiste chloriteux. Les États ordonnèrent son monument en 1583 ; la figure fut amenée en 1593. La fontaine et Hercule furent ajoutés au XVIIe siècle. Le canal Lend relie le cœur historique au lac Wörthersee."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Carinzia",
    "title": "Klagenfurt am Wörthersee – Rinascimento e fontana del Lindwurm | Europe Explorer",
    "description": "Scopri Klagenfurt am Wörthersee: il Lindwurm, il centro rinascimentale, il Landhaus e il percorso verso il lago Wörthersee.",
    "kicker": "Una città rinascimentale tra vicoli storici e lago alpino",
    "lead": "Klagenfurt unisce un elegante centro rinascimentale ai paesaggi lacustri della Carinzia. Il suo simbolo è il Lindwurm in Neuer Platz, da cui le vie storiche conducono al canale Lend e al lago Wörthersee.",
    "support": "Esplora Neuer Platz, il centro storico e il percorso verso il lago Wörthersee sulla mappa di Europe Explorer.",
    "cta": "Esplora Klagenfurt sulla mappa",
    "storyTitle": "Una città con due origini",
    "factLabel": "Lo sapevi?",
    "fact": "Il Lindwurm di Klagenfurt fu scolpito da un unico blocco di scisto cloritico; gli Stati della Carinzia ne ordinarono il monumento nel 1583.",
    "imageAlt": "La fontana del Lindwurm con il drago ed Ercole davanti al municipio storico in Neuer Platz a Klagenfurt.",
    "back": "Torna in Carinzia",
    "story": "Klagenfurt non nacque nel luogo dell’attuale centro. Un mercato presso il fiume Glan è documentato alla fine del XII secolo, ma le inondazioni portarono al trasferimento nel 1246 nell’area dell’odierna Alter Platz; nel 1252 ottenne i diritti cittadini. Dopo l’incendio del 1514, l’imperatore Massimiliano I donò la città agli Stati della Carinzia. Nel 1518 Klagenfurt divenne capoluogo regionale. Palazzi rinascimentali e il Landhaus, costruito tra il 1574 e il 1590, caratterizzano il centro storico. In Neuer Platz si trova il Lindwurm, emblema scolpito in un blocco di scisto cloritico. Gli Stati ordinarono il monumento nel 1583; la figura arrivò nel 1593. La fontana ed Ercole furono aggiunti nel XVII secolo. Il canale Lend collega il centro al lago Wörthersee."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Karinthië",
    "title": "Klagenfurt am Wörthersee – renaissance en de Lindwurmfontein | Europe Explorer",
    "description": "Ontdek Klagenfurt am Wörthersee: de Lindwurmfontein, renaissancebinnenstad, het Landhaus en de route naar de Wörthersee.",
    "kicker": "Een renaissancestad tussen historische straten en een Alpenmeer",
    "lead": "Klagenfurt verbindt een elegante renaissancebinnenstad met het merenlandschap van Karinthië. Het stadsbeeldmerk is de Lindwurm op Neuer Platz; van daar leiden oude straten naar het Lendkanaal en de Wörthersee.",
    "support": "Ontdek Neuer Platz, de historische binnenstad en de route naar de Wörthersee op de Europe Explorer-kaart.",
    "cta": "Ontdek Klagenfurt op de kaart",
    "storyTitle": "Een stad met twee beginpunten",
    "factLabel": "Wist je dat?",
    "fact": "De Lindwurm van Klagenfurt is uit één blok chlorietschist gehouwen; de Karinthische landstanden gaven in 1583 opdracht voor het monument.",
    "imageAlt": "De Lindwurmfontein met draak en Hercules voor het historische stadhuis op Neuer Platz in Klagenfurt.",
    "back": "Terug naar Karinthië",
    "story": "Klagenfurt ontstond niet op de plek van het huidige centrum. Een markt bij de Glan wordt aan het einde van de twaalfde eeuw vermeld, maar door overstromingen verhuisde de nederzetting in 1246 naar het huidige Alter Platz; in 1252 kreeg zij stadsrechten. Na de brand van 1514 schonk keizer Maximiliaan I de stad aan de Karinthische landstanden. In 1518 werd Klagenfurt hoofdstad van Karinthië. Renaissancepaleizen en het tussen 1574 en 1590 gebouwde Landhaus bepalen de oude stad. Op Neuer Platz staat de Lindwurm, het stadswapen uit één blok chlorietschist. De landstanden gaven in 1583 opdracht voor het monument; in 1593 werd het beeld geplaatst. De fontein en Hercules volgden in de zeventiende eeuw. Het Lendkanaal verbindt de binnenstad met de Wörthersee."
  }
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({
    view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon,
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
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">'
  ).join('\n')
  const languageLinks = SUPPORTED.map(code =>
    '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
    (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>'
  ).join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow">' +
    '<a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a>' +
    '<span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a>' +
    '<span aria-hidden="true">›</span><span aria-current="page">Klagenfurt am Wörthersee</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Klagenfurt am Wörthersee',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 46.6239717, longitude: 14.3082186 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Klagenfurt am Wörthersee', item: canonical }
      ]
    }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = `<!doctype html><html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Klagenfurt am Wörthersee</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="640" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
