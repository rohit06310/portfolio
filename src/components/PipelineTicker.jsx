import React from 'react';
import { ChevronRight, ArrowRight, Layers } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function PipelineTicker() {
  const { architecturePipeline } = portfolioData;

  if (!architecturePipeline || architecturePipeline.length === 0) return null;

  return (
    <section className="border-b border-rule bg-panel py-7" aria-label="End-to-End System Pipeline">
      <div className="wrap">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-pine" aria-hidden="true" />
            <h2 className="text-xs font-mono font-bold tracking-wider uppercase text-slate">
              Production Architecture Pipeline
            </h2>
          </div>
          <span className="text-xs text-muted">
            End-to-end event and context routing workflow
          </span>
        </div>

        {/* Responsive Horizontal Pipeline Flow */}
        <div className="overflow-x-auto pb-2 scrollbar-thin">
          <div className="flex items-stretch min-w-[700px] gap-2">
            {architecturePipeline.map((node, index) => (
              <React.Fragment key={node.step}>
                <div className="group flex-1 min-w-[130px] rounded-lg border border-rule bg-wash/60 p-3 hover:border-pine/50 hover:bg-wash transition-colors">
                  <div className="flex items-center justify-between text-[0.68rem] font-mono font-semibold text-slate mb-1">
                    <span>0{index + 1}</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-pine/70" />
                  </div>
                  <div className="text-xs font-bold text-ink leading-tight">
                    {node.step}
                  </div>
                  {node.detail && (
                    <div className="mt-1 text-[0.72rem] text-slate leading-snug line-clamp-2">
                      {node.detail}
                    </div>
                  )}
                </div>

                {index < architecturePipeline.length - 1 && (
                  <div className="flex items-center text-slate/50 px-0.5" aria-hidden="true">
                    <ArrowRight className="h-4 w-4" />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
