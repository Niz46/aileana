import { useEffect, useRef, useState } from "react";

export function useCarousel(
  length: number,
  autoRotateMs = 5000,
  reducedMotion = false
) {
  const [index, setIndex] = useState(0);
  const idRef = useRef<number | null>(null);

  useEffect(() => {
    if (reducedMotion) return;
    function next() {
      setIndex((i) => (i + 1) % length);
    }
    idRef.current = window.setInterval(next, autoRotateMs);
    return () => {
      if (idRef.current) clearInterval(idRef.current);
    };
  }, [length, autoRotateMs, reducedMotion]);

  const go = (i: number) => setIndex(((i % length) + length) % length);
  const next = () => go(index + 1);
  const prev = () => go(index - 1);

  return { index, go, next, prev, setIndex };
}
