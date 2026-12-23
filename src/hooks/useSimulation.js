// src/hooks/useSimulation.js

import { useCallback, useEffect, useRef, useState } from "react";
import { PLANETS } from "../data/planetData.js";
import { advanceSimulationTime } from "../simulation/index.js";

/**
 * Hook لإدارة حالة المحاكاة الزمنية في React.
 *
 * @param {object} [options]
 * @param {number} [options.initialDays=0]
 * @param {number} [options.initialSpeed=10] - أيام لكل ثانية حقيقية
 * @param {boolean} [options.autoPlay=true]
 */
export function useSimulation(options = {}) {
  const { initialDays = 0, initialSpeed = 10, autoPlay = true } = options;

  const [elapsedDays, setElapsedDays] = useState(initialDays);
  const [speed, setSpeed] = useState(initialSpeed);
  const [isPlaying, setIsPlaying] = useState(autoPlay);

  const speedRef = useRef(speed);
  const isPlayingRef = useRef(isPlaying);

  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    if (!isPlaying) {
      return undefined;
    }

    let frameId = null;
    let lastTime = performance.now();

    const tick = (now) => {
      const deltaSeconds = (now - lastTime) / 1000;
      lastTime = now;

      setElapsedDays((prevDays) =>
        advanceSimulationTime({
          elapsedDays: prevDays,
          deltaSeconds,
          speed: speedRef.current,
          isPlaying: isPlayingRef.current,
        }),
      );

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      if (frameId !== null) {
        cancelAnimationFrame(frameId);
      }
    };
  }, [isPlaying]);

  const onPlay = useCallback(() => {
    setIsPlaying(true);
  }, []);

  const onPause = useCallback(() => {
    setIsPlaying(false);
  }, []);

  const onReset = useCallback(() => {
    setIsPlaying(false);
    setElapsedDays(initialDays);
  }, [initialDays]);

  const onSpeedChange = useCallback((nextSpeed) => {
    const parsed = Number(nextSpeed);
    if (Number.isFinite(parsed) && parsed >= 0) {
      setSpeed(parsed);
    }
  }, []);

  return {
    planets: PLANETS,
    elapsedDays,
    setElapsedDays,
    isPlaying,
    speed,
    onPlay,
    onPause,
    onReset,
    onSpeedChange,
  };
}
