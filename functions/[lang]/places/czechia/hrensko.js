import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/hrensko'
const ID = 'cz-hrensko'
const NAME = 'Hřensko'
const CENTER = { lat: '50.8744056', lon: '14.2425028', zoom: '15' }
const DESTINATION = { lat: 50.8744056, lon: 14.2425028 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Hrensko_an_der_Elbe.JPG?width=1600',
  filePage: 'https://commons.wikimedia.org/wiki/File:Hrensko_an_der_Elbe.JPG',
  author: 'Dr. Bernd Gross',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const COUNTRY = { cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const REGION = { cs: 'Severní Čechy', de: 'Nordböhmen', en: 'Northern Bohemia', es: 'Bohemia del Norte', fr: 'Bohême du Nord', it: 'Boemia settentrionale', nl: 'Noord-Bohemen' }
const REGION_ROUTE = '/places/czechia/north-bohemia'
const region = regionRegistry.regions.find(item => item.id === 'cz-north-bohemia')

const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Hřensko – obec na soutoku Labe a Kamenice, brána do Českého Švýcarska | Europe Explorer',
    description: 'Poznejte Hřensko, nejníže položenou obec Česka na soutoku Labe a Kamenice. Objevte její vorařskou historii, skalní kaňon i tradici turistiky.',
    kicker: 'Tam, kde se Kamenice vlévá do Labe pod pískovcovými stěnami',
    lead: 'Hřensko leží sevřené mezi Labem, Kamenicí a vysokými pískovcovými stěnami. Z někdejšího zázemí vorařů a obchodníků se proměnilo v jednu z nejznámějších vstupních bran do Českého Švýcarska.',
    support: 'Na mapě Europe Exploreru prozkoumejte centrum Hřenska, soutok řek, okolní skalní krajinu i další místa na česko-německém pomezí.',
    cta: 'Prozkoumat Hřensko na mapě',
    storyTitle: 'Z říčního překladiště do brány skalního světa',
    factLabel: 'Věděli jste?',
    fact: 'Hřensko leží přibližně 115 metrů nad mořem a je nejníže položenou obcí v České republice.',
    imageAlt: 'Hřensko a skalní stěny nad Labem při pohledu z německého břehu',
    back: 'Zpět na Severní Čechy'
  },
  de: {
    locale: 'de_DE',
    title: 'Hřensko – am Zusammenfluss von Elbe und Kamnitz, Tor zur Böhmischen Schweiz | Europe Explorer',
    description: 'Entdecken Sie Hřensko, Tschechiens am niedrigsten gelegene Gemeinde am Zusammenfluss von Elbe und Kamnitz, mit Flößereigeschichte und Sandsteinlandschaft.',
    kicker: 'Wo die Kamnitz unter hohen Sandsteinwänden in die Elbe mündet',
    lead: 'Hřensko liegt zwischen der Elbe, der Kamnitz und steilen Sandsteinwänden. Aus einem früheren Umschlagplatz für Flößer und Händler wurde eines der bekanntesten Tore zur Böhmischen Schweiz.',
    support: 'Entdecken Sie auf der Europe-Explorer-Karte das Ortszentrum, den Zusammenfluss der Flüsse, die Felsenlandschaft und weitere Orte an der tschechisch-deutschen Grenze.',
    cta: 'Hřensko auf der Karte entdecken',
    storyTitle: 'Vom Umschlagplatz am Fluss zum Tor der Felsenwelt',
    factLabel: 'Schon gewusst?',
    fact: 'Hřensko liegt etwa 115 Meter über dem Meeresspiegel und gilt als die am niedrigsten gelegene Gemeinde Tschechiens.',
    imageAlt: 'Hřensko und die Felswände über der Elbe, gesehen vom deutschen Ufer',
    back: 'Zurück nach Nordböhmen'
  },
  en: {
    locale: 'en_GB',
    title: 'Hřensko – where the Elbe meets the Kamenice, gateway to Bohemian Switzerland | Europe Explorer',
    description: 'Discover Hřensko, Czechia’s lowest-lying municipality at the meeting of the Elbe and Kamenice rivers, with a history shaped by rafting and trade.',
    kicker: 'Where the Kamenice joins the Elbe beneath sandstone cliffs',
    lead: 'Hřensko is tucked between the Elbe, the Kamenice and towering sandstone walls. Once a riverside base for raftsmen and traders, it has become one of the best-known gateways to Bohemian Switzerland.',
    support: 'Explore Hřensko’s centre, the river confluence, the surrounding sandstone landscape and other places along the Czech-German border on the Europe Explorer map.',
    cta: 'Explore Hřensko on the map',
    storyTitle: 'From a river trading post to a gateway into the rocks',
    factLabel: 'Did you know?',
    fact: 'At about 115 metres above sea level, Hřensko is the lowest-lying municipality in the Czech Republic.',
    imageAlt: 'Hřensko and the sandstone cliffs above the Elbe, viewed from the German bank',
    back: 'Back to Northern Bohemia'
  },
  es: {
    locale: 'es_ES',
    title: 'Hřensko – donde el Elba se une al Kamenice, puerta de la Suiza Checa | Europe Explorer',
    description: 'Descubre Hřensko, el municipio situado a menor altitud de Chequia, en la confluencia del Elba y el Kamenice, con historia fluvial y paisaje de arenisca.',
    kicker: 'Donde el Kamenice desemboca en el Elba bajo paredes de arenisca',
    lead: 'Hřensko se encuentra encajado entre el Elba, el Kamenice y altas paredes de arenisca. Antiguo punto de apoyo para almadieros y comerciantes, hoy es una de las puertas más conocidas de la Suiza Checa.',
    support: 'Explora en el mapa de Europe Explorer el centro de Hřensko, la confluencia de los ríos, el paisaje rocoso y otros lugares de la frontera entre Chequia y Alemania.',
    cta: 'Explorar Hřensko en el mapa',
    storyTitle: 'De puesto comercial fluvial a puerta de un mundo de rocas',
    factLabel: '¿Sabías que…?',
    fact: 'A unos 115 metros sobre el nivel del mar, Hřensko es el municipio situado a menor altitud de la República Checa.',
    imageAlt: 'Hřensko y los acantilados de arenisca sobre el Elba vistos desde la orilla alemana',
    back: 'Volver a Bohemia del Norte'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Hřensko – au confluent de l’Elbe et de la Kamenice, porte de la Suisse bohémienne | Europe Explorer',
    description: 'Découvrez Hřensko, commune la plus basse de Tchéquie au confluent de l’Elbe et de la Kamenice, marquée par le flottage du bois et les falaises de grès.',
    kicker: 'Là où la Kamenice rejoint l’Elbe au pied des falaises de grès',
    lead: 'Hřensko est niché entre l’Elbe, la Kamenice et de hautes parois de grès. Ancien point d’appui des flotteurs de bois et des commerçants, le village est devenu l’une des portes les plus connues de la Suisse bohémienne.',
    support: 'Explorez sur la carte Europe Explorer le centre de Hřensko, le confluent, les paysages rocheux et les autres lieux de la frontière tchéco-allemande.',
    cta: 'Explorer Hřensko sur la carte',
    storyTitle: 'D’un relais fluvial à la porte d’un monde de rochers',
    factLabel: 'Le saviez-vous ?',
    fact: 'Situé à environ 115 mètres d’altitude, Hřensko est la commune la plus basse de la République tchèque.',
    imageAlt: 'Hřensko et les falaises de grès au-dessus de l’Elbe, vus depuis la rive allemande',
    back: 'Retour en Bohême du Nord'
  },
  it: {
    locale: 'it_IT',
    title: 'Hřensko – alla confluenza tra Elba e Kamenice, porta della Svizzera Boema | Europe Explorer',
    description: 'Scopri Hřensko, il comune più basso della Cechia alla confluenza tra Elba e Kamenice, tra storia del trasporto fluviale e pareti di arenaria.',
    kicker: 'Dove la Kamenice incontra l’Elba sotto alte pareti di arenaria',
    lead: 'Hřensko è stretto tra l’Elba, la Kamenice e imponenti pareti di arenaria. Un tempo punto d’appoggio per zatterieri e commercianti, oggi è una delle porte più note della Svizzera Boema.',
    support: 'Esplora sulla mappa di Europe Explorer il centro di Hřensko, la confluenza dei fiumi, il paesaggio roccioso e gli altri luoghi lungo il confine tra Cechia e Germania.',
    cta: 'Esplora Hřensko sulla mappa',
    storyTitle: 'Da scalo commerciale sul fiume a porta del mondo di roccia',
    factLabel: 'Lo sapevi?',
    fact: 'A circa 115 metri sul livello del mare, Hřensko è il comune situato alla quota più bassa della Repubblica Ceca.',
    imageAlt: 'Hřensko e le pareti di arenaria sopra l’Elba, viste dalla riva tedesca',
    back: 'Torna alla Boemia settentrionale'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Hřensko – waar de Elbe en Kamenice samenvloeien, toegangspoort tot Boheems Zwitserland | Europe Explorer',
    description: 'Ontdek Hřensko, de laagstgelegen gemeente van Tsjechië aan de samenvloeiing van de Elbe en Kamenice, met een geschiedenis van vlotvaart en handel.',
    kicker: 'Waar de Kamenice onder hoge zandsteenwanden in de Elbe stroomt',
    lead: 'Hřensko ligt ingeklemd tussen de Elbe, de Kamenice en hoge zandsteenwanden. Wat ooit een uitvalsbasis voor vlotvaarders en handelaren was, is nu een van de bekendste toegangspoorten tot Boheems Zwitserland.',
    support: 'Ontdek op de Europe Explorer-kaart het centrum van Hřensko, de samenvloeiing van de rivieren, het rotslandschap en andere plaatsen aan de Tsjechisch-Duitse grens.',
    cta: 'Ontdek Hřensko op de kaart',
    storyTitle: 'Van rivieroverslagplaats tot toegangspoort tot een rotswereld',
    factLabel: 'Wist je dat?',
    fact: 'Op ongeveer 115 meter boven zeeniveau is Hřensko de laagstgelegen gemeente van Tsjechië.',
    imageAlt: 'Hřensko en de zandstenen rotswanden boven de Elbe, gezien vanaf de Duitse oever',
    back: 'Terug naar Noord-Bohemen'
  }
}

