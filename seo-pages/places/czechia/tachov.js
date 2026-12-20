import { westBohemiaBreadcrumb, westBohemiaRelated } from '../../_lib/west-bohemia-navigation.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/tachov'
const CENTER = { lat: '49.7950', lon: '12.6335', zoom: '17' }
const LANGS = {
  cs: {
    locale:'cs_CZ', title:'Tachov – královské město s gotickými hradbami a jízdárnou Světce | Europe Explorer',
    description:'Poznejte Tachov: královské město s mimořádně zachovanými středověkými hradbami, gotickým kostelem a monumentální jízdárnou ve Světcích.',
    kicker:'Královské město, které si uchovalo středověké hradby',
    lead:'Tachovské historické jádro dodnes obepínají pozoruhodné úseky hradeb ze 14. století. Jen kousek za městem pak stojí monumentální jízdárna, která má v evropském měřítku výjimečné postavení.',
    hook:'Tachov založil Přemysl Otakar II. v 70. letech 13. století jako jedno z královských měst na důležité cestě mezi Prahou a Norimberkem. První písemná zmínka pochází z roku 1285. Už kolem roku 1300 začalo vznikat městské opevnění, které patří k nejlépe dochovaným v Česku. Původní okruh tvořila kamenná hradba zesílená 26 hranolovými věžemi; dodnes se zachovalo 21 věží nebo jejich fragmentů. Historickému centru dominuje trojlodní kostel Nanebevzetí Panny Marie, vystavěný ve druhé polovině 14. století. Jeho vznik je spojován s dobou Karla IV. a s významem Tachova jako královského města. Na někdejší hrad navázal dnešní zámek, přestavěný do klasicistní podoby na konci 18. století. Největší překvapení ale čeká asi dva a půl kilometru západně od centra, v osadě Světce. Windischgrätzova jízdárna vznikla v letech 1858–1862 jako mimořádně promyšlená stavba, která pod jednou střechou spojovala stáje, kovárnu, technické zázemí i reprezentační prostory. Po desetiletích chátrání jí hrozila demolice, ale město ji postupně zachránilo a po rozsáhlé obnově ji v roce 2024 znovu otevřelo veřejnosti. Je největší jízdárnou v Česku a druhou největší ve střední Evropě po vídeňské Španělské dvorní jízdárně.',
    factLabel:'Věděli jste?', fact:'Z původních 26 hradebních věží se v Tachově dochovalo 21, alespoň ve fragmentech. Samotné městské opevnění vznikalo už kolem roku 1300.',
    support:'Na mapě Europe Exploreru můžete prozkoumat historické centrum, hradby, zámek i cestu k jízdárně ve Světcích.',
    cta:'Prozkoumat Tachov na mapě', back:'Zpět na Europe Explorer',
    imageAlt:'Náměstí Republiky v Tachově s kostelem Nanebevzetí Panny Marie'
  },
  de: {
    locale:'de_DE', title:'Tachov – Königsstadt mit mittelalterlicher Stadtmauer und Reithalle Světce | Europe Explorer',
    description:'Entdecken Sie Tachov: eine Königsstadt mit außergewöhnlich gut erhaltenen mittelalterlichen Mauern, gotischer Kirche und monumentaler Reithalle in Světce.',
    kicker:'Eine Königsstadt mit erhaltenen mittelalterlichen Mauern',
    lead:'Teile der Stadtbefestigung aus dem 14. Jahrhundert umschließen bis heute die historische Altstadt von Tachov. Etwas außerhalb erhebt sich eine monumentale Reithalle von europäischem Rang.',
    hook:'Tachov wurde in den 1270er-Jahren von Přemysl Otakar II. als Königsstadt an einer wichtigen Straße zwischen Prag und Nürnberg gegründet. Die erste schriftliche Erwähnung stammt aus dem Jahr 1285. Um 1300 begann der Bau der Stadtbefestigung, die zu den am besten erhaltenen in Tschechien zählt. Der ursprüngliche Mauerring war mit 26 rechteckigen Türmen verstärkt; 21 Türme oder ihre Fragmente sind bis heute erhalten. Das historische Zentrum wird von der dreischiffigen Kirche Mariä Himmelfahrt geprägt, die in der zweiten Hälfte des 14. Jahrhunderts errichtet wurde. Ihre Entstehung fällt in die Zeit Karls IV., als Tachov eine bedeutende königliche Stadt war. An die Stelle der mittelalterlichen Burg trat das heutige Schloss, das Ende des 18. Jahrhunderts klassizistisch umgebaut wurde. Eine besondere Überraschung wartet etwa zweieinhalb Kilometer westlich des Zentrums im Ortsteil Světce. Die Windischgrätz-Reithalle entstand zwischen 1858 und 1862 als außergewöhnlich durchdachtes Bauwerk: Unter einem Dach vereinte sie Stallungen, Schmiede, technische Räume und repräsentative Bereiche. Nach Jahrzehnten des Verfalls drohte ihr der Abriss. Die Stadt rettete das Gebäude Schritt für Schritt; nach umfassender Restaurierung wurde es 2024 wieder für Besucher geöffnet. Es ist die größte Reithalle Tschechiens und nach der Spanischen Hofreitschule in Wien die zweitgrößte Mitteleuropas.',
    factLabel:'Schon gewusst?', fact:'Von den ursprünglich 26 Türmen der Stadtmauer sind in Tachov 21 erhalten geblieben – zumindest als Fragmente. Die Befestigung entstand bereits um 1300.',
    support:'Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, die Stadtmauer, das Schloss und den Weg zur Reithalle in Světce.',
    cta:'Tachov auf der Karte entdecken', back:'Zurück zu Europe Explorer',
    imageAlt:'Der Platz der Republik in Tachov mit der Mariä-Himmelfahrt-Kirche'
  },
  en: {
    locale:'en_US', title:'Tachov – a royal town with medieval walls and the Světce riding hall | Europe Explorer',
    description:'Discover Tachov, a royal town with remarkably preserved medieval walls, a Gothic church and the monumental riding hall at Světce.',
    kicker:'A royal town that still wears its medieval walls',
    lead:'Remarkable stretches of 14th-century fortifications still frame Tachov’s historic centre. Just beyond town stands a monumental riding hall with a remarkable place in Central European architecture.',
    hook:'Tachov was founded by Přemysl Otakar II in the 1270s as a royal town on an important route between Prague and Nuremberg. Its first written record dates from 1285. Around 1300, construction began on the town’s fortifications, now among the best-preserved medieval walls in Czechia. The original circuit was reinforced by 26 rectangular towers; 21 towers or their remains have survived. The historic centre is dominated by the three-aisled Church of the Assumption of the Virgin Mary, built in the second half of the 14th century. Its construction belongs to the era of Charles IV, when Tachov was an important royal town. The present château stands on the site of the earlier castle and was remodelled in the Neoclassical style at the end of the 18th century. One of the area’s most surprising landmarks lies about 2.5 kilometres west of the centre, in the settlement of Světce. The Windischgrätz riding hall was built between 1858 and 1862 as an unusually sophisticated complex, bringing stables, a forge, service rooms and elegant visitor spaces together under one roof. After decades of neglect it faced demolition, but the town gradually rescued it and reopened it to the public in 2024 following extensive restoration. It is the largest riding hall in Czechia and the second largest in Central Europe, after Vienna’s Spanish Riding School.',
    factLabel:'Did you know?', fact:'Of the original 26 defensive towers, 21 have survived in Tachov, at least in fragmentary form. The town’s fortifications began to take shape around 1300.',
    support:'Explore Tachov’s historic centre, medieval walls, château and the route to the riding hall at Světce on the Europe Explorer map.',
    cta:'Explore Tachov on the map', back:'Back to Europe Explorer',
    imageAlt:'Republic Square in Tachov with the Church of the Assumption of the Virgin Mary'
  },
  es: {
    locale:'es_ES', title:'Tachov – ciudad real con murallas medievales y la escuela ecuestre de Světce | Europe Explorer',
    description:'Descubre Tachov, una antigua ciudad real con murallas medievales excepcionalmente conservadas, una iglesia gótica y la monumental escuela ecuestre de Světce.',
    kicker:'Una ciudad real que conserva sus murallas medievales',
    lead:'Tramos notables de las fortificaciones del siglo XIV todavía rodean el centro histórico de Tachov. A las afueras se alza una monumental escuela ecuestre de gran importancia en Europa Central.',
    hook:'Tachov fue fundada por Přemysl Otakar II en la década de 1270 como ciudad real en una importante ruta entre Praga y Núremberg. Su primera mención escrita data de 1285. Hacia 1300 comenzó la construcción de las fortificaciones, hoy entre las murallas medievales mejor conservadas de Chequia. El recinto original estaba reforzado por 26 torres rectangulares; se conservan 21 torres o sus restos. El centro histórico está dominado por la iglesia de tres naves de la Asunción de la Virgen María, construida en la segunda mitad del siglo XIV. Su origen corresponde a la época de Carlos IV, cuando Tachov era una importante ciudad real. El actual palacio ocupa el lugar del antiguo castillo y fue transformado al estilo neoclásico a finales del siglo XVIII. Una sorpresa espera a unos 2,5 kilómetros al oeste del centro, en el pequeño asentamiento de Světce. La escuela ecuestre de los Windischgrätz se construyó entre 1858 y 1862 como un complejo extraordinariamente avanzado que reunía bajo un mismo techo establos, herrería, dependencias técnicas y espacios representativos. Tras décadas de abandono estuvo a punto de ser demolida, pero el municipio logró salvarla y, después de una amplia restauración, volvió a abrir al público en 2024. Es la mayor escuela ecuestre de Chequia y la segunda de Europa Central, después de la Escuela Española de Equitación de Viena.',
    factLabel:'¿Sabías que…?', fact:'De las 26 torres originales de las murallas de Tachov se conservan 21, al menos parcialmente. La construcción de las fortificaciones comenzó hacia 1300.',
    support:'Explora en el mapa de Europe Explorer el centro histórico, las murallas, el palacio y el camino hacia la escuela ecuestre de Světce.',
    cta:'Explorar Tachov en el mapa', back:'Volver a Europe Explorer',
    imageAlt:'La plaza de la República de Tachov con la iglesia de la Asunción de la Virgen María'
  },
  fr: {
    locale:'fr_FR', title:'Tachov – cité royale aux remparts médiévaux et au manège de Světce | Europe Explorer',
    description:'Découvrez Tachov, ancienne cité royale aux remparts médiévaux remarquablement conservés, à l’église gothique et au monumental manège de Světce.',
    kicker:'Une cité royale qui a gardé ses remparts médiévaux',
    lead:'De remarquables vestiges des fortifications du XIVe siècle entourent encore le centre historique de Tachov. À proximité se dresse un manège monumental exceptionnel en Europe centrale.',
    hook:'Tachov fut fondée par Přemysl Otakar II dans les années 1270 comme ville royale sur un axe important entre Prague et Nuremberg. Sa première mention écrite date de 1285. Vers 1300 commença la construction des fortifications, aujourd’hui parmi les remparts médiévaux les mieux conservés de Tchéquie. L’enceinte d’origine était renforcée par 26 tours quadrangulaires ; 21 tours ou fragments subsistent. Le centre historique est dominé par l’église à trois nefs de l’Assomption de la Vierge, construite dans la seconde moitié du XIVe siècle. Sa construction remonte à l’époque de Charles IV, lorsque Tachov était une importante ville royale. Le château actuel occupe l’emplacement de l’ancien château fort et fut remanié dans le style néoclassique à la fin du XVIIIe siècle. Une surprise attend les visiteurs à environ 2,5 kilomètres à l’ouest du centre, dans le hameau de Světce. Le manège des Windischgrätz fut construit entre 1858 et 1862 comme un ensemble remarquablement conçu réunissant sous un même toit écuries, forge, locaux techniques et espaces de réception. Après des décennies d’abandon, sa démolition fut envisagée ; la ville l’a finalement sauvé et, après une vaste restauration, l’a rouvert au public en 2024. C’est le plus grand manège de Tchéquie et le deuxième d’Europe centrale, après l’École espagnole d’équitation de Vienne.',
    factLabel:'Le saviez-vous ?', fact:'Sur les 26 tours d’origine des remparts de Tachov, 21 sont encore visibles, au moins sous forme de vestiges. La construction des fortifications a commencé vers 1300.',
    support:'Explorez sur la carte Europe Explorer le centre historique, les remparts, le château et le chemin vers le manège de Světce.',
    cta:'Explorer Tachov sur la carte', back:'Retour à Europe Explorer',
    imageAlt:'La place de la République à Tachov avec l’église de l’Assomption de la Vierge'
  },
  it: {
    locale:'it_IT', title:'Tachov – città reale con mura medievali e maneggio di Světce | Europe Explorer',
    description:'Scopri Tachov, antica città reale con mura medievali eccezionalmente conservate, una chiesa gotica e il monumentale maneggio di Světce.',
    kicker:'Una città reale che conserva le sue mura medievali',
    lead:'Tratti notevoli delle fortificazioni del XIV secolo circondano ancora il centro storico di Tachov. Poco fuori città si trova un maneggio monumentale di eccezionale importanza per l’Europa centrale.',
    hook:'Tachov fu fondata da Přemysl Otakar II negli anni Settanta del Duecento come città reale lungo un’importante via tra Praga e Norimberga. La prima menzione scritta risale al 1285. Intorno al 1300 iniziò la costruzione delle fortificazioni, oggi tra le cinte murarie medievali meglio conservate della Cechia. Il circuito originario era rinforzato da 26 torri quadrangolari; ne rimangono 21, intere o in frammenti. Il centro storico è dominato dalla chiesa a tre navate dell’Assunzione della Vergine Maria, costruita nella seconda metà del XIV secolo. La sua origine risale all’epoca di Carlo IV, quando Tachov era un’importante città reale. L’attuale castello sorge sul sito della precedente fortezza e fu trasformato in stile neoclassico alla fine del XVIII secolo. Una sorpresa attende a circa 2,5 chilometri a ovest del centro, nella località di Světce. Il maneggio dei Windischgrätz fu costruito tra il 1858 e il 1862 come complesso straordinariamente funzionale, con scuderie, fucina, locali di servizio e spazi di rappresentanza riuniti sotto lo stesso tetto. Dopo decenni di abbandono rischiò la demolizione, ma la città lo salvò gradualmente e, dopo un importante restauro, lo riaprì al pubblico nel 2024. È il più grande maneggio della Cechia e il secondo dell’Europa centrale, dopo la Scuola di equitazione spagnola di Vienna.',
    factLabel:'Lo sapevi?', fact:'Delle 26 torri originarie delle mura di Tachov, 21 sono ancora conservate, almeno in parte. La costruzione delle fortificazioni iniziò intorno al 1300.',
    support:'Esplora sulla mappa di Europe Explorer il centro storico, le mura, il castello e il percorso verso il maneggio di Světce.',
    cta:'Esplora Tachov sulla mappa', back:'Torna a Europe Explorer',
    imageAlt:'Piazza della Repubblica a Tachov con la chiesa dell’Assunzione della Vergine Maria'
  },
  nl: {
    locale:'nl_NL', title:'Tachov – koningsstad met middeleeuwse stadsmuren en de manege van Světce | Europe Explorer',
    description:'Ontdek Tachov: een voormalige koningsstad met uitzonderlijk goed bewaarde middeleeuwse muren, een gotische kerk en de monumentale manege van Světce.',
    kicker:'Een koningsstad die haar middeleeuwse muren behield',
    lead:'Opvallende delen van de veertiende-eeuwse stadsverdediging omsluiten nog altijd het historische centrum van Tachov. Net buiten de stad staat een monumentale manege met een bijzondere plaats in Midden-Europa.',
    hook:'Tachov werd in de jaren 1270 gesticht door Přemysl Otakar II als koningsstad aan een belangrijke route tussen Praag en Neurenberg. De eerste schriftelijke vermelding dateert uit 1285. Rond 1300 begon de bouw van de stadsverdediging, die tegenwoordig tot de best bewaarde middeleeuwse muren van Tsjechië behoort. De oorspronkelijke ring werd versterkt met 26 rechthoekige torens; 21 torens of restanten daarvan zijn bewaard gebleven. Het historische centrum wordt gedomineerd door de driebeukige kerk van Maria-Tenhemelopneming, gebouwd in de tweede helft van de veertiende eeuw. De bouw stamt uit de tijd van Karel IV, toen Tachov een belangrijke koningsstad was. Het huidige kasteel staat op de plek van het vroegere burchtcomplex en kreeg aan het einde van de achttiende eeuw zijn classicistische vorm. Een bijzondere verrassing ligt ongeveer 2,5 kilometer ten westen van het centrum, in het gehucht Světce. De manege van de familie Windischgrätz werd tussen 1858 en 1862 gebouwd als een uitzonderlijk doordacht complex waarin stallen, smederij, technische ruimten en representatieve vertrekken onder één dak waren samengebracht. Na tientallen jaren van verval dreigde sloop, maar de stad redde het gebouw stap voor stap. Na een omvangrijke restauratie ging het in 2024 weer open voor bezoekers. Het is de grootste manege van Tsjechië en de op één na grootste van Midden-Europa, na de Spaanse Rijschool in Wenen.',
    factLabel:'Wist je dat?', fact:'Van de oorspronkelijke 26 verdedigingstorens zijn er in Tachov 21 bewaard gebleven, ten minste als fragment. De bouw van de stadsmuren begon rond 1300.',
    support:'Ontdek op de Europe Explorer-kaart het historische centrum, de stadsmuren, het kasteel en de route naar de manege in Světce.',
    cta:'Ontdek Tachov op de kaart', back:'Terug naar Europe Explorer',
    imageAlt:'Het Plein van de Republiek in Tachov met de Maria-Tenhemelopnemingkerk'
  }
}
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Impression_from_Tachov_%284%29.jpg/960px-Impression_from_Tachov_%284%29.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Impression_from_Tachov_(4).jpg',
  author: 'MOs810',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const SUPPORTED = Object.keys(LANGS)
