import React from "react";

interface ProblemCardProps {
  title: string;
  description: string;
}

export function ProblemCard({ title, description }: ProblemCardProps) {
  return (
    <div className="group glass border border-red-500/10 rounded-xl p-5 flex flex-col gap-3 transition-all duration-300 hover:border-red-500/30 hover:bg-white/[0.04]">
      <div className="flex items-center gap-2">
        <span className="text-base">⚠️</span>
        <h4 className="text-sm font-semibold text-slate-100">{title}</h4>
      </div>
      <p className="text-xs leading-relaxed text-slate-400">{description}</p>
    </div>
  );
}
