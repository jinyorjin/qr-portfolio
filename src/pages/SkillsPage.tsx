import React, { useState } from 'react';
import { skillCategories } from '../data/skills';
import { TechLogo } from '../components/TechLogo';

export const SkillsPage: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(skillCategories[0].id);
  const [showAll, setShowAll] = useState<boolean>(false);

  const activeCategory =
    skillCategories.find((cat) => cat.id === selectedId) ?? skillCategories[0];

  return (
    <>
      <div className="page-header">
        <div className="container">
          <span className="eyebrow">Capabilities</span>
          <h1 className="page-title">Technical Skills</h1>
          <p className="page-lead">
            Technologies and tools verified against my resume and hands-on project implementations, grouped by domain without arbitrary proficiency scores.
          </p>
        </div>
      </div>

      <section className="page-section">
        <div className="container">
          <div className="section-heading-row">
            <div>
              <h2 className="section-title">Skill Domains ({skillCategories.length})</h2>
            </div>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setShowAll((prev) => !prev)}
            >
              {showAll ? 'Switch to Category View' : 'Show All Categories'}
            </button>
          </div>

          {showAll ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}>
              {skillCategories.map((category) => (
                <section key={category.id} className="card">
                  <h3 style={{ margin: '0 0 0.3rem', fontSize: '1.12rem' }}>{category.title}</h3>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                    {category.description}
                  </p>
                  <div className="skill-item-grid">
                    {category.skills.map((skill) => (
                      <div key={skill.name} className="skill-tile">
                        <div style={{ flexShrink: 0, marginTop: '2px' }}>
                          <TechLogo logoKey={skill.logoKey} size={20} />
                        </div>
                        <div>
                          <div className="skill-tile-name">{skill.name}</div>
                          {skill.context && (
                            <div className="skill-tile-context">{skill.context}</div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          ) : (
            <div className="skills-layout">
              <div className="skills-nav" role="tablist" aria-label="Skill categories">
                {skillCategories.map((category) => (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={category.id === activeCategory.id}
                    className={`skills-tab${category.id === activeCategory.id ? ' active' : ''}`}
                    onClick={() => setSelectedId(category.id)}
                  >
                    <span>{category.title}</span>
                    <span className="skills-count">{category.skills.length}</span>
                  </button>
                ))}
              </div>

              <div className="card" role="tabpanel" aria-label={activeCategory.title}>
                <h3 style={{ margin: '0 0 0.35rem', fontSize: '1.2rem' }}>{activeCategory.title}</h3>
                <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-muted)' }}>
                  {activeCategory.description}
                </p>

                <div className="skill-item-grid">
                  {activeCategory.skills.map((skill) => (
                    <div key={skill.name} className="skill-tile">
                      <div style={{ flexShrink: 0, marginTop: '2px' }}>
                        <TechLogo logoKey={skill.logoKey} size={22} />
                      </div>
                      <div>
                        <div className="skill-tile-name">{skill.name}</div>
                        {skill.context && (
                          <div className="skill-tile-context">{skill.context}</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};
