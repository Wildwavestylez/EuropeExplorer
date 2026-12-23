import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org',SLUG='/places/germany/saarlouis',ID='de-saarlouis'
const CENTER={lat:'49.314863',lon:'6.744986',zoom:'16'},LANGS=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/VaubanSaarlouis_1.jpg',filePage:'https://commons.wikimedia.org/wiki/File:VaubanSaarlouis_1.jpg',author:'F. J. Reichert',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/',width:4928,height:3264}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const T={
  "cs": {
    "locale": "cs_DE",
    "country": "Německo",
    "region": "Saarland",
    "title": "Saarlouis – Vaubanovo pevnostní město, šest bastionů a francouzské dědictví | Europe Explorer",
    "description": "Objevte Saarlouis v Saarlandu: pevnost založenou Ludvíkem XIV. roku 1680, Vaubaninsel, historické kasematy a Großer Markt.",
    "kicker": "Saarland · královské šestiúhelníkové město na stopách Vaubana",
    "lead": "Saarlouis vzniklo jako francouzská pohraniční pevnost a dodnes si uchovává nezaměnitelný půdorys i části opevnění. Mezi bastiony, vodními příkopy a historickými náměstími se tu potkává francouzská a německá minulost.",
    "support": "Na mapě Europe Exploreru prozkoumáte Vaubaninsel, dochované pevnostní prvky, Großer Markt i historické ulice Saarlouis.",
    "cta": "Prozkoumat Saarlouis na mapě",
    "storyTitle": "Město navržené jako pevnost na východní hranici Francie",
    "story": "Saarlouis leží v západním Saarlandu a jeho příběh začíná roku 1680, kdy ho Ludvík XIV. založil jako pevnost na získaném území Lotrinska. Thomas de Choisy a Sébastien Le Prestre de Vauban navrhli šest bastionů, které daly městu téměř dokonalý šestiúhelníkový půdorys. Uprostřed vznikl Großer Markt, původně Place d’Armes a přehlídkové prostranství. Dochovaly se části valů, kasematy, Kommandantur i Vaubaninsel, někdejší půlměsíc chránící zdymadlový most. V 19. století pevnost ztratila vojenský význam a většina hradeb byla odstraněna; jejich stopy však zůstaly ve struktuře ulic i v parcích kolem Saaraltarmu. Saarlouis tak není jen městem s francouzským jménem, ale živou historickou krajinou, v níž se barokní vojenské plánování proměnilo v součást každodenního života.",
    "factLabel": "Věděli jste?",
    "fact": "Großer Markt má přibližně 10 000 m² a původně sloužil jako Place d’Armes – přehlídkové a cvičištní náměstí pevnosti.",
    "alt": "Dochovaná pevnostní zeď Vaubanovy pevnosti v Saarlouis",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "country": "Deutschland",
    "region": "Saarland",
    "title": "Saarlouis – Vaubans Festungsstadt mit sechs Bastionen und französischem Erbe | Europe Explorer",
    "description": "Entdecken Sie Saarlouis im Saarland: die 1680 von Ludwig XIV. gegründete Festung, die Vaubaninsel, historische Kasematten und den Großen Markt.",
    "kicker": "Saarland · das königliche Sechseck auf den Spuren Vaubans",
    "lead": "Saarlouis entstand als französische Grenzfestung und bewahrt bis heute seinen markanten Stadtgrundriss und Teile der Befestigung. Zwischen Bastionen, Wassergräben und historischen Plätzen begegnen sich französische und deutsche Geschichte.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Vaubaninsel, erhaltene Festungsreste, den Großen Markt und die historischen Straßen von Saarlouis.",
    "cta": "Saarlouis auf der Karte entdecken",
    "storyTitle": "Eine Stadt als Festung an Frankreichs östlicher Grenze",
    "story": "Saarlouis wurde 1680 auf Anordnung Ludwigs XIV. als Festung in Lothringen gegründet. Thomas de Choisy und Sébastien Le Prestre de Vauban entwarfen sechs Bastionen, die der Stadt bis heute ihren fast sechseckigen Grundriss geben. Im Zentrum entstand der Große Markt, ursprünglich Place d’Armes und Exerzierplatz. Erhalten sind Teile der Wälle, Kasematten, die Kommandantur und die Vaubaninsel, ein einstiger Halbmond zum Schutz der Schleusenbrücke. Im 19. Jahrhundert verlor die Anlage ihre militärische Funktion; ein Großteil der Mauern wurde abgetragen. Ihre Spuren bleiben jedoch im Straßenring und in den Grünanlagen am Saaraltarm sichtbar. Saarlouis ist eine lebendige historische Landschaft, in der barocke Militärplanung Teil des Alltags wurde.",
    "factLabel": "Schon gewusst?",
    "fact": "Der Große Markt umfasst rund 10.000 Quadratmeter und diente ursprünglich als Place d’Armes, also als Parade- und Exerzierplatz der Festung.",
    "alt": "Erhaltener Festungswall der Vauban-Festung in Saarlouis",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_DE",
    "country": "Germany",
    "region": "Saarland",
    "title": "Saarlouis – Vauban’s fortress town of six bastions and French heritage | Europe Explorer",
    "description": "Explore Saarlouis in Saarland: the fortress founded by Louis XIV in 1680, Vauban Island, historic casemates and the Great Market.",
    "kicker": "Saarland · the royal hexagon shaped by Vauban",
    "lead": "Saarlouis began as a French border fortress and still preserves its distinctive street plan and fragments of its defences. Bastions, moats and historic squares reveal a city shaped by both French and German history.",
    "support": "Explore Vauban Island, surviving fortress works, the Great Market and Saarlouis’s historic streets on the Europe Explorer map.",
    "cta": "Explore Saarlouis on the map",
    "storyTitle": "A planned fortress on France’s eastern frontier",
    "story": "Saarlouis was founded in 1680 by Louis XIV as a fortress in Lorraine. Thomas de Choisy and Sébastien Le Prestre de Vauban designed six bastions, giving the town its distinctive, almost hexagonal shape. At its centre stood the Great Market, originally the Place d’Armes and parade ground. Surviving features include sections of ramparts, casemates, the former Commandant’s Office and Vauban Island, a crescent-shaped work protecting the lock bridge. During the nineteenth century the fortress lost its military role and much of its wall system was dismantled, yet its outline remains visible in the ring of streets and green spaces beside the old Saar channel. Saarlouis is more than a town with a French name: it is a living historic landscape shaped by Baroque military planning.",
    "factLabel": "Did you know?",
    "fact": "The Great Market covers about 10,000 square metres and began as the fortress’s Place d’Armes, a parade and drill ground.",
    "alt": "Surviving fortress wall of the Vauban fortifications in Saarlouis",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_DE",
    "country": "Alemania",
    "region": "Saarland",
    "title": "Saarlouis – la ciudad fortificada de Vauban, seis bastiones y herencia francesa | Europe Explorer",
    "description": "Descubre Saarlouis en Saarland: la fortaleza fundada por Luis XIV en 1680, la isla Vauban, las casamatas históricas y la Gran Plaza.",
    "kicker": "Saarland · el hexágono real diseñado por Vauban",
    "lead": "Saarlouis nació como fortaleza fronteriza francesa y aún conserva su trazado singular y partes de sus defensas. Entre bastiones, fosos y plazas históricas conviven las huellas de su pasado francés y alemán.",
    "support": "Explora en el mapa de Europe Explorer la isla Vauban, los restos de la fortaleza, la Gran Plaza y las calles históricas de Saarlouis.",
    "cta": "Explorar Saarlouis en el mapa",
    "storyTitle": "Una ciudad concebida como fortaleza en la frontera oriental de Francia",
    "story": "Saarlouis fue fundada en 1680 por Luis XIV como bastión en Lorena. Thomas de Choisy y Sébastien Le Prestre de Vauban diseñaron seis bastiones que todavía dan a la ciudad su forma casi hexagonal. En el centro se abrió la Gran Plaza, entonces Place d’Armes y campo de maniobras. Se conservan tramos de murallas, casamatas, la antigua Comandancia y la isla Vauban, obra en forma de media luna que protegía el puente de las esclusas. En el siglo XIX la fortaleza perdió su función militar y gran parte de sus muros fue desmontada, aunque su huella sigue visible en el anillo de calles y los espacios verdes junto al antiguo cauce del Sarre. Saarlouis es hoy un paisaje histórico vivo, donde la ingeniería militar barroca forma parte de la vida cotidiana.",
    "factLabel": "¿Sabías que…?",
    "fact": "La Gran Plaza ocupa unos 10.000 metros cuadrados y nació como Place d’Armes, espacio de desfiles y ejercicios militares.",
    "alt": "Muro conservado de las fortificaciones de Vauban en Saarlouis",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_DE",
    "country": "Allemagne",
    "region": "Saarland",
    "title": "Saarlouis – la ville fortifiée de Vauban, six bastions et héritage français | Europe Explorer",
    "description": "Découvrez Saarlouis dans le Saarland : la forteresse fondée par Louis XIV en 1680, l’île Vauban, les casemates historiques et la Grande Place.",
    "kicker": "Saarland · l’hexagone royal imaginé par Vauban",
    "lead": "Saarlouis est née comme forteresse française de frontière et conserve encore son plan urbain singulier ainsi que des éléments de ses défenses. Bastions, fossés et places racontent un passé à la fois français et allemand.",
    "support": "Explorez sur la carte Europe Explorer l’île Vauban, les vestiges fortifiés, la Grande Place et les rues historiques de Saarlouis.",
    "cta": "Découvrir Saarlouis sur la carte",
    "storyTitle": "Une ville conçue comme forteresse à la frontière orientale de la France",
    "story": "Saarlouis fut fondée en 1680 sur ordre de Louis XIV pour défendre les territoires acquis en Lorraine. Thomas de Choisy et Sébastien Le Prestre de Vauban conçurent six bastions, qui donnent encore à la ville son plan presque hexagonal. Au centre s’ouvrait la Grande Place, alors Place d’Armes et terrain de parade. Des portions de remparts, des casemates, l’ancienne commanderie et l’île Vauban sont encore visibles ; cette dernière formait un ouvrage en demi-lune protégeant le pont-écluse. Au XIXe siècle, la forteresse perdit sa fonction militaire et la plupart des murailles furent démantelées, mais leur tracé demeure lisible dans les boulevards et les espaces verts près de l’ancien bras de la Sarre. Saarlouis reste un paysage historique vivant marqué par l’urbanisme militaire baroque.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La Grande Place couvre environ 10 000 m² et fut créée comme Place d’Armes, espace de parade et d’exercice de la forteresse.",
    "alt": "Muraille conservée des fortifications de Vauban à Saarlouis",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_DE",
    "country": "Germania",
    "region": "Saarland",
    "title": "Saarlouis – la città-fortezza di Vauban, sei bastioni e retaggio francese | Europe Explorer",
    "description": "Scopri Saarlouis nel Saarland: la fortezza fondata da Luigi XIV nel 1680, l’isola Vauban, le casematte storiche e la Grande Piazza.",
    "kicker": "Saarland · l’esagono reale progettato da Vauban",
    "lead": "Saarlouis nacque come fortezza francese di confine e conserva ancora la sua pianta urbana inconfondibile e parti delle difese. Tra bastioni, fossati e piazze storiche si incontrano le tracce del passato francese e tedesco.",
    "support": "Esplora sulla mappa Europe Explorer l’isola Vauban, i resti delle fortificazioni, la Grande Piazza e le vie storiche di Saarlouis.",
    "cta": "Scopri Saarlouis sulla mappa",
    "storyTitle": "Una città progettata come fortezza sul confine orientale della Francia",
    "story": "Saarlouis fu fondata nel 1680 per volere di Luigi XIV come presidio nella Lorena appena acquisita. Thomas de Choisy e Sébastien Le Prestre de Vauban progettarono sei bastioni, che ancora oggi danno alla città la sua forma quasi esagonale. Al centro si apriva la Grande Piazza, allora Place d’Armes e campo di esercitazione. Restano tratti dei bastioni, casematte, l’antica Kommandantur e l’isola Vauban, opera a mezzaluna che proteggeva il ponte della chiusa. Nel XIX secolo la fortezza perse la sua funzione militare e gran parte delle mura fu smantellata; il tracciato resta leggibile nell’anello stradale e nelle aree verdi lungo il vecchio ramo della Saar. Saarlouis è un paesaggio storico vivo, dove la pianificazione militare barocca è parte della vita quotidiana.",
    "factLabel": "Lo sapevi?",
    "fact": "La Grande Piazza misura circa 10.000 metri quadrati e nacque come Place d’Armes, piazza per parate ed esercitazioni.",
    "alt": "Tratto conservato delle mura della fortezza di Vauban a Saarlouis",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_DE",
    "country": "Duitsland",
    "region": "Saarland",
    "title": "Saarlouis – Vaubans vestingstad met zes bastions en Frans erfgoed | Europe Explorer",
    "description": "Ontdek Saarlouis in Saarland: de vesting die Lodewijk XIV in 1680 stichtte, Vaubaninsel, historische kazematten en de Grote Markt.",
    "kicker": "Saarland · het koninklijke zeshoekige vestingplan van Vauban",
    "lead": "Saarlouis ontstond als Franse grensvesting en heeft nog altijd een herkenbare stadsplattegrond en delen van de oude verdedigingswerken. Bastions, grachten en pleinen vertellen het verhaal van een Frans-Duits verleden.",
    "support": "Verken op de Europe Explorer-kaart Vaubaninsel, de bewaarde vestingwerken, de Grote Markt en de historische straten van Saarlouis.",
    "cta": "Saarlouis op de kaart ontdekken",
    "storyTitle": "Een stad ontworpen als vesting aan de oostgrens van Frankrijk",
    "story": "Saarlouis werd in 1680 op bevel van Lodewijk XIV gesticht als vesting in Lotharingen. Thomas de Choisy en Sébastien Le Prestre de Vauban ontwierpen zes bastions, waardoor de stad haar bijna zeshoekige vorm kreeg. In het midden lag de Grote Markt, oorspronkelijk Place d’Armes en exercitieplein. Delen van wallen, kazematten, de voormalige Kommandantur en het Vaubaninsel zijn bewaard gebleven. Het eiland was een halve maanvormig verdedigingswerk dat de sluisbrug beschermde. In de negentiende eeuw verloor de vesting haar militaire functie en verdwenen veel muren, maar het patroon is nog herkenbaar in de ringwegen en groene zones langs de oude Saararm. Saarlouis is een levend historisch landschap, waar barokke militaire planning deel werd van het dagelijks stadsleven.",
    "factLabel": "Wist je dat?",
    "fact": "De Grote Markt beslaat ongeveer 10.000 vierkante meter en was oorspronkelijk de Place d’Armes, het parade- en oefenterrein.",
    "alt": "Bewaard gebleven vestingmuur van de Vauban-vesting in Saarlouis",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequestGet({params}){const lang=LANGS.includes(params.lang)?params.lang:'en',t=T[lang],canonical=SITE+'/'+lang+SLUG;const alternates=LANGS.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join(''),languageLinks=LANGS.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Saarlouis','url':canonical,'description':t.description,'containedInPlace':{'@type':'AdministrativeArea','name':'Saarland'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+'/places/germany'},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+'/places/germany/saarland'},{'@type':'ListItem','position':3,'name':'Saarlouis','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+'/places/germany">'+esc(t.country)+'</a> · <a href="/'+lang+'/places/germany/saarland">'+esc(t.region)+'</a> · <span aria-current="page">Saarlouis</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border-radius:4px;border:1px solid #33495b}.credit{margin:10px 0 0;color:#9aabb7;font-size:11px;line-height:1.6}.credit a{color:#d4a36f}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Saarlouis</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="/?view=map&country=DE&lang=${lang}&lat=${CENTER.lat}&lon=${CENTER.lon}&zoom=${CENTER.zoom}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><div class="hero-photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${esc(t.alt)}" width="${PHOTO.width}" height="${PHOTO.height}" loading="eager" decoding="async"><p class="photo-credit">Photo: <a href="${PHOTO.filePage}" rel="noopener noreferrer">F. J. Reichert / Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="noopener noreferrer">CC BY-SA 4.0</a></p></div></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/germany">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
