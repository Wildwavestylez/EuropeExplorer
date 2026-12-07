import registry from "../../data/geography/registry.json" assert { type: "json" };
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
 const current=registry.destinations.find(d=>d.id===id&&d.record_status==="active");if(!current)return "";
 const members=registry.destinations.filter(d=>eligible(d)&&d.discovery_scope==="local_cluster");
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
 const cards=items.map(d=>'<a class="destination-local-card" href="/'+lang+esc(d.route)+'"><strong>'+esc(name(d,lang))+'</strong><span>'+esc(d.discovery_scope==="local_cluster"?(TYPE[lang]?.[d.type]||d.type):t.hubLabel)+'</span></a>').join("");
 const heading=isHub?t.hubTitle:t.memberTitle,intro=isHub?t.hubIntro:t.memberIntro;
 return '<section id="destination-local-cluster" class="destination-local-cluster" aria-labelledby="destination-local-cluster-title"><div class="destination-local-inner"><h2 id="destination-local-cluster-title">'+esc(heading)+'</h2><p>'+esc(intro)+'</p><nav class="destination-local-grid" aria-label="'+esc(heading)+'">'+cards+'</nav></div></section><style>.destination-local-cluster{padding:38px clamp(23px,7vw,100px) 58px;border-top:1px solid #293b4c;background:#142437;color:#e9edf0}.destination-local-inner{max-width:1180px;margin:0 auto}.destination-local-cluster h2{font:700 clamp(22px,3vw,32px) Manrope,sans-serif;color:#f4f1e9;margin:0 0 12px}.destination-local-cluster p{max-width:760px;color:#aab8c2;line-height:1.7;margin:0 0 24px}.destination-local-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px}.destination-local-card{display:flex;flex-direction:column;gap:8px;min-height:92px;padding:18px;border:1px solid #34495b;border-radius:8px;background:#101c2b;color:#eef2f4;text-decoration:none}.destination-local-card strong{font:600 15px Manrope,sans-serif}.destination-local-card span{color:#e5a45f;font-size:12px}.destination-local-card:hover{border-color:#e5a45f}</style>';
}