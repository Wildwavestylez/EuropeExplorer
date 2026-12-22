import { westBohemiaBreadcrumb, westBohemiaRelated } from '../../_lib/west-bohemia-navigation.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/plasy'
const CENTER = { lat: '49.934548', lon: '13.390104', zoom: '17' }
const LANGS = {
  cs: {
    locale: 'cs_CZ', title: 'Plasy – cisterciácký klášter postavený na vodě | Europe Explorer',
    description: 'Objevte Plasy a unikátní klášter Santiniho, jehož monumentální konvent stojí na tisících dubových pilotů trvale ponořených ve vodě.',
    eyebrow: 'ČESKO · ZÁPADNÍ ČECHY', kicker: 'Klášter, který musí zůstat ve vodě',
    lead: 'V údolí řeky Střely severně od Plzně stojí jeden z nejpozoruhodnějších barokních klášterních areálů v Česku. Jeho monumentální konvent spočívá na tisících dubových pilotů, které chrání voda.',
    hook: 'Příběh Plas začal roku 1144, kdy kníže Vladislav II. založil první panovnický cisterciácký klášter v Čechách. Mniši si vybrali údolí řeky Střely, jehož mokřinaté podloží se později stalo zároveň největší stavební výzvou i zdrojem technické jedinečnosti celého areálu. Po husitských válkách a dlouhém období úpadku přišla po třicetileté válce velká barokní obnova. Opat Evžen Tyttl povolal na počátku 18. století architekta Jana Blažeje Santiniho-Aichela, který navrhl nový monumentální konvent. Stavěl se v letech 1711–1740 a po Santiniho smrti jej dokončil Kilián Ignác Dientzenhofer. Základy budovy tvoří přibližně 5 100 dubových pilotů spojených dubovým roštem. Celý systém musí zůstávat pod hladinou: kdyby dřevo vyschlo, začalo by podléhat hnilobě. Voda proto není jen okolním živlem, ale podmínkou samotné existence stavby. Klášter byl zrušen roku 1785 a v roce 1826 jej koupil kancléř Klement Václav Lothar Metternich, který si z někdejší prelatury vytvořil rezidenci. Je zde také pohřben. Dnes je areál národní kulturní památkou a od roku 2024 nese jako součást evropských cisterciáckých krajin označení European Heritage Label.',
    factLabel: 'Věděli jste?', fact: 'Pod konventem je přibližně 5 100 dubových pilotů. Důmyslný vodní a vzduchový systém udržuje podmínky, díky nimž mohou dřevěné základy přežít po staletí.',
    support: 'Na mapě Europe Exploreru můžete prozkoumat klášterní areál, historické Plasy i místa v údolí řeky Střely.',
    cta: 'Prozkoumat Plasy na mapě', back: 'Zpět na Europe Explorer',
    imageAlt: 'Barokní cisterciácký klášter Plasy v údolí řeky Střely'
  },
  de: {
    locale: 'de_DE', title: 'Plasy – das auf Eichenpfählen im Wasser errichtete Zisterzienserkloster | Europe Explorer',
    description: 'Entdecken Sie Plasy und das einzigartige Kloster von Santini, dessen monumentaler Konvent auf Tausenden ständig unter Wasser stehenden Eichenpfählen ruht.',
    eyebrow: 'TSCHECHIEN · WESTBÖHMEN', kicker: 'Ein Kloster, das im Wasser stehen muss',
    lead: 'Im Tal der Střela nördlich von Pilsen erhebt sich eine der bemerkenswertesten Barockklosteranlagen Tschechiens. Ihr monumentaler Konvent ruht auf Tausenden Eichenpfählen, die vom Wasser geschützt werden.',
    hook: 'Die Geschichte von Plasy begann 1144, als Fürst Vladislav II. das erste königliche Zisterzienserkloster Böhmens gründete. Die Mönche wählten das Tal der Střela – dessen sumpfiger Untergrund später zur größten baulichen Herausforderung und zugleich zum Ursprung der technischen Besonderheit der Anlage wurde. Nach den Hussitenkriegen und einer langen Zeit des Niedergangs begann nach dem Dreißigjährigen Krieg ein umfassender barocker Wiederaufbau. Anfang des 18. Jahrhunderts berief Abt Evžen Tyttl den Architekten Johann Blasius Santini-Aichl, der den monumentalen neuen Konvent entwarf. Er entstand zwischen 1711 und 1740 und wurde nach Santinis Tod von Kilian Ignaz Dientzenhofer vollendet. Das Fundament besteht aus rund 5.100 Eichenpfählen, die durch einen Eichenrost verbunden sind. Das gesamte System muss unter Wasser bleiben: Würde das Holz austrocknen, begänne es zu verrotten. Wasser ist hier also nicht nur Teil der Landschaft, sondern Voraussetzung für den Bestand des Gebäudes. 1785 wurde das Kloster aufgehoben; 1826 kaufte Staatskanzler Klemens Wenzel Lothar von Metternich die Anlage und machte aus der ehemaligen Prälatur eine Residenz. Er ist auch hier begraben. Heute ist das Areal ein nationales Kulturdenkmal und trägt seit 2024 als Teil der europäischen Zisterzienserlandschaften das Europäische Kulturerbe-Siegel.',
    factLabel: 'Schon gewusst?', fact: 'Unter dem Konvent stehen rund 5.100 Eichenpfähle. Ein ausgeklügeltes Wasser- und Luftsystem erhält die Bedingungen, unter denen die hölzernen Fundamente Jahrhunderte überdauern können.',
    support: 'Entdecken Sie auf der Europe-Explorer-Karte die Klosteranlage, den historischen Ort Plasy und das Tal der Střela.',
    cta: 'Plasy auf der Karte entdecken', back: 'Zurück zu Europe Explorer',
    imageAlt: 'Barocke Zisterzienserklosteranlage Plasy im Tal der Střela'
  },
  en: {
    locale: 'en_US', title: 'Plasy – the Cistercian monastery built on oak piles in water | Europe Explorer',
    description: 'Discover Plasy and Santini’s remarkable monastery, whose monumental convent stands on thousands of oak piles kept permanently underwater.',
    eyebrow: 'CZECHIA · WEST BOHEMIA', kicker: 'The monastery that must stand in water',
    lead: 'In the valley of the Střela River, north of Plzeň, stands one of Czechia’s most remarkable Baroque monastic complexes. Its monumental convent rests on thousands of oak piles protected by water.',
    hook: 'The story of Plasy began in 1144, when Prince Vladislav II founded the first royal Cistercian monastery in Bohemia. The monks settled in the valley of the Střela River, where the marshy ground would later become both the greatest construction challenge and the source of the complex’s extraordinary engineering. After the Hussite Wars and a long period of decline, a major Baroque rebuilding campaign began following the Thirty Years’ War. In the early eighteenth century, Abbot Evžen Tyttl invited the architect Jan Blažej Santini-Aichel to design a monumental new convent. Built between 1711 and 1740, it was completed after Santini’s death by Kilián Ignác Dientzenhofer. Its foundations consist of approximately 5,100 oak piles joined by an oak beam grid. The system must remain underwater: if the timber dried out, it would begin to rot. Water is therefore not merely part of the setting; it is essential to the building’s survival. The monastery was dissolved in 1785, and in 1826 Chancellor Klemens von Metternich acquired the estate, turning the former prelature into a family residence. He is also buried here. Today the complex is a Czech national cultural monument and, since 2024, has carried the European Heritage Label as part of the European Cistercian Landscapes.',
    factLabel: 'Did you know?', fact: 'The convent stands on around 5,100 oak piles. A carefully designed water and air system maintains the conditions that allow its wooden foundations to survive for centuries.',
    support: 'Explore the monastery grounds, historic Plasy and places along the Střela valley on the Europe Explorer map.',
    cta: 'Explore Plasy on the map', back: 'Back to Europe Explorer',
    imageAlt: 'The Baroque Cistercian monastery of Plasy in the Střela River valley'
  },
  es: {
    locale: 'es_ES', title: 'Plasy – el monasterio cisterciense construido sobre pilotes de roble bajo el agua | Europe Explorer',
    description: 'Descubre Plasy y el singular monasterio de Santini, cuyo monumental convento se apoya sobre miles de pilotes de roble que deben permanecer sumergidos.',
    eyebrow: 'CHEQUIA · BOHEMIA OCCIDENTAL', kicker: 'El monasterio que necesita permanecer bajo el agua',
    lead: 'En el valle del río Střela, al norte de Plzeň, se alza uno de los conjuntos monásticos barrocos más extraordinarios de Chequia. Su monumental convento descansa sobre miles de pilotes de roble protegidos por el agua.',
    hook: 'La historia de Plasy comenzó en 1144, cuando el príncipe Vladislav II fundó el primer monasterio cisterciense de fundación real en Bohemia. Los monjes eligieron el valle del Střela, cuyo terreno pantanoso acabaría convirtiéndose tanto en el mayor reto constructivo como en el origen de la singularidad técnica del conjunto. Tras las guerras husitas y un largo periodo de decadencia, después de la Guerra de los Treinta Años comenzó una gran reconstrucción barroca. A principios del siglo XVIII, el abad Evžen Tyttl llamó al arquitecto Jan Blažej Santini-Aichel para diseñar un nuevo convento monumental. La obra se desarrolló entre 1711 y 1740 y, tras la muerte de Santini, fue terminada por Kilián Ignác Dientzenhofer. Los cimientos están formados por unos 5.100 pilotes de roble unidos mediante una estructura de vigas del mismo material. Todo el sistema debe permanecer bajo el agua: si la madera se secara, empezaría a pudrirse. El agua no es aquí solo parte del paisaje, sino una condición indispensable para la conservación del edificio. El monasterio fue suprimido en 1785 y en 1826 el canciller Klemens von Metternich adquirió el conjunto y convirtió la antigua prelatura en residencia familiar. También está enterrado aquí. Hoy el recinto es monumento cultural nacional checo y, desde 2024, forma parte del Itinerario Cultural Europeo de los Paisajes Cistercienses con el Sello de Patrimonio Europeo.',
    factLabel: '¿Sabías que…?', fact: 'El convento se apoya sobre unos 5.100 pilotes de roble. Un ingenioso sistema de agua y ventilación mantiene las condiciones necesarias para conservar sus cimientos de madera durante siglos.',
    support: 'Explora en el mapa de Europe Explorer el monasterio, el casco histórico de Plasy y el valle del río Střela.',
    cta: 'Explorar Plasy en el mapa', back: 'Volver a Europe Explorer',
    imageAlt: 'El monasterio cisterciense barroco de Plasy en el valle del río Střela'
  },
  fr: {
    locale: 'fr_FR', title: 'Plasy – le monastère cistercien construit sur des pilotis de chêne immergés | Europe Explorer',
    description: 'Découvrez Plasy et le remarquable monastère de Santini, dont le couvent monumental repose sur des milliers de pilotis de chêne maintenus sous l’eau.',
    eyebrow: 'TCHÉQUIE · BOHÊME OCCIDENTALE', kicker: 'Le monastère qui doit rester dans l’eau',
    lead: 'Dans la vallée de la Střela, au nord de Plzeň, se dresse l’un des ensembles monastiques baroques les plus remarquables de Tchéquie. Son couvent monumental repose sur des milliers de pilotis de chêne protégés par l’eau.',
    hook: 'L’histoire de Plasy commence en 1144, lorsque le prince Vladislav II fonde le premier monastère cistercien royal de Bohême. Les moines s’installent dans la vallée de la Střela, dont le sol marécageux deviendra à la fois le principal défi de construction et l’origine de la singularité technique du site. Après les guerres hussites et une longue période de déclin, une grande reconstruction baroque commence après la guerre de Trente Ans. Au début du XVIIIe siècle, l’abbé Evžen Tyttl fait appel à l’architecte Jan Blažej Santini-Aichel pour concevoir un nouveau couvent monumental. Édifié entre 1711 et 1740, il est achevé après la mort de Santini par Kilián Ignác Dientzenhofer. Ses fondations reposent sur environ 5 100 pilotis de chêne reliés par une grille de poutres en chêne. L’ensemble doit rester sous l’eau : si le bois séchait, il commencerait à pourrir. L’eau n’est donc pas seulement un élément du paysage, mais une condition indispensable à la conservation du bâtiment. Le monastère est supprimé en 1785 ; en 1826, le chancelier Klemens von Metternich acquiert le domaine et transforme l’ancienne prélature en résidence familiale. Il est également enterré sur place. Aujourd’hui, le site est un monument culturel national tchèque et porte depuis 2024 le Label du patrimoine européen dans le cadre des paysages cisterciens européens.',
    factLabel: 'Le saviez-vous ?', fact: 'Le couvent repose sur environ 5 100 pilotis de chêne. Un ingénieux système d’eau et de circulation d’air maintient les conditions nécessaires à la conservation de ses fondations en bois.',
    support: 'Explorez sur la carte Europe Explorer le monastère, le centre historique de Plasy et la vallée de la Střela.',
    cta: 'Explorer Plasy sur la carte', back: 'Retour à Europe Explorer',
    imageAlt: 'Le monastère cistercien baroque de Plasy dans la vallée de la Střela'
  },
  it: {
    locale: 'it_IT', title: 'Plasy – il monastero cistercense costruito su pali di quercia immersi nell’acqua | Europe Explorer',
    description: 'Scopri Plasy e lo straordinario monastero di Santini, il cui convento monumentale poggia su migliaia di pali di quercia mantenuti costantemente sott’acqua.',
    eyebrow: 'CECHIA · BOEMIA OCCIDENTALE', kicker: 'Il monastero che deve restare nell’acqua',
    lead: 'Nella valle del fiume Střela, a nord di Plzeň, sorge uno dei complessi monastici barocchi più sorprendenti della Cechia. Il suo convento monumentale poggia su migliaia di pali di quercia protetti dall’acqua.',
    hook: 'La storia di Plasy inizia nel 1144, quando il principe Vladislav II fondò il primo monastero cistercense di fondazione regia in Boemia. I monaci scelsero la valle dello Střela, il cui terreno paludoso sarebbe diventato sia la maggiore sfida costruttiva sia l’origine della straordinaria soluzione tecnica del complesso. Dopo le guerre hussite e un lungo periodo di declino, in seguito alla guerra dei Trent’anni ebbe inizio una grande ricostruzione barocca. All’inizio del XVIII secolo l’abate Evžen Tyttl chiamò l’architetto Jan Blažej Santini-Aichel per progettare un nuovo convento monumentale. Costruito tra il 1711 e il 1740, fu completato dopo la morte di Santini da Kilián Ignác Dientzenhofer. Le fondamenta sono composte da circa 5.100 pali di quercia collegati da una griglia di travi dello stesso legno. L’intero sistema deve rimanere sott’acqua: se il legno si asciugasse, inizierebbe a marcire. L’acqua non è quindi soltanto parte del paesaggio, ma una condizione essenziale per la sopravvivenza dell’edificio. Il monastero fu soppresso nel 1785 e nel 1826 il cancelliere Klemens von Metternich acquistò la proprietà, trasformando l’antica prelatura in residenza di famiglia. Qui si trova anche la sua tomba. Oggi il complesso è monumento culturale nazionale ceco e dal 2024 porta il Marchio del patrimonio europeo nell’ambito dei paesaggi cistercensi europei.',
    factLabel: 'Lo sapevi?', fact: 'Il convento poggia su circa 5.100 pali di quercia. Un ingegnoso sistema idrico e di ventilazione mantiene le condizioni che permettono alle fondamenta lignee di durare per secoli.',
    support: 'Esplora sulla mappa di Europe Explorer il monastero, il centro storico di Plasy e la valle dello Střela.',
    cta: 'Esplora Plasy sulla mappa', back: 'Torna a Europe Explorer',
    imageAlt: 'Il monastero cistercense barocco di Plasy nella valle del fiume Střela'
  },
  nl: {
    locale: 'nl_NL', title: 'Plasy – het cisterciënzerklooster op eiken palen onder water | Europe Explorer',
    description: 'Ontdek Plasy en het bijzondere klooster van Santini, waarvan het monumentale convent rust op duizenden eiken palen die voortdurend onder water moeten blijven.',
    eyebrow: 'TSJECHIË · WEST-BOHEMEN', kicker: 'Het klooster dat in het water moet blijven staan',
    lead: 'In het dal van de Střela, ten noorden van Plzeň, staat een van de opmerkelijkste barokke kloostercomplexen van Tsjechië. Het monumentale convent rust op duizenden eiken palen die door het water worden beschermd.',
    hook: 'Het verhaal van Plasy begon in 1144, toen vorst Vladislav II het eerste koninklijk gestichte cisterciënzerklooster in Bohemen oprichtte. De monniken vestigden zich in het dal van de Střela, waar de drassige bodem later zowel de grootste bouwkundige uitdaging als de oorsprong van de bijzondere techniek zou blijken. Na de Hussietenoorlogen en een lange periode van verval begon na de Dertigjarige Oorlog een grote barokke vernieuwing. Abt Evžen Tyttl haalde aan het begin van de achttiende eeuw architect Jan Blažej Santini-Aichel naar Plasy om een nieuw monumentaal convent te ontwerpen. Het werd tussen 1711 en 1740 gebouwd en na Santini’s dood voltooid door Kilián Ignác Dientzenhofer. De fundering bestaat uit ongeveer 5.100 eiken palen die met een rooster van eiken balken zijn verbonden. Het hele systeem moet onder water blijven: zodra het hout uitdroogt, begint het te rotten. Water is hier dus niet alleen onderdeel van het landschap, maar een voorwaarde voor het voortbestaan van het gebouw. Het klooster werd in 1785 opgeheven. In 1826 kocht kanselier Klemens von Metternich het complex en maakte van de voormalige prelatuur een familieresidentie. Hij ligt hier ook begraven. Tegenwoordig is het complex een Tsjechisch nationaal cultuurmonument en draagt het sinds 2024, als onderdeel van de Europese cisterciënzerlandschappen, het Europees Erfgoedlabel.',
    factLabel: 'Wist je dat?', fact: 'Het convent staat op ongeveer 5.100 eiken palen. Een ingenieus water- en luchtcirculatiesysteem houdt de omstandigheden in stand waardoor de houten fundering eeuwenlang kan meegaan.',
    support: 'Ontdek op de Europe Explorer-kaart het kloostercomplex, het historische Plasy en het dal van de Střela.',
    cta: 'Ontdek Plasy op de kaart', back: 'Terug naar Europe Explorer',
    imageAlt: 'Het barokke cisterciënzerklooster van Plasy in het dal van de Střela'
  }
}

const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Plasy%2C_kl%C3%A1%C5%A1ter.jpg/960px-Plasy%2C_kl%C3%A1%C5%A1ter.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Plasy,_kl%C3%A1%C5%A1ter.jpg',
  author: 'Stanislav Dusík',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const SUPPORTED = Object.keys(LANGS)

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = SUPPORTED.includes(String(params.lang || '').toLowerCase()) ? String(params.lang).toLowerCase() : null
  if (!lang) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristDestination', name: 'Plasy', alternateName: ['Plass'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Plzeň Region' }, description: t.description, url: canonical },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.eyebrow.split(' · ')[0], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: t.eyebrow.split(' · ')[1], item: SITE + '/' + lang + '/places/czechia/west-bohemia' },
        { '@type': 'ListItem', position: 3, name: 'Plasy', item: canonical }
      ]
    }
  ]
  const relatedHtml = await westBohemiaRelated(lang, 'cz-plasy')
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
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="eyebrow">${westBohemiaBreadcrumb(lang, 'cz-plasy')}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Plasy</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure><img class="hero-photo" src="${PHOTO.src}" width="960" height="640" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.kicker)}</h2><p>${escapeHtml(t.hook)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${relatedHtml}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
