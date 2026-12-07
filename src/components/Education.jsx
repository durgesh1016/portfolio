import { BookOpen, GraduationCap, MapPin } from 'lucide-react';
import { educationList } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeader from './SectionHeader';

export default function Education() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="education" className="relative py-20 sm:py-24 scroll-mt-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Education"
          title="Academic Background"
          subtitle="Formal education in computer applications, software engineering, and computational foundations."
        />

        <div
          ref={ref}
          className={`relative space-y-8 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          {/* Vertical Timeline Connector */}
          <div
            className="hidden sm:block absolute left-8 top-8 bottom-8 w-px bg-gradient-to-b from-cyan-400/60 via-blue-500/40 to-purple-500/20"
            aria-hidden="true"
          />

          {educationList.map((edu, index) => {
            const Icon = index === 0 ? GraduationCap : BookOpen;
            return (
              <div key={edu.id} className="relative sm:pl-20">
                {/* Timeline Node */}
                <div
                  className="hidden sm:flex absolute left-3 top-6 w-10 h-10 rounded-xl bg-[#070b1a] border border-cyan-400/40 items-center justify-center shadow-md shadow-cyan-500/15"
                  aria-hidden="true"
                >
                  <Icon className="w-5 h-5 text-cyan-300" />
                </div>

                <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-blue-500/10 text-blue-300 border border-blue-500/20">
                      <Icon className="w-3.5 h-3.5 sm:hidden" aria-hidden="true" />
                      {edu.level}
                    </span>
                    {edu.duration && (
                      <span className="text-xs font-mono text-slate-400">{edu.duration}</span>
                    )}
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white">{edu.degree}</h3>

                  <p className="mt-2 inline-flex items-center gap-2 text-sm sm:text-base font-medium text-cyan-300">
                    <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{edu.institution}</span>
                  </p>

                  {edu.highlights && (
                    <p className="mt-3 text-sm text-slate-400 leading-relaxed">{edu.highlights}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
