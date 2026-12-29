import regionRegistry from '../../../data/geography/regions.json' with { type: 'json' }
import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/slovenia/podravska'
const REGION_ID = 'si-podravska'
const CENTER = { lat: 46.55, lon: 15.65, zoom: 9 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION = regionRegistry.regions.find(region => region.id === REGION_ID)

const LANGS = {
  "cs": {
    "locale": "cs_SI",
    "name": "Podravsko",
    "title": "Podravsko – řeka Dráva, Maribor, Ptuj a vinařské kopce Slovinska | Europe Explorer",
    "description": "Objevte Podravsko na severovýchodě Slovinska: řeku Drávu, Maribor a Ptuj, historická města, vinice Slovenských goric i zelené svahy Pohorje a Haloze.",
    "kicker": "Slovinská krajina Drávy mezi městy, vinicemi a zelenými kopci",
    "hook": "Podravsko leží na severovýchodě Slovinska a jeho krajinu spojuje řeka Dráva, která protéká městským centrem Mariboru a pokračuje směrem k historickému Ptuji. Statistický region zahrnuje 2 170 km² a 41 obcí; vedle dvou městských center se rozprostírá Dravsko-ptujská rovina, zvlněné Slovinské gorice, vinařské svahy Haloze a lesnaté Pohorje s oblastí Kozjaku. V údolí a na rovinách se soustředí města, doprava a každodenní život, zatímco kopcovitá krajina nabízí vesnice, vinice, turistické trasy a výhledy. Podravsko tak spojuje živou městskou kulturu s venkovským a přírodním charakterem východního Slovinska.",
    "scope": "Podravský statistický region má 2 170 km² a 41 obcí. Mapa se zaměřuje na Maribor, Ptuj, Drávu, Slovinské gorice, Pohorje a Haloze.",
    "cta": "Prozkoumat Podravsko na mapě",
    "areasHeading": "Čtyři krajinné oblasti Podravska",
    "areasIntro": "Od městského koridoru podél Drávy po vinice a lesnaté kopce se region mění v krátkých vzdálenostech.",
    "placesHeading": "Města a místa k objevování",
    "placesIntro": "Přehled bude propojovat samostatné průvodce Europe Exploreru, jakmile budou jednotlivé stránky dokončené.",
    "emptyPlaces": "Městské a místní průvodce Podravskem se budou postupně doplňovat po dokončení vlastních landing pages.",
    "back": "Zpět na průvodce Slovinskem",
    "tag": "PODRAVSKO · SLOVINSKO",
    "areas": [
      [
        "Maribor a údolí Drávy",
        "Největší městské centrum regionu leží na Drávě pod Pohorjem a propojuje historické jádro, nábřeží, městský život a zelené zázemí."
      ],
      [
        "Ptuj a Dravsko-ptujská rovina",
        "Ptuj patří k nejstarším slovinským městům; hrad nad centrem, řeka a široká rovina vytvářejí historickou i zemědělskou osu regionu."
      ],
      [
        "Slovinské gorice a vinařská krajina",
        "Mírné hřebeny a rozptýlené vesnice mezi Mariborem a Ptuji formují tradiční vinohradnickou oblast s vyhlídkami a venkovskými cestami."
      ],
      [
        "Pohorje, Kozjak a Haloze",
        "Lesnaté svahy Pohorje a Kozjaku i zvlněné Haloze přinášejí pěší trasy, přírodu, menší sídla a klidnější krajinu mimo hlavní údolí."
      ]
    ]
  },
  "de": {
    "locale": "de_SI",
    "name": "Podravska-Region",
    "title": "Podravska-Region – Drau, Maribor, Ptuj und Weinberge Sloweniens | Europe Explorer",
    "description": "Entdecken Sie Podravska im Nordosten Sloweniens: die Drau, Maribor und Ptuj, historische Städte, Weinberge der Slovenske gorice und die grünen Hänge von Pohorje und Haloze.",
    "kicker": "Sloweniens Drau-Landschaft zwischen Städten, Weinbergen und grünen Hügeln",
    "hook": "Podravska liegt im Nordosten Sloweniens und wird von der Drau geprägt, die durch das Stadtzentrum von Maribor fließt und weiter in Richtung des historischen Ptuj führt. Die statistische Region umfasst 2.170 km² und 41 Gemeinden. Neben den beiden städtischen Zentren liegen hier die Dravsko-ptujska Ebene, die sanften Hügel der Slovenske gorice, die Weinberge von Haloze sowie das bewaldete Pohorje und der Kozjak. Im Tal und auf den Ebenen konzentrieren sich Städte, Verkehr und Alltag; die hügelige Landschaft bietet dagegen Dörfer, Weinberge, Wanderwege und Aussichtspunkte. Podravska verbindet so lebendige Stadtkultur mit ländlicher und naturnaher Seite Ostsloweniens.",
    "scope": "Die statistische Region Podravska umfasst 2.170 km² und 41 Gemeinden. Die Karte konzentriert sich auf Maribor, Ptuj, die Drau, Slovenske gorice, Pohorje und Haloze.",
    "cta": "Podravska auf der Karte entdecken",
    "areasHeading": "Vier Landschaften von Podravska",
    "areasIntro": "Vom städtischen Drau-Korridor bis zu Weinbergen und bewaldeten Hügeln verändert sich die Region auf kurzen Wegen.",
    "placesHeading": "Städte und Orte zum Entdecken",
    "placesIntro": "Hier werden eigenständige Europe-Explorer-Führer verlinkt, sobald die jeweiligen Seiten fertiggestellt sind.",
    "emptyPlaces": "Stadt- und Ortsführer für Podravska werden nach Fertigstellung ihrer eigenen Landingpages schrittweise ergänzt.",
    "back": "Zurück zum Slowenien-Reiseführer",
    "tag": "PODRAVSKA · SLOWENIEN",
    "areas": [
      [
        "Maribor und das Drautal",
        "Das größte städtische Zentrum der Region liegt an der Drau unterhalb des Pohorje und verbindet Altstadt, Flussufer, urbanes Leben und grüne Umgebung."
      ],
      [
        "Ptuj und die Dravsko-ptujska Ebene",
        "Ptuj zählt zu Sloweniens ältesten Städten; die Burg über dem Zentrum, der Fluss und die weite Ebene bilden eine historische und landwirtschaftliche Achse."
      ],
      [
        "Slovenske gorice und Weinlandschaft",
        "Sanfte Hügel und verstreute Dörfer zwischen Maribor und Ptuj prägen ein traditionelles Weinbaugebiet mit Aussichtspunkten und Landwegen."
      ],
      [
        "Pohorje, Kozjak und Haloze",
        "Bewaldete Hänge von Pohorje und Kozjak sowie die hügelige Landschaft von Haloze bieten Wanderwege, Natur, kleine Orte und ruhigere Gegenden abseits des Haupttals."
      ]
    ]
  },
  "en": {
    "locale": "en_SI",
    "name": "Podravska Region",
    "title": "Podravska Region – the Drava, Maribor, Ptuj and Slovenia’s vineyard hills | Europe Explorer",
    "description": "Explore Podravska in northeastern Slovenia: the Drava River, Maribor and Ptuj, historic towns, Slovenske gorice vineyards and the green slopes of Pohorje and Haloze.",
    "kicker": "Slovenia’s Drava country of towns, vineyards and green hills",
    "hook": "Podravska lies in northeastern Slovenia, shaped by the Drava River as it flows through central Maribor and continues towards historic Ptuj. The statistical region covers 2,170 km² and includes 41 municipalities. Alongside its two urban centres are the Dravsko-ptujska plain, the rolling Slovenske gorice hills, the vineyards of Haloze and the wooded Pohorje range and Kozjak. Towns, transport and everyday life gather in the valley and plains, while the hill country offers villages, vineyards, walking routes and wide views. Podravska brings lively urban culture together with the rural and natural character of eastern Slovenia.",
    "scope": "The Podravska statistical region covers 2,170 km² and includes 41 municipalities. The map focuses on Maribor, Ptuj, the Drava, Slovenske gorice, Pohorje and Haloze.",
    "cta": "Explore Podravska on the map",
    "areasHeading": "Four landscapes of Podravska",
    "areasIntro": "From the urban Drava corridor to vineyards and wooded hills, the region changes character over short distances.",
    "placesHeading": "Towns and places to discover",
    "placesIntro": "This directory will link to Europe Explorer guides as individual destination pages are completed.",
    "emptyPlaces": "Podravska town and place guides will be added progressively after their individual landing pages are finished.",
    "back": "Back to the Slovenia guide",
    "tag": "PODRAVSKA · SLOVENIA",
    "areas": [
      [
        "Maribor and the Drava valley",
        "The region’s largest urban centre sits on the Drava below Pohorje, combining a historic core, riverfront, city life and a green hinterland."
      ],
      [
        "Ptuj and the Dravsko-ptujska plain",
        "Ptuj is among Slovenia’s oldest towns; its hilltop castle, river and broad plain form a historic and agricultural axis of the region."
      ],
      [
        "Slovenske gorice and wine country",
        "Gentle ridges and scattered villages between Maribor and Ptuj shape a traditional wine-growing area with viewpoints and rural lanes."
      ],
      [
        "Pohorje, Kozjak and Haloze",
        "Wooded slopes of Pohorje and Kozjak, together with the rolling Haloze hills, offer walking routes, nature, small settlements and quieter landscapes beyond the main valley."
      ]
    ]
  },
  "es": {
    "locale": "es_SI",
    "name": "Región de Podravska",
    "title": "Región de Podravska – el Drava, Maribor, Ptuj y las colinas vinícolas de Eslovenia | Europe Explorer",
    "description": "Descubre Podravska, al noreste de Eslovenia: el río Drava, Maribor y Ptuj, ciudades históricas, viñedos de Slovenske gorice y las laderas verdes de Pohorje y Haloze.",
    "kicker": "La región eslovena del Drava entre ciudades, viñedos y colinas verdes",
    "hook": "Podravska se encuentra en el noreste de Eslovenia y su paisaje está marcado por el río Drava, que atraviesa el centro de Maribor y continúa hacia la histórica Ptuj. La región estadística ocupa 2.170 km² y comprende 41 municipios. Junto a sus dos centros urbanos se extienden la llanura de Dravsko-ptujska, las suaves colinas de Slovenske gorice, los viñedos de Haloze y las zonas boscosas de Pohorje y Kozjak. En el valle y las llanuras se concentran las ciudades, el transporte y la vida cotidiana; las colinas ofrecen pueblos, viñedos, rutas de senderismo y miradores. Podravska reúne así una cultura urbana dinámica con el carácter rural y natural del este esloveno.",
    "scope": "La región estadística de Podravska ocupa 2.170 km² y comprende 41 municipios. El mapa se centra en Maribor, Ptuj, el Drava, Slovenske gorice, Pohorje y Haloze.",
    "cta": "Explorar Podravska en el mapa",
    "areasHeading": "Cuatro paisajes de Podravska",
    "areasIntro": "Desde el corredor urbano del Drava hasta los viñedos y las colinas boscosas, el paisaje cambia en distancias cortas.",
    "placesHeading": "Ciudades y lugares por descubrir",
    "placesIntro": "El directorio enlazará con guías propias de Europe Explorer a medida que se completen las páginas de cada destino.",
    "emptyPlaces": "Las guías de ciudades y lugares de Podravska se añadirán gradualmente al terminar sus landing pages individuales.",
    "back": "Volver a la guía de Eslovenia",
    "tag": "PODRAVSKA · ESLOVENIA",
    "areas": [
      [
        "Maribor y el valle del Drava",
        "El mayor centro urbano de la región se encuentra junto al Drava, bajo Pohorje, y combina casco histórico, ribera, vida urbana y un entorno verde."
      ],
      [
        "Ptuj y la llanura de Dravsko-ptujska",
        "Ptuj es una de las ciudades más antiguas de Eslovenia; su castillo sobre el centro, el río y la amplia llanura forman un eje histórico y agrícola."
      ],
      [
        "Slovenske gorice y paisajes vinícolas",
        "Lomas suaves y pueblos dispersos entre Maribor y Ptuj definen una zona vitícola tradicional con miradores y caminos rurales."
      ],
      [
        "Pohorje, Kozjak y Haloze",
        "Las laderas boscosas de Pohorje y Kozjak y las colinas onduladas de Haloze ofrecen rutas a pie, naturaleza, pequeñas localidades y paisajes tranquilos fuera del valle principal."
      ]
    ]
  },
  "fr": {
    "locale": "fr_SI",
    "name": "Région de Podravska",
    "title": "Région de Podravska – la Drava, Maribor, Ptuj et les collines viticoles slovènes | Europe Explorer",
    "description": "Découvrez Podravska, au nord-est de la Slovénie : la Drava, Maribor et Ptuj, les villes historiques, les vignobles de Slovenske gorice et les versants verts de Pohorje et Haloze.",
    "kicker": "Le pays slovène de la Drava entre villes, vignobles et collines verdoyantes",
    "hook": "Podravska se situe au nord-est de la Slovénie et son paysage est marqué par la Drava, qui traverse le centre de Maribor avant de poursuivre vers la ville historique de Ptuj. La région statistique couvre 2 170 km² et comprend 41 communes. À côté de ses deux centres urbains s’étendent la plaine de Dravsko-ptujska, les collines douces de Slovenske gorice, les vignobles de Haloze ainsi que les forêts de Pohorje et de Kozjak. Les villes, les transports et la vie quotidienne se concentrent dans la vallée et les plaines, tandis que les collines offrent villages, vignobles, sentiers et panoramas. Podravska associe ainsi une culture urbaine vivante au caractère rural et naturel de l’est slovène.",
    "scope": "La région statistique de Podravska couvre 2 170 km² et compte 41 communes. La carte se concentre sur Maribor, Ptuj, la Drava, Slovenske gorice, Pohorje et Haloze.",
    "cta": "Explorer Podravska sur la carte",
    "areasHeading": "Quatre paysages de Podravska",
    "areasIntro": "Du corridor urbain de la Drava aux vignobles et aux collines boisées, les paysages changent rapidement.",
    "placesHeading": "Villes et lieux à découvrir",
    "placesIntro": "Cet annuaire renverra vers les guides Europe Explorer dès que les pages propres à chaque destination seront achevées.",
    "emptyPlaces": "Les guides des villes et lieux de Podravska seront ajoutés progressivement après la réalisation de leurs landing pages individuelles.",
    "back": "Retour au guide de Slovénie",
    "tag": "PODRAVSKA · SLOVÉNIE",
    "areas": [
      [
        "Maribor et la vallée de la Drava",
        "Le plus grand centre urbain de la région se trouve sur la Drava, au pied de Pohorje, entre centre historique, quais, vie citadine et environnement vert."
      ],
      [
        "Ptuj et la plaine de Dravsko-ptujska",
        "Ptuj compte parmi les plus anciennes villes slovènes ; son château dominant le centre, la rivière et la vaste plaine forment un axe historique et agricole."
      ],
      [
        "Slovenske gorice et vignobles",
        "Des collines douces et des villages dispersés entre Maribor et Ptuj dessinent un terroir viticole traditionnel avec belvédères et chemins ruraux."
      ],
      [
        "Pohorje, Kozjak et Haloze",
        "Les versants boisés de Pohorje et Kozjak ainsi que les collines de Haloze offrent sentiers, nature, petits villages et paysages paisibles à l’écart de la vallée principale."
      ]
    ]
  },
  "it": {
    "locale": "it_SI",
    "name": "Regione Podravska",
    "title": "Regione Podravska – Drava, Maribor, Ptuj e colline vitate slovene | Europe Explorer",
    "description": "Scopri Podravska, nella Slovenia nord-orientale: il fiume Drava, Maribor e Ptuj, città storiche, vigneti di Slovenske gorice e i pendii verdi di Pohorje e Haloze.",
    "kicker": "La regione slovena della Drava tra città, vigneti e colline verdi",
    "hook": "Podravska si trova nella Slovenia nord-orientale e il suo paesaggio è segnato dalla Drava, che attraversa il centro di Maribor e prosegue verso la storica Ptuj. La regione statistica copre 2.170 km² e comprende 41 comuni. Accanto ai due centri urbani si estendono la pianura Dravsko-ptujska, le dolci colline di Slovenske gorice, i vigneti di Haloze e i boschi di Pohorje e Kozjak. Nella valle e nelle pianure si concentrano città, trasporti e vita quotidiana; le colline offrono invece villaggi, vigneti, sentieri e panorami. Podravska unisce così una vivace cultura urbana al carattere rurale e naturale della Slovenia orientale.",
    "scope": "La regione statistica di Podravska copre 2.170 km² e comprende 41 comuni. La mappa si concentra su Maribor, Ptuj, la Drava, Slovenske gorice, Pohorje e Haloze.",
    "cta": "Esplora Podravska sulla mappa",
    "areasHeading": "Quattro paesaggi di Podravska",
    "areasIntro": "Dal corridoio urbano della Drava ai vigneti e alle colline boscose, il paesaggio cambia in brevi distanze.",
    "placesHeading": "Città e luoghi da scoprire",
    "placesIntro": "L’elenco collegherà le guide di Europe Explorer man mano che saranno completate le singole pagine delle destinazioni.",
    "emptyPlaces": "Le guide delle città e dei luoghi di Podravska saranno aggiunte gradualmente al termine delle rispettive landing page.",
    "back": "Torna alla guida della Slovenia",
    "tag": "PODRAVSKA · SLOVENIA",
    "areas": [
      [
        "Maribor e la valle della Drava",
        "Il maggiore centro urbano della regione sorge sulla Drava ai piedi di Pohorje e unisce centro storico, lungofiume, vita cittadina e verde hinterland."
      ],
      [
        "Ptuj e la pianura Dravsko-ptujska",
        "Ptuj è una delle città più antiche della Slovenia; il castello sopra il centro, il fiume e l’ampia pianura formano un asse storico e agricolo."
      ],
      [
        "Slovenske gorice e vigneti",
        "Dolci dorsali e villaggi sparsi tra Maribor e Ptuj caratterizzano una tradizionale area vitivinicola con punti panoramici e strade rurali."
      ],
      [
        "Pohorje, Kozjak e Haloze",
        "I pendii boscosi di Pohorje e Kozjak e le colline di Haloze offrono sentieri, natura, piccoli centri e paesaggi tranquilli lontani dalla valle principale."
      ]
    ]
  },
  "nl": {
    "locale": "nl_SI",
    "name": "Podravska-regio",
    "title": "Podravska-regio – de Drava, Maribor, Ptuj en Sloveense wijnheuvels | Europe Explorer",
    "description": "Ontdek Podravska in het noordoosten van Slovenië: de Drava, Maribor en Ptuj, historische steden, wijngaarden van Slovenske gorice en de groene hellingen van Pohorje en Haloze.",
    "kicker": "Het Sloveense Dravagebied tussen steden, wijngaarden en groene heuvels",
    "hook": "Podravska ligt in het noordoosten van Slovenië en wordt gevormd door de Drava, die door het centrum van Maribor stroomt en verder richting het historische Ptuj loopt. De statistische regio beslaat 2.170 km² en omvat 41 gemeenten. Naast de twee stedelijke centra liggen de Dravsko-ptujska-vlakte, de glooiende heuvels van Slovenske gorice, de wijngaarden van Haloze en de beboste gebieden van Pohorje en Kozjak. Steden, verkeer en dagelijks leven concentreren zich in de vallei en op de vlaktes; de heuvels bieden dorpen, wijngaarden, wandelroutes en uitzichten. Podravska combineert zo levendige stadscultuur met het landelijke en natuurlijke karakter van oostelijk Slovenië.",
    "scope": "De statistische regio Podravska beslaat 2.170 km² en omvat 41 gemeenten. De kaart richt zich op Maribor, Ptuj, de Drava, Slovenske gorice, Pohorje en Haloze.",
    "cta": "Ontdek Podravska op de kaart",
    "areasHeading": "Vier landschappen van Podravska",
    "areasIntro": "Van de stedelijke Drava-corridor tot wijngaarden en beboste heuvels verandert het landschap binnen korte afstanden.",
    "placesHeading": "Steden en plekken om te ontdekken",
    "placesIntro": "Deze gids zal linken naar Europe Explorer-pagina’s zodra de afzonderlijke bestemmingspagina’s zijn afgerond.",
    "emptyPlaces": "Gidsen voor steden en plekken in Podravska worden stapsgewijs toegevoegd zodra hun eigen landingspagina’s gereed zijn.",
    "back": "Terug naar de Slovenië-gids",
    "tag": "PODRAVSKA · SLOVENIË",
    "areas": [
      [
        "Maribor en de Dravavallei",
        "Het grootste stedelijke centrum van de regio ligt aan de Drava onder Pohorje en combineert een historische kern, rivieroevers, stadsleven en een groene omgeving."
      ],
      [
        "Ptuj en de Dravsko-ptujska-vlakte",
        "Ptuj behoort tot de oudste steden van Slovenië; het kasteel boven het centrum, de rivier en de brede vlakte vormen een historische en agrarische as."
      ],
      [
        "Slovenske gorice en wijnland",
        "Glooiende heuvelruggen en verspreide dorpen tussen Maribor en Ptuj vormen een traditioneel wijngebied met uitzichtpunten en landelijke wegen."
      ],
      [
        "Pohorje, Kozjak en Haloze",
        "De beboste hellingen van Pohorje en Kozjak en de glooiende heuvels van Haloze bieden wandelroutes, natuur, kleine plaatsen en rustige landschappen buiten de hoofdvallei."
      ]
    ]
  }
}

const PLACE_DESCRIPTIONS = {}}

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
