import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/stod'
const CENTER = { lat: '49.6389', lon: '13.1661', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/4/49/Stod%2C_de_kostel_sv._M%C3%A1%C5%99%C3%AD_Magdaleny_IMG_3103_2022-08-07_19.07.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Stod,_de_kostel_sv._Máří_Magdaleny_IMG_3103_2022-08-07_19.07.jpg',
  author: 'Michielverbeek',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const REGION = { cs:'Západní Čechy', de:'Westböhmen', en:'West Bohemia', es:'Bohemia Occidental', fr:'Bohême occidentale', it:'Boemia occidentale', nl:'West-Bohemen' }
const COUNTRY = { cs:'Česko', de:'Tschechien', en:'Czechia', es:'Chequia', fr:'Tchéquie', it:'Cechia', nl:'Tsjechië' }

const LANGS = {
  cs: {
    locale:'cs_CZ', title:'Stod – město na Radbuze s příběhem chotěšovského kláštera | Europe Explorer',
    description:'Poznejte Stod, historické město na Radbuze a správní centrum ORP. Objevte kostel sv. Maří Magdalény, špitální kapli i barokní starou poštu.',
    kicker:'Město na Radbuze, jehož příběh psal klášter i obchodní cesta',
    lead:'Stod leží v údolí Radbuzy jihozápadně od Plzně. Z někdejší vsi spojené s chotěšovským klášterem vyrostlo městečko s tržním právem a dnes je přirozeným centrem okolního správního obvodu.',
    support:'Na mapě Europe Exploreru můžete prozkoumat historický Stod, jeho památky i další místa v okolní krajině.',
    cta:'Prozkoumat Stod na mapě', storyTitle:'Od klášterní vsi k městečku na cestě krajem',
    story:'První písemná zmínka o Stodu pochází z roku 1235, kdy král Václav I. daroval zdejší ves chotěšovskému klášteru. Její poloha při důležité cestě směrem k Bavorsku pomáhala rozvoji osady: roku 1315 ji Jan Lucemburský povýšil na městečko s právem týdenního trhu. Stod zůstal s klášterem úzce spojen až do jeho zrušení v roce 1782. O někdejší významné duchovní i hospodářské vazbě svědčí kostel sv. Maří Magdalény, jehož starší předchůdce je doložen už v 16. století. Dnešní pozdně empírovou podobu získal při přestavbě v letech 1841–1843. Nedaleko stojí špitální kaple sv. Jana Nepomuckého a na Komenského náměstí barokní Stará pošta z roku 1747. Město dnes plní také správní roli: od roku 2003 je centrem obvodu obce s rozšířenou působností, který zahrnuje 24 obcí.',
    factLabel:'Věděli jste?', fact:'Stod je od roku 2003 centrem správního obvodu ORP, do něhož patří celkem 24 obcí.',
    imageAlt:'Kostel svaté Maří Magdalény ve Stodě', back:'Zpět na Europe Explorer'
  },
  de: {
    locale:'de_DE', title:'Stod – die Stadt an der Radbuza und ihre Klostergeschichte | Europe Explorer',
    description:'Entdecken Sie Stod an der Radbuza: die Kirche der heiligen Maria Magdalena, die Spitalskapelle und das barocke Alte Posthaus.',
    kicker:'Eine Stadt am Fluss mit einer Geschichte zwischen Kloster und Handelsweg',
    lead:'Stod liegt im Tal der Radbuza südwestlich von Pilsen. Aus einem Dorf, das einst zum Kloster Chotěšov gehörte, wurde ein Marktflecken mit eigenem Wochenmarkt. Heute ist die Stadt das Verwaltungszentrum der umliegenden Region.',
    support:'Entdecken Sie das historische Stod, seine Bauwerke und weitere Orte der Umgebung auf der Europe-Explorer-Karte.',
    cta:'Stod auf der Karte entdecken', storyTitle:'Vom Klosterdorf zum Marktflecken an der alten Straße',
    story:'Die erste schriftliche Erwähnung von Stod stammt aus dem Jahr 1235, als König Wenzel I. das Dorf dem Prämonstratenserkloster in Chotěšov schenkte. Seine Lage an einer wichtigen Straße in Richtung Bayern begünstigte die Entwicklung: 1315 erhob Johann von Luxemburg den Ort zu einem Marktflecken mit einem wöchentlichen Markt. Bis zur Aufhebung des Klosters im Jahr 1782 blieb Stod eng mit Chotěšov verbunden. Die kirchliche und wirtschaftliche Vergangenheit zeigt sich besonders an der Kirche der heiligen Maria Magdalena, deren Vorgängerbau bereits für das 16. Jahrhundert belegt ist. Ihre heutige spätklassizistische Gestalt erhielt sie beim Umbau von 1841 bis 1843. In der Nähe steht die Spitalskapelle des heiligen Johannes Nepomuk; am Komenský-Platz erinnert das barocke Alte Posthaus von 1747 an die frühere Bedeutung des Ortes. Seit 2003 ist Stod außerdem Sitz des Verwaltungsbezirks mit erweiterten Zuständigkeiten, zu dem 24 Gemeinden gehören.',
    factLabel:'Schon gewusst?', fact:'Seit 2003 ist Stod Verwaltungszentrum eines Bezirks mit erweiterten Zuständigkeiten, zu dem 24 Gemeinden gehören.',
    imageAlt:'Die Kirche der heiligen Maria Magdalena in Stod', back:'Zurück zu Europe Explorer'
  },
  en: {
    locale:'en_US', title:'Stod – a Radbuza town shaped by its monastic past | Europe Explorer',
    description:'Discover Stod on the Radbuza: the Church of St Mary Magdalene, the hospital chapel and the Baroque Old Post House.',
    kicker:'A riverside town shaped by a monastery and an old trade route',
    lead:'Stod lies in the Radbuza valley southwest of Plzeň. Once a village connected with the monastery at Chotěšov, it grew into a market town and is now the administrative centre for the surrounding district.',
    support:'Explore historic Stod, its landmarks and other places in the surrounding countryside on the Europe Explorer map.',
    cta:'Explore Stod on the map', storyTitle:'From monastic village to market town on a regional route',
    story:'Stod is first mentioned in writing in 1235, when King Wenceslas I granted the village to the Premonstratensian monastery at Chotěšov. Its position on an important route towards Bavaria helped the settlement grow: in 1315, John of Luxembourg raised it to market-town status and granted it a weekly market. Stod remained closely connected with the monastery until its dissolution in 1782. The town’s religious and economic history is still visible in the Church of St Mary Magdalene, whose predecessor is documented in the sixteenth century. The present late Empire-style building took shape during a reconstruction in 1841–1843. Nearby stands the hospital chapel of St John of Nepomuk, while the Baroque Old Post House of 1747 looks onto Komenského Square. Stod also has a modern administrative role: since 2003 it has been the centre of a municipality with extended powers, serving a district of 24 municipalities.',
    factLabel:'Did you know?', fact:'Since 2003, Stod has been the administrative centre of a district with extended powers covering 24 municipalities.',
    imageAlt:'The Church of St Mary Magdalene in Stod', back:'Back to Europe Explorer'
  },
  es: {
    locale:'es_ES', title:'Stod – una ciudad junto al Radbuza y su pasado monástico | Europe Explorer',
    description:'Descubre Stod, junto al río Radbuza: la iglesia de Santa María Magdalena, la capilla del antiguo hospital y la vieja oficina de correos barroca.',
    kicker:'Una ciudad fluvial entre la historia de un monasterio y una antigua ruta comercial',
    lead:'Stod se encuentra en el valle del Radbuza, al suroeste de Plzeň. De aldea vinculada al monasterio de Chotěšov pasó a ser una pequeña ciudad con mercado semanal y hoy es el centro administrativo de su entorno.',
    support:'Explora el Stod histórico, sus monumentos y otros lugares del paisaje cercano en el mapa de Europe Explorer.',
    cta:'Explorar Stod en el mapa', storyTitle:'De aldea monástica a villa de mercado',
    story:'La primera mención escrita de Stod data de 1235, cuando el rey Wenceslao I entregó la aldea al monasterio premonstratense de Chotěšov. Su ubicación junto a una importante ruta hacia Baviera favoreció su crecimiento: en 1315, Juan de Luxemburgo la elevó a villa con derecho a celebrar un mercado semanal. Stod mantuvo estrechos vínculos con el monasterio hasta su disolución en 1782. Su pasado religioso y económico aún se reconoce en la iglesia de Santa María Magdalena, cuyo edificio anterior está documentado desde el siglo XVI. La construcción actual, de estilo tardío imperio, tomó forma durante la reconstrucción de 1841–1843. Cerca se encuentra la capilla hospitalaria de san Juan Nepomuceno y, en la plaza Komenský, la antigua oficina de correos barroca de 1747. Desde 2003, Stod también es el centro administrativo de un distrito con competencias ampliadas que agrupa 24 municipios.',
    factLabel:'¿Sabías que…?', fact:'Desde 2003, Stod es el centro administrativo de un distrito con competencias ampliadas que reúne 24 municipios.',
    imageAlt:'La iglesia de Santa María Magdalena en Stod', back:'Volver a Europe Explorer'
  },
  fr: {
    locale:'fr_FR', title:'Stod – une ville de la Radbuza marquée par son passé monastique | Europe Explorer',
    description:'Découvrez Stod, sur la Radbuza : l’église Sainte-Marie-Madeleine, la chapelle de l’ancien hôpital et l’ancienne poste baroque.',
    kicker:'Une ville au bord de la rivière, entre monastère et ancienne route commerciale',
    lead:'Stod se trouve dans la vallée de la Radbuza, au sud-ouest de Plzeň. Ancien village lié au monastère de Chotěšov, il est devenu un bourg doté d’un marché hebdomadaire et constitue aujourd’hui le centre administratif des environs.',
    support:'Explorez le Stod historique, ses monuments et les lieux du paysage alentour sur la carte Europe Explorer.',
    cta:'Explorer Stod sur la carte', storyTitle:'Du village monastique au bourg de marché',
    story:'La première mention écrite de Stod remonte à 1235, lorsque le roi Venceslas Ier donna le village au monastère prémontré de Chotěšov. Sa position sur une importante route en direction de la Bavière favorisa son essor : en 1315, Jean de Luxembourg l’éleva au rang de bourg et lui accorda un marché hebdomadaire. Stod resta étroitement lié au monastère jusqu’à la suppression de celui-ci en 1782. Son histoire religieuse et économique se lit encore dans l’église Sainte-Marie-Madeleine, dont un édifice antérieur est attesté dès le XVIe siècle. Le bâtiment actuel, de style Empire tardif, prit sa forme lors de la reconstruction de 1841 à 1843. À proximité se trouve la chapelle hospitalière Saint-Jean-Népomucène ; sur la place Komenský, l’ancienne poste baroque de 1747 rappelle l’importance passée du bourg. Depuis 2003, Stod est aussi le siège d’un district administratif aux compétences élargies regroupant 24 communes.',
    factLabel:'Le saviez-vous ?', fact:'Depuis 2003, Stod est le centre administratif d’un district aux compétences élargies qui regroupe 24 communes.',
    imageAlt:'L’église Sainte-Marie-Madeleine à Stod', back:'Retour à Europe Explorer'
  },
  it: {
    locale:'it_IT', title:'Stod – la città sulla Radbuza e il suo passato monastico | Europe Explorer',
    description:'Scopri Stod, sulla Radbuza: la chiesa di Santa Maria Maddalena, la cappella dell’ospedale e l’antico ufficio postale barocco.',
    kicker:'Una città sul fiume, tra monastero e antica via commerciale',
    lead:'Stod sorge nella valle della Radbuza, a sud-ovest di Plzeň. Da villaggio legato al monastero di Chotěšov si trasformò in un centro di mercato e oggi è il capoluogo amministrativo del territorio circostante.',
    support:'Esplora la Stod storica, i suoi monumenti e altri luoghi del paesaggio circostante sulla mappa di Europe Explorer.',
    cta:'Esplora Stod sulla mappa', storyTitle:'Da villaggio monastico a borgo di mercato',
    story:'La prima menzione scritta di Stod risale al 1235, quando il re Venceslao I donò il villaggio al monastero premonstratense di Chotěšov. La posizione lungo un’importante strada verso la Baviera ne favorì lo sviluppo: nel 1315 Giovanni di Lussemburgo lo elevò a borgo concedendogli un mercato settimanale. Stod rimase strettamente legata al monastero fino alla sua soppressione nel 1782. La storia religiosa ed economica del luogo è ancora leggibile nella chiesa di Santa Maria Maddalena, il cui edificio precedente è documentato già nel XVI secolo. L’attuale costruzione, in stile tardo impero, assunse la forma odierna durante la ricostruzione del 1841–1843. Nelle vicinanze si trova la cappella ospedaliera di San Giovanni Nepomuceno; sulla piazza Komenský, l’antico ufficio postale barocco del 1747 ricorda il passato del borgo. Dal 2003 Stod è anche sede di un distretto amministrativo con competenze estese che comprende 24 comuni.',
    factLabel:'Lo sapevi?', fact:'Dal 2003 Stod è il centro amministrativo di un distretto con competenze estese che comprende 24 comuni.',
    imageAlt:'La chiesa di Santa Maria Maddalena a Stod', back:'Torna a Europe Explorer'
  },
  nl: {
    locale:'nl_NL', title:'Stod – stad aan de Radbuza met een monastiek verleden | Europe Explorer',
    description:'Ontdek Stod aan de Radbuza: de kerk van Maria Magdalena, de ziekenhuiskapel en het barokke Oude Posthuis.',
    kicker:'Een rivierstad met een verhaal van kloosters en handelsroutes',
    lead:'Stod ligt in het dal van de Radbuza, ten zuidwesten van Plzeň. Het dorp dat ooit bij het klooster van Chotěšov hoorde, groeide uit tot een marktplaats en is tegenwoordig het bestuurlijke centrum van de omgeving.',
    support:'Ontdek het historische Stod, zijn monumenten en andere plekken in het omliggende landschap op de kaart van Europe Explorer.',
    cta:'Ontdek Stod op de kaart', storyTitle:'Van kloosterdorp tot marktstad',
    story:'De eerste schriftelijke vermelding van Stod dateert uit 1235, toen koning Wenceslaus I het dorp schonk aan het premonstratenzerklooster in Chotěšov. De ligging aan een belangrijke route richting Beieren bevorderde de groei: in 1315 verhief Jan van Luxemburg de plaats tot marktdorp met een wekelijkse markt. Stod bleef nauw met het klooster verbonden tot de opheffing ervan in 1782. De religieuze en economische geschiedenis is nog zichtbaar bij de kerk van Maria Magdalena, waarvan een voorganger al in de zestiende eeuw wordt vermeld. Het huidige laat-empiregebouw kreeg zijn vorm tijdens de verbouwing van 1841–1843. Vlakbij staat de ziekenhuiskapel van Johannes Nepomuk en aan het Komenskýplein herinnert het barokke Oude Posthuis uit 1747 aan het vroegere belang van de plaats. Sinds 2003 is Stod bovendien het bestuurscentrum van een district met uitgebreide bevoegdheden, dat 24 gemeenten omvat.',
    factLabel:'Wist je dat?', fact:'Sinds 2003 is Stod het bestuurscentrum van een district met uitgebreide bevoegdheden dat 24 gemeenten omvat.',
    imageAlt:'De kerk van Maria Magdalena in Stod', back:'Terug naar Europe Explorer'
  }
}

const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[char]))
function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view:'map', country:'CZ', lat:CENTER.lat, lon:CENTER.lon, zoom:CENTER.zoom, lang }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status:404 })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true"> / </span><a href="/' + lang + '/places/czechia/west-bohemia">' + escapeHtml(REGION[lang]) + '</a><span aria-hidden="true"> / </span><span aria-current="page">Stod</span></nav>'
  const jsonLd = [
    { '@context':'https://schema.org', '@type':'City', name:'Stod', alternateName:['Staab'], description:t.description, url:canonical, geo:{ '@type':'GeoCoordinates', latitude:49.6389, longitude:13.1661 }, containedInPlace:{ '@type':'AdministrativeArea', name:'Plzeň Region' } },
    { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:[
      { '@type':'ListItem', position:1, name:COUNTRY[lang], item:SITE + '/' + lang + '/places/czechia' },
      { '@type':'ListItem', position:2, name:REGION[lang], item:SITE + '/' + lang + '/places/czechia/west-bohemia' },
      { '@type':'ListItem', position:3, name:'Stod', item:canonical }
    ]}
  ]
  const discovery = await destinationDiscoveryHtml(lang, 'cz-stod')
  const html = `<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.languages{display:flex;gap:3px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace}.languages a.active{color:#f2a65a;background:#263647}.hero{padding:46px clamp(24px,8vw,130px) 50px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:30px;color:#f2a65a;font:11px 'DM Mono',monospace}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(320px,.95fr);gap:clamp(30px,5vw,72px);align-items:center}.copy{max-width:850px}.kicker{color:#9aabb7;font:11px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;margin-bottom:18px}.hero h1{font:650 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-2px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:24px}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}.story{max-width:1180px;margin:auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;color:#81919d;font:10px 'DM Mono',monospace}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}}@media(max-width:600px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:34px 22px 38px}.cta{width:100%}.story{padding:38px 22px}.foot{flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER</span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Stod</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="5416" height="3296" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Foto: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers:{ 'content-type':'text/html; charset=utf-8', 'cache-control':'public, max-age=300, s-maxage=1800', 'x-content-type-options':'nosniff' } })
}
