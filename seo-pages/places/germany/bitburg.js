const SITE = 'https://europe-explorer.org'
const SLUG = '/places/germany/bitburg'
const CENTER = { lat: '49.9746', lon: '6.5238', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bitburg.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Bitburg.jpg',
  author: 'Oliver Tölkes',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}
const COUNTRY = {
  cs: 'Německo', de: 'Deutschland', en: 'Germany',
  es: 'Alemania', fr: 'Allemagne', it: 'Germania', nl: 'Duitsland'
}
const REGION = {
  cs: 'Porýní-Falc', de: 'Rheinland-Pfalz', en: 'Rhineland-Palatinate',
  es: 'Renania-Palatinado', fr: 'Rhénanie-Palatinat',
  it: 'Renania-Palatinato', nl: 'Rijnland-Palts'
}
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Bitburg – římské Beda, hradby a srdce Eifelu | Europe Explorer',
    description: 'Poznejte Bitburg v Eifelu: římské silniční kastel Beda, zachované části hradeb, historické centrum a příběh města na staré cestě mezi Trevírem a Kolínem.',
    kicker: 'Město, jehož římské hradby přežily dvě tisíciletí proměn',
    lead: 'Bitburg vyrostl na důležité římské cestě z Trevíru do Kolína. Z někdejší stanice Beda se stalo pozdně antické silniční kastelové město, jehož stopy dodnes zůstávají součástí centra Eifelu.',
    support: 'Na mapě Europe Exploreru můžete objevovat římské pozůstatky, historické centrum i další místa v krajině Eifelu.',
    cta: 'Prozkoumat na mapě',
    storyTitle: 'Beda – římská pevnost, která dala městu základ',
    hook: 'Bitburg má za sebou více než dva tisíce let proměnlivých dějin. V keltské době se místo nazývalo Beda a už v 1. století našeho letopočtu tu na významné severojižní římské trase vznikla silniční osada. Vicus se postupně proměnil v živé řemeslné a obchodní centrum s domy, dílnami, obchody a veřejnými stavbami. Když se ve 4. století přesunula pozornost k císařskému Trevíru, dostal Bitburg nový strategický význam: za vlády Konstantina vzniklo přibližně roku 330 n. l. opevněné silniční kastelové město s oválným půdorysem, dvěma branami a třinácti věžemi. Hradby měly místy téměř čtyři metry na sílu a chránily cestu, zásoby i místní obyvatele. Římské opevnění se nestalo pouhou ruinou. V raném středověku zůstalo osídlené a kolem roku 1340 k němu byla připojena nová městská hradba. Právě dlouhé využívání vysvětluje, proč se v Bitburgu zachovaly tak výrazné části pozdně antické pevnosti. Město získalo práva roku 1262 a později prošlo lucemburskou, burgundskou, španělskou i rakousko-nizozemskou správou. Na přelomu let 1944 a 1945 bylo zničeno zhruba 85 procent zástavby; poválečná obnova dala Bitburgu moderní tvář, ale u Römermauer, Rathausu a v archeologickém okruhu lze stále číst vrstvy jeho minulosti. Dnešní Kreisstadt Eifelkru Bitburg-Prüm je známá také pivovarskou tradicí, která se stala součástí její moderní identity.',
    factLabel: 'Věděli jste?',
    fact: 'Pozdně římské kastelové město mělo oválný půdorys, dvě brány a třináct věží. Část opevnění zůstala zachována i díky tomu, že byla po staletí znovu využívána.',
    imageAlt: 'Pohled na centrum Bitburgu v oblasti bývalého římského kastelu a historického pivovaru',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_DE',
    title: 'Bitburg – das römische Beda, Stadtmauer und Eifelzentrum | Europe Explorer',
    description: 'Entdecken Sie Bitburg in der Eifel: das römische Straßenkastell Beda, erhaltene Mauerreste, die historische Innenstadt und die Stadt an der alten Route zwischen Trier und Köln.',
    kicker: 'Eine Stadt, deren römische Mauern zwei Jahrtausende überdauerten',
    lead: 'Bitburg entstand an einer bedeutenden Römerstraße von Trier nach Köln. Aus der Station Beda wurde ein spätantikes Straßenkastell, dessen Spuren bis heute das Zentrum der Eifelstadt prägen.',
    support: 'Auf der Europe-Explorer-Karte entdecken Sie römische Spuren, die historische Innenstadt und weitere Orte in der Eifellandschaft.',
    cta: 'Auf der Karte erkunden',
    storyTitle: 'Beda – das römische Kastell als Ursprung der Stadt',
    hook: 'Bitburg blickt auf mehr als zweitausend Jahre wechselvolle Geschichte zurück. In keltischer Zeit hieß der Ort Beda; bereits im 1. Jahrhundert n. Chr. entstand hier an einer wichtigen römischen Nord-Süd-Verbindung eine Straßenstation. Der Vicus entwickelte sich zu einem lebhaften Handwerks- und Handelsplatz mit Wohnhäusern, Werkstätten, Geschäften und öffentlichen Gebäuden. Als das nahe Trier in der Spätantike zur Kaiserresidenz aufstieg, gewann Bitburg eine neue strategische Bedeutung: Unter Kaiser Konstantin wurde um 330 n. Chr. ein befestigtes Straßenkastell mit ovalem Grundriss, zwei Toren und dreizehn Türmen errichtet. Die Mauern waren stellenweise fast vier Meter stark und dienten der Sicherung der Straße, der Versorgung und dem Schutz der Bevölkerung. Das römische Kastell wurde nicht einfach zur Ruine. Es blieb auch im frühen Mittelalter besiedelt; um 1340 wurde eine neue Stadtmauer an den alten Mauerring angefügt. Die lange Weiternutzung erklärt, warum in Bitburg noch heute markante Teile der spätantiken Befestigung sichtbar sind. 1262 erhielt der Ort Stadtrechte und stand später unter luxemburgischer, burgundischer, spanischer und österreichisch-niederländischer Herrschaft. Ende 1944 und Anfang 1945 wurden rund 85 Prozent der Stadt zerstört. Der Wiederaufbau gab Bitburg ein modernes Gesicht, doch an der Römermauer, am Rathaus und auf dem archäologischen Parcours lassen sich die historischen Schichten weiterhin entdecken. Die heutige Kreisstadt des Eifelkreises Bitburg-Prüm ist außerdem für ihre Brautradition bekannt, die zu ihrer modernen Identität gehört.',
    factLabel: 'Schon gewusst?',
    fact: 'Das spät­römische Kastell hatte einen ovalen Grundriss, zwei Tore und dreizehn Türme. Teile der Befestigung blieben erhalten, weil sie über Jahrhunderte weitergenutzt wurden.',
    imageAlt: 'Blick auf Bitburgs Zentrum im Bereich des ehemaligen römischen Kastells und der alten Brauerei',
    back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_US',
    title: 'Bitburg – Roman Beda, ancient walls and the heart of the Eifel | Europe Explorer',
    description: 'Discover Bitburg in the Eifel: the Roman road fort of Beda, surviving wall sections, its historic centre and a town on the ancient route between Trier and Cologne.',
    kicker: 'A town whose Roman walls survived two millennia of change',
    lead: 'Bitburg grew beside an important Roman road from Trier to Cologne. The settlement known as Beda became a late-antique road fort, traces of which still shape the centre of this Eifel town.',
    support: 'Explore Roman remains, Bitburg’s historic centre and other places across the Eifel landscape on the Europe Explorer map.',
    cta: 'Explore on the map',
    storyTitle: 'Beda – the Roman fort that laid the foundations of Bitburg',
    hook: 'Bitburg has a history of more than two thousand years. In Celtic times the place was called Beda, and by the 1st century AD a roadside settlement had formed along a major Roman north–south route. The vicus grew into a busy craft and trading centre with homes, workshops, shops and public buildings. When nearby Trier rose to prominence as an imperial residence in late antiquity, Bitburg gained renewed strategic importance. Around 330 AD, under Constantine, it was developed into a fortified road castellum with an oval plan, two gates and thirteen towers. Its walls were almost four metres thick in places, protecting the route, supplies and local inhabitants. The Roman fort did not simply fall into ruin. It remained occupied in the early Middle Ages, and around 1340 a new town wall was attached to the older circuit. Centuries of reuse help explain why substantial sections of the late Roman fortification can still be seen today. Bitburg received town rights in 1262 and later passed through Luxembourgish, Burgundian, Spanish and Austrian-Netherlands rule. At the end of 1944 and beginning of 1945, around 85 percent of the built-up town was destroyed. Reconstruction gave Bitburg a modern appearance, yet the Römermauer, the town hall area and the archaeological trail still reveal layers of its past. Today, as district capital of Eifelkreis Bitburg-Prüm, it is also known for its brewing tradition, which has become part of the town’s contemporary identity.',
    factLabel: 'Did you know?',
    fact: 'The late Roman fort had an oval layout, two gates and thirteen towers. Sections of its walls survived because they were reused over many centuries.',
    imageAlt: 'View of Bitburg centre around the former Roman fort and historic brewery',
    back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_ES',
    title: 'Bitburg – la Beda romana, murallas antiguas y corazón del Eifel | Europe Explorer',
    description: 'Descubre Bitburg en el Eifel: el fuerte romano de carretera Beda, restos de murallas, el centro histórico y la antigua ruta entre Tréveris y Colonia.',
    kicker: 'Una ciudad cuyas murallas romanas sobrevivieron a dos milenios de cambios',
    lead: 'Bitburg nació junto a una importante vía romana que unía Tréveris con Colonia. El asentamiento de Beda se convirtió en un fuerte tardorromano, cuyas huellas aún forman parte del centro de la ciudad.',
    support: 'En el mapa de Europe Explorer puedes descubrir restos romanos, el centro histórico y otros lugares del paisaje del Eifel.',
    cta: 'Explorar en el mapa',
    storyTitle: 'Beda: el fuerte romano que dio origen a la ciudad',
    hook: 'Bitburg cuenta con más de dos mil años de historia cambiante. En época celta el lugar se llamaba Beda y, ya en el siglo I d. C., surgió aquí una estación junto a una importante ruta romana de norte a sur. El vicus creció hasta convertirse en un centro de artesanía y comercio con viviendas, talleres, tiendas y edificios públicos. Cuando la cercana Tréveris adquirió importancia como residencia imperial en la Antigüedad tardía, Bitburg ganó valor estratégico. Hacia el año 330, bajo Constantino, se transformó en un fuerte de carretera fortificado, de planta ovalada, con dos puertas y trece torres. Sus murallas alcanzaban casi cuatro metros de grosor en algunos puntos y protegían la vía, los suministros y a la población. El fuerte romano no quedó simplemente en ruinas: siguió habitado en la Alta Edad Media y, alrededor de 1340, se añadió una nueva muralla urbana al antiguo recinto. Su reutilización durante siglos explica que aún se conserven tramos importantes de la fortificación tardorromana. Bitburg obtuvo derechos de ciudad en 1262 y después estuvo bajo dominio luxemburgués, borgoñón, español y de los Países Bajos austríacos. A finales de 1944 y comienzos de 1945, cerca del 85 % de la ciudad fue destruido. La reconstrucción le dio una imagen moderna, pero la Römermauer, el entorno del ayuntamiento y el recorrido arqueológico todavía permiten leer su pasado. Hoy, como capital del distrito de Eifelkreis Bitburg-Prüm, también es conocida por su tradición cervecera, parte de su identidad contemporánea.',
    factLabel: '¿Sabías que…?',
    fact: 'El fuerte romano tardío tenía planta ovalada, dos puertas y trece torres. Parte de sus murallas se conservó porque se reutilizó durante siglos.',
    imageAlt: 'Vista del centro de Bitburg en la zona del antiguo fuerte romano y la cervecería histórica',
    back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Bitburg – Beda romaine, remparts anciens et cœur de l’Eifel | Europe Explorer',
    description: 'Découvrez Bitburg dans l’Eifel : le fort routier romain de Beda, les vestiges de remparts, le centre historique et l’ancienne route entre Trèves et Cologne.',
    kicker: 'Une ville dont les remparts romains ont traversé deux millénaires de changements',
    lead: 'Bitburg s’est développée près d’une importante voie romaine reliant Trèves à Cologne. La station de Beda devint un fort routier de l’Antiquité tardive, dont les traces marquent encore le centre de la ville.',
    support: 'La carte Europe Explorer vous permet de découvrir les vestiges romains, le centre historique et d’autres lieux du paysage de l’Eifel.',
    cta: 'Explorer sur la carte',
    storyTitle: 'Beda – le fort romain à l’origine de la ville',
    hook: 'Bitburg possède plus de deux mille ans d’histoire mouvementée. À l’époque celte, le lieu s’appelait Beda ; dès le Ier siècle apr. J.-C., une station routière s’y développa le long d’un important axe romain nord-sud. Le vicus devint un centre artisanal et commercial animé, avec habitations, ateliers, boutiques et bâtiments publics. Lorsque Trèves, toute proche, prit de l’importance comme résidence impériale à la fin de l’Antiquité, Bitburg acquit une nouvelle valeur stratégique. Vers 330, sous Constantin, le site fut aménagé en fort routier défensif de plan ovale, doté de deux portes et de treize tours. Les murs atteignaient près de quatre mètres d’épaisseur par endroits et protégeaient la route, les approvisionnements et la population locale. Le fort romain ne fut pas abandonné à l’état de ruine : il resta habité au haut Moyen Âge et, vers 1340, une nouvelle enceinte urbaine fut adossée à l’ancien tracé. Cette réutilisation prolongée explique la présence de vestiges importants de la fortification tardive. Bitburg obtint ses droits de ville en 1262 et passa ensuite sous les pouvoirs luxembourgeois, bourguignons, espagnols puis des Pays-Bas autrichiens. À la fin de 1944 et au début de 1945, environ 85 % de la ville fut détruit. La reconstruction lui donna un visage moderne, mais la Römermauer, le secteur de l’hôtel de ville et le parcours archéologique racontent encore son passé. Aujourd’hui chef-lieu de l’Eifelkreis Bitburg-Prüm, Bitburg est aussi connue pour sa tradition brassicole, devenue un élément de son identité actuelle.',
    factLabel: 'Le saviez-vous ?',
    fact: 'Le fort romain tardif avait un plan ovale, deux portes et treize tours. Des parties des remparts ont subsisté parce qu’elles furent réutilisées pendant des siècles.',
    imageAlt: 'Vue du centre de Bitburg dans le secteur de l’ancien fort romain et de la brasserie historique',
    back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_IT',
    title: 'Bitburg – la Beda romana, antiche mura e cuore dell’Eifel | Europe Explorer',
    description: 'Scopri Bitburg nell’Eifel: il forte stradale romano di Beda, i resti delle mura, il centro storico e l’antica via tra Treviri e Colonia.',
    kicker: 'Una città le cui mura romane hanno attraversato due millenni di trasformazioni',
    lead: 'Bitburg nacque lungo un’importante strada romana da Treviri a Colonia. L’insediamento di Beda divenne un forte stradale tardoantico, le cui tracce fanno ancora parte del centro cittadino.',
    support: 'Sulla mappa Europe Explorer puoi scoprire i resti romani, il centro storico e altri luoghi del paesaggio dell’Eifel.',
    cta: 'Esplora sulla mappa',
    storyTitle: 'Beda – il forte romano alle origini della città',
    hook: 'Bitburg vanta oltre duemila anni di storia movimentata. In epoca celtica il luogo era chiamato Beda e già nel I secolo d.C. vi sorse una stazione lungo una importante strada romana nord-sud. Il vicus si sviluppò in un vivace centro artigianale e commerciale con abitazioni, laboratori, negozi ed edifici pubblici. Quando la vicina Treviri divenne residenza imperiale nella tarda antichità, Bitburg acquisì una nuova importanza strategica. Intorno al 330, sotto Costantino, fu trasformata in un forte stradale fortificato dalla pianta ovale, con due porte e tredici torri. Le mura raggiungevano in alcuni punti quasi quattro metri di spessore e proteggevano la strada, le scorte e la popolazione locale. Il forte romano non fu semplicemente abbandonato: rimase abitato nell’alto Medioevo e, intorno al 1340, una nuova cinta cittadina venne collegata al circuito più antico. Il riutilizzo per secoli spiega perché siano ancora visibili ampie parti della fortificazione tardoantica. Bitburg ottenne i diritti di città nel 1262 e in seguito passò sotto il dominio lussemburghese, borgognone, spagnolo e dei Paesi Bassi austriaci. Alla fine del 1944 e all’inizio del 1945 circa l’85% degli edifici fu distrutto. La ricostruzione diede alla città un volto moderno, ma la Römermauer, l’area del municipio e il percorso archeologico raccontano ancora la sua storia. Oggi capoluogo dell’Eifelkreis Bitburg-Prüm, Bitburg è conosciuta anche per la tradizione birraria, divenuta parte della sua identità contemporanea.',
    factLabel: 'Lo sapevi?',
    fact: 'Il forte romano tardoantico aveva una pianta ovale, due porte e tredici torri. Parti delle mura sono sopravvissute perché riutilizzate per secoli.',
    imageAlt: 'Veduta del centro di Bitburg nell’area dell’antico forte romano e della storica birreria',
    back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Bitburg – Romeins Beda, oude stadsmuren en het hart van de Eifel | Europe Explorer',
    description: 'Ontdek Bitburg in de Eifel: het Romeinse wegfort Beda, bewaard gebleven muurdelen, het historische centrum en de oude route tussen Trier en Keulen.',
    kicker: 'Een stad waarvan de Romeinse muren twee millennia verandering doorstonden',
    lead: 'Bitburg ontstond aan een belangrijke Romeinse weg van Trier naar Keulen. De nederzetting Beda groeide uit tot een laat-Romeins wegfort, waarvan de sporen nog altijd het stadscentrum kenmerken.',
    support: 'Op de Europe Explorer-kaart ontdek je Romeinse overblijfselen, het historische centrum en andere plekken in het Eifellandschap.',
    cta: 'Ontdek op de kaart',
    storyTitle: 'Beda – het Romeinse fort als oorsprong van de stad',
    hook: 'Bitburg heeft meer dan tweeduizend jaar bewogen geschiedenis. In Keltische tijden heette de plaats Beda; al in de 1e eeuw n.Chr. ontstond hier langs een belangrijke Romeinse noord-zuidroute een wegstation. De vicus groeide uit tot een levendig ambachts- en handelscentrum met woningen, werkplaatsen, winkels en openbare gebouwen. Toen het nabijgelegen Trier in de late oudheid uitgroeide tot keizerlijke residentie, kreeg Bitburg opnieuw strategisch belang. Rond 330, onder Constantijn, werd het uitgebouwd tot een versterkt wegfort met een ovale plattegrond, twee poorten en dertien torens. De muren waren op sommige plaatsen bijna vier meter dik en beschermden de route, voorraden en plaatselijke bevolking. Het Romeinse fort verviel niet zomaar tot ruïne: het bleef in de vroege middeleeuwen bewoond en rond 1340 werd een nieuwe stadsmuur aan de oude ring toegevoegd. Het eeuwenlange hergebruik verklaart waarom er nog aanzienlijke delen van de laat-Romeinse vesting zichtbaar zijn. Bitburg kreeg stadsrechten in 1262 en kwam later onder Luxemburgs, Bourgondisch, Spaans en Oostenrijks-Nederlands bestuur. Eind 1944 en begin 1945 werd ongeveer 85 procent van de bebouwing verwoest. De wederopbouw gaf Bitburg een modern uiterlijk, maar bij de Römermauer, het stadhuis en de archeologische route zijn de historische lagen nog te ontdekken. Als huidige districtshoofdstad van Eifelkreis Bitburg-Prüm staat Bitburg ook bekend om zijn brouwtraditie, die deel uitmaakt van de moderne identiteit.',
    factLabel: 'Wist je dat?',
    fact: 'Het laat-Romeinse fort had een ovale plattegrond, twee poorten en dertien torens. Delen van de muren bleven bewaard doordat ze eeuwenlang opnieuw werden gebruikt.',
    imageAlt: 'Uitzicht op het centrum van Bitburg bij het voormalige Romeinse fort en de historische brouwerij',
    back: 'Terug naar Europe Explorer'
  }
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
function mapUrl(lang) {
  return '/' + lang + '/map?lat=' + CENTER.lat + '&lon=' + CENTER.lon + '&zoom=' + CENTER.zoom
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404 })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Bitburg', description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 49.9746, longitude: 6.5238 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/germany' },
      { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + '/places/germany/rheinland-pfalz' },
      { '@type': 'ListItem', position: 3, name: 'Bitburg', item: canonical }
    ] }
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
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><nav class="crumb eyebrow" aria-label="Breadcrumb"><a href="/${lang}/places/germany">${escapeHtml(COUNTRY[lang])}</a><span>›</span><a href="/${lang}/places/germany/rheinland-pfalz">${escapeHtml(REGION[lang])}</a><span>›</span><span aria-current="page">Bitburg</span></nav><div class="hero-grid">
<div class="copy"><p class="kicker">${escapeHtml(t.kicker)}</p><h1>Bitburg</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="2576" height="1932" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.hook)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
