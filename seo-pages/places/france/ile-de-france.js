import regionRegistry from '../../../data/geography/regions.json' with { type: 'json' }
import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
const SITE = 'https://europe-explorer.org'
const SLUG = '/places/france/ile-de-france'
const NAME = 'Île-de-France'
const CENTER = { lat: 48.8566, lon: 2.3522, zoom: 8 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

const LANGS = {
  "cs": {
    "locale": "fr_FR",
    "title": "Île-de-France – Paříž, Versailles a dějiny francouzské metropole | Europe Explorer",
    "description": "Poznejte Île-de-France: Paříž, Versailles, královské rezidence, historická města a kulturní krajinu kolem francouzské metropole.",
    "eyebrow": "FRANCIE · ÎLE-DE-FRANCE",
    "kicker": "Krajina královských sídel a metropole na Seině",
    "hook": "Île-de-France je region, v němž se dějiny Francie setkávají s rytmem jedné z největších evropských metropolí. Paříž soustřeďuje velké památky, muzea, bulváry i čtvrti s vlastním charakterem, ale příběh oblasti pokračuje daleko za její hranice. Versailles připomíná moc francouzské monarchie, zatímco města podél Seiny, Marne a Oise ukazují starší sídelní tradice i proměny moderního předměstí. Region nabízí kontrast královských zahrad, gotických katedrál, historických center a rozsáhlých zelených ploch.",
    "support": "Île-de-France zde představujeme jako administrativní i kulturní region kolem Paříže. Průvodce propojuje samostatné stránky měst a míst v metropolitní oblasti; nejde o samostatnou mapovou destinaci.",
    "cta": "Prozkoumat region",
    "discoveryHeading": "Města a místa Île-de-France",
    "discoveryIntro": "Začněte v Paříži a pokračujte k Versailles, historickým městům na Seině a dalším částem metropolitního regionu.",
    "back": "Zpět na Francii",
    "tag": "REGIONÁLNÍ PRŮVODCE",
    "cards": [
      [
        "Paris",
        "/places/france/paris"
      ],
      [
        "Versailles",
        "/places/france/versailles"
      ],
      [
        "Melun",
        "/places/france/melun"
      ],
      [
        "Meaux",
        "/places/france/meaux"
      ],
      [
        "Saint-Germain-en-Laye",
        "/places/france/saint-germain-en-laye"
      ],
      [
        "Évry-Courcouronnes",
        "/places/france/evry-courcouronnes"
      ],
      [
        "Massy",
        "/places/france/massy"
      ],
      [
        "Nanterre",
        "/places/france/nanterre"
      ],
      [
        "Boulogne-Billancourt",
        "/places/france/boulogne-billancourt"
      ],
      [
        "Bobigny",
        "/places/france/bobigny"
      ],
      [
        "Saint-Denis",
        "/places/france/saint-denis"
      ],
      [
        "Créteil",
        "/places/france/creteil"
      ],
      [
        "Vitry-sur-Seine",
        "/places/france/vitry-sur-seine"
      ],
      [
        "Cergy",
        "/places/france/cergy"
      ],
      [
        "Argenteuil",
        "/places/france/argenteuil"
      ]
    ]
  },
  "de": {
    "locale": "fr_FR",
    "title": "Île-de-France – Paris, Versailles und die Geschichte der französischen Hauptstadt | Europe Explorer",
    "description": "Entdecken Sie die Île-de-France mit Paris, Versailles, königlichen Residenzen, historischen Städten und der Kulturlandschaft rund um die Hauptstadt.",
    "eyebrow": "FRANKREICH · ÎLE-DE-FRANCE",
    "kicker": "Königliche Residenzen und die Metropole an der Seine",
    "hook": "Die Île-de-France verbindet die Geschichte Frankreichs mit dem Alltag einer der größten Metropolen Europas. Paris vereint bedeutende Sehenswürdigkeiten, Museen, Boulevards und Viertel mit eigenem Charakter, doch die Geschichte der Region reicht weit über die Stadtgrenzen hinaus. Versailles erinnert an die Macht der französischen Monarchie, während Städte an Seine, Marne und Oise ältere Siedlungstraditionen und den Wandel des modernen Umlands zeigen. Königliche Gärten, gotische Kirchen, historische Zentren und weitläufige Grünflächen prägen den vielfältigen Charakter der Region.",
    "support": "Die Île-de-France wird hier als Verwaltungs- und Kulturregion rund um Paris vorgestellt. Der Reiseführer verbindet eigenständige Stadtseiten; die Region selbst ist kein separates Kartenziel.",
    "cta": "Region entdecken",
    "discoveryHeading": "Städte und Orte der Île-de-France",
    "discoveryIntro": "Beginnen Sie in Paris und entdecken Sie anschließend Versailles, historische Städte an der Seine und weitere Orte der Metropolregion.",
    "back": "Zurück nach Frankreich",
    "tag": "REGIONALER REISEFÜHRER",
    "cards": [
      [
        "Paris",
        "/places/france/paris"
      ],
      [
        "Versailles",
        "/places/france/versailles"
      ],
      [
        "Melun",
        "/places/france/melun"
      ],
      [
        "Meaux",
        "/places/france/meaux"
      ],
      [
        "Saint-Germain-en-Laye",
        "/places/france/saint-germain-en-laye"
      ],
      [
        "Évry-Courcouronnes",
        "/places/france/evry-courcouronnes"
      ],
      [
        "Massy",
        "/places/france/massy"
      ],
      [
        "Nanterre",
        "/places/france/nanterre"
      ],
      [
        "Boulogne-Billancourt",
        "/places/france/boulogne-billancourt"
      ],
      [
        "Bobigny",
        "/places/france/bobigny"
      ],
      [
        "Saint-Denis",
        "/places/france/saint-denis"
      ],
      [
        "Créteil",
        "/places/france/creteil"
      ],
      [
        "Vitry-sur-Seine",
        "/places/france/vitry-sur-seine"
      ],
      [
        "Cergy",
        "/places/france/cergy"
      ],
      [
        "Argenteuil",
        "/places/france/argenteuil"
      ]
    ]
  },
  "en": {
    "locale": "fr_FR",
    "title": "Île-de-France – Paris, Versailles and the story of the French capital | Europe Explorer",
    "description": "Explore Île-de-France through Paris, Versailles, royal residences, historic towns and the cultural landscape around the French capital.",
    "eyebrow": "FRANCE · ÎLE-DE-FRANCE",
    "kicker": "Royal residences and the great metropolis on the Seine",
    "hook": "Île-de-France brings the history of France together with the pace of one of Europe’s largest metropolitan areas. Paris gathers major landmarks, museums, boulevards and neighbourhoods with distinct identities, but the region’s story extends far beyond the city limits. Versailles recalls the power of the French monarchy, while towns along the Seine, Marne and Oise reveal older settlement patterns and the changing character of the modern suburbs. Royal gardens, Gothic churches, historic centres and extensive green spaces give the region its varied character.",
    "support": "This guide presents Île-de-France as the administrative and cultural region surrounding Paris. It links to individual destination guides; the region itself is not a separate map destination.",
    "cta": "Explore the region",
    "discoveryHeading": "Towns and places in Île-de-France",
    "discoveryIntro": "Start in Paris, then continue to Versailles, historic towns along the Seine and other parts of the metropolitan region.",
    "back": "Back to France",
    "tag": "REGIONAL GUIDE",
    "cards": [
      [
        "Paris",
        "/places/france/paris"
      ],
      [
        "Versailles",
        "/places/france/versailles"
      ],
      [
        "Melun",
        "/places/france/melun"
      ],
      [
        "Meaux",
        "/places/france/meaux"
      ],
      [
        "Saint-Germain-en-Laye",
        "/places/france/saint-germain-en-laye"
      ],
      [
        "Évry-Courcouronnes",
        "/places/france/evry-courcouronnes"
      ],
      [
        "Massy",
        "/places/france/massy"
      ],
      [
        "Nanterre",
        "/places/france/nanterre"
      ],
      [
        "Boulogne-Billancourt",
        "/places/france/boulogne-billancourt"
      ],
      [
        "Bobigny",
        "/places/france/bobigny"
      ],
      [
        "Saint-Denis",
        "/places/france/saint-denis"
      ],
      [
        "Créteil",
        "/places/france/creteil"
      ],
      [
        "Vitry-sur-Seine",
        "/places/france/vitry-sur-seine"
      ],
      [
        "Cergy",
        "/places/france/cergy"
      ],
      [
        "Argenteuil",
        "/places/france/argenteuil"
      ]
    ]
  },
  "es": {
    "locale": "fr_FR",
    "title": "Isla de Francia – París, Versalles y la historia de la capital francesa | Europe Explorer",
    "description": "Descubra Isla de Francia a través de París, Versalles, residencias reales, ciudades históricas y el paisaje cultural de la capital francesa.",
    "eyebrow": "FRANCIA · ÎLE-DE-FRANCE",
    "kicker": "Residencias reales y la gran metrópoli del Sena",
    "hook": "Île-de-France reúne la historia de Francia y el ritmo de una de las mayores áreas metropolitanas de Europa. París concentra monumentos, museos, grandes avenidas y barrios con personalidad propia, pero la historia de la región va mucho más allá de la ciudad. Versalles recuerda el poder de la monarquía francesa, mientras que las localidades del Sena, el Marne y el Oise muestran antiguas tradiciones de poblamiento y la transformación de los suburbios modernos. Jardines reales, iglesias góticas, centros históricos y amplias zonas verdes definen su diversidad.",
    "support": "Esta guía presenta Île-de-France como la región administrativa y cultural que rodea París. Conecta guías independientes de destinos; la región no constituye un destino cartográfico separado.",
    "cta": "Explorar la región",
    "discoveryHeading": "Ciudades y lugares de Île-de-France",
    "discoveryIntro": "Comience en París y continúe hacia Versalles, las ciudades históricas del Sena y otros rincones del área metropolitana.",
    "back": "Volver a Francia",
    "tag": "GUÍA REGIONAL",
    "cards": [
      [
        "París",
        "/places/france/paris"
      ],
      [
        "Versalles",
        "/places/france/versailles"
      ],
      [
        "Melun",
        "/places/france/melun"
      ],
      [
        "Meaux",
        "/places/france/meaux"
      ],
      [
        "Saint-Germain-en-Laye",
        "/places/france/saint-germain-en-laye"
      ],
      [
        "Évry-Courcouronnes",
        "/places/france/evry-courcouronnes"
      ],
      [
        "Massy",
        "/places/france/massy"
      ],
      [
        "Nanterre",
        "/places/france/nanterre"
      ],
      [
        "Boulogne-Billancourt",
        "/places/france/boulogne-billancourt"
      ],
      [
        "Bobigny",
        "/places/france/bobigny"
      ],
      [
        "Saint-Denis",
        "/places/france/saint-denis"
      ],
      [
        "Créteil",
        "/places/france/creteil"
      ],
      [
        "Vitry-sur-Seine",
        "/places/france/vitry-sur-seine"
      ],
      [
        "Cergy",
        "/places/france/cergy"
      ],
      [
        "Argenteuil",
        "/places/france/argenteuil"
      ]
    ]
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Île-de-France – Paris, Versailles et l’histoire de la capitale française | Europe Explorer",
    "description": "Découvrez l’Île-de-France à travers Paris, Versailles, les résidences royales, les villes historiques et les paysages culturels autour de la capitale.",
    "eyebrow": "FRANCE · ÎLE-DE-FRANCE",
    "kicker": "Résidences royales et grande métropole de la Seine",
    "hook": "L’Île-de-France associe l’histoire de France au rythme de l’une des plus grandes métropoles d’Europe. Paris rassemble monuments majeurs, musées, boulevards et quartiers aux identités affirmées, mais l’histoire régionale dépasse largement les limites de la capitale. Versailles rappelle la puissance de la monarchie française, tandis que les villes de la Seine, de la Marne et de l’Oise témoignent d’anciens territoires habités et des transformations de la banlieue contemporaine. Jardins royaux, églises gothiques, centres historiques et vastes espaces verts composent une région contrastée.",
    "support": "Ce guide présente l’Île-de-France comme la région administrative et culturelle autour de Paris. Il relie des guides consacrés à des destinations distinctes ; la région n’est pas une destination cartographique autonome.",
    "cta": "Explorer la région",
    "discoveryHeading": "Villes et lieux d’Île-de-France",
    "discoveryIntro": "Commencez par Paris, puis découvrez Versailles, les villes historiques de la Seine et les autres territoires de la métropole.",
    "back": "Retour à la France",
    "tag": "GUIDE RÉGIONAL",
    "cards": [
      [
        "Paris",
        "/places/france/paris"
      ],
      [
        "Versailles",
        "/places/france/versailles"
      ],
      [
        "Melun",
        "/places/france/melun"
      ],
      [
        "Meaux",
        "/places/france/meaux"
      ],
      [
        "Saint-Germain-en-Laye",
        "/places/france/saint-germain-en-laye"
      ],
      [
        "Évry-Courcouronnes",
        "/places/france/evry-courcouronnes"
      ],
      [
        "Massy",
        "/places/france/massy"
      ],
      [
        "Nanterre",
        "/places/france/nanterre"
      ],
      [
        "Boulogne-Billancourt",
        "/places/france/boulogne-billancourt"
      ],
      [
        "Bobigny",
        "/places/france/bobigny"
      ],
      [
        "Saint-Denis",
        "/places/france/saint-denis"
      ],
      [
        "Créteil",
        "/places/france/creteil"
      ],
      [
        "Vitry-sur-Seine",
        "/places/france/vitry-sur-seine"
      ],
      [
        "Cergy",
        "/places/france/cergy"
      ],
      [
        "Argenteuil",
        "/places/france/argenteuil"
      ]
    ]
  },
  "it": {
    "locale": "fr_FR",
    "title": "Île-de-France – Parigi, Versailles e la storia della capitale francese | Europe Explorer",
    "description": "Scoprite l’Île-de-France attraverso Parigi, Versailles, le residenze reali, le città storiche e il paesaggio culturale intorno alla capitale.",
    "eyebrow": "FRANCIA · ÎLE-DE-FRANCE",
    "kicker": "Residenze reali e la grande metropoli sulla Senna",
    "hook": "L’Île-de-France unisce la storia della Francia al ritmo di una delle maggiori aree metropolitane d’Europa. Parigi raccoglie monumenti, musei, boulevard e quartieri dalla forte identità, ma la storia della regione va ben oltre i confini della capitale. Versailles ricorda il potere della monarchia francese, mentre le città lungo la Senna, la Marna e l’Oise raccontano antiche tradizioni insediative e le trasformazioni della periferia moderna. Giardini reali, chiese gotiche, centri storici e ampi spazi verdi definiscono il carattere vario della regione.",
    "support": "Questa guida presenta l’Île-de-France come regione amministrativa e culturale intorno a Parigi. Collega guide autonome dedicate alle singole destinazioni; la regione non è una destinazione cartografica separata.",
    "cta": "Esplorare la regione",
    "discoveryHeading": "Città e luoghi dell’Île-de-France",
    "discoveryIntro": "Partite da Parigi e proseguite verso Versailles, le città storiche sulla Senna e gli altri centri dell’area metropolitana.",
    "back": "Torna alla Francia",
    "tag": "GUIDA REGIONALE",
    "cards": [
      [
        "Parigi",
        "/places/france/paris"
      ],
      [
        "Versailles",
        "/places/france/versailles"
      ],
      [
        "Melun",
        "/places/france/melun"
      ],
      [
        "Meaux",
        "/places/france/meaux"
      ],
      [
        "Saint-Germain-en-Laye",
        "/places/france/saint-germain-en-laye"
      ],
      [
        "Évry-Courcouronnes",
        "/places/france/evry-courcouronnes"
      ],
      [
        "Massy",
        "/places/france/massy"
      ],
      [
        "Nanterre",
        "/places/france/nanterre"
      ],
      [
        "Boulogne-Billancourt",
        "/places/france/boulogne-billancourt"
      ],
      [
        "Bobigny",
        "/places/france/bobigny"
      ],
      [
        "Saint-Denis",
        "/places/france/saint-denis"
      ],
      [
        "Créteil",
        "/places/france/creteil"
      ],
      [
        "Vitry-sur-Seine",
        "/places/france/vitry-sur-seine"
      ],
      [
        "Cergy",
        "/places/france/cergy"
      ],
      [
        "Argenteuil",
        "/places/france/argenteuil"
      ]
    ]
  },
  "nl": {
    "locale": "fr_FR",
    "title": "Île-de-France – Parijs, Versailles en de geschiedenis van de Franse hoofdstad | Europe Explorer",
    "description": "Ontdek Île-de-France met Parijs, Versailles, koninklijke residenties, historische steden en het culturele landschap rond de Franse hoofdstad.",
    "eyebrow": "FRANKRIJK · ÎLE-DE-FRANCE",
    "kicker": "Koninklijke residenties en de metropool aan de Seine",
    "hook": "Île-de-France verbindt de geschiedenis van Frankrijk met het tempo van een van de grootste metropoolgebieden van Europa. Parijs brengt belangrijke monumenten, musea, boulevards en wijken met een eigen karakter samen, maar het verhaal van de regio reikt veel verder dan de stadsgrenzen. Versailles herinnert aan de macht van de Franse monarchie, terwijl plaatsen langs de Seine, Marne en Oise oudere bewoningsgeschiedenissen en de ontwikkeling van moderne voorsteden laten zien. Koninklijke tuinen, gotische kerken, historische centra en uitgestrekte groengebieden bepalen het veelzijdige karakter.",
    "support": "Deze gids presenteert Île-de-France als de bestuurlijke en culturele regio rond Parijs. Hij verbindt zelfstandige bestemmingsgidsen; de regio zelf is geen afzonderlijke kaartbestemming.",
    "cta": "Ontdek de regio",
    "discoveryHeading": "Steden en plaatsen in Île-de-France",
    "discoveryIntro": "Begin in Parijs en ontdek daarna Versailles, historische steden langs de Seine en andere delen van het metropoolgebied.",
    "back": "Terug naar Frankrijk",
    "tag": "REGIONALE GIDS",
    "cards": [
      [
        "Parijs",
        "/places/france/paris"
      ],
      [
        "Versailles",
        "/places/france/versailles"
      ],
      [
        "Melun",
        "/places/france/melun"
      ],
      [
        "Meaux",
        "/places/france/meaux"
      ],
      [
        "Saint-Germain-en-Laye",
        "/places/france/saint-germain-en-laye"
      ],
      [
        "Évry-Courcouronnes",
        "/places/france/evry-courcouronnes"
      ],
      [
        "Massy",
        "/places/france/massy"
      ],
      [
        "Nanterre",
        "/places/france/nanterre"
      ],
      [
        "Boulogne-Billancourt",
        "/places/france/boulogne-billancourt"
      ],
      [
        "Bobigny",
        "/places/france/bobigny"
      ],
      [
        "Saint-Denis",
        "/places/france/saint-denis"
      ],
      [
        "Créteil",
        "/places/france/creteil"
      ],
      [
        "Vitry-sur-Seine",
        "/places/france/vitry-sur-seine"
      ],
      [
        "Cergy",
        "/places/france/cergy"
      ],
      [
        "Argenteuil",
        "/places/france/argenteuil"
      ]
    ]
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'FR', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })

  const region = regionRegistry.regions.find(item => item.id === 'fr-ile-de-france')
  if (!region || region.record_status !== 'active' || !['source_implemented', 'published'].includes(region.publication_status)) {
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  }

  const t = LANGS[lang]
  const pageName = t.title.split(' – ')[0]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'TouristDestination',
      name: NAME,
      alternateName: ['Ile-de-France', 'Isla de Francia', 'Paris Region'],
      containedInPlace: { '@type': 'Country', name: 'France' },
      description: t.description,
      url: canonical
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: lang === 'cs' ? 'Francie' : ({de:'Frankreich',en:'France',es:'Francia',fr:'France',it:'Francia',nl:'Frankrijk'}[lang]), item: SITE + '/' + lang + '/places/france' },
        { '@type': 'ListItem', position: 2, name: NAME, item: canonical }
      ]
    }
  ]
  const activeDestinationRoutes = new Set(destinationRegistry.destinations.filter(destination => destination.record_status === 'active' && ['source_implemented', 'published'].includes(destination.publication_status)).map(destination => destination.route))
  const cards = t.cards.map(([name, route]) => {
    const card = '<span class="place-name">' + escapeHtml(name) + '</span>'
    return activeDestinationRoutes.has(route)
      ? '<a class="place-card" href="/' + lang + route + '">' + card + '<span class="place-arrow" aria-hidden="true">↗</span></a>'
      : '<article class="place-card">' + card + '</article>'
  }).join('')

  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}">
