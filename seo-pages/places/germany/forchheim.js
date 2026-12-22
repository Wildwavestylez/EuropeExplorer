import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/forchheim'
const DESTINATION_ID='de-forchheim'
const CENTER={lat:'49.7199',lon:'11.0585',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Forchheim%20Rathaus%202012.jpg?width=1800","filePage":"https://commons.wikimedia.org/wiki/File:Forchheim_Rathaus_2012.jpg","author":"Benreis","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"}
const REGION_PATH='/places/germany/oberfranken'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_DE",
    "region": "Horní Franky",
    "country": "Německo",
    "title": "Forchheim – staré francké město s hrázděnou radnicí a Kaiserpfalz | Europe Explorer",
    "description": "Objevte Forchheim v Horních Frankách: hrázděnou radnici, středověkou Kaiserpfalz, městské hradby, pivovarskou tradici a slavné Annafest.",
    "kicker": "Horní Franky · staré město, falc a francké tradice",
    "lead": "V údolí Regnitz se zachovalo město, jehož kořeny sahají do karolinské éry. Hrázděná radnice, někdejší biskupská rezidence a stopy opevnění vyprávějí příběh Forchheimu, který dodnes žije franckými slavnostmi a pivovarskou kulturou.",
    "support": "Prozkoumejte historické centrum, Kaiserpfalz, městské hradby i další místa Forchheimu na interaktivní mapě Europe Exploreru.",
    "cta": "Objevit Forchheim na mapě",
    "storyTitle": "Karolinská falc a živé francké město",
    "factLabel": "Věděli jste?",
    "fact": "Forchheim je písemně doložen už roku 805 v kapituláři Karla Velikého.",
    "imageAlt": "Historická hrázděná radnice ve Forchheimu",
    "back": "Zpět na průvodce Horními Frankami",
    "story": "Forchheim patří k nejstarším městům Horních Frank. Jeho počátky sahají ke karolinskému královskému dvorci a falci, zmíněné roku 805 v kapituláři Karla Velikého. V raném středověku tu panovníci pořádali shromáždění a poloha v údolí Regnitz dávala městu strategický význam. Historické centrum spojuje hrázděné domy, barokní fasády a dochované opevnění. Stará radnice proslula řezbami a hrázděnými patry z 15. a 16. století. Také Kaiserpfalz klame jménem: ve 14. století ji vystavěli bamberská knížecí biskupové jako rezidenci, nikoli císařské sídlo. Dnes ukrývá muzea archeologie, městské historie a franckých krojů. Annafest, pivovarská tradice a blízkost Fränkische Schweiz propojují staré město s živou kulturou a výletní krajinou."
  },
  "de": {
    "locale": "de_DE",
    "region": "Oberfranken",
    "country": "Deutschland",
    "title": "Forchheim – fränkische Altstadt mit Fachwerkrathaus und Kaiserpfalz | Europe Explorer",
    "description": "Entdecke Forchheim in Oberfranken mit Fachwerkrathaus, mittelalterlicher Kaiserpfalz, Stadtbefestigung, Brautradition und Annafest.",
    "kicker": "Oberfranken · Altstadt, Pfalz und fränkisches Lebensgefühl",
    "lead": "Im Regnitztal bewahrt eine Stadt ihre Wurzeln aus karolingischer Zeit. Fachwerkrathaus, ehemalige Bischofsresidenz und Spuren der Stadtbefestigung erzählen Forchheims Geschichte – während fränkische Feste und Braukultur das Leben bis heute prägen.",
    "support": "Entdecke die historische Altstadt, die Kaiserpfalz, die Stadtbefestigung und weitere besondere Orte Forchheims auf der interaktiven Europe-Explorer-Karte.",
    "cta": "Forchheim auf der Karte entdecken",
    "storyTitle": "Karolingische Pfalz und lebendige fränkische Stadt",
    "factLabel": "Schon gewusst?",
    "fact": "Forchheim wurde bereits 805 im Kapitular Karls des Großen schriftlich erwähnt.",
    "imageAlt": "Das historische Fachwerkrathaus von Forchheim",
    "back": "Zurück zum Oberfranken-Guide",
    "story": "Forchheim zählt zu den ältesten Städten Oberfrankens. Seine Geschichte reicht bis zu einem karolingischen Königshof und einer Pfalz zurück, die 805 im Kapitular Karls des Großen erwähnt wurden. Das Regnitztal war strategisch wichtig. Fachwerk, Barock und alte Befestigungen prägen die Altstadt. Das Alte Rathaus ist für geschnitzte Balken und Fachwerkgeschosse aus dem 15. und 16. Jahrhundert bekannt. Die sogenannte Kaiserpfalz trägt einen irreführenden Namen: Im 14. Jahrhundert errichteten sie die Bamberger Fürstbischöfe als Residenz, nicht für Kaiser. Heute beherbergt sie Museen zu Archäologie, Stadtgeschichte und fränkischer Tracht. Annafest, Brautradition und die Nähe zur Fränkischen Schweiz verbinden historische Gassen mit lebendiger Kultur und reizvoller Landschaft."
  },
  "en": {
    "locale": "en_US",
    "region": "Upper Franconia",
    "country": "Germany",
    "title": "Forchheim – Franconian old town with a half-timbered town hall and palace | Europe Explorer",
    "description": "Explore Forchheim in Upper Franconia: its half-timbered town hall, medieval prince-bishop’s palace, historic walls, brewing traditions and Annafest.",
    "kicker": "Upper Franconia · old town, palace and Franconian traditions",
    "lead": "In the Regnitz valley, a town preserves its Carolingian roots. Its half-timbered town hall, former prince-bishop’s residence and traces of fortifications tell Forchheim’s story, while Franconian festivals and brewing culture keep the town lively today.",
    "support": "Explore Forchheim’s historic centre, Kaiserpfalz, town walls and other places on the interactive Europe Explorer map.",
    "cta": "Explore Forchheim on the map",
    "storyTitle": "A Carolingian palace and a lively Franconian town",
    "factLabel": "Did you know?",
    "fact": "Forchheim was mentioned in writing as early as 805 in Charlemagne’s capitulary.",
    "imageAlt": "Forchheim’s historic half-timbered town hall",
    "back": "Back to the Upper Franconia guide",
    "story": "Forchheim is one of Upper Franconia’s oldest towns. Its origins reach back to a Carolingian royal court and palace, mentioned in 805 in Charlemagne’s capitulary. Its position in the Regnitz valley was strategically important. The old town combines half-timbered houses, Baroque façades and surviving fortifications. The Old Town Hall is known for carved timber details and upper floors from the 15th and 16th centuries. The so-called Kaiserpfalz has a misleading name: Bamberg’s prince-bishops built it in the 14th century as a residence, not for emperors. Today it houses museums of archaeology, local history and Franconian dress. Annafest, brewing traditions and nearby Franconian Switzerland link Forchheim’s historic streets with regional culture and an inviting landscape."
  },
  "es": {
    "locale": "es_ES",
    "region": "Alta Franconia",
    "country": "Alemania",
    "title": "Forchheim – casco antiguo franconio con ayuntamiento entramado y palacio | Europe Explorer",
    "description": "Descubre Forchheim, en la Alta Franconia: su ayuntamiento entramado, la Kaiserpfalz medieval, las murallas, la tradición cervecera y el Annafest.",
    "kicker": "Alta Franconia · casco antiguo, palacio y tradiciones franconas",
    "lead": "En el valle del Regnitz, una ciudad conserva sus raíces carolingias. El ayuntamiento entramado, la antigua residencia de los príncipes-obispos y las huellas de las murallas narran la historia de Forchheim, mientras sus fiestas y cultura cervecera mantienen viva la ciudad.",
    "support": "Explora el casco histórico, la Kaiserpfalz, las murallas y otros lugares de Forchheim en el mapa interactivo de Europe Explorer.",
    "cta": "Explorar Forchheim en el mapa",
    "storyTitle": "Una palacio carolingio y una ciudad francona viva",
    "factLabel": "¿Sabías que…?",
    "fact": "Forchheim aparece documentada ya en 805 en un capitulario de Carlomagno.",
    "imageAlt": "El histórico ayuntamiento entramado de Forchheim",
    "back": "Volver a la guía de Alta Franconia",
    "story": "Forchheim es una de las ciudades más antiguas de la Alta Franconia. Sus orígenes se remontan a una corte y palacio carolingios, mencionados en 805 en un capitulario de Carlomagno. El valle del Regnitz fue una ruta estratégica. El casco antiguo combina casas entramadas, fachadas barrocas y fortificaciones conservadas. El antiguo ayuntamiento destaca por sus vigas talladas y plantas entramadas de los siglos XV y XVI. La Kaiserpfalz tiene un nombre engañoso: fue construida en el siglo XIV como residencia de los príncipes-obispos de Bamberg, no de emperadores. Hoy alberga museos de arqueología, historia local y trajes francones. El Annafest, la cultura cervecera y la cercana Suiza Francona conectan las calles históricas con tradición viva y un paisaje ideal para excursiones."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Haute-Franconie",
    "country": "Allemagne",
    "title": "Forchheim – vieille ville franconienne et hôtel de ville à colombages | Europe Explorer",
    "description": "Découvrez Forchheim en Haute-Franconie : hôtel de ville à colombages, Kaiserpfalz médiévale, remparts, tradition brassicole et Annafest.",
    "kicker": "Haute-Franconie · vieille ville, palais et traditions franconiennes",
    "lead": "Dans la vallée de la Regnitz, une ville conserve ses racines carolingiennes. Hôtel de ville à colombages, ancienne résidence des princes-évêques et vestiges des remparts racontent Forchheim, tandis que les fêtes franconiennes et la culture brassicole animent encore la cité.",
    "support": "Explorez le centre historique, la Kaiserpfalz, les remparts et d’autres lieux de Forchheim sur la carte interactive Europe Explorer.",
    "cta": "Découvrir Forchheim sur la carte",
    "storyTitle": "Palais carolingien et ville franconienne vivante",
    "factLabel": "Le saviez-vous ?",
    "fact": "Forchheim est mentionnée dès 805 dans un capitulaire de Charlemagne.",
    "imageAlt": "L’ancien hôtel de ville à colombages de Forchheim",
    "back": "Retour au guide de Haute-Franconie",
    "story": "Forchheim compte parmi les plus anciennes villes de Haute-Franconie. Ses origines remontent à une cour royale et à un palais carolingiens, mentionnés en 805 dans un capitulaire de Charlemagne. La vallée de la Regnitz en fit un lieu stratégique. Le centre ancien mêle colombages et façades baroques. L’ancien hôtel de ville est connu pour ses poutres sculptées et ses étages à colombages des XVe et XVIe siècles. La « Kaiserpfalz » porte un nom trompeur : les princes-évêques de Bamberg la firent construire au XIVe siècle comme résidence, non pour des empereurs. Elle abrite aujourd’hui des musées d’archéologie, d’histoire locale et de costumes franconiens. L’Annafest, les traditions brassicoles et la Suisse franconienne voisine relient les ruelles à une culture vivante et à de beaux paysages."
  },
  "it": {
    "locale": "it_IT",
    "region": "Alta Franconia",
    "country": "Germania",
    "title": "Forchheim – centro storico francone con municipio a graticcio e palazzo | Europe Explorer",
    "description": "Scopri Forchheim in Alta Franconia: il municipio a graticcio, la Kaiserpfalz medievale, le mura, la tradizione birraria e l’Annafest.",
    "kicker": "Alta Franconia · centro storico, palazzo e tradizioni franconi",
    "lead": "Nella valle del Regnitz una città conserva le sue radici carolingie. Il municipio a graticcio, l’antica residenza dei principi-vescovi e i resti delle fortificazioni raccontano Forchheim, mentre feste franconi e cultura birraria mantengono viva la città.",
    "support": "Esplora il centro storico, la Kaiserpfalz, le mura e altri luoghi di Forchheim sulla mappa interattiva di Europe Explorer.",
    "cta": "Scopri Forchheim sulla mappa",
    "storyTitle": "Una palatina carolingia e una vivace città francone",
    "factLabel": "Lo sapevi?",
    "fact": "Forchheim è documentata già nell’805 in un capitolare di Carlo Magno.",
    "imageAlt": "Lo storico municipio a graticcio di Forchheim",
    "back": "Torna alla guida dell’Alta Franconia",
    "story": "Forchheim è una delle città più antiche dell’Alta Franconia. Le sue origini risalgono a una corte e a un palazzo reale carolingio, citati nell’805 in un capitolare di Carlo Magno. La valle del Regnitz le diede importanza strategica. Il centro storico unisce case a graticcio, facciate barocche e fortificazioni. Il vecchio municipio è noto per le travi scolpite e i piani a graticcio del XV e XVI secolo. La Kaiserpfalz ha un nome fuorviante: nel XIV secolo fu costruita come residenza dei principi-vescovi di Bamberga, non degli imperatori. Oggi ospita musei di archeologia, storia cittadina e costumi franconi. Annafest, tradizioni birrarie e la vicina Svizzera Francone uniscono le vie storiche a una cultura viva e a paesaggi ideali per escursioni."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Opper-Franken",
    "country": "Duitsland",
    "title": "Forchheim – Frankische oude stad met vakwerkstadhuis en Kaiserpfalz | Europe Explorer",
    "description": "Ontdek Forchheim in Opper-Franken: het vakwerkstadhuis, de middeleeuwse Kaiserpfalz, stadsmuren, biertraditie en het Annafest.",
    "kicker": "Opper-Franken · oude stad, palts en Frankische tradities",
    "lead": "In het Regnitzdal bewaart een stad haar Karolingische wortels. Het vakwerkstadhuis, de voormalige residentie van prins-bisschoppen en resten van de vesting vertellen Forchheims verhaal, terwijl Frankische feesten en biercultuur de stad levendig houden.",
    "support": "Verken de historische binnenstad, Kaiserpfalz, stadsmuren en andere plekken van Forchheim op de interactieve Europe Explorer-kaart.",
    "cta": "Ontdek Forchheim op de kaart",
    "storyTitle": "Karolingische palts en levendige Frankische stad",
    "factLabel": "Wist je dat?",
    "fact": "Forchheim wordt al in 805 genoemd in een capitularium van Karel de Grote.",
    "imageAlt": "Het historische vakwerkstadhuis van Forchheim",
    "back": "Terug naar de gids Opper-Franken",
    "story": "Forchheim behoort tot de oudste steden van Opper-Franken. De oorsprong gaat terug tot een Karolingische koninklijke hof en palts, genoemd in 805 in een capitularium van Karel de Grote. Het Regnitzdal gaf de stad strategisch belang. De binnenstad combineert vakwerk, barok en vestingwerken. Het oude stadhuis valt op door rijk gesneden balken en vakwerkverdiepingen uit de 15e en 16e eeuw. De Kaiserpfalz heeft een misleidende naam: de prins-bisschoppen van Bamberg bouwden het in de 14e eeuw als residentie, niet voor keizers. Tegenwoordig huisvest het musea over archeologie, stadsgeschiedenis en Frankische klederdracht. Annafest, de biertraditie en de nabije Fränkische Schweiz verbinden historische straten met levende cultuur en een aantrekkelijk excursielandschap."
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Forchheim','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'Bavaria, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Forchheim','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Forchheim</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Forchheim</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="3456" height="2304" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
