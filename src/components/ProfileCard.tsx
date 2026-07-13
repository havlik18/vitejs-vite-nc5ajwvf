import { useGameStore } from '../store/GameStore'
import { ProgressBar } from './ProgressBar'
import { GARDEN_XP_PER_LEVEL } from '../store/gameConfig'

export function ProfileCard() {
  const { game } = useGameStore()

  return (
    <section className="profile">
      <strong>Gardener</strong>
      <small>Garden level {game.gardenLevel}</small>
      <ProgressBar value={game.gardenXp} max={GARDEN_XP_PER_LEVEL} />
      <small>
        {Math.round(game.gardenXp)} / {GARDEN_XP_PER_LEVEL} Garden XP
      </small>
    </section>
  )
}
