import { test } from 'node:test'
import assert from 'node:assert/strict'
import { runsOrNote, runsFor } from './format.ts'

test('no usage object yet: nothing drawn', () => {
  assert.deepEqual(runsOrNote([], undefined), [])
})
test('usage object without windows: a note is drawn', () => {
  const out = runsOrNote([], { rateLimits: [] })
  assert.equal(out.length, 1)
  assert.match(out[0].text, /n\/a/)
})
test('a drawn bar is kept as is', () => {
  const usage = { rateLimits: [{ kind: 'five_hour', percentUsed: 72 }] }
  const runs = runsFor(usage, 0, undefined)
  assert.ok(runs.some((r) => r.text.includes('▰')))
  assert.equal(runsOrNote(runs, usage), runs)
})

test('wrapperFor hands over to the plugin skill', async () => {
  const { wrapperFor } = await import('./format.ts')
  assert.match(wrapperFor('coding'), /usage-line-mode:coding/)
  assert.match(wrapperFor('document'), /usage-line-mode:document/)
})
