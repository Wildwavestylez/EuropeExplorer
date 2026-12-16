import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/rohrbach-berg'
// Included in the shared seven-locale destination page contract.
const DESTINATION_ID = 'at-rohrbach-berg'
const CENTER = { lat: '48.5724', lon: '13.9908', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Stadtplatz_Rohrbach_O%C3%96_2.jpg/960px-Stadtplatz_Rohrbach_O%C3%96_2.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Stadtplatz_Rohrbach_O%C3%96_2.jpg",
  "author": "Hjanko",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
  "width": 960,
  "height": 576
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "Rohrbach-Berg – historické město na cestě do Čech | Europe Explorer",
    "description": "Objevte Rohrbach-Berg: historické náměstí, barokní kostel sv. Jakuba a poutní Maria Trost v Horním Mühlviertelu.",
    "kicker": "Staré obchodní cesty, barokní památky a poutní kopec",
    "lead": "Rohrbach-Berg vyrostl na obchodních cestách mezi Podunajím a Čechami. Dnes spojuje historické městské jádro s příběhem někdejšího šlechtického sídla Berg.",
    "support": "Prozkoumejte centrum města, kostel sv. Jakuba i poutní místa na mapě Europe Exploreru.",
    "cta": "Prozkoumat Rohrbach-Berg na mapě",
    "storyTitle": "Na křižovatce cest mezi Dunajem a Čechami",
    "factLabel": "Věděli jste?",
    "fact": "Poutní kostel Maria Trost vznikl po slibu Wolfdietricha von Rödern, že jej postaví, pokud bude jeho zámek během třicetileté války ušetřen.",
    "imageAlt": "Historické náměstí Stadtplatz v Rohrbach-Bergu",
    "back": "Zpět na průvodce Horním Rakouskem",
    "story": "Rohrbach-Berg vyrostl na cestách, které spojovaly Podunají s Čechami. Už kolem roku 1000 tu obchodníci hledali nocleh a zázemí; přibližně o dvě století později byl trh plánovitě založen čtyřiačtyřiceti původními měšťany. Jako trh je Rohrbach doložen roku 1320, původní listina se však ztratila během husitských válek. Vévoda Albrecht potvrdil tržní práva znovu roku 1459. Sůl, dobytek, chmel, len a kůže přinášely obživu a proměnily místo v hospodářské centrum Horního Mühlviertelu. Na sousedním kopci Berg připomíná starší šlechtické sídlo věž a část hradeb zámku; poutní kostel Maria Trost vznikl v 17. století po slibu, že zde bude postaven, pokud bude zámek ušetřen. Rohrbach získal městská práva roku 1986 a od roku 2015 tvoří s Bergem jednu městskou obec."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "Rohrbach-Berg – historische Stadt an den Wegen nach Böhmen | Europe Explorer",
    "description": "Entdecken Sie Rohrbach-Berg mit dem historischen Stadtplatz, der barocken Jakobskirche und der Wallfahrtskirche Maria Trost.",
    "kicker": "Alte Handelswege, barocke Baukunst und ein Wallfahrtsberg",
    "lead": "Rohrbach-Berg entwickelte sich an den Handelswegen zwischen Donau und Böhmen. Heute verbindet die Stadt einen gewachsenen Ortskern mit der Geschichte der ehemaligen Herrschaft Berg.",
    "support": "Entdecken Sie Stadtplatz, Jakobskirche und Wallfahrtsorte auf der Europe-Explorer-Karte.",
    "cta": "Rohrbach-Berg auf der Karte entdecken",
    "storyTitle": "Am Schnittpunkt der Wege zwischen Donau und Böhmen",
    "factLabel": "Schon gewusst?",
    "fact": "Die Wallfahrtskirche Maria Trost geht auf ein Gelübde Wolfdietrichs von Rödern zurück: Er wollte sie errichten, falls sein Schloss im Dreißigjährigen Krieg verschont bliebe.",
    "imageAlt": "Historischer Stadtplatz in Rohrbach-Berg",
    "back": "Zurück zum Reiseführer Oberösterreich",
    "story": "Rohrbach-Berg entstand an alten Wegen zwischen Donau und Böhmen. Schon um das Jahr 1000 fanden Händler hier Rast und Versorgung; um 1200 legten 44 Bürger den Markt planmäßig an. Als Markt ist Rohrbach 1320 belegt, doch die Urkunde ging in den Hussitenkriegen verloren. Herzog Albrecht erneuerte die Marktrechte 1459. Salz, Vieh, Hopfen, Leinen und Leder prägten den Handel und machten den Ort zum Zentrum des oberen Mühlviertels. Auf dem Hügel Berg erinnern ein Turm und Reste der Ringmauer an die einstige Burg. Die Wallfahrtskirche Maria Trost entstand im 17. Jahrhundert nach einem Gelübde: Sie sollte gebaut werden, wenn das Schloss verschont bliebe. 1986 erhielt Rohrbach das Stadtrecht; seit 2015 bilden Rohrbach und Berg gemeinsam die Stadtgemeinde Rohrbach-Berg."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "Rohrbach-Berg – a historic town on the routes to Bohemia | Europe Explorer",
    "description": "Discover Rohrbach-Berg, from its historic town square and Baroque parish church to the Maria Trost pilgrimage site.",
    "kicker": "Old trade routes, Baroque heritage and a hilltop pilgrimage church",
    "lead": "Rohrbach-Berg grew along the trading routes between the Danube and Bohemia. Its historic centre and the former estate at Berg tell two connected stories.",
    "support": "Explore the town square, St James’s Church and the pilgrimage sites on the Europe Explorer map.",
    "cta": "Explore Rohrbach-Berg on the map",
    "storyTitle": "Where routes between the Danube and Bohemia met",
    "factLabel": "Did you know?",
    "fact": "The Maria Trost pilgrimage church followed a vow by Wolfdietrich von Rödern to build a church if his castle survived the Thirty Years’ War.",
    "imageAlt": "Historic town square in Rohrbach-Berg",
    "back": "Back to the Upper Austria guide",
    "story": "Rohrbach-Berg grew on old routes linking the Danube region with Bohemia. By around 1000, traders stopped here for rest and supplies; around 1200, 44 founding citizens laid out the market. Rohrbach was documented as a market in 1320, although its charter was lost during the Hussite Wars. Duke Albert renewed its market rights in 1459. Salt, livestock, hops, linen and leather shaped local trade and made the town the centre of the Upper Mühlviertel. On the nearby hill of Berg, a tower and sections of the old castle wall recall the former manor. The pilgrimage church of Maria Trost was built in the 17th century after a vow to erect it if the castle were spared. Rohrbach received town status in 1986; since 2015, Rohrbach and Berg have formed one municipality."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Rohrbach-Berg – ciudad histórica en las rutas hacia Bohemia | Europe Explorer",
    "description": "Descubre Rohrbach-Berg: su plaza histórica, la iglesia barroca de Santiago y el santuario de peregrinación Maria Trost.",
    "kicker": "Antiguas rutas comerciales, barroco y tradición de peregrinación",
    "lead": "Rohrbach-Berg creció junto a las rutas comerciales entre el Danubio y Bohemia. Su centro histórico y la antigua señoría de Berg conservan historias entrelazadas.",
    "support": "Explora la plaza, la iglesia de Santiago y los lugares de peregrinación en el mapa de Europe Explorer.",
    "cta": "Explorar Rohrbach-Berg en el mapa",
    "storyTitle": "En el cruce de caminos entre el Danubio y Bohemia",
    "factLabel": "¿Sabías que…?",
    "fact": "La iglesia de peregrinación Maria Trost nació de una promesa de Wolfdietrich von Rödern: construirla si su castillo se salvaba durante la guerra de los Treinta Años.",
    "imageAlt": "Plaza histórica de Rohrbach-Berg",
    "back": "Volver a la guía de Alta Austria",
    "story": "Rohrbach-Berg creció en antiguas rutas que unían el Danubio con Bohemia. Hacia el año 1000 ya paraban aquí comerciantes; alrededor de 1200, cuarenta y cuatro ciudadanos fundadores organizaron el mercado. Rohrbach aparece como mercado en 1320, aunque el documento original se perdió durante las guerras husitas. El duque Alberto renovó sus derechos en 1459. La sal, el ganado, el lúpulo, el lino y el cuero impulsaron el comercio y convirtieron la localidad en centro del Alto Mühlviertel. En la colina de Berg, una torre y restos de muralla recuerdan el antiguo castillo. La iglesia de peregrinación Maria Trost se construyó en el siglo XVII tras prometer levantarla si el castillo se salvaba. Rohrbach obtuvo el título de ciudad en 1986; desde 2015, Rohrbach y Berg forman un solo municipio."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "Rohrbach-Berg – ville historique sur les routes de Bohême | Europe Explorer",
    "description": "Découvrez Rohrbach-Berg : sa place historique, son église baroque Saint-Jacques et le sanctuaire de pèlerinage Maria Trost.",
    "kicker": "Anciennes routes commerciales, héritage baroque et pèlerinage",
    "lead": "Rohrbach-Berg s’est développé sur les routes commerciales entre le Danube et la Bohême. Son centre ancien et l’ancien domaine de Berg racontent une histoire commune.",
    "support": "Explorez la place, l’église Saint-Jacques et les lieux de pèlerinage sur la carte Europe Explorer.",
    "cta": "Explorer Rohrbach-Berg sur la carte",
    "storyTitle": "Au carrefour des routes entre Danube et Bohême",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’église de pèlerinage Maria Trost répond à un vœu de Wolfdietrich von Rödern : la bâtir si son château était épargné pendant la guerre de Trente Ans.",
    "imageAlt": "Place historique de Rohrbach-Berg",
    "back": "Retour au guide de Haute-Autriche",
    "story": "Rohrbach-Berg s’est développé sur les routes reliant le Danube à la Bohême. Vers l’an 1000, les marchands y faisaient déjà halte ; autour de 1200, quarante-quatre premiers bourgeois organisèrent le marché. Rohrbach est attesté comme marché en 1320, mais son acte fondateur disparut pendant les guerres hussites. Le duc Albert renouvela les droits en 1459. Le sel, le bétail, le houblon, le lin et le cuir alimentaient les échanges et firent du lieu le centre du Haut-Mühlviertel. Sur la colline de Berg, une tour et des vestiges de remparts rappellent l’ancien château. L’église de pèlerinage Maria Trost fut bâtie au XVIIe siècle après un vœu : elle serait élevée si le château était épargné. Rohrbach obtint le statut de ville en 1986 ; depuis 2015, Rohrbach et Berg forment une seule commune."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Rohrbach-Berg – città storica sulle vie verso la Boemia | Europe Explorer",
    "description": "Scopri Rohrbach-Berg: la piazza storica, la chiesa barocca di San Giacomo e il santuario di pellegrinaggio Maria Trost.",
    "kicker": "Antiche vie commerciali, arte barocca e pellegrinaggi",
    "lead": "Rohrbach-Berg si sviluppò lungo le vie commerciali tra il Danubio e la Boemia. Il centro storico e l’antica signoria di Berg conservano vicende intrecciate.",
    "support": "Esplora la piazza, la chiesa di San Giacomo e i luoghi di pellegrinaggio sulla mappa di Europe Explorer.",
    "cta": "Esplora Rohrbach-Berg sulla mappa",
    "storyTitle": "All’incrocio delle vie tra Danubio e Boemia",
    "factLabel": "Lo sapevi?",
    "fact": "Il santuario Maria Trost nacque da un voto di Wolfdietrich von Rödern: costruire una chiesa se il suo castello fosse stato risparmiato durante la guerra dei Trent’anni.",
    "imageAlt": "Piazza storica di Rohrbach-Berg",
    "back": "Torna alla guida dell’Alta Austria",
    "story": "Rohrbach-Berg si sviluppò sulle antiche vie che collegavano il Danubio alla Boemia. Intorno all’anno 1000 i mercanti vi facevano già sosta; verso il 1200, quarantaquattro cittadini fondatori organizzarono il mercato. Rohrbach è attestata come mercato nel 1320, ma il documento originario andò perduto durante le guerre hussite. Il duca Alberto rinnovò i diritti nel 1459. Sale, bestiame, luppolo, lino e cuoio alimentarono i commerci e fecero del luogo il centro dell’Alto Mühlviertel. Sulla collina di Berg, una torre e parti delle mura ricordano l’antico castello. La chiesa di pellegrinaggio Maria Trost fu costruita nel XVII secolo dopo un voto: sarebbe sorta se il castello fosse stato risparmiato. Rohrbach ottenne il titolo di città nel 1986; dal 2015 Rohrbach e Berg formano un unico comune."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "Rohrbach-Berg – historische stad aan de routes naar Bohemen | Europe Explorer",
    "description": "Ontdek Rohrbach-Berg: het historische plein, de barokke Sint-Jakobskerk en de bedevaartskerk Maria Trost.",
    "kicker": "Oude handelsroutes, barok erfgoed en een bedevaartskerk",
    "lead": "Rohrbach-Berg groeide langs handelsroutes tussen de Donau en Bohemen. Het historische centrum en het voormalige domein Berg vertellen een gedeelde geschiedenis.",
    "support": "Verken het stadsplein, de Sint-Jakobskerk en de bedevaartsoorden op de kaart van Europe Explorer.",
    "cta": "Ontdek Rohrbach-Berg op de kaart",
    "storyTitle": "Op het kruispunt van routes tussen Donau en Bohemen",
    "factLabel": "Wist je dat?",
    "fact": "De bedevaartskerk Maria Trost kwam voort uit een gelofte van Wolfdietrich von Rödern: hij zou haar bouwen als zijn kasteel de Dertigjarige Oorlog doorstond.",
    "imageAlt": "Historisch stadsplein in Rohrbach-Berg",
    "back": "Terug naar de gids voor Opper-Oostenrijk",
    "story": "Rohrbach-Berg ontstond op oude routes tussen het Donaudal en Bohemen. Rond het jaar 1000 hielden handelaren hier al halt; omstreeks 1200 legden 44 eerste burgers de markt planmatig aan. Rohrbach wordt in 1320 als markt vermeld, maar de oorkonde ging tijdens de Hussietenoorlogen verloren. Hertog Albrecht bevestigde de marktrechten opnieuw in 1459. Zout, vee, hop, vlas en leer vormden de basis van de handel en maakten de plaats tot centrum van het Opper-Mühlviertel. Op de heuvel Berg herinneren een toren en resten van de kasteelmuur aan het vroegere slot. De bedevaartskerk Maria Trost werd in de 17e eeuw gebouwd na een gelofte: ze zou verrijzen als het kasteel gespaard bleef. Rohrbach kreeg in 1986 stadsrechten; sinds 2015 vormen Rohrbach en Berg samen één gemeente."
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
    '<span aria-hidden="true">›</span><span aria-current="page">Rohrbach-Berg</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Rohrbach-Berg',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 48.5724, longitude: 13.9908 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Rohrbach-Berg', item: canonical }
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
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Rohrbach-Berg</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="576" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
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
