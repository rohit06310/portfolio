import React, { useState } from 'react';
import { ArrowDown, Download, ExternalLink, MapPin, CheckCircle, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { portfolioData } from '../data/portfolioData';

export default function Hero() {
  const { personal } = portfolioData;
  const [imgError, setImgError] = useState(false);

  return (
    <section className="relative overflow-hidden pt-10 pb-16 md:pt-16 md:pb-20">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[1.25fr_auto] lg:gap-14">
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
          <h1 className="mt-2 mb-4 font-serif text-[clamp(2.4rem,5.5vw,4.2rem)] font-medium leading-[1.08] tracking-[-0.03em] text-ink">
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
            {['FastAPI & Python', 'RAG & FAISS', 'AWS Serverless', 'Playwright & Pytest', 'PostgreSQL & DynamoDB'].map((tech) => (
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

            <a
              href={personal.resumeUrl}
              download="Rohit_K_Resume.pdf"
              className="btn btn-secondary"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download CV</span>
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
        </div>

        {/* Right Column: High-Craft Portrait & System Status Card */}
        <div className="relative w-full max-w-[280px] sm:max-w-[310px] justify-self-center lg:justify-self-end">
          <div className="glass-card overflow-hidden p-2.5">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md bg-wash border border-rule">
              {!imgError && personal.avatarUrl ? (
                <img
                  src={personal.avatarUrl}
                  alt={`Portrait of ${personal.name}`}
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-wash p-6 text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-pine/15 text-pine font-mono text-3xl font-bold">
                    {personal.monogram}
                  </div>
                  <span className="mt-3 font-serif text-lg font-medium text-ink">{personal.name}</span>
                  <span className="mt-1 text-xs text-slate">{personal.location}</span>
                </div>
              )}

              {/* Status Overlay Badge */}
              <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between rounded-md bg-panel/95 backdrop-blur-sm px-3 py-2 border border-rule text-xs shadow-sm">
                <div className="flex items-center gap-2">
                  <span className="pulse-dot" aria-hidden="true" />
                  <span className="font-semibold text-ink">Open to Roles</span>
                </div>
                <span className="text-[0.7rem] font-mono text-slate uppercase">Full-Time / Remote</span>
              </div>
            </div>

            {/* Sub-card metadata */}
            <div className="mt-3 px-1 py-1 flex items-center justify-between text-xs text-slate font-mono">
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
