
const TWO_PI = Math.PI * 2;

/**
 * Calculates a planet's rotation angle around its own axis.
 *
 * @param {Object} planet - Planet data.
 * @param {number} elapsedDays - Elapsed simulation time in days.
 * @returns {number} Rotation angle in radians.
 */
export function getPlanetRotation(planet, elapsedDays) {
  const { rotationPeriodHours } = planet;

  if (
    !Number.isFinite(rotationPeriodHours) ||
    rotationPeriodHours === 0
  ) {
    throw new Error(`Invalid rotation period for ${planet.name}`);
  }

  if (!Number.isFinite(elapsedDays)) {
    throw new Error("Elapsed days must be a valid number");
  }

  // Convert elapsed days to hours.
  const elapsedHours = elapsedDays * 24;

  // Negative periods produce retrograde rotation.
  const rotationAngle =
    (TWO_PI * elapsedHours) / rotationPeriodHours;

  return rotationAngle;
}
