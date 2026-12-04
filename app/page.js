'use client'

import { useEffect, useRef, useState } from 'react'
import TerminalIntro from './intro/terminal'
import { water } from './water/config.mjs'
import { connectPointers } from './water/pointers.mjs'
import { createAsciiRenderer } from './water/render.mjs'
import { createSurface } from './water/simulation.mjs'

const heart = `      ###########       ###########
   ###############     ###############
 ################### ###################
#########################################
#########################################
#########################################
#########################################
#########################################
 #######################################
 #######################################
  #####################################
   ###################################
    #################################
      #############################
       ###########################
         #######################
            #################
              #############
                 #######
                    #`

const rows = heart.split('\n')
const width = Math.max(...rows.map(row => row.length))
const occupied = rows.flatMap(row => Array.from(row.padEnd(width), glyph => glyph === '#'))
const glyphs = Array.from(heart, (glyph, index) =>
  glyph === '#' ? <span className="heart-glyph" key={index}>#</span> : glyph
)
const timestep = 1000 / 60

export default function Home() {
  const [unlocked, setUnlocked] = useState(false)
  return unlocked ? <AsciiHeart /> : <TerminalIntro onUnlock={() => setUnlocked(true)} />
}

function AsciiHeart() {
  const heartRef = useRef(null)

  useEffect(() => {
    const element = heartRef.current
    element.focus({ preventScroll: true })
    const surface = createSurface(width, rows.length, occupied)
    const paint = createAsciiRenderer(element, surface)
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
    let inView = true
    let frame = null
    let lastTime = null
    let elapsed = 0

    const enabled = () => inView && !document.hidden && !reducedMotion.matches

    function tick(time) {
      elapsed += lastTime === null ? timestep : Math.min(time - lastTime, 50)
      lastTime = time

      while (elapsed >= timestep) {
        elapsed -= timestep
        if (surface.step() >= water.settleThreshold) continue
        surface.clear()
        paint()
        frame = null
        lastTime = null
        elapsed = 0
        return
      }

      paint()
      frame = requestAnimationFrame(tick)
    }

    const pointers = connectPointers(element, width, rows.length, (x, y, strength) => {
      if (surface.disturb(x, y, strength) && frame === null) {
        frame = requestAnimationFrame(tick)
      }
    }, enabled)

    function resetIfInactive() {
      if (enabled()) return
      pointers.reset()
      if (frame !== null) cancelAnimationFrame(frame)
      frame = null
      lastTime = null
      elapsed = 0
      surface.clear()
      paint()
    }

    const visibility = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      resetIfInactive()
    })
    visibility.observe(element)
    reducedMotion.addEventListener('change', resetIfInactive)
    document.addEventListener('visibilitychange', resetIfInactive)

    return () => {
      pointers.disconnect()
      visibility.disconnect()
      reducedMotion.removeEventListener('change', resetIfInactive)
      document.removeEventListener('visibilitychange', resetIfInactive)
      if (frame !== null) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <main className="heart-page">
      <pre className="heart" role="img" aria-label="Kettőskeresztekből kirakott vörös szív" ref={heartRef} tabIndex={-1}>
        {glyphs}
      </pre>
    </main>
  )
}
