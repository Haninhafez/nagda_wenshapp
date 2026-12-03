import { useEffect, useState } from 'react';

/** Counts down once per second from `seconds` while `running`; restart by changing `resetKey`. */
export function useCountdown(seconds: number, running: boolean, resetKey: number = 0) {
  const [left, setLeft] = useState(seconds);

  useEffect(() => {
    setLeft(seconds);
  }, [seconds, resetKey]);

  useEffect(() => {
    if (!running || left <= 0) return;
    const id = window.setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
  }, [running, left]);

  return left;
}