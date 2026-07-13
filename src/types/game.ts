export type PetId = 'bee' | 'ladybug' | 'butterfly' | 'firefly'

export type ViewId =
  | 'focus'
  | 'garden'
  | 'quests'
  | 'leaderboard'
  | 'gallery'
  | 'settings'

export interface SessionResult {
  points: number
  xp: number
  essence: number
  growth: number
  gardenXp: number
  stagesGained: number
  questCompleted: boolean
  questReward: { points: number; essence: number; xp: number } | null
  chestEarned: boolean
  streak: number
}

export interface GameState {
  points: number
  xp: number
  essence: number
  stage: number
  flowerXp: number
  flowerProgress: number
  gardenLevel: number
  gardenXp: number
  focusToday: number
  streak: number
  lastFocusDate: string | null
  remaining: number
  running: boolean
  pets: PetId[]
  activeView: ViewId
  questClaimedDate: string | null
  chestStreakCount: number
}

export interface PetDefinition {
  id: PetId
  icon: string
  label: string
  bonus: string
  description: string
}

export interface RewardEvent {
  id: number
  message: string
}

export interface NavItem {
  id: ViewId
  icon: string
  label: string
}
