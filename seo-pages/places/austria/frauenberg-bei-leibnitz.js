import { localLandmarkDiscoveryHtml } from '../../_lib/local-cluster-discovery.js'
const SITE='https://europe-explorer.org'
const SLUG='/places/austria/frauenberg-bei-leibnitz'
const DESTINATION_ID='at-frauenberg-bei-leibnitz'
const CENTER={lat:'46.774115',lon:'15.523193',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY_PATH='/places/austria'
const REGION_PATH='/places/austria/steiermark'
const PARENT_PATH='/places/austria/leibnitz'
const PHOTO={src:'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Frauenberg_bei_Leibnitz_01.JPG/960px-Frauenberg_bei_Leibnitz_01.JPG',filePage:'https://commons.wikimedia.org/wiki/File:Frauenberg_bei_Leibnitz_01.JPG',author:'Wolfgang Glock',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/',width:960,height:640}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
const LANGS={
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Štýrsko",
    "title": "Frauenberg bei Leibnitz – keltské a římské archeologické dědictví | Europe Explorer",
    "description": "Objevte Frauenberg: keltské kultovní centrum, římský chrámový okrsek Isis-Noreia a muzeum s 6 500 lety archeologických příběhů.",
    "kicker": "Svatý vrch, kde se po tisíciletí střídaly kultury a božstva",
    "lead": "Na Frauenbergu západně od Leibnitzu se dochovala stopa keltského centra, římského chrámového okrsku i pozdější křesťanské poutní tradice. Tempelmuseum stojí přímo nad základy antického chrámu.",
    "support": "Prozkoumejte archeologické naleziště Frauenberg na mapě Europe Exploreru.",
    "cta": "Prozkoumat Frauenberg na mapě",
    "storyTitle": "Od keltské svatyně k římskému chrámovému okrsku",
    "factLabel": "Věděli jste?",
    "fact": "V roce 2019 zde byly objeveny dvě keltské zlaté mince Bojů – nejstarší mince ze štýrského archeologického kontextu.",
    "story": "Frauenberg se zvedá na západním okraji Leibnitzského pole. Archeologické nálezy zde dokládají osídlení a kultovní význam trvající přibližně 6 500 let. V době Keltů byl Frauenberg opevněným centrem a svatyní; mince, bohaté nálezy i kultovní stavby ukazují jeho postavení v jihovýchodním alpském prostoru. Za Římanů vznikl na vyšší plošině chrámový okrsek spojovaný zejména s Isis-Noreia a dalšími božstvy. Muzeum stojí na základech římského chrámu a vystavuje mramorové fragmenty Merkura, sošky mateřských bohyň i keltské mince. Později navázala na posvátnou tradici mariánská poutní svatyně. Frauenberg tak není jednou antickou ruinou, ale místem, kde se proměňovaly náboženské představy i samotná krajina.",
    "back": "Zpět na průvodce Leibnitzem",
    "imageAlt": "Frauenberg bei Leibnitz: pilgrimage church above Celtic and Roman sanctuary"
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Steiermark",
    "title": "Frauenberg bei Leibnitz – keltisches und römisches Erbe | Europe Explorer",
    "description": "Entdecken Sie Frauenberg: keltisches Kultzentrum, römischer Tempelbezirk von Isis-Noreia und Museum mit 6.500 Jahren Geschichte.",
    "kicker": "Ein heiliger Berg, an dem Kulturen und Gottheiten über Jahrtausende wechselten",
    "lead": "Auf dem Frauenberg westlich von Leibnitz begegnen sich ein keltisches Zentrum, ein römischer Tempelbezirk und die spätere christliche Wallfahrt. Das Tempelmuseum steht über den Fundamenten eines antiken Tempels.",
    "support": "Entdecken Sie Frauenberg auf der Europe-Explorer-Karte.",
    "cta": "Frauenberg auf der Karte entdecken",
    "storyTitle": "Vom keltischen Heiligtum zum römischen Tempelbezirk",
    "factLabel": "Schon gewusst?",
    "fact": "2019 wurden hier zwei keltische Goldmünzen der Boier entdeckt, die ältesten Münzfunde aus einem archäologischen Kontext in der Steiermark.",
    "story": "Der Frauenberg erhebt sich am westlichen Rand des Leibnitzer Feldes. Archäologische Funde belegen Besiedlung und kultische Bedeutung über rund 6.500 Jahre. In keltischer Zeit war der Berg ein befestigtes Zentrum und Heiligtum; Münzen, reiche Funde und Kultbauten weisen auf seine überregionale Stellung hin. Unter Rom entstand auf einer höheren Kuppe ein Tempelbezirk, der vor allem mit Isis-Noreia und weiteren Gottheiten verbunden wird. Das Tempelmuseum steht auf römischen Tempelfundamenten und zeigt Marmorfragmente des Merkur, Statuetten von Muttergottheiten und keltische Münzen. Später setzte die Marienwallfahrt die sakrale Tradition fort. Frauenberg ist mehr als eine antike Ruine: Hier wandelten sich religiöse Vorstellungen und Landschaft über viele Epochen.",
    "back": "Zurück zum Leibnitz-Reiseführer",
    "imageAlt": "Frauenberg bei Leibnitz: pilgrimage church above Celtic and Roman sanctuary"
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Styria",
    "title": "Frauenberg near Leibnitz – Celtic and Roman archaeological heritage | Europe Explorer",
    "description": "Explore Frauenberg: a Celtic cult centre, Roman temples linked to Isis-Noreia and a museum preserving 6,500 years of history.",
    "kicker": "A sacred hill where cultures and deities met across millennia",
    "lead": "On Frauenberg, west of Leibnitz, a Celtic centre, a Roman temple precinct and later Christian pilgrimage traditions overlap. The Temple Museum stands above an ancient temple’s foundations.",
    "support": "Explore the Frauenberg archaeological site on the Europe Explorer map.",
    "cta": "Explore Frauenberg on the map",
    "storyTitle": "From Celtic sanctuary to Roman temple precinct",
    "factLabel": "Did you know?",
    "fact": "Two Celtic gold coins of the Boii found here in 2019 are the oldest coins from an archaeological context in Styria.",
    "story": "Frauenberg rises on the western edge of the Leibnitz plain. Archaeological finds trace settlement and ritual activity here across roughly 6,500 years. In Celtic times the hill became a fortified centre and sanctuary; coins, rich finds and cult buildings point to its regional importance. Under Roman rule, a temple precinct developed on a higher plateau, associated especially with Isis-Noreia and other deities. The Temple Museum stands on Roman temple foundations and presents marble fragments of Mercury, figurines of mother goddesses and Celtic coins. Later, the Marian pilgrimage church continued the sacred tradition. Frauenberg is more than an ancient ruin: it is a place where beliefs and landscape evolved through many eras.",
    "back": "Back to the Leibnitz guide",
    "imageAlt": "Frauenberg bei Leibnitz: pilgrimage church above Celtic and Roman sanctuary"
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Estiria",
    "title": "Frauenberg cerca de Leibnitz – patrimonio celta y romano | Europe Explorer",
    "description": "Descubre Frauenberg: centro de culto celta, templos romanos de Isis-Noreia y museo con 6.500 años de historia.",
    "kicker": "Una colina sagrada donde culturas y divinidades se encontraron durante milenios",
    "lead": "En Frauenberg, al oeste de Leibnitz, se superponen un centro celta, templos romanos y la tradición cristiana de peregrinación. El museo se alza sobre los cimientos de un templo antiguo.",
    "support": "Explora el yacimiento de Frauenberg en el mapa de Europe Explorer.",
    "cta": "Explorar Frauenberg en el mapa",
    "storyTitle": "Del santuario celta al recinto romano",
    "factLabel": "¿Sabías que…?",
    "fact": "En 2019 se hallaron aquí dos monedas de oro de los boyos, las más antiguas de un contexto arqueológico de Estiria.",
    "story": "Frauenberg se eleva en el borde occidental de la llanura de Leibnitz. Los hallazgos arqueológicos documentan asentamientos y actividad ritual durante unos 6.500 años. En época celta, la colina fue un centro fortificado y santuario; monedas, objetos y restos cultuales muestran su importancia regional. Bajo Roma se desarrolló en una plataforma más alta un recinto de templos, asociado especialmente a Isis-Noreia y otras divinidades. El museo actual se encuentra sobre los cimientos de un templo romano y expone fragmentos de mármol de Mercurio, figurillas de diosas madres y monedas celtas. Más tarde, la peregrinación mariana mantuvo la tradición sagrada. Frauenberg es mucho más que una ruina: aquí cambiaron las creencias y el paisaje durante siglos.",
    "back": "Volver a la guía de Leibnitz",
    "imageAlt": "Frauenberg bei Leibnitz: pilgrimage church above Celtic and Roman sanctuary"
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Styrie",
    "title": "Frauenberg près de Leibnitz – patrimoine celte et romain | Europe Explorer",
    "description": "Découvrez Frauenberg : centre cultuel celte, temples romains associés à Isis-Noreia et musée retraçant 6 500 ans d’histoire.",
    "kicker": "Une colline sacrée où cultures et divinités se sont succédé pendant des millénaires",
    "lead": "À Frauenberg, à l’ouest de Leibnitz, se superposent un centre celte, un sanctuaire romain et une tradition chrétienne de pèlerinage. Le musée repose sur les fondations d’un temple antique.",
    "support": "Explorez le site de Frauenberg sur la carte Europe Explorer.",
    "cta": "Explorer Frauenberg sur la carte",
    "storyTitle": "Du sanctuaire celte au quartier romain",
    "factLabel": "Le saviez-vous ?",
    "fact": "Deux pièces d’or celtiques des Boïens découvertes ici en 2019 sont les plus anciennes monnaies issues d’un contexte archéologique styrien.",
    "story": "Frauenberg s’élève à l’ouest de la plaine de Leibnitz. Les découvertes archéologiques attestent une occupation et des pratiques rituelles pendant environ 6 500 ans. À l’époque celte, la colline était un centre fortifié et un sanctuaire ; monnaies et vestiges témoignent de son importance régionale. Sous Rome, un ensemble de temples fut aménagé sur une terrasse plus élevée, associé notamment à Isis-Noreia et à d’autres divinités. Le musée repose sur les fondations d’un temple romain et présente des fragments de marbre de Mercure, des statuettes de déesses-mères et des monnaies celtes. Plus tard, le pèlerinage marial prolongea cette tradition. Frauenberg est plus qu’une ruine : un lieu où croyances et paysage se sont transformés au fil des siècles.",
    "back": "Retour au guide de Leibnitz",
    "imageAlt": "Frauenberg bei Leibnitz: pilgrimage church above Celtic and Roman sanctuary"
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Stiria",
    "title": "Frauenberg presso Leibnitz – patrimonio celtico e romano | Europe Explorer",
    "description": "Scopri Frauenberg: centro cultuale celtico, templi romani legati a Isis-Noreia e museo con 6.500 anni di storia.",
    "kicker": "Una collina sacra dove culture e divinità si incontrarono per millenni",
    "lead": "A Frauenberg, a ovest di Leibnitz, si intrecciano un centro celtico, un recinto templare romano e la tradizione cristiana di pellegrinaggio. Il museo sorge sulle fondamenta di un tempio.",
    "support": "Esplora Frauenberg sulla mappa Europe Explorer.",
    "cta": "Esplora Frauenberg sulla mappa",
    "storyTitle": "Dal santuario celtico al tempio romano",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 2019 furono trovate qui due monete d’oro celtiche dei Boi, le più antiche da un contesto archeologico stiriano.",
    "story": "Frauenberg sorge sul margine occidentale della pianura di Leibnitz. I reperti archeologici documentano insediamenti e attività rituali per circa 6.500 anni. In epoca celtica il colle era un centro fortificato e un santuario; monete e resti cultuali ne indicano l’importanza regionale. Sotto i Romani fu costruito un complesso templare su una terrazza più alta, associato soprattutto a Isis-Noreia e altre divinità. Il museo sorge sulle fondamenta di un tempio romano ed espone frammenti marmorei di Mercurio, statuette di dee madri e monete celtiche. In seguito il pellegrinaggio mariano proseguì la tradizione sacra. Frauenberg è più di una rovina: un luogo in cui credenze e paesaggio si sono trasformati nei secoli.",
    "back": "Torna alla guida di Leibnitz",
    "imageAlt": "Frauenberg bei Leibnitz: pilgrimage church above Celtic and Roman sanctuary"
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Stiermarken",
    "title": "Frauenberg bij Leibnitz – Keltisch en Romeins erfgoed | Europe Explorer",
    "description": "Ontdek Frauenberg: een Keltisch cultuscentrum, Romeinse tempels van Isis-Noreia en een museum met 6.500 jaar geschiedenis.",
    "kicker": "Een heilige heuvel waar culturen en godheden millennia lang samenkwamen",
    "lead": "Op Frauenberg, ten westen van Leibnitz, liggen een Keltisch centrum, een Romeins tempelgebied en christelijke pelgrimstradities over elkaar. Het museum staat op de fundamenten van een tempel.",
    "support": "Verken Frauenberg op de Europe Explorer-kaart.",
    "cta": "Frauenberg op de kaart ontdekken",
    "storyTitle": "Van Keltisch heiligdom naar Romeins tempelgebied",
    "factLabel": "Wist je dat?",
    "fact": "In 2019 werden hier twee Keltische gouden munten van de Boïers gevonden, de oudste uit een archeologische context in Stiermarken.",
    "story": "Frauenberg ligt aan de westelijke rand van de Leibnitz-vlakte. Archeologische vondsten tonen bewoning en rituele activiteiten gedurende ongeveer 6.500 jaar. In de Keltische tijd was de heuvel een versterkt centrum en heiligdom; munten en cultusgebouwen wijzen op zijn regionale betekenis. Onder Romeins bestuur ontstond op een hoger plateau een tempelgebied, vooral verbonden met Isis-Noreia en andere godheden. Het Tempelmuseum staat op Romeinse tempelfundamenten en toont marmeren fragmenten van Mercurius, beeldjes van moedergodinnen en Keltische munten. Later zette de Mariabedevaart de heilige traditie voort. Frauenberg is meer dan een ruïne: hier veranderden religieuze ideeën en landschap door vele eeuwen.",
    "back": "Terug naar de gids van Leibnitz",
    "imageAlt": "Frauenberg bei Leibnitz: pilgrimage church above Celtic and Roman sanctuary"
  }
}

function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'AT',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase();if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG,alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const breadcrumb=`<nav aria-label="Breadcrumb" class="eyebrow"><a href="/${lang}${COUNTRY_PATH}">${escapeHtml(t.country)}</a><span aria-hidden="true">&#8250;</span><a href="/${lang}${PARENT_PATH}">Leibnitz</a><span aria-hidden="true">&#8250;</span><span aria-current="page">Frauenberg bei Leibnitz</span></nav>`
 const jsonLd=[{'@context':'https://schema.org','@type':'TouristDestination','name':'Frauenberg bei Leibnitz','description':t.description,'url':canonical,'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon}},{'@context':'https://schema.org','@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Frauenberg bei Leibnitz','item':canonical}]}]
 const discovery=await localLandmarkDiscoveryHtml(lang,DESTINATION_ID)
 const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escapeHtml(t.title)}"><meta name="twitter:description" content="${escapeHtml(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap;margin-bottom:26px}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Frauenberg bei Leibnitz</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" decoding="async"><figcaption class="photo-credit">Photo: <a href="${PHOTO.filePage}" rel="noopener noreferrer">Wolfgang Glock / Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="noopener noreferrer">CC BY-SA 3.0</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
