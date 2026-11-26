import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function StatsStrip() {
  const { keyMetrics } = portfolioData;

  if (!keyMetrics || keyMetrics.length === 0) return null;

  return (
    <section className="border-y border-rule bg-wash/40 py-6" aria-label="Key Performance Metrics">
      <div className="wrap">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 md:gap-6">
          {keyMetrics.map((metric, idx) => (
            <div
              key={idx}
              className="glass-card flex flex-col justify-center p-4 sm:p-5 transition-all hover:-translate-y-0.5"
            >
              <div className="font-mono text-2xl sm:text-3xl font-bold tracking-tight text-pine">
                {metric.value}
              </div>
              <div className="mt-1 text-sm font-semibold text-ink leading-snug">
                {metric.label}
              </div>
              {metric.subtext && (
                <div className="mt-0.5 text-xs text-slate truncate">
                  {metric.subtext}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
