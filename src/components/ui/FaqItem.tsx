import React, { useState, useRef } from "react";

interface FaqItemProps {
  question: string;
  answer: React.ReactNode;
}

export function FaqItem({ question, answer }: FaqItemProps) {
  const [isOpen, setIsOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  // Using inline style for maxHeight to allow dynamic smooth transitions
  return (
    <div className="border-b border-white/5 last:border-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between py-6 text-left transition-colors hover:text-amber-300"
      >
        <span className="text-sm font-semibold text-slate-200">{question}</span>
        <span className={`ml-6 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-transform duration-300 ${isOpen ? "rotate-180 bg-orange-500/10 border-orange-500/30 text-amber-300" : "text-slate-400"}`}>
          <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </button>
      <div
        ref={contentRef}
        className="overflow-hidden transition-all duration-300 ease-in-out"
        style={{
          maxHeight: isOpen ? `${contentRef.current?.scrollHeight || 300}px` : "0px",
          opacity: isOpen ? 1 : 0
        }}
      >
        <div className="pb-6 text-sm leading-relaxed text-slate-400 pr-8">
          {answer}
        </div>
      </div>
    </div>
  );
}
