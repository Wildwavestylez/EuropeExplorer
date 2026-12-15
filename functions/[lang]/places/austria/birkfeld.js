import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/birkfeld'
const DESTINATION_ID = 'at-birkfeld'
const CENTER = { lat: '47.35457', lon: '15.69367', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/steiermark'
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Birkfeld_with_church_from_gallow.jpg/1280px-Birkfeld_with_church_from_gallow.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Birkfeld_with_church_from_gallow.jpg',
  author: 'Herzi Pinki',
  license: 'CC BY-SA 3.0 AT',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/at/',
  width: 1280,
  height: 848
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Štýrsko",
    "title": "Birkfeld – historické tržní městečko nad údolím Feistritz | Europe Explorer",
    "description": "Objevte Birkfeld ve východním Štýrsku: historické náměstí, kostel sv. Petra a Pavla, zámek Birkenstein a příběh úzkorozchodné Feistritztalbahn.",
    "kicker": "Historické tržní městečko nad údolím Feistritz",
    "lead": "Birkfeld vyrostl nad údolím Feistritz jako obchodní a řemeslné centrum východního Štýrska. Jeho kostelní věž, měšťanské domy a historická železnice vyprávějí příběh místa, kde se po staletí potkávaly cesty i řemesla.",
    "support": "Prozkoumejte historické centrum, kostel sv. Petra a Pavla i okolní krajinu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Birkfeld na mapě",
    "storyTitle": "Tržní tradice a železnice v horním údolí Feistritz",
    "factLabel": "Věděli jste?",
    "fact": "Birkfeld získal tržní privilegium roku 1330. V 18. století tu působilo 16 tkalcoven a roku 1911 sem dorazila úzkorozchodná Feistritztalbahn.",
    "imageAlt": "Pohled na Birkfeld a kostel svatých Petra a Pavla z návrší bývalého popraviště.",
    "back": "Zpět do Štýrska",
    "story": "Birkfeld vyrostl na terase nad údolím Feistritz, na cestách spojujících štýrské podhůří s Mürztalem. Trh je doložen roku 1265 a privilegium získal roku 1330. Díky obchodní poloze se stal hospodářským střediskem horního údolí, známým týdenními, obilnými i dobytčími trhy. Kolem roku 1750 zde pracovalo 51 řemeslných provozů, včetně šestnácti tkalcoven; místní tkalcovská obec uchovává tuto tradici dodnes. Dominantou centra je kostel sv. Petra a Pavla, poprvé zmíněný roku 1295 a přestavěný v letech 1709–1715. Na západním konci stojí zámek Birkenstein, renesanční sídlo vzniklé v 16. století spojením měšťanských domů. Roku 1911 dorazila z Weizu úzkorozchodná Feistritztalbahn. Historické vlaky připomínají, jak železnice otevřela horskou krajinu širšímu světu."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Steiermark",
    "title": "Birkfeld – historischer Marktort über dem Feistritztal | Europe Explorer",
    "description": "Entdecken Sie Birkfeld in der Oststeiermark mit historischem Ortskern, Pfarrkirche Peter und Paul, Schloss Birkenstein und der Feistritztalbahn.",
    "kicker": "Historischer Marktort über dem Feistritztal",
    "lead": "Birkfeld entwickelte sich über dem Feistritztal zu einem Handels- und Handwerkszentrum der Oststeiermark. Kirchturm, Bürgerhäuser und historische Bahn erzählen von einem Ort, an dem sich seit Jahrhunderten Wege und Gewerbe begegnen.",
    "support": "Entdecken Sie den historischen Ortskern, die Pfarrkirche Peter und Paul und die Landschaft auf der Europe-Explorer-Karte.",
    "cta": "Birkfeld auf der Karte entdecken",
    "storyTitle": "Markttradition und Eisenbahn im oberen Feistritztal",
    "factLabel": "Wussten Sie schon?",
    "fact": "Birkfeld erhielt 1330 ein Marktprivileg. Im 18. Jahrhundert gab es hier 16 Webereien; 1911 erreichte die schmalspurige Feistritztalbahn den Ort.",
    "imageAlt": "Blick auf Birkfeld und die Pfarrkirche Peter und Paul vom ehemaligen Galgenhügel.",
    "back": "Zurück zur Steiermark",
    "story": "Birkfeld entstand auf einer Terrasse über dem Feistritztal, an alten Wegen zwischen dem steirischen Vorland und dem Mürztal. Der Markt ist 1265 erstmals erwähnt; ein Privileg erhielt er 1330. Seine Handelslage machte ihn zum wirtschaftlichen Mittelpunkt des oberen Tals, mit Wochen-, Getreide- und Viehmärkten. Um 1750 bestanden 51 Gewerbebetriebe, darunter 16 Webereien; die örtliche Weberzunft bewahrt diese Tradition. Das Zentrum prägt die Pfarrkirche Peter und Paul, 1295 erstmals genannt und 1709–1715 neu errichtet. Im Westen liegt Schloss Birkenstein, eine Renaissanceanlage aus dem 16. Jahrhundert. 1911 erreichte die schmalspurige Feistritztalbahn von Weiz den Ort. Ihre historischen Züge erinnern daran, wie die Bahn das obere Tal mit der Region verband."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Styria",
    "title": "Birkfeld – a historic market town above the Feistritz valley | Europe Explorer",
    "description": "Explore Birkfeld in Eastern Styria, with its historic market centre, parish church of Saints Peter and Paul, Schloss Birkenstein and heritage railway.",
    "kicker": "A historic market town above the Feistritz valley",
    "lead": "Birkfeld grew above the Feistritz valley as a centre of trade and craftsmanship in Eastern Styria. Its church tower, historic houses and heritage railway tell the story of a place shaped by centuries of movement and skilled work.",
    "support": "Explore the historic centre, the parish church of Saints Peter and Paul and the surrounding landscape on the Europe Explorer map.",
    "cta": "Explore Birkfeld on the map",
    "storyTitle": "Market traditions and railway heritage in the upper Feistritz valley",
    "factLabel": "Did you know?",
    "fact": "Birkfeld received its market privilege in 1330. By the eighteenth century it had 16 weaving workshops, and the Feistritztalbahn arrived in 1911.",
    "imageAlt": "View of Birkfeld and the parish church of Saints Peter and Paul from the former gallows hill.",
    "back": "Back to Styria",
    "story": "Birkfeld grew on a terrace above the Feistritz valley, on routes between the Styrian foothills and Mürz valley. The market was recorded in 1265 and received a privilege in 1330. Its trading position made it the economic centre of the upper valley, with grain and livestock markets. Around 1750, 51 craft businesses operated here, including 16 weaving workshops; the local weavers’ guild still preserves this heritage. The centre is marked by the parish church of Saints Peter and Paul, first mentioned in 1295 and rebuilt between 1709 and 1715. Nearby stands Schloss Birkenstein, a Renaissance residence from the sixteenth century. The narrow-gauge Feistritztalbahn reached Birkfeld from Weiz in 1911. Its heritage trains recall the railway’s role in connecting this upland valley with the region."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Estiria",
    "title": "Birkfeld – villa histórica sobre el valle del Feistritz | Europe Explorer",
    "description": "Descubra Birkfeld, en Estiria Oriental: su centro histórico, la iglesia de San Pedro y San Pablo, el castillo de Birkenstein y el ferrocarril Feistritztalbahn.",
    "kicker": "Una villa histórica sobre el valle del Feistritz",
    "lead": "Birkfeld creció sobre el valle del Feistritz como centro comercial y artesanal de Estiria Oriental. La torre de su iglesia, las casas históricas y el ferrocarril patrimonial cuentan la historia de un lugar marcado por antiguos caminos y oficios.",
    "support": "Explore el centro histórico, la iglesia de San Pedro y San Pablo y el paisaje de los alrededores en el mapa de Europe Explorer.",
    "cta": "Explorar Birkfeld en el mapa",
    "storyTitle": "Tradición mercantil y memoria ferroviaria en el alto valle del Feistritz",
    "factLabel": "¿Sabía que…?",
    "fact": "Birkfeld obtuvo su privilegio de mercado en 1330. En el siglo XVIII contaba con 16 talleres de tejido y en 1911 llegó el ferrocarril Feistritztalbahn.",
    "imageAlt": "Vista de Birkfeld y de la iglesia parroquial de San Pedro y San Pablo desde la antigua colina del patíbulo.",
    "back": "Volver a Estiria",
    "story": "Birkfeld nació en una terraza sobre el valle del Feistritz, junto a antiguas rutas entre las estribaciones de Estiria y el valle del Mürz. El mercado está documentado en 1265 y recibió un privilegio en 1330. Su posición comercial lo convirtió en centro económico del alto valle, con mercados semanales, de cereales y de ganado. Hacia 1750 funcionaban 51 negocios artesanales, entre ellos 16 talleres de tejido; la asociación local de tejedores conserva esa tradición. El centro histórico está presidido por la iglesia de San Pedro y San Pablo, citada en 1295 y reconstruida entre 1709 y 1715. Al oeste se alza el castillo renacentista de Birkenstein, del siglo XVI. En 1911 llegó desde Weiz el ferrocarril de vía estrecha Feistritztalbahn, que conectó este valle de montaña con la región."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Styrie",
    "title": "Birkfeld – bourg historique au-dessus de la vallée de la Feistritz | Europe Explorer",
    "description": "Découvrez Birkfeld en Styrie orientale : son centre historique, l’église Saints-Pierre-et-Paul, le château de Birkenstein et le train Feistritztalbahn.",
    "kicker": "Un bourg historique au-dessus de la vallée de la Feistritz",
    "lead": "Birkfeld s’est développé au-dessus de la vallée de la Feistritz comme centre commercial et artisanal de Styrie orientale. Son clocher, ses maisons anciennes et son chemin de fer historique racontent un lieu façonné par les échanges et les métiers.",
    "support": "Explorez le centre historique, l’église Saints-Pierre-et-Paul et les paysages environnants sur la carte Europe Explorer.",
    "cta": "Explorer Birkfeld sur la carte",
    "storyTitle": "Tradition marchande et mémoire ferroviaire dans la haute vallée",
    "factLabel": "Le saviez-vous ?",
    "fact": "Birkfeld reçut un privilège de marché en 1330. Au XVIIIe siècle, le bourg comptait 16 ateliers de tissage ; le chemin de fer Feistritztalbahn arriva en 1911.",
    "imageAlt": "Vue de Birkfeld et de l’église Saints-Pierre-et-Paul depuis l’ancienne colline du gibet.",
    "back": "Retour en Styrie",
    "story": "Birkfeld s’est développé sur une terrasse au-dessus de la vallée de la Feistritz, sur les routes reliant les contreforts styrien à la vallée de la Mürz. Le marché est attesté en 1265 et reçut un privilège en 1330. Sa position commerciale en fit le centre économique de la haute vallée, avec marchés hebdomadaires, céréaliers et aux bestiaux. Vers 1750, 51 entreprises artisanales y travaillaient, dont 16 tissages ; la corporation locale des tisserands perpétue cette tradition. Le centre est dominé par l’église Saints-Pierre-et-Paul, citée en 1295 et reconstruite de 1709 à 1715. À l’ouest se trouve le château Renaissance de Birkenstein, du XVIe siècle. En 1911, le chemin de fer à voie étroite Feistritztalbahn arriva de Weiz et relia la vallée au reste de la région."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Stiria",
    "title": "Birkfeld – borgo storico sopra la valle del Feistritz | Europe Explorer",
    "description": "Scoprite Birkfeld nella Stiria orientale: il centro storico, la chiesa dei Santi Pietro e Paolo, il castello di Birkenstein e la ferrovia Feistritztalbahn.",
    "kicker": "Un borgo storico sopra la valle del Feistritz",
    "lead": "Birkfeld si sviluppò sopra la valle del Feistritz come centro commerciale e artigianale della Stiria orientale. Il campanile, le case storiche e la ferrovia d’epoca raccontano un luogo segnato da antichi percorsi e mestieri.",
    "support": "Esplorate il centro storico, la chiesa dei Santi Pietro e Paolo e il paesaggio circostante sulla mappa di Europe Explorer.",
    "cta": "Esplora Birkfeld sulla mappa",
    "storyTitle": "Tradizione mercantile e memoria ferroviaria nell’alta valle",
    "factLabel": "Lo sapevate?",
    "fact": "Birkfeld ottenne il privilegio di mercato nel 1330. Nel Settecento contava 16 laboratori di tessitura; la ferrovia Feistritztalbahn arrivò nel 1911.",
    "imageAlt": "Veduta di Birkfeld e della chiesa dei Santi Pietro e Paolo dalla collina dell’antico patibolo.",
    "back": "Torna in Stiria",
    "story": "Birkfeld nacque su una terrazza sopra la valle del Feistritz, lungo le antiche vie tra le colline della Stiria e la valle del Mürz. Il mercato è documentato dal 1265 e ricevette un privilegio nel 1330. La posizione commerciale ne fece il centro economico dell’alta valle, con mercati settimanali, dei cereali e del bestiame. Verso il 1750 erano attive 51 attività artigianali, tra cui 16 tessiture; la corporazione locale dei tessitori ne conserva la tradizione. Il centro è dominato dalla chiesa dei Santi Pietro e Paolo, citata nel 1295 e ricostruita tra il 1709 e il 1715. A ovest sorge il castello rinascimentale di Birkenstein, del XVI secolo. Nel 1911 arrivò da Weiz la ferrovia Feistritztalbahn, che collegò la valle alla regione."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Stiermarken",
    "title": "Birkfeld – historische marktplaats boven het Feistritzdal | Europe Explorer",
    "description": "Ontdek Birkfeld in Oost-Stiermarken: het historische centrum, de kerk van Sint-Petrus en Paulus, Schloss Birkenstein en de Feistritztalbahn.",
    "kicker": "Een historische marktplaats boven het Feistritzdal",
    "lead": "Birkfeld groeide boven het Feistritzdal uit tot een centrum van handel en ambacht in Oost-Stiermarken. De kerktoren, historische huizen en museumspoorlijn vertellen het verhaal van een plaats die door oude routes en vakmanschap werd gevormd.",
    "support": "Verken het historische centrum, de kerk van Sint-Petrus en Paulus en het omliggende landschap op de Europe Explorer-kaart.",
    "cta": "Ontdek Birkfeld op de kaart",
    "storyTitle": "Markttraditie en spoorwegerfgoed in het bovenste Feistritzdal",
    "factLabel": "Wist je dat?",
    "fact": "Birkfeld kreeg in 1330 marktrechten. In de achttiende eeuw waren er zestien weverijen; in 1911 bereikte de Feistritztalbahn het dorp.",
    "imageAlt": "Uitzicht op Birkfeld en de parochiekerk van Sint-Petrus en Paulus vanaf de voormalige galgenheuvel.",
    "back": "Terug naar Stiermarken",
    "story": "Birkfeld ontstond op een terras boven het Feistritzdal, langs oude routes tussen de Styrianse heuvels en het Mürztal. De markt wordt vermeld in 1265 en kreeg in 1330 een privilege. Door de handelsligging werd het dorp het economische centrum van het bovenste dal, met weekmarkten, graanmarkten en veemarkten. Rond 1750 waren er 51 ambachtelijke bedrijven, waaronder zestien weverijen; de plaatselijke weversgilde houdt deze traditie levend. De kern wordt gekenmerkt door de kerk van Sint-Petrus en Paulus, genoemd in 1295 en herbouwd tussen 1709 en 1715. Aan de westkant staat Schloss Birkenstein, een renaissancekasteel uit de zestiende eeuw. In 1911 bereikte de smalspoorlijn Feistritztalbahn vanuit Weiz Birkfeld en verbond het dal met de regio."
  }
}

function mapUrl(lang) {
  return '/' + '?' + new URLSearchParams({
    view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon,
    zoom: CENTER.zoom, lang
  }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) {
    return new Response('Not found', {
      status: 404,
      headers: { 'content-type': 'text/plain; charset=utf-8' }
    })
  }

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">'
  ).join('\n')
  const languageLinks = SUPPORTED.map(code =>
    '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
    (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>'
  ).join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow">' +
    '<a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a>' +
    '<span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a>' +
    '<span aria-hidden="true">›</span><span aria-current="page">Birkfeld</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Birkfeld',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 47.10573, longitude: 15.71042 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Birkfeld', item: canonical }
      ]
    }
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
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#f2a65a;margin:0 0 15px;font:11px 'DM Mono',monospace;letter-spacing:1.1px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Birkfeld</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
