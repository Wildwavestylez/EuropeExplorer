import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const ID = 'sk-kapusiansky-hrad'
const SLUG = '/places/slovakia/kapusiansky-hrad'
// Standalone global landmark; no parent page is registered for the small village of Kapušany.
const CENTER = { lat: '49.055174', lon: '21.320211', zoom: '16' }
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Kapu%C5%A1iansky_hrad_19_Slovakia.jpg/1280px-Kapu%C5%A1iansky_hrad_19_Slovakia.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Kapu%C5%A1iansky_hrad_19_Slovakia.jpg',
  author: 'Ing.Mgr.Jozef Kotulič',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = { cs: 'Slovensko', de: 'Slowakei', en: 'Slovakia', es: 'Eslovaquia', fr: 'Slovaquie', it: 'Slovacchia', nl: 'Slowakije' }
const LANGS = {
  "cs": {
    "locale": "cs_SK",
    "name": "Kapušiansky hrad",
    "title": "Kapušiansky hrad – středověká pevnost nad Šarišem | Europe Explorer",
    "description": "Objevte Kapušianský hrad nad obcí Kapušany. Poznejte příběh královské pevnosti Maglovec, její přestavby i zkázu roku 1715.",
    "kicker": "Pevnost, která střežila cestu ze Šariše do Polska",
    "lead": "Na skalnatém hřebeni nad Kapušany se zvedají zříceniny hradu, který po staletí střežil důležitou cestu na sever. Jeho kamenné zdi dodnes vyprávějí příběh královské moci, rodu Kapy i dramatického zániku.",
    "support": "Prozkoumejte hradní návrší, okolní krajinu i jeho polohu nad Kapušany na mapě Europe Exploreru.",
    "cta": "Prozkoumat hrad na mapě",
    "storyTitle": "Od královského Maglovce k ruinám nad Kapušany",
    "story": "Kapušianský hrad stojí na skalnatém Zámčisku nad obcí Kapušany, na místě strategicky významném už v pravěku. Archeologické nálezy připomínají starší osídlení i slovanské hradiště. Ve 13. století tu vznikl královský hrad Maglovec, který střežil cestu ze Šariše směrem k Polsku; výběr mýta v okolí je doložen roku 1332. Po dobytí královským vojskem v roce 1315 hrad zpustl. Roku 1410 získal Andrej de Koka povolení obnovit jej na původním místě a jeho rod Kapy dal pevnosti nové jméno. V 16. století přibylo opevnění a dolní nádvoří. Hrad poškodil požár roku 1709, po němž byl opraven. Roku 1715 však jeho majitelka Eva Gergelakyová musela na příkaz uherského sněmu nechat hrad znovu zapálit, aby nemohl sloužit povstalcům. Od roku 2012 probíhá jeho konzervace a archeologický výzkum.",
    "factLabel": "Věděli jste?",
    "fact": "Název Kapušany souvisí s maďarským slovem „kapu“ – brána. Připomíná strategickou cestu, kterou hrad střežil.",
    "imageAlt": "Kapušiansky hrad, kamenné zříceniny na skalnatém návrší nad obcí Kapušany",
    "back": "Zpět na Slovensko"
  },
  "de": {
    "locale": "de_SK",
    "name": "Burg Kapušany",
    "title": "Burg Kapušany – mittelalterliche Festung über Šariš | Europe Explorer",
    "description": "Entdecken Sie Burg Kapušany oberhalb des Dorfes. Erfahren Sie mehr über die königliche Festung Maglovec, ihren Ausbau und ihre Zerstörung im Jahr 1715.",
    "kicker": "Eine Festung am alten Weg von Šariš nach Polen",
    "lead": "Auf einem felsigen Höhenzug über Kapušany liegen die Ruinen einer Burg, die jahrhundertelang einen wichtigen Weg nach Norden bewachte. Ihre Mauern erzählen von königlicher Macht, der Familie Kapy und einem dramatischen Ende.",
    "support": "Entdecken Sie die Burganlage, die umliegende Landschaft und ihre Lage über Kapušany auf der Europe-Explorer-Karte.",
    "cta": "Burg auf der Karte entdecken",
    "storyTitle": "Von der Königsburg Maglovec zur Ruine über Kapušany",
    "story": "Burg Kapušany erhebt sich auf dem felsigen Zámčisko über dem Dorf. Funde belegen prähistorische Besiedlung und eine slawische Burgstätte. Im 13. Jahrhundert entstand hier die königliche Burg Maglovec, die den Weg aus Šariš nach Polen schützen sollte; eine Maut ist 1332 belegt. Königliche Truppen eroberten sie 1315. 1410 durfte Andrej de Koka die Burg wiederaufbauen; seine Nachkommen begründeten die Familie Kapy. Im 16. Jahrhundert kamen eine Vorburg und stärkere Befestigungen hinzu. Nach einem Brand 1709 wurde die Anlage repariert. 1715 musste Eva Gergelakyová sie auf Beschluss des ungarischen Landtags erneut anzünden, damit sie nicht als Stützpunkt eines Aufstands diente. Seit 2012 wird die Ruine archäologisch erforscht und gesichert.",
    "factLabel": "Schon gewusst?",
    "fact": "Der Name Kapušany wird mit dem ungarischen Wort „kapu“ für Tor verbunden – ein Hinweis auf die historische Durchgangsroute.",
    "imageAlt": "Burg Kapušany, steinerne Ruinen auf einem felsigen Höhenzug über dem Dorf Kapušany",
    "back": "Zurück zur Slowakei"
  },
  "en": {
    "locale": "en_GB",
    "name": "Kapušany Castle",
    "title": "Kapušany Castle – a medieval stronghold above Šariš | Europe Explorer",
    "description": "Discover Kapušany Castle above the village of Kapušany. Explore the story of the royal stronghold of Maglovec, its rebuilding and its destruction in 1715.",
    "kicker": "A stronghold guarding the old road from Šariš to Poland",
    "lead": "The ruins of a castle crown the rocky ridge above Kapušany, where the fortress once guarded an important northern route. Its surviving stone walls recall royal power, the Kapy family and a dramatic end.",
    "support": "Explore the castle hill, surrounding landscape and its setting above Kapušany on the Europe Explorer map.",
    "cta": "Explore the castle on the map",
    "storyTitle": "From royal Maglovec to the ruins above Kapušany",
    "story": "Kapušany Castle crowns the rocky Zámčisko ridge above the village. Finds point to prehistoric settlement and an earlier Slavic hillfort. The royal castle of Maglovec was built here in the 13th century to guard a route from Šariš towards Poland; toll collection is recorded in 1332. Royal troops captured it in 1315. In 1410, Andrej de Koka received permission to rebuild on the original site, and his descendants became the Kapy family. A lower courtyard and stronger defences were added in the 16th century. After a fire in 1709 the castle was repaired, but in 1715 its owner, Eva Gergelakyová, was ordered by the Hungarian Diet to burn it again so it could not shelter rebels. Conservation and archaeological work began in 2012.",
    "factLabel": "Did you know?",
    "fact": "The name Kapušany is linked to the Hungarian word “kapu”, meaning gate, recalling the area's role as a historic passage.",
    "imageAlt": "Kapušany Castle, stone ruins on a rocky ridge above the village of Kapušany",
    "back": "Back to Slovakia"
  },
  "es": {
    "locale": "es_ES",
    "name": "Castillo de Kapušany",
    "title": "Castillo de Kapušany – fortaleza medieval sobre Šariš | Europe Explorer",
    "description": "Descubre el castillo de Kapušany, sobre el pueblo homónimo. Conoce la historia de la fortaleza real de Maglovec, sus reformas y su destrucción en 1715.",
    "kicker": "Una fortaleza que protegía la antigua ruta hacia Polonia",
    "lead": "Las ruinas del castillo coronan una cresta rocosa sobre Kapušany. Durante siglos, esta fortaleza protegió una importante ruta hacia el norte; sus muros conservados evocan el poder real, la familia Kapy y un final dramático.",
    "support": "Explora el recinto del castillo, el paisaje y su posición sobre Kapušany en el mapa de Europe Explorer.",
    "cta": "Explorar el castillo en el mapa",
    "storyTitle": "De la fortaleza real de Maglovec a las ruinas de Kapušany",
    "story": "El castillo de Kapušany corona la cresta rocosa de Zámčisko. Los hallazgos apuntan a una ocupación prehistórica y a un antiguo asentamiento fortificado eslavo. En el siglo XIII se construyó aquí el castillo real de Maglovec para proteger la ruta de Šariš hacia Polonia; el cobro de peajes consta desde 1332. Las tropas reales lo conquistaron en 1315. En 1410, Andrej de Koka obtuvo permiso para reconstruirlo; sus descendientes formaron la familia Kapy. En el siglo XVI se reforzaron las defensas y se añadió un patio inferior. Tras un incendio en 1709, fue reparado; pero en 1715 su propietaria, Eva Gergelakyová, tuvo que incendiarlo por orden de la Dieta húngara para impedir que sirviera de refugio a los rebeldes. La conservación y la investigación arqueológica continúan desde 2012.",
    "factLabel": "¿Sabías que…?",
    "fact": "El nombre Kapušany se relaciona con la palabra húngara «kapu», que significa puerta y recuerda el antiguo paso estratégico.",
    "imageAlt": "Castillo de Kapušany, ruinas de piedra sobre una cresta rocosa junto al pueblo",
    "back": "Volver a Eslovaquia"
  },
  "fr": {
    "locale": "fr_FR",
    "name": "Château de Kapušany",
    "title": "Château de Kapušany – forteresse médiévale au-dessus de Šariš | Europe Explorer",
    "description": "Découvrez le château de Kapušany, au-dessus du village. Retracez l'histoire de la forteresse royale de Maglovec, de ses transformations et de sa destruction en 1715.",
    "kicker": "Une forteresse sur l’ancienne route vers la Pologne",
    "lead": "Les ruines du château couronnent une crête rocheuse au-dessus de Kapušany. La forteresse protégea durant des siècles une importante route vers le nord ; ses murs racontent encore le pouvoir royal, la famille Kapy et une fin dramatique.",
    "support": "Explorez le site du château, les paysages environnants et sa position au-dessus de Kapušany sur la carte Europe Explorer.",
    "cta": "Explorer le château sur la carte",
    "storyTitle": "De la forteresse royale de Maglovec aux ruines de Kapušany",
    "story": "Le château de Kapušany domine le village depuis l’éperon rocheux de Zámčisko. Des découvertes témoignent d’une occupation préhistorique et d’un ancien oppidum slave. Au XIIIe siècle, le château royal de Maglovec fut édifié pour protéger la route de Šariš vers la Pologne ; un péage y est attesté dès 1332. L’armée royale s’en empara en 1315. En 1410, Andrej de Koka obtint l’autorisation de le reconstruire ; ses descendants formèrent la famille Kapy. Au XVIe siècle, l’ensemble fut agrandi et renforcé. Incendié en 1709, il fut réparé. En 1715, sa propriétaire Eva Gergelakyová dut le faire brûler de nouveau sur décision de la Diète hongroise, afin qu’il ne serve pas de refuge aux insurgés. Des travaux de conservation et de recherche archéologique sont menés depuis 2012.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le nom Kapušany est lié au mot hongrois « kapu », qui signifie porte et rappelle l'ancien passage stratégique.",
    "imageAlt": "Château de Kapušany, ruines de pierre sur une crête rocheuse au-dessus du village",
    "back": "Retour en Slovaquie"
  },
  "it": {
    "locale": "it_IT",
    "name": "Castello di Kapušany",
    "title": "Castello di Kapušany – fortezza medievale sopra Šariš | Europe Explorer",
    "description": "Scopri il castello di Kapušany, sopra il villaggio. Ripercorri la storia della fortezza reale di Maglovec, le sue trasformazioni e la distruzione del 1715.",
    "kicker": "Una fortezza a guardia dell’antica via verso la Polonia",
    "lead": "Le rovine del castello dominano il villaggio di Kapušany da una cresta rocciosa. Per secoli la fortezza protesse un’importante via verso nord; le sue mura ricordano il potere reale, la famiglia Kapy e una fine drammatica.",
    "support": "Esplora il castello, il paesaggio circostante e la sua posizione sopra Kapušany sulla mappa di Europe Explorer.",
    "cta": "Esplora il castello sulla mappa",
    "storyTitle": "Dalla fortezza reale di Maglovec alle rovine di Kapušany",
    "story": "Il castello di Kapušany domina il villaggio dallo sperone roccioso di Zámčisko. I ritrovamenti attestano frequentazioni preistoriche e un antico insediamento fortificato slavo. Nel XIII secolo vi sorse il castello reale di Maglovec, a protezione della via da Šariš verso la Polonia; un pedaggio è documentato dal 1332. Nel 1315 le truppe reali lo conquistarono. Nel 1410 Andrej de Koka ottenne il permesso di ricostruirlo; i suoi discendenti fondarono la famiglia Kapy. Nel XVI secolo furono aggiunte difese più solide e un cortile inferiore. Incendiato nel 1709, fu riparato; nel 1715 la proprietaria Eva Gergelakyová dovette farlo incendiare di nuovo per ordine della Dieta ungherese, affinché non diventasse un rifugio per i ribelli. Dal 2012 proseguono conservazione e ricerche archeologiche.",
    "factLabel": "Lo sapevi?",
    "fact": "Il nome Kapušany è legato alla parola ungherese «kapu», che significa porta e richiama l’antico passaggio strategico.",
    "imageAlt": "Castello di Kapušany, rovine in pietra su una cresta rocciosa sopra il villaggio",
    "back": "Torna in Slovacchia"
  },
  "nl": {
    "locale": "nl_NL",
    "name": "Kasteel Kapušany",
    "title": "Kasteel Kapušany – middeleeuwse vesting boven Šariš | Europe Explorer",
    "description": "Ontdek kasteel Kapušany boven het dorp. Leer het verhaal kennen van de koninklijke vesting Maglovec, de verbouwingen en de verwoesting in 1715.",
    "kicker": "Een burcht die de oude route naar Polen bewaakte",
    "lead": "De kasteelruïnes liggen op een rotsachtige kam boven Kapušany. Eeuwenlang bewaakte de vesting een belangrijke noordelijke route; de overgebleven muren vertellen over koninklijke macht, de familie Kapy en een dramatisch einde.",
    "support": "Verken het kasteelterrein, het landschap en de ligging boven Kapušany op de Europe Explorer-kaart.",
    "cta": "Ontdek het kasteel op de kaart",
    "storyTitle": "Van de koninklijke burcht Maglovec tot de ruïnes boven Kapušany",
    "story": "Kasteel Kapušany ligt op de rotsachtige Zámčisko-rug boven het dorp. Vondsten wijzen op prehistorische bewoning en een Slavische versterkte nederzetting. In de dertiende eeuw verrees hier de koninklijke burcht Maglovec, die de route van Šariš naar Polen moest bewaken; tolheffing is al in 1332 vermeld. Koninklijke troepen veroverden de burcht in 1315. In 1410 kreeg Andrej de Koka toestemming tot herbouw; zijn nakomelingen vormden de familie Kapy. In de zestiende eeuw kwamen er sterkere verdedigingswerken en een lagere voorburcht. Na een brand in 1709 werd het kasteel hersteld. In 1715 moest eigenares Eva Gergelakyová het op bevel van de Hongaarse Rijksdag opnieuw laten verbranden, zodat het geen schuilplaats voor opstandelingen werd. Sinds 2012 worden de ruïnes onderzocht en geconserveerd.",
    "factLabel": "Wist je dat?",
    "fact": "De naam Kapušany houdt verband met het Hongaarse woord „kapu”, dat poort betekent en verwijst naar de historische doorgangsroute.",
    "imageAlt": "Kasteel Kapušany, stenen ruïnes op een rotsachtige heuvelrug boven het dorp",
    "back": "Terug naar Slowakije"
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
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: t.name, alternateName: ['Kapušiansky hrad', 'Kapušany Castle', 'Burg Kapušany', 'Kapi Castle', 'Maglovec'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Prešov Region, Slovakia' }, geo: { '@type': 'GeoCoordinates', latitude: 49.055174, longitude: 21.320211 }, description: t.description, url: canonical, image: PHOTO.src },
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
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.breadcrumb{margin-bottom:28px}.eyebrow,.kicker,.footer{font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style>', '</head>', '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero">' + breadcrumbHtml(lang) + '<div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.name) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="960" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,'</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer></div></body></html>'
  ].join('\\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
