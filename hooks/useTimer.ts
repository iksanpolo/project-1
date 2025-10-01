import { useState, useEffect, useRef, useCallback } from 'react';

interface UseTimerProps {
  durationInSeconds: number;
  onComplete: () => void;
}

export const useTimer = ({ durationInSeconds, onComplete }: UseTimerProps) => {
  const [secondsLeft, setSecondsLeft] = useState(durationInSeconds);
  const [isActive, setIsActive] = useState(false);
  const intervalRef = useRef<number | null>(null);

  const stopTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsActive(false);
  }, []);

  useEffect(() => {
    setSecondsLeft(durationInSeconds);
    stopTimer();
  }, [durationInSeconds, stopTimer]);
  
  useEffect(() => {
    if (isActive) {
      if (secondsLeft <= 0) {
        stopTimer();
        onComplete();
        return;
      }

      intervalRef.current = window.setInterval(() => {
        setSecondsLeft((prev) => prev - 1);
      }, 1000);
    } else {
      stopTimer();
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isActive, secondsLeft, onComplete, stopTimer]);

  const start = () => setIsActive(true);
  const pause = () => setIsActive(false);
  
  const reset = useCallback(() => {
    stopTimer();
    setSecondsLeft(durationInSeconds);
  }, [durationInSeconds, stopTimer]);

  return { secondsLeft, isActive, start, pause, reset };
};
