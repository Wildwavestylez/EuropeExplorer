import {getDestinationRelations} from "../../functions/_lib/relations-loader.js";
import frascatiRelations from "../../data/geography/relations/it-frascati.json" with { type: "json" };
import anzioRelations from "../../data/geography/relations/it-anzio.json" with { type: "json" };
import litvinovRelations from "../../data/geography/relations/cz-litvinov.json" with { type: "json" };
import terezínRelations from "../../data/geography/relations/cz-terezin.json" with { type: "json" };
import eisenerzRelations from "../../data/geography/relations/at-eisenerz.json" with { type: "json" };
import radmerRelations from "../../data/geography/relations/at-radmer.json" with { type: "json" };
import vordernbergRelations from "../../data/geography/relations/at-vordernberg.json" with { type: "json" };
import trofaiachRelations from "../../data/geography/relations/at-trofaiach.json" with { type: "json" };
import schweinfurtRelations from "../../data/geography/relations/de-schweinfurt.json" with { type: "json" };
import gummersbachRelations from "../../data/geography/relations/de-gummersbach.json" with { type: "json" };

const LOCAL_RELATIONS = {
 "it-frascati": frascatiRelations.locales,
 "it-anzio": anzioRelations.locales,
 "cz-litvinov": litvinovRelations.locales,
 "cz-terezin": terezínRelations.locales,
 "at-eisenerz": eisenerzRelations.locales,
 "at-radmer": radmerRelations.locales,
 "at-vordernberg": vordernbergRelations.locales,
 "at-trofaiach": trofaiachRelations.locales,
 "de-schweinfurt": schweinfurtRelations.locales,
 "de-gummersbach": gummersbachRelations.locales
};
import regionRegistry from "../../data/geography/regions.json" with { type: "json" };
import destinationRegistry from "../../data/geography/registry.json" with { type: "json" };
import destinationPhotos from "../../data/geography/destination-photos.json" with { type: "json" };

const COPY={
 cs:{heading:"Pokračujte v objevování Evropy",intro:"Osm nejbližších dalších míst podle skutečné vzdálenosti – i za hranicemi států.",distance:"přibližně",current:"Právě prohlížíte"},
 de:{heading:"Europa weiter entdecken",intro:"Die acht nächstgelegenen weiteren Orte nach tatsächlicher Entfernung – auch über Ländergrenzen hinweg.",distance:"ca.",current:"Aktuelle Seite"},
 en:{heading:"Keep exploring Europe",intro:"The eight closest other destinations by actual distance, including places across national borders.",distance:"approx.",current:"Current page"},
 es:{heading:"Sigue descubriendo Europa",intro:"Los otros ocho destinos más cercanos según la distancia real, también al otro lado de las fronteras.",distance:"aprox.",current:"Página actual"},
 fr:{heading:"Continuez à explorer l’Europe",intro:"Les huit autres destinations les plus proches à vol d’oiseau, y compris au-delà des frontières.",distance:"env.",current:"Page actuelle"},
 it:{heading:"Continua a esplorare l’Europa",intro:"Le altre otto destinazioni più vicine in base alla distanza reale, anche oltre i confini nazionali.",distance:"circa",current:"Pagina attuale"},
 nl:{heading:"Ontdek verder in Europa",intro:"De acht dichtstbijzijnde andere bestemmingen op basis van de werkelijke afstand, ook over landsgrenzen heen.",distance:"ca.",current:"Huidige pagina"}
};
const TYPE={
 cs:{city:"město",landmark:"památka",historic_area:"historická oblast",neighbourhood:"čtvrť",destination_cluster:"oblast",region:"region",natural_place:"přírodní místo",museum:"muzeum",other:"místo"},
 de:{city:"Stadt",landmark:"Sehenswürdigkeit",historic_area:"historisches Viertel",neighbourhood:"Stadtviertel",destination_cluster:"Gebiet",region:"Region",natural_place:"Naturort",museum:"Museum",other:"Ort"},
 en:{city:"City",landmark:"Landmark",historic_area:"Historic area",neighbourhood:"Neighbourhood",destination_cluster:"Area",region:"Region",natural_place:"Natural place",museum:"Museum",other:"Place"},
 es:{city:"Ciudad",landmark:"Monumento",historic_area:"Casco histórico",neighbourhood:"Barrio",destination_cluster:"Zona",region:"Región",natural_place:"Lugar natural",museum:"Museo",other:"Lugar"},
 fr:{city:"Ville",landmark:"Monument",historic_area:"Quartier historique",neighbourhood:"Quartier",destination_cluster:"Zone",region:"Région",natural_place:"Site naturel",museum:"Musée",other:"Lieu"},
 it:{city:"Città",landmark:"Monumento",historic_area:"Centro storico",neighbourhood:"Quartiere",destination_cluster:"Area",region:"Regione",natural_place:"Luogo naturale",museum:"Museo",other:"Luogo"},
 nl:{city:"Stad",landmark:"Bezienswaardigheid",historic_area:"Historisch gebied",neighbourhood:"Wijk",destination_cluster:"Gebied",region:"Regio",natural_place:"Natuurgebied",museum:"Museum",other:"Plaats"}
};
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

