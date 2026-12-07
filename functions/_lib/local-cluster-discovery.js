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
 const cards=items.map(d=>'<a class="destination-local-card" href="/'+lang+esc(d.route)+'"><strong>'+esc(name(d,lang))+'</strong><span>'+esc(d.discovery_scope==="local_cluster"?(TYPE[lang]?.[d.type]||d.type):t.hubLabel)+'</span></a>').join("");
 const heading=isHub?t.hubTitle:t.memberTitle,intro=isHub?t.hubIntro:t.memberIntro;
 return '<section id="destination-local-cluster" class="destination-local-cluster" aria-labelledby="destination-local-cluster-title"><div class="destination-local-inner"><h2 id="destination-local-cluster-title">'+esc(heading)+'</h2><p>'+esc(intro)+'</p><nav class="destination-local-grid" aria-label="'+esc(heading)+'">'+cards+'</nav></div></section><style>.destination-local-cluster{padding:38px clamp(23px,7vw,100px) 58px;border-top:1px solid #293b4c;background:#142437;color:#e9edf0}.destination-local-inner{max-width:1180px;margin:0 auto}.destination-local-cluster h2{font:700 clamp(22px,3vw,32px) Manrope,sans-serif;color:#f4f1e9;margin:0 0 12px}.destination-local-cluster p{max-width:760px;color:#aab8c2;line-height:1.7;margin:0 0 24px}.destination-local-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px}.destination-local-card{display:flex;flex-direction:column;gap:8px;min-height:92px;padding:18px;border:1px solid #34495b;border-radius:8px;background:#101c2b;color:#eef2f4;text-decoration:none}.destination-local-card strong{font:600 15px Manrope,sans-serif}.destination-local-card span{color:#e5a45f;font-size:12px}.destination-local-card:hover{border-color:#e5a45f}</style>';
}

const LANDMARK_COPY={
cs:{hubTitle:"Objevujte římské památky",hubIntro:"Samostatní průvodci po významných památkách Říma.",memberTitle:"Další blízké římské památky",memberIntro:"Pokračujte k dalším památkám v okolí nebo se vraťte na hlavní průvodce Římem.",parent:"Zpět na průvodce městem",label:"Památka"},
de:{hubTitle:"Roms Sehenswürdigkeiten entdecken",hubIntro:"Eigene Reiseführer zu bedeutenden Sehenswürdigkeiten Roms.",memberTitle:"Weitere Sehenswürdigkeiten in der Nähe",memberIntro:"Entdecke weitere Sehenswürdigkeiten in der Umgebung oder kehre zum Rom-Stadtführer zurück.",parent:"Zurück zum Stadtführer",label:"Sehenswürdigkeit"},
en:{hubTitle:"Explore Rome's landmarks",hubIntro:"Dedicated guides to Rome's most important landmarks.",memberTitle:"Nearby landmarks",memberIntro:"Continue to other nearby landmarks or return to the main Rome city guide.",parent:"Back to the city guide",label:"Landmark"},
es:{hubTitle:"Descubre los monumentos de Roma",hubIntro:"Guías independientes de los monumentos más importantes de Roma.",memberTitle:"Otros monumentos cercanos",memberIntro:"Continúa hacia otros monumentos cercanos o vuelve a la guía principal de Roma.",parent:"Volver a la guía de la ciudad",label:"Monumento"},
fr:{hubTitle:"Découvrir les monuments de Rome",hubIntro:"Des guides dédiés aux principaux monuments de Rome.",memberTitle:"Autres monuments à proximité",memberIntro:"Poursuivez vers d'autres monuments proches ou revenez au guide principal de Rome.",parent:"Retour au guide de la ville",label:"Monument"},
it:{hubTitle:"Scopri i monumenti di Roma",hubIntro:"Guide dedicate ai monumenti più importanti di Roma.",memberTitle:"Altri monumenti nelle vicinanze",memberIntro:"Continua verso altri monumenti vicini oppure torna alla guida principale di Roma.",parent:"Torna alla guida della città",label:"Monumento"},
nl:{hubTitle:"Ontdek de bezienswaardigheden van Rome",hubIntro:"Speciale gidsen voor de belangrijkste bezienswaardigheden van Rome.",memberTitle:"Andere bezienswaardigheden in de buurt",memberIntro:"Ontdek andere bezienswaardigheden in de buurt of keer terug naar de hoofdgids van Rome.",parent:"Terug naar de stadsgids",label:"Bezienswaardigheid"}
};
export async function localLandmarkDiscoveryHtml(lang,id,options={}){
 const copy=LANDMARK_COPY[lang];if(!copy)return "";
 const sourceRegistry=options.registry||registry;
 const loadRelations=options.loadRelations||getLocalLandmarkRelations;
 const eligibleLandmark=d=>eligible(d)&&d.discovery_scope==="local_cluster"&&d.local_discovery_mode==="nearest_eight"&&typeof d.local_discovery_group==="string"&&d.local_discovery_group.length>0;
 const current=sourceRegistry.destinations.find(d=>d.id===id&&d.record_status==="active");if(!current)return "";
 const isHub=current.discovery_scope!=="local_cluster";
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
 const cards=items.map(d=>'<a class="destination-local-card" href="/'+lang+esc(d.route)+'"><strong>'+esc(name(d,lang))+'</strong><span>'+esc(copy.label)+'</span></a>').join("");
 const heading=isHub?copy.hubTitle:copy.memberTitle,intro=isHub?copy.hubIntro:copy.memberIntro;
 const parentCard=parent?'<a class="destination-local-card destination-local-parent" href="/'+lang+esc(parent.route)+'"><strong>'+esc(name(parent,lang))+'</strong><span>'+esc(copy.parent)+'</span></a>':"";
 return '<section id="destination-local-landmarks" class="destination-local-cluster destination-local-landmarks" aria-labelledby="destination-local-landmarks-title"><div class="destination-local-inner"><h2 id="destination-local-landmarks-title">'+esc(heading)+'</h2><p>'+esc(intro)+'</p>'+(parentCard?'<nav class="destination-local-parent-nav" aria-label="'+esc(copy.parent)+'">'+parentCard+'</nav>':"")+'<nav class="destination-local-grid" aria-label="'+esc(heading)+'">'+cards+'</nav></div></section><style>.destination-local-landmarks{padding:38px clamp(23px,7vw,100px) 58px;border-top:1px solid #293b4c;background:#172b3d;color:#e9edf0}.destination-local-landmarks .destination-local-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;max-width:760px}.destination-local-landmarks .destination-local-card{box-sizing:border-box;display:flex;flex-direction:column;justify-content:center;gap:8px;width:100%;min-height:76px;padding:18px 20px;border:1px solid #526779;border-radius:8px;background:#142437;color:#eef2f4;text-decoration:none}.destination-local-landmarks .destination-local-card strong{display:block;font:600 16px Manrope,sans-serif;color:#eef2f4}.destination-local-landmarks .destination-local-card span{display:block;color:#e5a45f;font-size:13px}.destination-local-landmarks .destination-local-card:hover,.destination-local-landmarks .destination-local-card:focus-visible{border-color:#e5a45f;outline:none}.destination-local-parent-nav{margin:0 0 14px}.destination-local-parent{border-color:#e5a45f}</style>';
}
