export const dialogue = [
  'SYSTEM ERROR: 404',
  '> Érzelmi stabilitás ellenőrzése...',
  '> Váratlan esemény észlelve.',
  '> Szívritmus: MEGEMELKEDETT',
  '> Ok keresése...',
  '> Ok azonosítva: TE. ♡',
  'A probléma nem javítható.',
  'És igazából nem is szeretném. ❤️',
]

export const initialIntro = { phase: 'active', revealed: 0, deadline: 0 }
const cooldown = 2000

export function updateCooldown(state, now) {
  if (state.phase !== 'cooldown' || now < state.deadline) return state
  return { ...state, phase: state.revealed === dialogue.length ? 'complete' : 'active' }
}

export function activateIntro(state, now) {
  if (state.phase === 'complete') return { ...state, phase: 'exiting' }
  if (state.phase !== 'active') return state
  return { phase: 'cooldown', revealed: state.revealed + 1, deadline: now + cooldown }
}

export function finishIntro(state) {
  return state.phase === 'exiting' ? { ...state, phase: 'unlocked' } : state
}
