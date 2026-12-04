import React from 'react';
import { ArrowUpRight, FileText, FlaskConical, Server, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const ROLE_ICONS = {
  Backend: Server,
  'AI-Fullstack Engineering': Sparkles,
  QA: FlaskConical,
};

export default function ResumeSelector({ className = '' }) {
  const { resumes } = portfolioData;

  if (!resumes || resumes.length === 0) return null;

  return (
    <div
      className={`rounded-xl border border-rule bg-panel/70 backdrop-blur-sm p-3.5 sm:p-4 max-w-[38rem] ${className}`}
    >
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <FileText className="h-3.5 w-3.5 text-pine" aria-hidden="true" />
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-ink">
            Resumes
          </span>
        </div>
        <span className="text-[0.72rem] font-mono text-muted">
          Choose role · opens in Drive
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {resumes.map((item) => {
          const Icon = ROLE_ICONS[item.role] || FileText;
          return (
            <a
              key={item.role}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${item.role} resume on Google Drive`}
              className="group flex items-center justify-between gap-2 rounded-lg border border-rule bg-wash/80 px-3.5 py-2.5 text-xs font-mono font-semibold text-ink transition-all hover:border-pine/60 hover:bg-pine/10 hover:-translate-y-0.5"
            >
              <span className="flex items-center gap-2 min-w-0">
                <Icon className="h-3.5 w-3.5 text-pine shrink-0" aria-hidden="true" />
                <span className="truncate">{item.role}</span>
              </span>
              <ArrowUpRight
                className="h-3.5 w-3.5 text-slate shrink-0 transition-transform group-hover:text-pine group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          );
        })}
      </div>
    </div>
  );
}
