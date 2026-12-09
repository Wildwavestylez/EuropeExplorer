const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/lidice-memorial'
const ID = 'cz-lidice-memorial'
const CENTER = { lat: '50.1443444', lon: '14.1997444', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION = {"cs":"Středočeský kraj","de":"Mittelböhmische Region","en":"Central Bohemian Region","es":"Región de Bohemia Central","fr":"Région de Bohême centrale","it":"Regione della Boemia centrale","nl":"Midden-Boheemse Regio"}
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/88/Pam%C3%A1tn%C3%ADk_Lidice_%2C_pam%C3%A1tn%C3%ADk_v%C4%9Bnovan%C3%BDm_ob%C4%9Btovn%C3%BDm_d%C4%9Btem.jpg/1280px-Pam%C3%A1tn%C3%ADk_Lidice_%2C_pam%C3%A1tn%C3%ADk_v%C4%9Bnovan%C3%BDm_ob%C4%9Btovn%C3%BDm_d%C4%9Btem.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Pam%C3%A1tn%C3%ADk_Lidice_,_pam%C3%A1tn%C3%ADk_v%C4%9Bnovan%C3%BD_ob%C4%9Btovn%C3%BDm_d%C4%9Btem.jpg",
  "author": "Michal Ritter",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
}
const T = {
  "cs": {
    "locale": "cs_CZ",
    "name": "Památník Lidice",
    "title": "Památník Lidice – připomínka vyhlazení obce v roce 1942 | Europe Explorer",
    "description": "Poznejte příběh Lidic, nacistickou odvetu z 10. června 1942 a místo, které uchovává památku obětí.",
    "kicker": "Místo paměti obětí nacistického násilí",
    "lead": "Památník Lidice připomíná obec, kterou nacisté 10. června 1942 vyhladili v odvetě za atentát na Reinharda Heydricha. Příběh nevinných obyvatel se stal symbolem nacistických zločinů.",
    "support": "Prozkoumejte místo bývalé obce a její okolí na mapě Europe Exploreru.",
    "cta": "Najít Památník Lidice na mapě",
    "storyTitle": "Lidice: obec, kterou se nacisté pokusili vymazat",
    "story": "Po atentátu československých parašutistů na Reinharda Heydricha 27. května 1942 hledali nacisté záminku k odvetě. Lidice spojili s odbojem na základě nepodloženého podezření; vyšetřování však nepřineslo důkaz, že by obec s atentátem souvisela. V noci z 9. na 10. června 1942 ji obklíčily německé jednotky. Bylo zastřeleno 173 lidických mužů a chlapců, ženy deportovány do Ravensbrücku a většina dětí odvlečena. Osmdesát dva dětí bylo zavražděno v Chełmnu. Nacisté zničili domy, kostel i hřbitov a obec srovnali se zemí. Celkem zavraždili 340 obyvatel. Po válce se přeživší ženy vrátily do míst, kde jejich domovy zmizely. Nová obec vznikla opodál a původní místo bylo uchováno jako pietní území. Lidice se staly mezinárodním symbolem nacistických zločinů a připomínkou osudu nevinných civilistů.",
    "factLabel": "Připomínka",
    "fact": "Nová obec vznikla po válce nedaleko původního místa; prostor starých Lidic zůstal pietním územím.",
    "imageAlt": "Pohled na pietní území v místě, kde před vyhlazením stávaly Lidice",
    "back": "Zpět na Středočeský kraj"
  },
  "de": {
    "locale": "de_DE",
    "name": "Gedenkstätte Lidice",
    "title": "Gedenkstätte Lidice – Erinnerung an die Zerstörung von 1942 | Europe Explorer",
    "description": "Erfahren Sie mehr über Lidice, die NS-Vergeltung vom 10. Juni 1942 und den Ort des Gedenkens an die Opfer.",
    "kicker": "Ein Ort des Gedenkens an die Opfer nationalsozialistischer Gewalt",
    "lead": "Die Gedenkstätte Lidice erinnert an das Dorf, das die Nationalsozialisten am 10. Juni 1942 als Vergeltung für das Attentat auf Reinhard Heydrich auslöschten. Das Schicksal seiner Bewohner wurde zum Symbol der NS-Verbrechen.",
    "support": "Entdecken Sie den Ort des ehemaligen Dorfes und seine Umgebung auf der Europe-Explorer-Karte.",
    "cta": "Gedenkstätte Lidice auf der Karte finden",
    "storyTitle": "Lidice: ein Dorf, das ausgelöscht werden sollte",
    "story": "Nach dem Attentat auf Reinhard Heydrich suchten die Nationalsozialisten Vergeltung. Sie verdächtigten Lidice ohne Beweise einer Verbindung zum Widerstand. In der Nacht vom 9. auf den 10. Juni 1942 umstellten deutsche Einheiten den Ort. 173 Männer und Jungen wurden erschossen, Frauen nach Ravensbrück deportiert und die meisten Kinder verschleppt. 82 Kinder wurden in Chełmno ermordet. Die Häuser, Kirche und der Friedhof wurden zerstört, das Dorf dem Erdboden gleichgemacht. Insgesamt ermordeten die Nationalsozialisten 340 Einwohner. Nach dem Krieg entstand ein neues Dorf in der Nähe; das Gelände des alten wurde als Gedenkstätte bewahrt. Lidice wurde zum internationalen Symbol nationalsozialistischer Verbrechen und zur Mahnung gegen Kollektivstrafen.",
    "factLabel": "Zur Erinnerung",
    "fact": "Das neue Lidice wurde nach dem Krieg in der Nähe des zerstörten Dorfes wiederaufgebaut.",
    "imageAlt": "Blick auf das Gedenkgebiet an der Stelle des ehemaligen Dorfes Lidice",
    "back": "Zurück nach Mittelböhmen"
  },
  "en": {
    "locale": "en_US",
    "name": "Lidice Memorial",
    "title": "Lidice Memorial – remembering the destruction of 1942 | Europe Explorer",
    "description": "Discover the story of Lidice, the Nazi reprisal of 10 June 1942 and the memorial site preserving the memory of its victims.",
    "kicker": "A place of remembrance for the victims of Nazi violence",
    "lead": "The Lidice Memorial commemorates the village destroyed by the Nazis on 10 June 1942 in retaliation for the assassination of Reinhard Heydrich. The fate of its innocent inhabitants became an enduring symbol of Nazi crimes.",
    "support": "Explore the site of the former village and its surroundings on the Europe Explorer map.",
    "cta": "Find Lidice Memorial on the map",
    "storyTitle": "Lidice: a village the Nazis tried to erase",
    "story": "After the attack on Reinhard Heydrich, Nazi authorities sought a pretext for revenge. They falsely linked Lidice to the resistance, although no evidence connected the village to the attack. During the night of 9–10 June 1942, German forces surrounded Lidice. 173 local men and boys were shot, the women deported to Ravensbrück, and most children taken away. Eighty-two children were murdered at Chełmno. The Nazis destroyed the houses, church and cemetery, then razed the village. In total, 340 people from Lidice were murdered. After the war, surviving women returned to a place where their homes no longer stood. A new village was built nearby, while the original site was preserved as a memorial. Lidice became an international symbol of Nazi crimes and a warning against collective punishment.",
    "factLabel": "In remembrance",
    "fact": "A new village was built near the destroyed site after the war; the original ground was preserved as a place of remembrance.",
    "imageAlt": "View across the memorial grounds on the site of the former village of Lidice",
    "back": "Back to Central Bohemia"
  },
  "es": {
    "locale": "es_ES",
    "name": "Memorial de Lidice",
    "title": "Memorial de Lidice – recuerdo de la destrucción de 1942 | Europe Explorer",
    "description": "Descubre la historia de Lidice, la represalia nazi del 10 de junio de 1942 y el lugar que conserva la memoria de sus víctimas.",
    "kicker": "Un lugar de memoria para las víctimas de la violencia nazi",
    "lead": "El Memorial de Lidice recuerda el pueblo que los nazis destruyeron el 10 de junio de 1942 como represalia por el atentado contra Reinhard Heydrich. El destino de sus habitantes inocentes se convirtió en símbolo de los crímenes nazis.",
    "support": "Explora el lugar del antiguo pueblo y sus alrededores en el mapa de Europe Explorer.",
    "cta": "Encontrar el Memorial de Lidice en el mapa",
    "storyTitle": "Lidice: el pueblo que los nazis intentaron borrar",
    "story": "Tras el atentado contra Reinhard Heydrich, los nazis buscaron venganza. Vincularon falsamente a Lidice con la resistencia, sin pruebas. En la noche del 9 al 10 de junio de 1942, fuerzas alemanas rodearon el pueblo. Fusilaron a 173 hombres y muchachos, deportaron a las mujeres a Ravensbrück y se llevaron a la mayoría de los niños. Ochenta y dos fueron asesinados en Chełmno. Los nazis destruyeron las casas, la iglesia y el cementerio, y arrasaron Lidice. En total, asesinaron a 340 habitantes. Tras la guerra, se construyó un nuevo pueblo cerca y el lugar original se conservó como memorial. Lidice se convirtió en símbolo internacional de los crímenes nazis y en advertencia contra el castigo colectivo.",
    "factLabel": "En memoria",
    "fact": "El nuevo pueblo se construyó cerca del lugar destruido; el emplazamiento original se conservó como espacio conmemorativo.",
    "imageAlt": "Vista del espacio conmemorativo en el lugar donde se encontraba el antiguo pueblo de Lidice",
    "back": "Volver a Bohemia Central"
  },
  "fr": {
    "locale": "fr_FR",
    "name": "Mémorial de Lidice",
    "title": "Mémorial de Lidice – mémoire de la destruction de 1942 | Europe Explorer",
    "description": "Découvrez l’histoire de Lidice, les représailles nazies du 10 juin 1942 et le lieu qui perpétue la mémoire des victimes.",
    "kicker": "Un lieu de mémoire pour les victimes de la violence nazie",
    "lead": "Le mémorial de Lidice rappelle le village détruit par les nazis le 10 juin 1942 en représailles à l’attentat contre Reinhard Heydrich. Le sort de ses habitants innocents est devenu un symbole durable des crimes nazis.",
    "support": "Explorez le site de l’ancien village et ses environs sur la carte Europe Explorer.",
    "cta": "Localiser le mémorial de Lidice sur la carte",
    "storyTitle": "Lidice : le village que les nazis ont voulu effacer",
    "story": "Après l’attentat contre Reinhard Heydrich, les nazis cherchèrent un prétexte pour se venger. Ils associèrent faussement Lidice à la résistance, sans preuve. Dans la nuit du 9 au 10 juin 1942, les forces allemandes encerclèrent le village. 173 hommes et garçons furent fusillés, les femmes déportées à Ravensbrück et la plupart des enfants emmenés. Quatre-vingt-deux enfants furent assassinés à Chełmno. Les nazis détruisirent les maisons, l’église et le cimetière, puis rasèrent Lidice. Au total, 340 habitants furent assassinés. Après la guerre, un nouveau village fut construit à proximité et l’ancien site préservé comme lieu de mémoire. Lidice devint un symbole international des crimes nazis et un avertissement contre les punitions collectives.",
    "factLabel": "En mémoire",
    "fact": "Un nouveau village fut construit près du site détruit ; l’emplacement d’origine fut conservé comme lieu de mémoire.",
    "imageAlt": "Vue sur le site commémoratif à l’emplacement de l’ancien village de Lidice",
    "back": "Retour en Bohême centrale"
  },
  "it": {
    "locale": "it_IT",
    "name": "Memoriale di Lidice",
    "title": "Memoriale di Lidice – memoria della distruzione del 1942 | Europe Explorer",
    "description": "Scopri la storia di Lidice, la rappresaglia nazista del 10 giugno 1942 e il luogo che custodisce la memoria delle vittime.",
    "kicker": "Un luogo di memoria per le vittime della violenza nazista",
    "lead": "Il Memoriale di Lidice ricorda il villaggio distrutto dai nazisti il 10 giugno 1942 come rappresaglia per l’attentato contro Reinhard Heydrich. Il destino dei suoi abitanti innocenti è diventato un simbolo dei crimini nazisti.",
    "support": "Esplora il sito dell’antico villaggio e i dintorni sulla mappa di Europe Explorer.",
    "cta": "Trova il Memoriale di Lidice sulla mappa",
    "storyTitle": "Lidice: il villaggio che i nazisti tentarono di cancellare",
    "story": "Dopo l’attentato contro Reinhard Heydrich, i nazisti cercarono un pretesto per la rappresaglia. Collegarono falsamente Lidice alla resistenza, senza prove. Nella notte tra il 9 e il 10 giugno 1942, le forze tedesche circondarono il villaggio. 173 uomini e ragazzi furono fucilati, le donne deportate a Ravensbrück e la maggior parte dei bambini portata via. Ottantadue bambini furono assassinati a Chełmno. I nazisti distrussero case, chiesa e cimitero, radendo al suolo Lidice. In totale furono uccisi 340 abitanti. Dopo la guerra, un nuovo villaggio fu costruito nelle vicinanze e il sito originario conservato come memoriale. Lidice divenne un simbolo internazionale dei crimini nazisti e un monito contro le punizioni collettive.",
    "factLabel": "In memoria",
    "fact": "Dopo la guerra un nuovo villaggio fu costruito vicino al sito distrutto, conservato come luogo della memoria.",
    "imageAlt": "Veduta dell’area commemorativa nel luogo in cui sorgeva il villaggio di Lidice",
    "back": "Torna in Boemia centrale"
  },
  "nl": {
    "locale": "nl_NL",
    "name": "Lidice-monument",
    "title": "Lidice-monument – herinnering aan de verwoesting van 1942 | Europe Explorer",
    "description": "Ontdek het verhaal van Lidice, de nazi-wraakactie van 10 juni 1942 en de herdenkingsplaats voor de slachtoffers.",
    "kicker": "Een plaats ter herinnering aan slachtoffers van nazi-geweld",
    "lead": "Het Lidice-monument herdenkt het dorp dat de nazi’s op 10 juni 1942 verwoestten als vergelding voor de aanslag op Reinhard Heydrich. Het lot van de onschuldige inwoners werd een blijvend symbool van nazi-misdaden.",
    "support": "Ontdek de plek van het voormalige dorp en de omgeving op de Europe Explorer-kaart.",
    "cta": "Lidice-monument op de kaart vinden",
    "storyTitle": "Lidice: het dorp dat de nazi’s wilden uitwissen",
    "story": "Na de aanslag op Reinhard Heydrich zochten de nazi’s een voorwendsel voor wraak. Ze brachten Lidice ten onrechte in verband met het verzet, zonder bewijs. In de nacht van 9 op 10 juni 1942 omsingelden Duitse eenheden het dorp. 173 mannen en jongens werden doodgeschoten, de vrouwen naar Ravensbrück gedeporteerd en de meeste kinderen weggevoerd. Tweeëntachtig kinderen werden in Chełmno vermoord. De nazi’s verwoestten huizen, kerk en begraafplaats en maakten Lidice met de grond gelijk. In totaal werden 340 inwoners vermoord. Na de oorlog werd vlakbij een nieuw dorp gebouwd; de oude plek bleef bewaard als herdenkingsgebied. Lidice werd een internationaal symbool van nazi-misdaden en een waarschuwing tegen collectieve bestraffing.",
    "factLabel": "Ter herinnering",
    "fact": "Na de oorlog werd vlak bij de verwoeste plek een nieuw dorp gebouwd; de oude locatie bleef een herdenkingsgebied.",
    "imageAlt": "Uitzicht over het herdenkingsgebied op de plaats van het voormalige dorp Lidice",
    "back": "Terug naar Midden-Bohemen"
  }
}
function esc(value) { return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]) }
function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view:'map', country:'CZ', lat:CENTER.lat, lon:CENTER.lon, zoom:CENTER.zoom, lang }).toString()
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status:404, headers:{'content-type':'text/plain; charset=utf-8'} })
  const t = T[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context':'https://schema.org', '@type':'TouristAttraction', name:t.name, alternateName:['Lidice Memorial','Památník Lidice','Gedenkstätte Lidice'], description:t.description, url:canonical, image:PHOTO.src, geo:{'@type':'GeoCoordinates',latitude:Number(CENTER.lat),longitude:Number(CENTER.lon)}, address:{'@type':'PostalAddress',addressLocality:'Lidice',addressRegion:REGION[lang],addressCountry:'CZ'} },
    { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:[{ '@type':'ListItem',position:1,name:lang==='cs'?'Česko':lang==='de'?'Tschechien':lang==='fr'?'Tchéquie':lang==='it'?'Cechia':lang==='nl'?'Tsjechië':lang==='es'?'Chequia':'Czechia',item:SITE+'/'+lang+'/places/czechia'},{ '@type':'ListItem',position:2,name:REGION[lang],item:SITE+'/'+lang+'/places/czechia/central-bohemia'},{ '@type':'ListItem',position:3,name:t.name,item:canonical}]}
  ]
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.cta span{font-size:19px}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb"><div class="eyebrow"><a href="/${lang}/places/czechia">${esc(lang==='cs'?'ČESKO':lang==='de'?'TSCHECHIEN':lang==='fr'?'TCHÉQUIE':lang==='it'?'CECHIA':lang==='nl'?'TSJECHIË':lang==='es'?'CHEQUIA':'CZECHIA')}</a><span aria-hidden="true">/</span><a href="/${lang}/places/czechia/central-bohemia">${esc(REGION[lang])}</a><span aria-hidden="true">/</span><span>${esc(t.name)}</span></div></div><div class="hero-grid">
<div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(t.name)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure><img class="hero-photo" src="${PHOTO.src}" width="1280" height="960" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia/central-bohemia">${esc(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
