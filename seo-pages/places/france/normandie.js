import regionRegistry from '../../../data/geography/regions.json' with { type: 'json' }
import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
const SITE = 'https://europe-explorer.org'
const SLUG = '/places/france/normandie'
const NAME = 'Normandie'
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

const LANGS = {
  "cs": {
{
  "cs": {
    "locale": "cs_CZ",
    "title": "Normandie – Rouen, pobřeží a dědictví vévodů | Europe Explorer",
    "description": "Objevte Normandii: Rouen, Caen, přístavy, gotická opatství, pobřeží vylodění a krajinu mezi Seinou a Lamanšským průlivem.",
    "eyebrow": "FRANCIE · NORMANDIE",
    "kicker": "Mezi ústím Seiny, historickými městy a pobřežím Lamanšského průlivu",
    "hook": "Normandie spojuje dramatické pobřeží Lamanšského průlivu s údolími Seiny, zelenou krajinou bocage a městy, která formovala evropské dějiny. Region tvoří pět departementů a jeho dnešní hranice vznikly v roce 2016 sloučením někdejší Horní a Dolní Normandie. Rouen připomíná vikingské kořeny vévodství, gotickou katedrálu a příběh Johanky z Arku. Caen je spojeno s Vilémem Dobyvatelem, hradem a dvěma románskými opatstvími. Na pobřeží se odehrála spojenecká vylodění v červnu 1944, zatímco Le Havre ukazuje mimořádnou poválečnou obnovu zapsanou na seznam UNESCO. Lisieux přitahuje poutníky k bazilice svaté Terezie a Bayeux uchovává slavnou tapisérii. Normandie nabízí přístavy, kláštery, paměť války i venkovskou krajinu Pays d’Auge.",
    "support": "Tento rozcestník představuje administrativní region Normandie. Region není samostatnou mapovou destinací a nemá vlastní fotografii, mapový bod ani Nearest 8.",
    "cta": "Prozkoumat Normandii",
    "discoveryHeading": "Města a místa Normandie",
    "discoveryIntro": "Začněte v Rouenu, pokračujte přes přístavní Le Havre a Caen a poznejte také poutní Lisieux.",
    "back": "Zpět na Francii",
    "tag": "REGIONÁLNÍ PRŮVODCE",
    "cards": [
      [
        "Rouen",
        "/places/france/rouen"
      ],
      [
        "Le Havre",
        "/places/france/le-havre"
      ],
      [
        "Caen",
        "/places/france/caen"
      ],
      [
        "Lisieux",
        "/places/france/lisieux"
      ]
    ]
  },
  "de": {
    "locale": "de_DE",
    "title": "Normandie – Rouen, Küste und das Erbe der Herzöge | Europe Explorer",
    "description": "Entdecken Sie die Normandie mit Rouen, Caen, Häfen, gotischen Abteien, den Landungsstränden und der Landschaft zwischen Seine und Ärmelkanal.",
    "eyebrow": "FRANKREICH · NORMANDIE",
    "kicker": "Zwischen Seine-Mündung, historischen Städten und Kanalküste",
    "hook": "Die Normandie verbindet die dramatische Küste des Ärmelkanals mit dem Seine-Tal, der grünen Bocage-Landschaft und Städten, die Europas Geschichte geprägt haben. Die heutige Region umfasst fünf Départements und entstand 2016 durch den Zusammenschluss der früheren Regionen Haute- und Basse-Normandie. Rouen erinnert an die Wikingerwurzeln des Herzogtums, seine gotische Kathedrale und Jeanne d’Arc. Caen ist eng mit Wilhelm dem Eroberer, seiner Burg und zwei romanischen Abteien verbunden. An der Küste begann im Juni 1944 die alliierte Landung; Le Havre zeigt einen außergewöhnlichen Wiederaufbau nach dem Krieg, der zum UNESCO-Welterbe gehört. Lisieux zieht Pilger zur Basilika der heiligen Thérèse an, während Bayeux den berühmten Teppich bewahrt. Die Normandie vereint Häfen, Klöster, Kriegserinnerung und die ländliche Landschaft des Pays d’Auge.",
    "support": "Dieser Verzeichnisführer stellt die Verwaltungsregion Normandie vor. Die Region ist kein eigenes Kartenziel und hat weder ein eigenes Foto noch einen Kartenpunkt oder Nearest 8.",
    "cta": "Normandie entdecken",
    "discoveryHeading": "Städte und Orte der Normandie",
    "discoveryIntro": "Beginnen Sie in Rouen, fahren Sie weiter zum Hafen von Le Havre und nach Caen und entdecken Sie das Pilgerziel Lisieux.",
    "back": "Zurück nach Frankreich",
    "tag": "REGIONALER REISEFÜHRER",
    "cards": [
      [
        "Rouen",
        "/places/france/rouen"
      ],
      [
        "Le Havre",
        "/places/france/le-havre"
      ],
      [
        "Caen",
        "/places/france/caen"
      ],
      [
        "Lisieux",
        "/places/france/lisieux"
      ]
    ]
  },
  "en": {
    "locale": "en_GB",
    "title": "Normandy – Rouen, the coast and the legacy of the dukes | Europe Explorer",
    "description": "Discover Normandy: Rouen, Caen, historic ports, Gothic abbeys, the D-Day coast and landscapes between the Seine and the Channel.",
    "eyebrow": "FRANCE · NORMANDY",
    "kicker": "Between the Seine estuary, historic cities and the Channel coast",
    "hook": "Normandy brings together the dramatic Channel shoreline, the Seine valley, green bocage countryside and towns that shaped European history. Today’s region has five departments and took its present form in 2016, when the former Upper and Lower Normandy regions merged. Rouen recalls the duchy’s Viking roots, its Gothic cathedral and the story of Joan of Arc. Caen is closely linked with William the Conqueror, his castle and two Romanesque abbeys. The Allied landings began along the coast in June 1944, while Le Havre offers an exceptional example of post-war reconstruction recognised by UNESCO. Lisieux draws pilgrims to the Basilica of Saint Thérèse, and Bayeux preserves its celebrated tapestry. Normandy combines working ports, monastic heritage, remembrance landscapes and the pastoral scenery of the Pays d’Auge.",
    "support": "This directory introduces the administrative region of Normandy. The region is not a standalone map destination and has no regional photograph, map pin or Nearest 8.",
    "cta": "Explore Normandy",
    "discoveryHeading": "Cities and places in Normandy",
    "discoveryIntro": "Start in Rouen, continue to the port city of Le Havre and Caen, and discover the pilgrimage town of Lisieux.",
    "back": "Back to France",
    "tag": "REGIONAL GUIDE",
    "cards": [
      [
        "Rouen",
        "/places/france/rouen"
      ],
      [
        "Le Havre",
        "/places/france/le-havre"
      ],
      [
        "Caen",
        "/places/france/caen"
      ],
      [
        "Lisieux",
        "/places/france/lisieux"
      ]
    ]
  },
  "es": {
    "locale": "es_ES",
    "title": "Normandía – Ruan, la costa y el legado de los duques | Europe Explorer",
    "description": "Descubre Normandía: Ruan, Caen, puertos históricos, abadías góticas, la costa del Desembarco y paisajes entre el Sena y el canal.",
    "eyebrow": "FRANCIA · NORMANDÍA",
    "kicker": "Entre la desembocadura del Sena, ciudades históricas y la costa del canal",
    "hook": "Normandía reúne el litoral del canal de la Mancha, el valle del Sena, el paisaje verde de bocage y ciudades que marcaron la historia europea. La región actual comprende cinco departamentos y tomó su forma en 2016, al unirse las antiguas regiones de Alta y Baja Normandía. Ruan recuerda los orígenes vikingos del ducado, su catedral gótica y la historia de Juana de Arco. Caen está ligada a Guillermo el Conquistador, su castillo y dos abadías románicas. En junio de 1944 comenzaron en esta costa los desembarcos aliados, mientras que Le Havre muestra una excepcional reconstrucción de posguerra reconocida por la UNESCO. Lisieux atrae peregrinos a la basílica de Santa Teresa y Bayeux conserva su célebre tapiz. Normandía combina puertos activos, monasterios, memoria de la guerra y el paisaje rural del Pays d’Auge.",
    "support": "Este directorio presenta la región administrativa de Normandía. La región no es un destino cartográfico independiente y no tiene fotografía, punto de mapa ni Nearest 8 propios.",
    "cta": "Explorar Normandía",
    "discoveryHeading": "Ciudades y lugares de Normandía",
    "discoveryIntro": "Empieza en Ruan, continúa por el puerto de Le Havre y Caen y descubre también la ciudad de peregrinación de Lisieux.",
    "back": "Volver a Francia",
    "tag": "GUÍA REGIONAL",
    "cards": [
      [
        "Rouen",
        "/places/france/rouen"
      ],
      [
        "Le Havre",
        "/places/france/le-havre"
      ],
      [
        "Caen",
        "/places/france/caen"
      ],
      [
        "Lisieux",
        "/places/france/lisieux"
      ]
    ]
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Normandie – Rouen, littoral et héritage des ducs | Europe Explorer",
    "description": "Découvrez la Normandie : Rouen, Caen, ports historiques, abbayes gothiques, plages du Débarquement et paysages entre Seine et Manche.",
    "eyebrow": "FRANCE · NORMANDIE",
    "kicker": "Entre estuaire de la Seine, villes historiques et littoral de la Manche",
    "hook": "La Normandie réunit le littoral spectaculaire de la Manche, la vallée de la Seine, le bocage verdoyant et des villes qui ont marqué l’histoire européenne. La région actuelle compte cinq départements et a pris sa forme en 2016 avec la fusion des anciennes Haute et Basse-Normandie. Rouen rappelle les origines vikings du duché, sa cathédrale gothique et l’histoire de Jeanne d’Arc. Caen est liée à Guillaume le Conquérant, à son château et à deux abbayes romanes. Les débarquements alliés commencent sur cette côte en juin 1944, tandis que Le Havre présente une reconstruction d’après-guerre exceptionnelle inscrite à l’UNESCO. Lisieux attire les pèlerins à la basilique Sainte-Thérèse et Bayeux conserve sa célèbre tapisserie. La Normandie associe ports vivants, patrimoine monastique, lieux de mémoire et paysages du Pays d’Auge.",
    "support": "Ce répertoire présente la région administrative de Normandie. La région n’est pas une destination cartographique autonome et ne possède ni photographie, ni point de carte, ni Nearest 8.",
    "cta": "Explorer la Normandie",
    "discoveryHeading": "Villes et lieux de Normandie",
    "discoveryIntro": "Commencez par Rouen, poursuivez vers le port du Havre et Caen, puis découvrez la ville de pèlerinage de Lisieux.",
    "back": "Retour en France",
    "tag": "GUIDE RÉGIONAL",
    "cards": [
      [
        "Rouen",
        "/places/france/rouen"
      ],
      [
        "Le Havre",
        "/places/france/le-havre"
      ],
      [
        "Caen",
        "/places/france/caen"
      ],
      [
        "Lisieux",
        "/places/france/lisieux"
      ]
    ]
  },
  "it": {
    "locale": "it_IT",
    "title": "Normandia – Rouen, costa ed eredità dei duchi | Europe Explorer",
    "description": "Scopri la Normandia: Rouen, Caen, porti storici, abbazie gotiche, costa dello sbarco e paesaggi tra Senna e Manica.",
    "eyebrow": "FRANCIA · NORMANDIA",
    "kicker": "Tra l’estuario della Senna, città storiche e costa della Manica",
    "hook": "La Normandia riunisce la spettacolare costa della Manica, la valle della Senna, il verde paesaggio del bocage e città che hanno segnato la storia europea. La regione attuale comprende cinque dipartimenti e ha assunto la forma odierna nel 2016, con la fusione delle precedenti Alta e Bassa Normandia. Rouen ricorda le origini vichinghe del ducato, la cattedrale gotica e la vicenda di Giovanna d’Arco. Caen è legata a Guglielmo il Conquistatore, al suo castello e a due abbazie romaniche. Nel giugno 1944 gli sbarchi alleati iniziarono lungo questa costa, mentre Le Havre mostra una straordinaria ricostruzione del dopoguerra riconosciuta dall’UNESCO. Lisieux richiama pellegrini alla basilica di Santa Teresa e Bayeux custodisce il celebre arazzo. La Normandia unisce porti attivi, monasteri, luoghi della memoria e paesaggi rurali del Pays d’Auge.",
    "support": "Questa guida presenta la regione amministrativa della Normandia. La regione non è una destinazione cartografica autonoma e non ha fotografia, punto mappa o Nearest 8.",
    "cta": "Esplora la Normandia",
    "discoveryHeading": "Città e luoghi della Normandia",
    "discoveryIntro": "Inizia da Rouen, prosegui verso il porto di Le Havre e Caen e scopri la città di pellegrinaggio di Lisieux.",
    "back": "Torna alla Francia",
    "tag": "GUIDA REGIONALE",
    "cards": [
      [
        "Rouen",
        "/places/france/rouen"
      ],
      [
        "Le Havre",
        "/places/france/le-havre"
      ],
      [
        "Caen",
        "/places/france/caen"
      ],
      [
        "Lisieux",
        "/places/france/lisieux"
      ]
    ]
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Normandië – Rouen, de kust en het erfgoed van de hertogen | Europe Explorer",
    "description": "Ontdek Normandië: Rouen, Caen, historische havens, gotische abdijen, de D-Day-kust en landschappen tussen Seine en Kanaal.",
    "eyebrow": "FRANKRIJK · NORMANDIË",
    "kicker": "Tussen de monding van de Seine, historische steden en de Kanaalkust",
    "hook": "Normandië brengt de indrukwekkende Kanaalkust samen met het dal van de Seine, het groene bocagelandschap en steden die de Europese geschiedenis hebben gevormd. De huidige regio telt vijf departementen en kreeg haar vorm in 2016 door de samenvoeging van het vroegere Haute- en Basse-Normandie. Rouen herinnert aan de Vikingwortels van het hertogdom, de gotische kathedraal en het verhaal van Jeanne d’Arc. Caen is verbonden met Willem de Veroveraar, zijn kasteel en twee romaanse abdijen. In juni 1944 begon langs deze kust de geallieerde landing; Le Havre toont een uitzonderlijke naoorlogse wederopbouw die door UNESCO is erkend. Lisieux trekt pelgrims naar de basiliek van de heilige Theresia en Bayeux bewaart het beroemde tapijt. Normandië verenigt werkhavens, kloostererfgoed, herinneringsplaatsen en het landelijke landschap van de Pays d’Auge.",
    "support": "Deze gids presenteert de administratieve regio Normandië. De regio is geen zelfstandige kaartbestemming en heeft geen eigen foto, kaartpunt of Nearest 8.",
    "cta": "Ontdek Normandië",
    "discoveryHeading": "Steden en plaatsen in Normandië",
    "discoveryIntro": "Begin in Rouen, reis verder naar de havenstad Le Havre en Caen en ontdek ook bedevaartsoord Lisieux.",
    "back": "Terug naar Frankrijk",
    "tag": "REGIONALE GIDS",
    "cards": [
      [
        "Rouen",
        "/places/france/rouen"
      ],
      [
        "Le Havre",
        "/places/france/le-havre"
      ],
      [
        "Caen",
        "/places/france/caen"
      ],
      [
        "Lisieux",
        "/places/france/lisieux"
      ]
    ]
  }
}scapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })

  const region = regionRegistry.regions.find(item => item.id === 'fr-normandie')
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
      alternateName: ['Hauts-de-France', 'Nord-Pas-de-Calais-Picardie', 'Alta Francia'],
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
