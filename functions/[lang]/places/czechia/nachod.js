import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/nachod'
const CENTER = { lat: '50.417313', lon: '16.162809', zoom: '16' }
const REPRESENTATIVE = { lat: 50.417313, lon: 16.162809 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/N%C3%A1chod%2C_Masarykovo_N%C3%A1m%C4%9Bst%C3%AD.jpg?width=1280',
  filePage: 'https://commons.wikimedia.org/wiki/File:N%C3%A1chod,_Masarykovo_N%C3%A1m%C4%9Bst%C3%AD.jpg',
  author: 'Vojtěch Dočkal',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const REGION = {
  cs: 'Východní Čechy', de: 'Ostböhmen', en: 'East Bohemia',
  es: 'Bohemia Oriental', fr: 'Bohême orientale', it: 'Boemia orientale', nl: 'Oost-Bohemen'
}
const COUNTRY = {
  cs: 'Česko', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Náchod – zámek nad městem, česko-polská hranice a příběh Josefa Škvoreckého | Europe Explorer',
    description: 'Poznejte Náchod: hrad a zámek nad historickým centrem, Masarykovo náměstí, kostel sv. Vavřince i město na staré cestě do Kladska.',
    kicker: 'Město na hranici, nad kterým bdí renesanční zámek',
    lead: 'Náchod vyrostl pod hradem, který střežil důležitou cestu mezi Čechami a Kladskem. Dnes se nad historickým náměstím zvedá rozsáhlý zámek s věží, nádvořími a příběhy šlechtických rodů, které po staletí utvářely podobu města.',
    support: 'Na mapě Europe Exploreru můžete objevovat historické centrum Náchoda i další místa na česko-polském pomezí.',
    cta: 'Prozkoumat Náchod na mapě',
    storyTitle: 'Hrad na obchodní cestě a zámek s evropskými osudy',
    story: 'Náchod byl založen kolem roku 1254 pod hradem, který Hron z rodu Načeraticů vybudoval u zemské obchodní stezky směrem ke Kladsku a Slezsku. Poloha na hranici dávala sídlu strategický význam: o panství se střídali čeští šlechtici i králové a hrad se zapojil také do dramatických událostí husitských válek. Roku 1544 získali Náchod Smiřičtí, jeden z nejbohatších rodů tehdejších Čech. Po stavovském povstání jim bylo panství roku 1620 zabaveno; na zámku před útěkem z Čech strávil poslední noc takzvaný Zimní král Fridrich Falcký. V roce 1634 připadl Náchod italskému šlechtici Ottaviovi Piccolominimu. Za jeho rodu získal zámek v podstatě dnešní podobu a jeho reprezentační prostory připomínají evropské vazby tehdejší aristokracie. Pod hradem se rozkládá historické centrum s Masarykovým náměstím, gotickým kostelem sv. Vavřince a dvěma radnicemi. Náchod je také rodištěm spisovatele Josefa Škvoreckého; jeho literární stopa doplňuje příběh města, které vždy spojovalo české země se sousedním Kladskem.',
    factLabel: 'Věděli jste?',
    fact: 'Na náchodském zámku přenocoval při útěku po porážce na Bílé hoře Fridrich Falcký, známý jako Zimní král.',
    imageAlt: 'Masarykovo náměstí v Náchodě, historické centrum pod náchodským zámkem',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_DE',
    title: 'Nachod – Schloss über der Altstadt, Grenze zu Polen und die Geschichte Josef Škvoreckýs | Europe Explorer',
    description: 'Entdecken Sie Nachod mit seiner Burg und seinem Schloss, dem Masaryk-Platz, der St.-Laurentius-Kirche und der alten Handelsroute nach Glatz.',
    kicker: 'Eine Grenzstadt unter dem Blick eines Renaissance-Schlosses',
    lead: 'Nachod entstand unterhalb einer Burg, die einst den wichtigen Weg zwischen Böhmen und der Grafschaft Glatz sicherte. Über dem historischen Zentrum erhebt sich heute ein weitläufiges Schloss mit Türmen, Höfen und den Geschichten der Adelsfamilien, die die Stadt prägten.',
    support: 'Auf der Europe-Explorer-Karte entdecken Sie die historische Altstadt von Nachod und weitere Orte im böhmisch-polnischen Grenzgebiet.',
    cta: 'Nachod auf der Karte entdecken',
    storyTitle: 'Eine Burg an der Handelsstraße und ein Schloss mit europäischer Geschichte',
    story: 'Nachod entstand um 1254 unterhalb einer Burg, die Hron aus dem Geschlecht der Načeraticer an einer Handelsstraße nach Glatz und Schlesien errichten ließ. Die Grenzlage verlieh dem Ort strategische Bedeutung. Böhmische Adelsfamilien und Könige wechselten sich als Besitzer ab; auch während der Hussitenkriege spielte die Burg eine wichtige Rolle. 1544 kam die Herrschaft an die Smiřický, eine der reichsten Familien Böhmens. Nach dem Ständeaufstand wurde ihr Besitz 1620 konfisziert. Vor seiner Flucht aus Böhmen verbrachte der sogenannte Winterkönig Friedrich von der Pfalz seine letzte Nacht im Schloss. 1634 erhielt der italienische Adlige Ottavio Piccolomini die Herrschaft. Unter seiner Familie bekam das Schloss im Wesentlichen seine heutige Gestalt; die repräsentativen Räume erzählen von den europäischen Verbindungen des Adels. Unterhalb des Schlosses liegt die historische Altstadt mit dem Masaryk-Platz, der gotischen St.-Laurentius-Kirche und zwei Rathäusern. Nachod ist außerdem die Geburtsstadt des Schriftstellers Josef Škvorecký. Seine literarische Spur ergänzt die Geschichte einer Stadt, die Böhmen seit Jahrhunderten mit dem benachbarten Glatzer Land verbindet.',
    factLabel: 'Schon gewusst?',
    fact: 'Der sogenannte Winterkönig Friedrich von der Pfalz verbrachte im Schloss Nachod seine letzte Nacht in Böhmen, bevor er nach der Niederlage am Weißen Berg floh.',
    imageAlt: 'Masaryk-Platz in Nachod mit der historischen Altstadt unterhalb des Schlosses',
    back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_US',
    title: 'Náchod – a castle above the old town, the Polish border and Josef Škvorecký | Europe Explorer',
    description: 'Explore Náchod, from its hilltop castle and Masaryk Square to St Lawrence’s Church and the old trade route towards Kłodzko.',
    kicker: 'A border town watched over by a Renaissance castle',
    lead: 'Náchod grew beneath a castle guarding an important route between Bohemia and the Kłodzko region. Today, an extensive castle complex rises above the historic square, carrying the stories of noble families whose fortunes shaped the town for centuries.',
    support: 'Explore Náchod’s historic centre and other places along the Czech-Polish border on the Europe Explorer map.',
    cta: 'Explore Náchod on the map',
    storyTitle: 'A castle on the trade route, shaped by European fortunes',
    story: 'Náchod was founded around 1254 beneath a castle built by Hron of the Načeratic family beside the trade route towards Kłodzko and Silesia. Its border position gave the stronghold strategic importance, and ownership passed between Bohemian noble families and kings. The castle also became involved in the turbulent events of the Hussite Wars. In 1544 the estate was acquired by the Smiřický family, among the wealthiest in Bohemia. Their lands were confiscated after the Estates Revolt in 1620; before fleeing Bohemia, Frederick V of the Palatinate, remembered as the Winter King, spent his final night in the country at Náchod Castle. In 1634 the estate was granted to the Italian nobleman Ottavio Piccolomini. Under his family the castle acquired essentially its present appearance, while its grand interiors reflected the European connections of the aristocracy. Below the castle, the historic centre gathers around Masaryk Square, the Gothic Church of St Lawrence and two town halls. Náchod is also the birthplace of writer Josef Škvorecký, whose literary legacy adds another chapter to a town long shaped by its position between Bohemia and the neighbouring Kłodzko region.',
    factLabel: 'Did you know?',
    fact: 'Frederick V of the Palatinate, the so-called Winter King, spent his last night in Bohemia at Náchod Castle before fleeing after the Battle of White Mountain.',
    imageAlt: 'Masaryk Square in Náchod, the historic centre beneath Náchod Castle',
    back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_ES',
    title: 'Náchod – el castillo sobre el casco antiguo, la frontera polaca y Josef Škvorecký | Europe Explorer',
    description: 'Descubre Náchod: su castillo sobre la ciudad, la plaza Masaryk, la iglesia de San Lorenzo y la antigua ruta comercial hacia Kłodzko.',
    kicker: 'Una ciudad fronteriza bajo la mirada de un castillo renacentista',
    lead: 'Náchod creció a los pies de un castillo que protegía una importante ruta entre Bohemia y la región de Kłodzko. Hoy, el amplio conjunto palaciego domina la plaza histórica y conserva las huellas de las familias nobles que marcaron la ciudad durante siglos.',
    support: 'Explora en el mapa de Europe Explorer el centro histórico de Náchod y otros lugares de la frontera entre Chequia y Polonia.',
    cta: 'Explorar Náchod en el mapa',
    storyTitle: 'Un castillo en la ruta comercial y una historia de alcance europeo',
    story: 'Náchod se fundó hacia 1254 bajo un castillo que Hron, de la familia Načeratic, levantó junto a la ruta comercial hacia Kłodzko y Silesia. Su posición fronteriza le dio una gran importancia estratégica y el señorío pasó por manos de familias nobles y reyes de Bohemia. El castillo también estuvo implicado en los turbulentos acontecimientos de las guerras husitas. En 1544 la propiedad pasó a los Smiřický, una de las familias más ricas de Bohemia. Sus bienes fueron confiscados tras la rebelión de los estamentos en 1620; antes de huir del país, Federico V del Palatinado, conocido como el Rey de Invierno, pasó en Náchod su última noche en Bohemia. En 1634 el dominio fue entregado al noble italiano Ottavio Piccolomini. Bajo su familia, el castillo adquirió esencialmente su aspecto actual y sus salas representativas reflejaron las conexiones europeas de la aristocracia. A sus pies se extiende el centro histórico, con la plaza Masaryk, la iglesia gótica de San Lorenzo y dos ayuntamientos. Náchod es también la ciudad natal del escritor Josef Škvorecký, cuya huella literaria completa la historia de esta ciudad fronteriza.',
    factLabel: '¿Sabías que…?',
    fact: 'Federico V del Palatinado, el llamado Rey de Invierno, pasó en el castillo de Náchod su última noche en Bohemia antes de huir tras la batalla de la Montaña Blanca.',
    imageAlt: 'Plaza Masaryk de Náchod y el centro histórico bajo el castillo',
    back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Náchod – le château au-dessus de la vieille ville, la frontière polonaise et Josef Škvorecký | Europe Explorer',
    description: 'Découvrez Náchod, son château dominant la ville, la place Masaryk, l’église Saint-Laurent et l’ancienne route commerciale vers Kłodzko.',
    kicker: 'Une ville frontalière sous le regard d’un château Renaissance',
    lead: 'Náchod s’est développée au pied d’un château qui protégeait une route importante entre la Bohême et la région de Kłodzko. Aujourd’hui, un vaste ensemble castral domine la place historique et raconte les destinées des familles nobles qui ont façonné la ville.',
    support: 'Explorez sur la carte Europe Explorer le centre historique de Náchod et d’autres lieux de la frontière tchéco-polonaise.',
    cta: 'Explorer Náchod sur la carte',
    storyTitle: 'Un château sur la route commerciale, au cœur d’histoires européennes',
    story: 'Náchod fut fondée vers 1254 au pied d’un château construit par Hron, de la famille des Načeratic, près de la route commerciale menant vers Kłodzko et la Silésie. Sa position frontalière lui donna une importance stratégique et la seigneurie passa entre les mains de familles nobles et de rois de Bohême. Le château fut également mêlé aux événements mouvementés des guerres hussites. En 1544, le domaine revint aux Smiřický, l’une des familles les plus riches de Bohême. Leurs biens furent confisqués après la révolte des États en 1620 ; avant de fuir le pays, Frédéric V du Palatinat, surnommé le Roi d’hiver, passa à Náchod sa dernière nuit en Bohême. En 1634, le domaine fut attribué au noble italien Ottavio Piccolomini. Sous sa famille, le château acquit pour l’essentiel son apparence actuelle et ses salles d’apparat témoignent des liens européens de l’aristocratie. En contrebas s’étend le centre historique, autour de la place Masaryk, de l’église gothique Saint-Laurent et de deux hôtels de ville. Náchod est aussi la ville natale de l’écrivain Josef Škvorecký, dont l’héritage littéraire enrichit l’histoire de cette ville frontalière.',
    factLabel: 'Le saviez-vous ?',
    fact: 'Frédéric V du Palatinat, surnommé le Roi d’hiver, passa au château de Náchod sa dernière nuit en Bohême avant de fuir après la bataille de la Montagne Blanche.',
    imageAlt: 'La place Masaryk à Náchod et le centre historique au pied du château',
    back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_IT',
    title: 'Náchod – il castello sopra il centro storico, il confine polacco e Josef Škvorecký | Europe Explorer',
    description: 'Scopri Náchod: il castello che domina la città, piazza Masaryk, la chiesa di San Lorenzo e l’antica via commerciale verso Kłodzko.',
    kicker: 'Una città di confine sorvegliata da un castello rinascimentale',
    lead: 'Náchod si sviluppò ai piedi di un castello che proteggeva un’importante via tra la Boemia e la regione di Kłodzko. Oggi il vasto complesso domina la piazza storica e conserva le vicende delle famiglie nobili che hanno segnato la città per secoli.',
    support: 'Sulla mappa di Europe Explorer puoi esplorare il centro storico di Náchod e altri luoghi lungo il confine tra Cechia e Polonia.',
    cta: 'Esplora Náchod sulla mappa',
    storyTitle: 'Un castello sulla via commerciale, tra vicende europee',
    story: 'Náchod fu fondata intorno al 1254 sotto un castello costruito da Hron della famiglia Načeratic lungo la via commerciale verso Kłodzko e la Slesia. La posizione di confine le conferì un’importanza strategica e il dominio passò tra famiglie nobili boeme e sovrani. Il castello fu coinvolto anche negli eventi turbolenti delle guerre hussite. Nel 1544 la proprietà passò agli Smiřický, una delle famiglie più ricche della Boemia. I loro beni furono confiscati dopo la rivolta degli Stati nel 1620; prima di fuggire dal paese, Federico V del Palatinato, noto come Re d’Inverno, trascorse a Náchod la sua ultima notte in Boemia. Nel 1634 il dominio fu assegnato al nobile italiano Ottavio Piccolomini. Sotto la sua famiglia il castello assunse sostanzialmente l’aspetto attuale e le sale di rappresentanza testimoniano i legami europei dell’aristocrazia. Ai suoi piedi si estende il centro storico, con piazza Masaryk, la chiesa gotica di San Lorenzo e due municipi. Náchod è anche la città natale dello scrittore Josef Škvorecký, la cui eredità letteraria aggiunge un altro capitolo alla storia di questa città di confine.',
    factLabel: 'Lo sapevi?',
    fact: 'Federico V del Palatinato, il cosiddetto Re d’Inverno, trascorse al castello di Náchod la sua ultima notte in Boemia prima della fuga dopo la battaglia della Montagna Bianca.',
    imageAlt: 'Piazza Masaryk a Náchod e il centro storico sotto il castello',
    back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Náchod – het kasteel boven de oude stad, de Poolse grens en Josef Škvorecký | Europe Explorer',
    description: 'Ontdek Náchod met het kasteel boven de stad, het Masarykplein, de Sint-Laurentiuskerk en de oude handelsroute naar Kłodzko.',
    kicker: 'Een grensstad onder het oog van een renaissancekasteel',
    lead: 'Náchod groeide onder een kasteel dat ooit een belangrijke route tussen Bohemen en de streek rond Kłodzko bewaakte. Tegenwoordig torent een uitgestrekt kasteelcomplex boven het historische plein uit, met verhalen over adellijke families die de stad eeuwenlang vormgaven.',
    support: 'Ontdek op de Europe Explorer-kaart het historische centrum van Náchod en andere plaatsen langs de Tsjechisch-Poolse grens.',
    cta: 'Ontdek Náchod op de kaart',
    storyTitle: 'Een kasteel aan de handelsroute met een Europese geschiedenis',
    story: 'Náchod werd rond 1254 gesticht onder een burcht die Hron uit het geslacht Načeratic liet bouwen aan de handelsroute richting Kłodzko en Silezië. De ligging aan de grens gaf de plaats strategisch belang; Boheemse adellijke families en koningen wisselden elkaar als bezitters af. Ook tijdens de Hussietenoorlogen speelde de burcht een rol. In 1544 kwam het landgoed in handen van de Smiřický’s, een van de rijkste families van Bohemen. Na de Opstand van de Boheemse standen werd hun bezit in 1620 geconfisqueerd. Voordat Frederik V van de Palts, de zogenoemde Winterkoning, uit Bohemen vluchtte, bracht hij zijn laatste nacht in het land door op het kasteel van Náchod. In 1634 werd het domein toegekend aan de Italiaanse edelman Ottavio Piccolomini. Onder zijn familie kreeg het kasteel grotendeels zijn huidige vorm; de representatieve zalen weerspiegelen de Europese contacten van de adel. Beneden ligt het historische centrum met het Masarykplein, de gotische Sint-Laurentiuskerk en twee stadhuizen. Náchod is bovendien de geboorteplaats van schrijver Josef Škvorecký. Zijn literaire nalatenschap voegt een extra laag toe aan de geschiedenis van deze grensstad.',
    factLabel: 'Wist je dat?',
    fact: 'Frederik V van de Palts, de zogenaamde Winterkoning, bracht zijn laatste nacht in Bohemen door op het kasteel van Náchod voordat hij na de Slag op de Witte Berg vluchtte.',
    imageAlt: 'Het Masarykplein in Náchod met de historische binnenstad onder het kasteel',
    back: 'Terug naar Europe Explorer'
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char])
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view:'map', country:'CZ', lat:CENTER.lat, lon:CENTER.lon, zoom:CENTER.zoom, lang })
  return '/?' + params.toString()
}
export async function onRequestGet({ params }) {
  const lang = SUPPORTED.includes(String(params.lang || '').toLowerCase()) ? String(params.lang).toLowerCase() : null
  if (!lang) return new Response('Not found', { status:404, headers:{'content-type':'text/plain; charset=utf-8'} })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const region = regionRegistry.regions.find(item => item.id === 'cz-east-bohemia')
  const regionIsLinkable = region && region.record_status === 'active' && ['source_implemented','published'].includes(region.publication_status) && region.source_file && region.route && region.supported_languages.includes(lang)
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumbItems = [
    { '@type':'ListItem', position:1, name:COUNTRY[lang], item:SITE + '/' + lang + '/places/czechia' },
    ...(regionIsLinkable ? [{ '@type':'ListItem', position:2, name:REGION[lang], item:SITE + '/' + lang + region.route }] : []),
    { '@type':'ListItem', position:regionIsLinkable ? 3 : 2, name:'Náchod', item:canonical }
  ]
  const jsonLd = [
    { '@context':'https://schema.org', '@type':'City', name:'Náchod', alternateName:['Nachod'], containedInPlace:{ '@type':'AdministrativeArea', name:'Královéhradecký kraj, Czechia' }, description:t.description, url:canonical, geo:{ '@type':'GeoCoordinates', latitude:REPRESENTATIVE.lat, longitude:REPRESENTATIVE.lon } },
    { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:breadcrumbItems }
  ]
  const html = '<!doctype html>\n<html lang="' + lang + '">\n<head>\n' +
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n' +
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">\n' +
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates + '\n' +
    '<meta name="robots" content="index,follow,max-image-preview:large">\n' +
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">\n' +
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '">\n' +
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g,'\\u003c') + '</script>\n' +
    '<style>\n' +
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);\n' +
    ':root{font-family:"DM Sans",sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}\n' +
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px "DM Mono",monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n' +
    '.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px "DM Mono",monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}\n' +
    '.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px "DM Mono",monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n' +
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n' +
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px "DM Mono",monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n' +
    '</style>\n</head>\n<body><div class="shell">\n' +
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>\n' +
    '<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span>' +
    (regionIsLinkable ? '<a href="/' + lang + region.route + '">' + escapeHtml(REGION[lang]) + '</a><span aria-hidden="true">›</span>' : '') +
    '<span aria-current="page">Náchod</span></nav>\n' +
    '<div class="hero-grid"><div class="copy"><div class="kicker">' + escapeHtml(t.kicker) + '</div><h1>Náchod</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div>\n' +
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="721" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>\n' +
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section></main>\n' +
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>\n' +
    '</div></body></html>'
  return new Response(html, { headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'} })
}
