import fs from 'node:fs'
import path from 'node:path'
import { spawn } from 'node:child_process'

// Syntax-check every Pages Function and every build-time SEO page source.
// Checks run in parallel; a single broken page must fail the build before
// Cloudflare ever sees it.
const roots = [path.join(process.cwd(), 'functions'), path.join(process.cwd(), 'seo-pages')]
const files = []
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full)
    else if (entry.isFile() && entry.name.endsWith('.js')) files.push(full)
  }
}
for (const root of roots) walk(root)
files.sort()
if (!files.length) {
  console.error('No Pages Functions JavaScript files found.')
  process.exit(1)
}

const failures = []
let next = 0
async function worker() {
  while (next < files.length) {
    const file = files[next++]
    const result = await new Promise(resolve => {
      const child = spawn(process.execPath, ['--check', file], { encoding: 'utf8' })
      let stderr = ''
      child.stderr.on('data', chunk => { stderr += chunk })
      child.on('close', status => resolve({ status, stderr }))
    })
    if (result.status !== 0) failures.push({ file, stderr: result.stderr })
  }
}
await Promise.all(Array.from({ length: 8 }, worker))
if (failures.length) {
  for (const failure of failures) {
    console.error('Syntax error: ' + path.relative(process.cwd(), failure.file))
    if (failure.stderr) process.stderr.write(failure.stderr)
  }
  process.exit(1)
}
console.log('Pages Functions + SEO page syntax check PASS (' + files.length + ' JavaScript files).')
