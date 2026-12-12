import React, { useState } from 'react';
import {
  Brain,
  Database,
  FileSpreadsheet,
  FileText,
  FlaskConical,
  GitBranch,
  Globe,
  Layers,
  Lock,
  Network,
  Presentation,
  Server,
  Shield,
  Snowflake,
  Sparkles,
  Trees,
  Workflow,
} from 'lucide-react';

interface TechLogoProps {
  name: string;
}

const DEVICON_BASE = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';

const DEVICON_MAP: Record<string, string> = {
  Python: `${DEVICON_BASE}/python/python-original.svg`,
  Java: `${DEVICON_BASE}/java/java-original.svg`,
  JavaScript: `${DEVICON_BASE}/javascript/javascript-original.svg`,
  TypeScript: `${DEVICON_BASE}/typescript/typescript-original.svg`,
  React: `${DEVICON_BASE}/react/react-original.svg`,
  Angular: `${DEVICON_BASE}/angular/angular-original.svg`,
  Flutter: `${DEVICON_BASE}/flutter/flutter-original.svg`,
  'Spring Boot': `${DEVICON_BASE}/spring/spring-original.svg`,
  Streamlit: `${DEVICON_BASE}/streamlit/streamlit-original.svg`,
  'Apache Kafka': `${DEVICON_BASE}/apachekafka/apachekafka-original.svg`,
  Pandas: `${DEVICON_BASE}/pandas/pandas-original.svg`,
  NumPy: `${DEVICON_BASE}/numpy/numpy-original.svg`,
  Matplotlib: `${DEVICON_BASE}/matplotlib/matplotlib-original.svg`,
  'Scikit-learn': `${DEVICON_BASE}/scikitlearn/scikitlearn-original.svg`,
  PostgreSQL: `${DEVICON_BASE}/postgresql/postgresql-original.svg`,
  MySQL: `${DEVICON_BASE}/mysql/mysql-original.svg`,
  SQLite: `${DEVICON_BASE}/sqlite/sqlite-original.svg`,
  Linux: `${DEVICON_BASE}/linux/linux-original.svg`,
  Git: `${DEVICON_BASE}/git/git-original.svg`,
  GitHub: `${DEVICON_BASE}/github/github-original.svg`,
  Docker: `${DEVICON_BASE}/docker/docker-original.svg`,
};

const CUSTOM_BADGE_MAP: Record<
  string,
  { icon: React.FC<{ className?: string }>; bg: string; fg: string }
> = {
  'API REST': { icon: Globe, bg: 'bg-emerald-50 dark:bg-emerald-950/60', fg: 'text-emerald-600 dark:text-emerald-400' },
  Hive: { icon: Database, bg: 'bg-amber-50 dark:bg-amber-950/50', fg: 'text-amber-600 dark:text-amber-400' },
  Snowflake: { icon: Snowflake, bg: 'bg-sky-50 dark:bg-sky-950/60', fg: 'text-sky-500 dark:text-sky-400' },
  SQL: { icon: Database, bg: 'bg-blue-50 dark:bg-blue-950/60', fg: 'text-blue-600 dark:text-blue-400' },
  'Pipelines de données': { icon: Workflow, bg: 'bg-emerald-50 dark:bg-emerald-950/60', fg: 'text-emerald-600 dark:text-emerald-400' },
  'Modélisation dimensionnelle': { icon: Layers, bg: 'bg-teal-50 dark:bg-teal-950/60', fg: 'text-teal-600 dark:text-teal-400' },
  'Machine Learning': { icon: Brain, bg: 'bg-indigo-50 dark:bg-indigo-950/60', fg: 'text-indigo-600 dark:text-indigo-400' },
  'Random Forest': { icon: Trees, bg: 'bg-green-50 dark:bg-green-950/60', fg: 'text-green-600 dark:text-green-400' },
  TextBlob: { icon: Sparkles, bg: 'bg-violet-50 dark:bg-violet-950/60', fg: 'text-violet-600 dark:text-violet-400' },
  Gradio: { icon: Sparkles, bg: 'bg-orange-50 dark:bg-orange-950/60', fg: 'text-orange-500 dark:text-orange-400' },
  'Conception de bases de données': { icon: Database, bg: 'bg-emerald-50 dark:bg-emerald-950/60', fg: 'text-emerald-700 dark:text-emerald-400' },
  'TCP/IP': { icon: Network, bg: 'bg-cyan-50 dark:bg-cyan-950/60', fg: 'text-cyan-600 dark:text-cyan-400' },
  'Adressage IP': { icon: Network, bg: 'bg-sky-50 dark:bg-sky-950/60', fg: 'text-sky-600 dark:text-sky-400' },
  Routage: { icon: GitBranch, bg: 'bg-teal-50 dark:bg-teal-950/60', fg: 'text-teal-600 dark:text-teal-400' },
  DHCP: { icon: Server, bg: 'bg-slate-100 dark:bg-slate-800', fg: 'text-slate-600 dark:text-slate-300' },
  DNS: { icon: Globe, bg: 'bg-blue-50 dark:bg-blue-950/60', fg: 'text-blue-600 dark:text-blue-400' },
  FTP: { icon: Server, bg: 'bg-indigo-50 dark:bg-indigo-950/60', fg: 'text-indigo-600 dark:text-indigo-400' },
  ACL: { icon: Shield, bg: 'bg-emerald-50 dark:bg-emerald-950/60', fg: 'text-emerald-700 dark:text-emerald-400' },
  OpenSSL: { icon: Lock, bg: 'bg-rose-50 dark:bg-rose-950/50', fg: 'text-rose-600 dark:text-rose-400' },
  unittest: { icon: FlaskConical, bg: 'bg-emerald-50 dark:bg-emerald-950/60', fg: 'text-emerald-600 dark:text-emerald-400' },
  Excel: { icon: FileSpreadsheet, bg: 'bg-green-50 dark:bg-green-950/60', fg: 'text-green-700 dark:text-green-400' },
  Word: { icon: FileText, bg: 'bg-blue-50 dark:bg-blue-950/60', fg: 'text-blue-700 dark:text-blue-400' },
  PowerPoint: { icon: Presentation, bg: 'bg-orange-50 dark:bg-orange-950/60', fg: 'text-orange-600 dark:text-orange-400' },
};

export const TechLogo: React.FC<TechLogoProps> = ({ name }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const deviconUrl = DEVICON_MAP[name];

  if (deviconUrl && !imgFailed) {
    const needsInvertInDark = name === 'GitHub' || name === 'Apache Kafka';
    return (
      <img
        src={deviconUrl}
        alt={`Logo ${name}`}
        loading="lazy"
        width={42}
        height={42}
        onError={() => setImgFailed(true)}
        className={`w-10 h-10 object-contain transition-transform duration-300 group-hover:scale-110 ${
          needsInvertInDark ? 'dark:invert' : ''
        }`}
      />
    );
  }

  const custom = CUSTOM_BADGE_MAP[name];
  const Icon = custom ? custom.icon : Layers;
  const bgClass = custom ? custom.bg : 'bg-forest-muted dark:bg-dark-canvas';
  const fgClass = custom ? custom.fg : 'text-forest dark:text-emerald-400';

  return (
    <div
      className={`w-11 h-11 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 ${bgClass} ${fgClass}`}
    >
      <Icon className="w-5 h-5" />
    </div>
  );
};