<meta name="twitter:card" content="summary">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{position:relative;overflow:hidden;min-height:500px;padding:clamp(54px,8vw,100px) clamp(24px,10vw,160px);display:flex;align-items:center;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.copy{max-width:850px;position:relative;z-index:2}.eyebrow,.kicker,.visual-label{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}.kicker{margin-top:27px;color:#9aabb7}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:790px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.78;margin:0}.hero-action{margin-top:28px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:250px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.art{position:absolute;right:7%;top:50%;transform:translateY(-50%);width:min(31vw,390px);height:300px;opacity:.92}.orb{position:absolute;inset:32px 50px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#42647a,#203b50 58%,#172a3b);box-shadow:inset -20px -12px 35px #0b1724,0 0 65px #294b6144}.grid-lines{position:absolute;inset:0;border-radius:50%;background:repeating-linear-gradient(0deg,transparent 0 27px,#b1c1c51c 28px 29px),repeating-linear-gradient(90deg,transparent 0 27px,#b1c1c51c 28px 29px);transform:rotate(-18deg)}.orbit{position:absolute;left:14px;top:93px;width:360px;height:130px;border:1px solid #e3a35c66;border-radius:50%;transform:rotate(-28deg)}.orbit.two{transform:rotate(34deg);border-color:#8fa9b744}.pin{position:absolute;width:9px;height:9px;border-radius:50%;background:#f2a65a;box-shadow:0 0 0 7px #f2a65a25}.pin.one{top:83px;left:166px}.pin.two{top:153px;left:243px}.pin.three{top:194px;left:112px}.visual-label{position:absolute;color:#d2a36f;font-size:9px}.visual-label.a{right:0;top:15px}.visual-label.b{left:0;bottom:13px}.discovery{padding:52px clamp(24px,10vw,160px) 76px}.discovery h2{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.discovery-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 28px;max-width:820px}.place-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}.place-card{position:relative;display:flex;align-items:center;min-height:50px;padding:11px 38px 11px 15px;border:1px solid #2b4052;border-radius:4px;background:#142437;color:#f0eee8;text-decoration:none;transition:border-color .15s,transform .15s}.place-card:hover{border-color:#f2a65a;transform:translateY(-2px)}.lipno-card{margin-top:10px;max-width:100%}.place-name{font:600 14px Manrope,sans-serif;padding-right:0}.place-description{display:none}.place-arrow{position:absolute;right:14px;top:50%;transform:translateY(-50%);color:#f2a65a;font-size:17px}.parent-link{display:inline-flex;margin-top:30px;color:#f2b36e;text-decoration:none;font-weight:700}.parent-link:hover{text-decoration:underline}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:950px){.place-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.art{right:-55px;opacity:.26}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:62px 23px 54px;min-height:0}.hero h1{letter-spacing:-1.8px}.hook{font-size:16px;line-height:1.65}.art{right:-155px;top:52%;opacity:.18}.cta{width:100%;min-width:0}.discovery{padding:38px 23px 52px}.place-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.place-card{min-height:48px;padding:10px 30px 10px 11px}.place-name{font-size:12px}.place-arrow{right:10px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/${lang}/places/france"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="copy"><nav class="eyebrow" aria-label="Breadcrumb"><a href="/${lang}/places/france">${escapeHtml(lang === 'cs' ? 'Francie' : ({de:'Frankreich',en:'France',es:'Francia',fr:'France',it:'Francia',nl:'Frankrijk'}[lang]))}</a><span aria-hidden="true">›</span><span aria-current="page">${escapeHtml(pageName)}</span></nav><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(pageName)}</h1><p class="hook">${escapeHtml(t.hook)}</p><p class="hook" style="font-size:14px;margin-top:18px;color:#9eafb9">${escapeHtml(t.support)}</p></div><div class="art" aria-hidden="true"><div class="orb"><div class="grid-lines"></div><i class="pin one"></i><i class="pin two"></i><i class="pin three"></i></div><div class="orbit"></div><div class="orbit two"></div><span class="visual-label a">${escapeHtml(t.tag)}</span><span class="visual-label b">48.86° N · 2.35° E</span></div></section>
<section class="discovery" aria-labelledby="discovery-heading"><h2 id="discovery-heading">${escapeHtml(t.discoveryHeading)}</h2><p class="discovery-intro">${escapeHtml(t.discoveryIntro)}</p><div class="place-grid">${cards}</div><a class="parent-link" href="/${lang}/places/france">← ${escapeHtml(t.back)}</a></section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/france">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
