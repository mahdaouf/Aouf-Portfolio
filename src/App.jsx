import React, { useState, useEffect, useRef } from 'react';
import {
  Terminal,
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  X,
  ChevronRight,
  Menu,
  Briefcase,
  Award,
  Copy,
  Check,
  Cloud,
  GraduationCap,
  IdCard,
  Minimize2,
  Maximize2,
  Bot,
  Container,
  Camera,
  ArrowUpRight,
  Activity,
  Cpu,
  Layers,
  Sparkles,
  RotateCw,
  Play,
  Pause,
  ChevronDown,
  ShieldCheck,
  Sparkle,
  Upload,
  Plus,
  Image as ImageIcon,
  ZoomIn,
  Lock,
  Unlock,
  Server
} from 'lucide-react';
import * as THREE from 'three';

// ============================================================================
// PORTFOLIO DATA & CONSTANTS
// ============================================================================

const PROFILE = {
  fullName: 'Ibrahim Mahammed Aouf',
  upperName: 'IBRAHIM MAHAMMED AOUF',
  shortName: 'I. M. AOUF',
  role: 'DevOps & AI Engineer',
  statusBadge: 'OPEN FOR WORK • IMMEDIATE JOINER',
  shortLocation: 'Sharjah, UAE',
  location: 'Muwaeilah, Commercial Street, Sharjah, UAE',
  visaStatus: 'Visit Visa',
  email: 'Mahdaouf123@gmail.com',
  phone: '+971 582635345',
  educationShort: 'B.Tech CSE • NMAMIT',
  educationFull:
    'Bachelor of Technology in Computer Science & Engineering from Nitte Mahalinga Adyanthaya Memorial Institute of Technology (NMAMIT), India (Aug 2022 – May 2026). Focused on cloud architecture, distributed systems, and machine learning.',
  summary:
    'DevOps & AI Engineer with hands-on experience in AWS, Terraform, Jenkins, Docker, Kubernetes, and AI-assisted automation. Skilled in provisioning Infrastructure as Code, architecting resilient CI/CD pipelines, securing container workloads, and integrating LLM/ML pipelines to accelerate delivery and system reliability.'
};

const THEMES = {
  cyan: {
    name: 'AWS Cyan',
    dot: 'bg-cyan-400',
    primary: 0x22d3ee,
    secondary: 0x38bdf8,
    accent: 0x6366f1
  },
  indigo: {
    name: 'K8s Indigo',
    dot: 'bg-indigo-400',
    primary: 0x818cf8,
    secondary: 0xa78bfa,
    accent: 0x22d3ee
  },
  emerald: {
    name: 'AI Emerald',
    dot: 'bg-emerald-400',
    primary: 0x34d399,
    secondary: 0x2dd4bf,
    accent: 0x38bdf8
  }
};

const HERO_TECH_SYMBOLS = [
  {
    name: 'AWS Cloud',
    color: 'border-amber-400/30 bg-amber-500/10 text-amber-200',
    icon: <Cloud className="w-3.5 h-3.5 text-amber-300" />
  },
  {
    name: 'Docker',
    color: 'border-sky-400/30 bg-sky-500/10 text-sky-200',
    icon: <Container className="w-3.5 h-3.5 text-sky-300" />
  },
  {
    name: 'Kubernetes',
    color: 'border-indigo-400/30 bg-indigo-500/10 text-indigo-200',
    icon: <Layers className="w-3.5 h-3.5 text-indigo-300" />
  },
  {
    name: 'Terraform IaC',
    color: 'border-purple-400/30 bg-purple-500/10 text-purple-200',
    icon: <Cpu className="w-3.5 h-3.5 text-purple-300" />
  },
  {
    name: 'Jenkins & GitLab CI',
    color: 'border-cyan-400/30 bg-cyan-500/10 text-cyan-200',
    icon: <RotateCw className="w-3.5 h-3.5 text-cyan-300" />
  },
  {
    name: 'Prometheus & Grafana',
    color: 'border-orange-400/30 bg-orange-500/10 text-orange-200',
    icon: <Activity className="w-3.5 h-3.5 text-orange-300" />
  },
  {
    name: 'Linux & Bash',
    color: 'border-slate-400/30 bg-slate-500/10 text-slate-200',
    icon: <Terminal className="w-3.5 h-3.5 text-slate-300" />
  },
  {
    name: 'Generative AI & LLMs',
    color: 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200',
    icon: <Bot className="w-3.5 h-3.5 text-emerald-300" />
  }
];

