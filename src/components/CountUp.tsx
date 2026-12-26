import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "../hooks/useMotion";

type CountUpProps = {
  value: number;
  duration?: number;
  className?: string;
};

export default function CountUp({ value, duration = 1400, className = "" }: CountUpProps) {
  const reduced = useReducedMotion();
  const { ref, inView } = useInView<HTMLSpanElement>({ threshold: 0.4 });
  const [display, setDisplay] = useState(reduced ? value : 0);
  const frame = useRef(0);

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setDisplay(value);
      return;
    }
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - progress) ** 3;
      setDisplay(Math.round(value * eased));
      if (progress < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame.current);
  }, [inView, value, duration, reduced]);

  return (
    <span ref={ref} className={className} aria-label={String(value)}>
      {display}
    </span>
  );
}
