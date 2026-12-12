import registry from "../../data/geography/registry.json" assert { type: "json" };
import {getLocalLandmarkRelations} from "./local-relations-loader.js";
const COPY={
cs:{hubTitle:"Objevujte Řím podle oblastí",hubIntro:"Vyberte si římskou oblast a pokračujte v objevování města.",memberTitle:"Další oblasti Říma",memberIntro:"Pokračujte do jiné části města nebo se vraťte na hlavní průvodce Římem.",hubLabel:"Hlavní průvodce městem",areaLabel:"Městská oblast"},
de:{hubTitle:"Rom nach Stadtvierteln entdecken",hubIntro:"Wähle ein Gebiet Roms und entdecke die Stadt weiter.",memberTitle:"Weitere Gebiete Roms",memberIntro:"Entdecke einen anderen Teil der Stadt oder kehre zum Rom-Stadtführer zurück.",hubLabel:"Stadtführer",areaLabel:"Stadtgebiet"},
en:{hubTitle:"Explore Rome by area",hubIntro:"Choose a part of Rome and keep exploring. These local guides connect the city's main visitor areas.",memberTitle:"Explore other areas of Rome",memberIntro:"Continue to another part of the city or return to the main Rome guide.",hubLabel:"City guide",areaLabel:"City area"},
es:{hubTitle:"Descubre Roma por zonas",hubIntro:"Elige una zona de Roma y sigue explorando la ciudad.",memberTitle:"Otras zonas de Roma",memberIntro:"Continúa hacia otra parte de la ciudad o vuelve a la guía principal de Roma.",hubLabel:"Guía de la ciudad",areaLabel:"Zona urbana"},
fr:{hubTitle:"Découvrir Rome par quartier",hubIntro:"Choisissez un secteur de Rome pour poursuivre votre découverte.",memberTitle:"Autres quartiers de Rome",memberIntro:"Poursuivez vers un autre secteur de la ville ou revenez au guide principal de Rome.",hubLabel:"Guide de la ville",areaLabel:"Quartier"},
it:{hubTitle:"Scopri Roma per zone",hubIntro:"Scegli una zona di Roma e continua a esplorare la città.",memberTitle:"Altre zone di Roma",memberIntro:"Prosegui verso un'altra parte della città oppure torna alla guida principale di Roma.",hubLabel:"Guida della città",areaLabel:"Zona urbana"},
nl:{hubTitle:"Ontdek Rome per wijk",hubIntro:"Kies een deel van Rome en ontdek de stad verder.",memberTitle:"Andere delen van Rome",memberIntro:"Ga verder naar een ander deel van de stad of keer terug naar de hoofdgids van Rome.",hubLabel:"Stadsgids",areaLabel:"Stadsgebied"}};
const TYPE={cs:{city:"město",landmark:"památka",historic_area:"historická oblast",neighbourhood:"čtvrť",destination_cluster:"oblast",museum:"muzeum"},de:{city:"Stadt",landmark:"Sehenswürdigkeit",historic_area:"historisches Gebiet",neighbourhood:"Stadtviertel",destination_cluster:"Gebiet",museum:"Museum"},en:{city:"City",landmark:"Landmark",historic_area:"Historic area",neighbourhood:"Neighbourhood",destination_cluster:"Area",museum:"Museum"},es:{city:"Ciudad",landmark:"Monumento",historic_area:"Zona histórica",neighbourhood:"Barrio",destination_cluster:"Zona",museum:"Museo"},fr:{city:"Ville",landmark:"Monument",historic_area:"Quartier historique",neighbourhood:"Quartier",destination_cluster:"Zone",museum:"Musée"},it:{city:"Città",landmark:"Monumento",historic_area:"Area storica",neighbourhood:"Quartiere",destination_cluster:"Zona",museum:"Museo"},nl:{city:"Stad",landmark:"Bezienswaardigheid",historic_area:"Historisch gebied",neighbourhood:"Wijk",destination_cluster:"Gebied",museum:"Museum"}};
const eligible=d=>d.record_status==="active"&&["source_implemented","published"].includes(d.publication_status)&&d.source_file&&d.route;
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const name=(d,l)=>d.localized_names?.[l]||d.name;

