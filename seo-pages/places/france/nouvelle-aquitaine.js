import regionRegistry from '../../../data/geography/regions.json' with { type: 'json' }
import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
const SITE = 'https://europe-explorer.org'
const SLUG = '/places/france/nouvelle-aquitaine'
const NAME = 'Nouvelle-Aquitaine'
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Nová Akvitánie – atlantické pobřeží, vinice a historická města | Europe Explorer",
    "description": "Poznejte Novou Akvitánii: rozlehlý jihozápad Francie od atlantických pláží přes údolí řek až k Pyrenejím.",
    "eyebrow": "FRANCIE · NOVÁ AKVITÁNIE",
    "kicker": "Od atlantického pobřeží k úpatí Pyrenejí",
    "hook": "Nová Akvitánie je rozlehlý jihozápad Francie, kde se atlantské pobřeží s dunami a borovými lesy potkává s vinicemi, říčními údolími a horskou krajinou. Současný region vznikl v roce 2016 sloučením Akvitánie, Limousinu a Poitou-Charentes a zahrnuje dvanáct departementů. Bordeaux a jeho vinařské zázemí představují jednu tvář oblasti, zatímco La Rochelle, Baskicko, Dordogne a Limousin ukazují její mimořádnou geografickou i kulturní rozmanitost.",
    "support": "Tento regionální rozcestník propojuje městské průvodce Nové Akvitánie. Jde o textový přehled regionu, nikoli samostatnou mapovou destinaci; nemá fotografii, mapový bod ani mapové CTA.",
    "discoveryHeading": "Města a místa Nové Akvitánie",
    "discoveryIntro": "Po Bordeaux pokračujte do Mérignacu, kde zámek Bourran a jeho park připomínají někdejší vinařskou krajinu na okraji metropole.",
    "back": "Zpět na Francii",
    "tag": "REGIONÁLNÍ PRŮVODCE",
    "cards": [
      [
        "Angoulême",
        "/places/france/angouleme"
      ],
      [
        "Cognac",
        "/places/france/cognac"
      ],
      [
        "La Rochelle",
        "/places/france/la-rochelle"
      ],
      [
        "Rochefort",
        "/places/france/rochefort"
      ],
      [
        "Tulle",
        "/places/france/tulle"
      ],
      [
        "Brive-la-Gaillarde",
        "/places/france/brive-la-gaillarde"
      ],
      [
        "Guéret",
        "/places/france/gueret"
      ],
      [
        "Aubusson",
        "/places/france/aubusson"
      ],
      [
        "Périgueux",
        "/places/france/perigueux"
      ],
      [
        "Bergerac",
        "/places/france/bergerac"
      ],
      [
        "Bordeaux",
        "/places/france/bordeaux"
      ],
      [
        "Mérignac",
        "/places/france/merignac"
      ]
    ]
  },
  "de": {
    "locale": "de_DE",
    "title": "Nouvelle-Aquitaine – Atlantikküste, Weinlandschaften und historische Städte | Europe Explorer",
    "description": "Entdecken Sie Nouvelle-Aquitaine im Südwesten Frankreichs: Atlantikstrände, Flusstäler, Weinbau und die Ausläufer der Pyrenäen.",
    "eyebrow": "FRANKREICH · NOUVELLE-AQUITAINE",
    "kicker": "Von der Atlantikküste bis zu den Pyrenäen",
    "hook": "Nouvelle-Aquitaine umfasst den weiten Südwesten Frankreichs: Atlantikstrände und Pinienwälder treffen auf Weinlandschaften, Flusstäler und Gebirgsräume. Die heutige Region entstand 2016 aus dem Zusammenschluss von Aquitanien, Limousin und Poitou-Charentes und umfasst zwölf Départements. Bordeaux und seine Weinregion zeigen nur eine Seite; La Rochelle, das Baskenland, die Dordogne und das Limousin machen die landschaftliche und kulturelle Vielfalt deutlich.",
    "support": "Dieser regionale Wegweiser verbindet die Stadtführer von Nouvelle-Aquitaine. Er ist eine reine Textübersicht und kein eigenes Kartenziel: ohne Foto, Kartenpunkt oder Karten-CTA.",
    "discoveryHeading": "Städte und Orte in Nouvelle-Aquitaine",
    "discoveryIntro": "Nach Bordeaux führt der Weg weiter nach Mérignac, wo Château Bourran und sein Park an die frühere Weinbaulandschaft am Rand der Metropole erinnern.",
    "back": "Zurück nach Frankreich",
    "tag": "REGIONALER REISEFÜHRER",
    "cards": [
      [
        "Angoulême",
        "/places/france/angouleme"
      ],
      [
        "Cognac",
        "/places/france/cognac"
      ],
      [
        "La Rochelle",
        "/places/france/la-rochelle"
      ],
      [
        "Rochefort",
        "/places/france/rochefort"
      ],
      [
        "Tulle",
        "/places/france/tulle"
      ],
      [
        "Brive-la-Gaillarde",
        "/places/france/brive-la-gaillarde"
      ],
      [
        "Guéret",
        "/places/france/gueret"
      ],
      [
        "Aubusson",
        "/places/france/aubusson"
      ],
      [
        "Périgueux",
        "/places/france/perigueux"
      ],
      [
        "Bergerac",
        "/places/france/bergerac"
      ],
      [
        "Bordeaux",
        "/places/france/bordeaux"
      ],
      [
        "Mérignac",
        "/places/france/merignac"
      ]
    ]
  },
  "en": {
    "locale": "en_GB",
    "title": "Nouvelle-Aquitaine – Atlantic coast, wine country and historic towns | Europe Explorer",
    "description": "Explore south-western France in Nouvelle-Aquitaine, from Atlantic beaches and river valleys to vineyards and the Pyrenean foothills.",
    "eyebrow": "FRANCE · NOUVELLE-AQUITAINE",
    "kicker": "From the Atlantic shore to the Pyrenean foothills",
    "hook": "Nouvelle-Aquitaine spans a vast sweep of south-western France, where Atlantic dunes and pine forests meet vineyards, river valleys and mountain landscapes. The present region was created in 2016 by merging Aquitaine, Limousin and Poitou-Charentes, bringing together twelve departments. Bordeaux and its vineyards are only one part of the picture: La Rochelle, the Basque Country, the Dordogne and Limousin reveal a remarkable range of landscapes and local identities.",
    "support": "This regional guide connects the city pages of Nouvelle-Aquitaine. It is a text-only overview, not a standalone map destination: it has no photograph, map point or map CTA.",
    "discoveryHeading": "Cities and places in Nouvelle-Aquitaine",
    "discoveryIntro": "After Bordeaux, continue to Mérignac, where Château Bourran and its park recall the former vineyard landscape on the edge of the metropolis.",
    "back": "Back to France",
    "tag": "REGIONAL GUIDE",
    "cards": [
      [
        "Angoulême",
        "/places/france/angouleme"
      ],
      [
        "Cognac",
        "/places/france/cognac"
      ],
      [
        "La Rochelle",
        "/places/france/la-rochelle"
      ],
      [
        "Rochefort",
        "/places/france/rochefort"
      ],
      [
        "Tulle",
        "/places/france/tulle"
      ],
      [
        "Brive-la-Gaillarde",
        "/places/france/brive-la-gaillarde"
      ],
      [
        "Guéret",
        "/places/france/gueret"
      ],
      [
        "Aubusson",
        "/places/france/aubusson"
      ],
      [
        "Périgueux",
        "/places/france/perigueux"
      ],
      [
        "Bergerac",
        "/places/france/bergerac"
      ],
      [
        "Bordeaux",
        "/places/france/bordeaux"
      ],
      [
        "Mérignac",
        "/places/france/merignac"
      ]
    ]
  },
  "es": {
    "locale": "es_ES",
    "title": "Nueva Aquitania – costa atlántica, viñedos y ciudades históricas | Europe Explorer",
    "description": "Descubre el suroeste francés en Nueva Aquitania, desde las playas atlánticas y los valles fluviales hasta los viñedos y los Pirineos.",
    "eyebrow": "FRANCIA · NUEVA AQUITANIA",
    "kicker": "Del litoral atlántico a las estribaciones de los Pirineos",
    "hook": "Nueva Aquitania abarca una extensa parte del suroeste de Francia, donde las dunas y los pinares atlánticos se encuentran con viñedos, valles fluviales y paisajes montañosos. La región actual nació en 2016 al unir Aquitania, Lemosín y Poitou-Charentes, y reúne doce departamentos. Burdeos y sus viñedos son solo una de sus facetas: La Rochelle, el País Vasco, Dordoña y Lemosín muestran su gran diversidad geográfica y cultural.",
    "support": "Esta guía regional conecta las páginas de las ciudades de Nueva Aquitania. Es un directorio exclusivamente textual, no un destino cartográfico: no tiene fotografía, punto de mapa ni CTA de mapa.",
    "discoveryHeading": "Ciudades y lugares de Nueva Aquitania",
    "discoveryIntro": "Después de Burdeos, continúa hacia Mérignac, donde el castillo de Bourran y su parque recuerdan el antiguo paisaje de viñedos en el borde de la metrópoli.",
    "back": "Volver a Francia",
    "tag": "GUÍA REGIONAL",
    "cards": [
      [
        "Angoulême",
        "/places/france/angouleme"
      ],
      [
        "Cognac",
        "/places/france/cognac"
      ],
      [
        "La Rochelle",
        "/places/france/la-rochelle"
      ],
      [
        "Rochefort",
        "/places/france/rochefort"
      ],
      [
        "Tulle",
        "/places/france/tulle"
      ],
      [
        "Brive-la-Gaillarde",
        "/places/france/brive-la-gaillarde"
      ],
      [
        "Guéret",
        "/places/france/gueret"
      ],
      [
        "Aubusson",
        "/places/france/aubusson"
      ],
      [
        "Périgueux",
        "/places/france/perigueux"
      ],
      [
        "Bergerac",
        "/places/france/bergerac"
      ],
      [
        "Bordeaux",
        "/places/france/bordeaux"
      ],
      [
        "Mérignac",
        "/places/france/merignac"
      ]
    ]
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Nouvelle-Aquitaine – littoral atlantique, vignobles et villes historiques | Europe Explorer",
    "description": "Découvrez le grand Sud-Ouest français : plages atlantiques, vallées fluviales, vignobles et premiers reliefs pyrénéens en Nouvelle-Aquitaine.",
    "eyebrow": "FRANCE · NOUVELLE-AQUITAINE",
    "kicker": "Du littoral atlantique aux contreforts des Pyrénées",
    "hook": "La Nouvelle-Aquitaine couvre une vaste partie du Sud-Ouest français, où les dunes et les forêts de pins du littoral atlantique côtoient vignobles, vallées fluviales et paysages de montagne. La région actuelle est née en 2016 de la fusion de l’Aquitaine, du Limousin et de Poitou-Charentes ; elle rassemble douze départements. Bordeaux et son vignoble n’en sont qu’un visage : La Rochelle, le Pays basque, la Dordogne et le Limousin témoignent d’une grande diversité de paysages et d’identités locales.",
    "support": "Ce guide régional relie les pages consacrées aux villes de Nouvelle-Aquitaine. Il s’agit d’un répertoire textuel, pas d’une destination cartographique : sans photo, point de carte ni CTA vers la carte.",
    "discoveryHeading": "Villes et lieux de Nouvelle-Aquitaine",
    "discoveryIntro": "Après Bordeaux, découvrez Mérignac, où le château de Bourran et son parc rappellent l’ancien paysage viticole aux portes de la métropole.",
    "back": "Retour à la France",
    "tag": "GUIDE RÉGIONAL",
    "cards": [
      [
        "Angoulême",
        "/places/france/angouleme"
      ],
      [
        "Cognac",
        "/places/france/cognac"
      ],
      [
        "La Rochelle",
        "/places/france/la-rochelle"
      ],
      [
        "Rochefort",
        "/places/france/rochefort"
      ],
      [
        "Tulle",
        "/places/france/tulle"
      ],
      [
        "Brive-la-Gaillarde",
        "/places/france/brive-la-gaillarde"
      ],
      [
        "Guéret",
        "/places/france/gueret"
      ],
      [
        "Aubusson",
        "/places/france/aubusson"
      ],
      [
        "Périgueux",
        "/places/france/perigueux"
      ],
      [
        "Bergerac",
        "/places/france/bergerac"
      ],
      [
        "Bordeaux",
        "/places/france/bordeaux"
      ],
      [
        "Mérignac",
        "/places/france/merignac"
      ]
    ]
  },
  "it": {
    "locale": "it_IT",
    "title": "Nuova Aquitania – costa atlantica, vigneti e città storiche | Europe Explorer",
    "description": "Scopri il sud-ovest della Francia in Nuova Aquitania, tra spiagge atlantiche, valli fluviali, vigneti e contrafforti dei Pirenei.",
    "eyebrow": "FRANCIA · NUOVA AQUITANIA",
    "kicker": "Dalla costa atlantica ai contrafforti dei Pirenei",
    "hook": "La Nuova Aquitania comprende una vasta parte della Francia sud-occidentale, dove dune e pinete atlantiche incontrano vigneti, valli fluviali e paesaggi montani. La regione attuale è nata nel 2016 dall’unione di Aquitania, Limosino e Poitou-Charentes e riunisce dodici dipartimenti. Bordeaux e i suoi vigneti sono solo un volto del territorio: La Rochelle, i Paesi Baschi, la Dordogna e il Limosino ne mostrano la notevole varietà geografica e culturale.",
    "support": "Questa guida regionale collega le pagine dedicate alle città della Nuova Aquitania. È un repertorio solo testuale, non una destinazione cartografica: senza fotografia, punto sulla mappa o CTA cartografica.",
    "discoveryHeading": "Città e luoghi della Nuova Aquitania",
    "discoveryIntro": "Dopo Bordeaux, si prosegue verso Mérignac, dove Château Bourran e il suo parco ricordano l’antico paesaggio viticolo ai margini della metropoli.",
    "back": "Torna alla Francia",
    "tag": "GUIDA REGIONALE",
    "cards": [
      [
        "Angoulême",
        "/places/france/angouleme"
      ],
      [
        "Cognac",
        "/places/france/cognac"
      ],
      [
        "La Rochelle",
        "/places/france/la-rochelle"
      ],
      [
        "Rochefort",
        "/places/france/rochefort"
      ],
      [
        "Tulle",
        "/places/france/tulle"
      ],
      [
        "Brive-la-Gaillarde",
        "/places/france/brive-la-gaillarde"
      ],
      [
        "Guéret",
        "/places/france/gueret"
      ],
      [
        "Aubusson",
        "/places/france/aubusson"
      ],
      [
        "Périgueux",
        "/places/france/perigueux"
      ],
      [
        "Bergerac",
        "/places/france/bergerac"
      ],
      [
        "Bordeaux",
        "/places/france/bordeaux"
      ],
      [
        "Mérignac",
        "/places/france/merignac"
      ]
    ]
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Nouvelle-Aquitaine – Atlantische kust, wijngebieden en historische steden | Europe Explorer",
    "description": "Ontdek het zuidwesten van Frankrijk in Nouvelle-Aquitaine, van Atlantische stranden en rivierdalen tot wijngaarden en de Pyreneeën.",
    "eyebrow": "FRANKRIJK · NOUVELLE-AQUITAINE",
    "kicker": "Van de Atlantische kust tot de uitlopers van de Pyreneeën",
    "hook": "Nouvelle-Aquitaine beslaat een uitgestrekt deel van Zuidwest-Frankrijk, waar Atlantische duinen en dennenbossen samenkomen met wijngaarden, rivierdalen en berglandschappen. De huidige regio ontstond in 2016 uit de samenvoeging van Aquitaine, Limousin en Poitou-Charentes en telt twaalf departementen. Bordeaux en zijn wijnstreek vormen slechts één gezicht: La Rochelle, Baskenland, de Dordogne en Limousin tonen de grote landschappelijke en culturele verscheidenheid.",
    "support": "Deze regionale gids verbindt de stadspagina’s van Nouvelle-Aquitaine. Het is een tekstoverzicht en geen zelfstandige kaartbestemming: zonder foto, kaartpunt of kaart-CTA.",
    "discoveryHeading": "Steden en plaatsen in Nouvelle-Aquitaine",
    "discoveryIntro": "Na Bordeaux gaat de ontdekking verder naar Mérignac, waar Château Bourran en het park herinneren aan het vroegere wijnlandschap aan de rand van de metropool.",
    "back": "Terug naar Frankrijk",
    "tag": "REGIONALE GIDS",
    "cards": [
      [
        "Angoulême",
        "/places/france/angouleme"
      ],
      [
        "Cognac",
        "/places/france/cognac"
      ],
      [
        "La Rochelle",
        "/places/france/la-rochelle"
      ],
      [
        "Rochefort",
        "/places/france/rochefort"
      ],
      [
        "Tulle",
        "/places/france/tulle"
      ],
      [
        "Brive-la-Gaillarde",
        "/places/france/brive-la-gaillarde"
      ],
      [
        "Guéret",
        "/places/france/gueret"
      ],
      [
        "Aubusson",
        "/places/france/aubusson"
      ],
      [
        "Périgueux",
        "/places/france/perigueux"
      ],
      [
        "Bergerac",
        "/places/france/bergerac"
      ],
      [
        "Bordeaux",
        "/places/france/bordeaux"
      ],
      [
        "Mérignac",
        "/places/france/merignac"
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

  const region = regionRegistry.regions.find(item => item.id === 'fr-nouvelle-aquitaine')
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
      alternateName: ['New Aquitaine', 'Aquitaine', 'Limousin', 'Poitou-Charentes', 'Nueva Aquitania', 'Nová Akvitánie'],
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
