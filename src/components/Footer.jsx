import React, { useState } from 'react';
import { Check, Copy, Mail, Phone, MapPin, ArrowUp, ExternalLink } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import ResumeSelector from './ResumeSelector';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const { personal } = portfolioData;
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="border-t border-rule bg-panel text-ink" aria-label="Contact and Footer">
      {/* High-Impact Recruiter CTA Section */}
      <div className="wrap py-16 md:py-24">
        <div className="max-w-[48rem]">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-pine/30 bg-pine/10 text-pine text-xs font-semibold mb-4">
            <span className="pulse-dot" aria-hidden="true" />
            <span>Available for Full-Time Roles & Opportunities</span>
          </div>

          <h2 className="m-0 font-display text-[clamp(2.1rem,4.5vw,3.35rem)] font-bold leading-[1.1] tracking-[-0.03em] text-ink">
            Looking for a Backend, AI-Fullstack, or QA Automation engineer?
          </h2>

          <p className="mt-5 mb-0 text-base sm:text-lg leading-relaxed text-slate max-w-[40rem]">
            Currently based in {personal.location}{' '}
            {personal.openToRelocate ? 'and open to relocation.' : '.'} Let's discuss backend architecture, AI/RAG systems, and QA automation engineering roles.
          </p>

          {/* Action CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={copyEmail}
              className="btn btn-primary"
              aria-label={copied ? 'Email copied' : `Copy email ${personal.email}`}
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Email Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy Email Address</span>
                </>
              )}
            </button>

            <a
              href={`mailto:${personal.email}`}
              className="btn btn-secondary"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Send Direct Email</span>
            </a>
          </div>

          {/* Role-Specific Resumes */}
          <ResumeSelector className="mt-7" />

          {/* Quick Contact Details */}
          <div className="mt-8 pt-6 border-t border-rule/70 flex flex-wrap gap-x-8 gap-y-3 text-xs sm:text-sm font-mono text-slate">
            {personal.phone && (
              <span className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-pine" />
                <span>{personal.phone}</span>
              </span>
            )}
            <span className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-pine" />
              <span>{personal.location} {personal.openToRelocate && '(Open to Relocate)'}</span>
            </span>
            <span className="flex items-center gap-2 text-pine font-semibold">
              <span className="h-1.5 w-1.5 rounded-full bg-pine" />
              <span>Response time: &lt; 24 hours</span>
            </span>
          </div>
        </div>
      </div>

      {/* Sub-Footer Bar */}
      <div className="border-t border-rule bg-wash/50 py-6 text-xs text-slate">
        <div className="wrap flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="m-0 font-mono">
            © {new Date().getFullYear()} {personal.name} • All Rights Reserved.
          </p>

          <div className="flex items-center gap-6">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink transition-colors flex items-center gap-1 font-mono"
            >
              GitHub <ExternalLink className="h-3 w-3 opacity-60" />
            </a>
            <a
              href={personal.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink transition-colors flex items-center gap-1 font-mono"
            >
              LeetCode <ExternalLink className="h-3 w-3 opacity-60" />
            </a>
            {personal.linkedin && (
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ink transition-colors flex items-center gap-1 font-mono"
              >
                LinkedIn <ExternalLink className="h-3 w-3 opacity-60" />
              </a>
            )}

            <button
              type="button"
              onClick={scrollToTop}
              className="ml-auto flex items-center gap-1 text-slate hover:text-ink transition-colors focus:outline-none"
              aria-label="Scroll to top of page"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