export function localClusterDiscoveryHtml(lang,id){
 const t=COPY[lang];if(!t)return "";
 const current=registry.destinations.find(d=>d.id===id&&d.record_status==="active");if(!current||current.local_discovery_mode==="nearest_eight")return "";
 const members=registry.destinations.filter(d=>eligible(d)&&d.discovery_scope==="local_cluster"&&(d.local_discovery_mode||"all_members")==="all_members");
 const isHub=current.discovery_scope!=="local_cluster";
 let items=[];
 if(isHub)items=members.filter(d=>d.parent_id===current.id&&d.supported_languages.includes(lang));
 else{
  const parent=registry.destinations.find(d=>d.id===current.parent_id&&eligible(d)&&d.supported_languages.includes(lang));
  if(!parent)return "";
  items=[parent,...members.filter(d=>d.parent_id===parent.id&&d.id!==current.id&&d.supported_languages.includes(lang))];
 }
 items=items.filter(d=>d.id!==current.id&&d.supported_languages.includes(lang));
 if(!items.length)return "";
 const cards=items.map(d=>{
  const photo=LANDMARK_PHOTOS[d.id];
  const image=photo?'<span class="destination-local-card-media"><img src="'+esc(photo.src)+'" alt="" loading="lazy" decoding="async"></span>':"";
  return '<a class="destination-local-card" href="/'+lang+esc(d.route)+'"><span class="destination-local-card-copy"><strong>'+esc(name(d,lang))+'</strong><span>'+esc(d.discovery_scope==="local_cluster"?(TYPE[lang]?.[d.type]||d.type):t.hubLabel)+'</span></span>'+image+'</a>';
 }).join("");
 const heading=isHub?t.hubTitle:t.memberTitle,intro=isHub?t.hubIntro:t.memberIntro;
 return '<section id="destination-local-cluster" class="destination-local-cluster" aria-labelledby="destination-local-cluster-title"><div class="destination-local-inner"><h2 id="destination-local-cluster-title">'+esc(heading)+'</h2><p>'+esc(intro)+'</p><nav class="destination-local-grid" aria-label="'+esc(heading)+'">'+cards+'</nav></div></section><style>.destination-local-cluster{padding:38px clamp(23px,7vw,100px) 58px;border-top:1px solid #293b4c;background:#142437;color:#e9edf0}.destination-local-inner{max-width:1180px;margin:0 auto}.destination-local-cluster h2{font:700 clamp(22px,3vw,32px) Manrope,sans-serif;color:#f4f1e9;margin:0 0 12px}.destination-local-cluster p{max-width:760px;color:#aab8c2;line-height:1.7;margin:0 0 24px}.destination-local-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px}.destination-local-card{box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:112px;padding:12px 14px 12px 20px;border:1px solid #34495b;border-radius:8px;background:#101c2b;color:#eef2f4;text-decoration:none;overflow:hidden}.destination-local-card-copy{display:flex;flex:1;min-width:0;flex-direction:column;gap:8px}.destination-local-card strong{font:600 15px/1.35 Manrope,sans-serif;overflow-wrap:anywhere}.destination-local-card-copy>span{color:#e5a45f;font-size:12px;line-height:1.4}.destination-local-card-media{display:block;flex:0 0 clamp(104px,30%,180px);width:clamp(104px,30%,180px);height:88px;border-radius:8px;overflow:hidden;background:#26394a}.destination-local-card-media img{display:block;width:100%;height:100%;object-fit:cover}.destination-local-card:hover,.destination-local-card:focus-visible{border-color:#e5a45f;outline:none}@media(max-width:380px){.destination-local-card{gap:10px;padding:10px}.destination-local-card-media{flex-basis:100px;width:100px;height:76px}}</style>';
}

