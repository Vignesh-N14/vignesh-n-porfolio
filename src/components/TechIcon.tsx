import React from 'react';
import {
  Bluetooth,
  Code2,
  Cpu,
  Database,
  FileSpreadsheet,
  FileText,
  Layers,
  MonitorSmartphone,
  Palette,
  Presentation,
  Server,
  Terminal,
  Wifi,
} from 'lucide-react';

interface TechIconProps {
  iconKey: string;
  className?: string;
}

export const TechIcon: React.FC<TechIconProps> = ({ iconKey, className = 'w-5 h-5' }) => {
  switch (iconKey) {
    case 'html':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4 3l1.45 16.2L12 21l6.55-1.8L20 3H4z"
            stroke="#F36B3B"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M8 8h8l-.4 3.5H8.5l.3 3.3 3.2.9 3.2-.9.25-2.3"
            stroke="var(--text-primary)"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'css':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4 3l1.45 16.2L12 21l6.55-1.8L20 3H4z"
            stroke="var(--text-primary)"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M8 8h8l-.5 3.5H9.5m5.6 0l-.4 3.6-2.7.8-2.7-.8-.15-1.6"
            stroke="var(--svg-muted)"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'bootstrap':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect
            x="3.5"
            y="4"
            width="17"
            height="16"
            rx="4"
            stroke="var(--text-primary)"
            strokeWidth="1.75"
          />
          <path
            d="M9.5 8h3.3a2 2 0 010 4H9.5V8zm0 4h3.7a2.1 2.1 0 010 4.2H9.5V12z"
            stroke="#F36B3B"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect
            x="3.5"
            y="3.5"
            width="17"
            height="17"
            rx="3"
            stroke="var(--text-primary)"
            strokeWidth="1.75"
          />
          <path
            d="M10.5 10.5v4.8a1.7 1.7 0 01-3 1.1M17.2 11.4c-.4-.7-1.1-1-1.9-1-1 0-1.8.6-1.8 1.4 0 .9.7 1.3 1.9 1.7 1.2.4 2 .9 2 2 0 1-.9 1.7-2.2 1.7-1.1 0-1.9-.4-2.4-1.2"
            stroke="#F36B3B"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 3.5c-3.2 0-3.5 1.4-3.5 3v1.8h4.5v1H6.5C4.6 9.3 3.5 10.6 3.5 12.8c0 2.1 1 3.4 2.8 3.4h1.7v-2c0-1.6 1.3-2.9 3-2.9h4.2c1.4 0 2.3-1 2.3-2.4V6.5c0-1.6-1.2-3-5.5-3z"
            stroke="var(--text-primary)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M12 20.5c3.2 0 3.5-1.4 3.5-3v-1.8H11v-1h6.5c1.9 0 3-1.3 3-3.5 0-2.1-1-3.4-2.8-3.4H16v2c0 1.6-1.3 2.9-3 2.9H8.8c-1.4 0-2.3 1-2.3 2.4v2.4c0 1.6 1.2 3 5.5 3z"
            stroke="#F36B3B"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="1.8" fill="#F36B3B" />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            stroke="var(--text-primary)"
            strokeWidth="1.5"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(60 12 12)"
            stroke="var(--text-primary)"
            strokeWidth="1.5"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(120 12 12)"
            stroke="var(--text-primary)"
            strokeWidth="1.5"
          />
        </svg>
      );
    case 'nodejs':
      return <Server className={`${className} text-[var(--text-primary)]`} aria-hidden="true" />;
    case 'django':
      return <Layers className={`${className} text-[#F36B3B]`} aria-hidden="true" />;
    case 'drf':
      return <Code2 className={`${className} text-[var(--text-primary)]`} aria-hidden="true" />;
    case 'sqlite':
      return <Database className={`${className} text-[var(--svg-muted)]`} aria-hidden="true" />;
    case 'vscode':
      return <Terminal className={`${className} text-[var(--text-primary)]`} aria-hidden="true" />;
    case 'word':
      return <FileText className={`${className} text-[var(--text-primary)]`} aria-hidden="true" />;
    case 'excel':
      return <FileSpreadsheet className={`${className} text-[var(--svg-muted)]`} aria-hidden="true" />;
    case 'powerpoint':
      return <Presentation className={`${className} text-[#F36B3B]`} aria-hidden="true" />;
    case 'canva':
      return <Palette className={`${className} text-[var(--text-primary)]`} aria-hidden="true" />;
    case 'java':
      return <Code2 className={`${className} text-[#F36B3B]`} aria-hidden="true" />;
    case 'android':
      return <MonitorSmartphone className={`${className} text-[var(--text-primary)]`} aria-hidden="true" />;
    case 'wifi':
      return <Wifi className={`${className} text-[#F36B3B]`} aria-hidden="true" />;
    case 'bluetooth':
      return <Bluetooth className={`${className} text-[var(--text-primary)]`} aria-hidden="true" />;
    case 'sockets':
      return <Cpu className={`${className} text-[var(--svg-muted)]`} aria-hidden="true" />;
    default:
      return <Code2 className={`${className} text-[var(--text-primary)]`} aria-hidden="true" />;
  }
};
