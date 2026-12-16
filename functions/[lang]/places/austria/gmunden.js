import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/gmunden'
const DESTINATION_ID = 'at-gmunden'
const CENTER = { lat: '47.918284', lon: '13.799291', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Gmunden_-_Schloss_Ort_%281%29.JPG/960px-Gmunden_-_Schloss_Ort_%281%29.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Gmunden_-_Schloss_Ort_(1).JPG",
  "author": "C.Stadler/Bwag",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 960,
  "height": 583
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "Gmunden – město keramiky a zámku na Traunsee | Europe Explorer",
    "description": "Objevte Gmunden v Horním Rakousku: ostrovní zámek Schloss Ort, historickou radnici s porcelánovou zvonkohrou a dědictví solného obchodu na Traunsee.",
    "kicker": "Město soli, keramiky a zámku na jezeře",
    "lead": "Gmunden leží na severním břehu Traunsee pod horským masivem Traunstein. Jeho nezaměnitelnou siluetu doplňuje ostrovní Schloss Ort, zatímco historické centrum připomíná dobu, kdy město žilo obchodem se solí a keramikou.",
    "support": "Prozkoumejte historické centrum, nábřeží Traunsee i Schloss Ort na mapě Europe Exploreru.",
    "cta": "Prozkoumat Gmunden na mapě",
    "storyTitle": "Sůl, keramika a zámek na malém ostrově",
    "factLabel": "Věděli jste?",
    "fact": "Zvonkohra na radnici má 24 zvonů z míšeňského porcelánu a typický zeleně plamenný dekor Gmundner Keramik.",
    "imageAlt": "Schloss Ort na malém ostrově v Traunsee s městem Gmunden v pozadí",
    "back": "Zpět na průvodce Horním Rakouskem",
    "story": "Gmunden vyrostl na severním břehu Traunsee, kde se horská krajina Salzkammergutu setkává s městským životem. Jeho poloha nebyla jen půvabná: po staletí tudy vedla důležitá cesta soli z alpských dolů a Rathausplatz býval přístavištěm solných lodí. Renesanční radnice, jejíž jádro pochází ze 16. století, dodnes připomíná obchodní sebevědomí města. Její porcelánová zvonkohra z míšeňského porcelánu nese typický zeleně plamenný dekor Gmundner Keramik a tvoří ji 24 zvonů. Na hladině jezera se naproti městu zrcadlí Schloss Ort, vodní hrad na malém ostrově, k němuž vede 123 metrů dlouhý most. Písemné dějiny jeho sídla sahají k rytířům z Ort na konci 11. století; dnešní podobu získal po požáru roku 1626. Gmunden tak spojuje solnou minulost, keramické řemeslo a výraznou jezerní dominantu."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "Gmunden – Keramikstadt und Schloss Ort am Traunsee | Europe Explorer",
    "description": "Entdecken Sie Gmunden in Oberösterreich: Schloss Ort auf einer Seeinsel, das Rathaus mit Porzellanglockenspiel und die Geschichte des Salzhandels.",
    "kicker": "Salzhandel, Keramik und ein Schloss auf dem See",
    "lead": "Gmunden liegt am Nordufer des Traunsees vor der Bergkulisse des Traunsteins. Das Seeschloss Ort prägt das Stadtbild, während Rathausplatz und Altstadt an die Zeit erinnern, in der Salzhandel und Keramik den Ort formten.",
    "support": "Entdecken Sie Gmundens Altstadt, die Seepromenade und Schloss Ort auf der Europe-Explorer-Karte.",
    "cta": "Gmunden auf der Karte entdecken",
    "storyTitle": "Salz, Keramik und ein Schloss auf einer Insel",
    "factLabel": "Schon gewusst?",
    "fact": "Das Rathaus-Glockenspiel hat 24 Glocken aus Meissener Porzellan im grüngeflammten Dekor der Gmundner Keramik.",
    "imageAlt": "Schloss Ort auf einer kleinen Insel im Traunsee mit der Stadt Gmunden im Hintergrund",
    "back": "Zurück zum Reiseführer Oberösterreich",
    "story": "Gmunden liegt am Nordufer des Traunsees im Salzkammergut. Über Jahrhunderte führte hier eine wichtige Route für das Salz aus den alpinen Bergwerken vorbei; der heutige Rathausplatz war einst Anlegestelle der Salzschiffe. Das Rathaus mit seinem Kern aus dem 16. Jahrhundert erinnert an diese Handelszeit. Sein Glockenspiel aus Meissener Porzellan trägt das grüngeflammte Dekor der Gmundner Keramik und besteht aus 24 Glocken. Auf dem See liegt Schloss Ort auf einer kleinen Insel, erreichbar über eine 123 Meter lange Brücke. Die urkundliche Geschichte reicht bis zu den Rittern von Ort am Ende des 11. Jahrhunderts zurück. Nach einem Brand 1626 erhielt das Schloss seine heutige Gestalt. Gmunden verbindet Salzhandel, Keramiktradition und eine unverwechselbare Seelandschaft."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "Gmunden – lakeside town and Schloss Ort on the Traunsee | Europe Explorer",
    "description": "Discover Gmunden in Upper Austria: island castle Schloss Ort, the town hall’s Meissen porcelain carillon and the legacy of the salt trade.",
    "kicker": "Salt, ceramics and a castle on the lake",
    "lead": "Gmunden sits on the northern shore of Lake Traunsee beneath the Traunstein mountains. Island castle Schloss Ort defines its lakeside image, while the old town recalls the centuries when salt trading and ceramics shaped local life.",
    "support": "Explore Gmunden’s historic centre, lakeside promenade and Schloss Ort on the Europe Explorer map.",
    "cta": "Explore Gmunden on the map",
    "storyTitle": "Salt, ceramics and a castle on a tiny island",
    "factLabel": "Did you know?",
    "fact": "The town hall carillon has 24 Meissen porcelain bells decorated in Gmunden’s green-flamed ceramic style.",
    "imageAlt": "Schloss Ort on a small island in Lake Traunsee, with Gmunden in the background",
    "back": "Back to the Upper Austria guide",
    "story": "Gmunden stands on the northern shore of Lake Traunsee in the Salzkammergut. For centuries, a route carried salt from Alpine mines through the area; today’s Rathausplatz was once a landing place for salt boats. The town hall, with a core dating from the sixteenth century, recalls that trading era. Its Meissen porcelain carillon bears the green-flamed design of Gmunden ceramics and contains 24 bells. Across the water, Schloss Ort rises from a small island reached by a 123-metre bridge. Its documented history begins with the Lords of Ort at the end of the eleventh century. After a fire in 1626, the castle took on its present form. Gmunden brings together salt-trading heritage, ceramics and a distinctive lakeside setting."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Gmunden – ciudad de cerámica y Schloss Ort junto al Traunsee | Europe Explorer",
    "description": "Descubre Gmunden, en Alta Austria: el castillo insular Schloss Ort, el carillón de porcelana del ayuntamiento y la historia del comercio de la sal.",
    "kicker": "Sal, cerámica y un castillo sobre el lago",
    "lead": "Gmunden se asienta en la orilla norte del Traunsee, bajo las montañas del Traunstein. El castillo insular Schloss Ort define su imagen junto al agua, mientras el casco antiguo conserva la memoria del comercio de la sal y la cerámica.",
    "support": "Explora el centro histórico, el paseo junto al lago y Schloss Ort en el mapa de Europe Explorer.",
    "cta": "Explorar Gmunden en el mapa",
    "storyTitle": "Sal, cerámica y un castillo en una pequeña isla",
    "factLabel": "¿Sabías que…?",
    "fact": "El carillón del ayuntamiento tiene 24 campanas de porcelana de Meissen con el motivo verde flameado típico de Gmunden.",
    "imageAlt": "Schloss Ort en una pequeña isla del Traunsee, con la ciudad de Gmunden al fondo",
    "back": "Volver a la guía de Alta Austria",
    "story": "Gmunden se encuentra en la orilla norte del Traunsee, junto a las montañas del Salzkammergut. Durante siglos pasó por aquí una ruta para transportar la sal de las minas alpinas; la actual Rathausplatz era el embarcadero de los barcos salineros. El ayuntamiento, cuyo núcleo data del siglo XVI, recuerda aquella prosperidad. Su carillón de porcelana de Meissen luce el motivo verde flameado de la cerámica local y reúne 24 campanas. Frente a la ciudad, Schloss Ort se alza en una pequeña isla y se alcanza por un puente de 123 metros. La historia documentada comienza con los señores de Ort a finales del siglo XI. Tras un incendio en 1626, el castillo adquirió su aspecto actual. Gmunden une el pasado de la sal, la tradición ceramista y un paisaje lacustre inconfundible."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "Gmunden – ville de la céramique et château Ort au bord du Traunsee | Europe Explorer",
    "description": "Découvrez Gmunden en Haute-Autriche : le château insulaire Schloss Ort, le carillon en porcelaine de l’hôtel de ville et l’histoire du commerce du sel.",
    "kicker": "Sel, céramique et château sur le lac",
    "lead": "Gmunden occupe la rive nord du Traunsee, au pied du massif du Traunstein. Le château insulaire Schloss Ort marque le paysage, tandis que le centre ancien rappelle les siècles du commerce du sel et de la céramique.",
    "support": "Explorez le centre historique, la promenade du lac et le Schloss Ort sur la carte Europe Explorer.",
    "cta": "Explorer Gmunden sur la carte",
    "storyTitle": "Sel, céramique et château sur un îlot",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le carillon de l’hôtel de ville compte 24 cloches en porcelaine de Meissen au décor vert flammé de Gmunden.",
    "imageAlt": "Le Schloss Ort sur un petit îlot du Traunsee, avec Gmunden à l’arrière-plan",
    "back": "Retour au guide de Haute-Autriche",
    "story": "Gmunden s’étend sur la rive nord du Traunsee, au pied des montagnes du Salzkammergut. Une importante route acheminait autrefois le sel des mines alpines, et l’actuelle Rathausplatz servait de débarcadère aux bateaux de sel. L’hôtel de ville, dont le noyau remonte au XVIe siècle, rappelle cette prospérité. Son carillon en porcelaine de Meissen porte le décor vert flammé de la céramique locale et compte 24 cloches. Face à la ville, le Schloss Ort se dresse sur un îlot accessible par un pont de 123 mètres. L’histoire documentée du domaine commence avec les seigneurs d’Ort à la fin du XIe siècle. Après un incendie en 1626, le château prit sa forme actuelle. Gmunden associe ainsi mémoire du sel, savoir-faire céramique et paysage lacustre singulier."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Gmunden – città della ceramica e Schloss Ort sul Traunsee | Europe Explorer",
    "description": "Scopri Gmunden nell’Alta Austria: il castello sull’isola Schloss Ort, il carillon in porcellana del municipio e la storia del commercio del sale.",
    "kicker": "Sale, ceramica e un castello sul lago",
    "lead": "Gmunden si affaccia sulla sponda settentrionale del Traunsee, ai piedi del massiccio del Traunstein. Schloss Ort, costruito su un isolotto, ne caratterizza il panorama, mentre il centro storico conserva la memoria del commercio del sale e della ceramica.",
    "support": "Esplora il centro storico, il lungolago e Schloss Ort sulla mappa di Europe Explorer.",
    "cta": "Esplora Gmunden sulla mappa",
    "storyTitle": "Sale, ceramica e un castello su un isolotto",
    "factLabel": "Lo sapevi?",
    "fact": "Il carillon del municipio conta 24 campane in porcellana di Meissen con il tipico decoro verde fiammato di Gmunden.",
    "imageAlt": "Schloss Ort su un piccolo isolotto del Traunsee, con Gmunden sullo sfondo",
    "back": "Torna alla guida dell’Alta Austria",
    "story": "Gmunden si affaccia sulla sponda settentrionale del Traunsee, ai piedi delle montagne del Salzkammergut. Per secoli vi passava una via per il trasporto del sale dalle miniere alpine; l’attuale Rathausplatz era l’approdo delle navi saliniere. Il municipio, il cui nucleo risale al XVI secolo, ricorda quella stagione commerciale. Il carillon in porcellana di Meissen presenta il decoro verde fiammato della ceramica locale ed è composto da 24 campane. Di fronte alla città, Schloss Ort sorge su un isolotto raggiungibile con un ponte di 123 metri. La storia documentata inizia con i signori di Ort alla fine dell’XI secolo. Dopo un incendio nel 1626, il castello assunse la forma attuale. Gmunden unisce memoria del sale, tradizione ceramica e paesaggio lacustre."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "Gmunden – keramiekstad en Schloss Ort aan de Traunsee | Europe Explorer",
    "description": "Ontdek Gmunden in Opper-Oostenrijk: eilandkasteel Schloss Ort, het porseleinen klokkenspel van het stadhuis en de geschiedenis van de zouthandel.",
    "kicker": "Zout, keramiek en een kasteel op het meer",
    "lead": "Gmunden ligt aan de noordelijke oever van de Traunsee, met het Traunsteinmassief op de achtergrond. Schloss Ort op een eiland bepaalt het uitzicht; de oude binnenstad herinnert aan eeuwen van zouthandel en keramiek.",
    "support": "Verken het historische centrum, de promenade en Schloss Ort op de Europe Explorer-kaart.",
    "cta": "Ontdek Gmunden op de kaart",
    "storyTitle": "Zout, keramiek en een kasteel op een eilandje",
    "factLabel": "Wist je dat?",
    "fact": "Het klokkenspel van het stadhuis telt 24 klokken van Meissener porselein met het groen gevlamde Gmundense decor.",
    "imageAlt": "Schloss Ort op een klein eiland in de Traunsee, met Gmunden op de achtergrond",
    "back": "Terug naar de gids van Opper-Oostenrijk",
    "story": "Gmunden ligt aan de noordelijke oever van de Traunsee, aan de voet van de bergen van het Salzkammergut. Eeuwenlang liep hier een belangrijke route voor zout uit de Alpenmijnen; het huidige Rathausplatz was de aanlegplaats van zoutschepen. Het stadhuis, waarvan de kern uit de zestiende eeuw dateert, herinnert aan die handelsbloei. Het klokkenspel van Meissener porselein draagt het groen gevlamde decor van Gmundner Keramik en telt 24 klokken. Tegenover de stad staat Schloss Ort op een klein eiland, bereikbaar via een brug van 123 meter. De gedocumenteerde geschiedenis begint bij de heren van Ort aan het einde van de elfde eeuw. Na een brand in 1626 kreeg het kasteel zijn huidige vorm. Gmunden verbindt zo de zoutgeschiedenis, de keramiektraditie en het bijzondere landschap rond het meer."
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
    '<span aria-hidden="true">›</span><span aria-current="page">Gmunden</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Gmunden',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 47.918284, longitude: 13.799291 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Gmunden', item: canonical }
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
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap;margin-bottom:26px}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Gmunden</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="583" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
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
