import React from 'react';
import type { ArchitectureFlow } from '../data/projects';

interface ArchitectureDiagramProps {
  architecture: ArchitectureFlow;
}

export const ArchitectureDiagram: React.FC<ArchitectureDiagramProps> = ({ architecture }) => {
  return (
    <div className="arch-box" aria-label={architecture.title}>
      <h4 className="arch-title">{architecture.title}</h4>
      <ol className="arch-grid">
        {architecture.nodes.map((node, index) => (
          <li key={node.label} className="arch-node">
            <span className="arch-step">{String(index + 1).padStart(2, '0')}</span>
            <div className="arch-node-label">{node.label}</div>
            <div className="arch-node-detail">{node.detail}</div>
          </li>
        ))}
      </ol>
      {architecture.note && <p className="arch-note">{architecture.note}</p>}
    </div>
  );
};
