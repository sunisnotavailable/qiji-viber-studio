"use client";

import { useEffect, useRef } from "react";
import { useIdle } from "@/hooks/use-idle";

export function AutoPilot() {
  const { idle } = useIdle(60000);
  const rafRef = useRef<number | null>(null);
  const speedRef = useRef(0);

  useEffect(() => {
    if (idle) {
      // Ramp up slow scroll
      let start: number | null = null;

      function scroll(ts: number) {
        if (!start) start = ts;
        const elapsed = ts - start;
        // Ease in over 2s, then constant
        speedRef.current = Math.min(0.6, (elapsed / 2000) * 0.6);
        window.scrollBy(0, speedRef.current);

        // Loop back to top when near bottom
        const nearBottom =
          window.scrollY + window.innerHeight >= document.body.scrollHeight - 100;
        if (nearBottom) {
          window.scrollTo({ top: 0, behavior: "instant" });
          start = null;
        }

        rafRef.current = requestAnimationFrame(scroll);
      }

      rafRef.current = requestAnimationFrame(scroll);
    } else {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    }

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [idle]);

  return null;
}
