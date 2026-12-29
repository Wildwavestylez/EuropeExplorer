import regionRegistry from '../../../data/geography/regions.json' with { type: 'json' }
import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/slovenia/pomurska'
const REGION_ID = 'si-pomurska'
const CENTER = { lat: 46.65, lon: 16.15, zoom: 9 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION = regionRegistry.regions.find(region => region.id === REGION_ID)

const LANGS = {
  "cs": {
    "locale": "cs_SI",
    "name": "Pomursko",
    "title": "Pomursko – řeka Mura, termální prameny a panonská krajina | Europe Explorer",
    "description": "Objevte Pomursko na severovýchodě Slovinska: řeku Muru, roviny Prekmurje, zelené kopce Gorička, vinice Jeruzalema a termální lázně.",
    "kicker": "Panonský kout Slovinska mezi řekou, vinicemi a termálními prameny",
    "hook": "Pomursko leží na severovýchodním okraji Slovinska, kde se krajina otevírá do panonských rovin a podél řeky Mury. Statistický region spojuje Prekmurje na sever od řeky s oblastí Prlekija na jihu; mezi nimi se střídají úrodná pole, mokřady, mírné kopce Gorička a vinice Jeruzalema. Region je známý termálními a minerálními prameny, malými městy, tradičními vesnicemi i kulturními vlivy sousedního Maďarska. Je to klidnější část země, která nabízí jinou tvář Slovinska než alpské hory a jadranské pobřeží.",
    "scope": "Pomurský statistický region má 1 336 km² a tvoří jej 27 obcí. Mapa otevírá severovýchod Slovinska kolem Murské Soboty, Mury, Gorička a Lendavských i jeruzalémských vinic.",
    "cta": "Prozkoumat Pomursko na mapě",
    "areasHeading": "Čtyři krajinné tváře Pomurska",
    "areasIntro": "Od širokých rovin podél Mury po zvlněné vinice a termální místa se region mění v krátkých vzdálenostech",
    "placesHeading": "Města a místa k objevování",
    "placesIntro": "Přehled bude propojovat samostatné průvodce Europe Exploreru, jakmile budou jednotlivé stránky dokončené.",
    "emptyPlaces": "Městské a místní průvodce Pomurskem se budou postupně doplňovat po dokončení vlastních landing pages.",
    "back": "Zpět na průvodce Slovinskem",
    "tag": "POMURSKO · SLOVINSKO",
    "areas": [
      [
        "Prekmurje a roviny Mury",
        "Rozlehlá zemědělská krajina na sever od řeky, s mokřady, vesnicemi, Murskou Sobotou a tradičními místními chutěmi."
      ],
      [
        "Goričko a hrad Grad",
        "Mírně zvlněné severní kopce, lesy a chráněná krajina Goričko; výraznou historickou dominantou je hrad Grad."
      ],
      [
        "Lendavské a jeruzalémské vinice",
        "Východní a jižní svahy přecházejí do vinařské krajiny, vyhlídek, malých sklepů a venkovských cest."
      ],
      [
        "Mura, lázně a prameny",
        "Řeka Mura propojuje krajinu s termálními a minerálními prameny v Moravských Toplicích, Radenci, Banovci a Lendavě."
      ]
    ]
  },
  "de": {
    "locale": "de_SI",
    "name": "Pomurska-Region",
    "title": "Pomurska-Region – Mur, Thermalquellen und pannonische Landschaft | Europe Explorer",
    "description": "Entdecken Sie Pomurska im Nordosten Sloweniens: die Mur, die Ebene von Prekmurje, die Hügel von Goričko, Weinberge und Thermalbäder.",
    "kicker": "Pannonischer Winkel Sloweniens zwischen Fluss, Weinbergen und Thermalquellen",
    "hook": "Pomurska liegt am nordöstlichen Rand Sloweniens, wo sich das Land in die pannonischen Ebenen und entlang der Mur öffnet. Die statistische Region verbindet Prekmurje nördlich des Flusses mit Prlekija im Süden; dazwischen wechseln fruchtbare Felder, Feuchtgebiete, sanfte Hügel von Goričko und die Weinberge von Jeruzalem. Bekannt ist die Region für Thermal- und Mineralquellen, kleine Städte, traditionelle Dörfer und kulturelle Einflüsse des benachbarten Ungarn. Sie zeigt eine ruhigere Seite Sloweniens, fern der alpinen Berge und der Adriaküste.",
    "scope": "Die statistische Region Pomurska umfasst 1.336 km² und 27 Gemeinden. Die Karte öffnet den Nordosten Sloweniens rund um Murska Sobota, die Mur, Goričko und die Weinlandschaften von Lendava und Jeruzalem.",
    "cta": "Pomurska auf der Karte entdecken",
    "areasHeading": "Vier Landschaften von Pomurska",
    "areasIntro": "Von den weiten Ebenen an der Mur bis zu sanften Weinbergen und Thermalorten verändert sich die Region auf kurzen Wegen.",
    "placesHeading": "Städte und Orte zum Entdecken",
    "placesIntro": "Hier werden eigenständige Europe-Explorer-Führer verlinkt, sobald die jeweiligen Seiten fertiggestellt sind.",
    "emptyPlaces": "Stadt- und Ortsführer für Pomurska werden nach Fertigstellung ihrer eigenen Landingpages schrittweise ergänzt.",
    "back": "Zurück zum Slowenien-Reiseführer",
    "tag": "POMURSKA · SLOWENIEN",
    "areas": [
      [
        "Prekmurje und die Mur-Ebene",
        "Weite Agrarlandschaft nördlich des Flusses mit Feuchtgebieten, Dörfern, Murska Sobota und regionaler Küche."
      ],
      [
        "Goričko und Schloss Grad",
        "Sanfte nördliche Hügel, Wälder und das Landschaftsschutzgebiet Goričko; Schloss Grad ist ein markantes historisches Wahrzeichen."
      ],
      [
        "Weinberge von Lendava und Jeruzalem",
        "Die östlichen und südlichen Hänge gehen in Weinlandschaften mit Aussichtspunkten, kleinen Kellern und ländlichen Wegen über."
      ],
      [
        "Mur, Thermen und Quellen",
        "Die Mur verbindet die Landschaft mit Thermal- und Mineralquellen in Moravske Toplice, Radenci, Banovci und Lendava."
      ]
    ]
  },
  "en": {
    "locale": "en_SI",
    "name": "Pomurska Region",
    "title": "Pomurska Region – the Mura River, thermal springs and Pannonian landscapes | Europe Explorer",
    "description": "Explore Pomurska in northeastern Slovenia: the Mura River, Prekmurje plains, Goričko hills, Jeruzalem vineyards and thermal spas.",
    "kicker": "Slovenia’s Pannonian corner of rivers, vineyards and thermal springs",
    "hook": "Pomurska lies on Slovenia’s northeastern edge, where the landscape opens into Pannonian plains and follows the Mura River. The statistical region brings together Prekmurje north of the river and Prlekija to the south, with fertile fields, wetlands, the gentle hills of Goričko and the vineyards around Jeruzalem in between. It is known for thermal and mineral springs, small towns, traditional villages and cultural influences from neighbouring Hungary. This quieter part of the country offers a different Slovenia from the Alpine mountains and Adriatic coast.",
    "scope": "The Pomurska statistical region covers 1,336 km² and includes 27 municipalities. The map opens northeastern Slovenia around Murska Sobota, the Mura, Goričko and the Lendava and Jeruzalem wine hills.",
    "cta": "Explore Pomurska on the map",
    "areasHeading": "Four landscapes of Pomurska",
    "areasIntro": "From broad river plains to rolling vineyards and thermal towns, the region changes character over short distances.",
    "placesHeading": "Towns and places to discover",
    "placesIntro": "This directory will link to Europe Explorer guides as individual destination pages are completed.",
    "emptyPlaces": "Pomurska town and place guides will be added progressively after their individual landing pages are finished.",
    "back": "Back to the Slovenia guide",
    "tag": "POMURSKA · SLOVENIA",
    "areas": [
      [
        "Prekmurje and the Mura plains",
        "Broad agricultural landscapes north of the river, with wetlands, villages, Murska Sobota and local food traditions."
      ],
      [
        "Goričko and Grad Castle",
        "Gentle northern hills, forests and the Goričko Landscape Park, with Grad Castle as a striking historic landmark."
      ],
      [
        "Lendava and Jeruzalem vineyards",
        "Eastern and southern slopes unfold into wine country, viewpoints, small cellars and rural lanes."
      ],
      [
        "The Mura, spas and springs",
        "The river connects the landscape with thermal and mineral springs at Moravske Toplice, Radenci, Banovci and Lendava."
      ]
    ]
  },
  "es": {
    "locale": "es_SI",
    "name": "Región de Pomurska",
    "title": "Región de Pomurska – el río Mura, aguas termales y paisaje panónico | Europe Explorer",
    "description": "Descubre Pomurska, al noreste de Eslovenia: el río Mura, las llanuras de Prekmurje, las colinas de Goričko, viñedos y balnearios termales.",
    "kicker": "El rincón panónico de Eslovenia entre ríos, viñedos y aguas termales",
    "hook": "Pomurska se encuentra en el extremo nororiental de Eslovenia, donde el paisaje se abre hacia las llanuras panónicas y sigue el curso del río Mura. La región estadística reúne Prekmurje, al norte del río, y Prlekija, al sur; entre ambas aparecen campos fértiles, humedales, las suaves colinas de Goričko y los viñedos de Jeruzalem. Es conocida por sus manantiales termales y minerales, pequeñas ciudades, pueblos tradicionales e influencias culturales de la vecina Hungría. Esta zona más tranquila muestra una Eslovenia distinta de las montañas alpinas y la costa adriática.",
    "scope": "La región estadística de Pomurska ocupa 1.336 km² y comprende 27 municipios. El mapa abre el noreste esloveno alrededor de Murska Sobota, el Mura, Goričko y los viñedos de Lendava y Jeruzalem.",
    "cta": "Explorar Pomurska en el mapa",
    "areasHeading": "Cuatro paisajes de Pomurska",
    "areasIntro": "Desde las amplias llanuras fluviales hasta los viñedos ondulados y los balnearios, el paisaje cambia en distancias cortas.",
    "placesHeading": "Ciudades y lugares por descubrir",
    "placesIntro": "El directorio enlazará con guías propias de Europe Explorer a medida que se completen las páginas de cada destino.",
    "emptyPlaces": "Las guías de ciudades y lugares de Pomurska se añadirán gradualmente al terminar sus landing pages individuales.",
    "back": "Volver a la guía de Eslovenia",
    "tag": "POMURSKA · ESLOVENIA",
    "areas": [
      [
        "Prekmurje y las llanuras del Mura",
        "Amplia zona agrícola al norte del río, con humedales, pueblos, Murska Sobota y tradiciones gastronómicas locales."
      ],
      [
        "Goričko y el castillo de Grad",
        "Colinas suaves del norte, bosques y el parque paisajístico de Goričko; el castillo de Grad destaca como monumento histórico."
      ],
      [
        "Viñedos de Lendava y Jeruzalem",
        "Las laderas orientales y meridionales se convierten en paisajes vinícolas, miradores, pequeñas bodegas y caminos rurales."
      ],
      [
        "El Mura, termas y manantiales",
        "El río conecta el paisaje con fuentes termales y minerales en Moravske Toplice, Radenci, Banovci y Lendava."
      ]
    ]
  },
  "fr": {
    "locale": "fr_SI",
    "name": "Région de Pomurska",
    "title": "Région de Pomurska – la rivière Mura, sources thermales et paysage pannonien | Europe Explorer",
    "description": "Découvrez Pomurska, au nord-est de la Slovénie : la Mura, les plaines de Prekmurje, les collines de Goričko, les vignobles et les thermes.",
    "kicker": "Le coin pannonien de la Slovénie entre rivière, vignobles et sources thermales",
    "hook": "Pomurska se trouve à l’extrémité nord-est de la Slovénie, là où le paysage s’ouvre sur les plaines pannoniennes et suit la rivière Mura. La région statistique réunit Prekmurje, au nord du cours d’eau, et Prlekija au sud ; entre les deux se succèdent champs fertiles, zones humides, collines douces de Goričko et vignobles de Jeruzalem. Elle est connue pour ses sources thermales et minérales, ses petites villes, ses villages traditionnels et les influences culturelles de la Hongrie voisine. Cette partie plus paisible révèle une Slovénie différente des montagnes alpines et du littoral adriatique.",
    "scope": "La région statistique de Pomurska couvre 1 336 km² et comprend 27 communes. La carte présente le nord-est slovène autour de Murska Sobota, de la Mura, de Goričko et des vignobles de Lendava et Jeruzalem.",
    "cta": "Explorer Pomurska sur la carte",
    "areasHeading": "Quatre paysages de Pomurska",
    "areasIntro": "Des vastes plaines fluviales aux collines viticoles et aux villes thermales, les paysages changent rapidement.",
    "placesHeading": "Villes et lieux à découvrir",
    "placesIntro": "Cet annuaire renverra vers les guides Europe Explorer dès que les pages propres à chaque destination seront achevées.",
    "emptyPlaces": "Les guides des villes et lieux de Pomurska seront ajoutés progressivement après la réalisation de leurs landing pages.",
    "back": "Retour au guide de la Slovénie",
    "tag": "POMURSKA · SLOVÉNIE",
    "areas": [
      [
        "Prekmurje et les plaines de la Mura",
        "Vaste paysage agricole au nord de la rivière, avec zones humides, villages, Murska Sobota et traditions culinaires locales."
      ],
      [
        "Goričko et le château de Grad",
        "Collines douces du nord, forêts et parc paysager de Goričko ; le château de Grad constitue un repère historique remarquable."
      ],
      [
        "Vignobles de Lendava et Jeruzalem",
        "Les versants orientaux et méridionaux s’ouvrent sur des vignobles, points de vue, petits celliers et chemins ruraux."
      ],
      [
        "La Mura, thermes et sources",
        "La rivière relie le paysage aux sources thermales et minérales de Moravske Toplice, Radenci, Banovci et Lendava."
      ]
    ]
  },
  "it": {
    "locale": "it_SI",
    "name": "Regione Pomurska",
    "title": "Regione Pomurska – il fiume Mura, sorgenti termali e paesaggi pannonici | Europe Explorer",
    "description": "Scopri Pomurska nel nord-est della Slovenia: il fiume Mura, le pianure del Prekmurje, le colline di Goričko, vigneti e terme.",
    "kicker": "L’angolo pannonico della Slovenia tra fiumi, vigneti e sorgenti termali",
    "hook": "Pomurska si trova all’estremità nord-orientale della Slovenia, dove il paesaggio si apre nelle pianure pannoniche e segue il fiume Mura. La regione statistica riunisce il Prekmurje a nord del fiume e la Prlekija a sud; tra queste aree si alternano campi fertili, zone umide, le dolci colline di Goričko e i vigneti di Jeruzalem. È conosciuta per le sorgenti termali e minerali, le piccole città, i villaggi tradizionali e le influenze culturali della vicina Ungheria. Questa parte più tranquilla mostra una Slovenia diversa dalle montagne alpine e dalla costa adriatica.",
    "scope": "La regione statistica di Pomurska copre 1.336 km² e comprende 27 comuni. La mappa apre il nord-est sloveno intorno a Murska Sobota, al Mura, a Goričko e ai vigneti di Lendava e Jeruzalem.",
    "cta": "Esplora Pomurska sulla mappa",
    "areasHeading": "Quattro paesaggi di Pomurska",
    "areasIntro": "Dalle ampie pianure fluviali ai vigneti ondulati e alle località termali, il paesaggio cambia in brevi distanze.",
    "placesHeading": "Città e luoghi da scoprire",
    "placesIntro": "Questa directory collegherà le guide Europe Explorer man mano che saranno completate le singole pagine delle destinazioni.",
    "emptyPlaces": "Le guide delle città e dei luoghi di Pomurska saranno aggiunte gradualmente dopo il completamento delle landing page individuali.",
    "back": "Torna alla guida della Slovenia",
    "tag": "POMURSKA · SLOVENIA",
    "areas": [
      [
        "Prekmurje e pianure del Mura",
        "Ampio paesaggio agricolo a nord del fiume, con zone umide, villaggi, Murska Sobota e tradizioni gastronomiche locali."
      ],
      [
        "Goričko e castello di Grad",
        "Dolci colline settentrionali, boschi e parco paesaggistico di Goričko; il castello di Grad è un importante riferimento storico."
      ],
      [
        "Vigneti di Lendava e Jeruzalem",
        "I pendii orientali e meridionali si aprono tra vigneti, punti panoramici, piccole cantine e strade rurali."
      ],
      [
        "Il Mura, terme e sorgenti",
        "Il fiume collega il paesaggio alle sorgenti termali e minerali di Moravske Toplice, Radenci, Banovci e Lendava."
      ]
    ]
  },
  "nl": {
    "locale": "nl_SI",
    "name": "Pomurska-regio",
    "title": "Pomurska-regio – de rivier de Mura, thermale bronnen en het Pannonische landschap | Europe Explorer",
    "description": "Ontdek Pomurska in het noordoosten van Slovenië: de Mura, de vlaktes van Prekmurje, de heuvels van Goričko, wijngaarden en thermale baden.",
    "kicker": "De Pannonische hoek van Slovenië met rivieren, wijngaarden en thermale bronnen",
    "hook": "Pomurska ligt aan de noordoostelijke rand van Slovenië, waar het landschap zich opent naar de Pannonische vlaktes en de rivier de Mura volgt. De statistische regio omvat Prekmurje ten noorden van de rivier en Prlekija in het zuiden; daartussen liggen vruchtbare velden, wetlands, de glooiende heuvels van Goričko en de wijngaarden rond Jeruzalem. De streek staat bekend om thermale en mineraalbronnen, kleine steden, traditionele dorpen en culturele invloeden uit het naburige Hongarije. Dit rustigere deel van het land laat een andere kant van Slovenië zien dan de Alpen en de Adriatische kust.",
    "scope": "De statistische regio Pomurska beslaat 1.336 km² en omvat 27 gemeenten. De kaart opent het noordoosten van Slovenië rond Murska Sobota, de Mura, Goričko en de wijnheuvels van Lendava en Jeruzalem.",
    "cta": "Ontdek Pomurska op de kaart",
    "areasHeading": "Vier landschappen van Pomurska",
    "areasIntro": "Van brede riviervlaktes tot glooiende wijngaarden en thermale plaatsen verandert het landschap binnen korte afstanden.",
    "placesHeading": "Steden en plekken om te ontdekken",
    "placesIntro": "Deze gids zal linken naar Europe Explorer-pagina’s zodra de afzonderlijke bestemmingspagina’s zijn afgerond.",
    "emptyPlaces": "Gidsen voor steden en plekken in Pomurska worden stapsgewijs toegevoegd zodra hun eigen landingspagina’s gereed zijn.",
    "back": "Terug naar de Slovenië-gids",
    "tag": "POMURSKA · SLOVENIË",
    "areas": [
      [
        "Prekmurje en de Mura-vlaktes",
        "Uitgestrekt landbouwgebied ten noorden van de rivier, met wetlands, dorpen, Murska Sobota en lokale eetcultuur."
      ],
      [
        "Goričko en kasteel Grad",
        "Glooiende noordelijke heuvels, bossen en het landschapspark Goričko; kasteel Grad is een opvallend historisch herkenningspunt."
      ],
      [
        "Wijngaarden van Lendava en Jeruzalem",
        "De oostelijke en zuidelijke hellingen lopen over in wijnlandschappen, uitzichtpunten, kleine kelders en landelijke wegen."
      ],
      [
        "De Mura, thermen en bronnen",
        "De rivier verbindt het landschap met thermale en mineraalbronnen in Moravske Toplice, Radenci, Banovci en Lendava."
      ]
    ]
  }
}

const PLACE_DESCRIPTIONS = {}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang) || !REGION) return new Response('Not found', { status: 404 })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const destinations = REGION.destination_ids
    .map(id => destinationRegistry.destinations.find(item => item.id === id))
    .filter(item => item && item.route && item.source_file && item.record_status === 'active' && ['source_implemented', 'published'].includes(item.publication_status))
  const areaCards = t.areas.map(([name, description]) => '<article class="area-card"><h3>' + escapeHtml(name) + '</h3><p>' + escapeHtml(description) + '</p></article>').join('')
  const placeCards = destinations.map(item => '<a class="place-card" href="/' + lang + item.route + '"><span class="place-name">' + escapeHtml(item.localized_names?.[lang] || item.name) + '</span><span class="place-description">' + escapeHtml(item.name === 'Bratislava' ? t.areas[0][1] : (PLACE_DESCRIPTIONS[lang]?.[item.id] || '')) + '</span><span class="card-arrow" aria-hidden="true">↗</span></a>').join('')
  const placesContent = placeCards || '<p class="empty">' + escapeHtml(t.emptyPlaces) + '</p>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'AdministrativeArea', name: t.name, containedInPlace: { '@type': 'Country', name: 'Slovenia' }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: t.name, item: canonical }] }
  ]
  return new Response(`<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}">
<meta name="twitter:card" content="summary">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{position:relative;overflow:hidden;min-height:470px;padding:clamp(54px,8vw,100px) clamp(24px,10vw,160px);display:flex;align-items:center;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.copy{max-width:850px;position:relative;z-index:2}.breadcrumb{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.breadcrumb:before{content:'';width:25px;height:1px;background:#f2a65a}.kicker{margin-top:27px;color:#9aabb7;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:790px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.8;margin:0}.support{font-size:14px;color:#9eafb9;margin-top:18px;line-height:1.7}.hero-action{margin-top:28px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:250px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible,.place-card:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.cta span,.card-arrow{font-size:19px}.art{position:absolute;right:7%;top:50%;transform:translateY(-50%);width:min(31vw,390px);height:300px;opacity:.92}.orb{position:absolute;inset:32px 50px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#42647a,#203b50 58%,#172a3b);box-shadow:inset -20px -12px 35px #0b1724,0 0 65px #294b6144}.grid-lines{position:absolute;inset:0;border-radius:50%;background:repeating-linear-gradient(0deg,transparent 0 27px,#b1c1c51c 28px 29px),repeating-linear-gradient(90deg,transparent 0 27px,#b1c1c51c 28px 29px);transform:rotate(-18deg)}.orbit{position:absolute;left:14px;top:93px;width:360px;height:130px;border:1px solid #e3a35c66;border-radius:50%;transform:rotate(-28deg)}.orbit.two{transform:rotate(34deg);border-color:#8fa9b744}.pin{position:absolute;width:9px;height:9px;border-radius:50%;background:#f2a65a;box-shadow:0 0 0 7px #f2a65a25}.pin.one{top:83px;left:166px}.pin.two{top:153px;left:243px}.pin.three{top:194px;left:112px}.visual-label{position:absolute;color:#d2a36f;font:9px 'DM Mono',monospace;letter-spacing:1px}.visual-label.a{right:0;top:15px}.visual-label.b{left:0;bottom:13px}.content{padding:48px clamp(24px,10vw,160px) 74px}.section-heading{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.section-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 26px;max-width:850px}.area-grid,.place-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.area-card,.place-card{position:relative;display:flex;flex-direction:column;gap:10px;min-height:132px;padding:21px 20px;border:1px solid #2b4052;border-radius:4px;background:#142437;color:#f0eee8;text-decoration:none}.area-card h3{font:600 16px Manrope,sans-serif;margin:0}.area-card p,.place-description{color:#aab7c0;font-size:13px;line-height:1.6;margin:0}.place-card[href]:hover{border-color:#f2a65a;transform:translateY(-2px)}.place-name{font:600 16px Manrope,sans-serif;padding-right:24px}.card-arrow{position:absolute;right:18px;top:18px;color:#f2a65a}.places-section{padding-top:55px}.empty{color:#aab7c0;line-height:1.7;border:1px dashed #34495b;padding:20px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:950px){.art{right:-55px;opacity:.26}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:62px 23px 54px;min-height:0}.hero h1{letter-spacing:-1.8px}.hook{font-size:16px;line-height:1.68}.art{right:-155px;top:52%;opacity:.18}.cta{width:100%;min-width:0}.content{padding:38px 23px 52px}.area-grid,.place-grid{grid-template-columns:1fr}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="copy"><nav class="breadcrumb" aria-label="Breadcrumb"><span aria-current="page">${escapeHtml(t.name)}</span></nav><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(t.name)}</h1><p class="hook">${escapeHtml(t.hook)}</p><p class="support">${escapeHtml(t.scope)}</p><div class="hero-action"><a class="cta" href="/?view=map&amp;country=SI&amp;lat=${CENTER.lat}&amp;lon=${CENTER.lon}&amp;zoom=${CENTER.zoom}&amp;lang=${lang}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><div class="art" aria-hidden="true"><div class="orb"><div class="grid-lines"></div><i class="pin one"></i><i class="pin two"></i><i class="pin three"></i></div><div class="orbit"></div><div class="orbit two"></div><span class="visual-label a">${escapeHtml(t.tag)}</span><span class="visual-label b">${CENTER.lat}° · ${CENTER.lon}°</span></div></section>
<section class="content" aria-labelledby="areas-heading"><h2 class="section-heading" id="areas-heading">${escapeHtml(t.areasHeading)}</h2><p class="section-intro">${escapeHtml(t.areasIntro)}</p><div class="area-grid">${areaCards}</div>
<section class="places-section" aria-labelledby="places-heading"><h2 class="section-heading" id="places-heading">${escapeHtml(t.placesHeading)}</h2><p class="section-intro">${escapeHtml(t.placesIntro)}</p><div class="place-grid">${placesContent}</div></section>
</section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/slovenia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
