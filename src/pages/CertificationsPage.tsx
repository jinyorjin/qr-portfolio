import React, { useState } from 'react';
import { certifications, type CertificationItem } from '../data/certifications';
import { CertificationCard } from '../components/CertificationCard';
import { CertificationModal } from '../components/CertificationModal';

export const CertificationsPage: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  const professional = certifications.filter((c) => c.group === 'professional');
  const training = certifications.filter((c) => c.group === 'training');

  return (
    <>
      <div className="page-header">
        <div className="container">
          <span className="eyebrow">Credentials</span>
          <h1 className="page-title">Certifications &amp; Training</h1>
          <p className="page-lead">
            Completed professional cloud certifications separated from foundational training and course certificates. Only completed credentials are displayed.
          </p>
        </div>
      </div>

      <section className="page-section">
        <div className="container">
          <div className="section-heading-row">
            <div>
              <span className="eyebrow">Vendor Credentials</span>
              <h2 className="section-title">Professional Certifications</h2>
              <p className="section-subtitle">
                Industry-recognised foundational certifications in AWS and Oracle Cloud Infrastructure.
              </p>
            </div>
          </div>

          <div className="grid-3">
            {professional.map((cert) => (
              <CertificationCard key={cert.id} cert={cert} onPreview={setSelectedCert} />
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-heading-row">
            <div>
              <span className="eyebrow">Courses &amp; Foundations</span>
              <h2 className="section-title">Training &amp; Course Certificates</h2>
              <p className="section-subtitle">
                Structured practical training in API testing, networking fundamentals and embedded hardware.
              </p>
            </div>
          </div>

          <div className="grid-3">
            {training.map((cert) => (
              <CertificationCard key={cert.id} cert={cert} onPreview={setSelectedCert} />
            ))}
          </div>
        </div>
      </section>

      <CertificationModal cert={selectedCert} onClose={() => setSelectedCert(null)} />
    </>
  );
};
