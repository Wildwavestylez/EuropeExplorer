import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG="/places/france/grenoble"
const DESTINATION_ID="fr-grenoble"
const CENTER={"lat":"45.1914","lon":"5.7261","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
// Wikimedia Commons attribution verified: Madame Tatillonne, CC BY-SA 4.0.
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Grenoble_depuis_la_Bastille.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Grenoble_depuis_la_Bastille.jpg","author":"Madame Tatillonne","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":4608,"height":3456}
const REGION_PATH="/places/france/auvergne-rhone-alpes"
const COUNTRY_PATH="/places/france"
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Grenoble","Grenoble, France","Grenoble, Isère","Grenoble, Dauphiné","Grenoble, Auvergne-Rhône-Alpes"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Francie",
    "title": "Grenoble – historické hlavní město Dauphiné pod Alpami | Europe Explorer",
    "description": "Město Dauphiné pod pevností Bastille a alpskými masivy.",
    "kicker": "Město Dauphiné pod pevností Bastille a alpskými masivy",
    "lead": "Grenoble leží na soutoku Isère a Draku v sevření alpských masivů. Jeho staré město uchovává římské kořeny, parlament Dauphiné i příběhy spojené s pevností Bastille.",
    "support": "Mapa vás provede historickým centrem, kolem katedrály a Palais du Parlement až k dolní stanici lanovky na Bastille.",
    "cta": "Prozkoumat Grenoble na mapě",
    "storyTitle": "Od římského Cularo k hlavnímu městu Alp",
    "factLabel": "Věděli jste?",
    "fact": "Grenobelská lanovka na Bastille byla otevřena roku 1934 a patřila k prvním městským lanovkám na světě.",
    "imageAlt": "Grenoble a okolní alpské masivy z pevnosti Bastille",
    "back": "Zpět do Auvergne-Rhône-Alpes",
    "story": "Grenoble se v římské době jmenovalo Cularo a leželo na důležitém přechodu přes řeku Isère. Ve 4. století získalo jméno Gratianopolis podle císaře Gratiana; z tohoto názvu se postupně vyvinulo dnešní Grenoble. V 11. století se město stalo sídlem hrabat z Albonu a centrem Dauphiné. Roku 1349 přešlo toto území pod francouzskou korunu, ale titul dauphina zůstal součástí tradice následníků trůnu. Historické centrum připomíná tuto minulost katedrálou Notre-Dame, starými uličkami i někdejším Palais du Parlement, kde zasedal parlament Dauphiné. Na skalním výběžku nad městem se tyčí pevnost Bastille. Její dnešní vojenské opevnění vznikalo v letech 1823 až 1848 podle plánů generála Haxa, aby chránilo přístupy od masivu Chartreuse."
  },
  "de": {
    "locale": "de_DE",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankreich",
    "title": "Grenoble – die historische Hauptstadt des Dauphiné unter den Alpen | Europe Explorer",
    "description": "Die Stadt des Dauphiné unter der Bastille und den Alpenmassiven.",
    "kicker": "Die Stadt des Dauphiné unter der Bastille und den Alpenmassiven",
    "lead": "Grenoble liegt am Zusammenfluss von Isère und Drac, umgeben von den Alpen. Die Altstadt bewahrt römische Spuren, das ehemalige Parlament des Dauphiné und die Geschichte der Festung Bastille.",
    "support": "Die Karte führt durch die historische Innenstadt, vorbei an der Kathedrale und dem Palais du Parlement bis zur Talstation der Seilbahn zur Bastille.",
    "cta": "Grenoble auf der Karte entdecken",
    "storyTitle": "Vom römischen Cularo zur Hauptstadt der Alpen",
    "factLabel": "Schon gewusst?",
    "fact": "Die Seilbahn von Grenoble zur Bastille wurde 1934 eröffnet und gehörte zu den ersten innerstädtischen Seilbahnen der Welt.",
    "imageAlt": "Grenoble und die Alpenmassive von der Festung Bastille aus gesehen",
    "back": "Zurück nach Auvergne-Rhône-Alpes",
    "story": "Grenoble hieß in römischer Zeit Cularo und lag an einem wichtigen Übergang über die Isère. Im 4. Jahrhundert erhielt die Stadt nach Kaiser Gratian den Namen Gratianopolis; daraus entwickelte sich allmählich der heutige Name Grenoble. Im 11. Jahrhundert wurde sie zum Sitz der Grafen von Albon und zum Zentrum des Dauphiné. 1349 fiel das Gebiet an die französische Krone, während der Titel Dauphin als Bezeichnung des Thronfolgers erhalten blieb. Die Altstadt erinnert mit der Kathedrale Notre-Dame, engen Gassen und dem ehemaligen Palais du Parlement an diese Geschichte. In diesem Gebäude tagte einst das Parlament des Dauphiné. Auf einem Felsvorsprung über der Stadt erhebt sich die Bastille. Die heutige militärische Anlage wurde zwischen 1823 und 1848 nach Plänen von General Haxo errichtet, um die Zugänge aus Richtung Chartreuse zu sichern. Seit 1934 verbindet eine Seilbahn die Innenstadt mit der Festung und zählt zu den frühen urbanen Seilbahnen weltweit. Von den Kabinen und den Aussichtspunkten oben reicht der Blick über Flüsse und Dächer bis zu den Gebirgszügen von Vercors, Chartreuse und Belledonne. Grenoble verbindet so die Geschichte des einstigen Fürstentums mit einer lebendigen Universitätsstadt inmitten der Alpen."
  },
  "en": {
    "locale": "en_GB",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Grenoble – the historic capital of Dauphiné beneath the Alps | Europe Explorer",
    "description": "The historic capital of Dauphiné beneath the Bastille and the Alps.",
    "kicker": "The historic capital of Dauphiné beneath the Bastille and the Alps",
    "lead": "Grenoble stands where the Isère and Drac meet, surrounded by the Alps. Its old town preserves Roman origins, the former Parliament of Dauphiné and the story of the Bastille fortress.",
    "support": "The map guides you through the historic centre, past the cathedral and former Parliament building to the lower station of the Bastille cable car.",
    "cta": "Explore Grenoble on the map",
    "storyTitle": "From Roman Cularo to the capital of the Alps",
    "factLabel": "Did you know?",
    "fact": "Grenoble’s cable car to the Bastille opened in 1934 and was among the world’s first urban cableways.",
    "imageAlt": "Grenoble and the surrounding Alpine ranges seen from the Bastille fortress",
    "back": "Back to Auvergne-Rhône-Alpes",
    "story": "In Roman times Grenoble was known as Cularo, a settlement beside an important crossing of the Isère. In the fourth century it was renamed Gratianopolis after the emperor Gratian, a name that gradually evolved into Grenoble. By the eleventh century it had become the seat of the counts of Albon and the centre of Dauphiné. In 1349 the territory passed to the French crown, while the title of Dauphin survived as the traditional name for the heir to the throne. The historic centre recalls this past through Notre-Dame Cathedral, narrow streets and the former Palais du Parlement, where the Parliament of Dauphiné once sat. Above the city, a rocky spur carries the Bastille fortress. Its present military works were built between 1823 and 1848 to plans by General Haxo, protecting the approaches from the Chartreuse mountains. Since 1934, a cable car has linked the city centre with the fort, becoming one of Grenoble’s best-known symbols and one of the world’s early urban cableways. From the cabins and the upper terraces, views stretch across the rivers and rooftops towards the Vercors, Chartreuse and Belledonne ranges. Grenoble brings together the history of a former principality and the energy of a modern university city set among the Alps."
  },
  "es": {
    "locale": "es_ES",
    "region": "Auvernia-Ródano-Alpes",
    "country": "Francia",
    "title": "Grenoble – la histórica capital del Delfinado bajo los Alpes | Europe Explorer",
    "description": "La antigua capital del Delfinado bajo la Bastilla y los Alpes.",
    "kicker": "La antigua capital del Delfinado bajo la Bastilla y los Alpes",
    "lead": "Grenoble se encuentra en la confluencia del Isère y el Drac, rodeada por los Alpes. Su casco antiguo conserva raíces romanas, el antiguo Parlamento del Delfinado y la historia de la fortaleza de la Bastilla.",
    "support": "El mapa recorre el centro histórico, pasa por la catedral y el antiguo Palacio del Parlamento y llega a la estación inferior del teleférico de la Bastilla.",
    "cta": "Explorar Grenoble en el mapa",
    "storyTitle": "De la Cularo romana a la capital de los Alpes",
    "factLabel": "¿Sabías que…?",
    "fact": "El teleférico de Grenoble a la Bastilla se inauguró en 1934 y fue uno de los primeros transportes por cable urbanos del mundo.",
    "imageAlt": "Grenoble y las cordilleras alpinas vistas desde la fortaleza de la Bastilla",
    "back": "Volver a Auvernia-Ródano-Alpes",
    "story": "En época romana Grenoble se llamaba Cularo y se encontraba junto a un importante paso sobre el río Isère. En el siglo IV adoptó el nombre de Gratianopolis, en honor al emperador Graciano, y de esa forma surgió gradualmente el nombre actual. En el siglo XI se convirtió en sede de los condes de Albon y centro del Delfinado. En 1349 el territorio pasó a la Corona francesa, aunque el título de delfín permaneció como denominación tradicional del heredero al trono. El casco antiguo conserva huellas de esta historia en la catedral de Notre-Dame, sus calles estrechas y el antiguo Palais du Parlement, donde se reunía el Parlamento del Delfinado. Sobre un espolón rocoso domina la ciudad la fortaleza de la Bastilla."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Grenoble – l’ancienne capitale du Dauphiné au pied des Alpes | Europe Explorer",
    "description": "L’ancienne capitale du Dauphiné au pied de la Bastille et des Alpes.",
    "kicker": "L’ancienne capitale du Dauphiné au pied de la Bastille et des Alpes",
    "lead": "Grenoble se situe au confluent de l’Isère et du Drac, entourée par les Alpes. Son centre ancien conserve ses origines romaines, l’ancien Parlement du Dauphiné et l’histoire du fort de la Bastille.",
    "support": "La carte traverse le centre historique, passe par la cathédrale et l’ancien Palais du Parlement, puis rejoint la station basse du téléphérique de la Bastille.",
    "cta": "Explorer Grenoble sur la carte",
    "storyTitle": "De Cularo romaine à la capitale des Alpes",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le téléphérique de Grenoble vers la Bastille a été inauguré en 1934 et compte parmi les premiers téléphériques urbains au monde.",
    "imageAlt": "Grenoble et les massifs alpins vus depuis le fort de la Bastille",
    "back": "Retour en Auvergne-Rhône-Alpes",
    "story": "À l’époque romaine, Grenoble s’appelait Cularo et se trouvait près d’un passage important sur l’Isère. Au IVe siècle, la ville prend le nom de Gratianopolis en hommage à l’empereur Gratien ; cette appellation évolue peu à peu vers Grenoble. Au XIe siècle, elle devient le siège des comtes d’Albon et le centre du Dauphiné. En 1349, le territoire est rattaché à la couronne de France, tandis que le titre de dauphin demeure celui de l’héritier du trône. Le centre ancien rappelle cette histoire avec la cathédrale Notre-Dame, ses ruelles et l’ancien Palais du Parlement, où siégeait le Parlement du Dauphiné. Au-dessus de la ville, un éperon rocheux porte le fort de la Bastille. Les fortifications actuelles sont construites entre 1823 et 1848 selon les plans du général Haxo pour protéger les accès venant de la Chartreuse. Depuis 1934, un téléphérique relie le centre-ville au fort ; il devient l’un des symboles de Grenoble et compte parmi les premiers équipements urbains de ce type dans le monde. Depuis les cabines et les terrasses, le regard embrasse les rivières, les toits et les massifs du Vercors, de la Chartreuse et de Belledonne. Grenoble associe ainsi l’histoire d’une ancienne principauté à l’énergie d’une ville universitaire entourée de montagnes."
  },
  "it": {
    "locale": "it_IT",
    "region": "Alvernia-Rodano-Alpi",
    "country": "Francia",
    "title": "Grenoble – l’antica capitale del Delfinato ai piedi delle Alpi | Europe Explorer",
    "description": "L’antica capitale del Delfinato ai piedi della Bastiglia e delle Alpi.",
    "kicker": "L’antica capitale del Delfinato ai piedi della Bastiglia e delle Alpi",
    "lead": "Grenoble sorge alla confluenza dell’Isère e del Drac, circondata dalle Alpi. Il centro storico conserva le origini romane, l’antico Parlamento del Delfinato e la storia della fortezza della Bastiglia.",
    "support": "La mappa attraversa il centro storico, passa dalla cattedrale e dall’antico Palazzo del Parlamento e raggiunge la stazione inferiore della funivia della Bastiglia.",
    "cta": "Esplora Grenoble sulla mappa",
    "storyTitle": "Dalla Cularo romana alla capitale delle Alpi",
    "factLabel": "Lo sapevi?",
    "fact": "La funivia di Grenoble per la Bastiglia fu inaugurata nel 1934 ed è stata tra le prime funivie urbane al mondo.",
    "imageAlt": "Grenoble e i massicci alpini visti dalla fortezza della Bastiglia",
    "back": "Torna in Alvernia-Rodano-Alpi",
    "story": "In epoca romana Grenoble si chiamava Cularo e sorgeva presso un importante attraversamento dell’Isère. Nel IV secolo assunse il nome di Gratianopolis, in onore dell’imperatore Graziano; da questa forma derivò gradualmente il nome Grenoble. Nell’XI secolo divenne sede dei conti di Albon e centro del Delfinato. Nel 1349 il territorio passò alla corona francese, mentre il titolo di delfino rimase la denominazione tradizionale dell’erede al trono. Il centro storico conserva tracce di questo passato nella cattedrale di Notre-Dame, nelle strade strette e nell’antico Palais du Parlement, sede del Parlamento del Delfinato. Sopra la città, uno sperone roccioso ospita la fortezza della Bastiglia. Le fortificazioni attuali furono costruite tra il 1823 e il 1848 su progetto del generale Haxo per difendere gli accessi dal massiccio della Chartreuse. Dal 1934 una funivia collega il centro alla fortezza ed è diventata uno dei simboli di Grenoble. Dalle cabine e dalle terrazze panoramiche si vedono i fiumi, i tetti e i massicci del Vercors, della Chartreuse e di Belledonne. Grenoble unisce così la storia di un antico principato all’energia di una città universitaria circondata dalle Alpi."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankrijk",
    "title": "Grenoble – de historische hoofdstad van de Dauphiné onder de Alpen | Europe Explorer",
    "description": "De historische hoofdstad van de Dauphiné onder de Bastille en de Alpen.",
    "kicker": "De historische hoofdstad van de Dauphiné onder de Bastille en de Alpen",
    "lead": "Grenoble ligt aan de samenvloeiing van de Isère en de Drac, omringd door de Alpen. De oude stad bewaart Romeinse wortels, het voormalige Parlement van de Dauphiné en de geschiedenis van het fort Bastille.",
    "support": "De kaart voert door het historische centrum, langs de kathedraal en het voormalige parlementsgebouw naar het dalstation van de kabelbaan naar de Bastille.",
    "cta": "Ontdek Grenoble op de kaart",
    "storyTitle": "Van Romeins Cularo tot de hoofdstad van de Alpen",
    "factLabel": "Wist je dat?",
    "fact": "De kabelbaan van Grenoble naar de Bastille opende in 1934 en behoorde tot de eerste stedelijke kabelbanen ter wereld.",
    "imageAlt": "Grenoble en de omliggende Alpenmassieven gezien vanaf het fort Bastille",
    "back": "Terug naar Auvergne-Rhône-Alpes",
    "story": "In de Romeinse tijd heette Grenoble Cularo en lag het bij een belangrijke oversteek van de Isère. In de vierde eeuw kreeg de stad de naam Gratianopolis, naar keizer Gratianus; daaruit ontwikkelde zich geleidelijk de naam Grenoble. In de elfde eeuw werd het de zetel van de graven van Albon en het centrum van de Dauphiné. In 1349 kwam het gebied bij de Franse kroon, terwijl de titel Dauphin de traditionele naam voor de troonopvolger bleef. De oude stad herinnert aan deze geschiedenis met de kathedraal Notre-Dame, smalle straten en het voormalige Palais du Parlement, waar het parlement van de Dauphiné bijeenkwam. Boven de stad ligt op een rotsachtige uitloper het fort Bastille. De huidige militaire versterkingen werden tussen 1823 en 1848 gebouwd naar plannen van generaal Haxo om de toegangswegen vanuit het Chartreuse-massief te beschermen. Sinds 1934 verbindt een kabelbaan het centrum met het fort; deze werd een bekend symbool van Grenoble en behoort tot de eerste stedelijke kabelbanen ter wereld. Vanuit de cabines en vanaf de uitzichtterrassen kijk je over rivieren en daken naar de bergketens Vercors, Chartreuse en Belledonne. Grenoble verbindt zo de geschiedenis van een voormalig vorstendom met het dynamische leven van een universiteitsstad midden in de Alpen."
  }
}
const style="\n@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');\n:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}\n@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}\n@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n"

export async function onRequestGet({params}){
  const lang=SUPPORTED.includes(params.lang)?params.lang:'en'
  const t=T[lang]
  const cityName=t.title.split(' – ')[0]
  const canonical=SITE+'/'+lang+SLUG
  const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('')
  const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('')
  const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'image':PHOTO.src,'containedInPlace':{'@type':'AdministrativeArea','name':t.region+', '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':t.region,'addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}]}
  const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">'+esc(cityName)+'</span></div></div>'
  const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
  const html=`<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${esc(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head>
<body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><div class="hero-action"><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>
<section class="explore">${discovery}</section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`
  return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}

export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
