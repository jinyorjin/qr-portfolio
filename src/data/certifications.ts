export type CertificationGroup = 'professional' | 'training';

export interface CertificationItem {
  id: string;
  group: CertificationGroup;
  name: string;
  code?: string;
  issuer: string;
  badgeImage: string;
  issueDate?: string;
  expiryDate?: string;
  certificatePreviewUrl?: string;
  verificationUrl?: string;
  summary: string;
}

export const certifications: CertificationItem[] = [
  {
    id: 'aws-clf-c02',
    group: 'professional',
    name: 'AWS Certified Cloud Practitioner',
    code: 'CLF-C02',
    issuer: 'Amazon Web Services',
    badgeImage: '/assets/certificates/badges/aws.png',
    issueDate: '16 December 2026',
    expiryDate: '16 December 2029',
    certificatePreviewUrl: '/assets/certificates/aws-cloud-practitioner.jpg',
    verificationUrl: 'https://aws.amazon.com/verification',
    summary:
      'Foundational validation of AWS cloud concepts, security and compliance, the shared responsibility model, core services, billing and cloud architecture principles.',
  },
  {
    id: 'oci-foundations',
    group: 'professional',
    name: 'Oracle Cloud Infrastructure Foundations Associate',
    issuer: 'Oracle University',
    badgeImage: '/assets/certificates/badges/oci-foundations.png',
    issueDate: '15 January 2026',
    certificatePreviewUrl: '/assets/certificates/oci-foundations.jpg',
    summary:
      'Oracle Certified Foundations Associate (OCI 2025). Core OCI services, networking, identity and access management, security and governance.',
  },
  {
    id: 'oci-ai-foundations',
    group: 'professional',
    name: 'Oracle Cloud Infrastructure AI Foundations Associate',
    issuer: 'Oracle University',
    badgeImage: '/assets/certificates/badges/oci-ai-foundations.png',
    issueDate: '15 January 2026',
    expiryDate: '15 January 2028',
    certificatePreviewUrl: '/assets/certificates/oci-ai-foundations.jpg',
    summary:
      'Oracle Certified Foundations Associate (OCI 2025 AI). Core concepts in artificial intelligence, machine learning, deep learning, generative AI and OCI AI services.',
  },
  {
    id: 'postman-student-expert',
    group: 'training',
    name: 'Postman Student Expert',
    issuer: 'Postman',
    badgeImage: '/assets/certificates/badges/postman.png',
    issueDate: '14 December 2025',
    certificatePreviewUrl: '/assets/certificates/postman.jpg',
    summary:
      'Postman API Fundamentals Student Expert. Designing, sending, documenting and testing REST API requests, collections, variables and test scripts.',
  },
  {
    id: 'cisco-networking-academy',
    group: 'training',
    name: 'Cisco Networking Academy',
    issuer: 'Cisco Networking Academy',
    badgeImage: '/assets/certificates/badges/cisco.png',
    issueDate: '14 December 2025',
    certificatePreviewUrl: '/assets/certificates/cisco.jpg',
    summary:
      'Introduction to Internet of Things (student level credential). IoT and digital transformation, automation and AI, intent-based networking and security.',
  },
  {
    id: 'arduino-fundamentals',
    group: 'training',
    name: 'Arduino Fundamentals',
    issuer: 'Arduino Education',
    badgeImage: '/assets/certificates/badges/arduino.png',
    issueDate: '13 December 2025',
    certificatePreviewUrl: '/assets/certificates/arduino.jpg',
    summary:
      'Arduino Certification in Electronics and Physical Computing, covering microcontroller programming, circuits and sensors.',
  },
];
