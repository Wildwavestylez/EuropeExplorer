import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/mariazell'
const DESTINATION_ID = 'at-mariazell'
const CENTER = { lat: '47.772900', lon: '15.318400', zoom: '16' }
// The registry point identifies the town; this viewport keeps the basilica and adjacent historic centre in view.
const SUPPORTED = ["cs","de","en","es","fr","it","nl"]
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/steiermark'
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/1/17/Basilika_von_Mariazell.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Basilika_von_Mariazell.jpg",
  "author": "Bwag (original); Rabanus Flavus (retouching)",
  "license": "CC BY-SA 3.0 AT",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/at/deed.en",
  "width": 1515,
  "height": 1393
}
function escapeHtml(value = '') { return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]) }
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Štýrsko",
    "title": "Mariazell – poutní bazilika a srdce Mariazellerlandu | Europe Explorer",
    "description": "Poznejte Mariazell ve Štýrsku: baziliku Mariä Geburt, goticko-barokní architekturu a staletou tradici poutí v Alpách.",
    "kicker": "Poutní město pod štýrskými Alpami",
    "lead": "Mariazell proslavila bazilika Mariä Geburt, jejíž gotické jádro doplňují barokní věže. Po staletí sem míří poutníci z celé střední Evropy.",
    "support": "Prozkoumejte baziliku, historické centrum i horské okolí Mariazellu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Mariazell na mapě",
    "storyTitle": "Od mnišské cely k jednomu z nejvýznamnějších poutních míst Evropy",
    "factLabel": "Věděli jste?",
    "fact": "Rok 1157 je tradičním datem založení; první písemný doklad jména „Cella“ pochází z roku 1243.",
    "imageAlt": "Poutní bazilika Mariä Geburt v Mariazellu s gotickou střední věží a dvěma barokními věžemi.",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti bez ohledu na státní hranice.",
    "distance": "cca",
    "back": "Zpět do Štýrska",
    "tag": "MAPA OBJEVOVÁNÍ",
    "story": "Podle tradice začal příběh Mariazellu roku 1157, kdy benediktinský mnich Magnus přinesl do hor sošku Panny Marie a postavil jí malou „celu“ – odtud jméno místa. Toto datum patří k zakládací legendě; první písemná zmínka o „Cella“ pochází z roku 1243. Nad osadou vyrostla románská svatyně a kolem poloviny 14. století gotický kostel, později rozšířený v barokním stylu a doplněný dvěma výraznými věžemi. Bazilika uchovává uctívanou sošku Magna Mater Austriae a po staletí přitahuje poutníky ze střední Evropy. Původní soška je podle tradice dodnes uctívána v kapli milosti v bazilice a je symbolem místa. Mariazell získal tržní právo roku 1344. Dnešní město spojuje sakrální dědictví, horskou krajinu a živou tradici poutí."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Steiermark",
    "title": "Mariazell – Wallfahrtsbasilika und Herz des Mariazellerlands | Europe Explorer",
    "description": "Entdecken Sie Mariazell in der Steiermark: die Basilika Mariä Geburt, gotisch-barocke Architektur und eine jahrhundertealte Wallfahrtstradition.",
    "kicker": "Wallfahrtsstadt in den steirischen Alpen",
    "lead": "Mariazell ist vor allem für die Basilika Mariä Geburt bekannt: Ihr gotischer Kern wird von barocken Türmen flankiert. Seit Jahrhunderten zieht der Wallfahrtsort Pilger aus ganz Mitteleuropa an.",
    "support": "Entdecken Sie die Basilika, den historischen Ortskern und die Berglandschaft rund um Mariazell auf der Europe-Explorer-Karte.",
    "cta": "Mariazell auf der Karte entdecken",
    "storyTitle": "Von der Mönchszelle zu einem der bedeutendsten Wallfahrtsorte Europas",
    "factLabel": "Schon gewusst?",
    "fact": "1157 gilt als traditionelles Gründungsjahr; die erste urkundliche Erwähnung als „Cella“ stammt aus dem Jahr 1243.",
    "imageAlt": "Die Wallfahrtsbasilika Mariä Geburt in Mariazell mit gotischem Mittelturm und zwei barocken Türmen.",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen anderen Ziele nach Luftlinienentfernung, unabhängig von Staatsgrenzen.",
    "distance": "ca.",
    "back": "Zurück in die Steiermark",
    "tag": "ENTDECKUNGSKARTE",
    "story": "Der Überlieferung nach begann Mariazells Geschichte 1157: Der Benediktinermönch Magnus brachte eine Marienstatue in die Berglandschaft und errichtete für sie eine kleine „Zelle“, von der der Ort seinen Namen erhielt. Dieses Datum gehört zur Gründungslegende; die erste urkundliche Erwähnung als „Cella“ stammt aus dem Jahr 1243. Über der Siedlung entstand zunächst ein romanisches Heiligtum, um die Mitte des 14. Jahrhunderts eine gotische Kirche. Später kamen barocke Erweiterungen und zwei markante Türme hinzu. Die Basilika bewahrt das verehrte Gnadenbild der Magna Mater Austriae und zieht seit Jahrhunderten Pilger aus Mitteleuropa an. 1344 erhielt Mariazell das Marktrecht. Bis heute verbinden sich hier sakrale Geschichte, alpine Landschaft und eine lebendige Wallfahrtstradition."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Styria",
    "title": "Mariazell – pilgrimage basilica and the heart of Mariazellerland | Europe Explorer",
    "description": "Discover Mariazell in Styria: the Basilica of the Nativity of Mary, Gothic-Baroque architecture and centuries of Alpine pilgrimage.",
    "kicker": "A pilgrimage town in the Styrian Alps",
    "lead": "Mariazell is defined by the Basilica of the Nativity of Mary, where a Gothic core rises between two Baroque towers. Pilgrims have travelled here from across Central Europe for centuries.",
    "support": "Explore the basilica, historic centre and mountain setting of Mariazell with the Europe Explorer map.",
    "cta": "Explore Mariazell on the map",
    "storyTitle": "From a monk’s cell to one of Europe’s great pilgrimage destinations",
    "factLabel": "Did you know?",
    "fact": "1157 is the traditional foundation date; the first written reference to the place as “Cella” dates from 1243.",
    "imageAlt": "The Mariazell Basilica of the Nativity of Mary, with its Gothic central tower and two Baroque towers.",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of national borders.",
    "distance": "approx.",
    "back": "Back to Styria",
    "tag": "DISCOVERY MAP",
    "story": "Tradition dates Mariazell’s beginnings to 1157, when the Benedictine monk Magnus brought a statue of the Virgin Mary into this mountain region and built a small “cell” for it—the origin of the place’s name. That year belongs to the foundation legend; the first written reference to “Cella” dates from 1243. A Romanesque sanctuary first stood above the settlement, followed around the mid-14th century by a Gothic church. Baroque extensions and two distinctive towers were added later. The basilica preserves the revered statue known as the Magna Mater Austriae and has drawn pilgrims from across Central Europe for centuries. Mariazell received market rights in 1344. Today, sacred heritage, an Alpine setting and a living pilgrimage tradition shape the town’s identity."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Estiria",
    "title": "Mariazell – basílica de peregrinación y corazón de Mariazellerland | Europe Explorer",
    "description": "Descubre Mariazell, en Estiria: la basílica de la Natividad de María, su arquitectura gótico-barroca y siglos de peregrinación alpina.",
    "kicker": "Ciudad de peregrinación en los Alpes de Estiria",
    "lead": "Mariazell está marcada por la basílica de la Natividad de María, cuyo núcleo gótico se alza entre dos torres barrocas. Desde hace siglos recibe peregrinos de toda Europa central.",
    "support": "Explora la basílica, el centro histórico y el paisaje montañoso de Mariazell en el mapa de Europe Explorer.",
    "cta": "Explorar Mariazell en el mapa",
    "storyTitle": "De una celda monástica a uno de los grandes destinos de peregrinación de Europa",
    "factLabel": "¿Sabías que…?",
    "fact": "1157 es la fecha tradicional de fundación; la primera mención escrita como «Cella» data de 1243.",
    "imageAlt": "La basílica de la Natividad de María en Mariazell, con su torre central gótica y dos torres barrocas.",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los otros ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras nacionales.",
    "distance": "aprox.",
    "back": "Volver a Estiria",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "story": "Según la tradición, la historia de Mariazell comenzó en 1157, cuando el monje benedictino Magnus llevó una imagen de la Virgen María a esta región montañosa y construyó una pequeña «celda», origen del nombre del lugar. Esa fecha pertenece a la leyenda fundacional; la primera mención escrita de «Cella» data de 1243. Sobre el asentamiento se levantó primero un santuario románico y, hacia mediados del siglo XIV, una iglesia gótica. En siglos posteriores se añadieron ampliaciones barrocas y dos torres características. La basílica conserva la venerada imagen de la Magna Mater Austriae y atrae desde hace siglos a peregrinos de Europa central. Mariazell obtuvo derechos de mercado en 1344. Hoy, el patrimonio religioso, el paisaje alpino y la tradición de peregrinación definen la ciudad."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Styrie",
    "title": "Mariazell – basilique de pèlerinage au cœur du Mariazellerland | Europe Explorer",
    "description": "Découvrez Mariazell en Styrie : la basilique de la Nativité de Marie, son architecture gothique et baroque et une tradition de pèlerinage alpine séculaire.",
    "kicker": "Ville de pèlerinage dans les Alpes de Styrie",
    "lead": "Mariazell est dominée par la basilique de la Nativité de Marie, dont le cœur gothique s’élève entre deux tours baroques. Depuis des siècles, des pèlerins de toute l’Europe centrale s’y rendent.",
    "support": "Explorez la basilique, le centre historique et les montagnes autour de Mariazell sur la carte Europe Explorer.",
    "cta": "Explorer Mariazell sur la carte",
    "storyTitle": "D’une cellule de moine à l’un des grands lieux de pèlerinage d’Europe",
    "factLabel": "Le saviez-vous ?",
    "fact": "1157 est la date traditionnelle de fondation ; la première mention écrite de « Cella » date de 1243.",
    "imageAlt": "La basilique de la Nativité de Marie à Mariazell, avec sa tour centrale gothique et ses deux tours baroques.",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières nationales.",
    "distance": "env.",
    "back": "Retour en Styrie",
    "tag": "CARTE DE DÉCOUVERTE",
    "story": "Selon la tradition, l’histoire de Mariazell commence en 1157, lorsque le moine bénédictin Magnus apporta une statue de la Vierge Marie dans cette région montagneuse et lui construisit une petite « cellule », à l’origine du nom du lieu. Cette date relève de la légende fondatrice ; la première mention écrite de « Cella » date de 1243. Un sanctuaire roman s’éleva d’abord au-dessus du village, puis une église gothique vers le milieu du XIVe siècle. Des agrandissements baroques et deux tours caractéristiques furent ajoutés plus tard. La basilique conserve la statue vénérée de la Magna Mater Austriae et accueille depuis des siècles des pèlerins. Mariazell obtint le droit de tenir marché en 1344. Aujourd’hui, patrimoine religieux, paysages alpins et tradition du pèlerinage façonnent la ville."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Stiria",
    "title": "Mariazell – basilica di pellegrinaggio nel cuore del Mariazellerland | Europe Explorer",
    "description": "Scopri Mariazell in Stiria: la basilica della Natività di Maria, l’architettura gotico-barocca e secoli di pellegrinaggi alpini.",
    "kicker": "Città di pellegrinaggio nelle Alpi stiriane",
    "lead": "Mariazell è dominata dalla basilica della Natività di Maria, con il nucleo gotico affiancato da due torri barocche. Da secoli accoglie pellegrini provenienti da tutta l’Europa centrale.",
    "support": "Esplora la basilica, il centro storico e le montagne intorno a Mariazell sulla mappa di Europe Explorer.",
    "cta": "Esplora Mariazell sulla mappa",
    "storyTitle": "Da una cella monastica a una delle grandi mete di pellegrinaggio d’Europa",
    "factLabel": "Lo sapevi?",
    "fact": "Il 1157 è la data tradizionale della fondazione; la prima menzione scritta come «Cella» risale al 1243.",
    "imageAlt": "La basilica della Natività di Maria a Mariazell, con la torre centrale gotica e due torri barocche.",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, senza considerare i confini nazionali.",
    "distance": "ca.",
    "back": "Torna in Stiria",
    "tag": "MAPPA DI SCOPERTA",
    "story": "Secondo la tradizione, la storia di Mariazell iniziò nel 1157, quando il monaco benedettino Magnus portò una statua della Vergine Maria in questa regione montana e costruì per essa una piccola «cella», da cui deriva il nome del luogo. Questa data appartiene alla leggenda della fondazione; la prima menzione scritta di «Cella» risale al 1243. Sopra l’insediamento sorse dapprima un santuario romanico e, verso la metà del XIV secolo, una chiesa gotica. In seguito furono aggiunti ampliamenti barocchi e due torri caratteristiche. La basilica custodisce la venerata immagine della Magna Mater Austriae e richiama pellegrini da secoli. Mariazell ottenne i diritti di mercato nel 1344. Oggi la città unisce patrimonio religioso, paesaggio alpino e tradizione del pellegrinaggio."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Stiermarken",
    "title": "Mariazell – bedevaartbasiliek en hart van het Mariazellerland | Europe Explorer",
    "description": "Ontdek Mariazell in Stiermarken: de basiliek van Maria-Geboorte, gotische en barokke architectuur en eeuwenoude pelgrimstradities in de Alpen.",
    "kicker": "Bedevaartstad in de Alpen van Stiermarken",
    "lead": "Mariazell wordt gekenmerkt door de basiliek van Maria-Geboorte, met een gotische kern tussen twee barokke torens. Al eeuwen komen pelgrims uit heel Midden-Europa hierheen.",
    "support": "Verken de basiliek, de historische binnenstad en het berglandschap rond Mariazell op de kaart van Europe Explorer.",
    "cta": "Ontdek Mariazell op de kaart",
    "storyTitle": "Van een monnikscel tot een van Europa’s belangrijkste bedevaartsoorden",
    "factLabel": "Wist je dat?",
    "fact": "1157 geldt als het traditionele stichtingsjaar; de eerste schriftelijke vermelding als ‘Cella’ dateert uit 1243.",
    "imageAlt": "De basiliek van Maria-Geboorte in Mariazell, met de gotische middentoren en twee barokke torens.",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht andere dichtstbijzijnde bestemmingen in vogelvlucht, ongeacht landsgrenzen.",
    "distance": "ca.",
    "back": "Terug naar Stiermarken",
    "tag": "ONTDEKKINGSKAART",
    "story": "Volgens de overlevering begon de geschiedenis van Mariazell in 1157. De benedictijner monnik Magnus bracht toen een Mariabeeld naar dit berggebied en bouwde er een kleine ‘cel’ voor; daaraan dankt de plaats haar naam. Dit jaartal hoort bij de stichtingslegende; de eerste schriftelijke vermelding als ‘Cella’ dateert uit 1243. Boven de nederzetting verrees eerst een romaans heiligdom en rond het midden van de veertiende eeuw een gotische kerk. Later volgden barokke uitbreidingen en twee markante torens. De basiliek bewaart het vereerde beeld van de Magna Mater Austriae en trekt al eeuwen pelgrims uit Midden-Europa. Mariazell kreeg in 1344 marktrechten. Vandaag bepalen religieus erfgoed, het berglandschap en een levende bedevaartstraditie het karakter van de stad."
  }
}
function mapUrl(lang) { return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString() }
export async function onRequestGet({ params }) {
 const lang = String(params.lang || '').toLowerCase()
 if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
 const t = LANGS[lang], canonical = SITE + '/' + lang + SLUG
 const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
 const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
 const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Mariazell</span></nav>'
 const jsonLd = [
  { '@context': 'https://schema.org', '@type': 'City', name: 'Mariazell', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.77306, longitude: 15.31639 } },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
   { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
   { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
   { '@type': 'ListItem', position: 3, name: 'Mariazell', item: canonical }
  ] }
 ]
 const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
 const html = `<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Mariazell</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back === 'Zurück in die Steiermark' ? 'Zurück zu Europe Explorer' : t.back === 'Back to Styria' ? 'Back to Europe Explorer' : t.back === 'Volver a Estiria' ? 'Volver a Europe Explorer' : t.back === 'Retour en Styrie' ? 'Retour à Europe Explorer' : t.back === 'Torna in Stiria' ? 'Torna a Europe Explorer' : t.back === 'Terug naar Stiermarken' ? 'Terug naar Europe Explorer' : 'Zpět na Europe Explorer')} ↗</a></footer>
</div></body></html>`
 return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
