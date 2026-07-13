import type { SessionResult } from '../types/game'

interface SessionCompletePopupProps {
  result: SessionResult
  onDismiss: () => void
}

export function RewardPopup({ result, onDismiss }: SessionCompletePopupProps) {
  return (
    <div className="popup-overlay" onClick={onDismiss}>
      <div className="popup session-popup" onClick={(e) => e.stopPropagation()}>
        <div className="popup-glow" />
        <h2>Session Complete</h2>
        <p className="popup-subtitle">Your garden flourishes</p>

        <div className="reward-grid">
          <div className="reward-item">
            <span className="reward-icon">✦</span>
            <strong>+{result.points}</strong>
            <small>Points</small>
          </div>
          <div className="reward-item">
            <span className="reward-icon">☆</span>
            <strong>+{result.xp}</strong>
            <small>XP</small>
          </div>
          <div className="reward-item">
            <span className="reward-icon">◈</span>
            <strong>+{result.essence}</strong>
            <small>Essence</small>
          </div>
          <div className="reward-item">
            <span className="reward-icon">🌱</span>
            <strong>+{result.growth}</strong>
            <small>Flower XP</small>
          </div>
        </div>

        {result.stagesGained > 0 && (
          <div className="stage-up">
            Flower advanced {result.stagesGained} stage
            {result.stagesGained > 1 ? 's' : ''}!
          </div>
        )}

        {result.questCompleted && result.questReward && (
          <div className="quest-claimed">
            <span>✓</span>
            <div>
              <strong>Daily Quest Complete!</strong>
              <small>
                +{result.questReward.points} pts · +{result.questReward.essence} essence · +{result.questReward.xp} XP
              </small>
            </div>
          </div>
        )}

        <div className="streak-info">
          <span className="streak-flame">🔥</span>
          <small>{result.streak} day streak</small>
        </div>

        <button className="primary popup-btn" onClick={onDismiss}>
          Continue
        </button>
      </div>
    </div>
  )
}
