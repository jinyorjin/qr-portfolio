import React, { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';
import type { CertificationItem } from '../data/certifications';

interface CertificationModalProps {
  cert: CertificationItem | null;
  onClose: () => void;
}

export const CertificationModal: React.FC<CertificationModalProps> = ({ cert, onClose }) => {
  useEffect(() => {
    if (!cert) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [cert, onClose]);

  if (!cert) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel" style={{ maxWidth: '820px' }}>
        <div className="modal-header">
          <div className="cert-top" style={{ alignItems: 'center' }}>
            <div className="cert-badge-box">
              <img src={cert.badgeImage} alt="" />
            </div>
            <div>
              <h2 id="cert-modal-title" style={{ margin: 0, fontSize: '1.15rem', lineHeight: 1.3 }}>
                {cert.name}
              </h2>
              <p className="cert-issuer" style={{ margin: '0.2rem 0 0' }}>
                {cert.issuer}
              </p>
            </div>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close certificate preview"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          {cert.certificatePreviewUrl && (
            <img
              src={cert.certificatePreviewUrl}
              alt={`${cert.name} certificate`}
              style={{ width: '100%', borderRadius: '6px', border: '1px solid var(--border-subtle)' }}
            />
          )}

          {(cert.issueDate || cert.expiryDate) && (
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

          {cert.verificationUrl && (
            <a
              href={cert.verificationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
              style={{ alignSelf: 'flex-start' }}
            >
              <ExternalLink size={14} aria-hidden="true" />
              <span>Verify credential</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
