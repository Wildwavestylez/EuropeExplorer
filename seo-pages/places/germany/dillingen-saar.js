import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org',SLUG='/places/germany/dillingen-saar',ID='de-dillingen-saar'
const CENTER={lat:'49.35412',lon:'6.72756',zoom:'16'},LANGS=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://upload.wikimedia.org/wikipedia/commons/a/ab/DillingenSaarL1100561_%283%29.jpg","filePage":"https://commons.wikimedia.org/wiki/File:DillingenSaarL1100561_(3).jpg","author":"Oktobersonne","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":3681,"height":2457}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const T={
  "cs": {
    "locale": "cs_DE",
    "country": "Německo",
    "region": "Saarland",
    "title": "Dillingen/Saar – římské Contiomagus, ocelářská historie a Saardom | Europe Explorer",
    "description": "Objevte Dillingen/Saar v Sársku: římské Contiomagus v Pachten, ocelářskou tradici od roku 1685, novorománský Saardom a zelený Ökosee.",
    "kicker": "Sársko · město mezi římskou minulostí a ocelářským dědictvím",
    "lead": "Dillingen/Saar leží u soutoku Saaru a Prims. Ve třech městských částech se tu potkává více než dvoutisíciletá historie římského Contiomagus, průmyslová tradice Dillinger Hütte a přírodní zákoutí u řeky.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické centrum, Saardom, římské Pachten i zelené okolí města.",
    "cta": "Objevit Dillingen/Saar na mapě",
    "storyTitle": "Od římské křižovatky k ocelářskému městu",
    "story": "Historie Dillingen/Saar začala dávno před vznikem dnešního města. V Pachten leželo gallořímské sídliště Contiomagus u brodu přes Saar poblíž ústí Prims. Setkávaly se tu cesty z Met do Mohuče a z Trevíru do Štrasburku; archeologové odkryli domy, dílny, pohřebiště i chrámový okrsek. Roku 1685 povolil Ludvík XIV. zřízení železáren a hutí, z jejichž počátků vyrostla Dillinger Hütte. Průmyslový rozmach na přelomu 19. a 20. století proměnil obec v moderní město. Jeho dominantou je Saardom, novorománská bazilika z místního šedočerveného pískovce, postavená v letech 1910–1913 podle návrhu Petera Marxe. Dillingen získal městská práva roku 1949. Dnes industriální dědictví doplňuje městský park a Ökosee, chráněné útočiště ptáků s bezbariérovou okružní trasou.",
    "factLabel": "Věděli jste?",
    "fact": "Ökosee je od roku 2004 ptačí chráněnou oblastí. Kolem jezera vede bezbariérová trasa dlouhá 3,6 kilometru.",
    "alt": "Odilienplatz v Dillingen/Saar s pohledem na novorománský kostel Saardom",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "country": "Deutschland",
    "region": "Saarland",
    "title": "Dillingen/Saar – römisches Contiomagus, Stahlgeschichte und Saardom | Europe Explorer",
    "description": "Entdecken Sie Dillingen/Saar: das römische Contiomagus in Pachten, die Stahltradition seit 1685, den neuromanischen Saardom und den Ökosee.",
    "kicker": "Saarland · Stadt zwischen Römerzeit und Stahltradition",
    "lead": "Dillingen/Saar liegt am Zusammenfluss von Saar und Prims. In seinen drei Stadtteilen begegnen sich über 2.000 Jahre Geschichte, das römische Contiomagus, die industrielle Tradition der Dillinger Hütte und grüne Uferlandschaften.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Innenstadt, den Saardom, das römische Pachten und die grünen Seiten der Stadt.",
    "cta": "Dillingen/Saar auf der Karte entdecken",
    "storyTitle": "Von der römischen Straßenkreuzung zur Stahlstadt",
    "story": "Dillingens Geschichte reicht weit vor die heutige Stadt zurück. In Pachten lag der gallorömische Vicus Contiomagus an einer Saarfurt nahe der Prims-Mündung. Archäologen fanden Wohnhäuser, Werkstätten, ein Gräberfeld und einen Tempelbezirk. 1685 erlaubte König Ludwig XIV. dem Marquis Henry Gaspard de Lenoncourt den Bau von Eisenhütten. Daraus entwickelte sich die Dillinger Hütte. Der industrielle Aufschwung seit dem späten 19. Jahrhundert prägte das Stadtbild. Wahrzeichen ist der Saardom, eine neuromanische Basilika aus graurotem Sandstein, die 1910–1913 nach Plänen von Peter Marx entstand. 1949 erhielt Dillingen die Stadtrechte. Stadtpark und Ökosee ergänzen das industrielle Erbe durch grüne Erholungsräume. Der See ist Vogelschutzgebiet und über einen barrierefreien Rundweg erschlossen.",
    "factLabel": "Schon gewusst?",
    "fact": "Der Ökosee ist seit 2004 als Vogelschutzgebiet ausgewiesen. Ein 3,6 Kilometer langer, barrierefreier Weg führt um das Gewässer.",
    "alt": "Odilienplatz in Dillingen/Saar mit Blick auf die neuromanische Kirche Saardom",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_DE",
    "country": "Germany",
    "region": "Saarland",
    "title": "Dillingen/Saar – Roman Contiomagus, steel heritage and Saardom | Europe Explorer",
    "description": "Explore Dillingen/Saar: Roman Contiomagus in Pachten, a steelmaking tradition dating to 1685, the Neo-Romanesque Saardom and the Ökosee lake.",
    "kicker": "Saarland · a town shaped by Roman roots and steelmaking",
    "lead": "Dillingen/Saar stands where the Saar and Prims meet. Its three districts bring together more than two millennia of history, the Roman settlement of Contiomagus, the legacy of the Dillinger Hütte and green riverside landscapes.",
    "support": "Explore the historic centre, Saardom, Roman Pachten and the town’s green spaces on the Europe Explorer map.",
    "cta": "Explore Dillingen/Saar on the map",
    "storyTitle": "From a Roman crossroads to a steel town",
    "story": "Dillingen’s story began before the modern town. In Pachten stood the Gallo-Roman settlement of Contiomagus, beside a ford across the Saar near the mouth of the Prims. Archaeology revealed homes, workshops, a cemetery and a temple precinct. In 1685, Louis XIV granted Marquis Henry Gaspard de Lenoncourt permission to establish ironworks. These works grew into the Dillinger Hütte. Industrial expansion from the late nineteenth century shaped the town. Its landmark is Saardom, a Neo-Romanesque basilica of local grey-red sandstone, built in 1910–1913 to designs by Peter Marx. Dillingen received town privileges in 1949. Today, the city park and Ökosee balance its industrial heritage with green spaces. The lake is a protected bird habitat with an accessible circular trail.",
    "factLabel": "Did you know?",
    "fact": "Ökosee has been a protected bird habitat since 2004. An accessible 3.6-kilometre circular trail follows the lake’s shore.",
    "alt": "Odilienplatz in Dillingen/Saar with a view towards the Neo-Romanesque Saardom",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_DE",
    "country": "Alemania",
    "region": "Saarland",
    "title": "Dillingen/Saar – la Contiomagus romana, el acero y el Saardom | Europe Explorer",
    "description": "Descubre Dillingen/Saar: la ciudad romana de Contiomagus en Pachten, la tradición siderúrgica desde 1685, el Saardom neorrománico y el lago Ökosee.",
    "kicker": "Saarland · una ciudad entre Roma y la industria del acero",
    "lead": "Dillingen/Saar se encuentra en la confluencia del Saar y el Prims. Sus tres distritos reúnen más de dos mil años de historia, el asentamiento romano de Contiomagus, la tradición de la acería Dillinger Hütte y paisajes verdes junto al río.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, el Saardom, la zona romana de Pachten y los espacios naturales de la ciudad.",
    "cta": "Explorar Dillingen/Saar en el mapa",
    "storyTitle": "De cruce romano a ciudad siderúrgica",
    "story": "La historia de Dillingen comenzó antes de la ciudad actual. En Pachten se encontraba Contiomagus, un asentamiento romano junto a un vado del Saar y cerca de la desembocadura del Prims. Las excavaciones revelaron viviendas, talleres y un recinto de templos. En 1685, Luis XIV autorizó al marqués Henry Gaspard de Lenoncourt a construir instalaciones siderúrgicas. De aquellos comienzos surgió la Dillinger Hütte. La expansión industrial desde finales del siglo XIX transformó la localidad. Su símbolo es el Saardom, basílica neorrománica de arenisca gris rojiza local, construida entre 1910 y 1913 según el proyecto de Peter Marx. Dillingen obtuvo el título de ciudad en 1949. Hoy, el parque urbano y el Ökosee aportan espacios verdes; el lago protege aves y cuenta con un sendero accesible.",
    "factLabel": "¿Sabías que…?",
    "fact": "El Ökosee es una zona protegida para las aves desde 2004. Un sendero circular accesible de 3,6 kilómetros recorre sus orillas.",
    "alt": "Odilienplatz en Dillingen/Saar con vistas a la iglesia neorrománica Saardom",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_DE",
    "country": "Allemagne",
    "region": "Saarland",
    "title": "Dillingen/Saar – Contiomagus romaine, héritage sidérurgique et Saardom | Europe Explorer",
    "description": "Découvrez Dillingen/Saar : Contiomagus romaine à Pachten, la tradition sidérurgique depuis 1685, le Saardom néo-roman et le lac Ökosee.",
    "kicker": "Sarre · une ville entre héritage romain et acier",
    "lead": "Dillingen/Saar se situe au confluent de la Sarre et de la Prims. Ses trois quartiers réunissent plus de deux millénaires d’histoire, le site romain de Contiomagus, la tradition de la Dillinger Hütte et des paysages fluviaux verdoyants.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, le Saardom, le site romain de Pachten et les espaces verts de la ville.",
    "cta": "Découvrir Dillingen/Saar sur la carte",
    "storyTitle": "D’un carrefour romain à une ville sidérurgique",
    "story": "L’histoire de Dillingen précède la ville actuelle. À Pachten se trouvait le vicus gallo-romain de Contiomagus, près d’un gué sur la Sarre et de l’embouchure de la Prims. Les fouilles ont révélé des habitations, des ateliers et un sanctuaire. En 1685, Louis XIV autorisa le marquis Henry Gaspard de Lenoncourt à établir des forges. Ces débuts donnèrent naissance à la Dillinger Hütte. L’essor industriel de la fin du XIXe siècle transforma la localité. Son monument emblématique est le Saardom, basilique néo-romane en grès gris-rouge, construite de 1910 à 1913 selon les plans de Peter Marx. Dillingen obtint le statut de ville en 1949. Le parc municipal et l’Ökosee complètent aujourd’hui le patrimoine industriel par des espaces verts. Le lac protège les oiseaux et possède un sentier accessible.",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’Ökosee est une zone de protection des oiseaux depuis 2004. Un chemin circulaire accessible de 3,6 kilomètres longe le lac.",
    "alt": "Odilienplatz à Dillingen/Saar avec vue sur l’église néo-romane du Saardom",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_DE",
    "country": "Germania",
    "region": "Saarland",
    "title": "Dillingen/Saar – Contiomagus romana, acciaio e Saardom | Europe Explorer",
    "description": "Scopri Dillingen/Saar: la città romana di Contiomagus a Pachten, la tradizione siderurgica dal 1685, il Saardom neoromanico e il lago Ökosee.",
    "kicker": "Saarland · una città tra Roma e la tradizione siderurgica",
    "lead": "Dillingen/Saar sorge alla confluenza tra Saar e Prims. I suoi tre quartieri riuniscono oltre duemila anni di storia, l’insediamento romano di Contiomagus, la tradizione della Dillinger Hütte e paesaggi verdi lungo il fiume.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico, il Saardom, la zona romana di Pachten e gli spazi verdi della città.",
    "cta": "Scopri Dillingen/Saar sulla mappa",
    "storyTitle": "Da crocevia romano a città dell’acciaio",
    "story": "La storia di Dillingen precede la città moderna. A Pachten sorgeva l’insediamento gallo-romano di Contiomagus, vicino a un guado sulla Saar e alla foce del Prims. Gli scavi hanno rivelato abitazioni, laboratori e un complesso templare. Nel 1685 Luigi XIV concesse al marchese Henry Gaspard de Lenoncourt il permesso di fondare ferriere. Da queste origini nacque la Dillinger Hütte. La crescita industriale dalla fine del XIX secolo trasformò il centro. Il simbolo cittadino è il Saardom, basilica neoromanica in arenaria locale grigio-rossa, costruita tra il 1910 e il 1913 su progetto di Peter Marx. Dillingen ottenne i diritti cittadini nel 1949. Oggi il parco comunale e l’Ökosee affiancano al patrimonio industriale spazi verdi. Il lago protegge gli uccelli e offre un percorso accessibile.",
    "factLabel": "Lo sapevi?",
    "fact": "L’Ökosee è un’area protetta per gli uccelli dal 2004. Un percorso circolare accessibile di 3,6 chilometri costeggia il lago.",
    "alt": "Odilienplatz a Dillingen/Saar con vista sulla chiesa neoromanica Saardom",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_DE",
    "country": "Duitsland",
    "region": "Saarland",
    "title": "Dillingen/Saar – Romeins Contiomagus, staalgeschiedenis en de Saardom | Europe Explorer",
    "description": "Ontdek Dillingen/Saar: het Romeinse Contiomagus in Pachten, de staaltraditie sinds 1685, de neoromaanse Saardom en de Ökosee.",
    "kicker": "Saarland · stad tussen Romeinse wortels en staaltraditie",
    "lead": "Dillingen/Saar ligt aan de samenvloeiing van de Saar en de Prims. De drie stadsdelen verbinden meer dan tweeduizend jaar geschiedenis, de Romeinse nederzetting Contiomagus, de industriegeschiedenis van de Dillinger Hütte en groene rivierlandschappen.",
    "support": "Ontdek op de Europe Explorer-kaart het historische centrum, de Saardom, het Romeinse Pachten en de groene omgeving van de stad.",
    "cta": "Dillingen/Saar op de kaart ontdekken",
    "storyTitle": "Van Romeins kruispunt tot staalstad",
    "story": "De geschiedenis van Dillingen begon vóór de moderne stad. In Pachten lag de Gallo-Romeinse nederzetting Contiomagus, bij een voorde in de Saar en dicht bij de monding van de Prims. Vondsten tonen huizen, werkplaatsen en een tempelcomplex. In 1685 gaf koning Lodewijk XIV markies Henry Gaspard de Lenoncourt toestemming om ijzerwerken te bouwen. Daaruit groeide de Dillinger Hütte. De industriële bloei vanaf het einde van de negentiende eeuw veranderde de plaats. Het bekendste herkenningspunt is de Saardom, een neoromaanse basiliek van lokaal grijs-rood zandsteen, gebouwd tussen 1910 en 1913 naar ontwerp van Peter Marx. Dillingen kreeg in 1949 stadsrechten. Het stadspark en de Ökosee vullen het industriële erfgoed aan met groen. Het meer beschermt vogels en heeft een toegankelijk wandelpad.",
    "factLabel": "Wist je dat?",
    "fact": "De Ökosee is sinds 2004 beschermd als vogelgebied. Een toegankelijk rondpad van 3,6 kilometer loopt langs het meer.",
    "alt": "Odilienplatz in Dillingen/Saar met zicht op de neoromaanse kerk Saardom",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequestGet({params}){const lang=LANGS.includes(params.lang)?params.lang:'en',t=T[lang],canonical=SITE+'/'+lang+SLUG;const alternates=LANGS.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join(''),languageLinks=LANGS.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Dillingen/Saar','url':canonical,'description':t.description,'containedInPlace':{'@type':'AdministrativeArea','name':'Saarland, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+'/places/germany'},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+'/places/germany/saarland'},{'@type':'ListItem','position':3,'name':'Dillingen/Saar','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+'/places/germany">'+esc(t.country)+'</a> · <a href="/'+lang+'/places/germany/saarland">'+esc(t.region)+'</a> · <span aria-current="page">Dillingen/Saar</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,String.fromCharCode(92)+'u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border-radius:4px;border:1px solid #33495b}.credit{margin:10px 0 0;color:#9aabb7;font-size:11px;line-height:1.6}.credit a{color:#d4a36f}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}

.photo-credit{margin:10px 0 0;color:#9aabb7;font-size:11px;line-height:1.6}.photo-credit a{color:#d4a36f}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Dillingen/Saar</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="/?view=map&country=DE&lang=${lang}&lat=${CENTER.lat}&lon=${CENTER.lon}&zoom=${CENTER.zoom}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.alt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons · ${PHOTO.author}</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/germany">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
