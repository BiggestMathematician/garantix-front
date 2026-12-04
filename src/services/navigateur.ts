import type { Stockage } from './StockageLocal'

/** Le localStorage, ou null si le navigateur le refuse (navigation privée stricte, cookies bloqués). */
export function localStorageDisponible(): Stockage | null {
  try {
    return window.localStorage
  } catch {
    return null
  }
}
