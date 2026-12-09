import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }
import { localLandmarkDiscoveryHtml } from '../../../_lib/local-cluster-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/prague'
const CENTER = { lat: '50.0870', lon: '14.4206', zoom: '14' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/2/22/Prague_castle_panorama.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Prague_castle_panorama.jpg',
  author: 'Estec sarl.',
  license: 'CC BY 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/3.0/'
}
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Praha – město věží, mostů a tisíciletých příběhů | Europe Explorer',
    description: 'Objevte Prahu, historické centrum na obou březích Vltavy, Pražský hrad, Karlův most i Staré a Nové Město. Prozkoumejte českou metropoli na mapě Europe Exploreru.',
    kicker: 'Metropole, jejíž příběh se odvíjí na obou březích Vltavy',
    lead: 'Praha spojuje středověké uličky, královské sídlo nad řekou a velkorysé městské čtvrti Karla IV. Její panorama není jen pohlednicí – je čitelnou kronikou českých dějin.',
    support: 'Na mapě Europe Exploreru můžete objevovat pražské památky, historická místa i další zajímavosti v jejich skutečném městském kontextu.',
    cta: 'Prozkoumat Prahu na mapě',
    storyTitle: 'Město, které vyrostlo kolem řeky a královského sídla',
    story: 'Pražský příběh se začal psát dávno před vznikem dnešní metropole. Na hradním ostrohu nad Vltavou vzniklo kolem roku 880 přemyslovské hradiště, které se postupně proměnilo v sídlo českých knížat a králů. Na protějším břehu se rozvíjela tržiště, řemesla a městské čtvrti, jejichž středověká struktura je v historickém centru stále dobře patrná. Zásadní proměnu přinesla vláda Karla IV.: roku 1348 založil Nové Město pražské a podpořil vznik univerzity, kamenného mostu i dalších staveb, které změnily podobu města. Praha se tak stala významným politickým, duchovním a kulturním centrem střední Evropy. Její historické jádro dnes spojuje Staré Město, Malou Stranu, Hradčany, Nové Město i Vyšehrad. Právě tato vrstevnatost – nikoli jediná slavná památka – dává Praze její nezaměnitelný charakter.',
    factLabel: 'Věděli jste?',
    fact: 'Historické centrum Prahy bylo v roce 1992 zapsáno na Seznam světového dědictví UNESCO. Zápis zahrnuje také Průhonický park.',
    imageAlt: 'Panorama Prahy s Karlovým mostem a Pražským hradem',
    discoveryHeading: 'Pražská místa k objevování',
    discoveryIntro: 'Začněte u pěti již připravených průvodců po výrazných pražských místech.',
    cardNames: ['Staroměstské náměstí', 'Pražský hrad', 'Národní divadlo', 'Václavské náměstí', 'Karlův most'],
    back: 'Zpět na Českou republiku'
  },
  de: {
    locale: 'de_DE',
    title: 'Prag – Stadt der Türme, Brücken und tausendjährigen Geschichten | Europe Explorer',
    description: 'Entdecken Sie Prag an beiden Ufern der Moldau: die Prager Burg, die Karlsbrücke sowie Alt- und Neustadt. Erkunden Sie die tschechische Hauptstadt mit Europe Explorer.',
    kicker: 'Eine Hauptstadt, deren Geschichte sich an beiden Ufern der Moldau entfaltet',
    lead: 'Prag vereint mittelalterliche Gassen, den Königssitz über dem Fluss und die großzügigen Stadtviertel Karls IV. Seine Silhouette ist nicht nur eine Postkartenansicht, sondern eine lesbare Chronik der böhmischen Geschichte.',
    support: 'Auf der Europe-Explorer-Karte entdecken Sie Prags Sehenswürdigkeiten, historische Orte und weitere interessante Plätze in ihrem städtischen Zusammenhang.',
    cta: 'Prag auf der Karte entdecken',
    storyTitle: 'Eine Stadt zwischen Fluss und fürstlichem Sitz',
    story: 'Die Geschichte Prags begann lange vor der heutigen Metropole. Auf dem Höhenzug über der Moldau entstand um 880 eine Přemysliden-Burg, die sich nach und nach zum Sitz der böhmischen Fürsten und Könige entwickelte. Am gegenüberliegenden Ufer wuchsen Märkte, Handwerk und Stadtviertel, deren mittelalterliche Struktur im historischen Zentrum noch immer sichtbar ist. Eine entscheidende Veränderung brachte die Herrschaft Karls IV.: 1348 gründete er die Prager Neustadt und förderte die Universität, die steinerne Brücke und weitere Bauwerke, die das Stadtbild prägten. Prag wurde zu einem bedeutenden politischen, geistlichen und kulturellen Zentrum Mitteleuropas. Sein historischer Kern verbindet heute Altstadt, Kleinseite, Hradschin, Neustadt und Vyšehrad. Gerade diese vielschichtige Entwicklung – und nicht nur ein einzelnes berühmtes Bauwerk – verleiht Prag seinen unverwechselbaren Charakter.',
    factLabel: 'Schon gewusst?',
    fact: 'Das historische Zentrum von Prag wurde 1992 in die UNESCO-Welterbeliste aufgenommen. Zum Welterbe gehört auch der Schlosspark Průhonice.',
    imageAlt: 'Panorama von Prag mit der Karlsbrücke und der Prager Burg',
    discoveryHeading: 'Sehenswerte Orte in Prag',
    discoveryIntro: 'Beginnen Sie mit fünf bereits verfügbaren Reiseführern zu markanten Orten der Stadt.',
    cardNames: ['Altstädter Ring', 'Prager Burg', 'Nationaltheater', 'Wenzelsplatz', 'Karlsbrücke'],
    back: 'Zurück zu Tschechien'
  },
  en: {
    locale: 'en_US',
    title: 'Prague – a city of towers, bridges and a thousand years of stories | Europe Explorer',
    description: 'Discover Prague on both banks of the Vltava, from Prague Castle and Charles Bridge to the Old and New Towns. Explore the Czech capital with Europe Explorer.',
    kicker: 'A capital whose story unfolds on both banks of the Vltava',
    lead: 'Prague brings together medieval lanes, a royal seat above the river and the expansive districts founded by Charles IV. Its skyline is more than a postcard view: it is a visible chronicle of Czech history.',
    support: 'Explore Prague’s landmarks, historic places and lesser-known corners in their real urban context on the Europe Explorer map.',
    cta: 'Explore Prague on the map',
    storyTitle: 'A city shaped by the river and a seat of power',
    story: 'Prague’s story began long before the modern capital took shape. Around 880, a Přemyslid stronghold rose on the ridge above the Vltava and gradually became the seat of Bohemian princes and kings. Markets, crafts and urban quarters developed on the opposite bank, leaving a medieval structure that can still be read in the historic centre. A decisive transformation came under Charles IV: in 1348 he founded the New Town of Prague and supported the university, the stone bridge and other projects that reshaped the city. Prague grew into a major political, religious and cultural centre of Central Europe. Its historic core now brings together the Old Town, Lesser Town, Hradčany, New Town and Vyšehrad. This layered urban history – rather than any single celebrated monument – gives the city its distinctive character.',
    factLabel: 'Did you know?',
    fact: 'Prague’s historic centre was inscribed on the UNESCO World Heritage List in 1992. The inscription also includes Průhonice Park.',
    imageAlt: 'Panorama of Prague with Charles Bridge and Prague Castle',
    discoveryHeading: 'Places to discover in Prague',
    discoveryIntro: 'Start with five existing guides to some of the city’s most distinctive places.',
    cardNames: ['Old Town Square', 'Prague Castle', 'National Theatre', 'Wenceslas Square', 'Charles Bridge'],
    back: 'Back to Czechia'
  },
  es: {
    locale: 'es_ES',
    title: 'Praga – una ciudad de torres, puentes e historias milenarias | Europe Explorer',
    description: 'Descubre Praga a ambos lados del Moldava: el Castillo, el Puente de Carlos y los barrios de la Ciudad Vieja y la Ciudad Nueva. Explora la capital checa con Europe Explorer.',
    kicker: 'Una capital cuya historia se despliega a ambas orillas del Moldava',
    lead: 'Praga reúne callejuelas medievales, una residencia real sobre el río y los amplios barrios fundados por Carlos IV. Su perfil urbano no es solo una postal: es una crónica visible de la historia checa.',
    support: 'Explora en el mapa de Europe Explorer los monumentos, lugares históricos y rincones menos conocidos de Praga dentro de su contexto urbano.',
    cta: 'Explorar Praga en el mapa',
    storyTitle: 'Una ciudad entre el río y la sede del poder',
    story: 'La historia de Praga comenzó mucho antes de la capital actual. Hacia el año 880 surgió una fortaleza de los Přemyslidas en la colina sobre el Moldava, que poco a poco se convirtió en residencia de los príncipes y reyes de Bohemia. En la otra orilla crecieron mercados, talleres y barrios cuya estructura medieval todavía se reconoce en el centro histórico. El reinado de Carlos IV trajo una transformación decisiva: en 1348 fundó la Ciudad Nueva de Praga y promovió la universidad, el puente de piedra y otras construcciones que cambiaron la ciudad. Praga se convirtió en un importante centro político, religioso y cultural de Europa central. Su núcleo histórico reúne hoy la Ciudad Vieja, Malá Strana, Hradčany, la Ciudad Nueva y Vyšehrad. Esta evolución de muchas capas, más que un solo monumento famoso, define su carácter.',
    factLabel: '¿Sabías que…?',
    fact: 'El centro histórico de Praga fue inscrito en la Lista del Patrimonio Mundial de la UNESCO en 1992. La inscripción también incluye el parque de Průhonice.',
    imageAlt: 'Panorama de Praga con el Puente de Carlos y el Castillo de Praga',
    discoveryHeading: 'Lugares de Praga por descubrir',
    discoveryIntro: 'Empieza con cinco guías ya disponibles sobre algunos de los lugares más representativos de la ciudad.',
    cardNames: ['Plaza de la Ciudad Vieja', 'Castillo de Praga', 'Teatro Nacional', 'Plaza de Wenceslao', 'Puente de Carlos'],
    back: 'Volver a Chequia'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Prague – une ville de tours, de ponts et de mille ans d’histoire | Europe Explorer',
    description: 'Découvrez Prague sur les deux rives de la Vltava : le château, le pont Charles, la Vieille Ville et la Nouvelle Ville. Explorez la capitale tchèque avec Europe Explorer.',
    kicker: 'Une capitale dont l’histoire se déploie sur les deux rives de la Vltava',
    lead: 'Prague associe ruelles médiévales, résidence royale au-dessus du fleuve et grands quartiers fondés par Charles IV. Sa silhouette est bien plus qu’une carte postale : c’est une chronique visible de l’histoire tchèque.',
    support: 'La carte Europe Explorer vous permet de découvrir les monuments, les lieux historiques et les recoins moins connus de Prague dans leur contexte urbain.',
    cta: 'Explorer Prague sur la carte',
    storyTitle: 'Une ville façonnée par le fleuve et le pouvoir',
    story: 'L’histoire de Prague commence bien avant la capitale actuelle. Vers 880, une forteresse des Přemyslides s’éleva sur le promontoire dominant la Vltava et devint peu à peu la résidence des princes et des rois de Bohême. Sur l’autre rive se développèrent marchés, métiers et quartiers urbains, dont la trame médiévale reste lisible dans le centre historique. Le règne de Charles IV apporta une transformation décisive : en 1348, il fonda la Nouvelle Ville de Prague et soutint la création de l’université, du pont de pierre et d’autres monuments qui remodelèrent la cité. Prague devint un grand centre politique, religieux et culturel d’Europe centrale. Son cœur historique réunit aujourd’hui Vieille Ville, Malá Strana, Hradčany, Nouvelle Ville et Vyšehrad. Cette histoire urbaine stratifiée, plutôt qu’un seul monument célèbre, donne à Prague son caractère singulier.',
    factLabel: 'Le saviez-vous ?',
    fact: 'Le centre historique de Prague a été inscrit sur la Liste du patrimoine mondial de l’UNESCO en 1992. L’inscription comprend aussi le parc de Průhonice.',
    imageAlt: 'Panorama de Prague avec le pont Charles et le château de Prague',
    discoveryHeading: 'Les lieux de Prague à découvrir',
    discoveryIntro: 'Commencez par cinq guides déjà disponibles consacrés à des lieux emblématiques de la ville.',
    cardNames: ['Place de la Vieille-Ville', 'Château de Prague', 'Théâtre national', 'Place Venceslas', 'Pont Charles'],
    back: 'Retour en Tchéquie'
  },
  it: {
    locale: 'it_IT',
    title: 'Praga – una città di torri, ponti e storie millenarie | Europe Explorer',
    description: 'Scopri Praga sulle due rive della Moldava: il Castello, il Ponte Carlo, la Città Vecchia e la Città Nuova. Esplora la capitale ceca con Europe Explorer.',
    kicker: 'Una capitale la cui storia si sviluppa su entrambe le rive della Moldava',
    lead: 'Praga unisce vicoli medievali, una residenza reale sopra il fiume e gli ampi quartieri fondati da Carlo IV. Il suo profilo non è soltanto una cartolina: è una cronaca visibile della storia ceca.',
    support: 'Sulla mappa di Europe Explorer puoi scoprire monumenti, luoghi storici e angoli meno conosciuti di Praga nel loro contesto urbano.',
    cta: 'Esplora Praga sulla mappa',
    storyTitle: 'Una città tra il fiume e il potere',
    story: 'La storia di Praga iniziò molto prima della capitale moderna. Intorno all’880, sul promontorio sopra la Moldava sorse una rocca dei Přemyslidi, che divenne gradualmente la sede dei principi e dei re di Boemia. Sull’altra riva si svilupparono mercati, botteghe e quartieri, la cui struttura medievale è ancora leggibile nel centro storico. Una svolta decisiva arrivò con Carlo IV: nel 1348 fondò la Città Nuova di Praga e sostenne l’università, il ponte in pietra e altre opere che trasformarono la città. Praga divenne un importante centro politico, religioso e culturale dell’Europa centrale. Il suo nucleo storico riunisce oggi Città Vecchia, Malá Strana, Hradčany, Città Nuova e Vyšehrad. È questa storia stratificata, più di un singolo monumento celebre, a darle un carattere inconfondibile.',
    factLabel: 'Lo sapevi?',
    fact: 'Il centro storico di Praga è stato inserito nella Lista del Patrimonio Mondiale UNESCO nel 1992. L’iscrizione comprende anche il parco di Průhonice.',
    imageAlt: 'Panorama di Praga con il Ponte Carlo e il Castello di Praga',
    discoveryHeading: 'Luoghi di Praga da scoprire',
    discoveryIntro: 'Inizia con cinque guide già disponibili dedicate ad alcuni dei luoghi più rappresentativi della città.',
    cardNames: ['Piazza della Città Vecchia', 'Castello di Praga', 'Teatro Nazionale', 'Piazza San Venceslao', 'Ponte Carlo'],
    back: 'Torna alla Cechia'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Praag – een stad van torens, bruggen en duizendjarige verhalen | Europe Explorer',
    description: 'Ontdek Praag aan beide oevers van de Moldau: de Praagse burcht, de Karelsbrug, de Oude Stad en de Nieuwe Stad. Verken de Tsjechische hoofdstad met Europe Explorer.',
    kicker: 'Een hoofdstad waarvan het verhaal zich aan beide oevers van de Moldau ontvouwt',
    lead: 'Praag brengt middeleeuwse straatjes, een koninklijke residentie boven de rivier en de ruime stadswijken van Karel IV samen. De skyline is meer dan een ansichtkaart: het is een zichtbare kroniek van de Tsjechische geschiedenis.',
    support: 'Op de kaart van Europe Explorer ontdek je de bezienswaardigheden, historische plekken en minder bekende hoekjes van Praag in hun stedelijke context.',
    cta: 'Ontdek Praag op de kaart',
    storyTitle: 'Een stad gevormd door de rivier en de macht',
    story: 'De geschiedenis van Praag begon lang vóór de huidige hoofdstad ontstond. Rond 880 verrees op de heuvel boven de Moldau een Přemyslidenburcht, die geleidelijk de zetel werd van de Boheemse vorsten en koningen. Aan de overkant groeiden markten, ambachten en stadswijken waarvan de middeleeuwse structuur nog steeds herkenbaar is in het historische centrum. Onder Karel IV veranderde de stad ingrijpend: in 1348 stichtte hij de Nieuwe Stad van Praag en stimuleerde hij de universiteit, de stenen brug en andere bouwwerken. Praag groeide uit tot een belangrijk politiek, religieus en cultureel centrum van Midden-Europa. De historische kern omvat nu de Oude Stad, Malá Strana, Hradčany, de Nieuwe Stad en Vyšehrad. Juist deze gelaagde ontwikkeling, en niet één beroemd monument, geeft Praag zijn eigen karakter.',
    factLabel: 'Wist je dat?',
    fact: 'Het historische centrum van Praag werd in 1992 opgenomen op de Werelderfgoedlijst van UNESCO. Ook het park van Průhonice maakt deel uit van de inschrijving.',
    imageAlt: 'Panorama van Praag met de Karelsbrug en de Praagse burcht',
    discoveryHeading: 'Praagse plekken om te ontdekken',
    discoveryIntro: 'Begin met vijf bestaande gidsen over enkele van de meest kenmerkende plekken van de stad.',
    cardNames: ['Oudestadsplein', 'Praagse burcht', 'Nationaal Theater', 'Wenceslausplein', 'Karelsbrug'],
    back: 'Terug naar Tsjechië'
  }
}
const CARD_ROUTES = [
  '/places/czechia/prague/old-town-square',
  '/places/czechia/prague/castle',
  '/places/czechia/prague/national-theatre',
  '/places/czechia/prague/wenceslas-square',
  '/places/czechia/prague/charles-bridge'
]
function esc(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const destination = destinationRegistry.destinations.find(item => item.id === 'cz-prague')
  if (!destination || destination.record_status !== 'active' || destination.discovery_scope === 'local_cluster' || !['source_implemented', 'published'].includes(destination.publication_status)) {
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  }
  const t = LANGS[lang]
  const landmarkDiscovery = await localLandmarkDiscoveryHtml(lang, 'cz-prague')
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristDestination', name: 'Prague', alternateName: ['Praha', 'Prag', 'Praga', 'Praag'], containedInPlace: { '@type': 'Country', name: 'Czechia' }, description: t.description, url: canonical, image: PHOTO.src },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
      { '@type': 'ListItem', position: 2, name: lang === 'cs' ? 'Praha' : ({de:'Prag',en:'Prague',es:'Praga',fr:'Prague',it:'Praga',nl:'Praag'}[lang]), item: canonical }
    ]}
  ]
  const cards = CARD_ROUTES.map((route, i) => '<a class="place-card" href="/' + lang + route + '"><span class="place-name">' + esc(t.cardNames[i]) + '</span><span class="place-type">' + (lang === 'cs' ? 'Pražská památka' : lang === 'de' ? 'Prager Sehenswürdigkeit' : lang === 'en' ? 'Prague landmark' : lang === 'es' ? 'Monumento de Praga' : lang === 'fr' ? 'Monument de Prague' : lang === 'it' ? 'Monumento di Praga' : 'Praagse bezienswaardigheid') + '</span><span class="place-arrow" aria-hidden="true">↗</span></a>').join('')
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:50px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 56px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.discovery{padding:0 clamp(24px,8vw,130px) 68px}.discovery h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 12px}.discovery-intro{font-size:14px;line-height:1.7;color:#aab7c0;margin:0 0 22px}.place-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.place-card{position:relative;display:flex;flex-direction:column;justify-content:center;min-height:76px;padding:13px 45px 13px 16px;border:1px solid #2b4052;border-radius:4px;background:#142437;color:#f0eee8;text-decoration:none;transition:border-color .15s,background .15s}.place-card:hover{border-color:#f2a65a;background:#1a3044}.place-card:focus-visible{outline:2px solid #f2a65a;outline-offset:3px}.place-name{font:650 15px Manrope,sans-serif}.place-type{margin-top:5px;color:#93a5b1;font:10px 'DM Mono',monospace;letter-spacing:.5px}.place-arrow{position:absolute;right:17px;color:#f2a65a;font-size:18px}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:26px}.hero{padding-top:38px}.story{padding:42px 24px 44px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:30px 22px 34px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 38px}.discovery{padding:0 22px 48px}.place-grid{grid-template-columns:1fr}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${esc(COUNTRY[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">${lang === 'cs' ? 'Praha' : lang === 'de' ? 'Prag' : lang === 'es' || lang === 'it' ? 'Praga' : lang === 'nl' ? 'Praag' : 'Prague'}</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${lang === 'cs' ? 'Praha' : lang === 'de' ? 'Prag' : lang === 'es' || lang === 'it' ? 'Praga' : lang === 'nl' ? 'Praag' : 'Prague'}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="2777" height="2052" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>
${landmarkDiscovery}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${esc(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
