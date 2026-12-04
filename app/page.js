'use client'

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
  function trackPointer(event) {
    if (event.pointerType !== 'mouse') return

    const { currentTarget, clientX, clientY } = event
    const { left, top } = currentTarget.getBoundingClientRect()
    currentTarget.style.setProperty('--pointer-x', `${clientX - left}px`)
    currentTarget.style.setProperty('--pointer-y', `${clientY - top}px`)
    currentTarget.dataset.dimmed = ''
  }

  return (
    <main>
      <pre
        className="heart"
        role="img"
        aria-label="Red heart made of hash characters"
        onPointerMove={trackPointer}
        onPointerLeave={(event) => delete event.currentTarget.dataset.dimmed}
      >
        {heart}
      </pre>
    </main>
  )
}
