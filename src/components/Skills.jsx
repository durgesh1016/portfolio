import { Code2, Database, Server, Terminal, Wrench } from 'lucide-react';
import { skillCategories } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeader from './SectionHeader';
import TechIcon from './TechIcon';

const categoryMeta = {
  languages: {
    icon: Terminal,
    badgeClass: 'text-cyan-300 bg-cyan-500/10 border-cyan-500/20',
  },
  frontend: {
    icon: Code2,
    badgeClass: 'text-blue-300 bg-blue-500/10 border-blue-500/20',
  },
  backend: {
    icon: Server,
    badgeClass: 'text-purple-300 bg-purple-500/10 border-purple-500/20',
  },
  database: {
    icon: Database,
    badgeClass: 'text-cyan-300 bg-cyan-500/10 border-cyan-500/20',
  },
  tools: {
    icon: Wrench,
    badgeClass: 'text-blue-300 bg-blue-500/10 border-blue-500/20',
  },
};

export default function Skills() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="skills" className="relative py-20 sm:py-24 scroll-mt-20">
      {/* Subtle radial backdrop */}
      <div
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-96 bg-gradient-to-r from-cyan-500/5 via-blue-600/5 to-purple-500/5 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Tools & Technologies I Work With"
          subtitle="A balanced foundation across programming languages, full stack web engineering, databases, and developer tools."
        />

        <div
          ref={ref}
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          {skillCategories.map((category, index) => {
            const meta = categoryMeta[category.id] || categoryMeta.languages;
            const CategoryIcon = meta.icon;
            const spanClass = index < 3 ? 'lg:col-span-2' : 'lg:col-span-3';

            return (
              <div
                key={category.id}
                className={`glass-card glass-card-hover rounded-2xl p-6 flex flex-col ${spanClass}`}
              >
                <div className="flex items-center gap-3 mb-5">
                  <span
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center ${meta.badgeClass}`}
                  >
                    <CategoryIcon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-bold text-white">{category.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="group/skill inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900/80 border border-white/10 hover:border-cyan-400/40 hover:bg-slate-800/80 transition-all duration-200"
                    >
                      <TechIcon
                        iconKey={skill.iconKey}
                        className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover/skill:scale-110"
                      />
                      <span className="text-sm font-medium text-slate-200 group-hover/skill:text-white">
                        {skill.name}
                      </span>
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
