
function ControlPanel({
  isPlaying,
  speed,
  onPlay,
  onPause,
  onReset,
  onSpeedChange,
}) {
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
          className={`play-button ${isPlaying ? 'playing' : ''}`}
          onClick={isPlaying ? onPause : onPlay}
        >
          <span>{isPlaying ? 'Ⅱ' : '▶'}</span>
          {isPlaying ? 'Pause' : 'Play'}
        </button>

        <button className="reset-button" onClick={onReset}>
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
    </section>
  )
}

export default ControlPanel
