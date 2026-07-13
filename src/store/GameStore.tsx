import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import type { GameState, PetId, RewardEvent, SessionResult, ViewId } from '../types/game'
import { SaveSystem } from '../systems/SaveSystem'
import { FocusSystem } from '../systems/FocusSystem'
import { PetSystem } from '../systems/PetSystem'
import { GardenSystem } from '../systems/GardenSystem'
import { CHEST_REWARD } from './gameConfig'

type Reward = { points: number; essence: number; xp: number }

export interface GameStoreApi {
  game: GameState
  rewards: RewardEvent[]
  sessionResult: SessionResult | null
  chestResult: Reward | null
  burstKey: number
  toggleTimer: () => void
  togglePet: (pet: PetId) => void
  growFlower: () => void
  setView: (view: ViewId) => void
  dismissSession: () => void
  dismissChest: () => void
}

const GameContext = createContext<GameStoreApi | null>(null)

export function GameStoreProvider({ children }: { children: ReactNode }) {
  const [game, setGame] = useState<GameState>(SaveSystem.load)
  const [rewards, setRewards] = useState<RewardEvent[]>([])
  const [sessionResult, setSessionResult] = useState<SessionResult | null>(null)
  const [chestResult, setChestResult] = useState<Reward | null>(null)
  const [burstKey, setBurstKey] = useState(0)
  const rewardId = useRef(0)

  useEffect(() => {
    SaveSystem.save(game)
  }, [game])

  useEffect(() => {
    if (!game.running) return

    const interval = window.setInterval(() => {
      setGame((current) => {
        const ticked = FocusSystem.tick(current)
        if (ticked) return ticked

        const { state: newState, result } = FocusSystem.completeSession(current)

        setBurstKey((k) => k + 1)
        setSessionResult(result)

        if (result.chestEarned) {
          window.setTimeout(() => {
            setChestResult(CHEST_REWARD)
          }, 1800)
        }

        return newState
      })
    }, 1000)

    return () => window.clearInterval(interval)
  }, [game.running])

  const toggleTimer = useCallback(() => {
    setGame((current) => FocusSystem.toggle(current))
  }, [])

  const togglePet = useCallback((pet: PetId) => {
    setGame((current) => PetSystem.toggle(current, pet))
  }, [])

  const growFlower = useCallback(() => {
    setGame((current) => {
      if (!GardenSystem.canGrow(current)) return current

      const newState = GardenSystem.grow(current)

      const id = ++rewardId.current
      setRewards((prev) => [...prev, { id, message: 'Flower growth +25%' }])
      window.setTimeout(() => {
        setRewards((prev) => prev.filter((r) => r.id !== id))
      }, 3500)

      setBurstKey((k) => k + 1)

      return newState
    })
  }, [])

  const setView = useCallback((view: ViewId) => {
    setGame((current) => ({ ...current, activeView: view }))
  }, [])

  const dismissSession = useCallback(() => {
    setSessionResult(null)
  }, [])

  const dismissChest = useCallback(() => {
    setChestResult(null)
  }, [])

  const api: GameStoreApi = {
    game,
    rewards,
    sessionResult,
    chestResult,
    burstKey,
    toggleTimer,
    togglePet,
    growFlower,
    setView,
    dismissSession,
    dismissChest,
  }

  return <GameContext.Provider value={api}>{children}</GameContext.Provider>
}

export function useGameStore(): GameStoreApi {
  const ctx = useContext(GameContext)

  if (!ctx) {
    throw new Error('useGameStore must be used within a GameStoreProvider')
  }

  return ctx
}
