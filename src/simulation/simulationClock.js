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
 * Validates and normalizes a target simulation day for seeking.
 *
 * @param {number} targetDay - Target simulation time in days.
 * @returns {number} Validated target day.
 */
export function seekSimulationToDay(targetDay) {
  if (typeof targetDay !== "number" || !Number.isFinite(targetDay)) {
    throw new Error("Target day must be a valid finite number");
  }

  if (targetDay < 0) {
    throw new Error("Target day cannot be negative");
  }

  return targetDay;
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