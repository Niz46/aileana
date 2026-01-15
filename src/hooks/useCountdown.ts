import { useEffect, useState } from "react";

export function useCountdown(deadlineIso: string) {
  const target = new Date(deadlineIso).getTime();
  const [timeLeft, setTimeLeft] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
    finished: false,
  });

  useEffect(() => {
    if (Number.isNaN(target)) return; // invalid date
    const tick = () => {
      const now = Date.now();
      const diff = Math.max(0, Math.floor((target - now) / 1000));
      const days = Math.floor(diff / 86400);
      let rem = diff % 86400;
      const hours = Math.floor(rem / 3600);
      rem %= 3600;
      const minutes = Math.floor(rem / 60);
      const seconds = rem % 60;
      setTimeLeft({
        days: String(days).padStart(2, "0"),
        hours: String(hours).padStart(2, "0"),
        minutes: String(minutes).padStart(2, "0"),
        seconds: String(seconds).padStart(2, "0"),
        finished: diff <= 0,
      });
    };

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [deadlineIso, target]);

  return timeLeft;
}
