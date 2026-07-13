import { useGameStore } from '../store/GameStore'

export function RewardToast() {
  const { rewards } = useGameStore()

  return (
    <div className="reward-stack">
      {rewards.map((reward) => (
        <div key={reward.id} className="reward">
          {reward.message}
        </div>
      ))}
    </div>
  )
}
