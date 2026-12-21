export interface SkillItem {
  name: string;
  logoKey?: string;
  context?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'cloud-computing',
    title: 'Cloud Computing',
    description: 'Hands-on lab and project deployments across Microsoft Azure, AWS and OCI fundamentals.',
    skills: [
      { name: 'Microsoft Azure', logoKey: 'azure', context: 'Static Web Apps, App Service, Blob Storage, Functions (in progress)' },
      { name: 'Amazon Web Services (AWS)', logoKey: 'aws', context: 'EC2, S3, RDS, CloudFront, Lambda, API Gateway, IAM' },
      { name: 'Oracle Cloud Infrastructure', logoKey: 'oracle', context: 'Foundations & AI Foundations' },
    ],
  },
  {
    id: 'iam',
    title: 'Identity and Access Management',
    description: 'Authentication flows, role-based access control and least-privilege service permissions.',
    skills: [
      { name: 'Microsoft Entra ID', logoKey: 'entra', context: 'App registrations, security groups, app roles' },
      { name: 'RBAC', context: 'Server-side permission checks (401/403 enforcement)' },
      { name: 'OAuth 2.0 / OIDC', context: 'MSAL PKCE sign-in & passwordless CI/CD federation' },
      { name: 'Amazon Cognito', logoKey: 'aws', context: 'PKCE auth & automatic token refresh' },
      { name: 'AWS IAM', logoKey: 'aws', context: 'Scoped execution and deployment roles' },
      { name: 'JWT Validation', context: 'API Gateway & Express token verification' },
    ],
  },
  {
    id: 'cyber-security',
    title: 'Cyber Security',
    description: 'Endpoint detection and response, SIEM log monitoring, secret management and secure delivery checks.',
    skills: [
      { name: 'Microsoft Defender for Endpoint', logoKey: 'defender', context: 'VM onboarding, EDR alerts, device isolation & recovery' },
      { name: 'Microsoft Sentinel', logoKey: 'sentinel', context: 'SIEM connectors, analytics rules & workbooks' },
      { name: 'KQL', context: 'Advanced Hunting & Sentinel log investigation' },
      { name: 'AWS Secrets Manager', logoKey: 'aws', context: 'Server-side API key protection' },
      { name: 'Gitleaks', context: 'Automated secret scanning in CI' },
      { name: 'SonarQube & npm audit', logoKey: 'sonarqube', context: 'Static code quality & dependency checks' },
    ],
  },
  {
    id: 'infrastructure-networking',
    title: 'Infrastructure and Networking',
    description: 'Cloud networking controls, Linux server deployment, virtualisation and hardware fundamentals.',
    skills: [
      { name: 'VPC Security Groups & TLS', context: 'EC2-to-RDS isolation and encrypted connections' },
      { name: 'CloudFront OAC & HTTPS', logoKey: 'aws', context: 'Private S3 origin restriction and TLS delivery' },
      { name: 'Cisco Networking Academy (IoT)', logoKey: 'cisco', context: 'Introduction to Internet of Things: intent-based networking and security concepts' },
      { name: 'VirtualBox', context: 'Windows 11 endpoint lab VMs (EFI, Secure Boot, NAT)' },
      { name: 'SSH & SCP', context: 'Remote Linux administration and database migration' },
      { name: 'Arduino & Raspberry Pi', logoKey: 'arduino', context: 'Hardware interfacing and e-paper display (in progress)' },
    ],
  },
  {
    id: 'devops-iac',
    title: 'DevOps and Infrastructure as Code',
    description: 'Declarative cloud templates and automated build, test and deployment pipelines.',
    skills: [
      { name: 'Azure Bicep', logoKey: 'azure', context: 'Declarative Azure lab infrastructure' },
      { name: 'Terraform', logoKey: 'terraform', context: 'AWS S3, CloudFront & OAC provisioning' },
      { name: 'GitHub Actions (OIDC)', logoKey: 'githubactions', context: 'Automated testing and passwordless deployments' },
      { name: 'Jenkins CI/CD', logoKey: 'jenkins', context: 'Build, test, SonarQube & automated Git release tags' },
    ],
  },
  {
    id: 'programming',
    title: 'Programming',
    description: 'Languages used across web, backend, mobile, scripting and data projects.',
    skills: [
      { name: 'JavaScript', logoKey: 'javascript' },
      { name: 'TypeScript (Basic)', logoKey: 'typescript' },
      { name: 'Python', logoKey: 'python' },
      { name: 'C#', logoKey: 'csharp' },
      { name: 'Java', logoKey: 'java' },
      { name: 'Kotlin', logoKey: 'kotlin' },
      { name: 'Monkey C', context: 'Garmin Connect IQ wearable integration' },
      { name: 'Bash & PowerShell', logoKey: 'terminal' },
      { name: 'SQL', context: 'PostgreSQL queries & migrations' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    description: 'Relational and cloud NoSQL data stores used in production-style and academic projects.',
    skills: [
      { name: 'PostgreSQL', logoKey: 'postgresql', context: 'Amazon RDS, Entity Framework Core, pg_dump migration' },
      { name: 'Firebase Firestore', logoKey: 'firebase', context: 'Real-time syncing & visitor analytics' },
      { name: 'Azure Cosmos DB', logoKey: 'azure', context: 'In progress (HARU AI Smart Dashboard)' },
    ],
  },
  {
    id: 'os-it-support',
    title: 'Operating Systems and IT Support',
    description: 'System troubleshooting, endpoint diagnostics and calm user support from clinical and lab environments.',
    skills: [
      { name: 'Windows (Windows 11)', logoKey: 'windows', context: 'Endpoint diagnostics (dsregcmd, services, registry checks)' },
      { name: 'Linux (Ubuntu)', logoKey: 'linux', context: 'EC2 hosting, CLI administration and scripting' },
      { name: 'Hardware & Software Troubleshooting', context: 'Issue identification, documentation and escalation' },
      { name: 'Titanium Clinical Software', context: '200+ weekly patient records in public hospital operations' },
      { name: 'Microsoft 365 (Word, Excel, PowerPoint)', context: 'Technical documentation and reporting' },
    ],
  },
  {
    id: 'development-tools',
    title: 'Development Tools',
    description: 'Frameworks, API testing utilities and version control workflows.',
    skills: [
      { name: 'React & Next.js', logoKey: 'react' },
      { name: 'Vue 3', logoKey: 'vue' },
      { name: 'Node.js & Express', logoKey: 'nodejs' },
      { name: 'ASP.NET Core', logoKey: 'dotnet' },
      { name: 'Git, GitHub & SourceTree', logoKey: 'git' },
      { name: 'Postman & Newman', logoKey: 'postman', context: 'Automated API collections & HTML reports' },
      { name: 'Swagger / OpenAPI', context: 'Interactive API documentation' },
      { name: 'VS Code & Android Studio', logoKey: 'vscode' },
      { name: 'Vitest & Supertest', context: 'Automated frontend & API testing' },
    ],
  },
];
