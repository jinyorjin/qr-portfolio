export interface SocialLink {
  label: string;
  href: string;
  id: 'github' | 'linkedin' | 'email' | 'resume';
  external: boolean;
}

export interface CommunityItem {
  name: string;
  role: string;
  period: string;
  summary: string;
}

export interface AchievementItem {
  title: string;
  organisation: string;
  year: string;
  detail: string;
}

export const profile = {
  fullName: 'Eunjin Kim',
  preferredName: 'Jin',
  headline: 'Computer Science Graduate | Cloud, Infrastructure & Cyber Security',
  location: 'Melbourne, Victoria, Australia',
  email: 'lqye92@gmail.com',
  githubUrl: 'https://github.com/jinyorjin',
  githubHandle: '@jinyorjin',
  linkedinUrl: 'https://www.linkedin.com/in/eunjin-kim-02455a160',
  resumePath: '/Eunjin_Kim_Resume_Public.pdf',
  resumeFileName: 'Eunjin_Kim_Resume_Public.pdf',
  profileImage: '/assets/profile.jpg',
  qrCodeImage: '/assets/qr-code.png',
  availability: 'Available for full-time graduate employment in Australia (full working rights).',
  referencesNote: 'References available upon request.',
  languages: ['English', 'Korean'],
  shortIntro:
    'Recent Computer Science graduate from Deakin University (Distinction) with over seven years of experience in public healthcare. I have built hands-on lab and cloud migration projects using Microsoft Azure, Entra ID, Defender for Endpoint, Microsoft Sentinel and AWS, and I am looking to start my career in cloud, IT infrastructure or cyber security while continuing to learn from experienced teams.',
  aboutParagraphs: [
    'I recently completed my Bachelor of Computer Science at Deakin University with Distinction, following a Diploma of Information Technology at Global Business College of Australia. Alongside my studies, I have worked as a Dental Assistant at the Royal Melbourne Dental Hospital since 2019.',
    'Supporting clinicians, administrative staff and patients in a busy public hospital taught me to stay calm under pressure, manage sensitive records with accuracy and confidentiality, and troubleshoot day-to-day system and workflow issues clearly.',
    'Through university projects and self-directed technical labs, I have focused on how cloud services, identity and access controls, infrastructure as code, and security monitoring work together in practice. I am seeking a graduate or entry-level opportunity in cloud, IT infrastructure, IT support or cyber security where I can contribute reliably and keep growing my technical foundations.',
  ],
  careerInterests: [
    {
      title: 'Cloud Infrastructure & Operations',
      description:
        'Provisioning reproducible environments with Terraform and Azure Bicep, configuring least-privilege access, and automating deployments via CI/CD with OIDC.',
    },
    {
      title: 'Identity & Access Management',
      description:
        'Implementing authentication and server-side RBAC using Microsoft Entra ID, Amazon Cognito, OAuth 2.0 / OIDC and managed secrets.',
    },
    {
      title: 'Security Monitoring & Endpoint Defence',
      description:
        'Building practical skills in endpoint onboarding, KQL log analysis, incident investigation, device isolation and security dashboards using Defender for Endpoint and Microsoft Sentinel.',
    },
    {
      title: 'IT Support & Reliable Systems',
      description:
        'Applying structured troubleshooting, clear communication and documentation honed in clinical environments to support users and technical teams.',
    },
  ],
  achievements: [
    {
      title: 'Bachelor of Computer Science — Graduated with Distinction',
      organisation: 'Deakin University',
      year: 'October 2026',
      detail: 'Completed degree with Distinction across Artificial Intelligence, Full-Stack Development, Cloud Computing, Data Structures and C# Programming.',
    },
    {
      title: 'High Distinction Project Outcomes',
      organisation: 'Deakin University',
      year: '2024 – 2026',
      detail:
        'Achieved High Distinction results in Baby Naps Sleep Tracker (DevOps/CI/CD), Happy Tails Pet Shop SPA, Aboriginal Art Gallery Backend (SIT331 5.2HD), DentalEasy (SIT305 HD), Bayesian Network Structure Discovery (SIT320 HD) and Robot Controller API (4.4HD).',
    },
    {
      title: 'Grad Girls – Women 4 STEM Participant',
      organisation: 'Vic ICT for Women',
      year: '2026 Cohort',
      detail: 'Selected participant in the 2026 Grad Girls program supporting women transitioning into technology careers in Victoria.',
    },
  ] as AchievementItem[],
  communities: [
    {
      name: 'Grad Girls – Women 4 STEM',
      role: '2026 Cohort Participant',
      period: '2026',
      summary:
        'Engaging with industry mentors, technical workshops and peer networks across the Victorian technology community.',
    },
    {
      name: 'Korean Developers Australia',
      role: 'Community Participant',
      period: 'Active',
      summary:
        'Connecting with software, cloud and infrastructure professionals across Australia to share technical learning and career insights.',
    },
  ] as CommunityItem[],
  socialLinks: [
    {
      id: 'resume',
      label: 'Resume (PDF)',
      href: '/Eunjin_Kim_Resume_Public.pdf',
      external: true,
    },
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/jinyorjin',
      external: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/eunjin-kim-02455a160',
      external: true,
    },
    {
      id: 'email',
      label: 'Email',
      href: 'mailto:lqye92@gmail.com',
      external: false,
    },
  ] as SocialLink[],
};
