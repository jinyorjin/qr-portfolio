import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, FileText, Mail, MapPin } from 'lucide-react';
import { profile } from '../data/profile';
import { projects, type ProjectItem } from '../data/projects';
import { certifications, type CertificationItem } from '../data/certifications';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectModal } from '../components/ProjectModal';
import { CertificationCard } from '../components/CertificationCard';
import { CertificationModal } from '../components/CertificationModal';
import { VisitorMap } from '../components/VisitorMap';

export const HomePage: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  const featuredProjects = projects.filter((p) => p.featured);
  const professionalCerts = certifications.filter((c) => c.group === 'professional');

  return (
    <>
      <section className="hero-section">
        <div className="container hero-grid">
          <div>
            <div className="hero-status">
              <span className="status-indicator" aria-hidden="true" />
              <span>Available for full-time graduate roles in Australia</span>
            </div>

            <h1 className="hero-name">
              {profile.fullName}
              <span className="hero-preferred">({profile.preferredName})</span>
            </h1>

            <p className="hero-headline">{profile.headline}</p>
            <p className="hero-intro">{profile.shortIntro}</p>

            <div className="hero-actions">
              <a
                href={profile.resumePath}
                download={profile.resumeFileName}
                className="btn btn-primary"
              >
                <FileText size={16} aria-hidden="true" />
                <span>Download Resume (PDF)</span>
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
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <ExternalLink size={15} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <Link to="/contact" className="btn btn-secondary">
                <Mail size={15} aria-hidden="true" />
                <span>Contact</span>
              </Link>
            </div>

            <div className="hero-meta-row">
              <span className="hero-meta-item">
                <MapPin size={14} aria-hidden="true" />
                <span>{profile.location}</span>
              </span>
              <span className="hero-meta-item">Bachelor of Computer Science (Distinction), Deakin University</span>
            </div>
          </div>

          <div className="hero-photo-wrap">
            <img
              src={profile.profileImage}
              alt={`${profile.fullName} portrait`}
              className="hero-photo"
            />
          </div>

          <figure className="hire-me-card">
            <div className="hire-me-header">
              <span className="hire-me-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
              <span className="hire-me-title">Hire Me.exe</span>
            </div>
            <div className="hire-me-media">
              <video
                className="hire-me-video"
                src="/assets/hire-me.mp4"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                aria-label="Arduino Hire Me demonstration video"
              />
            </div>
            <figcaption className="hire-me-caption">Job search in progress...</figcaption>
          </figure>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-heading-row">
            <div>
              <span className="eyebrow">Featured Work</span>
              <h2 className="section-title">Featured Projects</h2>
              <p className="section-subtitle">
                Hands-on cloud, identity management, security monitoring and serverless projects built and verified across Azure and AWS.
              </p>
            </div>
            <Link to="/projects" className="btn btn-secondary btn-sm">
              <span>View all projects</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid-2">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} onSelect={setSelectedProject} />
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
              <p className="section-subtitle">
                Completed foundational cloud certifications supporting my practical project work.
              </p>
            </div>
            <Link to="/certifications" className="btn btn-secondary btn-sm">
              <span>All certifications &amp; training</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid-3">
            {professionalCerts.map((cert) => (
              <CertificationCard key={cert.id} cert={cert} onPreview={setSelectedCert} />
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-heading-row">
            <div>
              <span className="eyebrow">Portfolio Activity</span>
              <h2 className="section-title">Visitor Overview</h2>
              <p className="section-subtitle">
                Aggregated visit counts and approximate regional locations recorded via Firebase Firestore.
              </p>
            </div>
          </div>

          <VisitorMap />
        </div>
      </section>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <CertificationModal cert={selectedCert} onClose={() => setSelectedCert(null)} />
    </>
  );
};