const FLOATING_TECH_ITEMS = [
  // Frontend
  {
    id: 'html5',
    name: 'HTML5',
    category: 'Frontend',
    bg: '#e14e26',
    renderGlyph: () => (
      <svg viewBox="0 0 40 40" className="w-12 h-12">
        <path
          fill="#ffffff"
          d="M11 8.5h18v4.3H15.4l.4 4.4h12.6l-1.1 11.7L20 31.3l-7.3-2.4-.5-5.7h4.3l.3 2.8 3.2.9 3.2-.9.4-4.5H11.8L11 8.5z"
        />
      </svg>
    )
  },
  {
    id: 'css3',
    name: 'CSS3',
    category: 'Frontend',
    bg: '#0277bd',
    renderGlyph: () => (
      <svg viewBox="0 0 40 40" className="w-12 h-12">
        <path
          fill="#ffffff"
          d="M11 8.5h18l-.4 4.3H11.4L11 8.5zm.8 8.7h16.4l-.4 4.3h-6.6v3.9h6.2l-.6 6.2L20 31.3l-7.3-2.4-.5-5.7h4.3l.3 2.8 3.2.9 3.2-.9.3-3.2H12.2l-.4-4.4z"
        />
      </svg>
    )
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'Frontend',
    bg: '#232732',
    renderGlyph: () => (
      <svg viewBox="0 0 40 40" className="w-12 h-12">
        <path
          fill="#38bdf8"
          d="M20 11.5c-4 0-6.5 2-7.5 6 1.5-2 3.25-2.75 5.25-2.25 1.14.28 1.96 1.11 2.86 2.02C22.08 18.76 23.78 20.5 27.5 20.5c4 0 6.5-2 7.5-6-1.5 2-3.25 2.75-5.25 2.25-1.14-.28-1.96-1.11-2.86-2.02C25.42 13.24 23.72 11.5 20 11.5zM12.5 20.5c-4 0-6.5 2-7.5 6 1.5-2 3.25-2.75 5.25-2.25 1.14.28 1.96 1.11 2.86 2.02C14.58 27.76 16.28 29.5 20 29.5c4 0 6.5-2 7.5-6-1.5 2-3.25 2.75-5.25 2.25-1.14-.28-1.96-1.11-2.86-2.02C17.92 22.24 16.22 20.5 12.5 20.5z"
        />
      </svg>
    )
  },
  {
    id: 'bootstrap',
    name: 'Bootstrap',
    category: 'Frontend',
    bg: '#7911f5',
    renderGlyph: () => (
      <span className="text-white font-semibold text-4xl leading-none select-none font-sans">
        B
      </span>
    )
  },
  {
    id: 'react',
    name: 'React',
    category: 'Frontend',
    bg: '#232732',
    renderGlyph: () => (
      <svg viewBox="0 0 40 40" className="w-12 h-12">
        <circle cx="20" cy="20" r="2.7" fill="#00d8ff" />
        <g fill="none" stroke="#00d8ff" strokeWidth="1.75">
          <ellipse cx="20" cy="20" rx="14.5" ry="5.5" />
          <ellipse cx="20" cy="20" rx="14.5" ry="5.5" transform="rotate(60 20 20)" />
          <ellipse cx="20" cy="20" rx="14.5" ry="5.5" transform="rotate(120 20 20)" />
        </g>
      </svg>
    )
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'Frontend',
    bg: '#232732',
    renderGlyph: () => (
      <svg viewBox="0 0 40 40" className="w-12 h-12">
        <circle cx="20" cy="20" r="15" fill="#ffffff" />
        <path
          d="M14.5 26.5V13.5l13.4 17.2"
          fill="none"
          stroke="#232732"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path d="M25.5 13.5v9.8" stroke="#232732" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    )
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Frontend',
    bg: '#eed94c',
    renderGlyph: () => (
      <div className="w-full h-full flex items-end justify-end p-2.5 select-none">
        <span className="text-[#232732] font-extrabold text-2xl tracking-tighter leading-none">
          JS
        </span>
      </div>
    )
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Frontend',
    bg: '#007acc',
    renderGlyph: () => (
      <div className="w-full h-full flex items-end justify-end p-2.5 select-none">
        <span className="text-white font-extrabold text-2xl tracking-tighter leading-none">
          TS
        </span>
      </div>
    )
  },

  // Backend & Data
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'Backend & Data',
    bg: '#232732',
    renderGlyph: () => (
      <svg viewBox="0 0 40 40" className="w-12 h-12">
        <polygon
          points="20,6.5 31.8,13.2 31.8,26.8 20,33.5 8.2,26.8 8.2,13.2"
          fill="none"
          stroke="#6cc24a"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <text
          x="20"
          y="24"
          textAnchor="middle"
          fill="#6cc24a"
          fontSize="12"
          fontWeight="800"
          fontFamily="sans-serif"
        >
          JS
        </text>
      </svg>
    )
  },
  {
    id: 'express',
    name: 'Express.js',
    category: 'Backend & Data',
    bg: '#232732',
    renderGlyph: () => (
      <span className="text-white font-extralight text-[34px] tracking-tight leading-none select-none font-sans">
        ex
      </span>
    )
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Backend & Data',
    bg: '#232732',
    renderGlyph: () => (
      <svg viewBox="0 0 40 40" className="w-12 h-12">
        <path
          fill="#387eb8"
          d="M19.8 6.5c-5.4 0-5.1 2.3-5.1 2.3v2.5h5.2v.8h-7.3S9 11.7 9 17.2c0 5.5 3.1 5.3 3.1 5.3h1.8v-2.6s-.1-3 3-3h5.1s2.9.1 2.9-2.8V9.4s.4-2.9-5.1-2.9zm-2.8 1.7c.5 0 1 .4 1 1s-.4 1-1 1-1-.4-1-1 .4-1 1-1z"
        />
        <path
          fill="#ffe052"
          d="M20.2 33.5c5.4 0 5.1-2.3 5.1-2.3v-2.5h-5.2v-.8h7.3s3.6.4 3.6-5.1c0-5.5-3.1-5.3-3.1-5.3h-1.8v2.6s.1 3-3 3h-5.1s-2.9-.1-2.9 2.8v4.7s-.4 2.9 5.1 2.9zm2.8-1.7c-.5 0-1-.4-1-1s.4-1 1-1 1 .4 1 1-.4 1-1 1z"
        />
      </svg>
    )
  },
  {
    id: 'java',
    name: 'Java',
    category: 'Backend & Data',
    bg: '#232732',
    renderGlyph: () => (
      <svg viewBox="0 0 40 40" className="w-12 h-12">
        <path
          d="M19.5 17.5c2.2-2.5-2.2-4.6 1.4-8.2M22.8 18c1.6-2-1.6-3.6 1-6.5"
          fill="none"
          stroke="#f89820"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <path
          d="M14.5 21.5c3.5.9 9.5.9 12 0M15.2 24.4c3 .7 8 .7 10.5 0M13 27.6c4.2 1.3 11.5 1.3 15 0M10.5 30.8c5.5 1.8 15 1.8 20 0"
          fill="none"
          stroke="#e2e8f0"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M26.5 20.5h2.6a2.3 2.3 0 010 4.6h-2.6"
          fill="none"
          stroke="#e2e8f0"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
    )
  },
  {
    id: 'cpp',
    name: 'C++',
    category: 'Backend & Data',
    bg: '#00599c',
    renderGlyph: () => (
      <div className="flex items-center justify-center leading-none select-none text-white">
        <span className="font-black text-3xl tracking-tight">C</span>
        <span className="font-extrabold text-sm ml-0.5 tracking-tighter">++</span>
      </div>
    )
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'Backend & Data',
    bg: '#012b20',
    renderGlyph: () => (
      <svg viewBox="0 0 40 40" className="w-12 h-12">
        <path
          fill="#58aa50"
          d="M20 6.5c-4.4 5.2-6.2 10-6.2 14.8 0 5 2.9 8.7 5.6 10.8l.6 2.9V6.5z"
        />
        <path
          fill="#41943d"
          d="M20 6.5c4.4 5.2 6.2 10 6.2 14.8 0 5-2.9 8.7-5.6 10.8l-.6 2.9V6.5z"
        />
      </svg>
    )
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Backend & Data',
    bg: '#232732',
    renderGlyph: () => (
      <svg viewBox="0 0 40 40" className="w-12 h-12">
        <path
          fill="none"
          stroke="#ffffff"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.5 11.5c3.2 1.8 4.4 5.2 4.3 9.2-.1 4.2 3.1 7.6 7.5 8.5l2.2 2.4.7-2.7c2.3-.5 4-1.8 4.8-3.6l2.6-.5-2-1.9c-.4-3.8-3.4-6.9-7.4-7.4-2.1-2.5-5.3-4.1-9.2-4.4l-3.5.4z"
        />
        <path
          d="M16.5 17.5c1.8 1 2.8 2.6 3.2 4.5"
          fill="none"
          stroke="#ffffff"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="24.5" cy="19.5" r="1.1" fill="#ffffff" />
      </svg>
    )
  },
  {
    id: 'firebase',
    name: 'Firebase',
    category: 'Backend & Data',
    bg: '#232732',
    renderGlyph: () => (
      <svg viewBox="0 0 40 40" className="w-12 h-12">
        <polygon points="11,28 14.8,8.5 20.5,18.5" fill="#ffa000" />
        <polygon points="11,28 24.8,13.5 29,28 20,33" fill="#ffca28" />
        <polygon points="11,28 20,18.5 29,28 20,33" fill="#f57c00" opacity="0.65" />
      </svg>
    )
  },

  // Cloud, DevOps & Tools
  {
    id: 'aws',
    name: 'AWS Cloud',
    category: 'Cloud, DevOps & Tools',
    bg: '#232732',
    renderGlyph: () => (
      <div className="flex flex-col items-center justify-center leading-none">
        <span className="text-white font-bold text-base tracking-tight">aws</span>
        <svg viewBox="0 0 36 12" className="w-9 h-3 mt-0.5">
          <path
            d="M3 3 Q18 11 32 3.5"
            fill="none"
            stroke="#ff9900"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M28.5 2 L33 3.5 L30.2 7.5"
            fill="none"
            stroke="#ff9900"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>
    )
  },
  {
    id: 'docker',
    name: 'Docker',
    category: 'Cloud, DevOps & Tools',
    bg: '#1d9bf0',
    renderGlyph: () => (
      <svg viewBox="0 0 40 40" className="w-12 h-12">
        <g fill="#ffffff">
          <rect x="11" y="17" width="3.4" height="3" rx="0.4" />
          <rect x="15" y="17" width="3.4" height="3" rx="0.4" />
          <rect x="19" y="17" width="3.4" height="3" rx="0.4" />
          <rect x="23" y="17" width="3.4" height="3" rx="0.4" />
          <rect x="15" y="13.4" width="3.4" height="3" rx="0.4" />
          <rect x="19" y="13.4" width="3.4" height="3" rx="0.4" />
          <rect x="23" y="13.4" width="3.4" height="3" rx="0.4" />
          <rect x="23" y="9.8" width="3.4" height="3" rx="0.4" />
          <path d="M8.5 21.3h19.5c1.5 0 2.8-.9 3.4-2.1.9.5 2 .5 2.8 0-.4 1.8-1.8 3.1-3.4 3.5-1.8 4.8-6.4 7.3-12.2 7.3-6.4 0-10.5-3.4-10.1-8.7z" />
        </g>
      </svg>
    )
  },
  {
    id: 'git',
    name: 'Git',
    category: 'Cloud, DevOps & Tools',
    bg: '#f05032',
    renderGlyph: () => (
      <svg viewBox="0 0 40 40" className="w-12 h-12">
        <rect
          x="10.5"
          y="10.5"
          width="19"
          height="19"
          rx="3"
          transform="rotate(45 20 20)"
          fill="#ffffff"
        />
        <circle cx="20" cy="15.2" r="2.1" fill="#f05032" />
        <circle cx="20" cy="24.8" r="2.1" fill="#f05032" />
        <circle cx="24.8" cy="20" r="2.1" fill="#f05032" />
        <path d="M20 15.2v9.6M20 15.2l4.8 4.8" stroke="#f05032" strokeWidth="2.1" />
      </svg>
    )
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Cloud, DevOps & Tools',
    bg: '#232732',
    renderGlyph: () => (
      <svg viewBox="0 0 40 40" className="w-12 h-12">
        <circle cx="20" cy="20" r="14.5" fill="#ffffff" />
        <path
          fill="#232732"
          fillRule="evenodd"
          clipRule="evenodd"
          d="M20 8.5c-6.35 0-11.5 5.15-11.5 11.5 0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.18-.02-2.14-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.98 10.98 0 015.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.55A11.51 11.51 0 0031.5 20c0-6.35-5.15-11.5-11.5-11.5z"
        />
      </svg>
    )
  },
  {
    id: 'linux',
    name: 'Linux',
    category: 'Cloud, DevOps & Tools',
    bg: '#232732',
    renderGlyph: () => (
      <svg viewBox="0 0 40 40" className="w-12 h-12">
        <path
          d="M12.2 18.2c-2.2 2.4-3.2 5.4-2.4 6.5.8 1 2.5-.6 3.5-2.5"
          fill="#0d0f14"
        />
        <path
          d="M27.8 18.2c2.2 2.4 3.2 5.4 2.4 6.5-.8 1-2.5-.6-3.5-2.5"
          fill="#0d0f14"
        />
        <ellipse cx="20" cy="22.5" rx="8" ry="9.8" fill="#0d0f14" />
        <circle cx="20" cy="12" r="5.6" fill="#0d0f14" />
        <ellipse cx="20" cy="23.5" rx="5.3" ry="7" fill="#ffffff" />
        <circle cx="18.2" cy="11" r="1.35" fill="#ffffff" />
        <circle cx="21.8" cy="11" r="1.35" fill="#ffffff" />
        <circle cx="18.4" cy="11.1" r="0.65" fill="#0d0f14" />
        <circle cx="21.6" cy="11.1" r="0.65" fill="#0d0f14" />
        <polygon points="16.5,13.6 23.5,13.6 20,16.8" fill="#f5b800" />
        <path
          d="M10.2 31.8c1.5-2.2 4.8-2.4 6.8-.5 1.4 1.3.4 2.8-2.2 2.9-2.5.1-5.6-.9-4.6-2.4z"
          fill="#f5b800"
        />
        <path
          d="M29.8 31.8c-1.5-2.2-4.8-2.4-6.8-.5-1.4 1.3-.4 2.8 2.2 2.9 2.5.1 5.6-.9 4.6-2.4z"
          fill="#f5b800"
        />
      </svg>
    )
  },
  {
    id: 'postman',
    name: 'Postman',
    category: 'Cloud, DevOps & Tools',
    bg: '#ff6c37',
    renderGlyph: () => (
      <svg viewBox="0 0 40 40" className="w-12 h-12">
        <g transform="rotate(-42 20 20)">
          <circle cx="28.2" cy="20" r="3" fill="#ffffff" />
          <path d="M14.5 17.2h9.5c1.2 0 2 1.1 2 2.8s-.8 2.8-2 2.8h-9.5z" fill="#ffffff" />
          <rect x="13" y="16.3" width="3.2" height="7.4" rx="1.2" fill="#ffffff" />
          <path d="M13 18.2L5.5 17.5M13 21.8L5.5 22.5" stroke="#ffffff" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M21.5 17.6L27.5 14" stroke="#ffffff" strokeWidth="2.1" strokeLinecap="round" />
        </g>
      </svg>
    )
  },
  {
    id: 'vscode',
    name: 'VS Code',
    category: 'Cloud, DevOps & Tools',
    bg: '#232732',
    renderGlyph: () => (
      <svg viewBox="0 0 40 40" className="w-12 h-12">
        <path
          fill="#24adf3"
          d="M27.2 8.2L15.4 19.6 10.2 15l-2.4 1.8L12.5 20l-4.7 3.2 2.4 1.8 5.2-4.6 11.8 11.4 4.3-2V10.2l-4.3-2zm0 6.1v11.4L20.4 20l6.8-5.7z"
        />
      </svg>
    )
  },
  {
    id: 'figma',
    name: 'Figma',
    category: 'Cloud, DevOps & Tools',
    bg: '#232732',
    renderGlyph: () => (
      <svg viewBox="0 0 40 40" className="w-12 h-12">
        <path d="M15.5 9h4.5v7.3h-4.5a3.65 3.65 0 010-7.3z" fill="#f24e1e" />
        <path d="M20 9h4.5a3.65 3.65 0 010 7.3H20V9z" fill="#ff7262" />
        <path d="M15.5 16.3H20v7.3h-4.5a3.65 3.65 0 010-7.3z" fill="#a259ff" />
        <circle cx="23.65" cy="19.95" r="3.65" fill="#1abcfe" />
        <path d="M15.5 23.6H20v3.65a3.65 3.65 0 11-4.5-3.65z" fill="#0acf83" />
      </svg>
    )
  }
];

const EXPERIENCE_ITEMS = [
  {
    id: 'exp-marvix',
    role: 'Build and Release Engineer',
    company: 'Marvix Solutions',
    location: 'Hyderabad, India',
    period: 'May 2025 — Aug 2026',
    defaultImage: 'experience/marvix-solutions.jpg',
    bullets: [
      'Built and maintained automated CI/CD pipelines for application builds, automated testing, and multi-environment deployments.',
      'Provisioned and updated scalable AWS infrastructure using modular Terraform configurations.',
      'Packaged containerized microservices with Docker, pushed versioned images to Amazon ECR, and deployed to Kubernetes.',
      'Monitored production workloads with CloudWatch and collaborated across Dev and QA teams to resolve release issues rapidly.',
      'Managed secrets and configuration securely using AWS Secrets Manager, Parameter Store, and least-privilege IAM policies.'
    ]
  }
];

const PROJECTS = [
  {
    id: 'ethical-ai',
    filterTag: 'AI & MLOps',
    category: 'AI & Explainable ML',
    title: 'Ensuring Ethical AI: Evaluation & Monitoring Framework',
    tagline: 'IEEE P7000-aligned AI compliance & explainability engine',
    metric: '93.6% Accuracy • <250ms Latency',
    description:
      'Developed an AI-powered ethical product assessment framework aligned with IEEE P7000 standards to evaluate fairness, transparency, accountability, and privacy across AI applications.',
    highlights: [
      'Implemented a weighted ensemble integrating XGBoost, Random Forest, DistilBERT, and Logistic Regression.',
      'Applied SHAP, LIME, and Accumulated Local Effects (ALE) for human-readable explainable evaluation reports.',
      'Processed the EthicalBench-1K dataset using TF-IDF, contextual embeddings, and feature engineering.',
      'Achieved 93.6% classification accuracy with inference latency under 250 milliseconds.'
    ],
    tech: ['Python', 'DistilBERT', 'XGBoost', 'SHAP & LIME', 'IEEE P7000', 'NLP']
  },
  {
    id: 'aws-k8s-cicd',
    filterTag: 'Cloud & DevOps',
    category: 'Cloud & Kubernetes Automation',
    title: 'Automated AWS Infrastructure & Kubernetes Deployment',
    tagline: 'End-to-end Terraform IaC, Jenkins CI/CD & zero-downtime K8s rollout',
    metric: 'Zero-Downtime Rolling Deployments',
    description:
      'Provisioned production-grade AWS VPC networking with Terraform and engineered an automated Jenkins CI/CD pipeline to build, scan, containerize, and deploy applications onto Kubernetes.',
    highlights: [
      'Provisioned modular AWS VPC, subnets, security groups, and IAM least-privilege roles via Terraform.',
      'Built a multi-stage Jenkins CI/CD pipeline pushing versioned Docker images to Amazon ECR.',
      'Deployed workloads on Kubernetes with readiness/liveness probes, rolling updates, and automated rollback.',
      'Secured runtime secrets in AWS Secrets Manager and configuration in SSM Parameter Store.'
    ],
    tech: ['AWS', 'Terraform', 'Kubernetes', 'Docker', 'Jenkins', 'Amazon ECR', 'IAM']
  },
  {
    id: 'aws-ec2-monitoring',
    filterTag: 'Observability & IaC',
    category: 'Cloud Observability & Alerting',
    title: 'AWS EC2 Proactive Monitoring & Automated Email Alerts',
    tagline: 'Declarative CloudWatch telemetry & SNS incident notification pipeline',
    metric: '100% Automated Threshold Alerting',
    description:
      'Defined declarative Amazon CloudWatch alarms and SNS notification topics in Terraform to continuously monitor EC2 compute utilization and trigger real-time incident alerts.',
    highlights: [
      'Codified CloudWatch CPU utilization thresholds and evaluation periods using Terraform IaC.',
      'Integrated Amazon SNS topics and subscriptions for instant email alerting on sustained spikes.',
      'Validated alarm state transitions and authored operational runbooks for alert troubleshooting.'
    ],
    tech: ['Terraform', 'AWS CloudWatch', 'Amazon SNS', 'EC2', 'Shell Scripting']
  }
];

