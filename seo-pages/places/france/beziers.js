import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/beziers'
const DESTINATION_ID='fr-beziers'
const CENTER={lat:'43.341390',lon:'3.210000',zoom:'16'}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Cath%C3%A9drale_Saint-Nazaire_B%C3%A9ziers.JPG?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Saint-Nazaire_B%C3%A9ziers.JPG","author":"Vpe","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Saint-Nazaire_B%C3%A9ziers.JPG","width":1967,"height":1510}
const REGION_PATH='/places/france/occitanie'
const COUNTRY_PATH='/places/france'
const ALIASES=["Béziers","Beziers","Béziers, Hérault","Béziers, Occitanie","Béziers, France"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Occitanie",
    "country": "Francie",
    "title": "Béziers – katedrála nad Orbem a zdymadla Canal du Midi | Europe Explorer",
    "description": "Objevte Béziers: katedrálu Saint-Nazaire, starý most Pont Vieux, zdymadla Fonseranes a vinařskou historii.",
    "kicker": "Antické město nad řekou Orb",
    "lead": "Béziers spojuje římské kořeny, středověké panorama a technické dědictví Canal du Midi.",
    "support": "Mapa vás zavede ke katedrále Saint-Nazaire, Pont Vieux, Allées Paul Riquet a zdymadlům Fonseranes.",
    "cta": "Prozkoumat Béziers na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Zdymadlové schodiště Fonseranes vzniklo v letech 1678–1680 a překonává přes 21 metrů.",
    "storyTitle": "Od římské Baeterra k městu Canal du Midi",
    "imageAlt": "Katedrála Saint-Nazaire v Béziers",
    "story": "Béziers stojí na pahorku nad řekou Orb, na místě osídleném už ve starověku. Řečtí osadníci zde založili kolonii kolem roku 625 př. n. l.; Římané pak roku 36 př. n. l. vytvořili město Baeterra na cestě Via Domitia. Středověké centrum dodnes připomíná katedrála Saint-Nazaire, která se tyčí nad řekou a starým mostem Pont Vieux. Její předchůdkyně byla zničena roku 1209 během křížové výpravy proti katarům; dnešní stavba uchovává románské i gotické vrstvy. Z Béziers pocházel Pierre-Paul Riquet, autor projektu Canal du Midi. Na konci 17. století vznikla u Fonseranes soustava zdymadel, která překonává výškový rozdíl přes 21 metrů. V 19. století přineslo vinařství městu nové bohatství, patrné na širokých Allées Paul Riquet. Béziers tak propojuje antické kořeny, technické dílo i krajinu vinic.",
    "back": "Zpět do Occitanie"
  },
  "de": {
    "locale": "de_DE",
    "region": "Occitanie",
    "country": "Frankreich",
    "title": "Béziers – Kathedrale über dem Orb und Schleusen des Canal du Midi | Europe Explorer",
    "description": "Entdecken Sie Béziers: Kathedrale Saint-Nazaire, Pont Vieux, Schleusen von Fonseranes und Weinbaugeschichte.",
    "kicker": "Antike Stadt über dem Orb",
    "lead": "Béziers verbindet römische Wurzeln, mittelalterliches Stadtbild und das technische Erbe des Canal du Midi.",
    "support": "Die Karte führt zur Kathedrale Saint-Nazaire, zum Pont Vieux, zu den Allées Paul Riquet und nach Fonseranes.",
    "cta": "Béziers auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Die Schleusentreppe von Fonseranes entstand 1678–1680 und überwindet mehr als 21 Höhenmeter.",
    "storyTitle": "Von der römischen Baeterra zum Canal du Midi",
    "imageAlt": "Die Kathedrale Saint-Nazaire in Béziers",
    "story": "Béziers liegt auf einem Hügel über dem Orb und war schon in der Antike besiedelt. Griechen gründeten hier um 625 v. Chr. eine Kolonie; 36 v. Chr. machten die Römer daraus Baeterra an der Via Domitia. Die Altstadt prägt die Kathedrale Saint-Nazaire über Fluss und Pont Vieux. Ihr romanischer Vorgänger wurde 1209 im Kreuzzug gegen die Katharer zerstört; der heutige Bau bewahrt romanische und gotische Elemente. Aus Béziers stammte Pierre-Paul Riquet, Planer des Canal du Midi. Bei Fonseranes entstand Ende des 17. Jahrhunderts eine Schleusentreppe, die mehr als 21 Höhenmeter überwindet. Im 19. Jahrhundert brachte der Weinbau Wohlstand, sichtbar an den breiten Allées Paul Riquet. Béziers verbindet antike Wurzeln, Technik und Weinlandschaft.",
    "back": "Zurück nach Occitanie"
  },
  "en": {
    "locale": "en_US",
    "region": "Occitanie",
    "country": "France",
    "title": "Béziers – cathedral above the Orb and the Canal du Midi locks | Europe Explorer",
    "description": "Discover Béziers: Saint-Nazaire Cathedral, Pont Vieux, the Fonseranes locks and its wine-trading past.",
    "kicker": "An ancient city above the Orb",
    "lead": "Béziers brings together Roman roots, a medieval skyline and the engineering heritage of the Canal du Midi.",
    "support": "The map guides you to Saint-Nazaire Cathedral, Pont Vieux, Allées Paul Riquet and the Fonseranes locks.",
    "cta": "Explore Béziers on the map",
    "factLabel": "Did you know?",
    "fact": "The Fonseranes lock staircase was built in 1678–1680 and overcomes a rise of more than 21 metres.",
    "storyTitle": "From Roman Baeterra to the Canal du Midi",
    "imageAlt": "Saint-Nazaire Cathedral in Béziers",
    "story": "Béziers rises on a hill above the Orb and has been inhabited since antiquity. Greek settlers founded a colony here around 625 BC; in 36 BC the Romans established Baeterra on the Via Domitia. The old town is crowned by Saint-Nazaire Cathedral above the river and Pont Vieux. Its Romanesque predecessor was destroyed in 1209 during the crusade against the Cathars; the present building preserves Romanesque and Gothic features. Béziers was the birthplace of Pierre-Paul Riquet, the engineer behind the Canal du Midi. At Fonseranes, a flight of locks was built in the late 17th century to overcome more than 21 metres of height. In the 19th century, wine brought new wealth, reflected in the grand Allées Paul Riquet. Béziers unites ancient roots, engineering and vineyards.",
    "back": "Back to Occitanie"
  },
  "es": {
    "locale": "es_ES",
    "region": "Occitanie",
    "country": "Francia",
    "title": "Béziers – catedral sobre el Orb y esclusas del Canal du Midi | Europe Explorer",
    "description": "Descubre Béziers: catedral de Saint-Nazaire, Pont Vieux, esclusas de Fonseranes e historia vinícola.",
    "kicker": "Una ciudad antigua sobre el Orb",
    "lead": "Béziers reúne raíces romanas, un perfil medieval y el patrimonio técnico del Canal du Midi.",
    "support": "El mapa te guía a la catedral de Saint-Nazaire, Pont Vieux, Allées Paul Riquet y las esclusas de Fonseranes.",
    "cta": "Explorar Béziers en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "La escalera de esclusas de Fonseranes se construyó entre 1678 y 1680 y salva más de 21 metros.",
    "storyTitle": "De la Baeterra romana al Canal du Midi",
    "imageAlt": "La catedral de Saint-Nazaire en Béziers",
    "story": "Béziers se alza sobre el Orb y estuvo habitada desde la Antigüedad. Colonos griegos fundaron aquí una colonia hacia 625 a. C.; en 36 a. C. los romanos crearon Baeterra junto a la Via Domitia. El casco antiguo está dominado por la catedral de Saint-Nazaire, sobre el río y el Pont Vieux. Su antecesora románica fue destruida en 1209 durante la cruzada contra los cátaros; el edificio actual conserva huellas románicas y góticas. Béziers fue la ciudad natal de Pierre-Paul Riquet, impulsor del Canal du Midi. A finales del siglo XVII, Fonseranes recibió una escalera de esclusas que salva más de 21 metros. En el XIX, el vino trajo prosperidad, visible en las Allées Paul Riquet. Béziers reúne raíces antiguas, ingeniería y viñedos.",
    "back": "Volver a Occitanie"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Occitanie",
    "country": "France",
    "title": "Béziers – cathédrale sur l’Orb et écluses du Canal du Midi | Europe Explorer",
    "description": "Découvrez Béziers : cathédrale Saint-Nazaire, Pont Vieux, écluses de Fonseranes et histoire viticole.",
    "kicker": "Une cité antique au-dessus de l’Orb",
    "lead": "Béziers associe racines romaines, silhouette médiévale et patrimoine technique du Canal du Midi.",
    "support": "La carte mène à la cathédrale Saint-Nazaire, au Pont Vieux, aux allées Paul-Riquet et aux écluses de Fonseranes.",
    "cta": "Explorer Béziers sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’escalier d’écluses de Fonseranes est construit de 1678 à 1680 et franchit plus de 21 mètres.",
    "storyTitle": "De Baeterra romaine au Canal du Midi",
    "imageAlt": "La cathédrale Saint-Nazaire à Béziers",
    "story": "Béziers domine l’Orb depuis une colline habitée dès l’Antiquité. Des Grecs y fondent une colonie vers 625 av. J.-C. ; en 36 av. J.-C., les Romains créent Baeterra sur la Via Domitia. La vieille ville est dominée par la cathédrale Saint-Nazaire, au-dessus de la rivière et du Pont Vieux. Son prédécesseur roman est détruit en 1209 lors de la croisade contre les Cathares ; l’édifice actuel conserve des traces romanes et gothiques. Béziers est la ville natale de Pierre-Paul Riquet, concepteur du Canal du Midi. À Fonseranes, un escalier d’écluses est construit à la fin du XVIIe siècle pour franchir plus de 21 mètres. Au XIXe siècle, le vin apporte la prospérité, visible sur les allées Paul-Riquet. Béziers unit héritage antique, génie technique et vignobles.",
    "back": "Retour à Occitanie"
  },
  "it": {
    "locale": "it_IT",
    "region": "Occitanie",
    "country": "Francia",
    "title": "Béziers – cattedrale sull’Orb e chiuse del Canal du Midi | Europe Explorer",
    "description": "Scopri Béziers: cattedrale di Saint-Nazaire, Pont Vieux, chiuse di Fonseranes e storia del vino.",
    "kicker": "Una città antica sopra l’Orb",
    "lead": "Béziers unisce radici romane, panorama medievale e patrimonio ingegneristico del Canal du Midi.",
    "support": "La mappa conduce alla cattedrale di Saint-Nazaire, al Pont Vieux, alle Allées Paul Riquet e alle chiuse di Fonseranes.",
    "cta": "Esplora Béziers sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "La scala di chiuse di Fonseranes fu costruita tra il 1678 e il 1680 e supera 21 metri di dislivello.",
    "storyTitle": "Dalla Baeterra romana al Canal du Midi",
    "imageAlt": "La cattedrale di Saint-Nazaire a Béziers",
    "story": "Béziers sorge su una collina sopra l’Orb ed era abitata nell’antichità. Coloni greci vi fondarono un insediamento intorno al 625 a.C.; nel 36 a.C. i Romani crearono Baeterra lungo la Via Domitia. Il centro storico è dominato dalla cattedrale di Saint-Nazaire, sopra il fiume e il Pont Vieux. La precedente chiesa romanica fu distrutta nel 1209 durante la crociata contro i Catari; l’edificio attuale conserva elementi romanici e gotici. Béziers diede i natali a Pierre-Paul Riquet, ideatore del Canal du Midi. A Fonseranes, alla fine del Seicento fu costruita una scala di chiuse che supera 21 metri di dislivello. Nell’Ottocento il vino portò ricchezza, visibile nei viali Allées Paul Riquet. Béziers unisce storia antica, ingegneria e vigneti.",
    "back": "Torna a Occitanie"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Occitanie",
    "country": "Frankrijk",
    "title": "Béziers – kathedraal boven de Orb en sluizen van het Canal du Midi | Europe Explorer",
    "description": "Ontdek Béziers: de kathedraal Saint-Nazaire, Pont Vieux, de sluizen van Fonseranes en wijnhandel.",
    "kicker": "Een oude stad boven de Orb",
    "lead": "Béziers verbindt Romeinse wortels, een middeleeuwse skyline en het technische erfgoed van het Canal du Midi.",
    "support": "De kaart leidt naar de kathedraal Saint-Nazaire, Pont Vieux, Allées Paul Riquet en de sluizen van Fonseranes.",
    "cta": "Ontdek Béziers op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "De sluistrap van Fonseranes werd in 1678–1680 gebouwd en overbrugt ruim 21 meter hoogteverschil.",
    "storyTitle": "Van Romeins Baeterra tot het Canal du Midi",
    "imageAlt": "De kathedraal Saint-Nazaire in Béziers",
    "story": "Béziers ligt op een heuvel boven de Orb en was al in de oudheid bewoond. Grieken stichtten hier rond 625 v.Chr. een kolonie; in 36 v.Chr. maakten de Romeinen er Baeterra van aan de Via Domitia. De oude stad wordt beheerst door de kathedraal Saint-Nazaire boven rivier en Pont Vieux. Haar romaanse voorganger werd in 1209 verwoest tijdens de kruistocht tegen de katharen; het huidige gebouw bewaart romaanse en gotische elementen. Béziers was de geboorteplaats van Pierre-Paul Riquet, ontwerper van het Canal du Midi. Bij Fonseranes kwam eind zeventiende eeuw een trap van sluizen die ruim 21 meter hoogteverschil overbrugt. In de negentiende eeuw bracht wijnhandel welvaart, zichtbaar langs de Allées Paul Riquet. Béziers verbindt oude wortels, techniek en wijngaarden.",
    "back": "Terug naar Occitanie"
  }
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const style="\n@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');\n:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}\n@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}\n@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n"

export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const cityName='Béziers';const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'image':PHOTO.src,'containedInPlace':{'@type':'AdministrativeArea','name':t.region+', '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':t.region,'addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}]};const breadcrumb='<div class="crumb"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> › <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> › '+esc(cityName)+'</div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} ↗</a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="license">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story"><article><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section><section>${discovery}</section></main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${REGION_PATH}">${esc(t.back)}</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
