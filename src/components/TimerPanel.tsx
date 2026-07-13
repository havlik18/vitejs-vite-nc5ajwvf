import { useGameStore } from '../store/GameStore'
import { SESSION_SECONDS } from '../store/gameConfig'
import { formatTime } from '../utils/format'

export function TimerPanel() {
  const { game, toggleTimer } = useGameStore()
  const timerProgress = (1 - game.remaining / SESSION_SECONDS) * 100

  return (
    <section className="card">
      <h2>Focus Session</h2>

      <div
        className={`timer ${game.running ? 'running' : ''}`}
        style={
          {
            '--timer-progress': `${timerProgress}%`,
          } as React.CSSProperties
        }
      >
        <div>
          <strong>{formatTime(game.remaining)}</strong>
          <small>60 minutes</small>
        </div>
      </div>

      <button className="primary" onClick={toggleTimer}>
        {game.running ? 'Pause Focus' : 'Start Focus'}
      </button>
    </section>
  )
}
