import { useGameStore } from '../store/GameStore'
import { stageXpRequirement } from '../store/gameConfig'

export function GardenStats() {
  const { game } = useGameStore()

  return (
    <section className="card">
      <h2>My Garden</h2>

      <div className="stats">
        <div>
          <strong>{Math.round(game.flowerProgress)}%</strong>
          <small>Flower</small>
        </div>
        <div>
          <strong>{game.stage}</strong>
          <small>Stage</small>
        </div>
        <div>
          <strong>{game.focusToday}m</strong>
          <small>Today</small>
        </div>
        <div>
          <strong>{game.pets.length}/2</strong>
          <small>Pets</small>
        </div>
      </div>

      <div className="flower-xp-bar">
        <small>
          Flower XP: {Math.round(game.flowerXp)} / {stageXpRequirement(game.stage)}
        </small>
      </div>
    </section>
  )
}
