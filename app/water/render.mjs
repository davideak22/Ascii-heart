import { water } from './config.mjs'

export function createAsciiRenderer(element, surface) {
  const glyphs = Array.from(element.querySelectorAll('.heart-glyph'))
  const lastX = new Int16Array(glyphs.length)
  const lastY = new Int16Array(glyphs.length)
  const lastShade = new Int16Array(glyphs.length).fill(100)

  function paint() {
    const heights = surface.heights
    for (let index = 0; index < glyphs.length; index++) {
      const { i, left, right, up, down } = surface.cells[index]
      const dx = heights[right] - heights[left]
      const dy = (heights[down] - heights[up]) / water.cellAspect
      const x = Math.round(dx * water.distortion * 100)
      const y = Math.round((dy + heights[i] * 0.55) * water.distortion * 100)
      const light = 1 + water.shading * (dx * 0.3 - dy - heights[i] * 0.6)
      const shade = Math.round(100 * Math.max(0.10, Math.min(1.38, light)))
      const { style } = glyphs[index]

      if (x !== lastX[index] || y !== lastY[index]) {
        style.translate = x || y ? `${x / 100}em ${y / 100}em` : ''
        lastX[index] = x
        lastY[index] = y
      }
      if (shade !== lastShade[index]) {
        // Adjust the red and the glow together, without a per-glyph CSS filter.
        const red = Math.min(255, Math.round(2.55 * shade))
        const green = Math.round(0.52 * shade)
        const blue = Math.round(0.77 * shade)
        style.color = shade === 100 ? '' : `rgb(${red} ${green} ${blue})`
        style.opacity = shade < 100 ? shade / 100 : ''
        lastShade[index] = shade
      }
    }
  }

  return paint
}
