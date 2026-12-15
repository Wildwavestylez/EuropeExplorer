import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/gutenstein'
const DESTINATION_ID = 'at-gutenstein'
// Map focus is the central Hauptplatz; the hero image separately shows the castle ruins.
const CENTER = { lat: '47.87628', lon: '15.89073', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// City guide: the castle ruin is a defining local landmark, not a parent destination page.
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Burgruine_Gutenstein.jpg/1280px-Burgruine_Gutenstein.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Burgruine_Gutenstein.jpg",
  "author": "Anton-kurt",
  "license": "CC BY-SA 3.0 AT",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/at/"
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
    "title": "Gutenstein – hrad nad údolím Piesting a odkaz Ferdinanda Raimunda | Europe Explorer",
    "description": "Objevte Gutenstein v Dolním Rakousku: středověký hrad, poutní Mariahilfberg a město spojené s dramatikem Ferdinandem Raimundem.",
    "kicker": "Hradní městečko v krajině Gutensteinských Alp",
    "lead": "Nad údolím Piesting se tyčí středověký hrad a pod ním obec, kterou si za domov zvolil dramatik Ferdinand Raimund. Gutenstein spojuje horskou krajinu, poutní tradici a živou divadelní paměť.",
    "support": "Na mapě Europe Exploreru můžete prozkoumat centrum Gutensteinu, historická místa i okolní alpskou krajinu.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Mezi středověkým hradem a divadelní tradicí",
    "factLabel": "Upozornění pro návštěvníky",
    "fact": "Obec na svém webu 23. 6. 2026 uvedla, že hradní zřícenina je kvůli restaurátorským pracím uzavřena. Před návštěvou ověřte aktuální stav.",
    "imageAlt": "Zřícenina hradu Gutenstein na skalním ostrohu nad údolím Piesting.",
    "story": "Gutenstein leží v horním Piestingtalu mezi lesnatými svahy Gutensteinských Alp. Nad obcí se na skalním ostrohu zvedá hrad, který nechal Babenberk Leopold VI. vybudovat mezi lety 1195 a 1220; poprvé je písemně doložen roku 1220. Ve 14. století zde pobýval Fridrich Sličný, který na hradě roku 1330 zemřel. Osada pod ním získala tržní práva v roce 1321. O staletí později si Gutenstein zvolil za domov dramatik Ferdinand Raimund. Jeho odkaz připomíná muzeum a letní Raimundovy hry. K výrazným místům patří také barokní poutní areál na Mariahilfbergu, založený rodem Hoyos. Železnice dorazila do údolí v 19. století a přivedla sem návštěvníky hledající letní odpočinek. Gutenstein spojuje středověké dějiny, literární paměť, poutní tradici a horskou krajinu, která inspirovala umělce."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Niederösterreich",
    "title": "Gutenstein – Burg über dem Piestingtal und Raimunds Wahlheimat | Europe Explorer",
    "description": "Entdecken Sie Gutenstein in Niederösterreich: die mittelalterliche Burg, den Wallfahrtsort Mariahilfberg und die Heimat Ferdinand Raimunds.",
    "kicker": "Ein Burgort zwischen Alpenhängen und Theatergeschichte",
    "lead": "Über dem Piestingtal erhebt sich eine mittelalterliche Burg. Darunter liegt der Ort, den Dramatiker Ferdinand Raimund zu seiner Wahlheimat machte – geprägt von Berglandschaft, Wallfahrt und Theater.",
    "support": "Entdecken Sie Gutensteins Ortskern, historische Orte und die alpine Umgebung auf der Europe-Explorer-Karte.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Zwischen mittelalterlicher Burg und Theatertradition",
    "factLabel": "Besucherhinweis",
    "fact": "Die Gemeinde meldete am 23. Juni 2026, dass die Burgruine wegen Restaurierungsarbeiten gesperrt ist. Bitte prüfen Sie den aktuellen Stand vor dem Besuch.",
    "imageAlt": "Die Burgruine Gutenstein auf einem Felsrücken über dem Piestingtal.",
    "story": "Gutenstein liegt im oberen Piestingtal, umgeben von den bewaldeten Hängen der Gutensteiner Alpen. Auf einem Felsrücken steht die Burg, die Herzog Leopold VI. von Babenberg zwischen 1195 und 1220 errichten ließ; 1220 wurde sie erstmals erwähnt. Im 14. Jahrhundert lebte hier Friedrich der Schöne, der 1330 auf der Burg starb. Der Markt am Fuß des Burgbergs erhielt 1321 seine Rechte. Später machte der Dramatiker Ferdinand Raimund Gutenstein zu seiner Wahlheimat. Ein Museum und die sommerlichen Raimundspiele halten seine Erinnerung lebendig. Zum Tal gehört auch der barocke Wallfahrtsort auf dem Mariahilfberg, gestiftet von der Familie Hoyos. Die Bahn kam im 19. Jahrhundert und brachte Sommergäste. Hier treffen Geschichte, Theater und Landschaft zusammen."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Lower Austria",
    "title": "Gutenstein – a castle above the Piesting Valley and Raimund’s home | Europe Explorer",
    "description": "Explore Gutenstein in Lower Austria: its medieval castle, the Mariahilfberg pilgrimage site and the town associated with playwright Ferdinand Raimund.",
    "kicker": "A castle town shaped by mountain scenery and theatre",
    "lead": "A medieval castle rises above the Piesting Valley, overlooking the town that playwright Ferdinand Raimund made his home. Gutenstein brings together alpine scenery, pilgrimage heritage and a living theatrical legacy.",
    "support": "Explore Gutenstein’s centre, historic places and surrounding alpine landscape on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "Between a medieval stronghold and the stage",
    "factLabel": "Visitor notice",
    "fact": "The municipality reported on 23 June 2026 that the castle ruins were closed for restoration. Check the latest notice before visiting.",
    "imageAlt": "The ruins of Gutenstein Castle on a rocky ridge above the Piesting Valley.",
    "story": "Gutenstein lies in the upper Piesting Valley, among the wooded slopes of the Gutenstein Alps. A castle crowns the ridge above the village. Duke Leopold VI of the Babenberg dynasty had it built between 1195 and 1220; it is first recorded in 1220. In the fourteenth century, Frederick the Fair stayed here and died at the castle in 1330. The settlement below received market rights in 1321. Later, playwright Ferdinand Raimund chose Gutenstein as his home. A museum and the summer Raimund Festival keep his legacy alive. The Baroque pilgrimage complex on Mariahilfberg, founded by the Hoyos family, is another defining place. The railway reached Gutenstein in the nineteenth century, bringing visitors for summer retreats. The town unites medieval history, literary memory and mountain scenery."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Baja Austria",
    "title": "Gutenstein – castillo sobre el valle del Piesting y hogar de Raimund | Europe Explorer",
    "description": "Descubre Gutenstein, en Baja Austria: su castillo medieval, el santuario de Mariahilfberg y la localidad vinculada a Ferdinand Raimund.",
    "kicker": "Una villa de montaña entre historia y teatro",
    "lead": "Un castillo medieval domina el valle del Piesting y la localidad que el dramaturgo Ferdinand Raimund convirtió en su hogar. Gutenstein reúne paisaje alpino, tradición de peregrinación y memoria teatral.",
    "support": "Explora en el mapa de Europe Explorer el centro de Gutenstein, sus lugares históricos y el paisaje alpino cercano.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Entre una fortaleza medieval y la tradición escénica",
    "factLabel": "Aviso para visitantes",
    "fact": "El municipio indicó el 23 de junio de 2026 que las ruinas estaban cerradas por restauración. Consulta el aviso más reciente antes de ir.",
    "imageAlt": "Ruinas del castillo de Gutenstein sobre un espolón rocoso del valle del Piesting.",
    "story": "Gutenstein se encuentra en el alto valle del Piesting, entre las laderas boscosas de los Alpes de Gutenstein. Sobre un espolón rocoso domina el pueblo un castillo que el duque Leopoldo VI de la casa de Babenberg mandó construir entre 1195 y 1220; aparece en documentos desde 1220. En el siglo XIV vivió aquí Federico el Hermoso, que murió en la fortaleza en 1330. El núcleo obtuvo derechos de mercado en 1321. Siglos después, el dramaturgo Ferdinand Raimund eligió Gutenstein como residencia. Un museo y los Raimundspiele estivales mantienen vivo su legado. También destaca el conjunto barroco de peregrinación del Mariahilfberg, impulsado por la familia Hoyos. El tren llegó en el siglo XIX. Gutenstein reúne historia medieval, memoria literaria, tradición religiosa y paisaje alpino."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Basse-Autriche",
    "title": "Gutenstein – château au-dessus de la vallée de la Piesting et pays de Raimund | Europe Explorer",
    "description": "Découvrez Gutenstein en Basse-Autriche : son château médiéval, le sanctuaire du Mariahilfberg et les lieux liés au dramaturge Ferdinand Raimund.",
    "kicker": "Un bourg alpin entre château et mémoire du théâtre",
    "lead": "Un château médiéval domine la vallée de la Piesting et le village où le dramaturge Ferdinand Raimund avait élu domicile. Gutenstein associe paysage alpin, pèlerinage et tradition théâtrale.",
    "support": "Explorez sur la carte Europe Explorer le centre de Gutenstein, ses lieux historiques et les paysages alpins voisins.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Entre forteresse médiévale et tradition théâtrale",
    "factLabel": "Information aux visiteurs",
    "fact": "La commune indiquait le 23 juin 2026 que les ruines étaient fermées pour restauration. Vérifiez l’avis le plus récent avant votre visite.",
    "imageAlt": "Les ruines du château de Gutenstein sur un éperon rocheux au-dessus de la vallée de la Piesting.",
    "story": "Gutenstein se trouve dans la haute vallée de la Piesting, au milieu des versants boisés des Alpes de Gutenstein. Un château domine le village depuis un éperon rocheux. Le duc Léopold VI des Babenberg le fit construire entre 1195 et 1220 ; il est mentionné dès 1220. Au XIVe siècle, Frédéric le Bel y séjourna et y mourut en 1330. Le bourg obtint ses droits de marché en 1321. Plus tard, le dramaturge Ferdinand Raimund choisit Gutenstein comme résidence. Un musée et les Raimundspiele estivaux perpétuent sa mémoire. Le sanctuaire baroque du Mariahilfberg fut fondé avec le soutien de la famille Hoyos. Le chemin de fer arriva au XIXe siècle et attira des visiteurs dans la vallée. Gutenstein associe histoire médiévale, mémoire littéraire, tradition religieuse et paysage alpin."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Bassa Austria",
    "title": "Gutenstein – il castello sulla valle del Piesting e la casa di Raimund | Europe Explorer",
    "description": "Scopri Gutenstein in Bassa Austria: il castello medievale, il santuario del Mariahilfberg e i luoghi legati al drammaturgo Ferdinand Raimund.",
    "kicker": "Un borgo alpino tra castello e teatro",
    "lead": "Un castello medievale domina la valle del Piesting e il paese che il drammaturgo Ferdinand Raimund scelse come dimora. Gutenstein unisce paesaggio alpino, pellegrinaggio e memoria teatrale.",
    "support": "Esplora sulla mappa Europe Explorer il centro di Gutenstein, i luoghi storici e il paesaggio alpino circostante.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Tra fortezza medievale e tradizione teatrale",
    "factLabel": "Avviso ai visitatori",
    "fact": "Il comune segnalava il 23 giugno 2026 che le rovine erano chiuse per restauri. Controlla l’avviso più recente prima della visita.",
    "imageAlt": "Le rovine del castello di Gutenstein su uno sperone roccioso sopra la valle del Piesting.",
    "story": "Gutenstein sorge nell’alta valle del Piesting, tra i pendii boscosi delle Alpi di Gutenstein. Sopra il paese, un castello domina uno sperone roccioso: il duca Leopoldo VI di Babenberg lo fece costruire tra il 1195 e il 1220; la prima attestazione risale al 1220. Nel XIV secolo vi soggiornò Federico il Bello, morto nella fortezza nel 1330. L’abitato ottenne i diritti di mercato nel 1321. Secoli dopo, il drammaturgo Ferdinand Raimund scelse Gutenstein come dimora. Un museo e i Raimundspiele estivi ne mantengono viva la memoria. Sul Mariahilfberg sorge un complesso barocco di pellegrinaggio fondato dalla famiglia Hoyos. La ferrovia raggiunse la valle nel XIX secolo, portando visitatori. Gutenstein unisce storia medievale, memoria letteraria, tradizione religiosa e paesaggi alpini."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Neder-Oostenrijk",
    "title": "Gutenstein – burcht boven het Piestingdal en thuisbasis van Raimund | Europe Explorer",
    "description": "Ontdek Gutenstein in Neder-Oostenrijk: de middeleeuwse burcht, het bedevaartsoord Mariahilfberg en de plaats van toneelschrijver Ferdinand Raimund.",
    "kicker": "Een bergdorp met een burcht en een rijk theaterverleden",
    "lead": "Een middeleeuwse burcht kijkt uit over het Piestingdal en het dorp dat toneelschrijver Ferdinand Raimund zijn thuis noemde. Gutenstein verbindt berglandschap, bedevaart en theatererfgoed.",
    "support": "Ontdek op de kaart van Europe Explorer het centrum van Gutenstein, historische plekken en het omliggende berglandschap.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Tussen middeleeuwse burcht en theatertraditie",
    "factLabel": "Bezoekersinformatie",
    "fact": "De gemeente meldde op 23 juni 2026 dat de kasteelruïne wegens restauratie gesloten was. Controleer de meest recente melding voor je bezoek.",
    "imageAlt": "De kasteelruïne van Gutenstein op een rotsrichel boven het Piestingdal.",
    "story": "Gutenstein ligt in het bovenste Piestingdal, tussen de beboste hellingen van de Gutensteiner Alpen. Boven het dorp staat op een rotsrichel een burcht die hertog Leopold VI van Babenberg tussen 1195 en 1220 liet bouwen; de eerste vermelding dateert uit 1220. In de veertiende eeuw verbleef Frederik de Schone hier; hij stierf in 1330 in de burcht. De nederzetting kreeg in 1321 marktrechten. Later koos toneelschrijver Ferdinand Raimund Gutenstein als woonplaats. Een museum en de zomerse Raimundspiele houden zijn nalatenschap levend. Ook het barokke bedevaartsoord op de Mariahilfberg, gesticht door de familie Hoyos, bepaalt het karakter van de omgeving. De spoorlijn kwam in de negentiende eeuw en bracht zomergasten. Hier komen geschiedenis, literair erfgoed en berglandschap samen."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Gutenstein</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Gutenstein', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Gutenstein', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Gutenstein</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="853" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
