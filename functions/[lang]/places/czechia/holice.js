import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/holice'
const DESTINATION_ID = 'cz-holice'
const REGION_ID = 'cz-east-bohemia'
const CENTER = { lat: '50.068306', lon: '15.986417', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Holice%2C_Jungmannova%2C_kostel_a_fara.jpg/960px-Holice%2C_Jungmannova%2C_kostel_a_fara.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Holice,_Jungmannova,_kostel_a_fara.jpg',
  author: 'ŠJů',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const LANGS = {"cs":{"locale":"cs_CZ","title":"Holice – kostel sv. Martina a Africké muzeum Emila Holuba | Europe Explorer","description":"Objevte Holice: barokní kostel sv. Martina, stopy středověké tvrze a Africké muzeum cestovatele Emila Holuba.","kicker":"Město, odkud Emil Holub vyrazil poznávat Afriku","lead":"Holice spojují barokní dominantu sv. Martina s příběhem Emila Holuba, rodáka, jehož africké výpravy připomíná zdejší muzeum.","storyTitle":"Od středověké tvrze k africkým výpravám","factLabel":"Věděli jste?","fact":"Emil Holub se v Holicích narodil 7. října 1847. Africké muzeum v jeho rodném městě bylo otevřeno v roce 1966.","support":"Prozkoumejte kostel sv. Martina, Africké muzeum i další místa Holic a okolí přímo na mapě Europe Exploreru.","cta":"Prozkoumat Holice","back":"Zpět na Europe Explorer","imageAlt":"Barokní kostel svatého Martina a přilehlá fara v Holicích.","hook":"Holice se rozvíjely na okraji lesa Království, jehož mýcení na konci 13. století otevřelo kraj osídlení. První písemná zmínka pochází z roku 1336, české jméno Holicz se objevuje roku 1349. Za Šternberků se městečko stalo centrem panství. S místní tvrzí se pojí příběh Kunhuty, která se tu měla narodit roku 1425 a později se stala první manželkou Jiřího z Poděbrad. Dnešnímu středu dominuje kostel sv. Martina, barokní stavba podle plánů Kiliána Ignáce Dientzenhofera, dokončená roku 1739. Holice jsou také rodištěm cestovatele Emila Holuba: narodil se tu roku 1847 a jeho africké výpravy připomíná muzeum otevřené roku 1966. Město tak spojuje středověké dějiny, barokní architekturu a příběh člověka, který zamířil až k Viktoriiným vodopádům."},"de":{"locale":"de_DE","title":"Holice – St.-Martins-Kirche und Afrikamuseum Emil Holubs | Europe Explorer","description":"Entdecken Sie Holice mit der barocken Martinskirche, Spuren der mittelalterlichen Festung und dem Afrikamuseum Emil Holubs.","kicker":"Die Heimatstadt des Afrikaforschers Emil Holub","lead":"Holice verbindet die barocke Martinskirche mit der Geschichte Emil Holubs, dessen Afrikareisen ein Museum in seiner Geburtsstadt würdigt.","storyTitle":"Von der mittelalterlichen Festung zu Afrikareisen","factLabel":"Schon gewusst?","fact":"Emil Holub wurde am 7. Oktober 1847 in Holice geboren. Das Afrikamuseum seiner Heimatstadt öffnete 1966.","support":"Entdecken Sie die Martinskirche, das Afrikamuseum und weitere Orte in Holice und Umgebung auf der Europe-Explorer-Karte.","cta":"Holice entdecken","back":"Zurück zu Europe Explorer","imageAlt":"Die barocke Martinskirche und das angrenzende Pfarrhaus in Holice.","hook":"Holice entstand am Rand des Waldes Království, dessen Rodung Ende des 13. Jahrhunderts neue Besiedlung ermöglichte. Erstmals erwähnt wurde der Ort 1336, der Name Holicz erscheint 1349. Unter den Herren von Šternberk wurde er Mittelpunkt einer Herrschaft. Die frühere Festung verbindet sich mit Kunhuta, die hier 1425 geboren worden sein soll und später Georgs von Podiebrad erste Ehefrau wurde. Das Stadtbild prägt die barocke Martinskirche, nach Plänen von Kilian Ignaz Dientzenhofer errichtet und 1739 vollendet. Holice ist Geburtsort des Afrikaforschers Emil Holub, der hier 1847 zur Welt kam. Seine Expeditionen erinnert das 1966 eröffnete Afrikamuseum. So verbindet die Stadt mittelalterliche Geschichte, barocke Baukunst und die Erinnerung an einen Forscher, dessen Reisen ihn bis zu den Victoriafällen führten."},"en":{"locale":"en_US","title":"Holice – St Martin’s Church and Emil Holub African Museum | Europe Explorer","description":"Discover Holice, with its Baroque St Martin’s Church, traces of a medieval fortress and the African Museum of Emil Holub.","kicker":"The hometown of African explorer Emil Holub","lead":"Holice pairs the Baroque landmark of St Martin’s Church with the story of Emil Holub, whose African journeys are remembered in his hometown museum.","storyTitle":"From a medieval stronghold to African expeditions","factLabel":"Did you know?","fact":"Emil Holub was born in Holice on 7 October 1847. The African Museum in his hometown opened in 1966.","support":"Explore St Martin’s Church, the African Museum and other places in Holice and its surroundings on the Europe Explorer map.","cta":"Explore Holice","back":"Back to Europe Explorer","imageAlt":"Baroque Church of St Martin and its adjoining rectory in Holice.","hook":"Holice grew beside the former Království forest, where woodland clearances encouraged settlement in the late 13th century. The first record dates to 1336; the name Holicz appears in 1349. Under the Šternberk family, it became the centre of an estate. Local tradition links its former fortress with Kunhuta, reportedly born here in 1425 and later the first wife of George of Poděbrady. The centre is marked by the Baroque Church of St Martin, designed by Kilian Ignaz Dientzenhofer and completed in 1739. Holice is also the birthplace of African explorer Emil Holub, born here in 1847. His journeys are commemorated by the African Museum, opened in 1966. Holice brings together medieval history, Baroque architecture and the story of a local traveller whose curiosity carried him to Victoria Falls."},"es":{"locale":"es_ES","title":"Holice – iglesia de San Martín y Museo Africano de Emil Holub | Europe Explorer","description":"Descubre Holice, su iglesia barroca de San Martín, los restos de una fortaleza medieval y el Museo Africano de Emil Holub.","kicker":"La ciudad natal del explorador africano Emil Holub","lead":"Holice une la iglesia barroca de San Martín con la historia de Emil Holub, cuyas expediciones africanas recuerda el museo de su ciudad natal.","storyTitle":"De una fortaleza medieval a las expediciones africanas","factLabel":"¿Sabías que…?","fact":"Emil Holub nació en Holice el 7 de octubre de 1847. El Museo Africano de su ciudad natal abrió en 1966.","support":"Explora la iglesia de San Martín, el Museo Africano y otros lugares de Holice y sus alrededores en el mapa de Europe Explorer.","cta":"Explorar Holice","back":"Volver a Europe Explorer","imageAlt":"La iglesia barroca de San Martín y la casa parroquial contigua en Holice.","hook":"Holice creció junto al bosque de Království, cuya tala favoreció nuevos asentamientos a finales del siglo XIII. La mención más antigua data de 1336; el nombre Holicz aparece en 1349. Bajo la familia Šternberk, la localidad se convirtió en centro de un señorío. La antigua fortaleza está ligada a Kunhuta, nacida aquí, según la tradición, en 1425 y más tarde esposa de Jorge de Poděbrady. El centro está presidido por la iglesia barroca de San Martín, diseñada por Kilián Ignác Dientzenhofer y terminada en 1739. Holice es también la ciudad natal del explorador africano Emil Holub, nacido aquí en 1847. Sus expediciones se recuerdan en el Museo Africano, inaugurado en 1966. La ciudad reúne historia medieval, arquitectura barroca y la memoria de un viajero que llegó hasta las cataratas Victoria."},"fr":{"locale":"fr_FR","title":"Holice – église Saint-Martin et musée africain d’Emil Holub | Europe Explorer","description":"Découvrez Holice, son église baroque Saint-Martin, les vestiges d’une forteresse médiévale et le musée africain d’Emil Holub.","kicker":"La ville natale de l’explorateur africain Emil Holub","lead":"Holice associe l’église baroque Saint-Martin à l’histoire d’Emil Holub, dont les expéditions africaines sont racontées dans le musée de sa ville natale.","storyTitle":"De la forteresse médiévale aux expéditions africaines","factLabel":"Le saviez-vous ?","fact":"Emil Holub est né à Holice le 7 octobre 1847. Le musée africain de sa ville natale a ouvert en 1966.","support":"Explorez l’église Saint-Martin, le musée africain et d’autres lieux de Holice et des environs sur la carte Europe Explorer.","cta":"Explorer Holice","back":"Retour à Europe Explorer","imageAlt":"L’église baroque Saint-Martin et le presbytère voisin à Holice.","hook":"Holice s’est développée à la lisière de la forêt de Království, dont le défrichement favorisa l’installation de nouveaux habitants à la fin du XIIIe siècle. La première mention date de 1336 ; le nom Holicz apparaît en 1349. Sous les Šternberk, la localité devint le centre d’une seigneurie. L’ancienne forteresse est liée à Kunhuta, née ici, dit-on, en 1425 avant de devenir l’épouse de Georges de Poděbrady. Le centre est dominé par l’église baroque Saint-Martin, conçue par Kilián Ignác Dientzenhofer et achevée en 1739. Holice est aussi la ville natale de l’explorateur africain Emil Holub, né ici en 1847. Ses expéditions sont évoquées par le musée africain, ouvert en 1966. La ville associe héritage médiéval, architecture baroque et mémoire d’un voyageur parti jusqu’aux chutes Victoria."},"it":{"locale":"it_IT","title":"Holice – chiesa di San Martino e Museo Africano di Emil Holub | Europe Explorer","description":"Scopri Holice, la chiesa barocca di San Martino, le tracce della fortezza medievale e il Museo Africano di Emil Holub.","kicker":"La città natale dell’esploratore africano Emil Holub","lead":"Holice unisce la chiesa barocca di San Martino alla storia di Emil Holub, ricordato nella sua città natale con un museo dedicato ai viaggi in Africa.","storyTitle":"Dalla fortezza medievale alle spedizioni africane","factLabel":"Lo sapevi?","fact":"Emil Holub nacque a Holice il 7 ottobre 1847. Il Museo Africano della sua città natale fu inaugurato nel 1966.","support":"Esplora la chiesa di San Martino, il Museo Africano e altri luoghi di Holice e dintorni sulla mappa Europe Explorer.","cta":"Esplora Holice","back":"Torna a Europe Explorer","imageAlt":"La chiesa barocca di San Martino e la canonica adiacente a Holice.","hook":"Holice si sviluppò ai margini dell’antica foresta di Království, il cui disboscamento favorì nuovi insediamenti alla fine del XIII secolo. La prima menzione risale al 1336; il nome Holicz compare nel 1349. Sotto la famiglia Šternberk il centro divenne sede di una signoria. Alla fortezza locale è legata Kunhuta, nata qui, secondo la tradizione, nel 1425 e in seguito moglie di Giorgio di Poděbrady. Il centro è dominato dalla chiesa barocca di San Martino, progettata da Kilián Ignác Dientzenhofer e completata nel 1739. Holice è la città natale dell’esploratore africano Emil Holub, nato qui nel 1847. Le sue spedizioni sono ricordate dal Museo Africano, inaugurato nel 1966. La città unisce storia medievale, architettura barocca e il ricordo di un viaggiatore giunto fino alle cascate Vittoria."},"nl":{"locale":"nl_NL","title":"Holice – Sint-Martinuskerk en Afrikaans Museum van Emil Holub | Europe Explorer","description":"Ontdek Holice met de barokke Sint-Martinuskerk, sporen van een middeleeuwse burcht en het Afrikamuseum van Emil Holub.","kicker":"De geboorteplaats van Afrikaonderzoeker Emil Holub","lead":"Holice verbindt de barokke Sint-Martinuskerk met het verhaal van Emil Holub, wiens Afrikaanse reizen in een museum in zijn geboortestad worden herdacht.","storyTitle":"Van middeleeuwse burcht tot Afrikaanse expedities","factLabel":"Wist je dat?","fact":"Emil Holub werd op 7 oktober 1847 in Holice geboren. Het Afrikamuseum in zijn geboortestad opende in 1966.","support":"Ontdek de Sint-Martinuskerk, het Afrikamuseum en andere plekken in Holice en omgeving op de kaart van Europe Explorer.","cta":"Ontdek Holice","back":"Terug naar Europe Explorer","imageAlt":"De barokke Sint-Martinuskerk en de aangrenzende pastorie in Holice.","hook":"Holice ontstond aan de rand van het woud Království, waar ontginning aan het einde van de 13e eeuw nieuwe bewoning mogelijk maakte. De eerste vermelding dateert uit 1336; de naam Holicz verschijnt in 1349. Onder de familie Šternberk werd Holice het centrum van een landgoed. De voormalige burcht is verbonden met Kunhuta, die hier volgens de overlevering in 1425 werd geboren en later echtgenote werd van George van Poděbrady. Het centrum wordt beheerst door de Sint-Martinuskerk, ontworpen door Kilián Ignác Dientzenhofer en voltooid in 1739. Holice is de geboorteplaats van Afrikaonderzoeker Emil Holub, geboren in 1847. Zijn expedities worden herdacht in het Afrikamuseum, geopend in 1966. Zo verbindt Holice middeleeuwse geschiedenis, barokke architectuur en het verhaal van een reiziger die tot aan de Victoriawatervallen trok."}}


function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character])
}
function mapUrl(lang) {
  return '/?' + new URLSearchParams({
    view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon,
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
  const region = (regionRegistry.regions || []).find(item =>
    item.id === REGION_ID &&
    item.record_status === 'active' &&
    ['source_implemented', 'published'].includes(item.publication_status) &&
    item.route && item.source_file &&
    item.supported_languages?.includes(lang) &&
    item.destination_ids?.includes(DESTINATION_ID)
  )
  const regionName = region?.localized_names?.[lang] || REGION_FALLBACK[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">'
  ).join('\n')
  const languageLinks = SUPPORTED.map(code =>
    '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
    (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>'
  ).join('')
  const breadcrumbHtml = '<nav class="crumb" aria-label="Breadcrumb">' +
    '<a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    (region ? '<a href="/' + lang + escapeHtml(region.route) + '">' + escapeHtml(regionName) + '</a>' :
      '<span>' + escapeHtml(regionName) + '</span>') +
    '<span aria-hidden="true">›</span><span aria-current="page">Holice</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Holice',
      alternateName: ['Holice in Böhmen'],
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 50.068306, longitude: 15.986417 },
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Pardubice Region, Czechia' }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: regionName, item: SITE + '/' + lang + (region?.route || '/places/czechia/east-bohemia') },
        { '@type': 'ListItem', position: 3, name: 'Holice', item: canonical }
      ]
    }
  ]
  const html = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumbHtml}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Holice</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="720" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.hook)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${await destinationDiscoveryHtml(lang, DESTINATION_ID)}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
