
/**
 * Advances simulation time.
 *
 * @param {number} elapsedDays - Current simulation time in days.
 * @param {number} deltaSeconds - Real time passed in seconds.
 * @param {number} speed - Simulation days per real second.
 * @returns {number} Updated simulation time in days.
 */
export function advanceSimulationTime(
  elapsedDays,
  deltaSeconds,
  speed = 1
) {
  if (
    !Number.isFinite(elapsedDays) ||
    !Number.isFinite(deltaSeconds) ||
    !Number.isFinite(speed)
  ) {
    throw new Error("Simulation time values must be valid numbers");
  }

  if (deltaSeconds < 0 || speed < 0) {
    throw new Error("Delta time and speed cannot be negative");
  }

  return elapsedDays + deltaSeconds * speed;
}

/**
 * Creates an initial simulation clock.
 *
 * @param {number} initialDays - Starting simulation time.
 * @returns {{ elapsedDays: number }}
 */
export function createSimulationClock(initialDays = 0) {
  if (!Number.isFinite(initialDays)) {
    throw new Error("Initial simulation time must be a valid number");
  }

  return {
    elapsedDays: initialDays,
  };
}
