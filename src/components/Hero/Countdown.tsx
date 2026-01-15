import { useCountdown } from "../../hooks/useCountdown";
import { JSX } from "react";

export default function Countdown({
  deadlineIso,
}: {
  deadlineIso: string;
}): JSX.Element {
  const { days, hours, minutes, seconds, finished } = useCountdown(deadlineIso);

  if (finished) {
    return (
      <div style={{ color: "var(--success)", fontWeight: 700 }}>
        We&apos;re Live! 🎉
      </div>
    );
  }

  return (
    <div
      className="countdown-container"
      role="timer"
      aria-live="polite"
      aria-label="Launch countdown"
    >
      <div className="countdown-title">Launching in:</div>

      <div className="countdown">
        {[
          { v: days, l: "Days" },
          { v: hours, l: "Hours" },
          { v: minutes, l: "Minutes" },
          { v: seconds, l: "Seconds" },
        ].map((it) => (
          <div key={it.l} className="countdown-item" aria-hidden={false}>
            <div className="countdown-value">{it.v}</div>
            <div className="countdown-label">{it.l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
