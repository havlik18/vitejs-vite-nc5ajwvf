import type { GameState } from '../types/game'
import {
  GARDEN_XP_PER_LEVEL,
  GROW_AMOUNT,
  GROW_COST,
  MAX_STAGE,
  stageXpRequirement,
} from '../store/gameConfig'
import { clamp } from '../utils/format'

export interface FlowerGrowthResult {
  flowerXp: number
  stage: number
  stagesGained: number
}

export const GardenSystem = {
  applyFlowerGrowth(
    flowerXp: number,
    stage: number,
    amount: number,
  ): FlowerGrowthResult {
    let xp = flowerXp + amount
    let s = stage
    let gained = 0

    while (xp >= stageXpRequirement(s) && s < MAX_STAGE) {
      xp -= stageXpRequirement(s)
      s += 1
      gained += 1
    }

    if (s >= MAX_STAGE) xp = clamp(xp, 0, stageXpRequirement(MAX_STAGE))

    return { flowerXp: xp, stage: s, stagesGained: gained }
  },

  applyGardenXp(
    xp: number,
    level: number,
    amount: number,
  ): { xp: number; level: number } {
    let next = xp + amount

    while (next >= GARDEN_XP_PER_LEVEL) {
      next -= GARDEN_XP_PER_LEVEL
      level += 1
    }

    return { xp: next, level }
  },

  flowerProgress(flowerXp: number, stage: number): number {
    return Math.min((flowerXp / stageXpRequirement(stage)) * 100, 100)
  },

  canGrow(state: GameState): boolean {
    return state.points >= GROW_COST && state.stage < MAX_STAGE
  },

  grow(state: GameState): GameState {
    if (!this.canGrow(state)) return state

    const flower = this.applyFlowerGrowth(
      state.flowerXp,
      state.stage,
      GROW_AMOUNT,
    )

    return {
      ...state,
      points: state.points - GROW_COST,
      flowerXp: flower.flowerXp,
      flowerProgress: this.flowerProgress(flower.flowerXp, flower.stage),
      stage: flower.stage,
    }
  },
}
