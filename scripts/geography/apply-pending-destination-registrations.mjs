import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {execFileSync} from 'node:child_process'
import {planIncrementalGeographyUpdate} from './plan-incremental-update.mjs'
import {writeIncrementalPlan} from './write-incremental-plan.mjs'

const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..')
const REGISTRY='data/geography/registry.json'
const PENDING=path.join(ROOT,'data/geography/pending-destination-additions')
const requested=(process.env.EE_PENDING_DESTINATION_IDS||'').split(',').map(value=>value.trim()).filter(Boolean)
const targets=['it-sicilia','it-palermo','it-cefalu','it-catania','it-acireale']
const locales=['cs','de','en','es','fr','it','nl']
const readJson=file=>JSON.parse(fs.readFileSync(path.join(ROOT,file),'utf8'))
const writeJson=(file,value)=>fs.writeFileSync(path.join(ROOT,file),JSON.stringify(value,null,2)+'\n')
const rules=readJson('data/geography/rules.json')

async function addOne(id){
 const pendingFile=id+'.json'
 const full=path.join(PENDING,pendingFile)
 const registry=readJson(REGISTRY)
 const existing=registry.destinations.find(destination=>destination.id===id)
 if(existing){
  const source=existing.source_file
  if(!source||!fs.existsSync(path.join(ROOT,source)))throw new Error('Registered destination source missing: '+id)
  if(existing.route!=='/places/italy/'+id.replace(/^it-/,'')||!Array.isArray(existing.supported_languages)||!locales.every(locale=>existing.supported_languages.includes(locale)))throw new Error('Existing destination registration mismatch: '+id)
  if(id!=='it-sicilia'&&existing.parent_id!=='it-sicilia')throw new Error('Sicily city parent mismatch: '+id)
  if(fs.existsSync(full)){
   const parsed=JSON.parse(fs.readFileSync(full,'utf8')),records=Array.isArray(parsed)?parsed:[parsed]
   if(records.length!==1||records[0].id!==id||records[0].route!==existing.route)throw new Error('Pending record conflicts with existing destination: '+id)
   fs.rmSync(full)
  }
  const relationFile=path.join(ROOT,'data/geography/relations',id+'.json')
  if(!fs.existsSync(relationFile))throw new Error('Missing nearest-eight relation shard for registered destination: '+id)
  const relation=JSON.parse(fs.readFileSync(relationFile,'utf8'))
  if(!locales.every(locale=>Array.isArray(relation.locales?.[locale])&&relation.locales[locale].length===8))throw new Error('Nearest-eight relation incomplete: '+id)
  console.log('Verified existing destination registration and seven-language nearest-eight: '+id)
  return id
 }
 if(!fs.existsSync(full))throw new Error('Missing queued pending destination: '+pendingFile)
 const parsed=JSON.parse(fs.readFileSync(full,'utf8'))
 const records=Array.isArray(parsed)?parsed:[parsed]
 if(records.length!==1)throw new Error('Expected exactly one pending record in '+pendingFile)
 const item=records[0]
 if(item.id!==id)throw new Error('Pending ID mismatch: expected '+id+', got '+item.id)
 if(registry.destinations.some(destination=>destination.route===item.route))throw new Error('Destination route already registered: '+item.route)
 const expectedType=id==='it-sicilia'?'region':'city'
 if(item.type!==expectedType||item.discovery_scope==='local_cluster'||item.record_status!=='active'||!['source_implemented','published'].includes(item.publication_status))throw new Error('Expected active implemented global '+expectedType+': '+id)
 if(expectedType==='region'&&item.parent_id!==null)throw new Error('Sicilia region must be a top-level destination')
 if(expectedType==='city'&&item.parent_id!=='it-sicilia')throw new Error('Sicily city must use parent_id it-sicilia: '+id)
 if(!item.source_file||!fs.existsSync(path.join(ROOT,item.source_file)))throw new Error('Missing destination source: '+item.source_file)
 if(!Array.isArray(item.supported_languages)||!locales.every(locale=>item.supported_languages.includes(locale)))throw new Error('Destination must support all seven locales: '+id)
 if(!Number.isFinite(item.coordinates?.lat)||!Number.isFinite(item.coordinates?.lon))throw new Error('Invalid destination coordinates: '+id)
 registry.destinations.push(item)
 registry.registry_version+=1
 registry.updated_at=new Date().toISOString().slice(0,10)
 writeJson(REGISTRY,registry)
 // Regions are intentionally excluded from the global nearest-eight source/candidate graph.
 // Register regional SEO pages and map/photo exports without forcing a full spatial rebuild.
 if(expectedType==='region'){
  execFileSync(process.execPath,['scripts/geography/generate-destination-photos.mjs','--add',id],{cwd:ROOT,stdio:'inherit'})
  execFileSync(process.execPath,['scripts/geography/build-seo-map-export.mjs','--add',id],{cwd:ROOT,stdio:'inherit'})
  fs.rmSync(full)
  console.log('Incrementally registered regional SEO/map destination (not in global nearest-eight graph): '+id)
  return id
 }
 const spatialManifest=readJson('data/geography/spatial/manifest.json')
 const sourceIndexManifest=readJson('data/geography/spatial/source-index/manifest.json')
 const existingRelationIds=fs.readdirSync(path.join(ROOT,'data/geography/relations')).filter(filename=>/^[a-z0-9-]+\.json$/.test(filename)).map(filename=>filename.slice(0,-5))
 const plan=await planIncrementalGeographyUpdate({
  registry,rules,destinationId:id,spatialManifest,
  loadSpatialCell:cell=>readJson(cell.file),
  sourceIndexManifest,
  loadSourceIndexCell:cell=>readJson(cell.file),
  existingRelationIds
 })
 writeIncrementalPlan(plan)
 execFileSync(process.execPath,['scripts/geography/generate-destination-photos.mjs','--add',id],{cwd:ROOT,stdio:'inherit'})
 execFileSync(process.execPath,['scripts/geography/build-seo-map-export.mjs','--add',id],{cwd:ROOT,stdio:'inherit'})
 fs.rmSync(full)
 console.log('Incrementally registered and indexed '+id+'; registry version '+registry.registry_version+'; nearest-eight affected '+plan.diagnostics.affected_source_count+'; changed source cells '+plan.changed_source_cell_ids.length)
 return id
}
if(requested.join(',')===targets.join(',')){
 const added=[]
 for(const id of targets)added.push(await addOne(id))
 if(process.env.GITHUB_OUTPUT)fs.appendFileSync(process.env.GITHUB_OUTPUT,'pending_destination_ids='+added.join(',')+'\n')
 console.log('Sicily city batch complete in exact sequence: '+added.join(', '))
}else{
 // Generic pending registration: process every selected valid queue record in this CI,
 // rather than silently consuming only the first lexicographic file.
 const targetFiles=new Set(requested.map(id=>id.replace(/^it-/,'')+'.json'))
 const files=fs.existsSync(PENDING)?fs.readdirSync(PENDING).filter(name=>name.endsWith('.json')&&(!targetFiles.size||targetFiles.has(name))).sort():[]
 if(!files.length){
  if(process.env.GITHUB_OUTPUT)fs.appendFileSync(process.env.GITHUB_OUTPUT,'pending_destination_ids=\n')
  console.log('No pending destination registrations.')
 }else{
  const registry=readJson(REGISTRY)
  const ids=new Set(registry.destinations.map(item=>item.id))
  const routes=new Set(registry.destinations.map(item=>item.route))
  const added=[]
  for(const file of files){
   const full=path.join(PENDING,file)
   const parsed=JSON.parse(fs.readFileSync(full,'utf8'))
   const records=Array.isArray(parsed)?parsed:[parsed]
   if(records.length!==1)throw new Error('Expected exactly one pending record in '+file)
   const item=records[0]
   if(!item||typeof item!=='object'||!item.id||!item.route||!item.source_file)throw new Error('Pending destination must include id, route and source_file: '+file)
   if(file!==item.id+'.json')throw new Error('Pending filename/ID mismatch: '+file+' vs '+item.id)
   if(ids.has(item.id)||routes.has(item.route))throw new Error('Duplicate destination ID or route: '+item.id)
   if(!/^\/[a-z0-9-]+(?:\/[a-z0-9-]+)+$/.test(item.route))throw new Error('Invalid canonical destination route: '+item.route)
   if(!/^[a-z0-9-]+$/.test(item.id))throw new Error('Invalid destination ID: '+item.id)
   if(item.record_status!=='active'||!['source_implemented','published'].includes(item.publication_status)||item.discovery_scope==='local_cluster')throw new Error('Destination is not active and globally implemented: '+item.id)
   if(item.type==='region'&&item.discovery_scope==='global')throw new Error('Region must not enter the global Nearest 8 graph: '+item.id)
   if(item.type!=='region'&&item.discovery_scope!=='global')throw new Error('Non-region destination must use global discovery scope: '+item.id)
   if(!item.source_file||!fs.existsSync(path.join(ROOT,item.source_file)))throw new Error('Missing destination source: '+item.source_file)
   if(!Array.isArray(item.supported_languages)||!locales.every(lang=>item.supported_languages.includes(lang)))throw new Error('Destination must support all seven languages: '+item.id)
   if(!Number.isFinite(item.coordinates?.lat)||!Number.isFinite(item.coordinates?.lon)||item.coordinates.lat < -90||item.coordinates.lat > 90||item.coordinates.lon < -180||item.coordinates.lon > 180)throw new Error('Invalid destination coordinates: '+item.id)
   if(item.country_code==='IT'&&item.route.startsWith('/places/italy/')&&item.type==='city'){const parent=registry.destinations.find(destination=>destination.id===item.parent_id&&destination.country_code==='IT'&&destination.type==='region'&&destination.record_status==='active');if(!parent)throw new Error('Italian city must reference an active registered Italian region: '+item.id);const expectedRegion=item.id.startsWith('it-cagliari')||item.id.startsWith('it-iglesias')||item.id.startsWith('it-sassari')||item.id.startsWith('it-alghero')||item.id.startsWith('it-termoli')||item.id.startsWith('it-isernia')||item.id.startsWith('it-venafro')||item.id.startsWith('it-potenza')||item.id.startsWith('it-melfi')||item.id.startsWith('it-matera')||item.id.startsWith('it-policoro')||item.id.startsWith('it-catanzaro')||item.id.startsWith('it-lamezia')||item.id.startsWith('it-cosenza')||item.id.startsWith('it-crotone')||item.id.startsWith('it-reggio-calabria')||item.id.startsWith('it-tropea')?'it-sardegna':null;if(expectedRegion&&item.parent_id!==expectedRegion)throw new Error('Italian city regional parent mismatch: '+item.id+' expected '+expectedRegion);if(!expectedRegion&&parent.id!=='it-sicilia')throw new Error('Italian city must use the matching regional parent: '+item.id)}
   ids.add(item.id);routes.add(item.route);registry.destinations.push(item);added.push(item.id)
   fs.rmSync(full)
  }
  registry.registry_version+=added.length
  registry.updated_at=new Date().toISOString().slice(0,10)
  writeJson(REGISTRY,registry)
  if(process.env.GITHUB_OUTPUT)fs.appendFileSync(process.env.GITHUB_OUTPUT,'pending_destination_ids='+added.join(',')+'\n')
  console.log('Incrementally registered all pending destination(s): '+added.join(', ')+'; registry version '+registry.registry_version)
 }
}
