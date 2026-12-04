import { useEffect, useRef, useState } from 'react'
import { activateIntro, dialogue, finishIntro, initialIntro, updateCooldown } from './progression.mjs'

const exitDuration = 440
const letterDelay = 24
const segmenter = new Intl.Segmenter('hu')

function TerminalMessage({ message, index, active }) {
  const segments = Array.from(segmenter.segment(message), ({ segment }) => segment)
  return (
    <p className="terminal-line" data-line={index + 1}>
      <span className="terminal-sr-only">{message}</span>
      <span aria-hidden="true">
        {segments.map((letter, i) => (
          <span className={active ? 'terminal-letter' : undefined} key={i} style={{ '--delay': `${i * letterDelay}ms` }}>
            {letter}
          </span>
        ))}
        {active && <span className="terminal-cursor" style={{ '--delay': `${segments.length * letterDelay}ms` }} />}
      </span>
    </p>
  )
}

export default function TerminalIntro({ onUnlock }) {
  const [state, setState] = useState(initialIntro)
  const [seconds, setSeconds] = useState(2)
  const stateRef = useRef(initialIntro)
  const log = useRef(null)
  const button = useRef(null)
  const restoreFocus = useRef(false)
  const { phase, revealed, deadline } = state

  function activate(event) {
    const now = performance.now()
    const next = activateIntro(updateCooldown(stateRef.current, now), now)
    if (next === stateRef.current) return
    restoreFocus.current = document.activeElement === event.currentTarget
    setSeconds(2)
    stateRef.current = next
    setState(next)
  }

  useEffect(() => {
    if (phase !== 'cooldown') return
    let timer
    function update() {
      const now = performance.now()
      const next = updateCooldown(stateRef.current, now)
      if (next !== stateRef.current) {
        stateRef.current = next
        setState(next)
        return
      }
      const remaining = deadline - now
      setSeconds(Math.ceil(remaining / 1000))
      timer = setTimeout(update, remaining > 1000 ? remaining - 1000 : remaining)
    }
    update()
    return () => clearTimeout(timer)
  }, [phase, deadline])

  useEffect(() => {
    if (phase !== 'exiting') return
    const duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : exitDuration
    const timer = setTimeout(() => {
      stateRef.current = finishIntro(stateRef.current)
      if (stateRef.current.phase === 'unlocked') onUnlock()
    }, duration)
    return () => clearTimeout(timer)
  }, [phase, onUnlock])

  useEffect(() => {
    log.current.scrollTop = log.current.scrollHeight
  }, [revealed])

  useEffect(() => {
    if ((phase === 'active' || phase === 'complete') && restoreFocus.current) {
      if (document.activeElement === document.body) button.current.focus({ preventScroll: true })
      restoreFocus.current = false
    }
  }, [phase])

  const complete = phase === 'complete' || phase === 'exiting'
  const label = phase === 'cooldown'
    ? `[ Várj ${seconds} mp... ]`
    : complete ? '[ Belépés a szívembe ♡ ]' : '[ Következő ]'

  return (
    <main className="intro" data-exiting={phase === 'exiting' || undefined} style={{ '--exit-duration': `${exitDuration}ms` }}>
      <section className="terminal" aria-labelledby="terminal-title">
        <header className="terminal-header">
          <span className="terminal-icon" aria-hidden="true">&gt;_</span>
          <h1 id="terminal-title">LOVE_SYSTEM.exe</h1>
        </header>
        <div className="terminal-log" role="log" aria-label="Rendszernapló" ref={log} tabIndex={0}>
          {revealed === 0 && <span className="terminal-cursor" aria-hidden="true" />}
          {dialogue.slice(0, revealed).map((message, index) => (
            <TerminalMessage key={message} message={message} index={index} active={index === revealed - 1} />
          ))}
        </div>
        <footer className="terminal-footer">
          <button
            className="terminal-button"
            data-final={complete || undefined}
            type="button"
            ref={button}
            disabled={phase === 'cooldown' || phase === 'exiting'}
            onClick={activate}
            onKeyDown={event => {
              if (event.repeat && (event.key === 'Enter' || event.key === ' ')) event.preventDefault()
            }}
          >
            {label}
          </button>
        </footer>
      </section>
    </main>
  )
}
