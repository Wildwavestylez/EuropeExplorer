import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')

export function copyRelationAssets(
  sourceDirectory = path.join(ROOT, 'data/geography/relations'),
  destinationDirectory = path.join(ROOT, 'public/data/geography/relations')
) {
  if (!fs.existsSync(sourceDirectory)) throw new Error('Relation shard directory is missing: ' + sourceDirectory)
  fs.rmSync(destinationDirectory, { recursive: true, force: true })
  fs.mkdirSync(destinationDirectory, { recursive: true })

  const files = fs.readdirSync(sourceDirectory)
    .filter(name => /^[a-z0-9-]+\.json$/.test(name))
    .sort()
  let totalBytes = 0

  for (const name of files) {
    const source = path.join(sourceDirectory, name)
    const destination = path.join(destinationDirectory, name)
    fs.copyFileSync(source, destination)
    totalBytes += fs.statSync(destination).size
  }

  return { count: files.length, totalBytes, destinationDirectory }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const result = copyRelationAssets()
  console.log('Published ' + result.count + ' relation shards as static assets (' + result.totalBytes + ' bytes).')
}
