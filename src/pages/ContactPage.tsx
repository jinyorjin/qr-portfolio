import React from 'react';
import { ExternalLink, FileText, Mail, MapPin } from 'lucide-react';
import { profile } from '../data/profile';
import { VisitorMap } from '../components/VisitorMap';

export const ContactPage: React.FC = () => {
  return (
    <>
      <div className="page-header">
        <div className="container">
          <span className="eyebrow">Contact</span>
          <h1 className="page-title">Get in Touch</h1>
          <p className="page-lead">
            Open to graduate and entry-level opportunities in cloud, IT infrastructure, IT support and cyber security across Melbourne and Australia.
          </p>
        </div>
      </div>

      <section className="page-section">
        <div className="container grid-2">
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h2 className="section-title" style={{ fontSize: '1.2rem' }}>
              Direct Contact &amp; Profiles
            </h2>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
              {profile.availability} {profile.referencesNote}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="hero-meta-item" style={{ color: 'var(--text-primary)', fontSize: '0.94rem' }}>
                <MapPin size={16} color="#1d4ed8" aria-hidden="true" />
                <span>{profile.location}</span>
              </div>
              <a
                href={`mailto:${profile.email}`}
                className="hero-meta-item"
                style={{ color: 'var(--accent)', fontSize: '0.94rem', fontWeight: 500 }}
              >
                <Mail size={16} aria-hidden="true" />
                <span>{profile.email}</span>
              </a>
            </div>

            <div className="hero-actions" style={{ marginTop: '0.5rem', marginBottom: 0 }}>
              <a href={`mailto:${profile.email}?subject=Graduate%20Opportunity`} className="btn btn-primary">
                <Mail size={15} aria-hidden="true" />
                <span>Send Email</span>
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <ExternalLink size={15} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <ExternalLink size={15} aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={profile.resumePath}
                download={profile.resumeFileName}
                className="btn btn-secondary"
              >
                <FileText size={15} aria-hidden="true" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>

            <p style={{ margin: '0.5rem 0 0', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              For privacy, residential address and personal phone number are not published online and are available upon request via email.
            </p>
          </div>

          <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1.25rem' }}>
            <div>
              <h2 className="section-title" style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>
                Share or Scan Portfolio
              </h2>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.93rem' }}>
                Use this QR code at career fairs, networking events or printed resumes to open this portfolio directly on a mobile device.
              </p>
            </div>

            <div className="qr-card" style={{ alignSelf: 'flex-start' }}>
              <img
                src={profile.qrCodeImage}
                alt="QR code linking to Eunjin Kim's online portfolio"
                style={{ width: '112px', height: '112px' }}
              />
              <div>
                <div className="qr-card-title">{profile.fullName}</div>
                <div className="qr-card-sub" style={{ maxWidth: '24ch' }}>
                  {profile.headline}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-heading-row">
            <div>
              <span className="eyebrow">Global Reach</span>
              <h2 className="section-title">Portfolio Visitor Map</h2>
              <p className="section-subtitle">
                Preserving historical visitor statistics and approximate country/region markers from Firebase Firestore.
              </p>
            </div>
          </div>
          <VisitorMap />
        </div>
      </section>
    </>
  );
};
