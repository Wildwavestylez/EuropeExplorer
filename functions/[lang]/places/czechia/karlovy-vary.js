import { westBohemiaBreadcrumb, westBohemiaRelated } from '../../../_lib/west-bohemia-navigation.js'
const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/karlovy-vary'
const CENTER = { lat: '50.22585', lon: '12.8820', zoom: '17' }
const LANGS = {
  cs: {
    locale:'cs_CZ', title:'Karlovy Vary – lázeňské město, kolonády a minerální prameny | Europe Explorer',
    description:'Poznejte historické lázeňské město v údolí Teplé, jeho kolonády, minerální prameny a památky UNESCO.',
    eyebrow:'ČESKO · ZÁPADNÍ ČECHY', kicker:'Město, kde se architektura potkává s léčivými prameny',
    lead:'Karlovy Vary vyrostly kolem horkých minerálních pramenů v údolí řeky Teplé. Kolonády, parky a elegantní domy dodnes tvoří jejich lázeňskou atmosféru.',
    hook:'Podle pověsti objevil zdejší pramen doprovod Karla IV. při lovu. Dnes jsou Karlovy Vary součástí společného zápisu UNESCO Great Spa Towns of Europe.',
    support:'Na mapě prozkoumejte kolonády, prameny, lázeňské památky i další místa v údolí Teplé.',
    cta:'Prozkoumat město', back:'Zpět na Europe Explorer', tag:'LÁZEŇSKÉ MĚSTO',
    imageAlt:'Dlouhá sloupová Mlýnská kolonáda v Karlových Varech, navržená Josefem Zítkem',
    storyTitle:'Město postavené kolem pramenů',
    story:'Lázeňské srdce města tvoří kolonády, kde se návštěvníci zastavují u minerálních pramenů. Nejznámější Mlýnskou kolonádu navrhl Josef Zítek; její novorenesanční průčelí ukrývá pět pramenů a zdobí ho dvanáct soch měsíců. Spojení léčebných tradic, architektury a promenád dává Karlovým Varům jejich osobitý charakter.',
    factLabel:'Věděli jste?',
    fact:'Karlovy Vary jsou jedním z jedenácti lázeňských měst v sedmi evropských zemích, která byla v roce 2021 společně zapsána na seznam světového dědictví UNESCO.'
  },
  de: {
    locale:'de_DE', title:'Karlsbad – Kurstadt, Kolonnaden und Mineralquellen | Europe Explorer',
    description:'Entdecken Sie die historische Kurstadt im Tal der Teplá, ihre Kolonnaden, Mineralquellen und das UNESCO-Welterbe.',
    eyebrow:'TSCHECHIEN · WESTBÖHMEN', kicker:'Wo Architektur auf heilende Quellen trifft',
    lead:'Karlsbad entstand rund um heiße Mineralquellen im Tal der Teplá. Kolonnaden, Parks und elegante Häuser prägen bis heute die Atmosphäre des Kurortes.',
    hook:'Der Legende nach entdeckte das Gefolge Karls IV. die Quelle während einer Jagd. Heute gehört Karlsbad zum UNESCO-Welterbe Great Spa Towns of Europe.',
    support:'Entdecke auf der Karte Kolonnaden, Quellen, Kurdenkmäler und weitere Orte im Tal der Teplá.',
    cta:'Stadt erkunden', back:'Zurück zu Europe Explorer', tag:'KURSTADT',
    imageAlt:'Die lange Säulenhalle der Mühlbrunnenkolonnade in Karlsbad, entworfen von Josef Zítek',
    storyTitle:'Eine Stadt rund um ihre Quellen',
    story:'Das Herz des Kurortes bilden die Kolonnaden, an denen Gäste Mineralwasser probieren. Die berühmte Mühlbrunnenkolonnade entwarf Josef Zítek; hinter ihrer Neorenaissancefassade liegen fünf Quellen, und die Attika schmücken zwölf allegorische Monatsfiguren. Heiltradition, Architektur und Promenaden prägen gemeinsam den Charakter Karlsbads.',
    factLabel:'Wussten Sie schon?',
    fact:'Karlsbad ist eine von elf Kurstädten in sieben europäischen Ländern, die 2021 gemeinsam in die UNESCO-Welterbeliste aufgenommen wurden.'
  },
  en: {
    locale:'en_US', title:'Karlovy Vary – spa town, colonnades and mineral springs | Europe Explorer',
    description:'Discover the historic spa town in the Teplá valley, its colonnades, mineral springs and UNESCO heritage.',
    eyebrow:'CZECHIA · WEST BOHEMIA', kicker:'Where architecture meets healing springs',
    lead:'Karlovy Vary grew around hot mineral springs in the Teplá valley. Colonnades, parks and elegant buildings still shape its spa-town atmosphere.',
    hook:'According to legend, members of Charles IV’s hunting party discovered the spring here. Today, Karlovy Vary is part of the UNESCO-listed Great Spa Towns of Europe.',
    support:'Explore the colonnades, springs, spa landmarks and other places throughout the Teplá valley on the map.',
    cta:'Explore the city', back:'Back to Europe Explorer', tag:'SPA TOWN',
    imageAlt:'The long colonnaded facade of the Mill Colonnade in Karlovy Vary, designed by Josef Zítek',
    storyTitle:'A town shaped by its springs',
    story:'The spa town’s heart lies in its colonnades, where visitors stop to taste the mineral waters. The best-known, the Mill Colonnade, was designed by Josef Zítek; its Neo-Renaissance façade shelters five springs and is crowned by twelve allegorical statues of the months. This blend of spa traditions, architecture and promenades gives Karlovy Vary its distinctive character.',
    factLabel:'Did you know?',
    fact:'Karlovy Vary is one of eleven spa towns across seven European countries inscribed together on the UNESCO World Heritage List in 2021.'
  },
  es: {
    locale:'es_ES', title:'Karlovy Vary – ciudad balneario, columnatas y manantiales | Europe Explorer',
    description:'Descubre la histórica ciudad balneario del valle del Teplá, sus columnatas, manantiales minerales y patrimonio UNESCO.',
    eyebrow:'CHEQUIA · BOHEMIA OCCIDENTAL', kicker:'Donde la arquitectura se encuentra con las aguas termales',
    lead:'Karlovy Vary nació alrededor de manantiales minerales calientes en el valle del Teplá. Columnatas, parques y edificios elegantes siguen definiendo su ambiente termal.',
    hook:'Según la leyenda, miembros del séquito de Carlos IV descubrieron aquí el manantial durante una cacería. Hoy Karlovy Vary forma parte del conjunto UNESCO Great Spa Towns of Europe.',
    support:'Explora en el mapa las columnatas, los manantiales, los monumentos balnearios y otros lugares del valle del Teplá.',
    cta:'Explorar la ciudad', back:'Volver a Europe Explorer', tag:'CIUDAD BALNEARIO',
    imageAlt:'La larga fachada porticada de la Columnata del Molino de Karlovy Vary, diseñada por Josef Zítek',
    storyTitle:'Una ciudad nacida alrededor de sus fuentes',
    story:'El corazón balneario está formado por columnatas donde se prueban las aguas minerales. La más conocida, la Columnata del Molino, fue diseñada por Josef Zítek; su fachada neorrenacentista alberga cinco manantiales y está coronada por doce esculturas alegóricas de los meses. La tradición termal, la arquitectura y los paseos definen el carácter de Karlovy Vary.',
    factLabel:'¿Sabías que…?',
    fact:'Karlovy Vary es una de las once ciudades balneario de siete países europeos inscritas conjuntamente en la Lista del Patrimonio Mundial de la UNESCO en 2021.'
  },
  fr: {
    locale:'fr_FR', title:'Karlovy Vary – ville thermale, colonnades et sources minérales | Europe Explorer',
    description:'Découvrez la ville thermale historique dans la vallée de la Teplá, ses colonnades, ses sources minérales et son patrimoine UNESCO.',
    eyebrow:'TCHÉQUIE · BOHÊME DE L’OUEST', kicker:'Quand l’architecture rencontre les sources thermales',
    lead:'Karlovy Vary s’est développée autour de sources minérales chaudes dans la vallée de la Teplá. Colonnades, parcs et élégants bâtiments donnent toujours son atmosphère à la ville.',
    hook:'Selon la légende, des membres de la suite de Charles IV découvrirent la source lors d’une chasse. Aujourd’hui, Karlovy Vary fait partie du bien UNESCO Great Spa Towns of Europe.',
    support:'Explorez sur la carte les colonnades, les sources, les monuments thermaux et d’autres lieux de la vallée de la Teplá.',
    cta:'Explorer la ville', back:'Retour à Europe Explorer', tag:'VILLE THERMALE',
    imageAlt:'La longue façade à colonnades de la colonnade du Moulin à Karlovy Vary, conçue par Josef Zítek',
    storyTitle:'Une ville façonnée par ses sources',
    story:'Le cœur thermal se trouve dans les colonnades où les visiteurs goûtent les eaux minérales. La plus célèbre, la colonnade du Moulin, fut conçue par Josef Zítek ; sa façade néo-Renaissance abrite cinq sources et son attique est orné de douze statues allégoriques des mois. Traditions thermales, architecture et promenades donnent à la ville son caractère singulier.',
    factLabel:'Le saviez-vous ?',
    fact:'Karlovy Vary est l’une des onze villes thermales de sept pays européens inscrites ensemble sur la Liste du patrimoine mondial de l’UNESCO en 2021.'
  },
  it: {
    locale:'it_IT', title:'Karlovy Vary – città termale, colonnati e sorgenti minerali | Europe Explorer',
    description:'Scopri la storica città termale nella valle del Teplá, i suoi colonnati, le sorgenti minerali e il patrimonio UNESCO.',
    eyebrow:'CECHIA · BOEMIA OCCIDENTALE', kicker:'Dove l’architettura incontra le sorgenti termali',
    lead:'Karlovy Vary è nata attorno a sorgenti minerali calde nella valle del Teplá. Colonnati, parchi ed edifici eleganti ne definiscono ancora l’atmosfera termale.',
    hook:'Secondo la leggenda, alcuni membri del seguito di Carlo IV scoprirono qui la sorgente durante una battuta di caccia. Oggi Karlovy Vary fa parte del sito UNESCO Great Spa Towns of Europe.',
    support:'Esplora sulla mappa i colonnati, le sorgenti, i monumenti termali e gli altri luoghi della valle del Teplá.',
    cta:'Esplora la città', back:'Torna a Europe Explorer', tag:'CITTÀ TERMALE',
    imageAlt:'La lunga facciata colonnata del Colonnato del Mulino a Karlovy Vary, progettato da Josef Zítek',
    storyTitle:'Una città modellata dalle sue sorgenti',
    story:'Il cuore termale è formato dai colonnati, dove i visitatori assaggiano le acque minerali. Il più famoso, il Colonnato del Mulino, fu progettato da Josef Zítek; la facciata neorinascimentale ospita cinque sorgenti ed è coronata da dodici statue allegoriche dei mesi. Tradizioni termali, architettura e passeggiate danno a Karlovy Vary il suo carattere inconfondibile.',
    factLabel:'Lo sapevi?',
    fact:'Karlovy Vary è una delle undici città termali di sette paesi europei iscritte insieme nella Lista del Patrimonio Mondiale UNESCO nel 2021.'
  },
  nl: {
    locale:'nl_NL', title:'Karlovy Vary – kuuroord, colonnades en mineraalbronnen | Europe Explorer',
    description:'Ontdek de historische kuurstad in het dal van de Teplá, met haar colonnades, mineraalbronnen en UNESCO-erfgoed.',
    eyebrow:'TSJECHIË · WEST-BOHEMEN', kicker:'Waar architectuur en geneeskrachtige bronnen samenkomen',
    lead:'Karlovy Vary ontstond rond warme mineraalbronnen in het dal van de Teplá. Colonnades, parken en elegante gebouwen bepalen nog altijd de sfeer van de kuurstad.',
    hook:'Volgens de legende ontdekten leden van het gevolg van Karel IV de bron tijdens een jacht. Tegenwoordig maakt Karlovy Vary deel uit van het UNESCO-erfgoed Great Spa Towns of Europe.',
    support:'Ontdek op de kaart de colonnades, bronnen, kuurmonumenten en andere plekken in het dal van de Teplá.',
    cta:'Verken de stad', back:'Terug naar Europe Explorer', tag:'KUURSTAD',
    imageAlt:'De lange zuilengalerij van de Molencolonnade in Karlovy Vary, ontworpen door Josef Zítek',
    storyTitle:'Een stad gevormd door haar bronnen',
    story:'Het kuurhart bestaat uit colonnades waar bezoekers mineraalwater proeven. De bekendste, de Molencolonnade, is ontworpen door Josef Zítek; achter de neorenaissancegevel liggen vijf bronnen en op de attiek staan twaalf allegorische beelden van de maanden. Kuurtradities, architectuur en promenades geven Karlovy Vary zijn eigen karakter.',
    factLabel:'Wist je dat?',
    fact:'Karlovy Vary is een van elf kuursteden in zeven Europese landen die in 2021 gezamenlijk op de UNESCO-Werelderfgoedlijst zijn geplaatst.'
  }
}
const SUPPORTED = Object.keys(LANGS)
const PHOTO = {
  src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Mill_Colonnade_in_Karlovy_Vary.jpg/960px-Mill_Colonnade_in_Karlovy_Vary.jpg',
  filePage:'https://commons.wikimedia.org/wiki/File:Mill_Colonnade_in_Karlovy_Vary.jpg',
  author:'Mattsjc', license:'CC BY 4.0', licenseUrl:'https://creativecommons.org/licenses/by/4.0/'
}
function escapeHtml(value='') {
  return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char])
}
function mapUrl(lang) {
  const params = new URLSearchParams({view:'map',country:'CZ',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang})
  return '/?' + params.toString()
}
export async function onRequestGet({params}) {
  const lang = SUPPORTED.includes(String(params.lang || '').toLowerCase()) ? String(params.lang).toLowerCase() : null
  if (!lang) return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    {'@context':'https://schema.org','@type':'City','name':'Karlovy Vary','alternateName':['Karlsbad','Carlsbad'],'containedInPlace':{'@type':'AdministrativeArea','name':'Karlovy Vary Region'},'description':t.description,'url':canonical},
    {'@context':'https://schema.org','@type':'BreadcrumbList','itemListElement':[
      {'@type':'ListItem','position':1,'name':lang==='cs'?'Česko':lang==='de'?'Tschechien':lang==='en'?'Czechia':lang==='es'?'Chequia':lang==='fr'?'Tchéquie':lang==='it'?'Cechia':'Tsjechië','item':SITE+'/'+lang+'/places/czechia'},
      {'@type':'ListItem','position':2,'name':lang==='cs'?'Západní Čechy':lang==='de'?'Westböhmen':lang==='en'?'West Bohemia':lang==='es'?'Bohemia Occidental':lang==='fr'?'Bohême occidentale':lang==='it'?'Boemia occidentale':'West-Bohemen','item':SITE+'/'+lang+'/places/czechia/west-bohemia'},
      {'@type':'ListItem','position':3,'name':'Karlovy Vary','item':canonical}
    ]}
  ]
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><div class="crumb">${westBohemiaBreadcrumb(lang,'cz-karlovy-vary')}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Karlovy Vary</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="hook">${escapeHtml(t.hook)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<div class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="960" alt="${escapeHtml(t.imageAlt)}" fetchpriority="high"><p class="photo-credit">Photo: ${escapeHtml(PHOTO.author)} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(PHOTO.license)}</a></p></div>
</div></section>
<section class="story" aria-label="Karlovy Vary story"><article><h2>${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
<div class="explore">${await westBohemiaRelated(lang,'cz-karlovy-vary')}</div>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
