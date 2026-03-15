"use client";

import { useEffect, useState, useCallback } from "react";

export function useIdle(timeoutMs = 60000) {
  const [idle, setIdle] = useState(false);

  const reset = useCallback(() => setIdle(false), []);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    function onActivity() {
      setIdle(false);
      clearTimeout(timer);
      timer = setTimeout(() => setIdle(true), timeoutMs);
    }

    const events = ["mousemove", "mousedown", "keydown", "touchstart", "scroll", "wheel"];
    events.forEach((e) => window.addEventListener(e, onActivity, { passive: true }));

    // Start timer immediately
    timer = setTimeout(() => setIdle(true), timeoutMs);

    return () => {
      clearTimeout(timer);
      events.forEach((e) => window.removeEventListener(e, onActivity));
    };
  }, [timeoutMs]);

  return { idle, reset };
}
