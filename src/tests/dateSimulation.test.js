import test from "node:test";
import assert from "node:assert/strict";
import { seekSimulationToDay } from "../src/simulation/simulationClock.js";
import { createSimulationController } from "../src/simulation/simulationController.js";

test("seekSimulationToDay validates finite non-negative numbers", () => {
  assert.equal(seekSimulationToDay(0), 0);
  assert.equal(seekSimulationToDay(100), 100);
  assert.equal(seekSimulationToDay(365.25), 365.25);  

  for (const invalid of [
    -1,
    -0.01,
    Number.NaN,
    Number.POSITIVE_INFINITY,
    Number.NEGATIVE_INFINITY,
    "100",
    null,
    undefined,
  ]) {
    assert.throws(() => seekSimulationToDay(invalid));
  }
});

test("controller seekToDay updates elapsedDays and preserves play/pause/speed", () => {
  const controller = createSimulationController({ initialSpeed: 5 });

  assert.equal(controller.seekToDay(100), 100);
  assert.equal(controller.getState().elapsedDays, 100);
  assert.equal(controller.getState().isPlaying, false);
  assert.equal(controller.getState().speed, 5);

  controller.play();
  controller.seekToDay(250);
  assert.equal(controller.getState().elapsedDays, 250);
  assert.equal(controller.getState().isPlaying, true);

  controller.update(2); // + 2 * 5 = +10 days
  assert.equal(controller.getState().elapsedDays, 260);
});

test("controller seekToDay works with reset and rejects invalid/NaN/Infinity values", () => {
  const controller = createSimulationController({ initialSpeed: 2 });
  controller.seekToDay(120);
  controller.reset();

  assert.equal(controller.getState().elapsedDays, 0);
  assert.equal(controller.getState().isPlaying, false);

  for (const bad of [
    -5,
    Number.NaN,
    Number.POSITIVE_INFINITY,
    Number.NEGATIVE_INFINITY,
  ]) {
    assert.throws(() => controller.seekToDay(bad));
    assert.ok(Number.isFinite(controller.getState().elapsedDays));
  }
});