const STORIES = {
  cs: 'První doklad o zdejší krčmě na labském břehu pochází z roku 1408; samotné Hřensko se v písemných pramenech připomíná roku 1475. Poloha při ústí Kamenice předurčila osadu k obchodu a dopravě: po Labi se plavilo dřevo, obilí, sklo i sůl a na březích vznikaly sklady, mlýny a pily. V 18. století tu pracovaly čtyři pily a zdejší dřevo mířilo dokonce do loděnic, kde sloužilo jako materiál na stožáry plachetnic. Krajina se otevřela turistům v 19. století. Ve třicátých letech byla upravena stezka k Pravčické bráně, roku 1879 vznikla místní skupina Horského spolku pro České Švýcarsko a v roce 1898 byly zpřístupněny soutěsky Kamenice. Barokní kostel sv. Jana Nepomuckého připomíná také dobu, kdy se z říčního pracoviště stávala obec s vlastní tváří. Hřensko tak vyrostlo z pohybu lidí a zboží na řece v místo, odkud se vstupuje do jedné z nejvýraznějších pískovcových krajin Česka.',
  de: 'Ein erster Beleg für ein Gasthaus am Elbufer stammt aus dem Jahr 1408; Hřensko selbst wird 1475 schriftlich erwähnt. Die Lage an der Mündung der Kamnitz bestimmte früh Handel und Verkehr: Auf der Elbe wurden Holz, Getreide, Glas und Salz transportiert, an den Ufern entstanden Lagerhäuser, Mühlen und Sägewerke. Im 18. Jahrhundert arbeiteten hier vier Sägemühlen; das Holz wurde sogar für Schiffsmasten in Werften verwendet. Im 19. Jahrhundert öffnete sich die Landschaft zunehmend dem Tourismus. In den 1830er-Jahren wurde der Weg zum Prebischtor ausgebaut, 1879 entstand eine Ortsgruppe des Gebirgsvereins für die Böhmische Schweiz, und 1898 wurden die Klammen der Kamnitz zugänglich gemacht. Die barocke Kirche des heiligen Johannes von Nepomuk erinnert daran, dass aus dem Flussumschlagplatz allmählich ein eigenständiger Ort wurde. Hřensko wuchs aus der Bewegung von Menschen und Waren am Strom und wurde zum Ausgangspunkt für eine der eindrucksvollsten Sandsteinlandschaften Tschechiens.',
  en: 'The earliest record of an inn on the Elbe bank dates to 1408, while Hřensko itself appears in written sources in 1475. Its position where the Kamenice meets the Elbe shaped the settlement around trade and transport: timber, grain, glass and salt moved along the river, while warehouses, mills and sawmills grew on its banks. Four sawmills operated here in the eighteenth century, and local timber was even supplied to shipyards for the masts of sailing vessels. In the nineteenth century the surrounding landscape began to attract visitors. The path to Pravčická brána was improved in the 1830s, a local branch of the Mountain Association for Bohemian Switzerland was founded in 1879, and the Kamenice gorges opened to visitors in 1898. The Baroque Church of St John of Nepomuk recalls the period when a busy riverside workplace developed into a village with its own identity. Hřensko grew from the movement of people and goods along the river into a gateway to one of Czechia’s most striking sandstone landscapes.',
  es: 'La primera referencia a una posada en la orilla del Elba data de 1408, mientras que Hřensko aparece mencionado por escrito en 1475. Su posición junto a la desembocadura del Kamenice marcó su desarrollo comercial y fluvial: por el río circulaban madera, cereales, vidrio y sal, y en las orillas surgieron almacenes, molinos y aserraderos. En el siglo XVIII funcionaban aquí cuatro aserraderos; la madera local llegaba incluso a astilleros donde se utilizaba para fabricar mástiles de veleros. Durante el siglo XIX el paisaje empezó a atraer visitantes. En la década de 1830 se acondicionó el camino hacia la Puerta de Pravčice, en 1879 se creó un grupo local de la Asociación de Montaña para la Suiza Checa y en 1898 se abrieron al público las gargantas del Kamenice. La iglesia barroca de San Juan Nepomuceno recuerda cómo el antiguo enclave fluvial se convirtió poco a poco en una localidad con identidad propia. Hřensko nació del movimiento de personas y mercancías por el río y hoy abre el camino a uno de los paisajes de arenisca más singulares de Chequia.',
  fr: 'La première mention d’une auberge sur la rive de l’Elbe date de 1408, tandis que Hřensko apparaît dans les sources écrites en 1475. Sa position à l’embouchure de la Kamenice a façonné son activité commerciale et fluviale : le bois, les céréales, le verre et le sel circulaient sur le fleuve, tandis que des entrepôts, moulins et scieries s’installaient sur les berges. Au XVIIIe siècle, quatre scieries fonctionnaient ici et le bois local était même envoyé dans des chantiers navals pour fabriquer des mâts de voiliers. Au XIXe siècle, le paysage s’ouvrit progressivement au tourisme. Le sentier vers la porte de Pravčice fut aménagé dans les années 1830, une section locale de l’association de montagne de la Suisse bohémienne fut créée en 1879 et les gorges de la Kamenice furent ouvertes en 1898. L’église baroque Saint-Jean-Népomucène rappelle la transformation de ce relais fluvial en village à part entière. Hřensko est ainsi passé du commerce sur le fleuve à la porte d’entrée de l’un des paysages de grès les plus remarquables de Tchéquie.',
  it: 'La prima testimonianza di una locanda sulla riva dell’Elba risale al 1408, mentre Hřensko è citata nei documenti nel 1475. La posizione presso la foce della Kamenice ne determinò il ruolo commerciale e fluviale: lungo il fiume viaggiavano legname, cereali, vetro e sale, mentre sulle rive sorsero magazzini, mulini e segherie. Nel XVIII secolo erano attive quattro segherie e il legname locale raggiungeva persino i cantieri navali, dove veniva usato per gli alberi delle navi a vela. Nel XIX secolo il paesaggio iniziò ad attirare visitatori. Negli anni Trenta fu sistemato il sentiero verso la Porta di Pravčice, nel 1879 nacque una sezione locale dell’Associazione alpina per la Svizzera Boema e nel 1898 furono aperte al pubblico le gole della Kamenice. La chiesa barocca di San Giovanni Nepomuceno ricorda la trasformazione di un luogo di lavoro sul fiume in un vero villaggio. Hřensko è cresciuta dal movimento di persone e merci lungo l’Elba fino a diventare la porta di uno dei paesaggi di arenaria più suggestivi della Cechia.',
  nl: 'De oudste vermelding van een herberg aan de oever van de Elbe dateert uit 1408; Hřensko zelf wordt in 1475 schriftelijk genoemd. De ligging bij de monding van de Kamenice bepaalde de handel en het vervoer: over de rivier werden hout, graan, glas en zout vervoerd, terwijl langs de oevers pakhuizen, molens en houtzagerijen ontstonden. In de achttiende eeuw waren hier vier zagerijen actief en het hout werd zelfs geleverd aan scheepswerven voor de masten van zeilschepen. In de negentiende eeuw begon het landschap bezoekers aan te trekken. In de jaren 1830 werd het pad naar de Pravčická-brug verbeterd, in 1879 ontstond een plaatselijke afdeling van de Bergvereniging voor Boheems Zwitserland en in 1898 werden de kloven van de Kamenice opengesteld. De barokke Sint-Johannes-Nepomukkerk herinnert aan de tijd waarin een bedrijvige rivierplek uitgroeide tot een dorp met een eigen karakter. Hřensko ontwikkelde zich van een handelsplaats aan de rivier tot toegangspoort tot een van de indrukwekkendste zandsteenlandschappen van Tsjechië.'
}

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
  const discoveryHtml = await destinationDiscoveryHtml(lang, ID)
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'Place', name: NAME, alternateName: ['Herrnskretschen', 'Hrensko'], description: t.description, geo: { '@type': 'GeoCoordinates', latitude: DESTINATION.lat, longitude: DESTINATION.lon }, containedInPlace: { '@type': 'AdministrativeArea', name: REGION[lang] }, url: canonical },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + REGION_ROUTE },
        { '@type': 'ListItem', position: 3, name: NAME, item: canonical }
      ]
    }
  ]
  const html = \`<!doctype html>
<html lang="\${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>\${escapeHtml(t.title)}</title><meta name="description" content="\${escapeHtml(t.description)}">
<link rel="canonical" href="\${canonical}"><link rel="alternate" hreflang="x-default" href="\${SITE}/en\${SLUG}">\${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="\${t.locale}"><meta property="og:title" content="\${escapeHtml(t.title)}"><meta property="og:description" content="\${escapeHtml(t.description)}"><meta property="og:url" content="\${canonical}"><meta property="og:image" content="\${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="\${PHOTO.src}">
<script type="application/ld+json">\${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px;color:#9aabb7;font:11px 'DM Mono',monospace;letter-spacing:.7px}.crumb a{color:#e5ad72;text-decoration:none}.crumb span{margin:0 9px;color:#657b8c}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">\${languageLinks}</nav></header>
<main>
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/\${lang}/places/czechia">\${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/\${lang}\${REGION_ROUTE}">\${escapeHtml(REGION[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">\${NAME}</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">\${escapeHtml(t.kicker)}</div><h1>\${NAME}</h1><p class="lead">\${escapeHtml(t.lead)}</p><p class="map-support">\${escapeHtml(t.support)}</p><a class="cta" href="\${mapUrl(lang)}">\${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="\${PHOTO.src}" width="5472" height="3080" alt="\${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: \${PHOTO.author} · <a href="\${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="\${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">\${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">\${escapeHtml(t.storyTitle)}</h2><p>\${escapeHtml(STORIES[lang])}</p><div class="fact"><strong>\${escapeHtml(t.factLabel)}</strong> \${escapeHtml(t.fact)}</div></article></section>
\${discoveryHtml}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/\${lang}\${REGION_ROUTE}">\${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>\`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
