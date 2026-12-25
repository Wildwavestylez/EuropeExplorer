import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {validateRegistry} from "./validate-registry.mjs";

const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"../..");
const readJson=relative=>JSON.parse(fs.readFileSync(path.join(ROOT,relative),"utf8"));
const writeJson=(relative,value)=>fs.writeFileSync(path.join(ROOT,relative),JSON.stringify(value,null,2)+"\n");
const eligible=d=>d.record_status==="active"&&["source_implemented","published"].includes(d.publication_status)&&Boolean(d.source_file)&&Boolean(d.route);
const radians=degrees=>degrees*Math.PI/180;
export function haversineKm(a,b){
 const dLat=radians(b.lat-a.lat),dLon=radians(b.lon-a.lon);
 const lat1=radians(a.lat),lat2=radians(b.lat);
 const h=Math.sin(dLat/2)**2+Math.cos(lat1)*Math.cos(lat2)*Math.sin(dLon/2)**2;
 return 6371.0088*2*Math.atan2(Math.sqrt(h),Math.sqrt(1-h));
}
export function buildLocalLandmarkRelations(registry,{limit=8}={}){
 validateRegistry(registry);
 if(!Number.isSafeInteger(limit)||limit<1||limit>8)throw Error("Local landmark relation limit must be an integer from 1 to 8.");
 const active=registry.destinations.filter(eligible);
 const sources=active.filter(d=>d.discovery_scope==="local_cluster"&&d.local_discovery_mode==="nearest_eight");
 const relations={};
 for(const source of sources){
  const locales={};
  for(const locale of source.supported_languages){
   const ranked=active
    .filter(candidate=>candidate.id!==source.id
      &&candidate.discovery_scope==="local_cluster"
      &&candidate.local_discovery_mode==="nearest_eight"
      &&candidate.parent_id===source.parent_id
      &&candidate.local_discovery_group===source.local_discovery_group
      &&candidate.supported_languages.includes(locale))
    .map(candidate=>({destination:candidate,distance:haversineKm(source.coordinates,candidate.coordinates)}))
    .sort((a,b)=>a.distance-b.distance||(a.destination.id<b.destination.id?-1:a.destination.id>b.destination.id?1:0))
    .slice(0,limit)
    .map(({destination,distance})=>({
      id:destination.id,
      name:destination.localized_names?.[locale]||destination.name,
      route:destination.route,
      type:destination.type,
      distance_km:Math.round(distance*100)/100
    }));
   locales[locale]=ranked;
  }
  relations[source.id]=locales;
 }
 return {
  schema_version:1,
  generation_mode:"local_landmark_nearest_eight",
  source_registry_version:registry.registry_version,
  limit,
  destination_count:Object.keys(relations).length,
  relations
 };
}
function writeLocalRelationShards(output){
 const directory=path.join(ROOT,"data/geography/local-relations");
 fs.mkdirSync(directory,{recursive:true});
 const ids=Object.keys(output.relations).sort();
 for(const id of ids){
  if(!/^[a-z0-9-]+$/.test(id))throw Error("Unsafe local destination ID: "+id);
  writeJson("data/geography/local-relations/"+id+".json",{destination_id:id,locales:output.relations[id]});
 }
 const activeFiles=new Set(ids.map(id=>id+".json"));
 for(const filename of fs.readdirSync(directory)){
  if(/^[a-z0-9-]+\.json$/.test(filename)&&!activeFiles.has(filename))fs.unlinkSync(path.join(directory,filename));
 }
}
function writeLocalRelationLoader(output){
 const ids=Object.keys(output.relations).sort();
 const loaderLines=ids.length?[
  "const loaders = {",
  ...ids.map(id=>{
   if(!/^[a-z0-9-]+$/.test(id))throw Error("Unsafe local relation loader ID: "+id);
   return "  "+JSON.stringify(id)+": () => import(\"../../data/geography/local-relations/"+id+".json\", { with: { type: \"json\" } }),";
  }),
  "};"
 ]:["const loaders = {};"];
 const lines=[
  "// Generated local landmark relation-shard loader. Do not edit by hand.",
  "// These imports are separate from the global nearest-eight relation loader.",
  ...loaderLines,
  "",
  "export async function getLocalLandmarkRelations(id) {",
  "  const load = loaders[id];",
  "  if (!load) return null;",
  "  const module = await load();",
  "  return module.default?.locales ?? null;",
  "}",
  ""
 ];
 fs.writeFileSync(path.join(ROOT,"seo-pages/_lib/local-relations-loader.js"),lines.join("\n"));
}

if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const registry=readJson("data/geography/registry.json");
 validateRegistry(registry);
 for(const destination of registry.destinations.filter(d=>d.record_status==="active"&&["source_implemented","published"].includes(d.publication_status)&&d.discovery_scope==="local_cluster"&&d.local_discovery_mode==="nearest_eight")){
  const sourceFile=path.resolve(ROOT,destination.source_file||"");
  if(!destination.source_file||!sourceFile.startsWith(ROOT+path.sep)||!fs.existsSync(sourceFile)){
   throw Error("Missing implemented source file for local landmark "+destination.id+": "+(destination.source_file||"(none)"));
  }
 }
 const output=buildLocalLandmarkRelations(registry);
 for (const destination of registry.destinations.filter(d=>d.record_status==="active"&&["source_implemented","published"].includes(d.publication_status)&&d.discovery_scope==="local_cluster"&&d.local_discovery_mode==="nearest_eight")) {
  const locales=output.relations[destination.id];
  if (!locales) throw Error("Missing local nearest-eight shard for " + destination.id);
  for (const locale of destination.supported_languages) {
   const links=locales[locale];
   if (!Array.isArray(links)||links.length>8||new Set(links.map(link=>link.id)).size!==links.length) throw Error("Invalid local nearest-eight list for " + destination.id + " [" + locale + "]");
   for (const link of links) {
    const target=registry.destinations.find(item=>item.id===link.id);
    if (!target||target.parent_id!==destination.parent_id||target.local_discovery_group!==destination.local_discovery_group||target.discovery_scope!=="local_cluster") throw Error("Local relation crosses cluster boundary: " + destination.id + " -> " + link.id);
   }
  }
 }
 writeLocalRelationShards(output);
 console.log('Validated and regenerated local landmark relations for ' + Object.keys(output.relations).length + ' active pages across supported locales.');
 writeLocalRelationLoader(output);
 console.log("Generated isolated local landmark nearest-eight shards: "+output.destination_count+" pages; sources: "+Object.keys(output.relations).sort().join(", ")+"; global relations and spatial/source indexes were not read or modified.");
}
