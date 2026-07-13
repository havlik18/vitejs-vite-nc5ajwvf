import type { GameState, PetId } from '../types/game'
import { MAX_PETS, PET_BONUS_MULTIPLIER } from '../store/gameConfig'

export const PetSystem = {
  toggle(state: GameState, pet: PetId): GameState {
    if (state.pets.includes(pet)) {
      return {
        ...state,
        pets: state.pets.filter((item) => item !== pet),
      }
    }

    const pets =
      state.pets.length >= MAX_PETS
        ? [...state.pets.slice(1), pet]
        : [...state.pets, pet]

    return { ...state, pets }
  },

  hasPet(state: GameState, pet: PetId): boolean {
    return state.pets.includes(pet)
  },

  pointsMultiplier(state: GameState): number {
    return this.hasPet(state, 'firefly') ? PET_BONUS_MULTIPLIER : 1
  },

  xpMultiplier(state: GameState): number {
    return this.hasPet(state, 'butterfly') ? PET_BONUS_MULTIPLIER : 1
  },

  essenceMultiplier(state: GameState): number {
    return this.hasPet(state, 'bee') ? PET_BONUS_MULTIPLIER : 1
  },

  growthMultiplier(state: GameState): number {
    return this.hasPet(state, 'ladybug') ? PET_BONUS_MULTIPLIER : 1
  },
}
