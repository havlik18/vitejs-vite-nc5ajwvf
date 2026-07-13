import { useGameStore } from '../store/GameStore'
import { Sunflower } from './Sunflower'
import { FlowerBurst } from './FlowerBurst'

export function FlowerScene() {
  const { game, burstKey } = useGameStore()

  return (
    <>
      <Sunflower stage={game.stage} burstKey={burstKey} />
      <FlowerBurst burstKey={burstKey} />
    </>
  )
}
