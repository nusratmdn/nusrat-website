"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type CountUpProps = { value: number; suffix?: string; label: string; detail?: string };

export default function CountUp({ value, suffix = "", label, detail }: CountUpProps) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.7 });
  const reduceMotion = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!visible) return;
    if (reduceMotion) {
      setCount(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.45,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setCount(Math.round(latest)),
    });
    return () => controls.stop();
  }, [visible, value, reduceMotion]);

  return (
    <div ref={ref} className="border-l border-cyan-300/25 pl-5">
      <p className="font-mono text-4xl font-light tracking-tight text-white sm:text-5xl">
        {String(count).padStart(2, "0")}<span className="text-cyan-300">{suffix}</span>
      </p>
      <p className="mt-3 font-mono text-[9px] tracking-[0.2em] text-cyan-200">{label}</p>
      {detail && <p className="mt-2 text-xs leading-6 text-slate-500">{detail}</p>}
    </div>
  );
}
