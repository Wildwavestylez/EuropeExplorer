import regionRegistry from '../../../data/geography/regions.json' with { type: 'json' }
import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
const SITE = 'https://europe-explorer.org'
const SLUG = '/places/france/bretagne'
const NAME = 'Bretagne'
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Bretaň – keltské dědictví, pobřeží a historická města | Europe Explorer",
    "description": "Bretaň vybíhá na severozápadě Francie mezi Atlantik a Lamanšský průliv. Pobřeží střídá skalnaté mysové výběžky, písečné pláže, ostrovy a hluboké zálivy; vn",
    "eyebrow": "BRETAŇ – KELTSKÉ DĚDICTVÍ, POBŘEŽÍ A HISTORICKÁ MĚSTA",
    "kicker": "Bretaň",
    "hook": "Bretaň vybíhá na severozápadě Francie mezi Atlantik a Lamanšský průliv. Pobřeží střídá skalnaté mysové výběžky, písečné pláže, ostrovy a hluboké zálivy; vnitrozemí ukrývá lesy, mokřady a města s výraznou keltskou identitou. Čtyři departementy spojují bretonština, jazyk Gallo, námořní dědictví, megalitické památky i živé tradice.",
    "support": "Tento regionální rozcestník představuje Bretaň jako celek a propojuje její městské průvodce. Zde najdete aktuálně publikované destinace; další města budou přidávána podle pořadí SEO sekvence.",
    "discoveryHeading": "Města a místa Bretaně",
    "discoveryIntro": "Začněte v Saint-Brieuc, jehož opevněná katedrála stojí nad zálivem s rozsáhlými přílivovými pláněmi.",
    "back": "Zpět na Francii",
    "tag": "REGIONÁLNÍ PRŮVODCE",
    "cards": [
      [
        "Lannion",
        "/places/france/lannion"
      ],
      [
        "Saint-Brieuc",
        "/places/france/saint-brieuc"
      ],
      [
        "Quimper",
        "/places/france/quimper"
      ],
      [
        "Brest",
        "/places/france/brest"
      ],
      [
        "Rennes",
        "/places/france/rennes"
      ],
      [
        "Saint-Malo",
        "/places/france/saint-malo"
      ],
      [
        "Vannes",
        "/places/france/vannes"
      ],
      [
        "Lorient",
        "/places/france/lorient"
      ]
    ]
  },
  "de": {
    "locale": "de_DE",
    "title": "Bretagne – keltisches Erbe, Küsten und historische Städte | Europe Explorer",
    "description": "Die Bretagne ragt im Nordwesten Frankreichs zwischen Atlantik und Ärmelkanal ins Meer. Ihre Küste wechselt zwischen felsigen Kaps, Sandstränden, Inseln und",
    "eyebrow": "BRETAGNE – KELTISCHES ERBE, KÜSTEN UND HISTORISCHE STÄDTE",
    "kicker": "Bretagne",
    "hook": "Die Bretagne ragt im Nordwesten Frankreichs zwischen Atlantik und Ärmelkanal ins Meer. Ihre Küste wechselt zwischen felsigen Kaps, Sandstränden, Inseln und Buchten; im Landesinneren liegen Wälder, Feuchtgebiete und Städte mit keltischer Identität. Vier Départements verbindet ein Erbe aus Bretonisch und Gallo, Seefahrt, Megalithkultur und lebendigen Traditionen.",
    "support": "Die Bretagne ragt im Nordwesten Frankreichs zwischen Atlantik und Ärmelkanal ins Meer. Ihre Küste wechselt zwischen felsigen Kaps, Sandstränden, Inseln und Buchten; im Landesinneren liegen Wälder, Feuchtgebiete und Städte mit keltischer Identität. Vier Départements verbindet ein Erbe aus Bretonisch und Gallo, Seefahrt, Megalithkultur und lebendigen Traditionen.",
    "discoveryHeading": "Städte und Orte in der Bretagne",
    "discoveryIntro": "Beginnen Sie in Saint-Brieuc, dessen befestigte Kathedrale über einer Bucht mit ausgedehnten Gezeitenflächen steht.",
    "back": "Zurück nach Frankreich",
    "tag": "REGIONALER REISEFÜHRER",
    "cards": [
      [
        "Lannion",
        "/places/france/lannion"
      ],
      [
        "Saint-Brieuc",
        "/places/france/saint-brieuc"
      ],
      [
        "Quimper",
        "/places/france/quimper"
      ],
      [
        "Brest",
        "/places/france/brest"
      ],
      [
        "Rennes",
        "/places/france/rennes"
      ],
      [
        "Saint-Malo",
        "/places/france/saint-malo"
      ],
      [
        "Vannes",
        "/places/france/vannes"
      ],
      [
        "Lorient",
        "/places/france/lorient"
      ]
    ]
  },
  "en": {
    "locale": "en_GB",
    "title": "Brittany – Celtic heritage, coastline and historic towns | Europe Explorer",
    "description": "Brittany reaches into the sea at the north-western edge of France, between the Atlantic and the English Channel. Its coastline alternates rocky headlands, ",
    "eyebrow": "BRITTANY – CELTIC HERITAGE, COASTLINE AND HISTORIC TOWNS",
    "kicker": "Brittany",
    "hook": "Brittany reaches into the sea at the north-western edge of France, between the Atlantic and the English Channel. Its coastline alternates rocky headlands, sandy beaches, islands and deep bays, while inland forests, wetlands and historic towns preserve a distinctive Celtic identity. Four departments share maritime traditions, Breton and Gallo languages, megalithic heritage and a strong regional culture.",
    "support": "This regional guide introduces Brittany as a whole and connects its city pages. It lists destinations currently published; further towns will be added in sequence.",
    "discoveryHeading": "Cities and places in Brittany",
    "discoveryIntro": "Start with Saint-Brieuc, where a fortified cathedral overlooks a bay known for its broad tidal flats.",
    "back": "Back to France",
    "tag": "REGIONAL GUIDE",
    "cards": [
      [
        "Lannion",
        "/places/france/lannion"
      ],
      [
        "Saint-Brieuc",
        "/places/france/saint-brieuc"
      ],
      [
        "Quimper",
        "/places/france/quimper"
      ],
      [
        "Brest",
        "/places/france/brest"
      ],
      [
        "Rennes",
        "/places/france/rennes"
      ],
      [
        "Saint-Malo",
        "/places/france/saint-malo"
      ],
      [
        "Vannes",
        "/places/france/vannes"
      ],
      [
        "Lorient",
        "/places/france/lorient"
      ]
    ]
  },
  "es": {
    "locale": "es_ES",
    "title": "Bretaña – herencia celta, costa y ciudades históricas | Europe Explorer",
    "description": "Bretaña se adentra en el mar en el extremo noroccidental de Francia, entre el Atlántico y el canal de la Mancha. Su costa alterna cabos rocosos, playas, is",
    "eyebrow": "BRETAÑA – HERENCIA CELTA, COSTA Y CIUDADES HISTÓRICAS",
    "kicker": "Bretaña",
    "hook": "Bretaña se adentra en el mar en el extremo noroccidental de Francia, entre el Atlántico y el canal de la Mancha. Su costa alterna cabos rocosos, playas, islas y bahías; en el interior, bosques, humedales y ciudades históricas conservan una identidad celta singular. Sus cuatro departamentos comparten tradiciones marítimas, las lenguas bretona y gallo, patrimonio megalítico y una cultura regional viva.",
    "support": "Bretaña se adentra en el mar en el extremo noroccidental de Francia, entre el Atlántico y el canal de la Mancha. Su costa alterna cabos rocosos, playas, islas y bahías; en el interior, bosques, humedales y ciudades históricas conservan una identidad celta singular. Sus cuatro departamentos comparten tradiciones marítimas, las lenguas bretona y gallo, patrimonio megalítico y una cultura regional viva.",
    "discoveryHeading": "Ciudades y lugares de Bretaña",
    "discoveryIntro": "Comienza en Saint-Brieuc, cuya catedral fortificada domina una bahía conocida por sus amplias zonas intermareales.",
    "back": "Volver a Francia",
    "tag": "GUÍA REGIONAL",
    "cards": [
      [
        "Lannion",
        "/places/france/lannion"
      ],
      [
        "Saint-Brieuc",
        "/places/france/saint-brieuc"
      ],
      [
        "Quimper",
        "/places/france/quimper"
      ],
      [
        "Brest",
        "/places/france/brest"
      ],
      [
        "Rennes",
        "/places/france/rennes"
      ],
      [
        "Saint-Malo",
        "/places/france/saint-malo"
      ],
      [
        "Vannes",
        "/places/france/vannes"
      ],
      [
        "Lorient",
        "/places/france/lorient"
      ]
    ]
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Bretagne – héritage celte, littoral et villes historiques | Europe Explorer",
    "description": "La Bretagne s’avance dans la mer à l’extrémité nord-ouest de la France, entre l’Atlantique et la Manche. Son littoral alterne caps rocheux, plages, îles et",
    "eyebrow": "BRETAGNE – HÉRITAGE CELTE, LITTORAL ET VILLES HISTORIQUES",
    "kicker": "Bretagne",
    "hook": "La Bretagne s’avance dans la mer à l’extrémité nord-ouest de la France, entre l’Atlantique et la Manche. Son littoral alterne caps rocheux, plages, îles et baies profondes ; à l’intérieur, forêts, zones humides et villes anciennes entretiennent une identité celte singulière. Ses quatre départements partagent traditions maritimes, langues bretonne et gallèse, patrimoine mégalithique et culture vivante.",
    "support": "La Bretagne s’avance dans la mer à l’extrémité nord-ouest de la France, entre l’Atlantique et la Manche. Son littoral alterne caps rocheux, plages, îles et baies profondes ; à l’intérieur, forêts, zones humides et villes anciennes entretiennent une identité celte singulière. Ses quatre départements partagent traditions maritimes, langues bretonne et gallèse, patrimoine mégalithique et culture vivante.",
    "discoveryHeading": "Villes et lieux de Bretagne",
    "discoveryIntro": "Commencez par Saint-Brieuc, dont la cathédrale fortifiée domine une baie connue pour ses vastes estrans.",
    "back": "Retour à la France",
    "tag": "GUIDE RÉGIONAL",
    "cards": [
      [
        "Lannion",
        "/places/france/lannion"
      ],
      [
        "Saint-Brieuc",
        "/places/france/saint-brieuc"
      ],
      [
        "Quimper",
        "/places/france/quimper"
      ],
      [
        "Brest",
        "/places/france/brest"
      ],
      [
        "Rennes",
        "/places/france/rennes"
      ],
      [
        "Saint-Malo",
        "/places/france/saint-malo"
      ],
      [
        "Vannes",
        "/places/france/vannes"
      ],
      [
        "Lorient",
        "/places/france/lorient"
      ]
    ]
  },
  "it": {
    "locale": "it_IT",
    "title": "Bretagna – eredità celtica, costa e città storiche | Europe Explorer",
    "description": "La Bretagna si protende nel mare all’estremo nord-occidentale della Francia, tra Atlantico e Manica. La costa alterna promontori rocciosi, spiagge, isole e",
    "eyebrow": "BRETAGNA – EREDITÀ CELTICA, COSTA E CITTÀ STORICHE",
    "kicker": "Bretagna",
    "hook": "La Bretagna si protende nel mare all’estremo nord-occidentale della Francia, tra Atlantico e Manica. La costa alterna promontori rocciosi, spiagge, isole e baie profonde; nell’entroterra, foreste, zone umide e città storiche custodiscono una forte identità celtica. I quattro dipartimenti condividono tradizioni marinare, lingue bretone e gallo, patrimonio megalitico e cultura vivace.",
    "support": "La Bretagna si protende nel mare all’estremo nord-occidentale della Francia, tra Atlantico e Manica. La costa alterna promontori rocciosi, spiagge, isole e baie profonde; nell’entroterra, foreste, zone umide e città storiche custodiscono una forte identità celtica. I quattro dipartimenti condividono tradizioni marinare, lingue bretone e gallo, patrimonio megalitico e cultura vivace.",
    "discoveryHeading": "Città e luoghi della Bretagna",
    "discoveryIntro": "Inizia da Saint-Brieuc, dove una cattedrale fortificata domina una baia nota per le sue ampie distese di marea.",
    "back": "Torna alla Francia",
    "tag": "GUIDA REGIONALE",
    "cards": [
      [
        "Lannion",
        "/places/france/lannion"
      ],
      [
        "Saint-Brieuc",
        "/places/france/saint-brieuc"
      ],
      [
        "Quimper",
        "/places/france/quimper"
      ],
      [
        "Brest",
        "/places/france/brest"
      ],
      [
        "Rennes",
        "/places/france/rennes"
      ],
      [
        "Saint-Malo",
        "/places/france/saint-malo"
      ],
      [
        "Vannes",
        "/places/france/vannes"
      ],
      [
        "Lorient",
        "/places/france/lorient"
      ]
    ]
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Bretagne – Keltisch erfgoed, kust en historische steden | Europe Explorer",
    "description": "Bretagne steekt aan de noordwestelijke rand van Frankrijk tussen Atlantische Oceaan en Kanaal de zee in. De kust wisselt rotsachtige kapen, zandstranden, e",
    "eyebrow": "BRETAGNE – KELTISCH ERFGOED, KUST EN HISTORISCHE STEDEN",
    "kicker": "Bretagne",
    "hook": "Bretagne steekt aan de noordwestelijke rand van Frankrijk tussen Atlantische Oceaan en Kanaal de zee in. De kust wisselt rotsachtige kapen, zandstranden, eilanden en diepe baaien af; landinwaarts bewaren bossen, moerassen en historische steden een uitgesproken Keltische identiteit. De vier departementen delen maritieme tradities, de Bretonse en Gallo-taal, megalithisch erfgoed en een levendige cultuur.",
    "support": "Bretagne steekt aan de noordwestelijke rand van Frankrijk tussen Atlantische Oceaan en Kanaal de zee in. De kust wisselt rotsachtige kapen, zandstranden, eilanden en diepe baaien af; landinwaarts bewaren bossen, moerassen en historische steden een uitgesproken Keltische identiteit. De vier departementen delen maritieme tradities, de Bretonse en Gallo-taal, megalithisch erfgoed en een levendige cultuur.",
    "discoveryHeading": "Steden en plaatsen in Bretagne",
    "discoveryIntro": "Begin in Saint-Brieuc, waar een versterkte kathedraal uitkijkt over een baai met uitgestrekte getijdenvlaktes.",
    "back": "Terug naar Frankrijk",
    "tag": "REGIONALE GIDS",
    "cards": [
      [
        "Lannion",
        "/places/france/lannion"
      ],
      [
        "Saint-Brieuc",
        "/places/france/saint-brieuc"
      ],
      [
        "Quimper",
        "/places/france/quimper"
      ],
      [
        "Brest",
        "/places/france/brest"
      ],
      [
        "Rennes",
        "/places/france/rennes"
      ],
      [
        "Saint-Malo",
        "/places/france/saint-malo"
      ],
      [
        "Vannes",
        "/places/france/vannes"
      ],
      [
        "Lorient",
        "/places/france/lorient"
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
