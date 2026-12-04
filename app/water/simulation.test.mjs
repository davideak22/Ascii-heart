import assert from 'node:assert/strict'
import test from 'node:test'
import { water } from './config.mjs'
import { createSurface } from './simulation.mjs'

const width = 25
const height = 17
const grid = Array(width * height).fill(true)
const cell = (x, y) => y * width + x

test('a fractional disturbance spreads across the grid and settles', () => {
  const surface = createSurface(width, height, grid)
  assert.equal(surface.disturb(12.25, 8, 1), true)
  assert.ok(surface.heights[cell(12, 8)] > surface.heights[cell(13, 8)])
  assert.equal(surface.heights[cell(16, 8)], 0)

  let peak = 0
  for (let frame = 0; frame < 18; frame++) {
    surface.step()
    peak = Math.max(peak, Math.abs(surface.heights[cell(16, 8)]))
  }
  assert.ok(peak > 0.02)

  let activity
  for (let frame = 0; frame < 400; frame++) activity = surface.step()
  assert.ok(activity < water.settleThreshold)
})

test('waves superpose and blank cells stay dry', () => {
  const occupied = grid.slice()
  occupied[cell(12, 7)] = false
  const a = createSurface(width, height, occupied)
  const b = createSurface(width, height, occupied)
  const combined = createSurface(width, height, occupied)
  assert.equal(combined.disturb(-4, 0, 1), false)

  a.disturb(7, 8, 0.8)
  b.disturb(17, 8, 0.8)
  combined.disturb(7, 8, 0.8)
  combined.disturb(17, 8, 0.8)
  for (let frame = 0; frame < 12; frame++) {
    a.step()
    b.step()
    combined.step()
  }

  const crossing = cell(12, 8)
  assert.ok(Math.abs(a.heights[crossing]) > 0.005)
  assert.ok(Math.abs(b.heights[crossing]) > 0.005)
  assert.ok(Math.abs(combined.heights[crossing] - a.heights[crossing] - b.heights[crossing]) < 0.00001)
  assert.equal(combined.heights[cell(12, 7)], 0)
  combined.clear()
  assert.equal(combined.step(), 0)
})

test('residual displacement fades before a quiet surface is cleared', () => {
  const surface = createSurface(1, 1, [true])
  surface.disturb(0, 0, water.maxDisplacement)
  surface.disturb(0, 0, water.maxDisplacement)

  assert.equal(surface.step(), surface.heights[0])
  assert.ok(surface.heights[0] > 1.8)
  const initial = surface.heights[0]

  for (let frame = 0; frame < 60; frame++) {
    const before = surface.heights[0]
    assert.ok(surface.step() >= water.settleThreshold)
    assert.ok(surface.heights[0] < before)
  }
  assert.ok(surface.heights[0] < initial / 5)

  let activity
  for (let frame = 0; frame < 180; frame++) activity = surface.step()
  assert.ok(activity < water.settleThreshold)
})
