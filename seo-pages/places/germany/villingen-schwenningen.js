import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/villingen-schwenningen'
const DESTINATION_ID='de-villingen-schwenningen'
const CENTER={lat:'48.0603',lon:'8.4590',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Villingen-Schwenningen%2C_Villingen%2C_M%C3%BCnster_--_2025_--_8248.jpg?width=1800","filePage":"https://commons.wikimedia.org/wiki/File:Villingen-Schwenningen,_Villingen,_M%C3%BCnster_--_2025_--_8248.jpg","author":"Dietmar Rabich","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"}
const REGION_PATH='/places/germany/baden-wuerttemberg'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bádensko-Württembersko",
    "country": "Německo",
    "title": "Villingen-Schwenningen – středověké hradby a město hodin | Europe Explorer",
    "description": "Objevte dvojměstí Villingen-Schwenningen: historické Villingen s hradbami a Münsterem, hodinářské Schwenningen i evropské rozvodí.",
    "kicker": "Bádensko-Württembersko · dvě města, dvě dějiny",
    "lead": "Villingen-Schwenningen spojuje opevněné středověké Villingen s někdejším světovým centrem hodinářství Schwenningen. K tomu přidává Černý les, prameny řek a živou kulturní scénu.",
    "support": "Prozkoumejte historické Villingen, hodinářské Schwenningen a okolní krajinu na mapě Europe Exploreru.",
    "cta": "Objevit Villingen-Schwenningen na mapě",
    "storyTitle": "Dvojměstí na rozvodí Dunaje a Neckaru",
    "factLabel": "Věděli jste?",
    "fact": "Villingen získal tržní, mincovní a celní právo už roku 999; Schwenningen je písemně doloženo roku 817.",
    "imageAlt": "Gotické věže kostela Münster Unserer Lieben Frau v historickém Villingen",
    "back": "Zpět na Německo",
    "story": "Villingen-Schwenningen je dvojměstí se dvěma odlišnými příběhy. Villingen získal roku 999 od císaře Oty III. tržní, mincovní a celní právo a vyrostl v opevněné město Zähringů. Historické jádro obepíná téměř zachovaná středověká hradba s branami a věžemi; na Münsterplatz dominuje kostel Unserer Lieben Frau, dokončený goticky roku 1284. Schwenningen, poprvé zmíněné roku 817, se v 19. století proměnilo v hodinářské centrum a bývalo označováno za největší hodinářské město světa. Uhrenindustriemuseum připomíná tovární minulost, Franziskanermuseum vypráví o Villingen a Černém lese. Obě části spojila správní reforma v roce 1972. Město leží na evropském rozvodí: Brigach míří k Dunaji, u Schwenningenu pramení Neckar. Středověké uličky a mokřady Schwenninger Moos doplňují průmyslové dědictví."
  },
  "de": {
    "locale": "de_DE",
    "region": "Baden-Württemberg",
    "country": "Deutschland",
    "title": "Villingen-Schwenningen – mittelalterliche Mauern und Uhrenstadt | Europe Explorer",
    "description": "Entdecke die Doppelstadt Villingen-Schwenningen: Villingens Altstadt mit Münster und Stadtmauer, Schwenningens Uhrentradition und die Wasserscheide.",
    "kicker": "Baden-Württemberg · zwei Städte, zwei Geschichten",
    "lead": "Villingen-Schwenningen vereint das befestigte mittelalterliche Villingen mit Schwenningen, einst einem weltweiten Zentrum der Uhrenindustrie. Dazu kommen Schwarzwald, Flussquellen und Kultur.",
    "support": "Erkunde Villingens Altstadt, Schwenningens Uhrengeschichte und die Umgebung auf der Europe-Explorer-Karte.",
    "cta": "Villingen-Schwenningen auf der Karte entdecken",
    "storyTitle": "Die Doppelstadt auf der Wasserscheide",
    "factLabel": "Schon gewusst?",
    "fact": "Villingen erhielt Markt-, Münz- und Zollrecht bereits 999; Schwenningen ist seit 817 urkundlich belegt.",
    "imageAlt": "Gotische Türme des Münsters Unserer Lieben Frau in der historischen Altstadt von Villingen",
    "back": "Zurück nach Deutschland",
    "story": "Villingen-Schwenningen ist eine Doppelstadt mit zwei Geschichten. Villingen erhielt 999 von Kaiser Otto III. Markt-, Münz- und Zollrecht und wurde zur befestigten Zähringerstadt. Die fast erhaltene mittelalterliche Stadtmauer mit Toren und Wehrtürmen umschließt den Kern; am Münsterplatz prägt das Münster Unserer Lieben Frau das Stadtbild, 1284 gotisch vollendet. Schwenningen, erstmals 817 erwähnt, wurde im 19. Jahrhundert zum Uhrenzentrum und galt einst als größte Uhrenstadt der Welt. Das Uhrenindustriemuseum bewahrt die Fabrikgeschichte, das Franziskanermuseum erzählt von Villingen und dem Schwarzwald. Beide Städte wurden 1972 vereint. Die Brigach fließt Richtung Donau, nahe Schwenningen entspringt der Neckar. Gassen und Moor ergänzen das Industrieerbe."
  },
  "en": {
    "locale": "en_GB",
    "region": "Baden-Württemberg",
    "country": "Germany",
    "title": "Villingen-Schwenningen – medieval walls and a clockmaking town | Europe Explorer",
    "description": "Explore Villingen-Schwenningen: Villingen’s old town, minster and walls, Schwenningen’s clockmaking heritage and Europe’s watershed.",
    "kicker": "Baden-Württemberg · two towns, two histories",
    "lead": "Villingen-Schwenningen brings together fortified medieval Villingen and Schwenningen, once a world-renowned centre of clockmaking. Black Forest landscapes, river sources and culture add another layer.",
    "support": "Explore Villingen’s historic streets, Schwenningen’s clockmaking legacy and the surrounding landscape on the Europe Explorer map.",
    "cta": "Discover Villingen-Schwenningen on the map",
    "storyTitle": "A twin city on Europe’s watershed",
    "factLabel": "Did you know?",
    "fact": "Villingen received market, minting and toll rights in 999; Schwenningen is documented as early as 817.",
    "imageAlt": "Gothic towers of the Münster Unserer Lieben Frau in historic Villingen",
    "back": "Back to Germany",
    "story": "Villingen-Schwenningen is a twin city with two distinct histories. In 999, Emperor Otto III granted Villingen market, minting and toll rights, helping it become a fortified Zähringer town. Its historic centre is enclosed by an almost intact medieval wall with gates and towers; the Münster Unserer Lieben Frau dominates Münsterplatz, completed in Gothic form in 1284. Schwenningen, first recorded in 817, became a clockmaking centre in the nineteenth century and was once called the world’s largest clock town. The Clock Industry Museum preserves its industrial past, while Villingen’s Franciscan Museum explores local and Black Forest history. The towns merged in 1972. The area lies on Europe’s watershed: the Brigach flows towards the Danube and the Neckar rises near Schwenningen."
  },
  "es": {
    "locale": "es_ES",
    "region": "Baden-Wurtemberg",
    "country": "Alemania",
    "title": "Villingen-Schwenningen – murallas medievales y ciudad relojera | Europe Explorer",
    "description": "Descubre Villingen-Schwenningen: el casco antiguo de Villingen, su iglesia y murallas, la tradición relojera de Schwenningen y la divisoria de aguas.",
    "kicker": "Baden-Wurtemberg · dos ciudades, dos historias",
    "lead": "Villingen-Schwenningen reúne la Villingen medieval fortificada y Schwenningen, antiguo centro mundial de relojería. El paisaje de la Selva Negra, los nacimientos de ríos y la cultura completan la visita.",
    "support": "Explora las calles históricas de Villingen, la herencia relojera de Schwenningen y el paisaje en el mapa de Europe Explorer.",
    "cta": "Descubrir Villingen-Schwenningen en el mapa",
    "storyTitle": "Una ciudad doble en la divisoria europea",
    "factLabel": "¿Sabías que…?",
    "fact": "Villingen recibió derechos de mercado, moneda y peaje en 999; Schwenningen aparece documentada desde 817.",
    "imageAlt": "Torres góticas de la iglesia Münster Unserer Lieben Frau en Villingen",
    "back": "Volver a Alemania",
    "story": "Villingen-Schwenningen es una ciudad doble con dos historias. En 999, el emperador Otón III concedió a Villingen derechos de mercado, moneda y peaje, convirtiéndola en ciudad fortificada de los Zähringer. El centro histórico conserva una muralla medieval casi intacta, con puertas y torres; en Münsterplatz destaca la iglesia Unserer Lieben Frau, terminada en estilo gótico en 1284. Schwenningen, mencionada en 817, se convirtió en centro relojero en el siglo XIX y llegó a llamarse la mayor ciudad relojera del mundo. El Museo de la Industria Relojera conserva su pasado fabril; el Museo Franciscano recorre la historia de Villingen y la Selva Negra. Ambas ciudades se unieron en 1972. El territorio está en la divisoria europea: la Brigach fluye hacia el Danubio y cerca nace el Neckar."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bade-Wurtemberg",
    "country": "Allemagne",
    "title": "Villingen-Schwenningen – remparts médiévaux et ville horlogère | Europe Explorer",
    "description": "Découvrez Villingen-Schwenningen : vieille ville, église et remparts de Villingen, tradition horlogère de Schwenningen et ligne de partage des eaux.",
    "kicker": "Bade-Wurtemberg · deux villes, deux histoires",
    "lead": "Villingen-Schwenningen associe Villingen, cité médiévale fortifiée, à Schwenningen, ancien centre mondial de l’horlogerie. Forêt-Noire, sources des rivières et culture enrichissent la découverte.",
    "support": "Explorez les rues historiques de Villingen, le patrimoine horloger de Schwenningen et les paysages sur la carte Europe Explorer.",
    "cta": "Découvrir Villingen-Schwenningen sur la carte",
    "storyTitle": "Une ville double sur la ligne de partage des eaux",
    "factLabel": "Le saviez-vous ?",
    "fact": "Villingen obtint des droits de marché, de monnaie et de péage en 999 ; Schwenningen est attestée dès 817.",
    "imageAlt": "Tours gothiques du Münster Unserer Lieben Frau dans le centre historique de Villingen",
    "back": "Retour en Allemagne",
    "story": "Villingen-Schwenningen est une ville double aux histoires distinctes. En 999, l’empereur Otton III accorda à Villingen des droits de marché, de monnaie et de péage, favorisant son développement en ville fortifiée des Zähringer. Le centre ancien est entouré d’un rempart médiéval presque intact, avec portes et tours ; le Münster Unserer Lieben Frau domine la place, achevé dans le style gothique en 1284. Schwenningen, mentionnée dès 817, devint au XIXe siècle un centre horloger et fut autrefois présentée comme la plus grande ville horlogère du monde. Le musée de l’industrie horlogère raconte ce passé, tandis que le musée franciscain retrace Villingen et la Forêt-Noire. Les deux villes furent réunies en 1972."
  },
  "it": {
    "locale": "it_IT",
    "region": "Baden-Württemberg",
    "country": "Germania",
    "title": "Villingen-Schwenningen – mura medievali e città degli orologi | Europe Explorer",
    "description": "Scopri Villingen-Schwenningen: il centro storico, il Münster e le mura di Villingen, la tradizione orologiera di Schwenningen e lo spartiacque europeo.",
    "kicker": "Baden-Württemberg · due città, due storie",
    "lead": "Villingen-Schwenningen unisce la Villingen medievale fortificata a Schwenningen, un tempo centro mondiale dell’orologeria. Foresta Nera, sorgenti fluviali e cultura rendono la visita ricca.",
    "support": "Esplora le vie storiche di Villingen, il patrimonio orologiero di Schwenningen e il paesaggio sulla mappa Europe Explorer.",
    "cta": "Scopri Villingen-Schwenningen sulla mappa",
    "storyTitle": "La città doppia sullo spartiacque europeo",
    "factLabel": "Lo sapevi?",
    "fact": "Villingen ottenne diritti di mercato, conio e dazio nel 999; Schwenningen è documentata già nell’817.",
    "imageAlt": "Torri gotiche del Münster Unserer Lieben Frau nel centro storico di Villingen",
    "back": "Torna in Germania",
    "story": "Villingen-Schwenningen è una città doppia con due storie distinte. Nel 999 l’imperatore Ottone III concesse a Villingen diritti di mercato, conio e dazio, favorendone lo sviluppo come città fortificata degli Zähringer. Il centro storico è circondato da una cinta medievale quasi intatta, con porte e torri; il Münster Unserer Lieben Frau domina la piazza, completato in forme gotiche nel 1284. Schwenningen, citata nel 817, divenne nell’Ottocento un centro orologiero e fu definita la più grande città degli orologi al mondo. Il Museo dell’Industria Orologiera conserva il passato produttivo; il Museo Francescano racconta Villingen e la Foresta Nera. Le città furono unite nel 1972. Il territorio è sullo spartiacque europeo: la Brigach scorre verso il Danubio e il Neckar nasce vicino a Schwenningen. Il territorio è sullo spartiacque europeo: la Brigach scorre verso il Danubio e il Neckar nasce vicino a Schwenningen."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Baden-Württemberg",
    "country": "Duitsland",
    "title": "Villingen-Schwenningen – middeleeuwse muren en klokkenstad | Europe Explorer",
    "description": "Ontdek Villingen-Schwenningen: de oude stad, kerk en muren van Villingen, de klokkentraditie van Schwenningen en de Europese waterscheiding.",
    "kicker": "Baden-Württemberg · twee steden, twee verhalen",
    "lead": "Villingen-Schwenningen verenigt het versterkte middeleeuwse Villingen met Schwenningen, ooit een wereldcentrum van klokkenmakerij. Het Zwarte Woud, rivierbronnen en cultuur maken de stad veelzijdig.",
    "support": "Verken de historische straten van Villingen, de klokkengeschiedenis van Schwenningen en het landschap op de Europe Explorer-kaart.",
    "cta": "Ontdek Villingen-Schwenningen op de kaart",
    "storyTitle": "Een dubbelstad op de Europese waterscheiding",
    "factLabel": "Wist je dat?",
    "fact": "Villingen kreeg markt-, munt- en tolrechten in 999; Schwenningen wordt al in 817 vermeld.",
    "imageAlt": "Gotische torens van de Münster Unserer Lieben Frau in het historische Villingen",
    "back": "Terug naar Duitsland",
    "story": "Villingen-Schwenningen is een dubbelstad met twee eigen geschiedenissen. In 999 verleende keizer Otto III Villingen markt-, munt- en tolrechten, waarna het een versterkte stad van de Zähringers werd. De historische kern wordt omsloten door een vrijwel intacte middeleeuwse muur met poorten en verdedigingstorens; de Münster Unserer Lieben Frau domineert het Münsterplatz en kreeg in 1284 zijn gotische voltooiing. Schwenningen, voor het eerst genoemd in 817, werd in de negentiende eeuw een centrum van klokkenindustrie en gold ooit als de grootste klokkenstad ter wereld. Het Klokkenindustriemuseum bewaart die geschiedenis; het Franciscanermuseum vertelt over Villingen en het Zwarte Woud. De steden werden in 1972 samengevoegd."
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Villingen-Schwenningen','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'Baden-Württemberg, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Villingen-Schwenningen','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Villingen-Schwenningen</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Villingen-Schwenningen</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="3156" height="4765" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
