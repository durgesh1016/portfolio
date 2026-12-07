import { Award, Briefcase, ExternalLink, FileEdit, GraduationCap } from 'lucide-react';
import { achievementsAndExperience } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeader from './SectionHeader';

const iconMap = {
  award: Award,
  graduation: GraduationCap,
  briefcase: Briefcase,
};

export default function Achievements() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="achievements" className="relative py-20 sm:py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Credentials &amp; Milestones"
          title="Achievements, Certifications &amp; Experience"
          subtitle="Verified technical certifications, academic participation milestones, and industry internship experience."
        />

        <div
          ref={ref}
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          {achievementsAndExperience.map((group) => {
            const Icon = iconMap[group.iconKey] || Award;

            return (
              <div
                key={group.id}
                className="glass-card glass-card-hover rounded-2xl p-6 sm:p-7 flex flex-col"
              >
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-purple-300" aria-hidden="true" />
                    </span>
                    <h3 className="text-lg font-bold text-white">{group.category}</h3>
                  </div>

                  {group.isPlaceholder && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono text-amber-300/90 bg-amber-500/10 border border-amber-500/20">
                      <FileEdit className="w-3 h-3" aria-hidden="true" />
                      Editable
                    </span>
                  )}
                </div>

                <div className="space-y-4">
                  {group.items.map((item) => (
                    <div
                      key={item.title}
                      className={`rounded-xl bg-slate-900/75 p-4 ${
                        group.isPlaceholder
                          ? 'border border-dashed border-white/15'
                          : 'border border-white/10'
                      }`}
                    >
                      <h4 className="text-sm sm:text-base font-semibold text-slate-100">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-xs font-mono text-cyan-300/80">{item.subtitle}</p>
                      <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed">
                        {item.description}
                      </p>

                      {(item.credentialId || item.certificateUrl) && (
                        <div className="mt-3 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                          {item.credentialId && (
                            <span className="text-[11px] font-mono text-slate-400">
                              {item.credentialId}
                            </span>
                          )}
                          {item.certificateUrl && (
                            <a
                              href={item.certificateUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-300 hover:text-cyan-200 transition-colors"
                            >
                              <span>View Certificate</span>
                              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
