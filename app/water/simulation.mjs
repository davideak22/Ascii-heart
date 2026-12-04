import { water } from './config.mjs'

export function createSurface(width, height, occupied, config = water) {
  let current = new Float32Array(width * height)
  let previous = new Float32Array(current.length)
  const cells = []
  const verticalPropagation = config.propagation / config.cellAspect ** 2

  for (let i = 0; i < current.length; i++) {
    if (!occupied[i]) continue
    const x = i % width
    const left = x > 0 && occupied[i - 1] ? i - 1 : i
    const right = x < width - 1 && occupied[i + 1] ? i + 1 : i
    const up = occupied[i - width] ? i - width : i
    const down = occupied[i + width] ? i + width : i
    const edge = left === i || right === i || up === i || down === i
    cells.push({ i, left, right, up, down, damping: edge ? config.boundaryDamping : config.damping })
  }

  function disturb(x, y, strength) {
    let hit = false
    for (let row = Math.max(0, Math.ceil(y - 2)); row <= Math.min(height - 1, y + 2); row++) {
      for (let col = Math.max(0, Math.ceil(x - 2)); col <= Math.min(width - 1, x + 2); col++) {
        const i = row * width + col
        if (!occupied[i]) continue
        const distance = Math.hypot(col - x, (row - y) * config.cellAspect)
        if (distance >= 2) continue
        const impulse = strength * (0.5 + 0.5 * Math.cos(Math.PI * distance / 2))
        current[i] = Math.min(config.maxDisplacement, current[i] + impulse)
        previous[i] = Math.min(config.maxDisplacement, previous[i] + impulse * 0.9)
        hit = true
      }
    }
    return hit
  }

  function step() {
    let activity = 0
    for (const { i, left, right, up, down, damping } of cells) {
      const h = current[i]
      // Missing neighbors reflect waves. Extra damping at the edge absorbs some energy.
      const acceleration = config.propagation * (current[left] + current[right] - 2 * h)
        + verticalPropagation * (current[up] + current[down] - 2 * h)
      const next = h + (1 - damping) * (h - previous[i]) + acceleration
      previous[i] = Math.max(-config.maxDisplacement, Math.min(config.maxDisplacement, next))
      activity = Math.max(activity, Math.abs(previous[i] - h), Math.abs(acceleration))
    }
    const older = previous
    previous = current
    current = older

    if (activity < config.settleThreshold) {
      // A still surface can retain displacement after its waves have died out.
      // Ease both buffers toward zero so that residual shading fades with them.
      for (const { i } of cells) {
        current[i] *= config.settleRetention
        previous[i] *= config.settleRetention
        activity = Math.max(activity, Math.abs(current[i]))
      }
    }

    return activity
  }

  return {
    cells,
    get heights() { return current },
    disturb,
    step,
    clear() {
      current.fill(0)
      previous.fill(0)
    },
  }
}
