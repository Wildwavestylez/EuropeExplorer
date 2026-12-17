import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'

const root = path.join(process.cwd(), 'functions')
const files = []
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full)
    else if (entry.isFile() && entry.name.endsWith('.js')) files.push(full)
  }
}
walk(root)
files.sort()
if (!files.length) {
  console.error('No Pages Functions JavaScript files found.')
  process.exit(1)
}
const errors = []
for (const file of files) {
  const result = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' })
  if (result.status !== 0) {
    console.error('Pages Function syntax error: ' + path.relative(process.cwd(), file))
    if (result.stderr) process.stderr.write(result.stderr)
    errors.push({ file, status: result.status ?? 1 })
  }
}
if (errors.length) {
  console.error('Pages Functions syntax check FAILED (' + errors.length + ' errors in ' + files.length + ' JavaScript files):')
  for (const error of errors) console.error(' - ' + path.relative(process.cwd(), error.file) + ' (exit ' + error.status + ')')
  process.exit(1)
}
console.log('Pages Functions syntax check PASS (' + files.length + ' JavaScript files).')
