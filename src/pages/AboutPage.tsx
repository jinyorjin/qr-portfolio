import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Briefcase, Compass, GraduationCap, Users } from 'lucide-react';
import { profile } from '../data/profile';
import { experience } from '../data/experience';
import { education } from '../data/education';
import { certifications } from '../data/certifications';

export const AboutPage: React.FC = () => {
  const professionalCerts = certifications.filter((c) => c.group === 'professional');

  return (
    <>
      <div className="page-header">
        <div className="container">
          <span className="eyebrow">About</span>
          <h1 className="page-title">Background, Experience &amp; Direction</h1>
          <p className="page-lead">
            {profile.headline}. Transitioning from seven years in public healthcare into cloud, IT infrastructure and cyber security.
          </p>
        </div>
      </div>

      <section className="page-section">
        <div className="container">
          <div className="card">
            <h2 className="section-title" style={{ marginBottom: '1rem' }}>
              Personal Introduction
            </h2>
            {profile.aboutParagraphs.map((para) => (
              <p key={para} style={{ margin: '0 0 0.9rem', color: 'var(--text-secondary)' }}>
                {para}
              </p>
            ))}
            <div style={{ marginTop: '1.25rem', display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center' }}>
              <span className="badge badge-done">{profile.availability}</span>
              <span className="badge badge-neutral">Languages: {profile.languages.join(', ')}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-heading-row">
            <div>
              <span className="eyebrow">Career Timeline</span>
              <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Briefcase size={20} aria-hidden="true" />
                <span>Professional Experience</span>
              </h2>
            </div>
          </div>

          <div className="timeline">
            {experience.map((item) => (
              <article key={item.id} className="timeline-item">
                <span className="timeline-dot" aria-hidden="true" />
                <div className="card">
                  <div className="timeline-header">
                    <div>
                      <h3 className="timeline-role">{item.role}</h3>
                      <div className="timeline-org">
                        {item.organisation} &middot; {item.location}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div className="timeline-period">{item.period}</div>
                      <span className="badge badge-neutral" style={{ marginTop: '0.35rem' }}>
                        {item.type}
                      </span>
                    </div>
                  </div>
                  <p style={{ margin: '0 0 0.5rem', color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                    {item.summary}
                  </p>
                  <ul className="bullet-list">
                    {item.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                  <div className="tag-list">
                    {item.technologies.map((tech) => (
                      <span key={tech} className="tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-heading-row">
            <div>
              <span className="eyebrow">Qualifications</span>
              <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <GraduationCap size={21} aria-hidden="true" />
                <span>Education</span>
              </h2>
            </div>
          </div>

          <div className="grid-2">
            {education.map((edu) => (
              <article key={edu.id} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '0.45rem' }}>
                  <span className="timeline-period">{edu.period}</span>
                  {edu.honour && <span className="badge badge-accent">{edu.honour}</span>}
                </div>
                <h3 style={{ margin: '0 0 0.25rem', fontSize: '1.1rem' }}>{edu.qualification}</h3>
                <p style={{ margin: '0 0 0.9rem', fontSize: '0.92rem', color: 'var(--text-muted)' }}>
                  {edu.institution} &middot; {edu.location}
                </p>
                <div className="tag-list">
                  {edu.focusAreas.map((area) => (
                    <span key={area} className="tag">
                      {area}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-heading-row">
            <div>
              <span className="eyebrow">Recognition</span>
              <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Award size={20} aria-hidden="true" />
                <span>Academic Achievements</span>
              </h2>
            </div>
          </div>

          <div className="grid-3">
            {profile.achievements.map((ach) => (
              <article key={ach.title} className="card">
                <div className="timeline-period" style={{ marginBottom: '0.4rem' }}>
                  {ach.year}
                </div>
                <h3 style={{ margin: '0 0 0.3rem', fontSize: '1rem' }}>{ach.title}</h3>
                <p style={{ margin: '0 0 0.55rem', fontSize: '0.86rem', color: 'var(--accent)', fontWeight: 500 }}>
                  {ach.organisation}
                </p>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{ach.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-heading-row">
            <div>
              <span className="eyebrow">Community</span>
              <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Users size={20} aria-hidden="true" />
                <span>Professional Communities</span>
              </h2>
            </div>
          </div>

          <div className="grid-2">
            {profile.communities.map((comm) => (
              <article key={comm.name} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.4rem' }}>
                  <span className="badge badge-neutral">{comm.role}</span>
                  <span className="timeline-period">{comm.period}</span>
                </div>
                <h3 style={{ margin: '0 0 0.4rem', fontSize: '1.05rem' }}>{comm.name}</h3>
                <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)' }}>{comm.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-heading-row">
            <div>
              <span className="eyebrow">Credentials</span>
              <h2 className="section-title">Certification Highlights</h2>
            </div>
            <Link to="/certifications" className="btn btn-secondary btn-sm">
              <span>View all certifications</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid-3">
            {professionalCerts.map((cert) => (
              <article key={cert.id} className="card" style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
                <div className="cert-badge-box">
                  <img src={cert.badgeImage} alt={`${cert.name} badge`} loading="lazy" />
                </div>
                <div>
                  <h3 style={{ margin: '0 0 0.2rem', fontSize: '0.98rem' }}>{cert.name}</h3>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    {cert.issuer}
                    {cert.code ? ` (${cert.code})` : ''}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-heading-row">
            <div>
              <span className="eyebrow">Next Step</span>
              <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Compass size={20} aria-hidden="true" />
                <span>Career Interests</span>
              </h2>
            </div>
          </div>

          <div className="grid-2">
            {profile.careerInterests.map((interest) => (
              <article key={interest.title} className="card">
                <h3 style={{ margin: '0 0 0.4rem', fontSize: '1.02rem' }}>{interest.title}</h3>
                <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                  {interest.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
