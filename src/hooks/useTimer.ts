"use client";

import { useEffect, useState } from "react";

type UseTimerParams = {
  initialSeconds: number;
  onExpire?: () => void;
};

export function useTimer({ initialSeconds, onExpire }: UseTimerParams) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);

  useEffect(() => {
    if (secondsLeft <= 0) {
      onExpire?.();
      return;
    }

    const interval = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [secondsLeft, onExpire]);

  return {
    secondsLeft,
  };
}