const SKILL_GROUPS = [
  {
    title: 'Cloud & Infrastructure as Code',
    accent: 'cyan',
    icon: Cloud,
    items: ['AWS (VPC, EC2, ECR, IAM)', 'Terraform', 'SSM Parameter Store', 'Secrets Manager', 'Linux & Bash']
  },
  {
    title: 'Containers & Orchestration',
    accent: 'indigo',
    icon: Container,
    items: ['Docker', 'Kubernetes', 'Amazon ECS', 'Rolling Updates', 'Health Probes']
  },
  {
    title: 'CI/CD & Observability',
    accent: 'cyan',
    icon: Activity,
    items: ['Jenkins CI/CD', 'GitLab CI/CD', 'Prometheus', 'Grafana', 'AWS CloudWatch & SNS']
  },
  {
    title: 'Artificial Intelligence & Automation',
    accent: 'emerald',
    icon: Bot,
    items: ['Generative AI & LLMs', 'Prompt Engineering', 'AI Agents', 'AI-Assisted DevOps', 'SHAP / LIME / ML']
  }
];

const CERTIFICATIONS = [
  {
    id: 'cert-google-responsible-ai',
    title: 'Responsible AI: Applying AI Principles with Google Cloud',
    issuer: 'Google Cloud',
    badgeCode: 'GCP-RAI-2025',
    domain: 'AI Governance',
    defaultImage: 'certificates/google-responsible-ai.jpg',
    accentFrom: '#22d3ee',
    accentTo: '#34d399',
    description:
      'Validated practical frameworks for operationalizing fairness, safety, transparency, and responsible governance across enterprise AI systems on Google Cloud.',
    skills: ['Responsible AI', 'Google Cloud', 'AI Ethics', 'Model Governance']
  },
  {
    id: 'cert-decoding-devops-ai',
    title: 'Decoding DevOps — From Basics to Advanced Projects with AI',
    issuer: 'DevOps & AI Specialization',
    badgeCode: 'DEVOPS-AI-PRO',
    domain: 'DevOps & AI',
    defaultImage: 'certificates/decoding-devops-ai.jpg',
    accentFrom: '#6366f1',
    accentTo: '#22d3ee',
    description:
      'Hands-on mastery of CI/CD automation, Docker containerization, Kubernetes orchestration, Terraform IaC, and AI-assisted DevOps workflows.',
    skills: ['CI/CD Pipelines', 'Terraform', 'Kubernetes', 'AI-Assisted DevOps']
  },
  {
    id: 'cert-power-bi-modelling',
    title: 'Power BI Data Modelling & Analytics',
    issuer: 'Business Intelligence Certification',
    badgeCode: 'PBI-DM-2025',
    domain: 'Data & Analytics',
    defaultImage: 'certificates/power-bi-modelling.jpg',
    accentFrom: '#34d399',
    accentTo: '#6366f1',
    description:
      'Designed relational star-schema data models, DAX measures, and executive operational dashboards for real-time telemetry and KPI visibility.',
    skills: ['Data Modelling', 'Power BI', 'Telemetry Dashboards', 'KPI Reporting']
  }
];

// ============================================================================
// FLOATING TECH STACK SECTION (ALL 24 ICONS FLOATING CONTINUOUSLY)
// ============================================================================

function FloatingTechStackSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [hoveredItem, setHoveredItem] = useState(null);
  const arenaRef = useRef(null);
  const tileRefs = useRef([]);
  const pointerRef = useRef({ x: -9999, y: -9999, active: false });

  useEffect(() => {
    const arena = arenaRef.current;
    if (!arena) return;

    const tileSize = 64;
    let width = arena.clientWidth || 960;
    let height = arena.clientHeight || 520;

    const bodies = FLOATING_TECH_ITEMS.map((_, idx) => {
      const cols = 8;
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const cellW = Math.max(tileSize + 12, (width - tileSize) / cols);
      const cellH = Math.max(tileSize + 12, (height - tileSize) / 3);
      const startX = Math.min(
        width - tileSize,
        Math.max(8, col * cellW + (Math.random() * 0.4 + 0.1) * (cellW - tileSize))
      );
      const startY = Math.min(
        height - tileSize,
        Math.max(8, row * cellH + (Math.random() * 0.4 + 0.1) * (cellH - tileSize))
      );

      const angle = Math.random() * Math.PI * 2;
      const speed = 0.14 + Math.random() * 0.16;
      return {
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        rot: (Math.random() - 0.5) * 6,
        vrot: (Math.random() - 0.5) * 0.05
      };
    });

    const onResize = () => {
      if (!arena) return;
      width = arena.clientWidth || 960;
      height = arena.clientHeight || 520;
    };

    window.addEventListener('resize', onResize);

    let animId = null;
    const step = () => {
      animId = requestAnimationFrame(step);

      const ptr = pointerRef.current;

      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];

        if (ptr.active) {
          const cx = b.x + tileSize / 2;
          const cy = b.y + tileSize / 2;
          const dx = cx - ptr.x;
          const dy = cy - ptr.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130 && dist > 1) {
            const force = ((130 - dist) / 130) * 0.05;
            b.vx += (dx / dist) * force;
            b.vy += (dy / dist) * force;
          }
        }

        for (let j = i + 1; j < bodies.length; j++) {
          const b2 = bodies[j];
          const dx = b2.x - b.x;
          const dy = b2.y - b.y;
          const dist = Math.hypot(dx, dy);
          const minDist = tileSize + 8;
          if (dist < minDist && dist > 0.01) {
            const overlap = (minDist - dist) * 0.004;
            const nx = dx / dist;
            const ny = dy / dist;
            b.vx -= nx * overlap;
            b.vy -= ny * overlap;
            b2.vx += nx * overlap;
            b2.vy += ny * overlap;
          }
        }

        const spd = Math.hypot(b.vx, b.vy);
        if (spd > 0.42) {
          b.vx = (b.vx / spd) * 0.42;
          b.vy = (b.vy / spd) * 0.42;
        } else if (spd < 0.12) {
          const boost = 0.12 / Math.max(0.01, spd);
          b.vx *= boost;
          b.vy *= boost;
        }

        b.x += b.vx;
        b.y += b.vy;
        b.rot += b.vrot;

        if (b.rot > 8 || b.rot < -8) b.vrot *= -1;

        if (b.x <= 6) {
          b.x = 6;
          b.vx = Math.abs(b.vx);
        } else if (b.x >= width - tileSize - 6) {
          b.x = Math.max(6, width - tileSize - 6);
          b.vx = -Math.abs(b.vx);
        }

        if (b.y <= 6) {
          b.y = 6;
          b.vy = Math.abs(b.vy);
        } else if (b.y >= height - tileSize - 6) {
          b.y = Math.max(6, height - tileSize - 6);
          b.vy = -Math.abs(b.vy);
        }

        const el = tileRefs.current[i];
        if (el) {
          el.style.transform = `translate3d(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px, 0) rotate(${b.rot.toFixed(1)}deg)`;
        }
      }
    };

    step();

    return () => {
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const handleArenaPointerMove = (e) => {
    const rect = arenaRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true
    };
  };

  return (
    <section id="tech-stack" className="relative py-24 border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="text-xs font-mono uppercase tracking-[0.25em] text-cyan-400">
              Interactive Ecosystem
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight">
              Tech Stack
            </h2>
            <p className="text-sm text-slate-400 max-w-2xl">
              Zero-gravity playground of every frontend, backend, data, cloud, and DevOps tool in
              my workflow—move your cursor across the arena or filter by domain.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {['All', 'Frontend', 'Backend & Data', 'Cloud, DevOps & Tools'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-cyan-400 text-slate-950 font-bold shadow-md shadow-cyan-500/20'
                    : 'bg-white/[0.04] text-slate-300 border border-white/10 hover:border-cyan-400/35'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div
          ref={arenaRef}
          onMouseMove={handleArenaPointerMove}
          onMouseLeave={() => {
            pointerRef.current.active = false;
            setHoveredItem(null);
          }}
          className="relative w-full h-[520px] sm:h-[560px] rounded-3xl bg-[#070c18]/90 border border-white/10 overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.65)] select-none"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(34,211,238,0.10),transparent_55%),radial-gradient(circle_at_75%_75%,rgba(99,102,241,0.12),transparent_55%)]" />

          <div className="pointer-events-none absolute top-4 left-4 z-20 flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#0b101d]/90 border border-white/10 backdrop-blur-md text-xs font-mono">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            {hoveredItem ? (
              <span className="text-white font-semibold">
                {hoveredItem.name}{' '}
                <span className="text-cyan-300 font-normal">• {hoveredItem.category}</span>
              </span>
            ) : (
              <span className="text-slate-400">24 Technologies Floating • Hover any icon</span>
            )}
          </div>

          {FLOATING_TECH_ITEMS.map((item, idx) => {
            const dimmed = activeCategory !== 'All' && item.category !== activeCategory;
            return (
              <div
                key={item.id}
                ref={(el) => {
                  tileRefs.current[idx] = el;
                }}
                onMouseEnter={() => setHoveredItem(item)}
                onMouseLeave={() => setHoveredItem(null)}
                style={{
                  backgroundColor: item.bg,
                  willChange: 'transform'
                }}
                className={`group absolute top-0 left-0 w-16 h-16 rounded-2xl border border-white/15 shadow-[0_10px_28px_rgba(0,0,0,0.55)] flex items-center justify-center cursor-pointer transition-opacity duration-300 ${
                  dimmed ? 'opacity-20 scale-90' : 'opacity-100 hover:z-30 hover:ring-2 hover:ring-cyan-400'
                }`}
                title={`${item.name} (${item.category})`}
              >
                {item.renderGlyph()}
                <span className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md bg-slate-950/95 border border-cyan-400/40 text-[10px] font-mono font-semibold text-cyan-200 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                  {item.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// INTERACTIVE THREE.JS CLOUD & AI INFRASTRUCTURE CLUSTER
// ============================================================================

function CloudAiInfrastructure3D({ themeKey, wireframeMode, autoOrbit }) {
  const mountRef = useRef(null);
  const stateRef = useRef({ themeKey, wireframeMode, autoOrbit });

  useEffect(() => {
    stateRef.current = { themeKey, wireframeMode, autoOrbit };
  }, [themeKey, wireframeMode, autoOrbit]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      48,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      100
    );
    camera.position.set(0, 0.3, 7.6);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const clusterGroup = new THREE.Group();
    scene.add(clusterGroup);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.65);
    scene.add(ambientLight);

    const keyLight = new THREE.PointLight(0x22d3ee, 2.4, 25);
    keyLight.position.set(5, 5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x6366f1, 2.0, 25);
    rimLight.position.set(-5, -4, 4);
    scene.add(rimLight);

    const coreGeo = new THREE.TorusKnotGeometry(1.18, 0.34, 140, 24);
    const coreMat = new THREE.MeshStandardMaterial({
      color: THEMES[themeKey].primary,
      emissive: THEMES[themeKey].primary,
      emissiveIntensity: 0.25,
      metalness: 0.78,
      roughness: 0.22,
      wireframe: wireframeMode
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    clusterGroup.add(coreMesh);

    const cageGeo = new THREE.IcosahedronGeometry(2.35, 1);
    const cageMat = new THREE.MeshBasicMaterial({
      color: THEMES[themeKey].accent,
      wireframe: true,
      transparent: true,
      opacity: 0.26
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    clusterGroup.add(cageMesh);

    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(3.05, 0.02, 16, 120),
      new THREE.MeshBasicMaterial({
        color: THEMES[themeKey].secondary,
        transparent: true,
        opacity: 0.45
      })
    );
    ring1.rotation.x = Math.PI / 2.7;
    ring1.rotation.y = 0.25;
    clusterGroup.add(ring1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(3.45, 0.018, 16, 120),
      new THREE.MeshBasicMaterial({
        color: THEMES[themeKey].accent,
        transparent: true,
        opacity: 0.35
      })
    );
    ring2.rotation.x = -Math.PI / 3.1;
    ring2.rotation.y = -0.35;
    clusterGroup.add(ring2);

    const nodeGeo = new THREE.BoxGeometry(0.22, 0.22, 0.22);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: THEMES[themeKey].primary,
      emissiveIntensity: 0.55,
      metalness: 0.5,
      roughness: 0.3
    });

    const orbitNodes = [];
    for (let i = 0; i < 6; i++) {
      const node = new THREE.Mesh(nodeGeo, nodeMat);
      const angle = (i / 6) * Math.PI * 2;
      node.position.set(Math.cos(angle) * 3.05, Math.sin(angle) * 3.05, 0);
      ring1.add(node);
      orbitNodes.push(node);
    }

    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let dragRotX = 0;
    let dragRotY = 0;
    let pointerX = 0;
    let pointerY = 0;

    const onPointerDown = (e) => {
      isDragging = true;
      prevX = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
      prevY = e.clientY ?? e.touches?.[0]?.clientY ?? 0;
    };

    const onPointerMove = (e) => {
      const clientX = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
      const clientY = e.clientY ?? e.touches?.[0]?.clientY ?? 0;
      pointerX = (clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      pointerY = (clientY / Math.max(1, window.innerHeight)) * 2 - 1;

      if (isDragging) {
        dragRotY += (clientX - prevX) * 0.007;
        dragRotX += (clientY - prevY) * 0.007;
        prevX = clientX;
        prevY = clientY;
      }
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / Math.max(1, container.clientHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    const domElem = renderer.domElement;
    domElem.addEventListener('mousedown', onPointerDown);
    domElem.addEventListener('touchstart', onPointerDown, { passive: true });
    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('touchmove', onPointerMove, { passive: true });
    window.addEventListener('mouseup', onPointerUp);
    window.addEventListener('touchend', onPointerUp);
    window.addEventListener('resize', onResize);

    let animId = null;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const dt = clock.getDelta();
      const { themeKey: activeThemeKey, wireframeMode: isWire, autoOrbit: shouldOrbit } = stateRef.current;
      const activeTheme = THEMES[activeThemeKey] || THEMES.cyan;

      coreMat.color.setHex(activeTheme.primary);
      coreMat.emissive.setHex(activeTheme.primary);
      coreMat.wireframe = isWire;
      cageMat.color.setHex(activeTheme.accent);
      ring1.material.color.setHex(activeTheme.secondary);
      ring2.material.color.setHex(activeTheme.accent);
      nodeMat.emissive.setHex(activeTheme.primary);
      keyLight.color.setHex(activeTheme.primary);

      if (shouldOrbit && !isDragging) {
        dragRotY += dt * 0.24;
      }

      coreMesh.rotation.x += dt * 0.28;
      coreMesh.rotation.y += dt * 0.36;
      cageMesh.rotation.y -= dt * 0.14;
      cageMesh.rotation.z += dt * 0.09;
      ring1.rotation.z += dt * 0.35;
      ring2.rotation.z -= dt * 0.25;

      orbitNodes.forEach((n, idx) => {
        n.rotation.x += dt * (1.2 + idx * 0.1);
        n.rotation.y += dt * 1.4;
      });

      clusterGroup.rotation.y += (dragRotY + pointerX * 0.35 - clusterGroup.rotation.y) * 0.06;
      clusterGroup.rotation.x += (dragRotX + pointerY * 0.25 - clusterGroup.rotation.x) * 0.06;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      if (animId) cancelAnimationFrame(animId);
      domElem.removeEventListener('mousedown', onPointerDown);
      domElem.removeEventListener('touchstart', onPointerDown);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('touchmove', onPointerMove);
      window.removeEventListener('mouseup', onPointerUp);
      window.removeEventListener('touchend', onPointerUp);
      window.removeEventListener('resize', onResize);
      if (domElem.parentNode === container) {
        container.removeChild(domElem);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing z-[2]"
    />
  );
}

// ============================================================================
// SPOTLIGHT PROJECT CARD COMPONENT
// ============================================================================

function SpotlightProjectCard({ project, onSelect }) {
  const [spot, setSpot] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true
    });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      onClick={() => onSelect(project)}
      className="group relative rounded-2xl bg-[#0b101d] border border-white/10 hover:border-cyan-400/45 p-6 sm:p-7 flex flex-col justify-between space-y-6 cursor-pointer overflow-hidden transition-all duration-300 shadow-xl"
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${spot.x}px ${spot.y}px, rgba(34, 211, 238, 0.14), transparent 75%)`
        }}
      />

      <div className="relative z-10 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="px-2.5 py-1 rounded-lg text-[11px] font-mono text-cyan-300 bg-cyan-500/10 border border-cyan-400/25">
            {project.category}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-mono text-slate-400 group-hover:text-cyan-300 transition-colors">
            <span>Inspect</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>

        <div>
          <h3 className="text-xl font-bold text-white group-hover:text-cyan-200 transition-colors leading-snug">
            {project.title}
          </h3>
          <p className="text-xs font-mono text-emerald-300 mt-1.5">{project.metric}</p>
        </div>

        <p className="text-sm text-slate-300 leading-relaxed line-clamp-3">{project.description}</p>
      </div>

      <div className="relative z-10 flex flex-wrap gap-1.5 pt-4 border-t border-white/[0.08]">
        {project.tech.map((t) => (
          <span
            key={t}
            className="px-2.5 py-1 rounded-md text-[11px] font-mono text-slate-300 bg-white/[0.04] border border-white/[0.08]"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// FULL-WEBSITE INTERACTIVE PARALLAX STARFIELD BACKGROUND
// ============================================================================

function InteractiveStarfieldBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = null;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const starCount = Math.min(220, Math.floor((width * height) / 7500));
    const stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.6 + 0.35,
      depth: Math.random() * 0.85 + 0.15,
      alpha: Math.random() * 0.65 + 0.25,
      twinkleSpeed: Math.random() * 0.02 + 0.006,
      phase: Math.random() * Math.PI * 2,
      tint: Math.random() > 0.72 ? '#67e8f9' : Math.random() > 0.5 ? '#a5b4fc' : '#ffffff'
    }));

    let targetOffsetX = 0;
    let targetOffsetY = 0;
    let currentOffsetX = 0;
    let currentOffsetY = 0;

    // Shooting stars spawned every 6 seconds (3 at a time, moving right to left)
    const shootingStars = [];
    const spawnShootingStarVolley = () => {
      for (let i = 0; i < 3; i++) {
        shootingStars.push({
          x: width + 80 + i * 190 + Math.random() * 90,
          y: Math.random() * height * 0.65 + 24,
          vx: -(11 + Math.random() * 4.5),
          vy: 2.2 + Math.random() * 2.0,
          len: 130 + Math.random() * 70,
          life: 1,
          decay: 0.009 + Math.random() * 0.004,
          delay: i * 14,
          tint: i === 1 ? '#a5b4fc' : '#67e8f9'
        });
      }
    };

    const shootingInterval = setInterval(spawnShootingStarVolley, 6000);

    const handleMouseMove = (e) => {
      const nx = (e.clientX / width) * 2 - 1;
      const ny = (e.clientY / height) * 2 - 1;
      targetOffsetX = -nx * 46;
      targetOffsetY = -ny * 34;
    };

    const handleTouchMove = (e) => {
      if (!e.touches?.[0]) return;
      const nx = (e.touches[0].clientX / width) * 2 - 1;
      const ny = (e.touches[0].clientY / height) * 2 - 1;
      targetOffsetX = -nx * 36;
      targetOffsetY = -ny * 26;
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('resize', handleResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      currentOffsetX += (targetOffsetX - currentOffsetX) * 0.06;
      currentOffsetY += (targetOffsetY - currentOffsetY) * 0.06;

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.phase += s.twinkleSpeed;
        const twinkle = 0.65 + 0.35 * Math.sin(s.phase);

        const drawX = (((s.x + currentOffsetX * s.depth) % width) + width) % width;
        const drawY = (((s.y + currentOffsetY * s.depth) % height) + height) % height;

        ctx.beginPath();
        ctx.arc(drawX, drawY, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.tint;
        ctx.globalAlpha = s.alpha * twinkle;
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Render & update right-to-left shooting stars
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const ss = shootingStars[i];
        if (ss.delay > 0) {
          ss.delay -= 1;
          continue;
        }

        ss.x += ss.vx;
        ss.y += ss.vy;
        ss.life -= ss.decay;

        if (ss.life <= 0 || ss.x < -ss.len - 100 || ss.y > height + 100) {
          shootingStars.splice(i, 1);
          continue;
        }

        const speedMag = Math.hypot(ss.vx, ss.vy) || 1;
        const tailX = ss.x - (ss.vx / speedMag) * ss.len;
        const tailY = ss.y - (ss.vy / speedMag) * ss.len;

        const grad = ctx.createLinearGradient(ss.x, ss.y, tailX, tailY);
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(0.28, ss.tint);
        grad.addColorStop(1, 'rgba(34, 211, 238, 0)');

        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, ss.life));
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(ss.x, ss.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(ss.x, ss.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animId) cancelAnimationFrame(animId);
      clearInterval(shootingInterval);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-[1]"
      aria-hidden="true"
    />
  );
}

// ============================================================================
// TOP-RIGHT HANGING MODERN GLASS LANYARD ID CARD
// ============================================================================

function FloatingCorporateLanyardBadge({
  isOpen,
  onClose,
  onCopy,
  customPhoto,
  onUploadClick
}) {
  const [minimized, setMinimized] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [imgError, setImgError] = useState(false);

  if (!isOpen) return null;

  const photoSrc = customPhoto || (!imgError ? 'Aouf-photo.jpeg' : null);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 12, ry: x * 14 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div className="fixed top-0 right-3 sm:right-6 z-40 flex flex-col items-center pointer-events-none select-none">
      <div className="w-6 h-8 sm:h-10 bg-gradient-to-b from-slate-900 via-cyan-950/90 to-slate-800 border-x border-cyan-400/25 shadow-md" />
      <div className="w-9 h-3.5 rounded-full bg-gradient-to-b from-slate-300 to-slate-500 border border-white/40 shadow -mt-0.5 z-10" />

      {minimized ? (
        <div className="pointer-events-auto mt-1 rounded-2xl bg-[#0a0f1c]/90 backdrop-blur-xl border border-white/15 px-3.5 py-2 shadow-2xl flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-mono font-bold text-white">{PROFILE.shortName}</span>
          <button
            onClick={() => setMinimized(false)}
            className="p-1 rounded-lg bg-white/10 hover:bg-cyan-400 text-white hover:text-slate-950 transition-colors cursor-pointer"
            title="Expand ID Card"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            transition: tilt.rx === 0 && tilt.ry === 0 ? 'transform 0.35s ease' : 'none'
          }}
          className="pointer-events-auto -mt-1 w-[300px] sm:w-[320px] rounded-2xl bg-[#090e1a]/92 backdrop-blur-2xl border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.85)] overflow-hidden"
        >
          <div className="px-4 pt-3 pb-2.5 flex items-center justify-between gap-2 border-b border-white/[0.08]">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-[9px] font-mono font-bold text-emerald-300 tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              {PROFILE.statusBadge}
            </span>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setMinimized(true)}
                className="p-1 rounded-md hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
                title="Minimize"
              >
                <Minimize2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={onClose}
                className="p-1 rounded-md hover:bg-rose-500/20 text-slate-400 hover:text-rose-300 transition-colors cursor-pointer"
                title="Close ID Card"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="p-4 space-y-3.5">
            <div className="flex items-center gap-3.5">
              <div className="relative group w-20 h-24 rounded-xl overflow-hidden border border-cyan-400/40 bg-slate-900 shrink-0 shadow-md">
                {photoSrc ? (
                  <img
                    src={photoSrc}
                    alt={PROFILE.fullName}
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-slate-800 to-cyan-950 flex flex-col items-center justify-center text-cyan-300">
                    <span className="text-lg font-black">IA</span>
                  </div>
                )}

                <button
                  type="button"
                  onClick={onUploadClick}
                  className="absolute inset-0 bg-black/65 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center gap-1 text-[10px] font-mono text-cyan-200 transition-opacity cursor-pointer"
                  title="Update Photo"
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>Photo</span>
                </button>
              </div>

              <div className="flex-1 min-w-0 space-y-1">
                <h4 className="text-base font-extrabold text-white leading-tight truncate">
                  {PROFILE.fullName}
                </h4>
                <p className="text-xs font-mono text-cyan-300 truncate">{PROFILE.role}</p>
                <p className="text-[11px] font-mono text-slate-400 truncate">
                  {PROFILE.shortLocation} • {PROFILE.visaStatus}
                </p>
                <p className="text-[10px] font-mono text-slate-500 truncate">
                  {PROFILE.educationShort}
                </p>
              </div>
            </div>

            <div className="space-y-1.5 text-[11px] font-mono">
              <button
                type="button"
                onClick={() => onCopy(PROFILE.email, 'Email')}
                className="w-full flex items-center justify-between px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-cyan-500/15 border border-white/[0.08] text-slate-200 transition-colors cursor-pointer"
              >
                <span className="truncate">{PROFILE.email}</span>
                <Copy className="w-3 h-3 text-cyan-400 shrink-0 ml-2" />
              </button>
              <button
                type="button"
                onClick={() => onCopy(PROFILE.phone, 'Phone')}
                className="w-full flex items-center justify-between px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-emerald-500/15 border border-white/[0.08] text-slate-200 transition-colors cursor-pointer"
              >
                <span>{PROFILE.phone}</span>
                <Copy className="w-3 h-3 text-emerald-400 shrink-0 ml-2" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// CERTIFICATE VISUAL ARTWORK & MODALS
// ============================================================================

function CertificateVisualArtwork({ cert, imageUrl }) {
  const [imgFailed, setImgFailed] = useState(false);
  const resolvedSrc = imageUrl || (!imgFailed && cert.defaultImage ? cert.defaultImage : null);

  if (resolvedSrc) {
    return (
      <img
        src={resolvedSrc}
        alt={cert.title}
        onError={() => setImgFailed(true)}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
    );
  }

  return (
    <div
      className="w-full h-full p-5 flex flex-col justify-between relative overflow-hidden"
      style={{
        background: `linear-gradient(135deg, ${cert.accentFrom}24 0%, #070b15 58%, ${cert.accentTo}26 100%)`
      }}
    >
      <div className="flex items-center justify-between">
        <span className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-white/10 text-white border border-white/15">
          {cert.domain}
        </span>
        <Award className="w-5 h-5 text-emerald-300" />
      </div>

      <div className="space-y-1">
        <div className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
          Verified Credential
        </div>
        <div className="text-sm font-bold text-white leading-snug line-clamp-2">{cert.title}</div>
      </div>

      <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 border-t border-white/10 pt-2">
        <span>{cert.issuer}</span>
        <span className="text-cyan-300">{cert.badgeCode}</span>
      </div>
    </div>
  );
}

function CertificateModal({ cert, imageUrl, isOwner, onUploadClick, onClose }) {
  if (!cert) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl rounded-2xl bg-[#0b101d] border border-white/15 overflow-hidden shadow-2xl"
      >
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-mono text-emerald-300">
            <ShieldCheck className="w-4 h-4" />
            <span>
              {cert.issuer} • {cert.badgeCode}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="aspect-[16/9] w-full bg-[#050811] border-b border-white/10 relative">
          <CertificateVisualArtwork cert={cert} imageUrl={imageUrl} />
        </div>

        <div className="p-6 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="text-xl font-bold text-white">{cert.title}</h3>
              <p className="text-xs font-mono text-cyan-300 mt-1">{cert.domain}</p>
            </div>

            {isOwner && (
              <button
                type="button"
                onClick={() => onUploadClick(cert.id)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-mono font-bold text-xs cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>{imageUrl ? 'Replace Image' : 'Upload Certificate Image'}</span>
              </button>
            )}
          </div>

          <p className="text-sm text-slate-300 leading-relaxed">{cert.description}</p>

          <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
            {cert.skills.map((skill) => (
              <span
                key={skill}
                className="px-2.5 py-1 rounded-lg text-xs font-mono text-slate-200 bg-white/[0.05] border border-white/10"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function AddCertificateModal({ isOpen, onClose, onAdd }) {
  const [title, setTitle] = useState('');
  const [issuer, setIssuer] = useState('');
  const [domain, setDomain] = useState('Cloud & DevOps');
  const [badgeCode, setBadgeCode] = useState('');
  const [description, setDescription] = useState('');
  const [skillsText, setSkillsText] = useState('');
  const [previewUrl, setPreviewUrl] = useState(null);

  if (!isOpen) return null;

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPreviewUrl(reader.result);
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !issuer.trim()) return;

    const skills = skillsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    onAdd({
      id: `custom-cert-${Date.now()}`,
      title: title.trim(),
      issuer: issuer.trim(),
      domain: domain.trim() || 'Cloud & AI',
      badgeCode: badgeCode.trim() || `CERT-${new Date().getFullYear()}`,
      accentFrom: '#22d3ee',
      accentTo: '#6366f1',
      description:
        description.trim() ||
        'Verified technical certification demonstrating practical expertise in cloud and AI workflows.',
      skills: skills.length > 0 ? skills : ['Cloud', 'DevOps', 'Automation'],
      imageUrl: previewUrl
    });

    setTitle('');
    setIssuer('');
    setBadgeCode('');
    setDescription('');
    setSkillsText('');
    setPreviewUrl(null);
    onClose();
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
    >
      <form
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSubmit}
        className="w-full max-w-lg rounded-2xl bg-[#0b101d] border border-white/15 p-6 space-y-4 shadow-2xl my-8"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-white">Add New Certificate</h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div>
          <label className="block text-xs font-mono text-slate-400 mb-1">Certificate Title *</label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., AWS Certified Solutions Architect"
            className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white focus:border-cyan-400 focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">Issuing Organization *</label>
            <input
              type="text"
              required
              value={issuer}
              onChange={(e) => setIssuer(e.target.value)}
              placeholder="e.g., Amazon Web Services"
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white focus:border-cyan-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">Credential ID</label>
            <input
              type="text"
              value={badgeCode}
              onChange={(e) => setBadgeCode(e.target.value)}
              placeholder="e.g., AWS-SAA-2026"
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white focus:border-cyan-400 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">Domain</label>
            <input
              type="text"
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              placeholder="Cloud & DevOps"
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white focus:border-cyan-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">
              Skills (comma separated)
            </label>
            <input
              type="text"
              value={skillsText}
              onChange={(e) => setSkillsText(e.target.value)}
              placeholder="AWS, IAM, VPC, Terraform"
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white focus:border-cyan-400 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-mono text-slate-400 mb-1">
            Certificate Image (optional)
          </label>
          <label className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-dashed border-cyan-400/40 text-xs font-mono text-cyan-300 cursor-pointer">
            <ImageIcon className="w-4 h-4" />
            <span>{previewUrl ? 'Image Selected (Click to Change)' : 'Choose Certificate Image'}</span>
            <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
          </label>
        </div>

        <div>
          <label className="block text-xs font-mono text-slate-400 mb-1">Summary</label>
          <textarea
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Brief summary of competencies validated..."
            className="w-full px-3.5 py-2 rounded-xl bg-black/50 border border-white/10 text-sm text-white focus:border-cyan-400 focus:outline-none resize-none"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 font-bold text-sm cursor-pointer"
        >
          Save Certificate
        </button>
      </form>
    </div>
  );
}

// ============================================================================
// EXPERIENCE VISUAL BANNER & MODALS
// ============================================================================

function ExperienceVisualBanner({
  experience,
  imageUrl,
  isOwner,
  onUploadClick,
  onInspect
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const resolvedSrc = imageUrl || (!imgFailed && experience.defaultImage ? experience.defaultImage : null);

  return (
    <div
      onClick={() => onInspect(experience)}
      className="group relative aspect-[16/8] w-full rounded-xl bg-[#060912] border border-white/10 hover:border-cyan-400/45 overflow-hidden cursor-pointer transition-all"
    >
      {resolvedSrc ? (
        <img
          src={resolvedSrc}
          alt={`${experience.company} — ${experience.role}`}
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      ) : (
        <div
          className="w-full h-full p-5 flex flex-col justify-between relative overflow-hidden"
          style={{
            background:
              'linear-gradient(135deg, rgba(34,211,238,0.16) 0%, #070b15 55%, rgba(99,102,241,0.22) 100%)'
          }}
        >
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
              CI/CD • AWS • KUBERNETES
            </span>
            <Server className="w-5 h-5 text-cyan-300" />
          </div>

          <div className="space-y-1">
            <div className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
              Engineering Role Snapshot
            </div>
            <div className="text-base font-bold text-white leading-snug">
              {experience.company} — {experience.role}
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 border-t border-white/10 pt-2">
            <span>{experience.location}</span>
            <span className="text-emerald-300">{experience.period}</span>
          </div>
        </div>
      )}

      <div className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-black/70 text-slate-200 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-md">
        <ZoomIn className="w-3.5 h-3.5" />
      </div>

      {isOwner && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onUploadClick(experience.id);
          }}
          className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-950/85 hover:bg-cyan-400 text-cyan-200 hover:text-slate-950 border border-white/15 text-[10px] font-mono font-semibold backdrop-blur-md transition-colors cursor-pointer"
        >
          <Upload className="w-3 h-3" />
          <span>{resolvedSrc ? 'Change Image' : 'Upload Image'}</span>
        </button>
      )}
    </div>
  );
}

function ExperienceModal({ experience, imageUrl, isOwner, onUploadClick, onClose }) {
  const [imgFailed, setImgFailed] = useState(false);
  if (!experience) return null;

  const resolvedSrc = imageUrl || (!imgFailed && experience.defaultImage ? experience.defaultImage : null);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl rounded-2xl bg-[#0b101d] border border-white/15 overflow-hidden shadow-2xl"
      >
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-300">
            <Briefcase className="w-4 h-4" />
            <span>
              {experience.company} • {experience.period}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="aspect-[16/9] w-full bg-[#050811] border-b border-white/10 relative flex items-center justify-center">
          {resolvedSrc ? (
            <img
              src={resolvedSrc}
              alt={experience.company}
              onError={() => setImgFailed(true)}
              className="w-full h-full object-contain"
            />
          ) : (
            <div className="text-center p-6 space-y-2">
              <Server className="w-10 h-10 text-cyan-400 mx-auto" />
              <div className="text-base font-bold text-white">
                {experience.role} — {experience.company}
              </div>
              <div className="text-xs font-mono text-slate-400">
                Upload an image in Owner Mode or add it to public/experience/ in VS Code
              </div>
            </div>
          )}
        </div>

        <div className="p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-xl font-bold text-white">{experience.role}</h3>
              <p className="text-xs font-mono text-cyan-300">
                {experience.company} • {experience.location}
              </p>
            </div>

            {isOwner && (
              <button
                type="button"
                onClick={() => onUploadClick(experience.id)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-mono font-bold text-xs cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>{resolvedSrc ? 'Replace Image' : 'Upload Experience Image'}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function AddProjectModal({ isOpen, onClose, onAdd }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Cloud & Kubernetes Automation');
  const [filterTag, setFilterTag] = useState('Cloud & DevOps');
  const [tagline, setTagline] = useState('');
  const [metric, setMetric] = useState('');
  const [description, setDescription] = useState('');
  const [highlightsText, setHighlightsText] = useState('');
  const [techText, setTechText] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const highlights = highlightsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    const tech = techText
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    onAdd({
      id: `custom-proj-${Date.now()}`,
      filterTag,
      category: category.trim() || filterTag,
      title: title.trim(),
      tagline: tagline.trim() || 'Production cloud & AI engineering architecture',
      metric: metric.trim() || 'Automated Production Pipeline',
      description:
        description.trim() ||
        'Designed and deployed a scalable, automated engineering workflow with full observability.',
      highlights:
        highlights.length > 0
          ? highlights
          : ['Architected modular infrastructure and automated deployment pipelines.'],
      tech: tech.length > 0 ? tech : ['AWS', 'Docker', 'Kubernetes']
    });

    setTitle('');
    setTagline('');
    setMetric('');
    setDescription('');
    setHighlightsText('');
    setTechText('');
    onClose();
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
    >
      <form
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSubmit}
        className="w-full max-w-lg rounded-2xl bg-[#0b101d] border border-white/15 p-6 space-y-4 shadow-2xl my-8"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-white">Add New Project</h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div>
          <label className="block text-xs font-mono text-slate-400 mb-1">Project Title *</label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Multi-Region EKS GitOps Platform"
            className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white focus:border-cyan-400 focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">Filter Category</label>
            <select
              value={filterTag}
              onChange={(e) => setFilterTag(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#070b15] border border-white/10 text-sm text-white focus:border-cyan-400 focus:outline-none"
            >
              <option value="Cloud & DevOps">Cloud &amp; DevOps</option>
              <option value="AI & MLOps">AI &amp; MLOps</option>
              <option value="Observability & IaC">Observability &amp; IaC</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">Badge Label</label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="e.g., Cloud & Kubernetes"
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white focus:border-cyan-400 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">Key Metric</label>
            <input
              type="text"
              value={metric}
              onChange={(e) => setMetric(e.target.value)}
              placeholder="e.g., 99.98% Uptime • 4x Faster CI"
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white focus:border-cyan-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">
              Tech Stack (comma separated)
            </label>
            <input
              type="text"
              value={techText}
              onChange={(e) => setTechText(e.target.value)}
              placeholder="AWS, Terraform, ArgoCD, Docker"
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white focus:border-cyan-400 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-mono text-slate-400 mb-1">Description *</label>
          <textarea
            rows={2}
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Overview of the problem solved and system architecture..."
            className="w-full px-3.5 py-2 rounded-xl bg-black/50 border border-white/10 text-sm text-white focus:border-cyan-400 focus:outline-none resize-none"
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-slate-400 mb-1">
            Architecture Highlights (one per line)
          </label>
          <textarea
            rows={3}
            value={highlightsText}
            onChange={(e) => setHighlightsText(e.target.value)}
            placeholder={'Provisioned EKS clusters via Terraform modules\nAutomated canary rollouts with Prometheus checks'}
            className="w-full px-3.5 py-2 rounded-xl bg-black/50 border border-white/10 text-sm text-white focus:border-cyan-400 focus:outline-none resize-none"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 font-bold text-sm cursor-pointer"
        >
          Save Project
        </button>
      </form>
    </div>
  );
}

function AddExperienceModal({ isOpen, onClose, onAdd }) {
  const [role, setRole] = useState('');
  const [company, setCompany] = useState('');
  const [location, setLocation] = useState('');
  const [period, setPeriod] = useState('');
  const [bulletsText, setBulletsText] = useState('');
  const [previewUrl, setPreviewUrl] = useState(null);

  if (!isOpen) return null;

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPreviewUrl(reader.result);
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!role.trim() || !company.trim()) return;

    const bullets = bulletsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    onAdd({
      id: `custom-exp-${Date.now()}`,
      role: role.trim(),
      company: company.trim(),
      location: location.trim() || 'UAE / Remote',
      period: period.trim() || '2026 — Present',
      imageUrl: previewUrl,
      bullets:
        bullets.length > 0
          ? bullets
          : ['Engineered automated cloud infrastructure and CI/CD delivery pipelines.']
    });

    setRole('');
    setCompany('');
    setLocation('');
    setPeriod('');
    setBulletsText('');
    setPreviewUrl(null);
    onClose();
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
    >
      <form
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSubmit}
        className="w-full max-w-lg rounded-2xl bg-[#0b101d] border border-white/15 p-6 space-y-4 shadow-2xl my-8"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-white">Add New Experience</h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">Role / Title *</label>
            <input
              type="text"
              required
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="e.g., Cloud & DevOps Engineer"
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white focus:border-cyan-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">Company *</label>
            <input
              type="text"
              required
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="e.g., Emirates Cloud Tech"
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white focus:border-cyan-400 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">Location</label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g., Dubai, UAE"
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white focus:border-cyan-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">Period</label>
            <input
              type="text"
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              placeholder="e.g., Sep 2026 — Present"
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white focus:border-cyan-400 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-mono text-slate-400 mb-1">
            Experience / Workplace Image (optional)
          </label>
          <label className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-dashed border-cyan-400/40 text-xs font-mono text-cyan-300 cursor-pointer">
            <ImageIcon className="w-4 h-4" />
            <span>{previewUrl ? 'Image Selected (Click to Change)' : 'Choose Experience Image'}</span>
            <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
          </label>
        </div>

        <div>
          <label className="block text-xs font-mono text-slate-400 mb-1">
            Key Responsibilities &amp; Impact (one bullet per line)
          </label>
          <textarea
            rows={3}
            value={bulletsText}
            onChange={(e) => setBulletsText(e.target.value)}
            placeholder={'Automated Kubernetes deployments with GitLab CI\nReduced AWS infrastructure costs by 28% using Terraform'}
            className="w-full px-3.5 py-2 rounded-xl bg-black/50 border border-white/10 text-sm text-white focus:border-cyan-400 focus:outline-none resize-none"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 font-bold text-sm cursor-pointer"
        >
          Save Experience
        </button>
      </form>
    </div>
  );
}

function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl rounded-2xl bg-[#0b101d] border border-white/15 p-6 sm:p-8 space-y-6 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="px-2.5 py-1 rounded-md text-xs font-mono text-cyan-300 bg-cyan-500/10 border border-cyan-400/25">
              {project.category}
            </span>
            <h3 className="text-2xl font-extrabold text-white mt-3">{project.title}</h3>
            <p className="text-xs font-mono text-slate-400 mt-1">{project.tagline}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-sm text-slate-300 leading-relaxed">{project.description}</p>

        <div className="space-y-2.5">
          <div className="text-xs font-mono uppercase tracking-wider text-cyan-300">
            Architecture &amp; Execution Highlights
          </div>
          <ul className="space-y-2">
            {project.highlights.map((item, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300">
                <ChevronRight className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-3 py-1 rounded-lg text-xs font-mono text-slate-200 bg-white/[0.05] border border-white/10"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function VercelDeployModal({ isOpen, onClose }) {
  const [copiedCmd, setCopiedCmd] = useState(false);
  if (!isOpen) return null;

  const deployCmd = `npm create vite@latest aouf-portfolio -- --template react && cd aouf-portfolio && npm install lucide-react three && npx vercel --prod`;

  const copyCommand = () => {
    navigator.clipboard?.writeText(deployCmd);
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 2000);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl rounded-2xl bg-[#0b101d] border border-white/15 p-6 sm:p-7 space-y-5 shadow-2xl"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-lg bg-white text-black font-black flex items-center justify-center text-xs">
              ▲
            </span>
            <h3 className="text-lg font-bold text-white">Deploy Portfolio to Vercel</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm text-slate-300 leading-relaxed">
          This single-file React + Three.js portfolio builds cleanly with Vite and deploys to
          Vercel in under 60 seconds:
        </p>

        <div className="p-4 rounded-xl bg-black/70 border border-white/10 font-mono text-xs text-cyan-300 flex items-center justify-between gap-3">
          <code className="overflow-x-auto whitespace-nowrap">{deployCmd}</code>
          <button
            onClick={copyCommand}
            className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-cyan-400 text-white hover:text-slate-950 shrink-0 flex items-center gap-1.5 cursor-pointer"
          >
            {copiedCmd ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedCmd ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// WELCOME SPLASH SCREEN (3.2 SECONDS)
// ============================================================================

function WelcomeSplash({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const duration = 3200;

    const timer = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed >= duration) {
        clearInterval(timer);
        onComplete();
      }
    }, 35);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 bg-[#050811] flex flex-col items-center justify-center px-6 text-center overflow-hidden">
      <div className="pointer-events-none absolute w-[420px] h-[420px] rounded-full bg-cyan-500/15 blur-[120px] -top-20 -left-20" />
      <div className="pointer-events-none absolute w-[420px] h-[420px] rounded-full bg-indigo-500/15 blur-[120px] -bottom-20 -right-20" />

      <div className="relative z-10 max-w-2xl w-full rounded-3xl p-[1px] bg-gradient-to-br from-cyan-400/60 via-white/15 to-indigo-500/60 shadow-[0_0_80px_rgba(34,211,238,0.18)]">
        <div className="w-full rounded-[23px] bg-[#080d1a]/90 backdrop-blur-2xl px-7 py-10 sm:px-12 sm:py-14 space-y-6 border border-white/[0.06]">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/35 text-xs font-mono text-cyan-300 shadow-lg">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>CLOUD • DEVOPS • ARTIFICIAL INTELLIGENCE</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight bg-gradient-to-r from-white via-cyan-100 to-indigo-200 bg-clip-text text-transparent leading-[1.08]">
            Welcome to my portfolio website
          </h1>

          <p className="text-sm sm:text-base font-mono font-semibold text-slate-300">
            {PROFILE.fullName} • {PROFILE.role}
          </p>

          <div className="max-w-md mx-auto space-y-2 pt-1">
            <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex justify-between text-[10px] font-mono text-slate-500">
              <span>LOADING 3D ENVIRONMENT</span>
              <span>{progress}%</span>
            </div>
          </div>

          <button
            onClick={onComplete}
            className="px-6 py-2.5 rounded-xl bg-white/[0.07] hover:bg-cyan-400 text-slate-100 hover:text-slate-950 border border-white/15 text-xs font-mono font-bold transition-all cursor-pointer"
          >
            Enter Portfolio →
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [idCardEnabled, setIdCardEnabled] = useState(false);
  const [isOwner, setIsOwner] = useState(false);
  const [ownerModalOpen, setOwnerModalOpen] = useState(false);
  const [ownerPasscode, setOwnerPasscode] = useState('');
  const [themeKey, setThemeKey] = useState('cyan');
  const [wireframeMode, setWireframeMode] = useState(false);
  const [autoOrbit, setAutoOrbit] = useState(true);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [customProjects, setCustomProjects] = useState(() => {
    try {
      const saved = localStorage.getItem('aouf_custom_projects');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [addProjectModalOpen, setAddProjectModalOpen] = useState(false);
  const [vercelModalOpen, setVercelModalOpen] = useState(false);

  const [toast, setToast] = useState(null);
  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);

  const [customPhoto, setCustomPhoto] = useState(() => {
    try {
      return localStorage.getItem('aouf_id_photo') || null;
    } catch {
      return null;
    }
  });
  const photoInputRef = useRef(null);

  const [customExperiences, setCustomExperiences] = useState(() => {
    try {
      const saved = localStorage.getItem('aouf_custom_experiences');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [experienceImages, setExperienceImages] = useState(() => {
    try {
      const saved = localStorage.getItem('aouf_experience_images');
      if (saved) return JSON.parse(saved);
      const legacy = localStorage.getItem('aouf_experience_image');
      return legacy ? { 'exp-marvix': legacy } : {};
    } catch {
      return {};
    }
  });
  const [selectedExperience, setSelectedExperience] = useState(null);
  const [addExpModalOpen, setAddExpModalOpen] = useState(false);
  const [uploadingExpId, setUploadingExpId] = useState(null);
  const expFileInputRef = useRef(null);

  const [customCerts, setCustomCerts] = useState(() => {
    try {
      const saved = localStorage.getItem('aouf_custom_certs');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [certImages, setCertImages] = useState(() => {
    try {
      const saved = localStorage.getItem('aouf_cert_images');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [selectedCert, setSelectedCert] = useState(null);
  const [addCertModalOpen, setAddCertModalOpen] = useState(false);
  const [uploadingCertId, setUploadingCertId] = useState(null);
  const certFileInputRef = useRef(null);

  const triggerExpImageUpload = (expId) => {
    setUploadingExpId(expId);
    expFileInputRef.current?.click();
  };

  const handleExpImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file || !uploadingExpId) return;
    const reader = new FileReader();
    reader.onload = () => {
      const updated = { ...experienceImages, [uploadingExpId]: reader.result };
      setExperienceImages(updated);
      try {
        localStorage.setItem('aouf_experience_images', JSON.stringify(updated));
      } catch {
        // Ignore storage quota issues
      }
      showToast('Experience image updated');
    };
    reader.readAsDataURL(file);
  };

  const handleAddProject = (newProj) => {
    const updated = [...customProjects, newProj];
    setCustomProjects(updated);
    try {
      localStorage.setItem('aouf_custom_projects', JSON.stringify(updated));
    } catch {
      // Ignore storage quota issues
    }
    showToast('New project added');
  };

  const handleAddExperience = (newExp) => {
    const { imageUrl, ...expRecord } = newExp;
    const updated = [...customExperiences, expRecord];
    setCustomExperiences(updated);
    try {
      localStorage.setItem('aouf_custom_experiences', JSON.stringify(updated));
    } catch {
      // Ignore storage quota issues
    }
    if (imageUrl) {
      const updatedImgs = { ...experienceImages, [expRecord.id]: imageUrl };
      setExperienceImages(updatedImgs);
      try {
        localStorage.setItem('aouf_experience_images', JSON.stringify(updatedImgs));
      } catch {
        // Ignore storage quota issues
      }
    }
    showToast('New experience added');
  };

  const handleCopy = (text, label) => {
    navigator.clipboard?.writeText(text);
    showToast(`${label} copied to clipboard`);
  };

  const triggerPhotoUpload = () => {
    photoInputRef.current?.click();
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      setCustomPhoto(dataUrl);
      try {
        localStorage.setItem('aouf_id_photo', dataUrl);
      } catch {
        // Ignore storage quota issues
      }
      showToast('ID Card photo updated');
    };
    reader.readAsDataURL(file);
  };

  const triggerCertImageUpload = (certId) => {
    setUploadingCertId(certId);
    certFileInputRef.current?.click();
  };

  const handleCertImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file || !uploadingCertId) return;
    const reader = new FileReader();
    reader.onload = () => {
      const updated = { ...certImages, [uploadingCertId]: reader.result };
      setCertImages(updated);
      try {
        localStorage.setItem('aouf_cert_images', JSON.stringify(updated));
      } catch {
        // Ignore storage quota issues
      }
      showToast('Certificate image uploaded');
    };
    reader.readAsDataURL(file);
  };

  const handleAddCertificate = (newCert) => {
    const { imageUrl, ...certRecord } = newCert;
    const updatedCerts = [...customCerts, certRecord];
    setCustomCerts(updatedCerts);
    try {
      localStorage.setItem('aouf_custom_certs', JSON.stringify(updatedCerts));
    } catch {
      // Ignore storage quota issues
    }
    if (imageUrl) {
      const updated = { ...certImages, [certRecord.id]: imageUrl };
      setCertImages(updated);
      try {
        localStorage.setItem('aouf_cert_images', JSON.stringify(updated));
      } catch {
        // Ignore storage quota issues
      }
    }
    showToast('New certificate added');
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setForm({ name: '', email: '', message: '' });
      showToast('Message received! Ibrahim will reply shortly.');
    }, 650);
  };

  const allProjects = [...PROJECTS, ...customProjects];
  const allExperiences = [...EXPERIENCE_ITEMS, ...customExperiences];
  const allCertificates = [...CERTIFICATIONS, ...customCerts];
  const filteredProjects =
    projectFilter === 'All'
      ? allProjects
      : allProjects.filter((p) => p.filterTag === projectFilter);

  return (
    <div className="min-h-screen bg-[#050811] text-slate-100 selection:bg-cyan-400 selection:text-slate-950 overflow-x-hidden relative">
      <InteractiveStarfieldBackground />

      {showWelcome && <WelcomeSplash onComplete={() => setShowWelcome(false)} />}

      <input
        ref={photoInputRef}
        type="file"
        accept="image/*"
        onChange={handlePhotoChange}
        className="hidden"
      />
      <input
        ref={expFileInputRef}
        type="file"
        accept="image/*"
        onChange={handleExpImageChange}
        className="hidden"
      />
      <input
        ref={certFileInputRef}
        type="file"
        accept="image/*"
        onChange={handleCertImageChange}
        className="hidden"
      />

      {/* ====================================================================
          TOP NAVIGATION BAR (FLOATING GLASS HEADER)
      ==================================================================== */}
      <header className="fixed top-3 sm:top-4 inset-x-0 z-30 px-4 sm:px-8 pointer-events-none">
        <div className="pointer-events-auto max-w-6xl mx-auto rounded-2xl p-[1px] bg-gradient-to-r from-cyan-400/35 via-white/15 to-indigo-400/35 shadow-[0_14px_45px_rgba(0,0,0,0.65)]">
          <div className="rounded-[15px] bg-[#070b16]/85 backdrop-blur-2xl px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between">
            <a
              href="#top"
              className="group inline-flex items-center gap-2 text-base sm:text-lg font-mono font-black tracking-[0.22em] text-white"
            >
              <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee] group-hover:scale-125 transition-transform" />
              <span className="bg-gradient-to-r from-white via-cyan-100 to-indigo-200 bg-clip-text text-transparent">
                AOUF
              </span>
              <span className="text-cyan-400">.</span>
            </a>

            <nav className="hidden md:flex items-center gap-1 p-1 rounded-xl bg-white/[0.03] border border-white/[0.07] text-xs font-mono font-semibold text-slate-300">
              {[
                { label: 'About', href: '#about' },
                { label: 'Projects', href: '#projects' },
                { label: 'Tech Stack', href: '#tech-stack' },
                { label: 'Skills', href: '#skills' },
                { label: 'Certificates', href: '#certificates' },
                { label: 'Experience', href: '#experience' },
                { label: 'Contact', href: '#contact' }
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="px-3 py-1.5 rounded-lg hover:bg-white/[0.08] hover:text-cyan-300 transition-all"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2.5">
              <button
                onClick={() => setIdCardEnabled(!idCardEnabled)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold border transition-all cursor-pointer ${
                  idCardEnabled
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/50 shadow-[0_0_20px_rgba(52,211,153,0.25)]'
                    : 'bg-gradient-to-r from-cyan-500/15 to-indigo-500/15 hover:from-cyan-400 hover:to-indigo-400 text-cyan-200 hover:text-slate-950 border-cyan-400/35'
                }`}
              >
                <IdCard className="w-3.5 h-3.5" />
                <span>ID</span>
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-xl bg-white/[0.06] border border-white/10 text-slate-200"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="pointer-events-auto md:hidden mt-2 max-w-6xl mx-auto rounded-2xl px-5 py-4 bg-[#080d1a]/95 backdrop-blur-2xl border border-white/15 flex flex-col gap-2 text-xs font-mono font-semibold text-slate-200 shadow-2xl">
            {[
              { label: 'About', href: '#about' },
              { label: 'Projects', href: '#projects' },
              { label: 'Tech Stack', href: '#tech-stack' },
              { label: 'Skills', href: '#skills' },
              { label: 'Certificates', href: '#certificates' },
              { label: 'Experience', href: '#experience' },
              { label: 'Contact', href: '#contact' }
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 px-3 rounded-lg hover:bg-white/[0.06] hover:text-cyan-300"
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* ====================================================================
          SECTION 1: FULL-VIEWPORT 3D HERO (NAME, SUBTITLE & TECH SYMBOLS)
      ==================================================================== */}
      <section
        id="top"
        className="relative min-h-screen flex flex-col items-center justify-center px-5 pt-24 pb-12 overflow-hidden"
      >
        <CloudAiInfrastructure3D
          themeKey={themeKey}
          wireframeMode={wireframeMode}
          autoOrbit={autoOrbit}
        />

        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(5,8,17,0.35)_0%,rgba(5,8,17,0.88)_100%)]" />

        <div className="relative z-10 max-w-6xl mx-auto text-center space-y-6 pointer-events-none">
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tight text-white drop-shadow-[0_8px_36px_rgba(0,0,0,0.95)] leading-[1.02]">
            {PROFILE.upperName}
          </h1>

          <p className="text-lg sm:text-2xl font-mono font-bold text-cyan-300 tracking-wide">
            DevOps &amp; AI Engineer • Cloud &amp; Autonomous Infrastructure
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5 max-w-3xl mx-auto pointer-events-auto">
            {HERO_TECH_SYMBOLS.map((item) => (
              <span
                key={item.name}
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border backdrop-blur-md text-xs font-mono font-medium shadow-lg ${item.color}`}
              >
                {item.icon}
                <span>{item.name}</span>
              </span>
            ))}
          </div>
        </div>

        <a
          href="#about"
          className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 text-[11px] font-mono text-slate-400 hover:text-cyan-300 transition-colors"
        >
          <span>SCROLL TO EXPLORE</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </a>
      </section>

      {/* ====================================================================
          SECTION 2: CENTERED ABOUT OVERVIEW & 3D CLUSTER CONTROLS
      ==================================================================== */}
      <section
        id="about"
        className="relative py-24 border-t border-white/[0.08] bg-[#070b15]/80"
      >
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center flex flex-col items-center space-y-7">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-xs font-mono font-semibold text-emerald-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>
              {PROFILE.statusBadge} • {PROFILE.shortLocation} ({PROFILE.visaStatus})
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-[1.08]">
            Automating Resilient Cloud Infrastructure &amp; AI-Driven Pipelines
          </h2>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
            {PROFILE.summary}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 hover:from-cyan-300 hover:to-indigo-400 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-cyan-500/20"
            >
              <span>Explore Projects</span>
              <ChevronRight className="w-4 h-4" />
            </a>

            <button
              onClick={() => setIdCardEnabled(!idCardEnabled)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white font-mono text-xs font-semibold transition-all cursor-pointer"
            >
              <IdCard className="w-4 h-4 text-cyan-300" />
              <span>{idCardEnabled ? 'Hide ID Pass' : 'Show ID Pass'}</span>
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-slate-200 font-mono text-xs transition-all"
            >
              <Mail className="w-4 h-4 text-emerald-400" />
              <span>Contact Me</span>
            </a>
          </div>

          <div className="pt-4">
            <div className="inline-flex flex-wrap items-center justify-center gap-2 p-2 rounded-2xl bg-[#0b101d] border border-white/10 shadow-xl">
              {Object.entries(THEMES).map(([key, item]) => (
                <button
                  key={key}
                  onClick={() => setThemeKey(key)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer ${
                    themeKey === key
                      ? 'bg-white/15 text-white font-bold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${item.dot}`} />
                  <span>{item.name}</span>
                </button>
              ))}

              <div className="w-[1px] h-5 bg-white/10 mx-1" />

              <button
                onClick={() => setWireframeMode(!wireframeMode)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-colors cursor-pointer ${
                  wireframeMode
                    ? 'bg-cyan-400/20 text-cyan-300 border border-cyan-400/35'
                    : 'text-slate-300 hover:bg-white/10'
                }`}
              >
                {wireframeMode ? 'Wireframe' : 'Solid PBR'}
              </button>

              <button
                onClick={() => setAutoOrbit(!autoOrbit)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                title={autoOrbit ? 'Pause Orbit' : 'Resume Orbit'}
              >
                {autoOrbit ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          PROJECTS SECTION
      ==================================================================== */}
      <section id="projects" className="relative py-24 border-t border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <div className="text-xs font-mono uppercase tracking-[0.25em] text-cyan-400">
                Engineered Systems
              </div>
              <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight">
                Featured Cloud, DevOps &amp; AI Projects
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {['All', 'AI & MLOps', 'Cloud & DevOps', 'Observability & IaC'].map((tag) => (
                <button
                  key={tag}
                  onClick={() => setProjectFilter(tag)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer ${
                    projectFilter === tag
                      ? 'bg-cyan-400 text-slate-950 font-bold shadow-md shadow-cyan-500/20'
                      : 'bg-white/[0.04] text-slate-300 border border-white/10 hover:border-cyan-400/35'
                  }`}
                >
                  {tag}
                </button>
              ))}

              {isOwner && (
                <button
                  onClick={() => setAddProjectModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-400 text-emerald-300 hover:text-slate-950 border border-emerald-400/35 text-xs font-mono font-bold transition-all cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Project</span>
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <SpotlightProjectCard
                key={project.id}
                project={project}
                onSelect={(proj) => setSelectedProject(proj)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          FLOATING TECH STACK SECTION (ZERO-GRAVITY ALL-ICONS ARENA)
      ==================================================================== */}
      <FloatingTechStackSection />

      {/* ====================================================================
          SKILLS MATRIX SECTION
      ==================================================================== */}
      <section id="skills" className="relative py-24 border-t border-white/[0.08] bg-[#070b15]/75">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="space-y-2">
            <div className="text-xs font-mono uppercase tracking-[0.25em] text-indigo-400">
              Technical Capabilities
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight">
              Cloud, DevOps &amp; AI Stack
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SKILL_GROUPS.map((group) => {
              const IconComponent = group.icon;
              return (
                <div
                  key={group.title}
                  className="rounded-2xl bg-[#0b101d] border border-white/10 hover:border-cyan-400/35 p-6 space-y-5 transition-all shadow-xl"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center text-cyan-300 shrink-0">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-white leading-snug">{group.title}</h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-lg text-xs font-mono text-slate-200 bg-white/[0.04] border border-white/[0.08]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
          CERTIFICATES SECTION (READ-ONLY FOR VISITORS, EDITABLE IN OWNER MODE)
      ==================================================================== */}
      <section id="certificates" className="relative py-24 border-t border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="text-xs font-mono uppercase tracking-[0.25em] text-emerald-400">
                Verified Credentials
              </div>
              <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight">
                Certifications &amp; Specializations
              </h2>
              <p className="text-sm text-slate-400 max-w-2xl">
                Click any certificate card to inspect the full credential details.
              </p>
            </div>

            {isOwner && (
              <button
                onClick={() => setAddCertModalOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-400 text-cyan-300 hover:text-slate-950 border border-cyan-400/35 text-xs font-mono font-bold transition-all cursor-pointer self-start sm:self-auto"
              >
                <Plus className="w-4 h-4" />
                <span>Add Certificate</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allCertificates.map((cert) => {
              const uploadedImg = certImages[cert.id];
              return (
                <div
                  key={cert.id}
                  onClick={() => setSelectedCert(cert)}
                  className="group rounded-2xl bg-[#0b101d] border border-white/10 hover:border-emerald-400/45 overflow-hidden flex flex-col justify-between cursor-pointer transition-all duration-300 shadow-xl"
                >
                  <div className="relative aspect-[16/10] w-full bg-[#060912] border-b border-white/10 overflow-hidden">
                    <CertificateVisualArtwork cert={cert} imageUrl={uploadedImg} />

                    <div className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-black/70 text-slate-200 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-md">
                      <ZoomIn className="w-3.5 h-3.5" />
                    </div>

                    {isOwner && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          triggerCertImageUpload(cert.id);
                        }}
                        className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-950/85 hover:bg-cyan-400 text-cyan-200 hover:text-slate-950 border border-white/15 text-[10px] font-mono font-semibold backdrop-blur-md transition-colors cursor-pointer"
                      >
                        <Upload className="w-3 h-3" />
                        <span>{uploadedImg ? 'Change Image' : 'Upload Image'}</span>
                      </button>
                    )}
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-[11px] font-mono text-emerald-300">
                        <span>{cert.issuer}</span>
                        <span className="text-slate-500">{cert.badgeCode}</span>
                      </div>
                      <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors leading-snug">
                        {cert.title}
                      </h3>
                      <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                        {cert.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/[0.08]">
                      {cert.skills.slice(0, 3).map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-0.5 rounded text-[10px] font-mono text-slate-300 bg-white/[0.04] border border-white/[0.08]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
          EXPERIENCE & EDUCATION TIMELINE SECTION (WITH EXPERIENCE IMAGE)
      ==================================================================== */}
      <section
        id="experience"
        className="relative py-24 border-t border-white/[0.08] bg-[#070b15]/75"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="text-xs font-mono uppercase tracking-[0.25em] text-cyan-400">
                Career &amp; Academic Track
              </div>
              <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight">
                Experience &amp; Education
              </h2>
            </div>

            {isOwner && (
              <button
                onClick={() => setAddExpModalOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-400 text-cyan-300 hover:text-slate-950 border border-cyan-400/35 text-xs font-mono font-bold transition-all cursor-pointer self-start sm:self-auto"
              >
                <Plus className="w-4 h-4" />
                <span>Add Experience</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              {allExperiences.map((exp) => (
                <div
                  key={exp.id}
                  className="rounded-2xl bg-[#0b101d] border border-cyan-400/25 p-6 sm:p-8 space-y-5 shadow-xl"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center text-cyan-300 shrink-0">
                        <Briefcase className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                        <p className="text-sm font-mono text-cyan-300">
                          {exp.company} • {exp.location}
                        </p>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg bg-white/[0.05] border border-white/10 text-[11px] font-mono text-slate-300 shrink-0">
                      {exp.period}
                    </span>
                  </div>

                  <ExperienceVisualBanner
                    experience={exp}
                    imageUrl={experienceImages[exp.id]}
                    isOwner={isOwner}
                    onUploadClick={triggerExpImageUpload}
                    onInspect={(item) => setSelectedExperience(item)}
                  />

                  <ul className="space-y-3 pt-1">
                    {exp.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed">
                        <ChevronRight className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-[#0b101d] border border-indigo-400/25 p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-xl h-fit">
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-indigo-500/15 border border-indigo-400/30 flex items-center justify-center text-indigo-300 shrink-0">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">
                        B.Tech in Computer Science &amp; Engineering
                      </h3>
                      <p className="text-sm font-mono text-indigo-300">
                        NMAM Institute of Technology, India
                      </p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-white/[0.05] border border-white/10 text-[11px] font-mono text-slate-300 shrink-0">
                    2022 — 2026
                  </span>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">{PROFILE.educationFull}</p>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                <span className="text-slate-400">Current Base &amp; Availability:</span>
                <span className="text-emerald-300 font-semibold">
                  {PROFILE.shortLocation} • {PROFILE.visaStatus} (Immediate Joiner)
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          CONTACT SECTION
      ==================================================================== */}
      <section id="contact" className="relative py-24 border-t border-white/[0.08]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
          <div className="lg:col-span-2 space-y-6">
            <div className="space-y-2">
              <div className="text-xs font-mono uppercase tracking-[0.25em] text-emerald-400">
                Get In Touch
              </div>
              <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight leading-tight">
                Let&apos;s Build Resilient Cloud &amp; AI Systems
              </h2>
              <p className="text-sm text-slate-400 leading-relaxed">
                Available immediately in the UAE for DevOps Engineer, Cloud Infrastructure, and
                AI-Assisted Automation roles.
              </p>
            </div>

            <div className="space-y-3 text-sm font-mono">
              <button
                onClick={() => handleCopy(PROFILE.email, 'Email')}
                className="w-full flex items-center justify-between p-3.5 rounded-xl bg-[#0b101d] hover:bg-white/[0.06] border border-white/10 text-slate-200 transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-3 truncate">
                  <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span className="truncate">{PROFILE.email}</span>
                </span>
                <Copy className="w-4 h-4 text-slate-400 shrink-0" />
              </button>

              <button
                onClick={() => handleCopy(PROFILE.phone, 'Phone')}
                className="w-full flex items-center justify-between p-3.5 rounded-xl bg-[#0b101d] hover:bg-white/[0.06] border border-white/10 text-slate-200 transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{PROFILE.phone}</span>
                </span>
                <Copy className="w-4 h-4 text-slate-400 shrink-0" />
              </button>

              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#0b101d] border border-white/10 text-slate-300">
                <MapPin className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>{PROFILE.location}</span>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleContactSubmit}
            className="lg:col-span-3 rounded-2xl bg-[#0b101d] border border-white/10 p-6 sm:p-8 space-y-4 shadow-xl"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-slate-400 mb-1.5">Your Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Recruiter / Hiring Manager"
                  className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 focus:border-cyan-400 focus:outline-none text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-slate-400 mb-1.5">Your Email</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="name@company.com"
                  className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 focus:border-cyan-400 focus:outline-none text-sm text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-400 mb-1.5">Message</label>
              <textarea
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about the DevOps / Cloud / AI role or project..."
                className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 focus:border-cyan-400 focus:outline-none text-sm text-white resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={sending}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 hover:from-cyan-300 hover:to-indigo-400 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-cyan-500/20 cursor-pointer disabled:opacity-60"
            >
              <Send className="w-4 h-4" />
              <span>{sending ? 'Sending...' : 'Send Message'}</span>
            </button>
          </form>
        </div>
      </section>

      {/* ====================================================================
          FOOTER — FOLLOW ME SOCIAL ICONS & COPYRIGHT (MATCHED COLOR GRADING)
      ==================================================================== */}
      <footer className="py-16 border-t border-white/[0.08] bg-[#050811] relative overflow-hidden">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-cyan-500/[0.06] via-indigo-500/[0.03] to-transparent" />

        <div className="max-w-4xl mx-auto px-5 sm:px-8 flex flex-col items-center text-center space-y-7 relative z-10">
          <div className="text-xs font-mono font-bold tracking-[0.35em] uppercase bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent">
            FOLLOW ME
          </div>

          <div className="flex items-center justify-center gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="w-12 h-12 rounded-2xl bg-[#0b101d] hover:bg-cyan-500/10 border border-white/10 hover:border-cyan-400/45 flex items-center justify-center text-slate-300 hover:text-cyan-300 transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-black/40"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current" strokeWidth="1.9">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>

            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="w-12 h-12 rounded-2xl bg-[#0b101d] hover:bg-cyan-500/10 border border-white/10 hover:border-cyan-400/45 flex items-center justify-center text-slate-300 hover:text-cyan-300 transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-black/40"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                />
              </svg>
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="w-12 h-12 rounded-2xl bg-[#0b101d] hover:bg-cyan-500/10 border border-white/10 hover:border-cyan-400/45 flex items-center justify-center text-slate-300 hover:text-cyan-300 transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-black/40"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
              </svg>
            </a>

            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              aria-label="X"
              className="w-12 h-12 rounded-2xl bg-[#0b101d] hover:bg-cyan-500/10 border border-white/10 hover:border-cyan-400/45 flex items-center justify-center text-slate-300 hover:text-cyan-300 transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-black/40"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </div>

          <div className="w-44 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent" />

          <p className="text-xs font-mono tracking-[0.22em] text-slate-400">
            Copyright © 2026 All Rights Reserved · Created by{' '}
            <span className="bg-gradient-to-r from-cyan-300 to-indigo-300 bg-clip-text text-transparent font-bold tracking-[0.18em]">
              {PROFILE.fullName}
            </span>
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 text-[11px] font-mono text-slate-500">
            <button
              onClick={() => setShowWelcome(true)}
              className="hover:text-cyan-300 transition-colors inline-flex items-center gap-1 cursor-pointer"
            >
              <Sparkle className="w-3 h-3 text-cyan-400" /> Replay Intro
            </button>
            <span>•</span>
            <button
              onClick={() => setIdCardEnabled(!idCardEnabled)}
              className="hover:text-cyan-300 transition-colors cursor-pointer"
            >
              {idCardEnabled ? 'Disable ID Card' : 'Enable ID Card'}
            </button>
            <span>•</span>
            <button
              onClick={() => setVercelModalOpen(true)}
              className="hover:text-cyan-300 transition-colors cursor-pointer"
            >
              ▲ Deploy on Vercel
            </button>
            <span>•</span>
            <button
              onClick={() => {
                if (isOwner) {
                  setIsOwner(false);
                  showToast('Owner edit mode locked');
                } else {
                  setOwnerModalOpen(true);
                }
              }}
              className="hover:text-cyan-300 transition-colors inline-flex items-center gap-1 cursor-pointer"
            >
              {isOwner ? (
                <>
                  <Unlock className="w-3 h-3 text-emerald-400" />
                  <span className="text-emerald-300">Owner Mode Active (Lock)</span>
                </>
              ) : (
                <>
                  <Lock className="w-3 h-3" />
                  <span>Owner Edit</span>
                </>
              )}
            </button>
          </div>
        </div>
      </footer>

      {/* ====================================================================
          FLOATING CORPORATE LANYARD ID CARD (TOP-RIGHT CORNER)
      ==================================================================== */}
      <FloatingCorporateLanyardBadge
        isOpen={idCardEnabled}
        onClose={() => {
          setIdCardEnabled(false);
          showToast('ID Card disabled');
        }}
        onCopy={handleCopy}
        customPhoto={customPhoto}
        onUploadClick={triggerPhotoUpload}
      />

      {/* ====================================================================
          MODALS & TOAST NOTIFICATION
      ==================================================================== */}
      <VercelDeployModal isOpen={vercelModalOpen} onClose={() => setVercelModalOpen(false)} />
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <AddProjectModal
        isOpen={addProjectModalOpen && isOwner}
        onClose={() => setAddProjectModalOpen(false)}
        onAdd={handleAddProject}
      />
      <ExperienceModal
        experience={selectedExperience}
        imageUrl={selectedExperience ? experienceImages[selectedExperience.id] : null}
        isOwner={isOwner}
        onUploadClick={triggerExpImageUpload}
        onClose={() => setSelectedExperience(null)}
      />
      <AddExperienceModal
        isOpen={addExpModalOpen && isOwner}
        onClose={() => setAddExpModalOpen(false)}
        onAdd={handleAddExperience}
      />
      <CertificateModal
        cert={selectedCert}
        imageUrl={selectedCert ? certImages[selectedCert.id] : null}
        isOwner={isOwner}
        onUploadClick={triggerCertImageUpload}
        onClose={() => setSelectedCert(null)}
      />
      <AddCertificateModal
        isOpen={addCertModalOpen && isOwner}
        onClose={() => setAddCertModalOpen(false)}
        onAdd={handleAddCertificate}
      />

      {ownerModalOpen && (
        <div
          onClick={() => setOwnerModalOpen(false)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={(e) => {
              e.preventDefault();
              if (ownerPasscode.trim() === 'aouf2026') {
                setIsOwner(true);
                setOwnerModalOpen(false);
                setOwnerPasscode('');
                showToast('Owner edit mode unlocked');
              } else {
                showToast('Incorrect owner passcode');
              }
            }}
            className="w-full max-w-sm rounded-2xl bg-[#0b101d] border border-white/15 p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-bold text-white">
                <Lock className="w-4 h-4 text-cyan-400" />
                <span>Owner Access</span>
              </div>
              <button
                type="button"
                onClick={() => setOwnerModalOpen(false)}
                className="p-1 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-400">
              Enter your owner passcode to unlock portfolio editing controls.
            </p>
            <input
              type="password"
              required
              value={ownerPasscode}
              onChange={(e) => setOwnerPasscode(e.target.value)}
              placeholder="Enter passcode"
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white focus:border-cyan-400 focus:outline-none"
            />
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 font-bold text-xs cursor-pointer"
            >
              Unlock Editing
            </button>
          </form>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-6 left-6 z-50 flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#0e1422] border border-cyan-400/30 text-xs text-white shadow-2xl">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}