import React from "react";

interface FeatureCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  accent?: string;
}

const iconMap: Record<string, string> = {
  "AI voice receptionist": "🤖",
  "Calendar sync": "📅",
  "Instant HVAC FAQs": "⚡",
  "CRM & dispatch logging": "🗂️",
  "Spam & sales call filtering": "🛡️",
  "Performance analytics": "📊",
  "Lower cost than a full-time hire": "💰",
  "No downtime or missed shifts": "🔄",
  "Remembers every HVAC detail": "🧠",
};

export function FeatureCard({ title, description, icon, accent = "cyan" }: FeatureCardProps) {
  const emoji = iconMap[title] || "●";
  const accentMap: Record<string, string> = {
    cyan: "from-orange-500/20 to-transparent border-orange-500/20 text-amber-300",
    indigo: "from-amber-500/20 to-transparent border-amber-500/20 text-amber-300",
    emerald: "from-emerald-500/20 to-transparent border-emerald-500/20 text-emerald-300",
  };
  const accentClass = accentMap[accent] ?? accentMap.cyan;

  return (
    <div className="group relative flex min-h-[180px] flex-col gap-4 rounded-xl glass p-6 transition-all duration-300 hover:border-white/10 hover:bg-white/[0.04]">

      <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${accentClass} text-xl border`}>
        {icon || emoji}
      </div>

      <div>
        <h4 className="text-sm font-semibold text-slate-100 leading-snug">{title}</h4>
        <p className="mt-2 text-xs leading-relaxed text-slate-400">{description}</p>
      </div>
    </div>
  );
}
