import React from 'react';
import { Sparkles, Terminal, Database, Boxes, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const iconMap = {
  Sparkles,
  Terminal,
  Database,
  Boxes,
};

export default function Competencies() {
  const { competencies } = portfolioData;

  if (!competencies || competencies.length === 0) return null;

  return (
    <section id="pillars" className="wrap py-16 md:py-24" aria-label="Core Engineering Pillars">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
        <div>
          <span className="section-tag">Core Capabilities</span>
          <h2 className="section-title">
            Architecting robust systems from database to agent.
          </h2>
          <p className="section-lede">
            Bridging production backend reliability with modern agentic AI retrieval workflows.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
        {competencies.map((comp) => {
          const IconComponent = iconMap[comp.icon] || Terminal;
          return (
            <div
              key={comp.id}
              className="glass-card flex flex-col justify-between p-6 md:p-8 transition-all hover:border-pine/40 hover:-translate-y-1 hover:shadow-md"
            >
              <div>
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-pine/10 text-pine border border-pine/20">
                    <IconComponent className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="m-0 text-lg md:text-xl font-bold tracking-tight text-ink">
                    {comp.title}
                  </h3>
                </div>

                <p className="mt-2 text-sm md:text-base leading-relaxed text-slate">
                  {comp.description}
                </p>
              </div>

              {comp.highlights && comp.highlights.length > 0 && (
                <div className="mt-6 pt-5 border-t border-rule/70">
                  <div className="flex flex-wrap gap-2">
                    {comp.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono font-medium rounded-md bg-wash text-ink border border-rule"
                      >
                        <CheckCircle2 className="h-3 w-3 text-pine" aria-hidden="true" />
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
