import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/andorf'
const DESTINATION_ID = 'at-andorf'
const CENTER = { lat: '48.371525', lon: '13.577788', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION_PATH = '/places/austria/upper-austria'
const COUNTRY_PATH = '/places/austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Andorf_-_Pfarrkirche.JPG/1280px-Andorf_-_Pfarrkirche.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Andorf_-_Pfarrkirche.JPG",
  "author": "C.Stadler/Bwag",
  "license": "CC BY-SA 3.0 AT",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/at/",
  "width": 1280,
  "height": 905
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "region": "Horní Rakousko",
    "country": "Rakousko",
    "title": "Andorf – Innviertler Freilichtmuseum Brunnbauerhof a historie Innviertelu | Europe Explorer",
    "description": "Objevte Andorf v údolí Pramtalu: kostel sv. Štěpána, historické městečko a více než 200 let starý statek Brunnbauerhof.",
    "kicker": "Městečko v Pramtalu a živé svědectví venkovské tradice",
    "lead": "Andorf spojuje historii tržního městečka s krajinou Innviertelu. V Brunnbauerhofu poznáte, jak se po generace žilo a pracovalo na typickém statku regionu.",
    "support": "Na mapě Europe Exploreru prozkoumejte centrum Andorfu i okolní krajinu Pramtalu.",
    "cta": "Prozkoumat Andorf na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Brunnbauerhof se roku 1994 stal prvním skanzenem Innviertelu; jeho nejstarší část je starší než 200 let.",
    "imageAlt": "Farní kostel svatého Štěpána v Andorfu s gotickým chórem a barokní lodí",
    "back": "Zpět na Horní Rakousko",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Od středověkého Ammandorfu k živému muzeu venkova",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "story": "Andorf leží v údolí řeky Pram v srdci Innviertelu. V písemných pramenech se objevuje už roku 1126 jako Ammandorf; městečkem se stalo v roce 1951. Střed obce připomíná kostel sv. Štěpána: gotický chór a spodní část věže doplňuje barokní loď, kterou v letech 1760–1762 vystavěl šerdinský stavitel Georg Türk. Výraznou cestu do minulosti nabízí Innviertler Freilichtmuseum Brunnbauerhof v části Großpichl. Typický čtyřstranný statek s nejstarší částí starší než dvě století se dochoval téměř v původní podobě a roku 1994 se proměnil v první skanzen Innviertelu. Návštěvník tu poznává dřívější zemědělskou práci, zvyky a venkovskou kulturu regionu. Andorf tak spojuje živé tržní městečko s krajinou Pramtalu a pamětí tradičního zemědělství.",
    "typeLabels": {
      "city": "Město",
      "landmark": "Památka",
      "region": "Region",
      "natural_place": "Přírodní místo",
      "historic_area": "Historické místo",
      "museum": "Muzeum",
      "other": "Místo k objevování"
    }
  },
  "de": {
    "locale": "de_AT",
    "region": "Oberösterreich",
    "country": "Österreich",
    "title": "Andorf – Innviertler Freilichtmuseum Brunnbauerhof | Europe Explorer",
    "description": "Entdecken Sie Andorf im Pramtal: den historischen Marktort, die Pfarrkirche St. Stephan und den über 200 Jahre alten Brunnbauerhof.",
    "kicker": "Ein Marktort im Pramtal mit lebendigem ländlichem Erbe",
    "lead": "Andorf verbindet die Geschichte eines oberösterreichischen Marktortes mit der Landschaft des Innviertels. Im Brunnbauerhof wird das frühere bäuerliche Leben anschaulich.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte das Zentrum von Andorf und die Landschaft des Pramtals.",
    "cta": "Andorf auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Der Brunnbauerhof wurde 1994 zum ersten Freilichtmuseum des Innviertels; sein ältester Gebäudeteil ist über 200 Jahre alt.",
    "imageAlt": "Pfarrkirche zum heiligen Stephan in Andorf mit gotischem Chor und barockem Langhaus",
    "back": "Zurück nach Oberösterreich",
    "distance": "ca.",
    "tag": "ENTDECKERKARTE",
    "storyTitle": "Vom mittelalterlichen Ammandorf zum Freilichtmuseum",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Reiseziele nach Luftlinie, unabhängig von Regions- und Staatsgrenzen.",
    "story": "Andorf liegt im Pramtal im Herzen des Innviertels. 1126 erscheint der Ort als Ammandorf; zum Markt wurde er 1951 erhoben. Im Zentrum steht die Pfarrkirche zum heiligen Stephan. Ihr Chor und der untere Turmteil sind gotisch, das barocke Langhaus errichtete Georg Türk aus Schärding 1760 bis 1762. In Großpichl bewahrt der Brunnbauerhof ländliches Erbe. Der typische Vierseithof ist in den ältesten Teilen über 200 Jahre alt und nahezu unverändert erhalten. 1994 wurde er zum ersten Freilichtmuseum des Innviertels. Die Anlage vermittelt frühere bäuerliche Arbeit, Alltagskultur und regionale Bräuche. So verbindet Andorf ein lebendiges Marktzentrum mit dem Landschaftsraum des Pramtals und der Geschichte des Innviertels.",
    "typeLabels": {
      "city": "Ort",
      "landmark": "Sehenswürdigkeit",
      "region": "Region",
      "natural_place": "Naturraum",
      "historic_area": "Historischer Ort",
      "museum": "Museum",
      "other": "Entdeckungsort"
    }
  },
  "en": {
    "locale": "en_AT",
    "region": "Upper Austria",
    "country": "Austria",
    "title": "Andorf – Brunnbauerhof Open-Air Museum in the Innviertel | Europe Explorer",
    "description": "Explore Andorf in the Pram valley, its historic market centre, St Stephen’s Church and the 200-year-old Brunnbauerhof open-air museum.",
    "kicker": "A market town in the Pram valley with a living rural heritage",
    "lead": "Andorf brings together the history of an Upper Austrian market town and the landscapes of the Innviertel. At Brunnbauerhof, traditional rural life comes into focus.",
    "support": "Explore Andorf’s centre and the surrounding Pram valley on the Europe Explorer map.",
    "cta": "Explore Andorf on the map",
    "factLabel": "Did you know?",
    "fact": "In 1994, Brunnbauerhof became the first open-air museum in the Innviertel; its oldest building section is over 200 years old.",
    "imageAlt": "Parish church of St Stephen in Andorf, with its Gothic choir and Baroque nave",
    "back": "Back to Upper Austria",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "storyTitle": "From medieval Ammandorf to a museum of rural life",
    "relatedHeading": "Keep discovering Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "story": "Andorf lies in the Pram valley, in the heart of the Innviertel. It appears in written records in 1126 as Ammandorf and became a market town in 1951. The parish church of St Stephen anchors the centre. Its choir and lower tower are Gothic; the Baroque nave was built by Georg Türk of Schärding in 1760–1762. In Großpichl, the Brunnbauerhof preserves the region’s rural heritage. This traditional four-sided farmstead is more than 200 years old in its earliest section and has survived almost unchanged. In 1994 it became the first open-air museum in the Innviertel. Its buildings and exhibits introduce visitors to former farming practices, everyday life and local customs. Andorf brings together a lively market centre, the landscape of the Pram valley and the agricultural history of the Innviertel.",
    "typeLabels": {
      "city": "Town",
      "landmark": "Landmark",
      "region": "Region",
      "natural_place": "Natural place",
      "historic_area": "Historic place",
      "museum": "Museum",
      "other": "Place to discover"
    }
  },
  "es": {
    "locale": "es_AT",
    "region": "Alta Austria",
    "country": "Austria",
    "title": "Andorf – museo al aire libre Brunnbauerhof en el Innviertel | Europe Explorer",
    "description": "Descubre Andorf, su centro histórico, la iglesia de San Esteban y el museo al aire libre Brunnbauerhof, una granja de más de 200 años.",
    "kicker": "Una villa del valle del Pram con memoria de la vida rural",
    "lead": "Andorf combina la historia de una villa de mercado con el paisaje del Innviertel. En Brunnbauerhof se conserva el testimonio de la vida campesina tradicional.",
    "support": "Explora en el mapa Europe Explorer el centro de Andorf y el paisaje del valle del Pram.",
    "cta": "Explorar Andorf en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "En 1994, Brunnbauerhof se convirtió en el primer museo al aire libre del Innviertel; su parte más antigua supera los 200 años.",
    "imageAlt": "Iglesia parroquial de San Esteban en Andorf, con coro gótico y nave barroca",
    "back": "Volver a Alta Austria",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "storyTitle": "De la medieval Ammandorf al museo de la vida rural",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.",
    "story": "Andorf se encuentra en el valle del Pram, en Innviertel. Aparece en documentos en 1126 como Ammandorf y obtuvo el título de villa de mercado en 1951. En el centro destaca la iglesia parroquial de San Esteban: su coro y la parte inferior de la torre son góticos, mientras que Georg Türk, maestro de obras de Schärding, construyó la nave barroca entre 1760 y 1762. En Großpichl, el Brunnbauerhof conserva la memoria rural. Esta granja de patio cerrado tiene más de doscientos años en su parte más antigua y mantiene casi intacta su estructura. En 1994 se convirtió en el primer museo al aire libre del Innviertel. Sus edificios y objetos muestran antiguas labores agrícolas y costumbres locales. Andorf reúne un centro animado, el paisaje del valle del Pram y la historia campesina del Innviertel.",
    "typeLabels": {
      "city": "Localidad",
      "landmark": "Monumento",
      "region": "Región",
      "natural_place": "Lugar natural",
      "historic_area": "Lugar histórico",
      "museum": "Museo",
      "other": "Lugar por descubrir"
    }
  },
  "fr": {
    "locale": "fr_AT",
    "region": "Haute-Autriche",
    "country": "Autriche",
    "title": "Andorf – musée en plein air Brunnbauerhof dans l’Innviertel | Europe Explorer",
    "description": "Découvrez Andorf dans la vallée de la Pram, son centre historique, l’église Saint-Étienne et la ferme-musée Brunnbauerhof.",
    "kicker": "Un bourg de la vallée de la Pram et son patrimoine rural vivant",
    "lead": "Andorf associe l’histoire d’un bourg de Haute-Autriche aux paysages de l’Innviertel. Le Brunnbauerhof fait revivre le quotidien agricole d’autrefois.",
    "support": "Explorez sur la carte Europe Explorer le centre d’Andorf et les paysages de la vallée de la Pram.",
    "cta": "Explorer Andorf sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Devenu en 1994 le premier musée en plein air de l’Innviertel, le Brunnbauerhof conserve une partie bâtie vieille de plus de 200 ans.",
    "imageAlt": "Église paroissiale Saint-Étienne à Andorf, avec son chœur gothique et sa nef baroque",
    "back": "Retour en Haute-Autriche",
    "distance": "env.",
    "tag": "CARTE DES DÉCOUVERTES",
    "storyTitle": "De l’Ammandorf médiéval à un musée de la vie rurale",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "story": "Andorf se situe dans la vallée de la Pram, au cœur de l’Innviertel. Le lieu est mentionné dès 1126 sous le nom d’Ammandorf et devient un bourg en 1951. Au centre, l’église paroissiale Saint-Étienne associe un chœur et la partie inférieure de la tour gothiques à une nef baroque construite par Georg Türk de Schärding entre 1760 et 1762. À Großpichl, le Brunnbauerhof préserve le patrimoine rural. Cette ferme à cour fermée sur quatre côtés a plus de deux siècles dans sa partie la plus ancienne et a conservé presque intacte sa structure. En 1994, elle est devenue le premier musée en plein air de l’Innviertel. Ses bâtiments et objets évoquent les travaux agricoles et les coutumes locales. Andorf associe un centre animé, le paysage de la vallée et l’histoire paysanne de l’Innviertel.",
    "typeLabels": {
      "city": "Bourg",
      "landmark": "Monument",
      "region": "Région",
      "natural_place": "Site naturel",
      "historic_area": "Lieu historique",
      "museum": "Musée",
      "other": "Lieu à découvrir"
    }
  },
  "it": {
    "locale": "it_AT",
    "region": "Alta Austria",
    "country": "Austria",
    "title": "Andorf – museo all’aperto Brunnbauerhof nell’Innviertel | Europe Explorer",
    "description": "Scopri Andorf nella valle della Pram, il centro storico, la chiesa di Santo Stefano e la fattoria-museo Brunnbauerhof.",
    "kicker": "Un borgo nella valle della Pram e il patrimonio della vita rurale",
    "lead": "Andorf unisce la storia di un borgo dell’Alta Austria al paesaggio dell’Innviertel. Al Brunnbauerhof rivive la tradizionale cultura contadina.",
    "support": "Esplora sulla mappa Europe Explorer il centro di Andorf e il paesaggio della valle della Pram.",
    "cta": "Esplora Andorf sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 1994 il Brunnbauerhof divenne il primo museo all’aperto dell’Innviertel; la sua parte più antica ha oltre 200 anni.",
    "imageAlt": "Chiesa parrocchiale di Santo Stefano ad Andorf, con coro gotico e navata barocca",
    "back": "Torna in Alta Austria",
    "distance": "ca.",
    "tag": "MAPPA DELLE SCOPERTE",
    "storyTitle": "Dalla medievale Ammandorf a un museo della vita contadina",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali o nazionali.",
    "story": "Andorf sorge nella valle della Pram, nel cuore dell’Innviertel. È citata nelle fonti già nel 1126 come Ammandorf e divenne borgo nel 1951. Nel centro si distingue la chiesa parrocchiale di Santo Stefano: il coro e la parte inferiore della torre sono gotici, mentre Georg Türk di Schärding costruì la navata barocca tra il 1760 e il 1762. A Großpichl, il Brunnbauerhof conserva il patrimonio rurale. Questa tipica fattoria a corte chiusa su quattro lati ha oltre due secoli nella sua parte più antica ed è rimasta quasi intatta. Nel 1994 divenne il primo museo all’aperto dell’Innviertel. Gli edifici e gli oggetti raccontano il lavoro agricolo e le tradizioni locali. Andorf unisce un centro vivace, il paesaggio della valle della Pram e la memoria contadina dell’Innviertel.",
    "typeLabels": {
      "city": "Borgo",
      "landmark": "Monumento",
      "region": "Regione",
      "natural_place": "Luogo naturale",
      "historic_area": "Luogo storico",
      "museum": "Museo",
      "other": "Luogo da scoprire"
    }
  },
  "nl": {
    "locale": "nl_AT",
    "region": "Opper-Oostenrijk",
    "country": "Oostenrijk",
    "title": "Andorf – openluchtmuseum Brunnbauerhof in het Innviertel | Europe Explorer",
    "description": "Ontdek Andorf in het Pramdal, de historische markt, de Sint-Stefanuskerk en de meer dan 200 jaar oude Brunnbauerhof.",
    "kicker": "Een marktgemeente in het Pramdal met levend agrarisch erfgoed",
    "lead": "Andorf verbindt de geschiedenis van een Oostenrijkse marktgemeente met het landschap van het Innviertel. In Brunnbauerhof komt het vroegere boerenleven dichtbij.",
    "support": "Ontdek op de Europe Explorer-kaart het centrum van Andorf en het landschap van het Pramdal.",
    "cta": "Ontdek Andorf op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "In 1994 werd Brunnbauerhof het eerste openluchtmuseum van het Innviertel; het oudste bouwdeel is meer dan 200 jaar oud.",
    "imageAlt": "Parochiekerk van Sint-Stefanus in Andorf, met gotisch koor en barok schip",
    "back": "Terug naar Opper-Oostenrijk",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "storyTitle": "Van middeleeuws Ammandorf naar een museum van het boerenleven",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen in vogelvlucht, ongeacht regionale of landsgrenzen.",
    "story": "Andorf ligt in het dal van de Pram, midden in het Innviertel. De plaats wordt al in 1126 vermeld als Ammandorf en kreeg in 1951 de status van marktplaats. In het centrum staat de parochiekerk van Sint-Stefanus. Het koor en het onderste deel van de toren zijn gotisch; Georg Türk uit Schärding bouwde het barokke schip in 1760–1762. In Großpichl bewaart de Brunnbauerhof het landelijke erfgoed van de streek. Deze vierkantshoeve is in het oudste deel meer dan tweehonderd jaar oud en vrijwel onveranderd gebleven. In 1994 werd zij het eerste openluchtmuseum van het Innviertel. De gebouwen en voorwerpen tonen vroegere landbouwmethoden en plaatselijke gebruiken. Andorf verbindt een levendig marktcentrum met het landschap van het Pramdal en de boeren geschiedenis van het Innviertel.",
    "typeLabels": {
      "city": "Plaats",
      "landmark": "Bezienswaardigheid",
      "region": "Regio",
      "natural_place": "Natuurgebied",
      "historic_area": "Historische plek",
      "museum": "Museum",
      "other": "Plek om te ontdekken"
    }
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char])
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view:'map', country:'AT', lat:CENTER.lat, lon:CENTER.lon, zoom:CENTER.zoom, lang }).toString()
}

