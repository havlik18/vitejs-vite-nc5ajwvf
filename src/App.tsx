import { GameStoreProvider, useGameStore } from './store/GameStore'
import { WorldBackground } from './components/WorldBackground'
import { FlowerScene } from './components/FlowerScene'
import { LeftSidebar } from './components/LeftSidebar'
import { RightSidebar } from './components/RightSidebar'
import { PetBar } from './components/PetBar'
import { RewardToast } from './components/RewardToast'
import { RewardPopup } from './components/RewardPopup'
import { StreakChestPopup } from './components/StreakChestPopup'

function GameLayout() {
  const { sessionResult, chestResult, dismissSession, dismissChest } =
    useGameStore()

  return (
    <main className="app">
      <WorldBackground />
      <LeftSidebar />
      <PetBar />
      <FlowerScene />
      <RightSidebar />
      <RewardToast />
      {sessionResult && (
        <RewardPopup result={sessionResult} onDismiss={dismissSession} />
      )}
      {chestResult && (
        <StreakChestPopup reward={chestResult} onDismiss={dismissChest} />
      )}
    </main>
  )
}

export default function App() {
  return (
    <GameStoreProvider>
      <GameLayout />
    </GameStoreProvider>
  )
}
