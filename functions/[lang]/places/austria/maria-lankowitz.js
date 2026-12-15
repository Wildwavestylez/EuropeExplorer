import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/maria-lankowitz'
const DESTINATION_ID = 'at-maria-lankowitz'
const CENTER = { lat: '47.064173', lon: '15.062188', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/steiermark'
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/5/5b/Maria_Lankowitz_Wallfahrtskirche_1.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Maria_Lankowitz_Wallfahrtskirche_1.JPG',
  author: 'Isiwal',
  license: 'CC BY-SA 3.0 AT',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/at/deed.en',
  width: 4288,
  height: 2848
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Štýrsko",
    "title": "Maria Lankowitz – Poutní tradice pod zalesněnými svahy Stubalpe | Europe Explorer",
    "description": "Maria Lankowitz vyrostlo kolem mariánského poutního místa, jehož příběh sahá do 15. století. Barokní kostel, františkánský klášter a někdejší hradní sídlo dodávají obci mimořádnou historickou hloubku.",
    "kicker": "Poutní tradice pod zalesněnými svahy Stubalpe",
    "lead": "Maria Lankowitz vyrostlo kolem mariánského poutního místa, jehož příběh sahá do 15. století. Barokní kostel, františkánský klášter a někdejší hradní sídlo dodávají obci mimořádnou historickou hloubku.",
    "support": "Objevte poutní kostel, klášterní areál i stopy dávnějšího osídlení na mapě Europe Exploreru.",
    "cta": "Prozkoumat Maria Lankowitz na mapě",
    "storyTitle": "Místo, kam přivedla cestu milostná socha",
    "factLabel": "Věděli jste?",
    "fact": "Maria Lankowitz je písemně doloženo jako poutní místo už roku 1415; dnešní podoba kostela vznikla v letech 1678–1681.",
    "imageAlt": "Poutní kostel Mariä Himmelfahrt a jeho barokní vstupní portál v Maria Lankowitz.",
    "back": "Zpět do Štýrska",
    "story": "Maria Lankowitz leží na vyvýšené terase nad údolím Gradnertalu, na úpatí Stubalpe. První písemná zmínka o poutním místě pochází z roku 1415. Podle místní tradice se zde uctívaná mariánská socha objevila po neobvyklém putování z někdejšího Werthu; její příběh přivedl do obce poutníky a podnítil vznik církevního areálu. Rytíř Georg Gradner zahájil v polovině 15. století výstavbu kostela, kláštera a zámku s podporou císaře Fridricha III. Františkánský klášter byl založen roku 1455. Současný barokní kostel Mariä Heimsuchung postavil Jakob Schmerlaib v letech 1678–1681 a jeho interiér zdobí milostná socha Panny Marie, bohatý hlavní oltář i malby. Nedaleký Franziskanerkogel uchovává stopy pravěkého a římského osídlení i zbytky Primaresburgu. Pozdější krajinu formovala také zhruba dvě století trvající těžba hnědého uhlí."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Steiermark",
    "title": "Maria Lankowitz – Ein traditionsreicher Wallfahrtsort am Fuß der Stubalpe | Europe Explorer",
    "description": "Maria Lankowitz entwickelte sich rund um einen Marienwallfahrtsort, dessen Geschichte bis ins 15. Jahrhundert zurückreicht. Barocke Kirche, Franziskanerkloster und Schlossgeschichte prägen den Ort bis heute.",
    "kicker": "Ein traditionsreicher Wallfahrtsort am Fuß der Stubalpe",
    "lead": "Maria Lankowitz entwickelte sich rund um einen Marienwallfahrtsort, dessen Geschichte bis ins 15. Jahrhundert zurückreicht. Barocke Kirche, Franziskanerkloster und Schlossgeschichte prägen den Ort bis heute.",
    "support": "Entdecken Sie Wallfahrtskirche, Klosteranlage und Spuren früher Besiedlung auf der Europe-Explorer-Karte.",
    "cta": "Maria Lankowitz auf der Karte entdecken",
    "storyTitle": "Ein Wallfahrtsort mit einer ungewöhnlichen Ursprungserzählung",
    "factLabel": "Wussten Sie schon?",
    "fact": "Maria Lankowitz ist bereits 1415 als Wallfahrtsort urkundlich erwähnt; die heutige Kirche entstand 1678 bis 1681.",
    "imageAlt": "Die Wallfahrtskirche Mariä Himmelfahrt mit ihrem barocken Portal in Maria Lankowitz.",
    "back": "Zurück zur Steiermark",
    "story": "Maria Lankowitz liegt auf einer erhöhten Terrasse über dem Gradnertal am Fuß der Stubalpe. Erstmals urkundlich erwähnt wurde der Wallfahrtsort im Jahr 1415. Einer örtlichen Überlieferung zufolge gelangte ein verehrtes Marienbild nach einer außergewöhnlichen Reise aus dem einstigen Werth hierher. Die Geschichte zog Pilger an und gab den Anstoß zur Entstehung eines bedeutenden geistlichen Ensembles. Ritter Georg Gradner begann Mitte des 15. Jahrhunderts mit Unterstützung Kaiser Friedrichs III. den Bau von Kirche, Kloster und Schloss. Das Franziskanerkloster wurde 1455 gegründet. Die heutige barocke Wallfahrtskirche Mariä Heimsuchung errichtete Baumeister Jakob Schmerlaib zwischen 1678 und 1681. Im Inneren prägen das Gnadenbild der thronenden Maria mit Kind, der prachtvolle Hochaltar und kunstvolle Deckenmalereien den Raum. Am nahen Franziskanerkogel erinnern archäologische Funde an vorgeschichtliche und römische Besiedlung; dort liegen auch Reste der Primaresburg. Später prägte rund zwei Jahrhunderte lang der Braunkohlebergbau die Region."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Styria",
    "title": "Maria Lankowitz – A centuries-old pilgrimage place beneath the Stubalpe hills | Europe Explorer",
    "description": "Maria Lankowitz grew around a Marian pilgrimage site whose documented history reaches back to the fifteenth century. Its Baroque church, Franciscan monastery and former castle shape the town’s distinctive character.",
    "kicker": "A centuries-old pilgrimage place beneath the Stubalpe hills",
    "lead": "Maria Lankowitz grew around a Marian pilgrimage site whose documented history reaches back to the fifteenth century. Its Baroque church, Franciscan monastery and former castle shape the town’s distinctive character.",
    "support": "Explore the pilgrimage church, monastery grounds and traces of earlier settlement on the Europe Explorer map.",
    "cta": "Explore Maria Lankowitz on the map",
    "storyTitle": "A pilgrimage place shaped by a remarkable local tradition",
    "factLabel": "Did you know?",
    "fact": "Maria Lankowitz was documented as a pilgrimage place in 1415; the present church was built between 1678 and 1681.",
    "imageAlt": "The pilgrimage church of the Assumption and its Baroque entrance portal in Maria Lankowitz.",
    "back": "Back to Styria",
    "story": "Maria Lankowitz stands on a raised terrace above the Gradnertal valley, at the foot of the Stubalpe range. The pilgrimage site was first recorded in 1415. According to local tradition, a revered statue of the Virgin Mary reached this place after an extraordinary journey from the former settlement of Werth. Its story drew pilgrims and encouraged the creation of a major religious complex. In the mid-fifteenth century, the knight Georg Gradner began building a church, monastery and castle with the support of Emperor Frederick III. The Franciscan monastery was founded in 1455. The present Baroque Church of the Visitation of Mary was built by master builder Jakob Schmerlaib between 1678 and 1681. Inside, the devotional statue of Mary and Child, the richly decorated high altar and painted ceilings define the sanctuary. Nearby Franziskanerkogel preserves archaeological evidence of prehistoric and Roman settlement, as well as remains associated with Primaresburg. For around two centuries, lignite mining also left a deep mark on the surrounding landscape and community."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Estiria",
    "title": "Maria Lankowitz – Un lugar de peregrinación a los pies de la Stubalpe | Europe Explorer",
    "description": "Maria Lankowitz creció alrededor de un santuario mariano documentado desde el siglo XV. La iglesia barroca, el monasterio franciscano y la memoria del antiguo castillo definen su identidad histórica.",
    "kicker": "Un lugar de peregrinación a los pies de la Stubalpe",
    "lead": "Maria Lankowitz creció alrededor de un santuario mariano documentado desde el siglo XV. La iglesia barroca, el monasterio franciscano y la memoria del antiguo castillo definen su identidad histórica.",
    "support": "Explore el santuario, el conjunto monástico y las huellas de antiguos asentamientos en el mapa de Europe Explorer.",
    "cta": "Explorar Maria Lankowitz en el mapa",
    "storyTitle": "Un santuario nacido de una tradición extraordinaria",
    "factLabel": "¿Sabía que…?",
    "fact": "Maria Lankowitz aparece documentado como lugar de peregrinación en 1415; la iglesia actual se construyó entre 1678 y 1681.",
    "imageAlt": "La iglesia de peregrinación de la Asunción de María y su portal barroco en Maria Lankowitz.",
    "back": "Volver a Estiria",
    "story": "Maria Lankowitz se alza sobre una terraza elevada del valle de Gradner, al pie de la Stubalpe. El santuario aparece por primera vez en documentos en 1415. Según la tradición local, una imagen venerada de la Virgen llegó hasta aquí tras un viaje extraordinario desde la antigua localidad de Werth. Su historia atrajo peregrinos y favoreció la creación de un importante conjunto religioso. A mediados del siglo XV, el caballero Georg Gradner inició, con el apoyo del emperador Federico III, la construcción de una iglesia, un monasterio y un castillo. El convento franciscano fue fundado en 1455. La actual iglesia barroca de la Visitación de María fue levantada por el maestro Jakob Schmerlaib entre 1678 y 1681. En su interior destacan la imagen milagrosa de María con el Niño, el suntuoso altar mayor y las pinturas de las bóvedas. El cercano Franziskanerkogel conserva indicios arqueológicos de ocupación prehistórica y romana, además de restos vinculados a Primaresburg. Durante unos dos siglos, la minería del lignito también transformó la economía y el paisaje de la zona."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Styrie",
    "title": "Maria Lankowitz – Un lieu de pèlerinage au pied de la Stubalpe | Europe Explorer",
    "description": "Maria Lankowitz s’est développée autour d’un sanctuaire marial attesté depuis le XVe siècle. Son église baroque, son couvent franciscain et l’histoire de son château donnent au bourg une identité singulière.",
    "kicker": "Un lieu de pèlerinage au pied de la Stubalpe",
    "lead": "Maria Lankowitz s’est développée autour d’un sanctuaire marial attesté depuis le XVe siècle. Son église baroque, son couvent franciscain et l’histoire de son château donnent au bourg une identité singulière.",
    "support": "Explorez le sanctuaire, le couvent et les traces des premiers peuplements sur la carte Europe Explorer.",
    "cta": "Explorer Maria Lankowitz sur la carte",
    "storyTitle": "Un sanctuaire porté par une tradition locale singulière",
    "factLabel": "Le saviez-vous ?",
    "fact": "Maria Lankowitz est attestée comme lieu de pèlerinage dès 1415 ; l’église actuelle fut construite entre 1678 et 1681.",
    "imageAlt": "L’église de pèlerinage de l’Assomption et son portail baroque à Maria Lankowitz.",
    "back": "Retour en Styrie",
    "story": "Maria Lankowitz occupe une terrasse surélevée au-dessus de la vallée du Gradner, au pied de la Stubalpe. Le lieu de pèlerinage apparaît pour la première fois dans les documents en 1415. Selon la tradition locale, une statue vénérée de la Vierge serait arrivée ici après un voyage extraordinaire depuis l’ancien village de Werth. Son histoire attira les pèlerins et favorisa la création d’un important ensemble religieux. Au milieu du XVe siècle, le chevalier Georg Gradner entreprit, avec le soutien de l’empereur Frédéric III, la construction d’une église, d’un couvent et d’un château. Le monastère franciscain fut fondé en 1455. L’actuelle église baroque de la Visitation fut bâtie par Jakob Schmerlaib entre 1678 et 1681. À l’intérieur, la statue de grâce de Marie à l’Enfant, le maître-autel richement décoré et les peintures des voûtes structurent le sanctuaire. Le Franziskanerkogel voisin conserve des traces archéologiques d’occupations préhistoriques et romaines ainsi que les vestiges de Primaresburg. L’extraction du lignite a également marqué la région pendant près de deux siècles."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Stiria",
    "title": "Maria Lankowitz – Un luogo di pellegrinaggio ai piedi della Stubalpe | Europe Explorer",
    "description": "Maria Lankowitz si è sviluppata attorno a un santuario mariano documentato dal XV secolo. La chiesa barocca, il convento francescano e la memoria dell’antico castello ne definiscono il carattere.",
    "kicker": "Un luogo di pellegrinaggio ai piedi della Stubalpe",
    "lead": "Maria Lankowitz si è sviluppata attorno a un santuario mariano documentato dal XV secolo. La chiesa barocca, il convento francescano e la memoria dell’antico castello ne definiscono il carattere.",
    "support": "Esplorate il santuario, il complesso monastico e le tracce degli insediamenti antichi sulla mappa Europe Explorer.",
    "cta": "Esplora Maria Lankowitz sulla mappa",
    "storyTitle": "Un santuario legato a un’antica tradizione locale",
    "factLabel": "Lo sapevate?",
    "fact": "Maria Lankowitz è attestata come luogo di pellegrinaggio nel 1415; la chiesa attuale fu costruita tra il 1678 e il 1681.",
    "imageAlt": "La chiesa di pellegrinaggio dell’Assunzione di Maria con il portale barocco a Maria Lankowitz.",
    "back": "Torna in Stiria",
    "story": "Maria Lankowitz sorge su una terrazza sopraelevata sulla valle del Gradner, ai piedi della catena della Stubalpe. Il luogo di pellegrinaggio compare per la prima volta nei documenti nel 1415. Secondo la tradizione locale, una venerata statua della Vergine Maria giunse qui dopo un viaggio straordinario dall’antico villaggio di Werth. La sua storia attirò pellegrini e favorì la nascita di un importante complesso religioso. A metà del XV secolo il cavaliere Georg Gradner avviò, con il sostegno dell’imperatore Federico III, la costruzione di una chiesa, di un convento e di un castello. Il monastero francescano fu fondato nel 1455. L’attuale chiesa barocca della Visitazione fu costruita dal maestro Jakob Schmerlaib tra il 1678 e il 1681. All’interno spiccano la statua miracolosa della Madonna con il Bambino, il ricco altare maggiore e gli affreschi delle volte. Il vicino Franziskanerkogel conserva testimonianze archeologiche di insediamenti preistorici e romani e resti della Primaresburg. Per circa due secoli anche l’estrazione della lignite ha segnato il paesaggio e la vita economica locale."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Stiermarken",
    "title": "Maria Lankowitz – Een eeuwenoud bedevaartsoord aan de voet van de Stubalpe | Europe Explorer",
    "description": "Maria Lankowitz groeide rond een Mariabedevaartsoord dat al in de vijftiende eeuw werd vermeld. De barokke kerk, het franciscanenklooster en de geschiedenis van het voormalige kasteel bepalen het karakter van de plaats.",
    "kicker": "Een eeuwenoud bedevaartsoord aan de voet van de Stubalpe",
    "lead": "Maria Lankowitz groeide rond een Mariabedevaartsoord dat al in de vijftiende eeuw werd vermeld. De barokke kerk, het franciscanenklooster en de geschiedenis van het voormalige kasteel bepalen het karakter van de plaats.",
    "support": "Ontdek de bedevaartskerk, het kloostercomplex en sporen van vroege bewoning op de kaart van Europe Explorer.",
    "cta": "Ontdek Maria Lankowitz op de kaart",
    "storyTitle": "Een bedevaartsoord met een bijzondere plaatselijke overlevering",
    "factLabel": "Wist u dat?",
    "fact": "Maria Lankowitz werd in 1415 al als bedevaartsoord vermeld; de huidige kerk werd tussen 1678 en 1681 gebouwd.",
    "imageAlt": "De bedevaartskerk Maria-Tenhemelopneming met haar barokke toegangspoort in Maria Lankowitz.",
    "back": "Terug naar Stiermarken",
    "story": "Maria Lankowitz ligt op een verhoogd terras boven het Gradnertal, aan de voet van de Stubalpe. Het bedevaartsoord werd voor het eerst in 1415 schriftelijk vermeld. Volgens de plaatselijke overlevering kwam een vereerd Mariabeeld na een bijzondere tocht vanuit het vroegere dorp Werth hier terecht. Het verhaal trok pelgrims aan en vormde de aanleiding voor een belangrijk religieus complex. Halverwege de vijftiende eeuw begon ridder Georg Gradner, met steun van keizer Frederik III, aan de bouw van een kerk, klooster en kasteel. Het franciscanenklooster werd in 1455 gesticht. De huidige barokke kerk Maria Visitatie werd tussen 1678 en 1681 gebouwd door meesterbouwer Jakob Schmerlaib. Binnen vallen het genadebeeld van Maria met Kind, het rijk versierde hoofdaltaar en de beschilderde gewelven op. De nabijgelegen Franziskanerkogel bewaart archeologische sporen van prehistorische en Romeinse bewoning en resten van de Primaresburg. Ook de bruinkoolwinning heeft het landschap en de gemeenschap ongeveer twee eeuwen lang gevormd."
  }
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Maria Lankowitz</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Maria Lankowitz', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.06250, longitude: 15.06250 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Maria Lankowitz', item: canonical }
    ] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Maria Lankowitz</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
