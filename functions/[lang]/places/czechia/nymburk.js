import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/nymburk'
const NAME = 'Nymburk'
const CENTER = { lat: '50.1862', lon: '15.0411', zoom: '16' }
const SUPPORTED = ['cs','de','en','es','fr','it','nl']
const PHOTO = { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/St%C5%99edov%C4%9Bk%C3%A9_opevn%C4%9Bn%C3%AD_v_Nymburku_02.jpg/1280px-St%C5%99edov%C4%9Bk%C3%A9_opevn%C4%9Bn%C3%AD_v_Nymburku_02.jpg', filePage: 'https://commons.wikimedia.org/wiki/File:St%C5%99edov%C4%9Bk%C3%A9_opevn%C4%9Bn%C3%AD_v_Nymburku_02.jpg', author: 'Petr1888', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' }
const REGION = { cs:'Středočeský kraj', de:'Mittelböhmische Region', en:'Central Bohemian Region', es:'Región de Bohemia Central', fr:'Région de Bohême centrale', it:'Regione della Boemia centrale', nl:'Midden-Boheemse Regio' }
const COUNTRY = { cs:'Česká republika', de:'Tschechien', en:'Czechia', es:'Chequia', fr:'Tchéquie', it:'Cechia', nl:'Tsjechië' }
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Nymburk – královské město cihelných hradeb a Bohumila Hrabala | Europe Explorer",
    "description": "Poznejte Nymburk: středověké cihlové hradby, gotický kostel sv. Jiljí, historické centrum, řeku Labe a příběhy Bohumila Hrabala.",
    "kicker": "Královské město z červených cihel a Hrabalových příběhů",
    "lead": "Nymburk si dodnes uchovává podobu středověkého královského města. Jeho červené cihlové hradby, gotický kostel sv. Jiljí a zelené pásy někdejších příkopů vytvářejí osobitou atmosféru na břehu Labe.",
    "support": "Na mapě Europe Exploreru můžete prozkoumat historické centrum, městské hradby, kostel sv. Jiljí i místa podél Labe.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Město, které chránily cihlové hradby a vodní příkopy",
    "story": "Královské město Nymburk založil Přemysl Otakar II. ve druhé polovině 13. století na pravém břehu Labe, nedaleko soutoku s Mrlinou. Nové sídlo dostalo jméno Neuenburch, tedy Nový Hrad, a mělo střežit důležitý říční přechod i královskou moc v Polabí. Na přelomu 13. a 14. století za Václava II. vzniklo mohutné opevnění se dvěma pásy hradeb, baštami a vodními příkopy. Jejich pozůstatky dodnes lemují historické jádro; někdejší příkopy připomínají dnešní Malé a Velké Valy. Místní cihlová gotika dává městu nezaměnitelnou tvář a její dominantou je kostel sv. Jiljí. Pozdější staletí přinesla renesanční radnici, pivovarnickou tradici i významnou železniční křižovatku. Nymburk je také městem Bohumila Hrabala, který tu prožil dětství a dospívání a zdejší prostředí později promítl do své literatury.",
    "factLabel": "Věděli jste?",
    "fact": "Bohumil Hrabal prožil v Nymburce 31 let. Jeho otec pracoval v místním pivovaru a město se později výrazně propsalo do spisovatelovy tvorby.",
    "imageAlt": "Nymburské cihlové městské hradby s věžemi a kostelem sv. Jiljí v pozadí, pohled přes řeku Labe.",
    "back": "Zpět na Středočeský kraj"
  },
  "de": {
    "locale": "de_DE",
    "title": "Nymburk – Königsstadt mit Backsteingotik und Bohumil Hrabal | Europe Explorer",
    "description": "Entdecken Sie Nymburk: mittelalterliche Backsteinmauern, die St.-Ägidius-Kirche, die Altstadt, die Elbe und die Welt Bohumil Hrabals.",
    "kicker": "Königsstadt aus roten Ziegeln und Hrabal-Geschichten",
    "lead": "Nymburk bewahrt bis heute den Charakter einer mittelalterlichen Königsstadt. Rote Backsteinmauern, die gotische St.-Ägidius-Kirche und grüne ehemalige Wassergräben prägen das Stadtbild am Ufer der Elbe.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, die Stadtmauern, die St.-Ägidius-Kirche und Orte entlang der Elbe.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Eine Stadt zwischen Backsteinmauern und Wassergräben",
    "story": "Přemysl Otakar II. gründete Nymburk in der zweiten Hälfte des 13. Jahrhunderts am rechten Elbufer. Die neue Königsstadt hieß Neuenburch – Neue Burg – und sollte einen wichtigen Flussübergang sichern. Um 1300 entstand unter Wenzel II. ein starkes Befestigungssystem mit zwei Mauerringen, Bastionen und Wassergräben. Reste prägen bis heute die Altstadt; die Grünanlagen Malé und Velké Valy erinnern an die früheren Gräben. Die Backsteingotik verleiht Nymburk sein unverwechselbares Gesicht, dessen Wahrzeichen die St.-Ägidius-Kirche ist. Später kamen das Renaissance-Rathaus, eine Brautradition und ein bedeutender Eisenbahnknoten hinzu. Auch Bohumil Hrabal gehört zur Stadt: Er verbrachte hier Kindheit und Jugend und nahm Nymburks Atmosphäre in seine Literatur auf.",
    "factLabel": "Schon gewusst?",
    "fact": "Bohumil Hrabal verbrachte 31 Jahre seines Lebens in Nymburk. Sein Vater arbeitete in der örtlichen Brauerei, und die Stadt prägte später Hrabals Literatur.",
    "imageAlt": "Die roten mittelalterlichen Backsteinmauern von Nymburk mit Türmen und der St.-Ägidius-Kirche im Hintergrund, vom Elbufer aus gesehen.",
    "back": "Zurück zur Mittelböhmischen Region"
  },
  "en": {
    "locale": "en_US",
    "title": "Nymburk – a royal town of Gothic walls and Bohumil Hrabal | Europe Explorer",
    "description": "Discover Nymburk: medieval brick walls, the Gothic Church of St Giles, its historic centre, the Elbe and the world of Bohumil Hrabal.",
    "kicker": "A royal town shaped by red brick and stories",
    "lead": "Nymburk still preserves the character of a medieval royal town. Red brick fortifications, the Gothic Church of St Giles and green strips marking former moats give this Elbe town its distinctive atmosphere.",
    "support": "Explore Nymburk’s historic centre, town walls, Church of St Giles and riverside places on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "A town once guarded by brick walls and water moats",
    "story": "Přemysl Otakar II founded Nymburk in the second half of the 13th century on the Elbe’s right bank. The new royal town was named Neuenburch, or New Castle, and helped secure an important river crossing. Around 1300, under Wenceslas II, defences were built with two lines of walls, bastions and moats. Remains still frame the historic centre; Malé and Velké Valy greenways recall the former ditches. Nymburk’s brick Gothic architecture gives the town its character, with the Church of St Giles as its landmark. Later came a Renaissance town hall, brewing tradition and a major railway junction. Writer Bohumil Hrabal is part of its identity: he spent his childhood and youth here and later carried the town’s atmosphere into his books.",
    "factLabel": "Did you know?",
    "fact": "Bohumil Hrabal spent 31 years of his life in Nymburk. His father worked at the local brewery, and the town later became an important part of the writer’s literary world.",
    "imageAlt": "Nymburk’s red-brick medieval town walls and towers with the Church of St Giles rising behind them, seen across the Elbe.",
    "back": "Back to the Central Bohemian Region"
  },
  "es": {
    "locale": "es_ES",
    "title": "Nymburk – ciudad real de murallas góticas y Bohumil Hrabal | Europe Explorer",
    "description": "Descubre Nymburk: murallas medievales de ladrillo, la iglesia gótica de San Gil, el centro histórico, el Elba y Bohumil Hrabal.",
    "kicker": "Una ciudad real de ladrillo rojo y grandes historias",
    "lead": "Nymburk conserva el carácter de una ciudad real medieval. Sus murallas de ladrillo rojo, la iglesia gótica de San Gil y las zonas verdes de los antiguos fosos crean una atmósfera singular junto al Elba.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, las murallas, la iglesia de San Gil y los lugares junto al Elba.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Una ciudad protegida por murallas y fosos",
    "story": "Přemysl Otakar II fundó Nymburk en la segunda mitad del siglo XIII, en la orilla derecha del Elba. La nueva ciudad real recibió el nombre de Neuenburch, Castillo Nuevo, y debía proteger un importante paso fluvial. Hacia 1300, bajo Wenceslao II, se construyó un sistema defensivo con dos líneas de murallas, bastiones y fosos de agua. Sus restos aún rodean el centro histórico; los parques Malé y Velké Valy recuerdan los antiguos fosos. El ladrillo gótico define la imagen de Nymburk y la iglesia de San Gil es su principal emblema. Más tarde llegaron el ayuntamiento renacentista, la tradición cervecera y un nudo ferroviario. El escritor Bohumil Hrabal también forma parte de su identidad: pasó aquí su infancia y juventud y trasladó el ambiente de la ciudad a sus libros.",
    "factLabel": "¿Sabías que…?",
    "fact": "Bohumil Hrabal vivió 31 años en Nymburk. Su padre trabajaba en la cervecería local y la ciudad dejó una huella profunda en la obra del escritor.",
    "imageAlt": "Las murallas medievales de ladrillo rojo de Nymburk, con sus torres y la iglesia de San Gil al fondo, vistas desde la otra orilla del Elba.",
    "back": "Volver a la Región de Bohemia Central"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Nymburk – ville royale aux remparts gothiques et à Bohumil Hrabal | Europe Explorer",
    "description": "Découvrez Nymburk : remparts médiévaux en brique, église gothique Saint-Gilles, centre historique, Elbe et univers de Bohumil Hrabal.",
    "kicker": "Une ville royale de briques rouges et de récits",
    "lead": "Nymburk conserve le caractère d’une ville royale médiévale. Ses remparts de briques rouges, l’église gothique Saint-Gilles et les espaces verts des anciens fossés composent une atmosphère singulière au bord de l’Elbe.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, les remparts, l’église Saint-Gilles et les lieux au bord de l’Elbe.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Une ville autrefois protégée par ses remparts et ses fossés",
    "story": "Přemysl Otakar II fonda Nymburk dans la seconde moitié du XIIIe siècle, sur la rive droite de l’Elbe. La nouvelle ville royale prit le nom de Neuenburch, « Nouveau Château », et devait protéger un passage important. Vers 1300, sous Venceslas II, un système défensif fut construit avec deux enceintes, des bastions et des fossés. Des vestiges bordent encore le centre historique ; les espaces verts Malé et Velké Valy rappellent ces anciens fossés. La brique gothique donne à Nymburk son caractère, dominé par l’église Saint-Gilles. Les siècles suivants apportèrent l’hôtel de ville Renaissance, la tradition brassicole et un nœud ferroviaire. L’écrivain Bohumil Hrabal appartient aussi à l’identité de la ville : il y passa son enfance et sa jeunesse, dont l’atmosphère nourrit ensuite ses livres.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Bohumil Hrabal a vécu 31 ans à Nymburk. Son père travaillait à la brasserie locale et la ville a profondément marqué l’univers de l’écrivain.",
    "imageAlt": "Les remparts médiévaux en briques rouges de Nymburk, leurs tours et l’église Saint-Gilles à l’arrière-plan, vus depuis l’autre rive de l’Elbe.",
    "back": "Retour à la région de Bohême centrale"
  },
  "it": {
    "locale": "it_IT",
    "title": "Nymburk – città reale tra mura gotiche e Bohumil Hrabal | Europe Explorer",
    "description": "Scopri Nymburk: mura medievali in mattoni, la chiesa gotica di San Giles, il centro storico, l’Elba e il mondo di Bohumil Hrabal.",
    "kicker": "Una città reale di mattoni rossi e racconti",
    "lead": "Nymburk conserva il carattere di una città reale medievale. Le mura in mattoni rossi, la chiesa gotica di San Giles e le aree verdi degli antichi fossati creano un’atmosfera unica sulle rive dell’Elba.",
    "support": "Esplora sulla mappa di Europe Explorer il centro storico, le mura, la chiesa di San Giles e i luoghi lungo l’Elba.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Una città protetta da mura e fossati d’acqua",
    "story": "Přemysl Otakar II fondò Nymburk nella seconda metà del XIII secolo sulla riva destra dell’Elba. La nuova città reale fu chiamata Neuenburch, Castello Nuovo, e doveva proteggere un importante passaggio sul fiume. Intorno al 1300, sotto Venceslao II, fu costruito un sistema difensivo con due cinte murarie, bastioni e fossati. Resti delle fortificazioni delimitano ancora il centro storico; le aree verdi Malé e Velké Valy ricordano gli antichi fossati. Il gotico in mattoni caratterizza Nymburk e la chiesa di San Giles ne è il simbolo. In seguito arrivarono il municipio rinascimentale, la tradizione birraria e un nodo ferroviario. Anche lo scrittore Bohumil Hrabal fa parte dell’identità cittadina: qui trascorse infanzia e giovinezza, portando poi l’atmosfera di Nymburk nelle sue opere.",
    "factLabel": "Lo sapevi?",
    "fact": "Bohumil Hrabal trascorse 31 anni della sua vita a Nymburk. Suo padre lavorava nel birrificio locale e la città influenzò profondamente la sua opera.",
    "imageAlt": "Le mura medievali in mattoni rossi di Nymburk, con torri e la chiesa di San Giles sullo sfondo, viste dall’altra riva dell’Elba.",
    "back": "Torna alla Regione della Boemia centrale"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Nymburk – koningsstad met gotische muren en Bohumil Hrabal | Europe Explorer",
    "description": "Ontdek Nymburk: middeleeuwse bakstenen stadsmuren, de gotische Sint-Gilliskerk, het historische centrum, de Elbe en Bohumil Hrabal.",
    "kicker": "Een koningsstad van rode baksteen en verhalen",
    "lead": "Nymburk heeft nog altijd het karakter van een middeleeuwse koningsstad. Rode bakstenen stadsmuren, de gotische Sint-Gilliskerk en groene stroken van vroegere grachten geven de stad aan de Elbe haar eigen sfeer.",
    "support": "Ontdek op de kaart van Europe Explorer het historische centrum, de stadsmuren, de Sint-Gilliskerk en plekken langs de Elbe.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Een stad beschermd door muren en watervesten",
    "story": "Přemysl Otakar II stichtte Nymburk in de tweede helft van de dertiende eeuw op de rechteroever van de Elbe. De nieuwe koningsstad kreeg de naam Neuenburch, Nieuw Kasteel, en moest een belangrijke rivierovergang beschermen. Rond 1300 liet Wenceslaus II een verdedigingsstelsel bouwen met twee ringen stadsmuren, bastions en watervesten. Resten daarvan omzomen nog altijd het historische centrum; de parken Malé en Velké Valy herinneren aan de vroegere grachten. De baksteengotiek bepaalt het gezicht van Nymburk, met de Sint-Gilliskerk als herkenningspunt. Later kwamen het renaissance-stadhuis, een brouwtraditie en een spoorwegknooppunt. Ook schrijver Bohumil Hrabal hoort bij de stad: hij bracht hier zijn jeugd door en verwerkte de sfeer van Nymburk later in zijn boeken.",
    "factLabel": "Wist je dat?",
    "fact": "Bohumil Hrabal woonde 31 jaar in Nymburk. Zijn vader werkte bij de plaatselijke brouwerij en de stad werd later een belangrijk onderdeel van zijn literaire wereld.",
    "imageAlt": "De rode middeleeuwse bakstenen stadsmuren van Nymburk met torens en de Sint-Gilliskerk op de achtergrond, gezien vanaf de overkant van de Elbe.",
    "back": "Terug naar de regio Midden-Bohemen"
  }
}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'CZ',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404})
  const region=regionRegistry.regions.find(x=>x.id==='cz-central-bohemia')
 if(!region||region.record_status!=='active'||region.publication_status!=='source_implemented')return new Response('Not found',{status:404})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const jsonLd=[{'@context':'https://schema.org','@type':'TouristDestination',name:NAME,description:t.description,url:canonical,containedInPlace:{'@type':'AdministrativeArea',name:REGION[lang]}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/czechia'},{'@type':'ListItem',position:2,name:REGION[lang],item:SITE+'/'+lang+region.route},{'@type':'ListItem',position:3,name:NAME,item:canonical}]}]
 const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escapeHtml(t.title)}"><meta name="twitter:description" content="${escapeHtml(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a.active{color:#f2a65a;background:#263647}.hero{padding:38px clamp(24px,8vw,120px) 48px;background:radial-gradient(ellipse at 75% 35%,#1e3548 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;flex-wrap:wrap;gap:9px;align-items:center;margin:0 auto 25px;max-width:1450px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1px;text-transform:uppercase}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb span:last-child{color:#d6dfe4}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(320px,.9fr);gap:clamp(28px,5vw,70px);align-items:center;max-width:1450px;margin:auto}.kicker{color:#9aabb7;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:650 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.lead{max-width:760px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.7;margin:0}.map-support{max-width:760px;color:#9eafb9;font-size:14px;line-height:1.75;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:24px}.hero-media{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:30px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:28px 22px 36px}.hero h1{letter-spacing:-1.6px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span>›</span><a href="/${lang}${region.route}">${escapeHtml(REGION[lang])}</a><span>›</span><span aria-current="page">Nymburk</span></nav><div class="hero-grid"><div><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Nymburk</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span>↗</span></a></div><figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="853" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section></main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${region.route}">← ${escapeHtml(t.back)}</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
