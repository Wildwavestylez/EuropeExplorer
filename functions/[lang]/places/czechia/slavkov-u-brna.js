const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/slavkov-u-brna'
const CENTER = { lat: '49.1539', lon: '16.8765', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/7/7d/Slavkov.u.Brna-Austerlitz.castle.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Slavkov.u.Brna-Austerlitz.castle.jpg',
  author: 'Julo',
  license: 'Public domain',
  licenseUrl: 'https://commons.wikimedia.org/wiki/Template:PD-user'
}
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia',
  fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const REGION = {
  cs: 'Jižní Morava', de: 'Südmähren', en: 'South Moravia',
  es: 'Moravia del Sur', fr: 'Moravie du Sud',
  it: 'Moravia meridionale', nl: 'Zuid-Moravië'
}
const LANGS = {
  cs: {
    locale: 'cs_CZ', title: 'Slavkov u Brna – barokní zámek, zámecký park a historické město | Europe Explorer',
    description: 'Poznejte Slavkov u Brna: barokní zámek Kouniců, rozlehlý historický park, Palackého náměstí i příběhy města na jižní Moravě.',
    kicker: 'Město, kde se barokní elegance potkává s moravskou historií',
    lead: 'Slavkov u Brna není jen jméno známé z evropských dějin. Je to živé moravské město s mimořádným barokním zámkem, historickým centrem a rozlehlým parkem, který zve k pomalému objevování.',
    support: 'Na mapě Europe Exploreru prozkoumáte slavkovské centrum, architekturu, zámecký areál i další zajímavá místa v okolí.',
    cta: 'Prozkoumat město na mapě', storyTitle: 'Příběh města mezi Kounici a barokem',
    story: 'Kořeny Slavkova sahají do středověku. Kolem roku 1200 zde vznikla komenda Řádu německých rytířů a první písemná zmínka o místě pochází z roku 1237. Roku 1509 získali panství Kounicové, jejichž rod vtiskl městu i zdejšímu sídlu podobu, kterou obdivujeme dodnes. Renesanční zámek z konce 16. století se na přelomu 17. a 18. století proměnil v reprezentativní barokní rezidenci podle návrhů italského architekta Domenica Martinelliho. Její kompozici doplňuje park o rozloze 15,5 hektaru, jehož osy, bazény, sochy a čínský pavilon vyprávějí další kapitolu zahradní architektury. Na Palackého náměstí stojí pozdně renesanční radnice a klasicistní kostel Vzkříšení Páně; nedaleko se zachovala také synagoga připomínající někdejší židovskou čtvrť. Slavkov tak nabízí mnohem víc než jedinou historickou asociaci: je to město vrstev, architektury a příjemných pěších tras.',
    factLabel: 'Věděli jste?', fact: 'Zámecký park má rozlohu 15,5 hektaru a patří k nejvýznamnějším historickým zahradám na Moravě.',
    imageAlt: 'Barokní zámek Slavkov u Brna při pohledu z východu',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_DE', title: 'Slavkov u Brna – Barockschloss, Schlosspark und historische Stadt | Europe Explorer',
    description: 'Entdecken Sie Slavkov u Brna mit dem Barockschloss der Kaunitz, dem weitläufigen Schlosspark und dem historischen Stadtzentrum Südmährens.',
    kicker: 'Eine Stadt zwischen barocker Eleganz und mährischer Geschichte',
    lead: 'Slavkov u Brna ist mehr als ein Name aus der europäischen Geschichte. Die mährische Stadt begeistert mit einem außergewöhnlichen Barockschloss, einem historischen Zentrum und einem weitläufigen Park.',
    support: 'Auf der Europe-Explorer-Karte entdecken Sie die Altstadt, ihre Architektur, das Schlossensemble und weitere Orte der Umgebung.',
    cta: 'Stadt auf der Karte entdecken', storyTitle: 'Eine Stadt geprägt von den Kaunitz und dem Barock',
    story: 'Die Wurzeln von Slavkov reichen bis ins Mittelalter zurück. Um 1200 entstand hier eine Kommende des Deutschen Ritterordens; die erste schriftliche Erwähnung stammt aus dem Jahr 1237. 1509 gelangte das Gut in den Besitz der Familie Kaunitz, die dem Ort und seiner Residenz bis heute ihren Stempel aufdrückte. Aus dem Renaissanceschloss des späten 16. Jahrhunderts wurde um die Wende zum 18. Jahrhundert eine repräsentative Barockresidenz nach Entwürfen des italienischen Architekten Domenico Martinelli. Zum Ensemble gehört ein 15,5 Hektar großer Park mit Sichtachsen, Wasserbecken, Skulpturen und einem chinesischen Pavillon. Am Palacký-Platz stehen das spät­renaissancezeitliche Rathaus und die klassizistische Auferstehungskirche; unweit davon erinnert die Synagoge an das einstige jüdische Viertel. Slavkov bietet damit weit mehr als eine einzelne historische Assoziation: eine Stadt voller architektonischer Schichten und angenehmer Wege zu Fuß.',
    factLabel: 'Schon gewusst?', fact: 'Der Schlosspark umfasst 15,5 Hektar und zählt zu den bedeutendsten historischen Gartenanlagen Mährens.',
    imageAlt: 'Barockschloss Slavkov u Brna von Osten gesehen', back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_US', title: 'Slavkov u Brna – Baroque château, historic park and Moravian town | Europe Explorer',
    description: 'Explore Slavkov u Brna, with its grand Kaunitz Baroque château, landscaped historic park and characterful town centre in South Moravia.',
    kicker: 'A Moravian town shaped by Baroque elegance and layered history',
    lead: 'Slavkov u Brna is more than a name in European history. It is a welcoming Moravian town with an exceptional Baroque château, a historic centre and a spacious park made for slow exploration.',
    support: 'Explore the town centre, architecture, château grounds and other nearby places on the Europe Explorer map.',
    cta: 'Explore the town on the map', storyTitle: 'A town shaped by the Kaunitz family and the Baroque',
    story: 'Slavkov’s roots reach back to the Middle Ages. Around 1200, a commandery of the Teutonic Order was established here, and the place was first recorded in writing in 1237. In 1509 the estate passed to the Kaunitz family, whose influence shaped both the town and its residence. A Renaissance château built in the late sixteenth century was transformed around the turn of the eighteenth century into a grand Baroque residence based on designs by the Italian architect Domenico Martinelli. Its setting includes a 15.5-hectare park of formal axes, pools, sculpture and a Chinese pavilion. On Palacký Square, a late-Renaissance town hall stands near the Neoclassical Church of the Resurrection; the nearby synagogue recalls the town’s former Jewish quarter. Slavkov therefore offers much more than a single historical association: it is a place of architectural layers, green spaces and rewarding walks.',
    factLabel: 'Did you know?', fact: 'The château park covers 15.5 hectares and is considered one of Moravia’s most significant historic gardens.',
    imageAlt: 'Baroque château of Slavkov u Brna viewed from the east', back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_ES', title: 'Slavkov u Brna – castillo barroco, parque histórico y ciudad morava | Europe Explorer',
    description: 'Descubre Slavkov u Brna, su magnífico castillo barroco de los Kaunitz, el parque histórico y el centro urbano de Moravia del Sur.',
    kicker: 'Una ciudad morava entre la elegancia barroca y la historia',
    lead: 'Slavkov u Brna es mucho más que un nombre de la historia europea. Es una ciudad morava con un extraordinario castillo barroco, un centro histórico y un amplio parque para pasear sin prisa.',
    support: 'Explora en el mapa de Europe Explorer el centro, la arquitectura, el recinto del castillo y otros lugares cercanos.',
    cta: 'Explorar la ciudad en el mapa', storyTitle: 'Una ciudad marcada por los Kaunitz y el Barroco',
    story: 'Los orígenes de Slavkov se remontan a la Edad Media. Hacia 1200 se estableció aquí una encomienda de la Orden Teutónica y la primera mención escrita del lugar data de 1237. En 1509 el señorío pasó a la familia Kaunitz, cuya huella transformó tanto la ciudad como su residencia. El castillo renacentista de finales del siglo XVI se convirtió, entre los siglos XVII y XVIII, en una residencia barroca representativa según los diseños del arquitecto italiano Domenico Martinelli. El conjunto incluye un parque de 15,5 hectáreas con perspectivas geométricas, estanques, esculturas y un pabellón chino. En la plaza Palacký se encuentran el ayuntamiento tardorrenacentista y la iglesia neoclásica de la Resurrección; cerca, la sinagoga recuerda el antiguo barrio judío. Slavkov ofrece así mucho más que una sola referencia histórica: es una ciudad de capas arquitectónicas, espacios verdes y agradables paseos.',
    factLabel: '¿Sabías que…?', fact: 'El parque del castillo ocupa 15,5 hectáreas y es uno de los jardines históricos más importantes de Moravia.',
    imageAlt: 'Castillo barroco de Slavkov u Brna visto desde el este', back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_FR', title: 'Slavkov u Brna – château baroque, parc historique et ville de Moravie | Europe Explorer',
    description: 'Découvrez Slavkov u Brna, son remarquable château baroque des Kaunitz, son vaste parc historique et son centre ancien en Moravie du Sud.',
    kicker: 'Une ville morave entre élégance baroque et histoire',
    lead: 'Slavkov u Brna est bien plus qu’un nom associé à l’histoire européenne. Cette ville morave possède un remarquable château baroque, un centre ancien et un vaste parc propice à la promenade.',
    support: 'Explorez sur la carte Europe Explorer le centre-ville, son architecture, le domaine du château et les lieux voisins.',
    cta: 'Explorer la ville sur la carte', storyTitle: 'Une ville façonnée par les Kaunitz et le baroque',
    story: 'Les origines de Slavkov remontent au Moyen Âge. Vers 1200, une commanderie de l’Ordre Teutonique fut établie ici et la première mention écrite du lieu date de 1237. En 1509, le domaine passa à la famille Kaunitz, dont l’influence marqua durablement la ville et sa résidence. Le château Renaissance de la fin du XVIe siècle fut transformé, au tournant des XVIIe et XVIIIe siècles, en une résidence baroque conçue par l’architecte italien Domenico Martinelli. L’ensemble comprend un parc de 15,5 hectares, avec perspectives, bassins, sculptures et pavillon chinois. Sur la place Palacký se dressent l’hôtel de ville de la fin de la Renaissance et l’église néoclassique de la Résurrection ; la synagogue voisine rappelle l’ancien quartier juif. Slavkov révèle ainsi bien davantage qu’une seule référence historique : une ville aux strates architecturales variées, ponctuée de jardins et de promenades.',
    factLabel: 'Le saviez-vous ?', fact: 'Le parc du château couvre 15,5 hectares et compte parmi les jardins historiques les plus remarquables de Moravie.',
    imageAlt: 'Château baroque de Slavkov u Brna vu depuis l’est', back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_IT', title: 'Slavkov u Brna – castello barocco, parco storico e città morava | Europe Explorer',
    description: 'Scopri Slavkov u Brna, il magnifico castello barocco dei Kaunitz, il parco storico e il centro cittadino nella Moravia meridionale.',
    kicker: 'Una città morava tra eleganza barocca e storia',
    lead: 'Slavkov u Brna è molto più di un nome nella storia europea. È una città morava con uno straordinario castello barocco, un centro storico e un ampio parco da esplorare con calma.',
    support: 'Sulla mappa Europe Explorer puoi esplorare il centro, l’architettura, il complesso del castello e altri luoghi vicini.',
    cta: 'Esplora la città sulla mappa', storyTitle: 'Una città segnata dai Kaunitz e dal Barocco',
    story: 'Le origini di Slavkov risalgono al Medioevo. Intorno al 1200 fu fondata qui una commenda dell’Ordine Teutonico e la prima menzione scritta del luogo risale al 1237. Nel 1509 la tenuta passò alla famiglia Kaunitz, che lasciò un’impronta profonda sulla città e sulla sua residenza. Il castello rinascimentale della fine del Cinquecento fu trasformato, tra Seicento e Settecento, in una prestigiosa residenza barocca su progetto dell’architetto italiano Domenico Martinelli. Il complesso comprende un parco di 15,5 ettari, con assi prospettici, vasche, sculture e un padiglione cinese. In piazza Palacký si trovano il municipio tardorinascimentale e la chiesa neoclassica della Resurrezione; la vicina sinagoga ricorda l’antico quartiere ebraico. Slavkov offre quindi molto più di una singola associazione storica: una città ricca di stratificazioni architettoniche, verde e piacevoli itinerari a piedi.',
    factLabel: 'Lo sapevi?', fact: 'Il parco del castello si estende per 15,5 ettari ed è uno dei giardini storici più importanti della Moravia.',
    imageAlt: 'Castello barocco di Slavkov u Brna visto da est', back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_NL', title: 'Slavkov u Brna – barok kasteel, historisch park en Moravische stad | Europe Explorer',
    description: 'Ontdek Slavkov u Brna met het indrukwekkende barokke kasteel van de familie Kaunitz, het historische park en het oude stadscentrum in Zuid-Moravië.',
    kicker: 'Een Moravische stad vol barokke elegantie en geschiedenis',
    lead: 'Slavkov u Brna is meer dan een naam uit de Europese geschiedenis. Het is een Moravische stad met een bijzonder barok kasteel, een historisch centrum en een ruim park om rustig te verkennen.',
    support: 'Ontdek op de Europe Explorer-kaart het centrum, de architectuur, het kasteelcomplex en andere plekken in de omgeving.',
    cta: 'Ontdek de stad op de kaart', storyTitle: 'Een stad gevormd door de Kaunitz en de barok',
    story: 'De wortels van Slavkov reiken tot de middeleeuwen. Rond 1200 werd hier een commanderij van de Duitse Orde gesticht; de eerste schriftelijke vermelding dateert uit 1237. In 1509 kwam het landgoed in handen van de familie Kaunitz, die haar stempel drukte op de stad en haar residentie. Het renaissancekasteel uit het einde van de zestiende eeuw veranderde rond de overgang naar de achttiende eeuw in een representatief barok paleis naar ontwerp van de Italiaanse architect Domenico Martinelli. Bij het complex hoort een park van 15,5 hectare met zichtassen, waterbekkens, beelden en een Chinees paviljoen. Aan het Palackýplein staan het laat-renaissancistische stadhuis en de neoklassieke Verrijzeniskerk; de nabijgelegen synagoge herinnert aan de vroegere Joodse wijk. Slavkov biedt zo veel meer dan één historische associatie: het is een stad met architectonische lagen, groen en aangename wandelroutes.',
    factLabel: 'Wist je dat?', fact: 'Het kasteelpark is 15,5 hectare groot en behoort tot de belangrijkste historische tuinen van Moravië.',
    imageAlt: 'Barok kasteel van Slavkov u Brna gezien vanuit het oosten', back: 'Terug naar Europe Explorer'
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]))
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404 })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const regionUrl = SITE + '/' + lang + '/places/czechia/south-moravia'
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
    { '@type': 'ListItem', position: 2, name: REGION[lang], item: regionUrl },
    { '@type': 'ListItem', position: 3, name: 'Slavkov u Brna', item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Slavkov u Brna', alternateName: ['Austerlitz', 'Slavkov'], description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 49.1539, longitude: 16.8765 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}/places/czechia/south-moravia">${escapeHtml(REGION[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">Slavkov u Brna</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Slavkov u Brna</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="2048" height="1323" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
