import { useGameStore } from '../store/GameStore'
import { TimerPanel } from './TimerPanel'
import { GardenStats } from './GardenStats'
import { QuestPanel } from './QuestPanel'
import { StreakTracker } from './StreakTracker'
import { EconomyPanel } from './EconomyPanel'
import { FlowerCare } from './FlowerCare'

export function RightSidebar() {
  const { game } = useGameStore()

  return (
    <aside className="panel right-panel">
      <TimerPanel />
      <GardenStats />
      <QuestPanel />
      <StreakTracker />
      <EconomyPanel />
      {game.activeView === 'focus' && <FlowerCare />}
    </aside>
  )
}
