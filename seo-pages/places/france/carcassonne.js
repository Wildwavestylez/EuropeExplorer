import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/carcassonne'
const DESTINATION_ID='fr-carcassonne'
const CENTER={lat:'43.2130',lon:'2.3491',zoom:'16'}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Ramparts_of_the_historic_fortified_city_of_Carcassone_01.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Ramparts_of_the_historic_fortified_city_of_Carcassone_01.jpg","author":"Krzysztof Golik","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":4775,"height":3145}
const REGION_PATH='/places/france/occitanie'
const COUNTRY_PATH='/places/france'
const ALIASES=["Carcassonne","Carcasonne","Carcassonne, Aude","Carcassonne, Occitanie","Carcassonne, France"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Occitanie",
    "country": "Francie",
    "title": "Carcassonne – středověká pevnost se dvěma pásy hradeb | Europe Explorer",
    "description": "Objevte Carcassonne, památku UNESCO s hradem hrabat, dvojitými hradbami a bazilikou Saint-Nazaire.",
    "kicker": "Město, které střeží 52 věží",
    "lead": "Carcassonne ukazuje středověké opevněné město v mimořádně působivé podobě: dvojité hradby, věže a hrad nad řekou Aude.",
    "support": "Mapa vás zavede k bráně Narbonnaise, hradu hrabat, bazilice Saint-Nazaire i do dolního města.",
    "cta": "Prozkoumat Carcassonne na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Historická pevnost Carcassonne byla zapsána na seznam světového dědictví UNESCO v roce 1997.",
    "storyTitle": "Za dvojitou hradbou středověkého města",
    "imageAlt": "Mohutné středověké hradby a věže opevněného města Carcassonne",
    "story": "Carcassonne stojí na skalnatém ostrohu nad řekou Aude, kde existovalo opevněné sídlo už před Římany. Dnešní Cité se utvářela po staletí: do obranného systému se začlenilo římské zdivo a ve 13. století přibyly dvě soustavy hradeb s věžemi. Za branou Narbonnaise vedou úzké ulice k bazilice svatých Nazaria a Celsa i k hradu hrabat Trencavelů z 12. století. Mezi oběma pásy hradeb leží lices, otevřený prostor, který odhaluje promyšlenost středověké obrany. Když pevnost ztratila vojenský význam, začala chátrat. V 19. století její obnovu vedl architekt Eugène Viollet-le-Duc. Roku 1997 byla historická pevnost zapsána na seznam UNESCO. Pod návrším se rozkládá Bastide Saint-Louis a městem prochází také Canal du Midi, další památka světového dědictví.",
    "back": "Zpět do Occitanie"
  },
  "de": {
    "locale": "de_DE",
    "region": "Occitanie",
    "country": "Frankreich",
    "title": "Carcassonne – mittelalterliche Festungsstadt mit doppeltem Mauerring | Europe Explorer",
    "description": "Entdecken Sie Carcassonne: UNESCO-Welterbe mit Grafenburg, doppelten Stadtmauern und gotischer Basilika.",
    "kicker": "Eine Zitadelle mit 52 Türmen",
    "lead": "Carcassonne bewahrt das eindrucksvolle Bild einer mittelalterlichen Festungsstadt mit doppelten Mauerringen und Grafenburg über der Aude.",
    "support": "Die Karte führt zum Narbonner Tor, zur Grafenburg, zur Basilika Saint-Nazaire und in die Unterstadt.",
    "cta": "Carcassonne auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Die historische Festungsstadt Carcassonne gehört seit 1997 zum UNESCO-Welterbe.",
    "storyTitle": "Hinter den doppelten Mauern der Cité",
    "imageAlt": "Die mächtigen mittelalterlichen Mauern und Türme der befestigten Stadt Carcassonne",
    "story": "Carcassonne liegt auf einem Felsvorsprung über der Aude; vor der Römerzeit bestand hier bereits eine befestigte Siedlung. Die Cité wuchs über Jahrhunderte. Römisches Mauerwerk wurde Teil der Verteidigung, im 13. Jahrhundert kamen zwei Mauerringe mit Türmen hinzu. Hinter dem Narbonner Tor führen Gassen zur Basilika Saint-Nazaire-et-Saint-Celse und zur Grafenburg der Trencavel aus dem 12. Jahrhundert. Zwischen den Mauern liegen die Lices, ein offener Streifen, der den Aufbau der mittelalterlichen Anlage zeigt. Nach dem Verlust ihrer militärischen Bedeutung verfiel die Festung. Im 19. Jahrhundert leitete Eugène Viollet-le-Duc die Restaurierung. 1997 wurde die Stadt UNESCO-Welterbe. Unterhalb liegt die Bastide Saint-Louis; auch der Canal du Midi gehört zum Welterbe.",
    "back": "Zurück nach Occitanie"
  },
  "en": {
    "locale": "en_US",
    "region": "Occitanie",
    "country": "France",
    "title": "Carcassonne – a medieval citadel behind twin ramparts | Europe Explorer",
    "description": "Explore Carcassonne, a UNESCO-listed fortified city with a counts’ castle, double walls and Gothic basilica.",
    "kicker": "A citadel crowned by 52 towers",
    "lead": "Carcassonne preserves the striking image of a medieval fortified city, with twin ramparts, towers and a castle above the River Aude.",
    "support": "The map guides you to the Narbonnaise Gate, the counts’ castle, Saint-Nazaire Basilica and the lower town.",
    "cta": "Explore Carcassonne on the map",
    "factLabel": "Did you know?",
    "fact": "The Historic Fortified City of Carcassonne joined the UNESCO World Heritage List in 1997.",
    "storyTitle": "Inside the double walls of the medieval city",
    "imageAlt": "The massive medieval ramparts and towers of the fortified city of Carcassonne",
    "story": "Carcassonne stands on a rocky spur above the River Aude, where a fortified settlement existed before Roman times. The Cité evolved over centuries. Roman masonry became part of its defences; in the thirteenth century, two lines of walls and towers strengthened the hilltop town. Beyond the Narbonnaise Gate are lanes, the Gothic Basilica of Saints Nazarius and Celsus, and the twelfth-century castle of the Trencavel counts. The Lices, between the ramparts, reveal the medieval plan. After losing its military role, the fortress fell into disrepair. In the nineteenth century, Eugène Viollet-le-Duc led its restoration. The Historic Fortified City joined the UNESCO World Heritage List in 1997. Below the Cité lies the Bastide Saint-Louis and the Canal du Midi, another listed landmark.",
    "back": "Back to Occitanie"
  },
  "es": {
    "locale": "es_ES",
    "region": "Occitanie",
    "country": "Francia",
    "title": "Carcassonne – la ciudadela medieval de las murallas dobles | Europe Explorer",
    "description": "Explora Carcasona, ciudad fortificada UNESCO con castillo condal, dos recintos amurallados y basílica gótica.",
    "kicker": "Una ciudadela de 52 torres",
    "lead": "Carcasona conserva la imagen de una ciudad fortificada medieval, con dos murallas, torres y un castillo sobre el Aude.",
    "support": "El mapa te guía a la puerta Narbonnaise, el castillo condal, la basílica de Saint-Nazaire y la ciudad baja.",
    "cta": "Explorar Carcasona en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "La ciudad fortificada histórica de Carcasona fue inscrita en el Patrimonio Mundial de la UNESCO en 1997.",
    "storyTitle": "Tras las dos murallas de la ciudad medieval",
    "imageAlt": "Las imponentes murallas y torres medievales de la ciudad fortificada de Carcasona",
    "story": "Carcasona se alza sobre un promontorio junto al río Aude, donde hubo un asentamiento fortificado antes de Roma. La Cité tomó forma durante siglos. Los muros romanos se integraron en sus defensas y, en el siglo XIII, se añadieron dos recintos con torres. Tras la puerta Narbonnaise, las calles conducen a la basílica gótica de San Nazario y San Celso y al castillo de los Trencavel, del siglo XII. Entre ambas murallas se extienden las lizas, un espacio abierto que muestra la defensa medieval. Al perder su función militar, la fortaleza cayó en abandono. En el siglo XIX, Eugène Viollet-le-Duc dirigió su restauración. En 1997, la ciudad fortificada fue inscrita en el Patrimonio Mundial de la UNESCO. A sus pies está la Bastide Saint-Louis y también pasa el Canal du Midi, otro lugar protegido.",
    "back": "Volver a Occitanie"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Occitanie",
    "country": "France",
    "title": "Carcassonne – la cité médiévale derrière ses deux enceintes | Europe Explorer",
    "description": "Découvrez Carcassonne, cité fortifiée classée à l’UNESCO, son château comtal, ses remparts et sa basilique gothique.",
    "kicker": "Une cité couronnée de 52 tours",
    "lead": "Carcassonne révèle une ville fortifiée médiévale spectaculaire, avec deux enceintes, des tours et un château dominant l’Aude.",
    "support": "La carte mène à la porte Narbonnaise, au château comtal, à la basilique Saint-Nazaire et à la ville basse.",
    "cta": "Explorer Carcassonne sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "La cité fortifiée historique de Carcassonne est inscrite au patrimoine mondial de l’UNESCO depuis 1997.",
    "storyTitle": "Derrière les deux enceintes de la cité médiévale",
    "imageAlt": "Les puissants remparts médiévaux et les tours de la cité fortifiée de Carcassonne",
    "story": "Carcassonne domine l’Aude depuis un éperon rocheux où existait un habitat fortifié avant l’époque romaine. La Cité s’est constituée au fil des siècles. Les murs antiques furent intégrés aux défenses, puis deux enceintes et de nombreuses tours renforcèrent l’ensemble au XIIIe siècle. Passée la porte Narbonnaise, les ruelles mènent à la basilique gothique Saint-Nazaire-et-Saint-Celse et au château des comtes Trencavel, du XIIe siècle. Les lices entre les remparts révèlent la défense médiévale. Après la perte de son rôle militaire, la forteresse se dégrada. Au XIXe siècle, Eugène Viollet-le-Duc dirigea sa restauration. En 1997, la cité fortifiée fut inscrite au patrimoine mondial de l’UNESCO. La bastide Saint-Louis forme la ville basse ; le canal du Midi ajoute un autre site classé.",
    "back": "Retour à Occitanie"
  },
  "it": {
    "locale": "it_IT",
    "region": "Occitanie",
    "country": "Francia",
    "title": "Carcassonne – la città fortificata medievale dalle doppie mura | Europe Explorer",
    "description": "Scopri Carcassonne, sito UNESCO con castello dei conti, due cinte murarie e basilica gotica.",
    "kicker": "Una cittadella con 52 torri",
    "lead": "Carcassonne conserva l’immagine di una città medievale fortificata, con doppie mura, torri e un castello sopra l’Aude.",
    "support": "La mappa conduce alla porta Narbonnaise, al castello dei conti, alla basilica di Saint-Nazaire e alla città bassa.",
    "cta": "Esplora Carcassonne sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "La città fortificata storica di Carcassonne è iscritta nella Lista del Patrimonio Mondiale UNESCO dal 1997.",
    "storyTitle": "Oltre le doppie mura della città medievale",
    "imageAlt": "Le imponenti mura medievali e le torri della città fortificata di Carcassonne",
    "story": "Carcassonne sorge su uno sperone roccioso sopra l’Aude, dove esisteva un insediamento fortificato già prima dei Romani. La Cité si è formata nei secoli. Le mura antiche entrarono nel sistema difensivo e nel XIII secolo furono aggiunte due cinte con torri. Oltre la porta Narbonnaise, i vicoli conducono alla basilica gotica dei Santi Nazario e Celso e al castello dei conti Trencavel, del XII secolo. Tra le due cerchie si estendono le lices, uno spazio aperto che mostra le difese medievali. Persa la funzione militare, la fortezza cadde in rovina. Nel XIX secolo Eugène Viollet-le-Duc ne guidò il restauro. Nel 1997 la città fortificata entrò nella Lista del Patrimonio Mondiale UNESCO. Ai piedi della Cité si trova la Bastide Saint-Louis; il Canal du Midi aggiunge un altro sito protetto.",
    "back": "Torna a Occitanie"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Occitanie",
    "country": "Frankrijk",
    "title": "Carcassonne – middeleeuwse vestingstad achter dubbele muren | Europe Explorer",
    "description": "Ontdek Carcassonne, UNESCO-erfgoed met een gravenkasteel, dubbele stadsmuren en een gotische basiliek.",
    "kicker": "Een citadel met 52 torens",
    "lead": "Carcassonne toont een indrukwekkende middeleeuwse vestingstad, met dubbele omwallingen, torens en een kasteel boven de Aude.",
    "support": "De kaart leidt naar de Narbonnaise-poort, het gravenkasteel, de basiliek Saint-Nazaire en de benedenstad.",
    "cta": "Ontdek Carcassonne op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "De historische vestingstad Carcassonne staat sinds 1997 op de UNESCO-Werelderfgoedlijst.",
    "storyTitle": "Binnen de dubbele muren van de middeleeuwse stad",
    "imageAlt": "De imposante middeleeuwse muren en torens van de vestingstad Carcassonne",
    "story": "Carcassonne ligt op een rotsuitloper boven de Aude, waar vóór Rome al een versterkte nederzetting bestond. De Cité groeide door de eeuwen heen. Romeins muurwerk werd deel van de verdediging; in de dertiende eeuw kwamen twee omwallingen met torens erbij. Achter de Narbonnaise-poort leiden straten naar de gotische basiliek van Sint-Nazarius en Sint-Celsus en het twaalfde-eeuwse kasteel van de graven van Trencavel. De lices tussen de muren maken de middeleeuwse verdediging zichtbaar. Toen de vesting haar militaire functie verloor, raakte zij in verval. In de negentiende eeuw leidde Eugène Viollet-le-Duc de restauratie. In 1997 werd de historische vestingstad UNESCO-Werelderfgoed. Beneden de Cité ligt de Bastide Saint-Louis en het Canal du Midi is ook beschermd erfgoed.",
    "back": "Terug naar Occitanie"
  }
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const style="\n@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');\n:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}\n@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}\n@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n"

export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const cityName='Carcassonne';const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'image':PHOTO.src,'containedInPlace':{'@type':'AdministrativeArea','name':t.region+', '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':t.region,'addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}]};const breadcrumb='<div class="crumb"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> › <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> › '+esc(cityName)+'</div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} ↗</a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="license">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story"><article><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section><section>${discovery}</section></main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${REGION_PATH}">${esc(t.back)}</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
