import { useState, useEffect, useRef } from 'react';

export function useTimer(initialSeconds: number, onComplete?: () => void) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const [isActive, setIsActive] = useState(false);
  const expectedEndTimeRef = useRef<number | null>(null);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;

    let wakeLock: any = null;
    const requestWakeLock = async () => {
      try {
        if ('wakeLock' in navigator) {
          wakeLock = await (navigator as any).wakeLock.request('screen');
        }
      } catch (err) {
        console.error("Wake Lock error:", err);
      }
    };

    if (isActive && secondsLeft > 0) {
      requestWakeLock();
      if (!expectedEndTimeRef.current) {
        expectedEndTimeRef.current = Date.now() + secondsLeft * 1000;
      }

      interval = setInterval(() => {
        const now = Date.now();
        const remaining = Math.round((expectedEndTimeRef.current! - now) / 1000);

        if (remaining <= 0) {
          setSecondsLeft(0);
          setIsActive(false);
          expectedEndTimeRef.current = null;
          if (interval) clearInterval(interval);
          if (wakeLock) wakeLock.release();
          if (onComplete) onComplete();
        } else {
          setSecondsLeft(remaining);
        }
      }, 500); // 500ms for more responsive updates
    } else if (!isActive) {
      if (interval) clearInterval(interval);
      if (wakeLock) wakeLock.release();
      expectedEndTimeRef.current = null; // Reset when paused
    }

    return () => {
      if (interval) clearInterval(interval);
      if (wakeLock) wakeLock.release();
    };
  }, [isActive, secondsLeft, onComplete]);

  const toggleTimer = () => setIsActive(!isActive);
  const resetTimer = (newSeconds: number) => {
    setIsActive(false);
    setSecondsLeft(newSeconds);
    expectedEndTimeRef.current = null;
  };

  return { secondsLeft, isActive, toggleTimer, resetTimer, setIsActive };
}
