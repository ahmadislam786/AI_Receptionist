import React from "react";

interface StepCardProps {
  number: string;
  title: string;
  description: string;
}

export function StepCard({ number, title, description }: StepCardProps) {
  return (
    <div className="group relative flex flex-col gap-4 rounded-xl glass p-6 overflow-hidden transition-all duration-300 hover:border-white/10 hover:bg-white/[0.04]">
      {/* Number badge */}
      <div className="relative">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.03] border border-white/10 text-sm font-bold text-slate-300 group-hover:bg-orange-500/10 group-hover:text-orange-400 group-hover:border-orange-500/20 transition-all duration-300">
          {number}
        </span>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-slate-100">{title}</h4>
        <p className="mt-2 text-xs leading-relaxed text-slate-400">{description}</p>
      </div>
    </div>
  );
}
