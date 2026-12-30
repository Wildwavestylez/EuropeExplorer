import regionRegistry from '../../../data/geography/regions.json' with { type: 'json' }
import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }

const SITE='https://europe-explorer.org'
const SLUG='/places/croatia/zagrebacka-zupanija'
const REGION_ID='hr-zagrebacka-zupanija'
const CENTER={lat:45.75,lon:15.65,zoom:8}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const REGION=regionRegistry.regions.find(region=>region.id===REGION_ID)
const LANGS={
  "cs": {
    "locale": "cs_HR",
    "name": "Zagrebačka županija",
    "title": "Zelené okolí Záhřebu, hrady a města | Europe Explorer",
    "description": "Zelené zázemí Záhřebu mezi řekami, vinicemi a historickými sídly. Zagrebačka županija obklopuje chorvatské hlavní město, ale sama zůstává krajinou menších měst, vesni",
    "kicker": "Zelené zázemí Záhřebu mezi řekami, vinicemi a historickými sídly",
    "hook": "Zagrebačka županija obklopuje chorvatské hlavní město, ale sama zůstává krajinou menších měst, vesnic, vinic a zalesněných návrší. Samobor nabízí barokní centrum a výletní cesty do Samoborského gorja, Zaprešić připomíná šlechtické dědictví okolí Záhřebu. Sávská nížina, přírodní oblasti a historické zámky vytvářejí pestré zázemí metropole.",
    "scope": "Zagrebačka županija obklopuje chorvatské hlavní město, ale sama zůstává krajinou menších měst, vesnic, vinic a zalesněných návrší. Samobor nabízí barokní centrum a výletní cesty do Samoborského gorja, Zaprešić připomíná šlechtické dědictví okolí Záhřebu. Sávská nížina, přírodní oblasti a historické zámky vytvářejí pestré zázemí metropole.",
    "cta": "Prozkoumat Zagrebačku županiju na mapě",
    "areasHeading": "Krajiny župy kolem Záhřebu",
    "areasIntro": "Od kopcovitého Samoborska po sávskou nížinu se region mění v několika výrazných krajinách.",
    "areas": [
      [
        "Samobor a západní kopce",
        "Historické centrum, tradiční cukrářství, ruiny Starého gradu a lesní stezky Samoborského gorja."
      ],
      [
        "Zaprešić a šlechtické dědictví",
        "Zámek Lužnica, parkové areály a historická sídla na západním okraji záhřebské aglomerace."
      ],
      [
        "Sáva a nížinná krajina",
        "Říční koridor, zemědělská krajina a menší sídla severně a jižně od hlavního města."
      ],
      [
        "Východní zázemí metropole",
        "Vesnice, vinice, přírodní zákoutí a spojení mezi Záhřebem a chorvatským vnitrozemím."
      ]
    ],
    "placesHeading": "Města a místa k objevování",
    "placesIntro": "Průvodce městy budeme propojovat po dokončení jejich vlastních landing pages.",
    "emptyPlaces": "Průvodce městy budeme propojovat po dokončení jejich vlastních landing pages.",
    "back": "Zpět na průvodce Chorvatskem",
    "tag": "ZAGREBAČKA ŽUPANIJA · CROATIA",
    "storyHeading": "Záhřeb obklopený živou venkovskou krajinou",
    "story": "Zagrebačka županija obklopuje chorvatské hlavní město, ale sama zůstává krajinou menších měst, vesnic, vinic a zalesněných návrší. Samobor nabízí barokní centrum a výletní cesty do Samoborského gorja, Zaprešić připomíná šlechtické dědictví okolí Záhřebu. Sávská nížina, přírodní oblasti a historické zámky vytvářejí pestré zázemí metropole. Záhřeb má samostatný správní status; Zagrebačka županija jej obklopuje, ale nezahrnuje jeho území.",
    "factLabel": "Věděli jste?",
    "fact": "Záhřeb a Zagrebačka županija jsou dvě samostatné správní jednotky."
  },
  "de": {
    "locale": "de_HR",
    "name": "Gespanschaft Zagreb",
    "title": "Grünes Umland, Burgen und Städte | Europe Explorer",
    "description": "Zagrebs grünes Umland zwischen Flüssen, Weinbergen und historischen Orten. Die Gespanschaft Zagreb umgibt die kroatische Hauptstadt, bildet aber eine eigene Landschaft aus kle",
    "kicker": "Zagrebs grünes Umland zwischen Flüssen, Weinbergen und historischen Orten",
    "hook": "Die Gespanschaft Zagreb umgibt die kroatische Hauptstadt, bildet aber eine eigene Landschaft aus kleineren Städten, Dörfern, Weinbergen und bewaldeten Höhen. Samobor bietet ein barockes Zentrum und Wanderwege; Zaprešić bewahrt das adelige Erbe. Save-Ebene, Naturgebiete und historische Schlösser machen das Umland vielseitig.",
    "scope": "Die Gespanschaft Zagreb umgibt die kroatische Hauptstadt, bildet aber eine eigene Landschaft aus kleineren Städten, Dörfern, Weinbergen und bewaldeten Höhen. Samobor bietet ein barockes Zentrum und Wanderwege; Zaprešić bewahrt das adelige Erbe. Save-Ebene, Naturgebiete und historische Schlösser machen das Umland vielseitig.",
    "cta": "Gespanschaft Zagreb auf der Karte entdecken",
    "areasHeading": "Landschaften rund um Zagreb",
    "areasIntro": "Von den Hügeln Samobors bis zur Save-Ebene bietet die Region mehrere markante Landschaften.",
    "areas": [
      [
        "Samobor und westliche Hügel",
        "Altstadt, Konditoreitradition und Waldwege im Samoborsko gorje."
      ],
      [
        "Zaprešić und adelige Geschichte",
        "Schloss Lužnica, Parkanlagen und historische Landsitze."
      ],
      [
        "Save und Tiefland",
        "Flusskorridor, Agrarlandschaft und kleinere Orte."
      ],
      [
        "Östliches Hauptstadtumland",
        "Dörfer, Weinberge und Naturgebiete."
      ]
    ],
    "placesHeading": "Städte und Orte zum Entdecken",
    "placesIntro": "Stadtführer werden nach Fertigstellung ihrer eigenen Landingpages verknüpft.",
    "emptyPlaces": "Stadtführer werden nach Fertigstellung ihrer eigenen Landingpages verknüpft.",
    "back": "Zurück zum Kroatienführer",
    "tag": "ZAGREBAČKA ŽUPANIJA · CROATIA",
    "storyHeading": "Die Hauptstadt in lebendiger Kulturlandschaft",
    "story": "Die Gespanschaft Zagreb umgibt die kroatische Hauptstadt, bildet aber eine eigene Landschaft aus kleineren Städten, Dörfern, Weinbergen und bewaldeten Höhen. Samobor bietet ein barockes Zentrum und Wanderwege; Zaprešić bewahrt das adelige Erbe. Save-Ebene, Naturgebiete und historische Schlösser machen das Umland vielseitig. Zagreb besitzt einen eigenen Verwaltungsstatus; die Gespanschaft umgibt die Stadt, gehört aber nicht zu ihrem Gebiet.",
    "factLabel": "Schon gewusst?",
    "fact": "Zagreb und die Gespanschaft Zagreb sind eigenständige Verwaltungseinheiten."
  },
  "en": {
    "locale": "en_HR",
    "name": "Zagreb County",
    "title": "Green outskirts, castles and towns | Europe Explorer",
    "description": "Zagreb’s green hinterland between rivers, vineyards and historic towns. Zagreb County surrounds Croatia’s capital but forms a distinct landscape of smaller towns, villages,",
    "kicker": "Zagreb’s green hinterland between rivers, vineyards and historic towns",
    "hook": "Zagreb County surrounds Croatia’s capital but forms a distinct landscape of smaller towns, villages, vineyards and wooded hills. Samobor offers a baroque centre and walking routes; Zaprešić preserves aristocratic heritage. Sava lowlands, natural areas and historic manor houses make the region varied.",
    "scope": "Zagreb County surrounds Croatia’s capital but forms a distinct landscape of smaller towns, villages, vineyards and wooded hills. Samobor offers a baroque centre and walking routes; Zaprešić preserves aristocratic heritage. Sava lowlands, natural areas and historic manor houses make the region varied.",
    "cta": "Explore Zagreb County on the map",
    "areasHeading": "Landscapes around Zagreb",
    "areasIntro": "From Samobor’s hills to the Sava plain, the county contains several distinct landscapes.",
    "areas": [
      [
        "Samobor and western hills",
        "Historic centre, local pastry tradition and forest trails in the Samobor Hills."
      ],
      [
        "Zaprešić and aristocratic heritage",
        "Lužnica Manor, parkland and historic estates."
      ],
      [
        "The Sava and lowland countryside",
        "River corridor, farmland and smaller settlements."
      ],
      [
        "The capital’s eastern hinterland",
        "Villages, vineyards and natural corners."
      ]
    ],
    "placesHeading": "Towns and places to explore",
    "placesIntro": "Town guides will be linked as their own landing pages are completed.",
    "emptyPlaces": "Town guides will be linked as their own landing pages are completed.",
    "back": "Back to the Croatia guide",
    "tag": "ZAGREBAČKA ŽUPANIJA · CROATIA",
    "storyHeading": "The capital surrounded by a living rural landscape",
    "story": "Zagreb County surrounds Croatia’s capital but forms a distinct landscape of smaller towns, villages, vineyards and wooded hills. Samobor offers a baroque centre and walking routes; Zaprešić preserves aristocratic heritage. Sava lowlands, natural areas and historic manor houses make the region varied. Zagreb City has a separate administrative status; Zagreb County surrounds it but does not include its territory.",
    "factLabel": "Did you know?",
    "fact": "Zagreb City and Zagreb County are separate administrative units."
  },
  "es": {
    "locale": "es_HR",
    "name": "Condado de Zagreb",
    "title": "Entorno verde, castillos y ciudades | Europe Explorer",
    "description": "El entorno verde de Zagreb entre ríos, viñedos y localidades históricas. El condado de Zagreb rodea la capital croata, pero forma un paisaje propio de pequeñas ciudades, pue",
    "kicker": "El entorno verde de Zagreb entre ríos, viñedos y localidades históricas",
    "hook": "El condado de Zagreb rodea la capital croata, pero forma un paisaje propio de pequeñas ciudades, pueblos, viñedos y colinas boscosas. Samobor ofrece un centro barroco y rutas de montaña; Zaprešić conserva el legado aristocrático. La llanura del Sava y las fincas históricas dan variedad a la región.",
    "scope": "El condado de Zagreb rodea la capital croata, pero forma un paisaje propio de pequeñas ciudades, pueblos, viñedos y colinas boscosas. Samobor ofrece un centro barroco y rutas de montaña; Zaprešić conserva el legado aristocrático. La llanura del Sava y las fincas históricas dan variedad a la región.",
    "cta": "Explorar el condado de Zagreb en el mapa",
    "areasHeading": "Paisajes alrededor de Zagreb",
    "areasIntro": "Desde las colinas de Samobor hasta la llanura del Sava, el condado reúne paisajes diversos.",
    "areas": [
      [
        "Samobor y colinas occidentales",
        "Centro histórico, tradición pastelera y senderos forestales."
      ],
      [
        "Zaprešić y patrimonio aristocrático",
        "Mansión Lužnica, parques y fincas históricas."
      ],
      [
        "El Sava y la campiña llana",
        "Corredor fluvial, agricultura y pequeñas localidades."
      ],
      [
        "Entorno oriental de la capital",
        "Pueblos, viñedos y espacios naturales."
      ]
    ],
    "placesHeading": "Ciudades y lugares para descubrir",
    "placesIntro": "Los guías urbanos se enlazarán cuando estén terminadas sus propias páginas.",
    "emptyPlaces": "Los guías urbanos se enlazarán cuando estén terminadas sus propias páginas.",
    "back": "Volver a la guía de Croacia",
    "tag": "ZAGREBAČKA ŽUPANIJA · CROATIA",
    "storyHeading": "La capital rodeada de un paisaje rural vivo",
    "story": "El condado de Zagreb rodea la capital croata, pero forma un paisaje propio de pequeñas ciudades, pueblos, viñedos y colinas boscosas. Samobor ofrece un centro barroco y rutas de montaña; Zaprešić conserva el legado aristocrático. La llanura del Sava y las fincas históricas dan variedad a la región. La ciudad de Zagreb tiene estatus separado; el condado la rodea, pero no incluye su territorio.",
    "factLabel": "¿Sabía que…?",
    "fact": "La ciudad y el condado de Zagreb son unidades administrativas distintas."
  },
  "fr": {
    "locale": "fr_HR",
    "name": "Comitat de Zagreb",
    "title": "Campagne verdoyante, châteaux et villes | Europe Explorer",
    "description": "L’arrière-pays vert de Zagreb entre rivières, vignobles et villes historiques. Le comitat de Zagreb entoure la capitale croate tout en formant un paysage distinct de petites ville",
    "kicker": "L’arrière-pays vert de Zagreb entre rivières, vignobles et villes historiques",
    "hook": "Le comitat de Zagreb entoure la capitale croate tout en formant un paysage distinct de petites villes, villages, vignobles et collines boisées. Samobor possède un centre baroque et des sentiers ; Zaprešić conserve un héritage aristocratique. La plaine de la Save et les domaines historiques diversifient la région.",
    "scope": "Le comitat de Zagreb entoure la capitale croate tout en formant un paysage distinct de petites villes, villages, vignobles et collines boisées. Samobor possède un centre baroque et des sentiers ; Zaprešić conserve un héritage aristocratique. La plaine de la Save et les domaines historiques diversifient la région.",
    "cta": "Explorer le comitat de Zagreb sur la carte",
    "areasHeading": "Paysages autour de Zagreb",
    "areasIntro": "Des collines de Samobor à la plaine de la Save, le comitat rassemble plusieurs paysages.",
    "areas": [
      [
        "Samobor et collines occidentales",
        "Centre historique, tradition pâtissière et sentiers forestiers."
      ],
      [
        "Zaprešić et patrimoine aristocratique",
        "Domaine de Lužnica, parcs et demeures historiques."
      ],
      [
        "La Save et la campagne de plaine",
        "Corridor fluvial, paysages agricoles et villages."
      ],
      [
        "Arrière-pays oriental de la capitale",
        "Villages, vignobles et espaces naturels."
      ]
    ],
    "placesHeading": "Villes et lieux à découvrir",
    "placesIntro": "Les guides urbains seront reliés après la création de leurs propres pages.",
    "emptyPlaces": "Les guides urbains seront reliés après la création de leurs propres pages.",
    "back": "Retour au guide de Croatie",
    "tag": "ZAGREBAČKA ŽUPANIJA · CROATIA",
    "storyHeading": "La capitale entourée d’un paysage rural vivant",
    "story": "Le comitat de Zagreb entoure la capitale croate tout en formant un paysage distinct de petites villes, villages, vignobles et collines boisées. Samobor possède un centre baroque et des sentiers ; Zaprešić conserve un héritage aristocratique. La plaine de la Save et les domaines historiques diversifient la région. La ville de Zagreb dispose d’un statut distinct ; le comitat l’entoure sans inclure son territoire.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La ville de Zagreb et le comitat sont deux unités administratives distinctes."
  },
  "it": {
    "locale": "it_HR",
    "name": "Contea di Zagabria",
    "title": "Campagna verde, castelli e città | Europe Explorer",
    "description": "L’entroterra verde di Zagabria tra fiumi, vigneti e borghi storici. La contea di Zagabria circonda la capitale croata, ma forma un paesaggio distinto di piccole città, ",
    "kicker": "L’entroterra verde di Zagabria tra fiumi, vigneti e borghi storici",
    "hook": "La contea di Zagabria circonda la capitale croata, ma forma un paesaggio distinto di piccole città, villaggi, vigneti e colline boscose. Samobor offre un centro barocco e sentieri; Zaprešić conserva il patrimonio aristocratico. La pianura della Sava e le dimore storiche rendono varia la regione.",
    "scope": "La contea di Zagabria circonda la capitale croata, ma forma un paesaggio distinto di piccole città, villaggi, vigneti e colline boscose. Samobor offre un centro barocco e sentieri; Zaprešić conserva il patrimonio aristocratico. La pianura della Sava e le dimore storiche rendono varia la regione.",
    "cta": "Esplora la contea di Zagabria sulla mappa",
    "areasHeading": "Paesaggi intorno a Zagabria",
    "areasIntro": "Dalle colline di Samobor alla pianura della Sava, la contea comprende paesaggi distinti.",
    "areas": [
      [
        "Samobor e colline occidentali",
        "Centro storico, tradizione dolciaria e sentieri nei boschi."
      ],
      [
        "Zaprešić e patrimonio aristocratico",
        "Tenuta di Lužnica, parchi e dimore storiche."
      ],
      [
        "La Sava e la campagna",
        "Corridoio fluviale, paesaggi agricoli e piccoli centri."
      ],
      [
        "Entroterra orientale della capitale",
        "Villaggi, vigneti e aree naturali."
      ]
    ],
    "placesHeading": "Città e luoghi da scoprire",
    "placesIntro": "Le guide cittadine saranno collegate dopo il completamento delle proprie pagine.",
    "emptyPlaces": "Le guide cittadine saranno collegate dopo il completamento delle proprie pagine.",
    "back": "Torna alla guida della Croazia",
    "tag": "ZAGREBAČKA ŽUPANIJA · CROATIA",
    "storyHeading": "La capitale circondata da un paesaggio rurale vivo",
    "story": "La contea di Zagabria circonda la capitale croata, ma forma un paesaggio distinto di piccole città, villaggi, vigneti e colline boscose. Samobor offre un centro barocco e sentieri; Zaprešić conserva il patrimonio aristocratico. La pianura della Sava e le dimore storiche rendono varia la regione. La città di Zagabria ha uno status separato; la contea la circonda ma non ne comprende il territorio.",
    "factLabel": "Lo sapevate?",
    "fact": "La città e la contea di Zagabria sono unità amministrative distinte."
  },
  "nl": {
    "locale": "nl_HR",
    "name": "Zagreb County",
    "title": "Groene omgeving, kastelen en steden | Europe Explorer",
    "description": "Het groene achterland van Zagreb tussen rivieren, wijngaarden en historische plaatsen. Zagreb County omringt de Kroatische hoofdstad, maar vormt een eigen landschap van kleinere steden, d",
    "kicker": "Het groene achterland van Zagreb tussen rivieren, wijngaarden en historische plaatsen",
    "hook": "Zagreb County omringt de Kroatische hoofdstad, maar vormt een eigen landschap van kleinere steden, dorpen, wijngaarden en beboste heuvels. Samobor heeft een barok centrum en wandelroutes; Zaprešić bewaart adellijk erfgoed. De Sava-vlakte, natuurgebieden en historische landhuizen geven de regio afwisseling.",
    "scope": "Zagreb County omringt de Kroatische hoofdstad, maar vormt een eigen landschap van kleinere steden, dorpen, wijngaarden en beboste heuvels. Samobor heeft een barok centrum en wandelroutes; Zaprešić bewaart adellijk erfgoed. De Sava-vlakte, natuurgebieden en historische landhuizen geven de regio afwisseling.",
    "cta": "Ontdek Zagreb County op de kaart",
    "areasHeading": "Landschappen rond Zagreb",
    "areasIntro": "Van de heuvels bij Samobor tot de Sava-vlakte omvat de county verschillende landschappen.",
    "areas": [
      [
        "Samobor en westelijke heuvels",
        "Historisch centrum, gebakstraditie en bospaden."
      ],
      [
        "Zaprešić en adellijk erfgoed",
        "Landgoed Lužnica, parken en historische buitenplaatsen."
      ],
      [
        "De Sava en het laagland",
        "Riviercorridor, landbouwland en kleinere plaatsen."
      ],
      [
        "Oostelijk achterland van de hoofdstad",
        "Dorpen, wijngaarden en natuurgebieden."
      ]
    ],
    "placesHeading": "Steden en plekken om te ontdekken",
    "placesIntro": "Stadsgidsen worden gekoppeld zodra hun eigen landingspagina’s gereed zijn.",
    "emptyPlaces": "Stadsgidsen worden gekoppeld zodra hun eigen landingspagina’s gereed zijn.",
    "back": "Terug naar de Kroatië-gids",
    "tag": "ZAGREBAČKA ŽUPANIJA · CROATIA",
    "storyHeading": "De hoofdstad omringd door een levend landelijk landschap",
    "story": "Zagreb County omringt de Kroatische hoofdstad, maar vormt een eigen landschap van kleinere steden, dorpen, wijngaarden en beboste heuvels. Samobor heeft een barok centrum en wandelroutes; Zaprešić bewaart adellijk erfgoed. De Sava-vlakte, natuurgebieden en historische landhuizen geven de regio afwisseling. Zagreb heeft een afzonderlijke bestuurlijke status; de county omringt de stad maar omvat haar grondgebied niet.",
    "factLabel": "Wist u dat?",
    "fact": "Zagreb City en Zagreb County zijn afzonderlijke bestuurlijke eenheden."
  }
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=HR&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
export async function onRequestGet({request,params={}}) {
 const requested=params.lang||(request?new URL(request.url).searchParams.get('lang'):null);const lang=SUPPORTED.includes(requested)?requested:'en';const t=LANGS[lang]
 const languageLinks=SUPPORTED.map(code=>'<a href="'+SLUG+'?lang='+code+'"'+(code===lang?' aria-current="page"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const areaCards=t.areas.map(([name,description])=>'<article class="area-card"><h3>'+esc(name)+'</h3><p>'+esc(description)+'</p></article>').join('')
 const destinations=REGION?.destination_ids||[]
 const places=destinations.map(id=>destinationRegistry.destinations.find(d=>d.id===id)).filter(d=>d&&d.record_status==='active'&&d.route&&d.supported_languages?.includes(lang))
 const placesContent=places.length?places.map(d=>'<a class="place-card" href="'+esc(d.route)+'?lang='+lang+'"><span class="place-name">'+esc(d.localized_names?.[lang]||d.name)+'</span><span class="place-description">'+esc(d.editorial_notes||'')+'</span><span class="card-arrow" aria-hidden="true">↗</span></a>').join(''):'<p class="empty">'+esc(t.emptyPlaces)+'</p>'
 const html='<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(t.title)+'</title><meta name="description" content="'+esc(t.description)+'"><link rel="canonical" href="'+SITE+'/'+lang+SLUG+'"><meta property="og:type" content="website"><meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.description)+'"><meta property="og:url" content="'+SITE+'/'+lang+SLUG+'"><meta name="robots" content="index,follow"><link rel="alternate" hreflang="cs" href="'+SITE+SLUG+'?lang=cs"><link rel="alternate" hreflang="de" href="'+SITE+SLUG+'?lang=de"><link rel="alternate" hreflang="en" href="'+SITE+SLUG+'?lang=en"><link rel="alternate" hreflang="es" href="'+SITE+SLUG+'?lang=es"><link rel="alternate" hreflang="fr" href="'+SITE+SLUG+'?lang=fr"><link rel="alternate" hreflang="it" href="'+SITE+SLUG+'?lang=it"><link rel="alternate" hreflang="nl" href="'+SITE+SLUG+'?lang=nl"><link rel="alternate" hreflang="x-default" href="'+SITE+SLUG+'?lang=en"><meta name="theme-color" content="#101d2b"><style>*{box-sizing:border-box}body{margin:0;background:#101d2b;color:#f0eee8;font-family:Manrope,system-ui,sans-serif}.shell{max-width:1440px;margin:auto}.topbar{padding:21px clamp(22px,5.5vw,90px);display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #293b4c}.brand{display:flex;gap:12px;align-items:center;color:#e9edf0;text-decoration:none;font:700 11px "DM Mono",monospace;letter-spacing:1.2px}.mark{color:#f2a65a;font-size:19px}.brand-light{color:#8294a2}.languages{display:flex;gap:8px;flex-wrap:wrap}.languages a{color:#aab7c0;text-decoration:none;font:10px "DM Mono",monospace;padding:7px 8px;border:1px solid #293b4c}.languages a[aria-current=page]{color:#f2a65a;border-color:#f2a65a}.hero{position:relative;overflow:hidden;padding:74px clamp(24px,10vw,160px) 78px;border-bottom:1px solid #293b4c;min-height:440px;background:radial-gradient(ellipse at 85% 20%,#263d50 0,#101d2b 50%)}.copy{position:relative;z-index:2;max-width:850px}.breadcrumb{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px "DM Mono",monospace;letter-spacing:1.2px;text-transform:uppercase}.breadcrumb:before{content:"";width:25px;height:1px;background:#f2a65a}.kicker{margin-top:27px;color:#9aabb7;font:10px "DM Mono",monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:790px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.8;margin:0}.support{font-size:14px;color:#9eafb9;margin-top:18px;line-height:1.7}.hero-action{margin-top:28px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:250px;min-height:52px}.cta:hover{background:#ffc17d}.cta:focus-visible,.place-card:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.cta span,.card-arrow{font-size:19px}.art{position:absolute;right:7%;top:50%;transform:translateY(-50%);width:min(31vw,390px);height:300px;opacity:.92}.orb{position:absolute;inset:32px 50px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#42647a,#203b50 58%,#172a3b);box-shadow:inset -20px -12px 35px #0b1724,0 0 65px #294b6144}.grid-lines{position:absolute;inset:0;border-radius:50%;background:repeating-linear-gradient(0deg,transparent 0 27px,#b1c1c51c 28px 29px),repeating-linear-gradient(90deg,transparent 0 27px,#b1c1c51c 28px 29px);transform:rotate(-18deg)}.orbit{position:absolute;left:14px;top:93px;width:360px;height:130px;border:1px solid #e3a35c66;border-radius:50%;transform:rotate(-28deg)}.orbit.two{transform:rotate(34deg);border-color:#8fa9b744}.pin{position:absolute;width:9px;height:9px;border-radius:50%;background:#f2a65a;box-shadow:0 0 0 7px #f2a65a25}.pin.one{top:83px;left:166px}.pin.two{top:153px;left:243px}.pin.three{top:194px;left:112px}.visual-label{position:absolute;color:#d2a36f;font:9px "DM Mono",monospace;letter-spacing:1px}.visual-label.a{right:0;top:15px}.visual-label.b{left:0;bottom:13px}.content{padding:48px clamp(24px,10vw,160px) 74px}.section-heading{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.section-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 26px;max-width:850px}.area-grid,.place-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.area-card,.place-card{position:relative;display:flex;flex-direction:column;gap:10px;min-height:132px;padding:21px 20px;border:1px solid #2b4052;border-radius:4px;background:#142437;color:#f0eee8;text-decoration:none}.area-card h3{font:600 16px Manrope,sans-serif;margin:0}.area-card p,.place-description{color:#aab7c0;font-size:13px;line-height:1.6;margin:0}.place-card[href]:hover{border-color:#f2a65a;transform:translateY(-2px)}.place-name{font:600 16px Manrope,sans-serif;padding-right:24px}.card-arrow{position:absolute;right:18px;top:18px;color:#f2a65a}.places-section{padding-top:55px}.empty{color:#aab7c0;line-height:1.7;border:1px dashed #34495b;padding:20px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px "DM Mono",monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:950px){.art{right:-55px;opacity:.26}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:62px 23px 54px;min-height:0}.hero h1{letter-spacing:-1.8px}.hook{font-size:16px;line-height:1.68}.art{right:-155px;top:52%;opacity:.18}.cta{width:100%;min-width:0}.content{padding:38px 23px 52px}.area-grid,.place-grid{grid-template-columns:1fr}.foot{align-items:flex-start;flex-direction:column}}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">'+languageLinks+'</nav></header><main><section class="hero"><div class="copy"><nav class="breadcrumb" aria-label="Breadcrumb"><span aria-current="page">'+esc(t.name)+'</span></nav><div class="kicker">'+esc(t.kicker)+'</div><h1>'+esc(t.name)+'</h1><p class="hook">'+esc(t.hook)+'</p><p class="support">'+esc(t.scope)+'</p><div class="hero-action"><a class="cta" href="'+esc(mapUrl(lang))+'">'+esc(t.cta)+' <span aria-hidden="true">↗</span></a></div></div><div class="art" aria-hidden="true"><div class="orb"><div class="grid-lines"></div><i class="pin one"></i><i class="pin two"></i><i class="pin three"></i></div><div class="orbit"></div><div class="orbit two"></div><span class="visual-label a">'+esc(t.tag)+'</span><span class="visual-label b">'+CENTER.lat+'° · '+CENTER.lon+'°</span></div></section><section class="content" aria-labelledby="areas-heading"><h2 class="section-heading" id="areas-heading">'+esc(t.areasHeading)+'</h2><p class="section-intro">'+esc(t.areasIntro)+'</p><div class="area-grid">'+areaCards+'</div><section class="places-section" aria-labelledby="places-heading"><h2 class="section-heading" id="places-heading">'+esc(t.placesHeading)+'</h2><p class="section-intro">'+esc(t.placesIntro)+'</p><div class="place-grid">'+placesContent+'</div></section><section class="places-section" aria-labelledby="story-heading"><h2 class="section-heading" id="story-heading">'+esc(t.storyHeading)+'</h2><p class="section-intro">'+esc(t.story)+'</p><div class="empty"><strong>'+esc(t.factLabel)+'</strong> '+esc(t.fact)+'</div></section></section></main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/slovenia">'+esc(t.back)+' ↗</a></footer></div></body></html>'
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
