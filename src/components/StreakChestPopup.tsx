interface StreakChestPopupProps {
  reward: { points: number; essence: number; xp: number }
  onDismiss: () => void
}

export function StreakChestPopup({ reward, onDismiss }: StreakChestPopupProps) {
  return (
    <div className="popup-overlay" onClick={onDismiss}>
      <div className="popup chest-popup" onClick={(e) => e.stopPropagation()}>
        <div className="chest-glow" />
        <div className="chest-icon">🎁</div>
        <h2>7 Day Streak Chest!</h2>
        <p className="popup-subtitle">Your dedication pays off</p>

        <div className="reward-grid">
          <div className="reward-item">
            <span className="reward-icon">✦</span>
            <strong>+{reward.points}</strong>
            <small>Points</small>
          </div>
          <div className="reward-item">
            <span className="reward-icon">☆</span>
            <strong>+{reward.xp}</strong>
            <small>XP</small>
          </div>
          <div className="reward-item">
            <span className="reward-icon">◈</span>
            <strong>+{reward.essence}</strong>
            <small>Essence</small>
          </div>
        </div>

        <button className="primary popup-btn" onClick={onDismiss}>
          Claim Reward
        </button>
      </div>
    </div>
  )
}
