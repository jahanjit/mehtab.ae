import { useEffect, useRef, useState } from "react";

function easeOutQuart(t: number) {
  return 1 - Math.pow(1 - t, 4);
}

interface AnimatedNumberProps {
  value: string;
  className?: string;
  duration?: number;
  delay?: number;
}

export function AnimatedNumber({ value, className, duration = 2000, delay = 0 }: AnimatedNumberProps) {
  const [display, setDisplay] = useState("0");
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLSpanElement | null>(null);
  const hasStarted = useRef(false);

  const numericMatch = value.match(/^([0-9]+)(\+?)$/);
  const isNumeric = !!numericMatch;
  const target = isNumeric ? parseInt(numericMatch![1], 10) : 0;
  const suffix = isNumeric ? numericMatch![2] || "" : "";

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setIsVisible(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -5% 0px" }
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!isNumeric || !isVisible || hasStarted.current) return;
    hasStarted.current = true;

    let startTime: number | null = null;
    let raf = 0;

    const step = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime - delay;
      if (elapsed < 0) {
        raf = requestAnimationFrame(step);
        return;
      }
      const progress = Math.min(elapsed / duration, 1);
      const current = Math.floor(easeOutQuart(progress) * target);
      setDisplay(`${current.toLocaleString()}${suffix}`);
      if (progress < 1) {
        raf = requestAnimationFrame(step);
      }
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [isNumeric, isVisible, target, suffix, duration, delay]);


  if (!isNumeric) {
    return <span ref={ref} className={className}>{value}</span>;
  }

  return <span ref={ref} className={className}>{display}</span>;
}
