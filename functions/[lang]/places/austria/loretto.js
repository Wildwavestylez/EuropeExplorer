import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/loretto'
const DESTINATION_ID = 'at-loretto'
const CENTER = {"lat":"47.914381","lon":"16.516171","zoom":"17"}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION_PATH = '/places/austria/burgenland'
const COUNTRY_PATH = '/places/austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Basilika_Loretto1.JPG/1280px-Basilika_Loretto1.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Basilika_Loretto1.JPG",
  "author": "C.Stadler/Bwag",
  "license": "CC BY-SA 3.0 AT",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/at/",
  "width": 1280,
  "height": 905
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Burgenlandsko",
    "title": "Loretto – poutní obec s barokní bazilikou v Burgenlandsku | Europe Explorer",
    "description": "Poznejte Loretto v Burgenlandsku: poutní baziliku s Černou Madonou, servitský klášter a tradici mariánských poutí sahající do 17. století.",
    "kicker": "Poutní místo, které vyrostlo kolem Černé Madony",
    "lead": "Loretto je malá obec s mimořádným duchovním příběhem. Její barokní bazilika, Svatá chýše a krytý ambit připomínají staletou tradici poutí v srdci Burgenlandska.",
    "support": "Na mapě Europe Exploreru objevíte baziliku, historické jádro Loretto i místa v okolní krajině Leithagebirge.",
    "cta": "Prozkoumat Loretto na mapě",
    "storyTitle": "Od poutní kaple k bazilice minor",
    "factLabel": "Věděli jste?",
    "fact": "Bazilika v Loretto získala titul basilica minor 6. května 1997 od papeže Jana Pavla II.",
    "imageAlt": "Barokní bazilika Maria Loretto s mariánským sloupem a bývalým servitským klášterem.",
    "story": "Loretto vyrostlo kolem poutní kaple, kterou nechal roku 1644 zřídit Hans Rudolf von Stotzingen. Umístil do ní mariánský obraz podle sošky z italského Loreta a úcta k němu brzy přivedla poutníky z okolí. Roku 1651 položil hrabě Franz Nádasdy základní kámen kostela a servitského kláštera; chrám byl vysvěcen o osm let později. Osmanské vojsko areál poškodilo roku 1683, ale byl obnoven a v 18. století získal barokní podobu. Jeho srdcem je Svatá chýše s Černou Madonou, obklopená krytým ambitem. Císař Josef II. klášter roku 1787 zrušil, poutní tradice však přetrvala. Roku 1997 udělil Jan Pavel II. kostelu titul basilica minor. Každoročně 15. srpna se obec zaplní poutníky i návštěvníky tradičního jarmarku."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Burgenland",
    "title": "Loretto – Wallfahrtsort mit barocker Basilika im Burgenland | Europe Explorer",
    "description": "Entdecken Sie Loretto im Burgenland: die Wallfahrtsbasilika mit Schwarzer Madonna, das ehemalige Servitenkloster und eine Pilgertradition seit dem 17. Jahrhundert.",
    "kicker": "Ein Wallfahrtsort rund um die Schwarze Madonna",
    "lead": "Loretto ist ein kleiner Ort mit einer außergewöhnlichen geistlichen Geschichte. Die barocke Basilika, das Heilige Haus und der Kreuzgang erzählen von Jahrhunderten der Wallfahrt im Burgenland.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Basilika, den historischen Ortskern und die Landschaft des Leithagebirges.",
    "cta": "Loretto auf der Karte entdecken",
    "storyTitle": "Von der Wallfahrtskapelle zur Basilica minor",
    "factLabel": "Schon gewusst?",
    "fact": "Am 6. Mai 1997 erhob Papst Johannes Paul II. die Wallfahrtskirche in Loretto zur Basilica minor.",
    "imageAlt": "Die barocke Basilika Maria Loretto mit Mariensäule und ehemaligem Servitenkloster.",
    "story": "Loretto entstand rund um eine Wallfahrtskapelle, die Hans Rudolf von Stotzingen 1644 errichten ließ. Dort stellte er ein Marienbild nach dem Vorbild der Statue im italienischen Loreto auf; bald kamen Pilger aus der ganzen Umgebung. 1651 legte Graf Franz Nádasdy den Grundstein für eine Kirche und ein Servitenkloster. Osmanische Truppen beschädigten die Anlage 1683; später wurde sie wiederaufgebaut und erhielt im 18. Jahrhundert ihr barockes Aussehen. Besonders prägend sind die Gnadenkapelle mit der Schwarzen Madonna und der überdachte Kreuzgang. Kaiser Joseph II. hob das Kloster 1787 auf, doch die Wallfahrtstradition blieb bestehen. 1997 erhob Papst Johannes Paul II. die Kirche zur Basilica minor. Am 15. August kommen bis heute Pilger und Besucher zum traditionellen Fest und Markt."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Loretto – a Baroque pilgrimage basilica in Burgenland | Europe Explorer",
    "description": "Discover Loretto in Burgenland: its pilgrimage basilica and Black Madonna, former Servite monastery and centuries-old tradition of Marian devotion.",
    "kicker": "A pilgrimage village shaped by devotion to the Black Madonna",
    "lead": "Loretto is a small village with an exceptional spiritual story. Its Baroque basilica, Holy House chapel and covered cloister preserve centuries of pilgrimage tradition in Burgenland.",
    "support": "Explore the basilica, Loretto’s historic centre and the surrounding Leithagebirge landscape on the Europe Explorer map.",
    "cta": "Explore Loretto on the map",
    "storyTitle": "From pilgrimage chapel to minor basilica",
    "factLabel": "Did you know?",
    "fact": "Pope John Paul II granted Loretto’s pilgrimage church the title of minor basilica on 6 May 1997.",
    "imageAlt": "The Baroque Basilica of Maria Loretto with its Marian column and former Servite monastery.",
    "story": "Loretto grew around a pilgrimage chapel founded in 1644 by Hans Rudolf von Stotzingen. He placed there a Marian image modelled on the revered statue at Loreto in Italy, and pilgrims soon arrived. In 1651, Count Franz Nádasdy laid the foundation stone for a church and a Servite monastery; the church was consecrated in 1659. Ottoman forces damaged the complex in 1683, but it was rebuilt and gained its Baroque character during the eighteenth century. Its heart is the Holy House chapel with the Black Madonna, surrounded by a covered cloister. Emperor Joseph II dissolved the monastery in 1787, yet the pilgrimage tradition endured. In 1997, Pope John Paul II granted the church the title of minor basilica. Each 15 August, pilgrims and visitors return for Loretto’s traditional feast and market."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Loretto – basílica barroca de peregrinación en Burgenland | Europe Explorer",
    "description": "Descubre Loretto, en Burgenland: su basílica de peregrinación y la Virgen Negra, el antiguo monasterio servita y una tradición mariana centenaria.",
    "kicker": "Un pueblo de peregrinación unido a la Virgen Negra",
    "lead": "Loretto es una pequeña localidad con una historia espiritual excepcional. Su basílica barroca, la Santa Casa y el claustro cubierto conservan siglos de tradición peregrina en Burgenland.",
    "support": "Explora en el mapa de Europe Explorer la basílica, el centro histórico de Loretto y el paisaje del Leithagebirge.",
    "cta": "Explorar Loretto en el mapa",
    "storyTitle": "De capilla de peregrinación a basílica menor",
    "factLabel": "¿Sabías que…?",
    "fact": "El 6 de mayo de 1997, Juan Pablo II concedió a la iglesia de peregrinación de Loretto el título de basílica menor.",
    "imageAlt": "La basílica barroca de Maria Loretto, con la columna mariana y el antiguo monasterio servita.",
    "story": "Loretto nació alrededor de una capilla de peregrinación fundada en 1644 por Hans Rudolf von Stotzingen. Allí colocó una imagen mariana inspirada en la de Loreto, en Italia, y pronto llegaron peregrinos. En 1651, el conde Franz Nádasdy puso la primera piedra de una iglesia y un monasterio servita; el templo fue consagrado en 1659. Las tropas otomanas dañaron el conjunto en 1683, pero fue reconstruido y adquirió su carácter barroco durante el siglo XVIII. Su corazón es la Santa Casa con la Virgen Negra, rodeada por un claustro cubierto. José II suprimió el monasterio en 1787, aunque la tradición de peregrinación continuó. En 1997, Juan Pablo II concedió a la iglesia el título de basílica menor. Cada 15 de agosto regresan peregrinos y visitantes para la fiesta y el mercado tradicional."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Burgenland",
    "title": "Loretto – basilique baroque de pèlerinage au Burgenland | Europe Explorer",
    "description": "Découvrez Loretto au Burgenland : sa basilique de pèlerinage et la Vierge noire, l’ancien monastère des Servites et une tradition mariale séculaire.",
    "kicker": "Un village de pèlerinage autour de la Vierge noire",
    "lead": "Loretto est un petit village à l’histoire spirituelle remarquable. Sa basilique baroque, la chapelle de la Sainte Maison et le cloître couvert témoignent de siècles de pèlerinage au Burgenland.",
    "support": "Explorez sur la carte Europe Explorer la basilique, le centre historique de Loretto et les paysages du Leithagebirge.",
    "cta": "Explorer Loretto sur la carte",
    "storyTitle": "De la chapelle de pèlerinage à la basilique mineure",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le 6 mai 1997, Jean-Paul II accorda à l’église de pèlerinage de Loretto le titre de basilique mineure.",
    "imageAlt": "La basilique baroque Maria Loretto, sa colonne mariale et l’ancien monastère des Servites.",
    "story": "Loretto s’est développé autour d’une chapelle de pèlerinage fondée en 1644 par Hans Rudolf von Stotzingen. Il y fit placer une image mariale inspirée de celle de Loreto, en Italie. En 1651, le comte Franz Nádasdy posa la première pierre d’une église et d’un monastère des Servites ; le sanctuaire fut consacré en 1659. Les troupes ottomanes endommagèrent le complexe en 1683, mais il fut reconstruit et prit son caractère baroque au XVIIIe siècle. Son cœur est la chapelle de la Sainte Maison avec la Vierge noire, entourée d’un cloître couvert. Joseph II supprima le monastère en 1787, mais les pèlerinages continuèrent. En 1997, Jean-Paul II accorda à l’église le titre de basilique mineure. Chaque 15 août, pèlerins et visiteurs reviennent pour la fête et le marché traditionnels."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Loretto – basilica barocca di pellegrinaggio nel Burgenland | Europe Explorer",
    "description": "Scopri Loretto nel Burgenland: la basilica di pellegrinaggio con la Madonna Nera, l’ex monastero dei Serviti e una tradizione mariana secolare.",
    "kicker": "Un luogo di pellegrinaggio legato alla Madonna Nera",
    "lead": "Loretto è un piccolo centro con una storia spirituale straordinaria. La basilica barocca, la Santa Casa e il chiostro coperto custodiscono secoli di pellegrinaggi nel Burgenland.",
    "support": "Esplora sulla mappa Europe Explorer la basilica, il centro storico di Loretto e il paesaggio del Leithagebirge.",
    "cta": "Esplora Loretto sulla mappa",
    "storyTitle": "Dalla cappella di pellegrinaggio alla basilica minore",
    "factLabel": "Lo sapevi?",
    "fact": "Il 6 maggio 1997 Giovanni Paolo II conferì alla chiesa di pellegrinaggio di Loretto il titolo di basilica minore.",
    "imageAlt": "La basilica barocca di Maria Loretto con la colonna mariana e l’ex monastero dei Serviti.",
    "story": "Loretto si sviluppò attorno a una cappella di pellegrinaggio fondata nel 1644 da Hans Rudolf von Stotzingen. Vi collocò un’immagine mariana ispirata a quella venerata a Loreto, in Italia. Nel 1651 il conte Franz Nádasdy pose la prima pietra di una chiesa e di un monastero dei Serviti; il santuario fu consacrato nel 1659. Le truppe ottomane danneggiarono il complesso nel 1683, ma fu ricostruito e nel XVIII secolo assunse il carattere barocco attuale. Il suo cuore è la Santa Casa con la Madonna Nera, circondata da un chiostro coperto. Giuseppe II soppresse il monastero nel 1787, ma i pellegrinaggi continuarono. Nel 1997 Giovanni Paolo II conferì alla chiesa il titolo di basilica minore. Ogni 15 agosto pellegrini e visitatori tornano per la festa e il mercato tradizionali."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Burgenland",
    "title": "Loretto – barokke bedevaartbasiliek in Burgenland | Europe Explorer",
    "description": "Ontdek Loretto in Burgenland: de bedevaartbasiliek met de Zwarte Madonna, het voormalige servietenklooster en een eeuwenoude Mariaverering.",
    "kicker": "Een bedevaartsoord rond de Zwarte Madonna",
    "lead": "Loretto is een klein dorp met een bijzonder geestelijk verhaal. De barokke basiliek, de Heilige Huis-kapel en de overdekte kruisgang bewaren eeuwen aan bedevaartstraditie in Burgenland.",
    "support": "Ontdek op de Europe Explorer-kaart de basiliek, het historische dorpscentrum en het landschap van het Leithagebirge.",
    "cta": "Ontdek Loretto op de kaart",
    "storyTitle": "Van bedevaartskapel tot basilica minor",
    "factLabel": "Wist je dat?",
    "fact": "Paus Johannes Paulus II verhief de bedevaartkerk van Loretto op 6 mei 1997 tot basilica minor.",
    "imageAlt": "De barokke Maria Loretto-basiliek met de Mariakolom en het voormalige servietenklooster.",
    "story": "Loretto ontstond rond een bedevaartskapel die Hans Rudolf von Stotzingen in 1644 liet bouwen. Hij plaatste er een Mariabeeld naar het voorbeeld van het vereerde beeld in het Italiaanse Loreto. In 1651 legde graaf Franz Nádasdy de eerste steen voor een kerk en een servietenklooster. De kerk werd in 1659 ingewijd. Ottomaanse troepen beschadigden het complex in 1683, maar het werd herbouwd en kreeg in de achttiende eeuw zijn barokke karakter. Het hart is de Heilige Huis-kapel met de Zwarte Madonna, omgeven door een overdekte kruisgang. Keizer Jozef II hief het klooster in 1787 op, maar de bedevaartstraditie bleef bestaan. In 1997 verhief paus Johannes Paulus II de kerk tot basilica minor. Elke 15 augustus keren pelgrims en bezoekers terug voor de traditionele feestdag en markt."
  }
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Loretto</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Loretto', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Loretto', item: canonical }
    ] }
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
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Loretto</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="905" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
