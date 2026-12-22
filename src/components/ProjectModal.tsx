import React, { useEffect } from 'react';
import { ExternalLink, GitBranch, PlayCircle, X } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { ArchitectureDiagram } from './ArchitectureDiagram';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;
  const isInProgress = project.status === 'In Progress';

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="modal-header">
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '0.45rem' }}>
              <span className="badge badge-neutral">{project.category}</span>
              <span className={`badge ${isInProgress ? 'badge-progress' : 'badge-done'}`}>
                {project.status}
              </span>
              {project.award && <span className="badge badge-accent">{project.award}</span>}
              {project.period && <span className="badge badge-neutral">{project.period}</span>}
            </div>
            <h2 id="project-modal-title" style={{ margin: 0, fontSize: '1.35rem', lineHeight: 1.25 }}>
              {project.title}
            </h2>
            <p style={{ margin: '0.25rem 0 0', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              {project.subtitle}
            </p>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close project details"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>{project.shortDescription}</p>

          {project.links.length > 0 && (
            <div className="project-link-row">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn btn-sm ${link.kind === 'github' ? 'btn-primary' : 'btn-secondary'}`}
                >
                  {link.kind === 'video' ? (
                    <PlayCircle size={14} aria-hidden="true" />
                  ) : link.kind === 'branch' ? (
                    <GitBranch size={14} aria-hidden="true" />
                  ) : (
                    <ExternalLink size={14} aria-hidden="true" />
                  )}
                  <span>{link.label}</span>
                </a>
              ))}
            </div>
          )}

          <div>
            <h3 className="modal-section-title">Technologies Used</h3>
            <div className="tag-list">
              {project.technologies.map((tech) => (
                <span key={tech} className="tag">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="modal-section-title">What I Implemented</h3>
            <ul className="modal-list">
              {project.whatIImplemented.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="modal-section-title">What I Learned</h3>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
              {project.whatILearned}
            </p>
          </div>

          {project.architecture && <ArchitectureDiagram architecture={project.architecture} />}

          {project.video && (
            <div>
              <h3 className="modal-section-title">Project Demo</h3>
              <figure className="modal-video-figure">
                <video
                  className="modal-video"
                  src={project.video.src}
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                  preload="metadata"
                  aria-label={project.video.label}
                />
                <figcaption>{project.video.caption}</figcaption>
              </figure>
            </div>
          )}

          {project.screenshots.length > 0 && (
            <div>
              <h3 className="modal-section-title">Project Screenshots</h3>
              <div className="gallery-grid">
                {project.screenshots.map((shot) => (
                  <figure key={shot.src} className="gallery-item">
                    <a href={shot.src} target="_blank" rel="noopener noreferrer">
                      <img src={shot.src} alt={shot.alt} loading="lazy" />
                    </a>
                    <figcaption>{shot.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
