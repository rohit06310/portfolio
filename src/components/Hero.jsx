import React, { useState } from 'react';
import { ArrowDown, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import ResumeSelector from './ResumeSelector';
import { portfolioData } from '../data/portfolioData';

export default function Hero() {
  const { personal } = portfolioData;
  const [imgError, setImgError] = useState(false);

  return (
    <section className="relative overflow-hidden pt-10 pb-16 md:pt-16 md:pb-20">
      {/* Subtle top ambient glow */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_at_top,var(--color-glow),transparent_65%)]"
        aria-hidden="true"
      />
      <div className="wrap relative grid items-center gap-10 lg:grid-cols-[1.35fr_auto] lg:gap-14">
        {/* Left Column: Text & CTAs */}
        <div>
          {/* Status Pill */}
          <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full border border-pine/30 bg-pine/10 text-pine text-xs font-semibold mb-5">
            <span className="pulse-dot" aria-hidden="true" />
            <span>{personal.statusBadge || 'Open to Roles'}</span>
            <span className="text-slate/60">•</span>
            <span className="text-slate font-normal">
              {personal.location} {personal.openToRelocate && '(Open to Relocate)'}
            </span>
          </div>

          {/* Role Supertitle */}
          <p className="m-0 text-sm font-mono tracking-wider uppercase text-pine font-bold">
            {personal.role}
          </p>

          {/* Main Title / Name */}
          <h1 className="mt-2 mb-4 font-display text-[clamp(2.5rem,5.5vw,4.35rem)] font-bold leading-[1.06] tracking-[-0.035em] text-ink">
            {personal.name}
          </h1>

          {/* Headline (Reference 2 impact) */}
          <p className="m-0 max-w-[42rem] text-[clamp(1.15rem,2.2vw,1.35rem)] font-medium leading-snug text-ink">
            {personal.headline}
          </p>

          {/* Subheadline & Bio */}
          <p className="mt-4 mb-0 max-w-[42rem] text-[1.025rem] leading-relaxed text-slate">
            {personal.subheadline}
          </p>

          {personal.about && (
            <p className="mt-3 mb-0 max-w-[42rem] text-[0.975rem] leading-relaxed text-muted">
              {personal.about}
            </p>
          )}

          {/* Quick Technical Badges */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono font-semibold text-slate uppercase mr-1">Focus:</span>
            {['FastAPI & Python', 'RAG & FAISS', 'Django', 'Playwright & Pytest', 'PostgreSQL & DynamoDB'].map((tech) => (
              <span key={tech} className="tech-badge">
                {tech}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a href="#projects" className="btn btn-primary shadow-sm">
              <span>Explore Featured Systems</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>

            <div className="flex items-center gap-2 ml-1">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-rule bg-wash text-slate hover:text-ink hover:border-slate/50 transition-colors"
                title="GitHub Profile"
                aria-label="GitHub Profile"
              >
                <GithubIcon className="h-4 w-4" />
              </a>

              <a
                href={personal.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 px-3 items-center justify-center rounded-lg border border-rule bg-wash text-xs font-mono font-semibold text-slate hover:text-ink hover:border-slate/50 transition-colors"
                title="LeetCode Profile"
                aria-label="LeetCode Profile"
              >
                LeetCode
              </a>

              {personal.linkedin && (
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-rule bg-wash text-slate hover:text-ink hover:border-slate/50 transition-colors"
                  title="LinkedIn Profile"
                  aria-label="LinkedIn Profile"
                >
                  <LinkedinIcon className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>

          {/* Role-Specific Resumes */}
          <ResumeSelector className="mt-7" />
        </div>

        {/* Right Column: Portrait or Engineering Profile Card */}
        <div className="relative w-full max-w-[300px] sm:max-w-[320px] justify-self-center lg:justify-self-end">
          <div className="glass-card overflow-hidden p-3">
            {!imgError && personal.avatarUrl ? (
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md bg-wash border border-rule">
                <img
                  src={personal.avatarUrl}
                  alt={`Portrait of ${personal.name}`}
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                />
                <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between rounded-md bg-panel/95 backdrop-blur-sm px-3 py-2 border border-rule text-xs shadow-sm">
                  <div className="flex items-center gap-2">
                    <span className="pulse-dot" aria-hidden="true" />
                    <span className="font-semibold text-ink">Open to Roles</span>
                  </div>
                  <span className="text-[0.7rem] font-mono text-slate uppercase">Full-Time / Remote</span>
                </div>
              </div>
            ) : (
              <div className="flex flex-col justify-between rounded-md bg-wash/80 border border-rule p-5">
                <div className="flex items-center justify-between border-b border-rule pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pine/15 text-pine font-mono text-lg font-bold border border-pine/25">
                      {personal.monogram}
                    </div>
                    <div>
                      <div className="font-display text-base font-bold text-ink leading-tight">
                        {personal.name}
                      </div>
                      <div className="text-[0.75rem] font-mono text-slate mt-0.5">
                        B.E. CSE · 8.1 CGPA
                      </div>
                    </div>
                  </div>
                  <span className="pulse-dot" aria-hidden="true" />
                </div>

                <div className="my-4 space-y-2.5 font-mono text-xs">
                  <div className="flex items-center justify-between text-slate">
                    <span>Tracks</span>
                    <span className="text-ink font-semibold">Backend · AI-Fullstack · QA</span>
                  </div>
                  <div className="flex items-center justify-between text-slate">
                    <span>Primary</span>
                    <span className="text-ink font-semibold">Python · FastAPI</span>
                  </div>
                  <div className="flex items-center justify-between text-slate">
                    <span>Backend</span>
                    <span className="text-ink font-semibold">Django  </span>
                  </div>
                  <div className="flex items-center justify-between text-slate">
                    <span>Testing</span>
                    <span className="text-ink font-semibold">Playwright · Pytest</span>
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-md bg-panel px-3 py-2 border border-rule text-xs">
                  <div className="flex items-center gap-2">
                    <span className="pulse-dot" aria-hidden="true" />
                    <span className="font-semibold text-ink">Open to Roles</span>
                  </div>
                  <span className="text-[0.68rem] font-mono text-slate uppercase">Full-Time / Remote</span>
                </div>
              </div>
            )}

            {/* Sub-card metadata */}
            <div className="mt-3 px-1 py-0.5 flex items-center justify-between text-xs text-slate font-mono">
              <span className="flex items-center gap-1">
                <MapPin className="h-3 w-3 text-pine" />
                {personal.location}
              </span>
              <span className="text-pine font-medium">Relocate: Yes</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
