import React, { useState } from 'react';
import {
  Server,
  Sparkles,
  Database,
  Wrench,
  GraduationCap,
  Search,
  Check
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const categoryIcons = {
  'Backend Engineering': Server,
  'AI / GenAI & RAG': Sparkles,
  'Databases & Storage': Database,
  'DevOps & Tools': Wrench,
  'Core Computer Science': GraduationCap,
};

export default function SkillsMatrix() {
  const { skillsByCategory } = portfolioData;
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  if (!skillsByCategory || skillsByCategory.length === 0) return null;

  const allCategories = ['All', ...skillsByCategory.map((c) => c.category)];

  const filteredCategories = skillsByCategory
    .filter((cat) => filter === 'All' || cat.category === filter)
    .map((cat) => {
      if (!searchQuery.trim()) return cat;
      const matchedSkills = cat.skills.filter((s) =>
        s.toLowerCase().includes(searchQuery.toLowerCase())
      );
      return {
        ...cat,
        skills: matchedSkills,
      };
    })
    .filter((cat) => cat.skills.length > 0);

  return (
    <section id="skills" className="wrap py-16 md:py-24" aria-label="Technical Skills and Domain Expertise">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
        <div>
          <span className="section-tag">Competencies & Tooling</span>
          <h2 className="section-title">Technical Expertise</h2>
          <p className="section-lede">
            Specialized toolkit spanning high-performance distributed backends, agentic RAG orchestration, and relational databases.
          </p>
        </div>

        {/* Search input */}
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate" />
          <input
            type="text"
            placeholder="Search skill (e.g. FastAPI)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border border-rule bg-wash pl-9 pr-3 py-2 text-xs font-mono text-ink placeholder:text-muted focus:border-pine focus:outline-none"
            aria-label="Filter skills by keyword"
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2 mb-8">
        {allCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`px-3 py-1.5 rounded-md text-xs font-mono font-medium transition-colors ${
              filter === cat
                ? 'bg-pine text-white'
                : 'bg-wash text-slate hover:text-ink border border-rule'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid of Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCategories.map((group) => {
          const IconComp = categoryIcons[group.category] || Server;
          return (
            <div key={group.category} className="glass-card p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-md bg-pine/10 text-pine">
                    <IconComp className="h-4 w-4" />
                  </div>
                  <h3 className="m-0 text-base font-bold text-ink">
                    {group.category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono rounded-md bg-wash text-ink border border-rule hover:border-pine/40 transition-colors"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-pine/70" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-rule/60 text-[0.72rem] font-mono text-muted">
                {group.skills.length} verified technologies
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