function escapeHtml(value = '') { return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]) }
function mapUrl(lang) { const params = new URLSearchParams({ view:'map', country:'CZ', lat:CENTER.lat, lon:CENTER.lon, zoom:CENTER.zoom, lang }); return '/?' + params.toString() }

export async function onRequestGet({ params }) {
  const lang = SUPPORTED.includes(String(params.lang || '').toLowerCase()) ? String(params.lang).toLowerCase() : null
  if (!lang) return new Response('Not found', { status:404, headers:{'content-type':'text/plain; charset=utf-8'} })
  const t = LANGS[lang], canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context':'https://schema.org', '@type':'City', name:'Tachov', alternateName:['Tachau'], containedInPlace:{'@type':'AdministrativeArea',name:'Plzeň Region'}, description:t.description, url:canonical },
    { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:[
      {'@type':'ListItem',position:1,name:t.eyebrow?.split(' · ')[0] || 'Czechia',item:SITE+'/'+lang+'/places/czechia'},
      {'@type':'ListItem',position:2,name:lang==='cs'?'Západní Čechy':lang==='de'?'Westböhmen':lang==='en'?'West Bohemia':lang==='es'?'Bohemia Occidental':lang==='fr'?'Bohême occidentale':lang==='it'?'Boemia occidentale':'West-Bohemen',item:SITE+'/'+lang+'/places/czechia/west-bohemia'},
      {'@type':'ListItem',position:3,name:'Tachov',item:canonical}
    ]}
  ]
  const relatedHtml = await westBohemiaRelated(lang, 'cz-tachov')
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
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow{margin-bottom:26px}.eyebrow a{color:#f2a65a;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="eyebrow">${westBohemiaBreadcrumb(lang,'cz-tachov')}</div><div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Tachov</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure><img class="hero-photo" src="${PHOTO.src}" width="960" height="720" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.kicker)}</h2><p>${escapeHtml(t.hook)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${relatedHtml}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer></div></body></html>`
  return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
