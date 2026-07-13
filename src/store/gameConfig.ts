import type { GameState, PetDefinition, PetId } from '../types/game'

export const SESSION_SECONDS = 60 * 60
export const STORAGE_KEY = 'bloom-timer-v2'

export const MAX_PETS = 2
export const MAX_STAGE = 24
export const GROW_COST = 250
export const GROW_AMOUNT = 25
export const GARDEN_XP_PER_LEVEL = 100
export const DAILY_GOAL_MINUTES = 60

export const REWARDS = {
  basePoints: 600,
  baseXp: 60,
  baseEssence: 24,
  baseGrowth: 12,
  gardenXpPerSession: 30,
} as const

export const QUEST_REWARD = {
  points: 250,
  essence: 15,
  xp: 40,
} as const

export const CHEST_REWARD = {
  points: 1000,
  essence: 50,
  xp: 200,
} as const

export const STREAK_CHEST_INTERVAL = 7

export const PET_BONUS_MULTIPLIER = 1.05

export function stageXpRequirement(stage: number): number {
  return 80 + stage * 20
}

export const initialState: GameState = {
  points: 500,
  xp: 0,
  essence: 0,
  stage: 1,
  flowerXp: 0,
  flowerProgress: 0,
  gardenLevel: 1,
  gardenXp: 0,
  focusToday: 0,
  streak: 0,
  lastFocusDate: null,
  remaining: SESSION_SECONDS,
  running: false,
  pets: ['ladybug', 'firefly'],
  activeView: 'focus',
  questClaimedDate: null,
  chestStreakCount: 0,
}

export const petDefinitions: PetDefinition[] = [
  {
    id: 'bee',
    icon: 'bee',
    label: 'Bee',
    bonus: '+5% Essence',
    description: 'A diligent pollinator that boosts essence harvest.',
  },
  {
    id: 'ladybug',
    icon: 'ladybug',
    label: 'Ladybug',
    bonus: '+5% Flower Growth',
    description: 'A garden guardian that accelerates flower growth.',
  },
  {
    id: 'butterfly',
    icon: 'butterfly',
    label: 'Butterfly',
    bonus: '+5% XP',
    description: 'A graceful companion that magnifies experience gain.',
  },
  {
    id: 'firefly',
    icon: 'firefly',
    label: 'Firefly',
    bonus: '+5% Points',
    description: 'A luminous spirit that increases point rewards.',
  },
]

export const petMap: Record<PetId, PetDefinition> = petDefinitions.reduce(
  (acc, pet) => {
    acc[pet.id] = pet
    return acc
  },
  {} as Record<PetId, PetDefinition>,
)
