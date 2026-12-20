import { westBohemiaBreadcrumb, westBohemiaRelated } from '../../_lib/west-bohemia-navigation.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/rokycany'
const CENTER = { lat: '49.742278', lon: '13.596000', zoom: '17' }
const LANGS = {
  cs: {
    locale: 'cs_CZ', title: 'Rokycany – královské město s Muchovým obrazem a gotickým srdcem | Europe Explorer',
    description: 'Objevte Rokycany: historické královské město s kostelem Panny Marie Sněžné, středověkými hradbami a monumentálním obrazem Alfonse Muchy na radnici.',
    eyebrow: 'ČESKO · ZÁPADNÍ ČECHY', kicker: 'Královské město, kde se historie ukrývá i v radniční síni',
    lead: 'Na okraji Brd leží město, jehož příběh sahá do počátku 12. století. Nad historickým náměstím se zvedá kostel Panny Marie Sněžné a v radnici čeká monumentální plátno Alfonse Muchy.',
    hook: 'Rokycany patří k nejstarším historicky doloženým sídlům západních Čech. První písemná zmínka z roku 1110 zachycuje zdejší biskupský dvorec, kde císař Jindřich V. rozhodoval o nástupci českého knížecího stolce. Ve 14. století se sídlo proměnilo v opevněné město a jeho střed dodnes připomíná kostel Panny Marie Sněžné, původně gotická stavba přestavěná po požáru roku 1784. Císař Rudolf II. povýšil Rokycany roku 1584 na královské město; jejich prosperitu dlouho podpíralo železářství a zpracování kovů v údolí Klabavy. Historické centrum je dnes městskou památkovou zónou a vedle kostela v něm vyniká barokní Mariánský sloup z roku 1725 i klasicistní radnice. Ta ukrývá překvapení, které by člověk čekal spíše v galerii: v obřadní síni visí monumentální obraz Alfonse Muchy „Jan Rokycana na koncilu basilejském“, dokončený roku 1933. Plátno měří 246 × 427 centimetrů a zachycuje osobnost, jejíž jméno město nese – husitského kazatele a pozdějšího pražského arcibiskupa Jana z Rokycan. Moderní dějiny připomíná také blízký Borek, kde se v květnu 1945 setkaly americké a sovětské jednotky na demarkační linii. Rokycany tak spojují středověké kořeny, průmyslovou minulost i příběhy, které přesahují hranice regionu.',
    factLabel: 'Věděli jste?', fact: 'Muchovo plátno v rokycanské radnici má rozměry 246 × 427 cm. Od instalace v roce 1933 opustilo budovu jen dvakrát, vždy kvůli výstavní zápůjčce.',
    support: 'Na mapě Europe Exploreru můžete prozkoumat historické centrum Rokycan, jeho památky i zajímavá místa v okolí.',
    cta: 'Prozkoumat Rokycany na mapě', back: 'Zpět na Europe Explorer',
    imageAlt: 'Kostel Panny Marie Sněžné a Mariánský sloup na historickém náměstí v Rokycanech'
  },
  de: {
    locale: 'de_DE', title: 'Rokycany – Königsstadt mit einem Mucha-Gemälde und historischem Stadtkern | Europe Explorer',
    description: 'Entdecken Sie Rokycany: eine historische Königsstadt mit der Kirche Mariä Schnee, mittelalterlichen Befestigungsresten und einem monumentalen Gemälde von Alfons Mucha im Rathaus.',
    eyebrow: 'TSCHECHIEN · WESTBÖHMEN', kicker: 'Eine Königsstadt mit einem Kunstschatz im Rathaus',
    lead: 'Am Rand des Brdy-Gebirges liegt eine Stadt, deren Geschichte bis ins frühe 12. Jahrhundert zurückreicht. Über dem historischen Platz erhebt sich die Kirche Mariä Schnee; im Rathaus hängt ein monumentales Gemälde von Alfons Mucha.',
    hook: 'Rokycany gehört zu den ältesten urkundlich belegten Orten Westböhmens. Die erste schriftliche Erwähnung aus dem Jahr 1110 berichtet von einem bischöflichen Hof, an dem Kaiser Heinrich V. über die Nachfolge auf dem böhmischen Fürstenthron entschied. Im 14. Jahrhundert entwickelte sich der Ort zu einer befestigten Stadt. Ihr historisches Zentrum wird bis heute von der ursprünglich gotischen Kirche Mariä Schnee geprägt, die nach dem Brand von 1784 umgebaut wurde. Kaiser Rudolf II. erhob Rokycany 1584 zur königlichen Stadt; lange Zeit bildeten Eisenverarbeitung und Metallhandwerk im Tal der Klabava die wirtschaftliche Grundlage. Die Altstadt steht heute unter Denkmalschutz. Neben der Kirche fallen die barocke Mariensäule von 1725 und das klassizistische Rathaus ins Auge. Dieses birgt eine Überraschung, die man eher in einem Museum erwarten würde: Im Festsaal hängt das monumentale Gemälde „Jan Rokycana auf dem Konzil von Basel“ von Alfons Mucha, vollendet 1933. Das 246 × 427 Zentimeter große Bild zeigt den Prediger und späteren Prager Erzbischof Jan z Rokycan, dessen Name eng mit der Stadt verbunden ist. An die jüngere Geschichte erinnert der nahe Ortsteil Borek, wo im Mai 1945 amerikanische und sowjetische Truppen an der Demarkationslinie zusammentrafen. Rokycany verbindet damit mittelalterliche Wurzeln, industrielle Tradition und Geschichten von europäischer Bedeutung.',
    factLabel: 'Schon gewusst?', fact: 'Muchas Gemälde im Rathaus von Rokycany misst 246 × 427 Zentimeter. Seit seiner Fertigstellung 1933 verließ es das Gebäude nur zweimal – jeweils als Leihgabe für eine Ausstellung.',
    support: 'Entdecken Sie auf der Europe-Explorer-Karte die historische Altstadt von Rokycany, ihre Sehenswürdigkeiten und weitere Orte der Umgebung.',
    cta: 'Rokycany auf der Karte entdecken', back: 'Zurück zu Europe Explorer',
    imageAlt: 'Die Kirche Mariä Schnee und die Mariensäule auf dem historischen Platz von Rokycany'
  },
  en: {
    locale: 'en_US', title: 'Rokycany – a royal town with a Mucha masterpiece and a medieval heart | Europe Explorer',
    description: 'Discover Rokycany, a historic royal town with the Church of Our Lady of the Snows, remnants of medieval fortifications and a monumental Alfons Mucha painting in its town hall.',
    eyebrow: 'CZECHIA · WEST BOHEMIA', kicker: 'A royal town with an unexpected treasure in its town hall',
    lead: 'On the edge of the Brdy Highlands lies a town whose documented story reaches back to the early 12th century. The Church of Our Lady of the Snows rises above its historic square, while the town hall houses a monumental painting by Alfons Mucha.',
    hook: 'Rokycany is among the oldest historically documented settlements in western Bohemia. Its first written record, dating from 1110, describes an episcopal manor where Emperor Henry V settled the question of succession to the Bohemian ducal throne. By the 14th century the settlement had become a fortified town. Its historic centre is still marked by the Church of Our Lady of the Snows, originally Gothic and rebuilt after a devastating fire in 1784. In 1584 Emperor Rudolf II elevated Rokycany to the status of a royal town. Ironworking and metal production along the Klabava River later became important sources of prosperity. Today the centre is a protected urban heritage zone. Alongside the church stand a Baroque Marian column dating from 1725 and a Neoclassical town hall. The town hall holds an unexpected work of art: its ceremonial hall contains Alfons Mucha’s monumental painting “Jan Rokycana at the Council of Basel”, completed in 1933. Measuring 246 by 427 centimetres, the canvas portrays the Hussite preacher and later Archbishop of Prague Jan of Rokycany, whose name is inseparable from the town. The nearby district of Borek recalls another chapter of history: American and Soviet forces met near the demarcation line there in May 1945. Rokycany brings together medieval origins, an industrial past and stories that reach well beyond the region.',
    factLabel: 'Did you know?', fact: 'Mucha’s canvas in Rokycany Town Hall measures 246 × 427 centimetres. Since it was installed in 1933, it has left the building only twice, on loan for exhibitions.',
    support: 'Explore Rokycany’s historic centre, landmarks and places of interest nearby on the Europe Explorer map.',
    cta: 'Explore Rokycany on the map', back: 'Back to Europe Explorer',
    imageAlt: 'The Church of Our Lady of the Snows and Marian column in Rokycany’s historic square'
  },
  es: {
    locale: 'es_ES', title: 'Rokycany – ciudad real con una obra de Mucha y un corazón medieval | Europe Explorer',
    description: 'Descubre Rokycany, ciudad histórica de rango real con la iglesia de Nuestra Señora de las Nieves, restos de fortificaciones medievales y una monumental pintura de Alfons Mucha en el ayuntamiento.',
    eyebrow: 'CHEQUIA · BOHEMIA OCCIDENTAL', kicker: 'Una ciudad real con un tesoro artístico en el ayuntamiento',
    lead: 'En el límite de las tierras altas de Brdy se encuentra una ciudad cuya historia documentada se remonta a comienzos del siglo XII. La iglesia de Nuestra Señora de las Nieves domina la plaza histórica y el ayuntamiento conserva una monumental obra de Alfons Mucha.',
    hook: 'Rokycany es uno de los asentamientos históricos más antiguos documentados de Bohemia occidental. Su primera mención escrita, de 1110, habla de una residencia episcopal donde el emperador Enrique V decidió quién sucedería en el trono ducal de Bohemia. En el siglo XIV el lugar se convirtió en una ciudad fortificada. El centro histórico sigue dominado por la iglesia de Nuestra Señora de las Nieves, originalmente gótica y reconstruida después del devastador incendio de 1784. En 1584 el emperador Rodolfo II elevó Rokycany a ciudad real. Durante siglos, la transformación del hierro y el trabajo de los metales en el valle del río Klabava sostuvieron buena parte de su prosperidad. Hoy el centro está protegido como zona urbana monumental. Junto a la iglesia destacan una columna mariana barroca de 1725 y el ayuntamiento neoclásico. Este último guarda una sorpresa propia de una galería: en su salón ceremonial cuelga el monumental cuadro de Alfons Mucha «Jan Rokycana en el Concilio de Basilea», terminado en 1933. El lienzo mide 246 × 427 centímetros y representa al predicador husita y posterior arzobispo de Praga Jan de Rokycany, figura estrechamente ligada a la ciudad. El cercano barrio de Borek recuerda otro capítulo histórico: allí se encontraron tropas estadounidenses y soviéticas junto a la línea de demarcación en mayo de 1945. Rokycany reúne así raíces medievales, memoria industrial e historias de alcance europeo.',
    factLabel: '¿Sabías que…?', fact: 'El lienzo de Mucha en el ayuntamiento de Rokycany mide 246 × 427 centímetros. Desde su instalación en 1933 solo ha salido del edificio dos veces, prestado para exposiciones.',
    support: 'Explora en el mapa de Europe Explorer el centro histórico de Rokycany, sus monumentos y otros lugares cercanos.',
    cta: 'Explorar Rokycany en el mapa', back: 'Volver a Europe Explorer',
    imageAlt: 'La iglesia de Nuestra Señora de las Nieves y la columna mariana en la plaza histórica de Rokycany'
  },
  fr: {
    locale: 'fr_FR', title: 'Rokycany – cité royale et tableau monumental de Mucha | Europe Explorer',
    description: 'Découvrez Rokycany, cité historique de rang royal avec l’église Notre-Dame-des-Neiges, des vestiges de fortifications médiévales et une œuvre monumentale d’Alfons Mucha à l’hôtel de ville.',
    eyebrow: 'TCHÉQUIE · BOHÊME OCCIDENTALE', kicker: 'Une cité royale qui cache un trésor artistique à l’hôtel de ville',
    lead: 'Aux portes des monts Brdy se trouve une ville dont l’histoire documentée remonte au début du XIIe siècle. L’église Notre-Dame-des-Neiges domine la place historique et l’hôtel de ville abrite une toile monumentale d’Alfons Mucha.',
    hook: 'Rokycany compte parmi les plus anciennes localités de Bohême occidentale attestées par les textes. Sa première mention écrite, en 1110, évoque un domaine épiscopal où l’empereur Henri V régla la succession au trône ducal de Bohême. Au XIVe siècle, le bourg devint une ville fortifiée. Son centre historique reste marqué par l’église Notre-Dame-des-Neiges, édifice gothique à l’origine, reconstruit après le terrible incendie de 1784. En 1584, l’empereur Rodolphe II éleva Rokycany au rang de ville royale. Le travail du fer et la métallurgie dans la vallée de la Klabava contribuèrent ensuite durablement à sa prospérité. Le centre bénéficie aujourd’hui d’une protection patrimoniale. À côté de l’église se dressent une colonne mariale baroque de 1725 et l’hôtel de ville néoclassique. Celui-ci réserve une surprise digne d’un musée : dans sa salle des cérémonies est exposée la toile monumentale d’Alfons Mucha, « Jan Rokycana au concile de Bâle », achevée en 1933. Mesurant 246 × 427 centimètres, elle représente le prédicateur hussite devenu archevêque de Prague, Jan de Rokycany, dont le nom est intimement lié à la ville. Le quartier voisin de Borek rappelle un autre moment de l’histoire : des troupes américaines et soviétiques se rencontrèrent près de la ligne de démarcation en mai 1945. Rokycany associe ainsi héritage médiéval, mémoire industrielle et épisodes d’importance européenne.',
    factLabel: 'Le saviez-vous ?', fact: 'La toile de Mucha conservée à l’hôtel de ville mesure 246 × 427 centimètres. Depuis son installation en 1933, elle n’a quitté le bâtiment que deux fois, pour des expositions.',
    support: 'Explorez sur la carte Europe Explorer le centre historique de Rokycany, ses monuments et les lieux d’intérêt des environs.',
    cta: 'Explorer Rokycany sur la carte', back: 'Retour à Europe Explorer',
    imageAlt: 'L’église Notre-Dame-des-Neiges et la colonne mariale sur la place historique de Rokycany'
  },
  it: {
    locale: 'it_IT', title: 'Rokycany – città reale con un capolavoro di Mucha e un cuore medievale | Europe Explorer',
    description: 'Scopri Rokycany, storica città reale con la chiesa della Madonna della Neve, resti delle fortificazioni medievali e un monumentale dipinto di Alfons Mucha nel municipio.',
    eyebrow: 'CECHIA · BOEMIA OCCIDENTALE', kicker: 'Una città reale con un tesoro d’arte nel municipio',
    lead: 'Ai margini degli altopiani di Brdy sorge una città la cui storia documentata risale all’inizio del XII secolo. La chiesa della Madonna della Neve domina la piazza storica, mentre il municipio custodisce un grande dipinto di Alfons Mucha.',
    hook: 'Rokycany è uno degli insediamenti storici più antichi della Boemia occidentale attestati dalle fonti. La prima menzione scritta, del 1110, descrive una residenza episcopale nella quale l’imperatore Enrico V risolse la questione della successione al trono ducale di Boemia. Nel XIV secolo l’abitato divenne una città fortificata. Il centro storico è ancora dominato dalla chiesa della Madonna della Neve, originariamente gotica e ricostruita dopo il devastante incendio del 1784. Nel 1584 l’imperatore Rodolfo II elevò Rokycany al rango di città reale. La lavorazione del ferro e dei metalli lungo la valle del fiume Klabava contribuì a lungo alla prosperità locale. Oggi il centro è tutelato come zona di interesse storico. Accanto alla chiesa si distinguono una colonna mariana barocca del 1725 e il municipio neoclassico. Quest’ultimo custodisce una sorpresa degna di una galleria: nella sala delle cerimonie è esposta la monumentale tela di Alfons Mucha «Jan Rokycana al Concilio di Basilea», completata nel 1933. Il dipinto misura 246 × 427 centimetri e raffigura il predicatore hussita, poi arcivescovo di Praga, Jan di Rokycany, il cui nome è legato alla città. Il vicino quartiere di Borek ricorda un altro capitolo della storia: nel maggio 1945, presso la linea di demarcazione, si incontrarono truppe americane e sovietiche. Rokycany unisce così origini medievali, memoria industriale e vicende di portata europea.',
    factLabel: 'Lo sapevi?', fact: 'La tela di Mucha conservata nel municipio di Rokycany misura 246 × 427 centimetri. Dal 1933 ha lasciato l’edificio soltanto due volte, in prestito per mostre.',
    support: 'Esplora sulla mappa di Europe Explorer il centro storico di Rokycany, i suoi monumenti e i luoghi interessanti nei dintorni.',
    cta: 'Esplora Rokycany sulla mappa', back: 'Torna a Europe Explorer',
    imageAlt: 'La chiesa della Madonna della Neve e la colonna mariana nella piazza storica di Rokycany'
  },
  nl: {
    locale: 'nl_NL', title: 'Rokycany – koningsstad met een meesterwerk van Mucha en een middeleeuws hart | Europe Explorer',
    description: 'Ontdek Rokycany, een historische koningsstad met de kerk van Onze-Lieve-Vrouw ter Sneeuw, resten van middeleeuwse verdedigingswerken en een monumentaal schilderij van Alfons Mucha in het stadhuis.',
    eyebrow: 'TSJECHIË · WEST-BOHEMEN', kicker: 'Een koningsstad met een kunstschat in het stadhuis',
    lead: 'Aan de rand van het Brdy-hoogland ligt een stad met een gedocumenteerde geschiedenis die teruggaat tot het begin van de twaalfde eeuw. De kerk van Onze-Lieve-Vrouw ter Sneeuw torent boven het historische plein uit; in het stadhuis hangt een monumentaal schilderij van Alfons Mucha.',
    hook: 'Rokycany behoort tot de oudste historisch gedocumenteerde nederzettingen van West-Bohemen. De eerste schriftelijke vermelding uit 1110 beschrijft een bisschoppelijk hof waar keizer Hendrik V besliste over de opvolging van de Boheemse hertogelijke troon. In de veertiende eeuw groeide de plaats uit tot een ommuurde stad. Het historische centrum wordt nog altijd gekenmerkt door de kerk van Onze-Lieve-Vrouw ter Sneeuw, oorspronkelijk gotisch en herbouwd na de verwoestende brand van 1784. In 1584 verhief keizer Rudolf II Rokycany tot koningsstad. IJzerbewerking en metaalnijverheid langs de Klabava droegen later lange tijd bij aan de welvaart. Tegenwoordig is het centrum beschermd als stedelijk erfgoedgebied. Naast de kerk vallen de barokke Mariakolom uit 1725 en het classicistische stadhuis op. Dat stadhuis bewaart een verrassing die eerder in een museum thuishoort: in de ceremoniële zaal hangt het monumentale schilderij «Jan Rokycana op het Concilie van Bazel» van Alfons Mucha, voltooid in 1933. Het doek meet 246 × 427 centimeter en toont de Hussitische prediker en latere aartsbisschop van Praag Jan van Rokycany, wiens naam nauw met de stad verbonden is. De nabijgelegen wijk Borek herinnert aan een ander historisch moment: in mei 1945 ontmoetten Amerikaanse en Sovjettroepen elkaar bij de demarcatielijn. Zo verbindt Rokycany middeleeuwse wortels, industrieel erfgoed en verhalen met een Europese betekenis.',
    factLabel: 'Wist je dat?', fact: 'Mucha’s doek in het stadhuis van Rokycany is 246 × 427 centimeter groot. Sinds de plaatsing in 1933 heeft het gebouw het slechts tweemaal verlaten, als bruikleen voor tentoonstellingen.',
    support: 'Ontdek op de Europe Explorer-kaart het historische centrum van Rokycany, de bezienswaardigheden en interessante plekken in de omgeving.',
    cta: 'Ontdek Rokycany op de kaart', back: 'Terug naar Europe Explorer',
    imageAlt: 'De kerk van Onze-Lieve-Vrouw ter Sneeuw en de Mariakolom op het historische plein van Rokycany'
  }
}

const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Rokycany_CZ_Our_Lady_of_the_Snow_church_and_Marian_column_0589.jpg/960px-Rokycany_CZ_Our_Lady_of_the_Snow_church_and_Marian_column_0589.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Rokycany_CZ_Our_Lady_of_the_Snow_church_and_Marian_column_0589.jpg',
  author: 'Miaow Miaow',
  license: 'Public domain',
  licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/'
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
    { '@context': 'https://schema.org', '@type': 'City', name: 'Rokycany', alternateName: ['Rokitzan'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Plzeň Region' }, description: t.description, url: canonical },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.eyebrow.split(' · ')[0], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: t.eyebrow.split(' · ')[1], item: SITE + '/' + lang + '/places/czechia/west-bohemia' },
        { '@type': 'ListItem', position: 3, name: 'Rokycany', item: canonical }
      ]
    }
  ]
  const relatedHtml = await westBohemiaRelated(lang, 'cz-rokycany')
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
<main><section class="hero"><div class="eyebrow">${westBohemiaBreadcrumb(lang, 'cz-rokycany')}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Rokycany</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure><img class="hero-photo" src="${PHOTO.src}" width="960" height="720" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.kicker)}</h2><p>${escapeHtml(t.hook)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${relatedHtml}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
