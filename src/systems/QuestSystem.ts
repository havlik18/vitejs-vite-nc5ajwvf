import type { GameState } from '../types/game'
import {
  CHEST_REWARD,
  DAILY_GOAL_MINUTES,
  QUEST_REWARD,
  STREAK_CHEST_INTERVAL,
} from '../store/gameConfig'
import { daysBetween, todayKey } from '../utils/format'

export interface QuestResult {
  completed: boolean
  reward: typeof QUEST_REWARD | null
  chestEarned: boolean
}

export const QuestSystem = {
  isCompleted(state: GameState): boolean {
    return state.focusToday >= DAILY_GOAL_MINUTES
  },

  progress(state: GameState): number {
    return Math.min(state.focusToday, DAILY_GOAL_MINUTES)
  },

  shouldClaim(state: GameState, focusToday: number): boolean {
    return (
      focusToday >= DAILY_GOAL_MINUTES &&
      state.questClaimedDate !== todayKey()
    )
  },

  computeStreak(current: number, lastDate: string | null): number {
    const today = todayKey()

    if (lastDate === today) return current

    if (lastDate) {
      const gap = daysBetween(lastDate, today)

      if (gap === 1) return current + 1
      if (gap > 1) return 1
    }

    return current
  },

  shouldEarnChest(
    newStreak: number,
    oldStreak: number,
    questCompleted: boolean,
  ): boolean {
    return (
      questCompleted &&
      newStreak > 0 &&
      newStreak % STREAK_CHEST_INTERVAL === 0 &&
      newStreak !== oldStreak
    )
  },

  evaluate(
    state: GameState,
    focusToday: number,
    newStreak: number,
  ): QuestResult {
    const completed = this.shouldClaim(state, focusToday)
    const chestEarned = this.shouldEarnChest(newStreak, state.streak, completed)

    return {
      completed,
      reward: completed ? QUEST_REWARD : null,
      chestEarned,
    }
  },

  chestReward: CHEST_REWARD,
  questReward: QUEST_REWARD,
}
