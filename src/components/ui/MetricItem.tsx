import React from "react";

interface MetricItemProps {
  label: string;
  value: string;
}

export function MetricItem({ label, value }: MetricItemProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-xl font-bold text-slate-100 sm:text-2xl">{value}</span>
      <span className="text-[10px] font-medium uppercase tracking-widest text-slate-500">{label}</span>
    </div>
  );
}
