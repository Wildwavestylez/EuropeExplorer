const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/bitva-u-slavkova'
const CENTER = { lat: '49.12827', lon: '16.76233', zoom: '13' }
const DESTINATION = { lat: 49.12827, lon: 16.76233 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Prateck%C3%BD_kopec%2C_Mohyla_m%C3%ADru_(7382).jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Prateck%C3%BD_kopec,_Mohyla_m%C3%ADru_(7382).jpg',
  author: 'Martin Strachoň (Bazi)',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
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
  "cs": {
    "locale": "cs_CZ",
    "name": "Bitva u Slavkova",
    "title": "Bitva u Slavkova 1805 – příběh bojiště a Mohyla míru | Europe Explorer",
    "description": "Poznejte příběh bitvy u Slavkova z 2. prosince 1805. Objevte Pratecké návrší, Žuráň, Santon i Mohylu míru přímo v krajině slavkovského bojiště.",
    "kicker": "Dva prosincové dny, které změnily evropské dějiny",
    "lead": "Na zvlněných polích východně od Brna se 2. prosince 1805 střetla francouzská armáda Napoleona I. s rusko-rakouskými vojsky. Bitva tří císařů, známá také jako Austerlitz, se stala jedním z nejvýraznějších Napoleonových vítězství.",
    "support": "Mapa vás zavede přímo do prostoru historického bojiště – k Mohyle míru, na Pratecké návrší i k dalším místům spojeným s průběhem bitvy.",
    "cta": "Prozkoumat bojiště na mapě",
    "storyTitle": "Ráno, kdy se rozhodovalo na Prateckém návrší",
    "story": "Na konci roku 1805 stála Evropa uprostřed války třetí koalice. Proti Napoleonově Francii se spojila rakouská monarchie a Rusko. Rozhodující střet se odehrál 2. prosince v krajině mezi Brnem a Slavkovem u Brna. Na bojišti se setkali tři panovníci: francouzský císař Napoleon I., ruský car Alexandr I. a rakouský císař František II. Klíčem k terénu bylo Pratecké návrší. Spojenecké jednotky z něj během ranního postupu sestupovaly směrem k jižní části bojiště. Napoleon využil oslabení středu jejich postavení a soustředil útok na výšiny. Manévr rozdělil spojeneckou sestavu a obrátil průběh střetu ve francouzský prospěch. Krajina dodnes uchovává čitelné body tehdejšího dění: Žuráň, odkud Napoleon sledoval bojiště, Santon na severním křídle francouzské linie, Staré vinohrady a Pratecký kopec. Nejde o jediný památník ani vyhlídku – celé bojiště je rozsáhlou krajinou, v níž se jednotlivá místa skládají do příběhu vojenského střetu.",
    "factLabel": "Věděli jste?",
    "fact": "Mohyla míru stojí na Prateckém kopci a připomíná oběti všech bojujících stran. Vznikla jako památník smíření, nikoli jako oslava vítězství.",
    "imageAlt": "Mohyla míru na Prateckém kopci v centrální části slavkovského bojiště",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "name": "Schlacht bei Austerlitz",
    "title": "Schlacht bei Austerlitz 1805 – Schlachtfeld und Friedensdenkmal | Europe Explorer",
    "description": "Entdecken Sie die Schlacht vom 2. Dezember 1805 und die Pratze-Höhen, Žuráň, Santon sowie das Friedensdenkmal mitten im historischen Schlachtfeld.",
    "kicker": "Ein Dezembertag, der Europas Geschichte prägte",
    "lead": "Am 2. Dezember 1805 traf östlich von Brünn die französische Armee Napoleons I. auf russische und österreichische Truppen. Die Dreikaiserschlacht, auch Austerlitz genannt, wurde zu einem der bedeutendsten Siege Napoleons.",
    "support": "Die Karte führt direkt in das historische Schlachtfeld – zum Friedensdenkmal, auf die Pratze-Höhen und zu weiteren Schauplätzen.",
    "cta": "Schlachtfeld auf der Karte entdecken",
    "storyTitle": "Der Morgen, an dem die Pratze-Höhen entscheidend wurden",
    "story": "Ende 1805 befand sich Europa im Krieg der Dritten Koalition. Österreich und Russland verbündeten sich gegen Napoleons Frankreich. Die entscheidende Begegnung fand am 2. Dezember in der Landschaft zwischen Brünn und Slavkov statt. Drei Monarchen standen im Mittelpunkt: Napoleon I., Zar Alexander I. und Kaiser Franz II. Entscheidend waren die Pratze-Höhen. Die alliierten Truppen bewegten sich am Morgen von dort in Richtung des südlichen Schlachtfeldes. Napoleon nutzte die Schwächung des gegnerischen Zentrums und konzentrierte seinen Angriff auf die Höhen. Das Manöver teilte die alliierte Aufstellung und brachte die Entscheidung zugunsten der Franzosen. Die Landschaft bewahrt wichtige Schauplätze: Žuráň, den Santon am nördlichen Flügel, die Alten Weinberge und den Pratzeberg. Das Schlachtfeld ist ein weiter historischer Landschaftsraum, dessen Orte gemeinsam die Geschichte erzählen.",
    "factLabel": "Schon gewusst?",
    "fact": "Das Friedensdenkmal erinnert an die Opfer aller beteiligten Armeen und ist bewusst kein Siegesdenkmal.",
    "imageAlt": "Das Friedensdenkmal auf dem Pratzeberg im Zentrum des Austerlitz-Schlachtfeldes",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "name": "Battle of Austerlitz",
    "title": "Battle of Austerlitz 1805 – battlefield and Cairn of Peace | Europe Explorer",
    "description": "Explore the Battle of Austerlitz, fought on 2 December 1805. Discover the Pratzen Heights, Žuráň, Santon and the Cairn of Peace across the historic battlefield.",
    "kicker": "A December day that changed European history",
    "lead": "On 2 December 1805, east of Brno, Napoleon I’s French army faced Russian and Austrian forces. The Battle of the Three Emperors, also known as Austerlitz, became one of Napoleon’s defining victories.",
    "support": "The map takes you into the battlefield itself – to the Cairn of Peace, the Pratzen Heights and other places connected with the fighting.",
    "cta": "Explore the battlefield on the map",
    "storyTitle": "The morning when the Pratzen Heights decided the battle",
    "story": "At the end of 1805, Austria and Russia had joined forces against Napoleonic France in the War of the Third Coalition. The decisive encounter took place on 2 December in the rolling countryside between Brno and Slavkov. Three emperors were associated with the battle: Napoleon I, Alexander I of Russia and Francis II of Austria. The key terrain was the Pratzen Heights. Allied troops moved down from this high ground towards the southern battlefield. Napoleon exploited the weakened centre of their position and concentrated his attack on the heights. The manoeuvre split the allied formation and shifted the battle in favour of the French. The landscape still preserves places that explain the events: Žuráň, where Napoleon observed the field, Santon on the northern French flank, the Old Vineyards and Pratzen Hill. This is a broad historic landscape whose separate locations together tell the story of the battle.",
    "factLabel": "Did you know?",
    "fact": "The Cairn of Peace commemorates the victims of all the armies involved. It was conceived as a memorial to the dead, not as a monument to victory.",
    "imageAlt": "The Cairn of Peace on Pratzen Hill in the central area of the Austerlitz battlefield",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "name": "Batalla de Austerlitz",
    "title": "Batalla de Austerlitz 1805 – campo de batalla y Monumento a la Paz | Europe Explorer",
    "description": "Descubre la batalla de Austerlitz del 2 de diciembre de 1805. Explora las alturas de Pratzen, Žuráň, Santon y el Monumento a la Paz.",
    "kicker": "Un día de diciembre que cambió la historia europea",
    "lead": "El 2 de diciembre de 1805, al este de Brno, el ejército francés de Napoleón I se enfrentó a las fuerzas rusas y austríacas. La batalla de los Tres Emperadores se convirtió en una de las grandes victorias de Napoleón.",
    "support": "El mapa te lleva al campo de batalla: al Monumento a la Paz, las alturas de Pratzen y otros lugares vinculados al combate.",
    "cta": "Explorar el campo de batalla en el mapa",
    "storyTitle": "La mañana en que las alturas de Pratzen decidieron la batalla",
    "story": "A finales de 1805 Austria y Rusia se habían unido contra la Francia napoleónica. El enfrentamiento decisivo tuvo lugar el 2 de diciembre en el paisaje ondulado entre Brno y Slavkov. Tres emperadores quedaron asociados a la batalla: Napoleón I, Alejandro I y Francisco II. La clave del terreno fueron las alturas de Pratzen. Las tropas aliadas descendieron desde esa posición elevada hacia el sur. Napoleón aprovechó el debilitamiento del centro enemigo y concentró el ataque en las alturas. La maniobra dividió la formación aliada y cambió el curso del combate. El paisaje conserva lugares esenciales: Žuráň, Santon, los Viñedos Viejos y la colina de Pratzen. No es un único monumento, sino un amplio territorio histórico cuyos puntos cuentan juntos la batalla.",
    "factLabel": "¿Sabías que…?",
    "fact": "El Monumento a la Paz recuerda a las víctimas de todos los ejércitos participantes; no celebra únicamente la victoria.",
    "imageAlt": "Monumento a la Paz en la colina de Pratzen, en el campo de batalla de Austerlitz",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "name": "Bataille d’Austerlitz",
    "title": "Bataille d’Austerlitz 1805 – champ de bataille et Cairn de la Paix | Europe Explorer",
    "description": "Découvrez la bataille du 2 décembre 1805, les hauteurs de Pratzen, Žuráň, Santon et le Cairn de la Paix au cœur du champ de bataille.",
    "kicker": "Un jour de décembre qui a marqué l’histoire européenne",
    "lead": "Le 2 décembre 1805, à l’est de Brno, l’armée française de Napoléon Ier affronta les forces russes et autrichiennes. La bataille des Trois Empereurs devint l’une des grandes victoires de Napoléon.",
    "support": "La carte vous conduit au cœur du champ de bataille : au Cairn de la Paix, sur les hauteurs de Pratzen et vers d’autres lieux liés aux combats.",
    "cta": "Explorer le champ de bataille sur la carte",
    "storyTitle": "Le matin où les hauteurs de Pratzen ont décidé de l’issue",
    "story": "À la fin de 1805, l’Autriche et la Russie s’étaient alliées contre la France napoléonienne. L’affrontement décisif eut lieu le 2 décembre dans les collines entre Brno et Slavkov. Trois souverains sont associés à cette bataille : Napoléon Ier, Alexandre Ier et François II. La clé du terrain était constituée par les hauteurs de Pratzen. Les troupes alliées descendirent de cette position vers le sud. Napoléon profita de l’affaiblissement du centre adverse et concentra son attaque sur les hauteurs. Cette manœuvre divisa le dispositif allié et fit basculer le combat en faveur des Français. Le paysage conserve Žuráň, Santon, les Vieux Vignobles et la colline de Pratzen. Il s’agit d’un vaste paysage historique dont les différents sites racontent ensemble la bataille.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le Cairn de la Paix rend hommage aux victimes de toutes les armées engagées et ne célèbre pas seulement la victoire.",
    "imageAlt": "Le Cairn de la Paix sur la colline de Pratzen, au centre du champ de bataille",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "name": "Battaglia di Austerlitz",
    "title": "Battaglia di Austerlitz 1805 – campo di battaglia e Tumulo della Pace | Europe Explorer",
    "description": "Scopri la battaglia del 2 dicembre 1805, le alture di Pratzen, Žuráň, Santon e il Tumulo della Pace sul campo storico.",
    "kicker": "Un giorno di dicembre che segnò la storia europea",
    "lead": "Il 2 dicembre 1805, a est di Brno, l’esercito francese di Napoleone I affrontò le forze russe e austriache. La battaglia dei Tre Imperatori divenne una delle vittorie più importanti di Napoleone.",
    "support": "La mappa conduce direttamente sul campo di battaglia: al Tumulo della Pace, sulle alture di Pratzen e negli altri luoghi legati allo scontro.",
    "cta": "Esplora il campo di battaglia sulla mappa",
    "storyTitle": "La mattina in cui le alture di Pratzen decisero la battaglia",
    "story": "Alla fine del 1805 Austria e Russia si erano unite contro la Francia napoleonica. Lo scontro decisivo ebbe luogo il 2 dicembre nella campagna tra Brno e Slavkov. Tre sovrani sono legati alla battaglia: Napoleone I, Alessandro I e Francesco II. La posizione chiave era costituita dalle alture di Pratzen. Le truppe alleate scesero da questo terreno elevato verso sud. Napoleone sfruttò l’indebolimento del centro avversario e concentrò l’attacco sulle alture. La manovra divise lo schieramento alleato e portò il combattimento a favore dei francesi. Il paesaggio conserva Žuráň, Santon, le Vecchie Vigne e la collina di Pratzen: un territorio storico in cui ogni luogo contribuisce a raccontare la battaglia.",
    "factLabel": "Lo sapevi?",
    "fact": "Il Tumulo della Pace ricorda le vittime di tutti gli eserciti coinvolti e non celebra soltanto i vincitori.",
    "imageAlt": "Il Tumulo della Pace sulla collina di Pratzen, nel centro del campo di battaglia",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "name": "Slag bij Austerlitz",
    "title": "Slag bij Austerlitz 1805 – slagveld en Vredesmonument | Europe Explorer",
    "description": "Ontdek de Slag bij Austerlitz van 2 december 1805. Verken de Pratzenhoogten, Žuráň, Santon en het Vredesmonument.",
    "kicker": "Een decemberdag die de Europese geschiedenis veranderde",
    "lead": "Op 2 december 1805 stonden ten oosten van Brno het Franse leger van Napoleon I en Russische en Oostenrijkse troepen tegenover elkaar. De Driedkeizerslag werd een van Napoleons bekendste overwinningen.",
    "support": "De kaart brengt je midden op het historische slagveld, naar het Vredesmonument, de Pratzenhoogten en andere plaatsen die met de gevechten verbonden zijn.",
    "cta": "Ontdek het slagveld op de kaart",
    "storyTitle": "De ochtend waarop de Pratzenhoogten beslissend werden",
    "story": "Eind 1805 waren Oostenrijk en Rusland verenigd tegen Napoleons Frankrijk. De beslissende confrontatie vond op 2 december plaats in het glooiende landschap tussen Brno en Slavkov. Drie vorsten werden met de slag verbonden: Napoleon I, tsaar Alexander I en keizer Frans II. De Pratzenhoogten waren van doorslaggevend belang. De geallieerde troepen trokken vanaf deze hoge positie naar het zuiden. Napoleon maakte gebruik van het verzwakte centrum en concentreerde zijn aanval op de hoogten. De manoeuvre spleet de geallieerde linie en bracht de overwinning binnen bereik van de Fransen. Het landschap bewaart Žuráň, Santon, de Oude Wijngaarden en de Pratzenberg. Samen vormen deze locaties een historisch landschap dat het verhaal van de veldslag vertelt.",
    "factLabel": "Wist je dat?",
    "fact": "Het Vredesmonument herdenkt de slachtoffers van alle betrokken legers. Het is geen overwinningsmonument.",
    "imageAlt": "Het Vredesmonument op de Pratzenberg in het historische slagveld bij Austerlitz",
    "back": "Terug naar Europe Explorer"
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
    { '@context': 'https://schema.org', '@type': 'Place', name: t.name, alternateName: ['Battle of the Three Emperors', 'Austerlitz', 'Bitva u Slavkova'], description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: DESTINATION.lat, longitude: DESTINATION.lon } },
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
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}/places/czechia/south-moravia">${escapeHtml(REGION[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">${escapeHtml(t.name)}</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(t.name)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="2592" height="3888" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
