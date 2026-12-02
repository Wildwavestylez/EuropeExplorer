import regionRegistry from '../../../../data/geography/regions.json'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/south-bohemia'
const NAME = 'Jižní Čechy'
const CENTER = { lat: 49.05, lon: 14.25, zoom: 8 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Jižní Čechy – rybníky, historická města a zámky na Vltavě | Europe Explorer',
    description: 'Objevte Jižní Čechy: České Budějovice, Český Krumlov, Hlubokou nad Vltavou, jihočeské rybníky, památky UNESCO a krajinu Šumavy.',
    eyebrow: 'ČESKO · JIŽNÍ ČECHY',
    kicker: 'Krajina vody, věží, zámků a starých měst',
    hook: 'Jižní Čechy mají zvláštní rytmus. Vltava tu spojuje královské město České Budějovice s pohádkovou siluetou Českého Krumlova a zámkem Hluboká, zatímco mezi nimi a dál do kraje se rozprostírá mozaika rybníků, lesů, vesnic a historických městeček. Je to kraj, kde se vodní hospodářství po staletí otiskovalo do krajiny, kde renesanční domy a venkovské baroko vyprávějí příběhy někdejšího bohatství a kde se výlet od městských náměstí může během chvíle změnit v cestu podél řeky nebo do šumavských lesů.',
    support: 'Jižní Čechy zde chápeme jako turisticko-geografickou oblast, nikoli jako přesnou správní hranici. Stránka propojuje vybrané samostatné průvodce destinacemi, které můžeš otevřít přímo v Europe Exploreru.',
    cta: 'Prozkoumat Jižní Čechy na mapě',
    discoveryHeading: 'Pět míst, kterými začít',
    discoveryIntro: 'Každé z nich ukazuje jinou tvář jižních Čech: od královských měst a romantických zámků až po mimořádně zachovanou vesnici selského baroka.',
    back: 'Zpět na Českou republiku',
    tag: 'REGIONÁLNÍ PRŮVODCE',
    cards: [
      ['České Budějovice', 'Královské město na soutoku Vltavy a Malše, s rozlehlým náměstím a Černou věží.', '/places/czechia/ceske-budejovice'],
      ['Český Krumlov', 'Historické město sevřené meandrem Vltavy a areálem hradu a zámku zapsaným na seznamu UNESCO.', '/places/czechia/cesky-krumlov'],
      ['Hluboká nad Vltavou', 'Novogotický zámek nad řekou, rozsáhlý park a příběh schwarzenberského sídla.', '/places/czechia/hluboka-nad-vltavou'],
      ['Třeboň', 'Renesanční město v krajině rybníků, s příběhem Rožmberků a historickým náměstím.', '/places/czechia/trebon'],
      ['Holašovice', 'Vesnická památková rezervace UNESCO se selským barokem a středověkým půdorysem.', '/places/czechia/holasovice']
    ]
  },
  de: {
    locale: 'de_DE',
    title: 'Südböhmen – Teiche, historische Städte und Schlösser an der Moldau | Europe Explorer',
    description: 'Entdecken Sie Südböhmen mit Budweis, Český Krumlov, Schloss Hluboká, Teichlandschaften, UNESCO-Stätten und dem Böhmerwald.',
    eyebrow: 'TSCHECHIEN · SÜDBÖHMEN',
    kicker: 'Eine Landschaft aus Wasser, Türmen, Schlössern und alten Städten',
    hook: 'Südböhmen hat seinen eigenen Rhythmus. Die Moldau verbindet die Königsstadt Budweis mit der märchenhaften Silhouette von Český Krumlov und dem Schloss Hluboká. Dazwischen und weit darüber hinaus liegt ein Mosaik aus Teichen, Wäldern, Dörfern und historischen Kleinstädten. Über Jahrhunderte hat die Wasserwirtschaft die Landschaft geprägt; Renaissancehäuser und ländlicher Barock erzählen von früherem Wohlstand. Von den Stadtplätzen aus ist es nie weit bis zu einem Flussufer oder den Wäldern des Böhmerwaldes.',
    support: 'Südböhmen wird hier als touristisch-geografische Region verstanden, nicht als exakt abgegrenzte Verwaltungseinheit. Diese Seite verbindet ausgewählte eigenständige Destinationsführer von Europe Explorer.',
    cta: 'Südböhmen auf der Karte entdecken',
    discoveryHeading: 'Fünf Orte für den Anfang',
    discoveryIntro: 'Jeder Ort zeigt eine andere Seite Südböhmens: von Königsstädten und romantischen Schlössern bis zu einem außergewöhnlich erhaltenen Dorf des Bauernbarocks.',
    back: 'Zurück zu Tschechien',
    tag: 'REGIONALER REISEFÜHRER',
    cards: [
      ['Budweis', 'Königsstadt am Zusammenfluss von Moldau und Maltsch, mit großem Marktplatz und Schwarzem Turm.', '/places/czechia/ceske-budejovice'],
      ['Český Krumlov', 'Historische Stadt in einer Moldauschleife mit UNESCO-geschützter Burg- und Schlossanlage.', '/places/czechia/cesky-krumlov'],
      ['Schloss Hluboká', 'Neugotisches Schloss über der Moldau, weitläufiger Park und Geschichte der Schwarzenberger.', '/places/czechia/hluboka-nad-vltavou'],
      ['Třeboň', 'Renaissancestadt in einer Teichlandschaft mit Rosenberger Geschichte und historischem Marktplatz.', '/places/czechia/trebon'],
      ['Holašovice', 'UNESCO-Dorf mit Bauernbarock und mittelalterlichem Grundriss.', '/places/czechia/holasovice']
    ]
  },
  en: {
    locale: 'en_US',
    title: 'South Bohemia – fishponds, historic towns and châteaux along the Vltava | Europe Explorer',
    description: 'Explore South Bohemia through České Budějovice, Český Krumlov, Hluboká Castle, historic fishpond landscapes, UNESCO heritage and the Bohemian Forest.',
    eyebrow: 'CZECHIA · SOUTH BOHEMIA',
    kicker: 'A landscape of water, towers, châteaux and old towns',
    hook: 'South Bohemia has a rhythm of its own. The Vltava links the royal town of České Budějovice with the storybook silhouette of Český Krumlov and the château of Hluboká. Beyond them stretches a patchwork of fishponds, forests, villages and small historic towns. Water management has shaped this landscape for centuries; Renaissance houses and rural Baroque architecture recall earlier periods of prosperity. From a lively town square, it is never far to a riverbank, a quiet pond or the forests of the Bohemian Forest.',
    support: 'Here, South Bohemia is treated as a tourism and geographic area, not as a precisely drawn administrative boundary. This page connects selected destination guides available on Europe Explorer.',
    cta: 'Explore South Bohemia on the map',
    discoveryHeading: 'Five places to begin',
    discoveryIntro: 'Each offers a different perspective on South Bohemia, from royal towns and romantic châteaux to an exceptionally preserved Folk Baroque village.',
    back: 'Back to Czechia',
    tag: 'REGIONAL GUIDE',
    cards: [
      ['České Budějovice', 'A royal town at the meeting of the Vltava and Malše, with a grand square and Black Tower.', '/places/czechia/ceske-budejovice'],
      ['Český Krumlov', 'A historic town embraced by a bend in the Vltava, with a castle and château complex on the UNESCO list.', '/places/czechia/cesky-krumlov'],
      ['Hluboká nad Vltavou', 'A Neo-Gothic château above the river, landscaped grounds and the story of the Schwarzenbergs.', '/places/czechia/hluboka-nad-vltavou'],
      ['Třeboň', 'A Renaissance town in a fishpond landscape, shaped by the Rosenbergs and its historic square.', '/places/czechia/trebon'],
      ['Holašovice', 'A UNESCO-listed village of Folk Baroque farmsteads and a medieval layout.', '/places/czechia/holasovice']
    ]
  },
  es: {
    locale: 'es_ES',
    title: 'Bohemia del Sur – estanques, ciudades históricas y castillos junto al Moldava | Europe Explorer',
    description: 'Descubre Bohemia del Sur a través de České Budějovice, Český Krumlov, el castillo de Hluboká, sus estanques y el Bosque de Bohemia.',
    eyebrow: 'CHEQUIA · BOHEMIA DEL SUR',
    kicker: 'Un paisaje de agua, torres, castillos y ciudades antiguas',
    hook: 'Bohemia del Sur tiene un ritmo propio. El Moldava une la ciudad real de České Budějovice con la silueta de cuento de Český Krumlov y el castillo de Hluboká. Más allá se extiende un mosaico de estanques, bosques, pueblos y pequeñas ciudades históricas. Durante siglos, la gestión del agua ha modelado este paisaje; las casas renacentistas y la arquitectura barroca rural recuerdan épocas de prosperidad. Desde las plazas urbanas se llega pronto a la orilla de un río, a un estanque tranquilo o a los bosques de Bohemia.',
    support: 'Aquí, Bohemia del Sur se entiende como un territorio turístico y geográfico, no como una frontera administrativa exacta. Esta página conecta guías seleccionadas de destinos disponibles en Europe Explorer.',
    cta: 'Explorar Bohemia del Sur en el mapa',
    discoveryHeading: 'Cinco lugares para empezar',
    discoveryIntro: 'Cada lugar muestra una faceta distinta de Bohemia del Sur: desde ciudades reales y castillos románticos hasta un pueblo de barroco popular excepcionalmente conservado.',
    back: 'Volver a Chequia',
    tag: 'GUÍA REGIONAL',
    cards: [
      ['České Budějovice', 'Ciudad real en la confluencia del Moldava y el Malše, con una gran plaza y la Torre Negra.', '/places/czechia/ceske-budejovice'],
      ['Český Krumlov', 'Ciudad histórica rodeada por un meandro del Moldava y un conjunto monumental incluido en la lista de la UNESCO.', '/places/czechia/cesky-krumlov'],
      ['Hluboká nad Vltavou', 'Castillo neogótico sobre el río, parque histórico y legado de los Schwarzenberg.', '/places/czechia/hluboka-nad-vltavou'],
      ['Třeboň', 'Ciudad renacentista entre estanques, con historia de los Rožmberk y una plaza histórica.', '/places/czechia/trebon'],
      ['Holašovice', 'Pueblo UNESCO con granjas de barroco popular y trazado medieval.', '/places/czechia/holasovice']
    ]
  },
  fr: {
    locale: 'fr_FR',
    title: 'Bohême du Sud – étangs, villes historiques et châteaux sur la Vltava | Europe Explorer',
    description: 'Découvrez la Bohême du Sud avec České Budějovice, Český Krumlov, le château de Hluboká, les paysages d’étangs et la forêt de Bohême.',
    eyebrow: 'TCHÉQUIE · BOHÊME DU SUD',
    kicker: 'Un paysage d’eau, de tours, de châteaux et de villes anciennes',
    hook: 'La Bohême du Sud possède son propre rythme. La Vltava relie la cité royale de České Budějovice à la silhouette de conte de fées de Český Krumlov et au château de Hluboká. Au-delà s’étend une mosaïque d’étangs, de forêts, de villages et de petites villes historiques. Depuis des siècles, la gestion de l’eau façonne le paysage ; les maisons Renaissance et l’architecture baroque rurale rappellent les périodes de prospérité. Depuis les places animées, on rejoint rapidement une rive, un étang paisible ou les forêts de Bohême.',
    support: 'La Bohême du Sud est présentée ici comme un territoire touristique et géographique, et non comme une frontière administrative précisément tracée. Cette page relie une sélection de guides de destination disponibles sur Europe Explorer.',
    cta: 'Explorer la Bohême du Sud sur la carte',
    discoveryHeading: 'Cinq lieux pour commencer',
    discoveryIntro: 'Chacun révèle un visage différent de la Bohême du Sud, des cités royales et châteaux romantiques à un village de baroque paysan remarquablement préservé.',
    back: 'Retour en Tchéquie',
    tag: 'GUIDE RÉGIONAL',
    cards: [
      ['České Budějovice', 'Cité royale au confluent de la Vltava et de la Malše, avec une grande place et la Tour noire.', '/places/czechia/ceske-budejovice'],
      ['Český Krumlov', 'Ville historique lovée dans un méandre de la Vltava, avec un ensemble de château inscrit à l’UNESCO.', '/places/czechia/cesky-krumlov'],
      ['Hluboká nad Vltavou', 'Château néogothique au-dessus de la rivière, parc paysager et histoire des Schwarzenberg.', '/places/czechia/hluboka-nad-vltavou'],
      ['Třeboň', 'Ville Renaissance au milieu des étangs, marquée par les Rosenberg et sa place historique.', '/places/czechia/trebon'],
      ['Holašovice', 'Village UNESCO aux fermes de baroque paysan et au plan médiéval.', '/places/czechia/holasovice']
    ]
  },
  it: {
    locale: 'it_IT',
    title: 'Boemia meridionale – stagni, città storiche e castelli lungo la Moldava | Europe Explorer',
    description: 'Scopri la Boemia meridionale con České Budějovice, Český Krumlov, il castello di Hluboká, i paesaggi di stagni e la Foresta Boema.',
    eyebrow: 'CECHIA · BOEMIA MERIDIONALE',
    kicker: 'Un paesaggio di acque, torri, castelli e città antiche',
    hook: 'La Boemia meridionale ha un ritmo tutto suo. La Moldava collega la città reale di České Budějovice alla sagoma fiabesca di Český Krumlov e al castello di Hluboká. Oltre le città si apre un mosaico di stagni, foreste, villaggi e piccoli centri storici. Per secoli la gestione delle acque ha modellato il territorio; le case rinascimentali e l’architettura barocca rurale raccontano antiche stagioni di prosperità. Dalle piazze cittadine bastano pochi passi per raggiungere un fiume, uno stagno tranquillo o i boschi della Foresta Boema.',
    support: 'Qui la Boemia meridionale è considerata un’area turistica e geografica, non un confine amministrativo tracciato con precisione. La pagina collega una selezione di guide dedicate a destinazioni già presenti su Europe Explorer.',
    cta: 'Esplora la Boemia meridionale sulla mappa',
    discoveryHeading: 'Cinque luoghi da cui iniziare',
    discoveryIntro: 'Ognuno racconta un volto diverso della Boemia meridionale: dalle città reali e dai castelli romantici a un borgo barocco popolare eccezionalmente conservato.',
    back: 'Torna alla Cechia',
    tag: 'GUIDA REGIONALE',
    cards: [
      ['České Budějovice', 'Città reale alla confluenza della Moldava e della Malše, con una grande piazza e la Torre Nera.', '/places/czechia/ceske-budejovice'],
      ['Český Krumlov', 'Città storica abbracciata da un’ansa della Moldava, con il complesso del castello riconosciuto dall’UNESCO.', '/places/czechia/cesky-krumlov'],
      ['Hluboká nad Vltavou', 'Castello neogotico sopra il fiume, parco paesaggistico e storia degli Schwarzenberg.', '/places/czechia/hluboka-nad-vltavou'],
      ['Třeboň', 'Città rinascimentale tra gli stagni, legata ai Rosenberg e alla sua piazza storica.', '/places/czechia/trebon'],
      ['Holašovice', 'Borgo UNESCO con fattorie in stile barocco popolare e impianto medievale.', '/places/czechia/holasovice']
    ]
  },
  nl: {
    locale: 'nl_NL',
    title: 'Zuid-Bohemen – vijvers, historische steden en kastelen aan de Moldau | Europe Explorer',
    description: 'Ontdek Zuid-Bohemen met České Budějovice, Český Krumlov, kasteel Hluboká, historische vijverlandschappen en het Bohemer Woud.',
    eyebrow: 'TSJECHIË · ZUID-BOHEMEN',
    kicker: 'Een landschap van water, torens, kastelen en oude steden',
    hook: 'Zuid-Bohemen heeft een eigen ritme. De Moldau verbindt de koningsstad České Budějovice met het sprookjesachtige silhouet van Český Krumlov en het kasteel Hluboká. Verderop ligt een mozaïek van vijvers, bossen, dorpen en kleine historische steden. Eeuwenlang heeft waterbeheer het landschap gevormd; renaissancehuizen en landelijke barokarchitectuur herinneren aan vroegere welvaart. Vanaf de levendige stadspleinen is het nooit ver naar een rivier, een stille vijver of de bossen van het Bohemer Woud.',
    support: 'Zuid-Bohemen wordt hier behandeld als een toeristisch en geografisch gebied, niet als een exact afgebakende bestuurlijke grens. Deze pagina verbindt geselecteerde bestemmingsgidsen die al op Europe Explorer beschikbaar zijn.',
    cta: 'Ontdek Zuid-Bohemen op de kaart',
    discoveryHeading: 'Vijf plekken om mee te beginnen',
    discoveryIntro: 'Elke plek laat een ander gezicht van Zuid-Bohemen zien: van koningssteden en romantische kastelen tot een uitzonderlijk goed bewaard dorp in volksbarokstijl.',
    back: 'Terug naar Tsjechië',
    tag: 'REGIONALE GIDS',
    cards: [
      ['České Budějovice', 'Koningsstad aan de samenvloeiing van de Moldau en Malše, met een groot plein en de Zwarte Toren.', '/places/czechia/ceske-budejovice'],
      ['Český Krumlov', 'Historische stad in een bocht van de Moldau, met een kasteelcomplex op de UNESCO-lijst.', '/places/czechia/cesky-krumlov'],
      ['Hluboká nad Vltavou', 'Neogotisch kasteel boven de rivier, een landschapspark en de geschiedenis van de Schwarzenbergs.', '/places/czechia/hluboka-nad-vltavou'],
      ['Třeboň', 'Renaissancestad tussen de vijvers, met de geschiedenis van de Rosenbergs en een historisch plein.', '/places/czechia/trebon'],
      ['Holašovice', 'UNESCO-dorp met boerderijen in volksbarokstijl en een middeleeuwse plattegrond.', '/places/czechia/holasovice']
    ]
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })

  const region = regionRegistry.regions.find(item => item.id === 'cz-south-bohemia')
  if (!region || region.record_status !== 'active' || !['source_implemented', 'published'].includes(region.publication_status)) {
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  }

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'TouristDestination',
      name: NAME,
      alternateName: ['South Bohemia', 'Südböhmen', 'Bohemia del Sur', 'Bohême du Sud', 'Boemia meridionale', 'Zuid-Bohemen'],
      containedInPlace: { '@type': 'Country', name: 'Czechia' },
      description: t.description,
      url: canonical
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: lang === 'cs' ? 'Česká republika' : ({de:'Tschechien',en:'Czechia',es:'Chequia',fr:'Tchéquie',it:'Cechia',nl:'Tsjechië'}[lang]), item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: NAME, item: canonical }
      ]
    }
  ]
  const cards = t.cards.map(([name, description, route]) => '<a class="place-card" href="/' + lang + route + '"><span class="place-name">' + escapeHtml(name) + '</span><span class="place-description">' + escapeHtml(description) + '</span><span class="place-arrow" aria-hidden="true">↗</span></a>').join('')

  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}">
