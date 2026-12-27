import test from 'node:test'
import { execFileSync } from 'node:child_process'

test('global destination heading identity audit across every SSR locale', () => {
  execFileSync(process.execPath, ['scripts/geography/audit-destination-headings.mjs', '--all'], { stdio: 'inherit' })
})
