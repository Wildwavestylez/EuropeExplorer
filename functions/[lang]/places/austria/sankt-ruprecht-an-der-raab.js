import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/sankt-ruprecht-an-der-raab'
const DESTINATION_ID = 'at-sankt-ruprecht-an-der-raab'
const CENTER = { lat: '47.154004', lon: '15.662190', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/steiermark'
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Pfarrkirche_Sankt_Ruprecht_an_der_Raab.JPG/960px-Pfarrkirche_Sankt_Ruprecht_an_der_Raab.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Pfarrkirche_Sankt_Ruprecht_an_der_Raab.JPG',
  author: 'Ueb-at',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
  width: 960,
  height: 1280
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Štýrsko",
    "title": "Sankt Ruprecht an der Raab – historické městečko s barokním kostelem | Europe Explorer",
    "description": "Poznejte Sankt Ruprecht an der Raab ve Štýrsku: kostel sv. Ruperta, historické náměstí a neobvyklé venkovní Foucaultovo kyvadlo.",
    "kicker": "Historický trh v údolí Raabu",
    "lead": "Sankt Ruprecht an der Raab patří k nejstarším sídlům Štýrska. Nad náměstím se zvedá barokní kostel a před ním se pohybuje venkovní Foucaultovo kyvadlo – neobvyklé setkání historie, vědy a života malého města.",
    "support": "Prozkoumejte kostel, náměstí a okolí údolí Raabu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Sankt Ruprecht na mapě",
    "storyTitle": "Od dvora ad Rapam k historickému tržnímu městečku",
    "factLabel": "Věděli jste?",
    "fact": "Místní obec uvádí, že Foucaultovo kyvadlo před kostelem bylo prvním zařízením svého druhu umístěným pod širým nebem.",
    "imageAlt": "Barokní farní kostel svatého Ruperta a venkovní Foucaultovo kyvadlo v Sankt Ruprecht an der Raab.",
    "back": "Zpět do Štýrska",
    "story": "Sankt Ruprecht an der Raab patří k nejstarším sídlům Štýrska. Jeho počátky se spojují s dvorem ad Rapam, doloženým roku 860, kdy jej Ludvík Němec daroval salcburskému arcibiskupovi. Z někdejšího hospodářského dvora postupně vyrostla ves a roku 1462 získala na žádost seckauského biskupa tržní privilegium od císaře Fridricha III. Pravidelné trhy podpořily řemesla i místní samosprávu a proměnily místo v důležité centrum horního údolí Raabu. Nad dnešním náměstím stojí barokní farní kostel svatého Ruperta, postavený v letech 1728–1737 podle návrhu místního stavitele Lorenze Statthalera. Před kostelem se pohybuje neobvyklé venkovní Foucaultovo kyvadlo, které propojuje vědeckou zajímavost s každodenním veřejným prostorem. Dnešní obec vznikla roku 2015 sloučením tří samostatných obcí."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Steiermark",
    "title": "Sankt Ruprecht an der Raab – historischer Marktort mit Barockkirche | Europe Explorer",
    "description": "Entdecken Sie Sankt Ruprecht an der Raab in der Steiermark: Barockkirche, historischer Marktplatz und ein ungewöhnliches Freiluft-Foucault-Pendel.",
    "kicker": "Historischer Marktort im Raabtal",
    "lead": "Sankt Ruprecht an der Raab gehört zu den ältesten Orten der Steiermark. Über dem Marktplatz erhebt sich eine Barockkirche; davor steht ein Freiluft-Foucault-Pendel – eine ungewöhnliche Verbindung von Geschichte, Wissenschaft und Ortsleben.",
    "support": "Entdecken Sie Kirche, Marktplatz und das Raabtal auf der Europe-Explorer-Karte.",
    "cta": "Sankt Ruprecht auf der Karte entdecken",
    "storyTitle": "Vom Gutshof ad Rapam zum historischen Marktort",
    "factLabel": "Wussten Sie schon?",
    "fact": "Die Gemeinde bezeichnet das Foucault-Pendel vor der Kirche als weltweit erstes Pendel, das im Freien und nicht in einem geschlossenen Raum errichtet wurde.",
    "imageAlt": "Barocke Pfarrkirche zum heiligen Rupert und Freiluft-Foucault-Pendel in Sankt Ruprecht an der Raab.",
    "back": "Zurück zur Steiermark",
    "story": "Sankt Ruprecht an der Raab zählt zu den ältesten Siedlungen der Steiermark. Seine Anfänge werden mit dem Gutshof ad Rapam verbunden, der 860 erwähnt wurde, als Ludwig der Deutsche ihn dem Salzburger Erzbischof schenkte. Aus dem Hof entwickelte sich ein Dorf, das 1462 auf Betreiben des Seckauer Bischofs von Kaiser Friedrich III. das Marktrecht erhielt. Die Märkte stärkten Handwerk und Selbstverwaltung und stärkten den Ort. Über dem Marktplatz erhebt sich die barocke Pfarrkirche zum heiligen Rupert. Sie wurde 1728 bis 1737 nach einem Entwurf des örtlichen Maurermeisters Lorenz Statthaler errichtet. Vor der Kirche steht ein Freiluft-Foucault-Pendel. Die heutige Marktgemeinde entstand 2015 durch den Zusammenschluss dreier Gemeinden."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Styria",
    "title": "Sankt Ruprecht an der Raab – a Styrian market town with a Baroque church | Europe Explorer",
    "description": "Discover Sankt Ruprecht an der Raab in Styria, with its Baroque parish church, historic market square and unusual outdoor Foucault pendulum.",
    "kicker": "A historic market town in the Raab valley",
    "lead": "Sankt Ruprecht an der Raab is one of Styria’s oldest settlements. A Baroque church rises above its market square, while an outdoor Foucault pendulum adds an unexpected meeting of history, science and everyday town life.",
    "support": "Explore the church, market square and Raab valley on the Europe Explorer map.",
    "cta": "Explore Sankt Ruprecht on the map",
    "storyTitle": "From the estate of ad Rapam to a historic market town",
    "factLabel": "Did you know?",
    "fact": "The municipality describes the pendulum outside the church as the world’s first Foucault pendulum installed in the open air rather than inside a building.",
    "imageAlt": "Baroque parish church of Saint Rupert and the outdoor Foucault pendulum in Sankt Ruprecht an der Raab.",
    "back": "Back to Styria",
    "story": "Sankt Ruprecht an der Raab is among Styria’s oldest settlements. Its origins are linked to the estate of ad Rapam, recorded in 860 when Louis the German granted it to the Archbishop of Salzburg. A village grew from the estate, and in 1462 Emperor Frederick III granted it market rights at the request of the Bishop of Seckau. Markets encouraged trade, crafts and local self-government and strengthened the town. Above the market square stands the Baroque parish church dedicated to Saint Rupert. Built between 1728 and 1737 to a design by local master mason Lorenz Statthaler, it reflects Baroque heritage. In front of the church, an outdoor Foucault pendulum brings a scientific curiosity into public space. The present municipality was formed in 2015 by merging three independent communities."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Estiria",
    "title": "Sankt Ruprecht an der Raab – villa histórica con iglesia barroca | Europe Explorer",
    "description": "Descubra Sankt Ruprecht an der Raab, en Estiria: iglesia barroca, plaza histórica y un singular péndulo de Foucault al aire libre.",
    "kicker": "Una villa histórica en el valle del Raab",
    "lead": "Sankt Ruprecht an der Raab es uno de los asentamientos más antiguos de Estiria. Sobre la plaza se alza una iglesia barroca y, frente a ella, un péndulo de Foucault al aire libre une de forma inesperada historia, ciencia y vida local.",
    "support": "Explore la iglesia, la plaza y el valle del Raab en el mapa de Europe Explorer.",
    "cta": "Explorar Sankt Ruprecht en el mapa",
    "storyTitle": "De la hacienda ad Rapam a una villa de mercado histórica",
    "factLabel": "¿Sabía que…?",
    "fact": "El municipio describe el péndulo situado ante la iglesia como el primero del mundo instalado al aire libre, fuera de un edificio cerrado.",
    "imageAlt": "Iglesia parroquial barroca de san Ruperto y péndulo de Foucault al aire libre en Sankt Ruprecht an der Raab.",
    "back": "Volver a Estiria",
    "story": "Sankt Ruprecht an der Raab figura entre los asentamientos más antiguos de Estiria. Sus orígenes se relacionan con la hacienda de ad Rapam, documentada en 860, cuando Luis el Germánico la entregó al arzobispo de Salzburgo. De aquella propiedad surgió una aldea que en 1462 recibió derechos de mercado del emperador Federico III, a petición del obispo de Seckau. Los mercados impulsaron el comercio y los oficios y dieron importancia al lugar. Sobre la plaza se alza la iglesia parroquial barroca dedicada a san Ruperto. Fue construida entre 1728 y 1737 según un proyecto del maestro albañil local Lorenz Statthaler. Delante, un péndulo de Foucault al aire libre lleva la curiosidad científica al espacio público. El municipio actual nació en 2015 al fusionarse tres comunidades independientes."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Styrie",
    "title": "Sankt Ruprecht an der Raab – bourg historique et église baroque | Europe Explorer",
    "description": "Découvrez Sankt Ruprecht an der Raab en Styrie : église baroque, place historique et étonnant pendule de Foucault en plein air.",
    "kicker": "Un bourg historique dans la vallée de la Raab",
    "lead": "Sankt Ruprecht an der Raab compte parmi les plus anciennes localités de Styrie. Une église baroque domine la place et, devant elle, un pendule de Foucault en plein air fait se rencontrer histoire, science et vie quotidienne.",
    "support": "Explorez l’église, la place et la vallée de la Raab sur la carte Europe Explorer.",
    "cta": "Explorer Sankt Ruprecht sur la carte",
    "storyTitle": "Du domaine d’ad Rapam au bourg historique",
    "factLabel": "Le saviez-vous ?",
    "fact": "La commune présente le pendule devant l’église comme le premier pendule de Foucault installé en plein air, et non dans un bâtiment fermé.",
    "imageAlt": "Église paroissiale baroque dédiée à saint Rupert et pendule de Foucault en plein air à Sankt Ruprecht an der Raab.",
    "back": "Retour en Styrie",
    "story": "Sankt Ruprecht an der Raab compte parmi les plus anciennes localités de Styrie. Ses origines sont liées au domaine d’ad Rapam, mentionné en 860 lorsque Louis le Germanique le donna à l’archevêque de Salzbourg. Un village se développa autour du domaine et reçut le droit de tenir marché en 1462. Les marchés favorisèrent le commerce et l’artisanat, faisant du lieu un centre de la haute vallée de la Raab. Au-dessus de la place se dresse l’église paroissiale baroque dédiée à saint Rupert. Construite entre 1728 et 1737 d’après un projet du maître-maçon local Lorenz Statthaler, elle témoigne du baroque régional. Devant l’église, un pendule de Foucault en plein air introduit une curiosité scientifique. La commune actuelle a été formée en 2015 par la fusion de trois communes indépendantes."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Stiria",
    "title": "Sankt Ruprecht an der Raab – borgo storico e chiesa barocca | Europe Explorer",
    "description": "Scoprite Sankt Ruprecht an der Raab in Stiria: chiesa barocca, piazza storica e un insolito pendolo di Foucault all’aperto.",
    "kicker": "Un borgo storico nella valle della Raab",
    "lead": "Sankt Ruprecht an der Raab è uno degli insediamenti più antichi della Stiria. Sopra la piazza sorge una chiesa barocca; davanti, un pendolo di Foucault all’aperto crea un incontro insolito tra storia, scienza e vita quotidiana.",
    "support": "Esplorate la chiesa, la piazza e la valle della Raab sulla mappa di Europe Explorer.",
    "cta": "Esplora Sankt Ruprecht sulla mappa",
    "storyTitle": "Dalla tenuta ad Rapam a un borgo di mercato storico",
    "factLabel": "Lo sapevate?",
    "fact": "Il comune descrive il pendolo davanti alla chiesa come il primo pendolo di Foucault al mondo installato all’aperto, fuori da un edificio.",
    "imageAlt": "Chiesa parrocchiale barocca di san Ruperto e pendolo di Foucault all’aperto a Sankt Ruprecht an der Raab.",
    "back": "Torna in Stiria",
    "story": "Sankt Ruprecht an der Raab è uno degli insediamenti più antichi della Stiria. Le sue origini sono legate alla tenuta di ad Rapam, attestata nell’860, quando Ludovico il Germanico la donò all’arcivescovo di Salisburgo. Dal possedimento si sviluppò un villaggio che nel 1462 ottenne i diritti di mercato dall’imperatore Federico III, su richiesta del vescovo di Seckau. I mercati favorirono commercio e artigianato e resero importante il paese. Sopra la piazza sorge la chiesa parrocchiale barocca dedicata a san Ruperto. Fu costruita tra il 1728 e il 1737 su progetto del maestro muratore locale Lorenz Statthaler. Davanti alla chiesa, un pendolo di Foucault all’aperto porta una curiosità scientifica nello spazio pubblico. Il comune attuale nacque nel 2015 dalla fusione di tre comuni indipendenti."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Stiermarken",
    "title": "Sankt Ruprecht an der Raab – historische marktstad met barokkerk | Europe Explorer",
    "description": "Ontdek Sankt Ruprecht an der Raab in Stiermarken: een barokke kerk, historisch marktplein en bijzondere Foucault-slinger in de openlucht.",
    "kicker": "Historische marktstad in het Raabdal",
    "lead": "Sankt Ruprecht an der Raab behoort tot de oudste plaatsen van Stiermarken. Boven het marktplein staat een barokke kerk; ervoor brengt een Foucault-slinger in de openlucht geschiedenis, wetenschap en het dagelijkse dorpsleven samen.",
    "support": "Verken de kerk, het marktplein en het Raabdal op de kaart van Europe Explorer.",
    "cta": "Ontdek Sankt Ruprecht op de kaart",
    "storyTitle": "Van het domein ad Rapam tot een historische marktstad",
    "factLabel": "Wist je dat?",
    "fact": "De gemeente noemt de slinger voor de kerk de eerste Foucault-slinger ter wereld die buiten een gesloten gebouw in de openlucht werd geplaatst.",
    "imageAlt": "Barokke parochiekerk van Sint-Rupert en de Foucault-slinger in de openlucht in Sankt Ruprecht an der Raab.",
    "back": "Terug naar Stiermarken",
    "story": "Sankt Ruprecht an der Raab behoort tot de oudste nederzettingen van Stiermarken. De oorsprong wordt verbonden met het domein ad Rapam, dat in 860 werd vermeld toen Lodewijk de Duitser het aan de aartsbisschop van Salzburg schonk. Rond het domein groeide een dorp, dat in 1462 op verzoek van de bisschop van Seckau marktrechten kreeg van keizer Frederik III. De markten stimuleerden handel en ambachten en versterkten de plaats. Boven het marktplein staat de barokke parochiekerk, gewijd aan Sint-Rupert. Ze werd tussen 1728 en 1737 gebouwd naar een ontwerp van de plaatselijke meester-metselaar Lorenz Statthaler. Voor de kerk brengt een Foucault-slinger in de openlucht wetenschap naar de openbare ruimte. De huidige gemeente ontstond in 2015 door de samenvoeging van drie zelfstandige gemeenten."
  }
}

function mapUrl(lang) {
  return '/' + '?' + new URLSearchParams({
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
    '<span aria-hidden="true">›</span><span aria-current="page">Sankt Ruprecht an der Raab</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Sankt Ruprecht an der Raab',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 47.154004, longitude: 15.662190 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Sankt Ruprecht an der Raab', item: canonical }
      ]
    }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = `<!doctype html>
<html lang="${lang}">
<head>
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
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#f2a65a;margin:0 0 15px;font:11px 'DM Mono',monospace;letter-spacing:1.1px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Sankt Ruprecht an der Raab</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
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
