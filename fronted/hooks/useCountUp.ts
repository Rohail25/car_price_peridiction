"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

export function useCountUp(target: number, duration = 1500): number {
  const reducedMotion = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;

    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    // A timer guarantees the final value even when animation frames are
    // throttled, for example in a background tab or a reduced-power session.
    const settle = window.setTimeout(() => setValue(target), duration + 150);

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(settle);
    };
  }, [target, duration, reducedMotion]);

  return reducedMotion ? target : value;
}
