export interface EducationItem {
  id: string;
  qualification: string;
  institution: string;
  location: string;
  period: string;
  honour?: string;
  focusAreas: string[];
}

export const education: EducationItem[] = [
  {
    id: 'deakin-bcs',
    qualification: 'Bachelor of Computer Science',
    institution: 'Deakin University',
    location: 'Melbourne, Australia',
    period: 'Graduated October 2026',
    honour: 'Distinction',
    focusAreas: [
      'Cloud Computing (AWS, Azure)',
      'Artificial Intelligence',
      'Full-Stack Development',
      'Data Structures & Algorithms',
      'C# Programming',
    ],
  },
  {
    id: 'gbca-diploma-it',
    qualification: 'Diploma of Information Technology',
    institution: 'Global Business College of Australia',
    location: 'Melbourne, Australia',
    period: 'Completed 2023',
    focusAreas: [
      'React',
      'Node.js',
      'REST APIs',
      'Database Management',
    ],
  },
];
