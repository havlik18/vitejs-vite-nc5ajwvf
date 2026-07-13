import { useGameStore } from '../store/GameStore'
import { STREAK_CHEST_INTERVAL } from '../store/gameConfig'

export function StreakTracker() {
  const { game } = useGameStore()
  const daysToChest = STREAK_CHEST_INTERVAL - (game.streak % STREAK_CHEST_INTERVAL || STREAK_CHEST_INTERVAL)

  return (
    <section className="card streak-card">
      <h2>Focus Streak</h2>
      <div className="streak">
        <span className={`streak-count ${game.streak > 0 ? 'streak-active' : ''}`}>
          {game.streak}
        </span>
        <small>{game.streak === 1 ? 'day' : 'days'} in a row</small>
      </div>
      {game.streak > 0 && (
        <div className="streak-bonus">
          Active bonus: +{game.streak * 5}% points
        </div>
      )}
      {game.streak > 0 && game.streak % STREAK_CHEST_INTERVAL !== 0 && (
        <div className="streak-chest-info">
          <small>🎁 Chest in {daysToChest} day{daysToChest !== 1 ? 's' : ''}</small>
        </div>
      )}
      {game.streak > 0 && game.streak % STREAK_CHEST_INTERVAL === 0 && (
        <div className="streak-chest-earned">
          <small>🎁 Chest earned! Keep going for the next one</small>
        </div>
      )}
    </section>
  )
}
