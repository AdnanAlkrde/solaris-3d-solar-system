// src/simulation/orbitalMechanics.js

const TWO_PI = Math.PI * 2;

/**
 * يحسب إحداثيات الكوكب في الفضاء ثلاثي الأبعاد بناءً على الأيام المنقضية.
 * التقريب المداري هنا دائري (مع إمكانية دعم ميل مداري خفيف جداً في y).
 *
 * @param {object} planet
 * @param {number} elapsedDays
 * @returns {{ x: number, y: number, z: number }}
 */
export function getPlanetPosition(planet, elapsedDays = 0) {
  if (!planet) {
    return { x: 0, y: 0, z: 0 };
  }

  const distance = Number(planet.distance) || 0;
  const orbitalPeriod = Number(planet.orbitalPeriod);

  if (distance === 0 || !orbitalPeriod || orbitalPeriod === 0) {
    return { x: distance, y: 0, z: 0 };
  }

  const angle = (elapsedDays / orbitalPeriod) * TWO_PI;
  const inclination = Number(planet.orbitInclination) || 0;

  const x = Math.cos(angle) * distance;
  const z = Math.sin(angle) * distance;
  const y = Math.sin(angle) * Math.sin(inclination) * distance;

  return { x, y, z };
}

/**
 * يحسب زاوية دوران الكوكب حول محوره (بالراديان) بناءً على الأيام المنقضية.
 * القيم السالبة في rotationPeriod تمثل الدوران العكسي (مثل الزهرة وأورانوس).
 *
 * @param {object} planet
 * @param {number} elapsedDays
 * @returns {number}
 */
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

/**
 * يولّد نقاط مدار الكوكب لرسمه في المشهد ثلاثي الأبعاد.
 *
 * @param {object} planet
 * @param {number} segments
 * @returns {Array<{ x: number, y: number, z: number }>}
 */
export function getOrbitPoints(planet, segments = 128) {
  if (!planet || !planet.orbitalPeriod) {
    return [];
  }

  const points = [];
  for (let i = 0; i <= segments; i += 1) {
    const simulatedDays = (i / segments) * planet.orbitalPeriod;
    points.push(getPlanetPosition(planet, simulatedDays));
  }
  return points;
}
