const match = (q) => typeof window !== 'undefined' && window.matchMedia(q).matches

export const reducedMotion = () => match('(prefers-reduced-motion: reduce)')
export const finePointer = () => match('(hover: hover) and (pointer: fine)')

// Storage can be blocked in private browsing, so never let it crash the site
export const store = {
  get(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* ignore */ }
  },
}
