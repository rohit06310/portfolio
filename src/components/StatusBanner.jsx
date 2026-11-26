import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function StatusBanner() {
  const { personal } = portfolioData;

  if (!personal.statusPill) return null;

  return (
    <div className="border-b border-rule/60 bg-wash/50 py-2 px-4 text-xs">
      <div className="wrap flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2 text-slate font-mono">
          <span className="pulse-dot" aria-hidden="true" />
          <span className="font-semibold text-ink">{personal.statusPill}</span>
        </div>
        <a
          href="#projects"
          className="inline-flex items-center gap-1 font-medium text-pine hover:text-pine-deep transition-colors ml-auto sm:ml-0"
        >
          <span>View Architectures</span>
          <ArrowRight className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
