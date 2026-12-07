import { useState } from 'react';
import { ImagePlus, Code2, Boxes, BrainCircuit, FileSearch, User } from 'lucide-react';

const placeholderThemes = {
  profile: {
    icon: User,
    label: 'Profile Photo',
    gradient: 'from-cyan-500/20 via-blue-600/20 to-purple-600/25',
    accentText: 'text-cyan-300',
    subtitle: 'Professional Portrait',
  },
  about: {
    icon: Code2,
    label: 'Developer Workspace',
    gradient: 'from-blue-600/20 via-slate-900 to-purple-600/20',
    accentText: 'text-blue-300',
    subtitle: 'Coding & Engineering Setup',
  },
  'inventory-management': {
    icon: Boxes,
    label: 'Inventory Management UI',
    gradient: 'from-cyan-500/20 via-slate-900 to-blue-600/25',
    accentText: 'text-cyan-300',
    subtitle: 'MERN Stack CRUD Dashboard',
  },
  'vendor-recommendation': {
    icon: BrainCircuit,
    label: 'Vendor Recommendation Engine',
    gradient: 'from-blue-500/20 via-slate-900 to-purple-600/25',
    accentText: 'text-blue-300',
    subtitle: 'NLP • TF-IDF • Cosine Similarity',
  },
  'ai-resume-screening': {
    icon: FileSearch,
    label: 'AI Resume Screening App',
    gradient: 'from-purple-500/20 via-slate-900 to-cyan-600/20',
    accentText: 'text-purple-300',
    subtitle: 'Scikit-learn • NLP • Streamlit',
  },
};

/**
 * Renders an image with object-cover and gracefully falls back to a styled
 * placeholder showing the exact file path where the user can drop their asset.
 */
export default function SmartImage({
  src,
  alt,
  placeholderKey = 'about',
  placeholderPath,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  fetchPriority,
  compact = false,
}) {
  const [hasError, setHasError] = useState(false);
  const theme = placeholderThemes[placeholderKey] || placeholderThemes.about;
  const Icon = theme.icon;

  if (!hasError && src) {
    return (
      <div className={`relative overflow-hidden bg-slate-900/90 ${className}`}>
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          fetchPriority={fetchPriority}
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover ${imgClassName}`}
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${alt} placeholder`}
      className={`relative overflow-hidden bg-gradient-to-br ${theme.gradient} bg-[#0b1224] flex flex-col items-center justify-center p-5 text-center select-none ${className}`}
    >
      {/* Subtle decorative grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" aria-hidden="true" />

      {/* Decorative glowing orb */}
      <div
        className="absolute -top-12 -right-12 w-36 h-36 rounded-full bg-cyan-500/15 blur-2xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-12 -left-12 w-36 h-36 rounded-full bg-purple-500/15 blur-2xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col items-center max-w-[260px]">
        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-slate-900/80 border border-white/10 flex items-center justify-center mb-3 shadow-lg">
          <Icon className={`w-6 h-6 sm:w-7 sm:h-7 ${theme.accentText}`} aria-hidden="true" />
        </div>
        <p className="text-sm font-semibold text-white tracking-tight">{theme.label}</p>
        {!compact && (
          <p className="mt-1 text-xs text-slate-400">{theme.subtitle}</p>
        )}
        {placeholderPath && (
          <div className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-950/80 border border-slate-700/70 text-[11px] font-mono text-slate-300">
            <ImagePlus className="w-3 h-3 text-cyan-400 shrink-0" aria-hidden="true" />
            <span className="truncate max-w-[200px]">{placeholderPath}</span>
          </div>
        )}
      </div>
    </div>
  );
}
