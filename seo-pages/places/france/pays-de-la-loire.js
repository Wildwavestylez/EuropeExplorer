import regionRegistry from '../../../data/geography/regions.json' with { type: 'json' }
import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
const SITE = 'https://europe-explorer.org'
const SLUG = '/places/france/pays-de-la-loire'
const NAME = 'Pays de la Loire'
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Pays de la Loire – Atlantické pobřeží a krajina Loiry | Europe Explorer",
    "description": "Poznejte západní Francii mezi Loirou a Atlantikem: Nantes, Saint-Nazaire, historická města, mokřady a pobřeží.",
    "eyebrow": "FRANCIE · PAYS DE LA LOIRE",
    "kicker": "Mezi řekou a Atlantikem",
    "hook": "Pays de la Loire spojuje široké údolí Loiry s atlantickým pobřežím. Nantes vypráví příběh někdejší bretaňské metropole, Saint-Nazaire připomíná průmyslovou sílu přístavu a loděnic, zatímco mokřady Brière, ostrovy a písečné pláže ukazují odlišnou tvář západní Francie. Region tvoří pět departementů a jeho krajinu propojují řeky, historická města, zámky i dlouhé pobřežní stezky.",
    "support": "Tento regionální rozcestník představuje Pays de la Loire jako celek. Městské průvodce Nantes, Saint-Nazaire, Angers, Cholet, Laval, Château-Gontier-sur-Mayenne a Le Mans doplňují různá historická i současná témata regionu.",
    "discoveryHeading": "Města a místa Pays de la Loire",
    "discoveryIntro": "Poznejte Nantes, Saint-Nazaire, Angers, Cholet, Laval, Château-Gontier-sur-Mayenne a Le Mans – od přístavů a hradů přes říční města až po římské hradby a katedrálu.",
    "back": "Zpět na Francii",
    "tag": "REGIONÁLNÍ PRŮVODCE",
    "cards": [
      [
        "Nantes",
        "/places/france/nantes"
      ],
      [
        "Saint-Nazaire",
        "/places/france/saint-nazaire"
      ],
      [
        "Angers",
        "/places/france/angers"
      ],
      [
        "Cholet",
        "/places/france/cholet"
      ],
      [
        "Laval",
        "/places/france/laval"
      ],
      [
        "Château-Gontier-sur-Mayenne",
        "/places/france/chateau-gontier-sur-mayenne"
      ],
      [
        "Le Mans",
        "/places/france/le-mans"
      ]
    ]
  },
  "de": {
    "locale": "de_DE",
    "title": "Pays de la Loire – Atlantikküste und Loirelandschaft | Europe Explorer",
    "description": "Entdecken Sie Westfrankreich zwischen Loire und Atlantik: Nantes, Saint-Nazaire, historische Städte, Feuchtgebiete und Küste.",
    "eyebrow": "FRANKREICH · PAYS DE LA LOIRE",
    "kicker": "Zwischen Fluss und Atlantik",
    "hook": "Pays de la Loire verbindet das weite Loiretal mit der Atlantikküste. Nantes erzählt von seiner Vergangenheit als bretonisches Machtzentrum, Saint-Nazaire steht für Hafenindustrie und Schiffbau, während die Sümpfe der Brière, Inseln und Sandstrände eine andere Seite Westfrankreichs zeigen. Die Region umfasst fünf Départements; Flüsse, historische Städte, Schlösser und lange Küstenwege prägen ihre vielfältige Landschaft.",
    "support": "Dieser regionale Wegweiser stellt Pays de la Loire als Ganzes vor. Stadtführer zu Nantes, Saint-Nazaire, Angers, Cholet, Laval, Château-Gontier-sur-Mayenne und Le Mans zeigen die Vielfalt der Region.",
    "discoveryHeading": "Städte und Orte in Pays de la Loire",
    "discoveryIntro": "Entdecken Sie Nantes, Saint-Nazaire, Angers, Cholet, Laval, Château-Gontier-sur-Mayenne und Le Mans – von Häfen und Burgen bis zu Flussstädten, Römermauern und Kathedrale.",
    "back": "Zurück nach Frankreich",
    "tag": "REGIONALER REISEFÜHRER",
    "cards": [
      [
        "Nantes",
        "/places/france/nantes"
      ],
      [
        "Saint-Nazaire",
        "/places/france/saint-nazaire"
      ],
      [
        "Angers",
        "/places/france/angers"
      ],
      [
        "Cholet",
        "/places/france/cholet"
      ],
      [
        "Laval",
        "/places/france/laval"
      ],
      [
        "Château-Gontier-sur-Mayenne",
        "/places/france/chateau-gontier-sur-mayenne"
      ],
      [
        "Le Mans",
        "/places/france/le-mans"
      ]
    ]
  },
  "en": {
    "locale": "en_GB",
    "title": "Pays de la Loire – Atlantic coast and Loire landscapes | Europe Explorer",
    "description": "Explore western France between the Loire and the Atlantic: Nantes, Saint-Nazaire, historic towns, wetlands and coastline.",
    "eyebrow": "FRANCE · PAYS DE LA LOIRE",
    "kicker": "Between river and Atlantic",
    "hook": "Pays de la Loire brings together the broad Loire Valley and the Atlantic coast. Nantes reflects its past as a centre of Breton power, while Saint-Nazaire tells the story of port industry and shipbuilding. The marshes of Brière, offshore islands and long sandy beaches reveal another side of western France. Five departments make up the region, whose landscapes are linked by rivers, historic towns, châteaux and coastal paths.",
    "support": "This regional guide introduces Pays de la Loire as a whole. City guides for Nantes, Saint-Nazaire, Angers, Cholet, Laval, Château-Gontier-sur-Mayenne and Le Mans reveal different layers of the region.",
    "discoveryHeading": "Cities and places in Pays de la Loire",
    "discoveryIntro": "Discover Nantes, Saint-Nazaire, Angers, Cholet, Laval, Château-Gontier-sur-Mayenne and Le Mans – from harbours and castles to riverside towns, Roman walls and a great cathedral.",
    "back": "Back to France",
    "tag": "REGIONAL GUIDE",
    "cards": [
      [
        "Nantes",
        "/places/france/nantes"
      ],
      [
        "Saint-Nazaire",
        "/places/france/saint-nazaire"
      ],
      [
        "Angers",
        "/places/france/angers"
      ],
      [
        "Cholet",
        "/places/france/cholet"
      ],
      [
        "Laval",
        "/places/france/laval"
      ],
      [
        "Château-Gontier-sur-Mayenne",
        "/places/france/chateau-gontier-sur-mayenne"
      ],
      [
        "Le Mans",
        "/places/france/le-mans"
      ]
    ]
  },
  "es": {
    "locale": "es_ES",
    "title": "Países del Loira – costa atlántica y paisajes del Loira | Europe Explorer",
    "description": "Explora el oeste de Francia entre el Loira y el Atlántico: Nantes, Saint-Nazaire, ciudades históricas, humedales y costa.",
    "eyebrow": "FRANCIA · PAÍSES DEL LOIRA",
    "kicker": "Entre el río y el Atlántico",
    "hook": "Los Países del Loira reúnen el amplio valle del Loira y la costa atlántica. Nantes conserva la memoria de su pasado como centro del poder bretón, mientras Saint-Nazaire cuenta la historia del puerto industrial y la construcción naval. Los humedales de Brière, las islas y las largas playas de arena muestran otra cara del oeste francés. La región comprende cinco departamentos y combina ríos, ciudades históricas, castillos y senderos litorales.",
    "support": "Esta guía regional presenta los Países del Loira en su conjunto. Las guías de Nantes, Saint-Nazaire, Angers, Cholet, Laval, Château-Gontier-sur-Mayenne y Le Mans muestran la diversidad del territorio.",
    "discoveryHeading": "Ciudades y lugares de los Países del Loira",
    "discoveryIntro": "Descubre Nantes, Saint-Nazaire, Angers, Cholet, Laval, Château-Gontier-sur-Mayenne y Le Mans: puertos, castillos, ciudades fluviales, murallas romanas y una gran catedral.",
    "back": "Volver a Francia",
    "tag": "GUÍA REGIONAL",
    "cards": [
      [
        "Nantes",
        "/places/france/nantes"
      ],
      [
        "Saint-Nazaire",
        "/places/france/saint-nazaire"
      ],
      [
        "Angers",
        "/places/france/angers"
      ],
      [
        "Cholet",
        "/places/france/cholet"
      ],
      [
        "Laval",
        "/places/france/laval"
      ],
      [
        "Château-Gontier-sur-Mayenne",
        "/places/france/chateau-gontier-sur-mayenne"
      ],
      [
        "Le Mans",
        "/places/france/le-mans"
      ]
    ]
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Pays de la Loire – côte atlantique et paysages de la Loire | Europe Explorer",
    "description": "Explorez l’ouest de la France entre Loire et Atlantique : Nantes, Saint-Nazaire, villes historiques, marais et littoral.",
    "eyebrow": "FRANCE · PAYS DE LA LOIRE",
    "kicker": "Entre fleuve et Atlantique",
    "hook": "Les Pays de la Loire réunissent la vaste vallée de la Loire et le littoral atlantique. Nantes garde la mémoire de son rôle historique au cœur du pouvoir breton, tandis que Saint-Nazaire raconte l’histoire du port industriel et de la construction navale. Les marais de Brière, les îles et les longues plages de sable révèlent une autre facette de l’ouest français. La région compte cinq départements et associe fleuves, villes anciennes, châteaux et chemins côtiers.",
    "support": "Ce guide régional présente les Pays de la Loire dans leur ensemble. Les guides de Nantes, Saint-Nazaire, Angers, Cholet, Laval, Château-Gontier-sur-Mayenne et Le Mans illustrent la diversité du territoire.",
    "discoveryHeading": "Villes et lieux des Pays de la Loire",
    "discoveryIntro": "Découvrez Nantes, Saint-Nazaire, Angers, Cholet, Laval, Château-Gontier-sur-Mayenne et Le Mans : ports, châteaux, villes fluviales, enceinte romaine et grande cathédrale.",
    "back": "Retour en France",
    "tag": "GUIDE RÉGIONAL",
    "cards": [
      [
        "Nantes",
        "/places/france/nantes"
      ],
      [
        "Saint-Nazaire",
        "/places/france/saint-nazaire"
      ],
      [
        "Angers",
        "/places/france/angers"
      ],
      [
        "Cholet",
        "/places/france/cholet"
      ],
      [
        "Laval",
        "/places/france/laval"
      ],
      [
        "Château-Gontier-sur-Mayenne",
        "/places/france/chateau-gontier-sur-mayenne"
      ],
      [
        "Le Mans",
        "/places/france/le-mans"
      ]
    ]
  },
  "it": {
    "locale": "it_IT",
    "title": "Paesi della Loira – costa atlantica e paesaggi della Loira | Europe Explorer",
    "description": "Scopri la Francia occidentale tra Loira e Atlantico: Nantes, Saint-Nazaire, città storiche, zone umide e costa.",
    "eyebrow": "FRANCIA · PAESI DELLA LOIRA",
    "kicker": "Tra fiume e Atlantico",
    "hook": "I Paesi della Loira riuniscono l’ampia valle della Loira e la costa atlantica. Nantes conserva la memoria del suo passato come centro del potere bretone, mentre Saint-Nazaire racconta la storia del porto industriale e della cantieristica. Le paludi della Brière, le isole e le lunghe spiagge sabbiose mostrano un altro volto della Francia occidentale. La regione comprende cinque dipartimenti e intreccia fiumi, città storiche, castelli e sentieri costieri.",
    "support": "Questa guida regionale presenta i Paesi della Loira nel loro insieme. Le guide di Nantes, Saint-Nazaire, Angers, Cholet, Laval, Château-Gontier-sur-Mayenne e Le Mans raccontano la varietà del territorio.",
    "discoveryHeading": "Città e luoghi dei Paesi della Loira",
    "discoveryIntro": "Scopri Nantes, Saint-Nazaire, Angers, Cholet, Laval, Château-Gontier-sur-Mayenne e Le Mans: porti, castelli, città fluviali, mura romane e una grande cattedrale.",
    "back": "Torna in Francia",
    "tag": "GUIDA REGIONALE",
    "cards": [
      [
        "Nantes",
        "/places/france/nantes"
      ],
      [
        "Saint-Nazaire",
        "/places/france/saint-nazaire"
      ],
      [
        "Angers",
        "/places/france/angers"
      ],
      [
        "Cholet",
        "/places/france/cholet"
      ],
      [
        "Laval",
        "/places/france/laval"
      ],
      [
        "Château-Gontier-sur-Mayenne",
        "/places/france/chateau-gontier-sur-mayenne"
      ],
      [
        "Le Mans",
        "/places/france/le-mans"
      ]
    ]
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Pays de la Loire – Atlantische kust en Loirelandschap | Europe Explorer",
    "description": "Ontdek West-Frankrijk tussen de Loire en de Atlantische Oceaan: Nantes, Saint-Nazaire, historische steden, moerassen en kust.",
    "eyebrow": "FRANKRIJK · PAYS DE LA LOIRE",
    "kicker": "Tussen rivier en oceaan",
    "hook": "Pays de la Loire verbindt het brede Loiredal met de Atlantische kust. Nantes herinnert aan zijn vroegere rol als centrum van de Bretonse macht; Saint-Nazaire vertelt het verhaal van de havenindustrie en scheepsbouw. De moerassen van Brière, eilanden en lange zandstranden tonen een andere kant van West-Frankrijk. De regio bestaat uit vijf departementen en brengt rivieren, historische steden, kastelen en kustpaden samen.",
    "support": "Deze regionale gids laat Pays de la Loire als geheel zien. Stadsgidsen voor Nantes, Saint-Nazaire, Angers, Cholet, Laval, Château-Gontier-sur-Mayenne en Le Mans tonen de veelzijdigheid van de regio.",
    "discoveryHeading": "Steden en plaatsen in Pays de la Loire",
    "discoveryIntro": "Ontdek Nantes, Saint-Nazaire, Angers, Cholet, Laval, Château-Gontier-sur-Mayenne en Le Mans – van havens en kastelen tot rivierstadjes, Romeinse muren en een grote kathedraal.",
    "back": "Terug naar Frankrijk",
    "tag": "REGIONALE GIDS",
    "cards": [
      [
        "Nantes",
        "/places/france/nantes"
      ],
      [
        "Saint-Nazaire",
        "/places/france/saint-nazaire"
      ],
      [
        "Angers",
        "/places/france/angers"
      ],
      [
        "Cholet",
        "/places/france/cholet"
      ],
      [
        "Laval",
        "/places/france/laval"
      ],
      [
        "Château-Gontier-sur-Mayenne",
        "/places/france/chateau-gontier-sur-mayenne"
      ],
      [
        "Le Mans",
        "/places/france/le-mans"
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

  const region = regionRegistry.regions.find(item => item.id === 'fr-pays-de-la-loire')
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
