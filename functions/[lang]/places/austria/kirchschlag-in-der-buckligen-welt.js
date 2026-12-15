import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/kirchschlag-in-der-buckligen-welt'
const DESTINATION_ID = 'at-kirchschlag-in-der-buckligen-welt'
// Map focus is the central Hauptplatz; the hero image separately shows the castle ruins.
const CENTER = { lat: '47.5023', lon: '16.29644', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// City-level guide only; significant landmarks are published as independent destination pages.
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Kirchschlag_in_der_Buckligen_Welt_-_Burgruine_%281%29.JPG/1280px-Kirchschlag_in_der_Buckligen_Welt_-_Burgruine_%281%29.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Kirchschlag_in_der_Buckligen_Welt_-_Burgruine_(1).JPG',
  author: 'C.Stadler/Bwag',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const REGION_PATH = '/places/austria/lower-austria'
const COUNTRY_PATH = '/places/austria'

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Dolní Rakousko",
    "title": "Kirchschlag in der Buckligen Welt – hradní zřícenina a pašijové hry | Europe Explorer",
    "description": "Objevte Kirchschlag v Bucklige Welt: středověký pohraniční hrad, vyhlídkovou věž, gotický kostel a tradici pašijových her.",
    "kicker": "Pohraniční městečko s hradem nad krajinou Bucklige Welt",
    "lead": "Nad Kirchschlagem se zvedá zřícenina někdejší pohraniční pevnosti. Město v kopcovité krajině Dolního Rakouska spojuje středověké dějiny s živou tradicí pašijových her.",
    "support": "Mapové zajímavosti z této oblasti pro vás připravujeme.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Pevnost na hranici a tradice, která žije dál",
    "factLabel": "Věděli jste?",
    "fact": "Pašijové hry se v Kirchschlagu hrají od roku 1932 a místní dobrovolníci je obnovují každých pět let.",
    "imageAlt": "Zřícenina hradu Kirchschlag s mohutnou věží, která dnes slouží jako vyhlídka na krajinu Bucklige Welt.",
    "story": "Kirchschlag vděčí za své jméno vykácení lesa, které na podnět kláštera Reichersberg umožnilo vznik osady. Kolem roku 1170 tu stála křestní kaple svatého Jana Křtitele; kolem roku 1180 začal Herrand z Wildonu budovat hrad k ochraně východní hranice. Pevnost a opevněné městečko se staly dějištěm sporů mezi českými, uherskými a rakouskými rody. Roku 1254 připadl Kirchschlag Uhrám, roku 1260 se vrátil Kuenringům. Kolem roku 1300 získal tržní práva a později jeho centrum dotvořil pozdně gotický farní kostel. Když šlechta přesídlila jinam, hrad postupně osiřel. Dnes jeho zřícenina s vyhlídkovou věží nabízí pohled na zvlněnou krajinu Bucklige Welt. Od roku 1932 patří k místní identitě také pašijové hry: dobrovolníci je připravují jako společný projekt a uvádějí v pětiletém rytmu."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Niederösterreich",
    "title": "Kirchschlag in der Buckligen Welt – Burgruine und Passionsspiele | Europe Explorer",
    "description": "Entdecken Sie Kirchschlag in der Buckligen Welt: mittelalterliche Grenzburg, Feuerturm, gotische Pfarrkirche und Passionsspiele.",
    "kicker": "Ein historischer Grenzort über den Hügeln der Buckligen Welt",
    "lead": "Über Kirchschlag erhebt sich die Ruine einer einstigen Grenzburg. Die Stadt in den Hügeln Niederösterreichs verbindet mittelalterliche Geschichte mit einer lebendigen Passionsspieltradition.",
    "support": "Kartierte Sehenswürdigkeiten aus dieser Gegend bereiten wir für Sie vor.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Eine Grenzburg und eine lebendige Tradition",
    "factLabel": "Schon gewusst?",
    "fact": "Die Passionsspiele in Kirchschlag gibt es seit 1932; Freiwillige führen sie bis heute alle fünf Jahre auf.",
    "imageAlt": "Die Burgruine Kirchschlag mit dem mächtigen Bergfried, der heute als Aussichtsturm über die Bucklige Welt dient.",
    "story": "Der Name Kirchschlag erinnert an die Rodung eines Waldstücks auf Initiative des Stifts Reichersberg. Um 1170 entstand hier eine Taufkirche zu Ehren Johannes des Täufers; um 1180 begann Herrand von Wildon mit dem Bau einer Burg zum Schutz der Ostgrenze. Das Grenzland war zwischen böhmischen, ungarischen und österreichischen Herrschern umkämpft. 1254 fiel Kirchschlag an Ungarn, 1260 kehrte es an die Kuenringer zurück. Um 1300 erhielt der Ort Marktrechte; später prägte die spätgotische Pfarrkirche das Zentrum. Als die Herren auf andere Sitze wechselten, verfiel die Burg. Heute bietet ihr Feuerturm einen weiten Blick über die Bucklige Welt. Seit 1932 gehören die Passionsspiele zur kulturellen Identität: Freiwillige führen sie alle fünf Jahre auf."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Lower Austria",
    "title": "Kirchschlag in the Bucklige Welt – castle ruins and Passion Plays | Europe Explorer",
    "description": "Discover Kirchschlag in the Bucklige Welt: a medieval frontier castle, hilltop views, a Gothic parish church and a long-running Passion Play tradition.",
    "kicker": "A frontier town beneath the rolling hills of the Bucklige Welt",
    "lead": "The ruins of a former frontier castle rise above Kirchschlag. Set among the hills of Lower Austria, the town brings together medieval borderland history and a living tradition of Passion Plays.",
    "support": "We are preparing map-based points of interest for this area.",
    "cta": "Explore on the map",
    "storyTitle": "A frontier stronghold and a tradition still alive",
    "factLabel": "Did you know?",
    "fact": "Kirchschlag’s Passion Plays began in 1932 and are still brought to the stage by local volunteers every five years.",
    "imageAlt": "The ruins of Kirchschlag Castle, with its tall keep now used as a lookout over the Bucklige Welt.",
    "story": "Kirchschlag takes its name from woodland cleared at the initiative of Reichersberg Abbey. A baptismal church dedicated to St John the Baptist stood here around 1170; around 1180, Herrand of Wildon began a castle to guard the eastern frontier. The fortress and walled market became caught in struggles between Bohemian, Hungarian and Austrian powers. Kirchschlag passed to Hungary in 1254 and returned to the Kuenring family in 1260. It gained market status around 1300, while its late-Gothic parish church later shaped the centre. When the lords moved to other residences, the castle fell into ruin. Its fire tower now offers views over the rolling Bucklige Welt. Since 1932, the town has also been known for its Passion Plays, a volunteer-led tradition renewed every five years."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Baja Austria",
    "title": "Kirchschlag in der Buckligen Welt – castillo medieval y Pasiones | Europe Explorer",
    "description": "Descubre Kirchschlag en Bucklige Welt: ruinas de una fortaleza fronteriza, torre panorámica, iglesia gótica y representaciones de la Pasión.",
    "kicker": "Una villa fronteriza entre las colinas de Bucklige Welt",
    "lead": "Las ruinas de una antigua fortaleza fronteriza dominan Kirchschlag. En las colinas de Baja Austria, la localidad une la historia medieval con una tradición viva de representaciones de la Pasión.",
    "support": "Estamos preparando los puntos de interés de esta zona para el mapa.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Una fortaleza fronteriza y una tradición viva",
    "factLabel": "¿Sabías que…?",
    "fact": "Las representaciones de la Pasión de Kirchschlag comenzaron en 1932 y los voluntarios locales las organizan cada cinco años.",
    "imageAlt": "Ruinas del castillo de Kirchschlag y su alta torre, hoy utilizada como mirador sobre Bucklige Welt.",
    "story": "Kirchschlag debe su nombre a la tala de un bosque promovida por la abadía de Reichersberg para fundar el asentamiento. Hacia 1170 existía aquí una iglesia dedicada a san Juan Bautista; hacia 1180, Herrand de Wildon comenzó un castillo para proteger la frontera oriental. La fortaleza quedó envuelta en disputas entre poderes bohemios, húngaros y austríacos. Kirchschlag pasó a Hungría en 1254 y regresó a los Kuenringer en 1260. Hacia 1300 obtuvo derechos de mercado y, más tarde, la iglesia parroquial gótica dio forma al centro. Cuando los señores se trasladaron a otras residencias, el castillo cayó en ruinas. Hoy su torre ofrece vistas sobre las colinas de Bucklige Welt. Desde 1932, la ciudad conserva las representaciones de la Pasión, organizadas por voluntarios cada cinco años."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Basse-Autriche",
    "title": "Kirchschlag in der Buckligen Welt – château médiéval et Passion | Europe Explorer",
    "description": "Découvrez Kirchschlag dans la Bucklige Welt : ruines d’une forteresse frontalière, tour panoramique, église gothique et jeux de la Passion.",
    "kicker": "Une ancienne place forte au milieu des collines de la Bucklige Welt",
    "lead": "Les ruines d’un ancien château frontière dominent Kirchschlag. Dans les collines de Basse-Autriche, la ville associe histoire médiévale et tradition vivante des jeux de la Passion.",
    "support": "Les points d’intérêt cartographiques de cette région sont en préparation.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Une forteresse frontalière et une tradition vivante",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les jeux de la Passion de Kirchschlag ont commencé en 1932 et sont repris tous les cinq ans par des bénévoles.",
    "imageAlt": "Les ruines du château de Kirchschlag et son haut donjon, aujourd’hui utilisé comme belvédère sur la Bucklige Welt.",
    "story": "Kirchschlag doit son nom au défrichement d’une forêt entrepris à l’initiative de l’abbaye de Reichersberg. Une église dédiée à saint Jean-Baptiste existait ici vers 1170 ; vers 1180, Herrand de Wildon fit construire un château pour protéger la frontière orientale. Le bourg fortifié fut pris dans les rivalités entre puissances bohémiennes, hongroises et autrichiennes. Kirchschlag passa sous domination hongroise en 1254, avant de revenir aux Kuenringer en 1260. Le lieu obtint le statut de bourg vers 1300, puis l’église paroissiale gothique façonna son centre. Délaissé par ses seigneurs, le château tomba en ruine. Sa tour offre aujourd’hui un panorama sur les collines de la Bucklige Welt. Depuis 1932, les habitants jouent la Passion, une tradition bénévole organisée tous les cinq ans."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Bassa Austria",
    "title": "Kirchschlag in der Buckligen Welt – rovine del castello e Passione | Europe Explorer",
    "description": "Scopri Kirchschlag nella Bucklige Welt: castello di frontiera, torre panoramica, chiesa gotica e rappresentazioni della Passione.",
    "kicker": "Un’antica città di confine tra le colline della Bucklige Welt",
    "lead": "Le rovine di un’antica fortezza di confine dominano Kirchschlag. Tra le colline della Bassa Austria, la città unisce storia medievale e una viva tradizione di rappresentazioni della Passione.",
    "support": "Stiamo preparando i punti di interesse di questa zona per la mappa.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Una fortezza di confine e una tradizione viva",
    "factLabel": "Lo sapevi?",
    "fact": "Le rappresentazioni della Passione di Kirchschlag sono nate nel 1932 e vengono organizzate ogni cinque anni da volontari locali.",
    "imageAlt": "Le rovine del castello di Kirchschlag con l’alta torre, oggi punto panoramico sulla Bucklige Welt.",
    "story": "Kirchschlag deve il suo nome al disboscamento promosso dall’abbazia di Reichersberg per fondare l’insediamento. Intorno al 1170 esisteva qui una chiesa dedicata a san Giovanni Battista; verso il 1180 Herrand von Wildon avviò un castello per difendere la frontiera orientale. La fortezza fu coinvolta nelle contese tra poteri boemi, ungheresi e austriaci. Nel 1254 Kirchschlag passò all’Ungheria e nel 1260 tornò ai Kuenringer. Intorno al 1300 ottenne lo status di mercato; in seguito la chiesa parrocchiale tardogotica definì il centro. Quando i signori si trasferirono altrove, il castello cadde in rovina. Oggi la torre del fuoco offre un panorama sulla Bucklige Welt. Dal 1932 la città propone le rappresentazioni della Passione, organizzate da volontari ogni cinque anni."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Neder-Oostenrijk",
    "title": "Kirchschlag in der Buckligen Welt – kasteelruïne en passiespelen | Europe Explorer",
    "description": "Ontdek Kirchschlag in de Bucklige Welt: een middeleeuwse grensburcht, uitzichttoren, gotische parochiekerk en passiespelen.",
    "kicker": "Een historische grensplaats tussen de heuvels van de Bucklige Welt",
    "lead": "Boven Kirchschlag liggen de resten van een voormalige grensburcht. In de heuvels van Neder-Oostenrijk komen middeleeuwse geschiedenis en een levende traditie van passiespelen samen.",
    "support": "We bereiden de bezienswaardigheden op de kaart voor deze omgeving voor.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Een grensburcht en een levende traditie",
    "factLabel": "Wist je dat?",
    "fact": "De passiespelen van Kirchschlag begonnen in 1932 en worden nog steeds elke vijf jaar door vrijwilligers opgevoerd.",
    "imageAlt": "De kasteelruïne van Kirchschlag met de hoge toren, die nu uitzicht biedt over de Bucklige Welt.",
    "story": "Kirchschlag dankt zijn naam aan bos dat op initiatief van de abdij van Reichersberg werd gekapt om vestiging mogelijk te maken. Rond 1170 stond hier een doopkerk gewijd aan Johannes de Doper; omstreeks 1180 begon Herrand von Wildon met een burcht ter verdediging van de oostgrens. Het grensgebied was inzet van strijd tussen Boheemse, Hongaarse en Oostenrijkse vorsten. In 1254 kwam Kirchschlag onder Hongaars gezag; in 1260 keerde het terug naar de Kuenringers. Rond 1300 kreeg de plaats marktrechten; later bepaalde de laatgotische parochiekerk het centrum. Toen de heren elders gingen wonen, raakte de burcht in verval. De vuurwachttoren biedt nu uitzicht over de Bucklige Welt. Sinds 1932 zijn de Passiespelen een traditie; vrijwilligers voeren ze elke vijf jaar op."
  }
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Kirchschlag in der Buckligen Welt</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Kirchschlag in der Buckligen Welt', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Kirchschlag in der Buckligen Welt', item: canonical }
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
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.related-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px;margin:22px 0}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:620px){.related-grid{grid-template-columns:1fr}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Kirchschlag in der Buckligen Welt</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="814" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
