import React from 'react';
import { ExternalLink, FileText } from 'lucide-react';
import type { CertificationItem } from '../data/certifications';

interface CertificationCardProps {
  cert: CertificationItem;
  onPreview: (cert: CertificationItem) => void;
}

export const CertificationCard: React.FC<CertificationCardProps> = ({ cert, onPreview }) => {
  const hasDates = Boolean(cert.issueDate || cert.expiryDate);
  const hasActions = Boolean(cert.certificatePreviewUrl || cert.verificationUrl);

  return (
    <article className="card cert-card">
      <div className="cert-top">
        <div className="cert-badge-box">
          <img src={cert.badgeImage} alt={`${cert.name} badge`} loading="lazy" />
        </div>
        <div className="cert-heading">
          <h3 className="cert-name">{cert.name}</h3>
          <p className="cert-issuer">
            {cert.issuer}
            {cert.code ? ` \u00b7 ${cert.code}` : ''}
          </p>
        </div>
      </div>

      <p className="cert-summary">{cert.summary}</p>

      {hasDates && (
        <dl className="cert-meta">
          {cert.issueDate && (
            <div>
              <dt className="cert-meta-label">Issued</dt>
              <dd className="cert-meta-value">{cert.issueDate}</dd>
            </div>
          )}
          {cert.expiryDate && (
            <div>
              <dt className="cert-meta-label">Expires</dt>
              <dd className="cert-meta-value">{cert.expiryDate}</dd>
            </div>
          )}
        </dl>
      )}

      {hasActions && (
        <div className="cert-actions">
          {cert.certificatePreviewUrl && (
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => onPreview(cert)}>
              <FileText size={14} aria-hidden="true" />
              <span>View certificate</span>
            </button>
          )}
          {cert.verificationUrl && (
            <a
              href={cert.verificationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <ExternalLink size={14} aria-hidden="true" />
              <span>Verify credential</span>
            </a>
          )}
        </div>
      )}
    </article>
  );
};
