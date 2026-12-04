import { water } from './config.mjs'

export function connectPointers(element, width, height, disturb, enabled) {
  const paths = new Map()
  const controller = new AbortController()
  const options = { signal: controller.signal }
  const resize = new ResizeObserver(() => paths.clear())
  resize.observe(element)

  function point(event) {
    const { left, top, width: pixelsWide, height: pixelsHigh } = element.getBoundingClientRect()
    return {
      x: Math.max(-3, Math.min(width + 2, (event.clientX - left) * width / pixelsWide - 0.5)),
      y: Math.max(-3, Math.min(height + 2, (event.clientY - top) * height / pixelsHigh - 0.5)),
      time: event.timeStamp,
    }
  }

  function down(event) {
    if (!enabled() || event.button !== 0) return
    const position = point(event)
    paths.set(event.pointerId, position)
    element.setPointerCapture(event.pointerId)
    disturb(position.x, position.y, water.tapStrength * (0.65 + 0.7 * event.pressure))
  }

  function move(event) {
    if (!enabled()) return
    const pressed = (event.buttons & 1) !== 0
    if (!pressed && event.pointerType !== 'mouse') return

    const next = point(event)
    const previous = paths.get(event.pointerId)
    if (!previous) {
      paths.set(event.pointerId, next)
      disturb(next.x, next.y, water.hoverStrength)
      return
    }

    const dx = next.x - previous.x
    const dy = next.y - previous.y
    const distance = Math.hypot(dx, dy * water.cellAspect)
    const spacing = 0.8
    if (distance < spacing) return

    const speed = distance / Math.max(8, next.time - previous.time)
    const pressure = pressed ? 0.65 + 0.7 * event.pressure : 1
    const strength = (pressed ? water.dragStrength : water.hoverStrength)
      * Math.min(1.65, 0.7 + speed * 4) * pressure
    const steps = Math.ceil(distance / spacing)
    for (let step = 1; step <= steps; step++) {
      disturb(previous.x + dx * step / steps, previous.y + dy * step / steps, strength)
    }
    paths.set(event.pointerId, next)
  }

  element.addEventListener('pointerdown', down, options)
  element.addEventListener('pointermove', move, options)
  for (const eventName of ['pointerup', 'pointercancel', 'pointerleave', 'lostpointercapture']) {
    element.addEventListener(eventName, event => paths.delete(event.pointerId), options)
  }
  return {
    reset: () => paths.clear(),
    disconnect() {
      controller.abort()
      resize.disconnect()
    },
  }
}
