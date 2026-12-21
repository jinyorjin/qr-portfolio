export interface ExperienceItem {
  id: string;
  role: string;
  organisation: string;
  location: string;
  period: string;
  type: 'Internship' | 'Healthcare & Operations';
  summary: string;
  highlights: string[];
  technologies: string[];
}

export const experience: ExperienceItem[] = [
  {
    id: 'iisri-intern',
    role: 'Software Development Intern (Next.js & Data Integration)',
    organisation: 'IISRI (Institute for Intelligent Systems Research and Innovation)',
    location: 'Melbourne, Australia',
    period: 'April 2026 – June 2026',
    type: 'Internship',
    summary:
      'Completed a 160-hour software development placement contributing to a Next.js and TypeScript web survey platform.',
    highlights: [
      'Improved a Next.js and TypeScript scrolling survey feature by implementing progressive question display, response saving and final submission logic.',
      'Tested multiple survey flow scenarios, including conditional question display and answer saving, to improve usability, reliability and data accuracy.',
      'Used Git and SourceTree to manage task branches, review code changes and document technical evidence across a 160-hour placement.',
    ],
    technologies: ['Next.js', 'TypeScript', 'Git', 'SourceTree', 'Testing', 'Documentation'],
  },
  {
    id: 'rmdh-dental-assistant',
    role: 'Dental Assistant',
    organisation: 'Royal Melbourne Dental Hospital',
    location: 'Melbourne, Australia',
    period: 'April 2019 – Present',
    type: 'Healthcare & Operations',
    summary:
      'Supporting clinical teams, administrative staff and patients in a high-volume public hospital environment with strict privacy and accuracy requirements.',
    highlights: [
      'Supported clinicians, administrative staff and patients in a high-volume public hospital, responding calmly to requests and explaining information clearly.',
      'Managed more than 200 confidential patient records each week using Titanium software while following strict privacy and accuracy requirements.',
      'Troubleshot daily workflow issues involving appointments, digital records, equipment and clinical coordination, escalating problems to the appropriate team when required.',
      'Managed competing priorities and urgent requests while maintaining clear communication.',
    ],
    technologies: ['Titanium Clinical Software', 'Data Privacy & Confidentiality', 'Workflow Troubleshooting', 'Issue Escalation'],
  },
];
