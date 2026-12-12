import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/moravske-budejovice'
const DESTINATION_ID = 'cz-moravske-budejovice'
const REGION_ID = 'cz-vysocina'
const CENTER = { lat: '49.0522', lon: '15.8090', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Moravsk%C3%A9_Bud%C4%9Bjovice%2C_z%C3%A1mek.jpg/1280px-Moravsk%C3%A9_Bud%C4%9Bjovice%2C_z%C3%A1mek.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Moravsk%C3%A9_Bud%C4%9Bjovice%2C_z%C3%A1mek.jpg',
  author: 'Jan Polák',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const LANGS = {"cs":{"locale":"cs_CZ","title":"Moravské Budějovice – zámek, dvojice náměstí a příběh starých řemesel | Europe Explorer","description":"Objevte Moravské Budějovice: historická náměstí, zámek s muzeem řemesel, kostel sv. Jiljí a románský karner sv. Michala.","kicker":"Město na staré obchodní stezce s nečekaným zámeckým příběhem","lead":"Dvojice historických náměstí, zámek vzniklý spojením měšťanských domů a románský karner dávají Moravským Budějovicím osobitou podobu na jihozápadě Vysočiny.","storyTitle":"Od středověkého tržiště k zámeckému městu","factLabel":"Věděli jste?","fact":"Zámek je s kostelem sv. Jiljí propojen krytou vyvýšenou chodbou, která vede nad prostorem mezi oběma budovami.","support":"Na mapě Europe Exploreru můžete prozkoumat historická náměstí, zámecký areál i další místa v okolí.","cta":"Prozkoumat město na mapě","back":"Zpět na Europe Explorer","imageAlt":"Zámek Moravské Budějovice s věží sousedního kostela sv. Jiljí.","hook":"Moravské Budějovice vyrostly nad brodem přes říčku Rokytku na Haberské stezce spojující Čechy s Moravou. První písemná zmínka pochází z roku 1231; přívlastek „moravské“ se v názvu objevuje od roku 1406. Středověké tržiště se rozvinulo do dvojice náměstí, která se setkávají v pravém úhlu a dodnes určují podobu historického jádra. Po požáru roku 1532 nechal hrabě Rudolf Jindřich ze Schaumburku v letech 1666–1672 vystavět zámek z několika měšťanských domů a někdejší radnice. Dnes v něm sídlí Muzeum řemesel s expozicemi připomínajícími tradiční živnosti jihozápadní Moravy. Se sousedním kostelem sv. Jiljí ho spojuje krytá vyvýšená chodba. Nedaleko stojí románský karner sv. Michala, nejstarší památka města. Historické centrum je městskou památkovou zónou od roku 1990."},"de":{"locale":"de_DE","title":"Mährisch-Budwitz – Schloss, historische Plätze und Handwerkstradition | Europe Explorer","description":"Entdecken Sie Moravské Budějovice mit zwei historischen Plätzen, Schloss und Handwerksmuseum, St.-Ägidius-Kirche und romanischem Beinhaus.","kicker":"Eine mährische Stadt an alter Handelsroute mit überraschender Schlossgeschichte","lead":"Zwei historische Plätze, ein aus Bürgerhäusern entstandenes Schloss und ein romanisches Beinhaus prägen das Stadtbild im Südwesten der Vysočina.","storyTitle":"Vom mittelalterlichen Markt zur Schlossstadt","factLabel":"Schon gewusst?","fact":"Das Schloss ist durch einen überdachten Gang im Obergeschoss mit der benachbarten St.-Ägidius-Kirche verbunden.","support":"Entdecken Sie auf der Europe-Explorer-Karte die historischen Plätze, das Schlossensemble und weitere Orte der Umgebung.","cta":"Stadt auf der Karte entdecken","back":"Zurück zu Europe Explorer","imageAlt":"Schloss Moravské Budějovice mit dem Turm der benachbarten St.-Ägidius-Kirche.","hook":"Moravské Budějovice entstand an einer Furt durch die Rokytka, an einer alten Handelsstraße zwischen Böhmen und Mähren. Erstmals erwähnt wurde der Ort 1231; „mährisch“ ist im Namen seit 1406 belegt. Der mittelalterliche Markt wuchs zu zwei rechtwinklig verbundenen Plätzen, die bis heute den Stadtkern prägen. Nach einem Brand ließ Graf Rudolf Heinrich von Schaumburg 1666–1672 aus Bürgerhäusern und dem alten Rathaus ein Schloss errichten. Heute beherbergt es ein Handwerksmuseum zu traditionellen Gewerben Südwestmährens. Ein überdachter Gang verbindet es mit der St.-Ägidius-Kirche. Nahebei steht das romanische Beinhaus St. Michael, das älteste Denkmal der Stadt. Seit 1990 ist die Altstadt ein Denkmalschutzgebiet."},"en":{"locale":"en_US","title":"Moravské Budějovice – a château, historic squares and craft heritage | Europe Explorer","description":"Discover Moravské Budějovice, with its twin historic squares, château and craft museum, Church of St Giles and Romanesque charnel house.","kicker":"A Moravian market town on an old trade route","lead":"Two historic squares, a château formed from burgher houses and a Romanesque charnel house give this town in the south-west of Vysočina its distinctive character.","storyTitle":"From medieval market to château town","factLabel":"Did you know?","fact":"The château is linked to the neighbouring Church of St Giles by an elevated covered passage.","support":"Explore the historic squares, château complex and other nearby places on the Europe Explorer map.","cta":"Explore the town on the map","back":"Back to Europe Explorer","imageAlt":"Château of Moravské Budějovice with the tower of the neighbouring Church of St Giles.","hook":"Moravské Budějovice grew above a ford across the Rokytka River, on an old trade route linking Bohemia and Moravia. The first written record dates from 1231; “Moravian” was added to the town’s name in 1406. Its medieval market developed into two squares meeting at a right angle, a layout that still shapes the historic centre. After a fire, Count Rudolf Henry of Schaumburg built a château between 1666 and 1672 from burgher houses and the former town hall. Today it houses a craft museum devoted to traditional trades of south-western Moravia. A covered passage connects it with the Church of St Giles. Nearby stands the Romanesque charnel house of St Michael, the town’s oldest monument. The historic centre has been a conservation zone since 1990."},"es":{"locale":"es_ES","title":"Moravské Budějovice – palacio, plazas históricas y tradición artesanal | Europe Explorer","description":"Descubre Moravské Budějovice, sus dos plazas históricas, el palacio con museo de oficios, la iglesia de San Gil y el osario románico.","kicker":"Una ciudad morava junto a una antigua ruta comercial","lead":"Dos plazas históricas, un palacio formado a partir de casas burguesas y un osario románico dan carácter propio a esta ciudad del suroeste de Vysočina.","storyTitle":"Del mercado medieval a la ciudad palaciega","factLabel":"¿Sabías que…?","fact":"El palacio está unido a la iglesia vecina de San Gil por un pasadizo cubierto y elevado.","support":"Explora en el mapa de Europe Explorer las plazas históricas, el conjunto del palacio y otros lugares cercanos.","cta":"Explorar la ciudad en el mapa","back":"Volver a Europe Explorer","imageAlt":"Palacio de Moravské Budějovice con la torre de la iglesia vecina de San Gil.","hook":"Moravské Budějovice creció sobre un vado del río Rokytka, junto a una antigua ruta comercial entre Bohemia y Moravia. La primera mención escrita data de 1231; el calificativo «moravo» se incorporó al nombre en 1406. El mercado medieval se convirtió en dos plazas que se encuentran en ángulo recto y aún estructuran el centro histórico. Tras un incendio, el conde Rudolf Jindřich de Schaumburg mandó construir un palacio entre 1666 y 1672, uniendo varias casas burguesas y el antiguo ayuntamiento. Hoy alberga un museo de oficios tradicionales del suroeste de Moravia. Un pasadizo cubierto y elevado lo conecta con la iglesia vecina de San Gil. Cerca se conserva el osario románico de San Miguel, el monumento más antiguo de la ciudad. El centro histórico es zona de conservación urbana desde 1990."},"fr":{"locale":"fr_FR","title":"Moravské Budějovice – château, places historiques et métiers traditionnels | Europe Explorer","description":"Découvrez Moravské Budějovice, ses deux places historiques, son château-musée, l’église Saint-Gilles et son ossuaire roman.","kicker":"Une ville morave sur une ancienne route commerciale","lead":"Deux places historiques, un château formé de maisons bourgeoises et un ossuaire roman donnent son caractère à cette ville du sud-ouest de la Vysočina.","storyTitle":"Du marché médiéval à la ville du château","factLabel":"Le saviez-vous ?","fact":"Le château est relié à l’église voisine Saint-Gilles par une galerie couverte surélevée.","support":"Explorez sur la carte Europe Explorer les places historiques, le domaine du château et les lieux des environs.","cta":"Explorer la ville sur la carte","back":"Retour à Europe Explorer","imageAlt":"Château de Moravské Budějovice avec la tour de l’église voisine Saint-Gilles.","hook":"Moravské Budějovice s’est développée près d’un gué sur la Rokytka, sur une ancienne route entre la Bohême et la Moravie. La première mention écrite date de 1231 ; le nom porte l’adjectif « morave » depuis 1406. Le marché médiéval s’est transformé en deux places à angle droit qui structurent encore le centre historique. Après un incendie, le comte Rudolf Jindřich de Schaumburg fit construire un château entre 1666 et 1672 en réunissant des maisons bourgeoises et l’ancien hôtel de ville. Il abrite aujourd’hui un musée des métiers traditionnels du sud-ouest de la Moravie. Une galerie couverte le relie à l’église voisine Saint-Gilles. À proximité se trouve l’ossuaire roman Saint-Michel, le plus ancien monument de la ville. Le centre historique est classé zone de conservation depuis 1990."},"it":{"locale":"it_IT","title":"Moravské Budějovice – castello, piazze storiche e antichi mestieri | Europe Explorer","description":"Scopri Moravské Budějovice: due piazze storiche, il castello con museo dei mestieri, la chiesa di Sant’Egidio e l’ossario romanico.","kicker":"Una città morava lungo un’antica via commerciale","lead":"Due piazze storiche, un castello nato dall’unione di case borghesi e un ossario romanico caratterizzano questa città nel sud-ovest della Vysočina.","storyTitle":"Dal mercato medievale alla città del castello","factLabel":"Lo sapevi?","fact":"Il castello è collegato alla vicina chiesa di Sant’Egidio da un passaggio coperto sopraelevato.","support":"Esplora sulla mappa Europe Explorer le piazze storiche, il complesso del castello e altri luoghi vicini.","cta":"Esplora la città sulla mappa","back":"Torna a Europe Explorer","imageAlt":"Castello di Moravské Budějovice con la torre della vicina chiesa di Sant’Egidio.","hook":"Moravské Budějovice sorse sopra un guado sul fiume Rokytka, lungo un’antica via commerciale tra Boemia e Moravia. La prima menzione scritta risale al 1231; l’aggettivo «morava» fu aggiunto al nome nel 1406. Il mercato medievale si sviluppò in due piazze che si incontrano ad angolo retto e definiscono ancora il centro storico. Dopo un incendio, il conte Rudolf Jindřich di Schaumburg fece costruire un castello tra il 1666 e il 1672, riunendo diverse case borghesi e l’antico municipio. Oggi ospita un museo dei mestieri tradizionali della Moravia sud-occidentale. Un passaggio coperto sopraelevato lo collega alla vicina chiesa di Sant’Egidio. Poco distante si trova l’ossario romanico di San Michele, il monumento più antico della città. Il centro storico è zona di tutela urbana dal 1990."},"nl":{"locale":"nl_NL","title":"Moravské Budějovice – kasteel, historische pleinen en ambachtelijk erfgoed | Europe Explorer","description":"Ontdek Moravské Budějovice met twee historische pleinen, een kasteel met ambachtenmuseum, de Sint-Gilliskerk en een romaans knekelhuis.","kicker":"Een Moravische marktstad aan een oude handelsroute","lead":"Twee historische pleinen, een kasteel dat uit burgerhuizen ontstond en een romaans knekelhuis geven deze stad in het zuidwesten van Vysočina haar karakter.","storyTitle":"Van middeleeuwse markt naar kasteelstad","factLabel":"Wist je dat?","fact":"Het kasteel is via een overdekte verhoogde gang verbonden met de naastgelegen Sint-Gilliskerk.","support":"Ontdek op de Europe Explorer-kaart de historische pleinen, het kasteelcomplex en andere plekken in de omgeving.","cta":"Ontdek de stad op de kaart","back":"Terug naar Europe Explorer","imageAlt":"Kasteel Moravské Budějovice met de toren van de naastgelegen Sint-Gilliskerk.","hook":"Moravské Budějovice ontstond bij een voorde in de Rokytka, aan een oude handelsroute tussen Bohemen en Moravië. De eerste schriftelijke vermelding dateert uit 1231; ‘Moravisch’ verscheen in 1406 in de plaatsnaam. De middeleeuwse markt groeide uit tot twee haaks verbonden pleinen die nog altijd de historische kern bepalen. Na een brand liet graaf Rudolf Jindřich van Schaumburg tussen 1666 en 1672 een kasteel bouwen uit burgerhuizen en het voormalige raadhuis. Tegenwoordig is er een ambachtenmuseum over traditionele beroepen in zuidwestelijk Moravië gevestigd. Een overdekte gang verbindt het kasteel met de Sint-Gilliskerk. Vlakbij staat het romaanse knekelhuis van Sint-Michaël, het oudste monument van de stad. De historische kern is sinds 1990 een beschermd stadsgezicht."}}


function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character])
}
function mapUrl(lang) {
  return '/?' + new URLSearchParams({
    view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon,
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
  const region = (regionRegistry.regions || []).find(item =>
    item.id === REGION_ID &&
    item.record_status === 'active' &&
    ['source_implemented', 'published'].includes(item.publication_status) &&
    item.route && item.source_file &&
    item.supported_languages?.includes(lang) &&
    item.destination_ids?.includes(DESTINATION_ID)
  )
  const regionName = region?.localized_names?.[lang] || 'Vysočina'
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">'
  ).join('\n')
  const languageLinks = SUPPORTED.map(code =>
    '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
    (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>'
  ).join('')
  const breadcrumbHtml = '<nav class="crumb" aria-label="Breadcrumb">' +
    '<a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    (region ? '<a href="/' + lang + escapeHtml(region.route) + '">' + escapeHtml(regionName) + '</a>' :
      '<span>' + escapeHtml(regionName) + '</span>') +
    '<span aria-hidden="true">›</span><span aria-current="page">Moravské Budějovice</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Moravské Budějovice',
      alternateName: ['Moravské Budějovice', 'Mährisch-Budwitz'],
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 49.05209, longitude: 15.80864 },
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Vysočina Region, Czechia' }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: regionName, item: SITE + '/' + lang + (region?.route || '/places/czechia/vysocina') },
        { '@type': 'ListItem', position: 3, name: 'Moravské Budějovice', item: canonical }
      ]
    }
  ]
  const html = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumbHtml}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Moravské Budějovice</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="853" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.hook)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${await destinationDiscoveryHtml(lang, DESTINATION_ID)}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