const LANDMARK_PHOTOS={
"cz-zeliv-klaster":{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Kl%C3%A1%C5%A1ter_%C5%BDeliv_%281%29.jpg?width=1280",alt:"Premonstratensian monastery of Želiv seen from the Abbot’s Garden"},
"cz-zeliv":{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Kl%C3%A1%C5%A1ter_%C5%BDeliv_%281%29.jpg?width=1280",alt:"Premonstratensian monastery of Želiv, the defining landmark of the village"},
"cz-jaromerice-nad-rokytnou":{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Z%C3%A1mek_Jarom%C4%9B%C5%99ice_nad_Rokytnou.jpg?width=1280",alt:"Baroque château and gardens in Jaroměřice nad Rokytnou"},
 "cz-jaromerice-zamek":{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Z%C3%A1mek_Jarom%C4%9B%C5%99ice_nad_Rokytnou.jpg?width=1280",alt:"Baroque château and gardens in Jaroměřice nad Rokytnou"},
  "cz-lipnice":{src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Lipnice_nad_S%C3%A1zavou%2C_hrad%2C_p%C5%99es_%C4%8Dp._110_%2801%29.jpg/1280px-Lipnice_nad_S%C3%A1zavou%2C_hrad%2C_p%C5%99es_%C4%8Dp._110_%2801%29.jpg",alt:"Lipnice Castle above the historic town"},
 "cz-lipnice-nad-sazavou":{src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Lipnice_nad_S%C3%A1zavou%2C_hrad%2C_p%C5%99es_%C4%8Dp._110_%2801%29.jpg/1280px-Lipnice_nad_S%C3%A1zavou%2C_hrad%2C_p%C5%99es_%C4%8Dp._110_%2801%29.jpg",alt:"Lipnice Castle above the historic town"},
 "cz-prague-castle":{src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Night_view_of_the_Castle_and_Charles_Bridge%2C_Prague_-_8034.jpg/1280px-Night_view_of_the_Castle_and_Charles_Bridge%2C_Prague_-_8034.jpg",alt:"Prague Castle at night above the Vltava"},
 "cz-prague-charles-bridge":{src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Charles_Bridge_in_Old_Prague.jpg/1280px-Charles_Bridge_in_Old_Prague.jpg",alt:"Charles Bridge in Prague"},
 "cz-prague-national-theatre":{src:"https://commons.wikimedia.org/wiki/Special:FilePath/National_Theatre_Prague_2026.JPG?width=1280",alt:"National Theatre in Prague"},
 "cz-prague-old-town":{src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Prague_old_town_square_panorama.jpg/1280px-Prague_old_town_square_panorama.jpg",alt:"Old Town Square in Prague"},
 "cz-prague-wenceslas-square":{src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Statue_of_St_Wenceslas.jpg/960px-Statue_of_St_Wenceslas.jpg",alt:"Saint Wenceslas statue at Wenceslas Square in Prague"},
 "cz-prague-orloj":{src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Astronomical_clock_Prague.jpg/1280px-Astronomical_clock_Prague.jpg",alt:"Prague Astronomical Clock on the south wall of the Old Town Hall"},
 "cz-prague-st-vitus-cathedral":{src:"https://commons.wikimedia.org/wiki/Special:FilePath/West_facade_of_St._Vitus_Cathedral%2C_Prague%2C_Czechia%2C_January_2026.jpg?width=1600",alt:"West façade of St Vitus Cathedral in Prague"},
 "cz-prague-vysehrad":{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Praha%2C_Vy%C5%A1ehrad%2C_Chr%C3%A1m_sv._Petra_a_Pavla.jpg?width=1280",alt:"Basilica of Saints Peter and Paul at Vyšehrad, Prague"},
 "cz-prague-powder-gate":{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Prague_07-2016_Powder_Tower_from_Republic_Square.jpg?width=1280",alt:"Powder Gate Tower in Prague"},
 "cz-prague-national-museum":{src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/National_Museum_in_Prague_%28main_building%29.jpg/1280px-National_Museum_in_Prague_%28main_building%29.jpg",alt:"Historic building of the National Museum at the top of Wenceslas Square in Prague"},
 "cz-prague-obecni-dum":{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Municipal_House_Prague_2026.JPG?width=1600",alt:"Art Nouveau façade of Prague Municipal House on Republic Square"},
 "cz-prague-strahov-monastery":{src:"https://commons.wikimedia.org/wiki/Special:FilePath/View_of_Strahov_Monastery.jpg?width=1280",alt:"View of the historic Strahov Monastery complex in Prague"},
 "cz-prague-loreta":{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Loreta_Monastery.png?width=1280",alt:"Baroque exterior of Prague Loreto on Hradčany"},
 "cz-prague-klementinum":{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Klementinum%2C_Barokn%C3%AD_knihovn%C3%AD_s%C3%A1l_01.jpg?width=1600",alt:"Baroque Library Hall of the Clementinum in Prague, with historic globes and frescoes by Jan Hiebel"},
 "cz-prague-petrin-lookout-tower":{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Pet%C5%99%C3%ADn_rozhledna_a_socha.jpg?width=1280",alt:"Petřín Lookout Tower and statue in Prague"},
 "it-rome":{src:"https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Rome_Colosseum_exterior_panorama.jpg/1280px-Rome_Colosseum_exterior_panorama.jpg",alt:"Rome skyline"},
 "it-rome-trastevere":{src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Trastevere_Roma_Via_Garibaldi_2013_03.jpg/1280px-Trastevere_Roma_Via_Garibaldi_2013_03.jpg",alt:"Historic rooftops of Trastevere from Via Garibaldi"},
 "it-trevi-fountain":{src:"https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Fontana_di_Trevi_-_panoramio_-_Vlad_Lesnov.jpg/1280px-Fontana_di_Trevi_-_panoramio_-_Vlad_Lesnov.jpg",alt:"Trevi Fountain"},
 "it-pantheon":{src:"https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Ext%C3%A9rieur_du_Panth%C3%A9on_%C3%A0_Rome.jpg/1280px-Ext%C3%A9rieur_du_Panth%C3%A9on_%C3%A0_Rome.jpg",alt:"Pantheon in Rome"},
 "it-colosseum":{src:"https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Exterior_of_the_Colosseum_%282%29.jpg/1280px-Exterior_of_the_Colosseum_%282%29.jpg",alt:"Colosseum in Rome"},
 "it-roman-forum":{src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Roman_Forum_east_end_panorama.jpg/1280px-Roman_Forum_east_end_panorama.jpg",alt:"Roman Forum in Rome"},
 "it-piazza-navona":{src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Piazza_Navona_Panorama.jpg/1280px-Piazza_Navona_Panorama.jpg",alt:"Piazza Navona in Rome"},
 "it-vatican-museums":{src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Vatican_Museums_-_Entrance.jpg/1280px-Vatican_Museums_-_Entrance.jpg",alt:"Entrance of the Vatican Museums"},
 "it-sistine-chapel":{src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Vatican_Sistine_Chapel_2020_ceiling.jpg/1280px-Vatican_Sistine_Chapel_2020_ceiling.jpg",alt:"Sistine Chapel ceiling frescoes"},
 "it-castel-sant-angelo":{src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Castel_Sant%27Angelo_%28Rome%29_-_Exterior.jpg/1280px-Castel_Sant%27Angelo_%28Rome%29_-_Exterior.jpg",alt:"Castel Sant’Angelo beside the Tiber in Rome"},
 "it-st-peters-square":{src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/St_Peter_Square.jpg/1280px-St_Peter_Square.jpg",alt:"Panoramic view of St Peter’s Square from the dome of St Peter’s Basilica"},
 "it-spanish-steps":{src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Spanish_steps_Rome_Italy.jpg/1280px-Spanish_steps_Rome_Italy.jpg",alt:"The Spanish Steps and Fontana della Barcaccia in Piazza di Spagna"},
 "it-st-peters-basilica":{src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/01_St_Peter%27s_Basilica_Facade.jpg/1280px-01_St_Peter%27s_Basilica_Facade.jpg",alt:"Facade of St Peter’s Basilica"},
 "it-santa-maria-maggiore":{src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Santa_Maria_Maggiore_in_Rome.jpg/1280px-Santa_Maria_Maggiore_in_Rome.jpg",alt:"Facade of Santa Maria Maggiore in Rome"},
};
const LANDMARK_COPY={
cs:{hubTitle:"Objevujte římské památky",hubIntro:"Samostatní průvodci po významných památkách Říma.",memberTitle:"Další blízké římské památky",memberIntro:"Pokračujte k dalším památkám v okolí nebo se vraťte na hlavní průvodce Římem.",parent:"Zpět na průvodce městem",label:"Památka"},
de:{hubTitle:"Roms Sehenswürdigkeiten entdecken",hubIntro:"Eigene Reiseführer zu bedeutenden Sehenswürdigkeiten Roms.",memberTitle:"Weitere Sehenswürdigkeiten in der Nähe",memberIntro:"Entdecke weitere Sehenswürdigkeiten in der Umgebung oder kehre zum Rom-Stadtführer zurück.",parent:"Zurück zum Stadtführer",label:"Sehenswürdigkeit"},
en:{hubTitle:"Explore Rome's landmarks",hubIntro:"Dedicated guides to Rome's most important landmarks.",memberTitle:"Nearby landmarks",memberIntro:"Continue to other nearby landmarks or return to the main Rome city guide.",parent:"Back to the city guide",label:"Landmark"},
es:{hubTitle:"Descubre los monumentos de Roma",hubIntro:"Guías independientes de los monumentos más importantes de Roma.",memberTitle:"Otros monumentos cercanos",memberIntro:"Continúa hacia otros monumentos cercanos o vuelve a la guía principal de Roma.",parent:"Volver a la guía de la ciudad",label:"Monumento"},
fr:{hubTitle:"Découvrir les monuments de Rome",hubIntro:"Des guides dédiés aux principaux monuments de Rome.",memberTitle:"Autres monuments à proximité",memberIntro:"Poursuivez vers d'autres monuments proches ou revenez au guide principal de Rome.",parent:"Retour au guide de la ville",label:"Monument"},
it:{hubTitle:"Scopri i monumenti di Roma",hubIntro:"Guide dedicate ai monumenti più importanti di Roma.",memberTitle:"Altri monumenti nelle vicinanze",memberIntro:"Continua verso altri monumenti vicini oppure torna alla guida principale di Roma.",parent:"Torna alla guida della città",label:"Monumento"},
nl:{hubTitle:"Ontdek de bezienswaardigheden van Rome",hubIntro:"Speciale gidsen voor de belangrijkste bezienswaardigheden van Rome.",memberTitle:"Andere bezienswaardigheden in de buurt",memberIntro:"Ontdek andere bezienswaardigheden in de buurt of keer terug naar de hoofdgids van Rome.",parent:"Terug naar de stadsgids",label:"Bezienswaardigheid"}
};

const PRAGUE_LANDMARK_COPY={
cs:{hubTitle:"Objevujte pražské památky",hubIntro:"Samostatní průvodci po významných pražských místech.",memberTitle:"Další pražské památky v okolí",memberIntro:"Pokračujte k dalším památkám v Praze nebo se vraťte na hlavního průvodce městem.",parent:"Zpět na průvodce Prahou",label:"Pražská památka"},
de:{hubTitle:"Prags Sehenswürdigkeiten entdecken",hubIntro:"Eigene Reiseführer zu bedeutenden Orten der Stadt.",memberTitle:"Weitere Prager Sehenswürdigkeiten in der Nähe",memberIntro:"Entdecke weitere Sehenswürdigkeiten in Prag oder kehre zum Stadtführer zurück.",parent:"Zurück zum Prag-Stadtführer",label:"Prager Sehenswürdigkeit"},
en:{hubTitle:"Explore Prague's landmarks",hubIntro:"Dedicated guides to Prague's most distinctive historic places.",memberTitle:"Nearby Prague landmarks",memberIntro:"Continue to other landmarks around Prague or return to the main city guide.",parent:"Back to the Prague city guide",label:"Prague landmark"},
es:{hubTitle:"Descubre los monumentos de Praga",hubIntro:"Guías independientes de los lugares históricos más destacados de la ciudad.",memberTitle:"Otros monumentos de Praga cercanos",memberIntro:"Continúa hacia otros monumentos de Praga o vuelve a la guía principal de la ciudad.",parent:"Volver a la guía de Praga",label:"Monumento de Praga"},
fr:{hubTitle:"Découvrir les monuments de Prague",hubIntro:"Des guides dédiés aux lieux historiques les plus remarquables de la ville.",memberTitle:"Autres monuments de Prague à proximité",memberIntro:"Poursuivez vers d'autres monuments de Prague ou revenez au guide principal de la ville.",parent:"Retour au guide de Prague",label:"Monument de Prague"},
it:{hubTitle:"Scopri i monumenti di Praga",hubIntro:"Guide dedicate ai luoghi storici più significativi della città.",memberTitle:"Altri monumenti di Praga nelle vicinanze",memberIntro:"Continua verso altri monumenti di Praga oppure torna alla guida principale della città.",parent:"Torna alla guida di Praga",label:"Monumento di Praga"},
nl:{hubTitle:"Ontdek de bezienswaardigheden van Praag",hubIntro:"Speciale gidsen voor de belangrijkste historische plekken van de stad.",memberTitle:"Andere bezienswaardigheden in Praag in de buurt",memberIntro:"Ontdek andere bezienswaardigheden in Praag of keer terug naar de stadsgids.",parent:"Terug naar de stadsgids van Praag",label:"Bezienswaardigheid in Praag"}
};
const JAROMERICE_LANDMARK_COPY={
cs:{hubTitle:"Objevujte památky Jaroměřic",hubIntro:"Samostatný průvodce po barokním zámku a dalších významných místech města.",memberTitle:"Další památky Jaroměřic nad Rokytnou",memberIntro:"Pokračujte k dalším památkám v okolí nebo se vraťte na průvodce městem.",parent:"Zpět na průvodce městem",label:"Památka"},
de:{hubTitle:"Sehenswürdigkeiten in Jaroměřice entdecken",hubIntro:"Ein eigener Führer zum Barockschloss und zu weiteren bedeutenden Orten der Stadt.",memberTitle:"Weitere Sehenswürdigkeiten in Jaroměřice",memberIntro:"Entdecke weitere Sehenswürdigkeiten in der Umgebung oder kehre zum Stadtführer zurück.",parent:"Zurück zum Stadtführer",label:"Sehenswürdigkeit"},
en:{hubTitle:"Explore Jaroměřice's landmarks",hubIntro:"A dedicated guide to the Baroque château and other notable places in town.",memberTitle:"Other landmarks in Jaroměřice nad Rokytnou",memberIntro:"Continue to other nearby landmarks or return to the town guide.",parent:"Back to the town guide",label:"Landmark"},
es:{hubTitle:"Descubre los monumentos de Jaroměřice",hubIntro:"Una guía dedicada al palacio barroco y a otros lugares destacados de la localidad.",memberTitle:"Otros monumentos de Jaroměřice nad Rokytnou",memberIntro:"Continúa hacia otros monumentos cercanos o vuelve a la guía de la localidad.",parent:"Volver a la guía de la localidad",label:"Monumento"},
fr:{hubTitle:"Découvrir les monuments de Jaroměřice",hubIntro:"Un guide consacré au château baroque et aux autres lieux remarquables de la ville.",memberTitle:"Autres monuments de Jaroměřice nad Rokytnou",memberIntro:"Poursuivez vers d’autres monuments proches ou revenez au guide de la ville.",parent:"Retour au guide de la ville",label:"Monument"},
it:{hubTitle:"Scopri i monumenti di Jaroměřice",hubIntro:"Una guida dedicata al castello barocco e agli altri luoghi importanti della città.",memberTitle:"Altri monumenti di Jaroměřice nad Rokytnou",memberIntro:"Continua verso altri monumenti vicini oppure torna alla guida della città.",parent:"Torna alla guida della città",label:"Monumento"},
nl:{hubTitle:"Ontdek de bezienswaardigheden van Jaroměřice",hubIntro:"Een speciale gids voor het barokke kasteel en andere bijzondere plekken in de stad.",memberTitle:"Andere bezienswaardigheden in Jaroměřice nad Rokytnou",memberIntro:"Ontdek andere bezienswaardigheden in de buurt of keer terug naar de stadsgids.",parent:"Terug naar de stadsgids",label:"Bezienswaardigheid"}
};
const ZELIV_LANDMARK_COPY={
cs:{hubTitle:"Objevujte památky Želiva",hubIntro:"Samostatný průvodce po premonstrátském klášteře a jeho dějinách.",memberTitle:"Další památky v okolí Želiva",memberIntro:"Pokračujte k dalším památkám v místním okolí nebo se vraťte na průvodce obcí.",parent:"Zpět na průvodce obcí Želiv",label:"Památka"},
de:{hubTitle:"Sehenswürdigkeiten in Želiv entdecken",hubIntro:"Ein eigener Führer zum Prämonstratenserkloster und seiner Geschichte.",memberTitle:"Weitere Sehenswürdigkeiten bei Želiv",memberIntro:"Entdecken Sie weitere Orte in der Umgebung oder kehren Sie zum Ortsführer zurück.",parent:"Zurück zum Ortsführer Želiv",label:"Sehenswürdigkeit"},
en:{hubTitle:"Explore Želiv’s heritage",hubIntro:"A dedicated guide to the Premonstratensian monastery and its history.",memberTitle:"Other landmarks near Želiv",memberIntro:"Continue to other nearby heritage sites or return to the Želiv village guide.",parent:"Back to the Želiv village guide",label:"Landmark"},
es:{hubTitle:"Descubre el patrimonio de Želiv",hubIntro:"Una guía dedicada al monasterio premonstratense y a su historia.",memberTitle:"Otros monumentos cerca de Želiv",memberIntro:"Continúa hacia otros lugares cercanos o vuelve a la guía del pueblo.",parent:"Volver a la guía de Želiv",label:"Monumento"},
fr:{hubTitle:"Découvrir le patrimoine de Želiv",hubIntro:"Un guide consacré au monastère des Prémontrés et à son histoire.",memberTitle:"Autres monuments près de Želiv",memberIntro:"Poursuivez vers d’autres lieux proches ou revenez au guide du village.",parent:"Retour au guide du village de Želiv",label:"Monument"},
it:{hubTitle:"Scopri il patrimonio di Želiv",hubIntro:"Una guida dedicata al monastero dei premostratensi e alla sua storia.",memberTitle:"Altri monumenti vicino a Želiv",memberIntro:"Continua verso altri luoghi vicini oppure torna alla guida del villaggio.",parent:"Torna alla guida del villaggio di Želiv",label:"Monumento"},
nl:{hubTitle:"Ontdek het erfgoed van Želiv",hubIntro:"Een speciale gids voor het premonstratenzerklooster en zijn geschiedenis.",memberTitle:"Andere bezienswaardigheden bij Želiv",memberIntro:"Ontdek andere plekken in de omgeving of keer terug naar de dorpsgids.",parent:"Terug naar de dorpsgids van Želiv",label:"Bezienswaardigheid"}
};
export async function localLandmarkDiscoveryHtml(lang,id,options={}){
 const sourceRegistry=options.registry||registry;
 const loadRelations=options.loadRelations||getLocalLandmarkRelations;
 const eligibleLandmark=d=>eligible(d)&&d.discovery_scope==="local_cluster"&&d.local_discovery_mode==="nearest_eight"&&typeof d.local_discovery_group==="string"&&d.local_discovery_group.length>0;
 const current=sourceRegistry.destinations.find(d=>d.id===id&&d.record_status==="active");if(!current)return "";
 const isHub=current.discovery_scope!=="local_cluster";
 const parentId=isHub?current.id:current.parent_id;
 const copy=(parentId==="cz-prague"?PRAGUE_LANDMARK_COPY:parentId==="cz-jaromerice-nad-rokytnou"?JAROMERICE_LANDMARK_COPY:parentId==="cz-zeliv"?ZELIV_LANDMARK_COPY:LANDMARK_COPY)[lang];if(!copy)return "";
 let items=[],parent=null;
 if(isHub){
  items=sourceRegistry.destinations.filter(d=>eligibleLandmark(d)&&d.parent_id===current.id&&d.supported_languages.includes(lang)).sort((a,b)=>name(a,lang).localeCompare(name(b,lang)));
  if(!items.length)return "";
 }else{
  if(!eligibleLandmark(current))return "";
  parent=sourceRegistry.destinations.find(d=>d.id===current.parent_id&&eligible(d)&&d.discovery_scope!=="local_cluster"&&d.supported_languages.includes(lang));
  if(!parent)return "";
  const data=await loadRelations(current.id);
  const links=data?.[lang]||[];
  const seen=new Set();
  items=links.filter(link=>{
   if(!link||typeof link.id!=="string"||seen.has(link.id)||link.id===current.id)return false;
   seen.add(link.id);
   const target=sourceRegistry.destinations.find(d=>d.id===link.id);
   return target&&eligibleLandmark(target)&&target.parent_id===current.parent_id&&target.local_discovery_group===current.local_discovery_group&&target.supported_languages.includes(lang);
  }).slice(0,8).map(link=>sourceRegistry.destinations.find(d=>d.id===link.id));
 }
 const card=(d,label,extra="")=>{
  const photo=LANDMARK_PHOTOS[d.id];
  const image=photo?'<span class="destination-local-card-media"><img src="'+esc(photo.src)+'" alt="" loading="lazy" decoding="async"></span>':"";
  return '<a class="destination-local-card destination-local-landmark-card '+extra+'" href="/'+lang+esc(d.route)+'"><span class="destination-local-card-copy"><strong>'+esc(name(d,lang))+'</strong><span>'+esc(label)+'</span></span>'+image+'</a>';
 };
 const cards=items.map(d=>card(d,copy.label)).join("");
 const heading=isHub?copy.hubTitle:copy.memberTitle,intro=isHub?copy.hubIntro:copy.memberIntro;
 const parentCard=parent?'<nav class="destination-local-parent-nav" aria-label="'+esc(copy.parent)+'">'+card(parent,copy.parent,"destination-local-parent")+'</nav>':"";
 return '<section id="destination-local-landmarks" class="destination-local-cluster destination-local-landmarks" aria-labelledby="destination-local-landmarks-title"><div class="destination-local-inner"><h2 id="destination-local-landmarks-title">'+esc(heading)+'</h2><p>'+esc(intro)+'</p>'+parentCard+'<nav class="destination-local-grid" aria-label="'+esc(heading)+'">'+cards+'</nav></div></section><style>.destination-local-landmarks{padding:38px clamp(23px,7vw,100px) 58px;border-top:1px solid #293b4c;background:#172b3d;color:#e9edf0}.destination-local-landmarks .destination-local-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;max-width:760px}.destination-local-landmarks .destination-local-card{box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;gap:16px;width:100%;min-height:112px;padding:12px 14px 12px 20px;border:1px solid #526779;border-radius:12px;background:#142437;color:#eef2f4;text-decoration:none;overflow:hidden}.destination-local-landmarks .destination-local-card-copy{display:flex;flex:1;min-width:0;flex-direction:column;gap:8px}.destination-local-landmarks .destination-local-card strong{display:block;font:600 16px/1.35 Manrope,sans-serif;color:#eef2f4;overflow-wrap:anywhere}.destination-local-landmarks .destination-local-card-copy>span{display:block;color:#e5a45f;font-size:13px;line-height:1.4}.destination-local-landmarks .destination-local-card-media{display:block;flex:0 0 clamp(104px,30%,180px);width:clamp(104px,30%,180px);height:88px;border-radius:8px;overflow:hidden;background:#26394a}.destination-local-landmarks .destination-local-card-media img{display:block;width:100%;height:100%;object-fit:cover}.destination-local-landmarks .destination-local-card:hover,.destination-local-landmarks .destination-local-card:focus-visible{border-color:#e5a45f;outline:none}.destination-local-landmarks .destination-local-parent-nav{margin:0 0 14px}.destination-local-landmarks .destination-local-parent{border-color:#526779}.destination-local-landmarks .destination-local-parent .destination-local-card-media{flex-basis:clamp(104px,30%,180px)}@media(max-width:380px){.destination-local-landmarks .destination-local-card{gap:10px;padding:10px}.destination-local-landmarks .destination-local-card-media{flex-basis:100px;width:100px;height:76px}}</style>';
}
