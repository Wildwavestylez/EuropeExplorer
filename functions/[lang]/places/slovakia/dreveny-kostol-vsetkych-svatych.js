import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const ID = 'sk-dreveny-kostol-vsetkych-svatych'
const SLUG = '/places/slovakia/dreveny-kostol-vsetkych-svatych'
const CENTER = { lat: '49.3366667', lon: '19.5591667', zoom: '17' }
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Wooden_Church%2C_Tvrdo%C5%A1%C3%ADn.jpg/1280px-Wooden_Church%2C_Tvrdo%C5%A1%C3%ADn.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Wooden_Church,_Tvrdo%C5%A1%C3%ADn.jpg',
  author: 'János Korom Dr.',
  license: 'CC BY-SA 2.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/'
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = { cs: 'Slovensko', de: 'Slowakei', en: 'Slovakia', es: 'Eslovaquia', fr: 'Slovaquie', it: 'Slovacchia', nl: 'Slowakije' }
const LANGS = {
  "cs": {
    "locale": "cs_SK",
    "name": "Dřevěný kostel Všech svatých",
    "title": "Dřevěný kostel Všech svatých v Tvrdošíně – gotická památka UNESCO | Europe Explorer",
    "description": "Poznejte gotický dřevěný kostel Všech svatých v Tvrdošíně, nejstarší dochovanou stavební památku Horní Oravy a součást slovenského dědictví UNESCO.",
    "kicker": "Dřevěná gotika na seznamu světového dědictví UNESCO",
    "lead": "Na starém hřbitově v Tvrdošíně stojí kostel, v němž se středověké tesařství potkává s renesanční malbou a barokním oltářem. Dřevěná stavba uchovává několik vrstev sakrálního umění Horní Oravy.",
    "support": "Prohlédněte si polohu kostela, historické centrum Tvrdošína i širší krajinu Oravy na mapě Europe Exploreru.",
    "cta": "Prozkoumat kostel na mapě",
    "storyTitle": "Stavba, která uchovala pět století řemesla a víry",
    "factLabel": "Věděli jste?",
    "fact": "Kostel byl v roce 1994 oceněn organizací Europa Nostra za obnovu a v roce 2008 se stal součástí slovenského souboru dřevěných kostelů UNESCO.",
    "imageAlt": "Dřevěný gotický kostel Všech svatých na hřbitově v Tvrdošíně.",
    "back": "Zpět na Slovensko",
    "story": "Dřevěný kostel Všech svatých patří k nejvzácnějším památkám Horní Oravy. Stojí na hřbitově v Tvrdošíně a jeho jádro vzniklo v první polovině 15. století, což potvrzuje dendrochronologický výzkum dřeva. Strmá šindelová střecha a drobná věžička ukrývají pozdně gotickou stavbu, později upravenou v renesančním a barokním stylu. Přestavba v letech 1650–1654 přinesla obrazy apoštolů, kazatelnu z roku 1654 a další malířské i řezbářské vybavení. Pozornost přitahuje také obraz svatého Jiří s drakem z roku 1653, barokní oltář Všech svatých a malovaný strop. Obnova z let 1986–1993 zachránila stavbu i interiér a roku 1994 získala ocenění Europa Nostra. Od roku 2008 je kostel součástí sériové památky Dřevěné kostely slovenské části Karpat zapsané na seznamu UNESCO."
  },
  "de": {
    "locale": "de_SK",
    "name": "Allerheiligen-Holzkirche",
    "title": "Allerheiligen-Holzkirche in Tvrdošín – gotisches UNESCO-Erbe | Europe Explorer",
    "description": "Entdecken Sie die gotische Allerheiligen-Holzkirche in Tvrdošín, eines der ältesten erhaltenen Bauwerke der Oberen Orava und Teil des slowakischen UNESCO-Welterbes.",
    "kicker": "Gotische Holzarchitektur im UNESCO-Welterbe",
    "lead": "Auf dem alten Friedhof von Tvrdošín steht eine Kirche, in der mittelalterliche Zimmermannskunst auf Renaissance-Malerei und einen Barockaltar trifft. Sie bewahrt mehrere Schichten sakraler Kunst der Oberen Orava.",
    "support": "Entdecken Sie die Kirche, das historische Zentrum von Tvrdošín und die Landschaft der Orava auf der Europe-Explorer-Karte.",
    "cta": "Kirche auf der Karte entdecken",
    "storyTitle": "Ein Bauwerk als Zeugnis von fünf Jahrhunderten Handwerk und Glauben",
    "factLabel": "Schon gewusst?",
    "fact": "1994 wurde die Kirche für ihre Restaurierung mit dem Europa-Nostra-Preis ausgezeichnet; seit 2008 gehört sie zum slowakischen UNESCO-Ensemble der Holzkirchen.",
    "imageAlt": "Gotische Allerheiligen-Holzkirche auf dem Friedhof von Tvrdošín.",
    "back": "Zurück zur Slowakei",
    "story": "Die hölzerne Allerheiligenkirche zählt zu den bedeutendsten Denkmälern der Oberen Orava. Sie steht auf dem Friedhof von Tvrdošín; ihr Kern entstand in der ersten Hälfte des 15. Jahrhunderts, wie Untersuchungen bestätigen. Das steile Schindeldach prägt den spätgotischen Bau, der später im Renaissance- und Barockstil verändert wurde. Die Erneuerung von 1650 bis 1654 brachte Apostelbilder, eine Kanzel von 1654 und weitere Malereien. Sehenswert sind ein Gemälde des heiligen Georg mit dem Drachen aus dem Jahr 1653, der barocke Allerheiligenaltar und die bemalte Decke. Die Restaurierung von 1986 bis 1993 rettete Bauwerk und Ausstattung und erhielt 1994 eine Auszeichnung von Europa Nostra. Seit 2008 gehört die Kirche zum seriellen UNESCO-Welterbe der Holzkirchen im slowakischen Teil der Karpaten."
  },
  "en": {
    "locale": "en_SK",
    "name": "All Saints Wooden Church",
    "title": "All Saints Wooden Church in Tvrdošín – Gothic UNESCO heritage | Europe Explorer",
    "description": "Discover the Gothic wooden All Saints Church in Tvrdošín, one of the oldest surviving buildings in Upper Orava and part of Slovakia’s UNESCO World Heritage property.",
    "kicker": "Gothic timber architecture within a UNESCO World Heritage site",
    "lead": "In Tvrdošín’s old cemetery stands a church where medieval carpentry meets Renaissance painting and a Baroque altar. Its wooden structure preserves several layers of sacred art from Upper Orava.",
    "support": "Explore the church, Tvrdošín’s historic centre and the wider Orava landscape on the Europe Explorer map.",
    "cta": "Explore the church on the map",
    "storyTitle": "A building preserving five centuries of craft and faith",
    "factLabel": "Did you know?",
    "fact": "The church received a Europa Nostra award for its restoration in 1994 and became part of Slovakia’s UNESCO-listed wooden churches in 2008.",
    "imageAlt": "Gothic wooden All Saints Church in the cemetery at Tvrdošín.",
    "back": "Back to Slovakia",
    "story": "The wooden Church of All Saints is one of the most treasured monuments of Upper Orava. It stands in Tvrdošín’s cemetery; its core dates from the first half of the fifteenth century, confirmed by dendrochronological research. Its steep shingle roof marks a late Gothic building later reshaped by Renaissance and Baroque alterations. Rebuilding in 1650–1654 brought images of the Apostles and a pulpit dated 1654. Highlights include a 1653 painting of Saint George and the dragon, the Baroque altar of All Saints and the painted ceiling. Restoration between 1986 and 1993 saved the structure and interior, earning a Europa Nostra award in 1994. Since 2008, the church has formed part of the serial UNESCO property Wooden Churches of the Slovak part of the Carpathian Mountain Area."
  },
  "es": {
    "locale": "es_SK",
    "name": "Iglesia de madera de Todos los Santos",
    "title": "Iglesia de madera de Todos los Santos en Tvrdošín – patrimonio UNESCO | Europe Explorer",
    "description": "Descubra la iglesia gótica de madera de Todos los Santos en Tvrdošín, uno de los edificios conservados más antiguos de la Alta Orava y parte del patrimonio UNESCO de Eslovaquia.",
    "kicker": "Arquitectura gótica de madera dentro del patrimonio UNESCO",
    "lead": "En el antiguo cementerio de Tvrdošín se alza una iglesia donde la carpintería medieval convive con la pintura renacentista y un altar barroco. Conserva varias capas del arte sacro de la Alta Orava.",
    "support": "Explore la iglesia, el centro histórico de Tvrdošín y el paisaje de Orava en el mapa de Europe Explorer.",
    "cta": "Explorar la iglesia en el mapa",
    "storyTitle": "Un edificio que conserva cinco siglos de oficio y fe",
    "factLabel": "¿Sabía que…?",
    "fact": "La restauración recibió el reconocimiento Europa Nostra en 1994 y, desde 2008, la iglesia forma parte del conjunto eslovaco de templos de madera inscritos por la UNESCO.",
    "imageAlt": "Iglesia gótica de madera de Todos los Santos en el cementerio de Tvrdošín.",
    "back": "Volver a Eslovaquia",
    "story": "La iglesia de madera de Todos los Santos es uno de los monumentos más valiosos de la Alta Orava. Se encuentra en el cementerio de Tvrdošín; su núcleo data de la primera mitad del siglo XV, según confirmó el análisis dendrocronológico. Su tejado de tejas caracteriza la construcción gótica tardía, transformada después por reformas renacentistas y barrocas. La reconstrucción de 1650–1654 incorporó imágenes de los apóstoles y el púlpito de 1654. Destacan una pintura de san Jorge y el dragón de 1653, el altar barroco de Todos los Santos y el techo pintado. La restauración de 1986–1993 salvó la estructura y el interior; en 1994 recibió un premio Europa Nostra. Desde 2008, la iglesia forma parte del bien UNESCO Iglesias de madera de la parte eslovaca de los Cárpatos."
  },
  "fr": {
    "locale": "fr_SK",
    "name": "Église en bois de Tous-les-Saints",
    "title": "Église en bois de Tous-les-Saints à Tvrdošín – patrimoine UNESCO | Europe Explorer",
    "description": "Découvrez l’église gothique en bois de Tous-les-Saints à Tvrdošín, l’un des plus anciens édifices conservés de Haute-Orava et un élément du bien slovaque inscrit à l’UNESCO.",
    "kicker": "Architecture gothique en bois au patrimoine mondial de l’UNESCO",
    "lead": "Dans l’ancien cimetière de Tvrdošín se trouve une église où la charpenterie médiévale rencontre la peinture de la Renaissance et un autel baroque. Elle conserve plusieurs strates de l’art sacré de Haute-Orava.",
    "support": "Explorez l’église, le centre historique de Tvrdošín et les paysages de l’Orava sur la carte Europe Explorer.",
    "cta": "Explorer l’église sur la carte",
    "storyTitle": "Un édifice témoin de cinq siècles de savoir-faire et de foi",
    "factLabel": "Le saviez-vous ?",
    "fact": "La restauration a reçu le prix Europa Nostra en 1994 ; depuis 2008, l’église fait partie de l’ensemble slovaque des églises en bois inscrit à l’UNESCO.",
    "imageAlt": "Église gothique en bois de Tous-les-Saints dans le cimetière de Tvrdošín.",
    "back": "Retour en Slovaquie",
    "story": "L’église en bois de Tous-les-Saints compte parmi les monuments majeurs de Haute-Orava. Elle se trouve dans le cimetière de Tvrdošín ; son noyau remonte à la première moitié du XVe siècle, selon les analyses du bois. Son toit de bardeaux caractérise l’édifice gothique tardif, ensuite transformé à la Renaissance et à l’époque baroque. La reconstruction de 1650 à 1654 a apporté des représentations des apôtres et une chaire de 1654. On remarque une peinture de saint Georges et du dragon datée de 1653, l’autel baroque de Tous-les-Saints et le plafond peint. La restauration de 1986 à 1993 a sauvé la structure et le mobilier ; le projet a reçu le prix Europa Nostra en 1994. Depuis 2008, l’église appartient au bien UNESCO des Églises en bois de la partie slovaque des Carpates."
  },
  "it": {
    "locale": "it_SK",
    "name": "Chiesa lignea di Ognissanti",
    "title": "Chiesa lignea di Ognissanti a Tvrdošín – patrimonio UNESCO | Europe Explorer",
    "description": "Scopri la chiesa gotica lignea di Ognissanti a Tvrdošín, uno degli edifici conservati più antichi dell’Alta Orava e parte del patrimonio UNESCO slovacco.",
    "kicker": "Architettura gotica lignea nel patrimonio mondiale UNESCO",
    "lead": "Nel vecchio cimitero di Tvrdošín sorge una chiesa in cui la carpenteria medievale incontra la pittura rinascimentale e un altare barocco. Conserva diversi strati dell’arte sacra dell’Alta Orava.",
    "support": "Esplora la chiesa, il centro storico di Tvrdošín e il paesaggio dell’Orava sulla mappa di Europe Explorer.",
    "cta": "Esplora la chiesa sulla mappa",
    "storyTitle": "Un edificio che custodisce cinque secoli di arte e fede",
    "factLabel": "Lo sapevi?",
    "fact": "Il restauro ha ricevuto il premio Europa Nostra nel 1994; dal 2008 la chiesa fa parte del sito UNESCO delle chiese lignee della Slovacchia.",
    "imageAlt": "Chiesa gotica lignea di Ognissanti nel cimitero di Tvrdošín.",
    "back": "Torna in Slovacchia",
    "story": "La chiesa lignea di Ognissanti è uno dei monumenti più preziosi dell’Alta Orava. Sorge nel cimitero di Tvrdošín; il nucleo risale alla prima metà del XV secolo, come confermato dalle analisi dendrocronologiche. Il tetto in scandole caratterizza la struttura tardogotica, trasformata in seguito in stile rinascimentale e barocco. La ricostruzione del 1650–1654 introdusse immagini degli Apostoli e il pulpito del 1654. Tra gli elementi notevoli figurano il dipinto di san Giorgio e il drago del 1653, l’altare barocco di Ognissanti e il soffitto dipinto. Il restauro del 1986–1993 salvò la struttura e gli arredi; nel 1994 ricevette un riconoscimento di Europa Nostra. Dal 2008 la chiesa fa parte del sito UNESCO delle Chiese lignee della parte slovacca dei Carpazi."
  },
  "nl": {
    "locale": "nl_SK",
    "name": "Houten Allerheiligenkerk",
    "title": "Houten Allerheiligenkerk in Tvrdošín – gotisch UNESCO-erfgoed | Europe Explorer",
    "description": "Ontdek de gotische houten Allerheiligenkerk in Tvrdošín, een van de oudste bewaard gebleven gebouwen in Opper-Orava en onderdeel van het Slowaakse UNESCO-werelderfgoed.",
    "kicker": "Gotische houtbouw binnen het UNESCO-werelderfgoed",
    "lead": "Op de oude begraafplaats van Tvrdošín staat een kerk waar middeleeuws timmerwerk samenkomt met renaissanceschilderingen en een barokaltaar. Ze bewaart verschillende lagen religieuze kunst uit Opper-Orava.",
    "support": "Verken de kerk, het historische centrum van Tvrdošín en het landschap van Orava op de kaart van Europe Explorer.",
    "cta": "Ontdek de kerk op de kaart",
    "storyTitle": "Een gebouw dat vijf eeuwen vakmanschap en geloof bewaart",
    "factLabel": "Wist je dat?",
    "fact": "De restauratie kreeg in 1994 een Europa Nostra-prijs; sinds 2008 maakt de kerk deel uit van het Slowaakse UNESCO-erfgoed van houten kerken.",
    "imageAlt": "Gotische houten Allerheiligenkerk op de begraafplaats van Tvrdošín.",
    "back": "Terug naar Slowakije",
    "story": "De houten Allerheiligenkerk is een van de waardevolste monumenten van Opper-Orava. Ze staat op de begraafplaats van Tvrdošín; de kern dateert uit de eerste helft van de vijftiende eeuw, zoals dendrochronologisch onderzoek bevestigde. Het steile dak met houten dakspanen kenmerkt het laatgotische gebouw, later aangepast in renaissance- en barokstijl. De verbouwing van 1650 tot 1654 bracht afbeeldingen van de apostelen en de preekstoel uit 1654. Bijzonder zijn een schildering van Sint-Joris en de draak uit 1653, het barokaltaar van Allerheiligen en het beschilderde plafond. De restauratie van 1986 tot 1993 redde het gebouw en interieur en kreeg in 1994 een Europa Nostra-prijs. Sinds 2008 maakt de kerk deel uit van het UNESCO-erfgoed Houten kerken van het Slowaakse deel van de Karpaten."
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'SK', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}
function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/slovakia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(LANGS[lang].name) + '</span></nav>'
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: t.name, alternateName: ['Church of All Saints of Tvrdošín', 'Kostol Všetkých svätých', 'Allerheiligenkirche Tvrdošín'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Tvrdošín, Žilina Region, Slovakia' }, geo: { '@type': 'GeoCoordinates', latitude: 49.3366667, longitude: 19.5591667 }, description: t.description, url: canonical, image: PHOTO.src },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/slovakia' }, { '@type': 'ListItem', position: 2, name: t.name, item: canonical }] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, ID)
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.breadcrumb{margin-bottom:28px}.eyebrow,.kicker,.footer{font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style>', '</head>', '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><div class="crumb">' + breadcrumbHtml(lang) + '</div><div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.name) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="850" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery, '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer></div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
