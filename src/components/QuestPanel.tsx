import { useGameStore } from '../store/GameStore'
import { DAILY_GOAL_MINUTES, QUEST_REWARD } from '../store/gameConfig'

export function QuestPanel() {
  const { game } = useGameStore()
  const completed = game.focusToday >= DAILY_GOAL_MINUTES
  const progress = Math.min(game.focusToday, DAILY_GOAL_MINUTES)

  return (
    <section className="card">
      <h2>Daily Quest</h2>

      <div className={`quest ${completed ? 'completed' : ''}`}>
        <span className="quest-check">{completed ? '✓' : '○'}</span>
        <div>
          <strong>Complete one 60 min focus</strong>
          <small>
            {progress} / {DAILY_GOAL_MINUTES} min
          </small>
        </div>
      </div>

      {completed ? (
        <div className="quest-reward claimed">
          <span>Reward claimed: +{QUEST_REWARD.points} pts · +{QUEST_REWARD.essence} essence · +{QUEST_REWARD.xp} XP</span>
        </div>
      ) : (
        <div className="quest-reward">
          <span>Reward: +{QUEST_REWARD.points} pts · +{QUEST_REWARD.essence} essence · +{QUEST_REWARD.xp} XP</span>
        </div>
      )}
    </section>
  )
}
