import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/karlsruhe'
const DESTINATION_ID='de-karlsruhe'
const CENTER={lat:'49.0094',lon:'8.4044',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Schloss_Karlsruhe_und_F%C3%A4cherstadt.jpg?width=1800","filePage":"https://commons.wikimedia.org/wiki/File:Schloss_Karlsruhe_und_F%C3%A4cherstadt.jpg","author":"Carsten Naber","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"}
const REGION_PATH='/places/germany/baden-wuerttemberg'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bádensko-Württembersko",
    "country": "Německo",
    "title": "Karlsruhe – vějířovité město, zámek a UNESCO město mediálního umění | Europe Explorer",
    "description": "Objevte Karlsruhe, barokní město založené roku 1715 s palácem v centru vějířovitého půdorysu, ZKM a titulem UNESCO City of Media Arts.",
    "kicker": "Bádensko-Württembersko · město vějířovitých ulic a mediálního umění",
    "lead": "Karlsruhe vzniklo jako barokní město s palácem uprostřed a 32 ulicemi rozbíhajícími se do okolí jako vějíř. Dnes propojuje neobvyklý urbanismus, kulturní scénu ZKM a významnou roli ve vědě i německém právním systému.",
    "support": "Prozkoumejte palác, historické náměstí, kulturní instituce i zelené plochy Karlsruhe na interaktivní mapě Europe Exploreru.",
    "cta": "Objevit Karlsruhe na mapě",
    "storyTitle": "Město navržené jako vějíř – a otevřené novým nápadům",
    "story": "Karlsruhe patří k nejmladším historickým městům regionu: jeho příběh začal 17. června 1715, kdy markrabě Karel Vilém Bádensko-Durlašský položil základní kámen nové rezidence v Hardtwaldském lese. Zámek se stal středem města, z něhož se 32 alejí rozbíhá do okolí v charakteristickém vějířovitém půdorysu. Nešlo jen o reprezentativní plán. Markrabě nabízel novým obyvatelům výhody a svobody, které přilákaly řemeslníky i obchodníky z různých zemí. V 19. století město získalo klasicistní tvář díky architektu Friedrichu Weinbrennerovi; na náměstí dnes jeho urbanistický odkaz doplňuje známá kamenná pyramida. Karlsruhe však nezůstalo uzavřeno v barokní minulosti. ZKM – Centrum umění a médií – sídlí v bývalé zbrojní továrně a propojuje výstavy, výzkum i digitální umění. Roku 2019 se Karlsruhe stalo první německou UNESCO Creative City of Media Arts. Zámek a jeho zahrady, živé kulturní čtvrti a zelené parky vytvářejí město, kde se promyšlený historický plán stále mění v prostor pro nové myšlenky.",
    "factLabel": "Věděli jste?",
    "fact": "Zámek Karlsruhe je středem půdorysu, z něhož se původně rozbíhalo 32 alejí – právě proto se městu říká Fächerstadt, tedy vějířové město.",
    "imageAlt": "Letecký pohled na zámek Karlsruhe a charakteristický vějířovitý půdorys města",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "region": "Baden-Württemberg",
    "country": "Deutschland",
    "title": "Karlsruhe – Fächerstadt, Schloss und UNESCO-Stadt der Medienkunst | Europe Explorer",
    "description": "Entdecke Karlsruhe, die 1715 gegründete Barockstadt mit Schloss im Zentrum des Fächergrundrisses, ZKM und UNESCO-Titel City of Media Arts.",
    "kicker": "Baden-Württemberg · Fächerstadt und Medienkunst",
    "lead": "Karlsruhe wurde als Barockstadt mit einem Schloss im Zentrum und 32 strahlenförmig verlaufenden Straßen geplant. Heute verbindet die Stadt ihre außergewöhnliche Stadtanlage mit dem ZKM, einer lebendigen Kulturszene sowie Wissenschaft und Recht.",
    "support": "Erkunde Schloss, historische Plätze, Kulturorte und grüne Bereiche Karlsruhes auf der interaktiven Europe-Explorer-Karte.",
    "cta": "Karlsruhe auf der Karte entdecken",
    "storyTitle": "Eine Stadt im Fächergrundriss – und offen für neue Ideen",
    "story": "Karlsruhe zählt zu den jüngeren historischen Städten der Region. Seine Geschichte begann am 17. Juni 1715, als Markgraf Karl Wilhelm von Baden-Durlach den Grundstein für seine neue Residenz im Hardtwald legte. Das Schloss wurde zum Mittelpunkt der Stadt, von dem 32 Alleen strahlenförmig in die Umgebung führen – der berühmte Fächergrundriss. Der Plan war mehr als repräsentative Architektur: Der Markgraf lockte neue Bewohner mit Privilegien und Freiheiten an, die Handwerker und Kaufleute aus vielen Regionen anzogen. Im 19. Jahrhundert prägte der Architekt Friedrich Weinbrenner das Zentrum mit klassizistischer Architektur; auf dem Marktplatz erinnert die steinerne Pyramide an diese Epoche. Karlsruhe blieb jedoch nicht in seiner barocken Vergangenheit stehen. Das ZKM | Zentrum für Kunst und Medien nutzt eine ehemalige Munitionsfabrik und verbindet Ausstellungen, Forschung und digitale Kunst. 2019 wurde Karlsruhe als erste Stadt Deutschlands UNESCO Creative City of Media Arts. Schloss und Garten, kreative Viertel und weitläufige Grünflächen machen die Stadt zu einem Ort, an dem ein historischer Entwurf bis heute Raum für neue Ideen schafft.",
    "factLabel": "Schon gewusst?",
    "fact": "Vom Schloss Karlsruhe gingen ursprünglich 32 Alleen aus. Der strahlenförmige Grundriss gab der Stadt den Namen Fächerstadt.",
    "imageAlt": "Luftaufnahme des Karlsruher Schlosses und des charakteristischen Fächergrundrisses",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_GB",
    "region": "Baden-Württemberg",
    "country": "Germany",
    "title": "Karlsruhe – the fan-shaped city, palace and UNESCO Media Arts | Europe Explorer",
    "description": "Explore Karlsruhe, the Baroque city founded in 1715 with a palace at the heart of its fan-shaped plan, the ZKM and UNESCO City of Media Arts status.",
    "kicker": "Baden-Württemberg · fan-shaped city and media arts",
    "lead": "Karlsruhe was planned as a Baroque city with a palace at its centre and 32 streets radiating outward like a fan. Today it combines this striking urban design with the ZKM, a vibrant cultural scene, science and Germany’s legal institutions.",
    "support": "Explore the palace, historic squares, cultural landmarks and green spaces of Karlsruhe on the Europe Explorer interactive map.",
    "cta": "Discover Karlsruhe on the map",
    "storyTitle": "A city designed as a fan—and shaped by new ideas",
    "story": "Karlsruhe is one of the region’s younger historic cities. Its story began on 17 June 1715, when Margrave Karl Wilhelm of Baden-Durlach laid the foundation stone for a new residence in the Hardtwald forest. The palace became the city’s centre, with 32 avenues radiating outward in a distinctive fan-shaped plan. This was more than a grand urban design: the margrave offered privileges and freedoms to attract new residents, drawing craftspeople and merchants from many places. In the nineteenth century, architect Friedrich Weinbrenner gave the centre its Neoclassical character; the stone pyramid on the market square remains a familiar landmark of that era. Karlsruhe did not stay confined to its Baroque origins. The ZKM | Centre for Art and Media occupies a former munitions factory, bringing exhibitions, research and digital art together. In 2019, Karlsruhe became Germany’s first UNESCO Creative City of Media Arts. The palace and gardens, creative neighbourhoods and generous green spaces make the city a place where a carefully planned historic layout continues to welcome fresh ideas.",
    "factLabel": "Did you know?",
    "fact": "Karlsruhe’s original plan radiated 32 avenues from the palace, giving the city its nickname, Fächerstadt—the fan-shaped city.",
    "imageAlt": "Aerial view of Karlsruhe Palace and the city’s distinctive fan-shaped layout",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "region": "Baden-Wurtemberg",
    "country": "Alemania",
    "title": "Karlsruhe – ciudad en abanico, palacio y UNESCO Ciudad de las Artes Mediáticas | Europe Explorer",
    "description": "Descubre Karlsruhe, ciudad barroca fundada en 1715 con un palacio en el centro de su trazado en abanico, el ZKM y el título UNESCO City of Media Arts.",
    "kicker": "Baden-Wurtemberg · ciudad en abanico y arte mediático",
    "lead": "Karlsruhe se diseñó como una ciudad barroca con un palacio central y 32 calles que se abren en forma de abanico. Hoy combina este urbanismo singular con el ZKM, una intensa vida cultural, ciencia y las instituciones jurídicas alemanas.",
    "support": "Explora el palacio, las plazas históricas, los espacios culturales y las zonas verdes de Karlsruhe en el mapa interactivo de Europe Explorer.",
    "cta": "Descubrir Karlsruhe en el mapa",
    "storyTitle": "Una ciudad trazada en abanico y abierta a nuevas ideas",
    "story": "Karlsruhe es una de las ciudades históricas más jóvenes de la región. Su historia comenzó el 17 de junio de 1715, cuando el margrave Carlos Guillermo de Baden-Durlach colocó la primera piedra de su nueva residencia en el bosque de Hardtwald. El palacio se convirtió en el centro urbano y 32 avenidas se extendieron radialmente, formando el célebre trazado en abanico. El proyecto no era solo una composición monumental: el margrave ofreció privilegios y libertades para atraer nuevos habitantes, entre ellos artesanos y comerciantes de distintos lugares. En el siglo XIX, el arquitecto Friedrich Weinbrenner dio al centro su carácter neoclásico; la pirámide de piedra de la plaza del mercado sigue siendo un símbolo de esa época. Karlsruhe, sin embargo, no quedó anclada en el Barroco. El ZKM, Centro de Arte y Medios, ocupa una antigua fábrica de municiones y reúne exposiciones, investigación y arte digital. En 2019 la ciudad se convirtió en la primera de Alemania reconocida por la UNESCO como Creative City of Media Arts. El palacio y sus jardines, los barrios creativos y los espacios verdes hacen que el plan histórico siga ofreciendo lugar a nuevas ideas.",
    "factLabel": "¿Sabías que…?",
    "fact": "El plano original de Karlsruhe tenía 32 avenidas radiales desde el palacio; de ahí su apodo Fächerstadt, la ciudad en abanico.",
    "imageAlt": "Vista aérea del palacio de Karlsruhe y su característico trazado urbano en abanico",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bade-Wurtemberg",
    "country": "Allemagne",
    "title": "Karlsruhe – ville en éventail, palais et ville UNESCO des arts médiatiques | Europe Explorer",
    "description": "Découvrez Karlsruhe, ville baroque fondée en 1715 avec un palais au centre de son plan en éventail, le ZKM et le titre UNESCO City of Media Arts.",
    "kicker": "Bade-Wurtemberg · ville en éventail et arts médiatiques",
    "lead": "Karlsruhe fut conçue comme une ville baroque avec un palais central et 32 rues rayonnant vers l’extérieur comme un éventail. Aujourd’hui, elle associe cet urbanisme singulier au ZKM, à une scène culturelle dynamique, aux sciences et aux institutions juridiques allemandes.",
    "support": "Explorez le palais, les places historiques, les lieux culturels et les espaces verts de Karlsruhe sur la carte interactive Europe Explorer.",
    "cta": "Découvrir Karlsruhe sur la carte",
    "storyTitle": "Une ville dessinée en éventail, ouverte aux idées nouvelles",
    "story": "Karlsruhe est l’une des villes historiques les plus récentes de la région. Son histoire commence le 17 juin 1715, lorsque le margrave Charles-Guillaume de Bade-Durlach posa la première pierre de sa nouvelle résidence dans la forêt de Hardtwald. Le palais devint le centre de la ville, d’où 32 avenues rayonnent dans toutes les directions et dessinent le célèbre plan en éventail. Ce projet ne relevait pas seulement de la représentation : le margrave accorda des privilèges et des libertés pour attirer de nouveaux habitants, artisans et commerçants venus de nombreux horizons. Au XIXe siècle, l’architecte Friedrich Weinbrenner donna au centre son visage néoclassique ; la pyramide de pierre sur la place du marché reste un repère de cette époque. Karlsruhe ne s’est pourtant pas figée dans le baroque. Le ZKM, Centre d’art et des médias, occupe une ancienne usine de munitions et réunit expositions, recherche et art numérique. En 2019, Karlsruhe devint la première ville allemande reconnue par l’UNESCO comme Creative City of Media Arts. Palais et jardins, quartiers créatifs et espaces verts font vivre un plan historique toujours accueillant pour les idées nouvelles.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le plan d’origine de Karlsruhe rayonnait depuis le palais par 32 avenues, d’où son surnom de Fächerstadt, la ville en éventail.",
    "imageAlt": "Vue aérienne du palais de Karlsruhe et du plan urbain caractéristique en éventail",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "region": "Baden-Württemberg",
    "country": "Germania",
    "title": "Karlsruhe – città a ventaglio, palazzo e UNESCO City of Media Arts | Europe Explorer",
    "description": "Scopri Karlsruhe, città barocca fondata nel 1715 con il palazzo al centro della pianta a ventaglio, lo ZKM e il riconoscimento UNESCO City of Media Arts.",
    "kicker": "Baden-Württemberg · città a ventaglio e media art",
    "lead": "Karlsruhe fu progettata come città barocca con un palazzo al centro e 32 strade che si diramano verso l’esterno come un ventaglio. Oggi unisce questo urbanismo originale allo ZKM, a una vivace scena culturale, alla scienza e alle istituzioni giudiziarie tedesche.",
    "support": "Esplora il palazzo, le piazze storiche, i luoghi culturali e gli spazi verdi di Karlsruhe sulla mappa interattiva Europe Explorer.",
    "cta": "Scopri Karlsruhe sulla mappa",
    "storyTitle": "Una città disegnata a ventaglio, aperta alle nuove idee",
    "story": "Karlsruhe è una delle città storiche più giovani della regione. La sua storia iniziò il 17 giugno 1715, quando il margravio Carlo Guglielmo di Baden-Durlach pose la prima pietra della nuova residenza nel bosco di Hardtwald. Il palazzo divenne il centro urbano e da lì 32 viali si irradiarono verso l’esterno, formando la celebre pianta a ventaglio. Il progetto non era soltanto scenografico: il margravio offrì privilegi e libertà per attirare nuovi abitanti, artigiani e commercianti da molte regioni. Nel XIX secolo l’architetto Friedrich Weinbrenner diede al centro un carattere neoclassico; la piramide di pietra nella piazza del mercato è ancora un simbolo di quell’epoca. Karlsruhe non è rimasta però legata al Barocco. Lo ZKM, Centro per l’arte e i media, occupa una ex fabbrica di munizioni e unisce mostre, ricerca e arte digitale. Nel 2019 la città è diventata la prima in Germania riconosciuta dall’UNESCO come Creative City of Media Arts. Palazzo e giardini, quartieri creativi e ampie aree verdi mostrano come un progetto storico continui a lasciare spazio a nuove idee.",
    "factLabel": "Lo sapevi?",
    "fact": "Dal palazzo di Karlsruhe si diramavano originariamente 32 viali: da questa pianta deriva il soprannome Fächerstadt, città a ventaglio.",
    "imageAlt": "Veduta aerea del palazzo di Karlsruhe e della caratteristica pianta urbana a ventaglio",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Baden-Württemberg",
    "country": "Duitsland",
    "title": "Karlsruhe – waaierstad, paleis en UNESCO City of Media Arts | Europe Explorer",
    "description": "Ontdek Karlsruhe, de barokstad uit 1715 met een paleis in het centrum van het waaiervormige stadsplan, het ZKM en de UNESCO-titel City of Media Arts.",
    "kicker": "Baden-Württemberg · waaierstad en mediakunst",
    "lead": "Karlsruhe werd ontworpen als barokstad met een paleis in het midden en 32 straten die als een waaier naar buiten lopen. Tegenwoordig combineert de stad dit bijzondere stadsplan met het ZKM, een levendige cultuursector, wetenschap en Duitse rechtspraak.",
    "support": "Verken het paleis, historische pleinen, culturele plekken en groene gebieden van Karlsruhe op de interactieve Europe Explorer-kaart.",
    "cta": "Ontdek Karlsruhe op de kaart",
    "storyTitle": "Een stad in waaierpatroon, open voor nieuwe ideeën",
    "story": "Karlsruhe is een van de jongere historische steden in de regio. Het verhaal begon op 17 juni 1715, toen markgraaf Karl Wilhelm van Baden-Durlach de eerste steen legde voor zijn nieuwe residentie in het Hardtwald. Het paleis werd het middelpunt van de stad; 32 lanen liepen er straalsgewijs vandaan en vormden het beroemde waaiervormige stadsplan. Het ontwerp was meer dan een monumentaal gebaar. De markgraaf bood privileges en vrijheden om nieuwe inwoners aan te trekken, waaronder ambachtslieden en handelaren uit verschillende gebieden. In de negentiende eeuw gaf architect Friedrich Weinbrenner het centrum zijn neoklassieke uitstraling; de stenen piramide op het marktplein herinnert nog aan die periode. Karlsruhe bleef niet steken in het barokke verleden. Het ZKM | Centrum voor Kunst en Media is gevestigd in een voormalige munitiefabriek en brengt tentoonstellingen, onderzoek en digitale kunst samen. In 2019 werd Karlsruhe als eerste Duitse stad UNESCO Creative City of Media Arts. Het paleis met tuinen, creatieve wijken en ruime groene plekken maken de stad tot een plek waar het historische stadsplan nog altijd ruimte biedt aan nieuwe ideeën.",
    "factLabel": "Wist je dat?",
    "fact": "Vanuit het paleis liepen oorspronkelijk 32 lanen radiaal de stad in. Daarom heet Karlsruhe ook Fächerstadt: de waaierstad.",
    "imageAlt": "Luchtfoto van het paleis van Karlsruhe en het kenmerkende waaiervormige stadsplan",
    "back": "Terug naar Duitsland"
  }
};
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Karlsruhe','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'Baden-Württemberg, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Karlsruhe','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Karlsruhe</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Karlsruhe</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="5954" height="3969" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
