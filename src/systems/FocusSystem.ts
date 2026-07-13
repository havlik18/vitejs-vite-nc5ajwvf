import type { GameState, SessionResult } from '../types/game'
import {
  DAILY_GOAL_MINUTES,
  REWARDS,
  SESSION_SECONDS,
} from '../store/gameConfig'
import { todayKey } from '../utils/format'
import { GardenSystem } from './GardenSystem'
import { PetSystem } from './PetSystem'
import { QuestSystem } from './QuestSystem'

export interface FocusCompletion {
  state: GameState
  result: SessionResult
}

export const FocusSystem = {
  tick(state: GameState): GameState | null {
    if (state.remaining > 1) {
      return { ...state, remaining: state.remaining - 1 }
    }

    return null
  },

  completeSession(state: GameState): FocusCompletion {
    const newStreak = QuestSystem.computeStreak(state.streak, state.lastFocusDate)
    const streakBonus = 1 + newStreak * 0.05

    const points = Math.round(
      REWARDS.basePoints * PetSystem.pointsMultiplier(state) * streakBonus,
    )
    const xp = Math.round(REWARDS.baseXp * PetSystem.xpMultiplier(state))
    const essence = Math.round(REWARDS.baseEssence * PetSystem.essenceMultiplier(state))
    const growth = Math.round(REWARDS.baseGrowth * PetSystem.growthMultiplier(state))

    const flower = GardenSystem.applyFlowerGrowth(state.flowerXp, state.stage, growth)
    const garden = GardenSystem.applyGardenXp(
      state.gardenXp,
      state.gardenLevel,
      REWARDS.gardenXpPerSession,
    )

    const today = todayKey()
    const focusToday = state.focusToday + DAILY_GOAL_MINUTES

    const quest = QuestSystem.evaluate(state, focusToday, newStreak)

    let totalPoints = state.points + points
    let totalXp = state.xp + xp
    let totalEssence = state.essence + essence

    if (quest.completed && quest.reward) {
      totalPoints += quest.reward.points
      totalXp += quest.reward.xp
      totalEssence += quest.reward.essence
    }

    let chestStreakCount = state.chestStreakCount
    if (quest.chestEarned) {
      chestStreakCount += 1
      totalPoints += QuestSystem.chestReward.points
      totalXp += QuestSystem.chestReward.xp
      totalEssence += QuestSystem.chestReward.essence
    }

    const flowerProgress = GardenSystem.flowerProgress(flower.flowerXp, flower.stage)

    const result: SessionResult = {
      points,
      xp,
      essence,
      growth,
      gardenXp: REWARDS.gardenXpPerSession,
      stagesGained: flower.stagesGained,
      questCompleted: quest.completed,
      questReward: quest.reward,
      chestEarned: quest.chestEarned,
      streak: newStreak,
    }

    const newState: GameState = {
      ...state,
      points: totalPoints,
      xp: totalXp,
      essence: totalEssence,
      stage: flower.stage,
      flowerXp: flower.flowerXp,
      flowerProgress,
      gardenXp: garden.xp,
      gardenLevel: garden.level,
      focusToday,
      streak: newStreak,
      lastFocusDate: today,
      remaining: SESSION_SECONDS,
      running: false,
      questClaimedDate: quest.completed ? today : state.questClaimedDate,
      chestStreakCount,
    }

    return { state: newState, result }
  },

  toggle(state: GameState): GameState {
    return { ...state, running: !state.running }
  },
}
