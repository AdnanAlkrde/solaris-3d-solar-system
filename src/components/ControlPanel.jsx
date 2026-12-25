
import { useState } from 'react'

function ControlPanel({
  isPlaying,
  speed,
  onPlay,
  onPause,
  onReset,
  onSpeedChange,
  elapsedDays = 0,
  onSeekToDay,
}) {
  const [targetDay, setTargetDay] = useState('')

  const handleSeek = (event) => {
    event.preventDefault()

    const day = Number(targetDay)

    if (!Number.isFinite(day) || day < 0) return

    onSeekToDay?.(day)
  }

  return (
    <section className="control-panel">
      <div className="panel-heading">
        <div>
          <h3>Simulation Controls</h3>
          <p>Control the flow of time</p>
        </div>

        <span className="control-icon">⌘</span>
      </div>

      <div className="playback-controls">
        <button
          type="button"
          className={`play-button ${isPlaying ? 'playing' : ''}`}
          onClick={isPlaying ? onPause : onPlay}
        >
          <span>{isPlaying ? 'Ⅱ' : '▶'}</span>
          {isPlaying ? 'Pause' : 'Play'}
        </button>

        <button
          type="button"
          className="reset-button"
          onClick={onReset}
        >
          ↺ Reset
        </button>
      </div>

      <div className="speed-control">
        <div className="speed-label">
          <span>Simulation Speed</span>
          <span className="speed-value">{speed}x</span>
        </div>

        <input
          type="range"
          min="1"
          max="100"
          step="1"
          value={speed}
          onChange={(event) =>
            onSpeedChange(Number(event.target.value))
          }
        />

        <div className="speed-range">
          <span>1x</span>
          <span>100x</span>
        </div>
      </div>

      <div className="time-navigation">
        <div className="time-navigation-heading">
          <div>
            <h3>Time Navigation</h3>
            <p>Jump to a specific simulation day</p>
          </div>

          <span className="time-icon">◷</span>
        </div>

        <div className="elapsed-time">
          Current Simulation Day
          <strong>
            {Number(elapsedDays).toLocaleString('en-US', {
              maximumFractionDigits: 2,
            })}
          </strong>
        </div>

        <form className="seek-form" onSubmit={handleSeek}>
          <label htmlFor="target-day">
            Navigate to Day
          </label>

          <div className="seek-input-group">
            <input
              id="target-day"
              type="number"
              min="0"
              step="any"
              value={targetDay}
              onChange={(event) => setTargetDay(event.target.value)}
              placeholder="Enter simulation day"
            />

            <button type="submit">
              Go
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}

export default ControlPanel
