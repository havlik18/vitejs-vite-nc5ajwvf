import { useGameStore } from '../store/GameStore'
import { NavMenu } from './NavMenu'
import { ProfileCard } from './ProfileCard'

export function LeftSidebar() {
  const { game, setView } = useGameStore()

  return (
    <aside className="panel left-panel">
      <h1>
        Bloom
        <br />
        Timer
        <small>Focus Garden</small>
      </h1>

      <NavMenu activeView={game.activeView} onSelect={setView} />

      <ProfileCard />
    </aside>
  )
}
