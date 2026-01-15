import { useCallback, useState } from "react";

export function useWaitlist(initial = 12847) {
  const [count, setCount] = useState<number>(initial);

  const submit = useCallback(async (email: string) => {
    // attempt POST to /api/waitlist
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      });
      if (res.ok) {
        setCount(c => c + 1);
        return { ok: true };
      }
      const body = await res.text();
      return { ok: false, error: body || res.statusText };
    } catch (err) {
      // fallback to localStorage persistence
      const key = "aileana_waitlist";
      const prev = JSON.parse(localStorage.getItem(key) || "[]");
      prev.push({ email, ts: new Date().toISOString() });
      localStorage.setItem(key, JSON.stringify(prev));
      setCount(c => c + 1);
      return { ok: true, fallback: true };
    }
  }, []);

  return { count, submit };
}