<meta name="twitter:card" content="summary">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{position:relative;overflow:hidden;min-height:500px;padding:clamp(54px,8vw,100px) clamp(24px,10vw,160px);display:flex;align-items:center;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.copy{max-width:850px;position:relative;z-index:2}.eyebrow,.kicker,.visual-label{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}.kicker{margin-top:27px;color:#9aabb7}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:790px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.78;margin:0}.hero-action{margin-top:28px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:250px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.art{position:absolute;right:7%;top:50%;transform:translateY(-50%);width:min(31vw,390px);height:300px;opacity:.92}.orb{position:absolute;inset:32px 50px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#42647a,#203b50 58%,#172a3b);box-shadow:inset -20px -12px 35px #0b1724,0 0 65px #294b6144}.grid-lines{position:absolute;inset:0;border-radius:50%;background:repeating-linear-gradient(0deg,transparent 0 27px,#b1c1c51c 28px 29px),repeating-linear-gradient(90deg,transparent 0 27px,#b1c1c51c 28px 29px);transform:rotate(-18deg)}.orbit{position:absolute;left:14px;top:93px;width:360px;height:130px;border:1px solid #e3a35c66;border-radius:50%;transform:rotate(-28deg)}.orbit.two{transform:rotate(34deg);border-color:#8fa9b744}.pin{position:absolute;width:9px;height:9px;border-radius:50%;background:#f2a65a;box-shadow:0 0 0 7px #f2a65a25}.pin.one{top:83px;left:166px}.pin.two{top:153px;left:243px}.pin.three{top:194px;left:112px}.visual-label{position:absolute;color:#d2a36f;font-size:9px}.visual-label.a{right:0;top:15px}.visual-label.b{left:0;bottom:13px}.discovery{padding:52px clamp(24px,10vw,160px) 76px}.discovery h2{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.discovery-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 28px;max-width:820px}.place-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.place-card{position:relative;display:flex;flex-direction:column;gap:12px;min-height:158px;padding:20px 19px;border:1px solid #2b4052;border-radius:4px;background:#142437;color:#f0eee8;text-decoration:none;transition:border-color .15s,transform .15s}.place-card:hover{border-color:#f2a65a;transform:translateY(-2px)}.place-name{font:600 16px Manrope,sans-serif;padding-right:20px}.place-description{color:#aab7c0;font-size:13px;line-height:1.55}.place-arrow{position:absolute;right:17px;top:18px;color:#f2a65a;font-size:17px}.parent-link{display:inline-flex;margin-top:30px;color:#f2b36e;text-decoration:none;font-weight:700}.parent-link:hover{text-decoration:underline}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:950px){.place-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.art{right:-55px;opacity:.26}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:62px 23px 54px;min-height:0}.hero h1{letter-spacing:-1.8px}.hook{font-size:16px;line-height:1.65}.art{right:-155px;top:52%;opacity:.18}.cta{width:100%;min-width:0}.discovery{padding:38px 23px 52px}.place-grid{grid-template-columns:1fr}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="copy"><nav class="eyebrow" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(lang === 'cs' ? 'Česká republika' : ({de:'Tschechien',en:'Czechia',es:'Chequia',fr:'Tchéquie',it:'Cechia',nl:'Tsjechië'}[lang]))}</a><span aria-hidden="true">›</span><span aria-current="page">${escapeHtml(t.eyebrow.split(' · ')[1])}</span></nav><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(NAME)}</h1><p class="hook">${escapeHtml(t.hook)}</p><p class="hook" style="font-size:14px;margin-top:18px;color:#9eafb9">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><div class="art" aria-hidden="true"><div class="orb"><div class="grid-lines"></div><i class="pin one"></i><i class="pin two"></i><i class="pin three"></i></div><div class="orbit"></div><div class="orbit two"></div><span class="visual-label a">${escapeHtml(t.tag)}</span><span class="visual-label b">49.05° N · 14.25° E</span></div></section>
<section class="discovery" aria-labelledby="discovery-heading"><h2 id="discovery-heading">${escapeHtml(t.discoveryHeading)}</h2><p class="discovery-intro">${escapeHtml(t.discoveryIntro)}</p><div class="place-grid">${cards}</div><a class="parent-link" style="margin-right:24px" href="/${lang}/places/czechia/lipensko">${escapeHtml(lang === 'cs' ? 'Objevte také Lipensko' : lang === 'de' ? 'Entdecken Sie auch das Lipno-Gebiet' : lang === 'en' ? 'Explore the Lipno Region too' : lang === 'es' ? 'Descubra también la región de Lipno' : lang === 'fr' ? 'Découvrez aussi la région de Lipno' : lang === 'it' ? 'Scopri anche la regione di Lipno' : 'Ontdek ook de Lipno-regio')} ↗</a><a class="parent-link" href="/${lang}/places/czechia">← ${escapeHtml(t.back)}</a></section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
