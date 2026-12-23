// src/simulation/rotationmechanics.js

const TWO_PI = Math.PI * 2;

export function getPlanetRotation(planet, elapsedDays = 0) {
  if (!planet) {
    return 0;
  }

  const rotationPeriod = Number(planet.rotationPeriod);
  if (!rotationPeriod || rotationPeriod === 0) {
    return 0;
  }

  return ((elapsedDays / rotationPeriod) * TWO_PI) % TWO_PI;
}

export function getAxialTilt(planet) {
  if (!planet) {
    return 0;
  }
  return Number(planet.axialTilt) || 0;
}
