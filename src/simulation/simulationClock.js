// src/simulation/simulationclocks.js

export function advanceSimulationTime({
  elapsedDays = 0,
  deltaSeconds = 0,
  speed = 1,
  isPlaying = true,
}) {
  if (!isPlaying) {
    return elapsedDays;
  }

  const safeDelta = Math.max(0, Number(deltaSeconds) || 0);
  const safeSpeed = Number(speed) || 0;
  return elapsedDays + safeDelta * safeSpeed;
}