export async function destinationDiscoveryHtml(lang,id){
 const t=COPY[lang];
 if(!t)return"";
 const source=destinationRegistry.destinations.find(item=>item.id===id);
 if(source?.discovery_scope==="local_cluster")return"";
 const eligibleDestinations=(destinationRegistry.destinations||[]).filter(item=>item.record_status==="active"&&["source_implemented","published"].includes(item.publication_status)&&item.discovery_scope!=="local_cluster"&&item.source_file&&item.route&&item.coordinates&&item.supported_languages?.includes(lang));
 const distanceKm=(a,b)=>{const rad=value=>value*Math.PI/180;const dLat=rad(b.lat-a.lat),dLon=rad(b.lon-a.lon);const h=Math.sin(dLat/2)**2+Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(dLon/2)**2;return 6371*2*Math.atan2(Math.sqrt(h),Math.sqrt(1-h));};
 const stored=LOCAL_RELATIONS[id]?.[lang]||(await getDestinationRelations(id))?.[lang]||[];
 const links=source?.coordinates?(stored.length?stored:eligibleDestinations.filter(item=>item.id!==id).map(item=>({...item,distance_km:Math.round(distanceKm(source.coordinates,item.coordinates))})).sort((a,b)=>distanceKm(source.coordinates,a.coordinates)-distanceKm(source.coordinates,b.coordinates)||a.id.localeCompare(b.id)).slice(0,8).map(item=>({id:item.id,name:item.localized_names?.[lang]||item.name,route:item.route,type:item.type,distance_km:item.distance_km}))):[];
 const activeDestinationIds=new Set((destinationRegistry.destinations||[]).filter(item=>item.record_status==="active"&&["source_implemented","published"].includes(item.publication_status)&&item.source_file&&item.supported_languages?.includes(lang)).map(item=>item.id));
 const validLinks=Array.isArray(links)?links.filter(item=>activeDestinationIds.has(item.id)&&item.route):[];
 if(validLinks.length!==8)return "";
 const region=(regionRegistry.regions||[]).find(item=>item.record_status==="active"&&["source_implemented","published"].includes(item.publication_status)&&item.source_file&&item.route&&item.supported_languages?.includes(lang)&&item.destination_ids?.includes(id));
 const regionName=region?.localized_names?.[lang]||region?.name||"";
 const regionContext=region?'<p class="destination-discovery-region">'+esc(regionName)+'</p>':"";
 const regionLink=region?'<a class="destination-discovery-region-link" href="/'+lang+esc(region.route)+'">'+esc(regionName)+' – '+esc(t.current)+' ↗</a>':"";
 const cards=validLinks.map(x=>{
  const photo=destinationPhotos.photos?.[x.id];
  const usablePhoto=photo&&photo.src&&photo.filePage&&photo.author&&photo.license&&photo.licenseUrl&&/^https:\/\/(?:upload|thumb)\.wikimedia\.org|^https:\/\/commons\.wikimedia\.org/.test(photo.src);
  const image=usablePhoto?'<span class="destination-discovery-card-media"><img src="'+esc(photo.src)+'" alt="" loading="lazy" decoding="async"></span>':"";
  const attribution=usablePhoto?'<span class="destination-discovery-attribution"><a href="'+esc(photo.filePage)+'" target="_blank" rel="noopener noreferrer">Photo: '+esc(photo.author)+'</a> · <a href="'+esc(photo.licenseUrl)+'" target="_blank" rel="noopener noreferrer">'+esc(photo.license)+'</a></span>':"";
  return '<div class="destination-discovery-item"><a class="destination-discovery-card" href="/'+lang+esc(x.route)+'"><span class="destination-discovery-card-copy"><strong>'+esc(x.name)+'</strong><span>'+esc(TYPE[lang]?.[x.type]||TYPE[lang]?.other||x.type)+'</span><small>'+esc(t.distance)+' '+x.distance_km+' km</small></span>'+image+'</a>'+attribution+'</div>';
 }).join("");
 return'<section id="destination-discovery" class="destination-discovery" aria-labelledby="destination-discovery-title"><div class="destination-discovery-inner">'+regionContext+'<h2 id="destination-discovery-title">'+esc(t.heading)+'</h2><p>'+esc(t.intro)+'</p><div class="destination-discovery-grid">'+cards+'</div>'+regionLink+'</div></section><style>.destination-discovery{padding:42px clamp(23px,7vw,100px) 64px;border-top:1px solid #293b4c;background:#101c2b;color:#e9edf0}.destination-discovery-inner{max-width:1180px;margin:0 auto}.destination-discovery-region{margin:0 0 8px;color:#e5a45f;font:11px monospace;letter-spacing:1.3px;text-transform:uppercase}.destination-discovery h2{font:700 clamp(22px,3vw,32px) Manrope,sans-serif;color:#f4f1e9;margin:0 0 12px}.destination-discovery p:not(.destination-discovery-region){max-width:760px;color:#aab8c2;line-height:1.7;margin:0 0 24px}.destination-discovery-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px}.destination-discovery-item{min-width:0}.destination-discovery-card{box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:112px;padding:12px 14px 12px 18px;border:1px solid #34495b;border-radius:8px;background:#142437;color:#eef2f4;text-decoration:none;overflow:hidden}.destination-discovery-card-copy{display:flex;flex:1;min-width:0;flex-direction:column;gap:8px}.destination-discovery-card strong{font:600 15px Manrope,sans-serif;overflow-wrap:anywhere}.destination-discovery-card-copy>span{color:#aab8c2;font-size:12px}.destination-discovery-card small{margin-top:auto;color:#e5a45f;font:11px monospace}.destination-discovery-card-media{display:block;flex:0 0 clamp(104px,30%,180px);width:clamp(104px,30%,180px);height:88px;border-radius:8px;overflow:hidden;background:#26394a}.destination-discovery-card-media img{display:block;width:100%;height:100%;object-fit:cover}.destination-discovery-attribution{display:block;margin:5px 3px 0;color:#8294a2;font-size:10px;line-height:1.4}.destination-discovery-attribution a{color:#aab8c2;text-decoration:none}.destination-discovery-attribution a:hover{text-decoration:underline;color:#f2b36e}.destination-discovery-card:hover,.destination-discovery-card:focus-visible{border-color:#e5a45f;outline:none}.destination-discovery-region-link{display:inline-block;margin-top:24px;color:#f2b36e;text-decoration:none;font-weight:700}.destination-discovery-region-link:hover{text-decoration:underline}</style>';
}
