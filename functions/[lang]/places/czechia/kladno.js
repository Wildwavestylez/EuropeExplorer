import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/kladno'
const NAME = 'Kladno'
const CENTER = { lat: '50.14731', lon: '14.10345', zoom: '16' }
const SUPPORTED = ['cs','de','en','es','fr','it','nl']
const PHOTO = { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Kladno_n%C3%A1m%C4%9Bst%C3%AD%2C_2013.jpg/1280px-Kladno_n%C3%A1m%C4%9Bst%C3%AD%2C_2013.jpg', filePage: 'https://commons.wikimedia.org/wiki/File:Kladno_n%C3%A1m%C4%9Bst%C3%AD,_2013.jpg', author: 'Draceane', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' }
const REGION = { cs:'Středočeský kraj', de:'Mittelböhmische Region', en:'Central Bohemian Region', es:'Región de Bohemia Central', fr:'Région de Bohême centrale', it:'Regione della Boemia centrale', nl:'Midden-Boheemse Regio' }
const COUNTRY = { cs:'Česká republika', de:'Tschechien', en:'Czechia', es:'Chequia', fr:'Tchéquie', it:'Cechia', nl:'Tsjechië' }
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Kladno – barokní zámek a průmyslové srdce středních Čech | Europe Explorer",
    "description": "Poznejte Kladno: zámek Kiliána Ignáce Dientzenhofera, příběh nálezu uhlí, ocelárny Poldi a hornickou historii regionu.",
    "kicker": "Město, kde se barokní elegance potkává s příběhem uhlí a oceli",
    "lead": "Kladno na první pohled připomíná průmyslové město, jeho příběh je ale mnohem pestřejší. Nad historickým centrem stojí barokní zámek spojený se jménem Kiliána Ignáce Dientzenhofera, náměstí zdobí výrazná radnice a mariánské sousoší. Jen o kus dál se začala psát kapitola, která změnila celé okolí: nález mocné uhelné sloje, doly a hutě proměnily Kladno v jedno z nejvýznamnějších průmyslových center českých zemí.",
    "support": "Na mapě Europe Exploreru můžete prozkoumat historické centrum Kladna, jeho památky i další místa spojená s průmyslovou minulostí.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Od středověké tvrze k městu uhlí a oceli",
    "story": "První písemná zmínka o Kladně pochází z roku 1318, kdy je doložen Vrchota z Kladna. Na místě dnešního zámku stávala ve středověku tvrz; její pozdější přestavba dala městu jednu z nejvýraznějších historických staveb. Současnou barokní podobu získal zámek při přestavbě podle návrhu Kiliána Ignáce Dientzenhofera v letech 1739 až 1740 pro břevnovské benediktiny. Zlom přišel v 19. století. Dne 1. listopadu 1846 narazil důlní podnikatel Jan Váňa při hloubení šachty v hloubce 22,7 metru na uhelnou sloj. Nález odstartoval rozvoj těžby, železáren a oceláren. Roku 1889 vznikla Poldina huť, jejíž jméno se stalo symbolem kladenského hutnictví. Průmyslovou minulost dnes připomíná také hornický skanzen Mayrau, kde se uhlí těžilo až do roku 1997. Kladno tak nabízí nečekané spojení barokní architektury, městských památek a technického dědictví.",
    "factLabel": "Věděli jste?",
    "fact": "Jan Váňa narazil na uhelnou sloj 1. listopadu 1846 v hloubce 22,7 metru. O několik desetiletí později se Kladno stalo jedním z hlavních center českého hutnictví.",
    "imageAlt": "Náměstí starosty Pavla v Kladně s kostelem Nanebevzetí Panny Marie a Mariánským sloupem.",
    "back": "Zpět na Středočeský kraj"
  },
  "de": {
    "locale": "de_DE",
    "title": "Kladno – Barockschloss und industrielles Herz Mittelböhmens | Europe Explorer",
    "description": "Entdecken Sie Kladno: das Schloss von Kilian Ignaz Dientzenhofer, die Entdeckung der Kohle, das Stahlwerk Poldi und das Bergbauerbe.",
    "kicker": "Wo barocke Eleganz auf die Geschichte von Kohle und Stahl trifft",
    "lead": "Auf den ersten Blick wirkt Kladno wie eine Industriestadt, doch seine Geschichte ist vielfältiger. Über dem historischen Zentrum erhebt sich ein Barockschloss, das mit dem Baumeister Kilian Ignaz Dientzenhofer verbunden ist; den Platz prägen das markante Rathaus und eine Mariensäule. Nur wenige Straßen weiter begann ein Wandel, der die ganze Region veränderte: der Fund eines mächtigen Kohleflözes, Bergwerke und Hütten machten Kladno zu einem der bedeutendsten Industriezentren Böhmens.",
    "support": "Auf der Europe-Explorer-Karte können Sie die historische Altstadt von Kladno, ihre Sehenswürdigkeiten und Orte des industriellen Erbes erkunden.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Von der mittelalterlichen Festung zur Stadt von Kohle und Stahl",
    "story": "Die erste schriftliche Erwähnung von Kladno stammt aus dem Jahr 1318; damals ist Vrchota von Kladno belegt. An der Stelle des heutigen Schlosses stand im Mittelalter eine Festung. Ihre spätere Umgestaltung gab der Stadt eines ihrer markantesten historischen Bauwerke. Seine heutige barocke Gestalt erhielt das Schloss bei einem Umbau nach Plänen von Kilian Ignaz Dientzenhofer in den Jahren 1739 bis 1740 für die Benediktiner von Břevnov. Der große Wandel kam im 19. Jahrhundert. Am 1. November 1846 stieß der Bergbauunternehmer Jan Váňa beim Abteufen eines Schachtes in 22,7 Metern Tiefe auf ein Kohleflöz. Der Fund löste den Aufschwung des Bergbaus sowie der Eisen- und Stahlindustrie aus. 1889 wurde das Hüttenwerk Poldi gegründet, dessen Name zum Symbol der Kladnoer Metallurgie wurde. An die industrielle Vergangenheit erinnert heute auch das Freilicht-Bergbaumuseum Mayrau, in dem bis 1997 Kohle gefördert wurde. Kladno verbindet damit auf überraschende Weise Barockarchitektur, städtische Denkmäler und technisches Erbe.",
    "factLabel": "Schon gewusst?",
    "fact": "Jan Váňa stieß am 1. November 1846 in 22,7 Metern Tiefe auf ein Kohleflöz. Einige Jahrzehnte später war Kladno eines der wichtigsten Zentren der böhmischen Stahlindustrie.",
    "imageAlt": "Der Platz Náměstí starosty Pavla in Kladno mit der Mariä-Himmelfahrt-Kirche und der Mariensäule.",
    "back": "Zurück zur Mittelböhmischen Region"
  },
  "en": {
    "locale": "en_US",
    "title": "Kladno – a Baroque château and the industrial heart of Central Bohemia | Europe Explorer",
    "description": "Discover Kladno: Dientzenhofer’s château, the discovery of coal, the Poldi steelworks and the region’s mining heritage.",
    "kicker": "Where Baroque elegance meets the story of coal and steel",
    "lead": "Kladno may look like an industrial town at first, but its story is far more varied. Above the historic centre stands a Baroque château associated with the architect Kilian Ignaz Dientzenhofer, while the main square is marked by an ornate town hall and a Marian column. A little farther away began a transformation that reshaped the whole region: the discovery of a major coal seam, mines and ironworks turned Kladno into one of the most important industrial centres in the Czech lands.",
    "support": "Explore Kladno’s historic centre, landmarks and places connected with its industrial past on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "From a medieval stronghold to a city of coal and steel",
    "story": "Kladno was first mentioned in writing in 1318, when Vrchota of Kladno was recorded. A medieval fortress once stood on the site of today’s château; its later transformation gave the town one of its most distinctive historic buildings. The château acquired its present Baroque appearance during a reconstruction designed by Kilian Ignaz Dientzenhofer between 1739 and 1740 for the Benedictines of Břevnov. The great turning point came in the 19th century. On 1 November 1846, mining entrepreneur Jan Váňa struck a coal seam at a depth of 22.7 metres while sinking a shaft. The discovery set off the expansion of mining, ironworks and steel production. The Poldi works were founded in 1889, and their name became a symbol of Kladno’s metallurgical industry. The mining heritage is remembered today at the Mayrau open-air mining museum, where coal extraction continued until 1997. Kladno therefore brings together Baroque architecture, historic townscape and a remarkable industrial legacy.",
    "factLabel": "Did you know?",
    "fact": "On 1 November 1846, Jan Váňa discovered a coal seam 22.7 metres underground. A few decades later, Kladno had become one of the leading centres of steelmaking in the Czech lands.",
    "imageAlt": "Náměstí starosty Pavla square in Kladno, with the Church of the Assumption of the Virgin Mary and the Marian column.",
    "back": "Back to the Central Bohemian Region"
  },
  "es": {
    "locale": "es_ES",
    "title": "Kladno – un palacio barroco y el corazón industrial de Bohemia Central | Europe Explorer",
    "description": "Descubre Kladno: el palacio de Dientzenhofer, el hallazgo del carbón, la siderurgia Poldi y el patrimonio minero de la región.",
    "kicker": "Donde la elegancia barroca se encuentra con la historia del carbón y el acero",
    "lead": "A primera vista, Kladno parece una ciudad industrial, pero su historia es mucho más variada. Sobre el centro histórico se alza un palacio barroco vinculado al arquitecto Kilian Ignaz Dientzenhofer; la plaza principal está marcada por el elegante ayuntamiento y una columna mariana. Muy cerca comenzó una transformación que cambió toda la región: el hallazgo de una importante veta de carbón, las minas y las fábricas metalúrgicas convirtieron Kladno en uno de los centros industriales más importantes de las tierras checas.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico de Kladno, sus monumentos y los lugares ligados a su pasado industrial.",
    "cta": "Explorar en el mapa",
    "storyTitle": "De fortaleza medieval a ciudad del carbón y el acero",
    "story": "La primera mención escrita de Kladno data de 1318, cuando aparece documentado Vrchota de Kladno. En el lugar del actual palacio hubo una fortaleza medieval; su transformación posterior dio a la ciudad uno de sus edificios históricos más destacados. El palacio adquirió su aspecto barroco actual durante la reconstrucción diseñada por Kilian Ignaz Dientzenhofer entre 1739 y 1740 para los benedictinos de Břevnov. El gran cambio llegó en el siglo XIX. El 1 de noviembre de 1846, el empresario minero Jan Váňa encontró una veta de carbón a 22,7 metros de profundidad mientras excavaba un pozo. El hallazgo impulsó la expansión de las minas, las ferrerías y la siderurgia. En 1889 se fundó la planta metalúrgica Poldi, cuyo nombre se convirtió en símbolo de la industria de Kladno. Hoy, el museo minero al aire libre de Mayrau recuerda ese pasado: allí se extrajo carbón hasta 1997. Kladno reúne así arquitectura barroca, monumentos urbanos y un notable legado industrial.",
    "factLabel": "¿Sabías que…?",
    "fact": "Jan Váňa encontró una veta de carbón el 1 de noviembre de 1846, a 22,7 metros de profundidad. Décadas después, Kladno se había convertido en uno de los principales centros siderúrgicos de las tierras checas.",
    "imageAlt": "La plaza Náměstí starosty Pavla de Kladno, con la iglesia de la Asunción de la Virgen María y la columna mariana.",
    "back": "Volver a la Región de Bohemia Central"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Kladno – château baroque et cœur industriel de la Bohême centrale | Europe Explorer",
    "description": "Découvrez Kladno : le château de Dientzenhofer, la découverte du charbon, les aciéries Poldi et le patrimoine minier régional.",
    "kicker": "Quand l’élégance baroque rencontre l’histoire du charbon et de l’acier",
    "lead": "Au premier regard, Kladno semble être une ville industrielle, mais son histoire est bien plus riche. Au-dessus du centre historique se dresse un château baroque lié à l’architecte Kilian Ignaz Dientzenhofer ; la place principale est marquée par l’hôtel de ville et une colonne mariale. Tout près a commencé une transformation qui a changé toute la région : la découverte d’une importante couche de charbon, les mines et les usines métallurgiques ont fait de Kladno l’un des grands centres industriels des pays tchèques.",
    "support": "Explorez sur la carte Europe Explorer le centre historique de Kladno, ses monuments et les lieux liés à son passé industriel.",
    "cta": "Explorer sur la carte",
    "storyTitle": "De la forteresse médiévale à la ville du charbon et de l’acier",
    "story": "La première mention écrite de Kladno date de 1318, lorsque Vrchota de Kladno est attesté dans les sources. Une forteresse médiévale se trouvait autrefois à l’emplacement du château actuel ; sa transformation ultérieure a donné à la ville l’un de ses monuments les plus remarquables. Le château a pris son aspect baroque actuel lors d’une reconstruction conçue par Kilian Ignaz Dientzenhofer entre 1739 et 1740 pour les bénédictins de Břevnov. Le grand tournant survient au XIXe siècle. Le 1er novembre 1846, l’entrepreneur minier Jan Váňa découvre une couche de charbon à 22,7 mètres de profondeur en creusant un puits. Cette découverte entraîne le développement des mines, des forges et de la sidérurgie. Les usines Poldi sont fondées en 1889 et leur nom devient un symbole de la métallurgie de Kladno. Le musée minier en plein air de Mayrau rappelle aujourd’hui cette histoire : le charbon y a été extrait jusqu’en 1997. Kladno associe ainsi architecture baroque, patrimoine urbain et héritage industriel remarquable.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le 1er novembre 1846, Jan Váňa découvre une couche de charbon à 22,7 mètres de profondeur. Quelques décennies plus tard, Kladno devient l’un des principaux centres sidérurgiques des pays tchèques.",
    "imageAlt": "La place Náměstí starosty Pavla à Kladno, avec l’église de l’Assomption de la Vierge Marie et la colonne mariale.",
    "back": "Retour à la région de Bohême centrale"
  },
  "it": {
    "locale": "it_IT",
    "title": "Kladno – castello barocco e cuore industriale della Boemia centrale | Europe Explorer",
    "description": "Scopri Kladno: il castello di Dientzenhofer, la scoperta del carbone, le acciaierie Poldi e il patrimonio minerario della regione.",
    "kicker": "Dove l’eleganza barocca incontra la storia del carbone e dell’acciaio",
    "lead": "A prima vista Kladno sembra una città industriale, ma la sua storia è molto più varia. Sopra il centro storico sorge un castello barocco legato all’architetto Kilian Ignaz Dientzenhofer; la piazza principale è caratterizzata dal municipio e da una colonna mariana. Poco lontano iniziò una trasformazione che cambiò l’intera regione: la scoperta di un importante filone di carbone, le miniere e le ferriere fecero di Kladno uno dei più importanti centri industriali delle terre ceche.",
    "support": "Sulla mappa di Europe Explorer puoi esplorare il centro storico di Kladno, i suoi monumenti e i luoghi legati al passato industriale.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Da fortezza medievale a città del carbone e dell’acciaio",
    "story": "La prima menzione scritta di Kladno risale al 1318, quando è documentato Vrchota di Kladno. Nel luogo dell’attuale castello sorgeva una fortezza medievale; la sua successiva trasformazione ha dato alla città uno dei suoi edifici storici più caratteristici. Il castello assunse l’attuale aspetto barocco durante la ricostruzione progettata da Kilian Ignaz Dientzenhofer tra il 1739 e il 1740 per i benedettini di Břevnov. La svolta arrivò nel XIX secolo. Il 1º novembre 1846 l’imprenditore minerario Jan Váňa intercettò un filone di carbone a 22,7 metri di profondità durante lo scavo di un pozzo. La scoperta avviò lo sviluppo delle miniere, delle ferriere e della siderurgia. Nel 1889 fu fondata la fabbrica Poldi, il cui nome divenne un simbolo della metallurgia di Kladno. Oggi il museo minerario all’aperto di Mayrau ricorda quel passato: qui l’estrazione del carbone continuò fino al 1997. Kladno unisce così architettura barocca, monumenti cittadini e una notevole eredità industriale.",
    "factLabel": "Lo sapevi?",
    "fact": "Il 1º novembre 1846 Jan Váňa scoprì un filone di carbone a 22,7 metri di profondità. Alcuni decenni dopo Kladno era diventata uno dei principali centri siderurgici delle terre ceche.",
    "imageAlt": "La piazza Náměstí starosty Pavla a Kladno, con la chiesa dell’Assunzione della Vergine Maria e la colonna mariana.",
    "back": "Torna alla Regione della Boemia centrale"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Kladno – barok kasteel en industrieel hart van Midden-Bohemen | Europe Explorer",
    "description": "Ontdek Kladno: het kasteel van Dientzenhofer, de ontdekking van steenkool, de Poldi-staalfabrieken en het mijnbouwerfgoed.",
    "kicker": "Waar barokke elegantie en de geschiedenis van kolen en staal samenkomen",
    "lead": "Op het eerste gezicht lijkt Kladno een industriestad, maar het verhaal is veel veelzijdiger. Boven het historische centrum staat een barok kasteel dat verbonden is met architect Kilian Ignaz Dientzenhofer; het centrale plein wordt gekenmerkt door het stadhuis en een Mariakolom. Even verderop begon een omwenteling die de hele regio veranderde: de vondst van een belangrijke steenkoollaag, mijnen en ijzerfabrieken maakten van Kladno een van de belangrijkste industriële centra van de Tsjechische landen.",
    "support": "Verken op de Europe Explorer-kaart het historische centrum van Kladno, de monumenten en plekken die herinneren aan het industriële verleden.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Van middeleeuwse burcht tot stad van kolen en staal",
    "story": "De eerste schriftelijke vermelding van Kladno dateert uit 1318, toen Vrchota van Kladno in de bronnen werd genoemd. Op de plek van het huidige kasteel stond in de middeleeuwen een burcht; de latere verbouwing gaf de stad een van haar meest kenmerkende historische gebouwen. Het kasteel kreeg zijn huidige barokke vorm tijdens een verbouwing naar ontwerp van Kilian Ignaz Dientzenhofer tussen 1739 en 1740 voor de benedictijnen van Břevnov. De grote omslag kwam in de negentiende eeuw. Op 1 november 1846 trof mijnbouwondernemer Jan Váňa tijdens het graven van een schacht op 22,7 meter diepte een steenkoollaag aan. De vondst zette de groei van mijnbouw, ijzerfabrieken en staalproductie in gang. In 1889 werd de Poldi-fabriek opgericht; de naam werd een symbool van de metaalindustrie van Kladno. Het openluchtmijnmuseum Mayrau herinnert vandaag aan dat verleden: hier werd tot 1997 steenkool gewonnen. Zo brengt Kladno barokke architectuur, stedelijke monumenten en een opmerkelijk industrieel erfgoed samen.",
    "factLabel": "Wist je dat?",
    "fact": "Op 1 november 1846 trof Jan Váňa op 22,7 meter diepte een steenkoollaag aan. Enkele decennia later was Kladno uitgegroeid tot een van de belangrijkste staalcentra van de Tsjechische landen.",
    "imageAlt": "Het plein Náměstí starosty Pavla in Kladno, met de Maria-Hemelvaartkerk en de Mariakolom.",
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
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span>›</span><a href="/${lang}${region.route}">${escapeHtml(REGION[lang])}</a><span>›</span><span aria-current="page">${escapeHtml(NAME)}</span></nav><div class="hero-grid"><div><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(NAME)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span>↗</span></a></div><figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="853" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section></main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${region.route}">← ${escapeHtml(t.back)}</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
