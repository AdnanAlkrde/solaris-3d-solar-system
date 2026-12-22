
const TWO_PI = Math.PI * 2;

/**
 * Solves Kepler's equation:
 * M = E - e * sin(E)
 *
 * Uses Newton-Raphson iteration.
 */
export function solveKeplerEquation(meanAnomaly, eccentricity) {
  let E = meanAnomaly;

  for (let i = 0; i < 10; i++) {
    const f = E - eccentricity * Math.sin(E) - meanAnomaly;
    const fPrime = 1 - eccentricity * Math.cos(E);

    E -= f / fPrime;
  }

  return E;
}

/**
 * Returns the planet's orbital position.
 *
 * @param {Object} planet - Planet data.
 * @param {number} elapsedDays - Elapsed simulation time in days.
 * @returns {{ x: number, y: number, z: number }}
 */
export function getPlanetPosition(planet, elapsedDays) {
  const {
    orbitalPeriodDays,
    eccentricity,
    visualOrbitRadius,
  } = planet;

if (
  !Number.isFinite(orbitalPeriodDays) ||
  orbitalPeriodDays <= 0 ||
  !Number.isFinite(eccentricity) ||
  eccentricity < 0 ||
  eccentricity >= 1 ||
  !Number.isFinite(visualOrbitRadius) ||
  visualOrbitRadius <= 0 ||
  !Number.isFinite(elapsedDays)
) {
  throw new Error(`Invalid orbital data for ${planet.name}`);
}

  // Mean motion: radians per day.
  const meanMotion = TWO_PI / orbitalPeriodDays;

  // Mean anomaly, normalized to one full revolution.
  const meanAnomaly =
    ((meanMotion * elapsedDays) % TWO_PI + TWO_PI) % TWO_PI;

  // Solve Kepler's equation.
  const eccentricAnomaly = solveKeplerEquation(
    meanAnomaly,
    eccentricity
  );

  // Calculate position in the orbital plane.
  const x =
    visualOrbitRadius *
    (Math.cos(eccentricAnomaly) - eccentricity);

  const z =
    visualOrbitRadius *
    Math.sqrt(1 - eccentricity ** 2) *
    Math.sin(eccentricAnomaly);

  return {
    x,
    y: 0,
    z,
  };
}
