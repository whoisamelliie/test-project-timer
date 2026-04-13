"use client";

import { TIMER_DANGER_SECONDS, TIMER_INITIAL_SECONDS } from "@/constants/timer";
import { useTimer } from "@/hooks/useTimer";

type StickyTimerProps = {
  onExpire?: () => void;
};

export default function StickyTimer({ onExpire }: StickyTimerProps) {
  const { secondsLeft } = useTimer({
    initialSeconds: TIMER_INITIAL_SECONDS,
    onExpire,
  });

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const seconds = String(secondsLeft % 60).padStart(2, "0");
  const isDanger = secondsLeft > 0 && secondsLeft <= TIMER_DANGER_SECONDS;

  return (
    <div className="sticky top-0 z-50 bg-[#156B47] px-4 py-3 text-center md:py-4">
      <p className="text-sm font-semibold text-white md:text-[15px]">
        Успейте открыть пробную неделю
      </p>

      <div
        className={`mt-1 flex items-center justify-center gap-3 text-[30px] font-extrabold leading-none tracking-wider md:text-[42px] ${
          isDanger ? "animate-pulse text-red-400" : "text-[#FFD54A]"
        }`}
      >
        <span className="text-[14px] md:text-[14px]">✦</span>
        <span>
          {minutes}:{seconds}
        </span>
        <span className="text-[14px] md:text-[14px]">✦</span>
      </div>
    </div>
  );
}