function renderRelatedCards(items, lang, t) {
  return items.map(item => {
    const photo = destinationPhotoIndex.photos?.[item.id]
    const image = photo
      ? '<img src="' + escapeHtml(photo.src) + '" alt="" loading="lazy" decoding="async" width="160" height="112"><span class="related-photo-credit">Photo: ' + escapeHtml(photo.author) + ' · <a href="' + escapeHtml(photo.filePage) + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + escapeHtml(photo.licenseUrl) + '" target="_blank" rel="license noopener noreferrer">' + escapeHtml(photo.license) + '</a></span>'
      : ''
    return '<article class="related-item"><a class="related-card" href="/' + lang + escapeHtml(item.route) + '"><span class="related-copy"><strong>' + escapeHtml(item.name) + '</strong><span class="related-type">' + escapeHtml(t.typeLabels[item.type] || t.typeLabels.other) + '</span><span class="related-distance">' + escapeHtml(t.distance) + ' ' + escapeHtml(item.distance_km) + ' km</span></span>' + (photo ? '<span class="related-media">' + image.split('<span class="related-photo-credit">')[0] + '</span>' : '') + '</a>' + (photo ? '<span class="related-credit">' + image.split('<span class="related-photo-credit">')[1].replace('</span>', '') + '</span>' : '') + '</article>'
  }).join('')
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status:404, headers:{'content-type':'text/plain; charset=utf-8'} })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Andorf</span></nav>'
  const jsonLd = [
    { '@context':'https://schema.org', '@type':'City', name:'Andorf', containedInPlace:{ '@type':'AdministrativeArea', name:t.region }, description:t.description, url:canonical },
    { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:[
      { '@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH },
      { '@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH },
      { '@type':'ListItem',position:3,name:'Andorf',item:canonical }
    ]}
  ]
  const relations = await getDestinationRelations(DESTINATION_ID)
  const related = relations?.[lang] || []
  const relatedCards = renderRelatedCards(related,lang,t)
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover{text-decoration:underline}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.related{padding:38px clamp(22px,5.5vw,90px);border-top:1px solid #263647}.related h2{font:700 clamp(22px,3vw,32px) Manrope,sans-serif;color:#f4f1e9;margin:8px 0}.related p{color:#aab8c2;line-height:1.7;max-width:760px}.related-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px;margin:22px 0}.related-item{min-width:0}.related-card{display:flex;align-items:stretch;justify-content:space-between;gap:12px;min-height:116px;padding:13px;border:1px solid #34495b;border-radius:8px;background:#142437;color:#eef2f4;text-decoration:none;transition:border-color .15s,transform .15s}.related-card:hover{border-color:#e5a45f;transform:translateY(-2px)}.related-card:focus-visible{outline:2px solid #f2a65a;outline-offset:3px}.related-copy{display:flex;min-width:0;flex:1;flex-direction:column;justify-content:center;gap:7px}.related-copy strong{font:650 15px Manrope,sans-serif;overflow-wrap:anywhere}.related-type,.related-distance{font-size:12px;color:#aab8c2}.related-distance{color:#e5a45f;font-family:'DM Mono',monospace}.related-media{flex:0 0 34%;max-width:180px;min-width:100px;display:flex;align-items:center}.related-media img{display:block;width:100%;height:100px;object-fit:cover;border-radius:5px}.related-credit{display:block;padding:5px 3px 0;color:#8798a5;font-size:10px;line-height:1.5}.related-credit a{color:#d5ae80;text-decoration:none}.related-credit a:hover{text-decoration:underline}.region-back{display:inline-block;margin-top:12px;color:#f2b36e;text-decoration:none;font-weight:700}.region-back:hover{text-decoration:underline}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:620px){.related-grid{grid-template-columns:1fr}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Andorf</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
