import assert from 'node:assert/strict'
import test from 'node:test'
import { activateIntro, dialogue, finishIntro, initialIntro, updateCooldown } from './progression.mjs'

test('each line requires a separate activation and a full monotonic cooldown', () => {
  let state = initialIntro
  for (let index = 0; index < dialogue.length; index++) {
    const now = 100 + index * 2000
    state = activateIntro(state, now)
    assert.equal(state.revealed, index + 1)
    assert.equal(state.phase, 'cooldown')
    assert.equal(activateIntro(state, now + 1), state)
    assert.equal(finishIntro(state), state)
    assert.equal(updateCooldown(state, now + 1999.999), state)
    state = updateCooldown(state, now + 2000)
    assert.equal(state.phase, index === dialogue.length - 1 ? 'complete' : 'active')
  }
})

test('only explicit final activation starts the transition and permits unlock', () => {
  let state = initialIntro
  assert.equal(finishIntro(state), state)
  for (let index = 0; index < dialogue.length; index++) {
    state = updateCooldown(activateIntro(state, index * 2000), (index + 1) * 2000)
  }
  assert.equal(state.phase, 'complete')
  assert.equal(finishIntro(state), state)
  state = activateIntro(state, 16000)
  assert.equal(state.phase, 'exiting')
  assert.equal(activateIntro(state, 16001), state)
  assert.equal(finishIntro(state).phase, 'unlocked')
  assert.deepEqual(initialIntro, { phase: 'active', revealed: 0, deadline: 0 })
})
