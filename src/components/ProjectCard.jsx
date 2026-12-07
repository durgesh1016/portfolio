import { CheckCircle2, ExternalLink, Github, Lock } from 'lucide-react';
import SmartImage from './SmartImage';

export default function ProjectCard({ project }) {
  const hasGithub = Boolean(project.githubUrl);
  const hasLiveDemo = Boolean(project.liveUrl);

  return (
    <article className="glass-card glass-card-hover rounded-2xl overflow-hidden flex flex-col h-full group">
      {/* Screenshot */}
      <div className="relative p-3 pb-0">
        <SmartImage
          src={project.image}
          alt={`${project.title} screenshot`}
          placeholderKey={project.id}
          placeholderPath={project.placeholderPath}
          className="aspect-[16/10] w-full rounded-xl border border-white/10"
          imgClassName="rounded-xl transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Card Body */}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-mono font-medium bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
            {project.category}
          </span>
        </div>

        <h3 className="text-xl font-bold text-white leading-snug group-hover:text-cyan-300 transition-colors">
          {project.title}
        </h3>

        <p className="mt-3 text-sm text-slate-300/90 leading-relaxed">
          {project.description}
        </p>

        {/* Key Features */}
        <div className="mt-5">
          <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2.5">
            Key Features
          </h4>
          <ul className="space-y-1.5">
            {project.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                <CheckCircle2
                  className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Technology Stack Badges */}
        <div className="mt-5 pt-4 border-t border-white/10">
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-lg text-xs font-mono text-slate-200 bg-slate-900/90 border border-white/10"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 pt-2 flex flex-wrap items-center gap-3 mt-auto">
          {hasGithub ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-slate-800/90 hover:bg-slate-700/90 border border-white/15 hover:border-cyan-400/40 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
              <span>GitHub</span>
            </a>
          ) : (
            <span
              title="Add repository link in src/data/portfolioData.js when available"
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-400 bg-slate-900/70 border border-white/10 cursor-not-allowed select-none"
            >
              <Lock className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
              <span>GitHub Link Pending</span>
            </span>
          )}

          {hasLiveDemo && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:brightness-110 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
              <span>Live Demo</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
