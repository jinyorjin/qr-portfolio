import React, { useMemo, useState } from 'react';
import { projects, type ProjectCategory, type ProjectItem } from '../data/projects';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectModal } from '../components/ProjectModal';

const categories: ('All' | ProjectCategory)[] = [
  'All',
  'Cloud & Security',
  'Backend & Mobile',
  'Full Stack & DevOps',
  'Data & AI',
];

export const ProjectsPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const primaryProjects = useMemo(() => {
    const base = projects.filter((p) => !p.secondary).sort((a, b) => a.priority - b.priority);
    if (activeCategory === 'All') return base;
    return base.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const secondaryProjects = useMemo(() => {
    const base = projects.filter((p) => p.secondary).sort((a, b) => a.priority - b.priority);
    if (activeCategory === 'All') return base;
    return base.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <>
      <div className="page-header">
        <div className="container">
          <span className="eyebrow">Portfolio</span>
          <h1 className="page-title">Projects &amp; Technical Labs</h1>
          <p className="page-lead">
            Prioritised cloud, identity, security, backend, mobile and industry capstone projects. Select any project to inspect full implementation notes, architecture diagrams and screenshots.
          </p>
        </div>
      </div>

      <section className="page-section">
        <div className="container">
          <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                className={`filter-pill${activeCategory === cat ? ' active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid-2">
            {primaryProjects.map((project) => (
              <ProjectCard key={project.id} project={project} onSelect={setSelectedProject} />
            ))}
          </div>
        </div>
      </section>

      {secondaryProjects.length > 0 && (
        <section className="page-section">
          <div className="container">
            <div className="section-heading-row">
              <div>
                <span className="eyebrow">Archive</span>
                <h2 className="section-title">Additional GitHub Projects</h2>
                <p className="section-subtitle">
                  Relevant university and personal software development repositories retained from my GitHub profile.
                </p>
              </div>
            </div>

            <div className="grid-3">
              {secondaryProjects.map((project) => (
                <ProjectCard key={project.id} project={project} onSelect={setSelectedProject} />
              ))}
            </div>
          </div>
        </section>
      )}

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
};
