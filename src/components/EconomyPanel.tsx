import { useGameStore } from '../store/GameStore'

export function EconomyPanel() {
  const { game } = useGameStore()

  return (
    <section className="card">
      <h2>Economy</h2>

      <div className="economy">
        <span>
          <strong>{game.points}</strong>
          <small>Points</small>
        </span>
        <span>
          <strong>{game.xp}</strong>
          <small>XP</small>
        </span>
        <span>
          <strong>{game.essence}</strong>
          <small>Essence</small>
        </span>
      </div>
    </section>
  )
}
