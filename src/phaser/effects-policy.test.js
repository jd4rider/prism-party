import { test } from 'node:test'
import assert from 'node:assert/strict'
import { decorativeEffectsEnabled } from './effects-policy.js'

test('sparkles default on with legacy saves', () => {
  assert.equal(decorativeEffectsEnabled({}), true)
  assert.equal(decorativeEffectsEnabled({ effects: true, reducedMotion: false }), true)
})

test('sparkle and motion settings independently disable decorative effects without changing sound', () => {
  const settings = { effects: false, sound: true, music: true }
  assert.equal(decorativeEffectsEnabled(settings), false)
  assert.deepEqual(settings, { effects: false, sound: true, music: true })
  assert.equal(decorativeEffectsEnabled({ effects: true, reducedMotion: true }), false)
  assert.equal(decorativeEffectsEnabled({ effects: true, reducedMotion: false }, true), false)
  assert.equal(decorativeEffectsEnabled({ effects: true, sound: false }), true)
})
