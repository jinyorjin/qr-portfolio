import React from 'react';
import {
  Cloud,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Globe,
  Lock,
  Monitor,
  Shield,
  Terminal,
} from 'lucide-react';

interface TechLogoProps {
  logoKey?: string;
  size?: number;
}

export const TechLogo: React.FC<TechLogoProps> = ({ logoKey, size = 20 }) => {
  const key = (logoKey || '').toLowerCase();

  switch (key) {
    case 'aws':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <rect width="24" height="24" rx="4" fill="#232F3E" />
          <text x="12" y="12.5" textAnchor="middle" fill="#FFFFFF" fontSize="6.8" fontWeight="700" fontFamily="Inter, sans-serif">
            AWS
          </text>
          <path d="M5.5 16.5c4 2.2 9 2.2 13 0" stroke="#FF9900" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <path d="M17.2 15.6l1.7.7-.6 1.7" stroke="#FF9900" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );
    case 'azure':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M13.2 3L6 18.8h4.7l1.9-4.5 5.4 4.5H21L13.2 3z" fill="#0078D4" />
          <path d="M10.4 6.5L3 18.8h4.5l4.9-9.1-2-3.2z" fill="#50E6FF" />
        </svg>
      );
    case 'entra':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2.5L3 13l9 8.5 9-8.5-9-10.5z" fill="#0078D4" />
          <path d="M12 6.8L6.8 13 12 17.5 17.2 13 12 6.8z" fill="#50E6FF" />
        </svg>
      );
    case 'defender':
    case 'sentinel':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2.5L4.5 5.6v5.8c0 4.8 3.2 9.1 7.5 10.1 4.3-1 7.5-5.3 7.5-10.1V5.6L12 2.5z" fill="#0078D4" />
          <path d="M12 5.2v13.6c2.9-.9 5-4 5-7.4V7.3L12 5.2z" fill="#50E6FF" />
        </svg>
      );
    case 'oracle':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2.5" y="7" width="19" height="10" rx="5" fill="none" stroke="#C74634" strokeWidth="2.6" />
        </svg>
      );
    case 'postman':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#FF6C37" />
          <path d="M8.5 15.5l7-7M12 8.5h3.5V12" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );
    case 'cisco':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <g stroke="#049FD9" strokeWidth="2" strokeLinecap="round">
            <line x1="4" y1="11" x2="4" y2="14" />
            <line x1="8" y1="8" x2="8" y2="15" />
            <line x1="12" y1="5.5" x2="12" y2="16.5" />
            <line x1="16" y1="8" x2="16" y2="15" />
            <line x1="20" y1="11" x2="20" y2="14" />
          </g>
        </svg>
      );
    case 'arduino':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <rect width="24" height="24" rx="12" fill="#00979D" />
          <path d="M6.5 12c0-2 1.5-3.2 3-3.2 2 0 3.2 3.2 5 3.2 1.5 0 3-1.2 3-3.2M6.5 12c0 2 1.5 3.2 3 3.2 2 0 3.2-3.2 5-3.2 1.5 0 3 1.2 3 3.2" stroke="#FFFFFF" strokeWidth="1.6" fill="none" />
        </svg>
      );
    case 'terraform':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <polygon points="4,4 9.5,7.2 9.5,13.5 4,10.3" fill="#7B42BC" />
          <polygon points="10.5,7.8 16,11 16,17.3 10.5,14.1" fill="#7B42BC" />
          <polygon points="17,7.8 22,5 22,11.3 17,14.1" fill="#5C4EE5" />
          <polygon points="10.5,15.2 16,18.4 16,22 10.5,18.8" fill="#7B42BC" />
        </svg>
      );
    case 'githubactions':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#2088FF" />
          <polygon points="10,8 16.5,12 10,16" fill="#FFFFFF" />
        </svg>
      );
    case 'jenkins':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#D33833" />
          <text x="12" y="15.5" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="Inter, sans-serif">
            J
          </text>
        </svg>
      );
    case 'react':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#0EA5E9" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" fill="none" stroke="#0EA5E9" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" fill="none" stroke="#0EA5E9" strokeWidth="1.4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" fill="none" stroke="#0EA5E9" strokeWidth="1.4" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'vue':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <polygon points="2.5,4.5 12,20.5 21.5,4.5 17.8,4.5 12,14.2 6.2,4.5" fill="#41B883" />
          <polygon points="6.2,4.5 12,14.2 17.8,4.5 14.5,4.5 12,8.8 9.5,4.5" fill="#35495E" />
        </svg>
      );
    case 'typescript':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <rect width="24" height="24" rx="4" fill="#3178C6" />
          <text x="12" y="16" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="Inter, sans-serif">
            TS
          </text>
        </svg>
      );
    case 'javascript':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <rect width="24" height="24" rx="4" fill="#F7DF1E" />
          <text x="12" y="16" textAnchor="middle" fill="#111827" fontSize="10" fontWeight="700" fontFamily="Inter, sans-serif">
            JS
          </text>
        </svg>
      );
    case 'python':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <rect x="4" y="3" width="10" height="9" rx="3" fill="#3776AB" />
          <rect x="10" y="12" width="10" height="9" rx="3" fill="#FFD43B" />
          <circle cx="8" cy="6.5" r="1" fill="#FFFFFF" />
          <circle cx="16" cy="17.5" r="1" fill="#111827" />
        </svg>
      );
    case 'csharp':
    case 'dotnet':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <rect width="24" height="24" rx="4" fill="#512BD4" />
          <text x="12" y="15.8" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="700" fontFamily="Inter, sans-serif">
            {key === 'csharp' ? 'C#' : '.NET'}
          </text>
        </svg>
      );
    case 'java':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <rect width="24" height="24" rx="4" fill="#EA580C" />
          <text x="12" y="15.5" textAnchor="middle" fill="#FFFFFF" fontSize="7.2" fontWeight="700" fontFamily="Inter, sans-serif">
            Java
          </text>
        </svg>
      );
    case 'kotlin':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <polygon points="3,3 21,3 12,12 21,21 3,21" fill="#7F52FF" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <polygon points="12,2.5 20.5,7.3 20.5,16.7 12,21.5 3.5,16.7 3.5,7.3" fill="#339933" />
          <text x="12" y="14.8" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontWeight="700" fontFamily="Inter, sans-serif">
            JS
          </text>
        </svg>
      );
    case 'postgresql':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <rect width="24" height="24" rx="4" fill="#336791" />
          <text x="12" y="15.5" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700" fontFamily="Inter, sans-serif">
            PG
          </text>
        </svg>
      );
    case 'firebase':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <polygon points="5,18.5 8,4.5 12.2,11.5" fill="#FFA000" />
          <polygon points="5,18.5 15.8,8 19,18.5 12,22" fill="#FFCA28" />
        </svg>
      );
    case 'windows':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="3" width="8.3" height="8.3" fill="#0078D4" />
          <rect x="12.7" y="3" width="8.3" height="8.3" fill="#0078D4" />
          <rect x="3" y="12.7" width="8.3" height="8.3" fill="#0078D4" />
          <rect x="12.7" y="12.7" width="8.3" height="8.3" fill="#0078D4" />
        </svg>
      );
    case 'linux':
      return <Terminal size={size} strokeWidth={1.8} color="#334155" aria-hidden="true" />;
    case 'git':
      return <GitBranch size={size} strokeWidth={1.8} color="#F05032" aria-hidden="true" />;
    case 'sonarqube':
      return <Shield size={size} strokeWidth={1.8} color="#1D4ED8" aria-hidden="true" />;
    case 'vscode':
      return <Code2 size={size} strokeWidth={1.8} color="#007ACC" aria-hidden="true" />;
    case 'terminal':
      return <Terminal size={size} strokeWidth={1.8} color="#334155" aria-hidden="true" />;
    case 'cloud':
      return <Cloud size={size} strokeWidth={1.8} color="#1D4ED8" aria-hidden="true" />;
    case 'database':
      return <Database size={size} strokeWidth={1.8} color="#334155" aria-hidden="true" />;
    case 'lock':
      return <Lock size={size} strokeWidth={1.8} color="#334155" aria-hidden="true" />;
    case 'monitor':
      return <Monitor size={size} strokeWidth={1.8} color="#334155" aria-hidden="true" />;
    case 'cpu':
      return <Cpu size={size} strokeWidth={1.8} color="#334155" aria-hidden="true" />;
    default:
      return <Globe size={size} strokeWidth={1.7} color="#64748b" aria-hidden="true" />;
  }
};
