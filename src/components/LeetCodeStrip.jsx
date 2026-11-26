import React from 'react';
import { Code2, ExternalLink, GitFork, CheckCircle, Terminal } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function LeetCodeStrip() {
  const { problemSolving, personal } = portfolioData;

  const leetcodeSolved = problemSolving?.leetcodeSolved || '200+';
  const primaryLanguages = problemSolving?.primaryLanguages || ['Java', 'Python'];
  const focusAreas = problemSolving?.focusAreas || [
    'Arrays & Hashing',
    'Two Pointers & Sliding Window',
    'Binary Trees & BSTs',
    'Graphs & BFS/DFS',
    'Dynamic Programming'
  ];
  const leetcodeUrl = problemSolving?.leetcodeUrl || personal.leetcode;
  const solutionsRepoUrl = problemSolving?.solutionsRepoUrl || personal.neetcodeSubmissions;

  return (
    <section id="problem-solving" className="wrap py-16 md:py-24" aria-label="Algorithmic Problem Solving">
      <div className="glass-card p-8 md:p-10 relative overflow-hidden">
        {/* Subtle decorative background gradient */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-pine/5 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-8 items-center">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Terminal className="h-4 w-4 text-pine" />
              <span className="section-tag mb-0">Algorithmic Problem Solving</span>
            </div>
            <h2 className="section-title">
              Data Structures & Algorithmic Rigor
            </h2>
            <p className="section-lede mt-2 mb-6">
              Consistent practice in Java and Python with clean implementations, time/space complexity analysis, and public solution cataloging.
            </p>

            <div className="flex flex-wrap items-center gap-2 mb-6">
              <span className="text-xs font-mono font-bold text-slate uppercase mr-1">Patterns:</span>
              {focusAreas.map((area) => (
                <span key={area} className="tech-badge">
                  {area}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <span>LeetCode Profile</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              {solutionsRepoUrl && (
                <a
                  href={solutionsRepoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <Code2 className="h-4 w-4 text-pine" />
                  <span>NeetCode Solutions Repo</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>

          {/* Right: Stat Card Highlight */}
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-lg border border-rule bg-wash/80 p-5 flex flex-col justify-center">
              <span className="font-mono text-3xl sm:text-4xl font-bold text-pine">
                {leetcodeSolved}
              </span>
              <span className="mt-1 text-xs font-semibold text-ink">
                Problems Solved
              </span>
              <span className="mt-0.5 text-[0.72rem] text-slate font-mono">
                Easy, Medium & Hard
              </span>
            </div>

            <div className="rounded-lg border border-rule bg-wash/80 p-5 flex flex-col justify-center">
              <span className="font-mono text-3xl sm:text-4xl font-bold text-ink">
                {primaryLanguages.length}
              </span>
              <span className="mt-1 text-xs font-semibold text-ink">
                Core Languages
              </span>
              <span className="mt-0.5 text-[0.72rem] text-pine font-mono font-semibold">
                {primaryLanguages.join(' & ')}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
