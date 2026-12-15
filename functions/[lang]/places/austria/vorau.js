import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/vorau'
const DESTINATION_ID = 'at-vorau'
// Keep the abbey and Rathausplatz visible together in the visitor map view.
const CENTER = { lat: '47.4045', lon: '15.8897', zoom: '15' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/steiermark'
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Vorau_-_Stift.JPG/1280px-Vorau_-_Stift.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Vorau_-_Stift.JPG',
  author: 'C.Stadler/Bwag',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 1280,
  height: 786
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  cs: {
    locale: 'cs_AT', country: 'Rakousko', region: 'Štýrsko',
    title: 'Vorau – barokní klášter a historické městečko v Jogllandu | Europe Explorer',
    description: 'Objevte Vorau ve východním Štýrsku: augustiniánský klášter založený roku 1163, barokní kostel, vzácnou knihovnu i historické centrum.',
    kicker: 'Klášterní dědictví mezi kopci východního Štýrska',
    lead: 'Nad historickým městečkem Vorau se zvedá rozsáhlý augustiniánský klášter, jehož příběh začal už roku 1163. Barokní kostel, knihovna se středověkými rukopisy a stará radnice společně vyprávějí dějiny místa, které po staletí spojovalo víru, vzdělání i řemesla.',
    support: 'Prozkoumejte klášter, historické centrum Vorau i okolní krajinu Jogllandu na mapě Europe Exploreru.',
    cta: 'Prozkoumat Vorau na mapě',
    storyTitle: 'Městečko, jehož dějiny utvářel klášter',
    factLabel: 'Věděli jste?',
    fact: 'Klášterní knihovna ve Vorau uchovává stovky rukopisů a historických tisků; její rokokový sál byl dokončen roku 1731.',
    imageAlt: 'Barokní průčelí augustiniánského kláštera Stift Vorau se dvěma věžemi kostela.',
    back: 'Zpět do Štýrska',
    story: 'Vorau vyrostlo ve východním Štýrsku v krajině mezi masivem Wechsel a vrchem Masenberg. První písemná zmínka o zdejším místě pochází z roku 1149, zásadní proměnu však přineslo založení augustiniánského kláštera markrabětem Otakarem III. roku 1163. Klášter přitahoval řemeslníky i obchodníky a pomohl osadě získat roku 1280 tržní právo. Jeho barokní areál dnes tvoří výraznou dominantu nad historickým jádrem: kostel přestavěný v letech 1660–1662 ukrývá bohatou freskovou výzdobu a knihovna z roku 1731 uchovává vzácné rukopisy i desítky tisíc svazků. V centru připomíná dlouhý vývoj obce také stará radnice a okolní náměstí. Vorau tak spojuje živou klášterní tradici s příběhem štýrského trhu a kopcovitou krajinou Jogllandu.'
  },
  de: {
    locale: 'de_AT', country: 'Österreich', region: 'Steiermark',
    title: 'Vorau – Barockes Stift und historischer Markt im Joglland | Europe Explorer',
    description: 'Entdecken Sie Vorau in der Oststeiermark mit dem 1163 gegründeten Augustiner-Chorherrenstift, der Barockkirche und dem historischen Ortskern.',
    kicker: 'Klosterkultur in den Hügeln der Oststeiermark',
    lead: 'Über dem historischen Markt Vorau erhebt sich ein weitläufiges Augustiner-Chorherrenstift, dessen Geschichte 1163 begann. Barockkirche, Bibliothek mit mittelalterlichen Handschriften und das alte Rathaus erzählen gemeinsam von einem Ort, an dem Glaube, Bildung und Handwerk über Jahrhunderte zusammenwirkten.',
    support: 'Entdecken Sie das Stift, den historischen Ortskern und die Landschaft des Jogllands auf der Europe-Explorer-Karte.',
    cta: 'Vorau auf der Karte entdecken',
    storyTitle: 'Ein Markt, dessen Geschichte das Stift prägte',
    factLabel: 'Wussten Sie schon?',
    fact: 'Die Stiftsbibliothek Vorau bewahrt Hunderte Handschriften und historische Drucke; ihr Rokokosaal wurde 1731 fertiggestellt.',
    imageAlt: 'Barocke Fassade des Augustiner-Chorherrenstifts Vorau mit den beiden Kirchtürmen.',
    back: 'Zurück in die Steiermark',
    story: 'Vorau liegt in der Oststeiermark zwischen dem Wechsel im Norden und dem Masenberg im Süden. Erstmals urkundlich erwähnt wurde der Ort 1149; prägend war die Gründung des Augustiner-Chorherrenstifts durch Markgraf Otakar III. im Jahr 1163. Das Kloster zog Handwerker und Händler an und trug dazu bei, dass Vorau 1280 das Marktrecht erhielt. Die barocke Stiftsanlage bildet bis heute das Wahrzeichen über dem Ortskern. Die zwischen 1660 und 1662 neu errichtete Kirche beeindruckt mit ihrer reichen Freskenausstattung. Die Bibliothek von 1731 bewahrt wertvolle mittelalterliche Handschriften und historische Drucke. Im Zentrum erinnern das alte Rathaus und die Plätze an die lange Geschichte des Marktes. So verbindet Vorau Klosterkultur, steirische Ortsgeschichte und die Hügellandschaft des Jogllands.'
  },
  en: {
    locale: 'en_AT', country: 'Austria', region: 'Styria',
    title: 'Vorau – Baroque Abbey and Historic Market Town in the Joglland | Europe Explorer',
    description: 'Discover Vorau in eastern Styria, home to an Augustinian abbey founded in 1163, a Baroque church, a historic library and a traditional town centre.',
    kicker: 'Monastic heritage among the hills of eastern Styria',
    lead: 'A remarkable Augustinian abbey rises above the historic market town of Vorau. Founded in 1163, the monastery shaped local life for centuries; its Baroque church, library of medieval manuscripts and the old town hall reveal the many layers of this Styrian place.',
    support: 'Explore the abbey, Vorau’s historic centre and the surrounding Joglland landscape on the Europe Explorer map.',
    cta: 'Explore Vorau on the map',
    storyTitle: 'A market town shaped by its abbey',
    factLabel: 'Did you know?',
    fact: 'Vorau Abbey’s library preserves hundreds of manuscripts and historic printed works; its Rococo hall was completed in 1731.',
    imageAlt: 'Baroque frontage of Vorau Abbey with the two towers of its church.',
    back: 'Back to Styria',
    story: 'Vorau lies in eastern Styria, between the Wechsel range and the Masenberg. First recorded in 1149, the settlement took a decisive turn when Margrave Otakar III founded the Augustinian Canons’ monastery here in 1163. The abbey attracted craftspeople and traders, helping Vorau gain market rights in 1280. Its Baroque complex still crowns the historic town centre. Rebuilt between 1660 and 1662, the abbey church is known for its richly decorated interior and frescoes. The library, completed in 1731, preserves medieval manuscripts and historic books. Below the monastery, the old town hall and market squares recall the town’s civic past. Vorau brings together a living monastic tradition, the story of a Styrian market town and the rolling landscape of the Joglland.'
  },
  es: {
    locale: 'es_AT', country: 'Austria', region: 'Estiria',
    title: 'Vorau – abadía barroca y casco histórico en el Joglland | Europe Explorer',
    description: 'Descubre Vorau, en la Estiria oriental: su monasterio agustino fundado en 1163, la iglesia barroca, la biblioteca histórica y el centro del pueblo.',
    kicker: 'Herencia monástica entre las colinas de Estiria oriental',
    lead: 'Sobre el casco histórico de Vorau se alza un notable monasterio de canónigos agustinos, fundado en 1163. Su iglesia barroca, la biblioteca con manuscritos medievales y el antiguo ayuntamiento cuentan la historia de una localidad donde la fe, la cultura y los oficios han estado unidos durante siglos.',
    support: 'Explora el monasterio, el centro histórico de Vorau y el paisaje del Joglland en el mapa de Europe Explorer.',
    cta: 'Explorar Vorau en el mapa',
    storyTitle: 'Una localidad marcada por la historia de su abadía',
    factLabel: '¿Sabías que…?',
    fact: 'La biblioteca del monasterio de Vorau conserva cientos de manuscritos y libros históricos; su sala rococó se terminó en 1731.',
    imageAlt: 'Fachada barroca del monasterio agustino de Vorau con las dos torres de la iglesia.',
    back: 'Volver a Estiria',
    story: 'Vorau se encuentra en la Estiria oriental, entre el macizo del Wechsel y el monte Masenberg. La localidad aparece documentada en 1149, pero su historia cambió con la fundación del monasterio de canónigos agustinos por el margrave Otakar III en 1163. La abadía atrajo a artesanos y comerciantes y contribuyó a que Vorau obtuviera derechos de mercado en 1280. Su conjunto barroco domina el casco histórico desde una colina. La iglesia abacial, reconstruida entre 1660 y 1662, destaca por sus frescos y su decoración. La biblioteca, terminada en 1731, conserva manuscritos medievales y libros históricos. En el centro, el antiguo ayuntamiento y las plazas recuerdan la historia local. Vorau reúne una tradición monástica viva, la historia de un mercado estirio y el paisaje ondulado del Joglland.'
  },
  fr: {
    locale: 'fr_AT', country: 'Autriche', region: 'Styrie',
    title: 'Vorau – abbaye baroque et bourg historique du Joglland | Europe Explorer',
    description: 'Découvrez Vorau en Styrie orientale, son abbaye des chanoines augustins fondée en 1163, son église baroque et son centre historique.',
    kicker: 'Un héritage monastique dans les collines de Styrie orientale',
    lead: 'Une vaste abbaye des chanoines augustins domine le bourg historique de Vorau. Fondé en 1163, le monastère a marqué la vie locale pendant des siècles ; son église baroque, sa bibliothèque de manuscrits médiévaux et l’ancien hôtel de ville racontent les multiples facettes de ce lieu styrien.',
    support: 'Explorez l’abbaye, le centre historique de Vorau et les paysages du Joglland sur la carte Europe Explorer.',
    cta: 'Explorer Vorau sur la carte',
    storyTitle: 'Un bourg façonné par l’histoire de son abbaye',
    factLabel: 'Le saviez-vous ?',
    fact: 'La bibliothèque de l’abbaye de Vorau conserve des centaines de manuscrits et d’ouvrages anciens ; sa salle rococo date de 1731.',
    imageAlt: 'Façade baroque de l’abbaye de Vorau et les deux tours de son église.',
    back: 'Retour en Styrie',
    story: 'Vorau se trouve en Styrie orientale, entre le massif du Wechsel et le mont Masenberg. Mentionné pour la première fois en 1149, le lieu prend un tournant avec la fondation du monastère des chanoines augustins par le margrave Otakar III en 1163. L’abbaye attire artisans et commerçants et contribue à l’obtention du droit de marché en 1280. Son ensemble baroque domine encore le centre historique. Reconstruite entre 1660 et 1662, l’église abbatiale se distingue par ses fresques et son décor intérieur. La bibliothèque, achevée en 1731, conserve des manuscrits médiévaux et des ouvrages anciens. En contrebas, l’ancien hôtel de ville et les places racontent l’histoire de la localité. Vorau associe tradition monastique vivante, mémoire d’un bourg styrien et paysages vallonnés du Joglland.'
  },
  it: {
    locale: 'it_AT', country: 'Austria', region: 'Stiria',
    title: 'Vorau – abbazia barocca e borgo storico nel Joglland | Europe Explorer',
    description: 'Scopri Vorau, nella Stiria orientale: il monastero agostiniano fondato nel 1163, la chiesa barocca, la biblioteca storica e il centro del borgo.',
    kicker: 'Un patrimonio monastico tra le colline della Stiria orientale',
    lead: 'Un vasto monastero agostiniano domina il centro storico di Vorau. Fondato nel 1163, ha segnato la vita del borgo per secoli; la chiesa barocca, la biblioteca con manoscritti medievali e il vecchio municipio raccontano le diverse anime di questo luogo stiriano.',
    support: 'Esplora il monastero, il centro storico di Vorau e il paesaggio dello Joglland sulla mappa di Europe Explorer.',
    cta: 'Esplora Vorau sulla mappa',
    storyTitle: 'Un borgo plasmato dalla storia del monastero',
    factLabel: 'Lo sapevi?',
    fact: 'La biblioteca abbaziale di Vorau conserva centinaia di manoscritti e libri storici; la sala rococò fu completata nel 1731.',
    imageAlt: 'Facciata barocca del monastero agostiniano di Vorau con le due torri della chiesa.',
    back: 'Torna in Stiria',
    story: 'Vorau si trova nella Stiria orientale, tra il massiccio del Wechsel e il monte Masenberg. La località è attestata per la prima volta nel 1149, ma la sua storia cambiò con la fondazione del monastero dei canonici agostiniani da parte del margravio Otakar III nel 1163. L’abbazia attirò artigiani e commercianti e contribuì ai diritti di mercato ottenuti nel 1280. Il complesso barocco domina ancora il centro storico. La chiesa abbaziale, ricostruita tra il 1660 e il 1662, custodisce affreschi e una ricca decorazione. La biblioteca del 1731 conserva manoscritti medievali e libri antichi. Più in basso, il vecchio municipio e le piazze raccontano la storia del borgo. Vorau unisce una tradizione monastica viva, la memoria di un mercato stiriano e le colline del Joglland.'
  },
  nl: {
    locale: 'nl_AT', country: 'Oostenrijk', region: 'Stiermarken',
    title: 'Vorau – barok klooster en historisch marktstadje in het Joglland | Europe Explorer',
    description: 'Ontdek Vorau in Oost-Stiermarken met het augustijnenklooster uit 1163, de barokke kerk, de historische bibliotheek en het oude centrum.',
    kicker: 'Kloostererfgoed tussen de heuvels van Oost-Stiermarken',
    lead: 'Boven het historische marktstadje Vorau ligt een indrukwekkend augustijnenklooster. Het werd gesticht in 1163 en bepaalde eeuwenlang het plaatselijke leven. De barokke kerk, de bibliotheek met middeleeuwse handschriften en het oude raadhuis vertellen samen het verhaal van deze Stiermarkse plaats.',
    support: 'Ontdek het klooster, het historische centrum van Vorau en het landschap van het Joglland op de kaart van Europe Explorer.',
    cta: 'Ontdek Vorau op de kaart',
    storyTitle: 'Een marktstadje gevormd door het klooster',
    factLabel: 'Wist je dat?',
    fact: 'De kloosterbibliotheek van Vorau bewaart honderden handschriften en historische boeken; de rococozaal werd in 1731 voltooid.',
    imageAlt: 'Barokke voorgevel van het augustijnenklooster Vorau met de twee kerktorens.',
    back: 'Terug naar Stiermarken',
    story: 'Vorau ligt in Oost-Stiermarken, tussen het Wechselmassief en de Masenberg. De plaats wordt voor het eerst vermeld in 1149, maar kreeg een impuls door de stichting van het augustijnse koorherenstift door markgraaf Otakar III in 1163. Het klooster trok ambachtslieden en handelaren aan en droeg ertoe bij dat Vorau in 1280 marktrechten kreeg. Het barokke complex vormt nog altijd het herkenningspunt boven de dorpskern. De kloosterkerk werd tussen 1660 en 1662 herbouwd en valt op door haar fresco’s en rijke interieur. De bibliotheek uit 1731 bewaart middeleeuwse handschriften en oude boeken. In het centrum herinneren het raadhuis en de pleinen aan de geschiedenis van de markt. Vorau verbindt een levende kloostertraditie met Stiermarkse geschiedenis en het glooiende landschap van het Joglland.'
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Vorau</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Vorau', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.40737, longitude: 15.88919 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Vorau', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Vorau</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
