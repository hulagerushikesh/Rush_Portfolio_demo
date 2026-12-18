'use client';

import AnimatedSection from '@/components/ui/AnimatedSection';
import { getResumeData } from '@/utils/data';

export default function ExperienceSection() {
  const resume = getResumeData();

  return (
    <section id="experience">
      <div className="section-container">
        <AnimatedSection>
          <div className="section-head">
            <span className="section-label">Experience</span>
            <h2 className="section-title">
              Customer identity at <em>Telstra</em>
            </h2>
            <p className="section-subtitle">
              3+ years as part of the team behind Telstra&apos;s customer sign-in platform. My
              contributions are grouped by the kind of work.
            </p>
          </div>
        </AnimatedSection>

        <div className="section-body wide">
          <div style={{ display: 'grid', gap: '28px' }}>
            {resume.experience.map((exp, i) => (
              <AnimatedSection key={i} delay={0.1 * i} variant="fadeLeft">
                <div className="xp">
                  <div className="xp-head">
                    <div>
                      <h3 className="xp-title">{exp.title}</h3>
                      <span className="xp-co">
                        {exp.company} · {exp.location}
                      </span>
                    </div>
                    <span className="xp-when">
                      {exp.startDate.toUpperCase()} — {exp.endDate.toUpperCase()}
                    </span>
                  </div>
                  {exp.intro && <p className="xp-intro">{exp.intro}</p>}

                  {exp.groups ? (
                    <div className="xp-groups">
                      {exp.groups.map((group) => (
                        <div key={group.heading} className="xp-group">
                          <h4 className="xp-group-title">{group.heading}</h4>
                          <ul>
                            {group.bullets.map((bullet) => (
                              <li key={bullet}>{bullet}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <ul>
                      {exp.description.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* Education */}
          <AnimatedSection delay={0.2}>
            <div style={{ marginTop: '64px' }}>
              <span className="section-label">Education</span>
              <div style={{ marginTop: '20px' }}>
                {resume.education.map((edu, i) => (
                  <div key={i} className="spec-row">
                    <div className="spec-k">
                      {edu.startDate} — {edu.endDate}
                    </div>
                    <div>
                      <div
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontWeight: 600,
                          fontSize: '1.05rem',
                          color: 'var(--text-primary)',
                          marginBottom: '4px',
                        }}
                      >
                        {edu.degree}
                      </div>
                      <div style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                        {edu.institution}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
