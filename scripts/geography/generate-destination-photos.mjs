import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";

const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"../..");
const REGISTRY_PATH=path.join(ROOT,"data/geography/registry.json");
const OUTPUT_PATH=path.join(ROOT,"data/geography/destination-photos.json");
const registry=JSON.parse(fs.readFileSync(REGISTRY_PATH,"utf8"));
const REGIONS_PATH=path.join(ROOT,"data/geography/regions.json");
const regions=JSON.parse(fs.readFileSync(REGIONS_PATH,"utf8"));
const regionalHubIds=new Set((regions.regions||[]).filter(region=>region.record_status==="active"&&["source_implemented","published"].includes(region.publication_status)&&region.route&&region.source_file).map(region=>region.id));
const photos={};

function photoObject(source,sourcePath){
 const jsonImport=/import\\s+page\\s+from\\s+["']([^"']+\\.json)["']\\s+with\\s+\\{\\s*type:\\s*["']json["']\\s*\\}/m.exec(source);
 if(jsonImport){
  const pagePath=path.resolve(path.dirname(sourcePath),jsonImport[1]);
  if(pagePath.startsWith(ROOT+path.sep)&&fs.existsSync(pagePath)){
   const page=JSON.parse(fs.readFileSync(pagePath,"utf8"));
   if(page.photo)return page.photo;
  }
 }
 const marker=/(?:const|let)\s+PHOTO\s*=\s*\{/m.exec(source);
 if(!marker)return null;
 const start=marker.index+marker[0].lastIndexOf("{");
 let depth=0,quote=null,escaped=false,end=-1;
 for(let i=start;i<source.length;i++){
  const char=source[i];
  if(quote){
   if(escaped)escaped=false;
   else if(char==="\\")escaped=true;
   else if(char===quote)quote=null;
   continue;
  }
  if(char==='"'||char==="'")quote=char;
  else if(char==="{")depth++;
  else if(char==="}"&&--depth===0){end=i+1;break;}
 }
 if(end<0)throw new Error("Unclosed PHOTO object");
 const block=source.slice(start,end);
 const field=name=>{
  const match=new RegExp("['\"]?\\b"+name+"\\b['\"]?\\s*:\\s*(['\"])([\\s\\S]*?)\\1").exec(block);
  return match?.[2]?.replace(/\\(['"\\])/g,"$1")||"";
 };
 return {src:field("src"),filePage:field("filePage"),author:field("author"),license:field("license"),licenseUrl:field("licenseUrl")};
}

function isReusablePhoto(photo){
 if(!photo?.src||!photo.filePage||!photo.author||!photo.license||!photo.licenseUrl)return false;
 try{
  const src=new URL(photo.src),file=new URL(photo.filePage),license=new URL(photo.licenseUrl);
  const imageHost=["commons.wikimedia.org","upload.wikimedia.org","thumb.wikimedia.org"].includes(src.hostname);
  const commonsFile=file.hostname==="commons.wikimedia.org";
  const licenseHost=["creativecommons.org","commons.wikimedia.org"].includes(license.hostname);
  const knownLicense=/^(CC BY(?:-SA)?(?: \d+(?:\.\d+)?(?: .*?)?)?|CC0(?: \d+(?:\.\d+)?(?: .*?)?)?|Public domain(?: dedication)?|GFDL(?: .*)?)$/i.test(photo.license);
  return src.protocol==="https:"&&file.protocol==="https:"&&license.protocol==="https:"&&imageHost&&commonsFile&&licenseHost&&knownLicense;
 }catch{return false;}
}

const addIndex=process.argv.indexOf("--add");
if(addIndex!==-1){
 const destinationId=process.argv[addIndex+1];
 if(!destinationId||process.argv.length!==addIndex+2)throw new Error("Usage: node scripts/geography/generate-destination-photos.mjs --add <destination-id>");
 const current=fs.existsSync(OUTPUT_PATH)?JSON.parse(fs.readFileSync(OUTPUT_PATH,"utf8")):{photos:{}};
 const destination=(registry.destinations||[]).find(item=>item.id===destinationId);
 if(regionalHubIds.has(destinationId)){current.photos=current.photos||{};delete current.photos[destinationId];fs.writeFileSync(OUTPUT_PATH,JSON.stringify(current,null,2)+"\n");console.log("Regional hub excluded from destination photo index: "+destinationId);process.exit(0);}
 if(!destination||destination.record_status!=="active"||!["source_implemented","published"].includes(destination.publication_status)||!destination.source_file)throw new Error("Incremental photo destination must be active and published: "+destinationId);
 const sourcePath=path.resolve(ROOT,destination.source_file);
 if(!sourcePath.startsWith(ROOT+path.sep)||!fs.existsSync(sourcePath))throw new Error("Missing page source for photo update: "+destinationId);
 const photo=photoObject(fs.readFileSync(sourcePath,"utf8"),sourcePath);
 current.photos=current.photos||{};
 // Keep incremental updates byte-for-byte compatible with the full index schema.
 const canonical=photo?{src:photo.src,filePage:photo.filePage,author:photo.author,license:photo.license,licenseUrl:photo.licenseUrl}:null;
 if(isReusablePhoto(canonical))current.photos[destinationId]=canonical;
 else delete current.photos[destinationId];
 for(const [id,entry] of Object.entries(current.photos)){
  current.photos[id]={src:entry.src,filePage:entry.filePage,author:entry.author,license:entry.license,licenseUrl:entry.licenseUrl};
 }
 fs.writeFileSync(OUTPUT_PATH,JSON.stringify(current,null,2)+"\n");
 console.log("Incremental destination photo index updated: "+destinationId);
 process.exit(0);
}
for(const destination of registry.destinations||[]){
 if(regionalHubIds.has(destination.id))continue;
 if(destination.record_status!=="active"||!["source_implemented","published"].includes(destination.publication_status)||!destination.source_file)continue;
 const sourcePath=path.resolve(ROOT,destination.source_file);
 if(!sourcePath.startsWith(ROOT+path.sep)||!fs.existsSync(sourcePath))continue;
 const photo=photoObject(fs.readFileSync(sourcePath,"utf8"),sourcePath);
 if(isReusablePhoto(photo))photos[destination.id]=photo;
}
const output=JSON.stringify({photos},null,2)+"\n";
if(process.argv.includes("--check")){
 const current=fs.existsSync(OUTPUT_PATH)?JSON.parse(fs.readFileSync(OUTPUT_PATH,"utf8")):{photos:{}};
 const actual=current.photos||{};
 const expectedIds=Object.keys(photos),actualIds=Object.keys(actual);
 const missing=expectedIds.filter(id=>!actual[id]);
 const extra=actualIds.filter(id=>!photos[id]);
 const changed=expectedIds.filter(id=>actual[id]&&JSON.stringify(actual[id])!==JSON.stringify(photos[id]));
 if(missing.length||extra.length||changed.length)throw new Error("Destination photo index is stale. Missing: "+missing.join(", ")+"; extra: "+extra.join(", ")+"; changed: "+changed.join(", ")+". Run npm run geography:photos:generate.");
}else if(!fs.existsSync(OUTPUT_PATH)||fs.readFileSync(OUTPUT_PATH,"utf8")!==output){
 fs.writeFileSync(OUTPUT_PATH,output);
}
console.log("Destination photo index: "+Object.keys(photos).length+" reusable photos");
