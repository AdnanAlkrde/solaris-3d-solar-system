import { useCallback, useEffect, useState } from "react";
import { createSimulationController } from "../simulation/simulationController.js";

export function useSimulation() {
  const [controller] = useState(() =>
    createSimulationController()
  );

  const [simulationState, setSimulationState] = useState(() =>
    controller.getState()
  );

  const play = useCallback(() => {
    controller.play();
    setSimulationState(controller.getState());
  }, [controller]);

  const pause = useCallback(() => {
    controller.pause();
    setSimulationState(controller.getState());
  }, [controller]);

  const reset = useCallback(() => {
    controller.reset();
    setSimulationState(controller.getState());
  }, [controller]);

  const seekToDay = useCallback(
    (day) => {
      const updatedElapsedDays = controller.seekToDay(day);
      setSimulationState(controller.getState());
      return updatedElapsedDays;
    },
    [controller]
  );

  const setSpeed = useCallback(
    (speed) => {
      controller.setSpeed(speed);
      setSimulationState(controller.getState());
    },
    [controller]
  );

  useEffect(() => {
    if (!simulationState.isPlaying) return;

    let previousTime = performance.now();

    const intervalId = setInterval(() => {
      const currentTime = performance.now();

      const deltaSeconds = Math.min(
        (currentTime - previousTime) / 1000,
        0.1
      );

      previousTime = currentTime;

      controller.update(deltaSeconds);
      setSimulationState(controller.getState());
    }, 1000 / 30);

    return () => clearInterval(intervalId);
  }, [controller, simulationState.isPlaying]);

  return {
    ...simulationState,
    play,
    pause,
    reset,
    seekToDay,
    setSpeed,
  };
}