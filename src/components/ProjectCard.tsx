import React from 'react';
import { ExternalLink, GitBranch, PlayCircle } from 'lucide-react';
import type { ProjectItem } from '../data/projects';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect }) => {
  const leadScreenshot = project.screenshots[0];
  const isInProgress = project.status === 'In Progress';

  return (
    <article className="project-card">
      <div className="project-thumb">
        {project.video ? (
          <video
            className="project-thumb-video"
            src={project.video.src}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-label={project.video.label}
          />
        ) : leadScreenshot ? (
          <img src={leadScreenshot.src} alt={leadScreenshot.alt} loading="lazy" />
        ) : (
          <div className="project-thumb-placeholder">
            <span className="project-thumb-placeholder-label">{project.category}</span>
            <span className="project-thumb-placeholder-title">{project.title}</span>
            <span className="project-thumb-placeholder-note">
              {isInProgress
                ? 'In progress — verified screenshots will be published upon milestone completion.'
                : 'Implementation summary and architecture details available in project view.'}
            </span>
          </div>
        )}
      </div>

      <div className="project-body">
        <div className="project-meta-top">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            <span className="badge badge-neutral">{project.category}</span>
            {project.award && <span className="badge badge-accent">{project.award}</span>}
          </div>
          <span className={`badge ${isInProgress ? 'badge-progress' : 'badge-done'}`}>
            {project.status}
          </span>
        </div>

        <h3 className="project-title">{project.title}</h3>
        <p className="project-subtitle">{project.subtitle}</p>
        <p className="project-desc">{project.shortDescription}</p>

        <div className="tag-list" aria-label="Technologies used">
          {project.technologies.slice(0, 7).map((tech) => (
            <span key={tech} className="tag">
              {tech}
            </span>
          ))}
          {project.technologies.length > 7 && (
            <span className="tag">+{project.technologies.length - 7} more</span>
          )}
        </div>

        <div className="project-card-footer">
          <div className="project-link-row">
            {project.links.slice(0, 2).map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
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

          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => onSelect(project)}
          >
            View details
          </button>
        </div>
      </div>
    </article>
  );
};
