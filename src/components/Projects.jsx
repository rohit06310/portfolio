import React, { useState } from 'react';
import {
  ExternalLink,
  GitBranch,
  Layers,
  Sparkles,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Cpu,
  ShieldCheck,
  CheckCircle2,
  FolderGit2
} from 'lucide-react';
import { GithubIcon } from './Icons';
import { portfolioData } from '../data/portfolioData';

export default function Projects() {
  const { featuredProjects, archivedProjects } = portfolioData;
  const [activeTabs, setActiveTabs] = useState({});
  const [showArchive, setShowArchive] = useState(false);

  const setTab = (projectId, tabName) => {
    setActiveTabs((prev) => ({
      ...prev,
      [projectId]: tabName,
    }));
  };

  return (
    <section id="projects" className="border-t border-rule bg-wash/30 py-16 md:py-24" aria-label="Featured Systems and Engineering Projects">
      <div className="wrap">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <span className="section-tag">Engineered Systems</span>
            <h2 className="section-title">Featured Architectures</h2>
            <p className="section-lede">
              Production-grade implementations with verified performance metrics, unit evaluations, and transparent architectural tradeoffs.
            </p>
          </div>
        </div>

        {/* Featured Projects List */}
        <div className="flex flex-col gap-10">
          {featuredProjects.map((project) => {
            const currentTab = activeTabs[project.id] || 'highlights';

            return (
              <article
                key={project.id}
                className="glass-card overflow-hidden p-6 sm:p-8 transition-all hover:border-slate/40"
              >
                {/* Project Header Bar */}
                <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between border-b border-rule pb-5">
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="flex h-7 w-7 items-center justify-center rounded-md bg-pine/15 font-mono text-xs font-bold text-pine">
                      {project.number || '01'}
                    </span>
                    <span className="text-xs font-mono font-semibold uppercase tracking-wider text-slate">
                      {project.category}
                    </span>
                    {project.badge && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                        <CheckCircle2 className="h-3 w-3" />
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
                        <ExternalLink className="h-3 w-3 opacity-70" />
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
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Title & Performance Metrics */}
                <div className="mt-5">
                  <h3 className="m-0 text-xl sm:text-2xl font-bold tracking-tight text-ink">
                    {project.title}
                  </h3>

                  {project.metrics && (
                    <div className="mt-2 inline-flex items-center gap-2 px-3 py-1 rounded-md bg-wash text-xs font-mono text-slate border border-rule">
                      <Cpu className="h-3.5 w-3.5 text-pine" />
                      <span>{project.metrics}</span>
                    </div>
                  )}

                  <p className="mt-4 mb-0 text-sm sm:text-base leading-relaxed text-slate max-w-[54rem]">
                    {project.description}
                  </p>
                </div>

                {/* Interactive Project Tabs (Highlights / Architecture / Decisions) */}
                <div className="mt-6">
                  <div className="flex items-center gap-1 border-b border-rule pb-px text-xs font-medium">
                    <button
                      type="button"
                      onClick={() => setTab(project.id, 'highlights')}
                      className={`px-3 py-2 border-b-2 transition-colors ${
                        currentTab === 'highlights'
                          ? 'border-pine text-pine font-semibold'
                          : 'border-transparent text-slate hover:text-ink'
                      }`}
                    >
                      Engineering Highlights
                    </button>
                    {project.pipeline && project.pipeline.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setTab(project.id, 'pipeline')}
                        className={`px-3 py-2 border-b-2 transition-colors ${
                          currentTab === 'pipeline'
                            ? 'border-pine text-pine font-semibold'
                            : 'border-transparent text-slate hover:text-ink'
                        }`}
                      >
                        Pipeline Workflow
                      </button>
                    )}
                    {project.architecture && (
                      <button
                        type="button"
                        onClick={() => setTab(project.id, 'architecture')}
                        className={`px-3 py-2 border-b-2 transition-colors ${
                          currentTab === 'architecture'
                            ? 'border-pine text-pine font-semibold'
                            : 'border-transparent text-slate hover:text-ink'
                        }`}
                      >
                        Architecture Specs
                      </button>
                    )}
                    {project.decisions && project.decisions.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setTab(project.id, 'decisions')}
                        className={`px-3 py-2 border-b-2 transition-colors ${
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
                  {currentTab === 'highlights' && (
                    <div className="mt-4">
                      {project.highlights && project.highlights.length > 0 && (
                        <ul className="m-0 space-y-2 pl-0 list-none text-sm leading-relaxed text-ink">
                          {project.highlights.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2.5">
                              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-pine shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}

                  {/* Tab 2: Pipeline Workflow Diagram */}
                  {currentTab === 'pipeline' && project.pipeline && (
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
                  {currentTab === 'architecture' && project.architecture && (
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
                  {currentTab === 'decisions' && project.decisions && (
                    <div className="mt-4 flex flex-col gap-3">
                      {project.decisions.map((dec, idx) => (
                        <div key={idx} className="rounded-lg border border-rule bg-wash/60 p-3.5">
                          <div className="flex items-center gap-2 text-xs font-bold text-ink">
                            <ShieldCheck className="h-4 w-4 text-pine shrink-0" />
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

                {/* Tech Badges Footer */}
                <div className="mt-6 pt-5 border-t border-rule/70 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono font-semibold text-slate uppercase mr-1">Stack:</span>
                  {project.tech.map((t) => (
                    <span key={t} className="tech-badge">
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        {/* Project Archive Section */}
        {archivedProjects && archivedProjects.length > 0 && (
          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => setShowArchive((prev) => !prev)}
              className="btn btn-outline inline-flex items-center gap-2"
              aria-expanded={showArchive}
            >
              <FolderGit2 className="h-4 w-4 text-pine" />
              <span>
                {showArchive
                  ? 'Hide Project Archive'
                  : `Explore Project Archive (${archivedProjects.length} Additional Systems)`}
              </span>
              {showArchive ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>

            {showArchive && (
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 text-left animate-fadeIn">
                {archivedProjects.map((item, idx) => (
                  <div key={idx} className="glass-card p-5 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h4 className="m-0 text-base font-bold text-ink">{item.title}</h4>
                        {item.github && (
                          <a
                            href={item.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate hover:text-ink"
                            aria-label={`View ${item.title} source code`}
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                      <p className="mt-2 mb-0 text-xs text-slate leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-rule flex flex-wrap gap-1.5">
                      {item.tech.map((t) => (
                        <span key={t} className="text-[0.72rem] font-mono px-2 py-0.5 rounded bg-wash text-slate border border-rule">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
