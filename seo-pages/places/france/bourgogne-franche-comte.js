import regionRegistry from '../../../data/geography/regions.json' with { type: 'json' }
import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
const SITE = 'https://europe-explorer.org'
const SLUG = '/places/france/bourgogne-franche-comte'
const NAME = 'Bourgogne-Franche-Comté'
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Burgundsko-Franche-Comté – vinice, Jura a historická města | Europe Explorer",
    "description": "Poznejte Dijon, Beaune, burgundské vinice, pohoří Jura a historická města východní Francie.",
    "eyebrow": "FRANCIE · BURGUNDSKO-FRANCHE-COMTÉ",
    "kicker": "Od burgundských vinic k pohoří Jura",
    "hook": "Burgundsko-Franche-Comté vzniklo v roce 2016 sloučením Burgundska a Franche-Comté. Osm departementů propojuje vinice Côte-d’Or, lesy Morvanu, údolí Saôny a horskou krajinu Jury. Dijon připomíná moc burgundských vévodů a slavnou gastronomii, Beaune je proslulé Hospices a vinařskými aukcemi. Region spojuje vinařskou kulturu, průmyslovou tradici, historická města a rozsáhlou venkovskou krajinu.",
    "support": "Regionální rozcestník odkazuje na samostatné městské průvodce. Nemá vlastní fotografii, mapový bod ani blízké cíle.",
    "cta": "Prozkoumat region",
    "discoveryHeading": "Města a příběhy Burgundska-Franche-Comté",
    "discoveryIntro": "Prozkoumejte Dijon, Beaune, Besançon, Montbéliard, Lons-le-Saunier, Dole, Nevers, Cosne-Cours-sur-Loire, Vesoul, Héricourt, Mâcon a Chalon-sur-Saône.",
    "back": "Zpět na Francii",
    "tag": "REGIONÁLNÍ PRŮVODCE",
    "cards": [
      [
        "Dijon",
        "/places/france/dijon"
      ],
      [
        "Beaune",
        "/places/france/beaune"
      ],
      [
        "Besançon",
        "/places/france/besancon"
      ],
      [
        "Montbéliard",
        "/places/france/montbeliard"
      ],
      [
        "Lons-le-Saunier",
        "/places/france/lons-le-saunier"
      ],
      [
        "Dole",
        "/places/france/dole"
      ],
      [
        "Nevers",
        "/places/france/nevers"
      ],
      [
        "Cosne-Cours-sur-Loire",
        "/places/france/cosne-cours-sur-loire"
      ],
      [
        "Vesoul",
        "/places/france/vesoul"
      ],
      [
        "Héricourt",
        "/places/france/hericourt"
      ],
      [
        "Mâcon",
        "/places/france/macon"
      ],
      [
        "Chalon-sur-Saône",
        "/places/france/chalon-sur-saone"
      ],
      [
        "Auxerre",
        "/places/france/auxerre"
      ],
      [
        "Sens",
        "/places/france/sens"
      ],
      [
        "Belfort",
        "/places/france/belfort"
      ],
      [
        "Delle",
        "/places/france/delle"
      ]
    ]
  },
  "de": {
    "locale": "de_DE",
    "title": "Bourgogne-Franche-Comté – Weinberge, Jura und historische Städte | Europe Explorer",
    "description": "Entdecken Sie Dijon, Beaune, die Weinberge Burgunds, den Jura und historische Städte Ostfrankreichs.",
    "eyebrow": "FRANKREICH · BOURGOGNE-FRANCHE-COMTÉ",
    "kicker": "Von Burgunds Weinbergen bis zum Jura",
    "hook": "Bourgogne-Franche-Comté entstand 2016 durch den Zusammenschluss von Burgund und Franche-Comté. Acht Départements verbinden die Weinberge der Côte-d’Or, die Wälder des Morvan, das Saônetal und den Jura. Dijon erinnert an die Macht der burgundischen Herzöge und eine berühmte Küche; Beaune ist für das Hospiz und seine Weinauktionen bekannt. Die Region vereint Weinbau, Industriegeschichte und historische Städte.",
    "support": "Dieser regionale Wegweiser verlinkt auf eigene Stadtführer. Er besitzt kein eigenes Foto, keinen Kartenpunkt und keine Nahziele.",
    "cta": "Region entdecken",
    "discoveryHeading": "Städte und Geschichten der Bourgogne-Franche-Comté",
    "discoveryIntro": "Entdecken Sie Dijon, Beaune, Besançon, Montbéliard, Lons-le-Saunier, Dole, Nevers, Cosne-Cours-sur-Loire, Vesoul, Héricourt, Mâcon und Chalon-sur-Saône.",
    "back": "Zurück nach Frankreich",
    "tag": "REGIONALER REISEFÜHRER",
    "cards": [
      [
        "Dijon",
        "/places/france/dijon"
      ],
      [
        "Beaune",
        "/places/france/beaune"
      ],
      [
        "Besançon",
        "/places/france/besancon"
      ],
      [
        "Montbéliard",
        "/places/france/montbeliard"
      ],
      [
        "Lons-le-Saunier",
        "/places/france/lons-le-saunier"
      ],
      [
        "Dole",
        "/places/france/dole"
      ],
      [
        "Nevers",
        "/places/france/nevers"
      ],
      [
        "Cosne-Cours-sur-Loire",
        "/places/france/cosne-cours-sur-loire"
      ],
      [
        "Vesoul",
        "/places/france/vesoul"
      ],
      [
        "Héricourt",
        "/places/france/hericourt"
      ],
      [
        "Mâcon",
        "/places/france/macon"
      ],
      [
        "Chalon-sur-Saône",
        "/places/france/chalon-sur-saone"
      ],
      [
        "Auxerre",
        "/places/france/auxerre"
      ],
      [
        "Sens",
        "/places/france/sens"
      ],
      [
        "Belfort",
        "/places/france/belfort"
      ],
      [
        "Delle",
        "/places/france/delle"
      ]
    ]
  },
  "en": {
    "locale": "en_US",
    "title": "Bourgogne-Franche-Comté – vineyards, the Jura and historic towns | Europe Explorer",
    "description": "Explore Dijon, Beaune, Burgundy vineyards, the Jura mountains and historic towns in eastern France.",
    "eyebrow": "FRANCE · BOURGOGNE-FRANCHE-COMTÉ",
    "kicker": "From Burgundy’s vineyards to the Jura",
    "hook": "Bourgogne-Franche-Comté was created in 2016 by merging Burgundy and Franche-Comté. Its eight departments bring together the vineyards of the Côte-d’Or, the forests of the Morvan, the Saône valley and the Jura mountains. Dijon recalls the Dukes of Burgundy and celebrated regional food; Beaune is known for its historic Hospices and wine auction. The region connects wine traditions, industrial heritage and historic towns.",
    "support": "This regional hub links to individual city guides. It has no regional hero photo, map point or nearby-place list.",
    "cta": "Explore the region",
    "discoveryHeading": "Cities and stories of Bourgogne-Franche-Comté",
    "discoveryIntro": "Explore Dijon, Beaune, Besançon, Montbéliard, Lons-le-Saunier, Dole, Nevers, Cosne-Cours-sur-Loire, Vesoul, Héricourt, Mâcon and Chalon-sur-Saône.",
    "back": "Back to France",
    "tag": "REGIONAL GUIDE",
    "cards": [
      [
        "Dijon",
        "/places/france/dijon"
      ],
      [
        "Beaune",
        "/places/france/beaune"
      ],
      [
        "Besançon",
        "/places/france/besancon"
      ],
      [
        "Montbéliard",
        "/places/france/montbeliard"
      ],
      [
        "Lons-le-Saunier",
        "/places/france/lons-le-saunier"
      ],
      [
        "Dole",
        "/places/france/dole"
      ],
      [
        "Nevers",
        "/places/france/nevers"
      ],
      [
        "Cosne-Cours-sur-Loire",
        "/places/france/cosne-cours-sur-loire"
      ],
      [
        "Vesoul",
        "/places/france/vesoul"
      ],
      [
        "Héricourt",
        "/places/france/hericourt"
      ],
      [
        "Mâcon",
        "/places/france/macon"
      ],
      [
        "Chalon-sur-Saône",
        "/places/france/chalon-sur-saone"
      ],
      [
        "Auxerre",
        "/places/france/auxerre"
      ],
      [
        "Sens",
        "/places/france/sens"
      ],
      [
        "Belfort",
        "/places/france/belfort"
      ],
      [
        "Delle",
        "/places/france/delle"
      ]
    ]
  },
  "es": {
    "locale": "es_ES",
    "title": "Borgoña-Franco Condado – viñedos, Jura y ciudades históricas | Europe Explorer",
    "description": "Descubre Dijon, Beaune, los viñedos de Borgoña, el Jura y las ciudades históricas del este de Francia.",
    "eyebrow": "FRANCIA · BORGOÑA-FRANCO CONDADO",
    "kicker": "De los viñedos de Borgoña a las montañas del Jura",
    "hook": "Borgoña-Franco Condado nació en 2016 de la unión de Borgoña y Franco Condado. Sus ocho departamentos reúnen los viñedos de Côte-d’Or, los bosques del Morvan, el valle del Saona y las montañas del Jura. Dijon recuerda el poder de los duques de Borgoña y su gastronomía; Beaune es conocida por sus Hospices y la subasta de vinos. La región combina tradición vitivinícola, patrimonio industrial y ciudades históricas.",
    "support": "Este directorio regional enlaza guías de ciudades. No tiene fotografía propia, punto en el mapa ni lista de lugares cercanos.",
    "cta": "Explorar la región",
    "discoveryHeading": "Ciudades e historias de Borgoña-Franco Condado",
    "discoveryIntro": "Descubre Dijon, Beaune, Besançon, Montbéliard, Lons-le-Saunier, Dole, Nevers, Cosne-Cours-sur-Loire, Vesoul, Héricourt, Mâcon y Chalon-sur-Saône.",
    "back": "Volver a Francia",
    "tag": "GUÍA REGIONAL",
    "cards": [
      [
        "Dijon",
        "/places/france/dijon"
      ],
      [
        "Beaune",
        "/places/france/beaune"
      ],
      [
        "Besançon",
        "/places/france/besancon"
      ],
      [
        "Montbéliard",
        "/places/france/montbeliard"
      ],
      [
        "Lons-le-Saunier",
        "/places/france/lons-le-saunier"
      ],
      [
        "Dole",
        "/places/france/dole"
      ],
      [
        "Nevers",
        "/places/france/nevers"
      ],
      [
        "Cosne-Cours-sur-Loire",
        "/places/france/cosne-cours-sur-loire"
      ],
      [
        "Vesoul",
        "/places/france/vesoul"
      ],
      [
        "Héricourt",
        "/places/france/hericourt"
      ],
      [
        "Mâcon",
        "/places/france/macon"
      ],
      [
        "Chalon-sur-Saône",
        "/places/france/chalon-sur-saone"
      ],
      [
        "Auxerre",
        "/places/france/auxerre"
      ],
      [
        "Sens",
        "/places/france/sens"
      ],
      [
        "Belfort",
        "/places/france/belfort"
      ],
      [
        "Delle",
        "/places/france/delle"
      ]
    ]
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Bourgogne-Franche-Comté – vignobles, Jura et villes d’histoire | Europe Explorer",
    "description": "Découvrez Dijon, Beaune, les vignobles bourguignons, le Jura et les villes historiques de l’est de la France.",
    "eyebrow": "FRANCE · BOURGOGNE-FRANCHE-COMTÉ",
    "kicker": "Des vignobles de Bourgogne aux montagnes du Jura",
    "hook": "La Bourgogne-Franche-Comté est née en 2016 de la fusion de la Bourgogne et de la Franche-Comté. Ses huit départements réunissent les vignobles de la Côte-d’Or, les forêts du Morvan, la vallée de la Saône et les reliefs du Jura. Dijon rappelle la puissance des ducs de Bourgogne et une gastronomie réputée ; Beaune est célèbre pour ses Hospices et sa vente aux enchères de vins. La région associe traditions viticoles, patrimoine industriel et villes historiques.",
    "support": "Ce guide régional renvoie vers des guides de villes. Il ne possède ni photographie propre, ni point cartographique, ni liste de lieux proches.",
    "cta": "Explorer la région",
    "discoveryHeading": "Villes et histoires de Bourgogne-Franche-Comté",
    "discoveryIntro": "Découvrez Dijon, Beaune, Besançon, Montbéliard, Lons-le-Saunier, Dole, Nevers, Cosne-Cours-sur-Loire, Vesoul, Héricourt, Mâcon et Chalon-sur-Saône.",
    "back": "Retour en France",
    "tag": "GUIDE RÉGIONAL",
    "cards": [
      [
        "Dijon",
        "/places/france/dijon"
      ],
      [
        "Beaune",
        "/places/france/beaune"
      ],
      [
        "Besançon",
        "/places/france/besancon"
      ],
      [
        "Montbéliard",
        "/places/france/montbeliard"
      ],
      [
        "Lons-le-Saunier",
        "/places/france/lons-le-saunier"
      ],
      [
        "Dole",
        "/places/france/dole"
      ],
      [
        "Nevers",
        "/places/france/nevers"
      ],
      [
        "Cosne-Cours-sur-Loire",
        "/places/france/cosne-cours-sur-loire"
      ],
      [
        "Vesoul",
        "/places/france/vesoul"
      ],
      [
        "Héricourt",
        "/places/france/hericourt"
      ],
      [
        "Mâcon",
        "/places/france/macon"
      ],
      [
        "Chalon-sur-Saône",
        "/places/france/chalon-sur-saone"
      ],
      [
        "Auxerre",
        "/places/france/auxerre"
      ],
      [
        "Sens",
        "/places/france/sens"
      ],
      [
        "Belfort",
        "/places/france/belfort"
      ],
      [
        "Delle",
        "/places/france/delle"
      ]
    ]
  },
  "it": {
    "locale": "it_IT",
    "title": "Borgogna-Franca Contea – vigneti, Giura e città storiche | Europe Explorer",
    "description": "Scopri Digione, Beaune, i vigneti di Borgogna, il Giura e le città storiche della Francia orientale.",
    "eyebrow": "FRANCIA · BORGOGNA-FRANCA CONTEA",
    "kicker": "Dai vigneti di Borgogna alle montagne del Giura",
    "hook": "La Borgogna-Franca Contea è nata nel 2016 dalla fusione di Borgogna e Franca Contea. Gli otto dipartimenti comprendono i vigneti della Côte-d’Or, le foreste del Morvan, la valle della Saona e i rilievi del Giura. Digione ricorda il potere dei duchi di Borgogna e la sua gastronomia; Beaune è celebre per gli Hospices e l’asta dei vini. La regione unisce tradizioni vinicole, patrimonio industriale e città storiche.",
    "support": "Questa pagina regionale rimanda alle guide delle singole città. Non ha una fotografia propria, un punto sulla mappa o un elenco di luoghi vicini.",
    "cta": "Esplora la regione",
    "discoveryHeading": "Città e storie della Borgogna-Franca Contea",
    "discoveryIntro": "Scopri Digione, Beaune, Besançon, Montbéliard, Lons-le-Saunier, Dole, Nevers, Cosne-Cours-sur-Loire, Vesoul, Héricourt, Mâcon e Chalon-sur-Saône.",
    "back": "Torna in Francia",
    "tag": "GUIDA REGIONALE",
    "cards": [
      [
        "Dijon",
        "/places/france/dijon"
      ],
      [
        "Beaune",
        "/places/france/beaune"
      ],
      [
        "Besançon",
        "/places/france/besancon"
      ],
      [
        "Montbéliard",
        "/places/france/montbeliard"
      ],
      [
        "Lons-le-Saunier",
        "/places/france/lons-le-saunier"
      ],
      [
        "Dole",
        "/places/france/dole"
      ],
      [
        "Nevers",
        "/places/france/nevers"
      ],
      [
        "Cosne-Cours-sur-Loire",
        "/places/france/cosne-cours-sur-loire"
      ],
      [
        "Vesoul",
        "/places/france/vesoul"
      ],
      [
        "Héricourt",
        "/places/france/hericourt"
      ],
      [
        "Mâcon",
        "/places/france/macon"
      ],
      [
        "Chalon-sur-Saône",
        "/places/france/chalon-sur-saone"
      ],
      [
        "Auxerre",
        "/places/france/auxerre"
      ],
      [
        "Sens",
        "/places/france/sens"
      ],
      [
        "Belfort",
        "/places/france/belfort"
      ],
      [
        "Delle",
        "/places/france/delle"
      ]
    ]
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Bourgogne-Franche-Comté – wijngaarden, Jura en historische steden | Europe Explorer",
    "description": "Ontdek Dijon, Beaune, de Bourgondische wijngaarden, het Juragebergte en historische steden in Oost-Frankrijk.",
    "eyebrow": "FRANKRIJK · BOURGOGNE-FRANCHE-COMTÉ",
    "kicker": "Van de wijngaarden van Bourgondië naar het Juragebergte",
    "hook": "Bourgogne-Franche-Comté ontstond in 2016 door de samenvoeging van Bourgondië en Franche-Comté. De acht departementen omvatten de wijngaarden van de Côte-d’Or, de bossen van de Morvan, de Saônevallei en het Juragebergte. Dijon herinnert aan de hertogen van Bourgondië en de beroemde keuken; Beaune staat bekend om de historische Hospices en de wijnveiling. De regio verbindt wijntradities, industrieel erfgoed en historische steden.",
    "support": "Deze regionale hub verwijst naar afzonderlijke stadsgidsen. De regio heeft geen eigen foto, kaartpunt of lijst met nabijgelegen plaatsen.",
    "cta": "Ontdek de regio",
    "discoveryHeading": "Steden en verhalen van Bourgogne-Franche-Comté",
    "discoveryIntro": "Ontdek Dijon, Beaune, Besançon, Montbéliard, Lons-le-Saunier, Dole, Nevers, Cosne-Cours-sur-Loire, Vesoul, Héricourt, Mâcon en Chalon-sur-Saône.",
    "back": "Terug naar Frankrijk",
    "tag": "REGIONALE GIDS",
    "cards": [
      [
        "Dijon",
        "/places/france/dijon"
      ],
      [
        "Beaune",
        "/places/france/beaune"
      ],
      [
        "Besançon",
        "/places/france/besancon"
      ],
      [
        "Montbéliard",
        "/places/france/montbeliard"
      ],
      [
        "Lons-le-Saunier",
        "/places/france/lons-le-saunier"
      ],
      [
        "Dole",
        "/places/france/dole"
      ],
      [
        "Nevers",
        "/places/france/nevers"
      ],
      [
        "Cosne-Cours-sur-Loire",
        "/places/france/cosne-cours-sur-loire"
      ],
      [
        "Vesoul",
        "/places/france/vesoul"
      ],
      [
        "Héricourt",
        "/places/france/hericourt"
      ],
      [
        "Mâcon",
        "/places/france/macon"
      ],
      [
        "Chalon-sur-Saône",
        "/places/france/chalon-sur-saone"
      ],
      [
        "Auxerre",
        "/places/france/auxerre"
      ],
      [
        "Sens",
        "/places/france/sens"
      ],
      [
        "Belfort",
        "/places/france/belfort"
      ],
      [
        "Delle",
        "/places/france/delle"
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

  const region = regionRegistry.regions.find(item => item.id === 'fr-bourgogne-franche-comte')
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
      alternateName: ['Burgundy', 'Franche-Comté', 'Burgundy-Franche-Comté'],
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
