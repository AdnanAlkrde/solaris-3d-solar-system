// src/simulation/simulationcontroller.js

import { advanceSimulationTime } from "./simulationclocks.js";
import { getPlanetPosition, getOrbitPoints } from "./orbitamechanics.js";
import { getPlanetRotation, getAxialTilt } from "``./rotationmechanics.js";

export function createSimulationController(options = {}) {
  let elapsedDays = options.initialElapsedDays ?? 0;
  let speed = options.initialSpeed ?? 10;
  let isPlaying = options.initialIsPlaying ?? true;
  const listeners = new Set();

  function notify() {
    const snapshot = getState();
    listeners.forEach((listener) => listener(snapshot));
  }

  function getState() {
    return { elapsedDays, speed, isPlaying };
  }

  function play() {
    if (!isPlaying) {
      isPlaying = true;
      notify();
    }
  }

  function pause() {
    if (isPlaying) {
      isPlaying = false;
      notify();
    }
  }

  function reset(targetDays = 0) {
    elapsedDays = targetDays;
    notify();
  }

  function setSpeed(nextSpeed) {
    const numeric = Number(nextSpeed);
    if (Number.isFinite(numeric) && numeric >= 0) {
      speed = numeric;
      notify();
    }
  }

  function step(deltaSeconds) {
    const nextDays = advanceSimulationTime({
      elapsedDays,
      deltaSeconds,
      speed,
      isPlaying,
    });
    if (nextDays !== elapsedDays) {
      elapsedDays = nextDays;
      notify();
    }
    return elapsedDays;
  }

  function subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }

  return {
    getState,
    play,
    pause,
    reset,
    setSpeed,
    step,
    subscribe,
  };
}

export {
  advanceSimulationTime,
  getPlanetPosition,
  getOrbitPoints,
  getPlanetRotation,
  getAxialTilt,
};
