import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function TechBanner() {
  const { techStackMarquee } = portfolioData;

  return (
    <section className="border-y border-rule bg-wash/70" aria-label="Core stack">
      <div className="wrap flex flex-col gap-3 py-6 sm:flex-row sm:items-baseline sm:gap-10">
        <h2 className="m-0 shrink-0 text-[0.95rem] font-bold text-ink">
          Stack
        </h2>
        <ul className="m-0 flex list-none flex-wrap gap-x-6 gap-y-2 p-0 text-[0.98rem] text-slate">
          {techStackMarquee.map((tech) => (
            <li key={tech.name}>{tech.name}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
