import React from 'react';
import { Link } from 'react-router-dom';
import { profile } from '../data/profile';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand-link" style={{ marginBottom: '0.5rem' }}>
              <span>{profile.fullName}</span>
              <span className="brand-sub">({profile.preferredName})</span>
            </div>
            <p style={{ margin: '0 0 0.75rem', fontSize: '0.9rem', color: 'var(--text-secondary)', maxWidth: '42ch' }}>
              {profile.headline}. Based in {profile.location}.
            </p>
            <div className="footer-links">
              <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a href={`mailto:${profile.email}`}>Email</a>
              <a href={profile.resumePath} download={profile.resumeFileName}>
                Public Resume (PDF)
              </a>
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.78rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-muted)', marginBottom: '0.65rem' }}>
              Navigation
            </div>
            <div className="footer-links">
              <Link to="/">Home</Link>
              <Link to="/about">About</Link>
              <Link to="/projects">Projects</Link>
              <Link to="/certifications">Certifications</Link>
              <Link to="/skills">Skills</Link>
              <Link to="/contact">Contact</Link>
            </div>
          </div>

          <div className="qr-card">
            <img src={profile.qrCodeImage} alt="QR code linking to Eunjin Kim's online portfolio" />
            <div>
              <div className="qr-card-title">Portfolio QR Code</div>
              <div className="qr-card-sub">Scan to open this portfolio on a mobile device.</div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {year} {profile.fullName}. All rights reserved.</span>
          <span>Melbourne, Victoria, Australia</span>
        </div>
      </div>
    </footer>
  );
};
