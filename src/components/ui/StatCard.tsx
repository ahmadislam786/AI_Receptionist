import React, { useEffect, useRef, useState } from "react";

interface StatCardProps {
  label: string;
  value: string;
}

function useCountUp(target: number, duration = 1600, trigger: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start = Math.min(start + step, target);
      setCount(Math.floor(start));
      if (start >= target) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [trigger, target, duration]);
  return count;
}

function parseValue(val: string): { prefix: string; num: number; suffix: string } {
  const match = val.match(/^([^0-9]*)([0-9.,]+)([^0-9]*)$/);
  if (match) {
    return {
      prefix: match[1],
      num: parseFloat(match[2].replace(/,/g, "")),
      suffix: match[3],
    };
  }
  return { prefix: "", num: 0, suffix: val };
}

export function StatCard({ label, value }: StatCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.4 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const { prefix, num, suffix } = parseValue(value);
  const isNumeric = num > 0;
  const displayCount = useCountUp(num, 1600, visible && isNumeric);

  return (
    <div ref={ref} className="glass rounded-2xl p-5 flex flex-col gap-1 group hover:border-orange-500/30 transition-all duration-300">
      <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500">{label}</p>
      <p className="text-2xl font-bold text-gradient-cyan">
        {isNumeric ? `${prefix}${displayCount.toLocaleString()}${suffix}` : value}
      </p>
    </div>
  );
}
