import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..')
const file=path.join(ROOT,'data/geography/pending-registry-patches/hr-central-dalmatia.json')
if(!fs.existsSync(file)){console.log('No pending registry patches.');process.exit(0)}
const patch=JSON.parse(fs.readFileSync(file,'utf8'))
const registryFile=path.join(ROOT,'data/geography/registry.json')
const registry=JSON.parse(fs.readFileSync(registryFile,'utf8'))
const item=registry.destinations.find(x=>x.id===patch.id)
if(!item)throw new Error('Registry patch target missing: '+patch.id)
if(item.discovery_scope!==patch.from&&item.discovery_scope!==patch.to)throw new Error('Unexpected discovery_scope for '+patch.id+': '+item.discovery_scope)
if(item.discovery_scope===patch.from){item.discovery_scope=patch.to;registry.registry_version++;registry.updated_at=new Date().toISOString().slice(0,10);fs.writeFileSync(registryFile,JSON.stringify(registry,null,2)+'\\n');console.log('Applied registry patch '+patch.id+': '+patch.from+' -> '+patch.to)}else console.log('Registry patch already applied: '+patch.id)
fs.rmSync(file)
