import React, { useMemo, useState } from 'react';
import {
  ExternalLink,
  ArrowRight,
  Cpu,
  ShieldCheck,
  CheckCircle2,
  FolderGit2,
  Layers,
  Server,
  Sparkles,
  FlaskConical,
  LayoutGrid
} from 'lucide-react';
import { GithubIcon } from './Icons';
import { portfolioData } from '../data/portfolioData';

const DOMAIN_META = {
  Featured: { icon: Layers, label: 'Featured' },
  'Backend & Cloud': { icon: Server, label: 'Backend & Cloud' },
  'AI Fullstack': { icon: Sparkles, label: 'AI Fullstack' },
  'QA Automation': { icon: FlaskConical, label: 'QA Automation' },
  All: { icon: LayoutGrid, label: 'All Systems' },
};

export default function Projects() {
  const { featuredProjects, archivedProjects } = portfolioData;
  const [selectedDomain, setSelectedDomain] = useState('Featured');
  const [activeTabs, setActiveTabs] = useState({});

  // Merge featured + archived into a unified list for domain filtering
  const allProjects = useMemo(() => {
    const featured = (featuredProjects || []).map((p) => ({
      ...p,
      isFeatured: true,
      domain: p.domain || p.category,
    }));
    const archived = (archivedProjects || []).map((p, idx) => ({
      ...p,
      id: p.id || `archived-${idx}`,
      isFeatured: false,
      domain: p.domain || 'Backend & Cloud',
      category: p.category || 'Additional System',
    }));
    return [...featured, ...archived];
  }, [featuredProjects, archivedProjects]);

  const domains = useMemo(() => {
    const uniqueDomains = Array.from(new Set(allProjects.map((p) => p.domain).filter(Boolean)));
    const tabs = [
      { key: 'Featured', count: featuredProjects.length },
      ...uniqueDomains.map((d) => ({
        key: d,
        count: allProjects.filter((p) => p.domain === d).length,
      })),
      { key: 'All', count: allProjects.length },
    ];
    return tabs;
  }, [allProjects, featuredProjects.length]);

  const visibleProjects = useMemo(() => {
    if (selectedDomain === 'Featured') {
      return allProjects.filter((p) => p.isFeatured);
    }
    if (selectedDomain === 'All') {
      return allProjects;
    }
    return allProjects.filter((p) => p.domain === selectedDomain);
  }, [allProjects, selectedDomain]);

  const setTab = (projectId, tabName) => {
    setActiveTabs((prev) => ({
      ...prev,
      [projectId]: tabName,
    }));
  };

  return (
    <section
      id="projects"
      className="border-t border-rule bg-wash/30 py-16 md:py-24"
      aria-label="Featured Systems and Engineering Projects"
    >
      <div className="wrap">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div>
            <span className="section-tag">Engineered Systems</span>
            <h2 className="section-title">Featured Architectures</h2>
            <p className="section-lede">
              Filter by engineering track—each system includes verified performance metrics, workflow diagrams, and architectural tradeoffs.
            </p>
          </div>
        </div>

        {/* Domain Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-2 mb-10 pb-4 border-b border-rule/80"
          role="tablist"
          aria-label="Filter projects by engineering domain"
        >
          {domains.map(({ key, count }) => {
            const meta = DOMAIN_META[key] || { icon: FolderGit2, label: key };
            const Icon = meta.icon;
            const isActive = selectedDomain === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedDomain(key)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-pine text-white shadow-sm'
                    : 'bg-panel text-slate hover:text-ink border border-rule hover:border-slate/40'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{meta.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded text-[0.68rem] ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-wash text-muted'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Filtered Projects List */}
        <div className="flex flex-col gap-8">
          {visibleProjects.map((project, index) => {
            const currentTab = activeTabs[project.id] || 'highlights';
            const displayNumber = project.number || String(index + 1).padStart(2, '0');
            const hasPipeline = project.pipeline && project.pipeline.length > 0;
            const hasArchitecture = Boolean(project.architecture);
            const hasDecisions = project.decisions && project.decisions.length > 0;

            return (
              <article
                key={project.id}
                className="glass-card overflow-hidden p-6 sm:p-8 transition-all"
              >
                {/* Project Header Bar */}
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-rule pb-5">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className="flex h-7 w-7 items-center justify-center rounded-md bg-pine/15 font-mono text-xs font-bold text-pine">
                      {displayNumber}
                    </span>
                    <span className="text-xs font-mono font-semibold uppercase tracking-wider text-slate">
                      {project.category}
                    </span>
                    {project.domain && (
                      <span className="px-2 py-0.5 rounded-md text-[0.7rem] font-mono font-medium bg-wash text-slate border border-rule">
                        {project.domain}
                      </span>
                    )}
                    {project.badge && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        {project.badge}
                      </span>
                    )}
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-4 text-xs font-mono font-semibold">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-slate hover:text-ink transition-colors"
                      >
                        <GithubIcon className="h-3.5 w-3.5" />
                        <span>Source Code</span>
                        <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
                      </a>
                    )}
                    {project.liveDemo && (
                      <a
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-pine hover:text-pine-deep transition-colors"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Title & Performance Metrics */}
                <div className="mt-5">
                  <h3 className="m-0 font-display text-xl sm:text-2xl font-bold tracking-tight text-ink">
                    {project.title}
                  </h3>

                  {project.metrics && (
                    <div className="mt-2.5 inline-flex items-center gap-2 px-3 py-1 rounded-md bg-wash text-xs font-mono text-slate border border-rule">
                      <Cpu className="h-3.5 w-3.5 text-pine shrink-0" aria-hidden="true" />
                      <span>{project.metrics}</span>
                    </div>
                  )}

                  <p className="mt-4 mb-0 text-sm sm:text-base leading-relaxed text-slate max-w-[54rem]">
                    {project.description}
                  </p>
                </div>

                {/* Interactive Project Tabs */}
                {(project.highlights?.length > 0 || hasPipeline || hasArchitecture || hasDecisions) && (
                  <div className="mt-6">
                    <div
                      className="flex flex-wrap items-center gap-1 border-b border-rule pb-px text-xs font-medium"
                      role="tablist"
                      aria-label={`${project.title} details`}
                    >
                      {project.highlights?.length > 0 && (
                        <button
                          type="button"
                          role="tab"
                          aria-selected={currentTab === 'highlights'}
                          onClick={() => setTab(project.id, 'highlights')}
                          className={`px-3 py-2 border-b-2 transition-colors cursor-pointer ${
                            currentTab === 'highlights'
                              ? 'border-pine text-pine font-semibold'
                              : 'border-transparent text-slate hover:text-ink'
                          }`}
                        >
                          Engineering Highlights
                        </button>
                      )}
                      {hasPipeline && (
                        <button
                          type="button"
                          role="tab"
                          aria-selected={currentTab === 'pipeline'}
                          onClick={() => setTab(project.id, 'pipeline')}
                          className={`px-3 py-2 border-b-2 transition-colors cursor-pointer ${
                            currentTab === 'pipeline'
                              ? 'border-pine text-pine font-semibold'
                              : 'border-transparent text-slate hover:text-ink'
                          }`}
                        >
                          Pipeline Workflow
                        </button>
                      )}
                      {hasArchitecture && (
                        <button
                          type="button"
                          role="tab"
                          aria-selected={currentTab === 'architecture'}
                          onClick={() => setTab(project.id, 'architecture')}
                          className={`px-3 py-2 border-b-2 transition-colors cursor-pointer ${
                            currentTab === 'architecture'
                              ? 'border-pine text-pine font-semibold'
                              : 'border-transparent text-slate hover:text-ink'
                          }`}
                        >
                          Architecture Specs
                        </button>
                      )}
                      {hasDecisions && (
                        <button
                          type="button"
                          role="tab"
                          aria-selected={currentTab === 'decisions'}
                          onClick={() => setTab(project.id, 'decisions')}
                          className={`px-3 py-2 border-b-2 transition-colors cursor-pointer ${
                            currentTab === 'decisions'
                              ? 'border-pine text-pine font-semibold'
                              : 'border-transparent text-slate hover:text-ink'
                          }`}
                        >
                          Tradeoffs & Decisions
                        </button>
                      )}
                    </div>

                    {/* Tab 1: Highlights */}
                    {currentTab === 'highlights' && project.highlights?.length > 0 && (
                      <div className="mt-4">
                        <ul className="m-0 space-y-2 pl-0 list-none text-sm leading-relaxed text-ink">
                          {project.highlights.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2.5">
                              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-pine shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Tab 2: Pipeline Workflow Diagram */}
                    {currentTab === 'pipeline' && hasPipeline && (
                      <div className="mt-4 overflow-x-auto pb-2">
                        <div className="flex items-stretch min-w-[550px] gap-2 p-1">
                          {project.pipeline.map((step, idx) => (
                            <React.Fragment key={idx}>
                              <div className="flex-1 rounded-lg border border-rule bg-wash/80 p-3">
                                <div className="text-[0.68rem] font-mono font-semibold text-pine mb-1">
                                  STEP {idx + 1}
                                </div>
                                <div className="text-xs font-bold text-ink leading-tight">
                                  {step.stage || step.step}
                                </div>
                                <div className="mt-1 text-[0.72rem] text-slate leading-snug">
                                  {step.desc || step.detail}
                                </div>
                              </div>
                              {idx < project.pipeline.length - 1 && (
                                <div className="flex items-center text-slate/50 px-0.5" aria-hidden="true">
                                  <ArrowRight className="h-3.5 w-3.5" />
                                </div>
                              )}
                            </React.Fragment>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Tab 3: Architecture Deep-Dive */}
                    {currentTab === 'architecture' && hasArchitecture && (
                      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                        {project.architecture.overview && (
                          <div className="rounded-lg border border-rule bg-wash/60 p-3.5">
                            <span className="font-mono font-bold text-pine uppercase block mb-1.5">
                              System Overview
                            </span>
                            <p className="m-0 text-slate leading-relaxed">
                              {project.architecture.overview}
                            </p>
                          </div>
                        )}
                        {project.architecture.dataFlow && (
                          <div className="rounded-lg border border-rule bg-wash/60 p-3.5">
                            <span className="font-mono font-bold text-pine uppercase block mb-1.5">
                              Data Flow
                            </span>
                            <p className="m-0 text-slate leading-relaxed">
                              {project.architecture.dataFlow}
                            </p>
                          </div>
                        )}
                        {project.architecture.scalability && (
                          <div className="rounded-lg border border-rule bg-wash/60 p-3.5">
                            <span className="font-mono font-bold text-pine uppercase block mb-1.5">
                              Scalability & Concurrency
                            </span>
                            <p className="m-0 text-slate leading-relaxed">
                              {project.architecture.scalability}
                            </p>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Tab 4: Tradeoffs & Decisions */}
                    {currentTab === 'decisions' && hasDecisions && (
                      <div className="mt-4 flex flex-col gap-3">
                        {project.decisions.map((dec, idx) => (
                          <div key={idx} className="rounded-lg border border-rule bg-wash/60 p-3.5">
                            <div className="flex items-center gap-2 text-xs font-bold text-ink">
                              <ShieldCheck className="h-4 w-4 text-pine shrink-0" aria-hidden="true" />
                              <span>{dec.decision}</span>
                            </div>
                            <p className="mt-1.5 mb-0 text-xs text-slate leading-relaxed pl-6">
                              {dec.reason}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Tech Badges Footer */}
                <div className="mt-6 pt-5 border-t border-rule/70 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono font-semibold text-slate uppercase mr-1">Stack:</span>
                  {project.tech.map((t) => (
                    <span key={t} className="tech-badge font-mono text-[0.76rem]">
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        {/* Quick Toggle to View All 6 Systems when on Featured */}
        {selectedDomain === 'Featured' && archivedProjects?.length > 0 && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setSelectedDomain('All')}
              className="btn btn-outline inline-flex items-center gap-2"
            >
              <FolderGit2 className="h-4 w-4 text-pine" aria-hidden="true" />
              <span>View All {allProjects.length} Systems Across Domains</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
