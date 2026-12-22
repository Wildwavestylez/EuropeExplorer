import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/germany/pohlheim'
const CENTER = { lat: '50.5218', lon: '8.7105', zoom: '15' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Gr%C3%BCningen_Kirche_%281%29.jpg?width=1800',
  filePage: 'https://commons.wikimedia.org/wiki/File:Gr%C3%BCningen_Kirche_(1).jpg',
  author: 'Silke Koch',
  license: 'CC BY 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/3.0/'
}
const REGION = { cs: 'Hesensko', de: 'Hessen', en: 'Hesse', es: 'Hesse', fr: 'Hesse', it: 'Assia', nl: 'Hessen' }
const LANGS = {
  cs: {
    locale: 'cs_CZ', title: 'Pohlheim – město šesti částí na stopách římského Limesu | Europe Explorer',
    description: 'Poznejte Pohlheim v Hesensku: šest historických částí, římský Limes, hrad Grüningen a vyhlídkovou Grüninger Warte.',
    kicker: 'Šest historických míst, římská hranice a zelené okolí Gießenu',
    lead: 'Pohlheim není město s jediným starým centrem. Tvoří ho šest dříve samostatných obcí, jejichž příběhy se potkávají v krajině, kudy kdysi vedla hranice římské říše.',
    storyTitle: 'Město složené z vesnic a příběhů starých staletí',
    story: 'Pohlheim vznikl spojením šesti obcí v roce 1971 a městská práva získal v roce 1974. Jeho jméno odkazuje na zaniklou osadu Pfahlheim a na římský Limes, který procházel dnešním územím. Staré písemné prameny připomínají Alt-Pohlheim už roku 793; některé dnešní části, například Dorf-Güll, Grüningen a Holzheim, se objevují v listinách z konce 8. století. Nejvýraznější historickou stopou Grüningenu je hrad, doložený roku 1394 a spojovaný s někdejšími městskými právy. Po devastaci za třicetileté války z něj zůstaly ruiny, které místní postupně obnovovali. Nedaleko stojí Grüninger Warte: dnešní věž je pozůstatkem větrného mlýna z 18. století, ale na stejném místě bývala už v roce 1445 strážní věž. Z jejího okolí lze zahlédnout stopy Limesu a širokou krajinu směrem k Taunusu a Wetterau. Pohlheim tak nabízí spíše rozptýlené historické objevy, pěší výlety a venkovský charakter než jednu monumentální městskou scenérii.',
    factLabel: 'Věděli jste?', fact: 'Grüninger Warte stojí na místě středověké strážní věže; později zde byl postaven větrný mlýn, jehož ruina dnes slouží jako vyhlídka.',
    support: 'Na mapě Europe Exploreru můžete objevovat historické části Pohlheimu, památky i stopy římské hranice v okolní krajině.',
    cta: 'Prozkoumat na mapě', back: 'Zpět na Europe Explorer',
    imageAlt: 'Evangelický kostel v historické části Grüningen, dnes součásti Pohlheimu'
  },
  de: {
    locale: 'de_DE', title: 'Pohlheim – sechs Ortsteile auf den Spuren des römischen Limes | Europe Explorer',
    description: 'Entdecke Pohlheim in Hessen: sechs historische Ortsteile, den römischen Limes, Burg Grüningen und den Aussichtspunkt Grüninger Warte.',
    kicker: 'Sechs historische Orte, die römische Grenze und das grüne Umland von Gießen',
    lead: 'Pohlheim besitzt keine einzelne historische Altstadt. Die Stadt vereint sechs ehemals selbstständige Gemeinden, deren Geschichte sich in einer Landschaft trifft, durch die einst die Grenze des Römischen Reiches verlief.',
    storyTitle: 'Eine Stadt aus Dörfern und Geschichten vieler Jahrhunderte',
    story: 'Pohlheim entstand 1971 durch den Zusammenschluss von sechs Gemeinden und erhielt 1974 die Stadtrechte. Der Name verweist auf das untergegangene Dorf Pfahlheim und auf den römischen Limes, der durch das heutige Stadtgebiet verlief. Alt-Pohlheim wird bereits 793 in einer historischen Quelle erwähnt; einige heutige Ortsteile wie Dorf-Güll, Grüningen und Holzheim erscheinen in Urkunden aus dem späten 8. Jahrhundert. Grüningens markantestes historisches Zeugnis ist die Burg, die 1394 urkundlich belegt ist und mit den damaligen Stadtrechten verbunden wird. Nach Zerstörungen im Dreißigjährigen Krieg blieb eine Ruine zurück, die über Jahrzehnte von engagierten Einwohnern teilweise wiederhergestellt wurde. In der Nähe liegt die Grüninger Warte: Der heutige Turm ist der Rest einer Windmühle aus dem 18. Jahrhundert, doch bereits 1445 stand an derselben Stelle ein mittelalterlicher Beobachtungsturm. Von hier lassen sich Spuren des Limes und weite Landschaften bis zum Taunus und in die Wetterau entdecken. Pohlheim lädt deshalb eher zu verstreuten historischen Entdeckungen, Spaziergängen und ländlichen Ausblicken ein als zu einer einzigen monumentalen Stadtkulisse.',
    factLabel: 'Schon gewusst?', fact: 'Die Grüninger Warte steht auf dem Standort eines mittelalterlichen Wachtturms; später wurde dort eine Windmühle errichtet, deren Ruine heute als Aussichtspunkt dient.',
    support: 'Entdecke auf der Europe-Explorer-Karte die historischen Ortsteile, Sehenswürdigkeiten und Spuren der römischen Grenze in der Umgebung.',
    cta: 'Auf der Karte entdecken', back: 'Zurück zu Europe Explorer',
    imageAlt: 'Evangelische Kirche im historischen Ortsteil Grüningen, heute Teil von Pohlheim'
  },
  en: {
    locale: 'en_US', title: 'Pohlheim – six historic districts along the Roman Limes | Europe Explorer',
    description: 'Explore Pohlheim in Hesse: six historic districts, the Roman Limes, Grüningen Castle and the Grüninger Warte viewpoint.',
    kicker: 'Six historic places, a Roman frontier and the green countryside near Giessen',
    lead: 'Pohlheim has no single old town. It brings together six formerly independent villages whose stories meet in a landscape once crossed by the frontier of the Roman Empire.',
    storyTitle: 'A town formed from villages and centuries of local history',
    story: 'Pohlheim was formed by merging six communities in 1971 and received town status in 1974. Its name recalls the lost settlement of Pfahlheim and the Roman Limes, which crossed the area now within the town. Alt-Pohlheim appears in a record as early as 793, while some present-day districts—including Dorf-Güll, Grüningen and Holzheim—are mentioned in documents from the late eighth century. Grüningen’s most striking historic landmark is its castle, documented in 1394 and associated with the settlement’s former town rights. It fell into ruin after destruction during the Thirty Years’ War, and local efforts gradually restored parts of it. Nearby stands the Grüninger Warte: today’s tower is the remnant of an eighteenth-century windmill, but a medieval watchtower had occupied the same spot by 1445. From the surrounding heights, visitors can spot traces of the Limes and look across the countryside towards the Taunus and Wetterau. Pohlheim is best discovered through its scattered heritage, walking routes and rural character rather than one grand urban panorama.',
    factLabel: 'Did you know?', fact: 'The Grüninger Warte occupies the site of a medieval watchtower; a windmill was later built there, and its ruin now serves as a viewpoint.',
    support: 'Explore Pohlheim’s historic districts, landmarks and traces of the Roman frontier in the surrounding countryside on the Europe Explorer map.',
    cta: 'Explore on the map', back: 'Back to Europe Explorer',
    imageAlt: 'Evangelical church in historic Grüningen, now part of Pohlheim'
  },
  es: {
    locale: 'es_ES', title: 'Pohlheim – seis barrios históricos tras las huellas del Limes romano | Europe Explorer',
    description: 'Descubre Pohlheim, en Hesse: seis barrios históricos, el Limes romano, el castillo de Grüningen y el mirador Grüninger Warte.',
    kicker: 'Seis lugares históricos, la frontera romana y el paisaje verde cerca de Gießen',
    lead: 'Pohlheim no tiene un único casco antiguo. Reúne seis pueblos que antes eran independientes y cuyas historias se encuentran en un paisaje atravesado antaño por la frontera del Imperio romano.',
    storyTitle: 'Una ciudad formada por pueblos y siglos de historia local',
    story: 'Pohlheim nació de la unión de seis municipios en 1971 y obtuvo el título de ciudad en 1974. Su nombre recuerda al asentamiento desaparecido de Pfahlheim y al Limes romano, que cruzaba el territorio actual. Alt-Pohlheim aparece en una fuente ya en 793, y algunos barrios actuales, como Dorf-Güll, Grüningen y Holzheim, se mencionan en documentos de finales del siglo VIII. El principal vestigio histórico de Grüningen es su castillo, documentado en 1394 y relacionado con los antiguos derechos urbanos del lugar. Tras los daños de la Guerra de los Treinta Años quedó en ruinas, y los vecinos fueron restaurando parte del conjunto durante décadas. Cerca se encuentra Grüninger Warte: la torre actual es el resto de un molino de viento del siglo XVIII, aunque en el mismo sitio ya había una torre de vigilancia medieval en 1445. Desde sus alrededores se pueden reconocer huellas del Limes y contemplar el paisaje hacia Taunus y Wetterau. Pohlheim invita a descubrir un patrimonio repartido, senderos y ambiente rural, más que una única panorámica monumental.',
    factLabel: '¿Sabías que…?', fact: 'Grüninger Warte ocupa el lugar de una antigua torre de vigilancia medieval; más tarde se construyó allí un molino, cuyas ruinas hoy sirven como mirador.',
    support: 'Explora en el mapa de Europe Explorer los barrios históricos, los monumentos y las huellas de la frontera romana en el entorno.',
    cta: 'Explorar en el mapa', back: 'Volver a Europe Explorer',
    imageAlt: 'Iglesia evangélica del histórico barrio de Grüningen, hoy parte de Pohlheim'
  },
  fr: {
    locale: 'fr_FR', title: 'Pohlheim – six quartiers historiques sur les traces du limes romain | Europe Explorer',
    description: 'Découvrez Pohlheim en Hesse : six quartiers historiques, le limes romain, le château de Grüningen et le belvédère Grüninger Warte.',
    kicker: 'Six lieux historiques, la frontière romaine et la campagne verdoyante près de Gießen',
    lead: 'Pohlheim ne possède pas un seul centre ancien. La ville réunit six villages autrefois indépendants, dont les histoires se croisent dans un paysage jadis traversé par la frontière de l’Empire romain.',
    storyTitle: 'Une ville composée de villages et de siècles d’histoire locale',
    story: 'Pohlheim est née de la fusion de six communes en 1971 et a obtenu le statut de ville en 1974. Son nom rappelle le village disparu de Pfahlheim et le limes romain, qui traversait le territoire actuel. Alt-Pohlheim apparaît dans une source dès 793 ; plusieurs quartiers actuels, dont Dorf-Güll, Grüningen et Holzheim, sont mentionnés dans des documents de la fin du VIIIe siècle. Le principal témoignage historique de Grüningen est son château, attesté en 1394 et lié aux anciens droits urbains du lieu. Après les destructions de la guerre de Trente Ans, il ne resta qu’une ruine, partiellement restaurée au fil des décennies par les habitants. À proximité se trouve la Grüninger Warte : la tour actuelle est le vestige d’un moulin à vent du XVIIIe siècle, mais une tour de guet médiévale se dressait déjà au même endroit en 1445. Depuis les environs, on aperçoit des traces du limes et de vastes paysages vers le Taunus et la Wetterau. Pohlheim se découvre à travers un patrimoine dispersé, des promenades et une atmosphère rurale plutôt que par une grande scène urbaine unique.',
    factLabel: 'Le saviez-vous ?', fact: 'La Grüninger Warte occupe l’emplacement d’une tour de guet médiévale ; un moulin y fut ensuite construit et sa ruine sert aujourd’hui de belvédère.',
    support: 'Explorez sur la carte Europe Explorer les quartiers historiques, les monuments et les traces de la frontière romaine dans les environs.',
    cta: 'Explorer sur la carte', back: 'Retour à Europe Explorer',
    imageAlt: 'Église évangélique du quartier historique de Grüningen, aujourd’hui partie de Pohlheim'
  },
  it: {
    locale: 'it_IT', title: 'Pohlheim – sei quartieri storici sulle tracce del Limes romano | Europe Explorer',
    description: 'Scopri Pohlheim in Assia: sei quartieri storici, il Limes romano, il castello di Grüningen e il belvedere Grüninger Warte.',
    kicker: 'Sei luoghi storici, il confine romano e la campagna verde vicino a Gießen',
    lead: 'Pohlheim non ha un unico centro storico. Riunisce sei villaggi un tempo indipendenti, le cui storie si incontrano in un paesaggio attraversato dall’antica frontiera dell’Impero romano.',
    storyTitle: 'Una città nata da villaggi e secoli di storia locale',
    story: 'Pohlheim nacque dall’unione di sei comuni nel 1971 e ottenne il titolo di città nel 1974. Il nome richiama l’insediamento scomparso di Pfahlheim e il Limes romano, che attraversava il territorio attuale. Alt-Pohlheim è citato in una fonte già nel 793; alcuni quartieri odierni, tra cui Dorf-Güll, Grüningen e Holzheim, compaiono in documenti della fine dell’VIII secolo. La testimonianza storica più evidente di Grüningen è il castello, documentato nel 1394 e legato agli antichi diritti cittadini del luogo. Dopo le devastazioni della guerra dei Trent’anni rimase in rovina, e gli abitanti ne restaurarono gradualmente alcune parti. Poco distante si trova la Grüninger Warte: la torre attuale è ciò che resta di un mulino a vento del XVIII secolo, ma già nel 1445 nello stesso punto sorgeva una torre di guardia medievale. Dai dintorni si possono riconoscere tracce del Limes e ammirare il paesaggio verso Taunus e Wetterau. Pohlheim si esplora attraverso un patrimonio diffuso, percorsi a piedi e un carattere rurale, più che con un’unica grande veduta urbana.',
    factLabel: 'Lo sapevi?', fact: 'La Grüninger Warte sorge sul sito di una torre di guardia medievale; in seguito vi fu costruito un mulino, oggi ridotto a rudere e usato come punto panoramico.',
    support: 'Esplora sulla mappa Europe Explorer i quartieri storici, i monumenti e le tracce della frontiera romana nei dintorni.',
    cta: 'Esplora sulla mappa', back: 'Torna a Europe Explorer',
    imageAlt: 'Chiesa evangelica nel quartiere storico di Grüningen, oggi parte di Pohlheim'
  },
  nl: {
    locale: 'nl_NL', title: 'Pohlheim – zes historische wijken langs de sporen van de Romeinse Limes | Europe Explorer',
    description: 'Ontdek Pohlheim in Hessen: zes historische wijken, de Romeinse Limes, kasteel Grüningen en uitzichtpunt Grüninger Warte.',
    kicker: 'Zes historische plekken, de Romeinse grens en het groene landschap bij Gießen',
    lead: 'Pohlheim heeft niet één historische binnenstad. De stad bestaat uit zes voormalige zelfstandige dorpen, waarvan de verhalen samenkomen in een landschap waar ooit de grens van het Romeinse Rijk liep.',
    storyTitle: 'Een stad opgebouwd uit dorpen en eeuwen lokale geschiedenis',
    story: 'Pohlheim ontstond in 1971 door de samenvoeging van zes gemeenten en kreeg in 1974 stadsrechten. De naam verwijst naar de verdwenen nederzetting Pfahlheim en naar de Romeinse Limes, die door het huidige gebied liep. Alt-Pohlheim wordt al in een bron uit 793 genoemd; enkele huidige wijken, waaronder Dorf-Güll, Grüningen en Holzheim, komen voor in documenten uit de late achtste eeuw. Het opvallendste historische overblijfsel van Grüningen is het kasteel, dat in 1394 schriftelijk wordt vermeld en samenhangt met vroegere stadsrechten. Na verwoesting tijdens de Dertigjarige Oorlog bleef een ruïne over, die bewoners in de loop van tientallen jaren gedeeltelijk herstelden. Vlakbij ligt de Grüninger Warte: de huidige toren is een restant van een windmolen uit de achttiende eeuw, maar op dezelfde plek stond in 1445 al een middeleeuwse wachttoren. Vanuit de omgeving zijn sporen van de Limes en weidse uitzichten richting Taunus en Wetterau te ontdekken. Pohlheim nodigt uit tot het verkennen van verspreid erfgoed, wandelroutes en het landelijke karakter, eerder dan één monumentaal stadsbeeld.',
    factLabel: 'Wist je dat?', fact: 'De Grüninger Warte staat op de plek van een middeleeuwse wachttoren; later werd er een windmolen gebouwd, waarvan de ruïne nu als uitzichtpunt dient.',
    support: 'Ontdek op de Europe Explorer-kaart de historische wijken, bezienswaardigheden en sporen van de Romeinse grens in de omgeving.',
    cta: 'Verken op de kaart', back: 'Terug naar Europe Explorer',
    imageAlt: 'Evangelische kerk in het historische Grüningen, tegenwoordig onderdeel van Pohlheim'
  }
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'DE', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}
export async function onRequestGet({ params }) {
  const lang = SUPPORTED.includes(String(params.lang || '').toLowerCase()) ? String(params.lang).toLowerCase() : null
  if (!lang) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Pohlheim', containedInPlace: { '@type': 'AdministrativeArea', name: 'Hesse, Germany' }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: lang === 'cs' ? 'Německo' : lang === 'de' ? 'Deutschland' : lang === 'en' ? 'Germany' : lang === 'es' ? 'Alemania' : lang === 'fr' ? 'Allemagne' : lang === 'it' ? 'Germania' : 'Duitsland', item: SITE + '/' + lang + '/places/germany' },
      { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + '/places/germany/hessen' },
      { '@type': 'ListItem', position: 3, name: 'Pohlheim', item: canonical }
    ]}
  ]
  const relatedHtml = await destinationDiscoveryHtml(lang, 'de-pohlheim')
  const html = `<!doctype html><html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1500px;margin:auto;padding:0 24px}.topbar{display:flex;align-items:center;justify-content:space-between;padding:22px 0;border-bottom:1px solid #293849}.brand{font:800 22px Manrope,sans-serif;color:#f2b544;text-decoration:none;letter-spacing:-.04em}.nav{display:flex;gap:8px;flex-wrap:wrap}.nav a{color:#b8c5d2;text-decoration:none;padding:7px 9px;font:500 12px 'DM Mono',monospace}.nav a.active{color:#f2b544}.crumb{font:12px 'DM Mono',monospace;color:#93a5b8;margin:26px 0 18px}.crumb a{color:#f2b544;text-decoration:none}.hero{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:40px;align-items:center;padding:16px 0 36px}.eyebrow{font:12px 'DM Mono',monospace;color:#f2b544;text-transform:uppercase;letter-spacing:.1em}.kicker{font:600 16px Manrope,sans-serif;color:#b8c5d2;margin:14px 0}.hero h1{font:800 clamp(38px,6vw,72px)/1.02 Manrope,sans-serif;letter-spacing:-.055em;margin:10px 0 18px}.lead{font-size:18px;line-height:1.6;color:#d4dde6;max-width:680px}.support{font-size:14px;line-height:1.6;color:#9eafc0;margin:20px 0}.cta{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:14px 22px;border-radius:8px;background:#f2b544;color:#172434;font-weight:700;text-decoration:none}.photo{width:100%;height:auto;display:block;border-radius:12px;border:1px solid #344456}.story{max-width:850px;padding:34px 0 48px;border-top:1px solid #293849}.story h2,.related h2{font:700 28px Manrope,sans-serif;color:#f2b544}.story p{font-size:17px;line-height:1.8;color:#d4dde6}.fact{margin:24px 0;padding:20px 24px;border-left:3px solid #f2b544;background:#17283a}.fact h3{margin:0 0 8px;color:#f2b544;font:600 14px 'DM Mono',monospace}.fact p{margin:0;color:#d4dde6;line-height:1.65}.footer{border-top:1px solid #293849;padding:24px 0;color:#8294a8;font-size:12px}.footer a{color:#f2b544}@media(max-width:800px){.hero{grid-template-columns:1fr;gap:24px;padding-top:0}.hero h1{font-size:42px}.lead{font-size:16px}.photo{order:2}.topbar{align-items:flex-start;gap:12px;flex-direction:column}.shell{padding:0 18px}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/">EUROPE EXPLORER</a><nav class="nav" aria-label="Language">${languageLinks}</nav></header>
<nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/germany">${escapeHtml(jsonLd[1].itemListElement[0].name)}</a> / <a href="/${lang}/places/germany/hessen">${escapeHtml(REGION[lang])}</a> / Pohlheim</nav>
<main><section class="hero"><div><div class="eyebrow">${escapeHtml(jsonLd[1].itemListElement[0].name)} · ${escapeHtml(REGION[lang])}</div><p class="kicker">${escapeHtml(t.kicker)}</p><h1>Pohlheim</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} ↗</a></div><img class="photo" src="${PHOTO.src}" alt="${escapeHtml(t.imageAlt)}" width="3000" height="4736" fetchpriority="high"></section>
<section class="story"><h2>${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><aside class="fact"><h3>${escapeHtml(t.factLabel)}</h3><p>${escapeHtml(t.fact)}</p></aside></section>${relatedHtml}</main>
<footer class="footer">Europe Explorer · <a href="/">${escapeHtml(t.back)}</a> · <a href="${PHOTO.filePage}">Photo: ${escapeHtml(PHOTO.author)}</a> · <a href="${PHOTO.licenseUrl}">${escapeHtml(PHOTO.license)}</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300' } })
}
