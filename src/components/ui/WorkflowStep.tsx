import React from "react";

interface WorkflowStepProps {
  step: string;
  title: string;
  description: string;
  className?: string;
}

export function WorkflowStep({ step, title, description, className }: WorkflowStepProps) {
  return (
    <div
      className={`relative flex flex-col gap-3 rounded-xl glass p-5 transition-all duration-300 hover:border-white/10 hover:bg-white/[0.04] ${className ?? ""}`}
    >
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
          Step {step}
        </span>
        <span className="h-[1px] flex-1 ml-3 bg-white/5" />
      </div>
      <h4 className="text-sm font-semibold text-slate-100">{title}</h4>
      <p className="text-xs leading-relaxed text-slate-400">{description}</p>
    </div>
  );
}
