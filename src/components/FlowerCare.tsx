import { useGameStore } from '../store/GameStore'
import { ProgressBar } from './ProgressBar'
import { GROW_COST, MAX_STAGE, stageXpRequirement } from '../store/gameConfig'

export function FlowerCare() {
  const { game, growFlower } = useGameStore()

  return (
    <section className="card grow-card">
      <h2>Sunflower Care</h2>

      <small>
        Stage {game.stage} of {MAX_STAGE}
      </small>

      <ProgressBar value={game.flowerProgress} />

      <small className="flower-xp-text">
        {Math.round(game.flowerXp)} / {stageXpRequirement(game.stage)} XP to next stage
      </small>

      <button
        className="grow"
        onClick={growFlower}
        disabled={game.points < GROW_COST || game.stage >= MAX_STAGE}
      >
        {game.stage >= MAX_STAGE ? '🌸 Fully Bloomed' : `🌱 Grow · ${GROW_COST} points`}
      </button>
    </section>
  )
}
