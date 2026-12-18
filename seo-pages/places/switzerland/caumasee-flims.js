import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/switzerland/caumasee-flims'
const DESTINATION_ID = 'ch-caumasee-flims'
const CENTER = { lat: '46.820521', lon: '9.295508', zoom: '14' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/switzerland'
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Caumasee_from_above.jpg/1280px-Caumasee_from_above.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Caumasee_from_above.jpg',
  author: 'Sabrina Schreiber',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 1280,
  height: 959
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char])
}
const LANGS = {
  cs: {
    locale:'cs_CH', country:'Švýcarsko', name:'Caumasee a Flims',
    title:'Caumasee a Flims – tyrkysové jezero v srdci alpského lesa | Europe Explorer',
    description:'Objevte Caumasee u Flimsu: tyrkysové krasové jezero s lesním ostrovem, stezkami, koupáním a výhledy do Rýnské soutěsky v Graubündenu.',
    kicker:'Tyrkysová hladina ukrytá v hlubokém alpském lese',
    lead:'Caumasee je smaragdově tyrkysové jezero sevřené lesem nedaleko Flimsu. Spojuje klid horské přírody, koupání a pěší výlety k dramatickým vyhlídkám nad Rýnskou soutěskou.',
    support:'Mapa Europe Exploreru vám pomůže objevit jezero, Flims, lesní stezky i vyhlídky v okolní alpské krajině.',
    cta:'Prozkoumat Caumasee a Flims na mapě', storyTitle:'Jezero, které si voda vytesala pod lesem',
    factLabel:'Věděli jste?', fact:'Caumasee leží přibližně 997 metrů nad mořem a jeho hladinu napájí podzemní krasový systém.',
    imageAlt:'Tyrkysové jezero Caumasee s lesním okolím u Flimsu', back:'Zpět na průvodce Švýcarskem', photoLabel:'Foto',
    story:'Caumasee leží v jižní části obce Flims, v zeleném záhybu rozsáhlého Flimského lesa. Jeho název „Lag la Cauma“ v rétorománštině znamená jezero poledního odpočinku a atmosféru místa vystihuje přesně: voda září tyrkysově, břehy obklopují stromy a uprostřed hladiny leží zalesněný ostrůvek. Jezero se nachází asi 997 metrů nad mořem, ale jeho voda nepřitéká běžným potokem. Napájí ho složitý podzemní krasový systém a nemá povrchový odtok; hladina proto během roku výrazně kolísá. Svěží barvu způsobuje rozptyl světla na drobných minerálních částicích. Caumasee je oblíbené místo ke koupání, odpočinku i vodním aktivitám, zatímco lesní cesty propojují Flims Waldhaus s dalšími výletními cíli. Nedaleká plošina Il Spir otevírá pohled do hluboké Rýnské soutěsky, takže návštěva jezera může být začátkem mnohem širšího putování krajinou Graubündenu.'
  },
  de: {
    locale:'de_CH', country:'Schweiz', name:'Caumasee und Flims',
    title:'Caumasee und Flims – türkisblauer Bergsee im Wald | Europe Explorer',
    description:'Entdecke den Caumasee bei Flims: einen türkisblauen Karstsee mit bewaldeter Insel, Wanderwegen, Bademöglichkeiten und Aussicht auf die Rheinschlucht in Graubünden.',
    kicker:'Türkisblaues Wasser tief im alpinen Wald',
    lead:'Der Caumasee ist ein smaragdgrüner See im Wald nahe Flims. Er verbindet alpine Ruhe, Badevergnügen und Wanderwege zu spektakulären Aussichtspunkten über der Rheinschlucht.',
    support:'Die Europe-Explorer-Karte zeigt den See, Flims, Waldwege und Aussichtspunkte in der umliegenden Alpenlandschaft.',
    cta:'Caumasee und Flims auf der Karte entdecken', storyTitle:'Ein See, den das Wasser unter dem Wald geformt hat',
    factLabel:'Schon gewusst?', fact:'Der Caumasee liegt auf etwa 997 Metern Höhe und wird von einem unterirdischen Karstsystem gespeist.',
    imageAlt:'Türkisblauer Caumasee mit bewaldetem Ufer bei Flims', back:'Zurück zum Schweiz-Reiseführer', photoLabel:'Foto',
    story:'Der Caumasee liegt im südlichen Teil der Gemeinde Flims, eingebettet in den weitläufigen grünen Flimserwald. Sein rätoromanischer Name „Lag la Cauma“ bedeutet See der Mittagsruhe und beschreibt die Atmosphäre treffend: Das Wasser leuchtet türkis, Bäume säumen die Ufer und in der Mitte liegt eine bewaldete Insel. Der See befindet sich auf rund 997 Metern Höhe, wird jedoch nicht von einem gewöhnlichen Bach gespeist. Ein verzweigtes unterirdisches Karstsystem versorgt ihn; einen oberirdischen Abfluss gibt es nicht, weshalb der Wasserstand im Jahresverlauf deutlich schwankt. Die besondere Farbe entsteht durch die Streuung des Lichts an winzigen mineralischen Schwebstoffen. Der Caumasee ist ein beliebter Ort zum Baden, Entspannen und für Wassersport. Waldwege verbinden ihn mit Flims Waldhaus und weiteren Ausflugszielen. Die nahe Aussichtsplattform Il Spir eröffnet einen Blick in die tiefe Rheinschlucht. So kann der Besuch am See zum Auftakt einer größeren Entdeckungstour durch die Landschaft Graubündens werden.'
  },
  en: {
    locale:'en_CH', country:'Switzerland', name:'Caumasee and Flims',
    title:'Caumasee and Flims – turquoise lake in an Alpine forest | Europe Explorer',
    description:'Explore Caumasee near Flims, a turquoise karst lake with a wooded island, forest trails, swimming and views towards the Rhine Gorge in Graubünden.',
    kicker:'Turquoise water hidden in a deep Alpine forest',
    lead:'Caumasee is an emerald-turquoise lake tucked into the forest near Flims. It combines mountain tranquillity, swimming and woodland walks towards dramatic viewpoints above the Rhine Gorge.',
    support:'The Europe Explorer map helps you explore the lake, Flims, forest trails and viewpoints across the surrounding Alpine landscape.',
    cta:'Explore Caumasee and Flims on the map', storyTitle:'A lake shaped by water beneath the forest',
    factLabel:'Did you know?', fact:'Caumasee sits at about 997 metres above sea level and is fed by an underground karst system.',
    imageAlt:'Turquoise Caumasee surrounded by forest near Flims', back:'Back to the Switzerland guide', photoLabel:'Photo',
    story:'Caumasee lies in the southern part of the municipality of Flims, nestled within the broad green woodland of the Flimserwald. Its Romansh name, “Lag la Cauma”, means lake of midday rest and captures the mood: turquoise water, tree-lined shores and a small wooded island in the middle. The lake sits at around 997 metres above sea level, yet no ordinary stream flows into it. A complex underground karst system supplies its water, and it has no surface outlet, so the level can vary considerably through the year. Its vivid colour comes from light scattering on tiny mineral particles suspended in the water. Caumasee is a favourite for swimming, relaxing and water activities, while forest paths connect it with Flims Waldhaus and other walking destinations. Nearby, the Il Spir viewing platform looks into the dramatic depths of the Rhine Gorge. A visit to the lake can therefore become the starting point for a wider journey through the landscapes of Graubünden.'
  },
  es: {
    locale:'es_CH', country:'Suiza', name:'Caumasee y Flims',
    title:'Caumasee y Flims – lago turquesa en un bosque alpino | Europe Explorer',
    description:'Descubre Caumasee, cerca de Flims: un lago kárstico turquesa con isla boscosa, senderos, baño y vistas a la Garganta del Rin en los Grisones.',
    kicker:'Agua turquesa escondida en un profundo bosque alpino',
    lead:'Caumasee es un lago de color esmeralda rodeado de bosque cerca de Flims. Combina la calma alpina, el baño y paseos hasta miradores espectaculares sobre la Garganta del Rin.',
    support:'El mapa de Europe Explorer permite descubrir el lago, Flims, senderos forestales y miradores del paisaje alpino.',
    cta:'Explorar Caumasee y Flims en el mapa', storyTitle:'Un lago modelado por el agua bajo el bosque',
    factLabel:'¿Sabías que…?', fact:'Caumasee se encuentra a unos 997 metros de altitud y recibe agua de un sistema kárstico subterráneo.',
    imageAlt:'Lago turquesa Caumasee rodeado de bosque cerca de Flims', back:'Volver a la guía de Suiza', photoLabel:'Foto',
    story:'Caumasee se encuentra en la parte sur del municipio de Flims, rodeado por el extenso bosque verde de Flimserwald. Su nombre romanche, «Lag la Cauma», significa lago del descanso del mediodía y describe bien el ambiente: agua turquesa, orillas arboladas y una pequeña isla cubierta de bosque en el centro. El lago está a unos 997 metros de altitud, pero no recibe agua de un arroyo convencional. Lo alimenta un complejo sistema kárstico subterráneo y no tiene salida superficial, por lo que su nivel cambia considerablemente a lo largo del año. Su color intenso se debe a la dispersión de la luz en diminutas partículas minerales suspendidas. Caumasee es un lugar popular para nadar, descansar y practicar actividades acuáticas; los senderos del bosque lo conectan con Flims Waldhaus y otros destinos para caminar. Cerca, el mirador Il Spir ofrece una vista profunda de la Garganta del Rin. Así, la visita al lago puede convertirse en el comienzo de una exploración más amplia de los paisajes de los Grisones.'
  },
  fr: {
    locale:'fr_CH', country:'Suisse', name:'Caumasee et Flims',
    title:'Caumasee et Flims – lac turquoise au cœur d’une forêt alpine | Europe Explorer',
    description:'Découvrez le Caumasee près de Flims : un lac karstique turquoise, son îlot boisé, ses sentiers, la baignade et les vues sur les gorges du Rhin dans les Grisons.',
    kicker:'Une eau turquoise cachée dans la forêt alpine',
    lead:'Le Caumasee est un lac émeraude niché dans la forêt près de Flims. Il associe calme alpin, baignade et promenades vers des belvédères spectaculaires sur les gorges du Rhin.',
    support:'La carte Europe Explorer vous aide à découvrir le lac, Flims, les sentiers forestiers et les points de vue du paysage alpin.',
    cta:'Explorer Caumasee et Flims sur la carte', storyTitle:'Un lac façonné par l’eau sous la forêt',
    factLabel:'Le saviez-vous ?', fact:'Le Caumasee se situe à environ 997 mètres d’altitude et est alimenté par un système karstique souterrain.',
    imageAlt:'Lac turquoise de Caumasee entouré de forêt près de Flims', back:'Retour au guide de la Suisse', photoLabel:'Photo',
    story:'Le Caumasee se trouve dans la partie sud de la commune de Flims, au cœur du vaste Flimserwald verdoyant. Son nom romanche, « Lag la Cauma », signifie lac de la sieste de midi et décrit bien son atmosphère : une eau turquoise, des rives bordées d’arbres et un petit îlot boisé au milieu du lac. Situé à environ 997 mètres d’altitude, il n’est pourtant alimenté par aucun ruisseau ordinaire. Un réseau karstique souterrain complexe lui apporte son eau et il ne possède pas d’écoulement de surface, ce qui explique les fortes variations de niveau au fil des saisons. Sa couleur éclatante vient de la diffusion de la lumière par de minuscules particules minérales en suspension. Le Caumasee est apprécié pour la baignade, la détente et les activités nautiques. Les chemins forestiers le relient à Flims Waldhaus et à d’autres itinéraires de randonnée. Tout près, le belvédère Il Spir plonge le regard dans les profondeurs spectaculaires des gorges du Rhin. Le lac devient ainsi le point de départ d’une découverte plus vaste des paysages des Grisons.'
  },
  it: {
    locale:'it_CH', country:'Svizzera', name:'Caumasee e Flims',
    title:'Caumasee e Flims – lago turchese nel cuore di una foresta alpina | Europe Explorer',
    description:'Scopri Caumasee vicino a Flims: un lago carsico turchese con isola boscosa, sentieri, balneazione e panorami sulla gola del Reno nei Grigioni.',
    kicker:'Acqua turchese nascosta in una profonda foresta alpina',
    lead:'Caumasee è un lago verde smeraldo immerso nel bosco vicino a Flims. Unisce quiete alpina, nuoto e passeggiate verso spettacolari punti panoramici sulla gola del Reno.',
    support:'La mappa Europe Explorer permette di esplorare il lago, Flims, i sentieri nel bosco e i belvedere del paesaggio alpino.',
    cta:'Esplora Caumasee e Flims sulla mappa', storyTitle:'Un lago modellato dall’acqua sotto la foresta',
    factLabel:'Lo sapevi?', fact:'Caumasee si trova a circa 997 metri di quota ed è alimentato da un sistema carsico sotterraneo.',
    imageAlt:'Lago turchese Caumasee circondato dal bosco vicino a Flims', back:'Torna alla guida della Svizzera', photoLabel:'Foto',
    story:'Caumasee si trova nella parte meridionale del comune di Flims, immerso nella vasta foresta verde del Flimserwald. Il nome romancio «Lag la Cauma» significa lago del riposo di mezzogiorno e descrive bene l’atmosfera: acqua turchese, rive alberate e un piccolo isolotto boscoso al centro. Il lago si trova a circa 997 metri di quota, ma non è alimentato da un normale torrente. Un complesso sistema carsico sotterraneo fornisce l’acqua e non esiste uno sbocco superficiale, perciò il livello varia notevolmente durante l’anno. Il colore intenso nasce dalla diffusione della luce su minuscole particelle minerali sospese. Caumasee è una meta amata per nuotare, rilassarsi e praticare attività acquatiche; i sentieri forestali lo collegano a Flims Waldhaus e ad altri itinerari. Poco distante, la piattaforma panoramica Il Spir offre una vista spettacolare nelle profondità della gola del Reno. La visita al lago può così diventare l’inizio di un viaggio più ampio nei paesaggi dei Grigioni.'
  },
  nl: {
    locale:'nl_CH', country:'Zwitserland', name:'Caumasee en Flims',
    title:'Caumasee en Flims – turquoise meer in een Alpenbos | Europe Explorer',
    description:'Ontdek Caumasee bij Flims: een turquoise karstmeer met bebost eiland, wandelpaden, zwemmen en uitzicht op de Rijnkloof in Graubünden.',
    kicker:'Turquoise water verscholen in een diep Alpenbos',
    lead:'Caumasee is een smaragdgroen meer in het bos bij Flims. Het combineert alpiene rust, zwemmen en wandelingen naar spectaculaire uitzichtpunten boven de Rijnkloof.',
    support:'Met de Europe Explorer-kaart ontdek je het meer, Flims, bospaden en uitzichtpunten in het omringende Alpenlandschap.',
    cta:'Caumasee en Flims op de kaart ontdekken', storyTitle:'Een meer gevormd door water onder het bos',
    factLabel:'Wist je dat?', fact:'Caumasee ligt op ongeveer 997 meter hoogte en wordt gevoed door een ondergronds karstsysteem.',
    imageAlt:'Turquoise Caumasee omringd door bos bij Flims', back:'Terug naar de gids voor Zwitserland', photoLabel:'Foto',
    story:'Caumasee ligt in het zuidelijke deel van de gemeente Flims, verscholen in het uitgestrekte groene Flimserwald. De Reto-Romaanse naam „Lag la Cauma” betekent meer van de middagrust en past bij de sfeer: turquoise water, beboste oevers en een klein bebost eiland midden in het meer. Het meer ligt op ongeveer 997 meter hoogte, maar wordt niet gevoed door een gewone beek. Een complex ondergronds karstsysteem brengt het water aan en er is geen oppervlakteafvoer, waardoor het waterpeil gedurende het jaar flink kan schommelen. De opvallende kleur ontstaat door lichtverstrooiing op minuscule minerale deeltjes in het water. Caumasee is geliefd om te zwemmen, te ontspannen en watersporten te beoefenen. Boswegen verbinden het met Flims Waldhaus en andere wandelbestemmingen. Het nabijgelegen uitzichtplatform Il Spir kijkt uit in de indrukwekkende diepte van de Rijnkloof. Zo kan een bezoek aan het meer het begin zijn van een grotere ontdekkingstocht door de landschappen van Graubünden.'
  }
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view:'map', country:'CH', lat:CENTER.lat, lon:CENTER.lon, zoom:CENTER.zoom, lang }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status:404, headers:{'content-type':'text/plain; charset=utf-8'} })
  const t = LANGS[lang], canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(t.name) + '</span></nav>'
  const jsonLd = [{ '@context':'https://schema.org', '@type':'Place', name:t.name, alternateName:['Caumasee','Lag la Cauma','Flims','Lake Cauma'], description:t.description, url:canonical, geo:{ '@type':'GeoCoordinates', latitude:46.820521, longitude:9.295508 }, containedInPlace:{ '@type':'AdministrativeArea', name:'Graubünden, Switzerland' }, image:PHOTO.src }, { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:[{ '@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH },{ '@type':'ListItem',position:2,name:t.name,item:canonical }] }]
  const styles = `
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:48px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:54px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}`
  const html = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script><style>${styles}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><p class="kicker">${escapeHtml(t.kicker)}</p><h1>${escapeHtml(t.name)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">${escapeHtml(t.photoLabel)}: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>${await destinationDiscoveryHtml(lang, DESTINATION_ID)}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${escapeHtml(t.back)} ↗</a></footer></div></body></html>`
  return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
