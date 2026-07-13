import type { GameState } from '../types/game'
import { STORAGE_KEY, initialState } from '../store/gameConfig'

export const SaveSystem = {
  load(): GameState {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)

      if (!saved) return initialState

      const parsed = JSON.parse(saved) as Partial<GameState>

      return {
        ...initialState,
        ...parsed,
        running: false,
      }
    } catch {
      return initialState
    }
  },

  save(state: GameState): void {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ ...state, running: false }),
      )
    } catch {
      // storage might be full or unavailable; ignore silently
    }
  },
}
