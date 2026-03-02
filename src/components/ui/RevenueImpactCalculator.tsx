import React, { useState } from "react";

export function RevenueImpactCalculator() {
  const [avgJob, setAvgJob] = useState(450);
  const [missedPerWeek, setMissedPerWeek] = useState(5);

  const monthlyLost = avgJob * missedPerWeek * 4;
  const yearlyLost = monthlyLost * 12;

  return (
    <div className="mt-6 rounded-xl glass p-6 space-y-6">
      {/* Avg Job Value */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-medium text-slate-400 uppercase tracking-widest">
            Average HVAC job value
          </label>
          <span className="text-sm font-bold text-slate-100">
            ${avgJob.toLocaleString()}
          </span>
        </div>
        <input
          type="range"
          min={100}
          max={5000}
          step={50}
          value={avgJob}
          onChange={(e) => setAvgJob(Number(e.target.value))}
        />
        <div className="flex justify-between text-[10px] text-slate-600">
          <span>$100</span><span>$5,000</span>
        </div>
      </div>

      {/* Missed Calls */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-medium text-slate-400 uppercase tracking-widest">
            Missed calls per week
          </label>
          <span className="text-sm font-bold text-slate-100">{missedPerWeek}</span>
        </div>
        <input
          type="range"
          min={1}
          max={40}
          step={1}
          value={missedPerWeek}
          onChange={(e) => setMissedPerWeek(Number(e.target.value))}
        />
        <div className="flex justify-between text-[10px] text-slate-600">
          <span>1</span><span>40 calls</span>
        </div>
      </div>

      {/* Result */}
      <div className="rounded-xl bg-white/[0.02] border border-white/5 p-5 flex flex-col gap-2">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">
          Estimated revenue lost
        </p>
        <div className="flex items-end gap-6 flex-wrap mt-2">
          <div>
            <p className="text-[10px] text-slate-500 mb-0.5">Per month</p>
            <p className="text-3xl font-extrabold text-slate-100">
              ${monthlyLost.toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-[10px] text-slate-500 mb-0.5">Per year</p>
            <p className="text-xl font-bold text-slate-400">
              ${yearlyLost.toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      <p className="text-[11px] text-slate-500 leading-relaxed">
        This is a conservative estimate. The AI receptionist captures these
        bookings instead of letting them fall to voicemail.
      </p>
    </div>
  );
}
