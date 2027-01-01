import regionRegistry from '../../../data/geography/regions.json' with { type: 'json' }
import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
const SITE = 'https://europe-explorer.org'
const SLUG = '/places/france/centre-val-de-loire'
const NAME = 'Centre-Val de Loire'
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Centre-Val de Loire – údolí Loiry, královské zámky a historická města | Europe Explorer",
    "description": "Poznejte Centre-Val de Loire: údolí Loiry, královské zámky, Orléans, Touraine, Berry a krajinu šesti departementů.",
    "eyebrow": "FRANCIE · CENTRE-VAL DE LOIRE",
    "kicker": "Krajina řeky Loiry a francouzských králů",
    "hook": "Centre-Val de Loire se rozkládá napříč šesti departementy od pařížské pánve k prvním výběžkům Centrálního masivu. Řeka Loire protíná region od východu k západu a spojuje historické provincie Orléanais, Berry a Touraine. Zámky Chambord, Chenonceau, Blois či Amboise připomínají dobu, kdy se v údolí Loiry utvářela francouzská královská moc. Orléans uchovává odkaz Johanky z Arku, Tours je historickým centrem Touraine a Chartres proslula katedrálou s mimořádnými vitrážemi. Vedle kulturního dědictví nabízí region lesy Sologne, přírodní park Brenne, vinařské oblasti a cyklotrasu Loire à Vélo.",
    "support": "Tento regionální rozcestník představuje Centre-Val de Loire jako celek. Městské průvodce budou doplňovány podle produkční sekvence.",
    "cta": "Prozkoumat region",
    "discoveryHeading": "Města a místa Centre-Val de Loire",
    "discoveryIntro": "Poznejte Bourges, Vierzon, Chartres, Dreux, Châteauroux, Issoudun, Tours, Joué-lès-Tours, Blois, Romorantin-Lanthenay, Orléans a Olivet – královské zámky, katedrály i mlýny na řece Loiret.",
    "back": "Zpět na Francii",
    "tag": "REGIONÁLNÍ PRŮVODCE",
    "cards": [
      [
        "Bourges",
        "/places/france/bourges"
      ],
      [
        "Vierzon",
        "/places/france/vierzon"
      ],
      [
        "Chartres",
        "/places/france/chartres"
      ],
      [
        "Dreux",
        "/places/france/dreux"
      ],
      [
        "Châteauroux",
        "/places/france/chateauroux"
      ],
      [
        "Issoudun",
        "/places/france/issoudun"
      ],
      [
        "Tours",
        "/places/france/tours"
      ],
      [
        "Joué-lès-Tours",
        "/places/france/joue-les-tours"
      ],
      [
        "Blois",
        "/places/france/blois"
      ],
      [
        "Romorantin-Lanthenay",
        "/places/france/romorantin-lanthenay"
      ],
      [
        "Orléans",
        "/places/france/orleans"
      ],
      [
        "Olivet",
        "/places/france/olivet"
      ]
    ]
  },
  "de": {
    "locale": "de_DE",
    "title": "Centre-Val de Loire – Loiretal, Königsschlösser und historische Städte | Europe Explorer",
    "description": "Entdecken Sie Centre-Val de Loire mit dem Loiretal, Königsschlössern, Orléans, Touraine, Berry und sechs Départements.",
    "eyebrow": "FRANKREICH · CENTRE-VAL DE LOIRE",
    "kicker": "Die Landschaft der Loire und der französischen Könige",
    "hook": "Centre-Val de Loire erstreckt sich über sechs Départements vom Pariser Becken bis zu den ersten Ausläufern des Zentralmassivs. Die Loire durchquert die Region von Ost nach West und verbindet die historischen Provinzen Orléanais, Berry und Touraine. Schlösser wie Chambord, Chenonceau, Blois und Amboise erinnern an die Zeit, in der sich im Loiretal die französische Königsmacht formte. Orléans bewahrt das Andenken an Jeanne d’Arc, Tours ist das historische Zentrum der Touraine und Chartres ist für seine Kathedrale mit außergewöhnlichen Glasfenstern bekannt. Neben dem Kulturerbe bietet die Region die Wälder der Sologne, den Naturpark Brenne, Weinbaugebiete und den Radweg Loire à Vélo.",
    "support": "Dieser regionale Wegweiser stellt Centre-Val de Loire als Ganzes vor. Stadtführer werden gemäß der Produktionsreihenfolge ergänzt.",
    "cta": "Region entdecken",
    "discoveryHeading": "Städte und Orte in Centre-Val de Loire",
    "discoveryIntro": "Entdecken Sie Bourges, Vierzon, Chartres, Dreux, Châteauroux, Issoudun, Tours, Joué-lès-Tours, Blois, Romorantin-Lanthenay, Orléans und Olivet – Königsschlösser, Kathedralen und Mühlen am Loiret.",
    "back": "Zurück nach Frankreich",
    "tag": "REGIONALER REISEFÜHRER",
    "cards": [
      [
        "Bourges",
        "/places/france/bourges"
      ],
      [
        "Vierzon",
        "/places/france/vierzon"
      ],
      [
        "Chartres",
        "/places/france/chartres"
      ],
      [
        "Dreux",
        "/places/france/dreux"
      ],
      [
        "Châteauroux",
        "/places/france/chateauroux"
      ],
      [
        "Issoudun",
        "/places/france/issoudun"
      ],
      [
        "Tours",
        "/places/france/tours"
      ],
      [
        "Joué-lès-Tours",
        "/places/france/joue-les-tours"
      ],
      [
        "Blois",
        "/places/france/blois"
      ],
      [
        "Romorantin-Lanthenay",
        "/places/france/romorantin-lanthenay"
      ],
      [
        "Orléans",
        "/places/france/orleans"
      ],
      [
        "Olivet",
        "/places/france/olivet"
      ]
    ]
  },
  "en": {
    "locale": "en_GB",
    "title": "Centre-Val de Loire – the Loire Valley, royal châteaux and historic towns | Europe Explorer",
    "description": "Explore Centre-Val de Loire through the Loire Valley, royal châteaux, Orléans, Touraine, Berry and its six departments.",
    "eyebrow": "FRANCE · CENTRE-VAL DE LOIRE",
    "kicker": "The landscape of the Loire and the French kings",
    "hook": "Centre-Val de Loire spans six departments, from the Paris Basin to the first foothills of the Massif Central. The Loire crosses the region from east to west, linking the historic provinces of Orléanais, Berry and Touraine. Châteaux such as Chambord, Chenonceau, Blois and Amboise recall the period when royal power took shape along the river. Orléans preserves the memory of Joan of Arc, Tours is the historic heart of Touraine, and Chartres is renowned for its cathedral and remarkable stained glass. Beyond its cultural heritage, the region includes the forests of Sologne, the Brenne Regional Natural Park, wine-growing areas and the Loire à Vélo cycling route.",
    "support": "This regional hub presents Centre-Val de Loire as a whole. Individual city guides will be added in sequence as production progresses.",
    "cta": "Explore the region",
    "discoveryHeading": "Cities and places in Centre-Val de Loire",
    "discoveryIntro": "Explore Bourges, Vierzon, Chartres, Dreux, Châteauroux, Issoudun, Tours, Joué-lès-Tours, Blois, Romorantin-Lanthenay, Orléans and Olivet, from royal châteaux and cathedrals to the mills of the Loiret.",
    "back": "Back to France",
    "tag": "REGIONAL GUIDE",
    "cards": [
      [
        "Bourges",
        "/places/france/bourges"
      ],
      [
        "Vierzon",
        "/places/france/vierzon"
      ],
      [
        "Chartres",
        "/places/france/chartres"
      ],
      [
        "Dreux",
        "/places/france/dreux"
      ],
      [
        "Châteauroux",
        "/places/france/chateauroux"
      ],
      [
        "Issoudun",
        "/places/france/issoudun"
      ],
      [
        "Tours",
        "/places/france/tours"
      ],
      [
        "Joué-lès-Tours",
        "/places/france/joue-les-tours"
      ],
      [
        "Blois",
        "/places/france/blois"
      ],
      [
        "Romorantin-Lanthenay",
        "/places/france/romorantin-lanthenay"
      ],
      [
        "Orléans",
        "/places/france/orleans"
      ],
      [
        "Olivet",
        "/places/france/olivet"
      ]
    ]
  },
  "es": {
    "locale": "es_ES",
    "title": "Centre-Val de Loire – valle del Loira, castillos reales y ciudades históricas | Europe Explorer",
    "description": "Descubre Centre-Val de Loire: el valle del Loira, castillos reales, Orléans, Touraine, Berry y sus seis departamentos.",
    "eyebrow": "FRANCIA · CENTRE-VAL DE LOIRE",
    "kicker": "El paisaje del Loira y de los reyes de Francia",
    "hook": "Centre-Val de Loire abarca seis departamentos, desde la cuenca de París hasta las primeras estribaciones del Macizo Central. El Loira atraviesa la región de este a oeste y conecta las provincias históricas de Orléanais, Berry y Touraine. Castillos como Chambord, Chenonceau, Blois y Amboise recuerdan la época en que el poder real francés tomó forma a orillas del río. Orléans conserva la memoria de Juana de Arco, Tours es el centro histórico de Touraine y Chartres destaca por su catedral y sus extraordinarias vidrieras. Además del patrimonio cultural, la región ofrece los bosques de Sologne, el parque natural regional de Brenne, zonas vinícolas y la ruta ciclista Loire à Vélo.",
    "support": "Este directorio regional presenta Centre-Val de Loire en su conjunto. Las guías de ciudades se incorporarán según la secuencia de producción.",
    "cta": "Explorar la región",
    "discoveryHeading": "Ciudades y lugares de Centre-Val de Loire",
    "discoveryIntro": "Descubre Bourges, Vierzon, Chartres, Dreux, Châteauroux, Issoudun, Tours, Joué-lès-Tours, Blois, Romorantin-Lanthenay, Orléans y Olivet: castillos reales, catedrales y molinos del Loiret.",
    "back": "Volver a Francia",
    "tag": "GUÍA REGIONAL",
    "cards": [
      [
        "Bourges",
        "/places/france/bourges"
      ],
      [
        "Vierzon",
        "/places/france/vierzon"
      ],
      [
        "Chartres",
        "/places/france/chartres"
      ],
      [
        "Dreux",
        "/places/france/dreux"
      ],
      [
        "Châteauroux",
        "/places/france/chateauroux"
      ],
      [
        "Issoudun",
        "/places/france/issoudun"
      ],
      [
        "Tours",
        "/places/france/tours"
      ],
      [
        "Joué-lès-Tours",
        "/places/france/joue-les-tours"
      ],
      [
        "Blois",
        "/places/france/blois"
      ],
      [
        "Romorantin-Lanthenay",
        "/places/france/romorantin-lanthenay"
      ],
      [
        "Orléans",
        "/places/france/orleans"
      ],
      [
        "Olivet",
        "/places/france/olivet"
      ]
    ]
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Centre-Val de Loire – vallée de la Loire, châteaux royaux et villes d’histoire | Europe Explorer",
    "description": "Découvrez le Centre-Val de Loire : vallée de la Loire, châteaux royaux, Orléans, Touraine, Berry et six départements.",
    "eyebrow": "FRANCE · CENTRE-VAL DE LOIRE",
    "kicker": "Les paysages de la Loire et des rois de France",
    "hook": "Le Centre-Val de Loire s’étend sur six départements, du Bassin parisien aux premiers contreforts du Massif central. La Loire traverse la région d’est en ouest et relie les anciennes provinces de l’Orléanais, du Berry et de la Touraine. Les châteaux de Chambord, Chenonceau, Blois ou Amboise rappellent l’époque où le pouvoir royal français s’est construit dans la vallée. Orléans conserve la mémoire de Jeanne d’Arc, Tours est le cœur historique de la Touraine et Chartres est célèbre pour sa cathédrale et ses vitraux remarquables. Au-delà du patrimoine culturel, la région rassemble les forêts de Sologne, le parc naturel régional de la Brenne, des vignobles et l’itinéraire cyclable de la Loire à Vélo.",
    "support": "Ce guide régional présente le Centre-Val de Loire dans son ensemble. Les guides de villes seront ajoutés au fil de la séquence de production.",
    "cta": "Explorer la région",
    "discoveryHeading": "Villes et lieux du Centre-Val de Loire",
    "discoveryIntro": "Découvrez Bourges, Vierzon, Chartres, Dreux, Châteauroux, Issoudun, Tours, Joué-lès-Tours, Blois, Romorantin-Lanthenay, Orléans et Olivet : châteaux royaux, cathédrales et moulins du Loiret.",
    "back": "Retour en France",
    "tag": "GUIDE RÉGIONAL",
    "cards": [
      [
        "Bourges",
        "/places/france/bourges"
      ],
      [
        "Vierzon",
        "/places/france/vierzon"
      ],
      [
        "Chartres",
        "/places/france/chartres"
      ],
      [
        "Dreux",
        "/places/france/dreux"
      ],
      [
        "Châteauroux",
        "/places/france/chateauroux"
      ],
      [
        "Issoudun",
        "/places/france/issoudun"
      ],
      [
        "Tours",
        "/places/france/tours"
      ],
      [
        "Joué-lès-Tours",
        "/places/france/joue-les-tours"
      ],
      [
        "Blois",
        "/places/france/blois"
      ],
      [
        "Romorantin-Lanthenay",
        "/places/france/romorantin-lanthenay"
      ],
      [
        "Orléans",
        "/places/france/orleans"
      ],
      [
        "Olivet",
        "/places/france/olivet"
      ]
    ]
  },
  "it": {
    "locale": "it_IT",
    "title": "Centre-Val de Loire – valle della Loira, castelli reali e città storiche | Europe Explorer",
    "description": "Scopri il Centre-Val de Loire: valle della Loira, castelli reali, Orléans, Touraine, Berry e i suoi sei dipartimenti.",
    "eyebrow": "FRANCIA · CENTRE-VAL DE LOIRE",
    "kicker": "I paesaggi della Loira e dei re di Francia",
    "hook": "Il Centre-Val de Loire comprende sei dipartimenti, dal Bacino parigino ai primi rilievi del Massiccio Centrale. La Loira attraversa la regione da est a ovest e collega le antiche province dell’Orléanais, del Berry e della Touraine. Castelli come Chambord, Chenonceau, Blois e Amboise ricordano l’epoca in cui il potere reale francese si consolidò lungo il fiume. Orléans conserva la memoria di Giovanna d’Arco, Tours è il centro storico della Touraine e Chartres è celebre per la cattedrale e le sue vetrate. Oltre al patrimonio culturale, la regione offre le foreste della Sologne, il parco naturale regionale della Brenne, aree vitivinicole e il percorso ciclabile Loire à Vélo.",
    "support": "Questa guida regionale presenta il Centre-Val de Loire nel suo insieme. Le guide delle città saranno aggiunte seguendo la sequenza di produzione.",
    "cta": "Esplora la regione",
    "discoveryHeading": "Città e luoghi del Centre-Val de Loire",
    "discoveryIntro": "Scopri Bourges, Vierzon, Chartres, Dreux, Châteauroux, Issoudun, Tours, Joué-lès-Tours, Blois, Romorantin-Lanthenay, Orléans e Olivet: castelli reali, cattedrali e mulini sul Loiret.",
    "back": "Torna alla Francia",
    "tag": "GUIDA REGIONALE",
    "cards": [
      [
        "Bourges",
        "/places/france/bourges"
      ],
      [
        "Vierzon",
        "/places/france/vierzon"
      ],
      [
        "Chartres",
        "/places/france/chartres"
      ],
      [
        "Dreux",
        "/places/france/dreux"
      ],
      [
        "Châteauroux",
        "/places/france/chateauroux"
      ],
      [
        "Issoudun",
        "/places/france/issoudun"
      ],
      [
        "Tours",
        "/places/france/tours"
      ],
      [
        "Joué-lès-Tours",
        "/places/france/joue-les-tours"
      ],
      [
        "Blois",
        "/places/france/blois"
      ],
      [
        "Romorantin-Lanthenay",
        "/places/france/romorantin-lanthenay"
      ],
      [
        "Orléans",
        "/places/france/orleans"
      ],
      [
        "Olivet",
        "/places/france/olivet"
      ]
    ]
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Centre-Val de Loire – Loirevallei, koninklijke kastelen en historische steden | Europe Explorer",
    "description": "Ontdek Centre-Val de Loire: de Loirevallei, koninklijke kastelen, Orléans, Touraine, Berry en zes departementen.",
    "eyebrow": "FRANKRIJK · CENTRE-VAL DE LOIRE",
    "kicker": "Het landschap van de Loire en de Franse koningen",
    "hook": "Centre-Val de Loire omvat zes departementen, van het Bekken van Parijs tot de eerste uitlopers van het Centraal Massief. De Loire doorkruist de regio van oost naar west en verbindt de historische provincies Orléanais, Berry en Touraine. Kastelen als Chambord, Chenonceau, Blois en Amboise herinneren aan de tijd waarin de Franse koninklijke macht zich langs de rivier ontwikkelde. Orléans bewaart de herinnering aan Jeanne d’Arc, Tours is het historische hart van Touraine en Chartres staat bekend om zijn kathedraal en bijzondere glasramen. Naast cultureel erfgoed biedt de regio de bossen van Sologne, het regionale natuurpark Brenne, wijngebieden en de fietsroute Loire à Vélo.",
    "support": "Deze regionale hub presenteert Centre-Val de Loire als geheel. Afzonderlijke stadsgidsen worden volgens de productievolgorde toegevoegd.",
    "cta": "Ontdek de regio",
    "discoveryHeading": "Steden en plaatsen in Centre-Val de Loire",
    "discoveryIntro": "Ontdek Bourges, Vierzon, Chartres, Dreux, Châteauroux, Issoudun, Tours, Joué-lès-Tours, Blois, Romorantin-Lanthenay, Orléans en Olivet: koninklijke kastelen, kathedralen en molens aan de Loiret.",
    "back": "Terug naar Frankrijk",
    "tag": "REGIONALE GIDS",
    "cards": [
      [
        "Bourges",
        "/places/france/bourges"
      ],
      [
        "Vierzon",
        "/places/france/vierzon"
      ],
      [
        "Chartres",
        "/places/france/chartres"
      ],
      [
        "Dreux",
        "/places/france/dreux"
      ],
      [
        "Châteauroux",
        "/places/france/chateauroux"
      ],
      [
        "Issoudun",
        "/places/france/issoudun"
      ],
      [
        "Tours",
        "/places/france/tours"
      ],
      [
        "Joué-lès-Tours",
        "/places/france/joue-les-tours"
      ],
      [
        "Blois",
        "/places/france/blois"
      ],
      [
        "Romorantin-Lanthenay",
        "/places/france/romorantin-lanthenay"
      ],
      [
        "Orléans",
        "/places/france/orleans"
      ],
      [
        "Olivet",
        "/places/france/olivet"
      ]
    ]
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })

  const region = regionRegistry.regions.find(item => item.id === 'fr-centre-val-de-loire')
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
      name: pageName,
      alternateName: ['Centre region', 'Loire Valley', 'Centre-Val de Loire region'],
      containedInPlace: { '@type': 'Country', name: 'France' },
      description: t.description,
      url: canonical
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: lang === 'cs' ? 'Francie' : ({de:'Frankreich',en:'France',es:'Francia',fr:'France',it:'Francia',nl:'Frankrijk'}[lang]), item: SITE + '/' + lang + '/places/france' },
        { '@type': 'ListItem', position: 2, name: pageName, item: canonical }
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
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{position:relative;overflow:hidden;min-height:500px;padding:clamp(54px,8vw,100px) clamp(24px,10vw,160px);display:flex;align-items:center;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.copy{max-width:850px;position:relative;z-index:2}.eyebrow,.kicker{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}.kicker{margin-top:27px;color:#9aabb7}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:790px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.78;margin:0}.hero-action{margin-top:28px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:250px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.discovery{padding:52px clamp(24px,10vw,160px) 76px}.discovery h2{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.discovery-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 28px;max-width:820px}.place-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}.place-card{position:relative;display:flex;align-items:center;min-height:50px;padding:11px 38px 11px 15px;border:1px solid #2b4052;border-radius:4px;background:#142437;color:#f0eee8;text-decoration:none;transition:border-color .15s,transform .15s}.place-card:hover{border-color:#f2a65a;transform:translateY(-2px)}.lipno-card{margin-top:10px;max-width:100%}.place-name{font:600 14px Manrope,sans-serif;padding-right:0}.place-description{display:none}.place-arrow{position:absolute;right:14px;top:50%;transform:translateY(-50%);color:#f2a65a;font-size:17px}.parent-link{display:inline-flex;margin-top:30px;color:#f2b36e;text-decoration:none;font-weight:700}.parent-link:hover{text-decoration:underline}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:950px){.place-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:62px 23px 54px;min-height:0}.hero h1{letter-spacing:-1.8px}.hook{font-size:16px;line-height:1.65}.cta{width:100%;min-width:0}.discovery{padding:38px 23px 52px}.place-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.place-card{min-height:48px;padding:10px 30px 10px 11px}.place-name{font-size:12px}.place-arrow{right:10px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/${lang}/places/france"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="copy"><nav class="eyebrow" aria-label="Breadcrumb"><a href="/${lang}/places/france">${escapeHtml(lang === 'cs' ? 'Francie' : ({de:'Frankreich',en:'France',es:'Francia',fr:'France',it:'Francia',nl:'Frankrijk'}[lang]))}</a><span aria-hidden="true">›</span><span aria-current="page">${escapeHtml(pageName)}</span></nav><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(pageName)}</h1><p class="hook">${escapeHtml(t.hook)}</p><p class="hook" style="font-size:14px;margin-top:18px;color:#9eafb9">${escapeHtml(t.support)}</p></div></section>
<section class="discovery" aria-labelledby="discovery-heading"><h2 id="discovery-heading">${escapeHtml(t.discoveryHeading)}</h2><p class="discovery-intro">${escapeHtml(t.discoveryIntro)}</p><div class="place-grid">${cards}</div><a class="parent-link" href="/${lang}/places/france">← ${escapeHtml(t.back)}</a></section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/france">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
