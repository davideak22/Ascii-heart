'use client'

import { useRef } from 'react'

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

export default function Home() {
  const rippleRef = useRef(null)

  function rippleOnHover(event) {
    if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const ripple = rippleRef.current
    const { left, top } = event.currentTarget.getBoundingClientRect()

    ripple.style.setProperty('--ripple-x', `${event.clientX - left}px`)
    ripple.style.setProperty('--ripple-y', `${event.clientY - top}px`)
    for (const animation of ripple.getAnimations()) {
      animation.cancel()
    }
    ripple.animate(
      [
        { scale: 0.04, opacity: 0 },
        { opacity: 0.9, offset: 0.16 },
        { scale: 2.6, opacity: 0 },
      ],
      { duration: 850, easing: 'ease-out' },
    )
  }

  return (
    <main>
      <pre
        className="heart"
        role="img"
        aria-label="Red heart made of hash characters"
        onPointerEnter={rippleOnHover}
      >
        {heart}<span ref={rippleRef} className="heart-ripple" aria-hidden="true" />
      </pre>
    </main>
  )
}
