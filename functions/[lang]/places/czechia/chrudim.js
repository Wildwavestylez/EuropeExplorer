const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/chrudim'
const CENTER = { lat: '49.95127', lon: '15.79532', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Chrudim%2C_Resselovo_n%C3%A1m%C4%9Bst%C3%AD_v%C3%BDchod.jpg/960px-Chrudim%2C_Resselovo_n%C3%A1m%C4%9Bst%C3%AD_v%C3%BDchod.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Chrudim,_Resselovo_n%C3%A1m%C4%9Bst%C3%AD_v%C3%BDchod.jpg',
  author: 'Palickap',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Chrudim – gotické srdce východních Čech a město loutek | Europe Explorer",
    "description": "Objevte Chrudim: kostel Nanebevzetí Panny Marie, renesanční Mydlářovský dům, Muzeum loutkářských kultur a rodné město Josefa Ressela.",
    "kicker": "Město, kde se gotika potkává s renesancí a loutkářstvím",
    "lead": "Chrudim okouzluje historickým centrem, výrazným kostelem nad Resslovým náměstím a renesančním Mydlářovským domem. Právě tady se potkává příběh vynálezce Josefa Ressela s tradicí českého loutkářství.",
    "support": "Na mapě Europe Exploreru můžete objevovat historické centrum Chrudimi i další místa v okolí; mapové zajímavosti postupně doplňujeme.",
    "cta": "Prozkoumat Chrudim na mapě",
    "storyTitle": "Od středověkého města k metropoli loutek",
    "story": "Chrudim vyrostla na místě osídleném dávno před vznikem středověkého města. Její historické jádro připomíná někdejší význam obchodního a správního centra východních Čech. Nad Resslovým náměstím se zvedá kostel Nanebevzetí Panny Marie, jehož počátky sahají před založení města; dnešní podobu mu dala především novogotická přestavba 19. století. Nedaleko stojí Mydlářovský dům, který Matěj Mydlář v letech 1573–1577 proměnil v renesanční stavbu s arkádovými lodžiemi a věží připomínající minaret. Dnes v něm sídlí Muzeum loutkářských kultur, otevřené roku 1972. Chrudim je také rodištěm Josefa Ressela, konstruktéra lodního šroubu, a dějištěm festivalu Loutkářská Chrudim, jehož tradice začala roku 1951. Město tak propojuje gotické kořeny, renesanční řemeslo a živou loutkářskou tradici.",
    "factLabel": "Věděli jste?",
    "fact": "Dvojvěží Mydlářovského domu připomíná minaret a někdy se mu říká hvězdárna. Historické prameny však nepotvrzují, že by někdy sloužilo k astronomickému pozorování.",
    "imageAlt": "Resslovo náměstí v Chrudimi s kostelem Nanebevzetí Panny Marie",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Chrudim – gotisches Herz Ostböhmens und Stadt der Marionetten | Europe Explorer",
    "description": "Entdecken Sie Chrudim mit der Mariä-Himmelfahrt-Kirche, dem Renaissancehaus Mydlář, dem Puppenspielmuseum und als Geburtsstadt von Josef Ressel.",
    "kicker": "Eine Stadt zwischen Gotik, Renaissance und Puppenspiel",
    "lead": "Chrudim begeistert mit einer historischen Altstadt, der markanten Kirche über dem Ressl-Platz und dem Renaissancehaus Mydlář. Hier treffen die Geschichte des Erfinders Josef Ressel und die Tradition des tschechischen Puppenspiels aufeinander.",
    "support": "Auf der Europe-Explorer-Karte können Sie die historische Altstadt von Chrudim und weitere Orte der Umgebung entdecken; die Karteninhalte werden schrittweise ergänzt.",
    "cta": "Chrudim auf der Karte entdecken",
    "storyTitle": "Vom mittelalterlichen Ort zur Marionettenstadt",
    "story": "Chrudim entstand an einem Ort, der schon vor der mittelalterlichen Stadtgründung besiedelt war. Die Altstadt erinnert an ihre frühere Bedeutung als Handelszentrum Ostböhmens. Über dem Ressl-Platz erhebt sich die Mariä-Himmelfahrt-Kirche, deren Ursprünge vor die Stadtgründung zurückreichen; ihr heutiges Bild prägt der neugotische Umbau des 19. Jahrhunderts. In der Nähe steht das Mydlář-Haus. Matěj Mydlář ließ es 1573–1577 zu einem Renaissancebau mit Arkadenloggien und minarettartigem Turm umgestalten. Heute beherbergt es das 1972 eröffnete Puppenspielmuseum. Chrudim ist auch Geburtsstadt von Josef Ressel, dem Erfinder des Schiffspropellers, und Austragungsort des Festivals Loutkářská Chrudim seit 1951. Die Stadt verbindet mittelalterliche Wurzeln und lebendige Puppenspielkunst.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Doppeltürme des Mydlář-Hauses erinnern an ein Minarett und werden manchmal als Sternwarte bezeichnet. Eine historische Nutzung zur Astronomie ist jedoch nicht belegt.",
    "imageAlt": "Der Ressl-Platz in Chrudim mit der Mariä-Himmelfahrt-Kirche",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Chrudim – a Gothic heart of eastern Bohemia and a city of puppetry | Europe Explorer",
    "description": "Explore Chrudim, from the Church of the Assumption and Renaissance Mydlář House to its Puppetry Museum and its connection with inventor Josef Ressel.",
    "kicker": "A town where Gothic heritage meets Renaissance craft and puppetry",
    "lead": "Chrudim draws visitors with its historic centre, the church rising above Ressel Square and the remarkable Renaissance Mydlář House. It is also linked to ship-propeller pioneer Josef Ressel and the enduring Czech puppetry tradition.",
    "support": "Explore Chrudim’s historic centre and other nearby places on the Europe Explorer map; mapped discoveries are being added progressively.",
    "cta": "Explore Chrudim on the map",
    "storyTitle": "From medieval town to home of puppetry",
    "story": "Chrudim grew on a site settled long before the medieval town was founded. Its historic centre recalls its role as a trading hub in eastern Bohemia. Above Ressel Square rises the Church of the Assumption of the Virgin Mary, whose origins predate the town; its present appearance was shaped by a Neo-Gothic rebuilding in the 19th century. Nearby stands Mydlář House, transformed by Matěj Mydlář into a Renaissance residence between 1573 and 1577. Its arcaded loggias and minaret-like tower make it a distinctive landmark. Since 1972, it has housed the Puppetry Museum. Chrudim is also the birthplace of Josef Ressel, known for his ship propeller, and home to the Loutkářská Chrudim festival since 1951. The town brings together medieval roots, Renaissance craft and living puppetry.",
    "factLabel": "Did you know?",
    "fact": "The twin tower of Mydlář House is often nicknamed the observatory because it resembles a minaret. However, there is no historical evidence that it was used for astronomical observations.",
    "imageAlt": "Ressel Square in Chrudim with the Church of the Assumption of the Virgin Mary",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Chrudim – corazón gótico de Bohemia oriental y ciudad de las marionetas | Europe Explorer",
    "description": "Descubre Chrudim: la iglesia de la Asunción, la Casa Mydlář renacentista, el Museo de las Culturas de Marionetas y la huella de Josef Ressel.",
    "kicker": "Una ciudad entre el legado gótico, el Renacimiento y las marionetas",
    "lead": "Chrudim cautiva con su casco histórico, la iglesia que domina la plaza Ressel y la singular Casa Mydlář renacentista. También está ligada al inventor Josef Ressel y a la tradición titiritera checa.",
    "support": "En el mapa de Europe Explorer puedes descubrir el centro histórico de Chrudim y otros lugares de sus alrededores; los puntos de interés se incorporan progresivamente.",
    "cta": "Explorar Chrudim en el mapa",
    "storyTitle": "De ciudad medieval a referente de las marionetas",
    "story": "Chrudim surgió en un lugar habitado antes de la fundación de la ciudad medieval. Su centro histórico recuerda su papel comercial en Bohemia oriental. Sobre la plaza Ressel se alza la iglesia de la Asunción de la Virgen María, cuyos orígenes son anteriores a la ciudad; su aspecto actual quedó marcado por una reconstrucción neogótica en el siglo XIX. Cerca se encuentra la Casa Mydlář, transformada por Matěj Mydlář en residencia renacentista entre 1573 y 1577. Sus logias porticadas y su torre semejante a un minarete la hacen singular. Desde 1972 alberga el Museo de las Culturas de Marionetas. Chrudim es también la ciudad natal de Josef Ressel, inventor de la hélice marina, y sede del festival Loutkářská Chrudim desde 1951. Une raíces medievales y tradición titiritera.",
    "factLabel": "¿Sabías que…?",
    "fact": "Las torres gemelas de la Casa Mydlář recuerdan a un minarete y a veces reciben el nombre de observatorio. Sin embargo, no hay pruebas históricas de que se utilizaran para observar el cielo.",
    "imageAlt": "La plaza Ressel de Chrudim con la iglesia de la Asunción de la Virgen María",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Chrudim – cœur gothique de la Bohême orientale et ville de la marionnette | Europe Explorer",
    "description": "Découvrez Chrudim, son église de l’Assomption, la maison Renaissance Mydlář, son musée de la marionnette et le souvenir de Josef Ressel.",
    "kicker": "Une ville entre héritage gothique, Renaissance et marionnettes",
    "lead": "Chrudim séduit par son centre historique, l’église qui domine la place Ressel et la remarquable maison Renaissance Mydlář. La ville évoque aussi l’inventeur Josef Ressel et la tradition tchèque de la marionnette.",
    "support": "La carte Europe Explorer vous permet de découvrir le centre historique de Chrudim et d’autres lieux des environs ; les points d’intérêt sont ajoutés progressivement.",
    "cta": "Explorer Chrudim sur la carte",
    "storyTitle": "De la ville médiévale à la capitale de la marionnette",
    "story": "Chrudim s’est développée sur un site habité avant la naissance de la ville médiévale. Son centre historique rappelle son rôle commercial en Bohême orientale. Au-dessus de la place Ressel se dresse l’église de l’Assomption de la Vierge Marie, dont les origines précèdent la ville ; son aspect actuel doit beaucoup à sa reconstruction néogothique au XIXe siècle. À proximité se trouve la maison Mydlář, transformée entre 1573 et 1577 en demeure Renaissance par Matěj Mydlář. Ses loggias à arcades et sa tour évoquant un minaret en font un édifice singulier. Depuis 1972, elle abrite le musée des cultures de la marionnette. Chrudim est la ville natale de Josef Ressel, connu pour l’hélice marine, et accueille le festival Loutkářská Chrudim depuis 1951. Elle unit héritage et art de la marionnette.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les deux tours de la maison Mydlář évoquent un minaret et sont parfois surnommées l’observatoire. Pourtant, aucune source historique ne confirme un usage astronomique.",
    "imageAlt": "La place Ressel à Chrudim et l’église de l’Assomption de la Vierge Marie",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Chrudim – cuore gotico della Boemia orientale e città delle marionette | Europe Explorer",
    "description": "Scopri Chrudim: la chiesa dell’Assunzione, la rinascimentale Casa Mydlář, il Museo delle marionette e il legame con Josef Ressel.",
    "kicker": "Una città tra eredità gotica, Rinascimento e marionette",
    "lead": "Chrudim affascina con il suo centro storico, la chiesa che domina piazza Ressel e la singolare Casa Mydlář rinascimentale. La città è legata anche all’inventore Josef Ressel e alla tradizione ceca delle marionette.",
    "support": "Sulla mappa di Europe Explorer puoi scoprire il centro storico di Chrudim e altri luoghi nei dintorni; i punti d’interesse vengono aggiunti progressivamente.",
    "cta": "Esplora Chrudim sulla mappa",
    "storyTitle": "Da città medievale a capitale delle marionette",
    "story": "Chrudim sorse in un luogo abitato prima della nascita della città medievale. Il centro storico ricorda il suo ruolo commerciale nella Boemia orientale. Sopra piazza Ressel si innalza la chiesa dell’Assunzione della Vergine Maria, le cui origini precedono la città; l’aspetto attuale deriva dalla ricostruzione neogotica del XIX secolo. Poco lontano si trova la Casa Mydlář, trasformata da Matěj Mydlář in residenza rinascimentale tra il 1573 e il 1577. Le logge ad arcate e la torre simile a un minareto ne fanno un edificio singolare. Dal 1972 ospita il Museo delle culture del teatro di marionette. Chrudim è la città natale di Josef Ressel, noto per l’elica navale, e ospita dal 1951 il festival Loutkářská Chrudim.",
    "factLabel": "Lo sapevi?",
    "fact": "Le due torri della Casa Mydlář ricordano un minareto e sono talvolta chiamate osservatorio. Non esistono però prove storiche di un loro uso per osservazioni astronomiche.",
    "imageAlt": "Piazza Ressel a Chrudim con la chiesa dell’Assunzione della Vergine Maria",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Chrudim – gotisch hart van Oost-Bohemen en stad van het poppentheater | Europe Explorer",
    "description": "Ontdek Chrudim met de kerk van Maria-Tenhemelopneming, het renaissancehuis Mydlář, het Marionettenmuseum en de erfenis van Josef Ressel.",
    "kicker": "Een stad waar gotiek, renaissance en poppentheater samenkomen",
    "lead": "Chrudim verrast met een historisch centrum, de kerk boven het Resselplein en het bijzondere renaissancehuis Mydlář. Ook de uitvinder Josef Ressel en de Tsjechische poppentheatertraditie horen bij het verhaal van de stad.",
    "support": "Op de Europe Explorer-kaart kun je het historische centrum van Chrudim en andere plekken in de omgeving ontdekken; kaartpunten worden geleidelijk toegevoegd.",
    "cta": "Ontdek Chrudim op de kaart",
    "storyTitle": "Van middeleeuwse stad tot centrum van het poppentheater",
    "story": "Chrudim ontstond op een plek die al vóór de middeleeuwse stadsstichting bewoond was. Het centrum herinnert aan de vroegere rol als handelsplaats in Oost-Bohemen. Boven het Resselplein verheft zich de kerk van Maria-Tenhemelopneming, ouder dan de stad zelf; het huidige uiterlijk kreeg zij door een neogotische verbouwing in de negentiende eeuw. Vlakbij staat het Mydlář-huis, dat Matěj Mydlář tussen 1573 en 1577 liet ombouwen tot renaissancewoning. De arcadeloggia’s en de bijzondere toren die aan een minaret doet denken, maken het tot een opvallend gebouw. Sinds 1972 is hier het Marionettenmuseum gevestigd. Chrudim is de geboorteplaats van Josef Ressel, bekend om zijn scheepsschroef, en organiseert sinds 1951 het festival Loutkářská Chrudim. Ze verbindt middeleeuwse wortels en poppentheater.",
    "factLabel": "Wist je dat?",
    "fact": "De dubbele toren van het Mydlář-huis doet denken aan een minaret en wordt soms de sterrenwacht genoemd. Historisch bewijs voor astronomische waarnemingen ontbreekt echter.",
    "imageAlt": "Het Resselplein in Chrudim met de kerk van Maria-Tenhemelopneming",
    "back": "Terug naar Europe Explorer"
  }
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char])
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view:'map', country:'CZ', lat:CENTER.lat, lon:CENTER.lon, zoom:CENTER.zoom, lang })
  return '/?' + params.toString()
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status:404, headers:{'content-type':'text/plain; charset=utf-8'} })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumbItems = [
    { '@type':'ListItem', position:1, name:COUNTRY[lang], item:SITE + '/' + lang + '/places/czechia' },
    { '@type':'ListItem', position:2, name:'Chrudim', item:canonical }
  ]
  const jsonLd = [
    { '@context':'https://schema.org', '@type':'City', name:'Chrudim', alternateName:['Chrudim'], description:t.description, url:canonical, geo:{ '@type':'GeoCoordinates', latitude:49.95127, longitude:15.79532 }, containedInPlace:{ '@type':'AdministrativeArea', name:'Pardubický kraj, Czechia' } },
    { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:breadcrumbItems }
  ]
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:48px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:30px 22px 34px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">Chrudim</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Chrudim</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="724" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'} })
}
