import React, { useState } from 'react';
import {
  FileText,
  Copy,
  Check,
  Printer,
  Download,
  Briefcase,
  GraduationCap,
  Code2,
  Award,
  Mail,
  Phone,
  MapPin
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

function formatResumeAsText(resume, personal, education) {
  const lines = [
    personal.name.toUpperCase(),
    resume.roleTitle,
    `${personal.location} | ${personal.phone} | ${personal.email} | ${personal.linkedin} | ${personal.github}`,
    '',
    'PROFESSIONAL SUMMARY',
    resume.summary,
    '',
    'EXPERIENCE',
    ...resume.experience.flatMap((exp) => [
      `${exp.role} — ${exp.company} (${exp.period})`,
      ...exp.bullets.map((b) => `• ${b}`),
      ''
    ]),
    'TECHNICAL PROJECTS',
    ...resume.projects.flatMap((proj) => [
      `${proj.title} | ${proj.stack}`,
      ...proj.bullets.map((b) => `• ${b}`),
      ''
    ]),
    'TECHNICAL SKILLS',
    ...resume.skills.map((s) => `${s.group}: ${s.items.join(', ')}`),
    '',
    'EDUCATION',
    `${education.college} — ${education.degree} (CGPA: ${education.cgpa})`,
    '',
    'CERTIFICATIONS',
    ...resume.certifications.map((c) => `• ${c}`)
  ];

  return lines.join('\n');
}

export default function Resumes() {
  const { resumes, personal, education } = portfolioData;
  const [activeId, setActiveId] = useState(resumes[0]?.id || 'backend-ai');
  const [copied, setCopied] = useState(false);

  if (!resumes || resumes.length === 0) return null;

  const activeResume = resumes.find((r) => r.id === activeId) || resumes[0];

  const handleCopyResume = () => {
    if (!navigator.clipboard) return;
    const text = formatResumeAsText(activeResume, personal, education);
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="resumes" className="border-t border-rule bg-wash/30 py-16 md:py-24" aria-label="Role-Specific Resumes">
      <div className="wrap">
        {/* Header & Action Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <FileText className="h-4 w-4 text-pine" />
              <span className="section-tag mb-0">Tailored Profiles</span>
            </div>
            <h2 className="section-title">Role-Specific Resumes</h2>
            <p className="section-lede">
              Pick the role profile that matches what you're hiring for — view, copy plain text, or save as PDF.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyResume}
              className="btn btn-secondary"
              aria-label="Copy selected resume text to clipboard"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-pine" aria-hidden="true" />
                  <span className="text-pine">Copied Resume Text!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy Resume Text</span>
                </>
              )}
            </button>

            {activeResume.pdfUrl ? (
              <a
                href={activeResume.pdfUrl}
                download
                className="btn btn-primary"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={handlePrint}
                className="btn btn-primary"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                <span>Print / Save PDF</span>
              </button>
            )}
          </div>
        </div>

        {/* Role Selector Buttons */}
        <nav className="flex flex-wrap gap-2.5 mb-8" aria-label="Choose a role resume">
          {resumes.map((resume) => {
            const isActive = resume.id === activeResume.id;
            return (
              <button
                key={resume.id}
                type="button"
                onClick={() => setActiveId(resume.id)}
                aria-pressed={isActive}
                className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-mono font-semibold transition-all cursor-pointer border ${
                  isActive
                    ? 'bg-pine text-white border-pine shadow-sm'
                    : 'bg-panel text-slate hover:text-ink border-rule hover:border-slate/50'
                }`}
              >
                {resume.label}
              </button>
            );
          })}
        </nav>

        {/* Resume Document Sheet */}
        <article className="glass-card p-6 sm:p-8 lg:p-10">
          {/* Resume Top Header */}
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 pb-6 border-b border-rule">
            <div>
              <h3 className="m-0 font-serif text-2xl sm:text-3xl font-medium text-ink tracking-tight">
                {personal.name}
              </h3>
              <p className="mt-1 mb-0 text-sm font-mono font-semibold text-pine">
                {activeResume.roleTitle}
              </p>
            </div>

            <div className="flex flex-wrap md:justify-end gap-x-5 gap-y-2 text-xs font-mono text-slate">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-pine" />
                {personal.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-pine" />
                {personal.phone}
              </span>
              <a
                href={`mailto:${personal.email}`}
                className="inline-flex items-center gap-1.5 hover:text-ink transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-pine" />
                {personal.email}
              </a>
            </div>
          </div>

          {/* Two-Column Resume Body */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-[1fr_1.75fr] gap-8 lg:gap-10">
            {/* Left Sidebar: Education, Skills, Certifications */}
            <div className="space-y-8">
              {/* Education */}
              <div>
                <h4 className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-pine mb-3">
                  <GraduationCap className="h-4 w-4" />
                  <span>Education</span>
                </h4>
                <div className="rounded-lg border border-rule bg-wash/60 p-4">
                  <div className="text-sm font-bold text-ink">{education.degree}</div>
                  <div className="text-xs text-slate mt-1">{education.college}</div>
                  <div className="text-xs font-mono text-ink mt-2">
                    {education.year} • <span className="text-pine font-semibold">CGPA: {education.cgpa}</span>
                  </div>
                </div>
              </div>

              {/* Technical Skills */}
              <div>
                <h4 className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-pine mb-3">
                  <Code2 className="h-4 w-4" />
                  <span>Technical Skills</span>
                </h4>
                <div className="space-y-4">
                  {activeResume.skills.map((group) => (
                    <div key={group.group}>
                      <div className="text-xs font-semibold text-ink mb-1.5">
                        {group.group}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className="px-2 py-0.5 text-[0.72rem] font-mono rounded bg-wash text-slate border border-rule"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div>
                <h4 className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-pine mb-3">
                  <Award className="h-4 w-4" />
                  <span>Certifications</span>
                </h4>
                <ul className="m-0 pl-0 list-none space-y-2 text-xs text-slate">
                  {activeResume.certifications.map((cert) => (
                    <li key={cert} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-pine shrink-0" />
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Main Column: Summary, Experience, Projects */}
            <div className="space-y-8">
              {/* Summary */}
              <div>
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-pine mb-2.5">
                  Profile Summary
                </h4>
                <p className="m-0 text-sm leading-relaxed text-slate">
                  {activeResume.summary}
                </p>
              </div>

              {/* Experience */}
              <div>
                <h4 className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-pine mb-3">
                  <Briefcase className="h-4 w-4" />
                  <span>Experience</span>
                </h4>
                <div className="space-y-4">
                  {activeResume.experience.map((exp, idx) => (
                    <div key={idx} className="rounded-lg border border-rule bg-wash/60 p-4">
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                        <div className="text-sm font-bold text-ink">{exp.role}</div>
                        <div className="text-xs font-mono text-pine font-semibold">{exp.period}</div>
                      </div>
                      <div className="text-xs font-mono text-slate mt-0.5 mb-3">
                        {exp.company}
                      </div>
                      <ul className="m-0 pl-0 list-none space-y-1.5 text-xs sm:text-sm text-slate leading-relaxed">
                        {exp.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-pine shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Projects */}
              <div>
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-pine mb-3">
                  Key Technical Projects
                </h4>
                <div className="space-y-4">
                  {activeResume.projects.map((proj, idx) => (
                    <div key={idx} className="rounded-lg border border-rule bg-wash/60 p-4">
                      <div className="text-sm font-bold text-ink">{proj.title}</div>
                      <div className="text-[0.75rem] font-mono text-pine mt-0.5 mb-2.5">
                        {proj.stack}
                      </div>
                      <ul className="m-0 pl-0 list-none space-y-1.5 text-xs sm:text-sm text-slate leading-relaxed">
                        {proj.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-pine shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
