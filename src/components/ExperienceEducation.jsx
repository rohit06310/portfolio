import React from 'react';
import { Briefcase, GraduationCap, Award, Calendar, MapPin, CheckCircle, ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function ExperienceEducation() {
  const { experience, education, certifications } = portfolioData;

  return (
    <section id="experience" className="border-t border-rule bg-wash/30 py-16 md:py-24" aria-label="Experience and Education Timeline">
      <div className="wrap grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        {/* Left: Experience */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Briefcase className="h-4 w-4 text-pine" />
            <span className="section-tag mb-0">Track Record</span>
          </div>
          <h2 className="section-title">Experience & Contributions</h2>
          <p className="section-lede mb-8">
            Hands-on software development across open-source agentic frameworks and production backend microservices.
          </p>

          <div className="space-y-6">
            {experience && experience.map((item, idx) => (
              <div key={idx} className="glass-card p-6 relative">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-2">
                  <h3 className="m-0 text-base sm:text-lg font-bold text-ink">
                    {item.role}
                  </h3>
                  <span className="text-xs font-mono text-pine font-semibold">
                    {item.period}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-xs text-slate font-mono mb-4">
                  <span className="font-semibold text-ink">{item.company}</span>
                  {item.location && (
                    <>
                      <span>•</span>
                      <span>{item.location}</span>
                    </>
                  )}
                  {item.type && (
                    <>
                      <span>•</span>
                      <span className="px-2 py-0.5 rounded bg-wash border border-rule text-[0.7rem]">
                        {item.type}
                      </span>
                    </>
                  )}
                </div>

                {item.highlights && item.highlights.length > 0 && (
                  <ul className="m-0 space-y-2 pl-0 list-none text-xs sm:text-sm leading-relaxed text-slate">
                    {item.highlights.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-pine shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right: Education & Certifications */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <GraduationCap className="h-4 w-4 text-pine" />
            <span className="section-tag mb-0">Credentials</span>
          </div>
          <h2 className="section-title">Education & Honors</h2>
          <p className="section-lede mb-8">
            Academic grounding in Computer Science, Artificial Intelligence, and competitive algorithmic verification.
          </p>

          {/* Education Card */}
          {education && (
            <div className="glass-card p-6 mb-6">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-2">
                <h3 className="m-0 text-base sm:text-lg font-bold text-ink">
                  {education.degree}
                </h3>
                <span className="text-xs font-mono text-pine font-semibold">
                  {education.year}
                </span>
              </div>

              <div className="text-sm font-semibold text-ink mt-1">
                {education.college}
              </div>

              <div className="text-xs text-slate font-mono mt-1">
                {education.location} • CGPA: <span className="font-bold text-ink">{education.cgpa}</span>
              </div>

              {education.honors && (
                <div className="mt-4 pt-3 border-t border-rule text-xs text-pine font-medium flex items-center gap-2">
                  <Award className="h-4 w-4 shrink-0" />
                  <span>{education.honors}</span>
                </div>
              )}
            </div>
          )}

          {/* Certifications List */}
          {certifications && certifications.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate mb-3">
                Certifications & Badges
              </h3>
              {certifications.map((cert, idx) => (
                <div key={idx} className="glass-card p-4 flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="m-0 text-sm font-bold text-ink">
                        {cert.title}
                      </h4>
                      {cert.badge && (
                        <span className="text-[0.7rem] font-mono px-2 py-0.5 rounded bg-pine/10 text-pine font-semibold border border-pine/20">
                          {cert.badge}
                        </span>
                      )}
                    </div>
                    <div className="text-xs font-mono text-slate mt-1">
                      {cert.issuer} • {cert.year}
                    </div>
                    {cert.detail && (
                      <p className="mt-1.5 mb-0 text-xs text-muted leading-relaxed">
                        {cert.detail}
                      </p>
                    )}
                  </div>

                  {cert.url && (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate hover:text-ink shrink-0"
                      aria-label={`View credential for ${cert.title}`}
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
