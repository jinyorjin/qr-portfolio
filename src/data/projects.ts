export type ProjectCategory = 'Cloud & Security' | 'Backend & Mobile' | 'Full Stack & DevOps' | 'Data & AI';

export type ProjectStatus = 'Completed' | 'In Progress' | 'Lab Complete (Hosted Testing Pending)';

export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectVideo {
  src: string;
  label: string;
  caption: string;
}

export interface ArchitectureFlow {
  title: string;
  nodes: { label: string; detail: string }[];
  note?: string;
}

export interface ProjectLink {
  label: string;
  href: string;
  kind: 'github' | 'demo' | 'video' | 'branch';
}

export interface ProjectItem {
  id: string;
  priority: number;
  featured: boolean;
  secondary?: boolean;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  status: ProjectStatus;
  period?: string;
  award?: string;
  shortDescription: string;
  technologies: string[];
  screenshots: ProjectImage[];
  video?: ProjectVideo;
  architecture?: ArchitectureFlow;
  links: ProjectLink[];
  whatIImplemented: string[];
  whatILearned: string;
}

export const projects: ProjectItem[] = [
  {
    id: 'haru-enterprise-cloud-security-lab',
    priority: 1,
    featured: true,
    title: 'Haru Technologies – Enterprise Cloud & Security Lab',
    subtitle: 'Microsoft Azure, Entra ID, Defender for Endpoint & Microsoft Sentinel',
    category: 'Cloud & Security',
    status: 'Lab Complete (Hosted Testing Pending)',
    period: 'December 2026',
    shortDescription:
      'An end-to-end enterprise cloud and security lab built for a fictional company (Haru Technologies), combining Entra ID authentication and RBAC, Bicep infrastructure, OIDC CI/CD, Defender for Endpoint EDR investigation, and Microsoft Sentinel SIEM monitoring.',
    technologies: [
      'Microsoft Azure',
      'Microsoft Entra ID',
      'RBAC',
      'Bicep',
      'GitHub Actions',
      'OIDC',
      'Microsoft Defender for Endpoint',
      'Microsoft Sentinel',
      'KQL',
      'React',
      'TypeScript',
      'Node.js',
    ],
    screenshots: [
      {
        src: '/assets/projects/haru-portal.png',
        alt: 'Haru Technologies employee portal showing IT and Admin role access',
        caption: 'Employee portal authenticated via Microsoft Entra ID with role-based IT and Admin access.',
      },
      {
        src: '/assets/projects/haru-cicd.png',
        alt: 'GitHub Actions workflow deploying Haru Technologies to Azure via OIDC',
        caption: 'GitHub Actions pipeline executing automated checks and OIDC-authenticated deployment to Azure.',
      },
      {
        src: '/assets/projects/haru-edr-incident.jpg',
        alt: 'Microsoft Defender for Endpoint alert and incident view',
        caption: 'Microsoft Defender for Endpoint alert generated from the Windows 11 lab VM detection test.',
      },
      {
        src: '/assets/projects/haru-edr-timeline.jpg',
        alt: 'Defender Advanced Hunting KQL process timeline results',
        caption: 'KQL Advanced Hunting investigation tracing the elevated PowerShell process back to cmd.exe.',
      },
      {
        src: '/assets/projects/haru-edr-isolated.jpg',
        alt: 'Isolated Windows 11 VM in Microsoft Defender',
        caption: 'Device isolation verified in Defender (external internet access blocked, restored after release).',
      },
      {
        src: '/assets/projects/haru-sentinel-workbook.jpg',
        alt: 'Microsoft Sentinel custom security monitoring workbook',
        caption: 'Custom Microsoft Sentinel workbook tracking Azure activity logs, alerts, incidents and billable records.',
      },
      {
        src: '/assets/projects/haru-sentinel-incident.jpg',
        alt: 'Microsoft Sentinel analytics rule incident',
        caption: 'Custom analytics rule flagging changes to monitoring resources within the lab resource group.',
      },
    ],
    architecture: {
      title: 'Identity, Deployment & Security Monitoring Architecture',
      nodes: [
        { label: 'Employee Browser', detail: 'MSAL OAuth 2.0 + PKCE sign-in' },
        { label: 'Azure Static Web Apps', detail: 'React + TypeScript employee portal' },
        { label: 'Microsoft Entra ID', detail: 'Separate portal & API app registrations, roles (IT, HR, Finance, Admin)' },
        { label: 'Azure App Service API', detail: 'Node.js / Express server-side JWT & RBAC validation (401/403)' },
        { label: 'GitHub Actions (OIDC) + Bicep', detail: '62 automated tests, Gitleaks scan, passwordless Azure deploy' },
        { label: 'Defender for Endpoint + Sentinel', detail: 'Windows 11 VM EDR onboarding, KQL hunting, device isolation & SIEM workbook' },
      ],
      note: 'Hosted sign-in testing with an assigned Entra account and Intune MDM enrolment remain transparently documented as unverified in the repository technical notes.',
    },
    links: [
      { label: 'GitHub Repository', href: 'https://github.com/jinyorjin/azure-enterprise-iam', kind: 'github' },
      { label: 'Live Portal', href: 'https://mango-hill-0f25e0d00.3.azurestaticapps.net', kind: 'demo' },
    ],
    whatIImplemented: [
      'Registered separate portal and API applications in Microsoft Entra ID, implemented MSAL sign-in and server-side RBAC returning HTTP 401/403 for unauthorised requests, verified by 62 automated tests (35 frontend, 27 backend).',
      'Defined Azure infrastructure with Bicep and configured GitHub Actions with OIDC federation and Gitleaks secret scanning to deploy to Azure Static Web Apps and App Service.',
      'Onboarded a Windows 11 Enterprise Evaluation VM to Microsoft Defender for Endpoint, triggered a detection test, investigated the PowerShell alert using four KQL queries, and verified device isolation and recovery.',
      'Connected Azure Activity Logs and Defender XDR alerts/incidents to Microsoft Sentinel, authored an analytics rule for monitoring configuration changes, and built a workbook tracking events and billable ingestion.',
    ],
    whatILearned:
      'Troubleshooting GitHub OIDC federated subject claims and tracing real endpoint telemetry in Defender and Sentinel gave me practical insight into how identity, IaC deployment, endpoint defence and SIEM alerting fit together while staying within free-tier cost limits.',
  },
  {
    id: 'haru-smart-dashboard',
    priority: 2,
    featured: true,
    title: 'HARU Smart Dashboard',
    subtitle: 'Azure Cloud, Google Calendar, Microsoft Entra External ID & Raspberry Pi E-Paper',
    category: 'Cloud & Security',
    status: 'Completed',
    period: 'December 2026',
    shortDescription:
      'A personal cloud-connected smart dashboard I built to check my day at a glance on a physical 4.2-inch e-paper display. It connects a web app deployed on Azure with Google Calendar, weather, daily fortunes and reminders, protected with Microsoft Entra External ID and updated automatically on a Raspberry Pi Zero 2 W.',
    technologies: [
      'Azure Static Web Apps',
      'Azure Functions',
      'Cosmos DB',
      'Microsoft Entra External ID',
      'Google Calendar API',
      'OAuth 2.0',
      'React',
      'TypeScript',
      'Python',
      'Raspberry Pi Zero 2 W',
      '4.2-inch E-Paper Display',
      'SPI / GPIO',
    ],
    screenshots: [],
    video: {
      src: '/assets/projects/haru-smart-dashboard-demo.mp4',
      label: 'HARU Smart Dashboard demonstration video',
      caption: 'Demo of HARU Smart Dashboard running with the Azure web app, Raspberry Pi Zero 2 W and physical 4.2-inch Waveshare e-paper display.',
    },
    architecture: {
      title: 'Cloud & Hardware Update Architecture',
      nodes: [
        { label: 'Web App (React + TypeScript)', detail: 'Hosted on Azure Static Web Apps with Microsoft Entra External ID sign-in' },
        { label: 'Azure Functions API', detail: 'Backend endpoints handling schedules, weather, fortunes and reminders' },
        { label: 'Azure Cosmos DB', detail: 'Stores dashboard settings, reminders and saved data' },
        { label: 'Google Calendar (OAuth 2.0)', detail: 'Pulls daily events and schedule updates securely' },
        { label: 'Raspberry Pi Zero 2 W', detail: 'Python client fetching updates and driving SPI / GPIO pins' },
        { label: '4.2-inch Waveshare E-Paper', detail: 'Physical low-power display with automatic refreshes' },
      ],
    },
    links: [
      { label: 'GitHub Repository', href: 'https://github.com/jinyorjin/haru-smart-dashboard', kind: 'github' },
    ],
    whatIImplemented: [
      'Built a web app using React and TypeScript and deployed the cloud backend on Azure Static Web Apps, Azure Functions and Cosmos DB.',
      'Set up sign-in with Microsoft Entra External ID and connected Google Calendar using OAuth 2.0 to show daily events alongside weather, fortunes and reminders.',
      'Wired a Raspberry Pi Zero 2 W to a physical 4.2-inch Waveshare e-paper display over SPI and GPIO, using a Python script to render the layout clearly.',
      'Configured automatic display updates so the screen refreshes with the latest schedule, weather and reminders without manual input.',
    ],
    whatILearned:
      'Connecting Azure cloud services, OAuth sign-in and a real Raspberry Pi display taught me a lot about how software, cloud APIs and physical hardware work together. Wiring the SPI and GPIO pins and keeping automatic updates running reliably helped build my confidence with both cloud deployment and practical troubleshooting.',
  },
  {
    id: 'happy-tails-pet-shop',
    priority: 3,
    featured: true,
    title: 'Happy Tails Pet Shop',
    subtitle: 'Vue 3 SPA with Private AWS S3, CloudFront OAC, Terraform & GitHub Actions OIDC',
    category: 'Cloud & Security',
    status: 'Completed',
    period: 'December 2026 (AWS Migration)',
    award: 'High Distinction',
    shortDescription:
      'A responsive Vue 3 pet shop single-page application extended with a secure AWS static hosting architecture provisioned via Terraform, using a private S3 bucket, CloudFront Origin Access Control (OAC) and passwordless GitHub Actions OIDC deployments.',
    technologies: [
      'Vue 3',
      'Pinia',
      'Vite',
      'AWS S3',
      'CloudFront',
      'Terraform',
      'OAC',
      'GitHub Actions',
      'OIDC',
      'AWS IAM',
    ],
    screenshots: [
      {
        src: '/assets/projects/happytail.png',
        alt: 'Happy Tails Pet Shop Vue 3 responsive web application',
        caption: 'Responsive Vue 3 storefront with dark mode, adjustable text sizing and Pinia state management.',
      },
    ],
    architecture: {
      title: 'AWS Static Hosting & OIDC Deployment Architecture',
      nodes: [
        { label: 'GitHub Actions', detail: 'npm ci, Vite build & OIDC token request' },
        { label: 'AWS IAM Role (OIDC)', detail: 'Short-lived credentials scoped to bucket & distribution' },
        { label: 'Private Amazon S3', detail: 'Melbourne (ap-southeast-4), Block Public Access enabled' },
        { label: 'Amazon CloudFront (OAC)', detail: 'HTTPS delivery with Origin Access Control & cache invalidation' },
      ],
      note: 'The AWS CloudFront distribution was cleanly torn down with Terraform after verification to avoid ongoing hosting costs; the live Vue SPA remains accessible via Netlify.',
    },
    links: [
      { label: 'GitHub Repository', href: 'https://github.com/jinyorjin/sti120-happytail', kind: 'github' },
      { label: 'Live Demo (Netlify)', href: 'https://happytaildeakin.netlify.app/', kind: 'demo' },
    ],
    whatIImplemented: [
      'Built a responsive Vue 3, Vite, Bootstrap 5 and Pinia SPA featuring dark mode, adjustable font sizes and client-side routing.',
      'Provisioned a private S3 bucket (ap-southeast-4) and CloudFront distribution with Origin Access Control (OAC) using Terraform so objects cannot be accessed directly outside CloudFront.',
      'Configured a GitHub Actions workflow using AWS OIDC federation instead of static IAM access keys to build, sync assets, upload index.html last and invalidate the CloudFront cache.',
    ],
    whatILearned:
      'Resolving an S3 403 AccessDenied error during deployment reinforced least-privilege IAM scoping (s3:ListBucket and s3:PutObject) and taught me how to replace long-lived AWS credentials with short-lived OIDC tokens.',
  },
  {
    id: 'dentaleasy',
    priority: 4,
    featured: true,
    title: 'DentalEasy',
    subtitle: 'AI Dental Education Android App & AWS Serverless Backend',
    category: 'Backend & Mobile',
    status: 'Completed',
    period: 'December 2026 (AWS Serverless Migration)',
    award: 'High Distinction',
    shortDescription:
      'An Android application connecting my clinical dental background with software engineering to explain dental terms and after-care instructions in plain English, later migrated to a secure AWS serverless backend with Cognito authentication and Secrets Manager.',
    technologies: [
      'Android',
      'Java',
      'Gemini AI',
      'AWS Lambda',
      'API Gateway',
      'Amazon Cognito',
      'AWS Secrets Manager',
      'AWS IAM',
      'MVVM',
    ],
    screenshots: [
      {
        src: '/assets/projects/dentaleasy-ai.png',
        alt: 'DentalEasy Gemini AI plain-English explanation screen',
        caption: 'Plain-English dental explanation returned via the authenticated Gemini AI workflow.',
      },
      {
        src: '/assets/projects/dentaleasy-home.png',
        alt: 'DentalEasy main Android interface',
        caption: 'Main patient search screen with urgent symptom safety checks and local fallback support.',
      },
      {
        src: '/assets/projects/dentaleasy-categories.png',
        alt: 'DentalEasy categories and care information view',
        caption: 'Structured dental categories designed for clarity and reduced cognitive load.',
      },
    ],
    architecture: {
      title: 'AWS Serverless & Authentication Flow (ap-southeast-4)',
      nodes: [
        { label: 'DentalEasy Android App', detail: 'Java MVVM, Keystore encrypted session, local fallback' },
        { label: 'Amazon Cognito', detail: 'OAuth 2.0 Authorization Code Flow with PKCE & token refresh' },
        { label: 'Amazon API Gateway', detail: 'HTTPS endpoint with JWT authoriser' },
        { label: 'AWS Lambda', detail: 'Processes authorised requests without exposing keys to APK' },
        { label: 'AWS Secrets Manager & Gemini API', detail: 'Retrieves Gemini key via scoped IAM role' },
      ],
    },
    links: [
      { label: 'GitHub Repository', href: 'https://github.com/jinyorjin/SIT305-HD-Task4.0-DentalEasy', kind: 'github' },
      { label: 'AWS Serverless Branch', href: 'https://github.com/jinyorjin/SIT305-HD-Task4.0-DentalEasy/tree/aws-serverless', kind: 'branch' },
      { label: 'App Demo Video', href: 'https://youtu.be/KioFgjrOvnM', kind: 'video' },
      { label: 'Presentation Video', href: 'https://youtu.be/FafJZcS5ZI8', kind: 'video' },
    ],
    whatIImplemented: [
      'Built the Android app in Java (JDK 17, Target SDK 36) using MVVM architecture, urgent dental symptom safety checks, search history, native sharing and offline local fallback explanations.',
      'Removed the Gemini API key from the mobile client by migrating AI calls behind Amazon API Gateway and AWS Lambda, storing credentials in AWS Secrets Manager with least-privilege IAM.',
      'Implemented Amazon Cognito sign-in with PKCE, Android Keystore encrypted sessions, automatic token refresh and verified end-to-end flows (including HTTP 401 on unauthenticated requests) on the Pixel 9 emulator.',
    ],
    whatILearned:
      'Migrating from direct client-side API calls to Cognito, API Gateway JWT authorisation and Secrets Manager gave me hands-on experience protecting credentials, handling token refresh and designing graceful fallback behaviour.',
  },
  {
    id: 'aboriginal-art-gallery',
    priority: 5,
    featured: false,
    title: 'Aboriginal Art Gallery Discovery',
    subtitle: 'ASP.NET Core REST API, PostgreSQL & AWS EC2 / RDS Migration',
    category: 'Backend & Mobile',
    status: 'Completed',
    period: 'December 2026 (AWS Migration)',
    award: 'High Distinction',
    shortDescription:
      'A RESTful ASP.NET Core and PostgreSQL backend for discovering Aboriginal art galleries and nearby artworks using Haversine geospatial search, paired with a React map client and migrated to Amazon EC2 and Amazon RDS.',
    technologies: [
      'ASP.NET Core',
      'C#',
      'Entity Framework Core',
      'PostgreSQL',
      'AWS EC2',
      'Amazon RDS',
      'Security Groups',
      'Swagger',
      'Postman',
      'Newman',
      'React',
    ],
    screenshots: [
      {
        src: '/assets/projects/artgallery-map.jpg',
        alt: 'Aboriginal Art Gallery React map interface',
        caption: 'React and Google Maps client displaying gallery locations and radius-based nearby search.',
      },
      {
        src: '/assets/projects/artgallery-swagger.png',
        alt: 'Swagger OpenAPI documentation for Aboriginal Art Gallery API',
        caption: 'Swagger UI generated with XML controller comments for interactive endpoint testing.',
      },
      {
        src: '/assets/projects/artgallery-postman.png',
        alt: 'Postman and Newman automated API test report',
        caption: 'Automated Postman and Newman test run verifying 15 API requests with zero failures.',
      },
      {
        src: '/assets/projects/artgallery-architecture.jpg',
        alt: 'System architecture diagram for Aboriginal Art Gallery',
        caption: 'System architecture showing React frontend, ASP.NET Core API, Entity Framework Core and PostgreSQL.',
      },
    ],
    architecture: {
      title: 'AWS EC2 & RDS Cloud Migration Architecture (ap-southeast-4)',
      nodes: [
        { label: 'Client / Postman / curl', detail: 'HTTP API requests & automated Newman checks' },
        { label: 'Amazon EC2 (Ubuntu 24.04)', detail: 't3.small + 20 GiB gp3 EBS running .NET 8 Web API' },
        { label: 'VPC Security Groups', detail: 'Restricted SSH access & EC2-to-RDS port scoping' },
        { label: 'Amazon RDS (PostgreSQL)', detail: 'db.t4g.micro with TLS encryption & env-var credentials' },
      ],
    },
    links: [
      { label: 'GitHub Repository', href: 'https://github.com/jinyorjin/Build-Your-Own-Backend-5.2HD', kind: 'github' },
    ],
    whatIImplemented: [
      'Developed ASP.NET Core Web API controllers for artworks, locations, security and nearby discovery using the Haversine distance formula with Entity Framework Core and PostgreSQL.',
      'Documented endpoints with Swagger XML comments and validated 15 automated API requests via Postman and Newman with zero failures, plus a React Google Maps frontend.',
      'Provisioned Ubuntu 24.04 on Amazon EC2 and PostgreSQL on Amazon RDS (ap-southeast-4), migrated data with pg_dump, SCP and psql, enforced TLS connections and configured VPC security groups.',
    ],
    whatILearned:
      'Deploying a .NET API and migrating a relational database onto Linux EC2 and managed RDS strengthened my practical skills in SSH/SCP administration, environment-based secrets, security group boundaries and TLS database connections.',
  },
  {
    id: 'baby-naps-sleep-tracker',
    priority: 6,
    featured: false,
    title: 'Baby Naps Sleep Tracker',
    subtitle: 'React, Firebase Firestore, Jenkins CI/CD & Azure Blob Storage',
    category: 'Full Stack & DevOps',
    status: 'Completed',
    period: 'December 2026 (Azure Migration)',
    award: 'High Distinction',
    shortDescription:
      'A mobile-friendly React and Firebase baby sleep tracker with real-time caregiver syncing, an automated Jenkins CI/CD pipeline with SonarQube quality scanning, and static website hosting migrated to Azure Blob Storage.',
    technologies: [
      'React',
      'Firebase',
      'Firestore',
      'Jenkins',
      'SonarQube',
      'CI/CD',
      'Azure Blob Storage',
    ],
    screenshots: [
      {
        src: '/assets/projects/babynaps.png',
        alt: 'Baby Naps Sleep Tracker React application',
        caption: 'Real-time sleep tracking interface synced across devices with Firebase Firestore.',
      },
      {
        src: '/assets/projects/babynaps-pipeline.png',
        alt: 'Jenkins CI/CD build history for Baby Naps',
        caption: 'Jenkins pipeline automating builds, tests, SonarQube analysis, npm audit and Git release tagging.',
      },
      {
        src: '/assets/projects/babynaps-sonar.png',
        alt: 'SonarQube static code quality dashboard',
        caption: 'SonarQube quality gate integrated into the CI workflow.',
      },
    ],
    architecture: {
      title: 'CI/CD & Cloud Static Hosting Flow',
      nodes: [
        { label: 'Git Push', detail: 'Triggers Jenkins pipeline with automated version tags' },
        { label: 'Jenkins + SonarQube + npm audit', detail: 'Build, unit tests, static analysis & dependency check' },
        { label: 'Azure Blob Storage', detail: 'Static website hosting container with HTTPS' },
        { label: 'Firebase Firestore', detail: 'Real-time sleep record synchronisation' },
      ],
    },
    links: [
      { label: 'GitHub Repository', href: 'https://github.com/jinyorjin/babynaps', kind: 'github' },
      { label: 'Azure Live Demo', href: 'https://babynapsjin.z26.web.core.windows.net/', kind: 'demo' },
    ],
    whatIImplemented: [
      'Developed a responsive React sleep tracker backed by Firebase Firestore for real-time caregiver synchronisation.',
      'Built a Jenkins CI/CD pipeline incorporating automated builds, tests, SonarQube code quality scans, npm audit checks and automatic Git release tagging, reducing manual deployment time by roughly 20%.',
      'Migrated frontend hosting to Azure Blob Storage with static website hosting and HTTPS access while retaining Firestore persistence.',
    ],
    whatILearned:
      'Integrating static analysis, dependency checks and automated release tagging into Jenkins showed me how repeatable pipelines catch issues early and make cloud migrations straightforward.',
  },
  {
    id: 'urban-streetscape-intervention-analysis',
    priority: 7,
    featured: false,
    title: 'Urban Streetscape Intervention Analysis',
    subtitle: 'Infrastructure Victoria Industry Capstone — Cycling Data Stream',
    category: 'Data & AI',
    status: 'Completed',
    period: 'July 2026 – September 2026',
    shortDescription:
      'An industry capstone project for Infrastructure Victoria investigating how cycling, pedestrian and road-space interventions relate to urban transport activity, focusing on site matching and dataset quality.',
    technologies: [
      'Python',
      'Data Quality Review',
      'Spatial & Cycling Datasets',
      'Documentation',
      'Team Collaboration',
    ],
    screenshots: [],
    links: [],
    whatIImplemented: [
      'Coordinated the cycling subgroup by setting up shared Google documentation, organising milestones and communicating progress clearly across the team.',
      'Led initial site-matching and data-quality reviews across cycling counter, spatial and intervention datasets, identifying missing values, duplicates and coverage gaps.',
      'Documented dataset structures, validation checks and repeatable data preparation processes with cross-functional analytics and reporting teams.',
    ],
    whatILearned:
      'Working on real public transport datasets reinforced that downstream dashboards and policy insights depend on disciplined data validation, clear subgroup coordination and reproducible documentation.',
  },
  {
    id: 'garmin-watch-integration',
    priority: 8,
    featured: false,
    title: 'Garmin Watch Integration',
    subtitle: 'Wearable Health-Tracking Capstone (Monkey C & C#)',
    category: 'Backend & Mobile',
    status: 'Completed',
    period: 'November 2025 – February 2026',
    shortDescription:
      'A collaborative wearable health-tracking capstone built in a 16-member Agile team, covering wearable-to-cloud API integration flows and real-device alert validation on Garmin hardware.',
    technologies: [
      'Monkey C',
      'C#',
      'REST APIs',
      'Garmin Connect IQ SDK',
      'Real-Device Testing',
      'Agile',
    ],
    screenshots: [],
    links: [],
    whatIImplemented: [
      'Collaborated within a 16-member Agile team developing health-tracking functionality for Garmin wearable devices.',
      'Designed and documented API integration flows handling wearable-to-cloud data communication between Monkey C watch code and C# backend services.',
      'Executed more than 20 real-device and simulator test scenarios to verify alert logic and vibration timing reliability.',
    ],
    whatILearned:
      'Testing on physical wearable hardware revealed timing and connectivity edge cases that simulators missed, teaching me the value of structured test plans and clear cross-team API contracts.',
  },
  {
    id: 'iisri-software-development-internship',
    priority: 9,
    featured: false,
    title: 'IISRI Software Development Internship',
    subtitle: 'Next.js & TypeScript Survey Platform Placement',
    category: 'Full Stack & DevOps',
    status: 'Completed',
    period: 'April 2026 – June 2026',
    shortDescription:
      'A 160-hour software development internship at IISRI focused on enhancing a Next.js and TypeScript scrolling survey system, conditional question flows, testing and technical documentation.',
    technologies: [
      'Next.js',
      'TypeScript',
      'Survey Flow Logic',
      'Scenario Testing',
      'Git',
      'SourceTree',
      'Documentation',
    ],
    screenshots: [],
    links: [],
    whatIImplemented: [
      'Enhanced a Next.js and TypeScript scrolling survey component with progressive question display, incremental response saving and final submission handling.',
      'Tested conditional branching and response persistence across multiple user scenarios to improve usability, reliability and data accuracy.',
      'Managed feature branches, peer code reviews and technical evidence documentation using Git and SourceTree.',
    ],
    whatILearned:
      'Working inside an existing research codebase taught me how to make careful, well-tested incremental changes, follow team Git workflows and document behaviour clearly for future maintainers.',
  },
  {
    id: 'computational-intelligence-bn',
    priority: 10,
    featured: false,
    title: 'Computational Intelligence — Bayesian Networks & Intelligent Routing',
    subtitle: 'Python, Reinforcement Learning for Bayesian Networks (SIT320 HD) & Fuzzy A* Routing (SIT215)',
    category: 'Data & AI',
    status: 'Completed',
    period: '2025 – 2026',
    award: 'High Distinction (SIT320)',
    shortDescription:
      'Two Python computational intelligence and machine learning projects: reinforcement learning for Bayesian Network structure discovery using hybrid rewards (SIT320 HD), and an integrated Melbourne CBD delivery-routing system combining A* search, fuzzy logic and reactive replanning (SIT215).',
    technologies: [
      'Python',
      'Bayesian Networks',
      'Reinforcement Learning',
      'Machine Learning',
      'Fuzzy Logic',
      'A* Search',
      'Jupyter Notebook',
    ],
    screenshots: [
      {
        src: '/assets/projects/sit320hd.png',
        alt: 'Reinforcement learning for Bayesian Network structure discovery visual summary',
        caption: 'SIT320 High Distinction portfolio visualising reinforcement learning for Bayesian Network structure discovery.',
      },
    ],
    links: [
      { label: 'SIT320 BN Repository', href: 'https://github.com/jinyorjin/SIT320.HD', kind: 'github' },
      { label: 'SIT320 Interactive Page', href: 'https://jinyorjin.github.io/SIT320.HD/', kind: 'demo' },
      { label: 'SIT215 Routing Repository', href: 'https://github.com/jinyorjin/SIT215---Computational-Intelligence', kind: 'github' },
    ],
    whatIImplemented: [
      'Explored reinforcement learning for Bayesian Network structure discovery (SIT320 HD) using incremental edge modifications, hybrid rewards (Delta BIC + generative score) and tiling strategies.',
      'Implemented an integrated Melbourne CBD delivery-routing prototype in Python (SIT215) combining a 20-node graph A* planner, fuzzy safe-speed inference from cargo fragility and road bumpiness, and reactive school-zone replanning.',
    ],
    whatILearned:
      'Evaluating trade-offs between structural scoring, generative fidelity and safety-aware routing strengthened my analytical approach to experimental comparison, reproducibility and clear technical reporting.',
  },
  {
    id: 'llm-learning-assistant',
    priority: 11,
    featured: false,
    secondary: true,
    title: 'LLM-Enhanced Learning Assistant App',
    subtitle: 'Kotlin Android App with Google Gemini API',
    category: 'Backend & Mobile',
    status: 'Completed',
    period: 'April 2026',
    shortDescription:
      'A Kotlin Android study assistant integrating the Google Gemini API for lesson summaries, adaptive study hints, quiz explanations, history tracking and graceful fallback responses.',
    technologies: ['Kotlin', 'Android', 'Google Gemini API', 'OkHttp', 'Fragments'],
    screenshots: [
      {
        src: '/assets/projects/llm-assistant.png',
        alt: 'LLM-Enhanced Learning Assistant Android app screen',
        caption: 'Android study assistant interface powered by Kotlin Fragments and the Gemini API.',
      },
    ],
    links: [
      { label: 'GitHub Repository', href: 'https://github.com/jinyorjin/Task-6.1D--LLM-Enhanced-Learning-Assistant-App', kind: 'github' },
    ],
    whatIImplemented: [
      'Built a single-activity Kotlin Android application supporting user profile setup, interactive quizzes, Gemini-generated summaries and fallback handling when offline.',
    ],
    whatILearned:
      'Designing defensive network handling and fallback states reinforced how to keep AI-assisted mobile interfaces usable when external APIs are unavailable.',
  },
  {
    id: 'dev-at-deakin',
    priority: 12,
    featured: false,
    secondary: true,
    title: 'DEV@Deakin Q&A Platform',
    subtitle: 'React, Firebase, CodeMirror & Stripe Integration',
    category: 'Full Stack & DevOps',
    status: 'Completed',
    period: '2025',
    shortDescription:
      'A full-stack student Q&A platform featuring Firebase authentication and Firestore storage, CodeMirror syntax highlighting and a simulated Stripe subscription workflow.',
    technologies: ['React', 'Firebase', 'Firestore', 'CodeMirror', 'Stripe API', 'Node.js'],
    screenshots: [
      {
        src: '/assets/projects/devdeakin.png',
        alt: 'DEV@Deakin community Q&A interface',
        caption: 'Question discovery and posting view built with React and Firebase.',
      },
    ],
    links: [
      { label: 'GitHub Repository', href: 'https://github.com/jinyorjin/Task-9.2D', kind: 'github' },
    ],
    whatIImplemented: [
      'Built real-time question posting, filtering, Markdown/code highlighting with CodeMirror and simulated Stripe payment intent flows backed by Firebase.',
    ],
    whatILearned:
      'Connecting authentication, NoSQL document queries and third-party payment SDKs gave me a solid foundation in full-stack integration.',
  },
  {
    id: 'robot-controller-api',
    priority: 13,
    featured: false,
    secondary: true,
    title: 'Robot Controller API — EF Core Scaffolding',
    subtitle: 'C#, ASP.NET Core & Handlebars Code Generation',
    category: 'Backend & Mobile',
    status: 'Completed',
    period: 'April 2026',
    award: 'High Distinction',
    shortDescription:
      'A C# backend API project customising Entity Framework Core Database-First scaffolding with Handlebars templates to map snake_case schemas cleanly into PascalCase models across ADO.NET, Repository and EF layers.',
    technologies: ['C#', 'ASP.NET Core', 'Entity Framework Core', 'ADO.NET', 'Handlebars'],
    screenshots: [],
    links: [
      { label: 'GitHub Repository', href: 'https://github.com/jinyorjin/robot-controller-api-4.4HD', kind: 'github' },
    ],
    whatIImplemented: [
      'Customised Entity Framework scaffolding with Handlebars templates and validated persistence consistency across ADO.NET, Repository and Entity Framework approaches.',
    ],
    whatILearned:
      'Automating schema-to-model naming conventions reduced manual boilerplate and improved backend maintainability.',
  },
];
