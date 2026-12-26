import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'
const SITE='https://europe-explorer.org', SLUG='/places/germany/lutherstadt-eisleben', DESTINATION_ID='de-lutherstadt-eisleben'
const CENTER={lat:'51.5282',lon:'11.5473',zoom:'17'}, SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Lutherstadt%20Eisleben%20Marktplatz.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Lutherstadt_Eisleben_Marktplatz.jpg","author":"Matthias Kuhn","license":"CC BY-SA 2.0 DE","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0/de/deed.en"}
const COUNTRY={"cs":"Německo","de":"Deutschland","en":"Germany","es":"Alemania","fr":"Allemagne","it":"Germania","nl":"Duitsland"}
const LANGS={
  "cs": {
    "locale": "cs_CZ",
    "title": "Lutherstadt Eisleben – rodiště a poslední město Martina Luthera | Europe Explorer",
    "description": "Poznejte Lutherstadt Eisleben, rodiště i místo úmrtí Martina Luthera. Objevte památky UNESCO, historické náměstí a dědictví mansfeldského měděného břidlicového hornictví.",
    "kicker": "Město, kde se začal i uzavřel příběh Martina Luthera",
    "lead": "Lutherstadt Eisleben je jedním z nejvýraznějších míst evropské reformace: Martin Luther se tu narodil a po desetiletích se sem vrátil, aby zde roku 1546 zemřel. Historické město uchovává jeho památku i příběh hornického kraje Mansfeld.",
    "support": "Na mapě Europe Exploreru objevte Eisleben, jeho historické centrum, Lutherovy památky i další místa v okolí.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Mezi Lutherovým začátkem, koncem a hornickou minulostí",
    "story": "Eisleben je neobvyklé město evropských dějin: Martin Luther se zde narodil 10. listopadu 1483 a zemřel zde 18. února 1546. Dva domy spojené s těmito okamžiky – jeho rodný dům a takzvaný Sterbehaus – jsou součástí památek Lutherovy reformace zapsaných na seznam UNESCO v roce 1996. Nedaleko stojí kostel sv. Petra a Pavla, kde byl Luther den po narození pokřtěn, a historické tržiště s radnicí a Lutherovým pomníkem. Eisleben však není jen místem jednoho slavného životopisu. Už roku 994 se objevuje v písemných pramenech a v pozdním středověku prosperoval jako významné centrum hrabství Mansfeld. Jeho bohatství a podobu formovalo dobývání a zpracování měděné břidlice; hornická tradice zanechala stopy v krajině i městské historii. Procházka Eislebenem tak propojuje osobní příběh reformátora s širšími dějinami víry, práce a regionu.",
    "factLabel": "Věděli jste?",
    "fact": "Eisleben je Lutherovým rodištěm i místem jeho úmrtí; zdejší památky jsou součástí světového dědictví UNESCO od roku 1996.",
    "imageAlt": "Historické tržiště Lutherstadt Eisleben s Lutherovým pomníkem",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Lutherstadt Eisleben – Luthers Geburts- und Sterbeort | Europe Explorer",
    "description": "Entdecke Lutherstadt Eisleben: Geburts- und Sterbeort Martin Luthers, UNESCO-Gedenkstätten, den historischen Marktplatz und das Erbe des Mansfelder Kupferschieferbergbaus.",
    "kicker": "Die Stadt, in der Martin Luthers Lebensgeschichte begann und endete",
    "lead": "Lutherstadt Eisleben gehört zu den bedeutendsten Orten der Reformationsgeschichte: Martin Luther wurde hier geboren und kehrte Jahrzehnte später zurück, um 1546 hier zu sterben. Die historische Stadt bewahrt sein Erbe und die Geschichte der Bergbauregion Mansfeld.",
    "support": "Entdecke auf der Europe-Explorer-Karte Eisleben, die historische Altstadt, Lutherstätten und weitere Orte der Umgebung.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Zwischen Luthers Anfang, seinem Ende und der Bergbaugeschichte",
    "story": "Eisleben ist ein besonderer Ort der europäischen Geschichte: Martin Luther wurde hier am 10. November 1483 geboren und starb am 18. Februar 1546 in seiner Geburtsstadt. Die beiden Häuser, die mit diesen Lebensmomenten verbunden sind – sein Geburtshaus und das sogenannte Sterbehaus – gehören seit 1996 zum UNESCO-Welterbe der Luthergedenkstätten. In der Nähe liegt die St.-Petri-Pauli-Kirche, in der Luther am Tag nach seiner Geburt getauft wurde, sowie der historische Marktplatz mit Rathaus und Lutherdenkmal. Eisleben ist jedoch mehr als die Kulisse einer berühmten Biografie. Bereits 994 wurde der Ort schriftlich erwähnt und entwickelte sich im späten Mittelalter zu einem bedeutenden Zentrum der Grafschaft Mansfeld. Wohlstand und Stadtbild prägten der Abbau und die Verarbeitung von Kupferschiefer; das Bergbauerbe ist bis heute in der regionalen Geschichte und Landschaft sichtbar. Ein Rundgang verbindet hier die persönliche Geschichte des Reformators mit den größeren Themen von Glauben, Arbeit und regionalem Wandel.",
    "factLabel": "Schon gewusst?",
    "fact": "Eisleben ist Martin Luthers Geburts- und Sterbeort. Die Luthergedenkstätten der Stadt gehören seit 1996 zum UNESCO-Welterbe.",
    "imageAlt": "Historischer Marktplatz von Lutherstadt Eisleben mit Lutherdenkmal",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Lutherstadt Eisleben – Martin Luther’s birthplace and place of death | Europe Explorer",
    "description": "Explore Lutherstadt Eisleben, where Martin Luther was born and died. Discover UNESCO memorial sites, the historic market square and Mansfeld’s copper-shale mining heritage.",
    "kicker": "The town where Martin Luther’s story began and came to an end",
    "lead": "Lutherstadt Eisleben is one of the defining places in the history of the Reformation: Martin Luther was born here and returned decades later, dying in the town in 1546. Its historic streets preserve both his legacy and the mining story of the Mansfeld region.",
    "support": "Explore Eisleben’s historic centre, Luther memorial sites and other nearby places on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "Between Luther’s beginnings, final days and mining heritage",
    "story": "Eisleben holds an unusual place in European history: Martin Luther was born here on 10 November 1483 and died here on 18 February 1546. The two houses associated with these moments—his birthplace and the building known as Luther’s Death House—form part of the Luther Memorials UNESCO World Heritage Site, inscribed in 1996. Nearby, St Peter and Paul’s Church recalls his baptism the day after his birth, while the historic market square brings together the town hall and Luther monument. Yet Eisleben is more than the setting of a famous life story. It was first recorded in writing in 994 and grew into an important centre of the County of Mansfeld during the late Middle Ages. The extraction and smelting of copper shale helped shape its prosperity, local identity and surrounding landscape; mining left a lasting mark on the region’s history. A walk through Eisleben therefore links the reformer’s personal story with broader themes of faith, work and the changing fortunes of a historic German town.",
    "factLabel": "Did you know?",
    "fact": "Eisleben is both Martin Luther’s birthplace and his place of death; its Luther memorial sites have been part of UNESCO World Heritage since 1996.",
    "imageAlt": "Historic market square in Lutherstadt Eisleben with the Luther monument",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Lutherstadt Eisleben – lugar de nacimiento y muerte de Martín Lutero | Europe Explorer",
    "description": "Descubre Lutherstadt Eisleben, donde nació y murió Martín Lutero. Explora los monumentos UNESCO, la plaza histórica y el legado minero de Mansfeld.",
    "kicker": "La ciudad donde comenzó y terminó la historia de Martín Lutero",
    "lead": "Lutherstadt Eisleben es uno de los lugares clave de la historia de la Reforma: Martín Lutero nació aquí y regresó décadas después para morir en la ciudad en 1546. Su casco histórico conserva su legado y la memoria minera de la región de Mansfeld.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico de Eisleben, los lugares de Lutero y otros destinos cercanos.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Entre los comienzos de Lutero, su final y la historia minera",
    "story": "Eisleben ocupa un lugar singular en la historia europea: Martín Lutero nació aquí el 10 de noviembre de 1483 y murió en esta misma ciudad el 18 de febrero de 1546. Las dos casas vinculadas a esos momentos —su casa natal y la llamada Casa de su Muerte— forman parte del conjunto de monumentos de Lutero declarado Patrimonio Mundial de la UNESCO en 1996. Muy cerca se encuentra la iglesia de San Pedro y San Pablo, donde fue bautizado al día siguiente de nacer, y la plaza histórica con el ayuntamiento y el monumento a Lutero. Pero Eisleben es mucho más que el escenario de una biografía célebre. La localidad aparece en documentos desde 994 y, en la Baja Edad Media, se convirtió en un centro importante del condado de Mansfeld. La extracción y fundición de esquisto cuprífero impulsaron su prosperidad y dejaron una huella duradera en el paisaje y la identidad regional. Recorrer Eisleben permite unir la historia personal del reformador con la de la fe, el trabajo y la transformación de una ciudad alemana histórica.",
    "factLabel": "¿Sabías que…?",
    "fact": "Eisleben es tanto el lugar de nacimiento como el de muerte de Lutero; sus monumentos conmemorativos son Patrimonio Mundial UNESCO desde 1996.",
    "imageAlt": "Plaza histórica de Lutherstadt Eisleben con el monumento a Lutero",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Lutherstadt Eisleben – ville natale et lieu de mort de Martin Luther | Europe Explorer",
    "description": "Découvrez Lutherstadt Eisleben, où Martin Luther est né et mort. Explorez les sites UNESCO, la place historique et l’héritage minier du Mansfeld.",
    "kicker": "La ville où l’histoire de Martin Luther a commencé et s’est achevée",
    "lead": "Lutherstadt Eisleben est l’un des lieux majeurs de l’histoire de la Réforme : Martin Luther y est né et y est revenu des décennies plus tard pour mourir en 1546. La ville historique conserve sa mémoire et l’histoire minière du Mansfeld.",
    "support": "Explorez sur la carte Europe Explorer le centre historique d’Eisleben, les lieux de mémoire de Luther et d’autres sites des environs.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Entre les débuts de Luther, ses derniers jours et l’héritage minier",
    "story": "Eisleben occupe une place singulière dans l’histoire européenne : Martin Luther y est né le 10 novembre 1483 et y est mort le 18 février 1546. Les deux maisons liées à ces moments — sa maison natale et celle dite de sa mort — font partie des monuments de Luther inscrits au patrimoine mondial de l’UNESCO en 1996. À proximité se trouve l’église Saint-Pierre-et-Saint-Paul, où il fut baptisé le lendemain de sa naissance, ainsi que la place historique avec l’hôtel de ville et le monument à Luther. Eisleben ne se résume pourtant pas au décor d’une biographie célèbre. La ville est mentionnée dans les sources dès 994 et devient, à la fin du Moyen Âge, un centre important du comté de Mansfeld. L’extraction et la métallurgie du schiste cuprifère ont contribué à sa prospérité et façonné durablement le paysage comme l’identité régionale. Une promenade à Eisleben relie ainsi le parcours personnel du réformateur à une histoire plus vaste de la foi, du travail et des transformations d’une ville allemande ancienne.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Eisleben est le lieu de naissance et de mort de Luther ; ses sites commémoratifs sont inscrits au patrimoine mondial de l’UNESCO depuis 1996.",
    "imageAlt": "Place historique de Lutherstadt Eisleben avec le monument à Luther",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Lutherstadt Eisleben – città natale e luogo della morte di Martin Lutero | Europe Explorer",
    "description": "Scopri Lutherstadt Eisleben, dove Martin Lutero nacque e morì. Visita i siti UNESCO, la piazza storica e il patrimonio minerario del Mansfeld.",
    "kicker": "La città in cui la storia di Martin Lutero ebbe inizio e fine",
    "lead": "Lutherstadt Eisleben è uno dei luoghi più importanti della storia della Riforma: Martin Lutero nacque qui e vi tornò decenni dopo, morendo nella città nel 1546. Il centro storico conserva la sua memoria e la storia mineraria del Mansfeld.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico di Eisleben, i luoghi di Lutero e altre destinazioni vicine.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Tra gli inizi di Lutero, gli ultimi giorni e la storia mineraria",
    "story": "Eisleben occupa un posto particolare nella storia europea: Martin Lutero nacque qui il 10 novembre 1483 e morì nella stessa città il 18 febbraio 1546. Le due case legate a questi momenti — la sua casa natale e la cosiddetta Casa della morte — fanno parte dei monumenti luterani iscritti nel Patrimonio mondiale UNESCO nel 1996. Nelle vicinanze si trova la chiesa dei Santi Pietro e Paolo, dove fu battezzato il giorno dopo la nascita, oltre alla piazza storica con il municipio e il monumento a Lutero. Eisleben, però, non è soltanto lo scenario di una biografia famosa. La città è documentata già nel 994 e nel tardo Medioevo divenne un centro importante della contea di Mansfeld. L’estrazione e la fusione dello scisto cuprifero ne alimentarono la prosperità e segnarono a lungo il paesaggio e l’identità della regione. Passeggiando per Eisleben si intrecciano così la vicenda personale del riformatore e la storia più ampia della fede, del lavoro e del cambiamento di una città tedesca storica.",
    "factLabel": "Lo sapevi?",
    "fact": "Eisleben è sia la città natale sia quella della morte di Lutero; i suoi memoriali sono Patrimonio mondiale UNESCO dal 1996.",
    "imageAlt": "Piazza storica di Lutherstadt Eisleben con il monumento a Lutero",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Lutherstadt Eisleben – geboorteplaats en sterfplaats van Maarten Luther | Europe Explorer",
    "description": "Ontdek Lutherstadt Eisleben, waar Maarten Luther werd geboren en stierf. Bekijk UNESCO-herdenkingsplaatsen, het historische marktplein en het mijnbouwverleden van Mansfeld.",
    "kicker": "De stad waar het verhaal van Maarten Luther begon en eindigde",
    "lead": "Lutherstadt Eisleben is een van de belangrijkste plaatsen uit de geschiedenis van de Reformatie: Maarten Luther werd hier geboren en keerde decennia later terug om in 1546 in de stad te sterven. De historische stad bewaart zijn nalatenschap en de mijnbouwgeschiedenis van de regio Mansfeld.",
    "support": "Verken op de Europe Explorer-kaart de historische binnenstad van Eisleben, Luthers gedenkplaatsen en andere plekken in de omgeving.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Tussen Luthers begin, zijn laatste dagen en het mijnbouwverleden",
    "story": "Eisleben heeft een bijzondere plaats in de Europese geschiedenis: Maarten Luther werd hier op 10 november 1483 geboren en stierf hier op 18 februari 1546. De twee huizen die met deze momenten verbonden zijn — zijn geboortehuis en het zogenoemde Sterbehaus — maken deel uit van de Luthergedenkplaatsen die in 1996 op de UNESCO-Werelderfgoedlijst kwamen. Vlakbij staat de Sint-Petrus-en-Pauluskerk, waar Luther de dag na zijn geboorte werd gedoopt, en het historische marktplein met het stadhuis en het Luthermonument. Eisleben is echter meer dan het decor van een beroemde levensgeschiedenis. De stad wordt al in 994 schriftelijk vermeld en groeide in de late middeleeuwen uit tot een belangrijk centrum van het graafschap Mansfeld. De winning en verwerking van koperschalie droegen bij aan de welvaart en vormden het landschap en de regionale identiteit. Een wandeling door Eisleben verbindt zo het persoonlijke verhaal van de reformator met bredere geschiedenis van geloof, arbeid en de ontwikkeling van een oude Duitse stad.",
    "factLabel": "Wist je dat?",
    "fact": "Eisleben is zowel Luthers geboorteplaats als zijn sterfplaats; de gedenkplaatsen behoren sinds 1996 tot UNESCO-Werelderfgoed.",
    "imageAlt": "Historisch marktplein van Lutherstadt Eisleben met het Luthermonument",
    "back": "Terug naar Europe Explorer"
  }
}
function esc(v=''){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'DE',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){
const lang=SUPPORTED.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():null
if(!lang)return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Lutherstadt Eisleben',containedInPlace:{'@type':'AdministrativeArea',name:'Landkreis Mansfeld-Südharz, Saxony-Anhalt, Germany'},description:t.description,url:canonical},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/germany'},{'@type':'ListItem',position:2,name:'Lutherstadt Eisleben',item:canonical}]}]
const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✦</span><span>EUROPE<span class="brand-light">EXPLORER</span></span></a><nav class="languages" aria-label="Language selection">${languageLinks}</nav></header><main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/germany">${esc(COUNTRY[lang])}</a><span aria-hidden="true">/</span><span aria-current="page">Lutherstadt Eisleben</span></nav><div class="hero-grid"><div class="copy"><p class="kicker">${esc(t.kicker)}</p><h1>Lutherstadt Eisleben</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${esc(t.imageAlt)}" width="1632" height="1232" fetchpriority="high"><figcaption class="photo-credit">© Salicyna · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section><section class="story"><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><aside class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</aside></section>${discovery}</main><footer class="foot"><span>Europe Explorer · ${esc(COUNTRY[lang])}</span><a href="/">${esc(t.back)}</a></footer></div></body></html>`
return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300'}})
}
