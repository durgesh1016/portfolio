import {
  Code2,
  Database,
  Cpu,
  Network,
  Layers,
  Terminal,
  GitBranch,
  Github,
  Send,
  FileCode2,
  Server,
  HardDrive,
} from 'lucide-react';

/**
 * Recognizable custom SVG marks and Lucide icons for technical skills.
 */
export default function TechIcon({ iconKey, className = 'w-5 h-5' }) {
  switch (iconKey) {
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v1.9h3.9v.6H6.5S4 6 4 9.9c0 3.9 2.2 3.8 2.2 3.8h1.3v-1.8s-.1-2.2 2.2-2.2h3.8s2.1 0 2.1-2V4.1S16 2 11.9 2Zm-2.1 1.2a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4Z"
            fill="#38BDF8"
          />
          <path
            d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8v-1.9H12v-.6h5.5s2.5.3 2.5-3.6c0-3.9-2.2-3.8-2.2-3.8h-1.3v1.8s.1 2.2-2.2 2.2h-3.8s-2.1 0-2.1 2v3.6S8 22 12.1 22Zm2.1-1.2a.7.7 0 1 1 0-1.4.7.7 0 0 1 0 1.4Z"
            fill="#FACC15"
          />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#FACC15" />
          <path
            d="M10.8 16.6c0 1.5-.9 2.2-2.2 2.2-.9 0-1.5-.4-1.9-1.1l1.2-.8c.2.4.4.6.8.6.4 0 .6-.2.6-.9V11h1.5v5.6Zm4.2 2.2c-1.4 0-2.4-.7-2.8-1.6l1.3-.8c.3.5.8.9 1.5.9.7 0 1.1-.3 1.1-.8 0-.5-.4-.7-1.2-1.1l-.4-.2c-1.2-.5-2-1.1-2-2.4 0-1.2.9-2.1 2.4-2.1 1 0 1.8.4 2.3 1.3l-1.2.8c-.3-.5-.6-.7-1.1-.7-.5 0-.8.3-.8.7 0 .5.3.7 1.1 1l.4.2c1.4.6 2.2 1.2 2.2 2.5 0 1.4-1.1 2.3-2.8 2.3Z"
            fill="#0F172A"
          />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#22D3EE" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#22D3EE" strokeWidth="1.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke="#22D3EE"
            strokeWidth="1.5"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke="#22D3EE"
            strokeWidth="1.5"
          />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.4 10.85 14.53 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.6 7.15 14.47 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.4 16.85 9.53 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.6 13.15 9.47 12 7 12Z"
            fill="#38BDF8"
          />
        </svg>
      );
    case 'html':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M4 3h16l-1.5 15.8L12 21l-6.5-2.2L4 3Z" fill="#F97316" />
          <path d="M12 4.7v14.6l5-1.6L18.2 4.7H12Z" fill="#FB923C" />
          <path d="M7.5 8h9l-.3 2.2H9.9l.2 2.1h5.8l-.6 5-3.3 1-3.3-1-.2-2.4h2.1l.1 1 1.3.4 1.4-.4.2-2.4H8.1L7.5 8Z" fill="#FFFFFF" />
        </svg>
      );
    case 'css':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M4 3h16l-1.5 15.8L12 21l-6.5-2.2L4 3Z" fill="#2563EB" />
          <path d="M12 4.7v14.6l5-1.6L18.2 4.7H12Z" fill="#3B82F6" />
          <path d="M7.5 8h9l-.3 2.2H11l-.1 1.9h5l-.5 5.2-3.4 1-3.4-1-.2-2.3h2.1l.1.9 1.4.4 1.4-.4.2-2.5H8.5L8.2 10.2h6.1l.1-.2H7.7L7.5 8Z" fill="#FFFFFF" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 2.5 20 7v10l-8 4.5L4 17V7l8-4.5Z"
            fill="#16A34A"
            fillOpacity="0.2"
            stroke="#4ADE80"
            strokeWidth="1.6"
          />
          <text
            x="12"
            y="14.5"
            textAnchor="middle"
            fontSize="7"
            fontWeight="700"
            fill="#4ADE80"
            fontFamily="monospace"
          >
            JS
          </text>
        </svg>
      );
    case 'mongodb':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 2.5c2.8 3.2 4.5 6.4 4.5 9.8 0 3.7-1.9 6.6-4.5 8.7-2.6-2.1-4.5-5-4.5-8.7 0-3.4 1.7-6.6 4.5-9.8Z"
            fill="#22C55E"
            fillOpacity="0.85"
          />
          <path d="M12 7v14.5" stroke="#DCFCE7" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case 'java':
      return <Terminal className={`${className} text-orange-400`} aria-hidden="true" />;
    case 'c':
      return <FileCode2 className={`${className} text-blue-400`} aria-hidden="true" />;
    case 'sql':
      return <Database className={`${className} text-cyan-400`} aria-hidden="true" />;
    case 'express':
      return <Server className={`${className} text-slate-300`} aria-hidden="true" />;
    case 'mysql':
      return <Database className={`${className} text-sky-400`} aria-hidden="true" />;
    case 'git':
      return <GitBranch className={`${className} text-orange-400`} aria-hidden="true" />;
    case 'github':
      return <Github className={`${className} text-slate-100`} aria-hidden="true" />;
    case 'vscode':
      return <Code2 className={`${className} text-blue-400`} aria-hidden="true" />;
    case 'postman':
      return <Send className={`${className} text-orange-400`} aria-hidden="true" />;
    case 'dsa':
      return <Layers className={`${className} text-purple-400`} aria-hidden="true" />;
    case 'dbms':
      return <Database className={`${className} text-cyan-400`} aria-hidden="true" />;
    case 'oop':
      return <Code2 className={`${className} text-indigo-400`} aria-hidden="true" />;
    case 'os':
      return <HardDrive className={`${className} text-emerald-400`} aria-hidden="true" />;
    case 'cn':
      return <Network className={`${className} text-sky-400`} aria-hidden="true" />;
    default:
      return <Cpu className={`${className} text-cyan-400`} aria-hidden="true" />;
  }
}
