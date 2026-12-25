import {
  advanceSimulationTime,
  createSimulationClock,
  seekSimulationToDay,
} from "./simulationClock.js";

/**
 * Creates and manages the solar system simulation.
 */
export function createSimulationController({
  initialSpeed = 1,
  initialElapsedDays = 0,
} = {}) {
  if (!Number.isFinite(initialSpeed) || initialSpeed < 0) {
    throw new Error("Initial speed must be a valid non-negative number");
  }

  const clock = createSimulationClock(initialElapsedDays);

  let isPlaying = false;
  let speed = initialSpeed;

  function play() {
    isPlaying = true;
  }

  function pause() {
    isPlaying = false;
  }

  function reset() {
    clock.elapsedDays = 0;
    isPlaying = false;
  }

  function seekToDay(targetDay) {
    clock.elapsedDays = seekSimulationToDay(targetDay);
    return clock.elapsedDays;
  }

  function setSpeed(newSpeed) {
    if (!Number.isFinite(newSpeed) || newSpeed < 0) {
      throw new Error("Speed must be a valid non-negative number");
    }

    speed = newSpeed;
  }

  function update(deltaSeconds) {
    if (isPlaying) {
      clock.elapsedDays = advanceSimulationTime(
        clock.elapsedDays,
        deltaSeconds,
        speed
      );
    }

    return clock.elapsedDays;
  }

  function getState() {
    return {
      isPlaying,
      speed,
      elapsedDays: clock.elapsedDays,
    };
  }

  return {
    play,
    pause,
    reset,
    seekToDay,
    setSpeed,
    update,
    getState,
  };
}