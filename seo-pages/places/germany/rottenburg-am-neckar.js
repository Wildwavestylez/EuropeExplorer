import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/rottenburg-am-neckar'
const DESTINATION_ID='de-rottenburg-am-neckar'
const CENTER={lat:'48.47725',lon:'8.9339',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Rottenburg_am_Neckar_2022_-Domkirche_St._Martin_-_by-RaBoe_021.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Rottenburg_am_Neckar_2022_-Domkirche_St._Martin_-_by-RaBoe_021.jpg","author":"Ra Boe / Raboe001","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"}
const REGION_PATH='/places/germany/baden-wuerttemberg'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bádensko-Württembersko",
    "country": "Německo",
    "title": "Rottenburg am Neckar – římské Sumelocenna a biskupské město | Europe Explorer",
    "description": "Objevte Rottenburg am Neckar: římskou Sumelocennu, katedrálu sv. Martina, historické náměstí a nábřeží Neckaru.",
    "kicker": "Bádensko-Württembersko · římské dědictví a biskupské město",
    "lead": "Rottenburg am Neckar spojuje stopy římského města Sumelocenna, středověké uličky a výraznou katedrálu sv. Martina. Jeho příběh pokračuje od antických cest až k poklidnému nábřeží Neckaru.",
    "support": "Na mapě Europe Exploreru prozkoumejte historické centrum, římské památky i zajímavá místa v okolí.",
    "cta": "Objevit Rottenburg na mapě",
    "storyTitle": "Od římské Sumelocenny k biskupskému městu",
    "story": "Rottenburg má mnohem starší kořeny, než napovídá jeho středověké centrum. Kolem roku 85 n. l. tu Římané založili Sumelocennu, správní a obchodní sídlo na důležité cestě podél Neckaru. Archeologické nálezy připomínají její rozsah i technickou vyspělost: do města vedl přibližně sedm kilometrů dlouhý vodovod a dochovala se také mimořádná veřejná latrína dlouhá 32 metrů, dnes vystavená v římském muzeu. Po zániku antického sídla se později rozvíjelo středověké město, jehož historické jádro dodnes tvoří náměstí, radnice a katedrála sv. Martina. Rottenburg se stal sídlem katolické diecéze a získal osobitý charakter biskupského města. Neckar přitom není jen součástí panoramatu: jeho otevřené nábřeží zve k procházkám a okolní výšiny nabízejí pohled na kraj mezi Schwarzwaldem a Švábskou Albou.",
    "factLabel": "Věděli jste?",
    "fact": "Římská Sumelocenna měla vodovod dlouhý přibližně sedm kilometrů a zachovanou 32metrovou veřejnou latrínu.",
    "imageAlt": "Katedrála sv. Martina v Rottenburgu am Neckar",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "region": "Baden-Württemberg",
    "country": "Deutschland",
    "title": "Rottenburg am Neckar – römisches Sumelocenna und Bischofsstadt | Europe Explorer",
    "description": "Entdecke Rottenburg am Neckar mit dem römischen Sumelocenna, dem St.-Martins-Dom, der Altstadt und dem Neckarufer.",
    "kicker": "Baden-Württemberg · römisches Erbe und Bischofsstadt",
    "lead": "Rottenburg am Neckar verbindet Spuren des römischen Sumelocenna, mittelalterliche Gassen und den markanten St.-Martins-Dom. Die Geschichte reicht von antiken Handelswegen bis zum ruhigen Neckarufer.",
    "support": "Entdecke auf der Europe-Explorer-Karte die Altstadt, römische Zeugnisse und weitere Orte der Umgebung.",
    "cta": "Rottenburg auf der Karte entdecken",
    "storyTitle": "Vom römischen Sumelocenna zur Bischofsstadt",
    "story": "Rottenburg besitzt ältere Wurzeln, als seine mittelalterliche Altstadt vermuten lässt. Um 85 n. Chr. gründeten die Römer Sumelocenna, einen Verwaltungs- und Handelsort am Neckar. Eine etwa sieben Kilometer lange Wasserleitung versorgte die Siedlung; eine 32 Meter lange öffentliche Latrine ist heute im Römischen Stadtmuseum zu sehen. Nach dem Ende der antiken Stadt entwickelte sich Rottenburg rund um Marktplatz, Rathaus und St.-Martins-Dom. Später wurde es Sitz der katholischen Diözese und erhielt den Charakter einer Bischofsstadt. Der Neckar prägt Rottenburg bis heute: Sein Ufer lädt zum Spaziergang ein, während die umliegenden Höhen Ausblicke zwischen Schwarzwald und Schwäbischer Alb bieten. Römerzeit, kirchliche Geschichte und Natur verbinden sich in dieser Stadt.",
    "factLabel": "Schon gewusst?",
    "fact": "Das römische Sumelocenna besaß eine etwa sieben Kilometer lange Wasserleitung und eine erhaltene 32 Meter lange öffentliche Latrine.",
    "imageAlt": "St.-Martins-Dom in Rottenburg am Neckar",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_US",
    "region": "Baden-Württemberg",
    "country": "Germany",
    "title": "Rottenburg am Neckar – Roman Sumelocenna and bishop’s town | Europe Explorer",
    "description": "Discover Rottenburg am Neckar, with Roman Sumelocenna, St Martin’s Cathedral, its historic centre and the Neckar riverfront.",
    "kicker": "Baden-Württemberg · Roman heritage and a historic bishop’s town",
    "lead": "Rottenburg am Neckar brings together traces of Roman Sumelocenna, medieval streets and the distinctive St Martin’s Cathedral. Its story stretches from ancient trade routes to the peaceful riverbanks of the Neckar.",
    "support": "Explore the historic centre, Roman heritage and other places nearby on the Europe Explorer map.",
    "cta": "Explore Rottenburg on the map",
    "storyTitle": "From Roman Sumelocenna to a bishop’s town",
    "story": "Rottenburg’s story begins long before its medieval streets took shape. Around AD 85, the Romans founded Sumelocenna, an administrative and trading centre beside the Neckar. A roughly seven-kilometre aqueduct brought water to the settlement, and a remarkable 32-metre public latrine is displayed in the Roman town museum. After the ancient town faded, medieval Rottenburg grew around its market square, town hall and St Martin’s cathedral. It later became the seat of the Catholic Diocese of Rottenburg-Stuttgart, giving it the character of a bishop’s town. The Neckar still shapes the city: its riverfront invites walks, while nearby hills offer views between the Black Forest and the Swabian Jura. Roman traces, church history and nature meet in this compact town.",
    "factLabel": "Did you know?",
    "fact": "Roman Sumelocenna had an aqueduct around seven kilometres long and a surviving 32-metre public latrine.",
    "imageAlt": "St Martin’s Cathedral in Rottenburg am Neckar",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "region": "Baden-Württemberg",
    "country": "Alemania",
    "title": "Rottenburg am Neckar – la romana Sumelocenna y ciudad episcopal | Europe Explorer",
    "description": "Descubre Rottenburg am Neckar, con la romana Sumelocenna, la catedral de San Martín, su casco histórico y la ribera del Neckar.",
    "kicker": "Baden-Württemberg · legado romano y ciudad episcopal",
    "lead": "Rottenburg am Neckar reúne vestigios de la romana Sumelocenna, calles medievales y la característica catedral de San Martín. Su historia va desde las rutas antiguas hasta la tranquila ribera del Neckar.",
    "support": "Explora el casco histórico, los restos romanos y otros lugares cercanos en el mapa de Europe Explorer.",
    "cta": "Descubrir Rottenburg en el mapa",
    "storyTitle": "De la romana Sumelocenna a la ciudad episcopal",
    "story": "La historia de Rottenburg comienza mucho antes de sus calles medievales. Hacia el año 85 d. C., los romanos fundaron Sumelocenna, un centro administrativo y comercial junto al Neckar. Un acueducto de unos siete kilómetros abastecía el asentamiento y una notable letrina pública de 32 metros se conserva en el museo romano. Tras el declive de la ciudad antigua, Rottenburg creció alrededor de la plaza del mercado, el ayuntamiento y la catedral de San Martín. Más tarde se convirtió en sede de la diócesis católica y adquirió el carácter de ciudad episcopal. El Neckar sigue definiendo su paisaje: la ribera invita a pasear y las colinas ofrecen vistas entre la Selva Negra y el Jura de Suabia. Historia romana, tradición religiosa y naturaleza conviven aquí.",
    "factLabel": "¿Sabías que…?",
    "fact": "La romana Sumelocenna tenía un acueducto de unos siete kilómetros y una letrina pública conservada de 32 metros.",
    "imageAlt": "Catedral de San Martín en Rottenburg am Neckar",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bade-Wurtemberg",
    "country": "Allemagne",
    "title": "Rottenburg am Neckar – Sumelocenna romaine et cité épiscopale | Europe Explorer",
    "description": "Découvrez Rottenburg am Neckar, Sumelocenna romaine, la cathédrale Saint-Martin, le centre historique et les rives du Neckar.",
    "kicker": "Bade-Wurtemberg · héritage romain et cité épiscopale",
    "lead": "Rottenburg am Neckar réunit les traces de Sumelocenna romaine, des ruelles médiévales et la remarquable cathédrale Saint-Martin. Son histoire va des routes antiques aux berges paisibles du Neckar.",
    "support": "Explorez le centre historique, les vestiges romains et les lieux voisins sur la carte Europe Explorer.",
    "cta": "Découvrir Rottenburg sur la carte",
    "storyTitle": "De Sumelocenna romaine à la cité épiscopale",
    "story": "L’histoire de Rottenburg remonte bien avant ses rues médiévales. Vers 85 apr. J.-C., les Romains fondèrent Sumelocenna, un centre administratif et commercial sur les rives du Neckar. Un aqueduc d’environ sept kilomètres alimentait la ville et une latrine publique remarquable de 32 mètres est aujourd’hui présentée au musée romain. Après le déclin de l’établissement antique, Rottenburg se développa autour de la place du marché, de l’hôtel de ville et de la cathédrale Saint-Martin. La ville devint ensuite le siège du diocèse catholique, acquérant le caractère d’une cité épiscopale. Le Neckar façonne toujours son paysage : ses berges invitent à la promenade et les collines dévoilent les reliefs entre Forêt-Noire et Jura souabe. Vestiges romains, histoire religieuse et nature s’y rencontrent.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Sumelocenna possédait un aqueduc d’environ sept kilomètres et une latrine publique conservée de 32 mètres.",
    "imageAlt": "Cathédrale Saint-Martin à Rottenburg am Neckar",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "region": "Baden-Württemberg",
    "country": "Germania",
    "title": "Rottenburg am Neckar – Sumelocenna romana e città vescovile | Europe Explorer",
    "description": "Scopri Rottenburg am Neckar, con la romana Sumelocenna, la cattedrale di San Martino, il centro storico e le rive del Neckar.",
    "kicker": "Baden-Württemberg · eredità romana e città vescovile",
    "lead": "Rottenburg am Neckar riunisce le tracce della romana Sumelocenna, vicoli medievali e la caratteristica cattedrale di San Martino. La sua storia attraversa antiche vie commerciali e le tranquille rive del Neckar.",
    "support": "Esplora il centro storico, le testimonianze romane e altri luoghi vicini sulla mappa Europe Explorer.",
    "cta": "Scopri Rottenburg sulla mappa",
    "storyTitle": "Dalla Sumelocenna romana alla città vescovile",
    "story": "La storia di Rottenburg comincia molto prima delle sue strade medievali. Intorno all’85 d.C. i Romani fondarono Sumelocenna, centro amministrativo e commerciale sulle rive del Neckar. Un acquedotto di circa sette chilometri riforniva l’insediamento e una notevole latrina pubblica di 32 metri è oggi esposta nel museo romano. Dopo la fine della città antica, Rottenburg si sviluppò attorno alla piazza del mercato, al municipio e alla cattedrale di San Martino. In seguito divenne sede della diocesi cattolica, assumendo il carattere di città vescovile. Il Neckar ne definisce ancora il paesaggio: le rive invitano a passeggiare e le colline offrono scorci tra Foresta Nera e Giura Svevo. Tracce romane, storia religiosa e natura convivono qui.",
    "factLabel": "Lo sapevi?",
    "fact": "La romana Sumelocenna aveva un acquedotto lungo circa sette chilometri e una latrina pubblica conservata di 32 metri.",
    "imageAlt": "Cattedrale di San Martino a Rottenburg am Neckar",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Baden-Württemberg",
    "country": "Duitsland",
    "title": "Rottenburg am Neckar – Romeins Sumelocenna en bisschopsstad | Europe Explorer",
    "description": "Ontdek Rottenburg am Neckar met het Romeinse Sumelocenna, de Sint-Martinusdom, de historische binnenstad en de Neckaroever.",
    "kicker": "Baden-Württemberg · Romeins erfgoed en bisschopsstad",
    "lead": "Rottenburg am Neckar brengt sporen van het Romeinse Sumelocenna, middeleeuwse straatjes en de markante Sint-Martinusdom samen. De geschiedenis loopt van oude handelsroutes tot de rustige oevers van de Neckar.",
    "support": "Verken de historische binnenstad, Romeinse overblijfselen en andere plekken in de buurt op de Europe Explorer-kaart.",
    "cta": "Rottenburg op de kaart ontdekken",
    "storyTitle": "Van Romeins Sumelocenna tot bisschopsstad",
    "story": "Rottenburg heeft oudere wortels dan zijn middeleeuwse straatbeeld doet vermoeden. Rond 85 na Christus stichtten de Romeinen Sumelocenna, een bestuurlijk en handelscentrum aan de Neckar. Een aquaduct van ongeveer zeven kilometer voerde water naar de nederzetting en een bijzonder openbaar toiletcomplex van 32 meter is nu te zien in het Romeinse stadsmuseum. Nadat de antieke stad verdween, groeide Rottenburg rond het marktplein, het stadhuis en de Sint-Martinusdom. Later werd de stad zetel van het katholieke bisdom en kreeg ze het karakter van een bisschopsstad. De Neckar bepaalt nog altijd het stadsbeeld: de oever nodigt uit tot wandelen en de heuvels bieden uitzicht tussen het Zwarte Woud en de Schwäbische Alb. Romeinse sporen, kerkgeschiedenis en natuur komen samen.",
    "factLabel": "Wist je dat?",
    "fact": "Het Romeinse Sumelocenna had een aquaduct van ongeveer zeven kilometer en een bewaard openbaar toiletcomplex van 32 meter.",
    "imageAlt": "Sint-Martinusdom in Rottenburg am Neckar",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params?.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Rottenburg am Neckar','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'Baden-Württemberg, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Rottenburg am Neckar','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Rottenburg am Neckar</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:36px}.hero h1{letter-spacing:-1.7px}.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.story{padding-top:42px}}@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}
</style></head><body><main class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✦</span><span>EUROPE EXPLORER<span class="brand-light">/ PLACES</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><p class="kicker">${esc(t.kicker)}</p><h1>Rottenburg am Neckar</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${esc(t.imageAlt)}" width="1600" height="1200" fetchpriority="high"><figcaption class="photo-credit">Foto: <a href="${PHOTO.filePage}" rel="noopener noreferrer">Wikimedia Commons</a> · ${esc(PHOTO.author)} · <a href="${PHOTO.licenseUrl}" rel="noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story"><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></section>${discovery}<footer class="foot"><span>EUROPE EXPLORER · DESTINATION GUIDE</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)}</a></footer></main></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=3600'}})}
