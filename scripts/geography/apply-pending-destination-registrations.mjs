import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..')
const REGISTRY=path.join(ROOT,'data/geography/registry.json')
const PENDING=path.join(ROOT,'data/geography/pending-destination-additions')
const targetIds=(process.env.EE_PENDING_DESTINATION_IDS||'').split(',').map(value=>value.trim()).filter(Boolean)
const targetFiles=new Set(targetIds.map(id=>'it-'+id.replace(/^it-/,'')+'.json'))
const files=fs.existsSync(PENDING)?fs.readdirSync(PENDING).filter(name=>name.endsWith('.json')&&(!targetFiles.size||targetFiles.has(name))).sort():[]
// Register one destination per CI pass so spatial and relation artifacts can
// use the supported one-version incremental path instead of a full rebuild.
if(files.length>1)files.splice(1)
if(!files.length){
 if(process.env.GITHUB_OUTPUT)fs.appendFileSync(process.env.GITHUB_OUTPUT,'pending_destination_ids=\n')
 console.log('No pending destination registrations.');process.exit(0)
}
const registry=JSON.parse(fs.readFileSync(REGISTRY,'utf8'))
const ids=new Set(registry.destinations.map(item=>item.id))
const routes=new Set(registry.destinations.map(item=>item.route))
const added=[]
for(const file of files){
 const full=path.join(PENDING,file)
 const parsed=JSON.parse(fs.readFileSync(full,'utf8'))
 const records=Array.isArray(parsed)?parsed:[parsed]
 for(const item of records){
  if(!item||typeof item!=='object'||!item.id||!item.route||!item.source_file)throw new Error('Pending destination must include id, route and source_file: '+file)
  if(ids.has(item.id))throw new Error('Destination ID already exists: '+item.id)
  if(routes.has(item.route))throw new Error('Destination route already exists: '+item.route)
  if(!fs.existsSync(path.join(ROOT,item.source_file)))throw new Error('Missing destination source: '+item.source_file)
  if(!Array.isArray(item.supported_languages)||!['cs','de','en','es','fr','it','nl'].every(lang=>item.supported_languages.includes(lang)))throw new Error('Destination must support all seven languages: '+item.id)
  if(!Number.isFinite(item.coordinates?.lat)||!Number.isFinite(item.coordinates?.lon))throw new Error('Destination has invalid coordinates: '+item.id)
  if(item.record_status!=='active'||!['source_implemented','published'].includes(item.publication_status))throw new Error('Destination is not active and implemented: '+item.id)
  ids.add(item.id);routes.add(item.route);registry.destinations.push(item);added.push(item.id)
 }
 fs.rmSync(full)
}
registry.registry_version+=added.length
registry.updated_at=new Date().toISOString().slice(0,10)
fs.writeFileSync(REGISTRY,JSON.stringify(registry,null,2)+'\n')
if(process.env.GITHUB_OUTPUT)fs.appendFileSync(process.env.GITHUB_OUTPUT,'pending_destination_ids='+added.join(',')+'\n')
console.log('Incrementally registered pending destination(s): '+added.join(', ')+'; registry version '+registry.registry_version+'; remaining pending files: '+(fs.existsSync(PENDING)?fs.readdirSync(PENDING).filter(name=>name.endsWith('.json')).length:0))
